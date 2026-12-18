// Setelan render Remotion: https://www.remotion.dev/docs/config
// Berlaku untuk `remotion studio` dan `remotion render` dari CLI.
import { cpus } from "node:os";
import { Config } from "@remotion/cli/config";

// MP4 H.264, kualitas tinggi untuk unggah ke TikTok/IG (keduanya mengompres ulang).
Config.setVideoImageFormat("jpeg");
Config.setJpegQuality(92);
Config.setCodec("h264");
Config.setCrf(18);
Config.setPixelFormat("yuv420p");
// Tanpa ini hasilnya yuvj420p (rentang penuh) dan gagal di gerbang qa-visual.
Config.setColorSpace("bt709");
Config.setOverwriteOutput(true);

// PC Windows pemilik (Ryzen 5 5600X, RTX 3070): GPU lewat ANGLE, 8 tab render. Diukur 18 Des 2026;
// opsi CLI --gl / --concurrency tetap menang.
if (process.platform === "win32") {
  Config.setChromiumOpenGlRenderer("angle");
  Config.setConcurrency(Math.min(8, cpus().length));
}

// Mesin tanpa akses unduh Chrome Headless Shell (mis. container Claude): arahkan ke
// browser yang sudah terpasang lewat env, contoh
//   REMOTION_BROWSER_EXECUTABLE=/opt/pw-browsers/chromium_headless_shell-1243/chrome-linux/headless_shell
const browser = process.env.REMOTION_BROWSER_EXECUTABLE;
if (browser) {
  Config.setBrowserExecutable(browser);
}
