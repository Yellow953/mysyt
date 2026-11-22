import sys, numpy as np
from PIL import Image, ImageDraw
out, cols, *files = sys.argv[1:]; cols = int(cols)
w, h = 480, 270; rows = (len(files) + cols - 1) // cols
sheet = Image.new("RGB", (w * cols, h * rows), "white")
for i, f in enumerate(files):
    im = Image.open(f); im.load(); im = im.convert("RGB")
    luma = (np.asarray(im).astype(float) @ [.299, .587, .114]).mean()
    t = im.resize((w, h)); ImageDraw.Draw(t).text((6, 6), f"{f.split('/')[-1]} L{luma:.0f}", fill=(255, 0, 0))
    sheet.paste(t, ((i % cols) * w, (i // cols) * h))
sheet.save(out)
