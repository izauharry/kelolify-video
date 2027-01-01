/**
 * R52 · Kak, di kotaku ada resellernya? — naskah: `naskah/R52-kak-di-kotaku-ada-resellernya.md`.
 * Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: peta yang terlipat membuka seperti buku pop-up, toko
 * reseller berdiri satu per satu, lalu jalan ke yang terdekat menyala. Petanya karangan.
 */
import { detik, gayaBadan, gayaJudul, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { durasiDenganOutro, Kertas } from "../komponen";
import { Benda, kain, lintasan, maju01, Orang, taruh, TitikKlik } from "../komponen/analogi";
import { LenganJangkau } from "./reels/alat";
import { MejaRendah, Plakat } from "./reels/benda";
import { ChatBesar, type EfekSuara, halus, lurus, SariPanggung, sentakan } from "./reels/bersama";
import { Adegan, Debu, ketik, RakitReels, TokoKertas } from "./reels/panggung";

const AKHIR = 38.7;
export const DURASI_DI_KOTAKU = durasiDenganOutro(detik(AKHIR));
const DARAT = "#DDEBD3";
const DARAT_TUA = "#C3D9B4";
const AIR = "#BFDDF0";

/** Peta di meja, dilihat miring: 1000 × 720. Tiga lembar membuka dari tengah (`buka` 0..1). */
const Peta: React.FC<{ buka: number; jalur: number; children?: React.ReactNode }> = ({ buka, jalur, children }) => {
  const b = Math.max(0.001, buka);
  return (
    <div style={{ position: "relative", width: 1000, height: 720 }}>
      <svg width="1000" height="720" viewBox="0 0 1000 720" style={{ position: "absolute", inset: 0, overflow: "visible" }} aria-hidden>
        <defs><clipPath id="peta"><path d={`M${360 - 240 * b} 0 L${640 + 240 * b} 0 L${668 + 332 * b} 720 L${332 - 332 * b} 720 Z`} /></clipPath></defs>
        <path d={`M${350 - 340 * b} 744 L${650 + 340 * b} 744 L${668 + 332 * b} 716 L${332 - 332 * b} 716 Z`} fill="rgba(8,6,40,0.5)" />
        <g clipPath="url(#peta)">
          <rect x="0" y="0" width="1000" height="720" fill={DARAT} />
          <path d="M0 0 H1000 V90 Q820 130 660 84 T330 110 T0 80 Z" fill={AIR} />
          <path d="M700 100 Q640 240 740 340 T690 720 L760 720 Q830 520 800 340 T760 100 Z" fill={AIR} />
          <path d="M40 420 Q180 330 300 430 T420 640 L300 720 L0 720 Z" fill={DARAT_TUA} />
          <path d="M850 420 Q930 380 1000 430 V600 Q900 610 850 420 Z" fill={DARAT_TUA} />
          <path d="M120 240 L470 290 L900 230 M470 290 L500 720 M200 610 L500 540 L930 620 M470 290 L300 130" fill="none" stroke={warna.kertas} strokeWidth="20" strokeLinejoin="round" strokeLinecap="round" />
          <path d="M360 0 L332 720" stroke={tintaPudar(0.16)} strokeWidth="6" /><path d="M640 0 L668 720" stroke={tintaPudar(0.16)} strokeWidth="6" />
          <rect x="0" y="0" width={360} height="720" fill="rgba(20,18,60,0.10)" opacity={1 - b} /><rect x="640" y="0" width="360" height="720" fill="rgba(20,18,60,0.10)" opacity={1 - b} />
          {jalur > 0 ? <path d="M484 560 L470 290 L250 259" fill="none" stroke={warna.navy} strokeWidth="18" strokeLinejoin="round" strokeLinecap="round" strokeDasharray="500" strokeDashoffset={500 * (1 - jalur)} /> : null}
        </g>
      </svg>
      {children}
    </div>
  );
};

/** Jarum pin pembeli, ujungnya di dasar (80 × 110). */
const Pin: React.FC<{ isi?: string; kosong?: boolean }> = ({ isi = warna.navy, kosong }) => (
  <svg width="80" height="110" viewBox="0 0 80 110" style={{ display: "block", overflow: "visible" }} aria-hidden><path d="M40 108 C14 70 4 58 4 40 A36 36 0 1 1 76 40 C76 58 66 70 40 108 Z" fill={kosong ? warna.kertas : isi} stroke={kosong ? warna.navy : warna.kertas} strokeWidth="7" strokeDasharray={kosong ? "14 10" : undefined} /><circle cx="40" cy="40" r="13" fill={kosong ? warna.navy : warna.kertas} /></svg>
);

const Hook: React.FC<{ t: number }> = ({ t }) => {
  const jatuh = maju01(t + 0.25, 0, 0.35);
  return (
    <Adegan t={t} dari={-1} sampai={2.85}>
      <MejaRendah y={1180} />
      <Benda p={{ x: 190, y: 1010 + sentakan(t, 0.1, 7), r: -5 }} w={640} h={420}>
        <svg width="640" height="420" viewBox="0 0 640 420" style={{ overflow: "visible" }} aria-hidden>
          {[3, 2, 1, 0].map((i) => <g key={i} transform={`translate(${i * 12} ${i * 18})`}><rect width="600" height="340" rx="6" fill={i % 2 ? warna.mailerTua : DARAT} stroke={warna.kertas} strokeWidth="8" /></g>)}
          <path d="M4 60 Q160 20 300 80 T596 50 V4 H4 Z" fill={AIR} /><path d="M40 260 L260 190 L560 250 M260 190 L300 336" fill="none" stroke={warna.kertas} strokeWidth="18" strokeLinecap="round" />
          <g transform={`translate(216 ${96 - 14 * Math.abs(Math.sin(t * 4))})`}><Pin /></g>
          <text x="330" y="190" style={{ ...gayaJudul, fontSize: 110 }} fill={warna.navy}>?</text>
        </svg>
      </Benda>
      <Benda z={4} p={{ x: 90, y: 620 - 300 * (1 - jatuh), r: -2 + 1.2 * Math.sin(t * 2) }} w={840} h={250}><ChatBesar nama="Pembeli dari Surabaya" pesan="Ada reseller di kotaku?" w={840} ukuran={70} /></Benda>
    </Adegan>
  );
};

const NAMA = ["Rina", "Bu Lastri", "Nur", "Dewi", "Mbak Ika", "Yuli"];
const BALIK = Array.from({ length: 9 }, (_, i) => 5.7 + i * 0.42);
/** Buku kontak terbuka, 760 × 430; halaman kanannya dibalik di tiap detik BALIK. */
const Buku: React.FC<{ t: number }> = ({ t }) => {
  const n = BALIK.filter((d) => t > d + 0.14).length;
  const d = [...BALIK].reverse().find((x) => t >= x) ?? -9;
  const u = maju01(t, d, 0.3, lurus);
  const hal = (k: number, kiri: boolean) => (
    <div style={{ position: "absolute", left: kiri ? 0 : 380, top: 0, width: 380, height: 430, boxSizing: "border-box", padding: "30px 30px", backgroundColor: kiri ? "#F1F2F6" : warna.kertas, borderRadius: kiri ? "12px 0 0 12px" : "0 12px 12px 0" }}>
      {[0, 1, 2].map((i) => <div key={i} style={{ borderBottom: `4px solid ${warna.mailerTua}`, height: 112, display: "flex", flexDirection: "column", justifyContent: "center" }}><div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 42, color: warna.tinta }}>{NAMA[(k * 2 + i + (kiri ? 3 : 0)) % 6]}</div><div style={{ ...gayaBadan, fontSize: 30, color: tintaPudar(0.7) }}>08•• •••• ••••</div></div>)}
    </div>
  );
  return (
    <div style={{ position: "relative", width: 760, height: 430 }}>
      <div style={{ position: "absolute", left: -16, top: 12, width: 792, height: 434, borderRadius: 16, backgroundColor: warna.navyTerang }} />
      {hal(n, true)}{hal(n, false)}
      {u > 0 && u < 1 ? <div style={{ position: "absolute", left: u < 0.5 ? 380 : 380 - 380 * Math.sin((u - 0.5) * Math.PI), top: -26 * Math.sin(u * Math.PI), width: 380 * Math.abs(Math.cos(u * Math.PI)), height: 430, backgroundColor: warna.mailer, borderRadius: 8, boxShadow: "0 0 24px rgba(8,6,40,0.3)" }} /> : null}
    </div>
  );
};

const CHAT: [number, string, number, number, number][] = [[10.15, "Kak, ready?", 70, 1055, -3], [10.5, "Ongkir berapa, Kak?", 330, 1150, 2], [10.85, "Resinya mana?", 120, 1240, -2], [11.15, "Kak, masih ada?", 380, 1325, 3]];
const Kontak: React.FC<{ t: number }> = ({ t }) => {
  const pergi = maju01(t, 12.6, 1.5, lurus);
  return (
    <Adegan t={t} dari={2.9} sampai={14.8} keluar="atas">
      {/* seberang jalan: toko lain */}
      <div style={{ position: "absolute", left: -300, width: 1700, top: 870, height: 8, backgroundColor: warna.navyTerang }} />
      <div style={{ opacity: maju01(t, 11.9, 0.4) }}><Benda p={{ x: 690, y: 644 }} w={240} h={230}><TokoKertas nama="Toko lain" warnaAtap={kain.mocca.utama} nyala={t > 14.0} /></Benda></div>
      <Benda p={{ x: lintasan(t, [[3.0, { x: -260, y: 0 }], [3.5, { x: 90, y: 0 }]]).x + 620 * pergi, y: 640 - 12 * Math.abs(Math.sin(t * 10)) * (pergi > 0 && pergi < 1 ? 1 : 0), s: 0.95 - 0.35 * pergi, o: 1 - maju01(t, 14.0, 0.2) }} w={220} h={250} asal="50% 100%"><Orang warnaKain="navy" baju="sage" kesal={t > 11.3 && t < 12.6} /></Benda>
      {t < 12.0 ? <Benda z={4} p={{ x: 330, y: 620, s: taruh(t, 3.5, 0.35) }} w={600} h={150} asal="0% 60%"><ChatBesar pesan="Yang di Surabaya siapa?" w={610} ukuran={46} /></Benda> : null}
      <SariPanggung t={t} p={{ x: 340, y: 800, s: 1.25 }} raut={t < 9 ? "biasa" : t < 12.7 ? "lelah" : "kaget"} lirik={t > 12.7 ? 0.9 : 0.7 * Math.sin(t * 4)} lirikY={t > 12.7 ? -0.7 : 0.9} />
      <MejaRendah y={1180} />
      <Benda z={3} p={{ x: 130, y: 1040 }} w={760} h={430}><Buku t={t} /></Benda>
      {t < 12.1 ? <LenganJangkau z={5} dari={[720, 1210]} ke={[690 - 170 * Math.abs(Math.sin(t * 3.7)), 1190]} p={maju01(t, 5.2, 0.3)} tebal={50} lengkung={-50} /> : null}
      {t > 6.9 && t < 9.9 ? <Benda z={6} p={{ x: 330, y: 1400, s: taruh(t, 7.0, 0.3) }} w={380} h={92}><Plakat w={380} h={92} ukuran={44} sorot>Surabaya: siapa?</Plakat></Benda> : null}
      {CHAT.map(([d, s, x, y, r], i) => <Benda key={s} z={7 + i} p={{ x, y, r, s: taruh(t, d, 0.3) }} w={540} h={120} asal="20% 100%"><ChatBesar pesan={s} w={540} ukuran={48} /></Benda>)}
      {t > 12.0 ? <Benda z={14} p={{ x: 400, y: 1030, s: taruh(t, 12.1, 0.3) }} w={540} h={120} asal="50% 100%"><div style={{ ...gayaSemiPadat, fontWeight: 700, width: 540, height: 116, borderRadius: "34px 34px 8px 34px", backgroundColor: "#D6F5C9", color: warna.tinta, fontSize: 46, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 30px 54px -18px rgba(8,6,40,0.85)" }}>Maaf baru balas, Kak</div></Benda> : null}
    </Adegan>
  );
};

/** Toko di peta: [nama, x, y dasar, detik berdiri, warna atap]. Koordinat di dalam peta. */
const TOKO: [string, number, number, number, string][] = [["Rumah Sekar", 640, 236, 20.25, kain.dusty.utama], ["Butik Aisyah", 110, 262, 20.05, warna.navyTerang], ["Gamis Nia", 715, 640, 20.45, kain.olive.utama]];
const PX = 20;
const PY = 760;

const PetaBuka: React.FC<{ t: number }> = ({ t }) => {
  const buka = maju01(t, 16.0, 0.75, halus);
  const kartu = taruh(t, 22.45, 0.45);
  const malang = t > 26.6;
  const bendera = maju01(t, 31.6, 0.4);
  const baru = taruh(t, 33.95, 0.5);
  const cari = t > 17.6 && t < 22.4;
  const tutupKartu = maju01(t, 26.5, 0.35, halus);
  return (
    <Adegan t={t} dari={14.95} masuk="bawah">
      <div style={{ position: "absolute", left: -500, width: 2100, top: 700, height: 1700, backgroundColor: "#120E4A", borderTop: `12px solid ${warna.navyTerang}` }} />
      <Benda p={{ x: PX, y: PY }} w={1000} h={720}>
        <Peta buka={buka} jalur={maju01(t, 20.95, 0.7, halus)}>
          {/* pembeli di Surabaya */}
          <div style={{ position: "absolute", left: 444, top: 450 - 10 * Math.abs(Math.sin(t * 4)), transform: `scale(${taruh(t, 19.0, 0.3)})`, transformOrigin: "50% 100%" }}><Pin /></div>
          {t > 19.0 ? <div style={{ ...gayaSemiPadat, fontWeight: 700, position: "absolute", left: 394, top: 568, fontSize: 32, padding: "4px 14px", borderRadius: 8, backgroundColor: warna.navy, color: warna.kertas, whiteSpace: "nowrap", opacity: maju01(t, 19.1, 0.2) }}>Kamu di sini</div> : null}
          {TOKO.map(([nama, x, y, d, atap], i) => {
            const dekat = i === 1 && t > 21.5;
            return <div key={nama} style={{ position: "absolute", left: x, top: y - 230 + 20, transform: `scale(${1 + 0.12 * (dekat ? taruh(t, 21.5, 0.4) : 0)})`, transformOrigin: "50% 100%" }}><TokoKertas nama={taruh(t, d, 0.45) > 0.6 ? nama : undefined} warnaAtap={atap} tegak={taruh(t, d, 0.45)} nyala={dekat} /></div>;
          })}
          {/* Malang: belum ada mitra */}
          {malang ? (
            <>
              {baru <= 0 ? <div style={{ position: "absolute", left: 190, top: 430, opacity: bendera > 0 ? 0 : 0.35 + 0.65 * Math.abs(Math.sin((t - 26.8) * 3.4)), transform: `scale(${1.15 * taruh(t, 26.85, 0.35)})`, transformOrigin: "50% 100%" }}><Pin kosong /></div> : null}
              {bendera > 0 && baru <= 0 ? <svg width="200" height="220" viewBox="0 0 200 220" style={{ position: "absolute", left: 200, top: 330 - 260 * (1 - bendera), overflow: "visible" }} aria-hidden><rect x="26" y="0" width="11" height="214" rx="5" fill={warna.mailerTua} stroke={warna.navyGelap} strokeWidth="2" /><path d={`M36 6 Q86 ${-8 + 8 * Math.sin(t * 5)} 110 12 T190 ${14 + 8 * Math.sin(t * 5)} L190 ${94 + 8 * Math.sin(t * 5)} Q140 ${104 - 6 * Math.sin(t * 5)} 110 92 T36 92 Z`} fill={warna.stabilo} /></svg> : null}
              {baru > 0 ? <div style={{ position: "absolute", left: 60, top: 400 }}><TokoKertas nama={baru > 0.6 ? "Malang" : undefined} warnaAtap={kain.mocca.utama} tegak={baru} nyala /></div> : null}
            </>
          ) : null}
        </Peta>
      </Benda>
      <Debu x={250} y={PY + 540} u={maju01(t, 31.95, 0.6, lurus)} />
      {/* kotak cari */}
      {cari ? (
        <Benda z={8} p={{ x: 130, y: 550 - 40 * maju01(t, 22.1, 0.3), s: taruh(t, 17.65, 0.35), o: 1 - maju01(t, 22.1, 0.25) }} w={760} h={190}>
          <div style={{ width: 760, height: 190, boxSizing: "border-box", borderRadius: 20, backgroundColor: warna.kertas, padding: "20px 28px", boxShadow: "0 30px 50px -16px rgba(8,6,40,0.9)" }}>
            <div style={{ ...gayaSemiPadat, fontSize: 34, color: tintaPudar(0.7) }}>Ketik nama kecamatan</div>
            <div style={{ ...gayaSemiPadat, fontWeight: 700, height: 92, marginTop: 10, borderRadius: 14, border: `5px solid ${warna.navy}`, boxSizing: "border-box", display: "flex", alignItems: "center", padding: "0 22px", gap: 18, fontSize: 50, color: warna.tinta }}><svg width="46" height="46" viewBox="0 0 46 46" aria-hidden><circle cx="19" cy="19" r="14" fill="none" stroke={warna.navy} strokeWidth="6" /><path d="M30 30 L42 42" stroke={warna.navy} strokeWidth="7" strokeLinecap="round" /></svg>{ketik(t, 18.35, 0.8, "Wonokromo, Surabaya")}</div>
          </div>
        </Benda>
      ) : null}
      {/* kartu reseller keluar dari atap tokonya */}
      {kartu > 0 && tutupKartu < 1 ? (
        <Benda z={9} p={{ x: 190 - 120 * tutupKartu, y: 790 - 120 * tutupKartu, s: kartu * (1 - 0.95 * tutupKartu) }} w={640} h={520} asal="8% 10%">
          <Kertas style={{ width: 640, height: 520, borderRadius: 20, boxSizing: "border-box", padding: "36px 40px", boxShadow: "0 50px 80px -20px rgba(8,6,40,0.9)" }}>
            <div style={{ ...gayaJudul, fontSize: 66, color: warna.navy }}>Butik Aisyah</div>
            <div style={{ ...gayaSemiPadat, fontSize: 42, color: tintaPudar(0.75), marginTop: 4 }}>Surabaya · paling dekat</div>
            <div style={{ ...gayaSemiPadat, fontWeight: 700, position: "relative", marginTop: 34, height: 130, borderRadius: 18, backgroundColor: "#25D366", color: warna.tinta, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 54, transform: `scale(${1 - 0.05 * Math.sin(maju01(t, 23.4, 0.25, lurus) * Math.PI)})` }}>WhatsApp<div style={{ position: "absolute", left: 440, top: 65 }}><TitikKlik t={t} klik={23.45} /></div></div>
            <div style={{ ...gayaSemiPadat, fontWeight: 700, position: "relative", marginTop: 22, height: 130, borderRadius: 18, border: `6px solid ${warna.navy}`, boxSizing: "border-box", backgroundColor: t > 25.2 ? warna.navyLembut : warna.kertas, color: warna.navy, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 54 }}>Katalog<div style={{ position: "absolute", left: 420, top: 60 }}><TitikKlik t={t} klik={25.2} /></div></div>
          </Kertas>
        </Benda>
      ) : null}
      {t > 23.5 && t < 26.6 ? <Benda z={10} p={{ x: 440, y: 620, s: taruh(t, 23.6, 0.35), r: 2, o: 1 - maju01(t, 26.3, 0.25) }} w={490} h={120} asal="50% 100%"><ChatBesar pesan="Halo Kak Aisyah" w={490} ukuran={50} /></Benda> : null}
      {malang && t < 33.7 ? <Benda z={9} p={{ x: 90, y: 1385, s: taruh(t, 27.5, 0.35) }} w={720} h={110}><Plakat w={720} h={110} ukuran={46} sorot={t > 32.4}>Malang: dicari, belum ada mitra</Plakat></Benda> : null}
      {malang && t < 33.7 ? <Benda z={10} p={{ x: 610, y: 560, s: taruh(t, 28.9, 0.35) }} w={330} h={110}><Plakat w={330} h={110} ukuran={44}>{`Dicari ${Math.round(17 * maju01(t, 29.0, 0.7, lurus))} kali`}</Plakat></Benda> : null}
      {t > 31.1 && t < 32.9 ? <LenganJangkau z={12} dari={[-60, 1560]} ke={[250, 1110 - 240 * (1 - bendera)]} p={maju01(t, 31.15, 0.4) * (1 - maju01(t, 32.4, 0.4))} tebal={56} lengkung={-60} kepal /> : null}
    </Adegan>
  );
};

const EFEK: EfekSuara[] = [
  ["jatuh", 0.08, 0.32], ["bip", 0.14, 0.26, 1.3], ["sedot", 2.85, 0.2], ["bip", 3.55, 0.24, 1.2], ...BALIK.filter((d) => d < 11.5).map((d) => ["kertas", d, 0.26, 1.15] as EfekSuara), ["ketuk", 7.05, 0.24],
  ...CHAT.map(([d], i) => ["bip", d, 0.28, 1.2 + i * 0.08] as EfekSuara), ["ketuk", 12.15, 0.28], ...[12.7, 13.0, 13.3, 13.6, 13.9].map((d) => ["langkah", d, 0.22, 1.3] as EfekSuara), ["salah", 14.1, 0.26],
  ["sedot", 14.95, 0.2], ["kertas", 16.05, 0.5, 0.8], ["kertas", 16.4, 0.4, 0.9], ...[18.4, 18.6, 18.8, 19.0].map((d) => ["ketuk", d, 0.2, 1.4] as EfekSuara), ...TOKO.map((x, i) => ["kertas", x[3], 0.42, 1 + i * 0.1] as EfekSuara), ["sedot", 20.95, 0.26, 1.3], ["bip", 21.55, 0.32, 1.4],
  ["sedot", 22.45, 0.26], ["ketuk", 23.45, 0.42], ["bip", 23.65, 0.22, 1.5], ["ketuk", 25.2, 0.38], ["sedot", 26.5, 0.2], ["bip", 26.9, 0.24, 0.9], ["ketuk", 27.55, 0.28], ["ketuk", 28.95, 0.26], ["jatuh", 31.95, 0.4], ["kertas", 34.0, 0.46], ["bip", 34.3, 0.24, 1.5],
];

export const DiKotakuAdaReseller: React.FC = () => (
  <RakitReels
    akhir={AKHIR} narasi="R52-kak-di-kotaku-ada-resellernya" ajakan={36.26} mundur={36.2} efek={EFEK}
    judul={[
      [-1, 2.8, ["Kak, di kotaku", "ada resellernya?"], 104, "kotaku"],
      [2.96, 5.0, ["Pembeli Surabaya", "tanya begitu"]],
      [5.2, 8.95, ["Sari cari dulu", "di kontaknya"]],
      [9.06, 11.35, ["Lagi dicari, chat", "lain masuk terus"]],
      [11.5, 14.8, ["Sari balas,", "dia sudah beli"]],
      [15.02, 17.75, ["Cari Mitra", "Terdekat"]],
      [17.9, 19.5, ["Pembeli ketik", "kecamatannya"]],
      [19.63, 22.2, ["Ketemu reseller", "paling dekat"]],
      [22.31, 24.5, ["Langsung chat", "resellernya"]],
      [24.63, 26.6, ["Atau lihat", "katalognya dulu"]],
      [26.76, 29.75, ["Belum ada reseller?", "Tetap tercatat"]],
      [29.95, 33.5, ["Berikutnya, cari", "reseller di Malang"]],
      [33.7, AKHIR + 1, ["Paling banyak tanya", "dari kota mana?"]],
    ]}
  >
    {(t) => <><Hook t={t} /><Kontak t={t} /><PetaBuka t={t} /></>}
  </RakitReels>
);
