#!/usr/bin/env bash
# Salinan aplikasi Kelolify di mesin sendiri untuk merekam layar yang datanya tiruan, tanpa membuka contoh.kelolify.com (A23, 25 Des 2026:
# situsnya menampilkan "bukan robot" saat beberapa utas merekam bersamaan). Repo Kelolify tidak diubah, disalin dulu ke MAP.
#   MAP=/tmp/app KUNCI_ANON=<publishable/anon key project Supabase, dari MCP get_publishable_keys> bash scripts/rekam/lokal/siapkan.sh /home/user/Kelolify
#   SESI=…/sesi.json PROFIL=…/profil node scripts/rekam/lokal/peramban.cjs &   # lalu: PORT_CDP=9444 REEL=… node scripts/rekam/reel.cjs A23 s01
# AWAS: salinan ini tetap membaca dan MENULIS ke Supabase yang sama. Pakai hanya bersama berkas *-tiruan.cjs yang memblokir semua tulisan.
set -euo pipefail
ASAL=$1; MAP=${MAP:?}; SINI=$(cd "$(dirname "$0")" && pwd)
mkdir -p "$MAP"; (cd "$ASAL" && tar cf - --exclude=.git --exclude=node_modules --exclude=./docs --exclude=./android-admin --exclude=.next .) | tar xf - -C "$MAP"
cd "$MAP"
printf 'NEXT_PUBLIC_SUPABASE_URL=https://vybsrousbwmvfwmdmuwg.supabase.co\nNEXT_PUBLIC_SUPABASE_ANON_KEY=%s\nNEXT_PUBLIC_SITE_URL=https://kelolify.com\nNEXT_PUBLIC_STORE_BASE_DOMAIN=kelolify.com\n' "${KUNCI_ANON:?}" > .env.local
grep -q allowedDevOrigins next.config.mjs || sed -i "0,/nextConfig = {/s//nextConfig = {\n  allowedDevOrigins: ['contoh.kelolify.com'], devIndicators: false,/" next.config.mjs
npm ci --ignore-scripts --no-audit --no-fund
mkdir -p tls && openssl req -x509 -newkey rsa:2048 -nodes -keyout tls/k.pem -out tls/c.pem -days 5 -subj /CN=contoh.kelolify.com 2>/dev/null
export NODE_USE_ENV_PROXY=1 NODE_EXTRA_CA_CERTS=/root/.ccr/ca-bundle.crt NODE_OPTIONS=--max-old-space-size=6000
# build + start, bukan `next dev`: mode dev lambat membuka halaman pertama dan menampilkan layar memuat di rekaman
npx next build > build.log 2>&1
nohup npx next start -p 3000 > dev.log 2>&1 &
TLS="$MAP/tls" nohup node "$SINI/tls.cjs" > tls/log 2>&1 &
sleep 8; tail -3 dev.log
