cd /home/user/kelolify-video
export PROFIL=/tmp/a28/prof2 SESI=/tmp/a28/sesi.json AWAL=/bio
export ARG_TAMBAHAN='["--host-resolver-rules=MAP contoh.kelolify.com:443 127.0.0.1:8443, MAP kelolify.com:443 127.0.0.1:8443","--ignore-certificate-errors-spki-list=Ul6DV96kCxUkmlgX3RtSotzR//6Oj89RymB3y/QD5HA=","--proxy-bypass-list=contoh.kelolify.com;kelolify.com"]'
setsid nohup node scripts/rekam/reel.cjs buka > /tmp/a28/peramban.log 2>&1 &
