// profile-gen は GitHub API から言語・AI SDK・コミット時間帯を並行に集計し、
// プロフィール README 用の SVG と JSON を生成する。
package main

import (
	"cmp"
	"context"
	"errors"
	"flag"
	"log"
	"os"
	"os/signal"
	"path/filepath"
	"sync"
	"time"
)

func main() {
	log.SetFlags(0)
	outDir := flag.String("out", "output", "生成物の出力先")
	readme := flag.String("readme", "", "skillicons を同期する README（省略時は同期しない）")
	concurrency := flag.Int("concurrency", 10, "GitHub API への同時リクエスト数")
	flag.Parse()

	ctx, stop := signal.NotifyContext(context.Background(), os.Interrupt)
	defer stop()
	if err := run(ctx, *outDir, *readme, *concurrency); err != nil {
		log.Fatalf("error: %v", err)
	}
}

func run(ctx context.Context, outDir, readme string, concurrency int) error {
	began := time.Now()
	token := os.Getenv("GITHUB_TOKEN")
	if token == "" {
		return errors.New("GITHUB_TOKEN is required")
	}
	if concurrency < 1 {
		return errors.New("-concurrency must be at least 1")
	}
	username := cmp.Or(os.Getenv("USERNAME"), "AKMaaa")
	c := newClient("https://api.github.com", token, concurrency)

	repos, err := listRepos(ctx, c)
	if err != nil {
		return err
	}

	var (
		wg                         sync.WaitGroup
		langs                      []count
		tools                      []tool
		hours                      hourHist
		langErr, toolErr, hoursErr error
	)
	wg.Go(func() { langs, langErr = collectLanguages(ctx, c, repos) })
	wg.Go(func() { tools, toolErr = collectAITools(ctx, c, repos) })
	wg.Go(func() { hours, hoursErr = collectCommitHours(ctx, c, repos, username) })
	wg.Wait()
	if err := errors.Join(langErr, toolErr, hoursErr); err != nil {
		return err
	}
	if len(langs) == 0 {
		return errors.New("no language data found")
	}
	log.Printf("collected in %s", time.Since(began).Round(time.Millisecond))

	return write(outDir, readme, username, langs, tools, hours)
}

func write(outDir, readme, username string, langs []count, tools []tool, hours hourHist) error {
	meta, err := renderMeta(username, langs, tools, hours)
	if err != nil {
		return err
	}
	iconsURL := skillIconsURL(langs)

	if err := os.MkdirAll(outDir, 0o755); err != nil {
		return err
	}
	for name, body := range map[string]string{
		"languages.svg":  renderLanguages(langs, username),
		"domains.svg":    renderDomains(langs, username),
		"ai-radar.svg":   renderLoadout(tools, langs),
		"hour-ring.svg":  renderHourRing(hours),
		"languages.json": meta,
		"skillicons.url": iconsURL + "\n",
	} {
		if err := os.WriteFile(filepath.Join(outDir, name), []byte(body), 0o644); err != nil {
			return err
		}
	}

	if readme == "" || iconsURL == "" {
		return nil
	}
	old, err := os.ReadFile(readme)
	if err != nil {
		return err
	}
	updated, err := syncReadme(string(old), iconsURL)
	if err != nil {
		return err
	}
	return os.WriteFile(readme, []byte(updated), 0o644)
}
