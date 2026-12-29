#!/usr/bin/env python3
"""Akhir ep11 diganti alur kirim baru (29 Des 2026): kalimat 52–54 lama → 52–56 baru, rekaman 0–223,35 dtk lama + potret baru.

  python3 scripts/rekam/11-sambung.py <reel ekor> <rekaman lama .mp4> <waktu-kata pengganti .json>
Reel: 14-langkah.cjs langkah ep11 + ep11b (UKURAN=600x540). Jalankan dari JSON versi git. Pengecekan lanjutan: cek-sop, cek-ketukan."""
import json, os, subprocess, sys, shutil
REEL, LAMA, WKB = sys.argv[1:4]  # tambahkan `data` di akhir bila videonya tidak berubah
ID = '11-dropship-shopee-tiktok'; T0 = 223.352; FPS = 30
J = lambda f: json.load(open(f)); S = lambda f, d, **o: json.dump(d, open(f, 'w'), ensure_ascii=False, **o)
F = f'naskah/tutorial/{ID}.json'; GIT = lambda f: json.loads(subprocess.check_output(['git', 'show', f'60ecb58:{f}']))
d = GIT(F); wk = GIT('scripts/rekam/11-waktu-kata.json'); w = J(WKB)
BARU = [('Buka Keep, centang barangnya, lalu klik Buat Tagihan + Kirim Barang.', 'Buat Tagihan + Kirim Barang'), ('Pilih Resi sendiri, lalu klik Unggah PDF resi.', 'Resi sendiri'),
        ('Pakai PDF resi dari Shopee atau TikTok Shop.', None), ('Alamat pembeli dan nama tokomu sudah ada di situ.', None), ('Kalau ongkirnya sudah diurus Shopee, pilih Sudah dibayar.', 'Sudah dibayar')]
UCAP = {0: ('Keep', 'kip')}
lama = d['kalimat']; assert len(lama) == 56 and lama[51]['mulai'] == T0
dur = lambda f: float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]))
SU = f'public/suara/tutorial/{ID}'; kal = lama[:51]; kata = wk[:51]; t = T0
for i, (teks, sorot) in enumerate(BARU):
    nf = f'suara/tutorial/{ID}/ganti-{i + 1}.mp3'; u = dur(f'public/{nf}'); m = round(t, 3)
    ucap = teks.replace(*UCAP[i]) if i in UCAP else teks
    kal.append({'teks': teks, 'mulai': m, 'selesai': round(m + u, 3), **({'sorot': sorot} if sorot else {}), 'narasiDari': f'[friendly] {ucap} {{"model":"eleven_v4","suara":"laras"}}', 'narasi': nf})
    kata.append(w[f'11-{i + 1}']); t = m + u + (.3 if i in (0, 3) else .12)
geser = t + .15 - lama[54]['mulai']
for k, x in zip(lama[54:], wk[54:]): kal.append({**k, 'mulai': round(k['mulai'] + geser, 3), 'selesai': round(k['selesai'] + geser, 3)}); kata.append(x)
akhir = round((lama[-1]['selesai'] + geser + .28) * FPS) / FPS
d['kalimat'] = kal; d['potong']['selesai'] = round(akhir, 3); S(F, d, indent=1); open(F, 'a').write('\n'); S('scripts/rekam/11-waktu-kata.json', kata)
# Ekor: naskah sementara yang mulai dari 0, supaya susun-reel cukup menata tujuh kalimat ini.
E = '11ekor'; ekor = [{**k, 'mulai': round(k['mulai'] - T0, 3), 'selesai': round(k['selesai'] - T0, 3), 'tampilan': 'layar'} for k in kal[51:]]
S(f'naskah/tutorial/{E}.json', {'id': E, 'kalimat': ekor, 'langkah': [], 'potong': {'mulai': 0, 'selesai': akhir - T0}}); S(f'scripts/rekam/{E}-waktu-kata.json', {str(i): x for i, x in enumerate(kata[51:], 1)})
R = 'out/reel-11'; shutil.rmtree(R, True); shutil.copytree(f'{REEL}/08', f'{R}/reel/01'); r = J(f'{R}/reel/01/reel.json')
for b in r['butir']:
    if 'k' in b: b['k'] -= 51
S(f'{R}/reel/01/reel.json', r)
try: print(subprocess.run(['python3', 'scripts/rekam/susun-reel.py', E, '--reel', f'{R}/reel', '--kerja', f'{R}/kerja', '--keluar', R], capture_output=True, text=True, check=True).stdout)
finally: os.remove(f'naskah/tutorial/{E}.json'); os.remove(f'scripts/rekam/{E}-waktu-kata.json')
v = J(LAMA[:-4] + '.json'); e = J(f'{R}/{E}.json'); T = 6689 / FPS  # di sini layar lama pindah ke Request Kirim; layar Keep yang baru ditahan dari sini sampai kalimat 52
g = lambda x: round(x + T0, 3)
for k in v['ketukan']:
    if k['t'] < T < k['t'] + k.get('lama', 0) + .4: k['tampilSampai'] = round(T - .02, 3)
v['ketukan'] = [k for k in v['ketukan'] if k['t'] < T0] + [{**k, 't': g(k['t']), **{a: g(k[a]) for a in ('tampilSejak', 'tampilSampai') if a in k}} for k in e['ketukan']]
v['tanda'] = [{'t': k['mulai'], 'i': i, 'teks': k['teks'], 'lama': round(k['selesai'] - k['mulai'], 3)} for i, k in enumerate(kal, 1)]
u = [k['t'] for k in v['ketukan'] if k['label'] in ('resi-shopee.pdf', 'Sudah dibayar')]; v['situs'] += [{'t': round(u[0] - .02, 3), 'nama': 'resi-shopee.pdf'}, {'t': round(kal[55]['mulai'], 3), 'nama': 'contoh.kelolify.com'}]
v['sambungan'] = [s for s in v['sambungan'] if s < T0] + [round(T, 3), round(akhir, 3)]; v['durasi'] = round(akhir, 3); v['potonganBaru'] = {'mulai': round(T, 3)}
S(f'public/rekaman/{ID}.json', v, indent=1); n = round(T * FPS)
if 'data' in sys.argv: sys.exit('hanya data')  # potret sama, yang berubah kotaknya
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', LAMA, '-i', f'{R}/{E}.mp4', '-filter_complex', f'[0:v]trim=end_frame={n},setpts=PTS-STARTPTS,format=yuv420p,setsar=1[a];[1:v]fps={FPS},tpad=start_duration={T0 - T:.4f}:start_mode=clone,format=yuv420p,setsar=1[b];[a][b]concat=n=2:v=1[v]', '-map', '[v]', '-r', str(FPS), '-c:v', 'libx264', '-crf', '14', '-preset', 'veryfast', '-g', '15', '-movflags', '+faststart', f'public/rekaman/{ID}.mp4'], check=True)
print('selesai', akhir, 'bingkai', round(akhir * FPS))
