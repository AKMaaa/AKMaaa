#!/usr/bin/env python3
"""Render scientific figures for the research gallery."""

from __future__ import annotations

import shutil
import subprocess
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "public" / "images" / "research"
SIZE = 1800
SCALE = 2

INK = (28, 25, 23)
SECONDARY = (68, 64, 60)
MUTED = (112, 106, 98)
LINE = (196, 188, 176)
AXIS = (72, 66, 60)
PAPER = (247, 245, 241)
PANEL = (255, 255, 255)
PRE = (176, 168, 156)
POST = (36, 32, 29)
BAR = (44, 40, 37)
SOFT = (148, 140, 130)

ARIAL = "/System/Library/Fonts/Supplemental/Arial.ttf"
ARIAL_B = "/System/Library/Fonts/Supplemental/Arial Bold.ttf"
GEORGIA = "/System/Library/Fonts/Supplemental/Georgia.ttf"
GEORGIA_I = "/System/Library/Fonts/Supplemental/Georgia Italic.ttf"
SANS = "/System/Library/Fonts/ヒラギノ角ゴシック W3.ttc"
SANS_B = "/System/Library/Fonts/ヒラギノ角ゴシック W6.ttc"
MINCHO = "/System/Library/Fonts/ヒラギノ明朝 ProN.ttc"


def font(path: str, size: int, index: int = 0) -> ImageFont.FreeTypeFont:
    if path.endswith(".ttc"):
        return ImageFont.truetype(path, size * SCALE, index=index)
    return ImageFont.truetype(path, size * SCALE)


def faces(lang: str) -> dict[str, ImageFont.FreeTypeFont]:
    if lang == "ja":
        return {
            "title": font(MINCHO, 52),
            "title_sm": font(MINCHO, 48),
            "label": font(SANS, 40),
            "label_b": font(SANS_B, 40),
            "small": font(SANS, 32),
            "tick": font(SANS, 28),
            "caption": font(MINCHO, 34),
            "step": font(SANS, 36),
            "step_b": font(SANS_B, 36),
        }
    return {
        "title": font(GEORGIA, 60),
        "title_sm": font(GEORGIA, 58),
        "label": font(ARIAL, 38),
        "label_b": font(ARIAL_B, 38),
        "small": font(ARIAL, 32),
        "tick": font(ARIAL, 30),
        "caption": font(GEORGIA_I, 34),
        "step": font(ARIAL, 42),
        "step_b": font(ARIAL_B, 42),
    }


class Canvas:
    def __init__(self) -> None:
        self.im = Image.new("RGB", (SIZE * SCALE, SIZE * SCALE), PAPER)
        self.d = ImageDraw.Draw(self.im)
        self.s = SCALE

    def xy(self, n: float) -> int:
        return int(round(n * self.s))

    def rect(self, x: float, y: float, w: float, h: float, fill=None, outline=None, width: int = 1) -> None:
        self.d.rectangle(
            [self.xy(x), self.xy(y), self.xy(x + w), self.xy(y + h)],
            fill=fill,
            outline=outline,
            width=max(1, width * self.s) if outline else 0,
        )

    def line(self, x1: float, y1: float, x2: float, y2: float, fill=AXIS, width: int = 2) -> None:
        self.d.line(
            [self.xy(x1), self.xy(y1), self.xy(x2), self.xy(y2)],
            fill=fill,
            width=max(1, width * self.s),
        )

    def text(self, x: float, y: float, value: str, face: ImageFont.FreeTypeFont, fill=INK) -> None:
        self.d.text((self.xy(x), self.xy(y)), value, font=face, fill=fill)

    def text_size(self, value: str, face: ImageFont.FreeTypeFont) -> tuple[int, int]:
        box = self.d.textbbox((0, 0), value, font=face)
        return box[2] - box[0], box[3] - box[1]

    def center_text(self, cx: float, y: float, value: str, face: ImageFont.FreeTypeFont, fill=INK) -> None:
        w, _ = self.text_size(value, face)
        self.d.text((self.xy(cx) - w / 2, self.xy(y)), value, font=face, fill=fill)

    def right_text(self, x: float, y: float, value: str, face: ImageFont.FreeTypeFont, fill=INK) -> None:
        w, _ = self.text_size(value, face)
        self.d.text((self.xy(x) - w, self.xy(y)), value, font=face, fill=fill)

    def save(self, name: str) -> Path:
        OUT.mkdir(parents=True, exist_ok=True)
        png = OUT / f"{name}.png"
        webp = OUT / f"{name}.webp"
        small = self.im.resize((SIZE, SIZE), Image.Resampling.LANCZOS)
        small.save(png, "PNG")
        cwebp = shutil.which("cwebp") or "/opt/homebrew/bin/cwebp"
        subprocess.run(
            [cwebp, "-q", "92", str(png), "-o", str(webp)],
            check=True,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )
        png.unlink()
        return webp


def render_career(lang: str) -> Path:
    c = Canvas()
    f = faces(lang)
    ja = lang == "ja"

    title = "図　4回の授業後の事前・事後の結果" if ja else "Fig.  Pre–post outcomes after a four-session program"
    subtitle = (
        "日本の中学2年生、n = 59。Gemini 2.5 Flash によるフィードバック。"
        if ja
        else "Japanese eighth graders, n = 59. Gemini 2.5 Flash feedback."
    )
    c.text(90, 70, title, f["title"] if not ja else f["title_sm"], INK)
    c.text(90, 150, subtitle, f["small"], SECONDARY)

    steps = (
        [
            ("1", "関心のある\n職業を選ぶ"),
            ("2", "主な職務を\n挙げる"),
            ("3", "人とAIの役割を\n判断する"),
            ("4", "共生に必要な\n力を書く"),
        ]
        if ja
        else [
            ("1", "Choose an\noccupation"),
            ("2", "List main\njob tasks"),
            ("3", "Judge AI and\nhuman roles"),
            ("4", "Write skills for\ncoexistence"),
        ]
    )
    box_w, box_h, gap = 360, 210, 40
    y0 = 230
    for i, (num, body) in enumerate(steps):
        x = 90 + i * (box_w + gap)
        c.rect(x, y0, box_w, box_h, PANEL, LINE, 2)
        c.text(x + 24, y0 + 22, num, f["step_b"], MUTED)
        for j, line in enumerate(body.split("\n")):
            c.text(x + 24, y0 + 84 + j * 48, line, f["step"], INK)
        if i < len(steps) - 1:
            ax = x + box_w + 8
            c.line(ax, y0 + box_h / 2, ax + gap - 16, y0 + box_h / 2, AXIS, 3)
            c.line(ax + gap - 28, y0 + box_h / 2 - 12, ax + gap - 16, y0 + box_h / 2, AXIS, 3)
            c.line(ax + gap - 28, y0 + box_h / 2 + 12, ax + gap - 16, y0 + box_h / 2, AXIS, 3)

    c.text(90, 500, "調査の結果" if ja else "Survey outcomes", f["label_b"], INK)
    c.line(90, 560, 1710, 560, AXIS, 2)
    c.text(90, 580, "指標" if ja else "Measure", f["label_b"], SECONDARY)
    c.right_text(1710, 580, "事前事後の変化" if ja else "Pre–post change", f["label_b"], SECONDARY)
    c.line(90, 640, 1710, 640, LINE, 2)

    rows = (
        [
            ("AIキャリアへの関心", "上昇", True),
            ("AIキャリアへの意識", "上昇", True),
            ("AIキャリア適応力", "上昇", True),
            ("AI学習の関連性", "上昇", True),
            ("AIへの不安", "有意な変化なし", False),
        ]
        if ja
        else [
            ("AI career interest", "increased", True),
            ("AI career awareness", "increased", True),
            ("AI career adaptability", "increased", True),
            ("AI learning relevance", "increased", True),
            ("AI anxiety", "no significant change", False),
        ]
    )
    for i, (name, result, sig) in enumerate(rows):
        y = 670 + i * 150
        c.text(90, y + 36, name, f["label"], INK)
        mark = f"{result}  *" if sig else result
        c.right_text(1710, y + 36, mark, f["label_b"] if sig else f["label"], INK if sig else SECONDARY)
        c.line(90, y + 120, 1710, y + 120, LINE, 1)

    note = (
        "* 有意な上昇。AIへの不安に有意な変化はなし。"
        if ja
        else "* significant increase. AI anxiety did not change significantly."
    )
    writing = (
        "最終記述はおおむね基準を満たしたが、職務と必要な力の結びつけは難しかった。"
        if ja
        else "Final writing often met the criteria, but linking a task to a skill remained difficult."
    )
    caption = "AIED 2026   ·   事前・事後調査" if ja else "AIED 2026   ·   pre–post survey"
    c.text(90, 1480, note, f["small"], MUTED)
    c.text(90, 1560, writing, f["small"], SECONDARY)
    c.text(90, 1688, caption, f["caption"], MUTED)
    return c.save("career-ai-ja" if ja else "career-ai")


def render_patterns(lang: str) -> Path:
    c = Canvas()
    f = faces(lang)
    ja = lang == "ja"

    c.text(
        80,
        56,
        "図1　AIへの依頼の機能カテゴリ" if ja else "Fig. 1   Functional categories of AI requests",
        f["title"],
        INK,
    )
    c.text(
        80,
        132,
        "少なくとも1件ラベルが付いた学習者93名の記録。" if ja else "Coded logs from 93 learners with at least one label.",
        f["small"],
        SECONDARY,
    )

    rows = (
        [
            ("コード生成", 370),
            ("概念理解", 72),
            ("コード説明", 22),
            ("デバッグ", 21),
            ("数学の問題解決", 1),
            ("最適化", 0),
        ]
        if ja
        else [
            ("Code generation", 370),
            ("Conceptual understanding", 72),
            ("Code explanation", 22),
            ("Debugging", 21),
            ("Math problem solving", 1),
            ("Optimization", 0),
        ]
    )
    plot_x, plot_y, plot_w, plot_h = (560 if ja else 700), 210, (1040 if ja else 900), 620
    max_n = 400
    c.line(plot_x, plot_y, plot_x, plot_y + plot_h, AXIS, 3)
    c.line(plot_x, plot_y + plot_h, plot_x + plot_w, plot_y + plot_h, AXIS, 3)
    for tick_n in (0, 100, 200, 300, 400):
        x = plot_x + plot_w * tick_n / max_n
        c.line(x, plot_y + plot_h, x, plot_y + plot_h + 14, AXIS, 2)
        c.center_text(x, plot_y + plot_h + 22, str(tick_n), f["tick"], SECONDARY)
    c.center_text(
        plot_x + plot_w / 2,
        plot_y + plot_h + 68,
        "コード化された依頼の件数" if ja else "Number of coded requests",
        f["small"],
        SECONDARY,
    )

    row_h = plot_h / len(rows)
    for i, (name, n) in enumerate(rows):
        y = plot_y + i * row_h + 18
        c.right_text(plot_x - 36, y + 18, name, f["label"], INK)
        width = 0 if n == 0 else max(6, plot_w * n / max_n)
        if n:
            c.rect(plot_x, y + 10, width, 52, BAR if i == 0 else SOFT)
        c.text(plot_x + width + 16, y + 16, str(n), f["label_b"], INK)

    c.text(
        80,
        980,
        "図2　プログラミング経験とのSpearman相関" if ja else "Fig. 2   Spearman correlations with programming experience",
        f["title"],
        INK,
    )
    c.text(80, 1056, "n = 93.  * p < .05", f["small"], SECONDARY)

    corr_x, corr_y, corr_w = (700 if ja else 760), 1140, (920 if ja else 860)
    zero = corr_x + corr_w / 2
    c.line(corr_x, corr_y + 150, corr_x + corr_w, corr_y + 150, AXIS, 3)
    c.line(zero, corr_y + 20, zero, corr_y + 280, LINE, 2)
    for rho, lab in ((-0.4, "−0.4"), (-0.2, "−0.2"), (0.0, "0"), (0.2, "0.2"), (0.4, "0.4")):
        x = zero + (corr_w / 2) * (rho / 0.4)
        c.line(x, corr_y + 150, x, corr_y + 166, AXIS, 2)
        c.center_text(x, corr_y + 176, lab, f["tick"], SECONDARY)
    c.center_text(zero, corr_y + 220, "Spearman  ρ", f["small"], SECONDARY)

    points = (
        [
            ("コード生成の比率", -0.26, corr_y + 50),
            ("概念理解", 0.24, corr_y + 110),
        ]
        if ja
        else [
            ("Code generation ratio", -0.26, corr_y + 50),
            ("Conceptual understanding", 0.24, corr_y + 110),
        ]
    )
    for name, rho, y in points:
        c.right_text(corr_x - 24, y - 16, name, f["label"], INK)
        x = zero + (corr_w / 2) * (rho / 0.4)
        c.line(zero, y, x, y, SOFT, 3)
        r = 16
        c.d.ellipse(
            [c.xy(x - r), c.xy(y - r), c.xy(x + r), c.xy(y + r)],
            fill=BAR,
        )
        tag = f"{rho:.2f}*"
        if rho < 0:
            c.right_text(x - 28, y - 18, tag, f["label_b"], INK)
        else:
            c.text(x + 28, y - 18, tag, f["label_b"], INK)

    caption = "AI-CTE-STEM 2026   ·   micro:bit の6回単元" if ja else "AI-CTE-STEM 2026   ·   six-session micro:bit unit"
    c.text(80, 1688, caption, f["caption"], MUTED)
    return c.save("genai-patterns-ja" if ja else "genai-patterns")


def render_jhs(lang: str) -> Path:
    c = Canvas()
    f = faces(lang)
    ja = lang == "ja"

    c.text(
        80,
        56,
        "図　ChatGPT Literacy Scale の事前と事後" if ja else "Fig.  ChatGPT Literacy Scale, pre and post",
        f["title_sm"],
        INK,
    )
    c.text(
        80,
        130,
        "対応のあるt検定、n = 38。5件法。誤差棒は標準偏差。"
        if ja
        else "Paired t-tests, n = 38. Five-point Likert scale. Error bars show SD.",
        f["small"],
        SECONDARY,
    )

    factors = (
        [
            ("批判的評価", 3.38, 0.57, 3.69, 0.72, "*"),
            ("コミュニケーション\nの熟達", 3.18, 0.73, 3.72, 0.81, "***"),
            ("創造的活用", 3.37, 0.79, 3.77, 0.78, "*"),
        ]
        if ja
        else [
            ("Critical\nEvaluation", 3.38, 0.57, 3.69, 0.72, "*"),
            ("Communication\nProficiency", 3.18, 0.73, 3.72, 0.81, "***"),
            ("Creative\nApplication", 3.37, 0.79, 3.77, 0.78, "*"),
        ]
    )

    left, right, top, bottom = 220, 1680, 240, 1280
    y_min, y_max = 1.0, 5.0

    def y_of(value: float) -> float:
        return bottom - (bottom - top) * (value - y_min) / (y_max - y_min)

    c.line(left, top, left, bottom, AXIS, 3)
    c.line(left, bottom, right, bottom, AXIS, 3)
    for score in (1, 2, 3, 4, 5):
        y = y_of(score)
        c.line(left - 12, y, left, y, AXIS, 2)
        c.line(left, y, right, y, LINE, 1)
        c.right_text(left - 24, y - 16, str(score), f["tick"], SECONDARY)
    c.text(70, 700, "平均" if ja else "Mean", f["small"], SECONDARY)

    group_w = (right - left) / len(factors)
    bar_w = 110
    for i, (name, pre_m, pre_sd, post_m, post_sd, star) in enumerate(factors):
        cx = left + group_w * i + group_w / 2
        for mean, sd, fill, dx in (
            (pre_m, pre_sd, PRE, -bar_w - 10),
            (post_m, post_sd, POST, 10),
        ):
            x = cx + dx
            y = y_of(mean)
            c.rect(x, y, bar_w, bottom - y, fill)
            y_hi = y_of(min(5.0, mean + sd))
            y_lo = y_of(max(1.0, mean - sd))
            mid = x + bar_w / 2
            c.line(mid, y_hi, mid, y_lo, INK, 3)
            c.line(mid - 16, y_hi, mid + 16, y_hi, INK, 3)
            c.line(mid - 16, y_lo, mid + 16, y_lo, INK, 3)
        c.center_text(cx + 20, y_of(max(pre_m + pre_sd, post_m + post_sd)) - 48, star, f["label_b"], INK)
        for j, line in enumerate(name.split("\n")):
            c.center_text(cx, bottom + 28 + j * 42, line, f["label"], INK)

    c.rect(220, 1500, 42, 42, PRE)
    c.text(278, 1502, "事前" if ja else "Pre", f["label"], INK)
    c.rect(400, 1500, 42, 42, POST)
    c.text(458, 1502, "事後" if ja else "Post", f["label"], INK)
    c.text(620, 1502, "* p < .05     *** p < .001", f["label"], SECONDARY)
    caption = (
        "ICLEA 2025   ·   中学校、3回の授業"
        if ja
        else "ICLEA 2025   ·   junior high school, three sessions"
    )
    c.text(80, 1688, caption, f["caption"], MUTED)
    return c.save("jhs-problem-ja" if ja else "jhs-problem")


def main() -> None:
    paths = []
    for lang in ("en", "ja"):
        paths.extend((render_career(lang), render_patterns(lang), render_jhs(lang)))
    for path in paths:
        print(path)


if __name__ == "__main__":
    main()
