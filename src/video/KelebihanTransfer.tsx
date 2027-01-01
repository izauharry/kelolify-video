/**
 * R54 · Kelebihan transfer, dicatat di mana? — naskah: `naskah/R54-kelebihan-transfer-dicatat-di-mana.md`.
 * Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: uang yang lebih melipat dirinya jadi pesawat kertas, lalu
 * mendarat di saldo Rumah Sekar.
 */
import { detik, gayaBadan, gayaJudul, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { durasiDenganOutro, Kertas } from "../komponen";
import { Benda, Kalender, Kalkulator, Kardus, lintasan, maju01, Orang, taruh, TitikKlik, Uang } from "../komponen/analogi";
import { LenganJangkau } from "./reels/alat";
import { Lipatan, MejaRendah, Plakat } from "./reels/benda";
import { ChatBesar, cepat, type EfekSuara, halus, KepalaToko, lurus, SariPanggung, sentakan, TombolHP } from "./reels/bersama";
import { Adegan, HpDi, RakitReels } from "./reels/panggung";

const AKHIR = 38.85;
export const DURASI_KELEBIHAN = durasiDenganOutro(detik(AKHIR));

/** Kertas tempel kecil, 250 × 220. */
const Tempel: React.FC<{ w?: number; tulis?: number }> = ({ w = 250, tulis = 1 }) => (
  <div style={{ width: w, height: w * 0.86, backgroundColor: warna.stabilo, boxShadow: "0 16px 26px -12px rgba(8,6,40,0.8)", boxSizing: "border-box", padding: w * 0.09, overflow: "hidden" }}>
    {["Rumah Sekar", "lebih", "50 ribu"].map((b, i) => <div key={b} style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: w * 0.132, lineHeight: 1.35, color: warna.tinta, whiteSpace: "nowrap", overflow: "hidden", width: `${100 * Math.min(1, Math.max(0, tulis * 3 - i))}%` }}>{b}</div>)}
  </div>
);

/** Pesawat kertas menghadap kanan, 230 × 130. */
const Pesawat: React.FC<{ w?: number }> = ({ w = 230 }) => (
  <svg width={w} height={(w * 130) / 230} viewBox="0 0 230 130" style={{ display: "block", overflow: "visible", filter: "drop-shadow(0 14px 12px rgba(8,6,40,0.5))" }} aria-hidden>
    <path d="M226 62 L4 6 L56 62 Z" fill={warna.navyLembut} stroke={warna.navyTerang} strokeWidth="5" strokeLinejoin="round" />
    <path d="M226 62 L56 62 L66 122 L96 80 Z" fill={warna.navyTerang} /><path d="M226 62 L96 80 L120 112 Z" fill={warna.navyLembut} stroke={warna.navyTerang} strokeWidth="5" strokeLinejoin="round" />
    <text x="96" y="54" style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 24 }} fill={warna.navy} transform="rotate(8 96 54)">50.000</text>
  </svg>
);

/** Kipas angin meja, 260 × 400. */
const Kipas: React.FC<{ putar: number }> = ({ putar }) => (
  <svg width="260" height="400" viewBox="0 0 260 400" style={{ display: "block", overflow: "visible" }} aria-hidden>
    <rect x="118" y="230" width="24" height="140" fill={warna.mailerTua} /><path d="M50 398 Q50 360 130 360 Q210 360 210 398 Z" fill={warna.kertas} />
    <circle cx="130" cy="130" r="126" fill="rgba(255,255,255,0.14)" stroke={warna.kertas} strokeWidth="10" />
    <g transform={`rotate(${putar} 130 130)`}>{[0, 120, 240].map((a) => <path key={a} d="M130 130 C100 90 104 30 136 24 C176 30 170 90 130 130 Z" fill={warna.navyTerang} transform={`rotate(${a} 130 130)`} />)}</g>
    <circle cx="130" cy="130" r="22" fill={warna.kertas} />{[60, 94].map((r) => <circle key={r} cx="130" cy="130" r={r} fill="none" stroke={warna.kertas} strokeWidth="3" opacity="0.5" />)}
  </svg>
);

/** Jendela terbuka, 400 × 420. */
const Jendela: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <div style={{ position: "relative", width: 400, height: 420 }}>
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", borderRadius: 8, background: "#BFE0F2", border: `18px solid ${warna.kertas}`, boxSizing: "border-box" }}><svg width="364" height="384" viewBox="0 0 364 384" aria-hidden><path d="M0 300 Q90 240 180 290 T364 270 V384 H0 Z" fill="#A9CF9B" /><path d="M40 90 q24 -36 60 -12 q44 -20 54 20 q30 0 26 26 H30 Q10 104 40 90 Z" fill={warna.kertas} /></svg>{children}</div>
    <div style={{ position: "absolute", left: -24, right: -24, bottom: -18, height: 30, borderRadius: 6, backgroundColor: warna.mailerTua }} />
  </div>
);

const CARI: [number, number, number][] = [[0, 400, 1000], [0.55, 120, 1040], [1.0, 120, 1040], [1.5, 690, 1030], [1.95, 690, 1030], [2.4, 400, 920]];
const Hook: React.FC<{ t: number }> = ({ t }) => {
  const u = lintasan(t, CARI.map(([d, x, y]) => [d, { x, y }, 90]));
  return (
    <Adegan t={t} dari={-1} sampai={3.15}>
      <SariPanggung t={t} p={{ x: 310, y: 720, s: 1.55 }} raut={t > 2.1 ? "kaget" : "biasa"} lirik={(u.x - 400) / 320} lirikY={0.5} />
      <MejaRendah y={1240} />
      <Benda z={3} p={{ x: 20, y: 1010, s: 0.7 }} w={440} h={360} asal="0 0"><Kardus buka={0} judul="PAKET" isi="" /></Benda>
      <Benda z={3} p={{ x: 690, y: 1096 }} w={260} h={150}><Lipatan n={6} w={260} tebal={25} warnaKain="olive" /></Benda>
      <Benda z={3} p={{ x: 330, y: 1270, s: 0.85 }} w={460} h={230} asal="0 0"><Kalkulator layar="450.000" /></Benda>
      {[0, 1, 2].map((i) => <Benda key={i} z={4} p={{ x: 70 + i * 16, y: 1290 - i * 14, r: -6 + i * 5 }} w={230} h={150}><Kertas style={{ width: 230, height: 150, boxSizing: "border-box", padding: 18, borderLeft: `10px solid ${warna.navyTerang}`, ...gayaSemiPadat, fontWeight: 700, fontSize: 32 }}>Tagihan</Kertas></Benda>)}
      <Benda z={8} p={{ ...u, s: 1.35, r: 5 * Math.sin(t * 5) }} w={220} h={120}><Uang nominal="Rp50.000" /></Benda>
      <LenganJangkau z={7} dari={[560, 1290]} ke={[u.x + 110, u.y + 120]} p={1} tebal={62} lengkung={u.x < 400 ? 60 : -60} kepal />
    </Adegan>
  );
};

/** Batang nominal: tagihan lebih pendek daripada transfer, selisihnya kelihatan. */
const Selisih: React.FC<{ t: number }> = ({ t }) => {
  const tagihan = maju01(t, 4.3, 0.7, halus);
  const transfer = maju01(t, 6.7, 0.6, halus);
  const lebih = taruh(t, 7.35, 0.4);
  const lembar = (judul: string, nilai: string, x: number, tinggi: number, p: number, hijau?: boolean) => (
    <div style={{ position: "absolute", left: x, top: 1330 - tinggi * p, width: 390, height: tinggi * p, overflow: "hidden", borderRadius: "10px 10px 0 0", backgroundColor: warna.kertas, borderTop: p > 0 ? `18px solid ${hijau ? "#33723F" : warna.navyTerang}` : undefined, boxSizing: "border-box" }}>
      <div style={{ ...gayaSemiPadat, fontSize: 44, color: tintaPudar(0.75), padding: "26px 30px 0" }}>{judul}</div>
      <div style={{ ...gayaJudul, fontSize: 57, color: warna.tinta, padding: "4px 30px", whiteSpace: "nowrap" }}>{nilai}</div>
      <div style={{ ...gayaBadan, fontWeight: 600, fontSize: 36, color: tintaPudar(0.75), padding: "0 30px" }}>Rumah Sekar</div>
    </div>
  );
  return (
    <Adegan t={t} dari={3.2} sampai={10.5}>
      {lembar("Tagihan", "Rp450.000", 90, 500, tagihan)}
      {lembar("Transfer", "Rp500.000", 540, 610, transfer, true)}
      {lebih > 0 ? <><div style={{ position: "absolute", left: 60, top: 826, width: 480, borderTop: `8px dashed ${warna.stabilo}` }} /><Benda z={5} p={{ x: 180, y: 694, s: lebih, r: -2 }} w={340} h={110} asal="100% 50%"><Plakat w={340} h={110} ukuran={50} sorot>Lebih 50 rb</Plakat></Benda></> : null}
      <MejaRendah y={1330} />
      {t > 7.8 ? <Benda z={6} p={{ x: 130, y: 1180, s: taruh(t, 7.95, 0.35) }} w={780} h={180} asal="20% 100%"><ChatBesar nama="Rumah Sekar" pesan="Sisanya buat belanja nanti" w={780} ukuran={54} /></Benda> : null}
    </Adegan>
  );
};

const Hilang: React.FC<{ t: number }> = ({ t }) => {
  const nyala = t > 14.35;
  const p = lintasan(t, [[10.5, { x: 410, y: 1090 }], [12.35, { x: 410, y: 1090 }], [12.75, { x: 430, y: 1225, r: -4 }], [14.75, { x: 430, y: 1225, r: -4 }], [15.15, { x: 480, y: 980, r: 30, s: 0.9 }, 30], [15.65, { x: 690, y: 820, r: 160, s: 0.55 }, 90], [16.2, { x: 860, y: 600, r: 330, s: 0.2 }, 60]]);
  const getar = nyala && t < 14.75 ? 6 * Math.sin(t * 60) : 0;
  return (
    <Adegan t={t} dari={10.55} sampai={16.95} keluar="atas">
      <Benda p={{ x: 590, y: 550 }} w={400} h={420}><Jendela>{t > 15.9 && t < 16.7 ? <div style={{ position: "absolute", left: 130 + 300 * (t - 15.9), top: 150 - 120 * (t - 15.9), transform: `rotate(${t * 500}deg)` }}><Tempel w={50} tulis={0} /></div> : null}</Jendela></Benda>
      <SariPanggung t={t} p={{ x: 320, y: 790, s: 1.3 }} raut={t < 13.5 ? "senang" : t < 15 ? "biasa" : "kaget"} lirik={t < 13.3 ? 0 : t < 15.1 ? -0.5 : 0.9} lirikY={t < 13.3 ? 0.9 : t < 15.1 ? 0.2 : -0.6} />
      <MejaRendah y={1210} />
      <Benda z={3} p={{ x: 60, y: 826 }} w={260} h={400}><Kipas putar={nyala ? (t - 14.35) * 1100 : 12} /></Benda>
      {nyala ? [0, 1, 2, 3].map((i) => { const u = ((t * 1.8 + i * 0.27) % 1); return <div key={i} style={{ position: "absolute", left: 320 + 420 * u, top: 860 + i * 66, width: 120, height: 8, borderRadius: 4, backgroundColor: warna.kertas, opacity: 0.55 * Math.sin(u * Math.PI) }} />; }) : null}
      {t > 16.2 ? null : <Benda z={6} p={{ ...p, r: p.r + getar }} w={250} h={215}><Tempel tulis={maju01(t, 11.0, 1.2, lurus)} /></Benda>}
      {t < 12.4 ? <LenganJangkau z={8} dari={[620, 1260]} ke={[470 + 120 * ((t * 1.6) % 1), 1150 + 34 * Math.floor(maju01(t, 11.0, 1.2, lurus) * 2.99)]} p={maju01(t, 10.7, 0.25)} tebal={48} lengkung={-40} /> : null}
      {t > 13.5 && t < 16.9 ? <Benda z={5} p={{ x: 90, y: 560, s: 1.05 * taruh(t, 13.6, 0.35) }} w={190} h={210}><Kalender kepala="HARI" kini={{ hari: t < 13.95 ? "1" : t < 14.15 ? "7" : "14", keterangan: "dua minggu" }} /></Benda> : null}
      {t > 15.6 ? <Benda z={5} p={{ x: 400, y: 1235, s: taruh(t, 15.65, 0.3) }} w={320} h={190}><div style={{ width: 320, height: 190, borderRadius: 14, border: `7px dashed ${warna.navyTerang}`, boxSizing: "border-box", ...gayaSemiPadat, fontWeight: 700, color: warna.kertas, fontSize: 42, display: "flex", alignItems: "center", justifyContent: "center" }}>Tadi di sini</div></Benda> : null}
    </Adegan>
  );
};

const Konfirmasi: React.FC<{ t: number }> = ({ t }) => {
  const ok = t > 18.45;
  const lipat = maju01(t, 20.35, 0.55, halus);
  const mata = taruh(t, 21.85, 0.35);
  const p = lintasan(t, [[20.05, { x: 200, y: 1010 }], [20.3, { x: 300, y: 880, r: -4 }], [20.9, { x: 330, y: 850, r: -12 }], [21.8, { x: 680, y: 1130, r: 24, s: 0.5 }, 330]]);
  return (
    <Adegan t={t} dari={17.05} sampai={23.15} masuk="bawah">
      <MejaRendah y={1400} />
      <HpDi x={50} y={515} s={0.74}>
        <KepalaToko judul="Konfirmasi" />
        <div style={{ padding: "34px 32px" }}>
          <div style={{ ...gayaJudul, fontSize: 58, color: warna.tinta }}>Rumah Sekar</div>
          {[["Tagihan", "Rp450.000"], ["Transfer", "Rp500.000"]].map(([a, b]) => <div key={a} style={{ ...gayaSemiPadat, fontWeight: 700, display: "flex", justifyContent: "space-between", fontSize: 46, padding: "26px 0", borderBottom: `4px solid ${warna.mailerTua}`, color: warna.tinta }}><span>{a}</span><span>{b}</span></div>)}
          <TombolHP tinggi={140} aktif={!ok} style={{ marginTop: 34, fontSize: 56, position: "relative", ...(ok ? { backgroundColor: "#D7EBDB", color: "#33723F" } : {}) }}>{ok ? "Dikonfirmasi" : "Konfirmasi"}<div style={{ position: "absolute", left: 300, top: 70 }}><TitikKlik t={t} klik={18.4} /></div></TombolHP>
          <div style={{ ...gayaSemiPadat, fontWeight: 700, marginTop: 34, borderRadius: 16, backgroundColor: warna.stabilo, padding: "24px 28px", fontSize: 44, lineHeight: 1.25, color: warna.tinta, transform: `scale(${taruh(t, 19.95, 0.35)})` }}>Kelebihan Rp50.000<br />masuk saldo</div>
        </div>
      </HpDi>
      <Benda p={{ x: 625, y: 850, s: 1.4 }} w={220} h={250} asal="0 0"><Orang warnaKain="mocca" baju="krem" badan={160} /></Benda>
      <div style={{ position: "relative", zIndex: 2 }}><MejaRendah y={1400} /></div>
      <HpDi x={690} y={1130} s={0.27} z={5}>
        <div style={{ ...gayaSemiPadat, fontSize: 84, textAlign: "center", color: tintaPudar(0.75), paddingTop: 170 }}>Saldo Saya</div>
        <div style={{ ...gayaJudul, fontSize: 122, textAlign: "center", color: warna.navy, transform: `scale(${1 + 0.25 * Math.sin(mata * Math.PI)})` }}>{t > 21.85 ? "Rp50.000" : "Rp0"}</div>
      </HpDi>
      {t > 20.0 && t < 21.85 ? (
        <Benda z={9} p={p} w={230} h={130}>
          {lipat < 1 ? <div style={{ position: "absolute", left: 0, top: 0, transform: `perspective(600px) rotateX(${lipat * 84}deg) scale(${1.2 - 0.2 * lipat})`, opacity: 1 - maju01(t, 20.75, 0.15) }}><Uang nominal="Rp50.000" /></div> : null}
          {lipat > 0.5 ? <div style={{ opacity: maju01(t, 20.65, 0.15), transform: `scaleY(${0.3 + 0.7 * maju01(t, 20.65, 0.25)})` }}><Pesawat /></div> : null}
        </Benda>
      ) : null}
      {t > 21.85 && t < 22.5 ? [0, 1, 2, 3, 4].map((i) => { const u = (t - 21.85) / 0.65; const a = -Math.PI * (0.1 + i * 0.2); return <div key={i} style={{ position: "absolute", zIndex: 9, left: 776 + Math.cos(a) * 170 * u, top: 1220 + Math.sin(a) * 190 * u, width: 18, height: 18, borderRadius: 9, backgroundColor: warna.stabilo, opacity: 1 - u }} />; }) : null}
    </Adegan>
  );
};

const RIWAYAT: [string, string, string, number][] = [["Kelebihan transfer", "+Rp50.000", "hari ini", 25.55], ["Dipakai belanja", "-Rp20.000", "3 minggu lalu", 25.85], ["Kelebihan transfer", "+Rp20.000", "bulan lalu", 26.15]];
const Saldo: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={23.2} sampai={27.2}>
    <Benda p={{ x: 640, y: 980, s: 1.65 }} w={220} h={250} asal="0 0"><Orang warnaKain="mocca" baju="krem" badan={60} /></Benda>
    <MejaRendah y={1400} />
    <HpDi x={70} y={515} s={0.9}>
      <KepalaToko judul="Akun Rumah Sekar" />
      <div style={{ padding: "30px 30px" }}>
        <div style={{ borderRadius: 20, backgroundColor: warna.navy, color: warna.kertas, padding: "30px 32px 34px" }}><div style={{ ...gayaSemiPadat, fontSize: 42 }}>Saldo Saya</div><div style={{ ...gayaJudul, fontSize: 104, lineHeight: 1.1, transform: `scale(${1 + 0.05 * Math.sin(maju01(t, 23.95, 0.4, lurus) * Math.PI)})`, transformOrigin: "0 50%" }}>Rp50.000</div></div>
        <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 44, margin: "34px 0 12px", color: warna.tinta }}>Riwayat</div>
        {RIWAYAT.map(([a, b, c, d], i) => <div key={i} style={{ display: "flex", alignItems: "center", borderRadius: 14, backgroundColor: warna.kertas, padding: "18px 22px", marginBottom: 14, opacity: maju01(t, d, 0.25), transform: `translateX(${60 * (1 - maju01(t, d, 0.3))}px)` }}><div style={{ flex: 1 }}><div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 37, color: warna.tinta, whiteSpace: "nowrap" }}>{a}</div><div style={{ ...gayaBadan, fontSize: 31, color: tintaPudar(0.7) }}>{c}</div></div><div style={{ ...gayaSemiPadat, fontWeight: 800, fontSize: 38, color: b[0] === "+" ? "#33723F" : warna.tinta, whiteSpace: "nowrap" }}>{b}</div></div>)}
      </div>
    </HpDi>
  </Adegan>
);

const Belanja: React.FC<{ t: number }> = ({ t }) => {
  const saldo = maju01(t, 29.25, 0.5, halus);
  const transfer = maju01(t, 31.0, 0.55, halus);
  const baris = (a: string, b: string, p: number, sorot?: boolean) => <div style={{ ...gayaSemiPadat, fontWeight: 700, display: "flex", justifyContent: "space-between", fontSize: 56, padding: "20px 24px", margin: "0 -24px", borderRadius: 12, color: warna.tinta, backgroundColor: sorot ? warna.stabilo : undefined, opacity: p, transform: `translateX(${(1 - p) * 80}px)`, whiteSpace: "nowrap" }}><span>{a}</span><span>{b}</span></div>;
  return (
    <Adegan t={t} dari={27.25} sampai={33.2}>
      <MejaRendah y={1330} />
      <Benda z={3} p={{ x: 110, y: 560 + sentakan(t, 32.75, 8), r: -1.5 }} w={800} h={740}>
        <Kertas style={{ position: "relative", width: 800, height: 740, boxSizing: "border-box", padding: "40px 54px" }}>
          <div style={{ ...gayaJudul, fontSize: 64, color: warna.navy }}>Tagihan baru</div>
          <div style={{ ...gayaBadan, fontWeight: 600, fontSize: 42, color: tintaPudar(0.75), marginBottom: 20 }}>Rumah Sekar</div>
          {baris("Total", "Rp300.000", maju01(t, 28.15, 0.3))}
          {baris("Pakai saldo", "-Rp50.000", saldo)}
          <div style={{ height: 6, backgroundColor: warna.mailerTua, margin: "14px 0", opacity: transfer }} />
          {baris("Transfer", "Rp250.000", transfer, true)}
          {t > 32.6 ? <div style={{ position: "absolute", left: 210, top: 556, transform: `rotate(-9deg) scale(${1.9 - 0.9 * maju01(t, 32.6, 0.16, cepat)})`, ...gayaJudul, fontSize: 96, color: "#33723F", border: "10px solid #33723F", borderRadius: 14, padding: "4px 34px", backgroundColor: "rgba(255,255,255,0.82)" }}>LUNAS</div> : null}
        </Kertas>
      </Benda>
      {t > 28.9 && t < 29.75 ? <Benda z={6} p={lintasan(t, [[28.9, { x: -260, y: 700, r: -8 }], [29.6, { x: 600, y: 900, r: 14, s: 0.6 }, 120]])} w={230} h={130}><Pesawat /></Benda> : null}
      {t > 30.6 && t < 31.5 ? <Benda z={6} p={lintasan(t, [[30.6, { x: 1100, y: 1400 }], [31.15, { x: 600, y: 1060, s: 0.9 }, 60], [31.5, { x: 600, y: 1060, s: 0.2, o: 0 }]])} w={220} h={120}><Uang nominal="Rp250.000" /></Benda> : null}
    </Adegan>
  );
};

const Penutup: React.FC<{ t: number }> = ({ t }) => {
  const u = ((t - 33.6) % 2.9) / 2.9;
  return (
    <Adegan t={t} dari={33.25}>
      <div style={{ position: "absolute", left: 250, top: 620, transform: "scale(1.35)", transformOrigin: "0 0" }}><Jendela><div style={{ position: "absolute", left: -90 + 480 * u, top: 130 + 50 * Math.sin(u * 9), transform: `rotate(${u * 420}deg)` }}><Tempel w={92} /></div></Jendela></div>
      <SariPanggung t={t} p={{ x: 350, y: 1010, s: 1.25 }} raut={t < 35.9 ? "biasa" : "senang"} lirik={-0.9 + 1.8 * u} lirikY={-0.9} />
      <MejaRendah y={1400} />
      <Benda z={3} p={{ x: 90, y: 1240, r: -4 }} w={220} h={170}><Kertas style={{ width: 220, height: 170, padding: 18, boxSizing: "border-box", ...gayaSemiPadat, fontWeight: 700, fontSize: 34 }}>Saldo<br /><span style={{ ...gayaJudul, color: warna.navy, fontSize: 40 }}>Rp50.000</span></Kertas></Benda>
    </Adegan>
  );
};

const EFEK: EfekSuara[] = [
  ["kertas", 0.1, 0.34], ["kertas", 0.6, 0.24], ["kertas", 1.5, 0.24], ["salah", 2.2, 0.2], ["sedot", 3.15, 0.2], ["sedot", 4.3, 0.24, 1.2], ["ketuk", 4.95, 0.3], ["sedot", 6.7, 0.24, 1.3], ["ketuk", 7.25, 0.3, 1.1], ["bip", 7.4, 0.26, 1.4], ["bip", 8.0, 0.24, 1.2],
  ["sedot", 10.5, 0.2], ...[11.1, 11.5, 11.9].map((d) => ["ketuk", d, 0.14, 1.7] as EfekSuara), ["cap", 12.72, 0.36], ["kertas", 13.95, 0.26], ["kertas", 14.15, 0.26], ["saklar", 14.35, 0.44], ["sedot", 14.5, 0.3, 0.6], ["kertas", 14.85, 0.42], ["sedot", 15.3, 0.28, 0.8], ["salah", 15.8, 0.26],
  ["sedot", 17.0, 0.2], ["ketuk", 18.4, 0.44], ["bip", 18.5, 0.26, 1.4], ["kertas", 20.35, 0.42, 1.2], ["kertas", 20.6, 0.36, 1.4], ["sedot", 20.95, 0.4, 1.2], ["bip", 21.87, 0.36, 1.5], ["sedot", 23.15, 0.2], ...RIWAYAT.map((r) => ["ketuk", r[3], 0.24, 1.2] as EfekSuara),
  ["sedot", 27.2, 0.2], ["ketuk", 28.2, 0.3], ["sedot", 28.95, 0.28, 1.3], ["kertas", 29.6, 0.3], ["kertas", 31.1, 0.34], ["cap", 32.75, 0.5], ["sedot", 33.2, 0.2], ["kertas", 34.6, 0.14],
];

export const KelebihanTransfer: React.FC = () => (
  <RakitReels
    akhir={AKHIR} narasi="R54-kelebihan-transfer-dicatat-di-mana" ajakan={36.34} mundur={36.3} efek={EFEK}
    judul={[
      [-1, 3.1, ["Kelebihan transfer,", "dicatat di mana?"], 100, "Kelebihan"],
      [3.3, 5.85, ["Tagihannya", "450 ribu"]],
      [6.0, 7.75, ["Transfernya", "500 ribu"]],
      [7.9, 10.5, ["Sisanya buat", "belanja nanti"]],
      [10.74, 13.45, ["Ditulis di kertas", "kecil, ditempel"]],
      [13.65, 14.85, ["Dua minggu", "kemudian"]],
      [15.0, 16.95, ["Kertasnya", "sudah tidak ada"]],
      [17.2, 19.85, ["Konfirmasi", "pembayarannya"]],
      [19.99, 23.1, ["Yang lebih", "masuk ke saldo"]],
      [23.39, 25.35, ["Saldonya kelihatan", "di akunnya"]],
      [25.5, 27.2, ["Lengkap dengan", "riwayatnya"]],
      [27.45, 29.1, ["Belanja lagi", "300 ribu"]],
      [29.2, 30.8, ["Saldonya", "dipakai dulu"]],
      [30.9, 33.2, ["Transfernya", "tinggal 250 ribu"]],
      [33.57, AKHIR + 1, ["Uang lebih, Anda", "catat di mana?"]],
    ]}
  >
    {(t) => <><Hook t={t} /><Selisih t={t} /><Hilang t={t} /><Konfirmasi t={t} /><Saldo t={t} /><Belanja t={t} /><Penutup t={t} /></>}
  </RakitReels>
);
