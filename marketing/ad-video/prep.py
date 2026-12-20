"""Crop the iPad screenshots of the watch page down to the video picture.

    python3 prep.py <shot1.png> ... <shot6.png>

The screenshots are 2778x1940 iPad captures of ojotennis.com/watch with
tracking on; the picture sits at x 286-2636, y 182-1504. Output: frames/f1.jpg ..
"""
import sys
from pathlib import Path
from PIL import Image

BOX = (286, 182, 2636, 1504)
out = Path(__file__).parent / "frames"
out.mkdir(exist_ok=True)
for i, src in enumerate(sys.argv[1:], 1):
    im = Image.open(src).convert("RGB").crop(BOX).resize((1920, 1080), Image.LANCZOS)
    im.save(out / f"f{i}.jpg", quality=93)
    print(out / f"f{i}.jpg", im.size)
