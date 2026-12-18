import os
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
PUBLIC_DIR = ROOT / "public"
ANDROID_RES = ROOT / "android" / "app" / "src" / "main" / "res"


def find_bold_font(size: int) -> ImageFont.FreeTypeFont | ImageFont.ImageFont:
    candidates = [
        r"C:\Windows\Fonts\segoeuib.ttf",
        r"C:\Windows\Fonts\arialbd.ttf",
        r"C:\Windows\Fonts\calibrib.ttf",
        r"C:\Windows\Fonts\verdanab.ttf",
    ]
    for path in candidates:
        if os.path.exists(path):
            return ImageFont.truetype(path, size=size)
    return ImageFont.load_default()


def draw_vertical_gradient(img: Image.Image, top_rgb, mid_rgb, bot_rgb):
    w, h = img.size
    draw = ImageDraw.Draw(img)
    for y in range(h):
        t = y / max(1, h - 1)
        if t < 0.55:
            u = t / 0.55
            c = tuple(int(top_rgb[i] + (mid_rgb[i] - top_rgb[i]) * u) for i in range(3))
        else:
            u = (t - 0.55) / 0.45
            c = tuple(int(mid_rgb[i] + (bot_rgb[i] - mid_rgb[i]) * u) for i in range(3))
        draw.line([(0, y), (w, y)], fill=c + (255,))


def render_icon_master(size: int = 1024, mask_shape: str = "square", pad_ratio: float = 0.0) -> Image.Image:
    base = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    if mask_shape != "foreground":
        draw_vertical_gradient(base, (239, 45, 59), (200, 25, 36), (139, 14, 24))

    draw = ImageDraw.Draw(base)

    # Top glossy candy-glass arc highlight
    if mask_shape != "foreground":
        overlay = Image.new("RGBA", (size, size), (0, 0, 0, 0))
        odraw = ImageDraw.Draw(overlay)
        odraw.ellipse(
            [-int(size * 0.25), -int(size * 0.52), int(size * 1.25), int(size * 0.46)],
            fill=(255, 255, 255, 58),
        )
        base = Image.alpha_composite(base, overlay)
        draw = ImageDraw.Draw(base)

        # Subtle golden inner frame for rounded/square icons
        margin = int(size * 0.05)
        radius = int(size * 0.18)
        if mask_shape == "round":
            draw.ellipse(
                [margin, margin, size - margin, size - margin],
                outline=(255, 224, 102, 155),
                width=max(4, size // 64),
            )
        else:
            draw.rounded_rectangle(
                [margin, margin, size - margin, size - margin],
                radius=radius,
                outline=(255, 224, 102, 155),
                width=max(4, size // 64),
            )

    scale = 1.0 - pad_ratio * 2.0
    cx = size // 2

    # Main Golden "B" emblem with 3D deep crimson drop shadow
    b_font = find_bold_font(int(size * 0.56 * scale))
    b_text = "B"
    bbox = draw.textbbox((0, 0), b_text, font=b_font)
    bw = bbox[2] - bbox[0]
    bh = bbox[3] - bbox[1]
    bx = cx - bw // 2 - bbox[0]
    by = int(size * 0.41) - bh // 2 - bbox[1]
    shadow_off = max(4, int(size * 0.022 * scale))

    draw.text((bx, by + shadow_off), b_text, font=b_font, fill=(92, 8, 16, 235))
    draw.text((bx, by), b_text, font=b_font, fill=(255, 226, 102, 255))

    # Deep Navy & Gold "VN" badge pill underneath
    pill_w = int(size * 0.36 * scale)
    pill_h = int(size * 0.135 * scale)
    px0 = cx - pill_w // 2
    py0 = int(size * (0.69 if mask_shape != "foreground" else 0.65))
    px1 = cx + pill_w // 2
    py1 = py0 + pill_h
    draw.rounded_rectangle(
        [px0, py0 + max(2, size // 128), px1, py1 + max(2, size // 128)],
        radius=pill_h // 2,
        fill=(70, 8, 15, 210),
    )
    draw.rounded_rectangle(
        [px0, py0, px1, py1],
        radius=pill_h // 2,
        fill=(15, 37, 68, 255),
        outline=(255, 224, 102, 255),
        width=max(3, int(size * 0.011 * scale)),
    )

    vn_font = find_bold_font(int(pill_h * 0.66))
    vn_bbox = draw.textbbox((0, 0), "VN", font=vn_font)
    vw = vn_bbox[2] - vn_bbox[0]
    vh = vn_bbox[3] - vn_bbox[1]
    draw.text(
        (cx - vw // 2 - vn_bbox[0], py0 + (pill_h - vh) // 2 - vn_bbox[1]),
        "VN",
        font=vn_font,
        fill=(255, 226, 102, 255),
    )

    if mask_shape == "rounded":
        mask = Image.new("L", (size, size), 0)
        ImageDraw.Draw(mask).rounded_rectangle([0, 0, size, size], radius=int(size * 0.22), fill=255)
        out = Image.new("RGBA", (size, size), (0, 0, 0, 0))
        out.paste(base, (0, 0), mask)
        return out

    if mask_shape == "round":
        mask = Image.new("L", (size, size), 0)
        ImageDraw.Draw(mask).ellipse([0, 0, size, size], fill=255)
        out = Image.new("RGBA", (size, size), (0, 0, 0, 0))
        out.paste(base, (0, 0), mask)
        return out

    return base


def render_splash(width: int, height: int) -> Image.Image:
    img = Image.new("RGBA", (width, height), (200, 25, 36, 255))
    draw_vertical_gradient(img, (226, 36, 48), (185, 22, 34), (118, 12, 22))
    draw = ImageDraw.Draw(img)

    min_dim = min(width, height)
    badge_size = int(min_dim * 0.42)
    badge = render_icon_master(badge_size, mask_shape="rounded")
    bx = (width - badge_size) // 2
    by = int(height * 0.34) - badge_size // 2
    img.alpha_composite(badge, (bx, by))

    title_font = find_bold_font(max(24, int(min_dim * 0.11)))
    sub_font = find_bold_font(max(14, int(min_dim * 0.042)))

    title = "BILIFE VN"
    tb = draw.textbbox((0, 0), title, font=title_font)
    tw = tb[2] - tb[0]
    ty = by + badge_size + int(min_dim * 0.07)
    draw.text(((width - tw) // 2 - tb[0], ty + 4), title, font=title_font, fill=(92, 8, 16, 230))
    draw.text(((width - tw) // 2 - tb[0], ty), title, font=title_font, fill=(255, 226, 102, 255))

    sub = "MÔ PHỎNG KIẾP NGƯỜI VIỆT NAM"
    sb = draw.textbbox((0, 0), sub, font=sub_font)
    sw = sb[2] - sb[0]
    sy = ty + (tb[3] - tb[1]) + int(min_dim * 0.045)
    draw.text(((width - sw) // 2 - sb[0], sy), sub, font=sub_font, fill=(255, 241, 242, 235))

    return img.convert("RGB")


def main():
    PUBLIC_DIR.mkdir(parents=True, exist_ok=True)
    master_rounded = render_icon_master(1024, mask_shape="rounded")
    master_rounded.resize((512, 512), Image.Resampling.LANCZOS).save(PUBLIC_DIR / "icon-512.png")
    master_rounded.resize((192, 192), Image.Resampling.LANCZOS).save(PUBLIC_DIR / "icon-192.png")
    print("Generated public/icon-192.png & public/icon-512.png")

    if not ANDROID_RES.exists():
        print("Android res folder not yet created; skipping Android mipmaps for now.")
        return

    master_square = render_icon_master(1024, mask_shape="square")
    master_round = render_icon_master(1024, mask_shape="round")
    master_fg = render_icon_master(1024, mask_shape="foreground", pad_ratio=0.19)

    mipmaps = {
        "mipmap-mdpi": (48, 108),
        "mipmap-hdpi": (72, 162),
        "mipmap-xhdpi": (96, 216),
        "mipmap-xxhdpi": (144, 324),
        "mipmap-xxxhdpi": (192, 432),
    }

    for folder, (icon_px, fg_px) in mipmaps.items():
        d = ANDROID_RES / folder
        d.mkdir(parents=True, exist_ok=True)
        master_square.resize((icon_px, icon_px), Image.Resampling.LANCZOS).save(d / "ic_launcher.png")
        master_round.resize((icon_px, icon_px), Image.Resampling.LANCZOS).save(d / "ic_launcher_round.png")
        master_fg.resize((fg_px, fg_px), Image.Resampling.LANCZOS).save(d / "ic_launcher_foreground.png")

    # Set adaptive icon background color XML to Crimson Red
    bg_xml = ANDROID_RES / "values" / "ic_launcher_background.xml"
    bg_xml.parent.mkdir(parents=True, exist_ok=True)
    bg_xml.write_text(
        '<?xml version="1.0" encoding="utf-8"?>\n'
        '<resources>\n'
        '    <color name="ic_launcher_background">#C81924</color>\n'
        '</resources>\n',
        encoding="utf-8",
    )

    # Splash screens for Capacitor SplashScreen plugin
    splash_targets = {
        "drawable": (480, 800),
        "drawable-port-mdpi": (320, 480),
        "drawable-port-hdpi": (480, 800),
        "drawable-port-xhdpi": (720, 1280),
        "drawable-port-xxhdpi": (960, 1600),
        "drawable-port-xxxhdpi": (1280, 1920),
        "drawable-land-mdpi": (480, 320),
        "drawable-land-hdpi": (800, 480),
        "drawable-land-xhdpi": (1280, 720),
        "drawable-land-xxhdpi": (1600, 960),
        "drawable-land-xxxhdpi": (1920, 1280),
    }
    for folder, (w, h) in splash_targets.items():
        d = ANDROID_RES / folder
        d.mkdir(parents=True, exist_ok=True)
        render_splash(w, h).save(d / "splash.png", optimize=True)

    print("Generated all Android mipmap icons & splash screens!")


if __name__ == "__main__":
    main()
