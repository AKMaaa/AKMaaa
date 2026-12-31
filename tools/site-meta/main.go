package main

import (
	"encoding/json"
	"encoding/xml"
	"flag"
	"fmt"
	"html"
	"io/fs"
	"os"
	"path/filepath"
	"regexp"
	"sort"
	"strings"
	"time"
)

type newsItem struct {
	ID       string `json:"id"`
	Title    string `json:"title"`
	Date     string `json:"date"`
	Category string `json:"category"`
}

type searchRecord struct {
	Locale string `json:"locale"`
	Title  string `json:"title"`
	Path   string `json:"path"`
	URL    string `json:"url"`
	Text   string `json:"text"`
}

type urlset struct {
	XMLName xml.Name `xml:"urlset"`
	Xmlns   string   `xml:"xmlns,attr"`
	URLs    []urlTag `xml:"url"`
}

type urlTag struct {
	Loc string `xml:"loc"`
}

type rss struct {
	XMLName xml.Name   `xml:"rss"`
	Version string     `xml:"version,attr"`
	Channel rssChannel `xml:"channel"`
}

type rssChannel struct {
	Title       string    `xml:"title"`
	Link        string    `xml:"link"`
	Description string    `xml:"description"`
	Items       []rssItem `xml:"item"`
}

type rssItem struct {
	Title   string `xml:"title"`
	Link    string `xml:"link"`
	GUID    string `xml:"guid"`
	PubDate string `xml:"pubDate,omitempty"`
	Category string `xml:"category,omitempty"`
}

var (
	tagRe   = regexp.MustCompile(`(?s)<script.*?</script>|<style.*?</style>|<[^>]+>`)
	spaceRe = regexp.MustCompile(`\s+`)
	titleRe = regexp.MustCompile(`(?is)<title>(.*?)</title>`)
	mainRe  = regexp.MustCompile(`(?is)<main\b[^>]*>(.*?)</main>`)
)

func main() {
	dist := flag.String("dist", "dist", "built site directory")
	origin := flag.String("origin", "https://akmaaa.github.io", "site origin")
	base := flag.String("base", "/AKMaaa", "site base path")
	flag.Parse()

	if err := run(*dist, strings.TrimRight(*origin, "/"), normalizeBase(*base)); err != nil {
		fmt.Fprintf(os.Stderr, "site-meta: %v\n", err)
		os.Exit(1)
	}
}

func normalizeBase(base string) string {
	base = "/" + strings.Trim(base, "/")
	if base == "/" {
		return ""
	}
	return base
}

func run(dist, origin, base string) error {
	pages, err := collectPages(dist, base)
	if err != nil {
		return err
	}
	if err := writeSitemap(dist, origin, pages); err != nil {
		return err
	}
	if err := writeRobots(dist, origin, base); err != nil {
		return err
	}
	if err := writeRSS(dist, origin, base); err != nil {
		return err
	}
	if err := writeSearch(dist, pages); err != nil {
		return err
	}
	if _, err := os.Stat(filepath.Join(dist, "404.html")); err != nil {
		return fmt.Errorf("404.html is missing: %w", err)
	}
	fmt.Printf("site-meta: %d pages, sitemap, robots, rss, search index\n", len(pages))
	return nil
}

func collectPages(dist, base string) ([]searchRecord, error) {
	var pages []searchRecord
	err := filepath.WalkDir(dist, func(path string, d fs.DirEntry, err error) error {
		if err != nil {
			return err
		}
		if d.IsDir() || filepath.Base(path) != "index.html" {
			return nil
		}
		rel, err := filepath.Rel(dist, path)
		if err != nil {
			return err
		}
		urlPath := base + "/" + strings.TrimSuffix(filepath.ToSlash(rel), "index.html")
		if !strings.HasSuffix(urlPath, "/") {
			urlPath += "/"
		}
		raw, err := os.ReadFile(path)
		if err != nil {
			return err
		}
		htmlText := string(raw)
		title := "Maeda Akira"
		if match := titleRe.FindStringSubmatch(htmlText); len(match) == 2 {
			title = strings.TrimSpace(html.UnescapeString(stripTags(match[1])))
		}
		body := htmlText
		if match := mainRe.FindStringSubmatch(htmlText); len(match) == 2 {
			body = match[1]
		}
		text := strings.ToLower(strings.TrimSpace(title + " " + spaceRe.ReplaceAllString(html.UnescapeString(stripTags(body)), " ")))
		pages = append(pages, searchRecord{
			Locale: localeOf(urlPath, base),
			Title:  title,
			Path:   urlPath,
			URL:    urlPath,
			Text:   text,
		})
		return nil
	})
	sort.Slice(pages, func(i, j int) bool { return pages[i].Path < pages[j].Path })
	return pages, err
}

func localeOf(urlPath, base string) string {
	rest := strings.TrimPrefix(urlPath, base+"/")
	first := strings.Split(strings.Trim(rest, "/"), "/")[0]
	switch first {
	case "en", "ko", "zh", "fr", "ar":
		return first
	default:
		return "ja"
	}
}

func stripTags(value string) string {
	return tagRe.ReplaceAllString(value, " ")
}

func writeSitemap(dist, origin string, pages []searchRecord) error {
	set := urlset{Xmlns: "http://www.sitemaps.org/schemas/sitemap/0.9"}
	for _, page := range pages {
		set.URLs = append(set.URLs, urlTag{Loc: origin + page.Path})
	}
	return writeXML(filepath.Join(dist, "sitemap.xml"), set)
}

func writeRobots(dist, origin, base string) error {
	body := fmt.Sprintf("User-agent: *\nAllow: /\nSitemap: %s%s/sitemap.xml\n", origin, base)
	return os.WriteFile(filepath.Join(dist, "robots.txt"), []byte(body), 0o644)
}

func writeRSS(dist, origin, base string) error {
	raw, err := os.ReadFile(filepath.Join(dist, "news-feed.json"))
	if err != nil {
		return err
	}
	var items []newsItem
	if err := json.Unmarshal(raw, &items); err != nil {
		return err
	}
	feed := rss{
		Version: "2.0",
		Channel: rssChannel{
			Title:       "Maeda Akira — news",
			Link:        origin + base + "/news/",
			Description: "Short notes and activity reports by Maeda Akira",
		},
	}
	for _, item := range items {
		link := fmt.Sprintf("%s%s/news/%s/", origin, base, item.ID)
		entry := rssItem{
			Title:    item.Title,
			Link:     link,
			GUID:     link,
			Category: item.Category,
		}
		if parsed, err := time.Parse(time.RFC3339, item.Date); err == nil {
			entry.PubDate = parsed.Format(time.RFC1123Z)
		} else if parsed, err := time.Parse("2006-01-02", item.Date); err == nil {
			entry.PubDate = parsed.Format(time.RFC1123Z)
		}
		feed.Channel.Items = append(feed.Channel.Items, entry)
	}
	return writeXML(filepath.Join(dist, "rss.xml"), feed)
}

func writeSearch(dist string, pages []searchRecord) error {
	raw, err := json.Marshal(pages)
	if err != nil {
		return err
	}
	return os.WriteFile(filepath.Join(dist, "search-index.json"), raw, 0o644)
}

func writeXML(path string, value any) error {
	raw, err := xml.MarshalIndent(value, "", "  ")
	if err != nil {
		return err
	}
	out := append([]byte(xml.Header), raw...)
	out = append(out, '\n')
	return os.WriteFile(path, out, 0o644)
}
