/**
 * Ekstrak waktu tiap kata dari audio dengan Whisper (whisper.cpp, jalan di CPU, gratis, tanpa kuota)
 * dan simpan sebagai Caption[] @remotion/captions di samping audionya.
 *
 *   node scripts/transkrip-whisper.mjs public/suara/02-keep-produk.mp3 [model]
 *   -> public/suara/02-keep-produk.captions.json
 *
 * Pertama kali: memasang whisper.cpp + mengunduh model ke `whisper.cpp/` (di-.gitignore;
 * model `small` ±490 MB). Diuji 17 Des 2026 di container cloud: ±20 dtk audio selesai ±22 dtk.
 *
 * Ejaan hasil Whisper bisa meleset (contoh: "kerana" untuk "karena"). Untuk subtitle, pakai
 * waktunya saja; teksnya dicocokkan ulang dengan naskah (lihat panduan rumah, bagian Auto-caption).
 */
import { execFileSync } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import {
  downloadWhisperModel,
  installWhisperCpp,
  toCaptions,
  transcribe,
} from "@remotion/install-whisper-cpp";

const [, , masukan, model = "small"] = process.argv;
if (!masukan) {
  console.error("Pakai: node scripts/transkrip-whisper.mjs <audio/video> [tiny|base|small|medium]");
  process.exit(1);
}

const VERSI = "1.5.5";
const folder = path.join(process.cwd(), "whisper.cpp");
await installWhisperCpp({ to: folder, version: VERSI });
await downloadWhisperModel({ model, folder });

// whisper.cpp butuh WAV 16 kHz mono.
const wav = path.join(mkdtempSync(path.join(tmpdir(), "whisper-")), "audio.wav");
execFileSync("ffmpeg", ["-v", "error", "-y", "-i", masukan, "-ar", "16000", "-ac", "1", wav]);

const keluaran = await transcribe({
  inputPath: wav,
  whisperPath: folder,
  whisperCppVersion: VERSI,
  model,
  tokenLevelTimestamps: true,
  language: "id",
});
const { captions } = toCaptions({ whisperCppOutput: keluaran });

const tujuan = masukan.replace(/\.[^.]+$/, "") + ".captions.json";
writeFileSync(tujuan, JSON.stringify(captions, null, 2));
console.log(`${captions.length} potongan kata -> ${tujuan}`);
