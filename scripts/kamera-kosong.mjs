/**
 * Kamera tidak menunggu di layar kosong (A03, 24 Des 2026). Sesudah klik, halaman sering berganti dan tempat yang tadi diklik jadi kosong,
 * padahal kameranya baru berangkat ±1,2 dtk sebelum elemen berikutnya. Skrip ini mengukur bagian layar yang benar-benar terlihat (di antara
 * bar langkah dan subtitle), lalu mengisi `kameraSejak` di JSON rekaman supaya kameranya langsung berangkat.
 *
 *   node scripts/kamera-kosong.mjs <id>        # isi kameraSejak; jalankan terakhir, sesudah bersihkan-garis.py
 *   node scripts/kamera-kosong.mjs <id> --cek  # hanya cetak yang masih kosong (dipakai cek-sop 4o)
 */
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { atasSubtitle, bentukEpisode, muatTemplate, potonganLayar } from "./muat-template.mjs";

const LAJU = 10;
/** Bilah menu paling bawah bukan isi halaman. */
const BILAH_MENU = 780;
/** Di bawah bagian ini (baris berisi ÷ tinggi yang terlihat) layarnya tampak kosong. */
const KOSONG = 0.16;

/** Lama layar terlihat kosong sesudah tiap klik, selama elemen berikutnya belum masuk layar: [{ sebelum, kt, mulai, lama }]. */
export const layarKosong = (nas, rek, M, mp4) => {
  const hasil = [];
  const laptop = rek.bingkai === "laptop";
  const [W, H] = laptop ? [212, Math.round((212 * rek.tinggi) / rek.lebar)] : [98, 212];
  const bawahIsi = laptop ? rek.tinggi : BILAH_MENU;
  for (const bentuk of bentukEpisode(nas)) for (const data of potonganLayar(rek, bentuk)) {
    const tata = M.tataLayar(data);
    const sk = M.ukuranLayarRekaman(data).skala;
    const jendela = (t) => {
      const { kam, tx, ty, ox, oy } = M.letakKamera(data, t);
      const X = (v) => ((v - tx) / kam.skala - ox) / sk, Y = (v) => ((v - ty) / kam.skala - oy) / sk;
      return { x0: X(0), x1: X(tata.lebar), y0: Y(tata.barLangkah), y1: Y(atasSubtitle(M, nas.kalimat, t, bentuk)) };
    };
    data.ketukan.forEach((kt, j) => {
      const sebelum = data.ketukan[j - 1];
      if (!sebelum) return;
      const r = M.rentangKotak(data, j - 1);
      const dari = sebelum.t + (sebelum.sorot ? r.ekor + r.pudar : 0.15), sampai = kt.t + M.rentangKotak(data, j).awal;
      const waktu = Array.from({ length: Math.max(0, Math.floor((sampai - dari) * LAJU)) }, (_, n) => dari + n / LAJU);
      const x = kt.x + kt.w / 2, y = kt.y + kt.h / 2;
      const terlihat = (w) => x > w.x0 && x < w.x1 && y > w.y0 && y < w.y1;
      if (waktu.length < 4 || waktu.filter((t) => !terlihat(jendela(t))).length < 4) return;
      const b = execFileSync("ffmpeg", ["-v", "error", "-ss", dari.toFixed(3), "-t", (sampai - dari).toFixed(3), "-i", mp4, "-vf", `fps=${LAJU},scale=${W}:${H}:flags=area,format=gray`, "-f", "rawvideo", "-"], { maxBuffer: 1e8 });
      const kosong = waktu.filter((t, n) => {
        const w = jendela(t);
        if (terlihat(w) || (n + 1) * W * H > b.length) return false;
        const a = (v, maks, satuan) => Math.min(satuan, Math.max(0, Math.round((v / maks) * satuan)));
        const y0 = a(w.y0, rek.tinggi, H), y1 = a(Math.min(w.y1, bawahIsi), rek.tinggi, H), x0 = a(w.x0, rek.lebar, W) + 1, x1 = a(w.x1, rek.lebar, W) - 1;
        let isi = 0;
        for (let q = y0; q < y1; q++) {
          let tepi = 0;
          for (let p = x0 + 1; p < x1; p++) if (Math.abs(b[(n * H + q) * W + p] - b[(n * H + q) * W + p - 1]) > 10) tepi++;
          if (tepi >= 2) isi++;
        }
        return isi / (((w.y1 - w.y0) / rek.tinggi) * H) < KOSONG;
      });
      if (kosong.length) hasil.push({ sebelum, kt, mulai: kosong[0], lama: kosong.length / LAJU });
    });
  }
  return hasil;
};

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const [id, mode] = process.argv.slice(2);
  if (!id) {
    console.error("Pakai: node scripts/kamera-kosong.mjs <id> [--cek]");
    process.exit(1);
  }
  const nas = JSON.parse(readFileSync(`naskah/tutorial/${id}.json`, "utf8"));
  const berkas = `public/${nas.rekaman}.json`, mp4 = `public/${nas.rekaman}.mp4`;
  if (!existsSync(mp4)) { console.error(`${mp4} tidak ada`); process.exit(1); }
  const rek = JSON.parse(readFileSync(berkas, "utf8"));
  const M = await muatTemplate();
  if (mode !== "--cek") {
    for (const k of rek.ketukan) delete k.kameraSejak;
    for (const { sebelum, kt, mulai, lama } of layarKosong(nas, rek, M, mp4)) {
      if (lama < 0.5) continue;
      kt.kameraSejak = Math.min(kt.kameraSejak ?? Infinity, Math.round((Math.max(mulai, sebelum.t) + 0.15) * 100) / 100);
      console.log(`${kt.t.toFixed(2)} "${kt.label}": kamera berangkat ${kt.kameraSejak} (layar kosong ${lama.toFixed(1)} dtk sesudah "${sebelum.label}")`);
    }
    // Berkas baru lalu diganti namanya: render yang sedang berjalan tetap memegang berkas lamanya.
    writeFileSync(`${berkas}.tmp`, JSON.stringify(rek, null, 1));
    renameSync(`${berkas}.tmp`, berkas);
  }
  for (const { sebelum, kt, lama } of layarKosong(nas, JSON.parse(readFileSync(berkas, "utf8")), M, mp4))
    console.log(`SISA ${sebelum.t.toFixed(2)} "${sebelum.label}" → "${kt.label}": layar yang terlihat kosong ${lama.toFixed(1)} dtk`);
}
