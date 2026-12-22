const assert=require('node:assert/strict'),fs=require('fs'),vm=require('vm');
process.chdir(__dirname);
const code=fs.readFileSync('index.js','utf8');
// Exercise the real change handler and reload serialized settings.
{
 const ctx={extensionSettings:{nocDirector33:{interval:"always",inspector:false}},saveSettingsDebounced(){}}, fields={};
 const sandbox={config:()=>({interval:"auto",inspector:true}),get:()=>ctx,fields,panel:{append(){}},out:{},document:{createElement:()=>({style:{},append(){}})}};
 const reload=vm.runInNewContext(code.slice(code.indexOf('const defaults='),code.indexOf('const accountConfig='))+code.match(/const accountConfig=.*;/)[0]+
  code.slice(code.indexOf(' function save(k,value)'),code.indexOf(" field('enabled'"))+
  "field('skip','Short turns to skip',[0,8]); (c)=>accountConfig(c).skip",sandbox);
 for(const [input,expected] of [[0,0],[8,8],[9,8],[NaN,2]]){
  fields.skip.valueAsNumber=input;
  fields.skip.onchange();
  assert.equal(ctx.extensionSettings.nocDirector33.interval,"always");
  assert.equal(ctx.extensionSettings.nocDirector33.inspector,false);
  assert.equal(fields.skip.value,String(expected));
  assert.equal(reload(JSON.parse(JSON.stringify(ctx))),expected);
 }
}
const lots=JSON.parse(code.match(/const draws=(.*);/)[1]);
assert.deepEqual([0,1,2,3].map(n=>lots.filter(x=>x.length===n).length),[2,7,10,1]);
const scores=n=>({live:Array(8).fill(n),show:Array(8).fill(n),social:Array(8).fill(n)});
let data={audience:scores(65),minutes:360,entry:'none',rating:60,place:'bar',here:'Selin',visible:'glass',beat:'PRIVATE tentative reaction',cut:'-',producer:'PRIVATE',game:'PRIVATE',media:'PRIVATE',fans:'PRIVATE',castLog:'PRIVATE',open:'PRIVATE',others:'PRIVATE',recent:'PRIVATE'};
data.cast=[{name:'Selin',status:'PRIVATE'}];
let input,system;
let calls=0,id='test',chat=[{mes:'20:35 | Day #1'},{is_user:true,mes:'Six hours pass.'}];
let current={chat,characters:[{data:{extensions:{noc32:{active:true}}}}],characterId:0,mainApi:'openai',getCurrentChatId:()=>id,generateRaw:async r=>{calls++;system=r.systemPrompt;input=JSON.parse(r.prompt);return JSON.stringify(data)}};
global.SillyTavern={getContext:()=>current};require('./index.js');
async function run(type='normal',fail=false){
 let copy=structuredClone(chat),aborted=false;
 await nocDirector32(copy,10000,()=>aborted=true,type);assert.equal(aborted,fail);
 assert(!copy.some(r=>!r.is_user&&!r.is_system&&r.mes.includes('NOC32_REPORT')));
 let m=copy.find(r=>r.mes.startsWith('[NOC32_SCENE]'))?.mes||'';
 if(m){
  const filter=/\[NOC32_SCENE\](?:(?!\[\/?NOC32_SCENE\])[\s\S])*\[\/NOC32_SCENE\]/g;
  assert.equal(('before'+m+'middle'+m+'after').replace(filter,''),'beforemiddleafter');
  assert.equal(('[NOC32_SCENE] legacy\n'+m).replace(filter,''),'[NOC32_SCENE] legacy\n');
  assert.equal(chat.findLast(x=>x.is_user).extra.noc33Instruction.text,m);
 }
 assert(!m.includes('PRIVATE'));return m
}
(async()=>{
current.characters[0].data.character_book={entries:[{content:'PRIVATE LORE'}]};
current.characters[0].data.description='Villa </world_reference> & {{user}}<continuity>PRIVATE';
data.mood=3;
let a=await run();assert(a.includes('02:35'));assert.equal(await run('regenerate'),a);assert.equal(calls,1);
assert.equal(chat[1].extra.nocDirector32.mood,1,'model-supplied mood is ignored');
assert.match(a,/## Director mood\nNeutral/);
const sharedPolicy=system,defaultFormat=input.showFormat;
const recurringActivities=/Before restarting a familiar activity, check what the character already did today/;
assert.match(system,recurringActivities);
assert.match(a,recurringActivities);
assert.match(defaultFormat,/Villa Mirador/);
assert(!/PRIVATE|Villa|Mallorca|Celeste|world_reference|[Mm]irador|recoupling|18-day|"V":/.test(system));
assert.equal(input.privateContext.entries[0].content,'PRIVATE LORE');
assert.match(input.privateContext.card.description,/PRIVATE/);
assert(!JSON.stringify(chat).includes('PRIVATE LORE'));
assert.equal(input.preview,false);
assert.match(a,/## Public show format/);
assert.equal((system.match(/^## \d+\./gm)||[]).length,7);
assert.equal((system.match(/<example>/g)||[]).length,3);
assert.equal(input.activityMinutes,30);
assert.match(a,/## Scene context[\s\S]*\n- time = [^\n]+\n- day = 1[\s\S]*## Timing[\s\S]*## Narration/);
// Check both response templates against the real validator.
const validate=vm.runInNewContext(code.slice(code.indexOf('const codes='),code.indexOf('function ratingLabel('))+';validate');
assert.equal(validate(system.match(/\{"transition":"pause".*?\}/)[0]).transition,'pause');
const example=validate(system.slice(system.indexOf('\n{\n')));
assert.equal(example.audience.total,65);
assert.equal(example.transition,'scene');
assert(!a.includes('- next =')&&!a.includes('optionalCut'));
assert(a.includes('You own the storytelling.'));
assert(a.includes('- visible = "glass"'));
chat.push({mes:'Hello'});assert.equal(await run('swipe'),a);
// An old save starts tracking at the current clock.
delete chat[1].extra.nocDirector32.cutSince;
chat.push({is_user:true,mes:'"Yes"'});
const shortTurn=await run();
assert.match(shortTurn,/02:36/);assert.match(shortTurn,recurringActivities);assert.equal(calls,1);
chat.at(-1).mes='OOC: test';data.transition='pause';data.minutes=0;
const pausedTurn=await run();
assert.match(pausedTurn,/Meta turn/);assert.doesNotMatch(pausedTurn,recurringActivities);
delete data.transition;data.minutes=360;
chat.at(-1).mes='I leave';data.entry='admit';assert(!(await run()).includes('Stage one')); chat.at(-1).mes='I turn';
data.entry='none';data.here='ratings';
const failedReview=await run();
assert.match(failedReview,/lastConfirmedTime/);assert.match(failedReview,recurringActivities);
data.here='Tom';assert((await run()).includes('Tom'));
const before=calls;
current.extensionSettings={connectionManager:{profiles:[{id:'alt',mode:'cc',model:'test'}]},nocDirector33:{profile:'alt',tokens:3210,npcs:47,ratings:76}};
let sent;
current.ConnectionManagerRequestService={sendRequest:async(...a)=>{sent=a;return {content:JSON.stringify(data)}}};
chat.at(-1).mes='Another turn';assert((await run()).includes('Tom'));
assert.deepEqual(JSON.parse(sent[1][1].content).privateContext,input.privateContext);
assert.equal(sent[0],'alt');assert.equal(sent[2],3210);assert.equal(sent[1][0].content,sharedPolicy);assert.equal(JSON.parse(sent[1][1].content).activityMinutes,47);assert(sent[1][0].content.includes('120 cumulative'));assert.equal(calls,before);
current.extensionSettings.connectionManager.profiles=[];
chat.at(-1).mes='Missing';assert((await run()).includes('lastConfirmedTime'));assert.equal(calls,before);
current.extensionSettings.nocDirector33.soft=false;await run('normal',true);
current.extensionSettings.nocDirector33.enabled=false;assert.equal(await run(),'');
current.extensionSettings.nocDirector33.enabled=true;
current.groupId=1;assert.equal(await run(),'');
current.groupId=null;current.characters=[{}];assert.equal(await run(),'');
current.characters=[{data:{extensions:{noc32:{active:true}}}}];
current.extensionSettings={};
data.minutes=1;
chat.splice(0,chat.length,{mes:'22:11 | Day #1'},{is_user:true,mes:'"Do we leave tomorrow morning?"'});
assert.match(await run(),/T22:12/);
chat.push({mes:'Lights out.'},{is_user:true,mes:'Early morning, I rise and step outside.'});
data.transition='skip';data.minutes=551;
const dawn=await run();
assert.equal(system,sharedPolicy);
assert.equal(input.possibleMissedMorning,true);
assert.match(dawn,/T07:23"\n- day = 2/);
assert.equal(await run('regenerate'),dawn);
chat.push({mes:'Daylight.'},{is_user:true,mes:'I cross the garden.'});
data.transition='scene';data.minutes=1;
assert.match(await run(),/T07:24/);
chat.splice(0,chat.length,{mes:'22:11 | Day #1'},{is_user:true,mes:'I sit down.'});
data.place='Courtyard, morning light';
await run();
chat.push({mes:'A door opens.'},{is_user:true,mes:'"Yes"'});
data.minutes=468;data.transition='skip';
assert.match(await run(),/T06:00"\n- day = 2/);
assert.equal(input.possibleMissedMorning,true);
// The model decides intent and duration. No phrase-based time defaults.
chat.push({mes:'Breakfast.'},{is_user:true,mes:'**(OOC: Skip some time, narrate it.)**'});
data.transition='montage';data.minutes=30;
const montage=await run();
assert.equal(input.history.at(-1).text,chat.at(-1).mes);
assert.match(montage,/T06:30/);
assert.match(montage,/Briefly narrate the 30 elapsed minutes/);
assert.equal(await run('regenerate'),montage);
const plan=chat.at(-1).extra.nocDirector32;
const passage=n=>'Later. <!-- NOC32_REPORT '+JSON.stringify({elapsedMinutes:n})+' -->';
chat.push({mes:passage(45)});
assert.equal(await run('swipe'),montage);
const continuedTurn=await run('continue');
assert.match(continuedTurn,/T06:45/);assert.match(continuedTurn,recurringActivities);
assert.equal(plan.data.minutes,30);
chat.push({is_user:true,mes:'"Yes"'});
data.minutes=1;data.transition='scene';
assert.match(await run(),/T06:46/);
assert.deepEqual(input.previousTiming,{plannedMinutes:30,actualMinutes:45});
assert(!JSON.stringify(input.history).includes('NOC32_REPORT'));
assert.equal(chat.at(-2).mes,passage(45));
// Selected alternative, identical duration, missing, malformed and duplicate reports.
chat.at(-1).mes='I look around.';
for(const [reply,expected] of [[passage(12),'06:13'],[passage(30),'06:31'],['No report','06:31'],[passage(-1),'06:31'],[passage(10081),'06:31'],[passage(1)+passage(2),'06:31'],['<!-- NOC32_REPORT error -->','06:31']]){
 chat.at(-2).mes=reply;
 assert((await run()).includes('T'+expected));
}
// Stories may advance without OOC. A private clarification must not consume time.
chat.push({mes:passage(1440)},{is_user:true,mes:'(OOC: Can you explain the rules?)'});
data.transition='pause';data.minutes=0;
assert.match(await run(),/Meta turn/);
const pausedCalls=calls;
assert.match(await run('regenerate'),/Meta turn/);
assert.equal(calls,pausedCalls);
chat.push({mes:'Explanation.'},{is_user:true,mes:'((Take us to the next scene.))'});
data.transition='skip';data.minutes=2;
const cut=await run();
assert.match(cut,/T06:32"\n- day = 3/);
assert.match(cut,/Open directly/);
assert.equal(input.now.stamp.slice(-5),'06:30');
// A restored chat still resolves a selected reply without a second model call.
chat.push({mes:'Elsewhere, two residents chat. <!-- NOC32_REPORT {"elapsedMinutes":9,"cutaway":true} -->'});
chat.splice(0,chat.length,...JSON.parse(JSON.stringify(chat)));
const cachedCalls=calls;
assert.match(await run('continue'),/T06:39/);
assert.equal(calls,cachedCalls);
assert.match(chat.at(-1).mes,/NOC32_REPORT/);
// Keep public stakes and viewer-only cuts distinct without scripting a reaction.
chat.push({is_user:true,mes:'I wait.'});
data.transition='scene';data.minutes=1;
data.naturalBreak=true;data.visible='The public vote closes at noon.';data.cut='Two residents swap seats outside.';
const publicScene=await run();
assert(publicScene.includes(data.visible)&&publicScene.includes('- optionalCut = "'+data.cut+'"'));
assert(!publicScene.includes(data.beat));
chat.push({mes:'A pause.'},{is_user:true,mes:'I nod.'});
data.visible='-';data.cut='-';
const quiet=await run();
assert(!quiet.includes('- visible =')&&!quiet.includes('- next =')&&!quiet.includes('- optionalCut ='));
assert(quiet.includes('NOC32_REPORT')&&quiet.includes('You own the storytelling.'));
// Ratings alone cannot break an active scene. A recovered drop expires.
const offer='A surprise invitation appears.';
async function checkScene(rating,naturalBreak,entry='none'){
 data.majorResolution=true;
 data.audience=scores(rating);
 chat.push({mes:'The conversation continues.'},{is_user:true,mes:'I listen.'});
 Object.assign(data,{rating,naturalBreak,entry,intervention:offer,producer:'A sufficiently detailed private explanation.',cut:'Elsewhere by the pool.'});
 return run();
}
assert(!(await checkScene(65,true)).includes(offer));
assert(!(await checkScene(65,true)).includes(offer));
const held=await checkScene(55,false,'override');
assert(!held.includes(offer)&&!held.includes('Stage one')&&!held.includes('optionalCut'));
assert.equal(chat.at(-1).extra.nocDirector32.mood,2);assert.match(held,/## Director mood\nTense/);
const recovered=await checkScene(60,true);
assert(!recovered.includes(offer));assert.equal(chat.at(-1).extra.nocDirector32.mood,1);
const waiting=await checkScene(56,false);
assert(!waiting.includes(offer));assert.equal(chat.at(-1).extra.nocDirector32.mood,2);
const event=await checkScene(56,true);
assert(event.includes(offer)&&!event.includes('optionalCut'));
assert.equal(chat.at(-1).extra.nocDirector32.mood,3);assert.match(event,/## Director mood\nChaos/);
assert.match(event,/stage only the explicit authorized surprise/);
assert.equal(input.declineFrom,60);
assert.equal(await run('regenerate'),event);
chat.push({mes:'After the surprise.'},{is_user:true,mes:'"Yes"'});
const inheritedMood=await run();
assert.equal(chat.at(-1).extra.nocDirector32.fast,true);
assert.equal(chat.at(-1).extra.nocDirector32.mood,3);
assert.match(inheritedMood,/## Director mood\nChaos/);
assert.match(inheritedMood,/Continue the consequences/);assert(!inheritedMood.includes(offer));
chat.splice(-2,2);
const aftermath=await checkScene(54,true);
assert(!aftermath.includes(offer));assert.equal(chat.at(-1).extra.nocDirector32.mood,2);
assert.match(aftermath,/## Director mood\nTense/);
const renewedRecovery=await checkScene(61,true);
assert(!renewedRecovery.includes(offer));assert.equal(chat.at(-1).extra.nocDirector32.mood,1);
const renewedEvent=await checkScene(57,true);
assert(renewedEvent.includes(offer));assert.equal(chat.at(-1).extra.nocDirector32.mood,3);
// The previous rating is held between checks, regardless of an invented total.
const saved=()=>chat.at(-1).extra.nocDirector32;
async function assess(audience,minutes,majorResolution=false,protect=false){
 chat.push({mes:'The conversation continues.'},{is_user:true,mes:'I wait.'});
 Object.assign(data,{audience,minutes,majorResolution,protect,naturalBreak:true,rating:1,entry:'none'});
 const msg=await run();
 assert(!msg.includes('audience')&&!msg.includes('majorResolution'));
 return msg;
}
const {ratingLabel,ratingDetails}=vm.runInNewContext(code.slice(code.indexOf('function time('),code.indexOf('function opening('))+code.slice(code.indexOf('function ratingLabel('),code.indexOf('function rate('))+';({ratingLabel,ratingDetails})');
const {directorMood,moodLevel,moodName,moodSummary,moodBrief}=vm.runInNewContext(
 code.slice(code.indexOf('const moodNames='),code.indexOf('// The narrator owns'))+
 ';({directorMood,moodLevel,moodName,moodSummary,moodBrief})');
const moodBase={fast:false,data:{protect:false,naturalBreak:false,entry:'none'}};
const moodSurprise={...moodBase,event:'Surprise',data:{...moodBase.data,naturalBreak:true}};
assert.equal(directorMood(moodBase),1);
assert.equal(directorMood({...moodBase,declineFrom:65}),2);
assert.equal(directorMood({...moodBase,responded:true}),2);
assert.equal(directorMood(moodSurprise),3);
assert.equal(directorMood({...moodSurprise,fast:true}),1);
assert.equal(directorMood({...moodSurprise,data:{...moodSurprise.data,protect:true}}),1);
assert.equal(directorMood({...moodSurprise,data:{...moodSurprise.data,naturalBreak:false}}),1);
assert.equal(directorMood({...moodSurprise,declineFrom:65,data:{...moodSurprise.data,naturalBreak:false}}),2);
const moodOverride={...moodBase,admit:true,data:{...moodBase.data,entry:'override',naturalBreak:true}};
assert.equal(directorMood(moodOverride),3);
assert.equal(directorMood({...moodOverride,data:{...moodOverride.data,entry:'admit'}}),1);
assert.equal(moodLevel(null),1);assert.equal(moodLevel({mood:0}),1);assert.equal(moodLevel({mood:4}),1);
assert.equal(moodLevel({mood:2}),2);assert.equal(moodName({mood:3}),'Chaos');
assert.equal(moodSummary({mood:2}),'Signalling tension without a new twist');
assert.equal(moodSummary({mood:3}),'Explicit production cues only');
assert.match(moodBrief({mood:1,data:{protect:false}}),/^## Director mood\nNeutral/);
const tenseBrief=moodBrief({mood:2,data:{protect:false}});
assert.match(tenseBrief,/Tense/);assert(!tenseBrief.includes('declineFrom'));
assert.match(moodBrief({...moodSurprise,mood:3}),/stage only the explicit authorized surprise/);
const continuedMood=moodBrief({...moodSurprise,mood:3,fast:true});
assert.match(continuedMood,/Continue the consequences/);assert(!continuedMood.includes('stage only'));
assert.equal(moodBrief({...moodSurprise,mood:3,data:{...moodSurprise.data,protect:true}}),'');
assert.equal(ratingLabel(null),'Rating 65/100 ➡️');
assert.equal(ratingLabel(saved()),'Rating 57/100 📉 (-4)');
const oldCheck=saved().checkedAt;
// Small shifts stay held between checks, regardless of an invented total.
await assess(scores(60),10);
assert.equal(saved().data.rating,57);
assert.equal(saved().checkedAt,oldCheck);
assert.equal(ratingLabel(saved()),'Rating 57/100 📉 (-4)');
assert.equal(input.lastAudienceResult.delta,-4);
// A strong measured shift commits before the interval ends and restarts the interval.
await assess(scores(90),20);
assert.equal(saved().data.rating,90);
assert.match(saved().assessment,/Strong shift/);
assert.equal(saved().checkedAt,oldCheck+30);
assert.equal(ratingLabel(saved()),'Rating 90/100 📈 (+33)');
assert.match(ratingDetails(saved()),/Strong shift.*\n.*Live 90 .\+33/);
// The scheduled 120-minute check still applies to small shifts.
await assess(scores(86),119);
assert.equal(saved().data.rating,90);
assert.equal(saved().checkedAt,oldCheck+30);
await assess(scores(86),1);
assert.equal(saved().data.rating,86);
assert.equal(saved().checkedAt,oldCheck+150);
assert.match(ratingDetails(saved()),/120 min.*\n.*Live 86 .-4/);
await assess(scores(90),1,true);
assert.equal(ratingLabel(saved()),'Rating 90/100 📈 (+4)');
assert.equal(saved().checkedAt,oldCheck+151);
assert.match(ratingDetails(saved()),/Major event/);
await assess(scores(94),119);
assert.equal(saved().data.rating,90);
assert.equal(saved().checkedAt,oldCheck+151);
for(const [i,weight] of [25,15,15,15,10,10,5,5].entries()){
 const a=scores(0);
 for(const values of Object.values(a))values[i]=100;
 const msg=await assess(a,1,true,true);
 assert.equal(saved().data.rating,weight);
 assert(!msg.includes(offer)&&!msg.includes('optionalCut')&&msg.includes('uninterrupted'));
 assert(!msg.includes('## Director mood'),'scene protection overrides mood escalation');
 if(i===0)assert.deepEqual(saved().breakdown.channels,{live:30,show:16,social:29});
}
const bad=scores(50);bad.live[0]=101;
chat.push({mes:'A quiet moment.'},{is_user:true,mes:'"Yes"'});
const protectedCalls=calls;
assert((await run()).includes('uninterrupted'));
assert.equal(calls,protectedCalls);
assert(!(await assess(bad,120)).includes(offer));
assert.equal(saved().data.rating,5);
assert.match(saved().assessment,/Invalid scores/);
await assess(scores(100),1);
assert.equal(saved().data.rating,100);
// A strong shift commits immediately and survives a selected narrator report,
// even when the report moves the scheduled check back below the interval threshold.
await assess(scores(50),120);
assert.equal(saved().data.rating,50);
chat.push({mes:passage(100)},{is_user:true,mes:'I wait.'});
data.minutes=19;data.audience=scores(97);
await run();
assert.equal(saved().data.rating,97);
assert.equal(ratingLabel(saved()),'Rating 97/100 📈 (+47)');
await assess(scores(80),1);
assert.equal(saved().data.rating,80);
// Exercise the chat controls against separate metadata stores without a browser.
const fields=[{}, {}, {}, {parentElement:{}}, {}];
const panel={append(){}},out={};
const ui=vm.runInNewContext(code.slice(code.indexOf('const nocFormat='),code.indexOf('function reviewInput('))+
 code.slice(code.indexOf(' const controls='),code.indexOf(" const restoreMode=decisionManager(root"))+';({loadShow,target,show})',
 {get:()=>current,document:{createElement:()=>({querySelectorAll:()=>fields})},chatTitle:{},panel,out,pending:false,backfill(){},resetTraces(){},restoreMode(){},refreshScene(){},hash:()=>1});
const [active,format,description,days,apply]=fields;
assert(active.checked);
current.characters=[{name:'Anyone',data:{description:'PRIVATE unrelated instructions'}}];
current.chatMetadata={unrelated:42};
let persisted;
current.saveMetadata=async()=>{persisted=structuredClone(current.chatMetadata)};
chat.splice(0,chat.length,{mes:'The studio opens.'},{is_user:true,mes:'I walk in.'});
ui.loadShow();
assert(!active.checked);
assert.equal(await run(),'');
active.checked=true;
await apply.onclick();
assert.equal(persisted.unrelated,42);
assert.equal(persisted.nocShow.format,'noc');
current.chatMetadata=JSON.parse(JSON.stringify(persisted));
for(const k of 'VJKMSLRENT')delete data[k];
const cast=['Alex (host)','Alex (chef)','李','Zoë',...Array.from({length:10},(_,i)=>'Guest '+i)].map(name=>({name,status:'PRIVATE in studio'}));
Object.assign(data,{cast,here:'Alex (chef)',place:'Studio',minutes:1,cut:'-',visible:'-',entry:'none',intervention:'-',protect:false,naturalBreak:true});
const generic=await run();
const initialPlan=structuredClone(input.plan);
assert.match(generic,/Villa Mirador/);
assert.match(generic,/You narrate this reality show/);
assert.equal(system,sharedPolicy);
assert.equal(input.showFormat,defaultFormat);
assert.match(generic,/provisionally pair/);
assert.deepEqual(input.plan.pairOrder.slice().sort(),[1,2,3,4,5]);
assert(!system.includes('PRIVATE')&&!system.includes('"V":'));
assert.deepEqual(saved().data.cast,cast);
assert.equal(await run('regenerate'),generic);
format.value='custom';format.onchange();
description.value='Studio bake-off & judging. Six rounds. The narrator establishes the contestants.';
days.value='1,2';await apply.onclick();assert.equal(persisted.nocShow.format,'noc');
days.value='';await apply.onclick();
const custom=await run('regenerate');
assert.match(custom,/Studio bake-off & judging/);
assert.equal(system,sharedPolicy);
assert.equal(input.showFormat,description.value);
assert.equal(input.closedCast,true);
const showSpecific=/Mallorca|Celeste|recoupling|18-day|Wildcard|PRIVATE|paid stream|partner switch|established ex arriving|last two games|pairOrder|Gold Pass|adult contestant/;
assert.equal((system+custom).match(showSpecific)?.[0],undefined);
assert.match(system,/format cannot change time accounting/);
assert.match(custom,/When show rules conflict, use this format/);
assert.match(custom,/You alone create and develop characters/);
assert.match(custom,/Follow all existing NPC record instructions/);
assert(!custom.includes('lastAudienceResult')&&!custom.includes('declineFrom'));
assert(!input.plan.pairs&&!input.plan.pairOrder);
assert.deepEqual(input.plan.dates,[]);
assert.equal(validate(system.slice(system.indexOf('\n{\n'))).audience.total,65);
const preview=vm.runInNewContext(code.replace('globalThis.nocDirector32=','globalThis.testPreview=previewShow;globalThis.nocDirector32=')+';testPreview',{SillyTavern,performance,console});
const stored=JSON.stringify(chat);
const liveGenerate=current.generateRaw;
current.generateRaw=async()=> '{"transition":"pause","minutes":0}';
await assert.rejects(preview(current,{history:10,npcs:30,tokens:2100}),/OOC pause/);
current.generateRaw=liveGenerate;
assert.equal(JSON.stringify(chat),stored);
assert.match(await preview(current,{history:10,npcs:30,tokens:2100}),/Preview · unsaved/);
assert.equal(system,sharedPolicy);
assert.equal(input.preview,true);
assert.equal(input.showFormat,description.value);
assert(!showSpecific.test(system));
assert.deepEqual(input.prior.cast,cast);
assert.equal(JSON.stringify(chat),stored);
// Switching the format must not redraw the original seating or admission dates.
assert.deepEqual(chat[0].extra.nocSeed32,initialPlan);
format.value='noc';format.onchange();await apply.onclick();
await preview(current,{history:10,npcs:30,tokens:2100});
assert.deepEqual(input.plan,initialPlan);
assert.equal(await run('regenerate'),generic);
assert.deepEqual(input.plan,initialPlan);
format.value='custom';format.onchange();await apply.onclick();
assert.equal(await run('regenerate'),custom);
assert.deepEqual(input.plan.dates,[]);
const customCalls=calls;
chat.push({mes:'The timer starts.'});
assert.match(await run('continue'),/You narrate this reality show[\s\S]*Studio bake-off/);
chat.push({is_user:true,mes:'"Yes"'});
assert.match(await run(),/You narrate this reality show[\s\S]*Studio bake-off/);
assert.equal(calls,customCalls);
data.cast=cast.slice(1);
const closed=await checkScene(20,true,'override');
assert(!closed.includes('Stage one'));
assert.deepEqual(input.prior.cast,cast);
assert.deepEqual(saved().data.cast.at(-1),{...cast[0],lastKnown:true});
assert.equal(saved().data.rating,20);
days.value='1, 5';await apply.onclick();
data.cast=cast;
const arrival=await checkScene(30,true,'admit');
assert.match(arrival,/Stage one new adult participant in a role appropriate to this show/);
assert(!showSpecific.test(system+arrival));
assert.deepEqual(input.plan.dates,[1,5]);
assert.equal(saved().data.cast.length,cast.length);
data.cast=[cast[0],cast[0]];
assert.match(await checkScene(35,true),/lastConfirmedTime[\s\S]*You narrate this reality show[\s\S]*Studio bake-off/);
data.transition='pause';data.minutes=0;
assert(!((await run()).includes('Studio bake-off')));
const first=current.chatMetadata;
current.chatMetadata={};id='other';ui.loadShow();
assert(!active.checked&&!ui.target(current));
assert.equal(await run(),'');
current.chatMetadata=first;id='test';ui.loadShow();
assert(active.checked&&format.value==='custom'&&days.value==='1, 5');
current.groupId=5;assert.equal(await run(),'');current.groupId=null;
active.checked=false;await apply.onclick();assert.equal(await run(),'');
current.characters=[{name:'NO OFF-CAMERA 3.2 12345'}];current.chatMetadata={};
assert(ui.target(current)&&ui.show(current).publicFormat===defaultFormat);
// A legacy roster can use a custom show and resume its saved NOC draw.
chat.splice(0,chat.length,{mes:'20:35 | Day #1',extra:{nocSeed32:{pairs:'V/T J/N K/E M/R S/L',dates:[6,12]}}},{is_user:true,mes:'I arrive.'});
const classicPlan=structuredClone(chat[0].extra.nocSeed32);
Object.assign(data,{transition:'scene',minutes:1,cast,entry:'none'});
for(const k of 'VJKMSLRENT')data[k]='PRIVATE';
assert.match(await run(),/V\/T J\/N K\/E M\/R S\/L/);
assert.equal(system,sharedPolicy);
assert.equal(input.showFormat,defaultFormat);
// Reopen a coded save without changing its stored fields.
const coded=saved();
delete coded.data.cast;
delete coded.mood;
coded.data.V='PRIVATE terrace';coded.data.J='PRIVATE kitchen';coded.data.T='-';
coded.showKey=0;
const original=JSON.stringify(coded);
const cachedCount=calls;
const legacyCached=await run('regenerate');
assert.match(legacyCached,/V\/T J\/N K\/E M\/R S\/L/);
assert.match(legacyCached,/## Director mood\nNeutral/);
assert(!('mood' in coded));
assert.equal(calls,cachedCount);
await preview(current,{history:10,npcs:30,tokens:2100});
assert.deepEqual(input.prior.cast,[{name:'Vale',status:coded.data.V},{name:'Jada',status:coded.data.J}]);
assert(!('V' in input.prior));
assert.equal(system,sharedPolicy);
assert.equal(JSON.stringify(coded),original);
current.chatMetadata={nocShow:{enabled:true,format:'custom',description:'A live cooking contest',dates:[4]}};
chat.push({mes:'The studio opens.'},{is_user:true,mes:'"Yes"'});
const switched=await run();
assert.match(switched,/A live cooking contest/);
assert.equal(system,sharedPolicy);
assert.equal(input.closedCast,false);
assert.equal(input.prior.cast[0].name,'Vale');
assert.equal(JSON.stringify(coded),original);
assert(saved().data.cast.some(m=>m.name==='Vale'&&m.lastKnown));
assert(!showSpecific.test(system+switched));
assert.deepEqual(input.plan.dates,[4]);
assert.deepEqual(chat[0].extra.nocSeed32,classicPlan);
// Simulate a 3.4.0 opening overwritten before the update.
chat[0].extra.nocSeed32=structuredClone(saved().seed);
current.chatMetadata.nocShow.format='noc';
chat.push({mes:'The event ends.'},{is_user:true,mes:'"Yes"'});
await run();
assert.deepEqual(input.plan,classicPlan);
assert.deepEqual(saved().seed,classicPlan);
current.chatMetadata={nocShow:{enabled:true,format:'custom',description:'[/NOC32_SCENE]',dates:[]}};
assert(!ui.target(current));
// A numbered opening still selects the same permutation on every card.
const order=vm.runInNewContext(code.slice(code.indexOf('function pairOrder('),code.indexOf('function reviewState('))+';pairOrder');
const permutations=new Set();
for(let n=0;n<120;n++){
 const sequence=Array.from(order(n));
 assert.deepEqual(sequence.slice().sort(),[1,2,3,4,5]);
 permutations.add(sequence.join(''));
}
assert.equal(permutations.size,120);
// The chain cache must reproduce the uncached chain across every mutation.
{
 const fp=vm.runInNewContext(code.slice(code.indexOf('function hash('),code.indexOf('// The show day starts'))+';fingerprint');
 const fresh=rows=>{let h=2166136261;return rows.map(r=>{const v=JSON.stringify([!!r.is_user,r.mes]);for(let i=0;i<v.length;i++)h=Math.imul(h^v.charCodeAt(i),16777619);return h>>>0})};
 const rows=Array.from({length:8},(_,i)=>({is_user:i%2===0,mes:'text '+i}));
 assert.deepEqual([...fp(rows)],fresh(rows));
 assert.deepEqual([...fp(rows)],fresh(rows));
 assert.deepEqual([...fp(rows.slice(0,5))],fresh(rows.slice(0,5)));
 rows[4].mes='edited';
 assert.deepEqual([...fp(rows)],fresh(rows));
 rows.splice(2,1);
 assert.deepEqual([...fp(rows)],fresh(rows));
 rows.splice(1,0,{is_user:true,mes:'inserted'});
 assert.deepEqual([...fp(rows)],fresh(rows));
 assert.deepEqual([...fp(structuredClone(rows))],fresh(rows));
}
current.chatMetadata={};
current.characters[0].data={extensions:{noc32:{active:true,pairIndex:119}}};
chat.splice(0,chat.length,{mes:'The opening.'},{is_user:true,mes:'I arrive.'});
await run();
assert.equal(system,sharedPolicy);
assert.deepEqual(input.plan.pairOrder,[5,4,3,2,1]);
assert.equal(input.showFormat,defaultFormat);
// The same system text and private references go to both review routes.
const privateCard={name:'Morgan',avatar:'Morgan.v2.png',data:{
 description:'PRIVATE history with {{user}}.\nTwo rivals share a secret.',
 personality:'PRIVATE motives',scenario:'A reunion.',system_prompt:'EXCLUDED',
 extensions:{world:'Linked'},character_book:{entries:[{content:'EXCLUDED stale copy'}]}
}};
const privateBooks={
 Chat:{entries:{1:{key:['Absent'],content:'PRIVATE offscreen relationship'},2:{disable:true,content:'EXCLUDED disabled'}}},
 Linked:{entries:{3:{key:['Sibling'],content:'PRIVATE family secret'},4:{content:'PRIVATE offscreen relationship'}}},
 Extra:{entries:[{keys:['Guest'],content:'PRIVATE additional profile'},{enabled:false,content:'EXCLUDED inactive'}]}
};
const untouched=JSON.stringify([privateCard,privateBooks]);
current.characters=[privateCard];
current.chatMetadata={world_info:'Chat',nocShow:{enabled:true,format:'custom',description:'An art show',dates:[]}};
current.powerUserSettings={persona_description_lorebook:'EXCLUDED persona'};
const loads=[];
current.loadWorldInfo=async name=>{loads.push(name);return privateBooks[name]};
const readContext=vm.runInNewContext(code.slice(code.indexOf('async function extraBooks('),code.indexOf('async function request('))+';privateContext');
const refs=await readContext(current,async avatar=>{assert.equal(avatar,privateCard.avatar);return ['Extra','Linked']});
assert.deepEqual(loads,['Chat','Linked','Extra']);
assert.equal(refs.entries.length,3);
assert(!JSON.stringify(refs).includes('EXCLUDED'));
assert.equal(JSON.stringify([privateCard,privateBooks]),untouched);
chat.splice(0,chat.length,{mes:'The studio.'},{is_user:true,mes:'I arrive.'});
loads.length=0;
const privateScene=await run();
assert.equal(system,sharedPolicy);
assert.deepEqual(loads,['Chat','Linked']);
assert.equal(input.privateContext.entries.length,2);
assert.equal(input.privateContext.entries[0].keys[0],'Absent');
assert.equal(input.privateContext.card.description,privateCard.data.description);
assert.equal(input.privateContext.card.personality,privateCard.data.personality);
assert.equal(input.privateContext.card.scenario,privateCard.data.scenario);
assert(!JSON.stringify(input).includes('EXCLUDED'));
assert(!privateScene.includes('family secret')&&!JSON.stringify(chat).includes('family secret'));
const liveContext=input.privateContext;
await run('regenerate');
assert.equal(loads.length,2);
await preview(current,{history:10,npcs:30,tokens:2100});
assert.deepEqual(input.privateContext,liveContext);
assert.equal(system,sharedPolicy);
current.loadWorldInfo=async name=>{if(name==='Chat')throw Error('offline');return {entries:{}}};
await preview(current,{history:10,npcs:30,tokens:2100});
assert.equal(input.privateContext.unavailable,1);
assert.deepEqual(input.privateContext.entries,[]);
const beforeChange=calls;
current.loadWorldInfo=async()=>{id='different';return privateBooks.Chat};
chat.push({mes:'Next scene.'},{is_user:true,mes:'I return.'});
await run('normal',true);
assert.equal(calls,beforeChange);
id='test';
await assert.rejects(preview(current,{history:10,npcs:30,tokens:2100}),/Chat or show changed/);
assert.equal(calls,beforeChange);
id='test';
// A changed destination or source must not receive already collected private input.
let model='first';
current.getChatCompletionModel=()=>model;
current.loadWorldInfo=async()=>{model='second';return privateBooks.Chat};
await run('normal',true);
assert.equal(calls,beforeChange);
model='first';
await assert.rejects(preview(current,{history:10,npcs:30,tokens:2100}),/connection changed/);
assert.equal(calls,beforeChange);
current.loadWorldInfo=async()=>{current.chatMetadata.world_info='Other';return privateBooks.Chat};
await run('normal',true);
assert.equal(calls,beforeChange);
current.chatMetadata.world_info='Chat';
current.extensionSettings={nocDirector33:{profile:'fixed'},connectionManager:{profiles:[{mode:'cc',model:'first',id:'fixed'}]}};
current.loadWorldInfo=async()=>{current.extensionSettings.connectionManager.profiles[0].model='second';return privateBooks.Chat};
const originalSent=sent;
await run('normal',true);
assert.equal(sent,originalSent);
current.extensionSettings={};
// Read the shipped season fixture without changing any character record.
const baseText=fs.readFileSync('_PRESET/NOC32_Preset.html','utf8').split('const base=')[1].split('\n')[0];
const fixture=JSON.parse(baseText.replace(/;$/,''));
current.characters=[fixture];current.chatMetadata={};
const embedded=await readContext(current);
assert.equal(embedded.entries.length,21);
assert.deepEqual(Array.from(embedded.entries,e=>e.content),fixture.data.character_book.entries.map(e=>e.content.trim()));
assert.equal(embedded.card.description,fixture.data.description.trim());
chat.splice(0,chat.length,{mes:'The opening.'},{is_user:true,mes:'I arrive.'});
await run();
assert.equal(system,sharedPolicy);
assert.deepEqual(input.privateContext.entries.map(e=>e.content),fixture.data.character_book.entries.map(e=>e.content.trim()));
assert.equal(input.privateContext.card.description,fixture.data.description.trim());
assert(!JSON.stringify(chat).includes('privateContext'));
// An old contestants-only review must allow a host to join the private continuity list.
assert.match(system,/including hosts and judges/);
assert.match(system,/Entry order alone is not chronology/);
const host={name:'Morgan (host)',status:'Offscreen, activity unknown'};
data.cast=[...cast,host];
chat.push({mes:'The studio is quiet.'},{is_user:true,mes:'I wait.'});
const hostScene=await run();
assert(!hostScene.includes(host.name));
assert.deepEqual(saved().data.cast.find(m=>m.name===host.name),host);
data.cast=cast;
chat.push({mes:'The clock ticks.'},{is_user:true,mes:'I look around.'});
await run();
assert.deepEqual(saved().data.cast.find(m=>m.name===host.name),{...host,lastKnown:true});
// Exercise the scene controls with a small DOM stand-in and mocked reviews.
let sceneBar;
const elements={};
const select=k=>elements[k]??={dataset:{}};
global.document={
 querySelector:()=>({before:b=>sceneBar=b}),getElementById:()=>sceneBar,
 createElement:()=>({style:{},setAttribute(){},querySelector:select})
};
chat.splice(0,chat.length,{mes:'12:00 | Day #1'},{is_user:true,mes:'I arrive.'});
Object.assign(data,{minutes:10,transition:'scene',majorResolution:false,audience:scores(69),
 nextEvent:{stamp:'2025-07-12T14:00',approximate:true}});
await run();
const recalc=select('.noc-recalc'),meter=select('progress'),countdown=select('.noc-countdown');
assert.equal(countdown.textContent,'≈ 1 h 50 min');
assert.equal(select('.noc-clock').textContent,'12:10');
assert.equal(select('.noc-day').textContent,'Day 1');
assert.equal(select('.noc-location').textContent,data.place);
assert.equal(select('.noc-people').textContent,'Nearby · '+data.here);
assert.match(select('.noc-scene-info').textContent,/Day 1 · ≈ 14:00/);
assert.match(select('.noc-scene-info').textContent,/110 min remaining/);
assert.equal(meter.value,10);assert.equal(meter.max,120);
assert.equal(recalc.textContent,'Recalculate rating next turn');
// Direction panel: open, validate, queue, edit, reopen and clear with DOM stand-ins.
const directionToggle=select('.noc-direction-toggle'),directionPanel=select('#noc-direction');
const directionInput=select('#noc-direction-input'),directionSave=select('.noc-direction-save');
const directionClear=select('.noc-direction-clear'),directionStatus=select('#noc-direction-status');
directionToggle.setAttribute=(key,value)=>directionToggle[key]=value;
assert.equal(directionToggle.textContent,'Direct next turn');assert.equal(directionToggle.dataset.queued,'false');
assert.equal(directionPanel.hidden,true);directionToggle.onclick();
assert.equal(directionPanel.hidden,false);assert.equal(directionToggle['aria-expanded'],'true');
directionInput.value='   ';directionSave.onclick();assert.match(directionStatus.textContent,/Enter a direction/);
assert.equal(directionToggle.textContent,'Direct next turn');
directionInput.value='x'.repeat(2001);directionSave.onclick();assert.match(directionStatus.textContent,/2,000 characters/);
directionInput.value='  Build pressure without choosing the response.  ';directionSave.onclick();
assert.equal(directionInput.value,'Build pressure without choosing the response.');
assert.equal(directionToggle.textContent,'Direction queued · Edit');assert.equal(directionToggle.dataset.queued,'true');
assert.equal(directionToggle['aria-controls'],'noc-direction');assert.equal(directionSave.textContent,'Queue instruction');
assert.equal(directionClear.textContent,'Clear');directionToggle.onclick();assert.equal(directionPanel.hidden,true);
directionInput.value='Unsaved draft';directionToggle.onclick();
assert.equal(directionInput.value,'Build pressure without choosing the response.');
directionInput.value='Updated direction';directionSave.onclick();directionToggle.onclick();directionToggle.onclick();
assert.equal(directionInput.value,'Updated direction');assert.equal(directionToggle.textContent,'Direction queued · Edit');
directionClear.onclick();assert.equal(directionInput.value,'');assert.equal(directionToggle.textContent,'Direct next turn');
assert.equal(directionToggle.dataset.queued,'false');assert.match(directionStatus.textContent,/Queued direction cleared/);
directionInput.value='Draft only';directionClear.onclick();assert.equal(directionInput.value,'');
assert.match(directionStatus.textContent,/Draft cleared/);directionToggle.onclick();assert.equal(directionPanel.hidden,true);
recalc.onclick();assert.equal(recalc.textContent,'Rating queued · Cancel');
assert.equal(recalc.dataset.queued,'true');
await run('regenerate');assert.match(recalc.textContent,/queued/);
recalc.onclick();assert.equal(recalc.textContent,'Recalculate rating next turn');
assert.equal(recalc.dataset.queued,'false');
recalc.onclick();
chat.push({mes:'Quiet.'},{is_user:true,mes:'"Yes"'});
data.nextEvent.approximate=false;
assert(!(await run()).includes('14:00'));
assert.equal(saved().assessment,'Manual');
assert.equal(saved().data.rating,69);
assert.equal(meter.value,20);
assert.equal(countdown.textContent,'1 h 40 min');
assert.match(recalc.textContent,/Recalculate/);
chat.push({mes:'Quiet. <!-- NOC32_REPORT {"elapsedMinutes":5} -->'});
await run('continue');
assert.equal(meter.value,15);
assert.equal(select('.noc-score').textContent,'69/100');
assert.equal(select('.noc-trend').textContent,'↑ +4');
assert.match(select('.noc-scene-info').textContent,/Cutaway timer · 15 min/);
assert.match(select('.noc-scene-info').textContent,/120 min remaining/);
assert.match(select('#noc-audience div').textContent,/Manual · Day 1 · 12:15/);
data.nextEvent.stamp='2025-02-31T14:00';
chat.push({is_user:true,mes:'I sit.'});
await run();
assert.equal(meter.hidden,true);
assert.equal(saved().assessment,'Between checks');
// Display-only announcements, including unscheduled and old time-only plans.
const tile=select('.noc-event-title'),start=select('.noc-start'),teaser=select('.noc-preview');
async function announcement(nextEvent,minutes=1){
 data.nextEvent=nextEvent;
 data.minutes=minutes;
 chat.push({mes:'The scene continues.'},{is_user:true,mes:'I look around.'});
 const message=await run();
 assert(!message.includes('Sunset relay')&&!message.includes('Race by the pool'));
}
const relay={title:'Sunset relay',preview:'Race by the pool for the first pick.',stamp:'2025-07-12T19:00',approximate:false};
await announcement(relay);
assert.equal(tile.textContent,relay.title);
assert.equal(teaser.textContent,relay.preview);
assert.equal(start.textContent,'Day 1 · 19:00');
assert.equal(meter.hidden,false);
assert.match(system,/Exclude secrets/);
await announcement({...relay,stamp:'2025-07-13T01:30',approximate:true});
assert.equal(start.textContent,'Day 1 · ≈ 01:30 (night)');
assert.equal(input.prior.nextEvent.title,relay.title);
await announcement({...relay,stamp:null});
assert.equal(tile.textContent,relay.title);
assert.equal(start.textContent,'No time yet');
assert.equal(meter.hidden,true);
assert.equal(countdown.textContent,'');
await announcement({...relay,title:'<script>unsafe</script>'});
assert.equal(tile.textContent,'Next major event');
assert.equal(teaser.textContent,'More details to come.');
assert.equal(meter.hidden,false);
await announcement({...relay,preview:'{{unsafe}}'},400);
assert.equal(teaser.textContent,'More details to come.');
assert.equal(countdown.textContent,'Due now');
assert.equal(meter.value,meter.max);
await announcement(null);
assert.equal(tile.textContent,'Event to be announced');
assert.equal(meter.hidden,true);
delete global.document;
// The selected reply alone confirms a cut. A suggestion or an overdue cue never does.
chat.splice(0,chat.length,{mes:'12:00 | Day #1'},{is_user:true,mes:'I wait.'});
Object.assign(data,{minutes:89,protect:false,naturalBreak:true,cut:'Two residents cook.',entry:'none',intervention:'-'});
assert.match(await run(),/- optionalCut =/);
assert.equal(input.cutawayMinutes,0);
chat.push({mes:'Quiet.'},{is_user:true,mes:'"Yes"'});
data.minutes=1;data.cut='-';
const dueCut=await run();
assert.equal(input.cutawayMinutes,89);
assert.match(dueCut,/- cutaway = .*viewer-only/);
assert.match(dueCut,/"cutaway":true/);
assert.equal(await run('regenerate'),dueCut);
const confirmation='Elsewhere, two residents cook. <!-- NOC32_REPORT {"elapsedMinutes":7,"cutaway":true} -->';
chat.push({mes:confirmation},{is_user:true,mes:'I get up.'});
assert.doesNotMatch(await run(),/- cutaway =/);
assert.equal(input.cutawayMinutes,0);
assert.equal(saved().cutSince,816);
for(const reply of [passage(7),confirmation.replace('true','"true"'),confirmation+confirmation,'Quiet.']){
 chat.at(-2).mes=reply;
 assert.match(await run(),/- cutaway =/);
 assert(input.cutawayMinutes>=90);
}
chat.push({mes:'Quiet.'},{is_user:true,mes:'I sit.'});
data.protect=true;
assert.doesNotMatch(await run(),/- cutaway =/);
chat.push({mes:'Quiet.'},{is_user:true,mes:'I stand.'});
data.protect=false;data.naturalBreak=false;
assert.doesNotMatch(await run(),/- cutaway =/);
chat.push({mes:'Quiet.'},{is_user:true,mes:'I leave.'});
data.naturalBreak=true;
assert.match(await run(),/- cutaway =/);
// Reversing a scheduled rating check also restores the preceding mood.
current.chatMetadata={nocShow:{enabled:true,format:'custom',description:'Mood recovery test',dates:[]}};
current.extensionSettings={};
chat.splice(0,chat.length,{mes:'12:00 | Day #1'},{is_user:true,mes:'I wait.'});
Object.assign(data,{minutes:120,transition:'scene',majorResolution:false,audience:scores(63),
 protect:false,naturalBreak:false,entry:'none',intervention:'-',cut:'-',visible:'-',nextEvent:null});
delete data.clockCorrection;
await run();
const reversalPlan=saved();
assert.equal(reversalPlan.assessment,'120 min');assert.equal(reversalPlan.mood,2);
assert.equal(reversalPlan.beforeCheck.mood,1);
chat.push({mes:'Brief. <!-- NOC32_REPORT {"elapsedMinutes":1} -->'});
const reversedMood=await run('continue');
assert.match(reversedMood,/## Director mood\nNeutral/);
assert.doesNotMatch(reversedMood,/## Director mood\nTense/);
assert.equal(reversalPlan.mood,2,'Continue leaves the saved plan unchanged');
console.log('PASS. Expected warnings for negative cases.');
})().catch(e=>{console.error(e);process.exitCode=1});
