const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const source=fs.readFileSync(__dirname+'/index.js','utf8');
const chat=[{mes:'20:35 | Day #1'},{is_user:true,mes:'I arrive.'}];
const settings={inspector:true};
let calls=0,questions=0,answer,failed=false,payload;
const decisionBodies=[];
let timing,revision,checked;
const data={audience:{live:Array(8).fill(65),show:Array(8).fill(65),social:Array(8).fill(65)},cast:[{name:'Sam',status:'PRIVATE'}],minutes:1,entry:'none',place:'bar',here:'Sam',visible:'glass',beat:'PRIVATE',cut:'-',producer:'PRIVATE',game:'PRIVATE',media:'PRIVATE',fans:'PRIVATE',castLog:'PRIVATE',open:'PRIVATE',others:'PRIVATE',recent:'PRIVATE'};
const ctx={chat,chatMetadata:{},async saveMetadata(){},characters:[{data:{description:'PRIVATE CARD',extensions:{noc32:{active:true}}}}],characterId:0,mainApi:'openai',
 getCurrentChatId:()=> 'chat',extensionSettings:{nocDirector33:settings},generateRaw:async r=>{
  payload=JSON.parse(r.prompt);calls++;assert(!r.prompt.includes('nocRoutes'));if(failed)throw Error('offline');return JSON.stringify(payload.timingReview?revision:data);
 }};
const env={crypto:{getRandomValues:a=>a.fill(1)},performance,structuredClone,URL,AbortSignal,DOMException,SillyTavern:{getContext:()=>ctx},console,
 fetch:async(url,opt)=>{
  questions++;decisionBodies.push(opt.body);assert(!opt.body.includes('PRIVATE'));
  const request=JSON.parse(opt.body),previous=typeof request.state==='string';
  assert.equal(request.model,'jev','routing, timing and comparison keep the standard model');
  const exchange=previous?JSON.parse(request.state):request.state;
  if(request.questions.duration){
   checked=exchange;
   assert.deepEqual(Object.keys(request.questions),['clockCorrection','elapsedTime','eventContinuity','instructionCompliance','duration','rest','schedule']);
   assert(!opt.body.includes('HIDDEN'));
   assert.equal(exchange.proposal.minutes,data.minutes);
   assert.equal(exchange.proposal.transition,exchange.proposal.clarify?'pause':data.transition);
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
vm.runInNewContext(source.replace(/\}\)\(\);\s*$/,'Object.assign(globalThis,{config,requiredReview,compareFilter,decisionManager,decisionEntries,chatUsage,sceneState,ratingRequests,directionRequests,ratingKey,filterJudgments,filterDecision,previousVerdict});})();'),env);
const enabled={},mode={value:'active'},audienceStandard={checked:false},audienceModel={value:'audience-jev'},
 box={querySelectorAll:s=>s==='input'?[{value:'https://example.org'},{value:'jev'},{value:'test'},audienceStandard,audienceModel]:[{},{},{}],querySelector:s=>s==='select'?mode:{}};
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
 assert(env.config(ctx).decisionActive&&env.config(ctx).liveAudience);
 assert.equal(env.config(ctx).interval,'auto');assert(env.config(ctx).inspector);
 mode.value='off';mode.onchange();
 assert.equal(env.config(ctx).interval,'always');assert(!env.config(ctx).inspector);
 assert.match(env.requiredReview(null,null,0,0,env.config(ctx)),/Every/);
 mode.value='active';mode.onchange();
 assert.equal(env.config({...ctx,getCurrentChatId:()=> 'different'}).interval,'always');
 delete settings.interval;
 const reset=()=>{chat.splice(0,chat.length,...structuredClone(before))};
 await next();assert(state().fast);assert(!('reported' in state()));assert.equal(state().clock,state().start+1);
 assert.equal(state().mood,1,'short turns inherit the saved mood');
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
 reset();state().checkedAt=state().clock-119;await next();
 assert(last().jev.sent,'Live ratings do not require a scheduled Director check');
 const guards=[
  ['manual',()=>env.ratingRequests.add(env.ratingKey(ctx)),/Manual/],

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
 const pass={clockCorrection:.95,elapsedTime:.91,eventContinuity:.96,instructionCompliance:.9,duration:.95,rest:.92,schedule:.9};
 timing={...pass,rest:.21,schedule:.58};
 // 20:36 to 04:10 with an unsupported night challenge.
 Object.assign(data,{transition:'skip',minutes:454,nextEvent:{title:'Game',stamp:'2025-07-13T04:20'}});
 revision={...data,minutes:650,nextEvent:{title:'Game',stamp:'2025-07-13T10:30'}};
 await next({...routine,timeJump:.99},'We both sleep.','Lights out. <!-- HIDDEN -->');
 assert.equal(last().calls,2);assert.equal(state().clock,1440+446);
 assert.deepEqual(payload.timingReview.flagged,['rest','schedule']);
 assert.equal(payload.now.stamp,'2025-07-12T20:36');
 assert.equal(state().data.nextEvent.stamp,revision.nextEvent.stamp);
 assert.match(usage(),/2 vs 1.*1 added/);assert.match(usage(),/Decision model · 2 requests/);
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
 // Clock repair must reach Director even when the ordinary routing score would allow reuse.
 const repair=(time,only=true,dayOffset=0)=>({time,only,dayOffset});
 const clock=()=>env.sceneState(ctx).s;
 const log=()=>env.decisionEntries(env.sceneState(ctx))[0].body;
 const morning=()=>{
  reset();timing=pass;
  const prior=state(),base=2*1440+313;
  Object.assign(prior,{start:base-1,clock:base,review:base-17,checkedAt:base-106,cutSince:base-52,
   used:[1],cancelled:[2],declineFrom:73});
  prior.data.nextEvent={title:'Relay',stamp:'2025-07-14T05:28',at:base+15,since:base-5,basis:'relative',approximate:false};
  Object.assign(data,{minutes:0,transition:'scene',clockCorrection:repair('10:00'),nextEvent:null});
 };
 morning();
 const previous=structuredClone(state());
 Object.assign(data,{entry:'cancel',naturalBreak:true,majorResolution:true,intervention:'New game'});
 env.ratingRequests.add(env.ratingKey(ctx));
 await next(routine,'(OOC: Correct time. It is more like 10:00)','Still here.');
 assert(!last().jev.sent);assert.equal(last().calls,1);
 assert.equal(checked.proposal.correctedStart.day,3);assert.equal(checked.proposal.nextEvent.when,'2025-07-14T10:15');
 assert.equal(state().clock,3480);assert.equal(state().start,3480);
 assert.equal(state().clock-state().checkedAt,106);assert.equal(state().clock-state().review,17);
 assert.equal(state().clock-state().cutSince,52);assert.equal(state().data.nextEvent.at-state().data.nextEvent.since,20);
 assert.equal(state().declineFrom,73);assert(!state().event&&!state().admit);
 assert.equal(state().mood,previous.mood,'clock-only corrections preserve mood');
 assert.deepEqual(state().cancelled,[2]);assert.deepEqual(state().used,[1]);
 assert(env.ratingRequests.delete(env.ratingKey(ctx)));assert.deepEqual(chat[1].extra.nocDirector32,previous);
 assert.match(log(),/Day 2 .*05:13 → Day 3 .*10:00/);assert.match(log(),/relative .*05:28 → .*10:15/);
 const ack='<!-- NOC32_REPORT {"elapsedMinutes":0} -->';
 assert(chat.at(-1).extra.noc33Instruction.text.includes('No visible text, Markdown fences or NPC reports.\n'+ack));
 chat.push({mes:ack});
 assert.equal(clock().clock,3480);assert.equal(clock().reported,0);
 chat.pop();
 const savedCounts=[calls,questions];
 chat.push({mes:'OK <!-- NOC32_REPORT {"elapsedMinutes":287,"cutaway":true} -->'});
 chat.splice(0,chat.length,...JSON.parse(JSON.stringify(chat)));
 await run('continue');assert.equal(clock().clock,3480);assert.equal(clock().cutSince,3428);
 await run('swipe');await run('regenerate');assert.deepEqual([calls,questions],savedCounts);
 Object.assign(data,{entry:'none',naturalBreak:false,majorResolution:false,intervention:'-'});
 morning();delete data.clockCorrection;
 revision={...data,minutes:2,clockCorrection:repair('10:00',false)};
 await next(routine,'x'.repeat(2700)+' (OOC: Correct time. It is more like 10:00) '+'y'.repeat(2700),'Still here.');
 assert.match(checked.currentPlayerAction,/10:00/);assert.match(payload.history.at(-1).text,/10:00/);
 assert.equal(last().calls,2);assert.equal(state().clock,3482);assert.equal(state().data.nextEvent.at-state().clock,13);
 assert.equal(state().clock-state().checkedAt,108);assert.equal(state().clock-state().cutSince,54);
 assert.match(chat.at(-1).extra.noc33Instruction.text,/NOC32_REPORT {"elapsedMinutes":N}[\s\S]*## Turn cues[\s\S]*Start at .*T10:00/);
 chat.push({mes:'OK <!-- NOC32_REPORT {"elapsedMinutes":0} -->'});assert.equal(clock().clock,3480);
 chat.at(-1).mes='OK <!-- NOC32_REPORT {"elapsedMinutes":289} -->';assert.equal(clock().clock,3482);
 chat.at(-1).mes='OK <!-- NOC32_REPORT {"elapsedMinutes":4} -->';assert.equal(clock().clock,3484);
 morning();timing={...pass,clockCorrection:.69};revision={...data};delete data.clockCorrection;data.transition='pause';
 await next(routine,'((It should be around ten by now.))','Still here.');
 assert.equal(state().clock,3480);assert.equal(last().calls,2);assert.equal(checked.proposal.transition,'pause');
 morning();timing='offline';
 await next(routine,'[OOC: Stelle die Uhr auf 10:00]','Still here.');
 assert.equal(state().clock,3480);assert.match(last().timing.status,/Unavailable/);
 morning();delete data.clockCorrection;data.transition='pause';
 await next(routine,'(OOC: What time is it?)','Still here.');
 assert(!state());assert.equal(last().calls,1);assert(last().timing.sent);assert.equal(clock().clock,3193);
 morning();revision={...data};
 await next(routine,'(OOC: Set the clock to 10:00 or 11:00)','Still here.');
 assert(!state());assert.equal(clock().clock,3193);assert.match(log(),/clarification/);
 morning();data.clockCorrection=repair('10:00',true,1);revision={...data};
 await next(routine,'(OOC: Set the clock to 10:00)','Still here.');
 assert(!state());assert.equal(clock().clock,3193);assert.match(log(),/clarification/);
 for(const [from,target,offset,day] of [[1440+840,'16:00',0,2],[1440+1380,'02:00',1,2],
  [1440+1380,'08:00',1,3],[2880+480,'05:00',0,2],[2880+359,'06:00',0,3],
  [2880+360,'05:59',0,2],[1440+1439,'00:00',1,2]]){
  morning();state().clock=from;delete state().data.nextEvent;
  data.clockCorrection=repair(target,true,offset);
  await next(routine,'(OOC: Set the clock to '+(offset?'tomorrow ':'')+target+')','Still here.');
  assert.equal(checked.proposal.end.day,day);assert.equal(checked.proposal.end.stamp.slice(-5),target);
  assert.equal(state().clock,state().start);
 }
 morning();Object.assign(state().data.nextEvent,{stamp:'2025-07-14T14:00',at:3720,basis:'absolute',approximate:true});
 await next(routine,'(OOC: Correct time to 10:00)','Still here.');assert.equal(state().data.nextEvent.at,3720);
 morning();state().data.nextEvent.basis='absolute';
 await next(routine,'(OOC: Correct time to 10:00)','Still here.');assert.equal(state().data.nextEvent.stamp,null);
 morning();data.clockCorrection=repair('25:10');
 await next(routine,'(OOC: What about 25:10?)','Still here.');
 assert(!state());assert.equal(clock().clock,3193);assert.match(log(),/clarification/);
 morning();delete state().data.nextEvent.basis;data.priorEventBasis='relative';
 await next(routine,'(OOC: Correct time to 10:00)','Still here.');assert.equal(state().data.nextEvent.at,3495);
 morning();state().data.nextEvent={title:'Game',stamp:null};
 await next(routine,'(OOC: Correct time to 10:00)','Still here.');assert.equal(state().data.nextEvent.stamp,null);
 morning();delete data.priorEventBasis;timing={...pass,elapsedTime:.5,instructionCompliance:.6,eventContinuity:.65};
 revision={...data};await next(routine,'(OOC: Correct time to 10:00)','Still here.');
 assert.deepEqual(payload.timingReview.flagged,['elapsedTime','eventContinuity','instructionCompliance']);
 assert.equal(last().calls,2);assert.equal(state().clock,3480);
 for(const [text,transition] of [['(OOC: What are the rules?)','pause'],['[OOC: Use shorter sentences.] I smile.','scene'],['((Sam was in the kitchen.))','scene']]){
  morning();delete data.clockCorrection;data.transition=transition;
  data.nextEvent={title:'Relay',stamp:'2025-07-14T05:30'};
  const q=questions;
  await next(routine,text,'Still here.');
  assert.equal(questions,q);assert.equal(last().calls,1);assert(!last().timing&&!last().jev.sent);
 }
 morning();delete data.clockCorrection;data.transition='pause';data.timeRelated=true;
 await next(routine,'(OOC: Quelle heure est-il ?)','Still here.');
 assert(last().timing.sent);delete data.timeRelated;
 const correctionCalls=questions;
 mode.value='off';mode.onchange();
 morning();
 chat.push({mes:'Here.'},{is_user:true,mes:'(OOC: Correct time to 10:00)'});
 await run();assert.equal(questions,correctionCalls);assert.equal(state().clock,3480);
 chat.push({mes:'Confirmed.'},{is_user:true,mes:'I walk outside.'});
 delete data.clockCorrection;data.minutes=2;data.nextEvent={title:'Relay',stamp:'2025-07-14T10:15'};
 await run();assert.equal(payload.previousClockCorrection.to.stamp,'2025-07-14T10:00');
 assert.equal(state().clock,3482);assert(!state().correction);assert.equal(state().data.nextEvent.basis,'relative');
 // A queued direction deterministically bypasses Active routing and short-turn reuse.
 reset();mode.value='active';await mode.onchange();
 Object.assign(data,{transition:'scene',minutes:1,clockCorrection:null,nextEvent:null,timeRelated:false,
  entry:'none',naturalBreak:false,protect:false,majorResolution:false,intervention:'-'});
 const raw='RAW ACTIVE DIRECTION',generated='Slow the pacing for one turn without deciding any reaction.';
 data.narratorInstruction=generated;
 const directionKey=env.ratingKey(ctx);env.directionRequests.set(directionKey,raw);
 const directorCalls=calls,decisionCalls=questions,decisionPayloads=decisionBodies.length;
 await next(routine,'"Yes"','Still here.');
 assert.equal(calls,directorCalls+1);assert.equal(questions,decisionCalls);
 assert.equal(decisionBodies.length,decisionPayloads);assert.equal(last().reason,'Player direction queued');
 assert.equal(last().calls,1);assert(!last().jev.sent);assert.equal(state().fast,false);
 assert.equal(payload.playerDirection,raw);assert(!JSON.stringify(last()).includes(raw));
 assert(!decisionBodies.some(body=>body.includes(raw)));
 assert.equal(state().data.narratorInstruction,generated);assert(!env.directionRequests.has(directionKey));
 const directedPrompt=chat.at(-1).extra.noc33Instruction.text;
 assert.match(directedPrompt,/## Player-approved direction/);assert(directedPrompt.includes(generated));
 assert(!directedPrompt.includes(raw));assert(!JSON.stringify(chat).includes(raw));
 data.narratorInstruction='-';
 chat[1].mes='changed';assert.equal(usage(),'');
 console.log('PASS. Active routing, clock repairs, day boundaries, event timing, replanning, API failure, cache and accounting (mocked).');
})().catch(err=>{console.error(err);process.exitCode=1});
