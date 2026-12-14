#!/usr/bin/env python3
"""Generate the 1200x630 link-preview (Open Graph) images: one per country page, one per city page,
and the site-wide default.

Usage:   python3 scripts/generate-og-images.py        (needs Pillow: pip install pillow)
Output:  public/images/og/countries/<page-folder>.jpg        (country pages)
         public/images/og/cities/study-abroad-from-<city>.jpg (city landing pages)
         public/images/og/admizz-default.jpg                  (layout default + pages without their own image)
         (commit the results)

Fonts in scripts/og-fonts are static copies of the site's Rubik / Montserrat (OFL),
so the images match the website. Colors per country mirror each page's `flagColors`.
"""

from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"
FONTS = ROOT / "scripts" / "og-fonts"
OG_DIR = PUBLIC / "images" / "og"
OUT_DIR = OG_DIR / "countries"
CITY_DIR = OG_DIR / "cities"
LOGO = PUBLIC / "images/logos/Admizz-Education-New-Logo-For-Dark-Background-1.png-1-1024x331.webp"

W, H = 1200, 630
LEFT = 72
MAX_TITLE_WIDTH = 640

NAVY = (0, 19, 83)
BLUE_DARK = (13, 18, 130)  # site tokens: navy #001353, blue-dark #0D1282
GOLD = (252, 183, 48)
BRAND_BAR = ["#FDED22", "#FCB730", "#31429C"]  # yellow -> golden -> blue-royal (accent bar for non-country images)

# (page folder, name shown on the image, photo under public/, flag colors)
COUNTRIES = [
    ("study-in-the-uk", "THE UK", "images/hero/uk-hero.jpg", ["#012169", "#C8102E"]),
    ("study-in-the-usa", "THE USA", "images/hero/usa-hero.jpg", ["#0A3161", "#B31942"]),
    ("study-in-canada", "CANADA", "images/hero/canada-hero.jpg", ["#D52B1E", "#8C1B14"]),
    ("study-in-australia", "AUSTRALIA", "images/hero/australia-hero.jpg", ["#012169", "#E4002B"]),
    ("study-in-newzealand", "NEW ZEALAND", "images/hero/newzealand-hero.webp", ["#00247D", "#CC142B"]),
    ("study-in-france", "FRANCE", "images/hero/france-hero.jpg", ["#0055A4", "#EF4135"]),
    ("study-in-germany", "GERMANY", "images/hero/germany-hero.jpg", ["#2B2B2B", "#DD0000", "#E0A800"]),
    ("study-in-denmark", "DENMARK", "images/hero/denmark-hero.jpg", ["#C8102E", "#8E0B20"]),
    ("study-in-finland", "FINLAND", "images/destinations/finland1.jpg", ["#003580", "#1E5BB8"]),
    ("study-in-india", "INDIA", "images/hero/india-hero.jpg", ["#E8751A", "#138808"]),
    ("study-in-nepal", "NEPAL", "images/hero/nepal-hero.jpg", ["#DC143C", "#9E0F2A"]),
    ("study-in-south-korea", "SOUTH KOREA", "images/hero/south-korea-hero.jpg", ["#CD2E3A", "#0047A0"]),
    ("study-in-dubai", "UAE", "images/hero/dubai-hero.jpg", ["#00732F", "#C8102E"]),
]


# (city slug, name shown on the image, photo under public/, vertical focus 0..1 of the crop window)
CITIES = [
    ("janakpur", "JANAKPUR", "images/cities/janakpur-landmark.jpg", 0.30),
    ("birgunj", "BIRGUNJ", "images/cities/birgunj-gateway.jpg", 0.62),
]


def font(name: str, size: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(str(FONTS / name), size)


def hex_rgb(h: str) -> tuple[int, int, int]:
    h = h.lstrip("#")
    return tuple(int(h[i : i + 2], 16) for i in (0, 2, 4))


def cover(img: Image.Image, w: int, h: int, focus_y: float = 0.5) -> Image.Image:
    """Resize and crop to fill w x h (centred; focus_y moves the crop window up/down for tall photos)."""
    scale = max(w / img.width, h / img.height)
    img = img.resize((round(img.width * scale), round(img.height * scale)), Image.LANCZOS)
    left = (img.width - w) // 2
    top = (img.height - h) // 2 if focus_y == 0.5 else round((img.height - h) * focus_y)  # 0.5 keeps the original integer centring
    return img.crop((left, top, left + w, top + h))


# Pale photos need a stronger overlay on the right so they don't look washed out
RIGHT_ALPHA = {"study-in-australia": 0.62}


def side_gradient(right: float = 0.30) -> Image.Image:
    """Navy overlay, strong on the left (text side), light on the right (photo side)."""
    stops = [(0.0, 0.95), (0.5, 0.82 if right < 0.5 else 0.78), (1.0, right)]
    alphas = []
    for x in range(W):
        t = x / (W - 1)
        for (t0, a0), (t1, a1) in zip(stops, stops[1:]):
            if t0 <= t <= t1:
                a = a0 + (a1 - a0) * (t - t0) / (t1 - t0)
                break
        alphas.append(round(a * 255))
    mask = Image.new("L", (W, 1))
    mask.putdata(alphas)
    mask = mask.resize((W, H), Image.NEAREST)
    layer = Image.new("RGBA", (W, H), NAVY + (0,))
    layer.putalpha(mask)
    return layer


def flag_bar(colors: list[str], w: int = 180, h: int = 8) -> Image.Image:
    rgb = [hex_rgb(c) for c in colors]
    bar = Image.new("RGB", (w, h))
    px = bar.load()
    for x in range(w):
        t = x / (w - 1) * (len(rgb) - 1)
        i = min(int(t), len(rgb) - 2)
        f = t - i
        c = tuple(round(rgb[i][k] + (rgb[i + 1][k] - rgb[i][k]) * f) for k in range(3))
        for y in range(h):
            px[x, y] = c
    mask = Image.new("L", (w * 4, h * 4), 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, w * 4 - 1, h * 4 - 1), radius=h * 2, fill=255)
    out = bar.convert("RGBA")
    out.putalpha(mask.resize((w, h), Image.LANCZOS))
    return out


def brand_background() -> Image.Image:
    """Photo-free background for the site default: navy -> blue-dark, with the hero's yellow / blue / green pills."""
    bg = Image.new("RGB", (W, H))
    px = bg.load()
    for x in range(W):
        for y in range(H):
            t = min(1.0, max(0.0, (x * 0.8 + y * 0.6) / (W * 0.8 + H * 0.6)))
            px[x, y] = tuple(round(NAVY[k] + (BLUE_DARK[k] - NAVY[k]) * t) for k in range(3))
    img = bg.convert("RGBA")
    pills = Image.new("RGBA", (W * 2, H * 2), (0, 0, 0, 0))
    d = ImageDraw.Draw(pills)
    for (x0, y0, x1, y1, colour) in [
        (700, 96, 1230, 236, (253, 237, 34, 235)),
        (760, 262, 1290, 402, (49, 140, 255, 235)),
        (700, 428, 1230, 568, (34, 170, 90, 235)),
    ]:
        d.rounded_rectangle((x0 * 2, y0 * 2, x1 * 2, y1 * 2), radius=140, fill=colour)
    img.alpha_composite(pills.resize((W, H), Image.LANCZOS))
    # keep the left (text) side clean
    img.alpha_composite(side_gradient(0.10))
    return img


def build(
    folder: str,
    name: str,
    photo: str | None,
    colors: list[str],
    *,
    eyebrow: str = "STUDY IN",
    out: Path | None = None,
    focus_y: float = 0.5,
    tagline: str = "Universities · Scholarships · Visa guidance",
) -> None:
    if photo:
        img = cover(Image.open(PUBLIC / photo).convert("RGB"), W, H, focus_y).convert("RGBA")
        img.alpha_composite(side_gradient(RIGHT_ALPHA.get(folder, 0.30)))
    else:
        img = brand_background()

    logo = Image.open(LOGO).convert("RGBA")
    logo = logo.resize((250, round(logo.height * 250 / logo.width)), Image.LANCZOS)
    img.alpha_composite(logo, (LEFT, 52))

    draw = ImageDraw.Draw(img)

    # fit the country name to the text column
    size = 120
    while size > 56:
        title_font = font("OGRubik-Bold.ttf", size)
        if draw.textlength(name, font=title_font) <= MAX_TITLE_WIDTH:
            break
        size -= 4
    eyebrow_font = font("OGMontserrat-SemiBold.ttf", 36)
    tag_font = font("OGMontserrat-Medium.ttf", 28)
    domain_font = font("OGMontserrat-Medium.ttf", 24)

    cap = lambda f: -f.getbbox("H", anchor="ls")[1]  # cap height in px
    gap_eyebrow, gap_title, bar_h, gap_bar = 20, 28, 8, 34
    stack = cap(eyebrow_font) + gap_eyebrow + cap(title_font) + gap_title + bar_h + gap_bar + cap(tag_font)
    y = (H - stack) // 2 + 20

    # eyebrow with letter spacing
    x = LEFT
    y += cap(eyebrow_font)
    for ch in eyebrow:
        draw.text((x, y), ch, font=eyebrow_font, fill=GOLD + (255,), anchor="ls")
        x += draw.textlength(ch, font=eyebrow_font) + 3
    y += gap_eyebrow + cap(title_font)
    draw.text((LEFT, y), name, font=title_font, fill=(255, 255, 255, 255), anchor="ls")
    y += gap_title
    img.alpha_composite(flag_bar(colors), (LEFT, y))
    y += bar_h + gap_bar + cap(tag_font)
    draw.text((LEFT, y), tagline, font=tag_font, fill=(255, 255, 255, 224), anchor="ls")
    draw.text((LEFT, H - 44), "admizzeducation.com", font=domain_font, fill=(255, 255, 255, 179), anchor="ls")

    out = out or OUT_DIR / f"{folder}.jpg"
    out.parent.mkdir(parents=True, exist_ok=True)
    img.convert("RGB").save(out, "JPEG", quality=82, optimize=True, progressive=True)
    print(f"{out.relative_to(PUBLIC)}  {out.stat().st_size // 1024} KB")


if __name__ == "__main__":
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    for args in COUNTRIES:
        build(*args)
    for slug, name, photo, focus in CITIES:
        build(slug, name, photo, BRAND_BAR, eyebrow="STUDY ABROAD FROM", out=CITY_DIR / f"study-abroad-from-{slug}.jpg", focus_y=focus)
    # Site default: no photo of a person; used by layout.tsx and every page without an image of its own
    build("admizz-default", "ADMIZZ", None, BRAND_BAR, eyebrow="STUDY ABROAD WITH", out=OG_DIR / "admizz-default.jpg")
