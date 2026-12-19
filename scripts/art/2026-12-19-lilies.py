"""Draw the night pond at a native resolution of 360 by 150."""
from PIL import Image, ImageDraw
from random import Random

rng = Random(19)
im = Image.new("RGB", (360, 150))
d = ImageDraw.Draw(im)
ink = "#100e33"
line, oval, poly = d.line, d.ellipse, d.polygon


def disc(x, y, w, h, color):
    oval((x-w, y-h, x+w, y+h), color)


def gradient(top, bottom, start, end):
    for y in range(start, end):
        t = (y-start)/(end-start)
        color = tuple(round(a+(b-a)*t) for a, b in zip(top, bottom))
        line((0, y, 360, y), color)


gradient((17, 15, 57), (188, 55, 151), 0, 71)
gradient((101, 44, 150), (11, 16, 55), 71, 150)
for _ in range(88):
    d.point((rng.randrange(360), rng.randrange(65)), "#a48df4")
for radius, color in [(28, "#79419c"), (24, "#c856a7"), (21, "#ffac99"), (19, "#ffefb5")]:
    disc(244, 43, radius, radius, color)
for _ in range(42):
    y = rng.randrange(42, 65)
    x = rng.randrange(170, 292)
    line((x, y, x+rng.randrange(4, 37), y), rng.choice(["#f681a6", "#c653a3"]))
for level, color in enumerate(["#582376", "#31195f", "#191343"]):
    for x in range(0, 365, 3):
        h = int(abs(x-240)*.12) + rng.randrange(3, 14)
        disc(x, 72, 6, max(3, h-level*6), color)
for _ in range(430):
    x, y = rng.randrange(360), rng.randrange(72, 150)
    color = rng.choice(["#323285", "#5c3db1", "#306db1", "#131846"])
    if abs(x-241) < rng.randrange(6, 35):
        color = rng.choice(["#ff80b8", "#ffbd9b", "#fc54ac"])
    line((x, y, x+rng.randrange(2, 18), y), color)


def pad(x, y, w, h, dull=False):
    rim, leaf, vein = ("#795599", "#433274", "#a675ab") if dull else ("#42f5ce", "#087b86", "#25c49a")
    disc(x, y+5, w+3, h, ink)
    disc(x, y+2, w, h, "#15365f")
    disc(x, y, w, h, rim)
    disc(x, y+1, w-1, h-1, leaf)
    for dx, dy in [(-.8, -.3), (-.6, .6), (.1, -.8), (.6, -.5), (.4, .8)]:
        line((x, y, x+int(w*dx), y+int(h*dy)), vein)
    poly([(x, y), (x+w, y), (x+w, y+h//2)], ink)
    line((x, y, x+w, y), rim)


pad(47, 119, 38, 9)
pad(139, 105, 44, 10)
pad(201, 92, 22, 5, True)
pad(248, 89, 18, 4, True)
pad(299, 80, 26, 5)
# Pink water lily on the far bank
for dx in [-11, 11, -6, 6, 0]:
    x, y = 299+dx, 64+abs(dx)
    poly([(299, 80), (x-3, y+4), (x, y), (x+4, y+5), (303, 80)], "#ff4597")
    line((x, y, 300, 78), "#ffcfb6", 2)
disc(299, 77, 4, 2, "#ffdc61")
# Frog poised to leap
for x in [116, 155]:
    disc(x, 88, 16, 14, ink)
    disc(x, 88, 14, 12, "#088473")
    disc(x, 84, 12, 7, "#61d952")
disc(137, 79, 24, 24, ink)
disc(137, 79, 22, 22, "#25b965")
disc(141, 85, 16, 15, "#ffe793")
for x in [120, 155]:
    disc(x, 53, 15, 17, ink)
    disc(x, 53, 13, 15, "#bcfa55")
disc(137, 65, 37, 20, ink)
disc(137, 64, 35, 18, "#77e545")
disc(137, 61, 33, 14, "#b6fa50")
disc(140, 73, 25, 8, "#ffef9c")
for x in [120, 155]:
    disc(x, 53, 12, 14, "#b6fa50")
    disc(x+2, 52, 9, 11, "#fff4bc")
    disc(x+5, 51, 6, 9, ink)
    disc(x+7, 47, 2, 2, "white")
    disc(x-1, 67, 5, 2, "#ff8587")
    disc(x-12, 62, 2, 2, "#49b951")
for x in [139, 145]:
    disc(x, 62, 1, 1, "#18645b")
line([(129, 69), (135, 72), (146, 72), (152, 68)], ink, 2)
for x, dx in [(124, -5), (154, 5)]:
    line((x, 84, x+dx, 101), ink, 9)
    line((x, 83, x+dx, 101), "#70e65a", 6)
    for j in [-6, 0, 6]:
        disc(x+dx+j, 103-abs(j)//3, 4, 3, ink)
        disc(x+dx+j, 102-abs(j)//3, 3, 2, "#affa55")
# Dragonfly
for x, y in [(188, 34), (192, 42), (211, 30), (211, 39)]:
    line((201, 41, x, y), "#54cee6", 4)
    line((201, 40, x, y-1), "#bcffff", 2)
line((194, 55, 202, 39), ink, 3)
disc(202, 39, 3, 3, "#ffba55")
for _ in range(37):
    x, y = rng.randrange(360), rng.randrange(45, 120)
    if 90 < x < 176:
        continue
    disc(x, y, 1, 1, "#ffad53")
    d.point((x, y), "#fffbb5")
for x in list(range(0, 360, 4)):
    h = rng.randrange(6, 20) + max(0, 46-min(x, 360-x))*2
    dx = rng.randrange(-16, 17)
    poly([(x-5, 150), (x+dx, 150-h), (x+4, 150)], ink)
    line((x-5, 149, x+dx, 150-h), "#323176")
    if h > 45 and x % 12 == 0:
        d.rounded_rectangle((x+dx-3, 135-h, x+dx+3, 155-h), 3, ink)
        line((x+dx+2, 137-h, x+dx+2, 151-h), "#c44e98")
im.resize((1440, 600), Image.Resampling.NEAREST).save("public/images/2026-12-19-lilies.png", optimize=True)
