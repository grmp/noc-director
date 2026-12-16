const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const bridge=require('./decision-bridge.cjs');
const source=fs.readFileSync(__dirname+'/index.js','utf8');
const chat=[{mes:'20:35 | Day #1 <!-- new character start PRIVATE -->'},{is_user:true,mes:'We talk.'}];
const ctx={chat,chatMetadata:{},async saveMetadata(){},saveSettingsDebounced(){},characters:[{data:{description:'PRIVATE CARD',character_book:{entries:[{content:'PRIVATE LORE'}]},extensions:{noc32:{active:true}}}}],
 characterId:0,mainApi:'openai',getCurrentChatId:()=> 'chat',extensionSettings:{nocDirector33:{inspector:false}},
 generateRaw:async()=>JSON.stringify({cast:[],minutes:1,entry:'none',place:'bar',here:'Selin',visible:'glass',beat:'PRIVATE',cut:'-',producer:'PRIVATE',game:'PRIVATE',media:'PRIVATE',fans:'PRIVATE',castLog:'PRIVATE',open:'PRIVATE',others:'PRIVATE',recent:'PRIVATE'})};
let sent=[],finish;
const env={crypto:{getRandomValues:a=>a.fill(1)},performance,structuredClone,URL,AbortSignal,SillyTavern:{getContext:()=>ctx},console,fetch:(url,opt)=>{
 sent.push({url,opt});return new Promise(resolve=>finish=resolve);
}};
vm.runInNewContext(source.replace(/\}\)\(\);\s*$/,'Object.assign(globalThis,{decisionEntries,sceneState,decisionManager,decisionConnection,decisionRequest,traces,resetTraces});})();'),env);
const endpoint={value:'http://127.0.0.1:8787/v1/systemone'},model={value:'jev-latest'},key={value:'dummy-secret'},enabled={},test={},save={},clear={},status={};
const box={querySelectorAll:s=>s==='input'?[endpoint,model,key,enabled]:[test,save,clear],querySelector:s=>s==='select'?enabled:status};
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
 enabled.value='observe';enabled.onchange();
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
 const log=()=>env.decisionEntries(env.sceneState(ctx));
 const snapshot=JSON.stringify(chat);
 assert.match(log()[0].body,/Observer only · review 72%/);
 assert.match(log()[0].body,/no natural break/);
 assert.equal(JSON.stringify(chat),snapshot);
 await turn('regenerate');assert.equal(sent.length,2);
 assert.match(log()[0].body,/Reused the saved plan/);
 chat.push({mes:'Hello <!-- PRIVATE -->'},{is_user:true,mes:'Yes'});
 await turn();assert.equal(sent.length,3);assert(chat.at(-1).extra.nocDirector32.fast);
 finish({ok:true,json:async()=>({answers:{review:{type:'noul',noul:2}}})});
 await tick();assert.equal(env.traces[0].decision,'Invalid response');
 assert(!sent[2].opt.body.includes('PRIVATE'));
 assert.match(log()[0].body,/Eligible short dialogue/);
 assert.doesNotMatch(log()[0].body,/Producer note/);
 chat.push({mes:'<!-- NOC32_REPORT {"elapsedMinutes":5,"cutaway":true} -->'});
 assert.match(log()[0].body,/5 min reported[\s\S]*cutaway confirmed/);
 chat.at(-1).mes='<!-- NOC32_REPORT invalid -->';
 assert.match(log()[0].body,/invalid report/);
 assert.doesNotMatch(log()[0].body,/cutaway confirmed/);
 chat[1].mes='Edited';
 assert.equal(log().length,0);
 chat[1].mes='We talk.';
 const plan=chat[1].extra.nocDirector32;
 plan.data.protect=true;plan.declineFrom=70;
 assert.match(log()[1].body,/Decline pending · scene protected/);
 plan.data.protect=false;plan.data.naturalBreak=true;plan.event='Announcement';
 assert.match(log()[1].body,/Intervention authorized · Announcement/);
 assert.match(log()[1].body,/production cue takes priority/);
 const savedRows=structuredClone(chat);
 const idle={rows:[],fp:[],turn:12};
 for(let i=0;i<12;i++){
  idle.rows.push({is_user:true,extra:{noc33Instruction:{hash:i,mode:i?'OOC · paused':'Request failed · Fallback'}}});
  idle.fp.push(i);
 }
 assert.equal(env.decisionEntries(idle).length,10);
 assert.match(env.decisionEntries(idle)[0].title,/Turn 12/);
 assert.match(env.decisionEntries(idle)[0].body,/No game time advanced/);
 idle.rows.length=1;
 assert.match(env.decisionEntries(idle)[0].body,/Review failed/);
 assert.equal(JSON.stringify(chat),JSON.stringify(savedRows));
 const beforeOoc=sent.length;
 chat.push({is_user:true,mes:'((Keep the dialogue short.))'});
 await turn();assert.equal(sent.length,beforeOoc);assert(chat.at(-1).extra.nocDirector32);
 chat.pop();
 env.document={getElementById:()=>null};env.resetTraces();delete env.document;
 assert.equal(enabled.value,'off');
 enabled.value='observe';enabled.onchange();endpoint.oninput();assert.equal(key.value,'');assert.equal(enabled.value,'observe'); // mode persists after one valid test; requests pause until the edited connection is valid again
 // Explicit account persistence across a new manager and chat, never an automatic send.
 endpoint.value='https://api.nano-gpt.com/api/v1/decisions';model.value='typesafe/jev-latest';
 key.value='mock-account-key';key.oninput();
 assert.equal(ctx.extensionSettings.nocDecision,undefined);
 save.onclick();
 assert.equal(key.value,'');
 assert.equal(ctx.extensionSettings.nocDecision.key,'mock-account-key');
 assert(!JSON.stringify([chat,env.traces,ctx.extensionSettings.nocDirector33]).includes('mock-account-key'));
 ctx.extensionSettings=JSON.parse(JSON.stringify(ctx.extensionSettings));
 const firstChat=structuredClone(ctx.chatMetadata);
 assert.deepEqual(firstChat,{nocDecisionMode:'observe'});
 ctx.chatMetadata={};
 ctx.getCurrentChatId=()=> 'other';
 endpoint.value=model.value='';
 env.document={createElement:()=>box};
 const restore=env.decisionManager({append(){}},()=>ctx);
 restore();
 assert.equal(enabled.value,'off');
 ctx.chatMetadata=firstChat;ctx.getCurrentChatId=()=> 'chat';restore();
 assert.equal(enabled.value,'observe');
 enabled.value='active';await enabled.onchange();
 ctx.chatMetadata=JSON.parse(JSON.stringify(ctx.chatMetadata));restore();
 assert.equal(enabled.value,'active');
 enabled.value='off';await enabled.onchange();restore();
 assert.deepEqual(ctx.chatMetadata,{nocDecisionMode:'off'});
 delete env.document;
 assert.equal(endpoint.value,'https://api.nano-gpt.com/api/v1/decisions');
 assert.equal(model.value,'typesafe/jev-latest');
 assert.equal(enabled.value,'off');
 const again=test.onclick();
 assert.equal(sent.at(-1).opt.headers.Authorization,'Bearer mock-account-key');
 finish({ok:false,status:401});await again;
 assert.equal(status.textContent,'HTTP 401');
 endpoint.value='https://example.org';endpoint.oninput();
 await test.onclick();assert.equal(sent.length,4);
 clear.onclick();assert(!JSON.stringify(ctx.extensionSettings).includes('mock-account-key'));
 const origin='http://localhost:8000';
 let calls=0;
 const server=bridge(origin,async(url,opt)=>{
  calls++;assert.equal(url,'https://api.typesafe.ai/v1/systemone');
  assert.equal(opt.headers.authorization,'Bearer dummy-secret');
  assert.equal(JSON.parse(opt.body).model,'jev-latest');
  return Response.json({model:'jev-1.14.0',answers:{test:{type:'noul',noul:1}},usage:{input_tokens:25,output_tokens:4}});
 });
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 try{
  const path='http://127.0.0.1:'+server.address().port+'/v1/systemone';
  assert.equal((await fetch(path,{method:'OPTIONS',headers:{origin:'https://example.org'}})).status,403);
  const pre=await fetch(path,{method:'OPTIONS',headers:{origin}});
  assert.equal(pre.status,204);assert.equal(pre.headers.get('access-control-allow-origin'),origin);
  env.fetch=(url,opt)=>fetch(url,{...opt,headers:{...opt.headers,origin}});
  const metrics={};
  assert.equal(await env.decisionRequest(env.decisionConnection(path,'dummy-secret','jev-latest'),'test',{test:'test'},metrics),'test 100%');
  assert.equal(metrics.model,'jev-1.14.0');
  assert.equal(metrics.input,25);assert.equal(metrics.output,4);assert(metrics.reported);
  assert.equal(calls,1);
 }finally{server.close()}
 console.log('PASS. Decision settings, interceptor and loopback bridge with mocked upstream.');
}
check().catch(e=>{console.error(e);process.exitCode=1});
