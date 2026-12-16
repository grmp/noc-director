// Local browser adapter for TypeSafe System One. No stored secrets or request logs.
const http=require('node:http');
function bridge(origin,send=fetch){
 return http.createServer(async(req,res)=>{
  const finish=status=>{res.writeHead(status);res.end()};
  if(req.headers.origin!==origin||req.url!=='/v1/systemone')return finish(403);
  res.setHeader('Access-Control-Allow-Origin',origin);
  res.setHeader('Access-Control-Allow-Headers','Authorization, Content-Type');
  res.setHeader('Access-Control-Allow-Methods','POST');
  res.setHeader('Cache-Control','no-store');
  if(req.method==='OPTIONS')return finish(204);
  const authorization=req.headers.authorization;
  if(req.method!=='POST'||!authorization?.startsWith('Bearer ')||req.headers['content-type']!=='application/json')return finish(400);
  try{
   const chunks=[];
   let size=0;
   for await(const chunk of req){
    if((size+=chunk.length)>65536)return finish(413);
    chunks.push(chunk);
   }
   const reply=await send('https://api.typesafe.ai/v1/systemone',{
    method:'POST',headers:{authorization,'Content-Type':'application/json'},body:Buffer.concat(chunks),
    signal:AbortSignal.timeout(13000),redirect:'error'
   });
   if(!reply.ok)return finish(reply.status);
   const {answers,usage,model}=await reply.json();
   res.setHeader('Content-Type','application/json');
   res.end(JSON.stringify({answers,usage,model}));
  }catch{finish(502)}
 });
}
module.exports=bridge;
if(require.main===module){
 const url=new URL(process.argv[2]||'http://127.0.0.1:8000');
 if(!['http:','https:'].includes(url.protocol))throw Error('Expected SillyTavern HTTP(S) origin');
 bridge(url.origin).listen(8787,'127.0.0.1',()=>console.log('Decision bridge on 127.0.0.1:8787 for',url.origin));
}
