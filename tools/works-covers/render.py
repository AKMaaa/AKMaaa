#!/usr/bin/env python3
"""Compose designed case covers from live site screenshots."""

from __future__ import annotations

import subprocess
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "public" / "images" / "works"
SRC = Path("/tmp/akm-works/live")
SIZE = (1600, 1000)


def rounded_mask(size: tuple[int, int], radius: int) -> Image.Image:
    mask = Image.new("L", size, 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, size[0] - 1, size[1] - 1), radius=radius, fill=255)
    return mask


def cover_crop(im: Image.Image, box: tuple[int, int]) -> Image.Image:
    target_ratio = box[0] / box[1]
    ratio = im.width / im.height
    if ratio > target_ratio:
        width = int(im.height * target_ratio)
        left = (im.width - width) // 2
        im = im.crop((left, 0, left + width, im.height))
    else:
        height = int(im.width / target_ratio)
        top = max(0, (im.height - height) // 5)
        im = im.crop((0, top, im.width, top + height))
    return im.resize(box, Image.Resampling.LANCZOS)


def render(name: str, source: Path, bg: tuple[int, int, int], bar: tuple[int, int, int]) -> Path:
    canvas = Image.new("RGB", SIZE, bg)
    shot = cover_crop(Image.open(source).convert("RGB"), (1320, 760))
    window = Image.new("RGB", (1320, 808), (255, 255, 255))
    draw = ImageDraw.Draw(window)
    draw.rectangle((0, 0, 1320, 48), fill=bar)
    for i, color in enumerate(((232, 96, 86), (232, 184, 74), (92, 184, 112))):
        x = 22 + i * 22
        draw.ellipse((x, 16, x + 14, 30), fill=color)
    window.paste(shot, (0, 48))

    shadow = Image.new("RGBA", SIZE, (0, 0, 0, 0))
    shade = Image.new("RGBA", window.size, (20, 18, 16, 70))
    shade.putalpha(rounded_mask(window.size, 28).point(lambda p: int(p * 0.28)))
    shadow.paste(shade, (148, 118), shade)
    shadow = shadow.filter(ImageFilter.GaussianBlur(18))

    frame = Image.new("RGBA", window.size)
    frame.paste(window, (0, 0))
    frame.putalpha(rounded_mask(window.size, 22))

    composed = canvas.convert("RGBA")
    composed.alpha_composite(shadow)
    composed.alpha_composite(frame, (140, 96))
    rgb = composed.convert("RGB")

    OUT.mkdir(parents=True, exist_ok=True)
    png = OUT / f"{name}.png"
    webp = OUT / f"{name}.webp"
    rgb.save(png, "PNG")
    subprocess.run(
        ["cwebp", "-q", "90", str(png), "-o", str(webp)],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    png.unlink()
    return webp


def main() -> None:
    jobs = [
        ("aiedu-japan", SRC / "aiedu.png", (244, 241, 234), (250, 248, 244)),
        ("upskilling", SRC / "upskilling.png", (18, 24, 48), (28, 34, 58)),
        ("cotoi", SRC / "cotoi-full.png", (236, 240, 248), (248, 249, 252)),
        ("yoyaku-note", SRC / "yoyaku.png", (242, 240, 236), (250, 249, 247)),
    ]
    for name, source, bg, bar in jobs:
        print(render(name, source, bg, bar))


if __name__ == "__main__":
    main()
