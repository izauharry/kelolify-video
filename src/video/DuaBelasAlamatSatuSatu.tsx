/**
 * R25 · Dua belas alamat, disalin satu-satu? — naskah: `naskah/R25-dua-belas-alamat-satu-satu.md`. Episode 25 serial
 * "Sehari Jadi Admin PO". Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: gulungan alamat tersedot ke satu
 * kotak di HP, lalu meledak jadi dua belas label yang langsung terbaca.
 */
import { memo } from "react";
import { AbsoluteFill, Audio, random, staticFile, useCurrentFrame } from "remotion";
import { detik, FPS, gayaBadan, gayaJudul, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { durasiDenganOutro, Kertas, Latar, LayarHP, SisipOutro, Stempel } from "../komponen";
import { bahan, Baju, Benda, CangkirTeh, Hijab, lintasan, maju01, MobilKurir, Orang, taruh, TitikKlik, type WarnaKain } from "../komponen/analogi";
import { Centang, MERAH, Plakat } from "./reels/benda";
import { BarisAjakan, cepat, ChatBesar, DaftarEfek, type EfekSuara, halus, Judul, KepalaToko, lurus, Meja, SariPanggung, sentakan } from "./reels/bersama";

/** Akhir isi: narasi `R25-dua-belas-alamat-satu-satu-narasi-laras.mp3` selesai di 40,6 dtk. */
const A = { akhir: 41.1 } as const;
const DURASI_ISI = detik(A.akhir);
export const DURASI_DUA_BELAS_ALAMAT = durasiDenganOutro(DURASI_ISI);

// ───────────────────────── Data: dua belas pembeli Butik Aisyah, sama di semua adegan (fiktif) ─────────────────────────

/** Kecamatan disamarkan titik (SOP 5ah), walau alamatnya fiktif. */
const PEMBELI: readonly { nama: string; kec: string; jenis: "baju" | "hijab"; kain: WarnaKain }[] = [
  { nama: "Bu Sinta", kec: "Kec. ••••••", jenis: "baju", kain: "dusty" },
  { nama: "Bu Wati", kec: "Kec. ••••", jenis: "hijab", kain: "olive" },
  { nama: "Mbak Dewi", kec: "Kec. ••••••", jenis: "baju", kain: "sage" },
  { nama: "Bu Rina", kec: "Kec. ••••••", jenis: "baju", kain: "navy" },
  { nama: "Mbak Ayu", kec: "Kec. ••••", jenis: "hijab", kain: "dusty" },
  { nama: "Bu Lilis", kec: "Kec. ••••", jenis: "baju", kain: "mocca" },
  { nama: "Bu Nur", kec: "Kec. •••••", jenis: "hijab", kain: "krem" },
  { nama: "Mbak Tika", kec: "Kec. •••••••", jenis: "baju", kain: "maroon" },
  { nama: "Bu Yuni", kec: "Kec. •••••••", jenis: "hijab", kain: "sage" },
  { nama: "Bu Endah", kec: "Kec. •••••", jenis: "baju", kain: "olive" },
  { nama: "Mbak Fitri", kec: "Kec. •••••", jenis: "hijab", kain: "navy" },
  { nama: "Bu Ratna", kec: "Kec. ••••••", jenis: "baju", kain: "dusty" },
];

/** Baris titik: nomor HP dan alamat jalan selalu disamarkan. */
const Titik: React.FC<{ n: number; s?: number; warnaTitik?: string }> = ({ n, s = 12, warnaTitik = tintaPudar(0.55) }) => (
  <div style={{ display: "flex", gap: s * 0.6 }}>{Array.from({ length: n }, (_, i) => <div key={i} style={{ width: s, height: s, borderRadius: s, backgroundColor: warnaTitik }} />)}</div>
);

const Pulpen: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <svg width={70 * s} height={230 * s} viewBox="0 0 70 230" style={{ display: "block", overflow: "visible" }} aria-hidden>
    <path d="M22 0 H48 V170 L35 214 L22 170 Z" fill={warna.stabilo} />
    <path d="M22 170 H48 L35 214 Z" fill={bahan.kardusTerang} /><path d="M30 197 L40 197 L35 214 Z" fill={warna.tinta} />
    <rect x="22" y="0" width="26" height="26" fill={warna.navyTerang} /><rect x="40" y="26" width="8" height="144" fill="#D1BA00" />
  </svg>
);

const TINGGI_BARIS = 128;
/** Gulungan kertas daftar alamat, 380 × (12 baris). `panjang` = px yang sudah terulur; ujung bawahnya masih tergulung. */
const Gulungan: React.FC<{ panjang: number; w?: number; geser?: number }> = ({ panjang, w = 380, geser = 0 }) => (
  <div style={{ position: "relative", width: w, height: panjang }}>
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", backgroundColor: warna.kertas, boxShadow: "0 30px 54px -18px rgba(8,6,40,0.85)" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: -geser }}>
        {PEMBELI.map((p, i) => (
          <div key={p.nama} style={{ height: TINGGI_BARIS, boxSizing: "border-box", padding: "16px 24px 0", borderBottom: `3px dashed ${warna.mailerTua}` }}>
            <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 40, lineHeight: 1.1, color: warna.tinta }}>{i + 1}. {p.nama}</div>
            <div style={{ marginTop: 12 }}><Titik n={12} /></div><div style={{ marginTop: 10 }}><Titik n={16} /></div>
          </div>
        ))}
      </div>
    </div>
    <div style={{ position: "absolute", left: -10, right: -10, bottom: -26, height: 52, borderRadius: 26, backgroundColor: warna.mailer, borderBottom: `10px solid ${warna.mailerTua}`, boxSizing: "border-box" }} />
  </div>
);

/** Label alamat 290 × 205. Tiga bagiannya menyala satu per satu: nama, nomor HP, kecamatan. */
const LabelAlamat = memo<{ i: number; nama?: number; hp?: number; kec?: number; cek?: number }>(({ i, nama = 1, hp = 1, kec = 1, cek = 0 }) => (
  <div style={{ position: "relative", width: 290, height: 205, boxSizing: "border-box", padding: "18px 20px", borderRadius: 8, backgroundColor: warna.kertas, boxShadow: "0 18px 30px -14px rgba(8,6,40,0.85)" }}>
    <div style={{ ...gayaJudul, fontSize: 42, lineHeight: 1.1, whiteSpace: "nowrap", color: warna.navy, opacity: 0.15 + 0.85 * nama }}>{PEMBELI[i].nama}</div>
    <div style={{ marginTop: 16, transform: `scaleX(${0.2 + 0.8 * hp})`, transformOrigin: "0 50%", opacity: 0.25 + 0.75 * hp }}><Titik n={11} s={14} warnaTitik={warna.navyTerang} /></div>
    <div style={{ ...gayaSemiPadat, fontWeight: 700, display: "inline-block", marginTop: 18, padding: "8px 16px 10px", borderRadius: 8, fontSize: 34, lineHeight: 1.1, whiteSpace: "nowrap", color: warna.tinta, backgroundColor: warna.navyLembut, transform: `scale(${kec})`, transformOrigin: "0 50%" }}>{PEMBELI[i].kec}</div>
    {cek > 0 ? <div style={{ position: "absolute", right: -10, top: -12, transform: `scale(${cek})` }}><Centang s={58} /></div> : null}
  </div>
));
LabelAlamat.displayName = "LabelAlamat";

/** Dus satu pembeli 290 × 205: bukaan di atas, badan di depan barang. `label` = label alamat sudah menempel. */
const Dus: React.FC<{ i: number; label?: number; barang?: number; tutup?: number; kurir?: number; tulisan?: string; labelNama?: string; merah?: number }> = ({ i, label = 0, barang = 0, tutup = 0, kurir = 0, tulisan, labelNama, merah = 0 }) => (
  <div style={{ position: "relative", width: 290, height: 205 }}>
    <div style={{ position: "absolute", left: 10, right: 10, top: 18, height: 60, backgroundColor: bahan.kardusDalam }} />
    {barang > 0 && barang < 1.001 && tutup < 1 ? <div style={{ position: "absolute", left: 78, top: (i < 3 ? 110 : 230) * (barang - 1), opacity: Math.min(1, barang * 5), transform: "scale(0.86)" }}>{PEMBELI[i].jenis === "baju" ? <Baju warnaKain={PEMBELI[i].kain} /> : <Hijab warnaKain={PEMBELI[i].kain} />}</div> : null}
    <div style={{ position: "absolute", left: 0, right: 0, top: 52, bottom: 0, borderRadius: 6, backgroundColor: bahan.kardus, borderBottom: `10px solid ${bahan.kardusGelap}`, boxSizing: "border-box", boxShadow: merah > 0 ? `0 0 0 ${8 * merah}px ${MERAH}` : "0 18px 30px -14px rgba(8,6,40,0.85)" }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 18, height: 36, backgroundColor: bahan.kardusTerang, transform: `scaleY(${tutup})`, transformOrigin: "0 100%", borderRadius: "6px 6px 0 0" }} />
    {tutup > 0.9 ? <div style={{ position: "absolute", left: 122, width: 46, top: 18, height: 60, backgroundColor: bahan.lakbanTerang }} /> : null}
    {tulisan ? <div style={{ ...gayaJudul, position: "absolute", left: 0, right: 0, top: 62, textAlign: "center", fontSize: 38, lineHeight: 1, whiteSpace: "nowrap", color: bahan.tulisanKardus }}>{tulisan}</div> : null}
    {label > 0 && labelNama ? (
      <div style={{ position: "absolute", left: 35, top: 106, width: 220, height: 84, boxSizing: "border-box", padding: "10px 14px", borderRadius: 6, backgroundColor: warna.kertas, transform: `scale(${label}) rotate(-2deg)` }}>
        <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 34, lineHeight: 1.1, whiteSpace: "nowrap", color: merah > 0 ? MERAH : warna.tinta }}>{labelNama}</div><div style={{ marginTop: 10 }}><Titik n={11} s={10} /></div>
      </div>
    ) : null}
    {label > 0 && !labelNama ? <div style={{ position: "absolute", left: 14, top: 62, transform: `scale(${0.62 * label})`, transformOrigin: "0 0" }}><LabelAlamat i={i} /></div> : null}
    {kurir > 0 ? <div style={{ position: "absolute", right: 8, bottom: 20, transform: `scale(${kurir})` }}><IkonTruk s={74} /></div> : null}
  </div>
);

const IkonTruk: React.FC<{ s: number }> = ({ s }) => (
  <svg width={s} height={s} viewBox="0 0 74 74" style={{ display: "block" }} aria-hidden><circle cx="37" cy="37" r="37" fill={warna.navy} /><path d="M14 24 H42 V48 H14 Z M45 32 H54 L61 40 V48 H45 Z" fill={warna.kertas} /><circle cx="25" cy="50" r="6.5" fill={warna.kertas} stroke={warna.navy} strokeWidth="3" /><circle cx="51" cy="50" r="6.5" fill={warna.kertas} stroke={warna.navy} strokeWidth="3" /></svg>
);

/** Letak dus kecil di rak dinding (6 × 2) dan letak besar di kisi (3 × 4). */
const RAK_S = 0.47;
const rak = (i: number) => ({ x: 66 + (i % 6) * 150, y: 505 + Math.floor(i / 6) * 138, s: RAK_S });
const kisi = (i: number) => ({ x: 60 + (i % 3) * 305, y: 490 + Math.floor(i / 3) * 222, s: 1 });
const PapanRak: React.FC = () => <>{[0, 1].map((b) => <div key={b} style={{ position: "absolute", left: 40, width: 940, top: 505 + b * 138 + 205 * RAK_S, height: 14, borderRadius: 4, backgroundColor: warna.navyTerang }} />)}</>;

// ───────────────────────── Hook: gulungan alamat menjuntai dari HP ─────────────────────────

const Hook: React.FC<{ t: number }> = ({ t }) => {
  if (t > 3.3) return null;
  const pergi = maju01(t, 2.7, 0.4, cepat);
  const ulur = 420 + 900 * maju01(t, 0.25, 1.3, halus);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${-1200 * pergi}px)` }}>
      <SariPanggung t={t} p={{ x: 90, y: 690, s: 1.35 }} raut={t < 0.7 ? "biasa" : t < 1.9 ? "kaget" : "lelah"} lirik={1} lirikY={t > 0.5 ? 1.2 : 0} miring={t > 1.6 ? 6 : 0} />
      <Meja />
      <Benda z={3} p={{ x: 180, y: 1150 + Math.sin(t * 9) * 6, r: 28 }} w={70} h={230}><Pulpen /></Benda>
      <Benda z={4} p={{ x: 555, y: 1076 }} w={380} h={ulur} asal="50% 0"><Gulungan panjang={ulur} /></Benda>
      <Benda z={5} p={{ x: 575, y: 505, s: 0.52, r: Math.sin(t * 22) * 1.6 * (1 - maju01(t, 1.2, 0.5)) }} w={660} h={1120} asal="0 0">
        <LayarHP jam="08.05" tinggi={1120} latarLayar="#EFE9E1">
          <KepalaToko judul="Butik Aisyah" />
          <div style={{ padding: 40 }}><div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 74, lineHeight: 1.2, padding: "36px 40px", borderRadius: "40px 40px 40px 10px", backgroundColor: warna.kertas, color: warna.tinta }}>Kak, ini<br />alamatnya ya</div><div style={{ ...gayaSemiPadat, fontWeight: 700, display: "inline-block", marginTop: 30, fontSize: 74, lineHeight: 1.2, padding: "36px 40px", borderRadius: "40px 40px 40px 10px", backgroundColor: warna.kertas, color: warna.tinta }}>Ada 12</div></div>
        </LayarHP>
      </Benda>
    </div>
  );
};

// ───────────────────────── Awalnya: chat masuk, dua belas dus menunggu ─────────────────────────

const Awalnya: React.FC<{ t: number }> = ({ t }) => {
  if (t < 2.8 || t > 8.5) return null;
  const m = maju01(t, 2.95, 0.4);
  const pergi = maju01(t, 7.85, 0.4, cepat);
  const chat = taruh(t, 3.45, 0.4);
  const jumlah = PEMBELI.filter((_, i) => t > 5.55 + i * 0.055).length;
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${1200 * (1 - m) - 1200 * pergi}px)` }}>
      <PapanRak />
      {PEMBELI.map((_, i) => { const q = rak(i); const p = taruh(t, 5.55 + i * 0.055, 0.3); return p > 0 ? <Benda key={i} p={{ ...q, y: q.y - 60 * (1 - p), s: q.s * p }} w={290} h={205} asal="0 0"><Dus i={i} /></Benda> : null; })}
      <SariPanggung t={t} p={{ x: 350, y: 800, s: 1.2 }} raut={t < 5.5 ? "senang" : "kaget"} lirikY={t > 3.4 && t < 5.4 ? 1.2 : -1} />
      <Meja />
      <Benda z={4} p={{ x: 60, y: 1190, s: chat }} w={600} h={210} asal="10% 100%"><ChatBesar nama="Butik Aisyah" pesan="Ini alamatnya, Kak" w={600} ukuran={56} /></Benda>
      <Benda z={5} p={{ x: 690, y: 1200, s: taruh(t, 5.5, 0.35) }} w={270} h={180}>
        <div style={{ ...gayaJudul, width: 270, height: 180, borderRadius: 16, backgroundColor: warna.stabilo, color: warna.tinta, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", lineHeight: 1 }}><span style={{ fontSize: 96, fontVariantNumeric: "tabular-nums" }}>{jumlah}</span><span style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 42, marginTop: 6 }}>pembeli</span></div>
      </Benda>
    </div>
  );
};

// ───────────────────────── Masalah: disalin tangan, label tertukar ─────────────────────────

/** Selesai ditulis pada detik ini; yang pertama pelan mengikuti narasi, sisanya makin cepat. */
const TULIS = [11.6, 12.0, 12.35, 12.7, 13.05] as const;
const LETAK_DUS = [[60, 490], [365, 490], [670, 490], [365, 735], [670, 735]] as const;
/** Label ke-0 dan ke-1 menempel di dus yang salah. */
const TUJUAN = [1, 0, 2, 3, 4] as const;
const Masalah: React.FC<{ t: number }> = ({ t }) => {
  if (t < 7.8 || t > 15.4) return null;
  const m = maju01(t, 7.95, 0.4);
  const pergi = maju01(t, 14.85, 0.4, cepat);
  const kini = TULIS.findIndex((d) => t < d);
  const salah = maju01(t, 13.7, 0.2);
  const tulis = kini === 0 ? 1 : 0;
  const mulai = kini > 0 ? TULIS[kini - 1] : 0;
  const cepatnya = kini > 0 ? maju01(t, mulai + 0.05, 0.25, lurus) : 0;
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${1200 * (1 - m)}px) translateY(${1500 * pergi}px)` }}>
      {LETAK_DUS.map(([x, y], i) => {
        const asal = TUJUAN.indexOf(i as 0);
        const tempel = taruh(t, TULIS[asal] + 0.28, 0.2);
        const merah = i < 2 ? salah : 0;
        return <Benda key={i} z={2} p={{ x, y, r: merah ? Math.sin((t - 13.7) * 34) * 3 * Math.max(0, 1 - (t - 13.7) / 0.7) : 0 }} w={290} h={205}><Dus i={i} tulisan={PEMBELI[i].nama} label={tempel} labelNama={PEMBELI[asal].nama} merah={merah} /></Benda>;
      })}
      <SariPanggung t={t} p={{ x: 60, y: 745, s: 1.12 }} raut={t > 13.6 ? "kaget" : t > 10.6 ? "lelah" : "biasa"} lirikY={t < 13.4 ? 1.2 : -1.2} lirik={t > 13.4 ? 0.8 : 0.4} tepuk={maju01(t, 13.95, 0.25)} />
      <Meja />
      {kini >= 0 ? (
        <Benda z={4} p={{ x: 240, y: 1180, r: -1.5 }} w={620} h={280}>
          <Kertas style={{ width: 620, height: 280, boxSizing: "border-box", padding: "28px 36px" }}>
            <div style={{ clipPath: `inset(0 ${100 - 100 * (tulis ? maju01(t, 8.75, 0.75, lurus) : cepatnya)}% 0 0)`, ...gayaJudul, fontSize: 72, lineHeight: 1.1, color: warna.navy }}>{PEMBELI[kini].nama}</div>
            <div style={{ marginTop: 28, clipPath: `inset(0 ${100 - 100 * (tulis ? maju01(t, 9.8, 0.8, lurus) : cepatnya)}% 0 0)` }}><Titik n={14} s={22} /></div>
            <div style={{ marginTop: 26, clipPath: `inset(0 ${100 - 100 * (tulis ? maju01(t, 10.9, 0.65, lurus) : cepatnya)}% 0 0)` }}><Titik n={16} s={22} /></div>
          </Kertas>
        </Benda>
      ) : null}
      {TULIS.map((d, k) => {
        if (t < d || t > d + 0.32) return null;
        const [x, y] = LETAK_DUS[TUJUAN[k]];
        const p = lintasan(t, [[d, { x: 440, y: 1230, s: 1.6, r: -2 }], [d + 0.32, { x: x + 35, y: y + 106, s: 1, r: -2 }, 60]]);
        return <Benda key={k} z={6} p={p} w={220} h={84}><div style={{ ...gayaSemiPadat, fontWeight: 700, width: 220, height: 84, borderRadius: 6, padding: "10px 14px", boxSizing: "border-box", backgroundColor: warna.kertas, fontSize: 34, lineHeight: 1.1, color: warna.tinta }}>{PEMBELI[k].nama}</div></Benda>;
      })}
      {kini >= 0 ? (() => {
        const u = tulis ? (t < 9.6 ? maju01(t, 8.75, 0.75, lurus) : t < 10.75 ? maju01(t, 9.8, 0.8, lurus) : maju01(t, 10.9, 0.65, lurus)) : cepatnya;
        const y = tulis ? (t < 9.6 ? 1220 : t < 10.75 ? 1318 : 1366) : 1300;
        return <Benda z={5} p={{ x: 290 + 430 * u, y: y - 205 + Math.sin(t * 40) * 7, r: 24 }} w={70} h={230} asal="50% 95%"><Pulpen /></Benda>;
      })() : <Benda z={5} p={{ x: 560, y: 1170, r: 74 }} w={70} h={230}><Pulpen /></Benda>}
      {salah > 0 ? <Benda z={5} p={{ x: 215, y: 1290, s: taruh(t, 13.75, 0.3) }} w={590} h={120}><Plakat w={590} h={120} ukuran={58} merah>Labelnya tertukar</Plakat></Benda> : null}
    </div>
  );
};

// ───────────────────────── Kejutan: satu kotak, lalu dua belas label ─────────────────────────

const LEDAK = 19.45;
const Kejutan: React.FC<{ t: number }> = ({ t }) => {
  if (t < 15.0 || t > 24.0) return null;
  const hp = lintasan(t, [[15.1, { x: 170, y: 2000, r: 5 }], [15.75, { x: 170, y: 510 }]]);
  const sedot = maju01(t, 17.25, 1.75, halus);
  const susut = maju01(t, LEDAK, 0.32, cepat);
  const mengembang = 1 + 0.05 * maju01(t, 18.9, 0.5) * (1 + 0.4 * Math.sin(t * 60));
  const gulung = maju01(t, 15.9, 0.5);
  return (
    <>
      {susut < 1 ? (
        <Benda z={2} p={{ ...hp, s: mengembang * (1 - 0.85 * susut), o: 1 - maju01(t, LEDAK + 0.18, 0.12) }} w={680} h={1360} asal="50% 30%">
          <LayarHP jam="09.10" lebar={680} latarLayar={warna.mailer}>
            <div style={{ position: "absolute", inset: "70px 0 0 0" }}>
              <KepalaToko judul="Alamat" />
              <div style={{ padding: "28px 28px 0" }}>
                <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 44, marginBottom: 18 }}>Tempel semua alamat</div>
                <div style={{ position: "relative", height: 810, borderRadius: 18, overflow: "hidden", backgroundColor: warna.kertas, border: `6px solid ${sedot > 0 ? warna.navyTerang : warna.mailerTua}` }}>
                  <div style={{ position: "absolute", left: 0, right: 0, top: 810 - sedot * (12 * TINGGI_BARIS + 20) }}>
                    {PEMBELI.map((p, i) => <div key={i} style={{ height: TINGGI_BARIS, padding: "14px 28px", boxSizing: "border-box" }}><div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 40, lineHeight: 1.1 }}>{p.nama}</div><div style={{ marginTop: 12 }}><Titik n={14} s={14} /></div><div style={{ marginTop: 10 }}><Titik n={18} s={14} /></div></div>)}
                  </div>
                </div>
              </div>
            </div>
          </LayarHP>
        </Benda>
      ) : null}
      {gulung > 0 && sedot < 1 ? (
        <Benda z={4} p={{ x: 700 - 330 * maju01(t, 16.75, 0.5, halus) , y: 505 + 230 * maju01(t, 16.75, 0.5, halus) - 700 * (1 - gulung), r: 9 * (1 - maju01(t, 16.75, 0.5)), s: 1 - 0.2 * maju01(t, 16.75, 0.5) }} w={380} h={700} asal="50% 100%">
          <div style={{ clipPath: `inset(0 -40px ${100 * sedot}% -40px)`, transform: `translateY(${700 * sedot * 0.98}px) scaleX(${1 - 0.35 * sedot})` }}><Gulungan panjang={700} geser={-0} /></div>
        </Benda>
      ) : null}
      {PEMBELI.map((_, i) => {
        const d = LEDAK + 0.08 + (i % 5) * 0.022;
        if (t < d) return null;
        const q = kisi(i);
        const p = lintasan(t, [[d, { x: 365, y: 800, s: 0.1, r: (random(`r${i}`) - 0.5) * 260 }], [d + 0.55, { ...q, r: 0 }, 60]]);
        const denyut = 0.08 * Math.sin(maju01(t, 21.0 + (i % 6) * 0.07, 0.3, lurus) * Math.PI);
        // sesudah dicek, labelnya mengecil dan menempel di dus (digambar oleh `Isi`)
        const tempel = maju01(t, 24.72, 0.4, halus);
        return tempel < 1 ? <Benda key={i} z={5} p={{ ...p, s: p.s * (1 + denyut) }} w={290} h={205}><LabelAlamat i={i} nama={maju01(t, 19.62 + i * 0.02, 0.2)} hp={maju01(t, 20.1 + i * 0.03, 0.25)} kec={taruh(t, 21.0 + i * 0.055, 0.25)} cek={0} /></Benda> : null;
      })}
      <Benda z={6} p={{ x: 90, y: 1392, s: taruh(t, 22.25, 0.35) * (1 - maju01(t, 23.3, 0.25, cepat)) }} w={840} h={106}><Plakat w={840} h={106} ukuran={54} navy>12 alamat, jadi 12 paket</Plakat></Benda>
    </>
  );
};

// ───────────────────────── Caranya: cek, bagi barang, pilih kurir sekali ─────────────────────────

const Isi: React.FC<{ t: number }> = ({ t }) => {
  if (t < 23.3 || t > 30.2) return null;
  const intip = maju01(t, 23.4, 0.4) * (1 - maju01(t, 26.55, 0.3, cepat));
  const tempel = maju01(t, 24.6, 0.4, halus);
  const kecil = maju01(t, 29.0, 0.6, halus);
  const kolom = Math.floor(((t - 23.6) / 1.0) * 4);
  return (
    <>
      <Benda z={1} p={{ x: 335, y: 1990 - 635 * intip, s: 1.35 }} w={260} h={340} asal="0 0"><SariPanggung t={t} p={{ x: 0, y: 0 }} raut={t > 26 ? "senang" : "biasa"} lirik={Math.sin(t * 7)} lirikY={-1.3} /></Benda>
      {PEMBELI.map((_, i) => {
        const q = kisi(i);
        const r = rak(i);
        const jatuh = maju01(t, 25.15 + i * 0.06, 0.32, cepat);
        const s = q.s + (r.s - q.s) * kecil;
        return (
          <Benda key={i} z={4 + Math.floor(i / 3)} p={{ x: q.x + (r.x - q.x) * kecil, y: q.y + (r.y - q.y) * kecil, s }} w={290} h={205} asal="0 0">
            {tempel > 0 ? <div style={{ transform: `scale(${tempel})` }}><Dus i={i} barang={jatuh} tutup={maju01(t, 26.4 + i * 0.03, 0.25)} label={tempel} kurir={taruh(t, 27.7 + i * 0.045, 0.28)} /></div> : null}
            {tempel < 1 ? <div style={{ position: "absolute", left: 14 * tempel, top: 62 * tempel, transform: `scale(${1 - 0.38 * tempel})`, transformOrigin: "0 0" }}><LabelAlamat i={i} cek={Math.floor(i / 3) <= kolom ? taruh(t, 23.6 + Math.floor(i / 3) * 0.25, 0.2) : 0} /></div> : null}
          </Benda>
        );
      })}
      <Benda z={9} p={{ x: 90, y: 1392 + 700 * (1 - maju01(t, 26.75, 0.35)) + 800 * maju01(t, 28.7, 0.3, cepat) }} w={840} h={106}>
        <div style={{ width: 840, height: 106, borderRadius: 16, boxSizing: "border-box", padding: "0 30px", display: "flex", alignItems: "center", gap: 24, backgroundColor: t > 27.6 ? warna.stabilo : warna.kertas, color: warna.tinta, boxShadow: "0 22px 36px -16px rgba(8,6,40,0.85)" }}>
          <IkonTruk s={74} /><span style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 52, whiteSpace: "nowrap" }}>Kurir: Reguler</span><span style={{ ...gayaBadan, fontWeight: 600, marginLeft: "auto", fontSize: 40, whiteSpace: "nowrap" }}>12 paket</span>
        </div>
      </Benda>
      <Benda z={10} p={{ x: 480, y: 1448 }} w={1} h={1}><TitikKlik t={t} klik={27.6} /></Benda>
    </>
  );
};

// ───────────────────────── Hasil: dua belas tagihan, sekali bayar; lalu semua berangkat ─────────────────────────

const KELUAR = (i: number) => 30.25 + i * 0.135;
const Tagihan: React.FC<{ i: number }> = ({ i }) => (
  <Kertas style={{ width: 420, height: 300, boxSizing: "border-box", padding: "26px 34px" }}>
    <div style={{ ...gayaJudul, fontSize: 54, lineHeight: 1.1, color: warna.navy }}>Tagihan</div>
    <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 42, marginTop: 12, color: warna.tinta }}>{PEMBELI[i].nama}</div>
    <div style={{ display: "grid", gap: 16, marginTop: 24 }}>{[250, 320].map((w) => <div key={w} style={{ width: w, height: 16, borderRadius: 8, backgroundColor: warna.mailerTua }} />)}</div>
  </Kertas>
);

const Hasil: React.FC<{ t: number }> = ({ t }) => {
  if (t < 28.9) return null;
  const m = maju01(t, 29.15, 0.45);
  const ganti = maju01(t, 34.85, 0.4, halus);
  const rapi = maju01(t, 32.75, 0.4, halus);
  const keluar = PEMBELI.filter((_, i) => t > KELUAR(i) + 0.3).length;
  const tuju = maju01(t, 35.1, 0.55);
  const jalan = maju01(t, 37.75, 1.3, cepat);
  const mobilX = 230 + 1000 * (1 - tuju) + 1100 * jalan;
  const naik = (i: number) => 35.75 + i * 0.13;
  const penuh = Math.max(0, ...PEMBELI.map((_, i) => (t > naik(i) + 0.4 ? 1 - (t - naik(i) - 0.4) / 0.2 : 0)));
  return (
    <>
      <div style={{ position: "absolute", inset: 0, transform: `translateX(${1200 * (1 - m) - 1200 * maju01(t, 37.6, 0.4, cepat)}px)` }}><PapanRak /></div>
      <SariPanggung t={t} p={{ x: 30 + 330 * ganti, y: 780 + 900 * (1 - m), s: 1.2 }} raut={t > 30.5 ? "senang" : "biasa"} lirik={t < 34.8 ? 1 : jalan > 0 ? 1 : 0} lirikY={t < 32.6 ? 0.6 : 0} />
      <Benda p={{ x: 730 + 500 * (1 - maju01(t, 32.6, 0.4)) + 600 * ganti, y: 860 + (t > 34.1 ? -Math.abs(Math.sin((t - 34.1) * 8)) * 16 * (1 - ganti) : 0), s: 1.15 }} w={220} h={250} asal="0 0"><Orang warnaKain="olive" baju="krem" badan={200} /></Benda>
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${900 * (1 - m)}px)` }}><Meja /></div>
      {t > 30.15 ? PEMBELI.map((_, i) => {
        const d = KELUAR(i);
        if (t < d || ganti >= 1) return null;
        const q = rak(i);
        const acak = (random(`g${i}`) - 0.5) * 16 * (1 - rapi);
        const p = lintasan(t, [[d, { x: q.x - 140, y: q.y - 60, s: 0.2 }], [d + 0.34, { x: 300 + (random(`x${i}`) - 0.5) * 90 * (1 - rapi) + i * 2 * rapi, y: 905 - i * 7, s: 1, r: acak }, 40]]);
        return <Benda key={i} z={4} p={{ ...p, x: p.x - 1300 * ganti }} w={420} h={300}><Tagihan i={i} /></Benda>;
      }) : null}
      {t > 34.0 && ganti < 1 ? <Benda z={5} p={{ x: 322 - 1300 * ganti, y: 990 }} w={420} h={120}><div style={{ textAlign: "center" }}><Stempel mulai={detik(34.1)} ukuran={104}>Lunas</Stempel></div></Benda> : null}
      {t > 30.2 && ganti < 1 ? <Benda z={5} p={{ x: 210, y: 1270 + 700 * ganti, s: taruh(t, 30.3, 0.35) }} w={600} h={140}><Plakat w={600} h={140} ukuran={72}>{t < 34.05 ? `${keluar} tagihan` : "Bayar sekali"}</Plakat></Benda> : null}
      {/* ajakan: dua belas dus melompat ke mobil, lalu berangkat */}
      {PEMBELI.map((_, i) => {
        if (t < 29.6) return null;
        const q = rak(i);
        const d = naik(i);
        const p = lintasan(t, [[d, q], [d + 0.42, { x: 380, y: 1240, s: 0.3 }, 120]]);
        return t < d + 0.42 ? <Benda key={i} z={t > d ? 6 : 2} p={p} w={290} h={205} asal="0 0"><Dus i={i} label={1} tutup={1} kurir={1} /></Benda> : null;
      })}
      {t > 35.0 ? <Benda z={7} p={{ x: mobilX, y: 1160 + 8 * penuh, s: 1.05 }} w={560} h={320} asal="50% 100%"><MobilKurir putar={(tuju * -1000 + jalan * 1100) * 1.4} /></Benda> : null}
      <Benda z={5} p={{ x: 750 + 500 * (1 - maju01(t, 38.3, 0.45)), y: 912 }} w={190} h={220}><CangkirTeh t={t} /></Benda>
      <Benda z={8} p={lintasan(t, [[34.9, { x: 60, y: 1500, r: 20, o: 0 }], [35.0, { x: 60, y: 1500, r: 20 }], [38.6, { x: 130, y: 1500, r: 20 }], [39.2, { x: 330, y: 1190, r: 84 }, 60]])} w={70} h={230}><div style={{ opacity: maju01(t, 38.5, 0.1) }}><Pulpen /></div></Benda>
    </>
  );
};

const Panggung: React.FC<{ t: number }> = ({ t }) => {
  const mundur = maju01(t, 38.7, 1.6, halus);
  const getar = sentakan(t, 1.5, 8) + sentakan(t, 13.75, 10) + sentakan(t, LEDAK + 0.1, 20) + sentakan(t, 34.2, 14) + sentakan(t, 27.75, 7);
  return (
    <AbsoluteFill style={{ transform: `translateY(${getar}px) scale(${1 - 0.04 * mundur})`, transformOrigin: "510px 1180px" }}>
      <Hook t={t} />
      <Awalnya t={t} />
      <Masalah t={t} />
      {t < 23.4 ? <Kejutan t={t} /> : null}
      <Hasil t={t} />
      <Isi t={t} />
    </AbsoluteFill>
  );
};

const EFEK: EfekSuara[] = [
  ["kertas", 0.3, 0.45], ["kertas", 0.8, 0.4, 0.85], ["jatuh", 1.5, 0.34], ["sedot", 2.75, 0.16],
  ["bip", 3.5, 0.4], ...PEMBELI.map((_, i) => ["ketuk", 5.6 + i * 0.055, 0.2, 0.9 + i * 0.04] as EfekSuara), ["sedot", 7.85, 0.16],
  ["kertas", 8.8, 0.3], ["kertas", 9.85, 0.3, 1.1], ["kertas", 10.95, 0.3, 1.2], ...TULIS.map((d, i) => ["ketuk", d + 0.3, 0.36, 0.95 + i * 0.07] as EfekSuara), ["salah", 13.75, 0.34], ["sedot", 14.9, 0.16],
  ["kertas", 15.95, 0.34], ["sedot", 17.3, 0.5, 0.7], ["cap", LEDAK + 0.08, 0.6], ["kertas", LEDAK + 0.15, 0.5], ...[19.7, 20.15].map((d, i) => ["saklar", d, 0.3, 1 + i * 0.12] as EfekSuara), ...Array.from({ length: 6 }, (_, i) => ["ketuk", 21.05 + i * 0.11, 0.24, 1 + i * 0.06] as EfekSuara), ["bip", 22.3, 0.3, 1.1],
  ...[0, 1, 2, 3].map((i) => ["ketuk", 23.65 + i * 0.25, 0.28, 1 + i * 0.08] as EfekSuara), ...Array.from({ length: 6 }, (_, i) => ["jatuh", 25.45 + i * 0.12, 0.2, 1.1 + i * 0.05] as EfekSuara), ["saklar", 27.6, 0.44], ...Array.from({ length: 6 }, (_, i) => ["ketuk", 27.75 + i * 0.09, 0.22, 1.1 + i * 0.06] as EfekSuara),
  ["sedot", 29.05, 0.18], ...PEMBELI.map((_, i) => ["kertas", KELUAR(i) + 0.1, 0.26, 0.9 + i * 0.03] as EfekSuara), ["cap", 34.18, 0.6], ["sedot", 34.9, 0.16],
  ...Array.from({ length: 12 }, (_, i) => ["jatuh", 36.1 + i * 0.13, 0.17, 1.1 + (i % 4) * 0.06] as EfekSuara), ["langkah", 37.75, 0.3, 0.8], ["ketuk", 39.2, 0.3],
];

export const DuaBelasAlamatSatuSatu: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Latar varian="navy">
      <Panggung t={t} />
      <Judul t={t} dari={-1} sampai={2.75} baris={["12 alamat,", "disalin satu-satu?"]} stabilo="satu-satu?" ukuran={98} />
      <Judul t={t} dari={3.15} sampai={7.85} baris={["Butik Aisyah:", "12 pembeli"]} ukuran={108} />
      <Judul t={t} dari={8.2} sampai={12.0} baris={["Sari salin", "semuanya"]} ukuran={108} />
      <Judul t={t} dari={12.1} sampai={14.85} baris={["Baru 5, sudah", "ada yang tertukar"]} stabilo="tertukar" ukuran={100} />
      <Judul t={t} dari={15.4} sampai={19.4} baris={["Di Kelolify,", "ditempel sekaligus"]} stabilo="sekaligus" ukuran={92} />
      <Judul t={t} dari={19.6} sampai={23.3} baris={["Alamatnya", "langsung terbaca"]} ukuran={106} />
      <Judul t={t} dari={23.5} sampai={26.6} baris={["Bagi barangnya", "ke tiap paket"]} ukuran={106} />
      <Judul t={t} dari={26.75} sampai={28.95} baris={["Kurirnya", "pilih sekali"]} stabilo="sekali" ukuran={110} />
      <Judul t={t} dari={29.2} sampai={34.9} baris={["12 tagihan,", "bayar sekali"]} stabilo="sekali" ukuran={110} />
      <Judul t={t} dari={35.2} sampai={A.akhir + 1} baris={["Sekali kirim,", "berapa alamat?"]} stabilo="berapa" ukuran={108} />
      <BarisAjakan t={t} pada={38.6} />
      <Audio src={staticFile("suara/konten/R25-dua-belas-alamat-satu-satu-narasi-laras.mp3")} />
      <DaftarEfek daftar={EFEK} />
      <SisipOutro setelah={DURASI_ISI} />
    </Latar>
  );
};
