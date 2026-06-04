"""Generate PNG/ICO app icons from the same design as favicon.svg.

Draws at high resolution and downscales for crisp anti-aliased edges.
Run:  python generate_icons.py
"""

from PIL import Image, ImageDraw

SS = 16          # supersample factor
BASE = 64        # logical icon size
SIZE = BASE * SS

TOP = (21, 49, 94)       # #15315e
BOTTOM = (12, 29, 58)    # #0c1d3a
EMERALD = (59, 130, 246) # #3b82f6 (blue)
BRIGHT = (56, 189, 248)  # #38bdf8 (sky)


def vertical_gradient(size, top, bottom):
    grad = Image.new("RGB", (1, size))
    for y in range(size):
        t = y / (size - 1)
        grad.putpixel((0, y), tuple(
            round(top[i] + (bottom[i] - top[i]) * t) for i in range(3)
        ))
    return grad.resize((size, size))


def ring(draw, cx, cy, r, width, color):
    draw.ellipse([cx - r, cy - r, cx + r, cy + r],
                 outline=color, width=width)


def build():
    cx = cy = SIZE / 2

    # rounded-rect mask
    mask = Image.new("L", (SIZE, SIZE), 0)
    ImageDraw.Draw(mask).rounded_rectangle(
        [0, 0, SIZE - 1, SIZE - 1], radius=15 * SS, fill=255)

    img = Image.new("RGBA", (SIZE, SIZE), (0, 0, 0, 0))
    img.paste(vertical_gradient(SIZE, TOP, BOTTOM), (0, 0))
    img.putalpha(mask)

    # rings drawn on an overlay so we can use transparency
    overlay = Image.new("RGBA", (SIZE, SIZE), (0, 0, 0, 0))
    od = ImageDraw.Draw(overlay)
    ring(od, cx, cy, 19 * SS, 4 * SS, EMERALD + (115,))   # faint outer
    ring(od, cx, cy, 11.5 * SS, 4 * SS, EMERALD + (255,)) # solid inner
    od.ellipse([cx - 4 * SS, cy - 4 * SS, cx + 4 * SS, cy + 4 * SS],
               fill=BRIGHT)
    img = Image.alpha_composite(img, overlay)

    return img.resize((BASE, BASE), Image.LANCZOS)


def main():
    icon = build()
    icon.resize((180, 180), Image.LANCZOS).save("apple-touch-icon.png")
    icon.resize((32, 32), Image.LANCZOS).save("favicon-32.png")
    icon.save("favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])
    print("Wrote apple-touch-icon.png, favicon-32.png, favicon.ico")


if __name__ == "__main__":
    main()
