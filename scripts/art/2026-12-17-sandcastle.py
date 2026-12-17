"""Draw the high tide edition from the repository root."""
from PIL import Image, ImageDraw
from random import Random
from math import sin, cos

rng = Random(17)
pick, rand = rng.choice, rng.randrange
im = Image.new("RGB", (360, 150))
d = ImageDraw.Draw(im)
box, oval, line, poly = d.rectangle, d.ellipse, d.line, d.polygon


def gradient(top, bottom, start, end):
    for y in range(top, bottom + 1):
        t = (y - top) / (bottom - top)
        color = tuple(round(a + (b - a) * t)
                      for a, b in zip(bytes.fromhex(start), bytes.fromhex(end)))
        line((0, y, 359, y), color)


navy, dark, shade, coral, sand, light = (
    "#100e32", "#381849", "#87335b", "#e36662", "#ffaa67", "#ffe397")
gradient(0, 40, "100e38", "963990")
gradient(40, 68, "963990", "ff9468")
for _ in range(90):
    d.point((rand(360), rand(45)), pick(["#787bd7", "#d098ef", "#fff9ce"]))
for y in range(21, 68):
    w = int((26**2 - (47-y)**2)**.5)
    if y not in (48, 54, 59, 60, 64, 65):
        line((269-w, y, 269+w, y), (255, 246-3*(y-21), 157-2*(y-21)))
for _ in range(45):
    x, y = rand(360), rand(34, 67)
    line((x, y, x+rand(4, 44), y), pick(["#fd7594", "#ea5091"]))
for x, y in [(226, 30), (236, 26), (306, 42)]:
    line((x-4, y-1, x-2, y-1, x, y+1, x+2, y-1, x+4, y-2), dark)
poly([(0, 46), (23, 49), (47, 60), (71, 59), (102, 68), (0, 69)], "#442065")
poly([(360, 42), (328, 56), (315, 56), (290, 68), (360, 68)], dark)
gradient(68, 98, "713094", "1edce3")
for _ in range(420):
    x, y = rand(360), rand(68, 98)
    c = pick([sand, light, coral]) if abs(x-269) < rand(3, 27) else pick(
        ["#42ffff", "#a783ef", "#284288", "#e77eb3"])
    line((x, y, x+rand(1, 12), y), c)
gradient(96, 149, "ff9769", "48204f")
for x in range(360):
    y = int(95+3*sin(x*.07)+sin(x*.24))
    line((x, y-3, x, y), "#85fff7")
    line((x, y, x, y+2), light)
for _ in range(900):
    x, y = rand(360), rand(99, 150)
    line((x, y, x+rand(3), y), pick([shade, dark, sand, coral]))

# Concentric bands of wet sand and reflected sky.
for w, h, c in [(138, 25, dark), (136, 23, light), (134, 22, "#65ffff"),
                (132, 21, "#079eba"), (126, 19, "#125698"), (109, 16, "#242768")]:
    oval((178-w, 114-h, 178+w, 114+h), c)
for _ in range(310):
    x, y = rand(49, 299), rand(101, 135)
    if ((x-178)/127)**2 + ((y-114)/21)**2 < .94:
        line((x, y, x+rand(1, 10), y), pick(["#53eeff", "#0c9ac9", "#705fc5"]))
oval((85, 93, 267, 120), dark)
oval((88, 92, 265, 116), sand)


def tower(x, y, w, bottom):
    # A flared bucket mold, with the sun on the right.
    for row in range(y, bottom):
        r = w + (row-y)//8
        for a, b, color in [(-r, r, dark), (-r+2, r-1, shade),
                            (-r//3, r-1, coral), (r//3, r-1, sand), (r-2, r, light)]:
            line((x+a, row, x+b, row), color)
        for _ in range(3):
            d.point((x+rand(-r, r), row), pick([sand, shade, coral]))
    box((x-w-2, y, x+w+2, y+5), dark)
    box((x-w-2, y-1, x+w+2, y+2), coral)
    line((x-w, y+3, x+w, y+3), sand)
    for j in range(x-w-2, x+w, 8):
        box((j, y-7, j+5, y), shade)
        box((j+2, y-7, j+5, y), sand)
        line((j, y-7, j+5, y-7), light)
    for j in (x-7, x+3):
        box((j, y+11, j+3, y+19), light)
        box((j, y+10, j+2, y+18), dark)
        line((j+1, y+9, j+1, y+16), navy)


for x, y in [(176, 32), (119, 62), (232, 54)]:
    line((x, y, x, y-24), navy, 2)
    line((x+1, y, x+1, y-24), light)
    poly([(x-1, y-23), (x-10, y-24), (x-23, y-18),
          (x-13, y-17), (x-1, y-13)], "#ff285f")
    line((x-22, y-18, x-10, y-24, x-1, y-23), "#ffb090")
tower(176, 32, 19, 98)
tower(146, 53, 12, 98)
tower(206, 49, 12, 98)
box((117, 79, 233, 109), coral)
for x in range(119, 234, 10):
    box((x, 73, x+6, 80), sand)
    line((x, 73, x+6, 73), light)
for y in range(81, 110, 5):
    line((117, y, 233, y), shade)
    for x in range(121+y%2*6, 233, 12):
        line((x, y, x, y+5), shade)
for r, c in [(16, light), (14, shade), (11, navy)]:
    oval((176-r, 98-r, 176+r, 98+r), c)
    box((176-r, 98, 176+r, 111), c)
tower(119, 62, 15, 111)
tower(232, 54, 15, 111)
for _ in range(155):
    x, y = rand(95, 257), rand(109, 116)
    if abs(x-176) > 11:
        line((x, y, x+rand(1, 5), y), pick([shade, coral, light, sand]))

# A floating toy shark with a glossy blue dorsal fin.
for x in (193, 204, 222):
    oval((x-16, 123, x+17, 127), "#82ffff")
    oval((x-14, 123, x+15, 125), "#1263a0")
poly([(177, 122), (169, 111), (180, 115), (183, 119), (193, 114),
      (191, 103), (199, 107), (205, 113), (219, 114), (230, 119),
      (226, 124), (185, 124)], navy)
poly([(182, 121), (196, 115), (194, 106), (203, 115), (218, 115),
      (228, 119), (223, 122), (193, 122)], "#488ee8")
poly([(197, 123), (210, 120), (228, 120), (224, 123)], "#e9ffff")
box((215, 116, 217, 118), navy)
d.point((216, 116), "white")
line((195, 106, 203, 114, 218, 114, 227, 118), "#8fffff")
line((182, 124, 231, 124), "#afffff")

# Frame the beach with silhouetted palm fronds.
for origin, sign in [(0, 1), (359, -1)]:
    for i in range(12):
        x, y = origin+sign*rand(14), rand(125, 153)
        length = rand(22, 70)
        rise = rand(12, 59)
        for j in range(length):
            t = j/length
            h = int(y-rise*(2*t-t*t)+16*t*t)
            a = x+sign*j
            line((a, h, a, h+int((1-t)*13)), navy)
            if j%5:
                line((a, h, a+sign*3, h+int((1-t)*17)), navy)
            d.point((a, h), "#572560")
im.resize((1440, 600), Image.Resampling.NEAREST).save(
    "public/images/2026-12-17-sandcastle.png", optimize=True)
