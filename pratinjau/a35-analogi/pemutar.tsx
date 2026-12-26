import { Player, type PlayerRef } from "@remotion/player";
import { createRef } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { ADEGAN, MULAI, Rangkai, TOTAL } from "./rangkai";

/**
 * Pemutar contoh gerak analogi A35. Markup dan catatannya ada di index.html; berkas ini hanya memasang
 * adegannya dan menyambungkan tombol, garis waktu, dan daftar adegan.
 */
const FPS = 60;
const JUMLAH = Math.round(TOTAL * FPS);
const AWAL = MULAI.map((m) => Math.round(m * FPS));
const AKHIR = AWAL.map((_, i) => (AWAL[i + 1] ?? JUMLAH) - 1);

const cari = <T extends Element>(s: string) => {
  const el = document.querySelector<T>(s);
  if (!el) throw new Error(`Elemen ${s} tidak ada`);
  return el;
};
const kurangiGerak = matchMedia("(prefers-reduced-motion: reduce)").matches;
const jam = (f: number) => {
  const d = Math.floor(f / FPS);
  return `${Math.floor(d / 60)}:${String(d % 60).padStart(2, "0")}`;
};
const adeganPada = (f: number) => {
  let i = AWAL.length - 1;
  while (i > 0 && f < AWAL[i]) i--;
  return i;
};

const ref = createRef<PlayerRef>();
flushSync(() =>
  createRoot(cari("#video")).render(
    <Player
      ref={ref}
      component={Rangkai}
      durationInFrames={JUMLAH}
      fps={FPS}
      compositionWidth={1080}
      compositionHeight={1920}
      style={{ width: "100%", height: "100%" }}
      clickToPlay
      spaceKeyToPlayOrPause={false}
      // Tanpa suara: jangan menunggu izin audio peramban, supaya geraknya langsung jalan.
      initiallyMuted
      numberOfSharedAudioTags={0}
      acknowledgeRemotionLicense
    />,
  ),
);
const pemutar = ref.current;
if (!pemutar) throw new Error("Pemutar gagal dipasang");

const panggung = cari<HTMLElement>(".panggung");
const layar = cari<HTMLElement>(".layar");
const waktu = cari<HTMLInputElement>("#waktu");
const teksWaktu = cari<HTMLElement>("#teks-waktu");
const tombolMain = cari<HTMLButtonElement>("#main");
const tombolUlang = cari<HTMLButtonElement>("#ulang");
const baris = Array.from(document.querySelectorAll<HTMLLIElement>("li[data-id]"));

const garis = cari<HTMLElement>("#garis");
const isi = ADEGAN.map((a) => {
  const ruas = garis.appendChild(document.createElement("span"));
  ruas.style.flex = String(a.lama);
  return ruas.appendChild(document.createElement("i"));
});
waktu.max = String(JUMLAH - 1);

let kini = -1;
let detikTampil = "";
let ulang = false;
/** Adegan yang diulang selama tombol Ulangi menyala. */
let ulangi = 0;

const gambar = (f: number) => {
  const i = adeganPada(f);
  waktu.value = String(f);
  if (i !== kini) {
    baris[kini]?.removeAttribute("aria-current");
    baris[i]?.setAttribute("aria-current", "true");
    isi.forEach((el, n) => (el.style.transform = `scaleX(${n < i ? 1 : 0})`));
    waktu.setAttribute("aria-valuetext", ADEGAN[i].judul);
    kini = i;
  }
  isi[i].style.transform = `scaleX(${(f - AWAL[i]) / (AKHIR[i] - AWAL[i])})`;
  const teks = `${jam(f)} / ${jam(JUMLAH)}`;
  if (teks !== detikTampil) teksWaktu.textContent = detikTampil = teks;
};

const pindah = (i: number, main = true) => {
  const n = Math.min(AWAL.length - 1, Math.max(0, i));
  ulangi = n;
  pemutar.seekTo(AWAL[n]);
  gambar(AWAL[n]);
  if (main) pemutar.play();
};

pemutar.addEventListener("frameupdate", ({ detail: { frame } }) => {
  if (ulang && pemutar.isPlaying() && frame > AKHIR[ulangi]) return pindah(ulangi);
  gambar(frame);
});
pemutar.addEventListener("ended", () => {
  if (ulang) pindah(ulangi);
});
const tandaiMain = (main: boolean) => {
  tombolMain.dataset.main = String(main);
  tombolMain.setAttribute("aria-label", main ? "Jeda" : "Putar");
};
pemutar.addEventListener("play", () => tandaiMain(true));
pemutar.addEventListener("pause", () => tandaiMain(false));

tombolMain.addEventListener("click", () => pemutar.toggle());
cari("#mundur").addEventListener("click", () => {
  // Sudah lewat 1,5 detik: ulang adegan ini dulu, seperti tombol mundur di pemutar musik.
  const lewat = pemutar.getCurrentFrame() - AWAL[kini];
  pindah(lewat > 1.5 * FPS ? kini : kini - 1);
});
cari("#maju").addEventListener("click", () => pindah(kini + 1));
tombolUlang.addEventListener("click", () => {
  ulang = !ulang;
  ulangi = kini;
  tombolUlang.setAttribute("aria-pressed", String(ulang));
});

let lanjutkan = false;
let menggeser = false;
waktu.addEventListener("input", () => {
  if (!menggeser) {
    menggeser = true;
    lanjutkan = pemutar.isPlaying();
    pemutar.pause();
  }
  const f = Number(waktu.value);
  ulangi = adeganPada(f);
  pemutar.seekTo(f);
  gambar(f);
});
waktu.addEventListener("change", () => {
  menggeser = false;
  if (lanjutkan) pemutar.play();
});

// Panggung tidak kelihatan (pemilik sedang membaca catatan di bawah): gerak berhenti dulu, lanjut saat kembali.
let terlihat = true;
let lanjutSaatTerlihat = false;
new IntersectionObserver(
  ([e]) => {
    terlihat = e.intersectionRatio >= 0.35;
    if (!terlihat && pemutar.isPlaying()) {
      lanjutSaatTerlihat = true;
      pemutar.pause();
    } else if (terlihat && lanjutSaatTerlihat) {
      lanjutSaatTerlihat = false;
      pemutar.play();
    }
  },
  { threshold: 0.35 },
).observe(layar);

const bukaAdegan = (id: string, gulir: boolean) => {
  const i = ADEGAN.findIndex((a) => a.id === id);
  if (i < 0) return false;
  pindah(i, terlihat);
  lanjutSaatTerlihat = !terlihat;
  // Di layar lebar panggungnya selalu kelihatan: daftar tidak ikut melompat ke atas.
  const kotak = layar.getBoundingClientRect();
  if (gulir && (kotak.top < 0 || kotak.bottom > innerHeight + 1)) panggung.scrollIntoView({ block: "start", behavior: kurangiGerak ? "auto" : "smooth" });
  return true;
};
for (const li of baris) {
  li.querySelector("button")?.addEventListener("click", () => {
    const id = li.dataset.id ?? "";
    bukaAdegan(id, true);
    try {
      history.replaceState(null, "", `#${id}`);
    } catch {
      // Alamat halaman tidak bisa diubah di bingkai ini; pemutarnya tetap jalan.
    }
  });
}
addEventListener("hashchange", () => bukaAdegan(location.hash.slice(1), true));

document.addEventListener("keydown", (e) => {
  if (e.altKey || e.ctrlKey || e.metaKey || e.target === waktu) return;
  if (e.key === "ArrowRight") pindah(kini + 1);
  else if (e.key === "ArrowLeft") pindah(kini - 1);
  else if (e.key === " " && !(e.target instanceof HTMLButtonElement)) pemutar.toggle();
  else return;
  e.preventDefault();
});

gambar(0);
document.documentElement.dataset.siap = "true";
if (!bukaAdegan(location.hash.slice(1), false) && !kurangiGerak) pemutar.play();

// Untuk memotret (Playwright): geser ke detik tertentu.
Object.assign(window, { geser: (d: number) => { pemutar.pause(); pemutar.seekTo(Math.round(d * FPS)); }, MULAI });
