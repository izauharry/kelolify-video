/** Deklarasi seperlunya untuk halaman pratinjau: repo ini tidak memasang @types/react-dom. */
declare module "react-dom" {
  export function flushSync(jalankan: () => void): void;
}
declare module "react-dom/client" {
  import type { ReactNode } from "react";
  export function createRoot(wadah: Element): { render(isi: ReactNode): void; unmount(): void };
}
