/**
 * R19 · Siapa sudah bayar berapa? — naskah: `naskah/R19-siapa-sudah-bayar-berapa.md`. Episode 19 serial "Sehari Jadi Admin PO".
 * Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: tagihan sepanjang layar (1 ruas = Rp100.000) terlipat satu
 * bagian tiap pembayaran, sampai tinggal secuil: sisa tagihannya.
 */
import { memo } from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { detik, FPS, gayaBadan, gayaJudul, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { durasiDenganOutro, Kertas, Latar, LayarHP, SisipOutro } from "../komponen";
import { Benda, CangkirTeh, Kalkulator, LampuMeja, lintasan, maju01, Orang, taruh } from "../komponen/analogi";
import { KartuAngka, MERAH, Plakat } from "./reels/benda";
import { BarisAjakan, cepat, ChatBesar, DaftarEfek, type EfekSuara, halus, Judul, KepalaToko, lurus, Meja, rp, SariPanggung, sentakan } from "./reels/bersama";

/** Awal adegan dari waktu kata `R19-siapa-sudah-bayar-berapa-narasi-laras.mp3` (40,32 dtk). */
const A = { akhir: 40.8 } as const;
const DURASI_ISI = detik(A.akhir);
export const DURASI_SIAPA_SUDAH_BAYAR = durasiDenganOutro(DURASI_ISI);

// ───────────────────────── Data: satu hitungan untuk semua adegan ─────────────────────────

const TOTAL = 1_200_000;
const RUAS = 100_000;
const BAYAR = [
  { cara: "DP", tgl: "2 Des", n: 300_000 },
  { cara: "Saldo", tgl: "9 Des", n: 200_000 },
  { cara: "Transfer", tgl: "16 Des", n: 400_000 },
] as const;
const SISA = TOTAL - BAYAR.reduce((j, b) => j + b.n, 0);

// ───────────────────────── Benda episode ini: tiga catatan di tiga tempat ─────────────────────────

/** Sobekan buku tulis, kertas tempel, dan bukti di chat; semuanya 380 × 270. */
const Catatan = memo<{ ke: number }>(({ ke }) => {
  const b = BAYAR[ke];
  const isi = (
    <>
      <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 44, display: "flex", justifyContent: "space-between" }}><span>{b.cara}</span><span style={{ ...gayaBadan, fontWeight: 600, fontSize: 38 }}>{b.tgl}</span></div>
      <div style={{ ...gayaJudul, fontSize: 56, lineHeight: 1.2, marginTop: 16, color: ke === 1 ? warna.tinta : warna.navy }}>{rp(b.n)}</div>
    </>
  );
  if (ke === 0)
    return (
      <Kertas style={{ position: "relative", width: 380, height: 270, boxSizing: "border-box", padding: "70px 28px 0 28px", backgroundImage: `repeating-linear-gradient(180deg, transparent 0 51px, ${warna.mailerTua} 51px 54px)` }}>
        {Array.from({ length: 9 }, (_, i) => <span key={i} style={{ position: "absolute", left: 24 + i * 40, top: 14, width: 18, height: 26, borderRadius: 9, backgroundColor: warna.navyGelap }} />)}
        {isi}
      </Kertas>
    );
  if (ke === 1)
    return (
      <div style={{ position: "relative", width: 380, height: 270, boxSizing: "border-box", padding: "62px 28px 0", backgroundColor: "#FFF3A0", color: warna.tinta, borderRadius: "4px 4px 60px 4px", boxShadow: "0 28px 46px -20px rgba(8,6,40,0.8)" }}>
        <div style={{ position: "absolute", left: 120, top: -18, width: 140, height: 46, backgroundColor: "rgba(203,207,218,0.85)" }} />
        {isi}
      </div>
    );
  return <div style={{ width: 380, height: 270, boxSizing: "border-box", padding: "52px 30px 0", borderRadius: "36px 36px 36px 8px", backgroundColor: warna.kertas, boxShadow: "0 28px 46px -20px rgba(8,6,40,0.8)", color: warna.tinta }}>{isi}</div>;
});
Catatan.displayName = "Catatan";

/** Struk hook: nama dan tanda tanya. */
const Struk: React.FC<{ nama: string }> = ({ nama }) => (
  <Kertas style={{ width: 270, height: 190, boxSizing: "border-box", padding: "26px 10px", textAlign: "center" }}>
    <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 38, whiteSpace: "nowrap" }}>{nama}</div>
    <div style={{ ...gayaJudul, fontSize: 76, lineHeight: 1.25, color: MERAH }}>Rp ?</div>
  </Kertas>
);

// ───────────────────────── Hook: struk di mana-mana ─────────────────────────

const STRUK = [["Butik Aisyah", 58, 620, -6], ["Gamis Nia", 688, 600, 6], ["Rumah Sekar", 54, 880, 4], ["Toko Melati", 690, 870, -5], ["Dua Putri", 56, 1290, -4], ["Rahma Hijab", 692, 1290, 4]] as const;
const Hook: React.FC<{ t: number }> = ({ t }) => {
  if (t > 2.7) return null;
  const pergi = maju01(t, 2.0, 0.4, cepat);
  const angka = ["300.000", "500.000", "?", "900.000", "0", "?"][Math.floor(t / 0.22) % 6];
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateY(${1500 * pergi}px)` }}>
      <SariPanggung t={t} p={{ x: 325, y: 660, s: 1.37 }} raut="kaget" lirik={Math.sin(t * 7)} tepuk={maju01(t, 0.7, 0.3)} />
      <Meja />
      {STRUK.map(([n, x, y, r], i) => <Benda key={n} z={3} p={{ x, y: y + Math.sin(t * 5 + i * 1.3) * 12, r: r + Math.sin(t * 4 + i) * 3 }} w={270} h={190}><Struk nama={n} /></Benda>)}
      <Benda z={4} p={{ x: 280, y: 1125, s: 0.84 }} w={460} h={230}><Kalkulator layar={angka} tekan={Math.floor(t / 0.14) % 10} /></Benda>
    </div>
  );
};

// ───────────────────────── Masalah: tiga kali bayar, tiga tempat ─────────────────────────

const DATANG = [3.2, 5.2, 6.55] as const;
const TEMPAT = [{ x: 60, y: 540, r: -4 }, { x: 570, y: 560, r: 5 }, { x: 480, y: 910, r: -2 }] as const;
const TigaKali: React.FC<{ t: number }> = ({ t }) => {
  if (t < 2.1 || t > 9.9) return null;
  const pergi = maju01(t, 9.15, 0.4, cepat);
  const lompat = DATANG.reduce((j, d) => j + (t > d - 0.35 && t < d + 0.15 ? Math.sin(((t - d + 0.35) / 0.5) * Math.PI) : 0), 0);
  const belum = taruh(t, 7.95, 0.35);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${-1200 * pergi}px)` }}>
      <Benda p={{ x: 90 - 700 * (1 - maju01(t, 2.35, 0.45)), y: 915 - 70 * lompat, s: 1.35 }} w={220} h={250} asal="0 0"><Orang warnaKain="olive" baju="krem" badan={400} /></Benda>
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${100 + 800 * (1 - maju01(t, 2.25, 0.4))}px)` }}><Meja kanan={1700} /></div>
      <Benda z={5} p={{ x: 60, y: 1300, s: taruh(t, 2.6, 0.3) }} w={360} h={100}><Plakat w={360} h={100} ukuran={50}>Rumah Sekar</Plakat></Benda>
      {DATANG.map((d, i) => {
        const p = lintasan(t, [[d - 0.12, { x: 30, y: 900, s: 0.25, r: -30 }], [d + 0.36, { ...TEMPAT[i], s: 1 }, 90]]);
        return t > d - 0.12 ? <Benda key={d} z={4} p={p} w={380} h={270}><Catatan ke={i} /></Benda> : null;
      })}
      {belum > 0 ? <Benda z={6} p={{ x: 480, y: 1290, s: belum }} w={480} h={120}><Plakat w={480} h={120} ukuran={56} merah>Belum semuanya</Plakat></Benda> : null}
    </div>
  );
};

// ───────────────────────── Puncak: buka satu per satu, hitung lagi ─────────────────────────

const LIHAT = [12.7, 13.05, 13.4] as const;
const SEBAR = [{ x: 66, y: 705, r: -6 }, { x: 648, y: 705, r: 6 }, { x: 66, y: 925, r: 3 }] as const;
const HitungLagi: React.FC<{ t: number }> = ({ t }) => {
  if (t < 9.1 || t > 16.0) return null;
  const masuk = maju01(t, 9.4, 0.4);
  const pergi = maju01(t, 15.35, 0.4, cepat);
  const chat = taruh(t, 10.1, 0.35);
  // angka kalkulator: tersusun, lalu terhapus dan mulai dari nol
  const layar = t < 12.75 ? "0" : t < 13.1 ? "300.000" : t < 13.45 ? "500.000" : t < 14.2 ? "900.000" : t < 14.85 ? "0" : t < 15.1 ? "300.000" : "0";
  const lihat = LIHAT.findIndex((d) => t > d && t < d + 0.35);
  const lirik = t < 11.2 ? 0 : lihat === 1 ? 1 : lihat >= 0 ? -1 : Math.sin(t * 6) * 0.8;
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateY(${1400 * (1 - masuk) + 1500 * pergi}px)` }}>
      <SariPanggung t={t} p={{ x: 350, y: 775, s: 1.22 }} raut={t < 11.2 ? "biasa" : t > 14.1 ? "kaget" : "lelah"} lirik={lirik} lirikY={t > 13.8 ? 1 : 0} />
      <div style={{ position: "absolute", inset: 0, transform: "translateY(40px)" }}><Meja /></div>
      {SEBAR.map((q, i) => {
        const p = taruh(t, 11.75 + i * 0.16, 0.35);
        const sorot = maju01(t, LIHAT[i], 0.12) * (1 - maju01(t, LIHAT[i] + 0.3, 0.15));
        return p > 0 ? <Benda key={i} z={sorot > 0.1 ? 6 : 4} p={{ x: q.x - 40, y: q.y + 20, r: q.r * (1 - sorot), s: p * (0.72 + 0.16 * sorot) }} w={380} h={270}><Catatan ke={i} /></Benda> : null;
      })}
      <Benda z={5} p={{ x: 280, y: 1200, s: 1.2 }} w={460} h={230}><Kalkulator layar={layar} tekan={t > 12.4 ? Math.floor(t / 0.13) % 10 : -1} /></Benda>
      {chat > 0 ? <Benda z={7} p={{ x: 130, y: 515, s: chat }} w={760} h={190} asal="0 100%"><ChatBesar nama="Rumah Sekar" pesan="Sisaku berapa, Kak?" w={760} ukuran={64} /></Benda> : null}
    </div>
  );
};

// ───────────────────────── Caranya: catatan masuk ke tagihan ─────────────────────────

const MASUK = [19.3, 20.15, 20.95] as const;
const BarisBayar: React.FC<{ ke: number; p: number; tgl: number }> = ({ ke, p, tgl }) => (
  <div style={{ height: 124, marginBottom: 14, borderRadius: 14, boxSizing: "border-box", padding: "0 26px", backgroundColor: warna.navyLembut, border: `3px solid ${warna.navyTerang}`, display: "flex", alignItems: "center", justifyContent: "space-between", opacity: Math.min(1, p * 2), transform: `scale(${0.8 + 0.2 * p})` }}>
    <div>
      <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 44, lineHeight: 1.15 }}>{BAYAR[ke].cara}</div>
      <div style={{ ...gayaBadan, fontWeight: 700, fontSize: 36, lineHeight: 1.2, display: "inline-block", padding: "0 8px", marginLeft: -8, borderRadius: 6, backgroundImage: `linear-gradient(${warna.stabilo}, ${warna.stabilo})`, backgroundRepeat: "no-repeat", backgroundSize: `${tgl * 100}% 100%` }}>{BAYAR[ke].tgl}</div>
    </div>
    <div style={{ ...gayaJudul, fontSize: 50, color: warna.navy }}>{rp(BAYAR[ke].n)}</div>
  </div>
);

const IsiTagihan: React.FC<{ t: number }> = ({ t }) => (
  <div style={{ position: "absolute", inset: "70px 0 0 0", backgroundColor: warna.mailer }}>
    <KepalaToko judul="Detail Tagihan" />
    <div style={{ padding: "24px 26px" }}>
      <div style={{ backgroundColor: warna.kertas, borderRadius: 16, padding: "22px 26px 24px" }}>
        <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 46 }}>Rumah Sekar</div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 8 }}><span style={{ ...gayaBadan, fontWeight: 600, fontSize: 36, whiteSpace: "nowrap" }}>Total tagihan</span><span style={{ ...gayaJudul, fontSize: 46, color: warna.navy }}>{rp(TOTAL)}</span></div>
      </div>
      <div style={{ backgroundColor: warna.kertas, borderRadius: 16, padding: "20px 22px 10px", marginTop: 20, height: 480, boxSizing: "border-box" }}>
        <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 46, marginBottom: 14 }}>Pembayaran</div>
        {MASUK.map((d, i) => (t > d + 0.34 ? <BarisBayar key={d} ke={i} p={taruh(t, d + 0.34, 0.28)} tgl={maju01(t, 22.05 + i * 0.16, 0.22)} /> : <div key={d} style={{ height: 124, marginBottom: 14, borderRadius: 14, boxSizing: "border-box", border: `4px dashed ${warna.mailerTua}` }} />))}
      </div>
    </div>
  </div>
);

const KIPAS = [{ x: 30, y: 1270-32, r: -9 }, { x: 320, y: 1300-32, r: 2 }, { x: 610, y: 1270-32, r: 9 }] as const;
const Tercatat: React.FC<{ t: number }> = ({ t }) => {
  if (t < 15.4 || t > 23.7) return null;
  const pergi = maju01(t, 22.95, 0.45, cepat);
  const p = lintasan(t, [[15.6, { x: 160, y: 2000, s: 1.06, r: 5 }], [16.2, { x: 160, y: 520, s: 1.06 }]]);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateY(${1500 * pergi}px)` }}>
      <Benda p={p} w={660} h={1360} asal="0 0"><LayarHP jam="09.10" latarLayar={warna.mailer}><IsiTagihan t={t} /></LayarHP></Benda>
      {MASUK.map((d, i) => {
        if (t < 16.7 || t > d + 0.36) return null;
        const q = KIPAS[i];
        const ayun = Math.sin(t * 3 + i) * 5;
        const k = lintasan(t, [[16.75 + i * 0.12, { x: q.x, y: 2100, s: 0.85, r: q.r * 3 }], [17.3 + i * 0.12, { x: q.x, y: q.y, s: 0.85, r: q.r }], [d - 0.1, { x: q.x, y: q.y, s: 0.85, r: q.r }], [d + 0.36, { x: 320, y: 860 + i * 146, s: 0.7 }, 60]]);
        return <Benda key={d} z={5 + i} p={{ ...k, y: k.y + (t < d - 0.1 ? ayun : 0) }} w={380} h={270}><Catatan ke={i} /></Benda>;
      })}
    </div>
  );
};

// ───────────────────────── Kejutan: kertas panjang terlipat ─────────────────────────

const TR = 72;
/** Lipatan dari bawah: DP, saldo, lalu transfer. */
const LIPAT = [25.25, 26.05, 28.0] as const;
const Terlipat: React.FC<{ t: number }> = ({ t }) => {
  if (t < 22.9 || t > 30.4) return null;
  const turun = maju01(t, 23.35, 0.7, halus);
  const pergi = maju01(t, 29.75, 0.4, cepat);
  const lipat = LIPAT.map((d) => maju01(t, d, 0.5, halus));
  const sisa = TOTAL - BAYAR.reduce((j, b, i) => j + b.n * maju01(t, LIPAT[i] + 0.1, 0.4, lurus), 0);
  const kecil = maju01(t, 28.55, 0.45, halus);
  const bagian = [...BAYAR].map((b, i) => ({ ...b, i })).reverse();
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${-1200 * pergi}px)` }}>
      <SariPanggung t={t} p={{ x: 590 + 700 * (1 - maju01(t, 23.4, 0.45)), y: 1090, s: 1.5 }} raut={t > 28.4 ? "senang" : t < 25.3 ? "kaget" : "biasa"} lirik={-1} lirikY={t > 28 ? -0.6 : 0.4} />
      <div style={{ position: "absolute", left: 60, top: 520, width: 500, height: 18, borderRadius: 9, backgroundColor: warna.mailerTua, zIndex: 4, opacity: maju01(t, 23.2, 0.2) }} />
      <Benda z={3} p={{ x: 80, y: 530, s: 1 + 0.06 * kecil, r: Math.sin(t * 2.2) * 0.7 }} w={460} h={980} asal="50% 0">
        <div style={{ height: 990 * turun, overflow: turun < 1 ? "hidden" : "visible" }}>
          <div style={{ height: 116, backgroundColor: warna.kertas, boxSizing: "border-box", padding: "26px 28px 0", ...gayaSemiPadat, fontWeight: 700, fontSize: 48, color: warna.tinta }}>Rumah Sekar</div>
          <div style={{ height: (SISA / RUAS) * TR, backgroundColor: kecil > 0.5 ? warna.stabilo : warna.kertas, position: "relative", boxShadow: `0 ${6 + 5 * lipat.reduce((j, u) => j + u, 0)}px 0 ${warna.mailerTua}, 0 40px 50px -20px rgba(8,6,40,0.8)` }}>
            <Garis n={SISA / RUAS} />
            <div style={{ position: "absolute", left: 28, top: 36, opacity: kecil, color: warna.tinta }}><div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 44 }}>Sisa tagihan</div><div style={{ ...gayaJudul, fontSize: 64, lineHeight: 1.2 }}>{rp(SISA)}</div></div>
          </div>
          {bagian.map((b) => {
            const u = lipat[b.i];
            const tinggi = (b.n / RUAS) * TR;
            return u >= 1 ? null : (
              <div key={b.cara} style={{ height: tinggi, perspective: 1100 }}>
                <div style={{ height: tinggi, position: "relative", backgroundColor: warna.kertas, transformOrigin: "50% 0", transform: `rotateX(${-u * 100}deg)`, opacity: u > 0.88 ? 0 : 1, borderTop: `4px dashed ${warna.navyTerang}`, boxSizing: "border-box" }}>
                  <Garis n={b.n / RUAS} />
                  <div style={{ position: "absolute", left: 28, top: tinggi / 2 - 56, color: warna.tinta }}><div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 42, lineHeight: 1.15 }}>{b.cara}</div><div style={{ ...gayaJudul, fontSize: 56, lineHeight: 1.15, color: warna.navy }}>{rp(b.n)}</div></div>
                </div>
              </div>
            );
          })}
        </div>
      </Benda>
      <Benda z={5} p={{ x: 572, y: 560, s: taruh(t, 23.95, 0.35) }} w={385} h={200}><KartuAngka judul={sisa >= TOTAL ? "Total tagihan" : "Sisa tagihan"} angka={rp(Math.round(sisa / RUAS) * RUAS)} w={385} h={200} ukuran={57} ukuranJudul={42} /></Benda>
      {BAYAR.map((b, i) => {
        const p = taruh(t, LIPAT[i] + 0.3, 0.3);
        return p > 0 ? <Benda key={b.cara} z={5} p={{ x: 572, y: 785 + i * 96, s: p }} w={385} h={82}><Plakat w={385} h={82} ukuran={36} navy>{b.cara} −{rp(b.n)}</Plakat></Benda> : null;
      })}
    </div>
  );
};
/** Garis ruas Rp100.000 di tepi kanan kertas. */
const Garis: React.FC<{ n: number }> = ({ n }) => (
  <>{Array.from({ length: n }, (_, i) => <div key={i} style={{ position: "absolute", right: 0, top: i * TR + TR / 2, width: i % 3 === 1 ? 64 : 40, height: 5, backgroundColor: tintaPudar(0.28) }} />)}</>
);

// ───────────────────────── Hasil: Rumah Sekar lihat sendiri ─────────────────────────

const LihatSendiri: React.FC<{ t: number }> = ({ t }) => {
  if (t < 29.7 || t > 35.9) return null;
  const pergi = maju01(t, 35.05, 0.4, cepat);
  const hp = lintasan(t, [[29.9, { x: 60, y: 2000, s: 0.93, r: -4 }], [30.5, { x: 60, y: 530, s: 0.93 }]]);
  const sorot = maju01(t, 31.45, 0.25);
  const kempis = maju01(t, 33.65, 0.9, lurus);
  const g = taruh(t, 30.75, 0.35);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${-1200 * pergi}px)` }}>
      <Benda p={{ x: 690 + 600 * (1 - maju01(t, 30.2, 0.45)), y: 1080 + (t > 34.2 ? -Math.abs(Math.sin((t - 34.2) * 7)) * 18 : 0), s: 1.45 }} w={220} h={250} asal="0 0"><Orang warnaKain="olive" baju="krem" badan={500} /></Benda>
      <Benda z={3} p={hp} w={660} h={1360} asal="0 0">
        <LayarHP jam="09.24" latarLayar={warna.mailer}>
          <div style={{ position: "absolute", inset: "70px 0 0 0", backgroundColor: warna.mailer }}>
            <KepalaToko judul="Tagihan Saya" />
            <div style={{ margin: "26px 26px 0", backgroundColor: warna.kertas, borderRadius: 16, padding: "24px 28px 28px" }}>
              {[["Total tagihan", TOTAL], ...BAYAR.map((b) => [b.cara, -b.n] as const)].map(([l, n], i) => (
                <div key={l} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", height: 92, borderBottom: `3px solid ${warna.mailer}` }}><span style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 36, whiteSpace: "nowrap" }}>{l}</span><span style={{ ...gayaJudul, fontSize: 42, color: i ? tintaPudar(0.75) : warna.navy }}>{(n as number) < 0 ? `−${rp(-(n as number))}` : rp(n as number)}</span></div>
              ))}
              <div style={{ marginTop: 26, borderRadius: 14, padding: "20px 26px 24px", backgroundColor: sorot > 0.5 ? warna.stabilo : warna.navyLembut, transform: `scale(${1 + 0.05 * Math.sin(sorot * Math.PI)})` }}><div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 46 }}>Sisa tagihan</div><div style={{ ...gayaJudul, fontSize: 76, lineHeight: 1.15, color: warna.tinta }}>{rp(SISA)}</div></div>
            </div>
          </div>
        </LayarHP>
      </Benda>
      {g > 0 && kempis < 1 ? (
        <Benda z={5} p={{ x: 626 + Math.sin(kempis * 16) * 90 * kempis, y: 830 - 520 * kempis * kempis, s: g * (1 - 0.8 * kempis), r: Math.sin(kempis * 20) * 40 * kempis }} w={330} h={190} asal="70% 100%">
          <div style={{ ...gayaSemiPadat, fontWeight: 700, width: 330, height: 180, borderRadius: "40px 40px 10px 40px", backgroundColor: warna.kertas, color: warna.tinta, fontSize: 54, lineHeight: 1.15, display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", boxShadow: "0 24px 40px -16px rgba(8,6,40,0.85)" }}>Sisaku<br />berapa?</div>
        </Benda>
      ) : null}
    </div>
  );
};

// ───────────────────────── Ajakan: kalkulator masuk laci ─────────────────────────

const Beres: React.FC<{ t: number }> = ({ t }) => {
  if (t < 35) return null;
  const m = maju01(t, 35.3, 0.5);
  const turun = maju01(t, 36.6, 0.65, halus);
  const buka = maju01(t, 36.0, 0.35) * (1 - maju01(t, 37.35, 0.35, cepat));
  return (
    <>
      <Benda p={{ x: 730 + 700 * (1 - m), y: 704 }} w={240} h={420}><LampuMeja nyala={1} /></Benda>
      <SariPanggung t={t} p={{ x: 335 - 900 * (1 - m), y: 650, s: 1.4 }} raut="senang" lirikY={t > 36.3 && t < 37.6 ? 1 : 0} />
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${900 * (1 - maju01(t, 35.2, 0.4))}px)` }}>
        <Meja />
        <div style={{ position: "absolute", left: 230, top: 1196, width: 560, height: 160, borderRadius: 14, backgroundColor: "#0A0833", overflow: "hidden" }} />
      </div>
      <div style={{ position: "absolute", left: 230, width: 560, top: 700, height: 656, overflow: "hidden", zIndex: 3 }}>
        {t < 37.7 ? <Benda p={{ x: 50, y: 250 + 300 * turun - 1000 * (1 - maju01(t, 35.5, 0.35)), s: 1 - 0.1 * turun }} w={460} h={230}><Kalkulator layar="0" /></Benda> : null}
      </div>
      <div style={{ position: "absolute", left: 220, top: 1190 + 96 * buka + 900 * (1 - maju01(t, 35.2, 0.4)), width: 580, height: 176, borderRadius: 14, zIndex: 4, backgroundColor: "#2B2597", borderTop: `10px solid ${warna.navyTerang}`, boxSizing: "border-box" }}><div style={{ margin: "56px auto 0", width: 170, height: 24, borderRadius: 12, backgroundColor: warna.mailerTua }} /></div>
      <Benda z={2} p={{ x: 90 - 500 * (1 - m), y: 912 }} w={190} h={220}><CangkirTeh t={t} /></Benda>
      <Benda z={5} p={{ x: 130, y: 1372, s: taruh(t, 37.75, 0.35) }} w={760} h={115}><Plakat w={760} h={115} ukuran={58}>Sisanya sudah dihitung</Plakat></Benda>
    </>
  );
};

const Panggung: React.FC<{ t: number }> = ({ t }) => {
  const mundur = maju01(t, 38.4, 1.6, halus);
  const getar = sentakan(t, 14.2, 8) + LIPAT.reduce((j, d) => j + sentakan(t, d + 0.45, 9), 0) + sentakan(t, 37.7, 7);
  return (
    <AbsoluteFill style={{ transform: `translateY(${getar}px) scale(${1 - 0.05 * mundur})`, transformOrigin: "510px 1180px" }}>
      <Hook t={t} />
      <TigaKali t={t} />
      <HitungLagi t={t} />
      <Tercatat t={t} />
      <Terlipat t={t} />
      <LihatSendiri t={t} />
      <Beres t={t} />
    </AbsoluteFill>
  );
};

const EFEK: EfekSuara[] = [
  ["kertas", 0.05, 0.36], ...Array.from({ length: 8 }, (_, i) => ["ketuk", 0.15 + i * 0.2, 0.2, 1.3 + (i % 3) * 0.08] as EfekSuara), ["cap", 0.95, 0.3], ["sedot", 2.0, 0.16],
  ["langkah", 2.5, 0.26], ...DATANG.map((d, i) => ["kertas", d + 0.2, 0.42, 0.95 + i * 0.08] as EfekSuara), ["cap", 8.0, 0.34],
  ["sedot", 9.2, 0.16], ["bip", 10.1, 0.34], ...[0, 1, 2].map((i) => ["kertas", 11.75 + i * 0.16, 0.26] as EfekSuara), ...Array.from({ length: 12 }, (_, i) => ["ketuk", 12.5 + i * 0.13, 0.2, 1.3] as EfekSuara), ["salah", 14.2, 0.26], ["salah", 15.1, 0.18, 0.9],
  ["sedot", 15.5, 0.16], ...MASUK.map((d, i) => ["cap", d + 0.36, 0.42, 1 + i * 0.08] as EfekSuara), ...[0, 1, 2].map((i) => ["ketuk", 22.08 + i * 0.16, 0.24, 1.2 + i * 0.1] as EfekSuara),
  ["kertas", 23.35, 0.5, 0.75], ...LIPAT.map((d) => ["kertas", d, 0.55, 0.85] as EfekSuara), ...LIPAT.map((d, i) => ["cap", d + 0.45, 0.45, 1 + i * 0.08] as EfekSuara), ["bip", 28.75, 0.34, 1.2],
  ["sedot", 29.8, 0.16], ["langkah", 30.5, 0.24], ["ketuk", 31.5, 0.36, 1.2], ["sedot", 33.65, 0.36, 0.8], ["sedot", 35.1, 0.16], ["saklar", 36.05, 0.3], ["jatuh", 37.05, 0.36], ["cap", 37.68, 0.44], ["langkah", 37.8, 0.24],
];

export const SiapaSudahBayarBerapa: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Latar varian="navy">
      <Panggung t={t} />
      <Judul t={t} dari={-1} sampai={2.0} baris={["Siapa sudah", "bayar berapa?"]} stabilo="berapa?" ukuran={112} />
      <Judul t={t} dari={2.4} sampai={9.15} baris={["Rumah Sekar", "bayar tiga kali"]} ukuran={106} />
      <Judul t={t} dari={9.55} sampai={13.95} baris={["Buka catatan", "satu per satu"]} ukuran={102} />
      <Judul t={t} dari={14.05} sampai={15.45} baris={["Hitung lagi", "dari awal"]} stabilo="awal" ukuran={106} />
      <Judul t={t} dari={15.85} sampai={22.95} baris={["Semua tercatat", "di tagihannya"]} ukuran={102} />
      <Judul t={t} dari={23.3} sampai={28.0} baris={["Tiap bayar,", "sisanya berkurang"]} ukuran={98} />
      <Judul t={t} dari={28.1} sampai={29.75} baris={["Tinggal", rp(SISA)]} stabilo={rp(SISA)} ukuran={112} />
      <Judul t={t} dari={30.1} sampai={35.05} baris={["Sisanya bisa", "dilihat sendiri"]} ukuran={102} />
      <Judul t={t} dari={35.5} sampai={A.akhir + 1} baris={["Sisa tagihan", "masih manual?"]} stabilo="manual?" ukuran={104} />
      <BarisAjakan t={t} pada={38.4} />
      <Audio src={staticFile("suara/konten/R19-siapa-sudah-bayar-berapa-narasi-laras.mp3")} />
      <DaftarEfek daftar={EFEK} />
      <SisipOutro setelah={DURASI_ISI} />
    </Latar>
  );
};
