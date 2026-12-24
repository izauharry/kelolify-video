import { memo } from "react";
import { gayaBadan, gayaJudul, gayaPadat, gayaSemiPadat, tintaPudar, warna } from "../../brand";
import { IkonChat } from "../Ikon";
import { Kertas } from "../Kertas";
import { Cap } from "./Tanda";

/** Nota tagihan, lebar 460. `tulis` 0..1 memunculkan barisnya satu per satu; `lunas` 0..1 = stempel LUNAS. */
export const Nota: React.FC<{
  nama: string;
  baris: { isi: string; nilai: string }[];
  total: string;
  tulis?: number;
  lunas?: number;
  lebar?: number;
}> = ({ nama, baris, total, tulis = 1, lunas = 0, lebar = 460 }) => {
  const n = baris.length + 1;
  const tampak = (i: number) => Math.min(1, Math.max(0, tulis * n - i));
  return (
    <Kertas style={{ width: lebar, overflow: "hidden", position: "relative" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", backgroundColor: warna.tinta, color: warna.kertas, padding: "14px 24px 12px" }}>
        <span style={{ ...gayaPadat, fontSize: 40, letterSpacing: "0.04em" }}>TAGIHAN</span>
        <span style={{ ...gayaSemiPadat, fontSize: 32 }}>{nama}</span>
      </div>
      <div style={{ padding: "20px 24px 24px" }}>
        {/* rinciannya memudar saat distempel LUNAS, supaya stempelnya terbaca; totalnya tetap */}
        {baris.map((b, i) => (
          <div key={b.isi} style={{ display: "flex", justifyContent: "space-between", gap: 14, ...gayaBadan, fontSize: 29, lineHeight: 1.2, padding: "8px 0", opacity: tampak(i) * (1 - 0.72 * Math.min(1, lunas)) }}>
            <span style={{ color: tintaPudar(0.85) }}>{b.isi}</span>
            <span style={{ fontWeight: 600, whiteSpace: "nowrap" }}>{b.nilai}</span>
          </div>
        ))}
        <div style={{ borderTop: `3px solid ${warna.tinta}`, margin: "12px 0 14px" }} />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", opacity: tampak(n - 1) }}>
          <span style={{ ...gayaBadan, fontSize: 30, color: tintaPudar(0.7) }}>Total</span>
          <span style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 52 }}>{total}</span>
        </div>
      </div>
      {lunas > 0 ? (
        <div style={{ position: "absolute", left: 88, top: 88, mixBlendMode: "multiply" }}>
          <Cap p={lunas} ukuran={92} miring={-9}>
            Lunas
          </Cap>
        </div>
      ) : null}
    </Kertas>
  );
};

/** Nota DP satu pemesan, 270 × 330. `lunas` 0..1 = stempel DP LUNAS. */
export const UKURAN_NOTA_DP = { w: 270, h: 330 } as const;
export const NotaDP: React.FC<{ nama: string; varian: string; nominal: string; lunas?: number }> = ({ nama, varian, nominal, lunas = 0 }) => (
  <Kertas style={{ width: 270, height: 330, overflow: "hidden", position: "relative" }}>
    <div style={{ ...gayaPadat, backgroundColor: warna.navy, color: warna.kertas, padding: "14px 20px 12px", fontSize: 38, letterSpacing: "0.04em" }}>NOTA DP</div>
    <div style={{ padding: "18px 20px" }}>
      <div style={{ ...gayaJudul, fontSize: 48, color: warna.tinta }}>{nama}</div>
      <div style={{ ...gayaBadan, fontSize: 27, color: tintaPudar(0.8), marginTop: 6 }}>{varian}</div>
      <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 42, marginTop: 14 }}>{nominal}</div>
    </div>
    {lunas > 0 ? (
      <div style={{ position: "absolute", left: 28, top: 246, mixBlendMode: "multiply" }}>
        <Cap p={lunas} ukuran={44} miring={-5}>
          DP lunas
        </Cap>
      </div>
    ) : null}
  </Kertas>
);

/** Tagihan mungil yang menempel di kresek, 236 × 190. `batal` 0..1 = stempelnya mendarat (bawaan "Batal"). */
export const UKURAN_NOTA_KECIL = { w: 236, h: 190 } as const;
export const NotaKecil: React.FC<{ nama: string; nominal: string; batal?: number; teksCap?: string }> = ({ nama, nominal, batal = 0, teksCap = "Batal" }) => (
  <Kertas style={{ width: 236, height: 190, overflow: "hidden", position: "relative" }}>
    <div style={{ ...gayaPadat, backgroundColor: warna.tinta, color: warna.kertas, padding: "12px 18px 10px", fontSize: 36, letterSpacing: "0.04em" }}>TAGIHAN</div>
    {/* isinya memudar saat distempel BATAL, supaya stempelnya terbaca */}
    <div style={{ padding: "14px 18px", opacity: 1 - 0.7 * Math.min(1, batal) }}>
      <div style={{ ...gayaJudul, fontSize: 40, color: warna.tinta }}>{nama}</div>
      <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 38, marginTop: 10 }}>{nominal}</div>
    </div>
    {batal > 0 ? (
      <div style={{ position: "absolute", left: 0, right: 0, top: 78, display: "flex", justifyContent: "center", mixBlendMode: "multiply" }}>
        <Cap p={batal} ukuran={58} miring={-9}>
          {teksCap}
        </Cap>
      </div>
    ) : null}
  </Kertas>
);

/** Rekap PO untuk supplier, 380 × 342. `pcs` tiap baris boleh bertambah selagi dihitung; 0 = belum dihitung.
 *  `sorotTotal` 0..1 = sapuan stabilo di totalnya. */
export const UKURAN_REKAP = { w: 380, h: 342 } as const;
const BARIS_REKAP = { awal: 146, tinggi: 52 } as const;
/** Titik tengah angka baris ke-`i` di rekap, tujuan angka yang terbang dari buku. */
export const titikRekap = (i: number) => ({ x: 306, y: BARIS_REKAP.awal + BARIS_REKAP.tinggi * (i + 0.5) });
export const Rekap: React.FC<{ produk: string; baris: { varian: string; pcs: number }[]; sorotTotal?: number }> = ({ produk, baris, sorotTotal = 0 }) => {
  const total = baris.reduce((s, b) => s + b.pcs, 0);
  const isi: React.CSSProperties = { position: "absolute", left: 26, right: 26, display: "flex", justifyContent: "space-between", alignItems: "center", lineHeight: 1, fontVariantNumeric: "tabular-nums" };
  return (
    <Kertas style={{ position: "relative", width: 380, height: 342 }}>
      <div style={{ ...gayaPadat, position: "absolute", left: 26, top: 26, fontSize: 40, letterSpacing: "0.03em", color: warna.navy }}>REKAP PO</div>
      <div style={{ ...gayaSemiPadat, position: "absolute", left: 26, top: 78, fontSize: 32 }}>{produk}</div>
      <div style={{ position: "absolute", left: 26, right: 26, top: 130, height: 3, backgroundColor: warna.tinta }} />
      {baris.map((b, i) => (
        <div key={b.varian} style={{ ...isi, ...gayaBadan, top: BARIS_REKAP.awal + i * BARIS_REKAP.tinggi, height: BARIS_REKAP.tinggi, fontSize: 33 }}>
          <span>{b.varian}</span>
          <span style={{ fontWeight: 700, opacity: b.pcs ? 1 : 0 }}>{b.pcs} pcs</span>
        </div>
      ))}
      <div style={{ position: "absolute", left: 26, right: 26, top: 258, height: 3, backgroundColor: warna.mailerTua }} />
      <div style={{ ...isi, ...gayaSemiPadat, fontWeight: 700, top: 270, height: 52, fontSize: 38 }}>
        <span>Total</span>
        <span style={{ position: "relative", opacity: total ? 1 : 0 }}>
          <span style={{ position: "absolute", left: -10, right: -10, top: -6, bottom: -6, backgroundColor: warna.stabilo, transform: `scaleX(${sorotTotal})`, transformOrigin: "0 50%" }} />
          <span style={{ position: "relative" }}>{total} pcs</span>
        </span>
      </div>
    </Kertas>
  );
};

/** Slip kecil dua baris: bukti transfer dari pelanggan atau baris mutasi rekening. */
export const Slip: React.FC<{ judul: string; dari: string; nominal: string; gelap?: boolean; lebar?: number }> = memo(({ judul, dari, nominal, gelap = false, lebar = 430 }) => (
  <Kertas style={{ width: lebar, boxSizing: "border-box", padding: "18px 24px 20px", borderLeft: `10px solid ${gelap ? warna.tinta : warna.navyTerang}` }}>
    <div style={{ display: "flex", justifyContent: "space-between", ...gayaBadan, fontSize: 28, color: tintaPudar(0.7) }}>
      <span>{judul}</span>
      <span>{dari}</span>
    </div>
    <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 52, marginTop: 6, fontVariantNumeric: "tabular-nums" }}>{nominal}</div>
  </Kertas>
));
Slip.displayName = "Slip";

/** Chat WhatsApp dari pelanggan (ikon chat umum, tanpa logo). `p` 0..1 = kemajuan masuk dari kiri. */
export const ChatMasuk: React.FC<{ nama: string; pesan: string; jam: string; p: number; foto?: React.ReactNode }> = ({ nama, pesan, jam, p, foto }) =>
  p <= 0 ? null : (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 14, opacity: Math.min(1, p * 1.6), transform: `translateX(${(1 - p) * -160}px)` }}>
      {foto}
      <div style={{ maxWidth: 600, backgroundColor: warna.kertas, borderRadius: "28px 28px 28px 6px", padding: "18px 26px 14px", boxShadow: "0 20px 40px -16px rgba(8, 6, 40, 0.65)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, ...gayaSemiPadat, fontSize: 32, color: warna.navy }}>
          <IkonChat ukuran={38} warnaIkon={warna.tinta} />
          {nama}, lewat WhatsApp
        </div>
        <div style={{ ...gayaBadan, fontSize: 40, lineHeight: 1.22, color: warna.tinta, marginTop: 8 }}>{pesan}</div>
        <div style={{ ...gayaBadan, fontSize: 26, color: tintaPudar(0.6), textAlign: "right", marginTop: 2 }}>{jam}</div>
      </div>
    </div>
  );
