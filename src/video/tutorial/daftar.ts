/**
 * Daftar episode tutorial. Episode baru: tambah `naskah/tutorial/<id>.json` lalu impor di sini.
 * Id komposisi: `Tutorial-<id>`, `Tutorial-<id>-tanpa-narasi`, `Sampul-<id>`.
 */
import contoh from "../../../naskah/tutorial/00-contoh.json";
import ep01 from "../../../naskah/tutorial/01-order-po-pertama.json";
import ep02 from "../../../naskah/tutorial/02-bayar-tagihan-dp.json";
import ep03 from "../../../naskah/tutorial/03-lunasi-dan-kirim.json";
import ep04 from "../../../naskah/tutorial/04-isi-saldo-bayar-sekaligus.json";
import ep05 from "../../../naskah/tutorial/05-website-toko-saya.json";
import ep06 from "../../../naskah/tutorial/06-pasang-di-hp.json";
import ep07 from "../../../naskah/tutorial/07-alamat-utama-dropship.json";
import ep08 from "../../../naskah/tutorial/08-order-tanpa-akun.json";
import ep09 from "../../../naskah/tutorial/09-daftar-jadi-mitra.json";
import ep10 from "../../../naskah/tutorial/10-cari-dan-simpan-produk.json";
import ep11 from "../../../naskah/tutorial/11-dropship-shopee-tiktok.json";
import ep12 from "../../../naskah/tutorial/12-kenalan-halaman-toko.json";
import ep13 from "../../../naskah/tutorial/13-satu-belanja-empat-alamat.json";
import ep14 from "../../../naskah/tutorial/14-resi-marketplace-pdf.json";
import ep15 from "../../../naskah/tutorial/15-kirim-banyak-alamat.json";
import ep16 from "../../../naskah/tutorial/16-simulasi-dropship-shopee.json";
import epA00 from "../../../naskah/tutorial/A00-login-admin.json";
import epA01 from "../../../naskah/tutorial/A01-kenalan-halaman-admin.json";
import epA02 from "../../../naskah/tutorial/A02-isi-menu-akun.json";
import epA03 from "../../../naskah/tutorial/A03-fundamental-alur-order.json";
import epA04 from "../../../naskah/tutorial/A04-buat-produk-ready-stock.json";
import epA05 from "../../../naskah/tutorial/A05-buat-produk-preorder.json";
import epA06 from "../../../naskah/tutorial/A06-buat-produk-tabel-laptop.json";
import epA07 from "../../../naskah/tutorial/A07-halaman-preorder.json";
import epA08 from "../../../naskah/tutorial/A08-halaman-keep.json";
import epA09 from "../../../naskah/tutorial/A09-halaman-tagihan.json";
import epA10 from "../../../naskah/tutorial/A10-halaman-saldo.json";
import epA11 from "../../../naskah/tutorial/A11-pengaturan-website.json";
import epA12 from "../../../naskah/tutorial/A12-tambah-dan-kelola-pelanggan.json";
import epA13 from "../../../naskah/tutorial/A13-promo-dan-diskon.json";
import epA14 from "../../../naskah/tutorial/A14-grup-pelanggan.json";
import epA15 from "../../../naskah/tutorial/A15-manajemen-admin.json";
import epA16 from "../../../naskah/tutorial/A16-halaman-pengiriman.json";
import epA17 from "../../../naskah/tutorial/A17-pengaturan-ekspedisi.json";
import epA18 from "../../../naskah/tutorial/A18-rekening-dan-saldo-bank.json";
import epA19 from "../../../naskah/tutorial/A19-stok-dan-stok-opname.json";
import epA20 from "../../../naskah/tutorial/A20-shopee-dan-tiktok-shop.json";
import epA20Harian from "../../../naskah/tutorial/A20-pesanan-shopee-harian.json"; // pengganti A20 lama (tampilan aplikasinya berubah)
import epA21 from "../../../naskah/tutorial/A21-cetak-label-dan-scan-packing.json";
import epA22 from "../../../naskah/tutorial/A22-retur-barang.json";
import epA23 from "../../../naskah/tutorial/A23-laporan-dan-biaya.json";
import epA24 from "../../../naskah/tutorial/A24-kasir-di-laptop.json";
import epA25 from "../../../naskah/tutorial/A25-tampilan-website-dan-rail.json";
import epA26 from "../../../naskah/tutorial/A26-broadcast-popup-template-wa.json";
import epA27 from "../../../naskah/tutorial/A27-pembelian-stok.json";
import epA28 from "../../../naskah/tutorial/A28-link-bio-posting-pixel.json";
import epA29 from "../../../naskah/tutorial/A29-biaya-produksi.json";
import epA30 from "../../../naskah/tutorial/A30-urus-supplier.json";
import epA31 from "../../../naskah/tutorial/A31-patokan-admin-pembeli.json";
import epA32 from "../../../naskah/tutorial/A32-patokan-admin-gudang.json";
import epA33 from "../../../naskah/tutorial/A33-produk-cepat-harga-menyusul.json";
import epA34 from "../../../naskah/tutorial/A34-produk-non-web.json";
import epA35 from "../../../naskah/tutorial/A35-penomoran-dokumen.json";
import epA36 from "../../../naskah/tutorial/A36-uang-shopee.json";
import epA37 from "../../../naskah/tutorial/A37-setelan-produk-shopee.json";
import epA38 from "../../../naskah/tutorial/A38-program-poin.json";
import epA39 from "../../../naskah/tutorial/A39-banyak-paket-dropship.json";
import epA40 from "../../../naskah/tutorial/A40-tutup-buku.json";
import epA41 from "../../../naskah/tutorial/A41-pesanan-marketplace-batal.json";
import epF01 from "../../../naskah/tutorial/F01-affiliate-ajak-teman.json";
import type { DataEpisode } from "./episode";

export const EPISODE: DataEpisode[] = [contoh as DataEpisode, ep01 as DataEpisode, ep02 as DataEpisode, ep03 as DataEpisode, ep04 as DataEpisode, ep05 as DataEpisode, ep06 as DataEpisode, ep07 as DataEpisode, ep08 as DataEpisode, ep09 as DataEpisode, ep10 as DataEpisode, ep11 as DataEpisode, ep12 as DataEpisode, ep13 as DataEpisode, ep14 as DataEpisode, ep15 as DataEpisode, ep16 as DataEpisode, epA00 as DataEpisode, epA01 as DataEpisode, epA02 as DataEpisode, epA03 as DataEpisode, epA04 as DataEpisode, epA05 as DataEpisode, epA06 as DataEpisode, epA07 as DataEpisode, epA08 as DataEpisode, epA09 as DataEpisode, epA10 as DataEpisode, epA11 as DataEpisode, epA12 as DataEpisode, epA13 as DataEpisode, epA14 as DataEpisode, epA15 as DataEpisode, epA16 as DataEpisode, epA17 as DataEpisode, epA18 as DataEpisode, epA19 as DataEpisode, epA20 as DataEpisode, epA20Harian as DataEpisode, epA21 as DataEpisode, epA22 as DataEpisode, epA23 as DataEpisode, epA24 as DataEpisode, epA25 as DataEpisode, epA26 as DataEpisode, epA27 as DataEpisode, epA28 as DataEpisode, epA29 as DataEpisode, epA30 as DataEpisode, epA31 as DataEpisode, epA32 as DataEpisode, epA33 as DataEpisode, epA34 as DataEpisode, epA35 as DataEpisode, epA36 as DataEpisode, epA37 as DataEpisode, epA38 as DataEpisode, epA39 as DataEpisode, epA40 as DataEpisode, epA41 as DataEpisode, epF01 as DataEpisode];
