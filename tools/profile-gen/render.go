package main

import (
	"cmp"
	"fmt"
	"math"
	"slices"
	"strings"
)

const fontFamily = "ui-monospace, SFMono-Regular, Menlo, monospace"

var xmlEscaper = strings.NewReplacer("&", "&amp;", "<", "&lt;", ">", "&gt;", `"`, "&quot;")

func escape(s string) string { return xmlEscaper.Replace(s) }

// truncate は limit 文字を超える名前を「…」で縮める。
func truncate(s string, limit int) string {
	r := []rune(s)
	if len(r) <= limit {
		return s
	}
	return string(r[:limit-1]) + "…"
}

func colorFor(lang string) string {
	if c, ok := langColors[lang]; ok {
		return c
	}
	h := 0
	for i, r := range []rune(lang) {
		h += int(r) * (i + 1)
	}
	return fmt.Sprintf("hsl(%d 72%% 58%%)", h%360)
}

// svg は SVG の要素を1行ずつ組み立てる。
type svg struct{ lines []string }

func (s *svg) add(format string, args ...any) {
	s.lines = append(s.lines, fmt.Sprintf(format, args...))
}

func (s *svg) String() string { return strings.Join(append(s.lines, "</svg>"), "\n") }

type textStyle struct {
	fill   string
	size   int
	anchor string
	bold   bool
}

// text は文字列を置く。x は整数でも整形済み文字列でもよい。
func (s *svg) text(x, y any, st textStyle, body string) {
	anchor, weight := "", ""
	if st.anchor != "" {
		anchor = fmt.Sprintf(` text-anchor="%s"`, st.anchor)
	}
	if st.bold {
		weight = ` font-weight="700"`
	}
	s.add(`<text x="%v" y="%v"%s fill="%s" font-family="%s" font-size="%d"%s>%s</text>`,
		x, y, anchor, st.fill, fontFamily, st.size, weight, escape(body))
}

func (s *svg) rect(x, y, w, h int, fill string) {
	s.add(`<rect x="%d" y="%d" width="%d" height="%d" fill="%s"/>`, x, y, w, h, fill)
}

func (s *svg) roundRect(x, y int, w any, h, rx int, fill string) {
	s.add(`<rect x="%d" y="%d" width="%v" height="%d" rx="%d" fill="%s"/>`, x, y, w, h, rx, fill)
}

// newPanel は角丸パネルの下地を作る。
func newPanel(width, height int, label, stroke, opacity string) *svg {
	s := &svg{}
	s.add(`<svg xmlns="http://www.w3.org/2000/svg" width="%d" height="%d" viewBox="0 0 %d %d" role="img" aria-label="%s">`, width, height, width, height, escape(label))
	s.add(`<rect width="100%%" height="100%%" rx="14" fill="%s"/>`, colorBG)
	s.add(`<rect x="10" y="10" width="%d" height="%d" rx="10" fill="%s" stroke="%s" stroke-opacity="%s"/>`, width-20, height-20, colorPanel, stroke, opacity)
	return s
}

// newWindow は RPG のコマンドウィンドウ風の下地を作る。
func newWindow(width, height int, label string) *svg {
	s := &svg{}
	s.add(`<svg xmlns="http://www.w3.org/2000/svg" width="%d" height="%d" viewBox="0 0 %d %d" shape-rendering="crispEdges" role="img" aria-label="%s">`, width, height, width, height, escape(label))
	s.add(`<rect width="100%%" height="100%%" fill="%s"/>`, colorBG)
	s.rect(6, 6, width-12, height-12, colorCream)
	s.rect(12, 12, width-24, height-24, colorBG)
	s.rect(18, 18, width-36, height-36, colorPanel)
	return s
}

func renderLanguages(langs []count, username string) string {
	const (
		cols   = 2
		rowH   = 22
		padX   = 20
		padTop = 56
		width  = 920
		colW   = (width - padX*2) / cols
		glyph  = 16
		barW   = colW - 168
	)
	total := float64(max(sum(langs), 1))
	rows := (len(langs) + cols - 1) / cols

	s := newPanel(width, padTop+12+rows*rowH+20, "Language spectrum for "+username, colorPink, "0.35")
	s.text(padX, 34, textStyle{fill: colorPink, size: 15, bold: true}, "LANGUAGE SPECTRUM")
	s.text(width-padX, 34, textStyle{fill: colorCyan, size: 11, anchor: "end"},
		fmt.Sprintf("%s · private + org · %d langs", username, len(langs)))

	for i, l := range langs {
		x, y := padX+i/rows*colW, padTop+i%rows*rowH
		share := float64(l.bytes) / total
		fill := colorFor(l.name)
		name := []rune(l.name)
		abbrev := strings.ToUpper(string(name[:min(len(name), 2)]))

		s.roundRect(x, y+2, glyph, glyph, 4, fill)
		s.text(fmt.Sprintf("%.1f", float64(x)+glyph/2), y+13, textStyle{fill: "#0B0B10", size: 8, anchor: "middle", bold: true}, abbrev)
		s.text(x+glyph+6, y+14, textStyle{fill: colorText, size: 11}, truncate(l.name, 12))
		s.roundRect(x+118, y+5, barW, 8, 4, colorTrack)
		s.roundRect(x+118, y+5, fmt.Sprintf("%.2f", max(3, barW*share)), 8, 4, fill)
		s.text(x+colW-12, y+14, textStyle{fill: colorCyan, size: 11, anchor: "end", bold: true}, fmt.Sprintf("%.1f%%", share*100))
	}
	return s.String()
}

func renderDomains(langs []count, username string) string {
	const (
		rowH   = 36
		padX   = 24
		padTop = 64
		width  = 920
		barX   = 200
		barW   = 560
	)
	domains := domainTotals(langs)
	total := float64(max(sum(domains), 1))
	members := map[string][]string{}
	for _, l := range langs {
		d := domainOfLang(l.name)
		if len(members[d]) < 4 {
			members[d] = append(members[d], l.name)
		}
	}

	s := newPanel(width, padTop+16+len(domains)*rowH+28, "Domain spectrum for "+username, colorCyan, "0.4")
	s.text(padX, 36, textStyle{fill: colorCyan, size: 15, bold: true}, "DOMAIN SPECTRUM")
	s.text(width-padX, 36, textStyle{fill: colorMuted, size: 11, anchor: "end"}, "Frontend · Backend · Mobile · CI · Data…")
	s.text(padX, 52, textStyle{fill: colorMuted, size: 10}, "mapped from language bytes · YAML/CI often under-counted by GitHub linguist")

	for i, d := range domains {
		y := padTop + i*rowH
		share := float64(d.bytes) / total
		fill := domainColors[d.name]

		s.roundRect(padX, y+4, 22, 22, 6, fill)
		s.text(padX+11, y+19, textStyle{fill: "#0B0B10", size: 8, anchor: "middle", bold: true}, domainGlyph[d.name])
		s.text(padX+30, y+14, textStyle{fill: colorText, size: 13, bold: true}, d.name)
		s.text(padX+30, y+28, textStyle{fill: colorMuted, size: 9}, strings.Join(members[d.name], ", "))
		s.roundRect(barX, y+12, barW, 12, 6, colorTrack)
		s.roundRect(barX, y+12, fmt.Sprintf("%.2f", max(4, barW*share)), 12, 6, fill)
		s.text(880, y+22, textStyle{fill: colorCyan, size: 13, anchor: "end", bold: true}, fmt.Sprintf("%.1f%%", share*100))
	}
	return s.String()
}

// gear は装備欄の1行。
type gear struct {
	name  string
	sub   string
	level int
}

func byLevel(a, b gear) int { return cmp.Compare(b.level, a.level) }

func top3(g []gear) []gear { return g[:min(len(g), 3)] }

// buildLoadout は ぶき＝ハード、よろい＝言語、じゅもん＝AI SDK と研究 を選ぶ。
func buildLoadout(tools []tool, langs []count) (weapons, armor, spells []gear) {
	weapons = slices.Clone(hardwareWeapons)
	slices.SortStableFunc(weapons, byLevel)

	total := float64(max(sum(langs), 1))
	addArmor := func(l count) {
		pct := max(1, int(math.RoundToEven(100*float64(l.bytes)/total)))
		armor = append(armor, gear{l.name, fmt.Sprintf("%d%% of code", pct), min(99, max(10, pct*2))})
	}
	for _, name := range armorPriority {
		if i := slices.IndexFunc(langs, func(l count) bool { return l.name == name && l.bytes > 0 }); i >= 0 {
			addArmor(langs[i])
		}
	}
	notArmor := append([]string{"HTML", "CSS", "SCSS", "Markdown", "TeX", "Hack"}, armorPriority...)
	for _, l := range langs {
		if len(armor) >= 4 {
			break
		}
		if !slices.Contains(notArmor, l.name) {
			addArmor(l)
		}
	}
	slices.SortStableFunc(armor, byLevel)

	tools = slices.Clone(tools)
	slices.SortStableFunc(tools, func(a, b tool) int {
		return cmp.Or(cmp.Compare(b.repos, a.repos), cmp.Compare(b.hits, a.hits))
	})
	for _, t := range tools {
		spells = append(spells, gear{t.label, fmt.Sprintf("%d repos", t.repos), min(99, 40+t.repos*15)})
	}
	spells = append(spells, researchSpells...)

	return top3(weapons), top3(armor), top3(spells)
}

func renderLoadout(tools []tool, langs []count) string {
	const width, height = 920, 320
	weapons, armor, spells := buildLoadout(tools, langs)

	s := newWindow(width, height, "RPG loadout inventory")
	s.text(36, 44, textStyle{fill: colorCream, size: 18, bold: true}, "どうぐ / LOADOUT")
	s.text(width-36, 44, textStyle{fill: colorCyan, size: 11, anchor: "end"}, "ぶき=ハード · よろい=スタック · じゅもん=AI/研究")

	for _, col := range []struct {
		title, sub string
		x          int
		accent     string
		items      []gear
	}{
		{"ぶき", "HARDWARE", 36, colorPink, weapons},
		{"よろい", "STACK", 328, colorCyan, armor},
		{"じゅもん", "AI / MAGIC", 620, colorCream, spells},
	} {
		x := col.x
		s.rect(x, 58, 264, 238, colorCream)
		s.rect(x+6, 64, 252, 226, colorSlot)
		s.rect(x+6, 64, 252, 32, col.accent)
		s.text(x+132, 86, textStyle{fill: colorBG, size: 16, anchor: "middle", bold: true}, col.title)
		s.text(x+132, 112, textStyle{fill: colorMuted, size: 10, anchor: "middle"}, col.sub)
		for i, g := range col.items {
			y := 124 + i*50
			s.rect(x+18, y, 228, 42, colorCream)
			s.rect(x+22, y+4, 220, 34, "#14141E")
			s.rect(x+28, y+11, 20, 20, col.accent)
			s.text(x+56, y+18, textStyle{fill: colorText, size: 13, bold: true}, truncate(g.name, 16))
			s.text(x+56, y+32, textStyle{fill: colorMuted, size: 10}, fmt.Sprintf("LV%d · %s", g.level, g.sub))
		}
	}
	return s.String()
}

func isNight(hour int) bool { return hour >= 22 || hour < 6 }

func renderHourRing(hours hourHist) string {
	const (
		size       = 420
		cx, cy     = 210, 220
		rOut, rIn  = 150, 88
		rMin       = rIn + 18
		hourRadian = 2 * math.Pi / 24
	)
	peak, night := 0, 0
	for h, n := range hours {
		if n > hours[peak] {
			peak = h
		}
		if isNight(h) {
			night += n
		}
	}
	nightPct := int(math.RoundToEven(100 * float64(night) / float64(max(hours.total(), 1))))
	at := func(r, angle float64) string {
		return fmt.Sprintf("%.2f,%.2f", cx+r*math.Cos(angle), cy+r*math.Sin(angle))
	}

	s := newWindow(size, size, "Commit hour ring")
	s.text(32, 44, textStyle{fill: colorCream, size: 16, bold: true}, "じかんたい")
	s.text(size-32, 44, textStyle{fill: colorCyan, size: 11, anchor: "end"}, "JST COMMIT RING")

	for h, n := range hours {
		start := -math.Pi/2 + float64(h)*hourRadian
		end := start + hourRadian
		fill, alpha, r := "#22222C", 0.55, float64(rMin)
		if n > 0 {
			t := float64(n) / float64(hours[peak])
			fill, alpha, r = colorCyan, 0.35+0.65*t, rMin+(rOut-rMin)*t
			if isNight(h) {
				fill = colorPink
			}
		}
		s.add(`<path d="M%s L%s A%.2f,%.2f 0 0 1 %s L%s A%.2f,%.2f 0 0 0 %s Z" fill="%s" fill-opacity="%.2f" stroke="%s" stroke-width="1"/>`,
			at(rIn, start), at(r, start), r, r, at(r, end), at(rIn, end), float64(rIn), float64(rIn), at(rIn, start), fill, alpha, colorBG)
	}

	for i, label := range []string{"0", "6", "12", "18"} {
		angle := -math.Pi/2 + float64(i)*math.Pi/2
		x := fmt.Sprintf("%.1f", cx+(rOut+18)*math.Cos(angle))
		y := fmt.Sprintf("%.1f", cy+(rOut+18)*math.Sin(angle)+4)
		s.text(x, y, textStyle{fill: colorMuted, size: 11, anchor: "middle"}, label)
	}

	s.add(`<circle cx="%d" cy="%d" r="%d" fill="%s" stroke="%s" stroke-width="2"/>`, cx, cy, rIn-6, colorSlot, colorCream)
	s.text(cx, cy-18, textStyle{fill: colorPink, size: 12, anchor: "middle", bold: true}, "さいこう")
	s.text(cx, cy+6, textStyle{fill: colorText, size: 28, anchor: "middle", bold: true}, fmt.Sprintf("%02d:00", peak))
	s.text(cx, cy+28, textStyle{fill: colorCyan, size: 11, anchor: "middle"}, fmt.Sprintf("%d commits", hours[peak]))
	s.text(cx, cy+46, textStyle{fill: colorCream, size: 11, anchor: "middle"}, fmt.Sprintf("よる %d%%", nightPct))
	return s.String()
}
