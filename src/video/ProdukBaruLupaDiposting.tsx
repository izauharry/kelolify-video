/**
 * R45 · Produk baru, lupa diposting lagi? — naskah: `naskah/R45-produk-baru-lupa-diposting.md`.
 * Episode 45 serial "Sehari Jadi Admin PO". Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: cermin lipat
 * terbuka di belakang manekin, dua pantulannya bergerak sendiri, lalu masuk ke bingkai Instagram dan Facebook.
 */
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { detik, FPS, gayaJudul, gayaSemiPadat, warna } from "../brand";
import { durasiDenganOutro, Latar, LayarHP, SisipOutro } from "../komponen";
import { Benda, kain, lintasan, maju01, TitikKlik, taruh, type WarnaKain } from "../komponen/analogi";
import { LenganJangkau } from "./reels/alat";
import { Centang, MejaRendah, Plakat, Sakelar } from "./reels/benda";
import { BarisAjakan, cepat, ChatBesar, DaftarEfek, type EfekSuara, halus, Judul, KepalaToko, SariPanggung, sentakan, TombolHP } from "./reels/bersama";

/** Akhir isi: narasi `R45-produk-baru-lupa-diposting-narasi-laras.mp3` selesai di 39,2 dtk. */
const A = { akhir: 39.5 } as const;
const DURASI_ISI = detik(A.akhir);
export const DURASI_LUPA_POSTING = durasiDenganOutro(DURASI_ISI);

type Produk = { nama: string; harga: string; gaun: WarnaKain; kerudung: WarnaKain };
const KIRANA: Produk = { nama: "Gamis Kirana", harga: "Rp189.000", gaun: "dusty", kerudung: "krem" };
const ALYA: Produk = { nama: "Gamis Alya", harga: "Rp205.000", gaun: "olive", kerudung: "mocca" };
const LINTANG: Produk = { nama: "Gamis Lintang", harga: "Rp195.000", gaun: "navy", kerudung: "sage" };
const DINDING: Produk[] = [KIRANA, ALYA, LINTANG, { ...KIRANA, gaun: "maroon", kerudung: "dusty" }, { ...ALYA, gaun: "mocca", kerudung: "krem" }, { ...ALYA, gaun: "sage", kerudung: "navy" }];

const UKURAN_MANEKIN = { w: 300, h: 620 } as const;
/** Manekin berbaju gamis dan kerudung, 300 × 620, kakinya di dasar kotak. `putar` 1 = menghadap depan, −1 = terbalik. */
const Manekin: React.FC<{ gaun: WarnaKain; kerudung: WarnaKain; putar?: number; ayun?: number }> = ({ gaun, kerudung, putar = 1, ayun = 0 }) => {
  const g = kain[gaun];
  const k = kain[kerudung];
  return (
    <svg width="300" height="620" viewBox="0 0 300 620" style={{ display: "block", overflow: "visible" }} aria-hidden>
      <ellipse cx="150" cy="606" rx="96" ry="14" fill="rgba(8,6,40,0.4)" />
      <rect x="143" y="500" width="14" height="96" fill={warna.mailerTua} />
      <ellipse cx="150" cy="600" rx="82" ry="13" fill={warna.mailerTua} />
      <g transform={`translate(150 0) scale(${putar} 1) rotate(${ayun} 0 560) translate(-150 0)`}>
        {/* lengan */}
        <path d="M92 168 Q52 250 50 352 L82 358 Q92 280 112 232 Z" fill={g.gelap} />
        <path d="M208 168 Q248 250 250 352 L218 358 Q208 280 188 232 Z" fill={g.gelap} />
        {/* gaun */}
        <path d="M94 158 Q150 140 206 158 L196 274 Q246 420 262 528 Q150 556 38 528 Q54 420 104 274 Z" fill={g.utama} />
        <path d="M206 158 L196 274 Q246 420 262 528 Q232 538 200 542 Q196 400 166 276 L172 150 Z" fill={g.gelap} opacity="0.5" />
        <path d="M126 290 Q104 410 96 536 M150 290 L150 544 M90 520" fill="none" stroke={g.gelap} strokeWidth="4" opacity="0.6" />
        <path d="M104 268 Q150 284 196 268 L196 290 Q150 306 104 290 Z" fill={g.terang} />
        {/* kepala polos dan kerudung */}
        <path d="M150 10 C98 10 84 58 86 98 C86 132 76 158 66 184 C98 226 202 226 234 184 C224 158 214 132 214 98 C216 58 202 10 150 10 Z" fill={k.utama} />
        <path d="M150 10 C202 10 216 58 214 98 C214 132 224 158 234 184 C222 200 200 210 176 214 C196 176 198 132 194 94 C192 58 176 24 150 10 Z" fill={k.gelap} opacity="0.55" />
        <ellipse cx="150" cy="92" rx="40" ry="47" fill="#EADCC8" />
        <path d="M108 92 C106 40 194 40 192 92 C186 62 114 62 108 92 Z" fill={k.terang} />
        <path d="M110 106 C120 150 180 150 190 106 C194 140 208 162 220 182 C186 206 114 206 80 182 C92 162 106 140 110 106 Z" fill={k.utama} />
        <path d="M118 138 C136 158 164 158 182 138 M98 166 C132 188 168 188 202 166" stroke={k.gelap} strokeWidth="3.5" fill="none" strokeLinecap="round" />
      </g>
    </svg>
  );
};

/** Bingkai postingan, 330 × 560: nama aplikasi, foto, nama produk, harga. Angka 0..1 = bagian yang sudah terisi. */
const Bingkai: React.FC<{ app?: string; produk: Produk; foto: number; nama: number; harga: number; jadi?: number; children?: React.ReactNode }> = ({ app, produk, foto, nama, harga, jadi = 0, children }) => (
  <div style={{ position: "relative", width: 330, height: 560, boxSizing: "border-box", borderRadius: 20, backgroundColor: warna.kertas, boxShadow: "0 30px 50px -20px rgba(8,6,40,0.9)", padding: 14 }}>
    <div style={{ ...gayaSemiPadat, fontWeight: 700, height: 58, display: "flex", alignItems: "center", gap: 12, fontSize: 38, color: warna.tinta }}>
      <span style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: app ? warna.navy : warna.mailerTua }} />
      {app ?? <span style={{ width: 150, height: 18, borderRadius: 9, backgroundColor: warna.mailerTua }} />}
    </div>
    <div style={{ position: "relative", width: 302, height: 366, borderRadius: 8, overflow: "hidden", backgroundColor: foto > 0 ? "#DDD9F7" : warna.mailer }}>
      {foto > 0 ? <div style={{ position: "absolute", left: 1, top: 26 + 380 * (1 - foto) }}><div style={{ transform: "scale(0.62)", transformOrigin: "50% 0" }}><Manekin gaun={produk.gaun} kerudung={produk.kerudung} /></div></div> : <svg width="302" height="366" viewBox="0 0 302 366" aria-hidden><rect x="96" y="128" width="110" height="88" rx="12" fill="none" stroke={warna.mailerTua} strokeWidth="9" /><path d="M104 206 L140 168 L162 190 L180 174 L200 206" fill="none" stroke={warna.mailerTua} strokeWidth="9" strokeLinejoin="round" /></svg>}
    </div>
    <div style={{ height: 92, display: "flex", flexDirection: "column", justifyContent: "center", gap: nama > 0 ? 0 : 14, color: warna.tinta, whiteSpace: "nowrap" }}>
      {nama > 0 ? <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 38, lineHeight: 1.15, opacity: nama }}>{produk.nama}</div> : <div style={{ width: 220, height: 18, borderRadius: 9, backgroundColor: warna.mailerTua }} />}
      {harga > 0 ? <div style={{ ...gayaJudul, fontSize: 42, lineHeight: 1.15, color: warna.navy, opacity: harga }}>{produk.harga}</div> : <div style={{ width: 150, height: 18, borderRadius: 9, backgroundColor: warna.mailerTua }} />}
    </div>
    {jadi > 0 ? <div style={{ position: "absolute", right: -18, top: -18, transform: `scale(${jadi})` }}><Centang s={82} /></div> : null}
    {children}
  </div>
);

const Jaring: React.FC<{ s?: number; balik?: boolean }> = ({ s = 1, balik }) => (
  <svg width="200" height="180" viewBox="0 0 200 180" style={{ display: "block", overflow: "visible", transform: `scale(${balik ? -s : s}, ${s})` }} aria-hidden>
    <path d="M0 0 L190 14 M0 0 L134 104 M0 0 L14 170 M56 4 Q58 40 44 32 Q32 56 4 56 M112 9 Q110 66 84 64 Q58 102 9 112 M168 12 Q162 104 120 92 Q78 148 13 162" fill="none" stroke={warna.mailerTua} strokeWidth="4" />
  </svg>
);

/** Panggung bundar kecil, lebar 420, tepi atasnya di y 0. */
const Podium: React.FC = () => (
  <svg width="420" height="120" viewBox="0 0 420 120" style={{ display: "block", overflow: "visible" }} aria-hidden>
    <path d="M0 26 L0 84 Q0 112 210 112 Q420 112 420 84 L420 26 Z" fill="#574FCB" />
    <ellipse cx="210" cy="26" rx="210" ry="26" fill={warna.navyTerang} />
    <ellipse cx="210" cy="24" rx="176" ry="18" fill="#8F88F0" />
  </svg>
);

// ───────────────────────── Dunia panjang: toko online → Instagram → jalan ke Facebook ─────────────────────────

const LANTAI = 1330;

const Keliling: React.FC<{ t: number }> = ({ t }) => {
  if (t > 18.2) return null;
  const kam = 1080 * maju01(t, 2.7, 0.55, halus) + 1080 * maju01(t, 8.75, 0.7, halus) + 1080 * maju01(t, 13.75, 0.75, halus);
  const pergi = maju01(t, 17.5, 0.4, cepat);
  // manekin: hook (0), toko (1080), Instagram (2160), tertinggal di jalan (3240)
  const M = UKURAN_MANEKIN;
  const pos = lintasan(t, [[2.7, { x: 360, y: LANTAI - 20 - M.h, s: 1.18 }], [3.3, { x: 1080 + 360, y: 1142 - M.h, s: 0.88 }, 90], [8.85, { x: 1080 + 360, y: 1142 - M.h, s: 0.88 }], [9.5, { x: 2160 + 70, y: LANTAI - 8 - M.h, s: 1.02 }, 120], [13.85, { x: 2160 + 70, y: LANTAI - 8 - M.h, s: 1.02 }], [15.0, { x: 3240 + 430, y: LANTAI - 8 - M.h, s: 1.0 }, 20], [15.55, { x: 3240 + 430, y: LANTAI - 8 - M.h, s: 1.0 }]]);
  const putar = t > 3.3 && t < 5.7 ? Math.cos((t - 3.3) * ((Math.PI * 2) / 1.2)) : 1;
  const dorong = t > 13.9 && t < 15.1 ? 5 * Math.sin(t * 12) : t > 15.5 && t < 16.3 ? 7 * Math.sin((t - 15.5) * 9) * (1 - (t - 15.5) / 0.8) : 0;
  const isiToko = [maju01(t, 5.75, 0.3), maju01(t, 4.15, 0.3), maju01(t, 6.75, 0.3)];
  const isiIg = [maju01(t, 10.95, 0.4), maju01(t, 12.2, 0.25), maju01(t, 12.65, 0.25)];
  const sariX = lintasan(t, [[13.9, { x: 2160 + 690, y: 0 }], [14.05, { x: 3240 - 60, y: 0 }], [15.1, { x: 3240 + 110, y: 0 }], [15.5, { x: 3240 + 110, y: 0 }], [16.25, { x: 3240 - 20, y: 0 }]]).x;
  const getarHp = t > 15.2 && t < 17.2 ? Math.sin(t * 60) * 5 : 0;
  const ketik = t > 11.7 && t < 13.5 ? Math.sin(t * 26) * 7 : 0;
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translate(${-kam}px, ${1400 * pergi}px)` }}>
      <div style={{ position: "absolute", left: -500, width: 5400, top: LANTAI, height: 900, backgroundColor: "#120E4A", borderTop: `12px solid ${warna.navyTerang}`, boxSizing: "border-box" }} />
      {/* hook: bingkai kosong bersarang laba-laba */}
      {[62, 628].map((x, i) => (
        <Benda key={x} p={{ x, y: 590 + 6 * Math.sin(t * 2 + i * 2), r: i ? 3 : -3 }} w={330} h={560}>
          <Bingkai produk={KIRANA} foto={0} nama={0} harga={0} />
          <div style={{ position: "absolute", top: 84, left: i ? 116 : 14 }}><Jaring s={0.9} balik={!!i} /></div>
        </Benda>
      ))}
      <div style={{ position: "absolute", left: 300, top: LANTAI - 50 }}><Podium /></div>
      {/* toko online Sari */}
      <div style={{ position: "absolute", left: 1080 + 210, top: 520, width: 600, height: 900, borderRadius: 26, overflow: "hidden", backgroundColor: warna.kertas, boxShadow: "0 40px 60px -24px rgba(8,6,40,0.9)" }}>
        <div style={{ ...gayaJudul, height: 92, display: "flex", alignItems: "center", padding: "0 30px", fontSize: 46, color: warna.kertas, backgroundColor: warna.navyTerang }}>Toko Online Sari</div>
        <div style={{ height: 556, margin: 18, borderRadius: 12, backgroundColor: isiToko[0] > 0.5 ? "#DDD9F7" : warna.mailer }} />
        <div style={{ padding: "0 30px", whiteSpace: "nowrap", color: warna.tinta }}>
          <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 54, lineHeight: 1.25, opacity: isiToko[1], transform: `translateX(${(1 - isiToko[1]) * -60}px)` }}>{KIRANA.nama}</div>
          <div style={{ ...gayaJudul, fontSize: 66, lineHeight: 1.2, color: warna.navy, transform: `scale(${taruh(t, 6.7, 0.35)})`, transformOrigin: "0 50%" }}>{KIRANA.harga}</div>
        </div>
      </div>
      {t > 5.7 && t < 9.6 ? <Benda z={5} p={{ x: 1080 + 700, y: 640, s: taruh(t, 5.95, 0.3) }} w={82} h={82}><Centang s={82} /></Benda> : null}
      {t > 6.9 && t < 9.6 ? <Benda z={5} p={{ x: 1080 + 700, y: 1284, s: taruh(t, 7.45, 0.3) }} w={82} h={82}><Centang s={82} /></Benda> : null}
      {/* Instagram: semuanya diisi lagi */}
      <Benda p={{ x: 2160 + 395, y: 540, s: 1.08 }} w={330} h={560} asal="0 0"><Bingkai app="Instagram" produk={KIRANA} foto={isiIg[0]} nama={isiIg[1]} harga={isiIg[2]} /></Benda>
      {t > 9 && t < 14.6 ? ["Foto lagi", "Nama lagi", "Harga lagi"].map((s, i) => <Benda key={s} z={6} p={{ x: 2160 + 76 + i * 296, y: 1392, s: taruh(t, [11.28, 12.2, 13.09][i], 0.3) }} w={276} h={88}><Plakat w={276} h={88} ukuran={46} merah>{s}</Plakat></Benda>) : null}
      {/* Facebook menunggu di ujung jalan */}
      <Benda p={{ x: 3240 + 690, y: 600, s: 0.95 }} w={330} h={560} asal="0 0">
        <Bingkai app="Facebook" produk={KIRANA} foto={0} nama={0} harga={0} />
        {t > 16.5 ? <div style={{ position: "absolute", left: 14, top: 72, opacity: maju01(t, 16.6, 0.5) }}><Jaring /></div> : null}
      </Benda>
      {/* Sari */}
      {t > 8.7 ? <SariPanggung t={t} p={{ x: sariX, y: 935, s: 1.18 }} raut={t > 15.3 ? "kaget" : "lelah"} lirik={t > 15.3 ? -1 : t > 13.9 ? 0.9 : -0.3} lirikY={t > 13.9 ? 0 : 0.9} miring={t > 15.4 && t < 16.3 ? -8 : 0} /> : null}
      <Benda z={3} p={{ ...pos, r: dorong }} w={M.w} h={M.h} asal="50% 100%"><Manekin gaun={KIRANA.gaun} kerudung={KIRANA.kerudung} putar={putar} /></Benda>
      <div style={{ position: "absolute", left: -500, width: 5400, top: LANTAI, height: 900, backgroundColor: "#120E4A", borderTop: `12px solid ${warna.navyTerang}`, boxSizing: "border-box", clipPath: "polygon(46% 0, 100% 0, 100% 100%, 46% 100%)" }} />
      {/* mengetik di HP */}
      {t > 8.9 && t < 14 ? <Benda z={7} p={{ x: 2160 + 745, y: 1245 + ketik * 0.3, r: -4 }} w={200} h={120}><div style={{ width: 200, height: 120, borderRadius: 22, border: "9px solid #0E0D12", boxSizing: "border-box", backgroundColor: warna.mailer }} /></Benda> : null}
      {t > 9.6 && t < 13.9 ? [-1, 1].map((a) => <LenganJangkau key={a} z={8} dari={[2160 + 844 + a * 126, 1315]} ke={[2160 + 845 + a * 44, 1262 + a * ketik]} p={maju01(t, 9.7, 0.3)} tebal={46} lengkung={a * 26} />) : null}
      {/* mendorong manekin, lalu ditarik chat */}
      {t > 13.9 && t < 16.4 ? <LenganJangkau z={2} dari={[sariX + 250, 1220]} ke={[pos.x + 60, 1000]} p={maju01(t, 14.0, 0.2) - maju01(t, 15.45, 0.25)} tebal={56} lengkung={-40} /> : null}
      {t > 15.1 ? (
        <>
          {[["Kak, ini ready?", 15.25, 540], ["Ongkirnya berapa?", 15.65, 680], ["Kak?", 16.05, 820]].map(([pesan, d, y], i) => <Benda key={i} z={9} p={{ x: 3240 + 56 + getarHp, y: y as number, s: taruh(t, d as number, 0.28) }} w={[410, 470, 210][i]} h={120} asal="0 100%"><ChatBesar pesan={pesan as string} w={[410, 470, 210][i]} ukuran={44} /></Benda>)}
        </>
      ) : null}
    </div>
  );
};

// ───────────────────────── Sambungkan akun, nyalakan saklarnya ─────────────────────────

const Setelan: React.FC<{ t: number }> = ({ t }) => {
  if (t < 17.5 || t > 23.3) return null;
  const m = maju01(t, 17.75, 0.45) - maju01(t, 22.85, 0.4, cepat);
  const sambung = t > 19.6;
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateY(${1500 * (1 - m)}px)` }}>
      <Benda p={{ x: 150, y: 530, s: 1.09 }} w={660} h={1360} asal="0 0">
        <LayarHP jam="09.30" latarLayar={warna.mailer}>
          <KepalaToko judul="Posting Otomatis" />
          <div style={{ padding: "22px 20px", color: warna.tinta, display: "flex", flexDirection: "column", gap: 18 }}>
            <div style={{ borderRadius: 18, backgroundColor: warna.kertas, padding: "24px 26px" }}>
              <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 42, lineHeight: 1.2, height: 64, display: "flex", alignItems: "center", gap: 16, whiteSpace: "nowrap" }}>
                {sambung ? <><span style={{ transform: `scale(${taruh(t, 19.6, 0.3)})` }}><Centang s={54} /></span>Tersambung</> : "Akun Instagram"}
              </div>
              <div style={{ position: "relative", marginTop: 16 }}>
                <TombolHP aktif={!sambung} tinggi={96}>{sambung ? "Cukup sekali" : "Sambungkan"}</TombolHP>
                <div style={{ position: "absolute", left: 300, top: 56 }}><TitikKlik t={t} klik={19.5} /></div>
              </div>
            </div>
            {["Instagram", "Facebook"].map((app, i) => {
              const d = 22.25 + i * 0.28;
              return (
                <div key={app} style={{ position: "relative", borderRadius: 18, backgroundColor: warna.kertas, padding: "0 26px", height: 150, display: "flex", alignItems: "center", justifyContent: "space-between", opacity: sambung ? 1 : 0.5 }}>
                  <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 40, lineHeight: 1.2 }}>Posting otomatis<br />ke {app}</div>
                  <Sakelar nyala={maju01(t, d, 0.15)} />
                  <div style={{ position: "absolute", right: 90, top: 78 }}><TitikKlik t={t} klik={d} /></div>
                </div>
              );
            })}
          </div>
        </LayarHP>
      </Benda>
    </div>
  );
};

// ───────────────────────── Cermin lipat: pantulannya berangkat sendiri ─────────────────────────

const ALAS = 1120;
/** Satu trio: manekin di tengah, dua panel cermin yang menjadi bingkai postingan. `t0` = detik produknya disimpan. */
const Cermin: React.FC<{ t: number }> = ({ t }) => {
  if (t < 22.7 || t > 31.6) return null;
  const m = maju01(t, 22.95, 0.45);
  const pergi = maju01(t, 31.0, 0.42, cepat);
  const buka = taruh(t, 23.25, 0.55);
  const SIMPAN = 25.2;
  const lurus = maju01(t, 28.25, 0.45, halus);
  const lambai = t > 23.7 && t < 25.3 ? Math.sin((t - 23.7) * 9) * 7 : 0;
  const keluar = maju01(t, 24.2, 0.45, halus) - maju01(t, 27.85, 0.45, halus);
  const isi = [maju01(t, 28.15, 0.35), maju01(t, 28.3, 0.3), maju01(t, 28.5, 0.3)];
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translate(${-1300 * pergi}px, ${1500 * (1 - m)}px)` }}>
      <div style={{ position: "absolute", left: -500, width: 2100, top: ALAS, height: 900, backgroundColor: "#120E4A", borderTop: `12px solid ${warna.navyTerang}`, boxSizing: "border-box" }} />
      {/* panel tengah */}
      <div style={{ position: "absolute", left: 392, top: 540, width: 296, height: 580, borderRadius: 14, border: `12px solid ${warna.stabilo}`, boxSizing: "border-box", backgroundColor: "#4B45B5", opacity: 1 - lurus }} />
      {[-1, 1].map((a, i) => {
        const x = a < 0 ? 62 : 628;
        const muncul = taruh(t, 28.25 + i * 0.12, 0.4);
        const w = 1 - buka;
        return (
          <div key={a}>
            {lurus < 1 ? (
              <div style={{ position: "absolute", left: a < 0 ? 92 : 688, top: 540, width: 300, height: 580, transformOrigin: a < 0 ? "100% 50%" : "0 50%", transform: `perspective(1100px) rotateY(${a * (w * 165 + 24)}deg)`, borderRadius: 14, border: `12px solid ${warna.stabilo}`, boxSizing: "border-box", backgroundColor: buka > 0.5 ? "#5A53C8" : "#3A3494", overflow: "hidden", opacity: 1 - lurus }}>
                {buka > 0.5 ? <><div style={{ position: "absolute", left: -40, top: 60, width: 60, height: 700, backgroundColor: "rgba(255,255,255,0.14)", transform: "rotate(28deg)" }} /></> : null}
              </div>
            ) : null}
            {muncul > 0 ? <Benda z={5} p={{ x, y: 560, s: muncul, r: a * 1.5 }} w={330} h={560}><Bingkai app={i ? "Facebook" : "Instagram"} produk={ALYA} foto={isi[0]} nama={isi[1]} harga={isi[2]} jadi={taruh(t, i ? 29.85 : 29.1, 0.3)} /></Benda> : null}
            {/* pantulannya */}
            {buka > 0.75 && t < 28.3 ? <Benda z={4} p={{ x: (a < 0 ? 85 : 682) + a * 6 * keluar, y: ALAS - 30 - 620 + 62 * keluar - Math.abs(Math.sin(keluar * Math.PI)) * 60, s: (0.78 + 0.12 * keluar) * (1 - 0.4 * maju01(t, 28.05, 0.25)), o: (0.78 + 0.22 * keluar) * (1 - maju01(t, 28.1, 0.2)), r: a * lambai }} w={300} h={620} asal="50% 100%"><Manekin gaun={ALYA.gaun} kerudung={ALYA.kerudung} putar={-1} /></Benda> : null}
          </div>
        );
      })}
      <Benda z={3} p={{ x: 330, y: ALAS - 46 }} w={420} h={120}><Podium /></Benda>
      <Benda z={3} p={{ x: 390, y: ALAS - 20 - 620, s: 0.88 }} w={300} h={620} asal="50% 100%"><Manekin gaun={ALYA.gaun} kerudung={ALYA.kerudung} /></Benda>
      {/* HP Sari: produk baru disimpan */}
      <Benda z={6} p={{ x: 240, y: 1236 + 700 * (1 - maju01(t, 24.25, 0.4)), s: 0.91 }} w={660} h={1360} asal="0 0">
        <LayarHP jam="10.05" latarLayar={warna.kertas}>
          <div style={{ padding: "0 26px", color: warna.tinta }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 90, whiteSpace: "nowrap" }}>
              <span style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 48 }}>{ALYA.nama}</span>
              <span style={{ ...gayaJudul, fontSize: 48, color: warna.navy }}>{ALYA.harga}</span>
            </div>
            <div style={{ position: "relative", marginTop: 8 }}>
              <TombolHP tinggi={108} aktif={t < SIMPAN + 0.1}>{t < SIMPAN + 0.1 ? "Simpan" : "Tersimpan"}</TombolHP>
              <div style={{ position: "absolute", left: 300, top: 60 }}><TitikKlik t={t} klik={SIMPAN} /></div>
            </div>
          </div>
        </LayarHP>
      </Benda>
      {/* yang ikut terbawa: foto, nama, harga */}
      {["Foto", "Nama", "Harga"].map((s, i) => {
        const d = [26.45, 26.78, 27.33][i];
        const p = lintasan(t, [[d, { x: 440, y: 1200, s: 0.2 }], [d + 0.35, { x: 76 + i * 296, y: 1150, s: 1 }, 30]]);
        return t > d && t < 28.6 ? <Benda key={s} z={8} p={{ ...p, o: 1 - maju01(t, 28.3, 0.25) }} w={276} h={84}><Plakat w={276} h={84} ukuran={48}>{s}</Plakat></Benda> : null;
      })}
    </div>
  );
};

// ───────────────────────── Sari membalas chat, lalu dinding postingan ─────────────────────────

const Santai: React.FC<{ t: number }> = ({ t }) => {
  if (t < 30.9) return null;
  const m = maju01(t, 31.15, 0.45);
  const geser = maju01(t, 34.75, 0.55, halus);
  const k = 1 - 0.4 * (1 - maju01(t, 31.9, 0.1));
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${1300 * (1 - m)}px)` }}>
      {/* produk berikutnya berangkat ke dua bingkai */}
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${-1500 * geser}px)` }}>
        {[0, 1].map((i) => {
          const terbang = lintasan(t, [[31.75, { x: 425, y: 560, s: 0.5, o: 0 }], [31.85, { x: 425, y: 560, s: 0.5, o: 1 }], [32.25, { x: i ? 672 : 108, y: 560, s: 0.5, o: 1 }, 40], [32.35, { x: i ? 672 : 108, y: 560, s: 0.5, o: 0 }]]);
          const isi = maju01(t, 32.25, 0.3);
          return (
            <div key={i}>
              <Benda p={{ x: i ? 636 : 74, y: 500, s: 0.9 }} w={330} h={560} asal="0 0"><Bingkai app={i ? "Facebook" : "Instagram"} produk={LINTANG} foto={isi} nama={isi} harga={isi} jadi={taruh(t, 32.5 + i * 0.12, 0.3)} /></Benda>
              <Benda z={4} p={{ x: terbang.x - 20, y: terbang.y - 60, s: terbang.s * k * 1.2, o: terbang.o }} w={300} h={620}><Manekin gaun={LINTANG.gaun} kerudung={LINTANG.kerudung} putar={i ? 1 : -1} /></Benda>
            </div>
          );
        })}
        <Benda z={3} p={{ x: 360, y: 950, s: 0.66 }} w={420} h={120} asal="0 0"><Podium /></Benda>
        <Benda z={3} p={{ x: 350, y: 972 - 620, s: 0.66 }} w={300} h={620} asal="50% 100%"><Manekin gaun={LINTANG.gaun} kerudung={LINTANG.kerudung} /></Benda>
      </div>
      {/* dinding berisi postingan */}
      {geser > 0 ? DINDING.map((p, i) => {
        const d = 35.1 + i * 0.16;
        return <Benda key={i} p={{ x: 96 + (i % 3) * 282, y: 610 + Math.floor(i / 3) * 250, s: 0.72 * taruh(t, d, 0.35) }} w={330} h={330} asal="0 0"><div style={{ width: 330, height: 320, borderRadius: 18, overflow: "hidden", backgroundColor: warna.kertas, padding: 14, boxSizing: "border-box" }}><div style={{ width: 302, height: 292, borderRadius: 8, overflow: "hidden", position: "relative", backgroundColor: "#DDD9F7" }}><div style={{ position: "absolute", left: 1, top: 18, transform: "scale(0.82)", transformOrigin: "50% 0" }}><Manekin gaun={p.gaun} kerudung={p.kerudung} /></div></div></div></Benda>;
      }) : null}
      <SariPanggung t={t} p={{ x: 340 - 250 * (1 - geser), y: 1010 + 90 * geser, s: 1.25 - 0.12 * geser }} raut="senang" lirik={geser > 0.5 ? (t > 37.3 ? 0 : 0.4) : 0.7} lirikY={geser > 0.5 && t < 37.3 ? -0.9 : geser > 0.5 ? 0 : 0.8} />
      <MejaRendah y={1400} />
      {/* balas chat */}
      <div style={{ position: "absolute", inset: 0, opacity: 1 - maju01(t, 34.75, 0.3) }}>
        <Benda z={5} p={{ x: 470, y: 1100, s: taruh(t, 32.95, 0.3) }} w={440} h={120} asal="0 100%"><ChatBesar pesan="Kak, ready?" w={400} ukuran={50} /></Benda>
        <Benda z={5} p={{ x: 560, y: 1242, s: taruh(t, 33.7, 0.3) }} w={400} h={120} asal="100% 100%">
          <div style={{ ...gayaSemiPadat, fontWeight: 700, width: 400, boxSizing: "border-box", padding: "24px 32px", borderRadius: "34px 34px 8px 34px", fontSize: 50, whiteSpace: "nowrap", color: warna.kertas, backgroundColor: warna.navyTerang }}>Ready, Kak</div>
        </Benda>
      </div>
    </div>
  );
};

const Panggung: React.FC<{ t: number }> = ({ t }) => {
  const mundur = maju01(t, 37.0, 1.7, halus);
  const getar = sentakan(t, 23.4, 8);
  return (
    <AbsoluteFill style={{ transform: `translateY(${getar}px) scale(${1 - 0.04 * mundur})`, transformOrigin: "510px 1100px" }}>
      <Keliling t={t} />
      <Setelan t={t} />
      <Cermin t={t} />
      <Santai t={t} />
    </AbsoluteFill>
  );
};

const EFEK: EfekSuara[] = [
  ["sedot", 2.75, 0.2], ["jatuh", 3.3, 0.24, 1.2], ["ketuk", 4.2, 0.26], ["saklar", 5.8, 0.4, 0.8], ["ketuk", 6.02, 0.26, 1.2], ["ketuk", 6.75, 0.3], ["bip", 7.5, 0.28, 1.2],
  ["sedot", 8.8, 0.22], ["jatuh", 9.5, 0.26, 1.2], ["sedot", 11.0, 0.22], ["salah", 11.3, 0.16], ...Array.from({ length: 9 }, (_, i) => ["ketuk", 11.8 + i * 0.17, 0.14, 1.3 + (i % 3) * 0.1] as EfekSuara), ["salah", 12.22, 0.16], ["salah", 13.1, 0.16],
  ["sedot", 13.8, 0.22], ["langkah", 14.1, 0.3], ["langkah", 14.5, 0.3], ["langkah", 14.9, 0.3], ["bip", 15.27, 0.34, 1.1], ["bip", 15.67, 0.34, 1.1], ["bip", 16.07, 0.34, 1.1], ["ketuk", 15.6, 0.2, 0.7],
  ["sedot", 17.7, 0.24], ["ketuk", 19.5, 0.36], ["bip", 19.65, 0.28, 1.3], ["saklar", 22.25, 0.48], ["saklar", 22.53, 0.48, 1.1],
  ["sedot", 22.95, 0.24], ["jatuh", 23.45, 0.36, 1.2], ["langkah", 24.55, 0.3], ["ketuk", 25.2, 0.42], ["ketuk", 26.5, 0.26, 1.1], ["ketuk", 26.83, 0.26, 1.2], ["ketuk", 27.38, 0.26, 1.3], ["sedot", 27.95, 0.3], ["bip", 29.1, 0.34, 1.2], ["bip", 29.85, 0.34, 1.35],
  ["sedot", 31.05, 0.22], ["sedot", 31.85, 0.24, 1.2], ["bip", 32.5, 0.24, 1.3], ["bip", 32.97, 0.28, 1.1], ["sedot", 33.7, 0.22, 1.4], ["sedot", 34.8, 0.22], ...DINDING.map((_, i) => ["ketuk", 35.15 + i * 0.16, 0.22, 1 + i * 0.06] as EfekSuara),
];

export const ProdukBaruLupaDiposting: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Latar varian="navy">
      <Panggung t={t} />
      <Judul t={t} dari={-1} sampai={2.8} baris={["Produk baru, lupa", "diposting lagi?"]} stabilo="lagi?" ukuran={98} />
      <Judul t={t} dari={3.1} sampai={5.6} baris={["Di toko online", "sudah ada"]} ukuran={106} />
      <Judul t={t} dari={5.75} sampai={8.75} baris={["Foto dan harga", "sudah diisi"]} ukuran={106} />
      <Judul t={t} dari={9.1} sampai={10.4} baris={["Sekarang", "Instagram"]} ukuran={106} />
      <Judul t={t} dari={10.52} sampai={13.75} baris={["Semuanya", "diisi lagi"]} ukuran={106} />
      <Judul t={t} dari={13.95} sampai={15.2} baris={["Habis itu", "Facebook"]} ukuran={106} />
      <Judul t={t} dari={15.3} sampai={17.6} baris={["Keburu banyak chat,", "akhirnya lupa"]} ukuran={90} />
      <Judul t={t} dari={17.85} sampai={21.35} baris={["Sambungkan akun,", "cukup sekali"]} ukuran={90} />
      <Judul t={t} dari={21.5} sampai={23.9} baris={["Lalu nyalakan", "Posting Otomatis"]} ukuran={104} />
      <Judul t={t} dari={24.1} sampai={26.3} baris={["Sari simpan", "produk baru"]} ukuran={106} />
      <Judul t={t} dari={26.45} sampai={28.2} baris={["Foto, nama,", "dan harganya"]} ukuran={106} />
      <Judul t={t} dari={28.3} sampai={31.0} baris={["Langsung", "diposting"]} ukuran={106} />
      <Judul t={t} dari={31.25} sampai={32.85} baris={["Tidak perlu", "ketik ulang"]} ukuran={106} />
      <Judul t={t} dari={32.95} sampai={34.85} baris={["Bisa lanjut", "balas chat"]} ukuran={106} />
      <Judul t={t} dari={35.2} sampai={A.akhir + 1} baris={["Terakhir posting", "produk baru?"]} ukuran={104} />
      <BarisAjakan t={t} pada={37.28} />
      <Audio src={staticFile("suara/konten/R45-produk-baru-lupa-diposting-narasi-laras.mp3")} />
      <DaftarEfek daftar={EFEK} />
      <SisipOutro setelah={DURASI_ISI} />
    </Latar>
  );
};
