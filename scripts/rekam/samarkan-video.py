#!/usr/bin/env python3
"""Samarkan HP, alamat, kode pos, resi, rekening di video jadi atau rekaman lama (SOP 5ah). Ukuran dan fps dibaca dari berkasnya.
  python3 scripts/rekam/samarkan-video.py <masuk.mp4> <keluar.mp4> 0-85.6,149.8-224.9 [uji]
OCR disimpan di <keluar>.pkl, jadi boleh diulang. Sesudahnya cek-data-pribadi.py dan lihat dengan mata (tulisan terpotong di tepi sering lolos)."""
import re, subprocess, sys, pickle, os
from concurrent.futures import ThreadPoolExecutor
import cv2, numpy as np
from PIL import ImageFont
cv2.setNumThreads(1)
MASUK, KELUAR = sys.argv[1:3]
RENTANG = [tuple(map(float, r.split('-'))) for r in sys.argv[3].split(',')]
W, H = map(int, subprocess.check_output(['ffprobe', '-v', 'error', '-select_streams', 'v', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', MASUK], text=True).strip().strip(',').split(','))
FPS = round(eval(subprocess.check_output(['ffprobe', '-v', 'error', '-select_streams', 'v', '-show_entries', 'stream=r_frame_rate', '-of', 'csv=p=0', MASUK], text=True).strip().strip(','))); L = FPS // 15
SKALA = 5 if W == 1080 else 1  # rekaman layar (bukan video jadi) tidak pernah diperbesar
HURUF = ImageFont.truetype(os.path.dirname(os.path.abspath(__file__)) + '/../../public/font/Inter-variable.ttf', 100)
KEC = r'(?:Coblong|Sukajadi|Cicendo|Banana|Lowokwaru|Andir|Lengkong|Antapani)'
D = r'[\dOoIlSB]'
POLA = [('hp', re.compile(r'(?<![\d.])0?8\d(?:[\d\- ]?[\dOo“”"*•]){3,11}')), ('resi', re.compile(r'\bJ[XPZOT]\d{4,}')), ('rek', re.compile(r'(?<![\d.])\d{8,10}(?![\d.])')),
        ('jalan', re.compile(r'\bJ[lI1|]{1,2}[.,]? ?[A-Z][\w.]{2,}(?: (?:No|Na|N)[\w.]*)?(?: ?[\w|.]+)?(?:,? ?R[TI1].{0,14}?R[WV]?.? ?[\w“|!]{0,4})?(?:, dekat \w+)?')),
        ('kec', re.compile(KEC + r'(?=[,. ]|$)')), ('pos', re.compile(r'(?:(?<=Barat )|(?<=Barat, )|(?<=Barat\. ))4\d{4}\b|(?<=Barat . )4\d{4}\b|(?<![\d.])401\d\d\b(?![.,]\d)|^40\d{3}\b'))]

def frames(a, b):
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-ss', f'{a/FPS:.6f}', '-i', MASUK, '-frames:v', str(b - a), '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-'], stdout=subprocess.PIPE)
    while len(x := p.stdout.read(W * H * 3)) == W * H * 3: yield np.frombuffer(x, np.uint8).reshape(H, W, 3).copy()
    p.wait()

def ocr(g):
    s = subprocess.run(['tesseract', '-', '-', '-l', 'ind', '--psm', '11', 'tsv'], input=cv2.imencode('.bmp', g)[1].tobytes(), capture_output=True, env={'OMP_THREAD_LIMIT': '1', 'PATH': '/usr/bin'}).stdout.decode()
    B = {}
    for l in s.split('\n')[1:]:
        c = l.split('\t')
        if len(c) == 12 and c[11].strip(): B.setdefault(tuple(c[1:5]), []).append((c[11], *map(int, c[6:10])))
    out = []
    for v in B.values():
        teks = ''; pos = []
        for w in v:
            if teks: teks += ' '; pos.append(None)
            lebar = HURUF.getlength(w[0]) or 1
            for i in range(len(w[0])): pos.append((w[1] + w[3] * HURUF.getlength(w[0][:i]) / lebar, w[1] + w[3] * HURUF.getlength(w[0][:i + 1]) / lebar, w[2], w[2] + w[4]))
            teks += w[0]
        if re.search(r'Contoh:|Rp ?\d|WIB|Re[gq]uest', teks) and not re.search(r'BCA', teks): continue
        ambil = []
        for jenis, r in POLA:
            for m in r.finditer(teks):
                a, b = m.span()
                if any(a < q and p < b for p, q in ambil): continue
                if jenis == 'hp' and len(re.sub(r'\D', '', m[0])) < (9 if '-' in m[0] else 5): continue
                ambil.append((a, b))
                aa = a + {'hp': 4 if m[0][0] == '0' else 3, 'resi': 2, 'jalan': m[0].find(' ') + 1 if ' ' in m[0][:6] else 3}.get(jenis, 0)
                P = [p for p in pos[aa:b] if p]; Q = [p for p in pos[a:b] if p]
                if not P: continue
                y0, y1 = min(p[2] for p in Q), max(p[3] for p in Q)
                if y1 - y0 > 60 or y1 - y0 < 8: continue
                x0, x1 = P[0][0], P[-1][1]
                if (x1 - x0) / (len(P) * (y1 - y0)) > .95: continue

                out.append((jenis, round(x0) - 1, max(0, y0 - 4), round(x1) + 4, y1 + 5, b - aa, y0, y1, m[0]))
    return out

# 1. OCR bingkai kunci
cache = KELUAR + '.pkl'; T = [(int(a * FPS) // L * L, int(b * FPS) // L * L) for a, b in RENTANG]
LAMA = pickle.load(open(cache, 'rb')) if os.path.exists(cache) else {}
TO = []
for a, b in T:  # hanya OCR bagian yang belum ada di cache
    m = None
    for k in range(a, b + L, L):
        kosong = k < b and k not in LAMA
        if kosong and m is None: m = k
        if not kosong and m is not None: TO.append((m, k)); m = None
if not TO: DET = LAMA
else:
    DET = {}; tugas = {}
    with ThreadPoolExecutor(4) as ex:
        for a, b in TO:
            lama = None; kf = None
            for i, f in enumerate(frames(a, b)):
                if i % L: continue
                g = cv2.cvtColor(f, cv2.COLOR_BGR2GRAY)
                if lama is None or (cv2.absdiff(g, lama) > 18).sum() > 40: kf = a + i; tugas[kf] = ex.submit(ocr, g); lama = g
                DET[a + i] = kf
                while sum(not t.done() for t in tugas.values()) > 40: import time; time.sleep(.05)
        hasil = {k: t.result() for k, t in tugas.items()}
    DET = {**LAMA, **{k: hasil[v] for k, v in DET.items()}}; pickle.dump(DET, open(cache, 'wb'))
    print(MASUK.split('/')[-1], len(hasil), 'OCR', sum(map(len, hasil.values())), 'temuan', flush=True)

def mirip(a, b):
    ix = min(a[2], b[2]) - max(a[0], b[0]); iy = min(a[3], b[3]) - max(a[1], b[1])
    return ix > 0 and iy > .4 * min(a[3] - a[1], b[3] - b[1]) and ix > .5 * min(a[2] - a[0], b[2] - b[0])

def jejak(G, i0, langkah, d, n, akhir, tpl=None, mulai=None):
    """Ikuti kotak d dari bingkai kunci i0; hasil {i: (kotak, skala)}."""
    x0, y0, x1, y1 = d[1:5]; x0 = max(0, x0 - 14); x1 = min(W, x1 + 14); y0 = max(0, y0 - 3); y1 = min(H, y1 + 3)
    R0 = G[i0][y0:y1, x0:x1] if tpl is None else tpl; pos = np.array([x0, y0], float); v = np.zeros(2); sk = 1.; out = {}
    if mulai: sk = mulai[2]; pos = np.array([mulai[0] - (14 * sk if d[1] > 14 else 0), mulai[1] - 3 * sk])
    if R0.std() < 4: return out
    gagal = 0; i = i0
    for _ in range(n):
        i += langkah
        if not 0 <= i < len(G): break
        terbaik = (-1,)
        for s in (sk, sk * 1.012, sk / 1.012, sk * 1.025, sk / 1.025)[:SKALA]:
            R = R0 if abs(s - 1) < 1e-6 else cv2.resize(R0, None, fx=s, fy=s, interpolation=cv2.INTER_LINEAR); h, w = R.shape
            for a, b, bobot in ((0, h, 0), (0, h // 2, .06), (h // 2, h, .06)):
                q = R[a:b]
                if q.std() < 6: continue
                px, py = pos + v; m = 26 if gagal == 0 else 40; X0 = int(max(0, px - m)); Y0 = int(max(0, py + a - m)); S = G[i][Y0:int(py + b + m), X0:int(px + w + m)]
                if S.shape[0] < q.shape[0] or S.shape[1] < q.shape[1]: continue
                r = cv2.matchTemplate(S, q, cv2.TM_CCOEFF_NORMED); _, n1, _, loc = cv2.minMaxLoc(r); n1 = 0 if n1 != n1 or n1 > 1.01 else n1
                if n1 - bobot > terbaik[0] + (0 if s == sk else .004): terbaik = (n1 - bobot, X0 + loc[0], Y0 + loc[1] - a, s)
            if terbaik[0] > .985: break
        if terbaik[0] < .72:  # gulir cepat: cari jauh ke atas/bawah
            R = R0 if abs(sk - 1) < 1e-6 else cv2.resize(R0, None, fx=sk, fy=sk, interpolation=cv2.INTER_LINEAR); h, w = R.shape
            for a, b in ((0, h), (0, h // 2), (h // 2, h)):
                q = R[a:b]
                if q.std() < 6: continue
                px, py = pos; X0 = int(max(0, px - 20)); Y0 = int(max(0, py + a - 260)); S = G[i][Y0:int(py + b + 260), X0:int(px + w + 20)]
                if S.shape[0] < q.shape[0] or S.shape[1] < q.shape[1]: continue
                _, n1, _, loc = cv2.minMaxLoc(cv2.matchTemplate(S, q, cv2.TM_CCOEFF_NORMED))
                if 1.01 > n1 > max(.8, terbaik[0]): terbaik = (n1, X0 + loc[0], Y0 + loc[1] - a, sk)
                if terbaik[0] > .9: break
        if terbaik[0] < .72:
            gagal += 1
            if gagal > 3: break
            pos += v; continue
        baru = np.array(terbaik[1:3], float); v = (baru - pos) / (gagal + 1); pos = baru; sk = terbaik[3]; gagal = 0
        out[i] = (pos[0] + 14 * sk if d[1] > 14 else pos[0], pos[1] + 3 * sk, sk)
        if akhir(i, out[i]): break
    return out

def cocok(g, tp, px, py, sk, m):
    best = (-1,)
    for s in (sk, sk * 1.012, sk / 1.012, sk * 1.03, sk / 1.03)[:SKALA]:
        R = tp if abs(s - 1) < 1e-6 else cv2.resize(tp, None, fx=s, fy=s, interpolation=cv2.INTER_LINEAR); h, w = R.shape
        for a, b in ((0, h), (0, h // 2), (h // 2, h), (h // 3, h), (0, 2 * h // 3)):
            q = R[a:b]
            if q.std() < 6: continue
            X0 = int(max(0, px - m)); Y0 = int(max(0, py + a - m)); S = g[Y0:int(py + b + m), X0:int(px + w + m)]
            if S.shape[0] < q.shape[0] or S.shape[1] < q.shape[1]: continue
            _, n1, _, loc = cv2.minMaxLoc(cv2.matchTemplate(S, q, cv2.TM_CCOEFF_NORMED))
            if 1.01 > n1 > best[0]: best = (n1, X0 + loc[0], Y0 + loc[1] - a, s)
        if best[0] > .98: break
    return best

def perpanjang():
    """Teks yang separuh tertutup (tak terbaca OCR) tetap diikuti maju lalu mundur; hasil {bingkai: [(d, ref, tpl, x, y, s)]}."""
    SUS = {}; U = 400
    for arah in (1, -1):
        for a, b in (T if arah > 0 else T[::-1]):
            aktif = []; blok = [(i, min(i + U, b)) for i in range(a, b, U)]
            for p, q in (blok if arah > 0 else blok[::-1]):
                F = [(p + i, f) for i, f in enumerate(frames(p, q)) if i % L == 0]
                for k, f in (F if arah > 0 else F[::-1]):
                    g = cv2.cvtColor(f, cv2.COLOR_BGR2GRAY); D_ = DET.get(k, []); baru = []
                    for t in aktif:
                        d, ref, tp, x, y, s, v, miss = t; w, h = (d[3] - d[1]) * s, (d[4] - d[2]) * s; kk = (x + v[0], y + v[1], x + v[0] + w, y + v[1] + h)
                        if any(mirip(kk, e[1:5]) and e[3] - e[1] > .9 * w for e in D_): continue
                        o = 14 if d[1] > 14 else 0; n = cocok(g, tp, x + v[0] - o * s, y + v[1] - 3 * s, s, 90 if v == (0, 0) and miss == 0 else 40)
                        if n[0] < .8:
                            if miss < 2: baru.append((d, ref, tp, x, y, s, v, miss + 1))
                            continue
                        nx, ny, ns = n[1] + o * n[3], n[2] + 3 * n[3], n[3]; kk = (nx, ny, nx + w, ny + h)
                        if any(mirip(kk, e[1:5]) and e[3] - e[1] > .9 * w for e in D_) or any(mirip(kk, (z[3], z[4], z[3] + (z[0][3] - z[0][1]) * z[5], z[4] + (z[0][4] - z[0][2]) * z[5])) for z in baru): continue
                        SUS.setdefault(k, []).append((d, ref, tp, nx, ny, ns)); baru.append((d, ref, tp, nx, ny, ns, ((nx - x) / (miss + 1), (ny - y) / (miss + 1)), 0))
                    for d in D_:
                        ref = f[max(0, d[2]):d[4], max(0, d[1]):d[3]]; tp = g[max(0, d[2] - 3):d[4] + 3, max(0, d[1] - 14):d[3] + 14]
                        if 'manual' in d[8] or d[2] < 3 or ref.shape[1] != d[3] - d[1] or ref.shape[0] != d[4] - d[2] or tp.std() < 4: continue
                        baru.append((d, ref, tp, d[1], d[2], 1., (0, 0), 0))
                    aktif = baru
    print(MASUK.split('/')[-1], 'susulan', sum(map(len, SUS.values())), flush=True); return SUS

def cat(f, ref, d, x, y, s):
    """Lukis ulang: latar per baris + titik; hanya baris yang memang memuat tulisannya."""
    _, x0, y0, x1, y1, n, t0, t1, _ = d; X0, Y0 = round(x), round(y); w, h = round((x1 - x0) * s), round((y1 - y0) * s)
    a, b, c, e = max(0, Y0), min(H, Y0 + h), max(0, X0), min(W, X0 + w)
    if b - a < 3 or e - c < 6: return
    R = cv2.resize(ref, (w, h), interpolation=cv2.INTER_LINEAR)[a - Y0:b - Y0, c - X0:e - X0].astype(float); F = f[a:b, c:e].astype(float)
    r, g = R.mean(2), F.mean(2); m0, m1 = max(0, int((t0 - y0) * s) + Y0 - a), max(0, int((t1 - y0) * s) + Y0 - a); tg = r[m0:m1] if m1 - m0 > 3 else r
    q = max(1, m0 - 1); tepi_ = np.concatenate([r[:q].ravel(), r[min(len(r) - 1, m1 + 1):].ravel()]); lat = np.median([np.median(tg[:, -3:]), np.median(tepi_), np.median(tg)]); beda = np.abs(r - lat); kuat = np.abs(tg - lat).max()
    if kuat < 20: return
    tinta = beda > .55 * kuat; bg = cv2.dilate((beda > .12 * kuat).astype(np.uint8), np.ones((3, 3), np.uint8)) == 0
    # baris terlihat?
    tampak = np.zeros(len(r), bool)
    for y_ in range(len(r)):
        p, q = max(0, y_ - 1), y_ + 2; u, k = r[p:q] - r[p:q].mean(1, keepdims=True), g[p:q] - g[p:q].mean(1, keepdims=True)
        if u.std() < 3: tampak[y_] = False; continue
        tampak[y_] = k.std() > .6 and (u * k).mean() / (u.std() * k.std()) > .45
    if tampak.sum() < max(3, .22 * (t1 - t0) * s): return
    u, k = r[tampak] - r[tampak].mean(1, keepdims=True), g[tampak] - g[tampak].mean(1, keepdims=True)
    if (u * k).mean() / (u.std() * k.std() + 1e-6) < .6: return
    ya = np.flatnonzero(tampak); atas, bawah = max(0, ya[0] - 2), min(len(r), ya[-1] + 3)
    Lt = tampak[:, None] & bg; umum = np.median(F[Lt], 0) if Lt.any() else np.median(F.reshape(-1, 3), 0)
    K = tampak[:, None] & tinta; wt = np.median(F[K], 0) if K.any() else umum * .3
    terang = lat > r[tinta].mean(); umum = np.percentile(F[tampak].reshape(-1, 3), 80 if terang else 20, axis=0)
    cy = Y0 + ((t0 + t1) / 2 - y0) * s - a; th = (t1 - t0) * s; jari = max(1.6, th * .17); xa, xb = X0 + 2 * s - c, X0 + w - 4 * s - c; n = max(1, n); n = min(n, max(1, int((xb - xa) / (jari * 2.6))))
    px = xa + (np.arange(n) + .5) * (xb - xa) / n; xx = np.arange(e - c)
    for yy in range(atas, bawah):
        z = F[yy][bg[yy]] if bg[yy].sum() > 3 else F[yy:yy + 1, :0].reshape(-1, 3); z = z[np.abs(z - umum).max(1) < 40] if len(z) else z
        dasar = np.median(z, 0) if len(z) > 3 else umum
        p = np.percentile(F[yy], 88 if terang else 12, axis=0); dasar = p if np.abs(p - umum).max() < 40 else dasar
        al = np.clip(jari + .5 - np.hypot(xx[:, None] - px, yy + .0 - cy), 0, 1).max(1)[:, None]
        f[a + yy, c:e] = np.clip(dasar * (1 - al) + wt * al, 0, 255).astype(np.uint8)

def potong(a, b, tepi=50):
    """Bingkai a..b tersamar."""
    A = max(0, a - tepi); F = list(frames(A, b + tepi)); G = [cv2.cvtColor(f, cv2.COLOR_BGR2GRAY) for f in F]; N = len(F)
    KF = {k - A: v for k, v in DET.items() if A <= k < A + N}; lukis = {i: [] for i in range(N)}
    def kerja(k):
        out = []
        for d in KF[k]:
            ref = F[k][max(0, d[2]):d[4], max(0, d[1]):d[3]]
            if ref.shape[0] != d[4] - d[2] or ref.shape[1] != d[3] - d[1]: continue
            out.append((k, 0, d, ref, d[1], d[2], 1.))
            if 'manual' in d[8]: continue
            for arah in (1, -1):
                def akhir(i, p, d=d):
                    if i not in KF: return False
                    kk = (p[0], p[1], p[0] + (d[3] - d[1]) * p[2], p[1] + (d[4] - d[2]) * p[2])
                    return any(mirip(kk, q[1:5]) and q[3] - q[1] > .9 * (d[3] - d[1]) * p[2] for q in KF[i])
                for i, p in jejak(G, k, arah, d, 45, akhir).items():
                    out.append((i, abs(i - k), d, ref, *p))
        return out
    def susul(k):
        out = []
        for d, ref, tp, x, y, s in SUS[k]:
            i0 = k - A; out.append((i0, 0, d, ref, x, y, s))
            for arah in (1, -1):
                for i, p in jejak(G, i0, arah, d, 9, lambda i, p: False, tp, (x, y, s)).items(): out.append((i, abs(i - i0) + 1, d, ref, *p))
        return out
    with ThreadPoolExecutor(4) as ex:
        for o in [*ex.map(kerja, KF), *ex.map(susul, [k for k in SUS if A <= k < A + N])]:
            for i, *u in o: lukis[i].append(u)
        def satu(i):
            pakai = []; f = F[i].copy()
            for jr, d, ref, x, y, s in sorted(lukis[i], key=lambda u: (u[0] > 0, u[0], -(u[1][3] - u[1][1]))):
                k = (x, y, x + (d[3] - d[1]) * s, y + (d[4] - d[2]) * s)
                if any(mirip(k, q) and k[2] <= q[2] + 8 and k[0] >= q[0] - 8 for q in pakai): continue
                pakai.append(k); cat(f, ref, d, x, y, s)
            return f
        return list(ex.map(satu, range(a - A, min(b - A, N))))

if __name__ == '__main__':
    SUS = perpanjang()
    tot = int(subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v', '-show_entries', 'stream=nb_frames', '-of', 'csv=p=0', MASUK], capture_output=True, text=True).stdout.strip().strip(','))
    uji = len(sys.argv) > 4
    enc = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-'] + ([] if uji else ['-i', MASUK, '-map', '0:v', '-map', '1:a?', '-c:a', 'copy']) +
        ['-c:v', 'libx264', '-preset', 'veryfast' if uji else 'medium', '-crf', '15', '-vf', 'scale=out_color_matrix=bt601:out_range=tv:flags=accurate_rnd+full_chroma_int+full_chroma_inp,format=yuv420p', '-colorspace', 'bt470bg', '-color_range', 'tv', '-movflags', '+faststart', KELUAR], stdin=subprocess.PIPE)
    n = 0; i = T[0][0] if uji else 0; tot = T[-1][1] if uji else tot
    while i < tot:
        di = next(((a, b) for a, b in T if a <= i < b), None)
        if di: j = min(i + 200, di[1], tot); X = potong(i, j)
        else:
            j = min([a for a, b in T if a > i] + [tot]); j = min(j, i + 200); X = frames(i, j)
        for f in X: enc.stdin.write(f.tobytes()); n += 1
        i = j
    enc.stdin.close(); print(KELUAR, n, 'dari', tot, enc.wait(), flush=True)
