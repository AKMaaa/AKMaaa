package main

import (
	"context"
	"encoding/base64"
	"encoding/json"
	"fmt"
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
	"slices"
	"strconv"
	"strings"
	"sync/atomic"
	"testing"
	"time"
)

func readGolden(t *testing.T, name string) string {
	t.Helper()
	b, err := os.ReadFile(filepath.Join("testdata", name))
	if err != nil {
		t.Fatal(err)
	}
	return string(b)
}

// testdata は移植元の Python 版が同じ入力から出力したもの。
func TestRenderMatchesGolden(t *testing.T) {
	var in struct {
		Languages []share
		AIToolkit map[string]struct{ Repos, Hits int } `json:"ai_toolkit"`
		Hours     map[string]int                       `json:"commit_hours_jst"`
	}
	if err := json.Unmarshal([]byte(readGolden(t, "languages.json")), &in); err != nil {
		t.Fatal(err)
	}
	totals := map[string]int64{}
	for _, l := range in.Languages {
		totals[l.Name] = l.Bytes
	}
	langs := ranked(totals)
	var tools []tool
	for _, sig := range aiSignals {
		if v, ok := in.AIToolkit[sig.label]; ok {
			tools = append(tools, tool{sig.label, v.Repos, v.Hits})
		}
	}
	var hours hourHist
	for k, n := range in.Hours {
		h, err := strconv.Atoi(k)
		if err != nil {
			t.Fatal(err)
		}
		hours[h] = n
	}
	meta, err := renderMeta("AKMaaa", langs, tools, hours)
	if err != nil {
		t.Fatal(err)
	}

	for name, got := range map[string]string{
		"languages.svg":  renderLanguages(langs, "AKMaaa"),
		"domains.svg":    renderDomains(langs, "AKMaaa"),
		"ai-radar.svg":   renderLoadout(tools, langs),
		"hour-ring.svg":  renderHourRing(hours),
		"languages.json": meta,
	} {
		gotLines, wantLines := strings.Split(got, "\n"), strings.Split(readGolden(t, name), "\n")
		if len(gotLines) != len(wantLines) {
			t.Errorf("%s: got %d lines, want %d", name, len(gotLines), len(wantLines))
			continue
		}
		for i := range gotLines {
			if gotLines[i] != wantLines[i] {
				t.Errorf("%s:%d\n got %s\nwant %s", name, i+1, gotLines[i], wantLines[i])
				break
			}
		}
	}
}

func TestRenderEmptyHours(t *testing.T) {
	if got := renderHourRing(hourHist{}); strings.Contains(got, "NaN") || !strings.Contains(got, "00:00") {
		t.Errorf("unexpected empty ring: %s", got)
	}
}

func testClient(t *testing.T, concurrency int, h http.HandlerFunc) *client {
	t.Helper()
	srv := httptest.NewServer(h)
	t.Cleanup(srv.Close)
	c := newClient(srv.URL, "test-token", concurrency)
	c.backoff = time.Millisecond
	return c
}

func TestCollect(t *testing.T) {
	c := testClient(t, 3, func(w http.ResponseWriter, r *http.Request) {
		switch r.URL.Path {
		case "/repos/o/a/languages":
			fmt.Fprint(w, `{"Go":100,"C":5}`)
		case "/repos/o/b/languages":
			fmt.Fprint(w, `{"Go":50}`)
		case "/repos/o/a/contents/package.json":
			body := base64.StdEncoding.EncodeToString([]byte(`{"dependencies":{"openai":"1","@google/genai":"1"}}`))
			fmt.Fprintf(w, `{"encoding":"base64","content":%q}`, body[:10]+"\n"+body[10:])
		case "/repos/o/a/commits":
			fmt.Fprint(w, `[{"commit":{"author":{"date":"2026-01-01T15:30:00Z"}}},{"commit":{"author":null}}]`)
		case "/repos/o/b/commits":
			w.WriteHeader(http.StatusConflict)
		default:
			w.WriteHeader(http.StatusNotFound)
		}
	})
	repos := []repo{{FullName: "o/a"}, {FullName: "o/b"}, {FullName: "o/gone"}}

	langs, err := collectLanguages(t.Context(), c, repos)
	if want := []count{{"Go", 150}, {"C", 5}}; err != nil || !slices.Equal(langs, want) {
		t.Errorf("languages = %v, %v; want %v", langs, err, want)
	}
	tools, err := collectAITools(t.Context(), c, repos)
	if want := []tool{{"Gemini", 1, 1}, {"OpenAI", 1, 1}}; err != nil || !slices.Equal(tools, want) {
		t.Errorf("tools = %v, %v; want %v", tools, err, want)
	}
	hours, err := collectCommitHours(t.Context(), c, repos, "o")
	if err != nil || hours.total() != 1 || hours[0] != 1 {
		t.Errorf("hours = %v, %v; want one commit at 00:00 JST", hours, err)
	}
}

func TestClientRetriesTransientErrors(t *testing.T) {
	var calls atomic.Int32
	c := testClient(t, 1, func(w http.ResponseWriter, _ *http.Request) {
		if calls.Add(1) < 3 {
			w.WriteHeader(http.StatusBadGateway)
			return
		}
		fmt.Fprint(w, `{}`)
	})
	var out map[string]any
	if err := c.get(t.Context(), "/x", &out); err != nil || calls.Load() != 3 {
		t.Errorf("err = %v after %d calls; want success after 3", err, calls.Load())
	}
}

func TestClientLimitsConcurrency(t *testing.T) {
	const limit = 4
	var active, peak atomic.Int32
	c := testClient(t, limit, func(w http.ResponseWriter, _ *http.Request) {
		n := active.Add(1)
		defer active.Add(-1)
		for p := peak.Load(); n > p && !peak.CompareAndSwap(p, n); p = peak.Load() {
		}
		time.Sleep(5 * time.Millisecond)
		fmt.Fprint(w, `{}`)
	})
	_, err := mapAll(t.Context(), make([]int, 40), func(ctx context.Context, _ int) (map[string]any, error) {
		var out map[string]any
		return out, c.get(ctx, "/x", &out)
	})
	if err != nil || peak.Load() > limit || peak.Load() < 2 {
		t.Errorf("err = %v, peak concurrency = %d; want 2..%d", err, peak.Load(), limit)
	}
}

// Actions のログは公開されるので、エラー文にリポ名が混ざってはいけない。
func TestErrorsDoNotLeakRepoNames(t *testing.T) {
	c := newClient("http://127.0.0.1:1", "test-token", 1)
	c.backoff = time.Millisecond
	_, err := collectLanguages(t.Context(), c, []repo{{FullName: "secret-org/secret-repo"}})
	if err == nil || strings.Contains(err.Error(), "secret") {
		t.Errorf("err = %v; want an error without the repo name", err)
	}
}

func TestSyncReadme(t *testing.T) {
	got, err := syncReadme("a\n<!-- SKILLICONS:START -->old<!-- SKILLICONS:END -->\nb", "https://example.com/i")
	if err != nil || strings.Contains(got, "old") || !strings.Contains(got, `src="https://example.com/i"`) || !strings.HasSuffix(got, "\nb") {
		t.Errorf("got %q, %v", got, err)
	}
	if _, err := syncReadme("no markers", "x"); err == nil {
		t.Error("want error when markers are missing")
	}
}
