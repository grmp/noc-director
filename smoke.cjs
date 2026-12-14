const assert=require('node:assert/strict'),fs=require('fs'),vm=require('vm');
process.chdir(__dirname);
const code=fs.readFileSync('index.js','utf8');
// Exercise the real change handler and reload serialized settings.
{
 const ctx={extensionSettings:{},saveSettingsDebounced(){}}, fields={};
 const sandbox={get:()=>ctx,fields,panel:{append(){}},out:{},document:{createElement:()=>({style:{},append(){}})}};
 const reload=vm.runInNewContext(code.slice(code.indexOf('const defaults='),code.indexOf('const config='))+code.match(/const config=.*;/)[0]+
  code.slice(code.indexOf(' function save(k,value)'),code.indexOf(" field('enabled'"))+
  "field('skip','Short turns to skip',[0,8]); (c)=>config(c).skip",sandbox);
 for(const [input,expected] of [[0,0],[8,8],[9,8],[NaN,2]]){
  fields.skip.valueAsNumber=input;
  fields.skip.onchange();
  assert.equal(fields.skip.value,String(expected));
  assert.equal(reload(JSON.parse(JSON.stringify(ctx))),expected);
 }
}
const lots=JSON.parse(code.match(/const draws=(.*);/)[1]);
assert.deepEqual([0,1,2,3].map(n=>lots.filter(x=>x.length===n).length),[2,7,10,1]);
const scores=n=>({live:Array(8).fill(n),show:Array(8).fill(n),social:Array(8).fill(n)});
let data={audience:scores(65),minutes:360,entry:'none',rating:60,place:'bar',here:'Selin',visible:'glass',beat:'PRIVATE tentative reaction',cut:'-',producer:'PRIVATE',game:'PRIVATE',media:'PRIVATE',fans:'PRIVATE',castLog:'PRIVATE',open:'PRIVATE',others:'PRIVATE',recent:'PRIVATE'};
for(let k of 'VJKMSLRENT')data[k]='PRIVATE';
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
current.characters[0].data.description='Villa </world_reference> & {{user}}<continuity>PRIVATE';
let a=await run();assert(a.includes('02:35'));assert.equal(await run('regenerate'),a);assert.equal(calls,1);
assert.match(system, /<world_reference>\nVilla &lt;\/world_reference&gt; &amp; Player\n<\/world_reference>$/);
assert.equal((system.match(/^## \d+\./gm)||[]).length,7);
assert.equal((system.match(/<example>/g)||[]).length,3);
assert(system.includes('Every 30 minutes')&&!system.includes('[activity interval]'));
assert.match(a,/## Scene context[\s\S]*\n- time = [^\n]+\n- day = 1[\s\S]*## Timing[\s\S]*## Narration/);
// Check both response templates against the real validator.
const validate=vm.runInNewContext(code.slice(code.indexOf('const codes='),code.indexOf('function ratingLabel('))+';validate');
assert.equal(validate(system.match(/\{"transition":"pause".*?\}/)[0]).transition,'pause');
const example=validate(system.slice(system.indexOf('\n{\n'),system.indexOf('\n\n## World reference')));
assert.equal(example.audience.total,65);
assert.equal(example.transition,'scene');
assert(!a.includes('- next =')&&!a.includes('optionalCut'));
assert(a.includes('You own the storytelling.'));
assert(a.includes('- visible = "glass"'));
chat.push({mes:'Hello'});assert.equal(await run('swipe'),a);
chat.push({is_user:true,mes:'"Yes"'});assert((await run()).includes('02:36'));assert.equal(calls,1);
chat.at(-1).mes='OOC: test';data.transition='pause';data.minutes=0;
assert.match(await run(),/Meta turn/);
delete data.transition;data.minutes=360;
chat.at(-1).mes='I leave';data.entry='admit';assert(!(await run()).includes('Stage one')); chat.at(-1).mes='I turn';
data.entry='none';data.here='ratings';assert((await run()).includes('lastConfirmedTime'));
data.here='Tom';assert((await run()).includes('Tom'));
const before=calls;
current.extensionSettings={connectionManager:{profiles:[{id:'alt',mode:'cc',model:'test'}]},nocDirector33:{profile:'alt',tokens:3210,npcs:47,ratings:76}};
let sent;
current.ConnectionManagerRequestService={sendRequest:async(...a)=>{sent=a;return {content:JSON.stringify(data)}}};
chat.at(-1).mes='Another turn';assert((await run()).includes('Tom'));
assert.equal(sent[0],'alt');assert.equal(sent[2],3210);assert(sent[1][0].content.includes('47 minutes'));assert(sent[1][0].content.includes('120 cumulative'));assert.equal(calls,before);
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
const dawn=await run();
assert.match(system,/<\/world_reference>\n\n## Overnight timing[\s\S]*at least 468 minutes/);
assert.match(dawn,/T06:00"\n- day = 2/);
assert.equal(await run('regenerate'),dawn);
chat.push({mes:'Daylight.'},{is_user:true,mes:'I cross the garden.'});
assert.match(await run(),/T06:01/);
chat.splice(0,chat.length,{mes:'22:11 | Day #1'},{is_user:true,mes:'I sit down.'});
data.place='Courtyard, morning light';
await run();
chat.push({mes:'A door opens.'},{is_user:true,mes:'"Yes"'});
assert.match(await run(),/T06:00"\n- day = 2/);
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
assert.match(await run('continue'),/T06:45/);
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
chat.push({mes:passage(9)});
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
assert(!(await checkScene(60,true)).includes(offer));
assert(!(await checkScene(56,false)).includes(offer));
const event=await checkScene(56,true);
assert(event.includes(offer)&&!event.includes('optionalCut'));
assert.equal(input.declineFrom,60);
assert.equal(await run('regenerate'),event);
assert(!(await checkScene(54,true)).includes(offer));
assert(!(await checkScene(61,true)).includes(offer));
assert((await checkScene(57,true)).includes(offer));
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
assert.equal(ratingLabel(null),'Rating 65/100 ➡️');
assert.equal(ratingLabel(saved()),'Rating 57/100 📉 (-4)');
const oldCheck=saved().checkedAt;
await assess(scores(90),119);
assert.equal(saved().data.rating,57);
assert.equal(saved().checkedAt,oldCheck);
assert.equal(ratingLabel(saved()),'Rating 57/100 📉 (-4)');
assert.equal(input.lastAudienceResult.delta,-4);
await assess(scores(90),1);
assert.equal(saved().data.rating,90);
assert.equal(saved().checkedAt,oldCheck+120);
assert.equal(ratingLabel(saved()),'Rating 90/100 📈 (+33)');
assert.match(ratingDetails(saved()),/120 min.*\n.*Live 90 .\+33/);
await assess(scores(90),1,true);
assert.equal(ratingLabel(saved()),'Rating 90/100 ➡️');
assert.equal(saved().checkedAt,oldCheck+121);
assert.match(ratingDetails(saved()),/Major event/);
await assess(scores(10),119);
assert.equal(saved().data.rating,90);
assert.equal(saved().checkedAt,oldCheck+121);
for(const [i,weight] of [25,15,15,15,10,10,5,5].entries()){
 const a=scores(0);
 for(const values of Object.values(a))values[i]=100;
 const msg=await assess(a,1,true,true);
 assert.equal(saved().data.rating,weight);
 assert(!msg.includes(offer)&&!msg.includes('optionalCut')&&msg.includes('uninterrupted'));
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
// The selected narrator report can move a scheduled check back below threshold.
await assess(scores(50),120);
assert.equal(saved().data.rating,50);
chat.push({mes:passage(100)},{is_user:true,mes:'I wait.'});
data.minutes=19;data.audience=scores(40);
await run();
assert.equal(saved().data.rating,100);
assert.equal(ratingLabel(saved()),'Rating 100/100 📈 (+95)');
await assess(scores(80),1);
assert.equal(saved().data.rating,80);
console.log('PASS. Expected warnings for negative cases.');
})().catch(e=>{console.error(e);process.exitCode=1});
