// No external requests. Exercise the interceptor, event listeners and rating controls together.
const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const source=fs.readFileSync(__dirname+'/index.js','utf8');
const chat=[{mes:'16:42 Day #3'},{is_user:true,mes:'I arrive.'}];
const events={},requests=[];
let id='one',saves=0,mode='ok',release,payload;
const data={minutes:1,cast:[{name:'Sam',status:'PRIVATE'}],entry:'none',place:'bar',here:'Sam',
 visible:'glass',beat:'PRIVATE',cut:'-',producer:'PRIVATE',game:'PRIVATE',media:'-',fans:'-',castLog:'-',open:'-',others:'-',recent:'-'};
const ctx={chat,chatMetadata:{},characterId:0,characters:[{data:{extensions:{noc32:{active:true}}}}],
 mainApi:'openai',extensionSettings:{nocDirector33:{skip:0}},getCurrentChatId:()=>id,
 eventTypes:new Proxy({},{get:(_,k)=>k}),eventSource:{on:(k,f)=>events[k]=f},
 saveChat(){saves++},saveMetadata(){saves++},
 async generateRaw(r){payload=JSON.parse(r.prompt);return JSON.stringify(data)}};
const env={crypto:{getRandomValues:a=>a.fill(1)},performance,structuredClone,URL,AbortSignal,AbortController,DOMException,
 SillyTavern:{getContext:()=>ctx},console,fetch:async(url,opt)=>{
 const body=JSON.parse(opt.body);requests.push(body);
 if(mode==='wait'&&body.questions.attention)await new Promise(r=>release=r);
 if(mode==='error')return {ok:false,status:429};
 return {ok:true,json:async()=>({usage:{input_tokens:88,output_tokens:7},answers:Object.fromEntries(
 Object.keys(body.questions).map(k=>[k,{type:'noul',noul:mode==='drop'?(k==='fatigue'||k==='authenticity'?1:.1):(k==='attention'?1:.1)}]))})};
}};
vm.runInNewContext(source.replace(/\}\)\(\);\s*$/,`
 Object.assign(globalThis,{productionLog,watchReplies,sceneState,measure,ratingStatistics,scoreAudience,dynamics,readStamp,assessReply,refreshScene,decisionEntries,
 liveUsage,liveInput,backfill,stamp,audienceResponse,renderDynamics,liveMode,resolveTime,eligibleRating,config,
 setActive:(active,audienceModel='test')=>observer={chat:'one',character:0,active,connection:{endpoint:'mock',model:'standard'},
  audienceConnection:audienceModel===null?null:{endpoint:'mock',model:audienceModel}},
 busy:()=>!!job});})();`),env);
const tick=()=>new Promise(r=>setImmediate(r));
const scene=()=>env.sceneState(ctx);
async function run(type='normal',fail=false){
 let aborted=false;
 await env.nocDirector32(structuredClone(chat),10000,()=>aborted=true,type);
 assert.equal(aborted,fail);
}
function end(){
 events.MESSAGE_RECEIVED(chat.length-1);
 events.GENERATION_ENDED();
}
const elements={},select=k=>elements[k]??={dataset:{}};
let bar;
function dashboard(flash=false){
 env.document={querySelector:()=>({before:b=>bar=b}),getElementById:()=>bar,createElement:()=>({style:{},setAttribute(){},querySelector:select})};
 env.refreshScene(flash);
 delete env.document;
}
const watchdog=setTimeout(()=>{throw Error('Live test stalled')},5000);
(async()=>{
 env.setActive(true,'audience-test');env.watchReplies(ctx);
 await run();
 assert.equal(payload.audienceMode,'live');
 assert.equal(chat[1].extra.nocTime.day,3);
 const r={mes:'Hello <!-- PRIVATE --> <!-- NOC32_REPORT {"elapsedMinutes":5} -->',swipe_id:0,swipe_info:[{},{}]};
 chat.push(r);mode='wait';end();events.GENERATION_ENDED();
 assert.equal(requests.length,1);assert.equal(requests[0].model,'audience-test');assert(env.busy());dashboard();assert.equal(select('.noc-spinner').hidden,false);
 assert.equal(select('.noc-score').textContent,'65/100');
 const panel=select('.noc-statistics'),toggle=select('.noc-stats');
 panel.hidden=true;
 toggle.setAttribute=(key,value)=>toggle[key]=value;
 toggle.onclick();
 assert.equal(toggle['aria-expanded'],'true');
 assert.match(panel.textContent,/No live measurements/);
 assert.equal(env.readStamp(r),3887);
 assert.equal(Object.keys(requests[0].questions).length,7);
 assert(!JSON.stringify(requests).includes('PRIVATE'));
 release();await tick();dashboard();
 assert.equal(select('.noc-spinner').hidden,true);
 assert.equal(scene().s.data.rating,66);
 const plan=chat[1].extra.nocDirector32,original=structuredClone(plan);
 const cue=select('.noc-intervention');
 let flashes=0;
 cue.animate=()=>flashes++;
 Object.assign(plan,{fast:false,event:'Surprise',admit:false});
 dashboard(true);assert.equal(cue.textContent,'🎬 1');assert.equal(flashes,1);
 const popup=select('#noc-production'),list=select('.noc-production-list');
 popup.showModal=()=>popup.open=true;popup.close=()=>popup.open=false;
 const windowCount=requests.length;
 cue.onclick();assert(popup.open);assert.match(list.innerHTML,/Pending.*Surprise/);assert.equal(requests.length,windowCount);
 await run('continue');dashboard();assert.equal(cue.textContent,'🎬 1');assert.equal(flashes,1);
 chat.push({is_user:true,mes:'Next'});dashboard();assert.equal(cue.textContent,'🎬 1');chat.pop();
 Object.assign(plan,{event:null,admit:true});plan.data.entry='admit';
 dashboard();assert.equal(cue.textContent,'💣 1');
 plan.admit=false;plan.data.nextEvent={title:'Vote',at:plan.clock};dashboard();assert.equal(cue.textContent,'🎬 0');
 plan.data.scheduledNow=true;plan.data.visible='Vote opens';
 dashboard();assert.equal(cue.textContent,'📅 1');assert.match(list.innerHTML,/Vote opens/);
 plan.data.scheduledNow=false;plan.admit=true;
 plan.data.entry='override';dashboard();assert.equal(cue.textContent,'⚡ 1');
 assert.match(list.innerHTML,/One new adult participant joins/);
 select('.noc-production-close').onclick();assert(!popup.open);
 const rows=[],fp=[];
 for(let i=0;i<24;i++){
  const p={...plan,hash:i,start:100+i,productionChecks:i?[{id:(i-1)+'-Arrival',status:'executed',note:'Seen'}]:[]};
  rows.push({is_user:true,extra:{nocDirector32:p}});fp.push(i);
 }
 const history=env.productionLog(rows,fp);
 assert.equal(history.open.length,1);assert.equal(history.closed.length,20);
 assert.equal(history.closed[0].id,'22-Arrival');
 chat[1].extra.nocDirector32=original;dashboard();
 const savedMood=chat[1].extra.nocDirector32.tension;
 for(const [level,label] of [[1,'Relaxed'],[2,'Attentive'],[3,'Restless'],[4,'Aggressive'],[5,'Chaos']]){
  chat[1].extra.nocDirector32.tension=level;dashboard();
  assert.equal(cue.textContent,'🎬 0');
  assert.equal(select('.noc-mood').dataset.level,String(level));
  assert.equal(select('.noc-mood-label').textContent,'Director · '+label);
  assert.match(select('.noc-scene-info').textContent,new RegExp('Director tension · '+level+'/5 '+label));
  assert.match(env.decisionEntries(scene())[0].body,new RegExp('Director tension · '+level+'/5 '+label));
 }
 chat[1].extra.nocDirector32.tension=savedMood;dashboard();
 assert.match(panel.innerHTML,/★ Attention.*100%.*\+1\.13.*Audience expectations.*Natural loss.*Rating change \+0\.90/);
 ctx.chatMetadata.nocAudience={attention:0};dashboard();
 assert.match(panel.innerHTML,/★ Attention/);
 delete ctx.chatMetadata.nocAudience;
 assert.match(env.decisionEntries(scene())[0].body,/88 \/ 7/);
 mode='ok';await env.assessReply(ctx);assert.equal(requests.length,1);
 await env.assessReply(ctx,true);assert.equal(scene().s.data.rating,66);assert.equal(requests.length,2);
 mode='error';await env.assessReply(ctx,true);dashboard();
 assert.equal(scene().s.data.rating,66);assert.match(select('.noc-rate-error').textContent,/429/);
 panel.textContent='';dashboard();assert.match(panel.textContent,/No live measurements/);
 assert.match(env.liveUsage(chat),/3 requests/);
 const first=r.mes;
 r.swipes=[first,'Alternative <!-- NOC32_REPORT {"elapsedMinutes":9} -->'];
 env.backfill(ctx);assert.equal(r.swipe_info[1].extra.nocTime.absoluteMinutes,3891);
 r.swipes[1]='Other answer';
 await run('swipe');r.swipe_id=1;r.extra={};r.mes='Other answer';mode='ok';end();await tick();
 panel.innerHTML='';dashboard();assert.match(panel.innerHTML,/★ Attention/);
 assert.equal(env.readStamp(r),3883);
 r.swipe_id=0;r.mes=first;r.extra=structuredClone(r.swipe_info[0].extra);events.MESSAGE_SWIPED();
 panel.textContent='';dashboard();assert.match(panel.textContent,/No live measurements/);
 toggle.onclick();assert(panel.hidden);
 assert.equal(env.readStamp(r),3887);await env.assessReply(ctx);assert.equal(requests.length,4);
 await run('continue');r.mes+=' More words.';end();await tick();assert.equal(requests.length,5);
 assert.equal(scene().s.data.rating,66);
 mode='wait';const slow=env.assessReply(ctx,true);
 const previous=r.extra.nocAudience;
 chat.push({is_user:true,mes:'Moving forward'});events.MESSAGE_SENT();
 await run();assert.equal(payload.now.day,3);assert.equal(payload.now.stamp.slice(11),'16:47');
 release();await slow;assert.equal(previous,r.extra.nocAudience);assert(!env.busy());
 chat.push({mes:'Finished'});mode='ok';end();await tick();
 const time=env.readStamp(chat.at(-1));assert.equal(time,3888);
 delete chat.at(-1).extra.nocTime;env.backfill(ctx);assert.equal(env.readStamp(chat.at(-1)),time);
 chat.splice(0,chat.length,...JSON.parse(JSON.stringify(chat)));
 chat[0].mes='Changed opening';events.MESSAGE_EDITED();
 assert.equal(scene().source.clock,time);assert.equal(scene().s,undefined);
 chat.push({is_user:true,mes:'Next'});await run();
 assert.equal(payload.now.day,3);assert.equal(payload.now.stamp.slice(11),'16:48');
 await run('regenerate');assert.equal(chat.at(-1).extra.nocTime.absoluteMinutes,time);
 const count=requests.length;
 events.GENERATION_STOPPED();chat.push({mes:'Partial'});end();assert.equal(requests.length,count);
 chat.splice(-2);events.MESSAGE_DELETED();assert.equal(scene().source.clock,time);
 assert.equal(env.stamp(3239).day,2);assert.equal(env.stamp(3240).day,3);
 const context=Array.from({length:5},(_,i)=>[{is_user:true,mes:'x'.repeat(700)+i},{mes:'y'.repeat(2500)+i+'<!-- PRIVATE -->'}]).flat();
 const input=env.liveInput(context,8);
 assert.equal(input.action.length,600);assert.equal(input.reply.length,2400);
 assert.equal(input.turns.map(t=>t.reply.at(-1)).join(''),'123');
 const defaults=env.dynamics(ctx),base={data:{rating:65}};
 assert.equal(Object.keys(defaults).length,14);
 const {gainThreshold,penaltyThreshold,naturalLoss,expectations,...legacy}=defaults;
 assert.deepEqual([gainThreshold,penaltyThreshold,naturalLoss,expectations],[70,50,.3,1]);
 const oldChat=env.dynamics({chatMetadata:{nocAudience:{...legacy,attention:155}}});
 assert.equal(oldChat.attention,155);assert.equal(oldChat.penaltyThreshold,50);
 const invalid=env.dynamics({chatMetadata:{nocAudience:{gainThreshold:100,penaltyThreshold:-1,naturalLoss:.13,expectations:3}}});
 assert.deepEqual(invalid,defaults);
 const quiet=Object.fromEntries(Object.keys(requests[0].questions).map(k=>[k,.1]));
 const change=(rating,signals={},options={})=>env.measure({data:{rating}},100,{...quiet,...signals},
  {...defaults,...options}).audienceResult.delta;
 assert.equal(change(65),-.45);
 assert.equal(change(65,{attention:.7,fatigue:.5}),-.45);
 assert.equal(change(65,{}, {naturalLoss:0,expectations:0}),0);
 assert.equal(change(65,{attention:.8},{gainThreshold:80}),-.45);
 assert.equal(change(65,{fatigue:.6},{penaltyThreshold:60}),-.45);
 assert.equal(change(45,{attention:.8}),.26);
 assert.equal(change(85,{attention:.8}),-.26);
 assert.equal(change(85,{attention:.8},{expectations:0}),.26);
 assert.equal(change(65,{attention:1},{naturalLoss:2}),.9);
 assert.equal(change(65,{fatigue:.62}),-.9);
 const split={...base,breakdown:{channels:{live:45,show:65,social:85}}};
 const movement=env.measure(split,100,quiet,{...defaults,naturalLoss:0,smoothing:0});
 assert.deepEqual({...movement.audienceResult.changes},{live:0,show:-.3,social:-.7});
 const example={attention:.7446,suspense:.2516,emotion:.6414,chemistry:.1629,buzz:.6732,fatigue:.6964,authenticity:.4607};
 const rising={...base,impulses:{live:1.2,show:1.2,social:1.2}};
 const previousResult=env.measure(rising,100,example,legacy);
 assert.equal(previousResult.audienceResult.delta,.47);
 const saved=env.ratingStatistics(previousResult,true,{result:previousResult,settings:legacy,metrics:{scores:example}},rising);
 assert.equal(saved.items.length,7);assert.equal(saved.items[5].points,0);
 const updated=env.measure(rising,100,example,defaults);
 assert.equal(updated.audienceResult.delta,-.67);
 assert.match(updated.audienceResult.reason,/attention, fatigue/);
 assert.equal(env.measure(rising,100,example,{...defaults,penaltyThreshold:70,naturalLoss:0,expectations:0}).audienceResult.delta,.47);
 const scores={...quiet};
 const settings={...defaults,attention:200,strength:150};
 const sample={...scores,attention:1,fatigue:1,chemistry:.85};
 const prior={...base,impulses:{live:3,show:1,social:-1}};
 const result=env.measure(prior,100,sample,settings);
 const stats=env.ratingStatistics(result,true,{result,settings,metrics:{scores:sample}},prior);
 assert.equal(stats.carry,.25);
 assert.deepEqual(Array.from(stats.items,x=>Number(x.points.toFixed(4))||0),[3.375,0,0,1.3125,0,-2.8125,0,0,-.3375]);
 assert.equal(stats.items.reduce((n,x)=>n+x.points,stats.carry).toFixed(2),result.audienceResult.delta.toFixed(2));
 const capped=env.measure({data:{rating:100}},100,sample,settings);
 assert.equal(capped.audienceResult.delta,-.09);assert.equal(capped.breakdown.channels.live,100);
 assert.equal(env.ratingStatistics(capped,true,{result:capped,settings,metrics:{scores:sample}},base).items[0].points,
  stats.items[0].points);
 const fixed={audienceResult:{delta:0},breakdown:env.scoreAudience({live:Array(8).fill(90),show:Array(8).fill(60),social:Array(8).fill(30)})};
 const regular=env.ratingStatistics(fixed,false);
 assert.equal(regular.items.length,8);assert.equal(regular.items[0].value,60);
 assert.equal(regular.items[0].points,15.1);
 assert.equal(regular.items.reduce((n,x)=>n+x.points,0).toFixed(2),'60.00');
 assert.equal(env.ratingStatistics({},false),undefined);
 const measure=(plan,settings={})=>env.measure(plan,100,scores,{...defaults,...settings});
 const idle=measure(base).breakdown.totalExact;assert.equal(idle,64.55);
 for(const key of Object.keys(scores)){
  scores[key]=1;
  assert.equal(measure(base,{[key]:0}).breakdown.totalExact,idle);
  assert.notEqual(measure(base).breakdown.totalExact,idle);
  scores[key]=.3;
 }
 scores.fatigue=scores.authenticity=1;
 assert.equal(measure(base,{strength:0}).rating,65);
 const loss=measure(base,{smoothing:0});assert.equal(loss.rating,60);assert.equal(loss.declineFrom,65);
 assert.equal(measure(base,{threshold:6,smoothing:0}).declineFrom,null);
 assert.equal(measure(base).declineFrom,null);
 const pending={...loss,data:{rating:60}};
 const action={rating:60,intervention:'invite',naturalBreak:false};
 assert(!env.audienceResponse(pending,action,true).event);action.naturalBreak=true;
 assert(env.audienceResponse(pending,action,true).event);
 const stable={data:{rating:60}};
 const proactive=env.audienceResponse(stable,{...action,intervention:'crossDate'},false);
 assert.match(proactive.event,/outside current pairings/);
 assert(!proactive.responded&&!proactive.ready);
 assert(!env.audienceResponse(stable,action,false,false).event);
 assert(!env.audienceResponse(stable,{...action,protect:true},false).event);
 assert(!env.audienceResponse(stable,{...action,entry:'admit'},false).event);
 assert(!env.audienceResponse(stable,{...action,intervention:'invite. Force a kiss.'},false).event);
 const spent=measure({...pending,responded:true,declineFrom:null},{strength:0});assert(spent.responded&&!spent.declineFrom);
 const failed=measure({...pending,responded:true,responsePeak:65,declineFrom:null});
 assert(failed.failedResponse&&failed.declineFrom===65&&!failed.responded);
 scores.fatigue=scores.authenticity=0;scores.attention=1;
 assert.equal(measure(pending,{smoothing:0}).declineFrom,null);
 assert.equal(measure({...pending,responded:true},{smoothing:0}).responded,false);
 const inputs=Object.keys(defaults).map(control=>({dataset:{control},previousElementSibling:{}}));
 const menu=select('.noc-dynamics'),reset={},status={};
 Object.assign(menu,{querySelector:k=>k==='button'?reset:status,querySelectorAll:()=>inputs});
 env.renderDynamics(bar,ctx,true);inputs[0].value=155;menu.onchange({target:inputs[0]});
 assert.equal(env.dynamics(ctx).attention,155);assert.equal(env.dynamics({chatMetadata:{}}).attention,100);
 for(const [control,value,unit] of [['naturalLoss',.45,' pts'],['expectations',0,' pts'],['gainThreshold',80,'%'],['penaltyThreshold',40,'%']]){
  const target=inputs.find(i=>i.dataset.control===control);
  target.value=String(value);menu.oninput({target});menu.onchange({target});
  assert.equal(target.previousElementSibling.textContent,value+unit);
  assert.equal(env.dynamics(ctx)[control],value);
 }
 assert.equal(env.dynamics(ctx).naturalLoss,.45);
 reset.onclick();assert.deepEqual(env.dynamics(ctx),defaults);
 env.renderDynamics(bar,ctx,false);assert(inputs.every(i=>i.disabled));
 chat.splice(0,chat.length,{mes:'Old opening'},{is_user:true,mes:'One'},{mes:'A'},{is_user:true,mes:'Two'},{mes:'B'},{is_user:true,mes:'Three'});
 assert(scene().source.missing);await run('normal',true);assert(saves>0);
 const audienceCount=()=>requests.filter(r=>r.questions.attention).length;
 const originalCount=audienceCount();
 chat.at(-1).mes='(OOC: Set the clock to 2025-07-14 at 16:42.)';
 Object.assign(data,{minutes:0,clockCorrection:{time:'16:42',dayOffset:2,only:true}});
 await run();assert.equal(payload.clockUnknown,true);
 chat.push({mes:'Fixed.'});end();await tick();
 assert.equal(env.readStamp(chat.at(-2)),3882);assert.equal(env.readStamp(chat.at(-1)),3882);
 assert.equal(audienceCount(),originalCount);
 delete data.clockCorrection;data.transition='pause';
 chat.push({is_user:true,mes:'(OOC: What are the rules?)'});
 await run();chat.push({mes:'Here are the rules.'});end();await tick();
 assert.equal(env.readStamp(chat.at(-1)),3882);assert.equal(audienceCount(),originalCount);
 data.transition='scene';data.minutes=1;
 chat.push({is_user:true,mes:'Hello'});await run();chat.push({mes:'Scene.'});mode='wait';end();
 assert(env.busy());id='two';events.CHAT_CHANGED();release();await tick();
 assert(!env.busy());assert(!chat.at(-1).extra.nocAudience);id='one';
 const savedCount=audienceCount();
 env.setActive(true,null);
 assert(env.config(ctx).decisionActive);assert(!env.config(ctx).liveAudience);assert(!env.liveMode(ctx));
 await env.assessReply(ctx,true);assert.equal(audienceCount(),savedCount);
 env.setActive(false);await env.assessReply(ctx,true);assert.equal(audienceCount(),savedCount);
 chat.splice(0,chat.length,{mes:'16:42 Day #3'},{is_user:true,mes:'I arrive.'});
 ctx.chatMetadata={nocAudience:{smoothing:0}};id='one';env.setActive(true);events.CHAT_CHANGED();
 mode='drop';await run();assert.equal(chat[1].extra.nocDirector32.tension,2);
 const beforeMoodRequests=audienceCount(),moodReply={mes:'Quiet.',swipe_id:0};
 chat.push(moodReply);end();await tick();
 assert.equal(audienceCount(),beforeMoodRequests+1);
 assert(scene().s.data.rating<65);assert(scene().s.declineFrom!=null);
 assert.equal(scene().s.tension,2,'live ratings do not rewrite the committed mood');
 mode='ok';chat.push({is_user:true,mes:'Next scene.'});await run();
 assert.equal(scene().s.tension,4);assert.equal(audienceCount(),beforeMoodRequests+1);
 assert.doesNotMatch(chat.at(-1).extra.noc33Instruction.text,/## Pacing/);
 delete ctx.chatMetadata.nocAudience;
 // An unscored swipe holds the last committed rating without changing its baseline.
 chat.splice(0,chat.length,{mes:'16:42 Day #3'},{is_user:true,mes:'I arrive.'});
 ctx.chatMetadata={};id='one';env.setActive(true,'audience-test');events.CHAT_CHANGED();
 mode='ok';await run();
 let swipeReply={mes:'First answer',swipe_id:0,swipes:['First answer','Second answer','Third answer'],swipe_info:[{extra:{}},{extra:{}},{extra:{}}]};
 chat.push(swipeReply);end();await tick();
 const firstRating=scene().s.data.rating,swipePlan=chat[1].extra.nocDirector32,swipeCount=requests.length;
 assert.equal(firstRating,66);
 const selectSwipe=id=>{swipeReply.swipe_id=id;swipeReply.mes=swipeReply.swipes[id];swipeReply.extra=structuredClone(swipeReply.swipe_info[id].extra);events.MESSAGE_SWIPED();dashboard()};
 delete chat[1].extra.nocAudienceHold;events.CHAT_CHANGED();
 assert(chat[1].extra.nocAudienceHold,'backfill migrates the selected measurement');
 selectSwipe(1);
 assert.equal(scene().s.data.rating,firstRating,'unscored swipe holds the committed rating');
 assert.equal(select('.noc-score').textContent,firstRating+'/100');
 assert.equal(requests.length,swipeCount);assert(!env.busy());
 release=undefined;mode='wait';const recalc=env.assessReply(ctx,true);await tick();dashboard();
 assert(release);assert.equal(scene().s.data.rating,firstRating,'pending recalculation keeps the held rating');
 mode='drop';release();await recalc;dashboard();
 const secondRating=scene().s.data.rating,secondEntry=swipeReply.swipe_info[1].extra.nocAudience;
 assert(secondRating<firstRating);assert.equal(secondEntry.result.audienceResult.from,swipePlan.data.rating,'recalculation keeps the original baseline');
 selectSwipe(0);assert.equal(scene().s.data.rating,firstRating);
 selectSwipe(1);assert.equal(scene().s.data.rating,secondRating);
 selectSwipe(2);assert.equal(scene().s.data.rating,secondRating,'a newly selected measurement becomes the held rating');
 chat.splice(0,chat.length,...JSON.parse(JSON.stringify(chat)));
 swipeReply=chat.at(-1);events.CHAT_CHANGED();dashboard();
 assert.equal(scene().s.data.rating,secondRating,'held rating survives reload');
 assert.equal(requests.length,swipeCount+1);
 selectSwipe(0);assert.equal(scene().s.data.rating,firstRating);
 console.log('PASS. Saved clocks, swipe timing, live requests, stale results, dashboard, mood, dynamics and production (mocked).');
})().catch(err=>{console.error(err);process.exitCode=1}).finally(()=>clearTimeout(watchdog));
