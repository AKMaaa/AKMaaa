package main

import (
	"cmp"
	"context"
	"encoding/base64"
	"fmt"
	"log"
	"net/url"
	"slices"
	"strings"
	"time"
)

const (
	aiScanLimit     = 80
	commitScanLimit = 35
	commitsPerRepo  = 40
)

var jst = time.FixedZone("JST", 9*60*60)

type repo struct {
	FullName      string `json:"full_name"`
	DefaultBranch string `json:"default_branch"`
	Fork          bool   `json:"fork"`
}

// count は名前とバイト数の組。
type count struct {
	name  string
	bytes int64
}

// tool は検出した AI SDK。
type tool struct {
	label string
	repos int
	hits  int
}

// hourHist は JST の時刻ごとのコミット数。
type hourHist [24]int

func (h hourHist) total() (n int) {
	for _, v := range h {
		n += v
	}
	return n
}

// ranked は多い順に並べる。同数なら名前順にして、実行ごとに結果が変わらないようにする。
func ranked(totals map[string]int64) []count {
	out := make([]count, 0, len(totals))
	for name, n := range totals {
		out = append(out, count{name, n})
	}
	slices.SortFunc(out, func(a, b count) int {
		return cmp.Or(cmp.Compare(b.bytes, a.bytes), cmp.Compare(a.name, b.name))
	})
	return out
}

func sum(counts []count) (n int64) {
	for _, c := range counts {
		n += c.bytes
	}
	return n
}

func domainOfLang(lang string) string {
	if d, ok := domainOf[lang]; ok {
		return d
	}
	return "Other"
}

func domainTotals(langs []count) []count {
	totals := map[string]int64{}
	for _, l := range langs {
		totals[domainOfLang(l.name)] += l.bytes
	}
	return ranked(totals)
}

// listRepos は自分・共同編集・組織のリポを更新順に返す。フォークは除く。
func listRepos(ctx context.Context, c *client) ([]repo, error) {
	const perPage = 100
	var repos []repo
	for page := 1; ; page++ {
		var chunk []repo
		path := fmt.Sprintf("/user/repos?affiliation=owner,collaborator,organization_member&sort=updated&per_page=%d&page=%d", perPage, page)
		if err := c.get(ctx, path, &chunk); err != nil {
			return nil, fmt.Errorf("list repos: %w", err)
		}
		repos = append(repos, chunk...)
		if len(chunk) < perPage {
			break
		}
	}
	return slices.DeleteFunc(repos, func(r repo) bool { return r.Fork }), nil
}

func collectLanguages(ctx context.Context, c *client, repos []repo) ([]count, error) {
	perRepo, err := mapAll(ctx, repos, func(ctx context.Context, r repo) (map[string]int64, error) {
		langs := map[string]int64{}
		err := c.get(ctx, "/repos/"+r.FullName+"/languages", &langs)
		if isStatusError(err) {
			return nil, nil
		}
		return langs, err
	})
	if err != nil {
		return nil, fmt.Errorf("collect languages: %w", err)
	}

	totals := map[string]int64{}
	skipped := 0
	for _, langs := range perRepo {
		if langs == nil {
			skipped++
		}
		for name, n := range langs {
			totals[name] += n
		}
	}
	log.Printf("languages: %d repos scanned, %d skipped", len(repos), skipped)
	return ranked(totals), nil
}

// fetchText はリポ内のファイルを返す。無い・読めない場合は空文字。
func fetchText(ctx context.Context, c *client, r repo, path string) (string, error) {
	var file struct {
		Encoding string `json:"encoding"`
		Content  string `json:"content"`
	}
	branch := cmp.Or(r.DefaultBranch, "main")
	err := c.get(ctx, "/repos/"+r.FullName+"/contents/"+url.PathEscape(path)+"?ref="+url.QueryEscape(branch), &file)
	if isStatusError(err) {
		return "", nil
	}
	if err != nil || file.Encoding != "base64" {
		return "", err
	}
	raw, err := base64.StdEncoding.DecodeString(file.Content)
	if err != nil {
		return "", nil
	}
	return strings.ToValidUTF8(string(raw), ""), nil
}

func collectAITools(ctx context.Context, c *client, repos []repo) ([]tool, error) {
	scan := repos[:min(len(repos), aiScanLimit)]
	blobs, err := mapAll(ctx, scan, func(ctx context.Context, r repo) (string, error) {
		texts, err := mapAll(ctx, manifestFiles, func(ctx context.Context, path string) (string, error) {
			return fetchText(ctx, c, r, path)
		})
		return strings.ToLower(strings.Join(texts, "\n")), err
	})
	if err != nil {
		return nil, fmt.Errorf("collect AI tools: %w", err)
	}
	log.Printf("AI tools: %d repos scanned", len(scan))
	return detectAITools(blobs), nil
}

// detectAITools は小文字化済みのマニフェスト（リポごとに1件）から AI SDK を数える。
func detectAITools(blobs []string) []tool {
	var tools []tool
	for _, sig := range aiSignals {
		t := tool{label: sig.label}
		for _, blob := range blobs {
			hits := 0
			for _, needle := range sig.needles {
				if strings.Contains(blob, strings.ToLower(needle)) {
					hits++
				}
			}
			if hits > 0 {
				t.repos++
				t.hits += hits
			}
		}
		if t.repos > 0 {
			tools = append(tools, t)
		}
	}
	return tools
}

func collectCommitHours(ctx context.Context, c *client, repos []repo, username string) (hourHist, error) {
	type commit struct {
		Commit struct {
			Author struct {
				Date time.Time `json:"date"`
			} `json:"author"`
		} `json:"commit"`
	}

	var hist hourHist
	scan := repos[:min(len(repos), commitScanLimit)]
	perRepo, err := mapAll(ctx, scan, func(ctx context.Context, r repo) ([]commit, error) {
		var commits []commit
		path := fmt.Sprintf("/repos/%s/commits?author=%s&per_page=%d", r.FullName, url.QueryEscape(username), commitsPerRepo)
		err := c.get(ctx, path, &commits)
		if isStatusError(err) { // 空のリポは 409 を返す
			return nil, nil
		}
		return commits, err
	})
	if err != nil {
		return hist, fmt.Errorf("collect commit hours: %w", err)
	}
	for _, commits := range perRepo {
		for _, cm := range commits {
			if d := cm.Commit.Author.Date; !d.IsZero() {
				hist[d.In(jst).Hour()]++
			}
		}
	}
	log.Printf("commit hours: %d repos scanned, %d commits sampled", len(scan), hist.total())
	return hist, nil
}
