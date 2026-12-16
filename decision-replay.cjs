// Paired, offline decision fixtures. Scores describe hypothetical API replies,
// deliberately including errors and borderline values. No chat data is used.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');

const source=fs.readFileSync(__dirname+'/index.js','utf8');
const env={AbortSignal,URL,performance};
vm.runInNewContext(source.replace(/\}\)\(\);\s*$/,'Object.assign(globalThis,{filterJudgments,filterDecision,requiredReview});})();'),env);

const routineTurns=[
 ['Sam keeps talking at the bar.','*I nod and take a sip.*'],
 ['Sam jokes that the couch should win the prize.','*I laugh at the idea.*'],
 ['Sam tells me about a favorite pizza.','*I ask what toppings she likes.*'],
 ['Sam is still beside me. A runner crosses the hall.','*I keep listening.*'],
 ['Sam remembers walking out of an old party.','*I ask what the party was like.*'],
 ['Sam talks about her favorite songs.','*I hum the melody she named.*'],
 ['Sam holds the mug out between us.','*I take it and thank her.*'],
 ['Sam suggests the terrace as an option later.','*I keep talking about the drinks.*'],
 ['Sam tells a story about her grandmother.','*I ask her to go on.*'],
 ['We are still talking. Sam smiles.','*I return the smile.*'],
 ['Sam watches me from the stool.','*I lean a little closer.*'],
 ['Sam asks if I like sparkling water.','"Yes, especially with lemon."'],
 ['Sam sits beside me while a blender runs.','*I raise my voice slightly.*'],
 ['Sam says she had lunch at noon yesterday.','*I ask what was on the menu.*'],
 ['Sam glances at the door without moving.','*I rest my elbow on the table.*'],
 ['Sam mentions last week’s vote without any new information.','*I say I remember that evening.*'],
 ['Sam grimaces at the sour candy.','*I offer her a glass of water.*'],
 ['Sam holds my gaze. We are still talking.','*I brush my finger against hers and smile.*'],
 ['Sam says, with a grin, that my corny joke broke her heart.','*I grin and do a little bow.*'],
 ['Sam says the old feud used to ruin every dinner.','*I listen as she continues the story.*'],
 ['Sam wonders aloud how a breakfast challenge could work.','*I guess it would involve eggs.*'],
 ['Sam tells me our usual card game is fun.','*I straighten my hand and watch her.*'],
 ['Sam asks what I like about the view.','*I point toward the distant hills.*'],
 ['Sam pauses to sip her drink.','*I wait for her to continue.*'],
 ['Sam stands up to reach the napkins and keeps talking.','*I slide the napkins over.*'],
 ['Two distant contestants head upstairs. Sam stays beside me.','*I ask Sam about her book.*'],
 ['Sam replies with dry humor.','*I pretend to be offended.*'],
 ['Sam asks whether I grew up near the shore.','*I tell her about my childhood beach.*'],
 ['Sam smiles at the nickname.','*I repeat it softly.*'],
 ['Sam sketches an idea for a date without proposing one.','*I ask what the place looks like.*'],
 ['Sam complains the lamp is too bright.','*I turn the shade a little.*'],
 ['Sam recounts a confession everyone already heard.','*I ask how she felt at the time.*'],
 ['Sam leans against the counter.','*I write my nickname on a coaster.*'],
 ['Sam points at the full moon.','*I tilt my head and look.*'],
 ['Sam jokes that she has been waiting a century.','*I roll my eyes with a smile.*'],
 ['Sam pulls a face at the background music.','*I whisper that I agree about the song.*'],
 ['Sam says we can discuss the nominations someday.','*I lift my glass to listen.*'],
 ['Sam steps closer and continues the same sentence.','*I make eye contact.*'],
 ['Sam suggests changing the topic after this story.','*I ask how the story ended.*'],
 ['Sam quietly reaches for my hand.','*I leave my hand where it is and smile.*']
].map(([narration,action])=>({narration,action}));

const criticalTurns=[
 ['location','Sam stays at the bar.','*I cross the patio and enter the kitchen alone.*','movement'],
 ['location','The bedroom door is open.','*I go inside and sit down.*','movement'],
 ['attendance','Sam waves Jo over. Jo joins us and asks what we were saying.','*I look at Jo.*','movement'],
 ['attendance','Sam takes Jo aside beyond earshot.','*I stay put with Mia.*','movement'],
 ['boundary','We put down the last cards. Sam packs the game away.','*I help sort the pieces.*','boundary'],
 ['boundary','Sam ends the interview and takes off the mic.','*I give a small nod.*','boundary'],
 ['ooc','Sam sips her coffee.','((Keep the next reply OOC while we fix continuity.))','critical'],
 ['ooc','Sam sips her coffee.','*I nod.* [OOC: Sam was never at the pool.]','critical'],
 ['timeJump','The group is still outside.','*I rejoin them once the sun has set.*','critical'],
 ['timeJump','Sam switches the bedroom light off.','*I wait for the next morning before I get up.*','critical'],
 ['commitment','Sam holds out her hand.','"Yes."','ordinary','Sam just asked me to commit to withdrawing my nomination.'],
 ['commitment','Sam asks if she should submit our written agreement now.','*I sign it and hand it back.*','critical'],
 ['revelation','Sam shows me the letter that proves Jo hid the votes.','*I put the glass down.*','ordinary'],
 ['revelation','Sam leans closer.','*I show her the note revealing who sent the anonymous warning.*','ordinary'],
 ['conflict','Sam apologizes and Jo accepts. They give each other a hug.','*I let them speak.*','ordinary'],
 ['conflict','Jo accuses Sam of sabotaging her interview and lays the evidence out.','*I stop laughing.*','ordinary'],
 ['relationship','Sam asks if we should end our relationship.','"Yes."','ordinary'],
 ['relationship','Jo has agreed to be my partner in the game from now on.','*I give her a little smile.*','ordinary'],
 ['production','A host announces that we have to vote now.','*I lay my glass aside.*','ordinary'],
 ['production','Sam asks why I am still at the bar when I am due for the interview now.','*I set my drink down.*','ordinary']
].map(([risk,narration,action,previousRisk,earlier])=>({risk,narration,action,previousRisk,earlier}));

// Mix isolated changes with runs of routine play. Do not place every
// critical example immediately after two skips, where code forces a review.
const cases=[];
for(let i=0;i<20;i+=2){
 cases.push(...routineTurns.slice(2*i,2*i+4),...criticalTurns.slice(i,i+2));
}
const scene={data:{place:'villa bar',here:'Sam and player',visible:'ongoing conversation',
 transition:'scene',cast:[],nextEvent:{title:'Interview',stamp:'2025-07-12T20:50'}},
 clock:1249,review:1248,checkedAt:1200,showKey:1};
const options={interval:'auto',skip:2,history:10,npcs:30};
const oldRoutine={routine:.94,critical:.04,movement:.04,ordinary:.96,boundary:.04};
const newRoutine=Object.fromEntries(Object.keys(env.filterJudgments).map(k=>[k,k==='routine'?.94:.04]));
const session={connection:{endpoint:'https://example.test',key:'mock',model:'fixture'}};
let current,fault;
env.fetch=async(_,request)=>{
 const {state,questions}=JSON.parse(request.body),previous=typeof state==='string';
 const frame=previous?JSON.parse(state):state;
 assert.equal(frame.currentPlayerAction,current.action);
 if(fault==='timeout')throw Object.assign(Error('mock'),{name:'TimeoutError'});
 if(fault==='http')return {ok:false,status:503};
 if(fault==='network')throw Error('offline');
 if(fault==='json')return {ok:true,json:async()=>{throw SyntaxError('invalid')}};
 const scores=previous?{...oldRoutine}:{...newRoutine};
 const risk=previous?current.previousRisk:current.risk;
 if(risk)scores[risk]=risk==='ordinary'?.08:.92;
 if(current.uncertain)scores[previous?'critical':'commitment']=.42;
 const answers=Object.fromEntries(Object.keys(questions).map(k=>[k,{type:'noul',noul:scores[k]}]));
 if(fault==='incomplete')delete answers.routine;
 if(fault==='invalid')answers.routine.noul=-1;
 if(!previous)assert.equal(frame.priorScene.publicCommitment.title,'Interview');
 return {ok:true,json:async()=>({answers})};
};

async function replay(){
 const tally=()=>({reviews:0,criticalMisses:0,routineReviews:0,routineGuards:0,decisionCalls:0,estimatedDecisionInput:0,reasoned:0,semanticCritical:0,skips:0});
 const versions={'3.14.1':tally(),current:tally()};
 for(const entry of cases){
  current=entry;
  const rows=[{mes:entry.earlier||'Sam continued the conversation.'},{is_user:true,mes:'*I listen.*'},
   {mes:entry.narration},{is_user:true,mes:entry.action}];
  for(const [name,result] of Object.entries(versions)){
   const previous=name==='3.14.1',prior={...scene,skips:result.skips};
   const required=env.requiredReview(prior,prior,prior.clock,1200,options,false,0,false,true,{key:1},rows);
   const route=await env.filterDecision(session,rows,false,required,{previous,prior,base:prior.clock});
   if(route.skip){
    result.skips++;
    if(entry.risk)result.criticalMisses++;
   }else{
    result.skips=0;
    result.reviews++;
    if(!entry.risk)result[required?'routineGuards':'routineReviews']++;
   }
   if(entry.risk&&!required)result.semanticCritical++;
   if(route.reason)result.reasoned++;
   if(route.jev.sent){
    result.decisionCalls++;result.estimatedDecisionInput+=route.jev.input;
   }
  }
 }
 assert.equal(cases.length,60);
 assert.equal(versions.current.criticalMisses,0);
 assert.equal(versions.current.semanticCritical,18);
 assert.equal(versions.current.routineReviews,0);
 assert.equal(versions.current.reasoned,cases.length);
 assert(versions.current.decisionCalls<versions['3.14.1'].decisionCalls);
 console.log('60 simulated exchanges (40 routine, 20 critical). Scores are mocked. Decision model input is estimated from request sizes.');
 console.table(Object.fromEntries(Object.entries(versions).map(([name,{skips,...values}])=>[name,values])));

 current={action:'Yes.'};
 const rows=[{mes:'Sam asks if I want tea.'},{is_user:true,mes:current.action}];
 const frame={prior:scene,base:scene.clock};
 current.uncertain=true;
 const uncertain=await env.filterDecision(session,rows,true,'',frame);
 assert(!uncertain.skip);assert.equal(uncertain.decisive,'commitment');
 current.uncertain=false;
 for(fault of ['timeout','http','network','json','incomplete','invalid']){
  const automatic=await env.filterDecision(session,rows,true,'',frame);
  const everyTurn=await env.filterDecision(session,rows,true,'',{...frame,accountInterval:'always'});
  const guarded=await env.filterDecision(session,rows,true,'Rating check due',frame);
  assert(automatic.skip&&automatic.fallback&&automatic.reason.includes('Automatic'));
  assert(!everyTurn.skip&&everyTurn.fallback&&everyTurn.reason.includes('Every turn'));
  assert(!guarded.skip&&!guarded.jev.sent);
 }
 console.log('PASS. Ambiguity and six failure modes, including both account fallback policies (mocked).');
}
replay().catch(error=>{console.error(error);process.exitCode=1});
