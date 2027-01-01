/**
 * R51 · Belanjanya sudah banyak, levelnya belum naik? — naskah: `naskah/R51-belanja-banyak-level-belum-naik.md`.
 * Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: tagihan yang dibayar menyalakan lampu lantai satu per satu,
 * lalu liftnya naik sendiri dan pintu Agen terbuka.
 */
import { detik, gayaBadan, gayaJudul, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { durasiDenganOutro, Kertas } from "../komponen";
import { Benda, Kalkulator, lintasan, maju01, Orang, taruh, TitikKlik, type WarnaKain } from "../komponen/analogi";
import { LenganJangkau } from "./reels/alat";
import { MejaRendah, Plakat, Sakelar } from "./reels/benda";
import { ChatBesar, type EfekSuara, halus, KepalaToko, Lonceng, lurus, rp, SariPanggung, sentakan } from "./reels/bersama";
import { Adegan, HpDi, Isian, ketik, RakitReels } from "./reels/panggung";

const AKHIR = 39.7;
export const DURASI_LEVEL = durasiDenganOutro(detik(AKHIR));

/** Bingkai yang memotong tali dan lorong lift di bawah judul. */
const Bawah: React.FC<{ y?: number; children: React.ReactNode }> = ({ y = 520, children }) => <div style={{ position: "absolute", left: -400, width: 1900, top: y, height: 1800, overflow: "hidden" }}><div style={{ position: "absolute", left: 400, top: -y, width: 1080, height: 1920 }}>{children}</div></div>;

/** Kabin lift, 420 × 540. `buka` 0..1 = pintu terbuka, `papan` = tulisan di atasnya. */
const Kabin: React.FC<{ buka: number; papan?: string; sorot?: boolean; tali?: number; children?: React.ReactNode }> = ({ buka, papan, sorot, tali = 0, children }) => (
  <div style={{ position: "relative", width: 420, height: 540 }}>
    {tali ? <><div style={{ position: "absolute", left: 180, top: -tali, width: 8, height: tali, backgroundColor: warna.mailerTua }} /><div style={{ position: "absolute", left: 232, top: -tali, width: 8, height: tali, backgroundColor: warna.mailerTua }} /></> : null}
    <div style={{ position: "absolute", inset: 0, borderRadius: 14, backgroundColor: warna.mailerTua }} />
    <div style={{ position: "absolute", left: 26, top: 96, width: 368, height: 418, overflow: "hidden", backgroundColor: "#FFF6C2" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 250, height: 12, backgroundColor: "#D8CC86" }} />
      {children}
      {[0, 1].map((i) => <div key={i} style={{ position: "absolute", left: i ? 184 + 178 * buka : -178 * buka, top: 0, width: 184, height: 418, backgroundColor: warna.mailer, borderLeft: i ? `5px solid ${warna.navyGelap}` : undefined, borderRight: i ? undefined : `5px solid ${warna.navyGelap}`, boxSizing: "border-box" }} />)}
    </div>
    {papan ? <div style={{ ...gayaJudul, position: "absolute", left: 40, right: 40, top: 14, height: 68, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 46, backgroundColor: sorot ? warna.stabilo : warna.navyGelap, color: sorot ? warna.tinta : warna.kertas }}>{papan}</div> : null}
  </div>
);
const Penumpang: React.FC<{ warnaKain: WarnaKain; baju: WarnaKain; kesal?: boolean; y?: number; r?: number }> = ({ warnaKain, baju, kesal, y = 0, r = 0 }) => <div style={{ position: "absolute", left: 24, top: 70 + y, transform: `scale(1.45) rotate(${r}deg)`, transformOrigin: "0 0" }}><Orang warnaKain={warnaKain} baju={baju} badan={80} kesal={kesal} /></div>;

const Lorong: React.FC<{ x: number; w?: number }> = ({ x, w = 480 }) => (
  <div style={{ position: "absolute", left: x, top: -400, width: w, height: 2600, backgroundColor: "#151052", borderLeft: `10px solid ${warna.navyTerang}`, borderRight: `10px solid ${warna.navyTerang}`, boxSizing: "border-box" }} />
);

const TEKAN = [0.25, 0.6, 0.95, 1.3, 1.6, 1.85, 2.1, 2.35, 2.6, 2.85, 3.1];
const Hook: React.FC<{ t: number }> = ({ t }) => {
  const d = [...TEKAN].reverse().find((x) => t >= x) ?? -1;
  const masuk = Math.max(0, 1 - Math.abs(t - d - 0.06) / 0.11);
  return (
    <Adegan t={t} dari={-1} sampai={3.55} keluar="bawah">
      <div style={{ position: "absolute", left: 60, top: 560, width: 620, height: 860, borderRadius: 18, backgroundColor: "#FFF6C2", border: `26px solid ${warna.mailerTua}`, boxSizing: "border-box", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 560, height: 14, backgroundColor: "#D8CC86" }} />
        <div style={{ position: "absolute", left: 50, top: 190, transform: `scale(2.1) rotate(${2 * Math.sin(t * 11) * masuk}deg)`, transformOrigin: "0 0" }}><Orang warnaKain="olive" baju="krem" badan={160} kesal={t > 1.9} /></div>
      </div>
      <div style={{ position: "absolute", left: 700, top: 640, width: 250, height: 640, borderRadius: 18, backgroundColor: warna.mailer, boxShadow: "0 26px 44px -16px rgba(8,6,40,0.85)" }}>
        <div style={{ ...gayaSemiPadat, fontWeight: 700, textAlign: "center", marginTop: 26, fontSize: 42, color: warna.tinta }}>Agen</div>
        <div style={{ margin: "14px auto", width: 170, height: 170, borderRadius: 90, border: `12px solid ${warna.mailerTua}`, boxSizing: "border-box", backgroundColor: warna.kertas, transform: `scale(${1 - 0.1 * masuk})`, display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="90" height="80" viewBox="0 0 90 80" aria-hidden><path d="M45 6 L84 72 L6 72 Z" fill={warna.navy} /></svg></div>
        <div style={{ ...gayaSemiPadat, fontWeight: 700, textAlign: "center", marginTop: 26, fontSize: 42, color: warna.tinta }}>Reseller</div>
        <div style={{ margin: "14px auto", width: 170, height: 170, borderRadius: 90, border: `12px solid ${warna.stabilo}`, boxSizing: "border-box", backgroundColor: "#FFF6A0", display: "flex", alignItems: "center", justifyContent: "center" }}><div style={{ width: 46, height: 46, borderRadius: 30, backgroundColor: warna.navy }} /></div>
      </div>
      <LenganJangkau z={6} dari={[560, 1330]} ke={[740 + 40 * masuk, 850]} p={maju01(t + 1, 0.4, 0.4)} baju="krem" tebal={66} lengkung={-90} />
    </Adegan>
  );
};

const BULAN = ["Januari", "Februari", "Maret"];
const Hitung: React.FC<{ t: number }> = ({ t }) => {
  const nia = maju01(t, 11.0, 0.9, halus);
  const geser = -110 * nia;
  const angka = Math.round(4_250_000 * maju01(t, 8.0, 2.6, lurus));
  return (
    <Adegan t={t} dari={3.6} sampai={15.15} masuk="atas" keluar="kiri">
      {t < 6.6 ? (
        <div style={{ position: "absolute", inset: 0, transform: `translateX(${-1200 * maju01(t, 6.2, 0.4)}px)` }}>
          <Bawah><Lorong x={60} />
          <Benda p={{ x: 90, y: 740 + sentakan(t, 4.3, 5) }} w={420} h={540}><Kabin buka={1} papan="Reseller" tali={600}><Penumpang warnaKain="olive" baju="krem" kesal /></Kabin></Benda></Bawah>
          <Benda z={6} p={{ x: 430, y: 620, s: taruh(t, 4.3, 0.4) }} w={520} h={170} asal="0% 100%"><ChatBesar nama="Butik Aisyah" pesan="Kapan naik jadi Agen?" w={530} ukuran={43} /></Benda>
        </div>
      ) : null}
      {t > 6.15 ? (
        <div style={{ position: "absolute", inset: 0, transform: `translateX(${1200 * (1 - maju01(t, 6.2, 0.45)) + geser}px)` }}>
          <SariPanggung t={t} p={{ x: 320, y: 720, s: 1.4 }} raut={t < 9.7 ? "biasa" : t < 11.3 ? "lelah" : "kaget"} lirik={t > 11.2 ? 0.95 : 0.6 * Math.sin(t * 3)} lirikY={t > 11.2 ? -0.1 : 0.9} />
          <MejaRendah y={1190} />
          {BULAN.map((b, i) => (
            <div key={b}>
              {[0, 1, 2, 3].map((k) => <Benda key={k} z={4} p={{ ...lintasan(t, [[6.5 + i * 0.6 + k * 0.1, { x: 1150, y: 900 }], [6.85 + i * 0.6 + k * 0.1, { x: 150 + i * 250, y: 1120 - k * 26 }, 120]]), r: (k % 2 ? 2 : -3), o: t > 6.5 + i * 0.6 + k * 0.1 ? 1 : 0 }} w={220} h={120}><Kertas style={{ width: 220, height: 120, boxSizing: "border-box", padding: "12px 18px", borderLeft: `10px solid ${warna.navyTerang}` }}><div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 30 }}>Tagihan</div><div style={{ ...gayaBadan, fontSize: 28 }}>Butik Aisyah</div></Kertas></Benda>)}
              <Benda z={6} p={{ x: 150 + i * 250, y: 1230, s: taruh(t, 7.6 + i * 0.35, 0.3) }} w={220} h={76}><Plakat w={220} h={76} ukuran={40} sorot={Math.floor(maju01(t, 8, 2.6, lurus) * 3) === i && t > 8 && t < 10.5}>{b}</Plakat></Benda>
            </div>
          ))}
          <Benda z={7} p={{ x: 280, y: 1325, s: taruh(t, 7.8, 0.4) * 0.98 }} w={460} h={230} asal="50% 0%"><Kalkulator layar={angka.toLocaleString("id-ID") + (t > 11 ? "…" : "")} tekan={t < 10.8 ? Math.floor(t * 9) % 10 : undefined} /></Benda>
        </div>
      ) : null}
      {nia > 0 ? (
        <>
          <Bawah><Benda z={9} p={{ x: 600, y: -300 + 870 * nia + sentakan(t, 11.9, 9), s: 0.88 }} w={420} h={540} asal="0 0"><Kabin buka={maju01(t, 11.95, 0.4)} papan="Reseller" tali={700}><Penumpang warnaKain="dusty" baju="sage" kesal={t > 13.2} /></Kabin></Benda></Bawah>
          <Benda z={11} p={{ x: 330, y: 560, s: taruh(t, 12.1, 0.4) }} w={470} h={160} asal="100% 60%"><ChatBesar nama="Gamis Nia" pesan="Kak, aku kapan naik?" w={490} ukuran={42} /></Benda>
          {t > 13.3 ? <Benda z={11} p={{ x: 640, y: 1325, s: taruh(t, 13.35, 0.35), r: -4 }} w={280} h={96}><Plakat w={280} h={96} ukuran={38} merah>Belum dijawab</Plakat></Benda> : null}
        </>
      ) : null}
    </Adegan>
  );
};

const Saklar: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={15.25} sampai={22.15} masuk="bawah" keluar="atas">
    <SariPanggung t={t} p={{ x: -30, y: 930, s: 1.25 }} raut="senang" lirik={0.9} lirikY={-0.2} />
    <MejaRendah y={1400} />
    <HpDi x={270} y={510} s={0.84}>
      <KepalaToko judul="Grup Pelanggan" />
      <div style={{ padding: "26px 30px" }}>
        {["Reseller", "Agen"].map((g, i) => <div key={g} style={{ ...gayaJudul, height: 108, marginBottom: 18, borderRadius: 14, display: "flex", alignItems: "center", padding: "0 28px", fontSize: 50, color: i && t > 18.1 ? warna.kertas : warna.tinta, backgroundColor: i && t > 18.1 ? warna.navy : warna.kertas, position: "relative" }}>{g}{i ? <div style={{ position: "absolute", left: 300, top: 54 }}><TitikKlik t={t} klik={18.1} /></div> : null}</div>)}
        {t > 18.2 ? (
          <div style={{ opacity: maju01(t, 18.25, 0.25), transform: `translateY(${40 * (1 - maju01(t, 18.25, 0.3))}px)` }}>
            <div style={{ ...gayaSemiPadat, fontWeight: 700, position: "relative", display: "flex", alignItems: "center", gap: 20, borderRadius: 14, backgroundColor: warna.kertas, padding: "26px 24px", fontSize: 46, lineHeight: 1.15, color: warna.tinta }}><span style={{ flex: 1 }}>Auto Naik<br />ke Grup Ini</span><div style={{ transform: "scale(1.15)" }}><Sakelar nyala={maju01(t, 19.25, 0.2)} /></div><div style={{ position: "absolute", left: 510, top: 74 }}><TitikKlik t={t} klik={19.22} /></div></div>
            <Isian style={{ marginTop: 30, opacity: maju01(t, 19.6, 0.3) }} label="Minimal belanja" aktif={t > 20.3} tinggi={120} isi={<span style={{ fontSize: 62, fontWeight: 800 }}>{ketik(t, 20.6, 0.7, "Rp10.000.000")}</span>} />
          </div>
        ) : null}
      </div>
    </HpDi>
  </Adegan>
);

const BAYAR = [22.65, 23.0, 23.35, 23.7, 24.05, 24.4, 24.7, 24.95];
const LiftNaik: React.FC<{ t: number }> = ({ t }) => {
  const isi = BAYAR.filter((d) => t > d + 0.42).length;
  const penuh = isi === BAYAR.length;
  const naik = maju01(t, 25.95, 0.75, halus);
  const y = 1010 - 470 * naik + sentakan(t, 26.72, 8);
  const buka = maju01(t, 26.75, 0.4, halus);
  const kabar = taruh(t, 27.75, 0.35);
  return (
    <Adegan t={t} dari={22.2} sampai={28.95} masuk="bawah">
      <Bawah><Lorong x={430} w={500} />
      {[["Agen", 560], ["Reseller", 1040]].map(([n, ty], i) => <div key={n} style={{ position: "absolute", left: 400, width: 560, top: (ty as number) + 426, height: 22, backgroundColor: i === 0 && naik >= 1 ? warna.stabilo : warna.navyTerang }} />)}
      <Benda z={4} p={{ x: 486, y, s: 0.9 }} w={420} h={540} asal="0 0"><Kabin buka={buka} papan={naik > 0.6 ? "Agen" : "Reseller"} sorot={naik >= 1} tali={900}><Penumpang warnaKain="olive" baju="krem" y={-20 * Math.abs(Math.sin(t * 9)) * (t > 27 ? 1 : 0)} /></Kabin></Benda></Bawah>
      {/* lampu lantai: terisi oleh tagihan yang dibayar */}
      <div style={{ position: "absolute", left: 90, top: 560, width: 260, height: 890, borderRadius: 22, backgroundColor: warna.navyGelap, border: `8px solid ${penuh ? warna.stabilo : warna.navyTerang}`, boxSizing: "border-box", padding: 18, display: "flex", flexDirection: "column-reverse", gap: 12 }}>
        {BAYAR.map((d) => <div key={d} style={{ flex: 1, borderRadius: 12, backgroundColor: t > d + 0.42 ? warna.stabilo : "#2A2488", transform: `scale(${1 + 0.1 * Math.sin(maju01(t, d + 0.42, 0.25, lurus) * Math.PI)})` }} />)}
      </div>
      {BAYAR.map((d, i) => {
        if (t < d || t > d + 0.44) return null;
        const p = lintasan(t, [[d, { x: 1000, y: 1300, r: 14 }], [d + 0.43, { x: 100, y: 1330 - i * 105, r: -3, s: 0.8 }, 170]]);
        return <Benda key={d} z={8} p={p} w={250} h={110}><Kertas style={{ width: 250, height: 110, boxSizing: "border-box", padding: "12px 18px", borderLeft: `10px solid #33723F` }}><div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 34 }}>Tagihan</div><div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 32, color: "#33723F" }}>Lunas</div></Kertas></Benda>;
      })}
      <Benda z={9} p={{ x: 60, y: 1330, s: taruh(t, 23.5, 0.3) }} w={330} h={92}><Plakat w={330} h={92} ukuran={42} sorot={penuh}>{rp(3_000_000 + (7_000_000 / BAYAR.length) * isi)}</Plakat></Benda>
      {kabar > 0 ? <Benda z={10} p={{ x: 400, y: 1130, s: kabar }} w={560} h={180}><div style={{ width: 560, height: 180, boxSizing: "border-box", borderRadius: 20, backgroundColor: warna.kertas, boxShadow: "0 30px 50px -16px rgba(8,6,40,0.9)", display: "flex", alignItems: "center", gap: 24, padding: "0 28px" }}><Lonceng ukuran={84} warnaIsi={warna.navy} goyang={16 * Math.sin(t * 16) * (1 - maju01(t, 28.3, 0.5))} /><div><div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 48, lineHeight: 1.2, color: warna.tinta }}>Selamat, Kak!</div><div style={{ ...gayaBadan, fontWeight: 600, fontSize: 33, color: warna.tinta, whiteSpace: "nowrap" }}>Level kamu sekarang Agen</div></div></div></Benda> : null}
    </Adegan>
  );
};

const AkunNia: React.FC<{ t: number }> = ({ t }) => {
  const isi = 0.8 * maju01(t, 30.5, 0.9, halus);
  return (
    <Adegan t={t} dari={29.0} sampai={34.2}>
      <Benda p={{ x: 610, y: 940, s: 1.75 }} w={220} h={250} asal="0 0"><Orang warnaKain="dusty" baju="sage" badan={120} /></Benda>
      <MejaRendah y={1400} />
      <HpDi x={70} y={510} s={0.84}>
        <KepalaToko judul="Akun" />
        <div style={{ padding: "34px 30px" }}>
          <div style={{ ...gayaJudul, fontSize: 62, color: warna.tinta }}>Gamis Nia</div>
          <div style={{ borderRadius: 18, backgroundColor: warna.kertas, padding: "30px 28px 34px", marginTop: 26 }}>
            <div style={{ ...gayaSemiPadat, fontSize: 38, color: tintaPudar(0.7) }}>Level Saya</div>
            <div style={{ ...gayaJudul, fontSize: 74, lineHeight: 1.2, color: warna.navy }}>Reseller</div>
            <div style={{ height: 50, borderRadius: 25, backgroundColor: warna.mailerTua, marginTop: 30, overflow: "hidden" }}><div style={{ width: `${isi * 100}%`, height: "100%", borderRadius: 25, backgroundColor: warna.navy }} /></div>
            <div style={{ ...gayaSemiPadat, fontWeight: 700, display: "flex", justifyContent: "space-between", fontSize: 36, marginTop: 14, color: warna.tinta }}><span>Rp8.000.000</span><span>Agen</span></div>
          </div>
          <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 48, lineHeight: 1.25, marginTop: 28, borderRadius: 18, padding: "26px 28px", backgroundColor: warna.stabilo, color: warna.tinta, transform: `scale(${taruh(t, 31.25, 0.35)})` }}>Kurang Rp2.000.000<br />lagi ke Agen</div>
        </div>
      </HpDi>
    </Adegan>
  );
};

const LIFT: [WarnaKain, WarnaKain, number, number][] = [["olive", "krem", 0, 5], ["dusty", "sage", 1.1, 6], ["mocca", "krem", 2.3, 5.5], ["sage", "dusty", 3.2, 6.4]];
const Gedung: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={34.3} masuk="bawah">
    {LIFT.map(([k, b, fase, lama], i) => {
      const u = ((t - 34 + fase) / lama) % 1;
      return (
        <div key={i}>
          <Lorong x={70 + i * 225} w={215} />
          <Benda p={{ x: 85 + i * 225, y: 1500 - 900 * maju01(u, 0.15, 0.5, halus), s: 0.44 }} w={420} h={540} asal="0 0"><Kabin buka={u > 0.7 ? maju01(u, 0.7, 0.06) : 1 - maju01(u, 0.1, 0.05)} papan={u > 0.6 ? "Agen" : "Reseller"} sorot={u > 0.65} tali={2200}><Penumpang warnaKain={k} baju={b} /></Kabin></Benda>
        </div>
      );
    })}
    <div style={{ position: "absolute", left: -400, width: 1900, top: 846, height: 14, backgroundColor: warna.navyTerang }} />
    <div style={{ position: "absolute", left: -400, width: 1900, top: -400, height: 990, background: "linear-gradient(#27228F, #242083 90%, rgba(36,32,131,0))" }} />
  </Adegan>
);

const EFEK: EfekSuara[] = [
  ...TEKAN.map((d, i) => ["ketuk", d, 0.34, 1 + i * 0.03] as EfekSuara), ["salah", 2.0, 0.22], ["sedot", 3.55, 0.2], ["bip", 4.3, 0.26, 1.3], ["sedot", 6.2, 0.2], ...[6.8, 7.4, 8.0].map((d) => ["kertas", d, 0.36] as EfekSuara), ...Array.from({ length: 14 }, (_, i) => ["ketuk", 8.1 + i * 0.19, 0.15, 1.5] as EfekSuara),
  ["sedot", 11.0, 0.28, 0.7], ["jatuh", 11.9, 0.34], ["bip", 12.1, 0.26, 1.2], ["salah", 13.4, 0.26], ["sedot", 15.25, 0.2], ["ketuk", 18.1, 0.38], ["saklar", 19.22, 0.5], ...[20.65, 20.85, 21.05, 21.25].map((d) => ["ketuk", d, 0.2, 1.4] as EfekSuara),
  ["sedot", 22.15, 0.2], ...BAYAR.map((d, i) => ["bip", d + 0.42, 0.26, 0.9 + i * 0.09] as EfekSuara), ["sedot", 25.95, 0.42, 0.7], ["cap", 26.72, 0.36], ["bip", 26.85, 0.32, 1.5], ["bip", 27.78, 0.3, 1.2], ["sedot", 29.0, 0.2], ["sedot", 30.5, 0.24, 1.3], ["ketuk", 31.3, 0.34], ["sedot", 34.25, 0.2], ["bip", 36.3, 0.18, 1.4], ["bip", 37.6, 0.14, 1.5],
];

export const LevelBelumNaik: React.FC = () => (
  <RakitReels
    akhir={AKHIR} narasi="R51-belanja-banyak-level-belum-naik" ajakan={37.24} mundur={37.2} efek={EFEK}
    judul={[
      [-1, 3.5, ["Belanjanya banyak,", "levelnya belum naik?"], 90, "belum"],
      [3.78, 6.5, ["“Kapan naik", "jadi Agen?”"]],
      [6.7, 9.55, ["Sari buka tagihan", "bulan ke bulan"]],
      [9.74, 11.15, ["Baru dihitung", "setengah"]],
      [11.3, 13.15, ["Gamis Nia", "tanya hal yang sama"]],
      [13.3, 15.1, ["Dua-duanya", "belum terjawab"]],
      [15.58, 17.7, ["Di Kelolify,", "buka Grup Pelanggan"]],
      [17.8, 20.2, ["Di grup Agen,", "nyalakan Auto Naik"]],
      [20.35, 22.15, ["Isi minimal", "belanjanya"]],
      [22.5, 24.4, ["Tagihan dibayar,", "ikut dihitung"]],
      [24.56, 27.05, ["Begitu cukup,", "naik jadi Agen"]],
      [27.2, 28.95, ["Dan dapat", "kabarnya"]],
      [29.15, 31.05, ["Gamis Nia lihat", "di akunnya"]],
      [31.2, 34.2, ["Kurang berapa,", "langsung kelihatan"]],
      [34.53, AKHIR + 1, ["Ada yang harusnya", "sudah naik level?"]],
    ]}
  >
    {(t) => <><Hook t={t} /><Hitung t={t} /><Saklar t={t} /><LiftNaik t={t} /><AkunNia t={t} /><Gedung t={t} /></>}
  </RakitReels>
);
