// Peramban uji: contoh.kelolify.com diarahkan ke salinan aplikasi di mesin ini (bukan situsnya).
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const c=await chromium.launchPersistentContext(process.env.PROFIL,{headless:true,args:['--remote-debugging-port=9444','--lang=id-ID','--force-device-scale-factor=3','--host-resolver-rules=MAP contoh.kelolify.com:443 127.0.0.1:3443','--proxy-bypass-list=contoh.kelolify.com;<-loopback>'],proxy:{server:process.env.HTTPS_PROXY,bypass:'contoh.kelolify.com'},ignoreHTTPSErrors:true,viewport:{width:390,height:844},deviceScaleFactor:3,isMobile:true,hasTouch:true,locale:'id-ID',timezoneId:'Asia/Jakarta'});
await c.addCookies(JSON.parse(fs.readFileSync(process.env.SESI)).cookies);console.log('siap');setInterval(()=>{},1e6)})();
