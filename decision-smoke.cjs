const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const bridge=require('./decision-bridge.cjs');
const source=fs.readFileSync(__dirname+'/index.js','utf8');
const chat=[{mes:'20:35 | Day #1 <!-- new character start PRIVATE -->'},{is_user:true,mes:'We talk.'}];
const ctx={chat,characters:[{data:{description:'PRIVATE CARD',character_book:{entries:[{content:'PRIVATE LORE'}]},extensions:{noc32:{active:true}}}}],
 characterId:0,mainApi:'openai',getCurrentChatId:()=> 'chat',extensionSettings:{nocDirector33:{inspector:true}},
 generateRaw:async()=>JSON.stringify({cast:[],minutes:1,entry:'none',place:'bar',here:'Selin',visible:'glass',beat:'PRIVATE',cut:'-',producer:'PRIVATE',game:'PRIVATE',media:'PRIVATE',fans:'PRIVATE',castLog:'PRIVATE',open:'PRIVATE',others:'PRIVATE',recent:'PRIVATE'})};
let sent=[],finish;
const env={crypto:{getRandomValues:a=>a.fill(1)},performance,structuredClone,URL,AbortSignal,SillyTavern:{getContext:()=>ctx},console,fetch:(url,opt)=>{
 sent.push({url,opt});return new Promise(resolve=>finish=resolve);
}};
vm.runInNewContext(source.replace(/\}\)\(\);\s*$/,'Object.assign(globalThis,{decisionManager,decisionConnection,decisionRequest,traces,resetTraces});})();'),env);
const endpoint={value:'http://127.0.0.1:8787/v1/systemone'},model={value:'jev-latest'},key={value:'dummy-secret'},enabled={},test={},clear={},status={};
const box={querySelectorAll:s=>s==='input'?[endpoint,model,key,enabled]:[test,clear],querySelector:()=>status};
env.document={createElement:()=>box,getElementById:()=>null};
env.decisionManager({append(){}},()=>ctx);
delete env.document;
const tick=()=>new Promise(resolve=>setImmediate(resolve));
async function turn(type='normal'){
 const copy=structuredClone(chat);
 let aborted=false;
 await env.nocDirector32(copy,10000,()=>aborted=true,type);
 assert(!aborted);
 assert(!JSON.stringify([copy,ctx,env.traces]).includes('dummy-secret'));
 return copy;
}
async function check(){
 for(const url of ['http://example.org','https://user:pass@example.org','https://example.org/?key=x','bad'])
  assert.equal(env.decisionConnection(url,'x','m'),null);
 const probe=test.onclick();
 assert(!sent[0].opt.body.includes('We talk'));
 finish({ok:true,json:async()=>({answers:{test:{type:'noul',noul:1}}})});
 await probe;assert.equal(status.textContent,'test 100%');
 const original=structuredClone(chat);
 const baseline=await turn();
 assert.equal(sent.length,1);
 chat.splice(0,chat.length,...original);
 enabled.checked=true;enabled.onchange();
 const observed=await turn();
 assert.equal(sent.length,2);
 assert.equal(env.traces[0].decision,'Pending');
 assert(chat[1].extra.nocDirector32);
 assert.equal(observed.find(x=>x.is_system).mes,baseline.find(x=>x.is_system).mes);
 const {opt,url}=sent[1],payload=JSON.parse(opt.body);
 assert.equal(url,endpoint.value);assert.equal(opt.headers.Authorization,'Bearer dummy-secret');
 assert.equal(opt.redirect,'error');assert.equal(payload.model,model.value);
 assert(!/PRIVATE|dummy-secret/.test(opt.body));
 assert.deepEqual(Object.keys(payload.questions),['review','protect','naturalBreak','changed']);
 finish({ok:true,json:async()=>({answers:Object.fromEntries(Object.keys(payload.questions).map(k=>[k,{type:'noul',noul:0.72}]))})});
 await tick();assert.match(env.traces[0].decision,/changed 72%/);
 await turn('regenerate');assert.equal(sent.length,2);
 chat.push({mes:'Hello <!-- PRIVATE -->'},{is_user:true,mes:'Yes'});
 await turn();assert.equal(sent.length,3);assert(chat.at(-1).extra.nocDirector32.fast);
 finish({ok:true,json:async()=>({answers:{review:{type:'noul',noul:2}}})});
 await tick();assert.equal(env.traces[0].decision,'Invalid response');
 assert(!sent[2].opt.body.includes('PRIVATE'));
 env.document={getElementById:()=>null};env.resetTraces();delete env.document;
 assert.equal(enabled.checked,false);
 enabled.checked=true;enabled.onchange();endpoint.oninput();assert.equal(key.value,'');assert.equal(enabled.checked,false);
 const origin='http://localhost:8000';
 let calls=0;
 const server=bridge(origin,async(url,opt)=>{
  calls++;assert.equal(url,'https://api.typesafe.ai/v1/systemone');
  assert.equal(opt.headers.authorization,'Bearer dummy-secret');
  assert.equal(JSON.parse(opt.body).model,'jev-latest');
  return Response.json({answers:{test:{type:'noul',noul:1}}});
 });
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 try{
  const path='http://127.0.0.1:'+server.address().port+'/v1/systemone';
  assert.equal((await fetch(path,{method:'OPTIONS',headers:{origin:'https://example.org'}})).status,403);
  const pre=await fetch(path,{method:'OPTIONS',headers:{origin}});
  assert.equal(pre.status,204);assert.equal(pre.headers.get('access-control-allow-origin'),origin);
  env.fetch=(url,opt)=>fetch(url,{...opt,headers:{...opt.headers,origin}});
  assert.equal(await env.decisionRequest(env.decisionConnection(path,'dummy-secret',model.value),'test',{test:'test'}),'test 100%');
  assert.equal(calls,1);
 }finally{server.close()}
 console.log('PASS. Decision settings, interceptor and loopback bridge with mocked upstream.');
}
check().catch(e=>{console.error(e);process.exitCode=1});
