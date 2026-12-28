/**
 * R16 · Tunggu lengkap atau kirim dulu — naskah: `naskah/R16-tunggu-lengkap-atau-kirim-dulu.md`. Episode 16 serial "Sehari Jadi Admin PO".
 * Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: dua dus kecil berongkir sendiri-sendiri bertabrakan di
 * tengah meja dan jadi satu dus, dan dua label ongkirnya ikut melebur jadi satu.
 */
import { memo } from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { detik, FPS, gayaJudul, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { durasiDenganOutro, Latar, LayarHP, SisipOutro } from "../komponen";
import { bahan, Benda, Hijab, Kardus, lintasan, maju01, MesinJahit, MobilKurir, Orang, taruh, TitikKlik, type WarnaKain } from "../komponen/analogi";
import { Centang, Gamis, Plakat } from "./reels/benda";
import { BarisAjakan, cepat, ChatBesar, DaftarEfek, type EfekSuara, halus, Judul, KepalaToko, Meja, rp, SariPanggung, sentakan, TombolHP } from "./reels/bersama";

/** Awal adegan dari waktu kata `R16-tunggu-lengkap-atau-kirim-dulu-narasi-laras.mp3` (39,63 dtk). */
const A = { masalah: 2.45, puncak: 9.45, ongkir: 12.45, cara: 16.0, kejutan: 27.3, ajakan: 33.7, akhir: 40.0 } as const;
const DURASI_ISI = detik(A.akhir);
export const DURASI_TUNGGU_LENGKAP = durasiDenganOutro(DURASI_ISI);
const ONGKIR = 18_000;

// ───────────────────────── Benda episode ini ─────────────────────────

/** Label ongkir di muka dus, 340 × 170. */
const LabelOngkir = memo<{ sorot?: boolean }>(({ sorot }) => (
  <div style={{ width: 340, height: 170, boxSizing: "border-box", borderRadius: 6, backgroundColor: sorot ? warna.stabilo : warna.kertas, padding: "16px 20px", textAlign: "center", boxShadow: "0 6px 14px rgba(8,6,40,0.35)" }}>
    <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 46, lineHeight: 1.1 }}>Ongkir</div>
    <div style={{ ...gayaJudul, fontSize: 61, lineHeight: 1.2, whiteSpace: "nowrap", color: sorot ? warna.tinta : warna.navy }}>{rp(ONGKIR)}</div>
  </div>
));
LabelOngkir.displayName = "LabelOngkir";

const Dus: React.FC<{ buka?: number; label?: number; children?: React.ReactNode }> = ({ buka = 0, label = 1, children }) => (
  <Kardus buka={buka} isi="" judul="" muka={label > 0 ? <div style={{ position: "absolute", left: 50, top: 148, transform: `scale(${1.8 - 0.8 * label})`, opacity: Math.min(1, label * 2) }}><LabelOngkir /></div> : null}>{children}</Kardus>
);

const Khimar: React.FC<{ s: number }> = ({ s }) => <div style={{ transform: `scale(${s})`, transformOrigin: "0 0" }}><Hijab warnaKain="mocca" /></div>;

/** Gulungan lakban yang dipegang Sari, 190 × 190, dengan ujung lakban menjuntai. */
const Lakban = memo(() => (
  <svg width="190" height="190" viewBox="0 0 190 190" style={{ display: "block", overflow: "visible" }} aria-hidden>
    <path d="M160 110 L214 168 L182 196 L120 160 Z" fill={bahan.lakbanTerang} />
    <circle cx="95" cy="95" r="74" fill="none" stroke={bahan.lakban} strokeWidth="38" /><circle cx="95" cy="95" r="84" fill="none" stroke={bahan.lakbanTerang} strokeWidth="6" />
    <circle cx="95" cy="95" r="54" fill="none" stroke={bahan.kardusTerang} strokeWidth="8" />
    <ellipse cx="22" cy="104" rx="30" ry="22" fill={bahan.kulit} /><ellipse cx="26" cy="136" rx="28" ry="18" fill={bahan.kulit} />
  </svg>
));
Lakban.displayName = "Lakban";

// ───────────────────────── Hook: dus terbuka, tuniknya belum ada ─────────────────────────

const Hook: React.FC<{ t: number }> = ({ t }) => {
  if (t > 3) return null;
  const pergi = maju01(t, 2.35, 0.4, cepat);
  const ragu = Math.sin(t * 4.2);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${-1250 * pergi}px)` }}>
      <SariPanggung t={t} p={{ x: 60, y: 560, s: 1.65 }} raut="lelah" lirik={0.6 + 0.4 * ragu} lirikY={0.8} miring={ragu * 5} />
      <Meja />
      <Benda z={2} p={{ x: 440, y: 800, s: 1.12 }} w={440} h={360} asal="0 0">
        <Kardus buka={0.9 + 0.1 * ragu} isi="" judul="">
          <div style={{ position: "absolute", left: 70, top: -108 }}><Gamis w={170} /></div>
          <div style={{ position: "absolute", left: 236, top: -20 }}><Khimar s={0.95} /></div>
        </Kardus>
      </Benda>
      <Benda z={3} p={{ x: 505, y: 1040 }} w={410} h={110}><Plakat w={410} ukuran={50}>Baru 2 dari 3</Plakat></Benda>
      <Benda z={4} p={{ x: 190 + 26 * ragu, y: 1040 - 20 * ragu, r: ragu * 14 }} w={190} h={190}><Lakban /></Benda>
    </div>
  );
};

// ───────────────────────── Masalah: tiga PO, dua sudah datang ─────────────────────────

const KOLOM = [60, 366, 672];
const Tiga: React.FC<{ t: number }> = ({ t }) => {
  if (t < 2.4 || t > 10) return null;
  const pergi = maju01(t, 9.3, 0.4, cepat);
  const masuk = maju01(t, 2.6, 0.4);
  const jatuhG = maju01(t, 5.2, 0.42, cepat);
  const jatuhK = maju01(t, 6.35, 0.42, cepat);
  const jahit = maju01(t, 7.5, 0.4, halus);
  const kartu = (nama: string, i: number, status: string, pada: number, sudah: boolean) => {
    const s = taruh(t, pada, 0.3);
    return (
      <Benda key={nama} z={4} p={{ x: KOLOM[i], y: 1140, s: taruh(t, 3.65 + i * 0.16, 0.3) }} w={288} h={250}>
        <div style={{ width: 288, height: 250, borderRadius: 16, backgroundColor: warna.kertas, textAlign: "center", boxShadow: "0 22px 36px -16px rgba(8,6,40,0.85)", overflow: "hidden" }}>
          <div style={{ ...gayaJudul, fontSize: 45, lineHeight: "118px", whiteSpace: "nowrap" }}>{nama}</div>
          <div style={{ ...gayaSemiPadat, fontWeight: 700, height: 132, display: "flex", alignItems: "center", justifyContent: "center", gap: 12, fontSize: sudah ? 48 : 44, backgroundColor: s > 0 ? (sudah ? warna.navyLembut : warna.stabilo) : warna.mailer, color: s > 0 ? (sudah ? warna.navy : warna.tinta) : tintaPudar(0.6) }}><span style={{ transform: `scale(${s > 0 ? s : 1})` }}>{s > 0 ? status : "PO jalan"}</span></div>
        </div>
      </Benda>
    );
  };
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${1200 * (1 - masuk) - 1200 * pergi}px)` }}>
      <Meja />
      <div style={{ position: "absolute", left: 40, width: 940, top: 640, height: 14, borderRadius: 7, backgroundColor: bahan.logam, opacity: masuk }} />
      {jatuhG > 0 ? <Benda z={2} p={{ x: KOLOM[0] - 16, y: 636 - 220 * (1 - jatuhG), o: Math.min(1, jatuhG * 4), r: 7 * Math.sin((t - 5.6) * 9) * Math.exp(-Math.max(0, t - 5.6) * 2.2) }} w={320} h={363} asal="50% 0"><Gamis w={320} /></Benda> : null}
      {jatuhK > 0 ? <Benda z={2} p={{ x: KOLOM[1] + 18, y: 928 - 420 * (1 - jatuhK), o: Math.min(1, jatuhK * 4) }} w={285} h={224}><Khimar s={1.6} /></Benda> : null}
      <Benda z={2} p={{ x: KOLOM[2] - 40, y: 850 + 60 * (1 - jahit), s: 0.7 + 0.04 * jahit, o: 0.45 + 0.55 * jahit }} w={460} h={380} asal="0 0"><MesinJahit putar={jahit ? t * 620 : 0} jarum={jahit ? Math.abs(Math.sin(t * 24)) : 0} geserKain={(t * 40) % 40} warnaKain="sage" /></Benda>
      {kartu("PO Gamis", 0, "Datang", 5.65, true)}
      {kartu("PO Khimar", 1, "Datang", 6.85, true)}
      {kartu("PO Tunik", 2, "Dijahit", 8.3, false)}
    </div>
  );
};

// ───────────────────────── Puncak: ditanya terus, atau bayar ongkir berkali-kali ─────────────────────────

const TANYA = [["Paketku kapan dikirim, Kak?", 9.75], ["Kak, masih lama?", 10.45], ["Sudah lengkap belum?", 11.0], ["Kak?", 11.45], ["Kakkk", 11.75]] as const;
const LEMPAR = [12.9, 13.45, 14.0];
const Dilema: React.FC<{ t: number }> = ({ t }) => {
  if (t < 9.3 || t > 16.6) return null;
  const chat = 1 - maju01(t, 12.35, 0.35, cepat);
  const pergi = maju01(t, 15.85, 0.45, cepat);
  const total = taruh(t, 14.6, 0.35);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateY(${1500 * pergi}px)` }}>
      <SariPanggung t={t} p={{ x: 330, y: 820 + 900 * (1 - maju01(t, 9.5, 0.4)) - 250 * maju01(t, 12.4, 0.45, halus), s: 1.6 }} raut="lelah" lirik={-0.8} lirikY={-0.8} tepuk={maju01(t, 11.3, 0.4) - maju01(t, 12.2, 0.35)} />
      <Meja />
      {TANYA.map(([s, d], i) => {
        const p = taruh(t, d, 0.3);
        return p > 0 && chat > 0 ? <Benda key={s} z={3 + i} p={{ x: [60, 250, 90, 640, 560][i] + (i % 2 ? 1 : -1) * 1100 * (1 - chat), y: [540, 700, 1150, 860, 1310][i], s: p, r: [-1.5, 2, -2, 3, -3][i] }} w={[850, 620, 740, 300, 380][i]} h={130} asal="10% 100%"><ChatBesar pesan={s} w={[850, 620, 740, 300, 380][i]} ukuran={57} /></Benda> : null;
      })}
      {LEMPAR.map((d, i) => {
        if (t < d - 0.35) return null;
        const p = lintasan(t, [[d - 0.35, { x: -520, y: 500, r: -30 }], [d, { x: [40, 340, 640][i], y: [890, 890, 890][i], r: 0 }, 120]]);
        return <Benda key={d} z={4} p={{ ...p, s: 0.72 }} w={440} h={360} asal="0 0"><Dus label={maju01(t, d + 0.1, 0.2)} /></Benda>;
      })}
      {total > 0 ? <Benda z={6} p={{ x: 130, y: 1230, s: total }} w={760} h={200}><Plakat w={760} h={200} ukuran={70} merah><span style={gayaJudul}>3 × ongkir = {rp(ONGKIR * 3)}</span></Plakat></Benda> : null}
    </div>
  );
};

// ───────────────────────── Caranya: HP Butik Aisyah ─────────────────────────

const CENTANG = [23.05, 23.55] as const;
const KIRIM = 26.45;
const BarisBarang: React.FC<{ nama: string; ket: string; centang?: number; abu?: boolean; kain: WarnaKain; jenis: "gamis" | "khimar" }> = ({ nama, ket, centang, abu, kain: k, jenis }) => (
  <div style={{ height: 164, marginTop: 14, borderRadius: 14, backgroundColor: warna.kertas, display: "flex", alignItems: "center", gap: 20, padding: "0 22px", opacity: abu ? 0.72 : 1, boxSizing: "border-box" }}>
    <div style={{ width: 110, height: 124, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{jenis === "gamis" ? <Gamis w={106} warnaKain={k} /> : <div style={{ width: 110, height: 86 }}><div style={{ transform: "scale(0.73)", transformOrigin: "0 0" }}><Hijab warnaKain={k} /></div></div>}</div>
    <div style={{ flex: 1, ...gayaSemiPadat, fontWeight: 700, fontSize: 44, lineHeight: 1.2, whiteSpace: "nowrap" }}>{nama}<div style={{ fontSize: 36, color: tintaPudar(0.7) }}>{ket}</div></div>
    {centang === undefined ? null : <div style={{ width: 72, height: 72, borderRadius: 12, border: `5px solid ${warna.navy}`, boxSizing: "border-box", backgroundColor: centang > 0.5 ? warna.navy : warna.kertas, flexShrink: 0 }}><svg viewBox="0 0 62 62" width="62" height="62" aria-hidden><path d="M14 32 L27 45 L49 18" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - centang} stroke={warna.kertas} strokeWidth="9" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg></div>}
  </div>
);
const LayarAisyah: React.FC<{ t: number }> = ({ t }) => {
  const siap = maju01(t, 17.2, 0.35);
  const belum = maju01(t, 17.55, 0.35);
  const kini = maju01(t, 21.6, 0.3);
  const kepala = (s: string, sorot: boolean) => <div style={{ ...gayaJudul, display: "inline-block", fontSize: 50, padding: "4px 14px", marginLeft: -4, backgroundColor: sorot ? warna.stabilo : "transparent" }}>{s}</div>;
  return (
    <div style={{ position: "absolute", inset: "70px 0 0 0", backgroundColor: warna.mailer }}>
      <KepalaToko judul="Pesanan Butik Aisyah" />
      <div style={{ padding: "26px 26px" }}>
        <div style={{ opacity: siap, transform: `translateY(${(1 - siap) * 40}px)` }}>
          {kepala("Sudah Ready", t > 18.9 && t < 20.2)}
          <BarisBarang nama="Gamis Nayra" ket="PO Nayra · Lunas" jenis="gamis" kain="dusty" centang={kini > 0 ? maju01(t, CENTANG[0], 0.2) : undefined} />
          <BarisBarang nama="Khimar Adiba" ket="PO Adiba · Lunas" jenis="khimar" kain="mocca" centang={kini > 0 ? maju01(t, CENTANG[1], 0.2) : undefined} />
        </div>
        <div style={{ marginTop: 28, opacity: belum, transform: `translateY(${(1 - belum) * 40}px)` }}>
          {kepala("Belum Ready", t > 20.25 && t < 21.5)}
          <BarisBarang nama="Tunik Mela" ket="Masih dijahit" jenis="gamis" kain="sage" abu />
        </div>
        <TombolHP aktif={t > CENTANG[1]} tinggi={126} style={{ marginTop: 34, fontSize: 54, opacity: kini, transform: `scale(${1 - 0.05 * Math.max(0, 1 - Math.abs(t - KIRIM) / 0.12)})` }}>Request Kirim</TombolHP>
      </div>
      {CENTANG.map((c, i) => <div key={c} style={{ position: "absolute", left: 560, top: 285 + i * 178 }}><TitikKlik t={t} klik={c} /></div>)}
      <div style={{ position: "absolute", left: 560, top: 880 }}><TitikKlik t={t} klik={KIRIM} /></div>
    </div>
  );
};
const HpAisyah: React.FC<{ t: number }> = ({ t }) => {
  if (t < 15.9 || t > 28) return null;
  const p = lintasan(t, [[16.05, { x: 420, y: 2000, s: 0.86, r: 5 }], [16.7, { x: 390, y: 520, s: 0.86 }], [21.3, { x: 390, y: 520, s: 0.86 }], [21.9, { x: 210, y: 500, s: 0.96 }], [27.05, { x: 210, y: 500, s: 0.96 }], [27.55, { x: 210, y: 2100, s: 0.96, r: -5 }]]);
  const orang = 800 * (1 - maju01(t, 16.4, 0.45) + maju01(t, 21.25, 0.45, cepat));
  return (
    <>
      <Benda p={{ x: 44 - orang, y: 770, s: 1.45 }} w={220} h={250} asal="0 0"><Orang warnaKain="olive" baju="krem" badan={300} /></Benda>
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${1000 * (1 - maju01(t, 16.0, 0.4))}px)` }}><Meja /></div>
      <Benda z={5} p={{ x: 40 - orang, y: 1200 }} w={330} h={96}><Plakat w={330} h={96} ukuran={46}>Butik Aisyah</Plakat></Benda>
      <Benda z={6} p={p} w={660} h={1360} asal="0 0"><LayarHP jam="10.05" latarLayar={warna.mailer}><LayarAisyah t={t} /></LayarHP></Benda>
    </>
  );
};

// ───────────────────────── Kejutan: dua dus jadi satu ─────────────────────────

const TABRAK = 29.15;
const LEBUR = 30.75;
const Satu: React.FC<{ t: number }> = ({ t }) => {
  if (t < 27.2 || t > 34.5) return null;
  const u = maju01(t, TABRAK - 0.32, 0.32, cepat);
  const mundur = maju01(t, TABRAK - 0.75, 0.42, halus) * (1 - u);
  const jadi = t >= TABRAK;
  const gembung = jadi ? 1 + 0.16 * Math.exp(-(t - TABRAK) * 5) * Math.cos((t - TABRAK) * 18) : 1;
  const lebur = maju01(t, LEBUR - 0.3, 0.3, cepat);
  const tunik = maju01(t, 31.6, 0.5);
  const geser = -118 * maju01(t, 31.5, 0.5, halus);
  const pergi = maju01(t, 33.55, 0.4, cepat);
  const masuk = [maju01(t, 27.55, 0.4), maju01(t, 28.05, 0.4)];
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${-1200 * pergi}px)` }}>
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${900 * (1 - maju01(t, 27.3, 0.35))}px)` }}><Meja /></div>
      {!jadi ? [0, 1].map((i) => {
        const k = i ? 1 : -1;
        return (
          <Benda key={i} z={3} p={{ x: 510 + k * (240 + 50 * mundur - 170 * u) - 198 + k * 900 * (1 - masuk[i]), y: 860, s: 0.9, r: -k * 7 * u }} w={440} h={360} asal="0 0">
            <Dus buka={1}>{i ? <div style={{ position: "absolute", left: 90, top: -56 }}><Khimar s={1.7} /></div> : <div style={{ position: "absolute", left: 105, top: -170 }}><Gamis w={230} /></div>}</Dus>
          </Benda>
        );
      }) : (
        <Benda z={3} p={{ x: 510 - 220 + geser, y: 772, s: 1.35 * gembung }} w={440} h={360} asal="50% 100%">
          <Kardus buka={1 - maju01(t, 29.75, 0.4)} isi="" judul="" muka={
            <>
              {lebur < 1 ? [-1, 1].map((k) => <div key={k} style={{ position: "absolute", left: 50 + k * 112 * (1 - lebur), top: 158, transform: `scale(0.62) rotate(${k * 6 * (1 - lebur)}deg)` }}><LabelOngkir /></div>)
                : <div style={{ position: "absolute", left: 50, top: 146, transform: `scale(${0.95 + 0.25 * Math.exp(-(t - LEBUR) * 6)})` }}><LabelOngkir sorot /></div>}
            </>
          }>
            {t < 29.95 ? <><div style={{ position: "absolute", left: 50, top: -100 + 130 * maju01(t, 29.5, 0.35) }}><Gamis w={170} /></div><div style={{ position: "absolute", left: 220, top: -30 + 90 * maju01(t, 29.5, 0.35) }}><Khimar s={1.05} /></div></> : null}
          </Kardus>
        </Benda>
      )}
      {jadi && t < TABRAK + 0.5 ? Array.from({ length: 12 }, (_, i) => {
        const q = (t - TABRAK) / 0.5; const a = (i / 12) * Math.PI * 2;
        return <div key={i} style={{ position: "absolute", left: 505 + Math.cos(a) * (240 + 260 * q), top: 950 + Math.sin(a) * (200 + 220 * q), width: 14, height: 60 * (1 - q), backgroundColor: warna.stabilo, borderRadius: 7, transform: `rotate(${(a * 180) / Math.PI + 90}deg)` }} />;
      }) : null}
      <Benda z={5} p={{ x: 70, y: 1310, s: taruh(t, 29.55, 0.3) }} w={410} h={130}><Plakat w={410} h={130} ukuran={66}><span style={gayaJudul}>1 paket</span></Plakat></Benda>
      <Benda z={5} p={{ x: 510, y: 1310, s: taruh(t, 30.95, 0.3) }} w={410} h={130}><Plakat w={410} h={130} ukuran={66}><span style={gayaJudul}>1 ongkir</span></Plakat></Benda>
      {tunik > 0 ? <Benda z={2} p={{ x: 700 + 600 * (1 - tunik), y: 520, r: 5 * Math.sin(t * 3) }} w={250} h={284} asal="50% 0"><Gamis w={250} warnaKain="sage" /></Benda> : null}
      {tunik > 0 ? <Benda z={6} p={{ x: 610, y: 770, s: taruh(t, 31.95, 0.3), r: -3 }} w={350} h={100}><Plakat w={350} h={100} ukuran={46}>Tunik menyusul</Plakat></Benda> : null}
    </div>
  );
};

// ───────────────────────── Ajakan: dus berangkat ─────────────────────────

const Berangkat: React.FC<{ t: number }> = ({ t }) => {
  if (t < 33.6) return null;
  const datang = maju01(t, 34.5, 0.7);
  const jalan = maju01(t, 36.7, 1.3, cepat);
  const naik = lintasan(t, [[33.7, { x: 1300, y: 770, s: 0.95 }], [34.15, { x: 540, y: 770, s: 0.95 }], [35.6, { x: 540, y: 770, s: 0.95 }], [36.3, { x: 150, y: 1160, s: 0.3 }, 260]]);
  const x = 60 - 900 * (1 - datang) + 1300 * jalan;
  return (
    <>
      <SariPanggung t={t} p={{ x: 60 - 700 * (1 - maju01(t, 33.7, 0.45)), y: 600, s: 1.55 }} raut="senang" lirik={t < 36.4 ? 0.8 : 1} lirikY={0.5} />
      <Meja />
      <Benda z={5} p={{ x, y: 1130 + (jalan > 0 ? Math.sin(t * 40) * 2 : 0), s: 1.08 }} w={560} h={320} asal="0 0"><MobilKurir putar={x} /></Benda>
      {t < 36.35 ? <Benda z={6} p={naik} w={440} h={360} asal="0 0"><Dus /></Benda> : null}
      <Benda z={3} p={{ x: 560, y: 960, s: taruh(t, 37.0, 0.35) }} w={390} h={130}><Plakat w={390} h={130} ukuran={54}><Centang s={70} />Terkirim</Plakat></Benda>
    </>
  );
};

const Panggung: React.FC<{ t: number }> = ({ t }) => {
  const mundur = maju01(t, 34.6, 1.6, halus);
  const getar = sentakan(t, 5.62, 7) + sentakan(t, 6.77, 6) + LEMPAR.reduce((n, d) => n + sentakan(t, d, 9), 0) + sentakan(t, TABRAK, 22) + sentakan(t, LEBUR, 9);
  return (
    <AbsoluteFill style={{ transform: `translateY(${getar}px) scale(${1 - 0.08 * mundur})`, transformOrigin: "510px 1180px" }}>
      <Hook t={t} />
      <Tiga t={t} />
      <Dilema t={t} />
      <HpAisyah t={t} />
      <Satu t={t} />
      <Berangkat t={t} />
    </AbsoluteFill>
  );
};

const EFEK: EfekSuara[] = [
  ["cap", 0.05, 0.3], ["kertas", 0.9, 0.2, 0.8], ["sedot", 2.4, 0.16], ["ketuk", 3.65, 0.26], ["ketuk", 3.81, 0.26, 1.1], ["ketuk", 3.97, 0.26, 1.2], ["jatuh", 5.6, 0.36, 1.1], ["cap", 5.7, 0.28], ["jatuh", 6.75, 0.36, 1.2], ["cap", 6.9, 0.28],
  ...Array.from({ length: 7 }, (_, i) => ["ketuk", 7.6 + i * 0.2, 0.14, 1.5] as EfekSuara), ["cap", 8.35, 0.26],
  ...TANYA.map(([, d], i) => ["langkah", d, 0.28, 1 + i * 0.05] as EfekSuara), ["sedot", 12.35, 0.18], ...LEMPAR.map((d, i) => ["jatuh", d, 0.45, 1 + i * 0.06] as EfekSuara), ["salah", 14.65, 0.24],
  ["sedot", 15.9, 0.16], ["ketuk", 18.95, 0.28], ["ketuk", 20.3, 0.28, 0.9], ...CENTANG.map((d, i) => ["saklar", d, 0.4, 1 + i * 0.1] as EfekSuara), ["saklar", KIRIM, 0.55, 0.9],
  ["sedot", 27.5, 0.16], ["sedot", 28.05, 0.16, 1.1], ["jatuh", TABRAK, 0.75, 0.85], ["cap", TABRAK + 0.02, 0.4], ["kertas", 29.75, 0.4], ["cap", LEBUR, 0.55], ["langkah", 31.0, 0.3], ["sedot", 31.6, 0.16], ["langkah", 31.95, 0.26],
  ["sedot", 33.6, 0.16], ["jatuh", 36.25, 0.36], ["sedot", 36.8, 0.24, 0.7], ["bip", 37.05, 0.24],
];

export const TungguLengkapAtauKirimDulu: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Latar varian="navy">
      <Panggung t={t} />
      <Judul t={t} dari={-1} sampai={2.35} baris={["Tunggu lengkap", "atau kirim dulu?"]} stabilo="dulu?" ukuran={102} />
      <Judul t={t} dari={2.6} sampai={9.25} baris={["Ikut tiga PO,", "baru datang dua"]} stabilo="dua" ukuran={104} />
      <Judul t={t} dari={9.55} sampai={12.3} baris={["Ditunggu lengkap,", "ditanya terus"]} stabilo="terus" ukuran={98} />
      <Judul t={t} dari={A.ongkir} sampai={15.8} baris={["Dikirim satu-satu,", "ongkir tiga kali"]} ukuran={98} />
      <Judul t={t} dari={16.2} sampai={21.4} baris={["Reseller lihat sendiri", "mana yang ready"]} stabilo="ready" ukuran={84} />
      <Judul t={t} dari={21.65} sampai={27.0} baris={["Beda PO,", "satu paket"]} ukuran={104} />
      <Judul t={t} dari={27.55} sampai={33.4} baris={["Satu paket,", "ongkirnya sekali"]} stabilo="sekali" ukuran={102} />
      <Judul t={t} dari={33.9} sampai={A.akhir + 1} baris={["Reseller yang", "atur kirimnya"]} stabilo="Reseller" ukuran={104} />
      <BarisAjakan t={t} pada={37.4} />
      <Audio src={staticFile("suara/konten/R16-tunggu-lengkap-atau-kirim-dulu-narasi-laras.mp3")} />
      <DaftarEfek daftar={EFEK} />
      <SisipOutro setelah={DURASI_ISI} />
    </Latar>
  );
};
