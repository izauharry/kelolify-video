/**
 * R20 · Salah ketik warna, sudah dipesan? — naskah: `naskah/R20-salah-ketik-warna-sudah-dipesan.md`. Episode 20 serial "Sehari Jadi Admin PO".
 * Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: huruf "a" jatuh dan menyelip di "Nvy", lalu dua puluh
 * kertas pesanan berbalik beruntun seperti domino, semuanya jadi Navy.
 */
import { memo } from "react";
import { AbsoluteFill, Audio, random, staticFile, useCurrentFrame } from "remotion";
import { detik, FPS, gayaBadan, gayaJudul, gayaSemiPadat, warna } from "../brand";
import { durasiDenganOutro, Kertas, Latar, LayarHP, SisipOutro } from "../komponen";
import { bahan, Benda, kain, lintasan, maju01, Orang, Qr, taruh, TitikKlik } from "../komponen/analogi";
import { Gamis, Lengan, MERAH, Plakat } from "./reels/benda";
import { BarisAjakan, cepat, DaftarEfek, type EfekSuara, halus, Judul, JudulKecil, KepalaToko, Lonceng, lurus, Meja, SariPanggung, sentakan, TombolHP } from "./reels/bersama";

/** Awal adegan dari waktu kata `R20-salah-ketik-warna-sudah-dipesan-narasi-laras.mp3` (38,93 dtk). */
const A = { akhir: 39.4 } as const;
const DURASI_ISI = detik(A.akhir);
export const DURASI_SALAH_KETIK = durasiDenganOutro(DURASI_ISI);

// ───────────────────────── Data: dua puluh pesanan, jumlahnya tetap sebelum dan sesudah dibetulkan ─────────────────────────

const PEMESAN = ["Aisyah", "Nia", "Sekar", "Melati", "Rahma", "Dewi", "Lina", "Tari", "Wulan", "Hana", "Putri", "Ratna", "Yuni", "Intan", "Mira", "Salma", "Fitri", "Laras", "Desi", "Ayu"] as const;
const PCS = [2, 1, 3, 1, 2, 4, 1, 2, 1, 3, 2, 1, 1, 2, 5, 1, 2, 3, 1, 2] as const;
const SALAH = "Nvy";
const BENAR = "Navy";

// ───────────────────────── Benda episode ini ─────────────────────────

/** Kertas pesanan kecil, 168 × 180, ditempel selotip. `balik` 0..1 = berbalik dari Nvy ke Navy. */
const KertasPesanan: React.FC<{ ke: number; balik?: number }> = ({ ke, balik = 0 }) => {
  const depan = balik < 0.5;
  return (
    <div style={{ width: 168, height: 180, perspective: 700 }}>
      <div style={{ position: "relative", width: 168, height: 180, transform: `rotateY(${depan ? balik * 180 : balik * 180 - 180}deg)`, backgroundColor: warna.kertas, borderRadius: 4, color: warna.tinta, textAlign: "center", boxShadow: "0 16px 26px -12px rgba(8,6,40,0.75)", overflow: "hidden" }}>
        <div style={{ height: 14, backgroundColor: depan ? warna.mailerTua : kain.navy.utama }} />
        <div style={{ ...gayaBadan, fontWeight: 600, fontSize: 32, lineHeight: 1.2, marginTop: 10 }}>{PEMESAN[ke]}</div>
        <div style={{ ...gayaJudul, fontSize: 56, lineHeight: 1.15, color: depan ? MERAH : warna.navy }}>{depan ? SALAH : BENAR}</div>
        <div style={{ ...gayaBadan, fontWeight: 600, fontSize: 30, lineHeight: 1.2 }}>{PCS[ke]} pcs</div>
      </div>
    </div>
  );
};

/** Dinding pesanan 5 kolom; `masuk`, `balik`, `lepas` dihitung per kertas. */
const Dinding: React.FC<{ masuk?: (k: number) => number; balik?: (k: number) => number; lepas?: (k: number) => number; sembunyi?: number }> = ({ masuk, balik, lepas, sembunyi }) => (
  <>
    {PEMESAN.map((_, k) => {
      const p = masuk ? masuk(k) : 1;
      const l = lepas ? lepas(k) : 0;
      if (p <= 0 || l >= 1 || k === sembunyi) return null;
      return (
        <div key={k} style={{ position: "absolute", left: (k % 5) * 182, top: Math.floor(k / 5) * 196 + 900 * l * l, transform: `scale(${p}) rotate(${(random(`d${k}`) - 0.5) * 5 + 50 * l * (k % 2 ? 1 : -1)}deg)` }}>
          <KertasPesanan ke={k} balik={balik ? balik(k) : 0} />
        </div>
      );
    })}
  </>
);

/** Label gantung besar, 460 × 270, lubangnya di kiri atas. */
const LabelGantung: React.FC<{ teks: string }> = ({ teks }) => (
  <div style={{ position: "relative", width: 460, height: 270, backgroundColor: warna.kertas, clipPath: "polygon(16% 0, 100% 0, 100% 100%, 16% 100%, 0 74%, 0 26%)", color: warna.tinta }}>
    <div style={{ position: "absolute", left: 26, top: 116, width: 38, height: 38, borderRadius: 19, backgroundColor: warna.navyGelap }} />
    <div style={{ position: "absolute", left: 84, right: 12, top: 28, textAlign: "center", ...gayaSemiPadat, fontWeight: 700, fontSize: 42 }}>Warna</div>
    <div style={{ position: "absolute", left: 84, right: 12, top: 74, textAlign: "center", ...gayaJudul, fontSize: 150, lineHeight: 1.05, color: warna.navy }}>{teks}</div>
  </div>
);

const KacaPembesar = memo(() => (
  <svg width="420" height="560" viewBox="0 0 420 560" style={{ display: "block", overflow: "visible" }} aria-hidden>
    <path d="M300 300 L396 470" stroke={bahan.kardusGelap} strokeWidth="54" strokeLinecap="round" />
    <path d="M300 300 L330 354" stroke={bahan.logamGelap} strokeWidth="40" />
    <circle cx="190" cy="190" r="172" fill="rgba(255,255,255,0.12)" stroke={bahan.logam} strokeWidth="26" />
    <path d="M84 150 Q104 88 164 66" stroke={warna.kertas} strokeWidth="14" strokeLinecap="round" fill="none" opacity="0.8" />
  </svg>
));
KacaPembesar.displayName = "KacaPembesar";

// ───────────────────────── Hook: label Nvy ─────────────────────────

const Hook: React.FC<{ t: number }> = ({ t }) => {
  if (t > 3) return null;
  const pergi = maju01(t, 2.4, 0.4, cepat);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${-1200 * pergi}px)` }}>
      <div style={{ position: "absolute", left: -40, width: 1160, top: 562, height: 16, borderRadius: 8, backgroundColor: warna.mailerTua }} />
      <Benda p={{ x: 20, y: 540, r: Math.sin(t * 2.4) * 1.5 }} w={640} h={725} asal="50% 4%"><Gamis w={640} warnaKain="navy" /></Benda>
      <SariPanggung t={t} p={{ x: 610, y: 1010, s: 1.75 }} raut="kaget" lirik={-1} lirikY={-0.6} tepuk={maju01(t, 0.9, 0.3)} />
      <Benda z={4} p={{ x: 430, y: 690, r: 7 + Math.sin(t * 3.4) * 5, s: 1.08 + 0.05 * Math.sin(maju01(t, 0.3, 0.5) * Math.PI) }} w={460} h={270} asal="10% 50%"><LabelGantung teks={SALAH} /></Benda>
      <svg width="1080" height="1920" style={{ position: "absolute", inset: 0, zIndex: 5 }} aria-hidden><path d="M345 700 Q360 830 462 826" fill="none" stroke={warna.mailerTua} strokeWidth="7" /></svg>
    </div>
  );
};

// ───────────────────────── Masalah: kurang satu huruf, dua puluh pesanan ─────────────────────────

const Kurang: React.FC<{ t: number }> = ({ t }) => {
  if (t < 2.4 || t > 10.6) return null;
  const masuk = maju01(t, 2.7, 0.45);
  const pergi = maju01(t, 9.9, 0.4, cepat);
  const buka = maju01(t, 5.85, 0.35);
  const naik = maju01(t, 7.05, 0.5, halus);
  const kaca = lintasan(t, [[3.2, { x: 1100, y: 1100 }], [4.2, { x: 250, y: 760 }], [4.75, { x: 330, y: 770 }], [7.0, { x: 330, y: 770 }], [7.4, { x: 1200, y: 1150 }]]);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${1200 * (1 - masuk)}px) translateY(${1500 * pergi}px)` }}>
      <Benda z={1} p={{ x: 60, y: 560 - 40 * naik, s: 1 - 0.44 * naik }} w={900} h={640} asal="50% 0">
        <Kertas style={{ width: 900, height: 640, boxSizing: "border-box", padding: "40px 48px", borderRadius: 20 }}>
          <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 60 }}>Gamis Nayra</div>
          <div style={{ ...gayaBadan, fontWeight: 600, fontSize: 48, marginTop: 6 }}>Warna</div>
          <div style={{ ...gayaJudul, display: "flex", justifyContent: "center", alignItems: "center", fontSize: 250, lineHeight: 1.2, marginTop: 34, color: warna.navy }}>
            <span>N</span>
            <span style={{ width: 170 * buka, height: 230, margin: `0 ${12 * buka}px`, boxSizing: "border-box", borderRadius: 16, border: buka > 0.05 ? `9px dashed ${MERAH}` : "none", backgroundColor: warna.stabilo, opacity: buka }} />
            <span>vy</span>
          </div>
        </Kertas>
      </Benda>
      {t < 7.4 ? <Benda z={3} p={kaca} w={420} h={560}><KacaPembesar /></Benda> : null}
      <div style={{ position: "absolute", left: 172, top: 915, transform: "scale(0.74)", transformOrigin: "0 0", zIndex: 2 }}><Dinding masuk={(k) => taruh(t, 7.25 + k * 0.08, 0.25)} /></div>
    </div>
  );
};

// ───────────────────────── Puncak: dihapus atau dibiarkan ─────────────────────────

const Bimbang: React.FC<{ t: number }> = ({ t }) => {
  if (t < 9.9 || t > 17.1) return null;
  const masuk = maju01(t, 10.1, 0.4);
  const geser = maju01(t, 13.05, 0.45, halus);
  const pergi = maju01(t, 16.35, 0.4, cepat);
  const maju = Math.sin((t - 10.6) * 5.2);
  const cetak = maju01(t, 14.2, 1.1, lurus);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateY(${-1500 * (1 - masuk) + 1500 * pergi}px)` }}>
      <div style={{ position: "absolute", inset: 0, transform: `translateX(${-1100 * geser}px)` }}>
        <div style={{ position: "absolute", left: 60, top: 570, width: 900, height: 200, borderRadius: 24, backgroundColor: warna.kertas, color: warna.tinta, boxShadow: "0 34px 56px -22px rgba(8,6,40,0.9)", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 34px 0 44px", boxSizing: "border-box" }}>
          <div><div style={{ ...gayaJudul, fontSize: 80, lineHeight: 1.1 }}>{SALAH}</div><div style={{ ...gayaBadan, fontWeight: 600, fontSize: 42 }}>20 pesanan</div></div>
          <div style={{ ...gayaSemiPadat, fontWeight: 700, width: 330, height: 132, borderRadius: 20, backgroundColor: MERAH, color: warna.kertas, fontSize: 60, display: "flex", alignItems: "center", justifyContent: "center" }}>Hapus</div>
        </div>
        <div style={{ position: "absolute", left: 148, top: 860, transform: "scale(0.8)", transformOrigin: "0 0" }}><Dinding lepas={(k) => maju01(t, 11.95 + ((k * 7) % 20) * 0.045, 0.6, lurus)} /></div>
        {geser < 0.9 ? <Benda z={7} p={{ x: 800 + maju * 26, y: 700 + maju * 50 + 1300 * geser }} w={130} h={240} asal="0 0"><Jari /></Benda> : null}
      </div>
      <div style={{ position: "absolute", inset: 0, transform: `translateX(${1200 * (1 - geser)}px)` }}>
        <Benda p={{ x: 90, y: 1215, r: 0 }} w={840} h={250}><PencetakLabel /></Benda>
        <div style={{ position: "absolute", left: 210, top: 520, width: 600, height: 760, overflow: "hidden" }}>
          <Benda p={{ x: 30, y: 760 - 720 * cetak }} w={540} h={700}>
            <Kertas style={{ width: 540, height: 720, boxSizing: "border-box", padding: "26px 34px", textAlign: "center" }}>
              <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 62, lineHeight: 1.1, marginBottom: 44 }}>Gamis Nayra</div>
              <div style={{ ...gayaJudul, fontSize: 190, lineHeight: 1.25, color: t > 15.35 ? MERAH : warna.tinta }}>{SALAH}</div>
              <div style={{ display: "flex", justifyContent: "center", marginTop: 14 }}><Qr sisi={230} /></div>
            </Kertas>
          </Benda>
        </div>
        {t > 15.3 ? <svg width="560" height="250" viewBox="0 0 560 250" style={{ position: "absolute", left: 230, top: 696, overflow: "visible", zIndex: 6 }} aria-hidden><ellipse cx="280" cy="125" rx="250" ry="108" fill="none" stroke={MERAH} strokeWidth="14" pathLength={1} strokeDasharray={`${maju01(t, 15.35, 0.4, lurus)} 1`} transform="rotate(-6 280 125)" /></svg> : null}
      </div>
    </div>
  );
};
const Jari = memo(() => (
  <svg width="130" height="240" viewBox="0 0 130 240" style={{ overflow: "visible" }} aria-hidden>
    <g transform="rotate(-24 40 20)"><rect x="16" y="0" width="52" height="170" rx="26" fill={bahan.kulit} stroke={bahan.kulitGelap} strokeWidth="3" /><rect x="22" y="6" width="40" height="38" rx="18" fill="#F6DCC2" /><rect x="6" y="110" width="150" height="150" rx="50" fill={bahan.kulit} /><rect x="0" y="226" width="170" height="1400" rx="30" fill={warna.navyTerang} /></g>
  </svg>
));
Jari.displayName = "Jari";
const PencetakLabel = memo(() => (
  <svg width="840" height="250" viewBox="0 0 840 250" style={{ display: "block", overflow: "visible" }} aria-hidden>
    <ellipse cx="420" cy="246" rx="420" ry="16" fill="rgba(8,6,40,0.45)" />
    <rect x="0" y="20" width="840" height="224" rx="36" fill={warna.mailerTua} /><rect x="0" y="20" width="840" height="196" rx="36" fill={warna.mailer} />
    <rect x="100" y="44" width="640" height="30" rx="15" fill={warna.tinta} />
    <circle cx="760" cy="150" r="22" fill={warna.stabilo} /><rect x="70" y="136" width="210" height="28" rx="14" fill={warna.mailerTua} />
  </svg>
));
PencetakLabel.displayName = "PencetakLabel";

// ───────────────────────── Caranya: "a" jatuh ke tempatnya, lalu Simpan ─────────────────────────

const JATUH_A = 19.35;
const SIMPAN = 21.05;
const Betulkan: React.FC<{ t: number }> = ({ t }) => {
  if (t < 16.4 || t > 22.4) return null;
  const p = lintasan(t, [[16.65, { x: 114, y: 2000, s: 1.2, r: 5 }], [17.2, { x: 114, y: 520, s: 1.2 }], [21.7, { x: 114, y: 520, s: 1.2 }], [22.15, { x: 114, y: 2100, s: 1.2 }]]);
  const buka = maju01(t, 18.05, 0.3);
  const celah = maju01(t, 18.95, 0.3);
  const jatuh = maju01(t, JATUH_A, 0.42, cepat);
  const benar = t > JATUH_A + 0.42;
  const lebarA = 78;
  return (
    <>
      <Benda p={p} w={660} h={1360} asal="0 0">
        <LayarHP jam="10.05" latarLayar={warna.mailer}>
          <div style={{ position: "absolute", inset: "70px 0 0 0", backgroundColor: warna.mailer }}>
            <KepalaToko judul={buka > 0.5 ? "Variasi" : "Produk"} />
            {buka < 1 ? (
              <div style={{ position: "relative", margin: 26, height: 250, borderRadius: 18, backgroundColor: warna.kertas, display: "flex", alignItems: "center", gap: 24, padding: "0 26px", opacity: 1 - buka }}>
                <Gamis w={170} warnaKain="navy" /><div><div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 50, whiteSpace: "nowrap" }}>Gamis Nayra</div><div style={{ ...gayaBadan, fontWeight: 600, fontSize: 38, marginTop: 6 }}>PreOrder</div></div>
                <div style={{ position: "absolute", left: 380, top: 150 }}><TitikKlik t={t} klik={17.95} /></div>
              </div>
            ) : null}
            {buka > 0 ? (
              <div style={{ position: "absolute", left: 26, right: 26, top: 98, opacity: buka }}>
                <JudulKecil>Warna</JudulKecil>
                <div style={{ height: 170, borderRadius: 18, boxSizing: "border-box", border: `6px solid ${warna.navyTerang}`, backgroundColor: benar ? warna.stabilo : warna.kertas, padding: "0 30px", display: "flex", alignItems: "center", ...gayaJudul, fontSize: 124, color: warna.navy }}>
                  <span>N</span><span style={{ width: lebarA * celah, textAlign: "center" }}>{benar ? "a" : ""}</span><span>vy</span>
                  {!benar && t % 0.7 < 0.4 ? <span style={{ width: 6, height: 104, marginLeft: 8, backgroundColor: warna.navy }} /> : null}
                </div>
                {["Maroon", "Sage"].map((s) => <div key={s} style={{ height: 96, marginTop: 12, borderRadius: 18, backgroundColor: warna.kertas, display: "flex", alignItems: "center", padding: "0 36px", ...gayaSemiPadat, fontWeight: 700, fontSize: 56 }}>{s}</div>)}
                <div style={{ position: "relative", marginTop: 22 }}><TombolHP tinggi={106} style={{ fontSize: 54, transform: `scale(${1 - 0.05 * Math.max(0, 1 - Math.abs(t - SIMPAN) / 0.12)})` }}>Simpan</TombolHP><div style={{ position: "absolute", left: 430, top: 60 }}><TitikKlik t={t} klik={SIMPAN} /></div></div>
              </div>
            ) : null}
          </div>
        </LayarHP>
      </Benda>
      {t > JATUH_A && !benar ? <div style={{ ...gayaJudul, position: "absolute", zIndex: 8, left: 114 + 1.2 * (18 + 26 + 6 + 30 + 92) - 8, width: lebarA * 1.2 + 16, textAlign: "center", top: 150 + 646 * jatuh, fontSize: 149, lineHeight: "170px", color: warna.stabilo, transform: `rotate(${(1 - jatuh) * -40}deg) scale(${1.7 - 0.7 * jatuh})` }}>a</div> : null}
    </>
  );
};

// ───────────────────────── Kejutan: domino ─────────────────────────

const BALIK = (k: number) => 22.5 + k * 0.112;
const Domino: React.FC<{ t: number }> = ({ t }) => {
  if (t < 21.7 || t > 28.4) return null;
  const pergi = maju01(t, 27.5, 0.4, cepat);
  const tanda = [["Pemesannya tetap", 25.35], ["Jumlahnya tetap", 26.45]] as const;
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${-1200 * pergi}px)` }}>
      <div style={{ position: "absolute", left: 62, top: 520 }}>
        <Dinding masuk={(k) => maju01(t, 21.85 + (k % 5) * 0.03 + Math.floor(k / 5) * 0.05, 0.3)} balik={(k) => maju01(t, BALIK(k), 0.32, lurus)} />
      </div>
      {tanda.map(([s, d], i) => <Benda key={s} z={5} p={{ x: 60 + i * 456, y: 1345, s: taruh(t, d, 0.35) }} w={444} h={120}><Plakat w={444} h={120} ukuran={46}>{s}</Plakat></Benda>)}
    </div>
  );
};

// ───────────────────────── Hasil: pemesan dikabari, kertasnya tidak bisa dicabut ─────────────────────────

const Dikabari: React.FC<{ t: number }> = ({ t }) => {
  if (t < 27.5 || t > 30.5) return null;
  const p = lintasan(t, [[27.75, { x: 60, y: 2000, s: 0.98, r: -4 }], [28.25, { x: 60, y: 540, s: 0.98 }], [29.75, { x: 60, y: 540, s: 0.98 }], [30.15, { x: 60, y: 2100, s: 0.98 }]]);
  const notif = taruh(t, 28.65, 0.35);
  const keluar = maju01(t, 29.75, 0.4, cepat);
  return (
    <>
      <Benda p={{ x: 670 + 600 * (1 - maju01(t, 27.95, 0.4) + keluar), y: 1080, s: 1.5 }} w={220} h={250} asal="0 0"><Orang warnaKain="olive" baju="krem" badan={500} /></Benda>
      <Benda z={3} p={{ ...p, r: p.r + (t > 28.65 && t < 29.1 ? Math.sin(t * 80) * 0.8 : 0) }} w={660} h={1360} asal="0 0">
        <LayarHP jam="10.06" latarLayar={warna.mailer}>
          <div style={{ position: "absolute", inset: "70px 0 0 0" }}>
            <KepalaToko judul="Notifikasi" />
            {notif > 0 ? (
              <div style={{ margin: "30px 24px", padding: "30px 28px 34px", borderRadius: 18, backgroundColor: warna.stabilo, color: warna.tinta, transform: `scale(${notif})`, boxShadow: "0 20px 34px -16px rgba(8,6,40,0.7)" }}>
                <Lonceng ukuran={96} warnaIsi={warna.tinta} goyang={t < 29.6 ? Math.sin(t * 24) * 16 : 0} />
                <div style={{ ...gayaJudul, fontSize: 60, lineHeight: 1.15, marginTop: 18 }}>Varian Pesanan Disesuaikan</div>
              </div>
            ) : null}
          </div>
        </LayarHP>
      </Benda>
    </>
  );
};

const TARIK = 31.75;
const TAHAN = 32.5;
const Tertahan: React.FC<{ t: number }> = ({ t }) => {
  if (t < 29.7 || t > 35) return null;
  const pergi = maju01(t, 34.15, 0.4, cepat);
  // kertas tertarik ke kanan, lalu memantul balik begitu tertahan
  const tarik = 130 * maju01(t, TARIK, TAHAN - TARIK, halus) * (t < TAHAN ? 1 : 0) + (t >= TAHAN ? 130 * Math.exp(-(t - TAHAN) * 6) * Math.cos((t - TAHAN) * 26) : 0);
  const tangan = lintasan(t, [[31.0, { x: 1100, y: 0 }], [TARIK - 0.05, { x: 0, y: 0 }], [TAHAN + 0.15, { x: 0, y: 0 }], [TAHAN + 0.65, { x: 1100, y: 0 }]]);
  const kunci = taruh(t, TAHAN, 0.35);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${-1200 * pergi}px)` }}>
      <div style={{ position: "absolute", left: 62, top: 530 }}><Dinding masuk={(k) => maju01(t, 29.95 + (k % 5) * 0.03 + Math.floor(k / 5) * 0.05, 0.3)} balik={() => 1} sembunyi={12} /></div>
      <Benda z={5} p={{ x: 62 + 364 + tarik, y: 530 + 392, r: tarik * 0.06, s: 1 + 0.32 * maju01(t, 31.3, 0.35) }} w={168} h={180}><KertasPesanan ke={12} balik={1} /></Benda>
      {t < TAHAN + 0.65 ? <Benda z={6} p={{ x: 545 + tarik + tangan.x, y: 960 }} w={560} h={130}><Lengan baju="mocca" kiri /></Benda> : null}
      {kunci > 0 ? <Benda z={7} p={{ x: 85, y: 1330, s: kunci }} w={850} h={150}><Plakat w={850} h={150} ukuran={46}><Gembok />Sudah dipesan, tidak bisa dihapus</Plakat></Benda> : null}
    </div>
  );
};
const Gembok: React.FC = () => (
  <svg width="62" height="76" viewBox="0 0 62 76" style={{ flexShrink: 0 }} aria-hidden><path d="M14 36 L14 22 Q14 6 31 6 Q48 6 48 22 L48 36" fill="none" stroke={warna.tinta} strokeWidth="9" /><rect x="3" y="32" width="56" height="42" rx="9" fill={warna.navy} /><circle cx="31" cy="53" r="7" fill={warna.stabilo} /></svg>
);

// ───────────────────────── Ajakan: dinding rapi ─────────────────────────

const Rapi: React.FC<{ t: number }> = ({ t }) => {
  if (t < 34.1) return null;
  const m = maju01(t, 34.35, 0.5);
  return (
    <>
      <div style={{ position: "absolute", left: 478, top: 640, transform: `translateX(${900 * (1 - m)}px) scale(0.53)`, transformOrigin: "0 0" }}><Dinding balik={() => 1} /></div>
      <SariPanggung t={t} p={{ x: 60 - 700 * (1 - m), y: 640, s: 1.45 }} raut="senang" lirik={t < 36.8 ? 0.8 : 0} />
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${900 * (1 - maju01(t, 34.25, 0.4))}px)` }}><Meja /></div>
      <Benda z={3} p={{ x: 190, y: 1215, s: taruh(t, 35.4, 0.35), r: -3 }} w={640} h={200}><Kertas style={{ width: 640, height: 200, boxSizing: "border-box", padding: "30px 20px", textAlign: "center" }}><div style={{ ...gayaJudul, fontSize: 58, lineHeight: 1.2 }}>Betulkan sekali,</div><div style={{ ...gayaJudul, fontSize: 58, lineHeight: 1.2, color: warna.navy }}>semua ikut</div></Kertas></Benda>
    </>
  );
};

const Panggung: React.FC<{ t: number }> = ({ t }) => {
  const mundur = maju01(t, 37.0, 1.6, halus);
  const getar = sentakan(t, JATUH_A + 0.42, 16) + sentakan(t, TAHAN, 15);
  return (
    <AbsoluteFill style={{ transform: `translateY(${getar}px) scale(${1 - 0.05 * mundur})`, transformOrigin: "510px 1180px" }}>
      <Hook t={t} />
      <Kurang t={t} />
      <Bimbang t={t} />
      <Betulkan t={t} />
      <Domino t={t} />
      <Dikabari t={t} />
      <Tertahan t={t} />
      <Rapi t={t} />
    </AbsoluteFill>
  );
};

const EFEK: EfekSuara[] = [
  ["salah", 0.3, 0.24], ["cap", 1.12, 0.34], ["sedot", 2.4, 0.16], ["ketuk", 4.75, 0.3, 1.2], ["salah", 5.9, 0.22], ...Array.from({ length: 20 }, (_, i) => ["kertas", 7.25 + i * 0.08, 0.16, 1.1 + (i % 3) * 0.08] as EfekSuara), ["cap", 8.95, 0.36],
  ["sedot", 9.95, 0.16], ...[0, 1, 2, 3].map((i) => ["ketuk", 10.7 + i * 0.3, 0.16, 0.9] as EfekSuara), ...Array.from({ length: 6 }, (_, i) => ["kertas", 11.95 + i * 0.15, 0.26, 0.9 + i * 0.04] as EfekSuara), ["sedot", 13.05, 0.16], ...Array.from({ length: 7 }, (_, i) => ["langkah", 14.2 + i * 0.16, 0.16, 1.5] as EfekSuara), ["salah", 15.4, 0.28],
  ["sedot", 16.7, 0.16], ["ketuk", 17.95, 0.4], ["sedot", JATUH_A, 0.3, 0.8], ["jatuh", JATUH_A + 0.4, 0.6, 1.1], ["bip", JATUH_A + 0.55, 0.3, 1.2], ["ketuk", SIMPAN, 0.5],
  ...PEMESAN.map((_, k) => ["kertas", BALIK(k) + 0.1, 0.3, 0.9 + k * 0.025] as EfekSuara), ["cap", 25.5, 0.36], ["cap", 26.6, 0.36, 1.1],
  ["sedot", 27.6, 0.16], ["bip", 28.65, 0.42], ["bip", 28.83, 0.3, 1.2], ["sedot", 29.8, 0.16], ["kertas", TARIK, 0.4, 0.75], ["jatuh", TAHAN, 0.5, 1.2], ["cap", TAHAN + 0.18, 0.44], ["sedot", 34.2, 0.16], ["cap", 35.6, 0.34],
];

export const SalahKetikWarnaSudahDipesan: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Latar varian="navy">
      <Panggung t={t} />
      <Judul t={t} dari={-1} sampai={2.4} baris={["Salah ketik warna,", "sudah dipesan?"]} stabilo="dipesan?" ukuran={96} />
      <Judul t={t} dari={2.85} sampai={7.0} baris={["Kurang", "satu huruf"]} ukuran={106} />
      <Judul t={t} dari={7.1} sampai={9.9} baris={["Sudah dipesan", "20 orang"]} stabilo="20" ukuran={102} />
      <Judul t={t} dari={10.3} sampai={13.05} baris={["Dihapus,", "pesanan ikut hilang?"]} ukuran={88} />
      <Judul t={t} dari={13.25} sampai={16.35} baris={["Dibiarkan,", "label ikut salah"]} ukuran={98} />
      <Judul t={t} dari={16.85} sampai={21.7} baris={["Betulkan", "nama warnanya"]} ukuran={102} />
      <Judul t={t} dari={22.0} sampai={27.5} baris={["20 pesanan", "ikut berubah"]} stabilo="ikut" ukuran={104} />
      <Judul t={t} dari={27.9} sampai={29.75} baris={["Pemesannya", "dapat notifikasi"]} ukuran={100} />
      <Judul t={t} dari={29.95} sampai={34.15} baris={["Mau dihapus?", "Kelolify menahan"]} stabilo="menahan" ukuran={98} />
      <Judul t={t} dari={34.55} sampai={A.akhir + 1} baris={["Masih takut", "mengubah produk?"]} stabilo="takut" ukuran={90} />
      <BarisAjakan t={t} pada={37.0} />
      <Audio src={staticFile("suara/konten/R20-salah-ketik-warna-sudah-dipesan-narasi-laras.mp3")} />
      <DaftarEfek daftar={EFEK} />
      <SisipOutro setelah={DURASI_ISI} />
    </Latar>
  );
};
