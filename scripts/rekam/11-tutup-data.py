"""Potret Seller Center (hanya dilihat, 23 Des 2026) → gambar halaman tanpa data asli untuk rekaman ep11.
Potret mentah berisi alamat, nomor HP, dan produk toko asli: TIDAK disimpan di repo.
  python3 scripts/rekam/11-tutup-data.py <folder potret mentah>
Satuan kotak = piksel CSS halaman. Warna penutup diambil dari titik di sekitar kotak."""
import sys
from PIL import Image
D, K = sys.argv[1], "scripts/rekam/aset/11-seller/"
S = 1.82
P = "1798034"
def halaman(nama, lebar, ubin, tutup=(), tinggi=600):
    im = Image.new("RGB", (round(lebar * S), round(tinggi * S)), "white")
    for x, f in ubin:
        t = Image.open(f"{D}/{P}{f}.png").convert("RGB").resize((round(600 * S), round(600 * S)), Image.LANCZOS)
        im.paste(t, (round(x * S), 0))
    for x0, y0, x1, y1, *w in tutup:
        a = [round(v * S) for v in (x0, y0, min(x1, lebar), y1)]
        warna = w[0] if w else im.getpixel((max(0, a[0] - 2), max(0, a[1] - 1)))
        im.paste(warna, a)
    im.save(K + nama + ".png", optimize=True)
def potong(nama, f, kotak):
    t = Image.open(f"{D}/{P}{f}.png").convert("RGB").resize((round(600 * S), round(600 * S)), Image.LANCZOS)
    t.crop([round(v * S) for v in kotak]).save(K + nama + ".png", optimize=True)
halaman("s-produk", 1516, [(0, "424550-22jodx"), (600, "449878-195zip"), (960, "424550-p7v7vs")], [(160, 13, 1516, 60), (743, 127, 766, 147)])
potong("s-menu-massal", "449879-hhkhhj", (225, 106, 308, 201))
halaman("s-upload-1", 600, [(0, "424549-7usm3f")])
halaman("s-upload-2", 1200, [(0, "424549-nrukqj"), (600, "511206-k1prqf")])
halaman("s-draf", 1356, [(0, "472028-p96719"), (600, "472028-30h6t9"), (800, "472028-08tx29")],
        [(0, 13, 1356, 60, (246, 246, 246)), (581, 126, 607, 147), (154, 189, 176, 211), (18, 285, 92, 306), (23, 353, 1312, 600, (255, 255, 255))])
halaman("s-update-1a", 1200, [(0, "503398-tl4xbu"), (600, "503399-qlrj42")])
halaman("s-update-1b", 1200, [(0, "503399-humbgt"), (600, "503399-qlrj42")])
halaman("s-update-2", 1200, [(0, "503399-l5x32j"), (600, "503399-ga1h2x")])
halaman("s-alamat", 1516, [(0, "532045-ljcdt9"), (600, "532045-fe86ti"), (960, "532045-3e0841")], [(176, 190, 1486, 600, (255, 255, 255))])
Image.open(f"{D}/{P}544803-a77dad.png").convert("RGB").save(K + "s-alamat-baru.png", optimize=True)
T1 = [(300, 377, 325, 398), (557, 377, 571, 398), (727, 422, 761, 442), (1337, 269, 1484, 291), (212, 487, 1538, 600, (255, 255, 255))]
halaman("t-produk", 1560, [(0, "566433-zvojwv"), (600, "566434-17cm0w"), (960, "566434-wh1kt4")], T1)
potong("t-menu-sekaligus", "566434-7d31l2", (313, 138, 543, 424))
halaman("t-stok", 1560, [(0, "576914-ubti4q"), (600, "576915-lebg40"), (960, "576915-nzijp4")],
        [(212, 240, 1538, 309, (255, 255, 255)), (600, 204, 1538, 309, (255, 255, 255)), (212, 471, 1538, 600, (255, 255, 255))])
for n, f in (("a", "599571-abh74g"), ("b", "599572-dr6c5k")):
    halaman("t-stok-panel-" + n, 600, [(0, f)], [(0, 0, 116, 600, (140, 142, 144)), (186, 162, 252, 182), (186, 338, 252, 358)])
halaman("t-gudang", 1200, [(0, "623436-480dj0"), (600, "623436-ns7v9y")],
        [(576, 68, 588, 90), (767, 68, 780, 90), (468, 290, 645, 309), (648, 273, 1042, 331)])
halaman("t-unggah-muslim", 600, [(0, "176827-n5ckfd")], [(51, 173, 74, 195)])
halaman("t-unggah-kosong", 600, [(0, "221582-sqzc4w")], [(51, 173, 74, 195)])
halaman("t-unggah-tas", 600, [(0, "300905-910y0j")], [(51, 119, 74, 141)])
halaman("t-unggah-2", 600, [(0, "205931-znratm")])
potong("t-brand", "275955-afwlbd", (42, 299, 557, 336))
