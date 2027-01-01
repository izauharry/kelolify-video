/**
 * R49 · Beli tiga gratis satu, hadiahnya ketinggalan? — naskah: `naskah/R49-beli-tiga-gratis-satu-ketinggalan.md`.
 * Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: tiga gamis berjalan seperti induk bebek dan khimar
 * hadiahnya mengekor di belakang.
 */
import { detik, gayaBadan, gayaJudul, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { durasiDenganOutro, Kertas } from "../komponen";
import { Benda, Kardus, lintasan, maju01, MobilKurir, taruh, TitikKlik, type WarnaKain } from "../komponen/analogi";
import { LenganJangkau } from "./reels/alat";
import { Gamis, MejaRendah, Plakat } from "./reels/benda";
import { cepat, type EfekSuara, halus, KepalaToko, lurus, SariPanggung, sentakan, TombolHP } from "./reels/bersama";
import { Adegan, BulatTanya, Debu, GamisJalan, HpDi, Isian, KertasPesanan, KhimarKecil, RakitReels } from "./reels/panggung";

const AKHIR = 39.0;
export const DURASI_HADIAH = durasiDenganOutro(detik(AKHIR));
const WARNA: WarnaKain[] = ["dusty", "olive", "mocca"];

/** Jalan raya kecil di belakang meja. */
const Jalan: React.FC<{ y: number }> = ({ y }) => (
  <div style={{ position: "absolute", left: -300, width: 1700, top: y, height: 54, backgroundColor: "#151052", borderTop: `6px solid ${warna.navyTerang}` }}>
    {Array.from({ length: 12 }, (_, i) => <div key={i} style={{ position: "absolute", left: i * 150, top: 20, width: 80, height: 8, borderRadius: 4, backgroundColor: warna.navyTerang }} />)}
  </div>
);

const Hook: React.FC<{ t: number }> = ({ t }) => {
  const pergi = maju01(t, 1.0, 1.5, cepat);
  return (
    <Adegan t={t} dari={-1} sampai={3.15}>
      <Jalan y={880} />
      <Benda p={{ x: 90 + 1200 * pergi, y: 515 + 3 * Math.sin(t * 40), s: 1.15 }} w={560} h={320} asal="0 0"><MobilKurir putar={pergi * 1200} /></Benda>
      <Debu x={110} y={870} u={maju01(t, 1.15, 0.8, lurus)} besar={1.3} />
      <MejaRendah y={1400} />
      <Benda p={{ x: 290, y: 1385 - 440 - 50 * Math.abs(Math.sin(Math.max(0, t - 1.3) * 7)) * (t > 1.3 ? 1 : 0), s: 1 }} w={440} h={440} asal="50% 100%"><div style={{ transform: "scale(2.95)", transformOrigin: "0 0" }}><KhimarKecil t={t} lirik={-0.6 + 1.6 * pergi} sedih={t > 1.2} /></div></Benda>
    </Adegan>
  );
};

const PESANAN = [["Rumah Sekar", "3 gamis"], ["Butik Aisyah", "2 gamis"], ["Gamis Nia", "4 gamis"]] as const;
const Spanduk: React.FC<{ t: number }> = ({ t }) => (
  <div style={{ position: "relative", width: 860, height: 300, borderRadius: 10, backgroundColor: warna.kertas, boxShadow: "0 30px 50px -18px rgba(8,6,40,0.9)" }}>
    {[120, 740].map((x) => <div key={x} style={{ position: "absolute", left: x, top: -70, width: 7, height: 74, backgroundColor: warna.navyTerang }} />)}
    {t < 5.6 ? <div style={{ ...gayaJudul, position: "absolute", left: 0, right: 0, top: 84, textAlign: "center", fontSize: 92, color: warna.navy }}>Program baru</div> : null}
    <div style={{ position: "absolute", left: 20, top: 30, display: "flex" }}>{WARNA.map((w, i) => <div key={w} style={{ marginRight: -36, transform: `scale(${taruh(t, 5.6 + i * 0.16, 0.3)})` }}><Gamis w={185} warnaKain={w} /></div>)}</div>
    <div style={{ position: "absolute", left: 496, top: 106, ...gayaJudul, fontSize: 96, color: warna.navy, transform: `scale(${taruh(t, 6.5, 0.3)})` }}>+</div>
    <div style={{ position: "absolute", left: 590, top: 56, transform: `scale(${1.2 * taruh(t, 6.65, 0.35)})`, transformOrigin: "40% 60%" }}><KhimarKecil t={t} lirik={-0.6} /></div>
    <div style={{ ...gayaSemiPadat, fontWeight: 700, position: "absolute", left: 570, top: 236, width: 250, textAlign: "center", fontSize: 44, color: warna.tinta, opacity: maju01(t, 6.65, 0.2) }}>gratis</div>
    <div style={{ ...gayaSemiPadat, fontWeight: 700, position: "absolute", left: 90, top: 236, width: 340, textAlign: "center", fontSize: 44, color: warna.tinta, opacity: maju01(t, 5.6, 0.2) }}>beli 3</div>
  </div>
);

const Program: React.FC<{ t: number }> = ({ t }) => {
  const hitung = t > 8.1;
  const naik = maju01(t, 8.15, 0.45, halus);
  const kiniKe = t < 9.4 ? 0 : t < 10.2 ? 1 : 2;
  return (
    <Adegan t={t} dari={3.15} sampai={11.5}>
      <Benda p={{ x: 80, y: 520 - 1000 * naik, r: 1.2 * Math.sin(t * 2) }} w={860} h={300} asal="50% -400px"><Spanduk t={t} /></Benda>
      <SariPanggung t={t} p={{ x: 330, y: 905 - 60 * naik, s: 1.35 }} raut={hitung ? "lelah" : "senang"} lirik={hitung ? (kiniKe - 1) * 0.9 : 0} lirikY={hitung ? 0.9 : -0.7} miring={hitung ? 3 * Math.sin(t * 5) : 0} />
      <MejaRendah y={1280} />
      {PESANAN.map(([nama, isi], i) => {
        const p = lintasan(t, [[4.9 + i * 0.3, { x: 1150, y: 1180, r: 12 }], [5.3 + i * 0.3, { x: 320 + (i - 1) * 30, y: 1330 - i * 30, r: (i - 1) * 3 }, 80], [8.15, { x: 320 + (i - 1) * 30, y: 1330 - i * 30, r: (i - 1) * 3 }], [8.6, { x: 56 + i * 306, y: 1310 }]]);
        const tanya = taruh(t, 9.9 + i * 0.28, 0.3);
        return (
          <Benda key={nama} z={4 + i} p={{ ...p, y: p.y - (hitung && kiniKe === i ? 14 : 0) }} w={296} h={150}>
            <KertasPesanan nama={nama} isi={isi} w={296} ukuran={39} />
            {tanya > 0 ? <div style={{ position: "absolute", right: -8, top: -56, transform: `scale(${tanya})` }}><BulatTanya s={84}>?</BulatTanya></div> : null}
          </Benda>
        );
      })}
      {hitung ? <LenganJangkau z={9} dari={[610, 1230]} ke={[190 + kiniKe * 306 + 20 * Math.sin(t * 9), 1300]} p={maju01(t, 8.6, 0.3)} tebal={52} lengkung={-40} /> : null}
      {hitung ? <Benda z={3} p={{ x: 740, y: 690, s: taruh(t, 9.05, 0.3) }} w={220} h={170}><div style={{ ...gayaJudul, width: 220, textAlign: "center", fontSize: 130, color: warna.kertas, fontVariantNumeric: "tabular-nums" }}>{1 + (Math.floor(t * 4) % 4)}…</div></Benda> : null}
    </Adegan>
  );
};

const Kejar: React.FC<{ t: number }> = ({ t }) => {
  const pergi = maju01(t, 12.3, 2.2, cepat);
  const x = -160 + 760 * maju01(t, 12.5, 1.55, lurus);
  const lari = t < 14.05;
  const oleng = lari ? 0 : 12 * Math.sin((t - 14.05) * 11) * Math.exp(-(t - 14.05) * 1.6);
  return (
    <Adegan t={t} dari={11.55} sampai={15.15} keluar="atas">
      <Jalan y={900} />
      <Benda p={{ x: 120 + 1150 * pergi, y: 560 + 3 * Math.sin(t * 40), s: 1.08 }} w={560} h={320} asal="0 0"><MobilKurir putar={pergi * 1300}><div style={{ ...gayaSemiPadat, fontWeight: 700, position: "absolute", left: 40, top: -62, fontSize: 42, padding: "4px 18px", borderRadius: 8, backgroundColor: warna.stabilo, color: warna.tinta, whiteSpace: "nowrap" }}>Rumah Sekar</div></MobilKurir></Benda>
      {/* meja yang habis di tengah layar */}
      <div style={{ position: "absolute", left: -500, width: 1310, top: 1340, height: 800, backgroundColor: "#120E4A", borderTop: `12px solid ${warna.navyTerang}`, borderRight: `12px solid ${warna.navyTerang}`, boxSizing: "border-box" }} />
      <Benda p={{ x: x - 10, y: 1352 - 330 - (lari ? Math.abs(Math.sin(t * 13)) * 50 : 0), r: oleng + (lari ? 8 : 0) }} w={330} h={330} asal="60% 100%"><div style={{ transform: "scale(2.2)", transformOrigin: "0 0" }}><KhimarKecil t={t} jalan={lari ? t * 20 : 0} lirik={1} sedih /></div></Benda>
      <Debu x={x - 10} y={1330} u={lari && t > 12.5 ? (t * 3) % 1 : 0} />
    </Adegan>
  );
};

const Aturan: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={15.2} sampai={20.75} masuk="bawah">
    <HpDi x={246} y={510} s={0.8}>
      <KepalaToko judul="Hadiah Pembelian" />
      <div style={{ padding: "26px 30px" }}>
        <Isian label="Beli" aktif={t > 18.7 && t < 19.6} tinggi={190} isi={<><Gamis w={150} warnaKain="dusty" /><span style={{ flex: 1, fontSize: 52 }}>Gamis</span><span style={{ ...gayaJudul, fontSize: 90, color: warna.navy, transform: `scale(${1 + 0.3 * Math.sin(maju01(t, 18.95, 0.35, lurus) * Math.PI)})` }}>{t > 18.95 ? 3 : 0}</span></>} />
        <Isian style={{ marginTop: 30 }} label="Gratis" aktif={t >= 19.6} tinggi={190} isi={<><div style={{ width: 150, opacity: maju01(t, 19.75, 0.2) }}><KhimarKecil t={t} lirik={-0.5} /></div><span style={{ flex: 1, fontSize: 46, lineHeight: 1.1, whiteSpace: "normal", opacity: maju01(t, 19.75, 0.2) }}>Khimar Black</span><span style={{ ...gayaJudul, fontSize: 90, color: warna.navy, transform: `scale(${1 + 0.3 * Math.sin(maju01(t, 19.95, 0.35, lurus) * Math.PI)})` }}>{t > 19.95 ? 1 : 0}</span></>} />
        <TombolHP style={{ marginTop: 44, position: "relative" }} tinggi={116} aktif={t > 20}>Simpan<div style={{ position: "absolute", left: 300, top: 58 }}><TitikKlik t={t} klik={20.45} /></div></TombolHP>
      </div>
    </HpDi>
    <SariPanggung t={t} p={{ x: -40, y: 1010, s: 1.2 }} raut="senang" lirik={0.9} lirikY={-0.3} />
    <MejaRendah y={1400} />
  </Adegan>
);

/** Parade: rombongan pertama lengkap, rombongan kedua menunggu satu gamis lagi. */
const Parade: React.FC<{ t: number }> = ({ t }) => {
  const Y = 1260;
  const maju = -860 + 870 * maju01(t, 20.95, 1.75, lurus) + 1250 * maju01(t, 23.05, 1.2, lurus);
  const jalan1 = t < 22.7 || t > 23.05;
  const khimar1 = lintasan(t, [[22.55, { x: -200, y: 0 }], [23.05, { x: 2, y: 0 }]]).x;
  const x2 = lintasan(t, [[24.2, { x: -640, y: 0 }], [25.2, { x: 350, y: 0 }]]).x;
  const jalan2 = t > 24.2 && t < 25.2;
  const ketiga = -420 + 750 * maju01(t, 26.6, 0.6, halus);
  const ekor = taruh(t, 27.0, 0.3);
  return (
    <Adegan t={t} dari={20.8} sampai={27.7}>
      <MejaRendah y={Y} />
      {t < 24.4 ? (
        <>
          {WARNA.map((w, i) => <Benda key={w} z={5 - i} p={{ x: maju + 620 - i * 245, y: Y - 430 - (jalan1 ? Math.abs(Math.sin(t * 9 + i)) * 22 : 0) }} w={360} h={432} asal="50% 100%"><div style={{ transform: "scale(1.2)", transformOrigin: "0 0" }}><GamisJalan t={t + i} jalan={jalan1 ? t * 9 + i : 0} warnaKain={w} lirik={t > 22.5 && t < 23.1 ? -0.9 : 0.8} /></div></Benda>)}
          <Benda z={9} p={{ x: (t < 23.05 ? 0 : maju + 100) + khimar1, y: Y - 236 - Math.abs(Math.sin(t * 12)) * 46 }} w={240} h={240} asal="50% 100%"><div style={{ transform: "scale(1.6)", transformOrigin: "0 0" }}><KhimarKecil t={t} jalan={t * 16} /></div></Benda>
        </>
      ) : null}
      {t > 24.2 ? (
        <>
          {[0, 1].map((i) => <Benda key={i} z={5 - i} p={{ x: x2 + 290 - i * 240, y: Y - 430 - (jalan2 ? Math.abs(Math.sin(t * 9 + i)) * 22 : 0) }} w={360} h={432} asal="50% 100%"><div style={{ transform: "scale(1.2)", transformOrigin: "0 0" }}><GamisJalan t={t + i} jalan={jalan2 ? t * 9 + i : 0} warnaKain={WARNA[i]} lirik={jalan2 ? 0.8 : -0.9} /></div></Benda>)}
          <Benda z={2} p={{ x: ketiga - 230 + 60, y: Y - 430 - (t > 26.6 && t < 27.2 ? Math.abs(Math.sin(t * 12)) * 30 : 0) }} w={360} h={432} asal="50% 100%"><div style={{ transform: "scale(1.2)", transformOrigin: "0 0" }}><GamisJalan t={t} jalan={t < 27.2 ? t * 12 : 0} warnaKain="mocca" /></div></Benda>
          <Benda z={9} p={{ x: -4, y: Y - 250 * ekor - 20, s: ekor }} w={240} h={240} asal="50% 0%"><div style={{ transform: "scale(1.5)", transformOrigin: "0 0" }}><KhimarKecil t={t} /></div></Benda>
          <Benda z={10} p={{ x: 120, y: 1330, s: taruh(t, 25.4, 0.35) }} w={780} h={124}><Plakat w={780} h={124} ukuran={58} sorot={t > 26.95}>{t > 26.95 ? "Khimar: gratis" : "Tambah 1 pcs lagi"}</Plakat></Benda>
        </>
      ) : <Benda z={10} p={{ x: 190, y: 1330, s: taruh(t, 21.4, 0.35) }} w={640} h={124}><Plakat w={640} h={124} ukuran={58} sorot={t > 22.95}>{t > 22.95 ? "Khimar: gratis" : "Rumah Sekar: 3 gamis"}</Plakat></Benda>}
    </Adegan>
  );
};

const LOMPAT = [30.2, 30.6, 31.0, 31.75];
const Kemas: React.FC<{ t: number }> = ({ t }) => {
  const tutup = maju01(t, 32.35, 0.35, halus);
  const isi = (i: number) => lintasan(t, [[LOMPAT[i], { x: 30 + i * 30, y: 1120, s: i === 3 ? 1 : 0.62 }], [LOMPAT[i] + 0.45, { x: 600, y: 1010, s: 0.5 }, 330]]);
  return (
    <Adegan t={t} dari={27.75} sampai={33.2}>
      <Benda p={{ x: 70, y: 500, r: -2 }} w={600} h={470}>
        <Kertas style={{ width: 600, height: 470, boxSizing: "border-box", padding: "28px 38px" }}>
          <div style={{ ...gayaJudul, fontSize: 56, color: warna.navy }}>Rumah Sekar</div>
          <div style={{ ...gayaBadan, fontSize: 36, color: tintaPudar(0.7), marginBottom: 14 }}>Isi pesanan</div>
          {[["Gamis", "3 pcs"], ["Khimar Black", "1 pcs"]].map(([a, b], i) => <div key={a} style={{ ...gayaSemiPadat, fontWeight: 700, height: 116, display: "flex", alignItems: "center", fontSize: 44, color: warna.tinta, borderTop: `4px solid ${warna.mailerTua}`, whiteSpace: "nowrap" }}><span style={{ flex: 1 }}>{a}{i ? <span style={{ marginLeft: 18, padding: "4px 16px", borderRadius: 8, fontSize: 38, backgroundColor: warna.stabilo, display: "inline-block", transform: `scale(${taruh(t, 28.75, 0.3)})` }}>Gratis</span> : null}</span><span>{b}</span></div>)}
        </Kertas>
      </Benda>
      <SariPanggung t={t} p={{ x: 690, y: 690, s: 1.1 }} raut="senang" lirik={-0.5} lirikY={t > 30 ? 0.9 : -0.2} />
      <div style={{ position: "absolute", left: 660, top: 1064, width: 500, height: 500 }} />
      <MejaRendah y={1400} />
      {t < 33.7 ? (
        <Benda z={4} p={{ x: 480, y: 1060 + sentakan(t, 32.65, 8), s: 1.05 }} w={440} h={360}>
          <Kardus buka={1 - tutup} judul="R. SEKAR" isi="3 gamis, 1 khimar" >
            {LOMPAT.map((d, i) => t > d + 0.44 ? <div key={i} style={{ position: "absolute", left: 50 + i * 70, top: 20 + i * 4, opacity: 1 - tutup }}>{i < 3 ? <Gamis w={130} warnaKain={WARNA[i]} /> : <KhimarKecil t={t} />}</div> : null)}
          </Kardus>
        </Benda>
      ) : null}
      {LOMPAT.map((d, i) => t < d + 0.45 ? <Benda key={i} z={i === 3 ? 3 : 2} p={t < d ? { x: i === 3 ? 300 : 20 + i * 90, y: i === 3 ? 1228 - Math.abs(Math.sin(t * 6)) * 20 : 1080, s: i === 3 ? 1.35 : 0.9 } : { ...isi(i), s: i === 3 ? 0.9 : 0.5 }} w={i === 3 ? 150 : 300} h={i === 3 ? 150 : 360} asal="50% 100%">{i < 3 ? <GamisJalan t={t + i} jalan={0} warnaKain={WARNA[i]} /> : <KhimarKecil t={t} />}</Benda> : null)}
    </Adegan>
  );
};

const Giliran: React.FC<{ t: number }> = ({ t }) => {
  const geser = (t - 33.2) * 190;
  return (
    <Adegan t={t} dari={33.25}>
      <SariPanggung t={t} p={{ x: 320, y: 620, s: 1.4 }} raut="senang" lirik={Math.sin(t * 1.5)} lirikY={0.7} />
      <MejaRendah y={1040} />
      {[0, 1].map((b) => Array.from({ length: 12 }, (_, i) => {
        const arah = b ? -1 : 1;
        const x = ((((i * 190 + arah * geser) % 2280) + 2280) % 2280) - 500;
        const khimar = b ? i % 4 === 0 : i % 4 === 3;
        const urut = b ? i % 4 : 3 - (i % 4);
        const y = (b ? 1480 : 1250) - Math.abs(Math.sin(t * 8 + i)) * 16;
        const khimarX = arah > 0 ? i % 4 === 0 : i % 4 === 3;
        return (
          <Benda key={`${b}${i}`} z={5 + b} p={{ x, y: y - (khimarX ? 130 : 226) }} w={khimarX ? 150 : 188} h={khimarX ? 150 : 226} asal="50% 100%">
            <div style={{ transform: `scaleX(${arah})` }}>{khimarX ? <div style={{ transform: "scale(0.88)", transformOrigin: "50% 0" }}><KhimarKecil t={t} jalan={t * 14 + i} /></div> : <div style={{ transform: "scale(0.63)", transformOrigin: "0 0" }}><GamisJalan t={t + i} jalan={t * 8 + i} warnaKain={WARNA[(urut + (khimar ? 0 : 1)) % 3]} /></div>}</div>
          </Benda>
        );
      }))}
      <div style={{ position: "absolute", left: -500, width: 2100, top: 1256, height: 10, backgroundColor: warna.navyTerang, opacity: 0.6 }} />
      <div style={{ position: "absolute", left: -500, width: 2100, top: 1486, height: 10, backgroundColor: warna.navyTerang, opacity: 0.6 }} />
    </Adegan>
  );
};

const EFEK: EfekSuara[] = [
  ["jatuh", 1.0, 0.3, 0.8], ["sedot", 1.3, 0.26, 0.8], ["ketuk", 1.75, 0.24, 1.5], ["ketuk", 2.2, 0.24, 1.5], ["sedot", 3.15, 0.2], ...[5.6, 5.76, 5.92].map((d, i) => ["ketuk", d, 0.3, 1 + i * 0.1] as EfekSuara), ["bip", 6.7, 0.28, 1.4], ...[5.25, 5.55, 5.85].map((d) => ["kertas", d, 0.24] as EfekSuara),
  ["sedot", 8.15, 0.2], ...[8.8, 9.4, 10.2].map((d) => ["ketuk", d, 0.26] as EfekSuara), ["salah", 10.9, 0.22], ["jatuh", 12.3, 0.28, 0.8], ...Array.from({ length: 7 }, (_, i) => ["langkah", 12.55 + i * 0.22, 0.2, 1.5] as EfekSuara), ["salah", 14.2, 0.26],
  ["sedot", 15.2, 0.2], ["ketuk", 18.95, 0.34], ["ketuk", 19.95, 0.34, 1.2], ["ketuk", 20.45, 0.42], ...Array.from({ length: 6 }, (_, i) => ["langkah", 21.0 + i * 0.3, 0.24, 1.1] as EfekSuara), ["bip", 22.95, 0.3, 1.4], ...Array.from({ length: 4 }, (_, i) => ["langkah", 23.1 + i * 0.25, 0.2, 1.2] as EfekSuara), ...[24.3, 24.6, 24.9].map((d) => ["langkah", d, 0.24] as EfekSuara), ["ketuk", 25.45, 0.3], ["langkah", 26.7, 0.26, 1.3], ["bip", 27.0, 0.3, 1.4],
  ["sedot", 27.75, 0.2], ["ketuk", 28.8, 0.34], ...LOMPAT.map((d, i) => ["jatuh", d + 0.42, 0.26, 1.3 + i * 0.1] as EfekSuara), ["cap", 32.65, 0.34], ["sedot", 33.2, 0.2], ...Array.from({ length: 8 }, (_, i) => ["langkah", 33.7 + i * 0.4, 0.12, 1.3] as EfekSuara),
];

export const HadiahKetinggalan: React.FC = () => (
  <RakitReels
    akhir={AKHIR} narasi="R49-beli-tiga-gratis-satu-ketinggalan" ajakan={36.78} mundur={36.8} efek={EFEK}
    judul={[
      [-1, 3.1, ["Beli tiga gratis satu,", "hadiahnya ketinggalan?"], 78, "ketinggalan?"],
      [3.76, 5.35, ["Toko Sari", "ada program"]],
      [5.49, 8.05, ["Beli tiga gamis,", "gratis satu khimar"]],
      [8.38, 11.5, ["Dihitung sendiri,", "dapat atau tidak"]],
      [11.74, 13.4, ["Paketnya", "sudah berangkat"]],
      [13.5, 15.15, ["Khimarnya", "masih di meja"]],
      [15.58, 18.75, ["Di Kelolify, buat", "aturannya sekali"]],
      [18.92, 20.75, ["Beli berapa,", "dapat apa"]],
      [21.19, 24.1, ["Beli tiga,", "khimarnya ikut"]],
      [24.36, 27.7, ["Baru dua?", "Kurang satu lagi"]],
      [28.14, 29.95, ["Hadiahnya", "tercatat"]],
      [30.05, 33.2, ["Waktu dikemas,", "khimarnya ikut"], 96],
      [33.74, AKHIR + 1, ["Gratis satu Anda,", "siapa yang hitung?"]],
    ]}
  >
    {(t) => <><Hook t={t} /><Program t={t} /><Kejar t={t} /><Aturan t={t} /><Parade t={t} /><Kemas t={t} /><Giliran t={t} /></>}
  </RakitReels>
);
