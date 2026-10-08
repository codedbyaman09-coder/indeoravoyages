// Optional developer adapter for a React + Vite / Node deployment.
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
import {handleChat} from './server.mjs';
const pages=JSON.parse(await readFile(new URL('./knowledge.json',import.meta.url),'utf8'));
const publicRoot=path.resolve(fileURLToPath(new URL('../dist/',import.meta.url)));
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.xml':'application/xml'};
createServer(async(req,res)=>{
  try {
    const url=new URL(req.url,'http://localhost');
    if(url.pathname==='/api/indeora-chat'){
      let body='';for await(const chunk of req){body+=chunk;if(body.length>12000){res.writeHead(413);res.end();return}}
      const headers=new Headers();if(req.headers.origin)headers.set('origin',req.headers.origin);
      // Never trust caller-supplied IP headers in this Node adapter.
      headers.set('cf-connecting-ip',req.socket.remoteAddress||'local');
      const origin=new URL(process.env.PUBLIC_ORIGIN||'http://localhost:8788').origin;
      const request=new Request(origin+'/api/indeora-chat',{method:req.method,headers,...(req.method==='POST'?{body}: {})});
      const response=await handleChat(request,process.env,pages);res.writeHead(response.status,Object.fromEntries(response.headers));res.end(await response.text());return;
    }
    const filename=path.resolve(publicRoot,'.'+decodeURIComponent(url.pathname==='/'?'/index.html':url.pathname));
    if(!filename.startsWith(publicRoot+path.sep)){res.writeHead(403);res.end();return}
    const body=await readFile(filename);res.writeHead(200,{'Content-Type':types[path.extname(filename)]||'application/octet-stream'});res.end(body);
  }catch{res.writeHead(404);res.end('Not found')}
}).listen(Number(process.env.PORT)||8788,'127.0.0.1',()=>console.log('Indeora developer adapter ready'));
