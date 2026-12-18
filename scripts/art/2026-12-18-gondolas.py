"""Draw the last freight lift at dusk, from the loading platform."""
from PIL import Image, ImageDraw
from random import Random

r = Random(1812)
im = Image.new("RGB", (360, 150))
d = ImageDraw.Draw(im)
line, box, poly = d.line, d.rectangle, d.polygon
ink, snow, pink = "#0d1032", "#fff3cc", "#ff507c"


def fade(y, end, a, b):
    return tuple(round(i + (j-i)*y/end) for i, j in zip(bytes.fromhex(a), bytes.fromhex(b)))


for y in range(112):
    color = fade(y, 62, "111042", "8740b8") if y < 62 else fade(y-62, 49, "8740b8", "ff9771")
    line((0, y, 360, y), color)
for _ in range(135):
    d.point((r.randrange(360), r.randrange(67)), r.choice([snow, "#aa97ff"]))
d.ellipse((75, 32, 110, 67), "#ffdf98")
for _ in range(55):
    x, y = r.randrange(360), r.randrange(49, 92)
    line((x, y, x+r.randrange(4, 34), y), fade(y-49, 43, "b456bc", "ff947e"))

# Snowfields and shadowed ridges.
for x, y, w in [(45, 54, 76), (129, 63, 61), (299, 34, 93), (241, 57, 66),
                (13, 66, 93), (151, 77, 67), (335, 60, 112)]:
    for i in range(-w, w):
        top = y + int(abs(i)*.77) + r.randrange(3)
        line((x+i, top, x+i, 134), "#372377" if i > 0 else "#7341ab")
        end = top + r.randrange(3, 10) + int(10*(1-abs(i)/w))
        line((x+i, top, x+i, end), "#988aff" if i > 0 else "#ffb2cd")
        if i < 0 and i % 3:
            line((x+i, end, x+i-5, end+8), "#a766d2")
for layer, color in enumerate(["#44257b", "#241758", "#111139"]):
    for x in range(360):
        y = int(122 + layer*12 - abs(x-108)*.31) + r.randrange(5)
        line((x, y, x, 150), color)
        if r.randrange(4) == 0:
            h = r.randrange(4, 11+layer*4)
            poly([(x-3, y+2), (x, y-h), (x+3, y+2)], color)
for _ in range(90):
    x = r.randrange(5, 163)
    y = r.randrange(117, 145) - abs(x-108)//4
    box((x, y, x+1, y+1), r.choice([pink, snow, "#ffa061"]))

# Two overhead cables and a distant car.
for offset in (0, 4):
    line((0, 68+offset, 272, -4+offset), ink, 2)
box((45, 54, 54, 57), ink)
line((50, 56, 50, 65), ink, 2)
box((39, 64, 61, 82), ink)
box((41, 66, 59, 73), "#ffae64")
box((41, 75, 59, 80), "#e53775")
line((50, 65, 50, 74), ink, 2)

# Roller assembly, curved hanger and turquoise roof.
for x in range(174, 207, 8):
    y = 68 - round(x*.265)
    d.ellipse((x-4, y-5, x+4, y+3), ink)
    d.ellipse((x-1, y-2, x+1, y), "#9392e7")
line([(171, 26), (209, 16), (210, 21), (184, 28), (184, 34), (201, 42)], ink, 5)
line([(183, 28), (183, 35), (197, 42)], "#a297ed")
box((191, 39, 215, 44), ink)
d.rounded_rectangle((148, 42, 253, 119), 13, ink)
d.rounded_rectangle((151, 45, 250, 115), 10, "#ad1759")
box((154, 51, 246, 95), "#381443")
box((158, 54, 242, 88), "#ff9558")
box((159, 56, 241, 80), "#ffdf86")
for x in (162, 188, 217, 240):
    box((x, 52, x+3, 91), ink)
for y, c in [(43, snow), (45, "#67faff"), (48, "#148cae")]:
    line((155, y, 246, y), c, 2)


def crate(x, y, size):
    box((x, y, x+size, y+size), ink)
    box((x+2, y+2, x+size-2, y+size-2), "#a34742")
    for i in range(4, size-2, 5):
        line((x+i, y+2, x+i, y+size-2), "#642447")
    for a, b in [(2, size-2), (size-2, 2)]:
        line((x+2, y+a, x+size-2, y+b), "#ffac54", 2)
    box((x+1, y+1, x+size-1, y+size-1), outline="#ffcf74")


crate(169, 58, 32)
crate(205, 71, 19)
box((151, 90, 248, 102), "#fe365f")
box((151, 90, 248, 92), "#ffab83")
box((152, 101, 247, 103), "#ff8361")
for x in (156, 232):
    box((x, 96, x+9, 100), "#851955")
    box((x+1, 97, x+8, 99), snow)
for x in (162, 226):
    box((x, 113, x+14, 116), ink)
line((168, 108, 232, 108), "#791d54", 2)

# Snowy timber dock and the waiting freight.
poly([(277, 109), (360, 109), (360, 150), (209, 150)], ink)
for y in range(110, 145, 5):
    x = 278 - (y-110)*2
    line((x, y, 360, y), "#6b4377", 4)
    line((x, y-1, 360, y-1), "#e87d92")
    line((x, y, x+10, y), "#95cfff", 4)
for x, y, s in [(306, 78, 38), (338, 90, 31), (268, 96, 29), (299, 111, 24)]:
    crate(x, y, s)
    line((x, y, x+s-2, y), "#b6deff", 3)
    line((x+3, y-2, x+s-5, y-2), snow)
for _ in range(135):
    x, y = r.randrange(360), r.randrange(150)
    if x < 146 or x > 255 or y > 120:
        d.point((x, y), "#ceefff")
im.resize((1440, 600), Image.Resampling.NEAREST).save("public/images/2026-12-18-gondolas.png", optimize=True)
