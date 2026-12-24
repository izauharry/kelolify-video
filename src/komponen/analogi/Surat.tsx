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
        {baris.map((b, i) => (
          <div key={b.isi} style={{ display: "flex", justifyContent: "space-between", gap: 14, ...gayaBadan, fontSize: 29, lineHeight: 1.2, padding: "8px 0", opacity: tampak(i) }}>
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
        <div style={{ position: "absolute", left: 92, top: 96, mixBlendMode: "multiply" }}>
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

/** Tagihan mungil yang menempel di kresek, 236 × 190. `batal` 0..1 = stempel BATAL. */
export const UKURAN_NOTA_KECIL = { w: 236, h: 190 } as const;
export const NotaKecil: React.FC<{ nama: string; nominal: string; batal?: number }> = ({ nama, nominal, batal = 0 }) => (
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
          Batal
        </Cap>
      </div>
    ) : null}
  </Kertas>
);

/** Rekap PO untuk supplier, 380 × 420. */
export const Rekap: React.FC<{ produk: string; baris: { varian: string; pcs: number }[] }> = memo(({ produk, baris }) => (
  <Kertas style={{ width: 380, padding: "24px 26px 26px", boxSizing: "border-box" }}>
    <div style={{ ...gayaPadat, fontSize: 40, letterSpacing: "0.03em", color: warna.navy }}>REKAP PO</div>
    <div style={{ ...gayaSemiPadat, fontSize: 32, marginTop: 10 }}>{produk}</div>
    <div style={{ borderTop: `3px solid ${warna.tinta}`, margin: "16px 0 8px" }} />
    {baris.map((b) => (
      <div key={b.varian} style={{ display: "flex", justifyContent: "space-between", ...gayaBadan, fontSize: 32, padding: "9px 0" }}>
        <span>{b.varian}</span>
        <span style={{ fontWeight: 700 }}>{b.pcs} pcs</span>
      </div>
    ))}
    <div style={{ borderTop: `3px solid ${warna.mailerTua}`, margin: "10px 0 12px" }} />
    <div style={{ display: "flex", justifyContent: "space-between", ...gayaSemiPadat, fontWeight: 700, fontSize: 36 }}>
      <span>Total</span>
      <span>{baris.reduce((s, b) => s + b.pcs, 0)} pcs</span>
    </div>
  </Kertas>
));
Rekap.displayName = "Rekap";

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
