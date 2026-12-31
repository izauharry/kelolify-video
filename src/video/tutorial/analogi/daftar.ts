import { AffAjak, AffAturan, AffMulai, AffPilih } from "./affiliate";
import { AmbilDariRak, MasukKresek, PoDatang, TempelStiker } from "./barang";
import type { Adegan } from "./bersama";
import { Kirim, mejaRingkas, Ringkas } from "./kirim";
import { NomorBuku, NomorEmpat, NomorKresek, NomorNota, NomorPembuka, NomorResi, NomorStruk } from "./nomor";
import { NomorHuruf, NomorLanjut, NomorPerjalanan, NomorRingkas, NomorRomawi, NomorStempel, NomorUlang } from "./nomorAtur";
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
  // A35 penomoran dokumen
  "nomor-pembuka": { Isi: NomorPembuka },
  "nomor-empat": { Isi: NomorEmpat },
  "nomor-buku": { Isi: NomorBuku },
  "nomor-nota": { Isi: NomorNota },
  "nomor-kresek": { Isi: NomorKresek },
  "nomor-resi": { Isi: NomorResi },
  "nomor-struk": { Isi: NomorStruk },
  "nomor-stempel": { Isi: NomorStempel },
  "nomor-huruf": { Isi: NomorHuruf },
  "nomor-ulang": { Isi: NomorUlang },
  "nomor-lanjut": { Isi: NomorLanjut },
  "nomor-romawi": { Isi: NomorRomawi },
  "nomor-perjalanan": { Isi: NomorPerjalanan },
  "nomor-ringkas": { Isi: NomorRingkas },
  // F01 program affiliate: mejanya digambar di depan tokoh oleh adegannya sendiri
  "aff-ajak": { Isi: AffAjak, meja: () => 0 },
  "aff-pilih": { Isi: AffPilih, meja: () => 0 },
  "aff-aturan": { Isi: AffAturan, meja: () => 0 },
  "aff-mulai": { Isi: AffMulai, meja: () => 0 },
};
