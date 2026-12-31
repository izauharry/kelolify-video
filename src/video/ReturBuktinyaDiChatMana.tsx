/**
 * R26 · Retur, buktinya di chat mana? — naskah: `naskah/R26-retur-buktinya-di-chat-mana.md`. Episode 26 serial
 * "Sehari Jadi Admin PO". Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: Sari menyelam ke tumpukan chat,
 * tinggal kakinya, lalu muncul membawa foto kucing.
 */
import { memo } from "react";
import { AbsoluteFill, Audio, random, staticFile, useCurrentFrame } from "remotion";
import { detik, FPS, gayaBadan, gayaJudul, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { durasiDenganOutro, Latar, LayarHP, SisipOutro, Stempel } from "../komponen";
import { bahan, Benda, CangkirTeh, kain, lintasan, maju01, Orang, taruh, TitikKlik } from "../komponen/analogi";
import { Centang, Gamis, Koin, MERAH, Plakat } from "./reels/benda";
import { BarisAjakan, cepat, ChatBesar, DaftarEfek, type EfekSuara, halus, Judul, KepalaToko, Meja, SariPanggung, sentakan } from "./reels/bersama";

/** Akhir isi: narasi `R26-retur-buktinya-di-chat-mana-narasi-laras.mp3` selesai di 39,4 dtk. */
const A = { akhir: 39.9 } as const;
const DURASI_ISI = detik(A.akhir);
export const DURASI_RETUR_BUKTINYA = durasiDenganOutro(DURASI_ISI);

const NAMA = "Rumah Sekar";

// ───────────────────────── Benda ─────────────────────────

/** Gamis Zahra dengan bagian yang cacat: jahitan sobek di roknya. */
const GamisCacat: React.FC<{ w: number }> = ({ w }) => (
  <div style={{ position: "relative", width: w, height: (w * 340) / 300 }}>
    <Gamis w={w} />
    <svg width={w} height={(w * 340) / 300} viewBox="0 0 300 340" style={{ position: "absolute", inset: 0 }} aria-hidden>
      <path d="M168 214 L186 226 L178 240 L196 256 L182 268 L160 250 L170 238 L156 226 Z" fill={kain.dusty.gelap} stroke="#7A3F4C" strokeWidth="4" strokeLinejoin="round" />
      <circle cx="176" cy="241" r="44" fill="none" stroke={MERAH} strokeWidth="8" />
    </svg>
  </div>
);

/** Foto cetak berbingkai putih; isinya `children`. */
const Foto: React.FC<{ w: number; h: number; latar?: string; children: React.ReactNode }> = ({ w, h, latar = "#E9E1DA", children }) => (
  <div style={{ width: w, height: h, boxSizing: "border-box", padding: w * 0.045, backgroundColor: warna.kertas, borderRadius: 6, boxShadow: "0 24px 44px -16px rgba(8,6,40,0.85)" }}>
    <div style={{ width: "100%", height: "100%", overflow: "hidden", backgroundColor: latar, display: "flex", alignItems: "center", justifyContent: "center" }}>{children}</div>
  </div>
);

const Kucing: React.FC<{ s: number }> = ({ s }) => (
  <svg width={s} height={s} viewBox="0 0 300 300" style={{ display: "block" }} aria-hidden>
    <path d="M232 250 C290 240 282 160 250 166" stroke="#C97F36" strokeWidth="24" fill="none" strokeLinecap="round" />
    <path d="M78 300 C70 210 104 180 150 180 C196 180 230 210 222 300 Z" fill="#E29A4C" />
    <path d="M118 300 C116 236 134 214 150 214 C166 214 184 236 182 300 Z" fill="#FFF3E2" />
    <path d="M74 112 L70 30 L128 62 H172 L230 30 L226 112 C232 170 196 196 150 196 C104 196 68 170 74 112 Z" fill="#E29A4C" />
    <path d="M84 52 L88 88 L112 70 Z M216 52 L212 88 L188 70 Z" fill="#F3BCA4" />
    <path d="M150 60 V92 M130 64 L134 88 M170 64 L166 88" stroke="#C97F36" strokeWidth="9" strokeLinecap="round" />
    <ellipse cx="150" cy="156" rx="40" ry="28" fill="#FFF3E2" />
    <ellipse cx="114" cy="120" rx="13" ry="16" fill={warna.tinta} /><ellipse cx="186" cy="120" rx="13" ry="16" fill={warna.tinta} />
    <circle cx="119" cy="114" r="4.5" fill="#fff" /><circle cx="191" cy="114" r="4.5" fill="#fff" />
    <path d="M141 142 H159 L150 152 Z" fill="#B4574A" /><path d="M150 152 Q142 166 130 160 M150 152 Q158 166 170 160" stroke={warna.tinta} strokeWidth="4.5" fill="none" strokeLinecap="round" />
    <path d="M98 150 L58 142 M98 160 L60 166 M202 150 L242 142 M202 160 L240 166" stroke={warna.tinta} strokeWidth="3.5" strokeLinecap="round" />
  </svg>
);

/** Dua kaki Sari yang menyembul saat ia menyelam, 220 × 330. */
const Kaki: React.FC<{ t: number }> = ({ t }) => (
  <svg width="220" height="330" viewBox="0 0 220 330" style={{ display: "block", overflow: "visible" }} aria-hidden>
    {[0, 1].map((i) => (
      <g key={i} transform={`rotate(${Math.sin(t * 17 + i * Math.PI) * 17} ${70 + i * 80} 330)`}>
        <path d={`M${42 + i * 80} 330 L${46 + i * 80} 130 H${94 + i * 80} L${98 + i * 80} 330 Z`} fill="#574FCB" />
        <rect x={56 + i * 80} y="92" width="28" height="46" fill={bahan.kulit} />
        <path d={`M${46 + i * 80} 96 V60 C${46 + i * 80} 28 ${98 + i * 80} 14 ${104 + i * 80} 34 C${108 + i * 80} 50 ${94 + i * 80} 62 ${94 + i * 80} 96 Z`} fill={warna.stabilo} />
        <path d={`M${46 + i * 80} 60 C${46 + i * 80} 28 ${98 + i * 80} 14 ${104 + i * 80} 34`} stroke="#B59A00" strokeWidth="9" fill="none" />
      </g>
    ))}
  </svg>
);

// ───────────────────────── Tumpukan chat ─────────────────────────

const PESAN = ["Kak, ready?", "Harga grosirnya?", "Sudah transfer", "Warna apa saja?", "Kapan dikirim?", "Mau 3 pcs", "Oke, Kak", "Ukuran L ada?", "Totalnya berapa?", "Resinya mana?", "Boleh keep dulu?", "Terima kasih, Kak"] as const;
const TINT = [warna.kertas, "#DDF5E5", warna.navyLembut, warna.kertas] as const;
/** Chat ke-`i`: tersusun dari dasar ke atas, 3 per lapis, saling menindih. */
const CHAT = Array.from({ length: 27 }, (_, i) => {
  const lapis = Math.floor(i / 3);
  return { isi: PESAN[(i * 5) % 12], x: 34 + (i % 3) * 244 + (random(`x${i}`) - 0.5) * 50 + (lapis % 2) * 24, y: 1360 - lapis * 78, r: (random(`r${i}`) - 0.5) * 16, w: TINT[i % 4] };
});
const Gelembung: React.FC<{ isi: string; latar: string }> = memo(({ isi, latar }) => (
  <div style={{ ...gayaSemiPadat, fontWeight: 700, width: 420, height: 122, boxSizing: "border-box", borderRadius: "32px 32px 32px 8px", display: "flex", alignItems: "center", padding: "0 32px", fontSize: 44, whiteSpace: "nowrap", color: warna.tinta, backgroundColor: latar, boxShadow: "0 14px 26px -10px rgba(8,6,40,0.75)" }}>{isi}</div>
));
Gelembung.displayName = "Gelembung";

/** Tumpukan chat. `ada(i)` 0..1 = kemajuan chat ke-i jatuh; `guncang` = goyangan saat digali; `x` = geser seluruhnya. */
const Tumpukan: React.FC<{ t: number; dari: number; sampai: number; z: number; jatuh?: (i: number) => number; guncang?: number; x?: number }> = ({ t, dari, sampai, z, jatuh, guncang = 0, x = 0 }) => (
  <>
    {CHAT.slice(dari, sampai).map((c, k) => {
      const i = dari + k;
      const u = jatuh ? jatuh(i) : 1;
      if (u <= 0) return null;
      const g = guncang * (i > 12 ? 1 : 0.45);
      return <Benda key={i} z={z} p={{ x: c.x + x * (1 + (i % 4) * 0.12) + Math.sin(t * 19 + i * 2) * 16 * g + (i % 2 ? 700 : -700) * (1 - u), y: c.y - 260 * (1 - u) - Math.abs(Math.sin(t * 14 + i)) * 22 * g, r: c.r + Math.sin(t * 15 + i) * 6 * g + (x ? x * 0.04 : 0) }} w={420} h={122}><Gelembung isi={c.isi} latar={c.w} /></Benda>;
    })}
  </>
);

// ───────────────────────── Hook + masalah + kejutan: satu tumpukan yang sama ─────────────────────────

const SELAM = 9.05;
const MUNCUL = 10.95;
const Masalah: React.FC<{ t: number }> = ({ t }) => {
  if (t > 15.4) return null;
  const pergi = maju01(t, 14.35, 0.45, cepat);
  const gantung = maju01(t, 2.65, 0.35, cepat);
  // foto bukti mendarat di puncak tumpukan, lalu tertimbun
  const foto = lintasan(t, [[3.15, { x: 1150, y: 420, r: 30, s: 1 }], [3.65, { x: 520, y: 560, r: 6 }, 90], [6.95, { x: 520, y: 560, r: 6 }], [7.6, { x: 420, y: 735, r: -8, s: 0.52 }]]);
  const timbun = (i: number) => (i < 15 ? 1 : maju01(t, 6.85 + (i - 15) * 0.11, 0.3));
    const muncul = maju01(t, MUNCUL, 0.4);
  const dalam = t >= SELAM + 0.38 && t < MUNCUL;
  const sari = t < MUNCUL
    ? lintasan(t, [[8.7, { x: 110, y: 600, s: 1.3 }], [9.05, { x: 360, y: 560, s: 1.3, r: 14 }], [SELAM + 0.4, { x: 400, y: 1010, s: 1.3, r: 172 }, 90]])
    : { x: 110, y: 1160 - 610 * muncul, r: 0, s: 1.3 };
  const kaget = t > 1.4 && t < 2.8;
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${-1300 * pergi}px)` }}>
      {!dalam ? <Benda p={sari} w={260} h={340}><SariPanggung t={t} p={{ x: 0, y: 0 }} raut={t < MUNCUL ? (kaget || t > 7.2 ? "kaget" : t > 3 ? "biasa" : "lelah") : t > 11.5 ? "kaget" : "senang"} lirik={t < 3 ? 1 : t < 6 ? 0.9 : t > 11.5 && t < 12.6 ? 1 : 0} lirikY={t < MUNCUL && t > 1 ? 1.1 : t > 12.6 ? -0.6 : 0.4} /></Benda> : null}
      <div style={{ position: "absolute", inset: 0, transform: `translate(${1300 * pergi}px, ${900 * pergi}px)` }}><Meja /></div>
      <Tumpukan t={t} dari={0} sampai={15} z={3} guncang={dalam ? 1 : 0} />
      {t < 3.1 ? <Benda z={2} p={{ x: 610, y: 470 - 1100 * gantung, r: Math.sin(t * 2.2) * 3 }} w={340} h={386} asal="50% 0"><GamisCacat w={340} /></Benda> : null}
      {t > 3.1 && t < 9 ? <Benda z={3} p={foto} w={380} h={430}><Foto w={380} h={430}><GamisCacat w={300} /></Foto></Benda> : null}
      {t > 3.6 && t < 8 ? <Benda z={3} p={{ x: 90, y: 1010, s: taruh(t, 3.75, 0.35), o: 1 - maju01(t, 7.3, 0.2) }} w={560} h={210} asal="10% 100%"><ChatBesar nama={NAMA} pesan="Kak, minta tukar" w={560} ukuran={58} /></Benda> : null}
      <Tumpukan t={t} dari={15} sampai={27} z={4} jatuh={timbun} guncang={dalam ? 1 : 0} />
      {dalam ? <Benda z={3} p={{ x: 400, y: 505 + 30 * Math.sin(t * 9) }} w={220} h={330}><Kaki t={t} /></Benda> : null}
      {t > MUNCUL ? <Benda z={5} p={{ x: 470, y: 1060 - 490 * muncul, r: 7 + Math.sin(t * 3) * 1.5, s: 0.4 + 0.6 * muncul }} w={420} h={450}><Foto w={420} h={450} latar="#BFD6CF"><Kucing s={350} /></Foto></Benda> : null}
      {t > 12.4 ? <Benda z={7} p={{ x: 110, y: 1190, s: taruh(t, 12.45, 0.35), r: Math.sin((t - 12.5) * 26) * 2.4 * Math.max(0, 1 - (t - 12.5) / 0.8) }} w={800} h={220} asal="10% 100%"><ChatBesar nama={NAMA} pesan="Kak, returku gimana?" w={800} ukuran={70} /></Benda> : null}
    </div>
  );
};

// ───────────────────────── Caranya: reseller mengajukan retur dari HP ─────────────────────────

const KLIK_AJUKAN = 16.95;
const HALAMAN = 17.75;
const Baris: React.FC<{ judul: string; children: React.ReactNode; atas?: number }> = ({ judul, children, atas = 24 }) => (
  <div style={{ marginTop: atas }}><div style={{ ...gayaSemiPadat, fontSize: 36, color: tintaPudar(0.7), marginBottom: 12 }}>{judul}</div>{children}</div>
);

const Caranya: React.FC<{ t: number }> = ({ t }) => {
  if (t < 14.3 || t > 23.1) return null;
  const pergi = maju01(t, 22.2, 0.45, cepat);
  const hp = lintasan(t, [[14.5, { x: 180, y: 2000, r: 5 }], [15.15, { x: 180, y: 495 }]]);
  const buka = maju01(t, HALAMAN, 0.35, halus);
  const tekan = 1 - 0.05 * Math.sin(maju01(t, KLIK_AJUKAN - 0.08, 0.25) * Math.PI);
  const pilih = taruh(t, 19.2, 0.3);
  const alasan = t > 20.1;
  const foto = lintasan(t, [[21.05, { x: 720, y: 1000, r: 24, s: 1.5 }], [21.6, { x: 0, y: 0, r: 0, s: 1 }, 80]]);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${-1300 * pergi}px)` }}>
      <Benda p={{ x: 740 + 500 * (1 - maju01(t, 14.9, 0.45)), y: 1140, s: 1.4 }} w={220} h={250} asal="0 0"><Orang warnaKain="mocca" baju="krem" badan={500} /></Benda>
      <Benda z={3} p={{ ...hp, x: hp.x - 120 }} w={660} h={1360}>
        <LayarHP jam="19.20" latarLayar={warna.mailer}>
          <div style={{ position: "absolute", inset: "70px 0 0 0", transform: `translateX(${-660 * buka}px)` }}>
            <KepalaToko judul="Detail Paket" />
            <div style={{ margin: 26, padding: 30, borderRadius: 16, backgroundColor: warna.kertas }}>
              <div style={{ ...gayaSemiPadat, fontWeight: 700, display: "inline-block", padding: "10px 20px 12px", borderRadius: 10, fontSize: 36, backgroundColor: "#D9F0DE", color: "#1F5A2B" }}>Sudah dikirim</div>
              <div style={{ display: "flex", gap: 26, marginTop: 28 }}>
                <div style={{ width: 210, height: 250, borderRadius: 12, backgroundColor: "#E9E1DA", display: "flex", alignItems: "center", justifyContent: "center" }}><Gamis w={190} /></div>
                <div><div style={{ ...gayaJudul, fontSize: 48, lineHeight: 1.15 }}>Gamis Zahra</div><div style={{ ...gayaBadan, fontWeight: 600, fontSize: 40, marginTop: 10 }}>2 pcs</div></div>
              </div>
            </div>
            <div style={{ ...gayaSemiPadat, fontWeight: 700, margin: "0 26px", height: 124, borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 54, color: warna.kertas, backgroundColor: warna.navy, transform: `scale(${tekan})` }}>Ajukan Retur</div>
          </div>
          <div style={{ position: "absolute", inset: "70px 0 0 0", transform: `translateX(${660 * (1 - buka)}px)`, backgroundColor: warna.mailer }}>
            <KepalaToko judul="Ajukan Retur" />
            <div style={{ padding: "0 26px" }}>
              <Baris judul="Barang">
                <div style={{ height: 150, borderRadius: 14, backgroundColor: warna.kertas, border: `6px solid ${pilih > 0.3 ? warna.navy : warna.mailerTua}`, boxSizing: "border-box", display: "flex", alignItems: "center", gap: 20, padding: "0 20px" }}>
                  <Gamis w={96} /><div><div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 42 }}>Gamis Zahra</div><div style={{ ...gayaBadan, fontWeight: 600, fontSize: 34 }}>1 pcs</div></div>
                  <div style={{ marginLeft: "auto", transform: `scale(${pilih})` }}><Centang s={64} /></div>
                </div>
              </Baris>
              <Baris judul="Alasan">
                <div style={{ ...gayaSemiPadat, fontWeight: 700, height: 104, borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 46, backgroundColor: alasan ? warna.navy : warna.kertas, color: alasan ? warna.kertas : warna.tinta, transform: `scale(${1 + 0.05 * Math.sin(maju01(t, 20.1, 0.3) * Math.PI)})` }}>Rusak atau cacat</div>
              </Baris>
              <Baris judul="Foto">
                <div style={{ position: "relative", height: 330, borderRadius: 14, border: `5px dashed ${warna.navyTerang}`, boxSizing: "border-box", backgroundColor: warna.navyLembut }} />
              </Baris>
            </div>
          </div>
        </LayarHP>
      </Benda>
      {t > 21.0 ? <Benda z={6} p={{ ...foto, x: 270 + foto.x, y: 1192 + foto.y * 0.3 }} w={260} h={290}><Foto w={260} h={290}><GamisCacat w={205} /></Foto></Benda> : null}
      <Benda z={7} p={{ x: 390, y: 1205 }} w={1} h={1}><TitikKlik t={t} klik={KLIK_AJUKAN} /></Benda>
    </div>
  );
};

// ───────────────────────── Pilihan: tukar barang atau kembali ke saldo ─────────────────────────

const Pilihan: React.FC<{ t: number }> = ({ t }) => {
  if (t < 22.3 || t > 28.4) return null;
  const pergi = maju01(t, 27.65, 0.4, cepat);
  const kartu = (i: number) => taruh(t, 22.75 + i * 0.16, 0.4);
  const angkat = [maju01(t, 24.85, 0.25) * (1 - maju01(t, 25.8, 0.25)) + maju01(t, 27.05, 0.25), maju01(t, 26.05, 0.25) * (1 - maju01(t, 27.05, 0.25))];
  const tukar = maju01(t, 24.9, 0.75, halus);
  const terpilih = t > 27.05;
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateY(${1500 * pergi}px)` }}>
      {(["Tukar Barang", "Kembali ke Saldo"] as const).map((judul, i) => (
        <Benda key={judul} z={3 + (angkat[i] > 0.5 ? 1 : 0)} p={{ x: 60 + i * 460, y: 570 - 34 * angkat[i], s: kartu(i) * (1 + 0.03 * angkat[i]) }} w={440} h={640}>
          <div style={{ position: "relative", width: 440, height: 640, borderRadius: 24, boxSizing: "border-box", backgroundColor: warna.kertas, border: `12px solid ${angkat[i] > 0.5 ? warna.stabilo : warna.kertas}`, boxShadow: "0 30px 54px -18px rgba(8,6,40,0.85)", overflow: "hidden" }}>
            <div style={{ height: 470, backgroundColor: i ? warna.navyLembut : "#E9E1DA", position: "relative" }}>
              {i === 0 ? (
                <>
                  <div style={{ position: "absolute", left: 70 - 420 * tukar, top: 60 }}><GamisCacat w={280} /></div>
                  <div style={{ position: "absolute", left: 70 + 420 * (1 - tukar), top: 60 }}><Gamis w={280} />{tukar >= 1 ? <div style={{ position: "absolute", right: -20, top: 0, transform: `scale(${taruh(t, 25.6, 0.3)})` }}><Centang s={96} /></div> : null}</div>
                </>
              ) : (
                <>
                  <svg width="416" height="470" viewBox="0 0 416 470" style={{ position: "absolute", inset: 0 }} aria-hidden><rect x="68" y="210" width="280" height="190" rx="26" fill={warna.navy} /><path d="M68 260 H348 V236 Q348 210 322 210 H94 Q68 210 68 236 Z" fill={warna.navyTerang} /><rect x="258" y="282" width="104" height="62" rx="16" fill={warna.navyGelap} /><circle cx="292" cy="313" r="13" fill={warna.stabilo} /></svg>
                  {[0, 1, 2, 3].map((k) => { const u = maju01(t, 26.1 + k * 0.13, 0.4, cepat); return u < 1 ? <div key={k} style={{ position: "absolute", left: 100 + k * 58, top: 30 + (k % 2) * 40 + 165 * u, opacity: u > 0.9 ? 0 : 1 }}><Koin s={70} /></div> : null; })}
                </>
              )}
            </div>
            <div style={{ ...gayaJudul, height: 146, display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "0 20px", fontSize: 50, lineHeight: 1.1, color: warna.navy }}>{judul}</div>
          </div>
        </Benda>
      ))}
      <Benda p={{ x: 340, y: 1390 + 600 * (1 - maju01(t, 23.0, 0.45)), s: 1.5 }} w={220} h={250} asal="0 0"><Orang warnaKain="mocca" baju="krem" badan={400} /></Benda>
      {terpilih ? <Benda z={6} p={{ x: 210, y: 1236, s: taruh(t, 27.1, 0.3) }} w={600} h={120}><Plakat w={600} h={120} ukuran={56}>Dipilih: Tukar Barang</Plakat></Benda> : null}
      <Benda z={7} p={{ x: 280, y: 1090 }} w={1} h={1}><TitikKlik t={t} klik={27.05} /></Benda>
    </div>
  );
};

// ───────────────────────── Hasil: satu daftar pengajuan; lalu map masuk laci ─────────────────────────

const DAFTAR = [
  { nama: NAMA, alasan: "Rusak atau cacat", foto: "dusty" },
  { nama: "Butik Aisyah", alasan: "Salah warna", foto: "olive" },
  { nama: "Gamis Nia", alasan: "Rusak atau cacat", foto: "sage" },
] as const;
const SETUJU = 33.45;

const Hasil: React.FC<{ t: number }> = ({ t }) => {
  if (t < 27.6) return null;
  const sapu = maju01(t, 28.15, 0.75, cepat);
  const m = maju01(t, 27.8, 0.4);
  const usai = maju01(t, 34.55, 0.4, cepat);
  const fokus = maju01(t, 31.75, 0.45, halus) * (1 - usai);
  const map = lintasan(t, [[34.95, { x: 60, y: 1250, s: 0, r: -4 }], [35.3, { x: 90, y: 1190, r: -4 }], [36.7, { x: 90, y: 1190, r: -4 }], [37.35, { x: 120, y: 1330, s: 0.92, r: 0 }, 90]]);
  const laci = maju01(t, 36.1, 0.4) * (1 - maju01(t, 37.6, 0.35, halus));
  const gamis = lintasan(t, [[35.2, { x: 640, y: 380, s: 0.01 }], [35.6, { x: 640, y: 620 }], [36.4, { x: 640, y: 640 }], [36.85, { x: 640, y: 950, s: 0.75 }]]);
  return (
    <>
      <SariPanggung t={t} p={{ x: 340, y: 730 + 900 * (1 - m), s: 1.35 }} raut={t < 28.8 ? "biasa" : "senang"} lirik={t > 34.9 ? (t < 36.9 ? 1 : -1) : 0} lirikY={t > 28.9 && t < 34.5 ? 1.2 : 0.4} />
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${900 * (1 - m)}px)` }}><Meja /></div>
      {sapu < 1 ? <Tumpukan t={t} dari={0} sampai={18} z={6} x={-1500 * sapu} jatuh={() => m} /> : null}
      {DAFTAR.map((d, i) => {
        const p = taruh(t, 28.95 + i * 0.22, 0.35);
        if (p <= 0 || usai >= 1) return null;
        const utama = i === 0;
        const y = 520 + i * 300;
        return (
          <Benda key={d.nama} z={utama ? 9 : 8} p={{ x: 60 + 1200 * (1 - p), y: (utama ? y + 20 * fokus : y + 370 * fokus) + 1500 * usai,  o: i === 2 ? 1 - fokus : 1 }} w={900} h={280}>
            <div style={{ position: "relative", width: 900, height: 280 + (utama ? 330 * fokus : 0), boxSizing: "border-box", borderRadius: 20, backgroundColor: warna.kertas, boxShadow: "0 24px 44px -16px rgba(8,6,40,0.85)", overflow: "hidden" }}>
              <div style={{ position: "absolute", left: 26, top: 24, width: 200, height: 232, borderRadius: 12, backgroundColor: "#E9E1DA", display: "flex", alignItems: "center", justifyContent: "center" }}>{i === 1 ? <Gamis w={176} warnaKain="olive" /> : i === 2 ? <Gamis w={176} warnaKain="sage" /> : <GamisCacat w={176} />}</div>
              <div style={{ position: "absolute", left: 260, top: 34 }}>
                <div style={{ ...gayaJudul, fontSize: 60, lineHeight: 1.1, color: warna.navy }}>{d.nama}</div>
                <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 44, marginTop: 14, color: warna.tinta }}>{d.alasan}</div>
                <div style={{ ...gayaBadan, fontWeight: 600, fontSize: 40, marginTop: 12, color: tintaPudar(0.8) }}>{i === 1 ? "Kembali ke Saldo" : "Tukar Barang"}</div>
              </div>
              {utama ? <div style={{ ...gayaSemiPadat, fontWeight: 700, position: "absolute", left: 26, right: 26, top: 430, height: 140, borderRadius: 18, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 62, color: warna.kertas, backgroundColor: warna.navy, opacity: 1 - maju01(t, 33.7, 0.12), transform: `scale(${1 - 0.05 * Math.sin(maju01(t, SETUJU - 0.08, 0.25) * Math.PI)})` }}>Setujui Retur</div> : null}
              {utama ? <div style={{ ...gayaBadan, fontWeight: 600, position: "absolute", left: 26, top: 300, fontSize: 44, color: warna.tinta, display: "flex", alignItems: "center", gap: 16 }}><div style={{ transform: `scale(${taruh(t, 32.3, 0.3)})` }}><Centang s={56} /></div><span style={{ opacity: maju01(t, 32.2, 0.2) }}>Foto dan alasannya ada</span></div> : null}
            </div>
          </Benda>
        );
      })}
      {t > SETUJU + 0.3 && usai < 1 ? <Benda z={10} p={{ x: 190, y: 918 + 1500 * usai }} w={640} h={160}><div style={{ textAlign: "center" }}><Stempel mulai={detik(33.8)} ukuran={94} miring={-4}>Disetujui</Stempel></div></Benda> : null}
      {fokus > 0 && t < 34 ? <Benda z={11} p={{ x: 510, y: 1040 }} w={1} h={1}><TitikKlik t={t} klik={SETUJU} /></Benda> : null}
      {/* ajakan: gamis pengganti masuk dus, map returnya masuk laci */}
      {t > 34.8 ? (
        <>
          <Benda z={3} p={{ x: 610 + 700 * (1 - maju01(t, 35.0, 0.4)), y: 950 }} w={330} h={170}><svg width="330" height="170" viewBox="0 0 330 170" style={{ overflow: "visible" }} aria-hidden><rect x="10" y="0" width="310" height="60" fill={bahan.kardusDalam} /></svg></Benda>
          {t > 35.2 && t < 37.2 ? <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1110, overflow: "hidden", zIndex: 4 }}><Benda p={gamis} w={270} h={306} asal="50% 100%"><Gamis w={270} /></Benda></div> : null}
          <Benda z={5} p={{ x: 610 + 700 * (1 - maju01(t, 35.0, 0.4)), y: 950 }} w={330} h={170}>
            <svg width="330" height="190" viewBox="0 0 330 190" style={{ overflow: "visible" }} aria-hidden><rect x="0" y="36" width="330" height="142" rx="6" fill={bahan.kardus} /><rect x="0" y="166" width="330" height="12" fill={bahan.kardusGelap} /><rect x="10" y="0" width="310" height="36" rx="5" fill={bahan.kardusTerang} transform={`translate(0 36) scale(1 ${maju01(t, 37.1, 0.25)}) translate(0 -36)`} />{t > 37.3 ? <rect x="140" y="0" width="50" height="80" fill={bahan.lakbanTerang} /> : null}</svg>
            <div style={{ ...gayaJudul, position: "absolute", left: 0, right: 0, top: 88, textAlign: "center", fontSize: 44, color: bahan.tulisanKardus }}>{NAMA}</div>
          </Benda>
          {/* laci di badan meja */}
          <Benda z={6} p={{ x: 60, y: 1330 }} w={560} h={150}><div style={{ width: 560, height: 150, borderRadius: 12, backgroundColor: "#0B0833" }} /></Benda>
          {t < 38.0 ? <Benda z={7} p={map} w={500} h={220}><div style={{ clipPath: t > 37.0 ? `inset(0 0 ${Math.min(100, maju01(t, 37.0, 0.4) * 100)}% 0)` : undefined }}><div style={{ width: 200, height: 40, marginLeft: 20, borderRadius: "12px 12px 0 0", backgroundColor: "#D3A900" }} /><div style={{ ...gayaJudul, width: 500, height: 180, borderRadius: 10, backgroundColor: "#F3CB1B", color: warna.tinta, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 58, whiteSpace: "nowrap" }}>Retur {NAMA.split(" ")[1]}</div></div></Benda> : null}
          <Benda z={8} p={{ x: 60, y: 1330 + 105 * laci }} w={560} h={150}><div style={{ width: 560, height: 150, borderRadius: 12, boxSizing: "border-box", backgroundColor: "#2B2597", borderTop: `10px solid ${warna.navyTerang}`, display: "flex", alignItems: "center", justifyContent: "center", gap: 24, ...gayaSemiPadat, fontWeight: 700, fontSize: 48, color: warna.kertas }}><span>Retur</span><div style={{ width: 130, height: 26, borderRadius: 13, backgroundColor: warna.stabilo }} /></div></Benda>
          <Benda z={5} p={{ x: 110 - 500 * (1 - maju01(t, 37.9, 0.45)), y: 912 }} w={190} h={220}><CangkirTeh t={t} /></Benda>
        </>
      ) : null}
    </>
  );
};

const Panggung: React.FC<{ t: number }> = ({ t }) => {
  const mundur = maju01(t, 37.6, 1.6, halus);
  const getar = sentakan(t, 3.6, 7) + sentakan(t, SELAM + 0.5, 20) + sentakan(t, MUNCUL + 0.1, 14) + sentakan(t, 33.9, 12) + sentakan(t, 37.9, 6);
  return (
    <AbsoluteFill style={{ transform: `translateY(${getar}px) scale(${1 - 0.04 * mundur})`, transformOrigin: "510px 1180px" }}>
      <Hasil t={t} />
      <Masalah t={t} />
      <Caranya t={t} />
      <Pilihan t={t} />
    </AbsoluteFill>
  );
};

const EFEK: EfekSuara[] = [
  ["bip", 0.35, 0.34], ["bip", 0.8, 0.28, 1.1], ["bip", 1.3, 0.3, 0.95], ["sedot", 2.65, 0.18],
  ["kertas", 3.3, 0.4], ["bip", 3.75, 0.4], ...Array.from({ length: 10 }, (_, i) => ["bip", 6.95 + i * 0.12, 0.2, 0.9 + (i % 4) * 0.08] as EfekSuara),
  ["sedot", SELAM, 0.4, 0.8], ["jatuh", SELAM + 0.45, 0.6], ...Array.from({ length: 6 }, (_, i) => ["kertas", SELAM + 0.6 + i * 0.2, 0.32, 0.9 + (i % 3) * 0.1] as EfekSuara), ["cap", MUNCUL + 0.1, 0.4], ["salah", 11.6, 0.3], ["bip", 12.45, 0.44], ["sedot", 14.4, 0.16],
  ["saklar", KLIK_AJUKAN, 0.46], ["sedot", HALAMAN, 0.16, 1.2], ["ketuk", 19.25, 0.4], ["ketuk", 20.12, 0.4, 1.1], ["kertas", 21.45, 0.44], ["sedot", 22.25, 0.16],
  ["ketuk", 22.85, 0.3], ["ketuk", 23.0, 0.3, 1.1], ["kertas", 25.0, 0.34], ...[0, 1, 2, 3].map((i) => ["ketuk", 26.45 + i * 0.13, 0.3, 1.2 + i * 0.1] as EfekSuara), ["saklar", 27.05, 0.44],
  ["sedot", 28.15, 0.45, 0.7], ...[0, 1, 2].map((i) => ["kertas", 29.0 + i * 0.22, 0.36, 1 + i * 0.08] as EfekSuara), ["ketuk", 32.35, 0.36, 1.1], ["saklar", SETUJU, 0.44], ["cap", 33.88, 0.6], ["sedot", 34.55, 0.16],
  ["kertas", 36.6, 0.36], ["jatuh", 37.15, 0.3], ["kertas", 37.2, 0.3, 0.9], ["ketuk", 37.95, 0.42, 0.8],
];

export const ReturBuktinyaDiChatMana: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Latar varian="navy">
      <Panggung t={t} />
      <Judul t={t} dari={-1} sampai={2.75} baris={["Retur, buktinya", "di chat mana?"]} stabilo="mana?" ukuran={108} />
      <Judul t={t} dari={3.05} sampai={6.85} baris={["Rumah Sekar", "minta tukar"]} ukuran={108} />
      <Judul t={t} dari={6.95} sampai={8.75} baris={["Minggu lalu,", "di chat"]} ukuran={108} />
      <Judul t={t} dari={8.9} sampai={10.9} baris={["Dicari dari atas", "sampai bawah"]} ukuran={108} />
      <Judul t={t} dari={11.0} sampai={14.35} baris={["Ketemunya", "foto kucing"]} stabilo="kucing" ukuran={112} />
      <Judul t={t} dari={14.8} sampai={18.5} baris={["Di Kelolify,", "ajukan dari HP"]} ukuran={108} />
      <Judul t={t} dari={18.65} sampai={22.2} baris={["Barang, alasan,", "dan fotonya"]} stabilo="fotonya" ukuran={108} />
      <Judul t={t} dari={22.65} sampai={27.65} baris={["Reseller pilih", "penyelesaiannya"]} ukuran={104} />
      <Judul t={t} dari={28.1} sampai={34.55} baris={["Semua retur", "di satu daftar"]} stabilo="satu" ukuran={110} />
      <Judul t={t} dari={34.85} sampai={A.akhir + 1} baris={["Retur Anda", "dicatat di mana?"]} stabilo="mana?" ukuran={108} />
      <BarisAjakan t={t} pada={37.35} />
      <Audio src={staticFile("suara/konten/R26-retur-buktinya-di-chat-mana-narasi-laras.mp3")} />
      <DaftarEfek daftar={EFEK} />
      <SisipOutro setelah={DURASI_ISI} />
    </Latar>
  );
};
