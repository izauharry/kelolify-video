const https=require('https'),http=require('http'),fs=require('fs');
https.createServer({key:fs.readFileSync(__dirname+'/k.pem'),cert:fs.readFileSync(__dirname+'/c.pem')},(q,s)=>{
 const r=http.request({host:'127.0.0.1',port:3100,path:q.url,method:q.method,headers:{...q.headers,'x-forwarded-proto':'https','x-forwarded-host':q.headers.host}},(a)=>{s.writeHead(a.statusCode,{...a.headers,'x-salinan':'a28'});a.pipe(s);});
 if(!/_next/.test(q.url)) console.log(q.method,q.headers.host,q.url.slice(0,120));
 r.on('error',e=>{s.writeHead(502);s.end(e.message)});q.pipe(r);}).listen(8443,'127.0.0.1',()=>console.log('tls'));
