/**
 * Daftar episode tutorial. Episode baru: tambah `naskah/tutorial/<id>.json` lalu impor di sini.
 * Id komposisi: `Tutorial-<id>`, `Tutorial-<id>-tanpa-narasi`, `Sampul-<id>`.
 */
import contoh from "../../../naskah/tutorial/00-contoh.json";
import type { DataEpisode } from "./episode";

export const EPISODE: DataEpisode[] = [contoh as DataEpisode];
