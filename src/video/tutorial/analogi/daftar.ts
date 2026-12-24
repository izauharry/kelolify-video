import { AmbilDariRak, MasukKresek, PoDatang } from "./barang";
import type { Adegan } from "./bersama";
import { Kirim, Ringkas } from "./kirim";
import { ClosedPO, OpenPO, Pembuka, PesanSupplier, TagihanDP } from "./pesanan";
import { CancelProduk, TagihanBatal, TagihanLunas } from "./tagihan";

/**
 * Urutan adegan analogi A03. Semua waktu dalam detik sejak adegannya mulai; `kalimat` = contoh kalimat
 * untuk didiskusikan (BUKAN naskah final: naskah ditulis sesudah alurnya disetujui pemilik).
 */
export type DataAdegan = {
  id: string;
  /** Judul di bar atas (≤ 28 huruf). Kosong = pembuka, tanpa bar. */
  judul?: string;
  lama: number;
  Isi: Adegan;
  /** Adegan peta: mejanya memudar. */
  tanpaMeja?: boolean;
  /** Nama layar Kelolify yang sepadan, muncul mulai detik `mulai`. */
  layar?: { mulai: number; teks: string }[];
  kalimat: { mulai: number; selesai: number; teks: string }[];
};

export const ADEGAN: DataAdegan[] = [
  {
    id: "pembuka",
    lama: 8.4,
    Isi: Pembuka,
    kalimat: [
      { mulai: 0.4, selesai: 3.6, teks: "Bayangkan toko Anda jualan tanpa website." },
      { mulai: 3.8, selesai: 8.1, teks: "Ada tiga benda ini: buku PO, kresek pesanan, dan kresek kirim." },
    ],
  },
  {
    id: "open-po",
    judul: "Open PO: buku dibuka",
    lama: 14.2,
    Isi: OpenPO,
    layar: [
      { mulai: 0.5, teks: "PreOrder › Open PO" },
      { mulai: 9.6, teks: "Tambah Pesanan Manual" },
    ],
    kalimat: [
      { mulai: 0.4, selesai: 3.8, teks: "Open PO itu seperti buku pesanan yang masih dibuka." },
      { mulai: 4.1, selesai: 7.7, teks: "Pelanggan bisa menulis dan mengubah pesanannya sendiri." },
      { mulai: 8.0, selesai: 10.6, teks: "Ada yang minta dicatatkan lewat WhatsApp?" },
      { mulai: 10.8, selesai: 13.8, teks: "Anda yang menulis di bukunya." },
    ],
  },
  {
    id: "closed-po",
    judul: "Closed PO: buku ditutup",
    lama: 12,
    Isi: ClosedPO,
    layar: [{ mulai: 0.5, teks: "PreOrder › Closed PO" }],
    kalimat: [
      { mulai: 0.4, selesai: 3.3, teks: "Closed PO artinya bukunya sudah ditutup." },
      { mulai: 3.6, selesai: 6.9, teks: "Pelanggan tidak bisa menulis atau mengubah pesanan lagi." },
      { mulai: 7.2, selesai: 11.6, teks: "Kalau ada yang perlu dikoreksi, cuma Anda yang bisa." },
    ],
  },
  {
    id: "nota-dp",
    judul: "Nota DP tiap pemesan",
    lama: 10.4,
    Isi: TagihanDP,
    layar: [{ mulai: 0.5, teks: "Tagihan › Tagihan DP" }],
    kalimat: [
      { mulai: 0.4, selesai: 4.9, teks: "Kalau PO-nya wajib DP, nota DP langsung dibuatkan untuk semua pemesan." },
      { mulai: 5.2, selesai: 10, teks: "DP yang sudah dibayar nanti dipotong dari tagihan barangnya." },
    ],
  },
  {
    id: "supplier",
    judul: "Pesan ke supplier",
    lama: 9,
    Isi: PesanSupplier,
    layar: [{ mulai: 0.5, teks: "Closed PO › Submit ke Produksi" }],
    kalimat: [
      { mulai: 0.4, selesai: 4.5, teks: "Setelah buku ditutup, pesanannya direkap dan dikirim ke supplier." },
      { mulai: 4.8, selesai: 8.6, teks: "Klik Submit ke Produksi. Statusnya jadi Dalam Produksi." },
    ],
  },
  {
    id: "po-datang",
    judul: "PO datang, tandai ready",
    lama: 13.2,
    Isi: PoDatang,
    layar: [
      { mulai: 0.5, teks: "Produksi › Tandai Ready" },
      { mulai: 5.9, teks: "Produksi › Barcode" },
    ],
    kalimat: [
      { mulai: 0.4, selesai: 3.9, teks: "Barangnya datang dari supplier. Anda tandai ready." },
      { mulai: 5.8, selesai: 9.2, teks: "Lalu cetak barcode. Nama pemesannya sudah ada di stikernya." },
      { mulai: 9.5, selesai: 12.8, teks: "Tinggal tempel ke barangnya, satu per satu." },
    ],
  },
  {
    id: "masuk-kresek",
    judul: "Masuk kresek pesanan",
    lama: 12.8,
    Isi: MasukKresek,
    layar: [
      { mulai: 0.5, teks: "Keep › Sudah Ready" },
      { mulai: 8.8, teks: "Keep › Belum Ready" },
    ],
    kalimat: [
      { mulai: 0.4, selesai: 5.0, teks: "Cocokkan namanya, lalu masukkan ke kresek pesanan masing-masing." },
      { mulai: 5.3, selesai: 8.5, teks: "Satu pelanggan punya satu kresek, walaupun PO-nya banyak." },
      { mulai: 8.8, selesai: 12.4, teks: "Yang belum datang tetap ada di buku, namanya Belum Ready." },
    ],
  },
  {
    id: "ready-stock",
    judul: "Ready stock: ambil dari rak",
    lama: 9.2,
    Isi: AmbilDariRak,
    layar: [{ mulai: 0.5, teks: "Keep › Sudah Ready" }],
    kalimat: [
      { mulai: 0.4, selesai: 4.2, teks: "Kalau barangnya ready stock, pelanggan ambil sendiri dari rak." },
      { mulai: 4.5, selesai: 8.8, teks: "Masuknya ke kresek yang sama, dan stok di rak langsung berkurang." },
    ],
  },
  {
    id: "lunas",
    judul: "Tagihan sampai lunas",
    lama: 13.4,
    Isi: TagihanLunas,
    layar: [
      { mulai: 0.5, teks: "Keep › Buat Tagihan" },
      { mulai: 4.0, teks: "Tagihan › Konfirmasi Pembayaran" },
      { mulai: 9.0, teks: "Status tagihan: Lunas" },
    ],
    kalimat: [
      { mulai: 0.4, selesai: 3.6, teks: "Tagihan itu nota untuk barang yang ada di kresek." },
      { mulai: 3.9, selesai: 8.3, teks: "Pelanggan kirim bukti transfer, lalu Anda cocokkan dengan mutasi." },
      { mulai: 8.6, selesai: 13, teks: "Uangnya sudah masuk? Barangnya ditempeli label Lunas." },
    ],
  },
  {
    id: "batal",
    judul: "Tagihan batal, keep hangus",
    lama: 14.2,
    Isi: TagihanBatal,
    layar: [
      { mulai: 0.5, teks: "Tagihan › Batalkan Tagihan" },
      { mulai: 6.5, teks: "Tagihan › Lewat tempo" },
    ],
    kalimat: [
      { mulai: 0.4, selesai: 3.8, teks: "Kalau tagihannya Anda batalkan, cuma notanya yang dilepas." },
      { mulai: 4.1, selesai: 6.1, teks: "Barangnya tetap di kresek." },
      { mulai: 6.4, selesai: 11.6, teks: "Beda kalau tagihannya lewat tempo. Barang ready stock balik ke rak." },
      { mulai: 11.9, selesai: 13.9, teks: "Barang PO tetap di kresek." },
    ],
  },
  {
    id: "cancel",
    judul: "Cancel produk",
    lama: 14.4,
    Isi: CancelProduk,
    layar: [
      { mulai: 0.5, teks: "Keep › Cancel Produk" },
      { mulai: 10.3, teks: "Saldo › Saldo Pelanggan" },
    ],
    kalimat: [
      { mulai: 0.4, selesai: 3.7, teks: "Cancel produk artinya barangnya dikeluarkan dari kresek." },
      { mulai: 4.0, selesai: 5.9, teks: "Barang ready stock balik ke rak." },
      { mulai: 6.2, selesai: 9.8, teks: "Barang PO dialihkan ke pelanggan lain yang masih menunggu." },
      { mulai: 10.1, selesai: 14, teks: "Kalau sudah dibayar, uangnya masuk ke saldo pelanggan." },
    ],
  },
  {
    id: "kirim",
    judul: "Kresek kirim dan lakban",
    lama: 19.6,
    Isi: Kirim,
    layar: [
      { mulai: 0.5, teks: "Pengiriman › Dikemas" },
      { mulai: 9.0, teks: "Pengiriman › Siap Kirim" },
      { mulai: 13.9, teks: "Pengiriman › Sedang Dikirim" },
      { mulai: 17.7, teks: "Pengiriman › Terkirim" },
    ],
    kalimat: [
      { mulai: 0.4, selesai: 5.0, teks: "Waktu mau dikirim, barangnya pindah ke kresek kirim. Ini Dikemas." },
      { mulai: 5.9, selesai: 10.4, teks: "Alamat dan ongkir beres, kreseknya dilakban. Sekarang Siap Kirim." },
      { mulai: 11.0, selesai: 15.2, teks: "Kurir datang, resinya diisi. Paketnya Sedang Dikirim." },
      { mulai: 15.6, selesai: 19.2, teks: "Sudah sampai di pelanggan? Paketnya Terkirim." },
    ],
  },
  {
    id: "ringkas",
    judul: "Ringkasnya",
    lama: 11,
    Isi: Ringkas,
    tanpaMeja: true,
    kalimat: [
      { mulai: 0.4, selesai: 5.1, teks: "Jadi ingat tiga tempat ini: buku, kresek pesanan, dan kresek kirim." },
      { mulai: 5.4, selesai: 7.2, teks: "Barang PO lewat buku dulu." },
      { mulai: 7.4, selesai: 10.6, teks: "Barang ready stock langsung dari rak." },
    ],
  },
];

/** Detik mulai tiap adegan dalam video utuh. */
export const MULAI = ADEGAN.reduce<number[]>((s, a, i) => [...s, i === 0 ? 0 : s[i - 1] + ADEGAN[i - 1].lama], []);
export const TOTAL = ADEGAN.reduce((s, a) => s + a.lama, 0);
