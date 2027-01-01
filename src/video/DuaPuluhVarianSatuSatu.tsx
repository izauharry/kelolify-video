/**
 * R47 · Dua puluh varian, diisi satu-satu? — naskah: `naskah/R47-dua-puluh-varian-diisi-satu-satu.md`.
 * Episode 47 serial "Sehari Jadi Admin PO". Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: tabel
 * varian menutup jadi jaket, ritsletingnya ditarik ke bawah, dan dua puluh harga terisi mengikuti tarikan itu.
 */
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { detik, FPS, gayaJudul, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { durasiDenganOutro, LayarLaptop, Latar, SisipOutro } from "../komponen";
import { bahan, Benda, kain, lintasan, maju01, TitikKlik, taruh, type WarnaKain } from "../komponen/analogi";
import { LenganJangkau } from "./reels/alat";
import { Centang, Gamis, MejaRendah, MERAH, Plakat } from "./reels/benda";
import { BarisAjakan, cepat, DaftarEfek, type EfekSuara, halus, Judul, lurus, SariPanggung, sentakan } from "./reels/bersama";

/** Akhir isi: narasi `R47-dua-puluh-varian-satu-satu-narasi-laras.mp3` selesai di 42,8 dtk. */
const A = { akhir: 43.1 } as const;
const DURASI_ISI = detik(A.akhir);
export const DURASI_DUA_PULUH = durasiDenganOutro(DURASI_ISI);

const KAIN: { nama: string; k: WarnaKain }[] = [{ nama: "Dusty", k: "dusty" }, { nama: "Olive", k: "olive" }, { nama: "Navy", k: "navy" }, { nama: "Mocca", k: "mocca" }];
const SIZE = ["S", "M", "L", "XL", "XXL"] as const;
const VARIAN = KAIN.flatMap((w) => SIZE.map((u) => ({ ...w, u })));
const SALAH = 6;
const angka = (n: number) => n.toLocaleString("id-ID");

// ───────────────────────── Gulungan tabel kosong jatuh dari meja ─────────────────────────

const Gulungan: React.FC<{ t: number }> = ({ t }) => {
  if (t > 3.05) return null;
  const turun = 180 + 1250 * maju01(t, -0.35, 2.5, halus);
  const pergi = maju01(t, 2.58, 0.4, cepat);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateY(${-2450 * pergi}px)` }}>
      <SariPanggung t={t} p={{ x: 370, y: 540, s: 1.1 }} raut="kaget" lirikY={1} />
      <MejaRendah y={850} />
      <div style={{ position: "absolute", left: 150, width: 720, top: 836, height: turun, overflow: "hidden", backgroundColor: warna.kertas, boxShadow: "0 30px 50px -10px rgba(8,6,40,0.8)" }}>
        {Array.from({ length: 20 }, (_, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 14, height: 84, padding: "0 24px", borderBottom: `3px solid ${warna.mailerTua}`, boxSizing: "border-box" }}>
            <span style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: kain[VARIAN[i].k].utama, flexShrink: 0 }} />
            <span style={{ ...gayaSemiPadat, fontWeight: 700, width: 92, fontSize: 40, color: warna.tinta }}>{VARIAN[i].u}</span>
            {[0, 1, 2, 3].map((c) => <span key={c} style={{ flex: 1, height: 56, borderRadius: 8, border: `4px dashed ${tintaPudar(0.35)}`, boxSizing: "border-box" }} />)}
          </div>
        ))}
      </div>
      <svg width="760" height="110" viewBox="0 0 760 110" style={{ position: "absolute", left: 130, top: 836 + turun - 50, overflow: "visible" }} aria-hidden>
        <rect x="0" y="0" width="760" height="100" rx="50" fill={warna.mailerTua} />
        <rect x="0" y="0" width="760" height="78" rx="39" fill={warna.kertas} />
        {[0, 1, 2].map((i) => { const u = (turun / 120 + i / 3) % 1; return <rect key={i} x="30" y={8 + u * 74} width="700" height="4" fill={warna.mailerTua} opacity={1 - Math.abs(u - 0.5)} />; })}
      </svg>
    </div>
  );
};

// ───────────────────────── 4 warna × 5 ukuran × 4 kolom = 80 kotak ─────────────────────────

const KOLOM = [["Harga", 5.79], ["Modal", 5.95], ["Berat", 6.61], ["Stok", 7.35]] as const;
const Kotak80: React.FC<{ t: number }> = ({ t }) => {
  if (t < 2.7 || t > 10.3) return null;
  const pergi = maju01(t, 9.75, 0.42, cepat);
  const kotak = Math.round(KOLOM.reduce((n, [, d]) => n + maju01(t, d, 0.45, lurus) * 20, 0));
  const besar = taruh(t, 5.9, 0.3);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${-1300 * pergi}px)` }}>
      {KAIN.map((w, i) => {
        const p = lintasan(t, [[3.15 + i * 0.16, { x: 200 + (i % 2) * 440, y: -620, s: 2.05 }], [3.55 + i * 0.16, { x: 200 + (i % 2) * 440, y: 530 + Math.floor(i / 2) * 460, s: 2.05 }], [4.6, { x: 200 + (i % 2) * 440, y: 530 + Math.floor(i / 2) * 460, s: 2.05 }], [5.0, { x: 90 + i * 222, y: 492 }]]);
        return <Benda key={w.nama} p={{ ...p, r: 5 * Math.sin(t * 3 + i) * Math.exp(-Math.max(0, t - 3.6 - i * 0.16)) }} w={180} h={204} asal="50% 8%"><Gamis w={180} warnaKain={w.k} /></Benda>;
      })}
      {KAIN.map((w, i) => SIZE.map((u, j) => {
        const d = 4.85 + j * 0.13 + i * 0.03;
        return <div key={w.nama + u} style={{ ...gayaSemiPadat, fontWeight: 700, position: "absolute", left: 76 + i * 222 + (j % 3) * 70 + (j > 2 ? 34 : 0), top: 708 + Math.floor(j / 3) * 52, width: 64, height: 46, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 30, color: warna.tinta, backgroundColor: kain[w.k].terang, transform: `scale(${taruh(t, d, 0.25)})` }}>{u}</div>;
      }))}
      {/* kotaknya bertambah per kolom */}
      {KOLOM.map(([nama, d], c) => (
        <div key={nama} style={{ position: "absolute", left: 76 + c * 222, top: 836, width: 208 }}>
          <div style={{ ...gayaSemiPadat, fontWeight: 700, height: 54, textAlign: "center", fontSize: 42, color: warna.kertas, opacity: maju01(t, d, 0.2) }}>{nama}</div>
          {Array.from({ length: 20 }, (_, i) => <div key={i} style={{ width: 208, height: 24, marginBottom: 5, borderRadius: 5, backgroundColor: warna.kertas, border: `3px dashed ${tintaPudar(0.4)}`, boxSizing: "border-box", transform: `scale(${taruh(t, d + i * 0.02, 0.2)})` }} />)}
        </div>
      ))}
      {besar > 0 ? <Benda z={5} p={{ x: 290, y: 1080, s: besar * (1 + 0.12 * Math.sin(maju01(t, 8.13, 0.45, lurus) * Math.PI)) }} w={460} h={170}><div style={{ ...gayaJudul, width: 460, height: 170, borderRadius: 26, display: "flex", alignItems: "center", justifyContent: "center", gap: 18, fontSize: 92, whiteSpace: "nowrap", color: warna.tinta, backgroundColor: warna.stabilo, boxShadow: "0 30px 50px -14px rgba(8,6,40,0.9)", fontVariantNumeric: "tabular-nums" }}>{kotak} kotak</div></Benda> : null}
    </div>
  );
};

// ───────────────────────── Mengetik dari atas, lalu satu nol hilang ─────────────────────────

const Mengetik: React.FC<{ t: number }> = ({ t }) => {
  if (t < 9.6 || t > 16.6) return null;
  const m = maju01(t, 9.9, 0.42);
  const pergi = maju01(t, 15.95, 0.4, cepat);
  const terisi = 19.4 * maju01(t, 10.4, 2.35, lurus);
  const T = 92;
  // kolom bergulir mengikuti ketikan, lalu balik ke baris yang salah
  const gulir = Math.max(0, terisi - 4) * T * (1 - maju01(t, 12.95, 0.6, halus)) + (SALAH - 3) * T * maju01(t, 12.95, 0.6, halus);
  const ketik = t < 12.75 ? Math.sin(t * 40) : 0;
  const sorot = maju01(t, 13.45, 0.3);
  const panas = maju01(t, 11, 1.4, lurus) * (1 - maju01(t, 13.2, 0.6));
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translate(${1300 * (1 - m)}px, ${1500 * pergi}px)` }}>
      <div style={{ position: "absolute", left: 200, width: 640, top: 510, height: 560, borderRadius: 20, overflow: "hidden", backgroundColor: warna.kertas, boxShadow: "0 40px 60px -20px rgba(8,6,40,0.9)" }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: -gulir }}>
          {VARIAN.map((v, i) => {
            const ada = i < terisi;
            const salah = i === SALAH;
            return (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 20, height: T, padding: "0 28px", boxSizing: "border-box", borderBottom: `3px solid ${warna.mailerTua}`, backgroundColor: salah && sorot > 0 ? `rgba(163,58,44,${0.16 * sorot})` : undefined }}>
                <span style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: kain[v.k].utama }} />
                <span style={{ ...gayaSemiPadat, fontWeight: 700, width: 110, fontSize: 46, color: warna.tinta }}>{v.u}</span>
                <span style={{ ...gayaJudul, flex: 1, textAlign: "right", fontSize: 62, fontVariantNumeric: "tabular-nums", color: salah && sorot > 0.5 ? MERAH : warna.navy }}>{ada ? (salah ? "18.500" : "185.000") : ""}</span>
              </div>
            );
          })}
        </div>
      </div>
      {/* lingkaran merah dan nol yang hilang */}
      {sorot > 0 ? <svg width="700" height="150" viewBox="0 0 700 150" style={{ position: "absolute", left: 170, top: 510 + 3 * T - 24, overflow: "visible" }} aria-hidden><rect x="6" y="6" width="688" height="130" rx="65" fill="none" stroke={MERAH} strokeWidth="12" pathLength={1} strokeDasharray={`${sorot} 1`} /></svg> : null}
      {t > 14.5 ? <Benda z={6} p={{ x: 560, y: 900, s: taruh(t, 14.64, 0.3), r: 3 }} w={380} h={100}><Plakat w={380} h={100} ukuran={50} merah>Kurang satu nol</Plakat></Benda> : null}
      <SariPanggung t={t} p={{ x: 370, y: 1060 + ketik * 3, s: 1.1 }} raut={t < 12.8 ? "lelah" : "kaget"} lirikY={t < 12.8 ? 0.8 : -1} miring={t < 12.8 ? ketik * 1.5 : 0} />
      <MejaRendah y={1400} />
      {/* papan ketik berasap */}
      {panas > 0 ? [0, 1, 2, 3].map((i) => { const u = (t * 0.9 + i / 4) % 1; return <div key={i} style={{ position: "absolute", left: 420 + i * 62 + 14 * Math.sin(t * 3 + i), top: 1370 - u * 210, width: 40 + u * 50, height: 40 + u * 50, borderRadius: 60, backgroundColor: warna.mailerTua, opacity: panas * 0.6 * (1 - u) }} />; }) : null}
      <div style={{ position: "absolute", left: 280, top: 1374, width: 480, height: 70, borderRadius: 14, backgroundColor: warna.mailerTua, boxShadow: "0 18px 24px -10px rgba(8,6,40,0.9)" }}>{Array.from({ length: 22 }, (_, i) => <span key={i} style={{ position: "absolute", left: 16 + (i % 11) * 41, top: 9 + Math.floor(i / 11) * 28, width: 35, height: 23, borderRadius: 5, backgroundColor: panas > 0.5 && i % 3 === 0 ? "#E7B9C1" : warna.kertas }} />)}</div>
      {t < 13.2 ? [-1, 1].map((a) => <LenganJangkau key={a} z={7} dari={[513 + a * 130, 1330]} ke={[510 + a * 92 + ketik * a * 14, 1392 + Math.abs(Math.sin(t * 20 + a)) * 12]} p={1 - maju01(t, 12.8, 0.3)} tebal={48} lengkung={a * 40} />) : null}
    </div>
  );
};

// ───────────────────────── Laptop: Tambah Produk v2 ─────────────────────────

const Laptop: React.FC<{ t: number }> = ({ t }) => {
  if (t < 16.2 || t > 23.5) return null;
  const m = maju01(t, 16.4, 0.45);
  const dekat = maju01(t, 22.75, 0.45, cepat);
  const buka = t > 17.95;
  const ketik = Math.min(6, Math.floor(maju01(t, 21.97, 0.5, lurus) * 6.99));
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateY(${1500 * (1 - m)}px) scale(${1 + 0.7 * dekat})`, transformOrigin: "510px 900px", opacity: 1 - maju01(t, 23.05, 0.2) }}>
      <MejaRendah y={1250} />
      <div style={{ position: "absolute", left: 80, top: 560 }}>
        <LayarLaptop lebar={860} tinggi={690} situs={buka ? "Tambah Produk v2" : "Produk"}>
          {!buka ? (
            <div style={{ padding: 34, position: "relative" }}>
              <div style={{ ...gayaJudul, fontSize: 60, color: warna.navy }}>Produk</div>
              <div style={{ ...gayaSemiPadat, fontWeight: 700, marginTop: 30, width: 520, height: 112, borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 50, color: warna.kertas, backgroundColor: warna.navy }}>Tambah Produk v2</div>
              <div style={{ position: "absolute", left: 300, top: 196 }}><TitikKlik t={t} klik={17.75} /></div>
            </div>
          ) : (
            <div style={{ position: "relative" }}>
              <div style={{ ...gayaSemiPadat, fontWeight: 700, display: "grid", gridTemplateColumns: "230px 170px 1fr 1fr", height: 78, alignItems: "center", fontSize: 38, color: warna.kertas, backgroundColor: warna.navy }}>{["Warna", "Ukuran", "Harga", "Modal"].map((h) => <span key={h} style={{ paddingLeft: 22 }}>{h}</span>)}</div>
              {VARIAN.slice(0, 7).map((v, i) => {
                const q = maju01(t, 18.9 + i * 0.1, 0.25);
                const pilih = i === 0 && t > 21.6;
                return (
                  <div key={i} style={{ ...gayaSemiPadat, fontWeight: 700, display: "grid", gridTemplateColumns: "230px 170px 1fr 1fr", height: 76, alignItems: "stretch", fontSize: 38, color: warna.tinta, opacity: q, transform: `translateY(${40 * (1 - q)}px)` }}>
                    {[<span key="w" style={{ display: "flex", alignItems: "center", gap: 14 }}><span style={{ width: 34, height: 34, borderRadius: 17, backgroundColor: kain[v.k].utama }} />{v.nama}</span>, v.u, pilih && ketik > 0 ? angka(Number("185000".slice(0, ketik))) : "", ""].map((s, c) => <span key={c} style={{ display: "flex", alignItems: "center", paddingLeft: 22, borderRight: `3px solid ${warna.mailerTua}`, borderBottom: `3px solid ${warna.mailerTua}`, boxSizing: "border-box", outline: pilih && c === 2 ? `7px solid ${warna.navyTerang}` : undefined, outlineOffset: -5, position: "relative" }}>{s}{pilih && c === 2 ? <span style={{ position: "absolute", right: -8, bottom: -8, width: 24, height: 24, backgroundColor: warna.navyTerang, border: `4px solid ${warna.kertas}` }} /> : null}</span>)}
                  </div>
                );
              })}
            </div>
          )}
        </LayarLaptop>
      </div>
    </div>
  );
};

// ───────────────────────── Tabel jadi jaket: ritsleting ditarik, harganya terisi ─────────────────────────

const CX = 510;
const ATAS = 640;
/** Jaket di panggung. `baris` = isi tabel di baliknya, `tinggi` = tinggi isi, `geser` = letak kepala ritsleting (y), `kuning` = gigi yang menyala (y) atau null. */
const Jaket: React.FC<{ tinggi: number; geser: number; rapat: number; kuning: number | null; nyala: number; children: React.ReactNode }> = ({ tinggi, geser, rapat, kuning, nyala, children }) => {
  const bawah = ATAS + tinggi + 26;
  const buka = (y: number) => { const u = Math.min(1, Math.max(0, (geser - y) / 150)); return 262 * (1 - (1 - u) * (1 - u)); };
  const titik: number[] = [];
  for (let y = ATAS - 50; y <= bawah; y += 10) titik.push(y);
  titik.push(bawah);
  const sisi = (a: number) => titik.map((y) => `${CX + a * buka(y)} ${y}`).join(" L");
  const utama = warna.navyTerang;
  const gelap = "#574FCB";
  const gigi: number[] = [];
  for (let y = ATAS - 36; y < bawah - 8; y += 20) gigi.push(y);
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      {/* lengan jaket */}
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, overflow: "visible" }} aria-hidden>
        {[-1, 1].map((a) => (
          <g key={a} transform={`translate(${a * 760 * (1 - rapat)} 0) ${a > 0 ? `translate(${CX * 2} 0) scale(-1 1)` : ""}`}>
            <path d={`M218 ${ATAS - 50} Q120 ${ATAS - 20} 92 ${ATAS + 190} L66 ${ATAS + Math.min(560, tinggi * 0.72)} L168 ${ATAS + Math.min(574, tinggi * 0.72 + 14)} L226 ${ATAS + 190} Z`} fill={gelap} />
            <rect x="56" y={ATAS + Math.min(548, tinggi * 0.72 - 12)} width="120" height="40" rx="12" fill={warna.navyGelap} transform={`rotate(6 116 ${ATAS + Math.min(560, tinggi * 0.72)})`} />
          </g>
        ))}
      </svg>
      {/* isi tabel */}
      <div style={{ position: "absolute", left: CX - 300, top: ATAS - 50, width: 600, height: tinggi + 76, overflow: "hidden", backgroundColor: warna.kertas, borderRadius: 20, opacity: rapat > 0.98 ? 1 : 0 }}><div style={{ position: "absolute", left: 50, top: 50, width: 500 }}>{children}</div></div>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, overflow: "visible" }} aria-hidden>
        {[-1, 1].map((a) => (
          <g key={a} transform={`translate(${a * 760 * (1 - rapat)} 0)`}>
            <path d={`M${CX + a * 310} ${ATAS - 30} Q${CX + a * 300} ${ATAS - 54} ${CX + a * 250} ${ATAS - 56} L${sisi(a)} L${CX + a * 310} ${bawah} Z`} fill={utama} />
            <path d={`M${CX + a * 310} ${bawah - 24} L${CX + a * buka(bawah - 24)} ${bawah - 24} L${CX + a * buka(bawah)} ${bawah} L${CX + a * 310} ${bawah} Z`} fill={gelap} />
            <path d={`M${sisi(a)}`} fill="none" stroke={gelap} strokeWidth="14" />
            {/* kerah */}
            <path d={`M${CX + a * 8} ${ATAS - 50} L${CX + a * 150} ${ATAS - 56} L${CX + a * 170} ${ATAS - 104} Q${CX + a * 90} ${ATAS - 124} ${CX + a * 20} ${ATAS - 100} Z`} fill={gelap} transform={`translate(${a * buka(ATAS - 50) * 0.5} 0)`} />
          </g>
        ))}
        {/* gigi ritsleting */}
        {rapat > 0.98 ? gigi.map((y, i) => [-1, 1].map((a) => {
          const g = buka(y);
          const kena = kuning !== null && Math.abs(y - kuning) < 11;
          const p = kena ? nyala : 0;
          return <rect key={`${i}${a}`} x={CX + a * (g + (g > 2 ? 0 : 5)) - 9 - 7 * p} y={y + (a > 0 ? 9 : 0) - 5 * p} width={18 + 14 * p} height={9 + 10 * p} rx="3" fill={p > 0.3 ? warna.stabilo : warna.kertas} stroke={p > 0.3 ? "#C9B000" : bahan.logamGelap} strokeWidth="2" />;
        })) : null}
        {/* kepala ritsleting */}
        {rapat > 0.98 ? (
          <g transform={`translate(${CX} ${Math.min(bawah - 6, geser)})`}>
            <path d="M-26 -30 L26 -30 L18 26 L-18 26 Z" fill={warna.stabilo} stroke="#C9B000" strokeWidth="5" strokeLinejoin="round" />
            <rect x="-11" y="14" width="22" height="66" rx="11" fill={warna.stabilo} stroke="#C9B000" strokeWidth="5" />
          </g>
        ) : null}
      </svg>
    </div>
  );
};

const Ritsleting: React.FC<{ t: number }> = ({ t }) => {
  if (t < 22.6 || t > 38.8) return null;
  const rapat = maju01(t, 22.75, 0.45, halus);
  const pergi = maju01(t, 38.15, 0.42, cepat);
  const lipat = maju01(t, 28.6, 0.6, halus) - maju01(t, 33.0, 0.5, halus);
  const penuh = 720;
  const tinggi = penuh - 250 * lipat;
  const ATASAN = ATAS - 20;
  const bawah = ATAS + tinggi + 190;
  // kepala ritsleting: turun penuh, naik lagi, turun pendek, lalu ditutup rapat
  const geser = (() => {
    if (t < 23.2) return ATASAN;
    if (t < 31.45) return ATASAN + (ATAS + penuh + 190 - ATASAN) * maju01(t, 23.25, 1.25, halus) - (penuh - tinggi);
    if (t < 33) return bawah + (ATAS + 250 - bawah) * (maju01(t, 31.42, 0.4, halus) - maju01(t, 32.2, 0.5, halus));
    return bawah + (ATASAN - 20 - bawah) * maju01(t, 36.95, 0.6, halus);
  })();
  const isiSampai = (y: number) => geser - 60 > y;
  const tinggiBaris = penuh / 20;
  const ganti = maju01(t, 31.15, 0.25);
  const benar = t > 36.55;
  const kuning = maju01(t, 35.1, 0.25) * (benar ? 1 - maju01(t, 36.6, 0.2) : 1);
  const jumlah = VARIAN.filter((_, i) => isiSampai(ATAS + i * tinggiBaris)).length;
  let y = 0;
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${-1300 * pergi}px) translateY(${sentakan(t, 24.5, 8)}px)` }}>
      <Jaket tinggi={tinggi} geser={geser} rapat={rapat} kuning={kuning > 0 ? ATAS + (SALAH + 0.5) * tinggiBaris : null} nyala={kuning * (0.75 + 0.25 * Math.sin(t * 9))}>
        {VARIAN.map((v, i) => {
          const xxl = v.u === "XXL";
          const h = xxl ? tinggiBaris + (tinggi / 4 - tinggiBaris) * lipat : tinggiBaris * (1 - lipat);
          const atas = y;
          y += h;
          if (h < 2) return null;
          const besar = xxl ? lipat : 0;
          let isi = isiSampai(ATAS + atas) || t > 24.6 ? 185000 : 0;
          if (xxl && t > 31.15) isi = (atas < 10 ? t > 31.35 : t > 32.2 && isiSampai(ATAS + atas + 40)) || t > 33 ? 205000 : 185000;
          const salah = i === SALAH && t > 34.2 && !benar;
          if (salah) isi = 18500;
          const sel = xxl && atas < 10 && lipat > 0.9 && ganti > 0 && t < 32.9;
          return (
            <div key={i} style={{ ...gayaSemiPadat, fontWeight: 700, position: "absolute", left: 0, top: atas, width: 500, height: h, overflow: "hidden", boxSizing: "border-box", borderBottom: `2px solid ${warna.mailerTua}`, display: "flex", alignItems: "center", gap: 14, padding: "0 20px", fontSize: 29 + 11 * besar, color: warna.tinta, opacity: xxl ? 1 : 1 - lipat, backgroundColor: salah && kuning > 0.1 ? warna.stabilo : sel ? "#DDD9F7" : undefined, whiteSpace: "nowrap" }}>
              <span style={{ width: 22 + 12 * besar, height: 22 + 12 * besar, borderRadius: 24, backgroundColor: kain[v.k].utama, flexShrink: 0 }} />
              <span style={{ flex: 1 }}>{v.nama} {v.u}</span>
              <span style={{ ...gayaJudul, fontSize: 31 + 16 * besar, fontVariantNumeric: "tabular-nums", color: salah ? warna.tinta : warna.navy }}>{isi ? angka(isi) : ""}</span>
            </div>
          );
        })}
      </Jaket>
      {/* tangan yang menarik */}
      {(() => {
        const u = Math.max(maju01(t, 22.9, 0.3) - maju01(t, 24.55, 0.3), maju01(t, 31.3, 0.25) - maju01(t, 32.75, 0.3), maju01(t, 36.75, 0.25) - maju01(t, 37.6, 0.3));
        return <LenganJangkau z={9} dari={[960, 1980]} ke={[CX + 46, Math.min(ATAS + tinggi + 20, geser) + 74]} p={u} tebal={76} lengkung={-70} kepal />;
      })()}
      {/* hitungan baris terisi */}
      {t > 23.4 && t < 26.3 ? <Benda z={10} p={{ x: 320, y: 1400, s: taruh(t, 23.45, 0.3) * (1 - maju01(t, 26.05, 0.2)) }} w={380} h={96}><Plakat w={380} h={96} ukuran={56} sorot>{jumlah} terisi</Plakat></Benda> : null}
      {/* saringan ukuran */}
      {t > 26.6 && t < 33.1 ? (
        <div style={{ position: "absolute", left: 90, top: 1404, width: 840, display: "flex", gap: 14, justifyContent: "center", transform: `translateY(${140 * (1 - maju01(t, 27.0, 0.35))}px)`, opacity: maju01(t, 27.0, 0.25) * (1 - maju01(t, 32.9, 0.2)), zIndex: 10 }}>
          {SIZE.map((u) => { const on = u === "XXL" && t > 28.5; return <div key={u} style={{ ...gayaSemiPadat, fontWeight: 700, position: "relative", width: 152, height: 90, borderRadius: 45, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 52, color: on ? warna.tinta : warna.navy, backgroundColor: on ? warna.stabilo : warna.kertas, boxShadow: "0 18px 28px -12px rgba(8,6,40,0.9)" }}>{u}{u === "XXL" ? <div style={{ position: "absolute", left: 76, top: 50 }}><TitikKlik t={t} klik={28.5} /></div> : null}</div>; })}
        </div>
      ) : null}
      {/* peringatan nol */}
      {t > 35.2 && t < 38.6 ? <Benda z={10} p={{ x: 190, y: 1400, s: taruh(t, benar ? 36.9 : 35.35, 0.3) }} w={640} h={96}>{benar ? <Plakat w={640} h={96} ukuran={50}><Centang s={62} />185.000, siap disimpan</Plakat> : <Plakat w={640} h={96} ukuran={48} sorot>Periksa: kurang satu nol</Plakat>}</Benda> : null}
    </div>
  );
};

// ───────────────────────── Ajakan: dua puluh gamis berjajar ─────────────────────────

const Berjajar: React.FC<{ t: number }> = ({ t }) => {
  if (t < 38.0) return null;
  const m = maju01(t, 38.25, 0.45);
  const tutup = maju01(t, 40.2, 0.4, halus);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${1300 * (1 - m)}px)` }}>
      {[0, 1].map((b) => (
        <div key={b}>
          <div style={{ position: "absolute", left: 56, width: 908, top: 610 + b * 236, height: 14, borderRadius: 7, backgroundColor: bahan.logam }} />
          {VARIAN.slice(b * 10, b * 10 + 10).map((v, i) => {
            const d = 38.5 + (b * 10 + i) * 0.055;
            const q = taruh(t, d, 0.35);
            return <Benda key={i} p={{ x: 58 + i * 86, y: 594 + b * 236, s: q, r: 7 * Math.sin(t * 4 + i) * Math.exp(-Math.max(0, t - d) * 1.3) }} w={132} h={150} asal="50% 10%"><Gamis w={132} warnaKain={v.k} /></Benda>;
          })}
        </div>
      ))}
      <SariPanggung t={t} p={{ x: 170, y: 1060, s: 1.05 }} raut="senang" lirik={t > 41 ? 0 : 0.8} lirikY={t > 41 ? 0 : 0.6} />
      <MejaRendah y={1380} />
      {/* laptop menutup */}
      <svg width="420" height="280" viewBox="0 0 420 280" style={{ position: "absolute", left: 510, top: 1112, overflow: "visible" }} aria-hidden>
        <g transform={`translate(0 ${250 * tutup}) scale(1 ${Math.max(0.05, 1 - tutup)})`}>
          <rect x="30" y="0" width="360" height="250" rx="16" fill="#3E3D48" />
          <rect x="44" y="14" width="332" height="222" rx="8" fill={warna.kertas} />
          {Array.from({ length: 5 }, (_, i) => <rect key={i} x="62" y={34 + i * 40} width="296" height="24" rx="6" fill={i ? warna.mailer : warna.navyTerang} />)}
        </g>
        <rect x="0" y="248" width="420" height="26" rx="12" fill={warna.mailerTua} />
      </svg>
      <LenganJangkau z={6} dari={[420, 1340]} ke={[690, 1120 + 236 * tutup]} p={maju01(t, 39.85, 0.3) - maju01(t, 40.75, 0.3)} tebal={52} lengkung={-50} />
    </div>
  );
};

const Panggung: React.FC<{ t: number }> = ({ t }) => {
  const mundur = maju01(t, 40.9, 1.7, halus);
  const getar = sentakan(t, 23.2, 9);
  return (
    <AbsoluteFill style={{ transform: `translateY(${getar}px) scale(${1 - 0.04 * mundur})`, transformOrigin: "510px 1100px" }}>
      <Gulungan t={t} />
      <Kotak80 t={t} />
      <Mengetik t={t} />
      <Laptop t={t} />
      <Ritsleting t={t} />
      <Berjajar t={t} />
    </AbsoluteFill>
  );
};

const EFEK: EfekSuara[] = [
  ["kertas", 0.02, 0.45, 0.9], ["kertas", 0.55, 0.4], ["kertas", 1.1, 0.34, 1.1], ["jatuh", 1.95, 0.3, 1.2], ["sedot", 2.58, 0.22], ...KAIN.map((_, i) => ["ketuk", 3.55 + i * 0.16, 0.3, 1 + i * 0.07] as EfekSuara), ...SIZE.map((_, i) => ["ketuk", 4.88 + i * 0.13, 0.2, 1.3 + i * 0.06] as EfekSuara),
  ...KOLOM.map(([, d], i) => ["kertas", d, 0.3, 1 + i * 0.08] as EfekSuara), ["cap", 8.15, 0.4], ["sedot", 9.8, 0.22], ...Array.from({ length: 19 }, (_, i) => ["ketuk", 10.42 + i * 0.122, 0.2, 1.25 + (i % 4) * 0.08] as EfekSuara), ["sedot", 12.95, 0.22, 0.9], ["salah", 13.5, 0.34], ["ketuk", 14.66, 0.3, 0.9],
  ["sedot", 16.4, 0.22], ["ketuk", 17.75, 0.42], ...Array.from({ length: 7 }, (_, i) => ["ketuk", 18.95 + i * 0.1, 0.16, 1.1 + i * 0.05] as EfekSuara), ...Array.from({ length: 6 }, (_, i) => ["ketuk", 22.0 + i * 0.08, 0.22, 1.4] as EfekSuara), ["sedot", 22.75, 0.26], ["jatuh", 23.18, 0.34, 1.2],
  ...Array.from({ length: 20 }, (_, i) => ["ketuk", 23.38 + i * 0.05, 0.15, 1.2 + i * 0.045] as EfekSuara), ["jatuh", 24.5, 0.34, 1.3], ["bip", 24.95, 0.3, 1.2], ["ketuk", 28.5, 0.42], ["sedot", 28.65, 0.24], ["ketuk", 31.35, 0.28, 1.3], ...Array.from({ length: 7 }, (_, i) => ["ketuk", 32.25 + i * 0.05, 0.17, 1.3 + i * 0.05] as EfekSuara), ["bip", 32.75, 0.26, 1.3],
  ["sedot", 33.0, 0.22, 0.9], ["salah", 35.15, 0.3], ["ketuk", 36.55, 0.34, 1.3], ...Array.from({ length: 12 }, (_, i) => ["ketuk", 37.0 + i * 0.04, 0.15, 1.8 - i * 0.04] as EfekSuara), ["bip", 37.6, 0.32, 1.3], ["sedot", 38.2, 0.2], ...Array.from({ length: 10 }, (_, i) => ["ketuk", 38.55 + i * 0.11, 0.14, 1 + i * 0.05] as EfekSuara), ["saklar", 40.58, 0.4, 0.8],
];

export const DuaPuluhVarianSatuSatu: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Latar varian="navy">
      <Panggung t={t} />
      <Judul t={t} dari={-1} sampai={2.55} baris={["Dua puluh varian,", "diisi satu-satu?"]} stabilo="satu-satu?" ukuran={100} />
      <Judul t={t} dari={3.02} sampai={5.65} baris={["Empat warna,", "lima ukuran"]} ukuran={106} />
      <Judul t={t} dari={5.79} sampai={9.75} baris={["Harga, modal,", "berat, dan stok"]} ukuran={104} />
      <Judul t={t} dari={10.0} sampai={12.7} baris={["Diketik", "dari atas"]} ukuran={106} />
      <Judul t={t} dari={12.85} sampai={15.95} baris={["Mau selesai,", "baru kelihatan"]} ukuran={106} />
      <Judul t={t} dari={16.35} sampai={19.95} baris={["Di laptop, buka", "Tambah Produk v2"]} ukuran={98} />
      <Judul t={t} dari={20.14} sampai={21.85} baris={["Tabelnya", "seperti Excel"]} ukuran={106} />
      <Judul t={t} dari={21.97} sampai={26.2} baris={["Ketik sekali,", "tarik ke bawah"]} ukuran={104} />
      <Judul t={t} dari={26.4} sampai={30.95} baris={["XXL lebih mahal?", "Klik XXL"]} ukuran={104} />
      <Judul t={t} dari={31.13} sampai={33.25} baris={["Ganti harganya,", "tarik lagi"]} ukuran={104} />
      <Judul t={t} dari={33.43} sampai={35.9} baris={["Nolnya kurang?", "Jadi kuning"]} ukuran={104} />
      <Judul t={t} dari={36.02} sampai={38.2} baris={["Ketahuan", "sebelum disimpan"]} ukuran={98} />
      <Judul t={t} dari={38.4} sampai={A.akhir + 1} baris={["Biasanya", "berapa varian?"]} ukuran={106} />
      <BarisAjakan t={t} pada={41.01} />
      <Audio src={staticFile("suara/konten/R47-dua-puluh-varian-satu-satu-narasi-laras.mp3")} />
      <DaftarEfek daftar={EFEK} />
      <SisipOutro setelah={DURASI_ISI} />
    </Latar>
  );
};
