import { AmbilDariRak, MasukKresek, PoDatang, TempelStiker } from "./barang";
import type { Adegan } from "./bersama";
import { Kirim, mejaRingkas, Ringkas } from "./kirim";
import { mejaPembuka, Pembuka } from "./pembuka";
import { ClosedPO, OpenPO, PesanSupplier, TagihanDP } from "./pesanan";
import { CancelProduk, TagihanBatal, TagihanLunas } from "./tagihan";

/**
 * Adegan analogi yang bisa dipanggil naskah (`"tampilan": "analogi", "adegan": "<id>"` di tiap kalimat).
 * Adegan mengikuti waktu suaranya, jadi suara berubah = angka detik di adegannya ikut disesuaikan.
 */
export type AdeganAnalogi = {
  Isi: Adegan;
  /** Opasitas meja 0..1 pada detik adegan; kosong = mejanya selalu ada. */
  meja?: (t: number) => number;
};

export const ADEGAN: Record<string, AdeganAnalogi> = {
  // A03 fundamental alur order
  pembuka: { Isi: Pembuka, meja: mejaPembuka },
  "open-po": { Isi: OpenPO },
  "closed-po": { Isi: ClosedPO },
  "nota-dp": { Isi: TagihanDP },
  supplier: { Isi: PesanSupplier },
  "po-datang": { Isi: PoDatang },
  stiker: { Isi: TempelStiker },
  "masuk-kresek": { Isi: MasukKresek },
  "ready-stock": { Isi: AmbilDariRak },
  lunas: { Isi: TagihanLunas },
  batal: { Isi: TagihanBatal },
  cancel: { Isi: CancelProduk },
  kirim: { Isi: Kirim },
  ringkas: { Isi: Ringkas, meja: mejaRingkas },
};
