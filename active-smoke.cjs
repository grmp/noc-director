const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const release=require('./manifest.json').version;
const source=fs.readFileSync(__dirname+'/index.js','utf8');
const chat=[{mes:'20:35 | Day #1'},{is_user:true,mes:'I arrive.'}];
const settings={inspector:true};
let calls=0,questions=0,answer,failed=false,payload;
const decisionBodies=[];
let timing,revision,checked,replanFromBaseline=false;
const timingKeys=['clockCorrection','elapsedTime','eventContinuity','instructionCompliance','duration','rest','schedule'];
const data={audience:{live:Array(8).fill(65),show:Array(8).fill(65),social:Array(8).fill(65)},cast:[{name:'Sam',status:'World status'}],minutes:1,entry:'none',place:'bar',here:'Sam',visible:'glass',beat:'PRIVATE',cut:'-',producer:'PRIVATE',game:'World game',media:'PRIVATE',fans:'PRIVATE',castLog:'World castLog',open:'World open',others:'World others',recent:'World recent'};
const ctx={chat,chatMetadata:{},async saveMetadata(){},characters:[{data:{description:'PRIVATE CARD',extensions:{noc32:{active:true}}}}],characterId:0,mainApi:'openai',
 getCurrentChatId:()=> 'chat',extensionSettings:{nocDirector33:settings},generateRaw:async r=>{
  assert.equal(env.sceneState(ctx).simulation,'running');payload=JSON.parse(r.prompt);calls++;assert(!r.prompt.includes('nocRoutes'));if(failed)throw Error('offline');
  if(payload.timingReview&&replanFromBaseline)return JSON.stringify({...revision,cast:payload.previousValidatedPlan.cast,place:payload.previousValidatedPlan.place,producer:payload.previousValidatedPlan.producer});
  return JSON.stringify(payload.timingReview?revision:data);
 }};
const env={crypto:{getRandomValues:a=>a.fill(1)},performance,structuredClone,URL,AbortSignal,DOMException,SillyTavern:{getContext:()=>ctx},console,
 fetch:async(url,opt)=>{
  questions++;decisionBodies.push(opt.body);assert(!opt.body.includes('PRIVATE'));
  const request=JSON.parse(opt.body),previous=typeof request.state==='string';
  assert.equal(request.model,'jev','routing, timing and comparison keep the standard model');
  const exchange=previous?JSON.parse(request.state):request.state;
  if(timingKeys.some(key=>request.questions[key])){
   checked=exchange;
   const keys=Object.keys(request.questions);
   assert(keys.length&&keys.every(key=>timingKeys.includes(key)));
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
vm.runInNewContext(source.replace(/\}\)\(\);\s*$/,'Object.assign(globalThis,{config,requiredReview,decisionManager,decisionEntries,chatUsage,sceneState,ratingRequests,directionRequests,ratingKey,filterJudgments,filterDecision,timingReviewSpec,reportMismatchNeedsReview,actionCues,timingVersion,routesFor,routeUsage,timingDetails});})();'),env);
const enabled={},mode={value:'active'},audienceStandard={checked:false},audienceModel={value:'audience-jev'},
 box={querySelectorAll:s=>s==='input'?[{value:'https://example.org'},{value:'jev'},{value:'test'},audienceStandard,audienceModel]:[{},{},{}],querySelector:s=>s==='select'?mode:{}};
env.document={createElement:()=>box};
env.decisionManager({append(){}},()=>ctx);delete env.document;
const routine=Object.fromEntries(Object.keys(env.filterJudgments).map(key=>[key,key==='routine'?.94:.04]));
const state=()=>chat.at(-1).extra.nocDirector32;
const last=()=>chat.at(-1).extra.nocRoutes.runs.at(-1);
const usage=()=>env.chatUsage(env.sceneState(ctx));
const makeTimingData=(patch={})=>({transition:'scene',minutes:1,timeRelated:false,nextEvent:null,entry:'none',intervention:'-',cut:'-',...patch});
{
 const ordinary=makeTimingData({minutes:20});
 assert.equal(env.timingReviewSpec('*I smile.*',ordinary,{}),null);
 assert.equal(env.timingReviewSpec('*I smile.*',makeTimingData({minutes:0}),{}),null);
 assert.equal(env.timingReviewSpec('We can meet tomorrow.',makeTimingData(),{}),null);
 assert(env.timingReviewSpec('(OOC: We can meet tomorrow.)',makeTimingData({transition:'pause',minutes:0}),{}));
 const oldEvent={title:'Old title',stamp:null,basis:null,approximate:false};
 assert.equal(env.timingReviewSpec('*I smile.*',makeTimingData({nextEvent:{title:'New title',stamp:null,basis:null,approximate:false}}),{previous:{nextEvent:oldEvent}}),null);
 assert.equal(env.timingReviewSpec('*I smile.*',makeTimingData({nextEvent:{title:'Old title',stamp:null,basis:null,approximate:true}}),{previous:{nextEvent:oldEvent}}),null);
 const changed=env.timingReviewSpec('*I smile.*',makeTimingData({nextEvent:{title:'Old title',stamp:'2025-07-13T10:00',basis:'absolute'}}),{previous:{nextEvent:{title:'Old title',stamp:'2025-07-13T09:00',basis:'absolute'}}});
 assert.deepEqual({...changed.criteria},{eventContinuity:.7,schedule:.7});
 const removed=env.timingReviewSpec('*I smile.*',makeTimingData({nextEvent:null}),{previous:{nextEvent:oldEvent}});
 assert.deepEqual({...removed.criteria},{eventContinuity:.7,schedule:.7});
 for(const text of ['Skip 20 min.','Springe 20 Min.']){
  const abbreviated=env.timingReviewSpec(text,makeTimingData({transition:'skip',minutes:20}),{});
  assert.equal(abbreviated.criteria.duration,.7,text);
 }
 const vague=env.timingReviewSpec('I sleep for a while.',makeTimingData({transition:'skip',minutes:20}),{});
 assert.equal(vague.criteria.duration,.3);assert.equal(vague.criteria.rest,.3);
 const explicit=env.timingReviewSpec('I swim for twenty minutes.',makeTimingData({minutes:20}),{});
 assert.equal(explicit.criteria.duration,.7);assert.equal(explicit.criteria.clockCorrection,undefined);
 const jump=env.timingReviewSpec('We both sleep.',makeTimingData({transition:'skip',minutes:454}),{});
 assert.equal(jump.criteria.duration,.3);assert.equal(jump.criteria.rest,.3);assert.equal(jump.criteria.schedule,.3);assert.equal(jump.criteria.instructionCompliance,.7);
 const bindingJump=env.timingReviewSpec('We both sleep.',makeTimingData({transition:'skip',minutes:454,nextEvent:{title:'Game',stamp:'2025-07-13T04:20',basis:'absolute'}}),{});
 assert.equal(bindingJump.criteria.schedule,.7);
 const correction=env.timingReviewSpec('(OOC: Set the clock to 10:00)',makeTimingData({transition:'pause',minutes:0}),{});
 assert.deepEqual({...correction.criteria},{clockCorrection:.7,instructionCompliance:.7,elapsedTime:.7,eventContinuity:.7});
 const indirect=env.timingReviewSpec('((It should be around ten by now.))',makeTimingData({transition:'pause',minutes:0}),{});
 assert.deepEqual(Object.keys(indirect.criteria).sort(),['clockCorrection','instructionCompliance']);
 assert.equal(env.timingReviewSpec('(OOC: What are the rules?)',makeTimingData({transition:'pause',minutes:0,nextEvent:{title:'Relay',stamp:'2025-07-14T05:30',basis:'absolute'}}),{previous:{nextEvent:{title:'Relay',stamp:'2025-07-14T05:28',basis:'relative'}}}),null);
 const plan={start:100,clock:101};
 const report=(minutes,transition='scene')=>({reported:minutes,clock:100+minutes,data:{transition},correction:null});
 assert.equal(env.reportMismatchNeedsReview(report(1),plan),false);
 assert.equal(env.reportMismatchNeedsReview(report(2),plan),false);
 assert.equal(env.reportMismatchNeedsReview(report(4),plan),false);
 assert.equal(env.reportMismatchNeedsReview(report(5),plan),true);
 assert.equal(env.reportMismatchNeedsReview(report(6),plan),true);
 assert.equal(env.reportMismatchNeedsReview(report(0),plan),false);
 assert.equal(env.reportMismatchNeedsReview(report(0),{start:100,clock:220}),false);
 assert.equal(env.reportMismatchNeedsReview(report(6,'skip'),plan),true);
 assert.equal(env.reportMismatchNeedsReview({...report(2),invalidReport:true},plan),true);
 const prior={data:{cast:[],transition:'scene',naturalBreak:false,protect:false},showKey:1,reported:2,clock:102,start:100,review:102,checkedAt:102,cutSince:102,skips:0,admit:false,event:null,declineFrom:null};
 assert.equal(env.requiredReview(prior,plan,102,102,{interval:'auto',skip:2,history:10,npcs:30,liveAudience:true},false,false,false,true,{key:1},[{mes:'reply'},{is_user:true,mes:'"Yes"'}]),'');
}
{
 const legacy={version:7,skip:false,baseline:true,calls:1,input:100,output:50,answer:'Legacy',reason:'Legacy route',jev:{sent:true,input:10,output:5,ms:2},timing:{sent:true,status:'Passed',answer:'Legacy timing',ms:3,input:20,output:6}};
 const user={extra:{nocRoutes:{hash:'legacy',runs:[legacy]}}};
 assert.equal(env.routesFor(user,'legacy').length,1);
 assert.equal(env.timingDetails(legacy.timing),'legacy timing');
 assert.match(env.routeUsage([legacy]),/Decision model · 2 requests/);
 const legacyLog=env.decisionEntries({rows:[{is_user:true,mes:'old',extra:user.extra}],fp:['legacy'],turn:1})[0].body;
 assert.match(legacyLog,/legacy timing/);assert(!legacyLog.includes('undefined'));
 const current={...legacy,timing:{...legacy.timing,version:8,trigger:'Test',thresholds:{duration:.3}}};
 user.extra.nocRoutes.runs.push(current);
 assert.equal(env.routesFor(user,'legacy').length,2);
 assert.equal(env.routesFor(user,'legacy')[0],legacy);
 assert.match(env.timingDetails(current.timing),/timing v8 · Test · duration < 30%/);
 const totals=()=>env.chatUsage({rows:[{...user,is_user:true}],fp:['legacy']});
 // Untagged pre-3.26 runs are listed separately, never mixed into tagged totals.
 assert.match(totals(),/^Untagged legacy \(pre-3\.26\) · 2 decisions\n/);
 assert(!totals().includes('Entire chat'));
 const combined={...current,release,baseline:false,calls:2,replan:{source:'decision+local'},
  timing:{...current.timing,trigger:'Time jump, Sleep context',flagged:['rest']}};
 user.extra.nocRoutes.runs.push(combined);
 let summary=totals();
 assert(summary.includes('Active filter · Entire chat · Director '+release+' · 1 decision'));
 assert.match(summary,/2 vs 0.*2 added/);
 assert.match(summary,/Added calls · Decision routing 1 · Timing \+ local clock 1/);
 assert.match(summary,/Time jump 1 · Sleep context 1/);
 assert.match(summary,/Flagged criteria .*rest 1/);
 assert.match(summary,/Untagged legacy \(pre-3\.26\) · 2 decisions/);
 // A tagged run from an older release keeps its own section beside the current one.
 user.extra.nocRoutes.runs.push({...current,release:'3.26.0'});
 summary=totals();
 assert(summary.includes('Active filter · Entire chat · 2 decisions'));
 const latest=summary.split('Director '+release+' · 1 decision')[1];
 assert.match(latest,/2 vs 0.*2 added/);
 assert.match(latest,/Added calls · Decision routing 1 · Timing \+ local clock 1/);
 const other=env.routeUsage([{...legacy,calls:2},{...legacy,calls:2,replan:{source:'local'}},
  {...legacy,baseline:false,jev:{},answer:'No routing request · deterministic review'},
  {...legacy,baseline:false,fallback:true},{...legacy,calls:1,replan:{source:'decision'}}]);
 assert.match(other,/4 added/);
 assert.match(other,/Unknown replan 1 · Local clock 1 · Mandatory review 1 · API fallback 1/);
 assert(!other.includes('Decision timing'));
}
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
 const simulation=()=>env.sceneState(ctx).simulation;
 assert.equal(simulation(),'completed');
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
 assert.equal(simulation(),'skipped');
 assert.equal(state().tension,2,'short turns inherit the saved mood');
 assert.equal(state().data.cast[0].name,'Sam');assert(last().input>0);
 const old=usage(),q=questions;await run('regenerate');assert.equal(usage(),old);assert.equal(questions,q);
 assert.equal(simulation(),'skipped');
 await next();assert(state().fast);
 await next();assert(!state().fast);assert.match(last().reason,/limit/);
 await run('regenerate');
 chat.push({mes:'Still here. <!-- NOC32_REPORT {"elapsedMinutes":1} -->'});
 assert.equal(simulation(),'completed');
 chat.pop();
 assert.match(usage(),/1 vs 3.*2 avoided/);
 assert.equal(calls,2);
 console.log(usage());
 assert.equal(payload.history.length,7);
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
  ['chaos',p=>p.tension=5,/pressure/],
  ['aggressive',p=>{p.tension=4;p.skips=1},/pressure/],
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
 reset();Object.assign(state(),{declineFrom:74,responded:false,admit:false,event:null});
 state().data.protect=true;state().data.naturalBreak=false;
 await next();
 assert.equal(last().calls,0);assert(state().fast);assert(last().skip);assert(last().jev.sent);
 assert.match(last().reason,/Routine minute/);
 assert.equal(state().declineFrom,74);assert.equal(state().responded,false);assert.equal(state().data.protect,true);assert.equal(state().skips,1);
 await next();assert.equal(last().calls,1);assert(!state().fast);assert.match(last().reason,/pressure/);assert(!last().jev.sent);
 for(const cue of ['admit','event']){
  reset();Object.assign(state(),{declineFrom:74,responded:false,admit:cue==='admit',event:cue==='event'?'Authorized event':null});
  state().data.protect=true;state().data.naturalBreak=false;
  await next();
  assert.equal(last().calls,1,cue);assert.match(last().reason,/Arrival/,cue);assert(!last().jev.sent,cue);
 }
 for(const reply of ['<!-- NOC32_REPORT invalid -->','<!-- NOC32_REPORT {"elapsedMinutes":6} -->','<!-- update character start PRIVATE -->']){
  reset();timing={duration:.95,rest:.98,schedule:.99};await next(routine,'Yes',reply);assert.equal(last().calls,1);assert(!last().jev.sent);
  assert.equal(!!last().timing,reply.includes('elapsedMinutes'));
 }
 // Long narration is sent in full; API failure cannot authorize an unreviewed reuse.
 reset();await next(routine,'Fine','t'.repeat(3201));
 assert(last().jev.sent);assert(state().fast);assert.equal(last().calls,0);
 const longRequest=JSON.parse(decisionBodies.at(-1));
 assert.equal(longRequest.state.latestNarration.length,3201);
 reset();await next('offline','Fine','t'.repeat(3201));
 assert(!state().fast);assert.equal(last().calls,1);assert.match(last().reason,/fallback/);assert.match(last().reason,/long narration/);
 for(const a of [{...routine,opening:.93},{...routine,location:.88},{...routine,relationship:.55},{...routine,ooc:.99},{...routine,boundary:.9},{...routine,routine:.5},{...routine,conflict:.48}]){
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
 assert.equal(simulation(),'failed');
 failed=false;await run('regenerate');assert.equal(simulation(),'completed');assert.match(last().reason,/recovery/);assert.match(usage(),/2 decisions/);
 reset();
 const pass={clockCorrection:.95,elapsedTime:.91,eventContinuity:.96,instructionCompliance:.9,duration:.95,rest:.92,schedule:.9};
 // A format change must not reintroduce the previous format's public event.
 reset();timing=pass;state().showKey++;state().data.nextEvent={title:'OLD_FORMAT_EVENT',stamp:'2025-07-13T09:00',basis:'absolute'};
 Object.assign(data,{transition:'scene',minutes:1,nextEvent:null,timeRelated:false,clockCorrection:null,entry:'none',intervention:'-',cut:'-',majorResolution:false,naturalBreak:false,protect:false});
 await next(routine,'*I smile.*','Still here.');
 assert.equal(last().calls,1);assert.equal(last().timing,undefined);
 reset();timing=pass;state().showKey++;state().data.nextEvent={title:'OLD_FORMAT_EVENT',stamp:'2025-07-13T09:00',basis:'absolute'};
 Object.assign(data,{transition:'pause',minutes:0,nextEvent:null,timeRelated:true,clockCorrection:null,entry:'none',intervention:'-',cut:'-',majorResolution:false,naturalBreak:false,protect:false});
 await next(routine,'(OOC: What time is it?)','Still here.');
 assert(!state());assert(last().timing.sent);
 assert.equal(checked.priorScene.publicCommitment,undefined);assert.equal(checked.proposal.nextEvent,undefined);
 assert(!JSON.stringify(checked).includes('OLD_FORMAT_EVENT'));
 for(const minutes of [0,20]){
  reset();timing=pass;
  Object.assign(data,{transition:'scene',minutes,nextEvent:null,timeRelated:false,clockCorrection:null,entry:'none',intervention:'-',cut:'-',majorResolution:false,naturalBreak:false,protect:false});
  await next({...routine,commitment:.91},'*I smile.*','Still here.');
  assert.equal(last().calls,1);assert.equal(last().timing,undefined);
 }
 reset();timing=pass;
 Object.assign(data,{transition:'scene',minutes:1,nextEvent:null,timeRelated:false,clockCorrection:null,entry:'none',intervention:'-',cut:'-',majorResolution:false,naturalBreak:false,protect:false});
 await next(routine,'"Yes"','Still here. <!-- NOC32_REPORT {"elapsedMinutes":2} -->');
 assert.equal(state().fast,true);assert.equal(last().calls,0);assert.equal(last().timing,undefined);
 reset();timing=pass;
 Object.assign(data,{transition:'scene',minutes:1,nextEvent:null,timeRelated:false,clockCorrection:null,entry:'none',intervention:'-',cut:'-',majorResolution:false,naturalBreak:false,protect:false});
 await next(routine,'"Yes"','Still here. <!-- NOC32_REPORT {"elapsedMinutes":6} -->');
 assert.equal(state().fast,false);assert.equal(last().calls,1);assert(!last().jev.sent);assert(last().timing.sent);
 for(const [nextEvent,previousEvent] of [
  [{title:'New title',stamp:null,basis:null,approximate:false},{title:'Old title',stamp:null,basis:null,approximate:false}],
  [{title:'Old title',stamp:'2025-07-13T09:00',basis:'absolute',approximate:true},{title:'Old title',stamp:'2025-07-13T09:00',basis:'absolute',approximate:false}]
 ]){
  reset();timing=pass;state().data.nextEvent=previousEvent;
  Object.assign(data,{transition:'scene',minutes:1,nextEvent,timeRelated:false,clockCorrection:null,entry:'none',intervention:'-',cut:'-',majorResolution:false,naturalBreak:false,protect:false});
  await next({...routine,commitment:.91},'*I smile.*','Still here.');
  assert.equal(last().calls,1);assert.equal(last().timing,undefined);
 }
 reset();timing=pass;state().data.nextEvent={title:'Old title',stamp:'2025-07-13T09:00',basis:'absolute'};
 Object.assign(data,{transition:'scene',minutes:1,nextEvent:null,timeRelated:false,clockCorrection:null,entry:'none',intervention:'-',cut:'-',majorResolution:false,naturalBreak:false,protect:false});
 await next({...routine,commitment:.91},'*I smile.*','Still here.');
 assert.equal(last().calls,1);assert(last().timing.sent);
 assert.deepEqual([...last().timing.criteria].sort(),['eventContinuity','schedule']);
 for(const [score,expectedCalls] of [[.5,1],[.2,2]]){
  reset();timing={...pass,duration:.5,rest:score,schedule:.5};state().data.nextEvent=null;
  Object.assign(data,{transition:'skip',minutes:454,nextEvent:null,timeRelated:false,clockCorrection:null,entry:'none',intervention:'-',cut:'-',majorResolution:false,naturalBreak:false,protect:false});
  revision={...data,minutes:650,place:'Changed',producer:'Changed',cast:[{name:'Changed',status:'World status'}]};
  replanFromBaseline=score===.2;
  await next({...routine,timeJump:.99},'We both sleep.','Lights out. <!-- HIDDEN -->');
  assert.equal(last().calls,expectedCalls);
  if(score===.2){
   assert.equal(payload.previousValidatedPlan.place,'bar');
   assert.equal(state().data.place,'bar');assert.equal(state().data.producer,'PRIVATE');
   assert.equal(state().data.cast.length,1);assert.equal(state().data.cast[0].name,'Sam');
   assert(!decisionBodies.some(body=>body.includes('previousValidatedPlan')));
   replanFromBaseline=false;
  }
 }
 reset();timing={...pass,rest:.21,schedule:.58};
 // 20:36 to 04:10 with an unsupported night challenge.
 Object.assign(data,{transition:'skip',minutes:454,nextEvent:{title:'Game',stamp:'2025-07-13T04:20'}});
 revision={...data,minutes:650,nextEvent:{title:'Game',stamp:'2025-07-13T10:30'}};
 await next({...routine,timeJump:.99},'We both sleep.','Lights out. <!-- HIDDEN -->');
 assert.equal(last().calls,2);assert.equal(state().clock,1440+446);
 assert.deepEqual(payload.timingReview.flagged,['rest','schedule']);
 assert.equal(payload.now.stamp,'2025-07-12T20:36');
 assert.equal(state().data.nextEvent.stamp,revision.nextEvent.stamp);
 assert.equal(last().release,release);
 assert(usage().includes('Entire chat · Director '+release));
 assert.match(usage(),/Added calls · Decision timing 1/);
 assert.match(usage(),/Flagged criteria .*rest 1 · schedule 1/);
 assert.match(usage(),/2 vs 1.*1 added/);assert.match(usage(),/Decision model · 2 requests/);
 assert.match(env.decisionEntries(env.sceneState(ctx))[0].body,/Timing check · Reconsider/);
 const skipLog=env.decisionEntries(env.sceneState(ctx))[0].body;
 assert.match(skipLog,/timing v8/);assert.match(skipLog,/Director replan · decision/);
 assert.match(skipLog,/rest < 30%/);assert.match(skipLog,/schedule < 70%/);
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
 assert.equal(state().tension,previous.tension,'clock-only corrections preserve mood');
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
 assert.match(log(),/Director replan · local · Literal clock mismatch/);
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
 morning();delete data.clockCorrection;data.transition='pause';timing={clockCorrection:.95,instructionCompliance:.95};
 await next(routine,'(OOC: What time is it?)','Still here.');
 assert(!state());assert.equal(last().calls,1);assert(last().timing.sent);assert.equal(last().timing.status,'Passed');assert.equal(clock().clock,3193);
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
 const combined=env.routeUsage([{baseline:true,calls:3,input:10,output:5,recheckInput:30,recheckOutput:15,directionRepair:true,replan:{source:'local'}}]);
 assert.match(String(combined),/2 added/);assert.match(String(combined),/Direction repair 1/);
 assert.match(String(combined),/Local clock 1/);assert.match(String(combined),/40 \/ 20/);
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
