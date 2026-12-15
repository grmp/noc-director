const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const source=fs.readFileSync(__dirname+'/index.js','utf8');
const chat=[{mes:'20:35 | Day #1'},{is_user:true,mes:'I arrive.'}];
const settings={inspector:true};
let calls=0,questions=0,answer,failed=false,payload;
let timing,revision;
const data={audience:{live:Array(8).fill(65),show:Array(8).fill(65),social:Array(8).fill(65)},cast:[{name:'Sam',status:'PRIVATE'}],minutes:1,entry:'none',place:'bar',here:'Sam',visible:'glass',beat:'PRIVATE',cut:'-',producer:'PRIVATE',game:'PRIVATE',media:'PRIVATE',fans:'PRIVATE',castLog:'PRIVATE',open:'PRIVATE',others:'PRIVATE',recent:'PRIVATE'};
const ctx={chat,chatMetadata:{},async saveMetadata(){},characters:[{data:{description:'PRIVATE CARD',extensions:{noc32:{active:true}}}}],characterId:0,mainApi:'openai',
 getCurrentChatId:()=> 'chat',extensionSettings:{nocDirector33:settings},generateRaw:async r=>{
  payload=JSON.parse(r.prompt);calls++;assert(!r.prompt.includes('nocRoutes'));if(failed)throw Error('offline');return JSON.stringify(payload.timingReview?revision:data);
 }};
const env={crypto:{getRandomValues:a=>a.fill(1)},performance,structuredClone,URL,AbortSignal,DOMException,SillyTavern:{getContext:()=>ctx},console,
 fetch:async(url,opt)=>{
  questions++;assert(!opt.body.includes('PRIVATE'));
  const request=JSON.parse(opt.body),previous=typeof request.state==='string';
  const exchange=previous?JSON.parse(request.state):request.state;
  if(request.questions.duration){
   assert.deepEqual(Object.keys(request.questions),['duration','rest','schedule']);
   assert(!opt.body.includes('HIDDEN'));
   assert.equal(exchange.proposal.minutes,data.minutes);
   assert.equal(exchange.proposal.transition,data.transition);
   if(timing==='offline')throw Error('offline');
   return {ok:true,json:async()=>({answers:Object.fromEntries(Object.entries(timing).map(([k,noul])=>[k,{type:'noul',noul}]))})};
  }
  if(previous){
   assert(request.questions.movement.criteria.false.includes('Background'));
   assert(request.questions.critical.instructions.includes('only to resolve references'));
  }else{
   assert.equal(exchange.priorScene.location,'bar');
   assert.equal(exchange.priorScene.present,'Sam');
   assert.equal(exchange.priorScene.visibleActivity,'glass');
   assert.equal(exchange.priorScene.clock.day,1);
   assert(Object.values(request.questions).every(q=>q.criteria.true&&q.criteria.false&&q.type==='noul'));
  }
  assert(chat.some(r=>r.is_user&&r.mes===exchange.currentPlayerAction));
  assert.equal(exchange.earlierContext.length,2);
  assert(chat.some(r=>r.is_user&&r.mes===exchange.earlierContext.at(-1).text));
  if(answer==='offline')throw Error('offline');
  if(answer==='limit')return {ok:false,status:429};
  if(answer==='timeout')throw new DOMException('timeout','TimeoutError');
  if(answer==='json')return {ok:true,json:async()=>{throw new SyntaxError('invalid')}};
  const scores=previous?{routine:.94,critical:.04,boundary:.1,movement:.04,ordinary:.93}:answer;
  return {ok:true,json:async()=>({usage:{input_tokens:100,output_tokens:20},
   answers:Object.fromEntries(Object.entries(scores).map(([k,noul])=>[k,{type:'noul',noul}]))})};
 }};
vm.runInNewContext(source.replace(/\}\)\(\);\s*$/,'Object.assign(globalThis,{config,requiredReview,compareFilter,decisionManager,decisionEntries,chatUsage,sceneState,ratingRequests,ratingKey,filterJudgments,filterDecision,previousVerdict});})();'),env);
const enabled={},mode={value:'active'},box={querySelectorAll:s=>s==='input'?[{value:'https://example.org'},{value:'jev'},{value:'test'},enabled]:[{},{},{}],querySelector:s=>s==='select'?mode:{}};
env.document={createElement:()=>box};
env.decisionManager({append(){}},()=>ctx);delete env.document;
const routine=Object.fromEntries(Object.keys(env.filterJudgments).map(key=>[key,key==='routine'?.94:.04]));
const state=()=>chat.at(-1).extra.nocDirector32;
const last=()=>chat.at(-1).extra.nocRoutes.runs.at(-1);
const usage=()=>env.chatUsage(env.sceneState(ctx));
async function run(type='normal'){
 const copy=structuredClone(chat);let aborted=false;
 await env.nocDirector32(copy,10000,()=>aborted=true,type);assert(!aborted);
 const prompt=copy.find(r=>r.mes.startsWith('[NOC32_SCENE]')).mes;
 assert(!/nocRoutes|routine|PRIVATE|Active filter/.test(prompt));
}
async function next(a=routine,mes='*I smile.*',reply='Still here. <!-- NOC32_REPORT {"elapsedMinutes":1} -->'){
 answer=a;chat.push({mes:reply},{is_user:true,mes});
 const before=calls,q=questions;
 await run();assert.equal(questions,q+Number(!!last().jev.sent)+Number(!!last().timing?.sent));assert.equal(calls-before,last().calls);
 assert.match(env.decisionEntries(env.sceneState(ctx))[0].body,/Active filter/);
}
(async()=>{
 await run();
 const before=structuredClone(chat);
 settings.interval='always';settings.inspector=false;
 mode.value='active';mode.onchange();
 assert.equal(env.config(ctx).interval,'auto');assert(env.config(ctx).inspector);
 mode.value='off';mode.onchange();
 assert.equal(env.config(ctx).interval,'always');assert(!env.config(ctx).inspector);
 assert.match(env.requiredReview(null,null,0,0,env.config(ctx)),/Every/);
 mode.value='active';mode.onchange();
 assert.equal(env.config({...ctx,getCurrentChatId:()=> 'different'}).interval,'always');
 delete settings.interval;
 const reset=()=>{chat.splice(0,chat.length,...structuredClone(before))};
 await next();assert(state().fast);assert(!('reported' in state()));assert.equal(state().clock,state().start+1);
 assert.equal(state().data.cast[0].name,'Sam');assert(last().input>0);
 const old=usage(),q=questions;await run('regenerate');assert.equal(usage(),old);assert.equal(questions,q);
 await next();assert(state().fast);
 await next();assert(!state().fast);assert.match(last().reason,/limit/);
 assert.match(usage(),/1 vs 3.*2 avoided/);
 assert.equal(calls,2);
 console.log(usage());
 const unchanged=JSON.stringify(chat);
 const comparison=await env.compareFilter(ctx,env.config(ctx),()=>{});
 assert.match(comparison,/1 vs 3.*2 avoided/);
 assert.equal(JSON.stringify(chat),unchanged);
 assert.equal(calls,2);
 assert.equal(payload.history.length,7);
 assert.match(comparison,/3.14.1 replay[\s\S]*Current replay/);
 assert.match(usage(),/provider-reported/);
 assert.equal(payload.history[0].text,'I arrive.');
 await next({...routine,commitment:.91});
 assert.equal(payload.history.length,4);
 assert(last().input<last().originalInput);
 assert.equal(payload.privateContext.card.description,'PRIVATE CARD');
 assert.equal(payload.prior.cast[0].name,'Sam');
 await next('offline');
 assert.equal(payload.history.length,10);
 assert.equal(last().input,last().originalInput);
 const guards=[
  ['manual',()=>env.ratingRequests.add(env.ratingKey(ctx)),/Manual/],
  ['quota',p=>p.checkedAt=p.clock-119,/Rating/],
  ['cast',p=>p.review=p.clock-29,/Offscreen/],
  ['cutaway',p=>p.cutSince=p.clock-89,/Cutaway/],
  ['admission',p=>p.admit=true,/Arrival/],
  ['decline',p=>p.declineFrom=74,/decline/],
  ['transition',p=>p.data.transition='skip',/Transition/],
  ['boundary',p=>p.data.naturalBreak=true,/boundary/],
  ['format',p=>p.showKey++,/changed/],

  ['history',()=>settings.history=2,/history/],
 ];
 for(const [name,change,reason] of guards){
  reset();change(state());await next();assert.equal(last().calls,1,name);assert.match(last().reason,reason);assert(!last().jev.sent,name);
  delete settings.interval;delete settings.history;
 }
 for(const reply of ['<!-- NOC32_REPORT invalid -->','<!-- NOC32_REPORT {"elapsedMinutes":6} -->','<!-- update character start PRIVATE -->']){
  reset();timing={duration:.95,rest:.98,schedule:.99};await next(routine,'Yes',reply);assert.equal(last().calls,1);assert(!last().jev.sent);
  assert.equal(!!last().timing,reply.includes('elapsedMinutes'));
 }
 reset();await next(routine,'Fine','t'.repeat(3201));assert(!last().jev.sent);assert.match(last().reason,/context limit/);
 for(const a of [{...routine,location:.88},{...routine,relationship:.55},{...routine,ooc:.99},{...routine,boundary:.9},{...routine,routine:.5},{...routine,conflict:.48}]){
  reset();await next(a,'Yes','We talk.');assert.equal(last().calls,1);assert.match(usage(),/1 added/);
 }
 for(const a of ['offline','limit','timeout','json',{}, {...routine,ooc:2}]){
  reset();await next(a,'Yes','We talk.');assert(state().fast);assert.match(last().reason,/fallback/);
  assert.match(usage(),/0 avoided/);
  reset();await next(a);assert(!state().fast);assert.match(last().reason,/fallback/);
 }
 reset();settings.interval='always';await next('offline','Yes','We talk.');
 assert(!state().fast);assert.match(last().reason,/Every turn/);delete settings.interval;
 reset();failed=true;await next({...routine,commitment:1});assert(last().error);assert.equal(last().calls,1);
 failed=false;await run('regenerate');assert.match(last().reason,/recovery/);assert.match(usage(),/2 decisions/);
 reset();
 const pass={duration:.95,rest:.92,schedule:.9};
 timing={...pass,rest:.21,schedule:.58};
 // 20:36 to 04:10 with an unsupported night challenge.
 Object.assign(data,{transition:'skip',minutes:454,nextEvent:{title:'Game',stamp:'2025-07-13T04:20'}});
 revision={...data,minutes:650,nextEvent:{title:'Game',stamp:'2025-07-13T10:30'}};
 await next({...routine,timeJump:.99},'We both sleep.','Lights out. <!-- HIDDEN -->');
 assert.equal(last().calls,2);assert.equal(state().clock,1440+446);
 assert.deepEqual(payload.timingReview.flagged,['rest','schedule']);
 assert.equal(payload.now.stamp,'2025-07-12T20:36');
 assert.equal(state().data.nextEvent.stamp,revision.nextEvent.stamp);
 assert.match(usage(),/2 vs 1.*1 added/);assert.match(usage(),/Jev · 2 requests/);
 assert.match(env.decisionEntries(env.sceneState(ctx))[0].body,/Timing check · Reconsider/);
 const counts=[calls,questions];await run('regenerate');assert.deepEqual([calls,questions],counts);
 reset();timing=pass;delete data.nextEvent;
 await next({...routine,timeJump:1},'I set my alarm for 04:10 and sleep until it rings.');
 assert.equal(state().clock,1440+250);assert.equal(last().calls,1);
 reset();data.transition='montage';data.minutes=25;timing={...pass,duration:.69};
 revision={...data,minutes:90};
 await next({...routine,timeJump:1},'Show the ninety-minute train journey.');
 assert.equal(state().data.minutes,90);assert.equal(last().calls,2);
 reset();data.transition='scene';data.minutes=20;timing='offline';
 await next({...routine,timeJump:.95},'I swim for twenty minutes.');
 assert.equal(last().calls,1);assert.equal(state().data.minutes,20);assert.match(last().timing.status,/Unavailable/);
 reset();data.minutes=1;data.nextEvent={title:'Breakfast',stamp:'2025-07-13T09:30'};timing=pass;
 state().data.naturalBreak=true;
 await next(routine,'What is on tomorrow?');assert(!last().jev.sent);assert.equal(last().timing.status,'Passed');
 chat[1].mes='changed';assert.equal(usage(),'');
 console.log('PASS. Active routing, timing checks, replanning, uncertainty, API failure, cache and accounting (mocked).');
})().catch(err=>{console.error(err);process.exitCode=1});
