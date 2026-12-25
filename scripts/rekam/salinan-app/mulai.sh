cd /tmp/a28/app
NODE_USE_ENV_PROXY=1 NODE_EXTRA_CA_CERTS=/root/.ccr/ca-bundle.crt NODE_OPTIONS="--require /tmp/a28/srv/hook.cjs" setsid nohup npx next start -p 3100 > /tmp/a28/next.log 2>&1 &
setsid nohup node /tmp/a28/srv/tls.cjs > /tmp/a28/tls.log 2>&1 &
