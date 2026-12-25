// Hanya untuk salinan perekam: Link Bio tayang dan link media sosial di server dibaca dari /tmp/a28/srv/data.json.
const fs=require('fs'),asli=globalThis.fetch;
globalThis.fetch=async function(a,o){
  const u=String(a?.url??a); const m=(o?.method??a?.method??'GET').toUpperCase();
  const D=()=>JSON.parse(fs.readFileSync(__dirname+'/data.json','utf8'));
  if(/\/rpc\/link_bio_public/.test(u)) return Response.json(D().bio);
  if(/\/rest\/v1\/site_settings/.test(u)){ const r=await asli(a,o); if(!r.ok||process.env.HOOK_LOG) return r; const b=await r.json().catch(()=>null); if(!Array.isArray(b)) return Response.json(b);
    const T=D().setelan; const x=b.filter(y=>!(y.key in T)); if(!b.length||b[0].key!==undefined) for(const [key,value] of Object.entries(T)) if(decodeURIComponent(u).includes(key)||!/key=/.test(u)) x.push({...(b[0]||{}),key,value}); return Response.json(x); }
  if(m==='GET'&&/\/rest\/v1\/(admin_)?(products|catalog|storefront)\w*\?/.test(u)){ const r=await asli(a,o); if(!r.ok) return r; const b=await r.json().catch(()=>null); if(!Array.isArray(b)||b.length<2) return Response.json(b,{headers:{'content-range':r.headers.get('content-range')||''}});
    return Response.json(b.filter(x=>!x.name||/^(Rok Laila|Gamis (Nadira|Nayra|Zahra|Zahira)|Khimar (Salma|Sabrina)|Tunik (Alesha|Salma)|Hijab Paris|Kerudung Kirana|Pashmina \w+)( \(Ready\))?$/.test(x.name)),{headers:{'content-range':r.headers.get('content-range')||''}}); }
  return asli(a,o);
};
