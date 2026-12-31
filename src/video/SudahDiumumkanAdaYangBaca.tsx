/**
 * R27 · Sudah diumumkan, ada yang baca? — naskah: `naskah/R27-sudah-diumumkan-ada-yang-baca.md`. Episode 27 serial
 * "Sehari Jadi Admin PO". Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: lonceng raksasa berdentang,
 * semua kertas chat rontok, lalu notifikasinya sampai ke tiap reseller.
 */
import { memo } from "react";
import { AbsoluteFill, Audio, random, staticFile, useCurrentFrame } from "remotion";
import { detik, FPS, gayaBadan, gayaJudul, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { durasiDenganOutro, IkonChat, Latar, LayarHP, SisipOutro } from "../komponen";
import { bahan, Benda, CangkirTeh, Kalender, lintasan, maju01, Orang, taruh, TitikKlik, type WarnaKain } from "../komponen/analogi";
import { Centang, Gamis, Plakat } from "./reels/benda";
import { BarisAjakan, cepat, ChatBesar, DaftarEfek, type EfekSuara, halus, Judul, KepalaToko, Lonceng, SariPanggung, sentakan } from "./reels/bersama";

/** Akhir isi: narasi `R27-sudah-diumumkan-ada-yang-baca-narasi-laras.mp3` selesai di 39,2 dtk. */
const A = { akhir: 39.7 } as const;
const DURASI_ISI = detik(A.akhir);
export const DURASI_SUDAH_DIUMUMKAN = durasiDenganOutro(DURASI_ISI);

// ───────────────────────── Data: 80 reseller yang sama di semua adegan, 64 sudah baca (fiktif) ─────────────────────────

const TOTAL = 80;
const BACA = 64;
const KAIN: readonly WarnaKain[] = ["olive", "mocca", "dusty", "sage", "krem", "navy"];
/** Tiga level: 24 reseller pertama yang tampil di adegan penerima. */
const RESELLER = Array.from({ length: TOTAL }, (_, i) => ({ kerudung: KAIN[Math.floor(random(`k${i}`) * 6)], baju: KAIN[Math.floor(random(`b${i}`) * 5)], urut: random(`u${i}`) }));
const URUTAN = RESELLER.map((r, i) => ({ i, u: r.urut })).sort((a, b) => a.u - b.u).map((r) => r.i);
/** Urutan membaca reseller ke-i; ≥ BACA = belum baca. */
const giliran = RESELLER.map((_, i) => URUTAN.indexOf(i));

const PESAN = ["Kak, ready?", "Mau 2 ya", "Sudah transfer", "Warna apa saja?", "Kapan dikirim?", "Oke, Kak", "Ukuran L ada?", "Totalnya berapa?", "Boleh keep?", "Makasih, Kak"] as const;

const Kerta = memo<{ i: number }>(({ i }) => (
  <div style={{ ...gayaSemiPadat, fontWeight: 700, width: 330, height: 128, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 40, whiteSpace: "nowrap", color: warna.tinta, borderRadius: 6, backgroundColor: [warna.kertas, "#DDF5E5", warna.navyLembut, "#FFF3E2"][i % 4], boxShadow: "0 14px 24px -10px rgba(8,6,40,0.7)" }}>{PESAN[(i * 3) % 10]}</div>
));
Kerta.displayName = "Kerta";

const Paku: React.FC<{ s?: number }> = ({ s = 34 }) => <div style={{ width: s, height: s, borderRadius: s, backgroundColor: warna.navyTerang, boxShadow: "0 5px 8px rgba(8,6,40,0.5), inset -5px -5px 0 rgba(39,34,143,0.55)" }} />;

/** Papan gabus 900 × 580 berbingkai kayu. */
const PAPAN = { x: 60, y: 515, w: 900, h: 580 } as const;
const Papan: React.FC<{ grup?: number; children?: React.ReactNode }> = ({ grup = 0, children }) => (
  <div style={{ position: "relative", width: PAPAN.w, height: PAPAN.h, boxSizing: "border-box", borderRadius: 14, border: `20px solid ${bahan.kardusGelap}`, backgroundColor: bahan.kardusTerang, boxShadow: "0 34px 60px -20px rgba(8,6,40,0.85)" }}>
    {children}
    {grup > 0 ? <div style={{ ...gayaSemiPadat, fontWeight: 700, position: "absolute", left: 235, top: -34, width: 390, height: 82, borderRadius: 41, display: "flex", alignItems: "center", justifyContent: "center", gap: 16, fontSize: 42, whiteSpace: "nowrap", color: warna.tinta, backgroundColor: warna.whatsapp, transform: `scale(${grup})` }}><IkonChat ukuran={48} warnaIkon={warna.tinta} />Grup Reseller</div> : null}
  </div>
);

/** Kertas pengumuman 620 × 400. */
const Pengumuman = memo(() => (
  <div style={{ position: "relative", width: 620, height: 400, boxSizing: "border-box", padding: "46px 36px", display: "flex", gap: 30, alignItems: "center", borderRadius: 6, backgroundColor: warna.kertas, boxShadow: "0 20px 36px -14px rgba(8,6,40,0.75)" }}>
    <div style={{ width: 220, height: 280, flexShrink: 0, borderRadius: 10, backgroundColor: "#E9E1DA", display: "flex", alignItems: "center", justifyContent: "center" }}><Gamis w={210} /></div>
    <div style={{ color: warna.tinta }}><div style={{ ...gayaJudul, fontSize: 62, lineHeight: 1.08, color: warna.navy }}>PO Gamis<br />Zahra</div><div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 48, marginTop: 20, whiteSpace: "nowrap" }}>Tutup besok</div></div>
    <div style={{ position: "absolute", left: 293, top: -14 }}><Paku /></div>
  </div>
));
Pengumuman.displayName = "Pengumuman";

/** Meja di depan Sari: menutup ujung badannya. */
const MejaDepan: React.FC<{ y?: number }> = ({ y = 1400 }) => <div style={{ position: "absolute", left: -200, width: 1500, top: y, height: 700, backgroundColor: "#120E4A", borderTop: `12px solid ${warna.navyTerang}` }} />;

/** Letak kertas chat ke-`i` di papan: 3 kolom × 5 baris, saling menindih. */
const tempelan = (i: number) => ({ x: 30 + (i % 3) * 285 + (random(`tx${i}`) - 0.5) * 50, y: 545 + (Math.floor(i / 3) % 5) * 100 + (random(`ty${i}`) - 0.5) * 24, r: (random(`tr${i}`) - 0.5) * 18 });
/** Urutan menempel: pinggir dulu, tengah belakangan. */
const URUT_TEMPEL = [0, 2, 12, 14, 6, 8, 3, 11, 1, 13, 5, 9, 4, 10, 7] as const;

// ───────────────────────── Hook: pengumuman hampir hilang ─────────────────────────

const Hook: React.FC<{ t: number }> = ({ t }) => {
  if (t > 3.2) return null;
  const pergi = maju01(t, 2.6, 0.35, cepat);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${-1200 * pergi}px)` }}>
      <Benda p={{ x: PAPAN.x, y: PAPAN.y }} w={PAPAN.w} h={PAPAN.h}><Papan /></Benda>
      <Benda p={{ x: 200, y: 605, r: -2 }} w={620} h={400}>
        <div style={{ position: "relative", ...gayaJudul, width: 620, height: 400, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 88, borderRadius: 6, color: warna.navy, backgroundColor: warna.kertas, boxShadow: "0 20px 36px -14px rgba(8,6,40,0.75)" }}>Pengumuman<div style={{ position: "absolute", left: 293, top: -14 }}><Paku /></div></div>
      </Benda>
      {URUT_TEMPEL.map((slot, k) => {
        const d = k < 4 ? -1 : 0.3 + (k - 4) * 0.16;
        if (t < d) return null;
        const q = tempelan(slot);
        const p = lintasan(t, [[d, { x: k % 2 ? 1150 : -420, y: q.y + 160, r: 50 }], [d + 0.24, q]]);
        return <Benda key={slot} z={2} p={p} w={330} h={128}><Kerta i={slot} /></Benda>;
      })}
      <SariPanggung t={t} p={{ x: 350, y: 1010, s: 1.25 }} raut={t < 0.8 ? "biasa" : "kaget"} lirik={Math.sin(t * 8)} lirikY={-1.4} />
      <MejaDepan />
    </div>
  );
};

// ───────────────────────── Awalnya, lalu tenggelam; lonceng merontokkan semuanya ─────────────────────────

const DENTANG = 14.35;
const Papannya: React.FC<{ t: number }> = ({ t }) => {
  if (t < 2.5 || t > 16.2) return null;
  const m = maju01(t, 2.65, 0.4);
  const turun = lintasan(t, [[2.95, { x: 200, y: 1300, r: -14, s: 1.15 }], [3.45, { x: 200, y: 610, r: -1.5 }, 60]]);
  const rontok = maju01(t, DENTANG, 0.15);
  const pergi = maju01(t, DENTANG + 0.35, 0.5, cepat);
  const sobek = maju01(t, 10.2, 0.45, cepat);
  const besok = t > 10.65;
  return (
    <>
      <div style={{ position: "absolute", inset: 0, transform: `translateX(${1200 * (1 - m)}px) translateY(${-1300 * pergi}px)` }}>
        <Benda p={{ x: PAPAN.x, y: PAPAN.y, r: rontok ? Math.sin(t * 40) * 1.6 * (1 - maju01(t, DENTANG, 0.6)) : 0 }} w={PAPAN.w} h={PAPAN.h}><Papan grup={taruh(t, 5.75, 0.35)} /></Benda>
        <Benda z={2} p={turun} w={620} h={400}><Pengumuman /></Benda>
      </div>
      <div style={{ position: "absolute", inset: 0, transform: `translateX(${1200 * (1 - m)}px) translateY(${900 * maju01(t, 14.0, 0.4, cepat)}px)` }}>
        <SariPanggung t={t} p={{ x: 70, y: 1025, s: 1.15 }} raut={t < 7.9 ? "senang" : t < 10.2 ? "kaget" : "lelah"} lirik={t > 10 && t < 11.2 ? 1 : 0.2} lirikY={t < 9.8 ? -1.4 : 0} />
        <MejaDepan />
        {t > 7.6 ? <Benda z={4} p={{ x: 690, y: 1168, s: taruh(t, 7.7, 0.35) * 1.25 }} w={190} h={210}><Kalender kepala="PO" kini={besok ? { hari: "2", keterangan: "tutup" } : { hari: "1", keterangan: "hari ini" }} berikut={{ hari: "2", keterangan: "tutup" }} sobek={besok ? 0 : sobek} /></Benda> : null}
      </div>
      {URUT_TEMPEL.map((slot, k) => {
        const d = 7.85 + k * 0.118;
        if (t < d || t > DENTANG + 1.4) return null;
        const q = tempelan(slot);
        const jatuhMulai = DENTANG + 0.05 + random(`j${slot}`) * 0.22;
        const u = Math.max(0, t - jatuhMulai);
        const p = lintasan(t, [[d, { x: k % 2 ? 1150 : -420, y: q.y + 120, r: 60 }], [d + 0.22, q]]);
        return <Benda key={slot} z={3} p={{ ...p, x: p.x + (random(`v${slot}`) - 0.5) * 700 * u, y: p.y - 500 * u + 3400 * u * u, r: p.r + (random(`w${slot}`) - 0.5) * 500 * u }} w={330} h={128}><Kerta i={slot} /></Benda>;
      })}
      {([[320, 1110, 11.95, "Butik Aisyah", 640], [320, 1306, 12.45, "Rumah Sekar", 640]] as const).map(([x, y, d, nama, w]) => {
        const s = taruh(t, d, 0.32) * (1 - maju01(t, 13.95, 0.25, cepat));
        return t > d && s > 0 ? <Benda key={nama} z={6} p={{ x, y, s }} w={w} h={190} asal="10% 100%"><ChatBesar nama={nama} pesan="PO-nya tutup kapan?" w={w} ukuran={56} /></Benda> : null;
      })}
    </>
  );
};

/** Lonceng raksasa: masuk, berdentang tiga kali, lalu naik jadi lonceng kecil di atas para reseller. */
const LoncengBesar: React.FC<{ t: number }> = ({ t }) => {
  if (t < 13.6 || t > 21.7) return null;
  const p = lintasan(t, [[13.8, { x: 260, y: -620 }], [14.3, { x: 260, y: 560 }], [15.7, { x: 260, y: 560 }], [16.25, { x: 260, y: 330, s: 0.4 }]]);
  const pergi = maju01(t, 21.05, 0.4, cepat);
  const goyang = t > 14.25 ? Math.sin((t - 14.25) * 13) * 24 * Math.exp(-(t - 14.25) * 0.95) : -14;
  const bunyi = [16.3, 18.1, 18.95, 20.05].reduce((j, d) => j + (t > d && t < d + 0.7 ? Math.sin((t - d) * 24) * 14 * (1 - (t - d) / 0.7) : 0), 0);
  return (
    <>
      {[0, 0.28, 0.56, 0.84].map((d) => { const u = maju01(t, DENTANG + d, 0.9); return u > 0 && u < 1 ? <div key={d} style={{ position: "absolute", left: 510 - 800 * u, top: 830 - 800 * u, width: 1600 * u, height: 1600 * u, borderRadius: "50%", border: `${22 * (1 - u) + 3}px solid ${warna.stabilo}`, opacity: 0.75 * (1 - u), boxSizing: "border-box", zIndex: 4 }} /> : null; })}
      <Benda z={8} p={{ ...p, y: p.y - 900 * pergi }} w={500} h={500} asal="50% 50%"><Lonceng ukuran={500} warnaIsi={warna.stabilo} goyang={goyang + bunyi} /></Benda>
    </>
  );
};

// ───────────────────────── Penerima: semua, per level, orang tertentu ─────────────────────────

/** Orang ke-i menyala di pilihan ini? 24 orang, 6 × 4; level = baris. */
const TERTENTU = [2, 7, 16, 21];
const Penerima: React.FC<{ t: number }> = ({ t }) => {
  if (t < 15.6 || t > 21.8) return null;
  const pergi = maju01(t, 21.2, 0.4, cepat);
  const mode = t < 18.9 ? 0 : t < 20.05 ? 1 : 2;
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateY(${1600 * pergi}px)` }}>
      {RESELLER.slice(0, 24).map((r, i) => {
        const b = Math.floor(i / 6);
        const k = i % 6;
        const p = maju01(t, 15.85 + k * 0.05 + b * 0.09, 0.35);
        if (p <= 0) return null;
        const nyala = mode === 0 ? maju01(t, 16.35 + Math.hypot(k - 2.5, b) * 0.14, 0.2) : (mode === 1 ? b === 1 : TERTENTU.includes(i)) ? 1 : 0;
        const x = 62 + k * 152;
        const y = 690 + b * 162;
        return (
          <Benda key={i} z={2 + b} p={{ x, y: y + 500 * (1 - p) - 14 * nyala, s: 1 }} w={140} h={160}>
            <div style={{ position: "relative", width: 140, height: 160 }}>
              <div style={{ position: "absolute", inset: 0, borderRadius: 18, backgroundColor: nyala > 0.5 ? warna.navyTerang : "rgba(255,255,255,0.07)" }} />
              <div style={{ position: "absolute", left: 12, top: 14, width: 116, height: 146, overflow: "hidden", opacity: 0.35 + 0.65 * nyala }}><div style={{ transform: "scale(0.53)", transformOrigin: "0 0" }}><Orang warnaKain={r.kerudung} baju={r.baju} badan={60} /></div></div>
              {nyala > 0 ? <div style={{ position: "absolute", right: -12, top: -14, width: 60, height: 60, borderRadius: 30, display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: warna.stabilo, transform: `scale(${mode === 0 ? nyala : 1})` }}><Lonceng ukuran={40} warnaIsi={warna.tinta} goyang={Math.sin(t * 16 + i) * 10} /></div> : null}
            </div>
          </Benda>
        );
      })}
      {(["Semua", "Per level", "Orang tertentu"] as const).map((isi, i) => {
        const w = [230, 260, 370][i];
        const x = [60, 305, 580][i];
        return <Benda key={isi} z={9} p={{ x, y: 1378, s: taruh(t, 17.6 + i * 0.1, 0.3) }} w={w} h={104}><Plakat w={w} h={104} ukuran={46} sorot={mode === i && t > 18.1}>{isi}</Plakat></Benda>;
      })}
    </div>
  );
};

// ───────────────────────── Caranya: link produk, notifikasi, langsung ke halamannya ─────────────────────────

const KLIK = 24.65;
const Notifikasi: React.FC<{ t: number }> = ({ t }) => {
  if (t < 21.2 || t > 28.4) return null;
  const pergi = maju01(t, 27.6, 0.4, cepat);
  const hp = lintasan(t, [[21.35, { x: 180, y: 2000, r: 4 }], [21.95, { x: 180, y: 495 }]]);
  const link = lintasan(t, [[21.95, { x: 1000, y: 240, r: 14 }], [22.6, { x: 0, y: 0, r: 0 }, 60]]);
  const ganti = maju01(t, 23.25, 0.35, halus); // dari layar admin ke layar reseller
  const masuk = taruh(t, 23.75, 0.4);
  const buka = maju01(t, KLIK + 0.35, 0.4, halus);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${-1300 * pergi}px)` }}>
      <Benda z={3} p={hp} w={660} h={1360}>
        <LayarHP jam={ganti > 0.5 ? "09.31" : "09.30"} latarLayar={warna.mailer}>
          <div style={{ position: "absolute", inset: "70px 0 0 0", transform: `translateX(${-660 * ganti}px)` }}>
            <KepalaToko judul="Broadcast Notifikasi" />
            <div style={{ padding: "26px 26px 0" }}>
              {([["Judul", "PO Gamis Zahra"], ["Isi", "Tutup besok"]] as const).map(([l, v]) => <div key={l} style={{ marginBottom: 24 }}><div style={{ ...gayaSemiPadat, fontSize: 36, color: tintaPudar(0.7), marginBottom: 10 }}>{l}</div><div style={{ ...gayaSemiPadat, fontWeight: 700, height: 104, borderRadius: 14, backgroundColor: warna.kertas, border: `4px solid ${warna.mailerTua}`, boxSizing: "border-box", display: "flex", alignItems: "center", padding: "0 26px", fontSize: 44 }}>{v}</div></div>)}
              <div style={{ ...gayaSemiPadat, fontSize: 36, color: tintaPudar(0.7), marginBottom: 10 }}>Link tujuan</div>
              <div style={{ height: 200, borderRadius: 14, border: `5px dashed ${warna.navyTerang}`, boxSizing: "border-box", backgroundColor: warna.navyLembut }} />
            </div>
          </div>
          <div style={{ position: "absolute", inset: "70px 0 0 0", transform: `translateX(${660 * (1 - ganti)}px)`, backgroundColor: warna.navyGelap }}>
            <div style={{ ...gayaJudul, textAlign: "center", marginTop: 380, fontSize: 150, lineHeight: 1, color: warna.kertas }}>09.31</div>
          </div>
          <div style={{ position: "absolute", inset: "70px 0 0 0", transform: `translateY(${1300 * (1 - buka)}px)`, backgroundColor: warna.mailer }}>
            <KepalaToko judul="Toko Sari" />
            <div style={{ height: 520, backgroundColor: "#E9E1DA", display: "flex", alignItems: "center", justifyContent: "center" }}><div style={{ transform: `scale(${0.7 + 0.3 * taruh(t, 25.3, 0.5)})` }}><Gamis w={410} /></div></div>
            <div style={{ padding: "28px 34px" }}><div style={{ ...gayaJudul, fontSize: 66, lineHeight: 1.1, color: warna.navy }}>Gamis Zahra</div><div style={{ ...gayaSemiPadat, fontWeight: 700, display: "inline-block", marginTop: 20, padding: "12px 24px 14px", borderRadius: 12, fontSize: 44, color: warna.tinta, backgroundColor: warna.navyLembut }}>PO tutup besok</div></div>
          </div>
        </LayarHP>
      </Benda>
      {t > 21.95 && ganti < 1 ? <Benda z={5} p={{ x: 226 + link.x - 660 * ganti, y: 1076 + link.y, r: link.r, o: ganti > 0.05 ? 1 - ganti * 3 > 0 ? 1 - ganti * 3 : 0 : 1 }} w={568} h={160}><div style={{ width: 568, height: 160, borderRadius: 14, display: "flex", alignItems: "center", gap: 22, padding: "0 20px", boxSizing: "border-box", backgroundColor: warna.kertas, boxShadow: "0 18px 30px -14px rgba(8,6,40,0.7)" }}><div style={{ width: 110, height: 124, borderRadius: 10, backgroundColor: "#E9E1DA", display: "flex", alignItems: "center", justifyContent: "center" }}><Gamis w={100} /></div><div><div style={{ ...gayaBadan, fontWeight: 600, fontSize: 34 }}>Halaman produk</div><div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 48, color: warna.navy }}>Gamis Zahra</div></div></div></Benda> : null}
      {t > 23.7 && buka < 1 ? (
        <Benda z={6} p={{ x: 90, y: 640 - 200 * (1 - masuk), s: masuk * (1 - 0.05 * Math.sin(maju01(t, KLIK - 0.08, 0.25) * Math.PI)) * (1 - 0.3 * buka), o: 1 - buka }} w={840} h={210}>
          <div style={{ width: 840, height: 210, borderRadius: 36, boxSizing: "border-box", padding: "0 34px", display: "flex", alignItems: "center", gap: 30, backgroundColor: warna.kertas, boxShadow: "0 30px 54px -18px rgba(8,6,40,0.9)" }}>
            <div style={{ width: 128, height: 128, borderRadius: 28, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: warna.navy }}><Lonceng ukuran={86} goyang={Math.sin(t * 20) * 14 * (1 - maju01(t, 23.8, 0.9))} /></div>
            <div style={{ color: warna.tinta }}><div style={{ ...gayaBadan, fontWeight: 600, fontSize: 38 }}>Toko Sari</div><div style={{ ...gayaJudul, fontSize: 60, lineHeight: 1.1, whiteSpace: "nowrap" }}>PO Gamis Zahra</div><div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 44 }}>Tutup besok</div></div>
          </div>
        </Benda>
      ) : null}
      <Benda z={7} p={{ x: 660, y: 760 }} w={1} h={1}><TitikKlik t={t} klik={KLIK} /></Benda>
    </div>
  );
};

// ───────────────────────── Hasil: delapan puluh orang, enam puluh empat bercentang ─────────────────────────

const HITUNG = { mulai: 31.5, lama: 1.95 } as const;
const Hasil: React.FC<{ t: number }> = ({ t }) => {
  if (t < 27.6 || t > 34.9) return null;
  const pergi = maju01(t, 34.3, 0.4, cepat);
  const n = Math.round(BACA * maju01(t, HITUNG.mulai, HITUNG.lama, halus));
  const kartu = taruh(t, 29.9, 0.4);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateY(${1600 * pergi}px)` }}>
      {RESELLER.map((r, i) => {
        const k = i % 10;
        const b = Math.floor(i / 10);
        const p = maju01(t, 27.95 + k * 0.03 + b * 0.05, 0.35);
        if (p <= 0) return null;
        const sudah = giliran[i] < n;
        const baru = sudah ? 1 : 0;
        return (
          <Benda key={i} z={1 + b} p={{ x: 62 + k * 90, y: 500 + b * 86 + 700 * (1 - p), s: 1 }} w={84} h={84}>
            <div style={{ position: "relative", width: 84, height: 84, borderRadius: 16, overflow: "hidden", backgroundColor: sudah ? warna.navyTerang : "rgba(255,255,255,0.08)" }}>
              <div style={{ position: "absolute", left: 8, top: 8, opacity: sudah || t < HITUNG.mulai ? 1 : 0.4, transform: "scale(0.31)", transformOrigin: "0 0" }}><Orang warnaKain={r.kerudung} baju={r.baju} /></div>
              {baru ? <div style={{ position: "absolute", right: 2, bottom: 2 }}><Centang s={36} /></div> : null}
            </div>
          </Benda>
        );
      })}
      <Benda z={12} p={{ x: 60, y: 1222, s: kartu }} w={900} h={260}>
        <div style={{ width: 900, height: 260, borderRadius: 24, boxSizing: "border-box", padding: "26px 40px", backgroundColor: warna.kertas, boxShadow: "0 30px 54px -18px rgba(8,6,40,0.9)" }}>
          <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 44, color: warna.tinta }}>PO Gamis Zahra tutup besok</div>
          <div style={{ ...gayaJudul, fontSize: 84, lineHeight: 1.2, marginTop: 4, whiteSpace: "nowrap", color: warna.navy, fontVariantNumeric: "tabular-nums" }}>dibaca {n}/{TOTAL}{t > HITUNG.mulai + HITUNG.lama ? ` (${Math.round((BACA / TOTAL) * 100)}%)` : ""}</div>
          <div style={{ height: 22, borderRadius: 11, marginTop: 12, backgroundColor: warna.mailer, overflow: "hidden" }}><div style={{ width: `${(n / TOTAL) * 100}%`, height: "100%", borderRadius: 11, backgroundColor: warna.navy }} /></div>
        </div>
      </Benda>
    </div>
  );
};

// ───────────────────────── Ajakan: papan bersih, satu pengumuman ─────────────────────────

const Ajakan: React.FC<{ t: number }> = ({ t }) => {
  if (t < 34.2) return null;
  const m = maju01(t, 34.45, 0.5);
  const s = 0.8;
  return (
    <>
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${-1300 * (1 - m)}px)` }}>
        <Benda p={{ x: 150, y: 600, s }} w={PAPAN.w} h={PAPAN.h} asal="0 0"><Papan><div style={{ position: "absolute", left: 120, top: 70 }}><Pengumuman /></div></Papan></Benda>
      </div>
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${900 * (1 - m)}px)` }}>
        <SariPanggung t={t} p={{ x: 350, y: 1000, s: 1.1 }} raut="senang" lirikY={t < 36.8 ? -1.2 : 0} />
        <MejaDepan y={1350} />
        <Benda z={4} p={{ x: 720 + 500 * (1 - maju01(t, 36.9, 0.4)), y: 1146 }} w={190} h={220}><CangkirTeh t={t} /></Benda>
      </div>
    </>
  );
};

const Panggung: React.FC<{ t: number }> = ({ t }) => {
  const mundur = maju01(t, 37.2, 1.6, halus);
  const getar = sentakan(t, 3.42, 14) + sentakan(t, DENTANG, 26) + sentakan(t, KLIK, 5) + sentakan(t, 33.45, 10);
  return (
    <AbsoluteFill style={{ transform: `translateY(${getar}px) scale(${1 - 0.04 * mundur})`, transformOrigin: "510px 1180px" }}>
      <Hook t={t} />
      <Papannya t={t} />
      <Penerima t={t} />
      <LoncengBesar t={t} />
      <Notifikasi t={t} />
      <Hasil t={t} />
      <Ajakan t={t} />
    </AbsoluteFill>
  );
};

const EFEK: EfekSuara[] = [
  ...Array.from({ length: 10 }, (_, k) => ["kertas", 0.5 + k * 0.17, 0.26, 0.9 + (k % 4) * 0.08] as EfekSuara), ["sedot", 2.6, 0.18],
  ["cap", 3.42, 0.5], ["bip", 5.8, 0.34], ...Array.from({ length: 15 }, (_, k) => ["kertas", 8.0 + k * 0.118, 0.24, 0.9 + (k % 4) * 0.08] as EfekSuara), ["kertas", 10.25, 0.44, 0.8], ["bip", 11.95, 0.4], ["bip", 12.45, 0.4, 1.1],
  ["sedot", 13.85, 0.3, 0.8], ["cap", DENTANG, 0.55, 0.8], ["bip", DENTANG, 0.6, 0.6], ["bip", DENTANG + 0.35, 0.45, 0.6], ["bip", DENTANG + 0.7, 0.32, 0.6], ["jatuh", 14.95, 0.44], ["jatuh", 15.15, 0.32, 0.9],
  ...Array.from({ length: 5 }, (_, i) => ["saklar", 16.4 + i * 0.1, 0.26, 1 + i * 0.08] as EfekSuara), ["bip", 18.12, 0.34, 1], ["bip", 18.95, 0.34, 1.1], ["bip", 20.07, 0.34, 1.2], ["sedot", 21.2, 0.16],
  ["kertas", 22.45, 0.4], ["bip", 23.8, 0.5], ["saklar", KLIK, 0.46], ["sedot", KLIK + 0.35, 0.18, 1.2], ["sedot", 27.65, 0.16],
  ...Array.from({ length: 6 }, (_, i) => ["ketuk", 28.05 + i * 0.08, 0.2, 1 + i * 0.05] as EfekSuara), ["kertas", 29.95, 0.34], ...Array.from({ length: 14 }, (_, i) => ["ketuk", 31.75 + i * 0.115, 0.22, 0.9 + i * 0.04] as EfekSuara), ["cap", 33.45, 0.46],
  ["sedot", 34.35, 0.16], ["ketuk", 37.2, 0.3],
];

export const SudahDiumumkanAdaYangBaca: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Latar varian="navy">
      <Panggung t={t} />
      <Judul t={t} dari={-1} sampai={2.65} baris={["Sudah diumumkan,", "ada yang baca?"]} stabilo="baca?" ukuran={94} />
      <Judul t={t} dari={2.95} sampai={7.6} baris={["PO tutup besok,", "Sari umumkan"]} ukuran={106} />
      <Judul t={t} dari={7.75} sampai={10.2} baris={["Baru 5 menit,", "sudah tenggelam"]} stabilo="tenggelam" ukuran={104} />
      <Judul t={t} dari={10.35} sampai={13.75} baris={["Besoknya masih", "ada yang tanya"]} ukuran={106} />
      <Judul t={t} dari={14.4} sampai={16.15} baris={["Di Kelolify,", "lewat notifikasi"]} ukuran={108} />
      <Judul t={t} dari={16.3} sampai={21.2} baris={["Sampai ke", "tiap reseller"]} stabilo="tiap" ukuran={108} />
      <Judul t={t} dari={21.75} sampai={23.4} baris={["Tambahkan", "link produknya"]} ukuran={106} />
      <Judul t={t} dari={23.5} sampai={27.6} baris={["Diklik, langsung", "ke produknya"]} stabilo="langsung" ukuran={106} />
      <Judul t={t} dari={28.1} sampai={34.3} baris={["Kelihatan berapa", "yang sudah baca"]} stabilo="berapa" ukuran={104} />
      <Judul t={t} dari={34.7} sampai={A.akhir + 1} baris={["Pengumuman Anda", "dibaca berapa?"]} stabilo="berapa?" ukuran={94} />
      <BarisAjakan t={t} pada={37.15} />
      <Audio src={staticFile("suara/konten/R27-sudah-diumumkan-ada-yang-baca-narasi-laras.mp3")} />
      <DaftarEfek daftar={EFEK} />
      <SisipOutro setelah={DURASI_ISI} />
    </Latar>
  );
};
