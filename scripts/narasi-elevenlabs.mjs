/**
 * Narasi per kalimat untuk satu episode tutorial dengan ElevenLabs (skill `text-to-speech`).
 *
 *   ELEVENLABS_VOICE_ID=<id suara> node scripts/narasi-elevenlabs.mjs naskah/tutorial/<id>.json
 *
 * - MENOLAK bila naskah belum `"status": "disetujui"` (kuota ElevenLabs terbatas: naskah dulu).
 * - Teks diucapkan = teks kalimat + penggantian `naskah/tutorial/ejaan-bunyi.json`; subtitle tetap asli.
 * - Hanya kalimat yang berubah yang dibuat ulang (`narasiDari` menyimpan teks ucapan terakhir).
 * - Hasil: public/suara/tutorial/<id>/NN.mp3 (di-.gitignore), dan field `narasi` di naskah diisi.
 * - Memberi tahu bila suara lebih panjang dari jendela kalimatnya (perlu jeda rekaman lebih lama).
 * Key: di container cloud proxy menyuntikkan key asli; `sk_dummy` cukup (lihat catatan skill).
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

const berkas = process.argv[2];
const suara = process.env.ELEVENLABS_VOICE_ID;
const model = process.env.ELEVENLABS_MODEL ?? "eleven_multilingual_v2";
// Gaya suara tutorial: lebih bersemangat (masukan pemilik 18 Des 2026: "narasi kurang bersemangat").
// stability rendah = intonasi lebih hidup; style = ekspresi; speed sedikit di atas normal.
const GAYA = {
  stability: Number(process.env.ELEVENLABS_STABILITY ?? 0.35),
  similarity_boost: 0.8,
  style: Number(process.env.ELEVENLABS_STYLE ?? 0.45),
  use_speaker_boost: true,
  speed: Number(process.env.ELEVENLABS_SPEED ?? 1.05),
};
if (!berkas || !suara) {
  console.error("Pakai: ELEVENLABS_VOICE_ID=<id> node scripts/narasi-elevenlabs.mjs naskah/tutorial/<id>.json");
  process.exit(1);
}
const ep = JSON.parse(readFileSync(berkas, "utf8"));
if (ep.status !== "disetujui") {
  console.error(`Naskah ${ep.id} berstatus "${ep.status}". Minta persetujuan pemilik dulu, lalu ubah jadi "disetujui".`);
  process.exit(3);
}
const ejaan = JSON.parse(readFileSync("naskah/tutorial/ejaan-bunyi.json", "utf8")).ganti
  .sort((a, b) => b.tulisan.length - a.tulisan.length); // frasa panjang dulu ("kelolify.com" sebelum "Kelolify")
const ucapkan = (teks) => ejaan.reduce((t, e) => t.split(e.tulisan).join(e.ucapan), teks);

const folder = `public/suara/tutorial/${ep.id}`;
mkdirSync(folder, { recursive: true });
let huruf = 0;
for (const [i, k] of ep.kalimat.entries()) {
  const teks = ucapkan(k.teks);
  const kunci = `${teks} ${JSON.stringify(GAYA)}`;
  const nama = `suara/tutorial/${ep.id}/${String(i + 1).padStart(2, "0")}.mp3`;
  if (k.narasi === nama && k.narasiDari === kunci && existsSync(`public/${nama}`)) continue;
  const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${suara}?output_format=mp3_44100_128`, {
    method: "POST",
    headers: { "xi-api-key": process.env.ELEVENLABS_API_KEY ?? "sk_dummy", "content-type": "application/json" },
    body: JSON.stringify({ text: teks, model_id: model, language_code: "id", voice_settings: GAYA }),
  });
  if (!res.ok) throw new Error(`ElevenLabs ${res.status}: ${await res.text()}`);
  writeFileSync(`public/${nama}`, Buffer.from(await res.arrayBuffer()));
  huruf += teks.length;
  k.narasi = nama;
  k.narasiDari = kunci;
  const durasi = Number(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", `public/${nama}`]).toString());
  const jendela = k.selesai - k.mulai;
  console.log(`${nama}: ${durasi.toFixed(2)} dtk${durasi > jendela ? `  AWAS lebih panjang dari jendela ${jendela.toFixed(2)} dtk` : ""}`);
}
writeFileSync(berkas, JSON.stringify(ep, null, 2) + "\n");
console.log(`Selesai. Kuota terpakai ±${huruf} huruf.`);
