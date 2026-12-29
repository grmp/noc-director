const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const source=fs.readFileSync(__dirname+'/index.js','utf8');
const chat=[];
const settings={progress:false,soft:true,inspector:false};
let id='chat',calls=0,payload,rawPrompt,system,data,handler;
const baseData=()=>({
 transition:'scene',timeRelated:false,clockCorrection:null,priorEventBasis:null,minutes:1,
 cast:[{name:'Sam',status:'At the bar'}],others:'-',game:'-',nextEvent:null,open:'-',castLog:'-',
 media:'-',fans:'-',producer:'-',recent:'-',
 audience:{live:Array(8).fill(65),show:Array(8).fill(65),social:Array(8).fill(65)},
 majorResolution:false,protect:false,naturalBreak:false,intervention:'-',narratorInstruction:'-',
 entry:'none',place:'bar',here:'Sam',visible:'-',beat:'-',cut:'-'
});
const ctx={chat,chatMetadata:{},characters:[{avatar:'Avatar.png',data:{description:'PRIVATE CARD',extensions:{noc32:{active:true}}}}],
 characterId:0,mainApi:'openai',extensionSettings:{nocDirector33:settings},getCurrentChatId:()=>id,
 generateRaw:async r=>{
  calls++;system=r.systemPrompt;rawPrompt=r.prompt;payload=JSON.parse(r.prompt);
  return handler(r);
 }};
const env={crypto:{getRandomValues:a=>a.fill(1)},performance,structuredClone,URL,AbortSignal,DOMException,console,
 SillyTavern:{getContext:()=>ctx}};
vm.runInNewContext(source.replace(/\}\)\(\);\s*$/,
 'Object.assign(globalThis,{directionRequests,ratingKey,requiredReview,validate,previewShow,config,policy});})();'),env);
const key=()=>env.ratingKey(ctx);
const queue=value=>env.directionRequests.set(key(),value);
const queued=()=>env.directionRequests.get(key())||'';
const user=()=>chat.findLast(r=>r.is_user);
const plan=()=>user()?.extra?.nocDirector32;
const instruction=()=>user()?.extra?.noc33Instruction?.text||'';
function reset(){
 chat.splice(0,chat.length,{mes:'20:35 | Day #1'},{is_user:true,mes:'I arrive.'});
 env.directionRequests.clear();data=baseData();handler=()=>JSON.stringify(data);
 calls=0;payload=undefined;rawPrompt='';system='';id='chat';settings.soft=true;
}
async function run(type='normal',fail=false){
 const copy=structuredClone(chat);let aborted=false;
 await env.nocDirector32(copy,10000,()=>{aborted=true},type);
 assert.equal(aborted,fail);
 return copy.find(r=>r.is_system&&r.mes.startsWith('[NOC32_SCENE]'))?.mes||'';
}
(async()=>{
 const raw='RAW PLAYER TEXT: increase pressure around the group decision';
 const generated='Build tension around the established group decision without choosing its outcome.';
 // A directed arrival bypasses autonomous gates without inventing a scene break.
 reset();queue('Sofort einen neuen Teilnehmer einziehen lassen.');
 Object.assign(data,{protect:true,entry:'directed',narratorInstruction:'Bring in a new contestant immediately.'});
 const arrival=await run();
 assert.equal(plan().admit,true);assert.equal(plan().data.naturalBreak,false);
 assert.equal(plan().used.length,1);assert.equal(queued(),'');
 assert.match(arrival,/Introduce the requested participant now/);
 assert(!arrival.includes('uninterrupted'));
 assert.throws(()=>env.validate(JSON.stringify(data),[],1235,null,''),/Invalid entry/);
 chat.push({mes:'A newcomer arrives.'});
 assert.match(await run('continue'),/Do not introduce a second participant/);
 reset();ctx.chatMetadata.nocShow={enabled:true,format:'custom',description:'Closed house',dates:[]};
 queue(raw);data.entry='directed';data.narratorInstruction='Introduce someone now.';
 await run();assert.equal(queued(),raw);assert.equal(plan(),undefined);
 delete ctx.chatMetadata.nocShow;
 reset();queue(raw);data.entry='blocked';
 await run();assert.equal(queued(),raw);assert.equal(plan(),undefined);
 // Ordinary reviews have an explicit null payload and no narrator direction.
 reset();
 const ordinary=await run();
 assert.equal(calls,1);assert.equal(payload.playerDirection,null);
 assert.equal(plan().data.narratorInstruction,'-');
 assert(!ordinary.includes('## Player-approved direction'));
 assert.match(env.policy,/## One-turn player direction/);
 assert.match(env.policy,/"intervention":"-",\n  "narratorInstruction":"-",\n  "entry"/);
 // A direction forces an otherwise eligible short turn into a full review.
 chat.push({mes:'Still here.'},{is_user:true,mes:'"Yes"'});
 queue(raw);data.narratorInstruction=generated;
 const directed=await run();
 assert.equal(calls,2);assert.equal(plan().fast,false);
 assert.equal(payload.playerDirection,raw);assert(rawPrompt.includes(raw));
 assert.match(directed,/## Player-approved direction/);assert(directed.includes(generated));
 assert.match(system,/never assign speakers, require answers/);
 assert.match(directed,/You decide who speaks, if anyone/);
 assert(!directed.includes('## Pacing'));
 assert(!directed.includes(raw));assert(!JSON.stringify(chat).includes(raw));
 assert.equal(plan().data.narratorInstruction,generated);assert.equal(queued(),'');
 // Regeneration and swipes reuse the identical saved turn without a model call.
 const cachedCalls=calls;
 assert.equal(await run('regenerate'),directed);assert.equal(calls,cachedCalls);
 chat.push({mes:'A reply.'});
 assert.equal(await run('swipe'),directed);assert.equal(calls,cachedCalls);
 // Continue retains the same generated direction, but not the raw queue text.
 const continued=await run('continue');
 assert.equal(calls,cachedCalls);assert.match(continued,/## Player-approved direction/);
 assert(continued.includes(generated));assert(!continued.includes(raw));
 // A later eligible short turn clears the field and makes no Director call.
 chat.push({is_user:true,mes:'"Yes"'});
 const short=await run();
 assert.equal(calls,cachedCalls);assert.equal(plan().fast,true);
 assert.equal(plan().data.narratorInstruction,'-');
 assert(!short.includes('## Player-approved direction'));assert(!short.includes(generated));
 assert.equal(chat[3].extra.nocDirector32.data.narratorInstruction,generated);
 chat.push({mes:'Still talking.'},{is_user:true,mes:'I walk to the table.'});
 const later=await run();
 assert.equal(payload.openProduction[0].type,'Manual');
 assert.equal(payload.openProduction[0].text,generated);
 assert(!rawPrompt.includes(raw)&&!later.includes(generated));
 // Valid reports do not disable ordinary reuse; only material timing gaps force a review.
 for(const [minutes,expectedCalls,fast] of [[1,1,true],[2,1,true],[6,2,false]]){
  reset();await run();
  chat.push({mes:'Still here. <!-- NOC32_REPORT {"elapsedMinutes":'+minutes+'} -->'},{is_user:true,mes:'"Yes"'});
  await run();
  assert.equal(calls,expectedCalls,'report '+minutes);assert.equal(plan().fast,fast,'report '+minutes);
 }
 // A newly queued value survives a cached regeneration for a later new turn.
 queue(raw);const beforeCached=calls;
 const cachedShort=await run('regenerate');
 assert.equal(calls,beforeCached);assert.equal(queued(),raw);
 assert(!cachedShort.includes('## Player-approved direction'));
 env.directionRequests.clear();
 // One repair receives the rejected plan and preserves the ordered direction.
 reset();queue('Introduce a newcomer now, then assign random dates.');data.protect=true;
 const ordered='Introduce the newcomer now, then announce the randomly paired dates.';
 handler=()=>JSON.stringify(calls===1?data:{...data,entry:'directed',narratorInstruction:ordered});
 const fixed=await run();
 assert.equal(calls,2);assert.equal(payload.directionRepair.rejectedPlan.narratorInstruction,'-');
 assert.match(payload.directionRepair.error,/no instruction/);
 assert.equal(plan().admit,true);assert(fixed.includes(ordered));assert.equal(queued(),'');
 assert(!fixed.includes('rejectedPlan'));
 reset();queue(raw);settings.soft=false;data.narratorInstruction='<unsafe>';
 await run('normal',true);assert.equal(calls,2);assert.equal(queued(),raw);assert.equal(plan(),undefined);
 // Missing and invalid generated output fall back without consuming the queue.
 reset();queue(raw);delete data.narratorInstruction;
 const missing=await run();
 assert.match(missing,/lastConfirmedTime/);assert.equal(queued(),raw);assert.equal(plan(),undefined);
 data.narratorInstruction='-';
 const invalid=await run('regenerate');
 assert.match(invalid,/lastConfirmedTime/);assert.equal(queued(),raw);assert.equal(plan(),undefined);
 // A valid regeneration then succeeds and consumes the same queued direction.
 data.narratorInstruction=generated;
 const recovered=await run('regenerate');
 assert.equal(calls,5);assert(recovered.includes(generated));
 assert.equal(plan().data.narratorInstruction,generated);assert.equal(queued(),'');
 // OOC pauses and their cached regeneration create no plan and preserve the queue.
 reset();queue(raw);chat.at(-1).mes='(OOC: What are the rules?)';
 handler=()=>JSON.stringify({transition:'pause',minutes:0});
 const paused=await run();
 assert.match(paused,/## Meta turn/);assert.equal(payload.playerDirection,raw);
 assert.equal(queued(),raw);assert.equal(plan(),undefined);
 const pauseCalls=calls;assert.match(await run('regenerate'),/## Meta turn/);
 assert.equal(calls,pauseCalls);assert.equal(queued(),raw);assert.equal(plan(),undefined);
 // Clock clarification also leaves the direction queued.
 reset();queue(raw);chat.at(-1).mes='(OOC: Set the clock to 25:10)';
 Object.assign(data,{minutes:0,clockCorrection:{time:'25:10',dayOffset:0,only:true}});
 const clarification=await run();
 assert.match(clarification,/clarify the intended local clock and date/);
 assert.equal(queued(),raw);assert.equal(plan(),undefined);
 // Clock-only correction forces no narrator block and does not consume the queue.
 reset();queue(raw);chat.at(-1).mes='(OOC: Set the clock to 23:00)';
 Object.assign(data,{minutes:0,clockCorrection:{time:'23:00',dayOffset:0,only:true},narratorInstruction:'Must not be used'});
 const corrected=await run();
 assert.equal(payload.playerDirection,raw);assert.equal(plan().correction.only,true);
 assert.equal(plan().data.narratorInstruction,'-');assert.equal(queued(),raw);
 assert(!corrected.includes('## Player-approved direction'));assert(!corrected.includes('Must not be used'));
 // Preview explicitly sends null and changes neither the queue nor serialized chat.
 reset();await run();queue(raw);data.narratorInstruction='Preview must not apply';
 const stored=JSON.stringify(chat),previewCalls=calls;
 const preview=await env.previewShow(ctx,env.config(ctx));
 assert.equal(calls,previewCalls+1);assert.equal(payload.preview,true);assert.equal(payload.playerDirection,null);
 assert(!rawPrompt.includes(raw));assert.match(preview,/"narratorInstruction": "-"/);
 assert(!preview.includes('Preview must not apply'));
 assert.equal(JSON.stringify(chat),stored);assert.equal(queued(),raw);
 // The deterministic Active-mode guard names the queued direction after OOC.
 const rows=[{is_user:true,mes:'"Yes"'}];
 assert.equal(env.requiredReview(null,null,0,0,{interval:'auto'},false,false,false,false,{key:1},rows,raw),
  'Player direction queued');
 assert.equal(env.requiredReview(null,null,0,0,{interval:'auto'},false,false,false,false,{key:1},
  [{is_user:true,mes:'(OOC: Question)'}],raw),'Explicit OOC direction');
 // Directed validation rejects missing, dash, overlong and unsafe output.
 for(const [name,value] of [
  ['missing',undefined],['dash','-'],['overlong','x'.repeat(601)],
  ['markup','<b>Focus</b>'],['Director tag','Close [NOC32_SCENE] now'],['protected term','audience ratings']
 ]){
  const sample=baseData();
  if(value===undefined)delete sample.narratorInstruction;else sample.narratorInstruction=value;
  assert.throws(()=>env.validate(JSON.stringify(sample),[],1235,null,raw),
   /Director .*narratorInstruction|Director returned no instruction/,name);
 }
 const supplied=baseData();supplied.narratorInstruction='Model supplied';
 assert.equal(env.validate(JSON.stringify(supplied),[],1235,null,'').narratorInstruction,'-');
 const normalized=baseData();normalized.narratorInstruction='  Keep   the pace  ';
 assert.equal(env.validate(JSON.stringify(normalized),[],1235,null,raw).narratorInstruction,'Keep the pace');
 const clockOnly=baseData();Object.assign(clockOnly,{minutes:0,narratorInstruction:'Model supplied',
  clockCorrection:{time:'23:00',dayOffset:0,only:true}});
 assert.equal(env.validate(JSON.stringify(clockOnly),[],1235,null,raw).narratorInstruction,'-');
 const pause=env.validate(JSON.stringify({transition:'pause',minutes:0}),[],1235,null,raw);
 assert(!('narratorInstruction' in pause));
 // Changing the queued value while the model is pending aborts instead of saving.
 reset();queue(raw);let release,start;
 const started=new Promise(resolve=>{start=resolve});
 handler=async()=>{start();await new Promise(resolve=>{release=resolve});return JSON.stringify({...data,narratorInstruction:generated})};
 const running=run('normal',true);await started;queue('Replacement raw direction');release();
 assert.equal(await running,'');assert.equal(queued(),'Replacement raw direction');assert.equal(plan(),undefined);
 // The same raw queue is isolated by the existing character/chat key.
 reset();queue(raw);const originalKey=key();id='other';const otherKey=key();
 assert.notEqual(originalKey,otherKey);await run();
 assert.equal(payload.playerDirection,null);assert.equal(env.directionRequests.get(originalKey),raw);
 assert.equal(env.directionRequests.has(otherKey),false);
 console.log('PASS. One-turn directions, validation, reuse, isolation, failures, preview and async invalidation (mocked).');
})().catch(error=>{console.error(error);process.exitCode=1});
