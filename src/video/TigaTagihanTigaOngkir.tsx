/**
 * R56 · Tiga tagihan, ongkirnya tiga kali? — naskah: `naskah/R56-tiga-tagihan-ongkirnya-tiga-kali.md`.
 * Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: mesin jahit menjahit tiga tagihan jadi satu lembar, dua
 * label ongkir rontok, lalu satu label baru terpasang.
 */
import { detik, gayaBadan, gayaJudul, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { durasiDenganOutro, Kertas } from "../komponen";
import { Benda, Gunting, Kardus, lintasan, maju01, MesinJahit, MobilKurir, Silang, taruh, TitikKlik } from "../komponen/analogi";
import { LenganJangkau } from "./reels/alat";
import { Centang, MejaRendah, Plakat } from "./reels/benda";
import { ChatBesar, type EfekSuara, halus, KepalaToko, lurus, SariPanggung, sentakan, TombolHP } from "./reels/bersama";
import { Adegan, HpDi, RakitReels, TokoKertas } from "./reels/panggung";

const AKHIR = 37.4;
export const DURASI_TIGA_TAGIHAN = durasiDenganOutro(detik(AKHIR));
const HARI = ["Senin", "Rabu", "Jumat"];
const ISI = ["3 pcs", "2 pcs", "5 pcs"];

/** Lembar tagihan kecil, 270 × 330. */
const Lembar: React.FC<{ i: number; w?: number; h?: number }> = ({ i, w = 270, h = 330 }) => (
  <Kertas style={{ width: w, height: h, boxSizing: "border-box", padding: "20px 22px", borderTop: `16px solid ${warna.navyTerang}`, whiteSpace: "nowrap" }}>
    <div style={{ ...gayaSemiPadat, fontSize: 32, color: tintaPudar(0.7) }}>Tagihan {HARI[i]}</div>
    <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 38, lineHeight: 1.3, color: warna.tinta }}>Butik Aisyah</div>
    <div style={{ ...gayaJudul, fontSize: 52, lineHeight: 1.2, color: warna.navy }}>{ISI[i]}</div>
    {[0.9, 0.7, 0.8].map((l, k) => <div key={k} style={{ height: 12, borderRadius: 6, width: `${l * 100}%`, marginTop: 16, backgroundColor: warna.mailerTua }} />)}
  </Kertas>
);
/** Label ongkir bertali, 190 × 84. */
const LabelOngkir: React.FC<{ isi?: string; w?: number; sorot?: boolean }> = ({ isi = "Ongkir", w = 190, sorot = true }) => (
  <div style={{ position: "relative", width: w, height: 84 }}>
    <div style={{ position: "absolute", left: w / 2 - 3, top: -34, width: 6, height: 44, backgroundColor: warna.mailerTua }} />
    <div style={{ ...gayaSemiPadat, fontWeight: 800, width: w, height: 84, borderRadius: "12px 12px 12px 12px", backgroundColor: sorot ? warna.stabilo : warna.kertas, color: warna.tinta, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 42, whiteSpace: "nowrap", boxShadow: "0 14px 22px -10px rgba(8,6,40,0.8)" }}>{isi}</div>
  </div>
);

const Hook: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={-1} sampai={3.2}>
    <MejaRendah y={1230} />
    {HARI.map((_, i) => {
      const d = [1.3, 1.8, 2.1][i];
      const loncat = Math.sin(maju01(t, d, 0.4, lurus) * Math.PI);
      return (
        <div key={i}>
          <Benda z={2} p={{ x: 52 + i * 312, y: 740 - 30 * loncat, r: (i - 1) * 2, s: 1.1 }} w={270} h={330} asal="0 0"><Lembar i={i} /></Benda>
          <Benda z={4} p={{ x: 96 + i * 312, y: 1096 - 30 * loncat + 6 * Math.sin(t * 3 + i), s: 1.08 + 0.22 * loncat, r: 5 * Math.sin(t * 3.2 + i) }} w={190} h={84} asal="50% -30%"><LabelOngkir /></Benda>
        </div>
      );
    })}
    <Benda z={5} p={{ x: 330, y: 1290 }} w={380} h={130}><div style={{ ...gayaJudul, width: 380, textAlign: "center", fontSize: 120, lineHeight: 1, color: warna.kertas }}>{t < 1.3 ? "" : t < 1.8 ? "1×" : t < 2.1 ? "2×" : "3×"}</div></Benda>
  </Adegan>
);

const Datang: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={3.25} sampai={9.0}>
    {HARI.map((h, i) => {
      const d = [4.55, 5.0, 5.35][i];
      const garis = maju01(t, 7.5 + i * 0.15, 0.5, halus);
      const x0 = 190 + i * 320;
      return (
        <div key={h}>
          <Benda z={4} p={{ x: 76 + i * 316, y: 560, s: taruh(t, 3.6 + i * 0.12, 0.35) }} w={230} h={84}><Plakat w={230} h={84} ukuran={46}>{h}</Plakat></Benda>
          <Benda z={3} p={{ ...lintasan(t, [[d, { x: 60 + i * 316, y: 300, r: 12 }], [d + 0.35, { x: 60 + i * 316, y: 668, r: (i - 1) * 2 }]]), o: t > d ? 1 : 0 }} w={270} h={330}><Lembar i={i} /></Benda>
          <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, zIndex: 1 }} aria-hidden><path d={`M${x0} 990 Q${x0} 1080 510 1150`} fill="none" stroke={warna.stabilo} strokeWidth="12" strokeLinecap="round" strokeDasharray="460" strokeDashoffset={460 * (1 - garis)} /></svg>
        </div>
      );
    })}
    <MejaRendah y={1400} />
    <Benda z={5} p={{ x: 390, y: 1170, s: 1.05 * taruh(t, 7.35, 0.4) }} w={240} h={230} asal="50% 100%"><TokoKertas rumah nyala={t > 7.9} /></Benda>
    {t > 7.8 ? <Benda z={5} p={{ x: 640, y: 1270, s: taruh(t, 7.9, 0.35) }} w={300} h={90}><Plakat w={300} h={90} ukuran={44} sorot>Satu alamat</Plakat></Benda> : null}
    <SariPanggung t={t} p={{ x: 60, y: 1080, s: 0.95 }} raut={t < 7.5 ? "senang" : "biasa"} lirik={t < 7.5 ? 0.5 : 0.9} lirikY={t < 7.5 ? -0.9 : 0.3} />
    <div style={{ position: "relative", zIndex: 2 }}><MejaRendah y={1400} /></div>
  </Adegan>
);

/** Kertas coretan yang diremas, 110 × 100. */
const Remas: React.FC = () => <svg width="110" height="100" viewBox="0 0 110 100" aria-hidden><path d="M20 20 L52 4 L88 14 L106 48 L92 86 L52 98 L14 84 L4 50 Z" fill={warna.kertas} stroke={warna.mailerTua} strokeWidth="4" strokeLinejoin="round" /><path d="M20 20 L48 44 L88 14 M48 44 L40 94 M48 44 L104 50 M4 50 L48 44" fill="none" stroke={warna.mailerTua} strokeWidth="4" /></svg>;

const Ulang: React.FC<{ t: number }> = ({ t }) => {
  const coret = maju01(t, 12.5, 0.45);
  const buang = maju01(t, 13.3, 0.35);
  const tulis = maju01(t, 13.9, 1.3, lurus);
  return (
    <Adegan t={t} dari={9.05} sampai={15.3} keluar="atas">
      <SariPanggung t={t} p={{ x: 320, y: 745, s: 1.4 }} raut={t < 11.6 ? "biasa" : "lelah"} lirik={0.1} lirikY={t < 11.6 ? -0.5 : 0.95} />
      <MejaRendah y={1180} />
      {t < 12.1 ? <Benda z={9} p={{ x: 130, y: 560, s: taruh(t, 9.35, 0.35), o: 1 - maju01(t, 11.9, 0.2) }} w={780} h={180} asal="20% 100%"><ChatBesar nama="Butik Aisyah" pesan="Ongkirnya bisa sekali saja?" w={780} ukuran={54} /></Benda> : null}
      {[1, 2].map((i) => <Benda key={i} z={3} p={{ x: i === 1 ? 70 : 700, y: 1130, r: i === 1 ? -8 : 7, s: 0.95 }} w={270} h={330}><Lembar i={i} /></Benda>)}
      {buang < 1 ? <Benda z={5} p={{ x: 385 + 360 * buang, y: 1120 + 420 * buang * buang - 130 * Math.sin(buang * Math.PI), s: 1 - 0.65 * buang, r: 200 * buang }} w={270} h={330}><div style={{ position: "relative" }}><Lembar i={0} /><div style={{ position: "absolute", left: 20, top: 50 }}><Silang p={coret} sisi={230} /></div></div></Benda> : null}
      {t > 13.5 ? <Benda z={5} p={{ x: 385, y: 1120 + 300 * (1 - maju01(t, 13.5, 0.3)), r: 1 }} w={270} h={330}><Kertas style={{ width: 270, height: 330, boxSizing: "border-box", padding: "20px 22px", borderTop: `16px solid ${warna.navyTerang}` }}><div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 36 }}>{"Tagihan baru".slice(0, Math.round(tulis * 12))}</div>{[0, 1, 2, 3].map((k) => <div key={k} style={{ height: 14, borderRadius: 7, width: `${100 * Math.min(1, Math.max(0, tulis * 4.6 - 0.6 - k))}%`, marginTop: 28, backgroundColor: warna.navyTerang }} />)}</Kertas></Benda> : null}
      {[[12.9, 120, 1410, 20], [13.3, 800, 1400, 60], [13.9, 230, 1420, 130], [14.5, 700, 1420, 200]].map(([d, x, y, r]) => t > d ? <Benda key={d} z={4} p={{ ...lintasan(t, [[d, { x: 480, y: 1200, r: 0, s: 0.5 }], [d + 0.4, { x, y, r, s: 0.85 }, 160]]) }} w={110} h={100}><Remas /></Benda> : null)}
      {t > 12.2 ? <LenganJangkau z={8} dari={[700, 1230]} ke={t < 13.5 ? [440 + 160 * coret, 1220 + 90 * Math.sin(t * 14) * (coret < 1 ? 1 : 0)] : [430 + 190 * ((tulis * 4) % 1), 1190 + 190 * tulis]} p={maju01(t, 12.25, 0.2)} tebal={52} lengkung={-50} /> : null}
    </Adegan>
  );
};

const Centangi: React.FC<{ t: number }> = ({ t }) => {
  const C = [19.45, 19.8, 20.15];
  const n = C.filter((d) => t > d).length;
  return (
    <Adegan t={t} dari={15.35} sampai={22.05} masuk="bawah">
      <SariPanggung t={t} p={{ x: 700, y: 960, s: 1.3 }} raut="senang" lirik={-0.9} lirikY={-0.1} />
      <MejaRendah y={1400} />
      <HpDi x={60} y={515} s={0.86}>
        <KepalaToko judul="Butik Aisyah" />
        <div style={{ padding: "24px 30px" }}>
          <div style={{ display: "flex", gap: 14, marginBottom: 20 }}>{["Terbuka", "Lunas"].map((x, i) => <div key={x} style={{ ...gayaSemiPadat, fontWeight: 700, flex: 1, height: 84, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 42, backgroundColor: i ? warna.kertas : warna.navyTerang, color: i ? tintaPudar(0.6) : warna.kertas, transform: i ? undefined : `scale(${1 + 0.07 * Math.sin(maju01(t, 18.7, 0.4, lurus) * Math.PI)})` }}>{x}</div>)}</div>
          {HARI.map((h, i) => {
            const c = t > C[i];
            return <div key={h} style={{ position: "relative", display: "flex", alignItems: "center", gap: 24, height: 168, boxSizing: "border-box", borderRadius: 16, marginBottom: 18, padding: "0 24px", backgroundColor: c ? warna.navyLembut : warna.kertas, border: `5px solid ${c ? warna.navy : warna.mailerTua}` }}>{c ? <div style={{ transform: `scale(${taruh(t, C[i], 0.25)})` }}><Centang s={70} /></div> : <div style={{ width: 70, height: 70, boxSizing: "border-box", borderRadius: 14, border: `6px solid ${warna.mailerTua}` }} />}<div><div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 46, color: warna.tinta }}>Tagihan {h}</div><div style={{ ...gayaBadan, fontWeight: 600, fontSize: 36, color: tintaPudar(0.75) }}>{ISI[i]} · belum lunas</div></div><div style={{ position: "absolute", left: 58, top: 80 }}><TitikKlik t={t} klik={C[i]} /></div></div>;
          })}
          <TombolHP tinggi={136} aktif={n > 1} style={{ fontSize: 58, marginTop: 30, position: "relative", ...(n > 1 ? {} : { backgroundColor: warna.mailerTua }) }}>{n ? `Gabung (${n})` : "Gabung"}<div style={{ position: "absolute", left: 300, top: 70 }}><TitikKlik t={t} klik={21.35} /></div></TombolHP>
        </div>
      </HpDi>
    </Adegan>
  );
};

/** Tiga lembar lewat di bawah jarum, keluar jadi satu lembar panjang. */
const Jahit: React.FC<{ t: number }> = ({ t }) => {
  const jalan = maju01(t, 22.45, 2.35, lurus);
  const jahit = jalan > 0 && jalan < 1;
  const geser = 640 - 640 * jalan;
  const baru = taruh(t, 25.45, 0.4);
  const mundur = maju01(t, 24.8, 0.4, halus);
  const W = 250;
  const xJarum = 560;
  return (
    <Adegan t={t} dari={22.1} sampai={26.5} keluar="kiri">
      <MejaRendah y={1180} />
      <div style={{ transform: `translate(${60 * mundur}px, ${-10 * mundur}px)`, opacity: 1 }}>
        {HARI.map((_, i) => {
          const x = 65 + i * W * (1 - 0.0) + geser + i * 50 * (1 - maju01(t, 22.9 + i * 0.6, 0.4));
          return <Benda key={i} z={3} p={{ x, y: 950 + (jahit ? 3 * Math.sin(t * 50) : 0), r: 0 }} w={270} h={330}><Lembar i={i} w={270} /></Benda>;
        })}
        <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, zIndex: 5, overflow: "visible" }} aria-hidden>
          {[0, 1].map((i) => { const x = 65 + (i + 1) * W + 10 + geser; return x < xJarum + 10 || jalan >= 1 ? <path key={i} d={`M${x} 964 V1278`} stroke={warna.navy} strokeWidth="9" strokeDasharray="22 14" /> : null; })}
        </svg>
        {/* label ongkir: dua rontok, yang lama diganti satu yang baru */}
        {[0, 1, 2].map((i) => {
          const d = 24.9 + i * 0.16;
          const j = Math.max(0, t - d);
          const x = 105 + i * W + geser + i * 50 * (1 - maju01(t, 22.9 + i * 0.6, 0.4));
          return j < 0.9 ? <Benda key={i} z={6} p={{ x: x + (i - 1) * 90 * j, y: 1290 - 120 * j + 1500 * j * j, r: 6 * Math.sin(t * 9 + i) + (i % 2 ? 1 : -1) * 240 * j }} w={190} h={84} asal="50% -30%"><LabelOngkir /></Benda> : null;
        })}
      </div>
      {baru > 0 ? <Benda z={8} p={{ x: 200, y: 1295 + sentakan(t, 25.6, 6), s: baru }} w={620} h={130} asal="50% 0%"><div style={{ transform: "scale(1.45)", transformOrigin: "0 0" }}><LabelOngkir isi="Ongkir baru, 1 paket" w={430} /></div></Benda> : null}
      <Benda z={7} p={{ x: xJarum - 118 * 1.15 - 20 + 900 * mundur, y: 600, s: 1.15 }} w={460} h={380} asal="0 0"><MesinJahit putar={t * 900 * (jahit ? 1 : 0)} jarum={jahit ? Math.abs(Math.sin(t * 26)) : 0} geserKain={0} warnaKain="navy" /></Benda>
      {mundur > 0 ? <Benda z={8} p={{ x: 260, y: 740, s: taruh(t, 24.95, 0.4) }} w={500} h={110}><Plakat w={500} h={110} ukuran={56}>Jadi satu tagihan</Plakat></Benda> : null}
    </Adegan>
  );
};

const Terima: React.FC<{ t: number }> = ({ t }) => {
  const jalan = maju01(t, 27.0, 1.35, halus);
  const buka = maju01(t, 28.6, 0.5, halus);
  const sorot = t > 30.1;
  return (
    <Adegan t={t} dari={26.55} sampai={32.55}>
      {buka < 1 ? (
        <div style={{ position: "absolute", inset: 0, transform: `translateY(${900 * buka}px)` }}>
          <div style={{ position: "absolute", left: -400, width: 2000, top: 1250, height: 700, backgroundColor: "#120E4A", borderTop: `12px solid ${warna.navyTerang}` }} />
          <Benda p={{ x: 640, y: 905, s: 1.35 }} w={240} h={230} asal="0 0"><TokoKertas nama="Butik Aisyah" nyala={jalan >= 1} /></Benda>
          <Benda z={4} p={{ x: -560 + 600 * jalan, y: 940 + 3 * Math.sin(t * 40) * (jalan < 1 ? 1 : 0), s: 1 }} w={560} h={320}><MobilKurir putar={jalan * 900}><div style={{ position: "absolute", left: 196, top: -126, transform: "scale(0.36)", transformOrigin: "0 0" }}><Kardus buka={0} judul="1 PAKET" isi="10 pcs" /></div></MobilKurir></Benda>
        </div>
      ) : null}
      {buka > 0 ? (
        <>
          <MejaRendah y={1400} />
          <Benda z={6} p={{ x: 120, y: 560 + 900 * (1 - buka), r: -1 }} w={780} h={790}>
            <Kertas style={{ width: 780, height: 790, boxSizing: "border-box", padding: "44px 52px", borderTop: `22px solid ${warna.navy}` }}>
              <div style={{ ...gayaJudul, fontSize: 72, lineHeight: 1.1, color: warna.navy }}>Tagihan baru</div>
              <div style={{ ...gayaSemiPadat, fontSize: 42, color: tintaPudar(0.75), marginBottom: 20 }}>Gabungan dari 3 tagihan</div>
              {[["Gamis dan khimar", "10 pcs"], ["Ongkir", "1 paket"]].map(([a, b]) => <div key={a} style={{ ...gayaSemiPadat, fontWeight: 700, display: "flex", justifyContent: "space-between", fontSize: 50, padding: "24px 0", borderTop: `5px solid ${warna.mailerTua}`, color: warna.tinta }}><span>{a}</span><span>{b}</span></div>)}
              <div style={{ ...gayaSemiPadat, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 50, padding: "26px 28px", margin: "14px -28px 0", borderRadius: 14, color: warna.tinta, backgroundColor: sorot ? warna.stabilo : warna.kertas, transform: `scale(${1 + 0.04 * Math.sin(maju01(t, 30.1, 0.4, lurus) * Math.PI)})`, opacity: maju01(t, 29.3, 0.3) }}><span>Sudah dibayar</span><span>Rp100.000</span></div>
              {t > 31.15 ? <div style={{ display: "flex", alignItems: "center", gap: 20, marginTop: 24, ...gayaSemiPadat, fontWeight: 700, fontSize: 46, color: "#33723F", transform: `scale(${taruh(t, 31.2, 0.35)})`, transformOrigin: "0 50%" }}><Centang s={64} />Tetap terhitung</div> : null}
            </Kertas>
          </Benda>
        </>
      ) : null}
    </Adegan>
  );
};

const Penutup: React.FC<{ t: number }> = ({ t }) => {
  const gunting = 0.5 + 0.5 * Math.sin(t * 9);
  const putus = t > 34.5;
  return (
    <Adegan t={t} dari={32.6}>
      <SariPanggung t={t} p={{ x: 110, y: 900, s: 1.4 }} raut={putus ? "senang" : "biasa"} lirik={0.7} lirikY={0.8} />
      <MejaRendah y={1330} />
      <Benda z={3} p={{ x: 500, y: 925, s: 1.08 }} w={460} h={380} asal="0 0"><MesinJahit putar={0} jarum={0} geserKain={0} warnaKain="navy" /></Benda>
      <Benda z={4} p={{ x: 250, y: 1270 + (putus ? 30 * maju01(t, 34.5, 0.3) : 0), r: -3, s: 1 }} w={370} h={190}><Kertas style={{ width: 370, height: 190, boxSizing: "border-box", padding: "22px 28px", borderTop: `14px solid ${warna.navy}` }}><div style={{ ...gayaJudul, fontSize: 46, color: warna.navy }}>Satu tagihan</div><div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 38 }}>Ongkir 1 paket</div></Kertas></Benda>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, zIndex: 6 }} aria-hidden>{putus ? <><path d={`M626 1230 Q630 1250 ${640 + 5 * Math.sin(t * 5)} 1262`} stroke={warna.stabilo} strokeWidth="7" fill="none" strokeLinecap="round" /><path d="M590 1320 Q606 1300 618 1306" stroke={warna.stabilo} strokeWidth="7" fill="none" strokeLinecap="round" /></> : <path d="M626 1230 Q630 1290 590 1310" stroke={warna.stabilo} strokeWidth="7" fill="none" />}</svg>
      <Benda z={7} p={{ x: 660 + 30 * (putus ? maju01(t, 34.6, 0.4) : 0), y: 1210, s: 0.9, r: -90 }} w={150} h={150}><Gunting buka={putus ? 0.5 : gunting} /></Benda>
    </Adegan>
  );
};

const EFEK: EfekSuara[] = [
  ["kertas", 0.1, 0.34], ["ketuk", 1.35, 0.4, 1], ["ketuk", 1.85, 0.4, 1.12], ["ketuk", 2.15, 0.42, 1.25], ["sedot", 3.2, 0.2], ...[4.85, 5.3, 5.65].map((d, i) => ["kertas", d, 0.42, 1 + i * 0.07] as EfekSuara), ["jatuh", 7.45, 0.3], ["bip", 7.95, 0.26, 1.4],
  ["sedot", 9.0, 0.2], ["bip", 9.4, 0.26, 1.2], ["kertas", 12.5, 0.36, 1.3], ["kertas", 12.75, 0.36, 1.2], ["kertas", 13.35, 0.4, 0.9], ...[13.95, 14.25, 14.55, 14.85].map((d) => ["ketuk", d, 0.15, 1.7] as EfekSuara), ["jatuh", 14.9, 0.2, 1.4],
  ["sedot", 15.3, 0.2], ["ketuk", 18.75, 0.24], ...[19.45, 19.8, 20.15].map((d, i) => ["ketuk", d, 0.42, 1 + i * 0.12] as EfekSuara), ["ketuk", 21.35, 0.46], ["sedot", 22.1, 0.2], ...Array.from({ length: 19 }, (_, i) => ["ketuk", 22.5 + i * 0.12, 0.17, 1.6] as EfekSuara), ["bip", 24.85, 0.28, 1.3], ["jatuh", 25.35, 0.24, 1.3], ["cap", 25.58, 0.42],
  ["sedot", 27.0, 0.28, 0.7], ["bip", 28.35, 0.26, 1.4], ["kertas", 28.65, 0.4], ["ketuk", 30.15, 0.34], ["bip", 31.25, 0.3, 1.5], ["sedot", 32.55, 0.2], ["ketuk", 33.6, 0.18, 1.6], ["ketuk", 34.5, 0.4, 1.5],
];

export const TigaTagihanTigaOngkir: React.FC = () => (
  <RakitReels
    akhir={AKHIR} narasi="R56-tiga-tagihan-ongkirnya-tiga-kali" ajakan={35.06} mundur={35.0} efek={EFEK}
    judul={[
      [-1, 3.15, ["Tiga tagihan,", "ongkirnya tiga kali?"], 104, "tiga"],
      [3.36, 5.75, ["Butik Aisyah", "belanja tiga kali"]],
      [5.9, 9.0, ["Tagihannya tiga,", "alamatnya sama"]],
      [9.3, 11.65, ["“Ongkirnya bisa", "sekali saja?”"]],
      [11.8, 15.3, ["Batalkan, lalu", "buat lagi dari awal"]],
      [15.58, 18.15, ["Buka tagihan", "Butik Aisyah"]],
      [18.25, 20.55, ["Belum lunas?", "Centang ketiganya"]],
      [20.7, 22.05, ["Lalu klik", "Gabung"]],
      [22.36, 24.3, ["Beratnya dihitung", "jadi satu paket"]],
      [24.4, 26.5, ["Ongkirnya", "tinggal satu"]],
      [26.71, 28.85, ["Terima satu", "tagihan baru"]],
      [29.0, 32.55, ["Yang sudah dibayar", "tetap terhitung"]],
      [32.76, AKHIR + 1, ["Sering minta", "ongkirnya digabung?"]],
    ]}
  >
    {(t) => <><Hook t={t} /><Datang t={t} /><Ulang t={t} /><Centangi t={t} /><Jahit t={t} /><Terima t={t} /><Penutup t={t} /></>}
  </RakitReels>
);
