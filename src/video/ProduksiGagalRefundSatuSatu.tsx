/**
 * R21 · Produksi gagal, refund satu-satu? — naskah: `naskah/R21-produksi-gagal-refund-satu-satu.md`. Episode 21 serial "Sehari Jadi Admin PO".
 * Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: sekantong uang jatuh dan pecah, koinnya melompat
 * berkelompok ke dua belas dompet reseller yang menutup beruntun.
 */
import { memo } from "react";
import { AbsoluteFill, Audio, random, staticFile, useCurrentFrame } from "remotion";
import { detik, FPS, gayaBadan, gayaJudul, gayaSemiPadat, warna } from "../brand";
import { durasiDenganOutro, Kertas, Latar, LayarHP, SisipOutro } from "../komponen";
import { bahan, Benda, Cap, kain, lintasan, maju01, Orang, taruh, TitikKlik } from "../komponen/analogi";
import { Centang, Gamis, KartuAngka, Koin, MERAH, Plakat } from "./reels/benda";
import { BarisAjakan, cepat, ChatBesar, DaftarEfek, type EfekSuara, halus, Judul, KepalaToko, Lonceng, lurus, Meja, rp, SariPanggung, sentakan } from "./reels/bersama";

/** Awal adegan dari waktu kata `R21-produksi-gagal-refund-satu-satu-narasi-laras.mp3` (41,68 dtk). */
const A = { akhir: 42.1 } as const;
const DURASI_ISI = detik(A.akhir);
export const DURASI_PRODUKSI_GAGAL = durasiDenganOutro(DURASI_ISI);

// ───────────────────────── Data: 12 reseller, masing-masing 1 pcs yang sudah dibayar ─────────────────────────

const RESELLER = ["Aisyah", "Nia", "Sekar", "Melati", "Rahma", "Dewi", "Lina", "Tari", "Wulan", "Hana", "Putri", "Ratna"] as const;
const HARGA = 150_000;
const KOIN_PER_DOMPET = 3;

// ───────────────────────── Benda episode ini ─────────────────────────

/** Mesin jahit 620 × 440. `jarum` 0..1 = jarum turun, `kain` = panjang kain Maroon yang tersisa di mejanya (px). */
const MesinJahit: React.FC<{ jarum: number; sisa: number; putar: number }> = ({ jarum, sisa, putar }) => (
  <svg width="620" height="440" viewBox="0 0 620 440" style={{ display: "block", overflow: "visible" }} aria-hidden>
    <ellipse cx="310" cy="434" rx="330" ry="14" fill="rgba(8,6,40,0.5)" />
    <path d="M70 30 L500 30 Q570 30 570 100 L570 372 L430 372 L430 150 L170 150 L170 214 L70 214 Q44 214 44 188 L44 60 Q44 30 70 30 Z" fill={warna.kertas} />
    <path d="M500 30 Q570 30 570 100 L570 372 L520 372 L520 110 Q520 60 470 30 Z" fill={warna.mailerTua} />
    <rect x="86" y="70" width="70" height="104" rx="12" fill={warna.navyTerang} /><circle cx="300" cy="90" r="24" fill={warna.mailerTua} /><circle cx="370" cy="90" r="24" fill={warna.mailerTua} />
    <g transform={`rotate(${putar} 590 130)`}><circle cx="590" cy="130" r="52" fill={warna.navyTerang} /><rect x="584" y="84" width="12" height="92" rx="6" fill={warna.kertas} /></g>
    <rect x="250" y="-20" width="44" height="50" rx="8" fill={kain.maroon.utama} /><path d="M272 6 L120 40 L112 70" fill="none" stroke={kain.maroon.utama} strokeWidth="5" />
    <g transform={`translate(0 ${jarum * 40})`}><rect x="110" y="200" width="20" height="74" fill={bahan.logam} /><path d="M116 274 L124 274 L120 326 Z" fill={bahan.logamGelap} /></g>
    <rect x="0" y="372" width="620" height="60" rx="16" fill={warna.navyTerang} /><rect x="0" y="372" width="620" height="18" rx="9" fill={warna.kertas} />
    {sisa > 0 ? <path d={`M${190 - sisa} 352 Q${190 - sisa * 0.6} 340 ${190 - sisa * 0.3} 354 T190 356 L190 374 L${190 - sisa} 374 Z`} fill={kain.maroon.utama} /> : null}
  </svg>
);

/** Kertas "Refund" 270 × 170. */
const KertasRefund = memo<{ nama: string }>(({ nama }) => (
  <Kertas style={{ width: 270, height: 170, boxSizing: "border-box", padding: "20px 10px", textAlign: "center" }}>
    <div style={{ ...gayaJudul, fontSize: 58, lineHeight: 1.15, color: MERAH }}>Refund</div>
    <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 40, marginTop: 4 }}>{nama}</div>
  </Kertas>
));
KertasRefund.displayName = "KertasRefund";

/** Kantong uang 330 × 300. `pecah` 0..1 = robek dan mengempis. */
const Kantong: React.FC<{ pecah: number }> = ({ pecah }) => (
  <div style={{ position: "relative", width: 330, height: 300, transform: `scale(${1 + 0.25 * pecah}, ${1 - 0.8 * pecah})`, transformOrigin: "50% 100%", opacity: 1 - maju01(pecah, 0.6, 0.4, lurus) }}>
    <svg width="330" height="300" viewBox="0 0 330 300" style={{ position: "absolute", inset: 0, overflow: "visible" }} aria-hidden>
      <path d="M126 70 L96 10 Q165 34 234 10 L204 70 Z" fill={bahan.kardusTerang} />
      <path d="M126 66 Q10 130 14 236 Q18 298 80 298 L250 298 Q312 298 316 236 Q320 130 204 66 Z" fill={bahan.kardus} />
      <path d="M204 66 Q320 130 316 236 Q312 298 250 298 L200 298 Q270 260 256 170 Q246 110 180 66 Z" fill={bahan.kardusGelap} opacity="0.6" />
      <rect x="112" y="56" width="106" height="24" rx="12" fill={warna.navyTerang} />
    </svg>
    <div style={{ ...gayaJudul, position: "absolute", left: 0, width: 330, top: 158, textAlign: "center", fontSize: 40, color: warna.tinta }}>{rp(HARGA * RESELLER.length)}</div>
  </div>
);

/** Dompet reseller 205 × 150: `tutup` 0..1 = lidahnya menutup. */
const Dompet: React.FC<{ tutup: number }> = ({ tutup }) => (
  <svg width="205" height="150" viewBox="0 0 205 150" style={{ display: "block", overflow: "visible" }} aria-hidden>
    <path d="M10 40 L195 40 L195 140 Q195 150 185 150 L20 150 Q10 150 10 140 Z" fill="#0F0C46" />
    <g transform={`translate(0 40) scale(1 ${-0.55 + 1.2 * tutup})`}><path d="M10 0 L195 0 L186 62 Q184 72 172 72 L33 72 Q21 72 19 62 Z" fill="#8D87EA" /></g>
    <path d="M10 58 L195 58 L195 140 Q195 150 185 150 L20 150 Q10 150 10 140 Z" fill={warna.navyTerang} />
    {tutup > 0.6 ? <><path d="M10 40 L195 40 L186 88 Q184 98 172 98 L33 98 Q21 98 19 88 Z" fill="#8D87EA" /><circle cx="102" cy="92" r="12" fill={warna.stabilo} /></> : null}
  </svg>
);

// ───────────────────────── Hook: kain habis, kertas refund berjatuhan ─────────────────────────

const REFUND = [[640, 690, 6, -0.5], [670, 880, -7, -0.4], [560, 1000, 4, 0.6], [700, 1040, 8, 0.95], [90, 1240, -6, 1.2], [390, 1270, 3, 1.45], [690, 1250, -5, 1.7]] as const;
const Hook: React.FC<{ t: number }> = ({ t }) => {
  if (t > 3.1) return null;
  const pergi = maju01(t, 2.5, 0.4, cepat);
  const macet = t > 0.8;
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateY(${1500 * pergi}px)` }}>
      <Meja />
      <Benda p={{ x: 40 + (macet ? 0 : Math.sin(t * 90) * 4), y: 690, s: 1 }} w={620} h={440}><MesinJahit jarum={macet ? 0 : (Math.sin(t * 40) + 1) / 2} sisa={150 * (1 - maju01(t, 0, 0.8, lurus))} putar={macet ? 290 : t * 360} /></Benda>
      {REFUND.map(([x, y, r, d], i) => { const u = maju01(t, d, 0.38, cepat); return u > 0 ? <Benda key={i} z={3} p={{ x: x + 500 * (1 - u), y: y - 260 * (1 - u), r: r + 40 * (1 - u) }} w={270} h={170}><KertasRefund nama={RESELLER[i]} /></Benda> : null; })}
    </div>
  );
};

// ───────────────────────── Masalah: kain habis, dua belas sudah bayar ─────────────────────────

const LUNAS = (k: number) => 6.95 + k * 0.11;
const SudahBayar: React.FC<{ t: number }> = ({ t }) => {
  if (t < 2.5 || t > 9.4) return null;
  const pergi = maju01(t, 8.75, 0.4, cepat);
  const rol = maju01(t, 5.0, 0.7, lurus);
  const angkat = maju01(t, 6.15, 0.4, cepat);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${-1200 * pergi}px)` }}>
      <Benda z={4} p={{ x: 60, y: 520, s: taruh(t, 3.2, 0.35) }} w={900} h={190} asal="0 100%"><ChatBesar nama="Konveksi" pesan="Kain Maroon habis, Kak" w={900} ukuran={62} /></Benda>
      {angkat < 1 ? (
        <Benda z={2} p={{ x: 190 - 900 * (1 - maju01(t, 3.5, 0.45)), y: 850 + 1200 * angkat }} w={640} h={420}>
          <svg width="640" height="420" viewBox="0 0 640 420" style={{ overflow: "visible" }} aria-hidden>
            <ellipse cx="320" cy="404" rx="330" ry="16" fill="rgba(8,6,40,0.45)" />
            <rect x="40" y={210 - 130 * (1 - rol)} width="560" height={60 + 260 * (1 - rol)} rx={30 + 60 * (1 - rol)} fill={kain.maroon.utama} />
            <rect x="40" y={222 + 60 * (1 - rol)} width="560" height={24 + 60 * (1 - rol)} fill={kain.maroon.gelap} opacity="0.5" />
            {rol < 1 ? <path d={`M600 ${240} L${600 + 500} 240 L${600 + 500} 262 L600 262 Z`} fill={kain.maroon.utama} /> : null}
            <rect x="0" y="206" width="640" height="68" rx="34" fill={bahan.kardus} opacity={rol > 0.95 ? 1 : 0} />
            <circle cx="24" cy="240" r="34" fill={bahan.kardusTerang} /><circle cx="24" cy="240" r="14" fill={bahan.kardusDalam} />
          </svg>
        </Benda>
      ) : null}
      {RESELLER.map((n, k) => {
        const p = taruh(t, 6.3 + k * 0.045, 0.28);
        return p > 0 ? (
          <Benda key={n} z={3} p={{ x: 60 + (k % 4) * 229, y: 740 + Math.floor(k / 4) * 250, s: p, r: (random(`l${k}`) - 0.5) * 4 }} w={213} h={232}>
            <Kertas style={{ position: "relative", width: 213, height: 232, boxSizing: "border-box", paddingTop: 20, textAlign: "center" }}>
              <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 42 }}>{n}</div><div style={{ ...gayaBadan, fontWeight: 600, fontSize: 36, marginTop: 4 }}>{rp(HARGA)}</div>
              <div style={{ position: "absolute", left: 0, right: 0, top: 138 }}><Cap p={maju01(t, LUNAS(k), 0.2)} ukuran={48}>Lunas</Cap></div>
            </Kertas>
          </Benda>
        ) : null;
      })}
    </div>
  );
};

// ───────────────────────── Puncak: tiga langkah yang sama berputar ─────────────────────────

const LANGKAH = ["Rekening", "Hitung", "Transfer"] as const;
const Berputar: React.FC<{ t: number }> = ({ t }) => {
  if (t < 8.6 || t > 16.0) return null;
  const masuk = maju01(t, 8.95, 0.4);
  const pergi = maju01(t, 15.4, 0.4, cepat);
  // langkah pertama pelan mengikuti kata, lalu berputar terus
  const putar = maju01(t, 10.9, 0.4, halus) + maju01(t, 12.2, 0.4, halus) + Math.max(0, t - 13.0) * 1.55;
  const depan = Math.round(putar) % 3;
  const n = t < 13.0 ? 0 : t < 14.0 ? 1 : t < 14.75 ? 2 : 3;
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateY(${1400 * (1 - masuk) + 1500 * pergi}px)` }}>
      <SariPanggung t={t} p={{ x: 345, y: 725, s: 1.28 }} raut={t > 13.8 ? "kaget" : "lelah"} lirik={Math.sin(putar * 2.1)} />
      <Meja />
      {LANGKAH.map((s, i) => {
        // sudut 90° = depan bawah
        const a = Math.PI / 2 - ((putar - i) / 3) * Math.PI * 2;
        const dekat = (Math.sin(a) + 1) / 2;
        const aktif = i === depan;
        return (
          <Benda key={s} z={dekat > 0.45 ? 6 : 1} p={{ x: 510 + Math.cos(a) * 285 - 170, y: 850 + Math.sin(a) * 235 - 65, s: 0.8 + 0.3 * dekat }} w={340} h={130}>
            <Plakat w={340} h={130} ukuran={58} merah={aktif}>{s}</Plakat>
          </Benda>
        );
      })}
      <Benda z={7} p={{ x: 240, y: 1240 }} w={540} h={250}><KartuAngka judul="Sudah ditransfer" angka={`${n} dari ${RESELLER.length}`} w={540} h={250} ukuran={112} ukuranJudul={48} merah /></Benda>
    </div>
  );
};

// ───────────────────────── Caranya: centang, Gagal, alasan, tandai ─────────────────────────

const K = { centang: 17.5, gagal: 18.6, tandai: 21.95 } as const;
const VARIAN = [["Maroon", "maroon", 12], ["Sage", "sage", 20], ["Dusty", "dusty", 15]] as const;
const Caranya: React.FC<{ t: number }> = ({ t }) => {
  if (t < 15.4 || t > 23.3) return null;
  const p = lintasan(t, [[15.65, { x: 120, y: 2000, s: 1.18, r: 5 }], [16.2, { x: 120, y: 515, s: 1.18 }], [22.55, { x: 120, y: 515, s: 1.18 }], [22.95, { x: 120, y: 2100, s: 1.18 }]]);
  const c = taruh(t, K.centang + 0.05, 0.25);
  const lembar = maju01(t, K.gagal + 0.2, 0.35);
  const alasan = "Kain habis";
  const huruf = Math.round(alasan.length * maju01(t, 19.55, 0.8, lurus));
  return (
    <Benda p={p} w={660} h={1360} asal="0 0">
      <LayarHP jam="13.20" latarLayar={warna.mailer}>
        <div style={{ position: "absolute", inset: "70px 0 0 0", backgroundColor: warna.mailer, color: warna.tinta }}>
          <KepalaToko judul="Rekap Varian" />
          <div style={{ padding: "22px 24px" }}>
            <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 46, marginBottom: 16 }}>Gamis Nayra</div>
            {VARIAN.map(([nama, k, n], i) => (
              <div key={nama} style={{ position: "relative", height: 132, marginBottom: 16, borderRadius: 16, boxSizing: "border-box", border: `4px solid ${i === 0 && c > 0.5 ? warna.navy : warna.kertas}`, backgroundColor: warna.kertas, display: "flex", alignItems: "center", gap: 22, padding: "0 24px" }}>
                <div style={{ width: 62, height: 62, borderRadius: 12, boxSizing: "border-box", border: `5px solid ${warna.navy}`, backgroundColor: i === 0 && c > 0.3 ? warna.navy : warna.kertas, display: "flex", alignItems: "center", justifyContent: "center" }}>{i === 0 && c > 0 ? <svg width="44" height="44" viewBox="0 0 44 44" style={{ transform: `scale(${c})` }} aria-hidden><path d="M8 23 L18 33 L37 11" fill="none" stroke={warna.kertas} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" /></svg> : null}</div>
                <span style={{ width: 50, height: 50, borderRadius: 25, backgroundColor: kain[k].utama }} />
                <span style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 50, flex: 1 }}>{nama}</span><span style={{ ...gayaBadan, fontWeight: 600, fontSize: 42 }}>{n} pcs</span>
                {i === 0 ? <div style={{ position: "absolute", left: 52, top: 66 }}><TitikKlik t={t} klik={K.centang} /></div> : null}
              </div>
            ))}
            {c > 0 ? <div style={{ position: "relative", height: 112, borderRadius: 16, backgroundColor: MERAH, color: warna.kertas, ...gayaSemiPadat, fontWeight: 700, fontSize: 52, display: "flex", alignItems: "center", justifyContent: "center", transform: `translateY(${60 * (1 - c)}px)`, opacity: Math.min(1, c * 2) }}>Gagal<div style={{ position: "absolute", left: 420, top: 58 }}><TitikKlik t={t} klik={K.gagal} /></div></div> : null}
          </div>
          {lembar > 0 ? (
            <>
              <div style={{ position: "absolute", inset: 0, backgroundColor: "rgba(12,10,50,0.5)", opacity: lembar }} />
              <div style={{ position: "absolute", left: 0, right: 0, top: 210 + 1000 * (1 - lembar), height: 1100, borderRadius: "36px 36px 0 0", backgroundColor: warna.kertas, padding: "36px 30px", boxSizing: "border-box" }}>
                <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 44, whiteSpace: "nowrap" }}>Alasan gagal produksi</div>
                <div style={{ height: 190, marginTop: 20, borderRadius: 16, border: `5px solid ${warna.navyTerang}`, boxSizing: "border-box", padding: "22px 26px", ...gayaSemiPadat, fontWeight: 700, fontSize: 60 }}>{alasan.slice(0, huruf)}{t < 21 && t % 0.7 < 0.4 ? <span style={{ borderLeft: `5px solid ${warna.navy}`, marginLeft: 4 }} /> : null}</div>
                <div style={{ position: "relative", height: 122, marginTop: 28, borderRadius: 16, backgroundColor: huruf === alasan.length ? MERAH : warna.mailerTua, color: warna.kertas, ...gayaSemiPadat, fontWeight: 700, fontSize: 48, whiteSpace: "nowrap", display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${1 - 0.05 * Math.max(0, 1 - Math.abs(t - K.tandai) / 0.12)})` }}>Tandai Gagal Produksi<div style={{ position: "absolute", left: 480, top: 84 }}><TitikKlik t={t} klik={K.tandai} /></div></div>
              </div>
            </>
          ) : null}
        </div>
      </LayarHP>
    </Benda>
  );
};

// ───────────────────────── Kejutan: kantong pecah, koin melompat ke dua belas dompet ─────────────────────────

const PECAH = 24.3;
const letak = (k: number) => ({ x: 62 + (k % 4) * 229, y: 835 + Math.floor(k / 4) * 214 });
const TIBA = (k: number) => PECAH + 0.55 + k * 0.17;
const KeSaldo: React.FC<{ t: number }> = ({ t }) => {
  if (t < 22.7 || t > 29.7) return null;
  const pergi = maju01(t, 28.95, 0.4, cepat);
  const jatuh = maju01(t, 23.15, 0.4, cepat);
  const pecah = maju01(t, PECAH, 0.3, lurus);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${-1200 * pergi}px)` }}>
      {RESELLER.map((n, k) => {
        const q = letak(k);
        const p = taruh(t, 22.95 + k * 0.035, 0.3);
        const tutup = maju01(t, TIBA(k) + 0.26, 0.16, cepat);
        const denyut = Math.sin(maju01(t, TIBA(k) + 0.36, 0.25, lurus) * Math.PI);
        return p > 0 ? (
          <Benda key={n} z={2} p={{ x: q.x, y: q.y, s: p * (1 + 0.08 * denyut) }} w={205} h={205}>
            <Dompet tutup={tutup} />
            <div style={{ ...gayaSemiPadat, fontWeight: 700, marginTop: 4, textAlign: "center", fontSize: tutup > 0.9 ? 36 : 38, lineHeight: "46px", color: tutup > 0.9 ? warna.stabilo : warna.kertas, whiteSpace: "nowrap" }}>{tutup > 0.9 ? rp(HARGA) : n}</div>
          </Benda>
        ) : null;
      })}
      {jatuh > 0 && pecah < 1 ? <Benda z={4} p={{ x: 345 + 760 * (1 - jatuh), y: 520 - 40 * Math.sin(jatuh * Math.PI), r: 40 * (1 - jatuh) + (t > 23.9 ? Math.sin(t * 70) * 4 : 0), s: 1 + 0.08 * maju01(t, 23.9, 0.4) }} w={330} h={300} asal="50% 100%"><Kantong pecah={pecah} /></Benda> : null}
      {RESELLER.flatMap((_, k) =>
        Array.from({ length: KOIN_PER_DOMPET }, (_, c) => {
          const tiba = TIBA(k) + c * 0.06;
          if (t < PECAH + 0.08 || t > tiba + 0.02) return null;
          const q = letak(k);
          // menyembur dulu ke sekitar kantong, lalu melompat ke dompetnya
          const semburX = 510 + (random(`sx${k}${c}`) - 0.5) * 760;
          const semburY = 560 + random(`sy${k}${c}`) * 190;
          const l = lintasan(t, [[PECAH + 0.08, { x: 478, y: 720 }], [PECAH + 0.36, { x: semburX - 32, y: semburY }], [Math.max(PECAH + 0.37, tiba - 0.38), { x: semburX - 32, y: semburY + 14 }], [tiba, { x: q.x + 70, y: q.y + 28, s: 0.8 }, 70]]);
          return <Benda key={`${k}-${c}`} z={5} p={{ ...l, r: (t * 300 + k * 40) % 360 > 180 ? 8 : -8 }} w={64} h={64}><Koin s={64} /></Benda>;
        }),
      )}
      {t > 27.95 ? <Benda z={6} p={{ x: 160, y: 590, s: taruh(t, 27.98, 0.35) }} w={700} h={170}><Plakat w={700} h={170} ukuran={62}><Centang s={90} />12 saldo, sekali jalan</Plakat></Benda> : null}
    </div>
  );
};

// ───────────────────────── Hasil: notifikasi, lalu saldonya dipakai ─────────────────────────

const Dipakai: React.FC<{ t: number }> = ({ t }) => {
  if (t < 28.9 || t > 36.2) return null;
  const pergi = maju01(t, 35.4, 0.4, cepat);
  const p = lintasan(t, [[29.2, { x: 50, y: 2000, s: 0.98, r: -4 }], [29.75, { x: 50, y: 530, s: 0.98 }]]);
  const notif = taruh(t, 30.35, 0.38);
  const belanja = maju01(t, 32.85, 0.35);
  const saldo = maju01(t, 33.95, 0.5, lurus);
  const beres = taruh(t, 34.75, 0.3);
  const gamis = lintasan(t, [[34.75, { x: 95, y: 760, s: 0.55, r: -10 }], [35.2, { x: 700, y: 760, s: 1 }, 90]]);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${-1200 * pergi}px)` }}>
      <Benda p={{ x: 675 + 600 * (1 - maju01(t, 29.5, 0.45)), y: 1080, s: 1.5 }} w={220} h={250} asal="0 0"><Orang warnaKain="sage" baju="mocca" badan={500} /></Benda>
      <Benda z={3} p={{ ...p, r: p.r + (t > 30.35 && t < 30.8 ? Math.sin(t * 80) * 0.8 : 0) }} w={660} h={1360} asal="0 0">
        <LayarHP jam="13.21" latarLayar={warna.mailer}>
          <div style={{ position: "absolute", inset: "70px 0 0 0", color: warna.tinta }}>
            <KepalaToko judul={belanja > 0.5 ? "Checkout" : "Notifikasi"} />
            {notif > 0 && belanja < 1 ? (
              <div style={{ margin: "30px 24px", padding: "30px 28px 34px", borderRadius: 18, backgroundColor: warna.stabilo, transform: `scale(${notif}) translateX(${-700 * belanja}px)`, boxShadow: "0 20px 34px -16px rgba(8,6,40,0.7)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 20 }}><Lonceng ukuran={84} warnaIsi={warna.tinta} goyang={t < 31.4 ? Math.sin(t * 24) * 16 : 0} /><div style={{ ...gayaJudul, fontSize: 50, lineHeight: 1.12 }}>Item Gagal Produksi</div></div>
                <div style={{ ...gayaBadan, fontWeight: 600, fontSize: 42, marginTop: 24 }}>Kembali ke saldo</div>
                <div style={{ ...gayaJudul, fontSize: 92, lineHeight: 1.15, transform: `scale(${1 + 0.06 * Math.sin(maju01(t, 31.95, 0.4, lurus) * Math.PI)})`, transformOrigin: "0 50%" }}>{rp(HARGA)}</div>
              </div>
            ) : null}
            {belanja > 0 ? (
              <div style={{ position: "absolute", left: 24, right: 24, top: 124, transform: `translateX(${700 * (1 - belanja)}px)` }}>
                <div style={{ height: 270, borderRadius: 18, backgroundColor: warna.kertas, display: "flex", alignItems: "center", gap: 20, padding: "0 20px" }}>
                  <Gamis w={200} warnaKain="sage" /><div><div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 48, whiteSpace: "nowrap" }}>Gamis Nayra</div><div style={{ ...gayaBadan, fontWeight: 600, fontSize: 40 }}>Sage</div><div style={{ ...gayaJudul, fontSize: 50, color: warna.navy }}>{rp(HARGA)}</div></div>
                </div>
                <div style={{ height: 116, marginTop: 20, borderRadius: 18, backgroundColor: saldo > 0 ? warna.navyLembut : warna.kertas, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 26px" }}><span style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 44 }}>Saldo</span><span style={{ ...gayaJudul, fontSize: 48, color: warna.navy }}>{saldo > 0 ? `−${rp(Math.round((HARGA * saldo) / 10_000) * 10_000)}` : rp(HARGA)}</span></div>
                <div style={{ height: 180, marginTop: 20, borderRadius: 18, boxSizing: "border-box", padding: "22px 26px", backgroundColor: saldo >= 1 ? warna.stabilo : warna.kertas }}><div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 44 }}>Sisa tagihan</div><div style={{ ...gayaJudul, fontSize: 78, lineHeight: 1.15 }}>{rp(Math.round((HARGA * (1 - saldo)) / 10_000) * 10_000)}</div></div>
              </div>
            ) : null}
          </div>
        </LayarHP>
      </Benda>
      {beres > 0 ? <Benda z={6} p={gamis} w={270} h={306}><Gamis w={270} warnaKain="sage" /></Benda> : null}
    </div>
  );
};

// ───────────────────────── Ajakan: mesin jahit jalan lagi ─────────────────────────

const JalanLagi: React.FC<{ t: number }> = ({ t }) => {
  if (t < 35.3) return null;
  const m = maju01(t, 35.65, 0.5);
  return (
    <>
      <SariPanggung t={t} p={{ x: 50 - 700 * (1 - m), y: 650, s: 1.4 }} raut="senang" lirik={t < 39 ? 0.8 : 0} />
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${900 * (1 - maju01(t, 35.5, 0.4))}px)` }}><Meja /></div>
      <Benda z={2} p={{ x: 440 + 800 * (1 - m), y: 742 + Math.sin(t * 50) * 1.5, s: 0.86 }} w={620} h={440} asal="0 100%"><MesinJahit jarum={(Math.sin(t * 24) + 1) / 2} sisa={0} putar={t * 240} /></Benda>
      <Benda z={3} p={{ x: 90, y: 1240, s: taruh(t, 37.0, 0.35), r: -2 }} w={840} h={210}><Kertas style={{ width: 840, height: 210, boxSizing: "border-box", padding: "30px 20px", textAlign: "center" }}><div style={{ ...gayaJudul, fontSize: 64, lineHeight: 1.18 }}>Refund ke saldo,</div><div style={{ ...gayaJudul, fontSize: 64, lineHeight: 1.18, color: warna.navy }}>sekali jalan</div></Kertas></Benda>
    </>
  );
};

const Panggung: React.FC<{ t: number }> = ({ t }) => {
  const mundur = maju01(t, 39.7, 1.6, halus);
  const getar = sentakan(t, 0.8, 8) + sentakan(t, 23.55, 20) + sentakan(t, PECAH, 14) + sentakan(t, 14.75, 8);
  return (
    <AbsoluteFill style={{ transform: `translateY(${getar}px) scale(${1 - 0.05 * mundur})`, transformOrigin: "510px 1180px" }}>
      <Hook t={t} />
      <SudahBayar t={t} />
      <Berputar t={t} />
      <Caranya t={t} />
      <KeSaldo t={t} />
      <Dipakai t={t} />
      <JalanLagi t={t} />
    </AbsoluteFill>
  );
};

const EFEK: EfekSuara[] = [
  ...Array.from({ length: 6 }, (_, i) => ["langkah", 0.02 + i * 0.13, 0.22, 1.5] as EfekSuara), ["salah", 0.82, 0.34], ...REFUND.slice(2).map(([, , , d], i) => ["kertas", d + 0.3, 0.32, 0.95 + i * 0.04] as EfekSuara), ["sedot", 2.5, 0.16],
  ["bip", 3.2, 0.36], ["kertas", 5.0, 0.34, 0.8], ["salah", 5.7, 0.2], ...RESELLER.map((_, k) => ["cap", LUNAS(k) + 0.12, 0.26, 1 + (k % 4) * 0.05] as EfekSuara), ["sedot", 8.8, 0.16],
  ["ketuk", 10.2, 0.3], ["ketuk", 11.1, 0.3], ["ketuk", 12.4, 0.3], ...Array.from({ length: 6 }, (_, i) => ["sedot", 13.1 + i * 0.4, 0.14, 1.1 + i * 0.05] as EfekSuara), ["cap", 13.0, 0.26], ["cap", 14.0, 0.26], ["salah", 14.75, 0.26],
  ["sedot", 15.7, 0.16], ["ketuk", K.centang, 0.45], ["ketuk", K.gagal, 0.45], ...Array.from({ length: 6 }, (_, i) => ["ketuk", 19.57 + i * 0.13, 0.18, 1.35] as EfekSuara), ["ketuk", K.tandai, 0.5],
  ["jatuh", 23.5, 0.65, 0.8], ["kertas", PECAH, 0.55, 0.75], ["jatuh", PECAH + 0.05, 0.45, 1.2], ...RESELLER.map((_, k) => ["ketuk", TIBA(k), 0.24, 1.5] as EfekSuara), ...RESELLER.map((_, k) => ["saklar", TIBA(k) + 0.36, 0.3, 1 + k * 0.03] as EfekSuara), ["cap", 28.15, 0.44],
  ["sedot", 29.0, 0.16], ["bip", 30.35, 0.42], ["bip", 30.53, 0.3, 1.2], ["sedot", 32.85, 0.2], ["ketuk", 34.45, 0.36, 1.3], ["sedot", 34.8, 0.26, 1.2], ["sedot", 35.45, 0.16], ...Array.from({ length: 10 }, (_, i) => ["langkah", 36.0 + i * 0.13, 0.08, 1.5] as EfekSuara), ["cap", 37.2, 0.36],
];

export const ProduksiGagalRefundSatuSatu: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Latar varian="navy">
      <Panggung t={t} />
      <Judul t={t} dari={-1} sampai={2.5} baris={["Produksi gagal,", "refund satu-satu?"]} stabilo="satu-satu?" ukuran={100} />
      <Judul t={t} dari={2.9} sampai={6.15} baris={["Kain Maroon", "habis"]} ukuran={108} />
      <Judul t={t} dari={6.3} sampai={8.75} baris={["12 reseller", "sudah bayar"]} stabilo="sudah" ukuran={106} />
      <Judul t={t} dari={9.1} sampai={13.6} baris={["Rekening, hitung,", "transfer"]} ukuran={100} />
      <Judul t={t} dari={13.7} sampai={15.4} baris={["Diulang sampai", "12 kali"]} stabilo="12" ukuran={104} />
      <Judul t={t} dari={15.85} sampai={18.95} baris={["Centang warnanya,", "klik Gagal"]} ukuran={86} />
      <Judul t={t} dari={19.1} sampai={22.55} baris={["Tulis alasan,", "lalu tandai"]} ukuran={104} />
      <Judul t={t} dari={23.0} sampai={28.95} baris={["Uangnya kembali", "ke saldo mereka"]} stabilo="saldo" ukuran={98} />
      <Judul t={t} dari={29.4} sampai={32.75} baris={["Tiap reseller", "dapat notifikasi"]} ukuran={100} />
      <Judul t={t} dari={32.95} sampai={35.4} baris={["Saldonya bisa", "dipakai belanja"]} ukuran={102} />
      <Judul t={t} dari={35.85} sampai={A.akhir + 1} baris={["Refund masih", "satu-satu?"]} stabilo="satu-satu?" ukuran={106} />
      <BarisAjakan t={t} pada={39.7} />
      <Audio src={staticFile("suara/konten/R21-produksi-gagal-refund-satu-satu-narasi-laras.mp3")} />
      <DaftarEfek daftar={EFEK} />
      <SisipOutro setelah={DURASI_ISI} />
    </Latar>
  );
};
