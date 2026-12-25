/**
 * Setelan render bawaan menurut memori yang benar-benar tersisa. Angkanya diukur dengan ukur-render.mjs di PC pemilik
 * (Ryzen 5 5600X, RAM 32 GB, 25 Des 2026): 8 tab 22 bingkai/dtk, 4 tab 19; lebih dari 8 tab mentok di CPU, bukan RAM.
 */
import { execFileSync } from "node:child_process";
import { cpus } from "node:os";

/** Sisa commit Windows (GB): kehabisan ini yang menggagalkan render (0xC000012D), walaupun RAM bebasnya masih ada. */
const sisaCommit = () => {
  try {
    const kb = Number(execFileSync("powershell", ["-NoProfile", "-Command", "(Get-CimInstance Win32_OperatingSystem).FreeVirtualMemory"], { windowsHide: true, timeout: 20000 }));
    return kb > 0 ? kb / 1024 ** 2 : null;
  } catch { return null; }
};
export const pilihSetelan = (sisa) => (sisa !== null && sisa >= 14 ? { serentak: 8, cacheVideo: 3000 } : sisa === null || sisa >= 8 ? { serentak: 4, cacheVideo: 600 } : { serentak: 2, cacheVideo: 300 });
/** cacheVideo 0 = bawaan Remotion (cloud). */
export const setelanMesin = () => {
  if (process.platform !== "win32") return { serentak: cpus().length, cacheVideo: 0, sisa: null };
  const sisa = sisaCommit(), s = pilihSetelan(sisa);
  return { serentak: Math.min(s.serentak, cpus().length), cacheVideo: s.cacheVideo, sisa };
};
