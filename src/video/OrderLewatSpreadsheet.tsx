/**
 * R58 · Order masih lewat spreadsheet? — naskah: `naskah/R58-order-masih-lewat-spreadsheet.md`.
 * Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: tabel tumbuh jadi labirin, lalu garisnya tercabut seperti
 * benang dan kotaknya jatuh jadi gamis berwarna di toko online Sari.
 */
import { detik, gayaBadan, gayaJudul, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { durasiDenganOutro, Kertas } from "../komponen";
import { Benda, CangkirTeh, kain, lintasan, maju01, Orang, taruh, TitikKlik, type WarnaKain } from "../komponen/analogi";
import { LenganJangkau } from "./reels/alat";
import { Centang, Gamis, MejaRendah, Plakat, RekapVarian } from "./reels/benda";
import { cepat, type EfekSuara, halus, KepalaToko, lurus, SariPanggung, sentakan, TombolHP } from "./reels/bersama";
import { Adegan, BulatTanya, HpDi, ketik, RakitReels } from "./reels/panggung";

const AKHIR = 40.9;
export const DURASI_ORDER_SPREADSHEET = durasiDenganOutro(detik(AKHIR));
const Aisyah: React.FC<{ badan?: number; kesal?: boolean }> = ({ badan = 200, kesal }) => <Orang warnaKain="olive" baju="krem" badan={badan} kesal={kesal} />;

/** Lembar tabel `w` × `h`: kepala kolom Nama, Warna, Ukuran, lalu baris isi. Tanpa merek aplikasi. */
const Tabel: React.FC<{ w: number; h: number; isi?: string[][]; ukuran?: number; nama?: string; kosong?: number; sorot?: number }> = ({ w, h, isi = [], ukuran = 48, nama, kosong = 3, sorot = -1 }) => {
  const baris = [["Nama", "Warna", "Ukuran"], ...isi, ...Array.from({ length: kosong }, () => ["", "", ""])];
  return (
    <div style={{ position: "relative", width: w, height: h, backgroundColor: warna.kertas, boxShadow: "0 30px 50px -18px rgba(8,6,40,0.9)", display: "flex", flexDirection: "column", overflow: "hidden", borderRadius: 4 }}>
      {nama ? <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: ukuran * 0.9, lineHeight: 1.5, padding: "0 20px", color: warna.kertas, backgroundColor: warna.navyTerang, whiteSpace: "nowrap" }}>{nama}</div> : null}
      {baris.map((b, i) => (
        <div key={i} style={{ flex: 1, display: "flex", backgroundColor: i === 0 ? warna.navyLembut : i === sorot ? "#FFF6C2" : undefined, borderTop: i ? `4px solid ${warna.mailerTua}` : undefined }}>
          {b.map((x, k) => <div key={k} style={{ ...(i ? gayaBadan : gayaSemiPadat), fontWeight: i ? 600 : 700, flex: [1.7, 1, 1][k], display: "flex", alignItems: "center", padding: `0 ${ukuran * 0.35}px`, fontSize: ukuran, color: i ? warna.tinta : warna.navy, whiteSpace: "nowrap", borderLeft: k ? `4px solid ${warna.mailerTua}` : undefined }}>{x}</div>)}
        </div>
      ))}
    </div>
  );
};

const Hook: React.FC<{ t: number }> = ({ t }) => {
  const x = 370 + 200 * Math.sin(t * 2.1);
  return (
    <Adegan t={t} dari={-1} sampai={2.05}>
      <Benda p={{ x, y: 560 + 10 * Math.sin(t * 7), r: 7 * Math.cos(t * 2.1) }} w={330} h={600} asal="50% 100%"><div style={{ transform: "scale(1.55)", transformOrigin: "0 0" }}><Aisyah kesal badan={120} /></div></Benda>
      {[0, 1].map((i) => <Benda key={i} z={3} p={{ x: x + (i ? 350 : -110), y: 560 + 40 * i + 12 * Math.sin(t * 4 + i * 2), s: taruh(t, 0.3 + i * 0.45, 0.3), r: i ? 12 : -12 }} w={100} h={100}><BulatTanya s={100}>?</BulatTanya></Benda>)}
      <Benda z={2} p={{ x: 50, y: 860, r: -0.6 }} w={920} h={760} asal="50% 50%"><Tabel w={920} h={760} ukuran={60} kosong={6} /></Benda>
      {[0, 1].map((i) => <div key={i} style={{ position: "absolute", zIndex: 4, left: x + 24 + i * 210, top: 836 + 10 * Math.sin(t * 7), width: 84, height: 62, borderRadius: 30, backgroundColor: "#EBC29C", border: "3px solid #D6A67C" }} />)}
    </Adegan>
  );
};

const LAIN = [["Rumah Sekar", "Maroon", "S"], ["Gamis Nia", "Olive", "XL"]];
const Isi: React.FC<{ t: number }> = ({ t }) => {
  const kirim = lintasan(t, [[3.5, { x: 250, y: 1000, s: 0.3, r: -8 }], [4.35, { x: 60, y: 880, s: 1, r: 0 }, 120]]);
  const kolom = t < 7.5 ? 0 : t < 8.05 ? 1 : 2;
  const jari: [number, number] = [[430, 1385], [690, 1385], [880, 1385]][kolom] as [number, number];
  const baru = [ketik(t, 6.8, 0.55, "Butik Aisyah"), ketik(t, 7.6, 0.3, "Navy"), ketik(t, 8.2, 0.15, "M")];
  return (
    <Adegan t={t} dari={2.1} sampai={9.35}>
      <SariPanggung t={t} p={{ x: 70, y: 530, s: 1.35 }} raut="senang" lirik={0.8} lirikY={t < 4.5 ? 0.3 : 0.8} />
      <Benda p={{ x: lintasan(t, [[2.3, { x: 1150, y: 0 }], [2.9, { x: 640, y: 0 }]]).x, y: 570, s: 1.4 }} w={220} h={450} asal="0 0"><Aisyah badan={340} kesal={t > 8.6} /></Benda>
      <MejaRendah y={1265} />
      {t > 3.5 ? <Benda z={5} p={kirim} w={900} h={540} asal="0 0"><Tabel w={900} h={540} nama="PO Gamis Raya" isi={t > 5.2 ? [...LAIN, baru] : []} kosong={t > 5.2 ? 0 : 3} ukuran={54} sorot={t > 6.4 ? 3 : -1} /></Benda> : null}
      {t > 6.1 ? <LenganJangkau z={8} baju="krem" dari={[930, 1180]} ke={[jari[0] + 8 * Math.sin(t * 20), jari[1] - 20]} p={maju01(t, 6.15, 0.35)} tebal={54} lengkung={60} /> : null}
    </Adegan>
  );
};

/* Labirin 6 × 6 kotak, dibuat sekali dengan acak tetap. */
const K = 6;
const SISI = 150;
const { DINDING, JALUR } = (() => {
  let s = 11;
  const acak = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const buka = new Set<string>();
  const lihat = new Set<number>([0]);
  const jalur: number[] = [0];
  const jelajah = (n: number) => {
    const c = n % K;
    const r = Math.floor(n / K);
    for (const [dc, dr] of [[1, 0], [-1, 0], [0, 1], [0, -1]].map((d) => [d, acak()] as const).sort((a, b) => a[1] - b[1]).map((d) => d[0])) {
      const m = (r + dr) * K + c + dc;
      if (c + dc < 0 || c + dc >= K || r + dr < 0 || r + dr >= K || lihat.has(m)) continue;
      lihat.add(m);
      buka.add(`${Math.min(n, m)}-${Math.max(n, m)}`);
      jalur.push(m);
      jelajah(m);
      jalur.push(n);
    }
  };
  jelajah(0);
  const d: [number, number, number, number][] = [];
  for (let r = 0; r <= K; r++) for (let c = 0; c < K; c++) if (r === 0 || r === K || !buka.has(`${(r - 1) * K + c}-${r * K + c}`)) d.push([c, r, c + 1, r]);
  for (let c = 0; c <= K; c++) for (let r = 0; r < K; r++) if (c === 0 || c === K || !buka.has(`${r * K + c - 1}-${r * K + c}`)) d.push([c, r, c, r + 1]);
  return { DINDING: d.sort((a, b) => a[0] + a[1] - b[0] - b[1]), JALUR: jalur };
})();
const MX = 60;
const MY = 540;

/** Atap toko selebar layar, turun saat `p` 0..1. */
const Atap: React.FC<{ p: number }> = ({ p }) => (
  <Benda z={3} p={{ x: 40, y: 505 - 900 * (1 - p) }} w={940} h={190}>
    <div style={{ ...gayaJudul, position: "absolute", left: 220, top: 0, width: 500, height: 84, borderRadius: "14px 14px 0 0", backgroundColor: warna.stabilo, color: warna.tinta, fontSize: 52, display: "flex", alignItems: "center", justifyContent: "center" }}>Toko online Sari</div>
    <svg width="940" height="110" viewBox="0 0 940 110" style={{ position: "absolute", top: 84, overflow: "visible" }} aria-hidden>{Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${i * 94} 0 h94 v62 a47 40 0 0 1 -94 0 Z`} fill={i % 2 ? warna.kertas : warna.navyTerang} />)}</svg>
  </Benda>
);

const RAK: [WarnaKain, string, number][] = [["dusty", "Dusty", 8], ["navy", "Navy", 15], ["olive", "Olive", 20], ["maroon", "Maroon", 27], ["mocca", "Mocca", 34]];
const SEBAR = [[60, 575, -7], [586, 600, 6], [60, 1120, 5], [586, 1130, -6]];
const Labirin: React.FC<{ t: number }> = ({ t }) => {
  const lantai = maju01(t, 13.85, 0.45, halus);
  const gulung = maju01(t, 17.05, 0.65, halus);
  const cabut = (i: number) => maju01(t, 16.45 + (i / DINDING.length) * 1.0, 0.22, lurus);
  const tumbuh = (i: number) => maju01(t, 14.1 + ((i * 7) % DINDING.length) / DINDING.length * 0.5, 0.25);
  const bola = maju01(t, 16.45, 1.1, lurus);
  const pergi = maju01(t, 17.75, 0.5, cepat);
  const langkah = Math.min(JALUR.length - 2, Math.max(0, (t - 14.45) * 7.5));
  const kini = Math.floor(langkah);
  const [a, b] = [JALUR[kini], JALUR[kini + 1]];
  const u = langkah - kini;
  const [cx, cy] = [(a % K) + ((b % K) - (a % K)) * u, Math.floor(a / K) + (Math.floor(b / K) - Math.floor(a / K)) * u];
  const kecil = { x: MX + cx * SISI + 75 - 110 * 0.46, y: MY + cy * SISI + 8 - 8 * Math.abs(Math.sin(t * 14)), s: 0.46 };
  const tokoh = t < 14.45 ? lintasan(t, [[13.85, { x: 350, y: 760, s: 1.5 }], [14.45, kecil]]) : t < 16.9 ? kecil : lintasan(t, [[16.9, kecil], [18.2, { x: 60, y: 1090, s: 1.5 }, 60]]);
  const ujung = DINDING[Math.min(DINDING.length - 1, Math.floor(bola * DINDING.length))];
  const bx = 890 + 420 * pergi;
  const pilih = maju01(t, 19.75, 0.45, halus);
  const klik = 22.0;
  const keep = maju01(t, klik + 0.1, 0.5, halus);
  return (
    <Adegan t={t} dari={9.4} sampai={22.85}>
      {t > 16.9 ? <MejaRendah y={1470 + 400 * (1 - maju01(t, 17.2, 0.5))} /> : t < 14.3 ? <MejaRendah y={1470 + 700 * lantai} /> : null}
      {t < 14.6 ? <Benda z={5} p={{ x: 300, y: 1190 - 20 * lantai, s: 1 - 0.3 * lantai, o: 1 - lantai }} w={480} h={290}><Tabel w={480} h={290} nama="Brand Sari" kosong={2} ukuran={40} /></Benda> : null}
      {SEBAR.map(([x, y, r], i) => {
        const d = 12.9 + i * 0.16;
        const p = lintasan(t, [[d, { x: i % 2 ? 1200 : -500, y: y - 260, r: r * 4 }], [d + 0.35, { x, y, r }]]);
        return t > d && lantai < 1 ? <Benda key={i} z={5} p={{ ...p, x: p.x + (300 - p.x) * lantai, y: p.y + (800 - p.y) * lantai, o: 1 - maju01(t, 14.1, 0.2) }} w={370} h={310}><Tabel w={370} h={310} nama={`Brand ${i + 2}`} kosong={2} ukuran={32} /></Benda> : null;
      })}
      {lantai > 0 && gulung < 1 ? <div style={{ position: "absolute", zIndex: 6, left: MX - 20, top: MY - 20, width: K * SISI + 40, height: (K * SISI + 40) * (1 - gulung), backgroundColor: warna.kertas, borderRadius: 6, transform: `scale(${0.3 + 0.7 * lantai})`, boxShadow: "0 30px 50px -18px rgba(8,6,40,0.9)" }} /> : null}
      {t > 14.05 && t < 18.3 ? (
        <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, zIndex: 7, overflow: "visible" }} aria-hidden>
          {[0, 1].map((lapis) => DINDING.map(([x1, y1, x2, y2], i) => {
            const p = tumbuh(i);
            const c = cabut(i);
            if (p <= 0 || c >= 1) return null;
            const [X1, Y1, X2, Y2] = [MX + x1 * SISI, MY + y1 * SISI, MX + x2 * SISI, MY + y2 * SISI];
            return <path key={`${lapis}${i}`} d={`M${X1 + (X2 - X1) * c} ${Y1 + (Y2 - Y1) * c} L${X1 + (X2 - X1) * p} ${Y1 + (Y2 - Y1) * p}`} stroke={lapis ? warna.navyTerang : warna.navyGelap} strokeWidth={lapis ? 18 : 22} strokeLinecap="round" transform={lapis ? undefined : `translate(0 ${16 * p})`} />;
          }))}
          {bola > 0 && bola < 1 ? <path d={`M${MX + ujung[0] * SISI} ${MY + ujung[1] * SISI} Q${700 + 60 * Math.sin(t * 20)} ${1000} ${bx - 40} 1380`} fill="none" stroke={warna.navyTerang} strokeWidth="14" strokeLinecap="round" /> : null}
          {bola > 0 ? <g transform={`translate(${bx} 1390) rotate(${bola * 900 + pergi * 400}) scale(${0.3 + 0.9 * bola})`}><circle r="92" fill={warna.navyGelap} /><circle r="86" fill={warna.navyTerang} />{[-50, -18, 16, 48].map((k) => <path key={k} d={`M-70 ${k} Q0 ${k - 46} 70 ${k}`} fill="none" stroke={warna.navy} strokeWidth="8" strokeLinecap="round" />)}<path d="M-40 -66 Q40 0 -10 84 M10 -84 Q80 0 40 70" fill="none" stroke="#9A95EC" strokeWidth="8" strokeLinecap="round" /></g> : null}
        </svg>
      ) : null}
      <Benda z={t > 14.1 && t < 16.9 ? 8 : 4} p={{ ...tokoh, y: tokoh.y + (t < 13.8 ? 4 * Math.sin(t * 3) : 0) }} w={220} h={250} asal="0 0"><Aisyah badan={t > 13.9 && t < 17.9 ? 0 : 560} kesal={t > 12.9 && t < 17.6} /></Benda>
      {t > 17.3 ? <Atap p={taruh(t, 17.75, 0.45)} /> : null}
      {t > 17.3 ? <div style={{ position: "absolute", zIndex: 1, left: 60, width: 900, top: 716, height: 14, borderRadius: 7, backgroundColor: warna.mailerTua, transform: `scaleX(${maju01(t, 17.5, 0.35)})` }} /> : null}
      {RAK.map(([w, nama, sel], i) => {
        const d = 17.2 + i * 0.13;
        if (t < d) return null;
        const asal = { x: MX + (sel % K) * SISI, y: MY + Math.floor(sel / K) * SISI, s: 0.5 };
        const gantung = { x: 52 + i * 184, y: 712, s: 1, r: 5 * Math.sin((t - d) * 7) * Math.exp(-(t - d) * 2) };
        const p = lintasan(t, [[d, asal], [d + 0.55, gantung, 140]]);
        const jadi = maju01(t, d + 0.1, 0.25);
        const navy = i === 1;
        return (
          <Benda key={w} z={navy ? 6 : 2} p={navy && pilih > 0 ? { x: gantung.x + (560 - gantung.x) * pilih, y: gantung.y + 190 * pilih + 260 * keep, s: (1 + 0.72 * pilih) * (1 - 0.8 * keep), o: 1 - maju01(t, klik + 0.45, 0.15) } : { ...p, o: 1 - 0.55 * pilih }} w={184} h={209} asal={navy ? "50% 20%" : "50% 0%"}>
            {jadi < 1 ? <div style={{ position: "absolute", left: 20, top: 20, width: 144, height: 144, borderRadius: 10, backgroundColor: kain[w].utama, opacity: 1 - jadi }} /> : null}
            <div style={{ opacity: jadi }}><Gamis w={184} warnaKain={w} /></div>
            {!navy || pilih === 0 ? <div style={{ ...gayaSemiPadat, fontWeight: 700, position: "absolute", left: 0, right: 0, top: 214, textAlign: "center", fontSize: 38, color: warna.kertas, opacity: maju01(t, 18.9, 0.3) * (1 - pilih) }}>{nama}</div> : null}
          </Benda>
        );
      })}
      {t > 20 ? <Benda z={7} p={{ x: 420, y: 1240, s: taruh(t, 20.05, 0.35) }} w={540} h={100}><div style={{ display: "flex", gap: 14 }}><div style={{ ...gayaSemiPadat, fontWeight: 700, flex: 1.5, height: 100, borderRadius: 14, backgroundColor: kain.navy.utama, color: warna.kertas, fontSize: 48, display: "flex", alignItems: "center", justifyContent: "center" }}>Navy</div>{["M", "L", "XL"].map((u2, i) => { const on = i === 0 && t > 20.75; return <div key={u2} style={{ ...gayaSemiPadat, fontWeight: 700, position: "relative", flex: 1, height: 100, borderRadius: 14, backgroundColor: on ? warna.stabilo : warna.kertas, color: warna.tinta, fontSize: 48, display: "flex", alignItems: "center", justifyContent: "center" }}>{u2}{i === 0 ? <div style={{ position: "absolute", left: 60, top: 54 }}><TitikKlik t={t} klik={20.75} /></div> : null}</div>; })}</div></Benda> : null}
      {t > 21 ? <Benda z={8} p={{ x: 420, y: 1362 + (t > klik && t < klik + 0.15 ? 6 : 0), s: taruh(t, 21.1, 0.35) }} w={540} h={130}><div style={{ position: "relative" }}><Plakat w={540} h={130} ukuran={62} sorot>{t > klik + 0.5 ? <><Centang s={70} />Keep Produk</> : "Keep Produk"}</Plakat><div style={{ position: "absolute", left: 400, top: 76 }}><TitikKlik t={t} klik={klik} /></div></div></Benda> : null}
    </Adegan>
  );
};

const Ganti: React.FC<{ t: number }> = ({ t }) => {
  const edit = t > 24.45;
  const L = t > 25.45;
  const simpan = t > 26.15;
  const lempar = maju01(t, 27.3, 0.75, cepat);
  return (
    <Adegan t={t} dari={22.9} sampai={28.85}>
      <Benda z={1} p={{ x: 660, y: 1000, s: 1.5 }} w={220} h={250} asal="0 0"><Aisyah badan={560} kesal={t > 23.9 && !L} /></Benda>
      <MejaRendah y={1470} />
      <HpDi x={50} y={515} s={0.86} z={3}>
        <KepalaToko judul="Pesanan Saya" />
        <div style={{ padding: "28px 30px" }}>
          <div style={{ borderRadius: 20, backgroundColor: warna.kertas, padding: "26px 28px" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}><span style={{ ...gayaJudul, fontSize: 54, color: warna.tinta }}>Gamis Raya</span><span style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 34, padding: "8px 16px", borderRadius: 10, backgroundColor: warna.navyLembut, color: warna.navy, whiteSpace: "nowrap" }}>Open PO</span></div>
            <div style={{ display: "flex", alignItems: "center", gap: 26, marginTop: 14 }}><Gamis w={210} warnaKain="navy" /><div style={{ ...gayaSemiPadat, fontSize: 48, lineHeight: 1.35, color: warna.tinta }}>Navy<br /><span style={{ fontWeight: 800, fontSize: 62, padding: "0 14px", marginLeft: -14, borderRadius: 8, backgroundColor: L ? warna.stabilo : undefined, display: "inline-block", transform: `scale(${1 + 0.25 * Math.sin(maju01(t, 25.45, 0.4, lurus) * Math.PI)})` }}>{L ? "L" : "M"}</span><br />1 pcs</div></div>
            <TombolHP tinggi={124} style={{ marginTop: 18, fontSize: 54, position: "relative", ...(simpan ? { backgroundColor: "#D7EBDB", color: "#33723F" } : {}) }}>{simpan ? "Tersimpan" : edit ? "Simpan" : "Edit Pesanan"}<div style={{ position: "absolute", left: 300, top: 66 }}><TitikKlik t={t} klik={edit ? 26.1 : 24.4} /></div></TombolHP>
          </div>
          <div style={{ marginTop: 30, opacity: maju01(t, 24.55, 0.3), transform: `translateY(${50 * (1 - maju01(t, 24.55, 0.35))}px)` }}>
            <div style={{ ...gayaSemiPadat, fontSize: 42, color: tintaPudar(0.75), marginBottom: 16 }}>Ukuran</div>
            <div style={{ display: "flex", gap: 20 }}>{["M", "L", "XL"].map((u) => { const on = u === (L ? "L" : "M"); return <div key={u} style={{ ...gayaSemiPadat, fontWeight: 800, position: "relative", flex: 1, height: 130, borderRadius: 16, boxSizing: "border-box", border: `5px solid ${on ? warna.navy : warna.mailerTua}`, backgroundColor: on ? warna.navy : warna.kertas, color: on ? warna.kertas : warna.tinta, fontSize: 60, display: "flex", alignItems: "center", justifyContent: "center" }}>{u}{u === "L" ? <div style={{ position: "absolute", left: 90, top: 66 }}><TitikKlik t={t} klik={25.45} /></div> : null}</div>; })}</div>
          </div>
        </div>
      </HpDi>
      {t > 26.5 && lempar < 1 ? <Benda z={6} p={{ x: 560 + 700 * lempar + 700 * (1 - maju01(t, 26.55, 0.35)), y: 600 - 260 * Math.sin(lempar * Math.PI * 0.7), r: 6 + 130 * lempar, s: 1 - 0.3 * lempar }} w={410} h={350}><Tabel w={410} h={350} nama="Tabel PO" kosong={3} ukuran={34} /></Benda> : null}
    </Adegan>
  );
};

const Rekapan: React.FC<{ t: number }> = ({ t }) => {
  const masuk = 30.55;
  const kartu = lintasan(t, [[29.3, { x: 560, y: 1130, s: 0.5, r: 8 }], [29.75, { x: 510, y: 1010, s: 1, r: 4 }], [masuk, { x: 640, y: 760, s: 0.35, r: 0 }, 60]]);
  const naik = (d: number) => Math.abs(Math.sin(maju01(t, d, 0.5, lurus) * Math.PI)) * 50;
  return (
    <Adegan t={t} dari={28.9} sampai={35.45}>
      <Benda z={2} p={{ x: 160, y: 520 + sentakan(t, masuk, 7), s: 1.06 }} w={620} h={560} asal="0 0">
        <RekapVarian baris={[{ varian: "Navy L", pcs: t > masuk ? 25 : 24, warnaKain: "navy" }, { varian: "Olive XL", pcs: 18, warnaKain: "olive" }, { varian: "Maroon S", pcs: 12, warnaKain: "maroon" }]} isi={[1, 1, 1]} total={maju01(t, masuk + 0.15, 0.4)} />
        {t > masuk ? <div style={{ ...gayaJudul, position: "absolute", right: -70, top: 120, fontSize: 64, padding: "2px 18px", borderRadius: 12, backgroundColor: warna.stabilo, color: warna.tinta, transform: `scale(${taruh(t, masuk, 0.3)})` }}>+1</div> : null}
      </Benda>
      {t > 29.3 && t < masuk + 0.02 ? <Benda z={6} p={kartu} w={420} h={170}><Kertas style={{ width: 420, height: 170, boxSizing: "border-box", padding: "20px 28px", borderLeft: `14px solid ${warna.navyTerang}`, whiteSpace: "nowrap" }}><div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 46, color: warna.tinta }}>Butik Aisyah</div><div style={{ ...gayaJudul, fontSize: 54, lineHeight: 1.2, color: warna.navy }}>Navy L</div></Kertas></Benda> : null}
      <SariPanggung t={t} p={{ x: 110, y: 1130 - naik(33.33), s: 1.2 }} raut="senang" lirik={0.5} lirikY={t < 31.6 ? -0.9 : 0} />
      <Benda z={1} p={{ x: 620, y: 1160 - naik(31.72), s: 1.4 }} w={220} h={250} asal="0 0"><Aisyah /></Benda>
      <div style={{ position: "relative", zIndex: 3 }}><MejaRendah y={1480} /></div>
      {[[820, 1130, 31.9], [330, 1120, 33.5]].map(([x, y, d]) => <Benda key={d} z={7} p={{ x, y, s: taruh(t, d, 0.35) }} w={130} h={130}><Centang s={130} /></Benda>)}
    </Adegan>
  );
};

/** Tabel lama jadi taplak: kotak-kotak dengan rumbai di tepi bawah. */
const Taplak: React.FC = () => (
  <svg width="1080" height="420" viewBox="0 0 1080 420" style={{ display: "block", overflow: "visible" }} aria-hidden>
    <path d="M110 0 H910 L1010 130 H10 Z" fill={warna.kertas} />
    <path d="M10 130 H1010 V330 L960 300 L910 330 L860 300 L810 330 L760 300 L710 330 L660 300 L610 330 L560 300 L510 330 L460 300 L410 330 L360 300 L310 330 L260 300 L210 330 L160 300 L110 330 L60 300 L10 330 Z" fill={warna.mailer} />
    <path d="M78 42 H942 M44 86 H976 M10 130 H1010 M10 220 H1010 M430 0 L380 130 V315 M670 0 L700 130 V305" fill="none" stroke={warna.navyTerang} strokeWidth="5" />
    {[["Nama", 195], ["Warna", 540], ["Ukuran", 855]].map(([x, y]) => <text key={x} x={y} y="196" textAnchor="middle" fontFamily="Inter" fontWeight="700" fontSize="48" fill={warna.navy}>{x}</text>)}
  </svg>
);
const Penutup: React.FC<{ t: number }> = ({ t }) => {
  const gelar = maju01(t, 35.9, 0.55, halus);
  return (
    <Adegan t={t} dari={35.5}>
      <SariPanggung t={t} p={{ x: 110, y: 770, s: 1.35 }} raut="senang" lirik={0.8} lirikY={0.2} miring={2 * Math.sin(t * 2)} />
      <Benda p={{ x: 610, y: 820 + 3 * Math.sin(t * 2), s: 1.5, r: 1.5 * Math.sin(t * 1.6) }} w={220} h={250} asal="0 0"><Aisyah /></Benda>
      <div style={{ position: "absolute", left: 10, width: 1000, top: 1180, height: 130, backgroundColor: "#574FCB", clipPath: "polygon(10% 0, 90% 0, 100% 100%, 0 100%)" }} />
      <div style={{ position: "absolute", left: 10, width: 1000, top: 1310, height: 50, backgroundColor: warna.navyTerang }} />
      <div style={{ position: "absolute", left: 50, width: 920, top: 1360, height: 700, backgroundColor: "#171258" }} />
      {[50, 926].map((x) => <div key={x} style={{ position: "absolute", left: x, top: 1360, width: 44, height: 700, backgroundColor: "#574FCB" }} />)}
      <Benda z={3} p={{ x: 0, y: 1180 - 420 * (1 - gelar), o: Math.min(1, gelar * 4) }} w={1080} h={420}><div style={{ transform: `scaleY(${0.3 + 0.7 * gelar})`, transformOrigin: "0 0" }}><Taplak /></div></Benda>
      {[300, 590].map((x, i) => <Benda key={x} z={5} p={{ x, y: 1060 - 80 * (1 - maju01(t, 36.6 + i * 0.3, 0.3)), s: 0.95, o: maju01(t, 36.6 + i * 0.3, 0.12) }} w={190} h={220} asal="50% 100%"><div style={{ transform: i ? "scaleX(-1)" : undefined }}><CangkirTeh t={t + i} /></div></Benda>)}
    </Adegan>
  );
};

const EFEK: EfekSuara[] = [
  ["kertas", 0.05, 0.4], ["bip", 0.35, 0.24, 1.1], ["bip", 0.8, 0.24, 1.25], ["sedot", 2.05, 0.2], ["kertas", 3.6, 0.44], ...Array.from({ length: 8 }, (_, i) => ["ketuk", 6.8 + i * 0.2, 0.2, 1.4] as EfekSuara), ["sedot", 9.4, 0.2],
  ...[0, 1, 2, 3].map((i) => ["kertas", 13.1 + i * 0.16, 0.42, 0.95 + i * 0.07] as EfekSuara), ["jatuh", 14.1, 0.3, 0.8], ...Array.from({ length: 7 }, (_, i) => ["langkah", 14.5 + i * 0.27, 0.2, 1.4] as EfekSuara), ["salah", 15.5, 0.2],
  ["sedot", 16.45, 0.34, 0.6], ["sedot", 17.0, 0.3, 0.75], ...RAK.map((_, i) => ["ketuk", 17.7 + i * 0.13, 0.26, 1 + i * 0.1] as EfekSuara), ["jatuh", 18.1, 0.24], ["ketuk", 19.8, 0.28], ["ketuk", 20.75, 0.38], ["ketuk", 22.0, 0.48], ["bip", 22.45, 0.3, 1.4],
  ["sedot", 22.85, 0.2], ["ketuk", 24.4, 0.42], ["ketuk", 25.45, 0.44, 1.2], ["ketuk", 26.1, 0.4], ["bip", 26.25, 0.26, 1.4], ["kertas", 26.6, 0.3], ["sedot", 27.4, 0.3, 0.8], ["sedot", 28.85, 0.2], ["kertas", 29.4, 0.34], ["cap", 30.55, 0.42], ["bip", 31.9, 0.28, 1.3], ["bip", 33.5, 0.28, 1.45], ["sedot", 35.45, 0.2], ["kertas", 36.0, 0.44, 0.8], ["ketuk", 36.75, 0.26, 1.3], ["ketuk", 37.05, 0.26, 1.4],
];

export const OrderLewatSpreadsheet: React.FC = () => (
  <RakitReels
    akhir={AKHIR} narasi="R58-order-masih-lewat-spreadsheet" ajakan={38.34} mundur={38.3} efek={EFEK}
    judul={[
      [-1, 2.0, ["Order masih lewat", "spreadsheet?"], 104, "spreadsheet?"],
      [2.42, 5.1, ["Sari bagikan", "link spreadsheet"]],
      [5.29, 9.35, ["Distributornya", "isi sendiri"]],
      [9.74, 12.75, ["Butik Aisyah order", "di banyak brand"]],
      [12.94, 14.55, ["Brand lain,", "tabel lain"]],
      [14.7, 16.1, ["“Barisku", "yang mana?”"]],
      [16.47, 19.4, ["Di Kelolify, buka", "toko online Sari"]],
      [19.55, 21.0, ["Pilih warna", "dan ukurannya"]],
      [21.15, 22.85, ["Lalu klik", "Keep Produk"]],
      [23.2, 26.5, ["Salah ukuran?", "Ganti sendiri"]],
      [26.68, 28.85, ["Tidak perlu", "cari barisnya"]],
      [29.21, 31.55, ["Langsung masuk", "rekap Sari"]],
      [31.72, 35.45, ["Gampang ordernya,", "gampang rekapnya"]],
      [35.89, AKHIR + 1, ["Distributor Anda", "masih isi tabel?"]],
    ]}
  >
    {(t) => <><Hook t={t} /><Isi t={t} /><Labirin t={t} /><Ganti t={t} /><Rekapan t={t} /><Penutup t={t} /></>}
  </RakitReels>
);
