#!/usr/bin/env python3
"""Layar kirim di TENGAH video lama diganti alur baru (ep3, ep7, A08; 1 Jan 2027). Rekaman lama dipotong di SA dan SB, di antaranya potret baru dari P2-langkah.cjs.

  python3 scripts/rekam/P2-sambung.py <3|7|8> --lama <rekaman.mp4> --suara <folder suara lama> --baru <folder 01–12.mp3 + kata.json> --reel <folder> --bingkai <folder fNN.png> [--waktu <json waktu kata lama>] [--cek|--data]
Selalu mulai dari naskah versi git GIT_ASAL, jadi boleh diulang. Sesudahnya: rapi (kotak, sorot, garis), cek-ketukan, cek-sop."""
import argparse, difflib, json, os, re, shutil, subprocess
p = argparse.ArgumentParser(); p.add_argument('ep'); [p.add_argument(f'--{x}') for x in ('lama', 'suara', 'baru', 'reel', 'bingkai', 'waktu', 'whisper')]; p.add_argument('--cek', action='store_true'); p.add_argument('--data', action='store_true'); A = p.parse_args()
GIT_ASAL = '7660c6c'; J = lambda f: json.load(open(f)); bersih = lambda s: re.sub(r'\W', '', s).lower()
def S(f, d, **o):
    with open(f, 'w') as h: json.dump(d, h, ensure_ascii=False, **o); h.write('\n')
r3 = lambda x: round(x, 3)
KEPALA = ['[warmly]', '[friendly]', '[friendly]', '[warmly]', '[friendly]', '[cheerfully]', '[cheerfully]', '[cheerfully]', '[friendly]', '[friendly]', '[friendly]', '[friendly]']
# isi: angka = kalimat lama yang tetap, ('B', no suara baru, sorot). jeda = sela sesudah kalimat ke-n di potongan (bawaan .3). gambar = potret yang diganti bingkai rekaman lama.
C = {
 '3': dict(id='03-lunasi-dan-kirim', seg=[dict(reel='3', a=19, b=34, SA=85.7, SB=154.3, gambar={1: 'f01', 31: 'f04'}, jeda={3: .35, 5: .15, 7: .35, 9: .15, 10: .4, 12: .35, 13: .35},
   isi=[19, ('B', 1, 'Kurir toko'), ('B', 2, None), 21, 22, 23, 24, 25, 26, 27, ('B', 3, 'Resi sendiri'), ('B', 4, None), ('B', 5, None), ('B', 6, 'J&T EZ'), 33, 34])],
   langkah=[('Pilih cara kirim', 'B1'), ('Centang Kirim sebagai dropship', 24), ('Pilih ekspedisi & Ongkir', 27), ('Klik Resi sendiri', 'B3'), ('Klik Kurir toko, pilih J&T EZ', 'B6'), ('Catatan untuk admin, lalu Lanjut', 33)], ganti=(5, 8)),
 '7': dict(id='07-alamat-utama-dropship', seg=[dict(reel='7', a=27, b=37, SA=108.45, SB=None, ekor=.49, gambar={1: 'f05', 2: 'f07'}, jeda={}, isi=[27, ('B', 7, 'Kurir toko'), 29, 30, 31, 32, 33, 34, ('B', 8, 'Alamat Baru'), ('B', 9, None), ('B', 10, None), 37])],
   langkah=[('Pilih cara kirim, lalu alamat', 'B7'), ('Centang Kirim sebagai dropship', 31), ('Alamat Baru: tempel dari chat', 'B8')], ganti=(7, 8)),
 '8': dict(id='A08-halaman-keep', seg=[
   dict(reel='81', a=123, b=132, SA=536.4, SB=575.35, gambar={1: 'f10', 23: 'f11'}, jeda={8: .65}, tampil=536.3, isi=[123, ('B', 11, 'Kurir toko'), 124, 125, 126, 127, 128, ('B', 12, 'Resi sendiri'), 130, 131, 132]),
   dict(reel='82', a=140, b=141, SA=603.8, SB=608.3, gambar={1: 'f13', 6: 'f15'}, jeda={}, isi=[140, 141])], langkah=[], ganti=None),
}[A.ep]
ID = C['id']; F = f'naskah/tutorial/{ID}.json'; d = json.loads(subprocess.check_output(['git', 'show', f'{GIT_ASAL}:{F}'])); lama = d['kalimat']; v = J(A.lama[:-4] + '.json'); W = J(f'{A.baru}/kata.json')
FPS = round(eval(subprocess.check_output(['ffprobe', '-v', 'error', '-select_streams', 'v', '-show_entries', 'stream=r_frame_rate', '-of', 'csv=p=0', A.lama], text=True).strip())); ukur = subprocess.check_output(['ffprobe', '-v', 'error', '-select_streams', 'v', '-show_entries', 'stream=width,height', '-of', 'csv=p=0:s=x', A.lama], text=True).strip().split('x')
dur = lambda f: float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]))
SU = f'public/suara/tutorial/{ID}'; os.makedirs(SU, exist_ok=True)
for f in os.listdir(A.suara): shutil.copy(f'{A.suara}/{f}', SU)
if A.ep == '3':  # kalimat 21 dulu satu berkas dengan kalimat 20 yang diganti
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', '4.5', '-i', f'{SU}/12.mp3', '-af', 'afade=t=in:d=0.02', '-b:a', '192k', f'{SU}/12b.mp3'], check=True)

def katanya(teks, w, mulai=0):
    """Waktu kata lama ([teks, mulai, selesai]) dicocokkan ke kata naskah."""
    T = teks.split(); t = [None] * len(T); w = [x for x in w if bersih(x[0])]
    for tag, a, b, c, z in difflib.SequenceMatcher(None, [bersih(x) for x in T], [bersih(x[0]) for x in w], autojunk=False).get_opcodes():
        if tag == 'equal':
            for x in range(b - a): t[a + x] = w[c + x][1:]
        elif tag == 'replace':
            s, e = w[c][1], w[z - 1][2]; L = [len(x) for x in T[a:b]]; q = 0
            for x in range(b - a): t[a + x] = [s + (e - s) * q / sum(L), s + (e - s) * (q + L[x]) / sum(L)]; q += L[x]
    for i in range(len(T)):
        if t[i] is None: s = t[i - 1][1] if i else 0; t[i] = [s, s + .1]; print('AWAS kata tanpa waktu:', T[i], '|', teks)
    return [[T[i], round(t[i][0] - mulai, 2), round(t[i][1] - mulai, 2)] for i in range(len(T))]

def kata_lama(i):
    k = lama[i - 1]
    if A.ep != '3': K = json.loads(subprocess.check_output(['git', 'show', f'{GIT_ASAL}:{A.waktu}'])); return K[i - 1] if isinstance(K, list) else K[str(i)]
    j = i
    while 'narasi' not in lama[j - 1]: j -= 1
    w = [[x['text'], x['offsets']['from'] / 1000, x['offsets']['to'] / 1000] for x in J(f"{A.whisper}/{os.path.basename(lama[j - 1]['narasi'])[:-4]}.wav.json")['transcription']]
    a = k['mulai'] - lama[j - 1]['mulai']; z = k['selesai'] - lama[j - 1]['mulai']
    if i == 21: a = 4.5; w = [x for x in w if x[1] >= 4.49 or x[0].strip() == 'Mau']
    return katanya(k['teks'], [x for x in w if a - .2 <= (x[1] + x[2]) / 2 <= z + .6], a)

kal, asal, geser, batas, tengah = [], {}, 0.0, [], []   # batas: (waktu lama, geseran sesudahnya)
i = 1
for s in C['seg']:
    while i < s['a']: kal.append({**lama[i - 1], 'mulai': r3(lama[i - 1]['mulai'] + geser), 'selesai': r3(lama[i - 1]['selesai'] + geser)}); asal[i] = len(kal); i += 1
    t = T0 = lama[s['a'] - 1]['mulai'] + geser; awal = len(kal); kt = []
    for n, e in enumerate(s['isi'], 1):
        if isinstance(e, tuple):
            _, no, sorot = e; w = W[str(no)]; nf = f'suara/tutorial/{ID}/kirim-{no:02d}.mp3'; shutil.copy(f'{A.baru}/{no:02d}.mp3', f'public/{nf}'); u = dur(f'public/{nf}')
            ucap = w['teks'].replace('Shopee', 'Syopi').replace('PDF', 'pe de ef').replace('J&T EZ', 'Je en Te, i-zi')
            k = {'teks': w['teks'], 'mulai': r3(t), 'selesai': r3(t + u), **({'sorot': sorot} if sorot else {}), 'narasi': nf, 'narasiDari': f'{KEPALA[no - 1]} {ucap} {{"model":"eleven_v4","suara":"laras"}}'}; kt.append(w['kata']); asal[f'B{no}'] = awal + n
            if A.ep == '8' and no == 12: k['klik'] = True
        else:
            k = dict(lama[e - 1]); asal[e] = awal + n; kt.append(kata_lama(e)); lj = k['selesai'] - k['mulai']
            if A.ep == '3' and e == 21: k['narasi'] = f'suara/tutorial/{ID}/12b.mp3'; k['narasiDari'] = lama[19]['narasiDari'].replace('Langkah kedua, pilih alamat. Alamat utamamu sudah terpilih. ', ''); lj = dur(f'public/{k["narasi"]}')
            if 'narasi' not in k: t = kal[-1]['mulai'] + k['mulai'] - lama[e - 2]['mulai']  # satu berkas suara dengan kalimat sebelumnya: selanya tetap
            k['mulai'] = r3(t); k['selesai'] = r3(t + lj)
        kal.append(k); t = k['selesai'] + s['jeda'].get(n, .3)
    i = s['b'] + 1; g0 = geser
    if s['SB'] is None: U = kal[-1]['selesai'] + s['ekor']; akhir = r3(round(U * FPS) / FPS)
    else:
        geser = kal[-1]['selesai'] + max(.3, min(.6, lama[i - 1]['mulai'] - lama[i - 2]['selesai'])) - lama[i - 1]['mulai'] if A.ep != '3' else kal[-1]['selesai'] + .35 - lama[i - 1]['mulai']
        if A.ep == '8': geser = kal[-1]['selesai'] + .3 - lama[i - 1]['mulai']
        geser = round(geser * FPS) / FPS; U = s['SB'] + geser
    tengah.append((s, T0, U, awal, kt, g0)); 
while i <= len(lama): kal.append({**lama[i - 1], 'mulai': r3(lama[i - 1]['mulai'] + geser), 'selesai': r3(lama[i - 1]['selesai'] + geser)}); asal[i] = len(kal); i += 1
if C['seg'][-1]['SB'] is not None: akhir = r3(v['durasi'] + geser)
GS = [(s['SB'] or 9e9, (U - s['SB']) if s['SB'] else 0) for s, _, U, *_ in tengah]
def pindah(x): return r3(x + next((g for sb, g in reversed(GS) if x >= sb - .02), 0))
d['kalimat'] = kal; d['potong'] = {'mulai': d['potong']['mulai'], 'selesai': akhir if C['seg'][-1]['SB'] is None else r3(d['potong']['selesai'] + geser)}
L = [l for l in d['langkah'] if not (C['ganti'] and C['ganti'][0] <= l['nomor'] <= C['ganti'][1])]; L = [{**l, 'mulai': pindah(l['mulai'])} for l in L] + [{'judul': j, 'mulai': r3(kal[asal[k] - 1]['mulai'] - .05)} for j, k in C['langkah']]
d['langkah'] = [{'nomor': n, 'judul': l['judul'], 'mulai': l['mulai']} for n, l in enumerate(sorted(L, key=lambda l: l['mulai']), 1)]; S(F, d, indent=1)
print('kalimat', len(lama), '->', len(kal), '| akhir', akhir, '| geser', [round(g, 2) for _, g in GS])
if A.waktu:  # waktu kata tetap sepadan dengan naskah
    K = json.loads(subprocess.check_output(['git', 'show', f'{GIT_ASAL}:{A.waktu}'])); ambil = lambda e: K[e - 1] if isinstance(K, list) else K[str(e)]
    balik = {n: e for e, n in asal.items()}; B = [W[balik[n][1:]]['kata'] if isinstance(balik[n], str) else ambil(balik[n]) for n in range(1, len(kal) + 1)]
    open(A.waktu + '.baru', 'w').write(json.dumps(B if isinstance(K, list) else {str(n): x for n, x in enumerate(B, 1)}, ensure_ascii=False).replace(']], [[', ']],\n[[').replace(']], "', ']],\n"') + '\n')

ketukan, irisan, pos = [], [], 0.0; R = f'out/p2-{A.ep}'; os.makedirs(R, exist_ok=True)
for q, (s, T0, U, awal, kt, g0) in enumerate(tengah, 1):
    E = f'P2x{A.ep}{q}'; tmp = f'{R}/reel{q}'; shutil.rmtree(tmp, True); shutil.copytree(f"{A.reel}/{s['reel']}", f'{tmp}/01'); r = J(f'{tmp}/01/reel.json')
    for no, f in s['gambar'].items(): b = next(b for b in r['butir'] if b['no'] == no); b['gambar'] = f'{f}.png'; shutil.copy(f'{A.bingkai}/{f}.png', f'{tmp}/01/{f}.png')
    S(f'{tmp}/01/reel.json', r, indent=1); ek = [{**k, 'mulai': r3(k['mulai'] - T0), 'selesai': r3(k['selesai'] - T0), 'tampilan': 'layar'} for k in kal[awal:awal + len(s['isi'])]]
    S(f'naskah/tutorial/{E}.json', {'id': E, 'kalimat': ek, 'langkah': [], 'potong': {'mulai': 0, 'selesai': round((U - T0) * 60) / 60}}); S(f'scripts/rekam/{E}-waktu-kata.json', {str(n): x for n, x in enumerate(kt, 1)})
    try: o = subprocess.run(['python3', 'scripts/rekam/susun-reel.py', E, '--reel', tmp, '--kerja', f'{R}/kerja{q}', '--keluar', R, *(['--cek'] if A.cek else ['--data'] if A.data else [])], capture_output=True, text=True); print(o.stdout, o.stderr[-900:])
    finally: os.remove(f'naskah/tutorial/{E}.json'); os.remove(f'scripts/rekam/{E}-waktu-kata.json')
    if A.cek: continue
    g = lambda x: r3(x + T0); a0 = s['SA'] + g0
    ketukan += [{**k, 't': g(k['t']), **{a: g(k[a]) for a in ('tampilSejak', 'tampilSampai') if a in k}} for k in J(f'{R}/{E}.json')['ketukan']]
    if 'tampil' in s: min((k for k in ketukan if k['t'] >= T0), key=lambda k: k['t'])['tampilSejak'] = r3(s['tampil'] + g0)  # halamannya baru selesai bergeser
    irisan += [('lama', pos - g0, s['SA']), (f'{R}/{E}.mp4', a0 - T0, U - T0)]; pos = U
if A.cek: raise SystemExit
if C['seg'][-1]['SB'] is not None: irisan.append(('lama', pos - geser, v['durasi']))
diganti = lambda t: any(s['SA'] - .02 <= t < (s['SB'] or 9e9) for s in C['seg'])
for k in v['ketukan']:
    if diganti(k['t']) or any(abs(k['t'] - lama[s['a'] - 1]['mulai']) < .01 for s in C['seg']): continue
    k = {**k, 't': pindah(k['t']), **{a: pindah(k[a]) for a in ('tampilSejak', 'tampilSampai') if a in k}}; ketukan.append(k)
v['ketukan'] = sorted(ketukan, key=lambda k: k['t']); v['langkah'] = d['langkah']; v['durasi'] = akhir
if 'tanda' in v: v['tanda'] = [{'t': k['mulai'], 'i': n, 'teks': k['teks'], 'lama': r3(k['selesai'] - k['mulai'])} for n, k in enumerate(kal, 1)]
if 'sambungan' in v: v['sambungan'] = sorted({*(pindah(x) for x in v['sambungan'] if not diganti(x)), *(r3(U) for _, _, U, *_ in tengah), akhir})
if 'potongan' in v: v['potongan'] = [{'mulai': pindah(x['mulai']), 'selesai': pindah(x['selesai'])} for x in v['potongan']]; v['potongan'][-1]['selesai'] = akhir
S(f'public/rekaman/{ID}.json', v, indent=1)
if A.data: raise SystemExit
P = []
for n, (f, a, z) in enumerate(irisan):
    o = f'{R}/iris{n}.mp4'; assert a > -.001, (f, a); a = max(0, a); x = round(a * FPS); jml = round(z * FPS) - x
    cmd = ['ffmpeg', '-v', 'error', '-y', *(['-ss', f'{(x - .4) / FPS:.4f}'] if f == 'lama' and x else []), '-i', A.lama if f == 'lama' else f, '-vf', f"{'' if f == 'lama' else f'fps={FPS},'}trim=start_frame={0 if f == 'lama' else x}:end_frame={jml + (0 if f == 'lama' else x)},setpts=PTS-STARTPTS,scale={ukur[0]}:{ukur[1]}:flags=lanczos,format=yuv420p,setsar=1", '-r', str(FPS), '-c:v', 'libx264', '-crf', '14', '-preset', 'veryfast', '-g', str(FPS // 2), '-threads', '2', o]
    k = json.dumps(cmd) + str(os.path.getmtime(A.lama)) if f == 'lama' else ''  # potongan lama yang sama tidak dikodekan ulang
    P.append((o, jml, None if k and os.path.exists(o) and os.path.exists(o + '.cmd') and open(o + '.cmd').read() == k else subprocess.Popen(cmd), k))
for o, jml, x, k in P:
    assert not x or x.wait() == 0, o
    if k: open(o + '.cmd', 'w').write(k)
open(f'{R}/daftar.txt', 'w').write(''.join(f"file '{os.path.abspath(o)}'\n" for o, *_ in P))
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', f'{R}/daftar.txt', '-c', 'copy', '-movflags', '+faststart', f'public/rekaman/{ID}.mp4'], check=True)
n = int(subprocess.check_output(['ffprobe', '-v', 'error', '-select_streams', 'v', '-count_packets', '-show_entries', 'stream=nb_read_packets', '-of', 'csv=p=0', f'public/rekaman/{ID}.mp4'], text=True).strip().strip(','))
print('bingkai', n, 'seharusnya', round(akhir * FPS), [j for _, j, *_ in P])
