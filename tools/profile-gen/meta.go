package main

import (
	"bytes"
	"encoding/json"
	"errors"
	"slices"
	"strconv"
	"strings"
)

// percent は小数2桁に丸めた割合。0 も 0.0 と書き、整数に見えないようにする。
type percent float64

func (p percent) MarshalJSON() ([]byte, error) {
	s := strings.TrimRight(strconv.FormatFloat(float64(p), 'f', 2, 64), "0")
	if strings.HasSuffix(s, ".") {
		s += "0"
	}
	return []byte(s), nil
}

type share struct {
	Name    string  `json:"name"`
	Bytes   int64   `json:"bytes"`
	Percent percent `json:"percent"`
}

func shares(counts []count) []share {
	total := float64(max(sum(counts), 1))
	out := make([]share, len(counts))
	for i, c := range counts {
		out[i] = share{c.name, c.bytes, percent(float64(c.bytes) / total * 100)}
	}
	return out
}

// object はキーの順序を保つ JSON オブジェクト。
type object []member

type member struct {
	key   string
	value any
}

func (o object) MarshalJSON() ([]byte, error) {
	var b bytes.Buffer
	b.WriteByte('{')
	for i, m := range o {
		if i > 0 {
			b.WriteByte(',')
		}
		k, err := json.Marshal(m.key)
		if err != nil {
			return nil, err
		}
		v, err := json.Marshal(m.value)
		if err != nil {
			return nil, err
		}
		b.Write(k)
		b.WriteByte(':')
		b.Write(v)
	}
	b.WriteByte('}')
	return b.Bytes(), nil
}

func renderMeta(username string, langs []count, tools []tool, hours hourHist) (string, error) {
	toolkit, hist := object{}, object{}
	for _, t := range tools {
		toolkit = append(toolkit, member{t.label, struct {
			Repos int `json:"repos"`
			Hits  int `json:"hits"`
		}{t.repos, t.hits}})
	}
	for h, n := range hours {
		if n > 0 {
			hist = append(hist, member{strconv.Itoa(h), n})
		}
	}

	var b strings.Builder
	enc := json.NewEncoder(&b)
	enc.SetEscapeHTML(false)
	enc.SetIndent("", "  ")
	err := enc.Encode(struct {
		Username   string  `json:"username"`
		Languages  []share `json:"languages"`
		Domains    []share `json:"domains"`
		AIToolkit  object  `json:"ai_toolkit"`
		Hours      object  `json:"commit_hours_jst"`
		SkillIcons string  `json:"skillicons"`
		Note       string  `json:"note"`
	}{
		username, shares(langs), shares(domainTotals(langs)), toolkit, hist, skillIconsURL(langs),
		"YAML/GitHub Actions often under-counted by the languages API",
	})
	return strings.TrimSuffix(b.String(), "\n"), err
}

func skillIconsURL(langs []count) string {
	var icons []string
	for _, l := range langs {
		if slug := skillIcons[l.name]; slug != "" && !slices.Contains(icons, slug) {
			icons = append(icons, slug)
		}
	}
	if len(icons) == 0 {
		return ""
	}
	return "https://skillicons.dev/icons?i=" + strings.Join(icons, ",") + "&perline=12"
}

// syncReadme は README の SKILLICONS マーカーの間を最新のアイコンに差し替える。
func syncReadme(readme, iconsURL string) (string, error) {
	const start, end = "<!-- SKILLICONS:START -->", "<!-- SKILLICONS:END -->"
	before, rest, ok1 := strings.Cut(readme, start)
	_, after, ok2 := strings.Cut(rest, end)
	if !ok1 || !ok2 {
		return "", errors.New("README markers missing")
	}
	return before + start + "\n<p align=\"center\">\n  <img src=\"" + iconsURL + "\" alt=\"Skill icons\" />\n</p>\n" + end + after, nil
}
