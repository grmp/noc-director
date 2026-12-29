// Mocked structural check for the streaming Thinking display in the review progress popup.
// Run from the repository root: node thinking-smoke.cjs
const assert=require('assert');
const fs=require('fs');
const vm=require('vm');
process.chdir(__dirname);
const code=fs.readFileSync('index.js','utf8');

// Extract the request function for isolated testing.
const requestSrc=code.slice(code.indexOf("async function effortOverride"),code.indexOf("async function request(")).replace("await import('../../../../lib.js')","{yaml:JSON}")+code.match(/async function request\(c,o,system,prompt,limit=o\.tokens,trace,onThinking\)\{[\s\S]*?\n\}\n/)[0];

// Dependencies used by request (defined directly to avoid regex extraction issues).
const prelude=`
function problem(label){return Object.assign(new Error(label),{publicMessage:label})}
const profiles=c=>(c.extensionSettings?.connectionManager?.profiles||[]).filter(p=>p.id&&p.model&&(c.CONNECT_API_MAP?.[p.api]?.selected==='openai'||(!c.CONNECT_API_MAP?.[p.api]&&p.mode==='cc')));
`;

function makeContext(sendRequest){
 const sandbox={console};
 vm.createContext(sandbox);
 vm.runInContext(prelude+'\n'+requestSrc,sandbox);
 const c={
  mainApi:'openai',
  extensionSettings:{connectionManager:{profiles:[{id:'p1',model:'m',api:'openai',mode:'cc'}]}},
  CONNECT_API_MAP:{openai:{selected:'openai'}},
  ConnectionManagerRequestService:{sendRequest},
 };
 return {sandbox,c};
}

async function run(){
 // --- Test 1: Streaming with native reasoning ---
 {
  const thinking=[];
  const chunks=[
   {text:'',state:{reasoning:'Let me analyze'}},
   {text:'',state:{reasoning:'Let me analyze the scene'}},
   {text:'{"minutes":5',state:{reasoning:'Let me analyze the scene'}},
   {text:'{"minutes":5,"transition":"scene"}',state:{reasoning:'Let me analyze the scene'}},
  ];
  const {sandbox,c}=makeContext(async(id,msgs,limit,opts)=>{
   assert.equal(opts.stream,true,'stream flag should be true when onThinking is set');
   return async function*(){for(const chunk of chunks)yield chunk;};
  });
  const result=await sandbox.request(c,{profile:'p1',tokens:100,debug:false},'sys','prompt',100,null,t=>thinking.push(t));
  assert.equal(result,'{"minutes":5,"transition":"scene"}');
  assert.deepEqual(thinking,['Let me analyze','Let me analyze the scene']);
  console.log('Test 1 PASS: native reasoning streams cumulatively');
 }

 // --- Test 2: Streaming with <think> tags in content ---
 {
  const thinking=[];
  const chunks=[
   {text:'<think>Let me',state:{reasoning:''}},
   {text:'<think>Let me think</think>{"minutes":5',state:{reasoning:''}},
   {text:'<think>Let me think</think>{"minutes":5,"transition":"scene"}',state:{reasoning:''}},
  ];
  const {sandbox,c}=makeContext(async()=>async function*(){for(const chunk of chunks)yield chunk;});
  const result=await sandbox.request(c,{profile:'p1',tokens:100,debug:false},'sys','prompt',100,null,t=>thinking.push(t));
  assert.equal(result,'<think>Let me think</think>{"minutes":5,"transition":"scene"}');
  assert.deepEqual(thinking,['Let me','Let me think']);
  console.log('Test 2 PASS: <think> tags extracted from streaming content');
 }

 // --- Test 3: Fallback when streaming fails before any chunks ---
 {
  const thinking=[];
  let calls=0;
  const {sandbox,c}=makeContext(async(id,msgs,limit,opts)=>{
   calls++;
   if(opts.stream)throw new Error('Streaming not supported');
   return {content:'{"minutes":5}',reasoning:'Fallback reasoning'};
  });
  const result=await sandbox.request(c,{profile:'p1',tokens:100,debug:false},'sys','prompt',100,null,t=>thinking.push(t));
  assert.equal(result,'{"minutes":5}');
  assert.equal(calls,2,'should fall back to non-streaming');
  console.log('Test 3 PASS: falls back to non-streaming on streaming failure');
 }

 // --- Test 4: No onThinking -> non-streaming path unchanged ---
 {
  const {sandbox,c}=makeContext(async(id,msgs,limit,opts)=>{
   assert.equal(opts.stream,false,'stream flag should be false without onThinking');
   return {content:'{"minutes":5}'};
  });
  const result=await sandbox.request(c,{profile:'p1',tokens:100,debug:false},'sys','prompt',100,null);
  assert.equal(result,'{"minutes":5}');
  console.log('Test 4 PASS: non-streaming path unchanged without onThinking');
 }

 // --- Test 5: generateRaw path unaffected ---
 {
  const sandbox={console};
  vm.createContext(sandbox);
  vm.runInContext(prelude+'\n'+requestSrc,sandbox);
  const c={mainApi:'openai',generateRaw:async()=>'{"minutes":5}'};
  const result=await sandbox.request(c,{profile:'',tokens:100,debug:false},'sys','prompt',100,null,()=>{});
  assert.equal(result,'{"minutes":5}');
  console.log('Test 5 PASS: generateRaw path unaffected by onThinking');
 }

 // --- Test 6: Streaming error mid-stream propagates (no fallback) ---
 {
  let calls=0;
  const {sandbox,c}=makeContext(async(id,msgs,limit,opts)=>{
   calls++;
   if(opts.stream){
    return async function*(){
     yield {text:'partial',state:{reasoning:'thinking'}};
     throw new Error('Stream broken');
    };
   }
   return {content:'{"minutes":5}'};
  });
  try{
   await sandbox.request(c,{profile:'p1',tokens:100,debug:false},'sys','prompt',100,null,()=>{});
   assert.fail('should have thrown');
  }catch(err){
   assert.equal(err.message,'Stream broken');
   assert.equal(calls,1,'should not fall back after streaming started');
   console.log('Test 6 PASS: mid-stream errors propagate without fallback');
  }
 }

 // --- Test 7: reasoningEffort=auto sends empty overridePayload ---
 {
  let capturedPayload=null;
  const {sandbox,c}=makeContext(async(id,msgs,limit,opts,overridePayload)=>{
   capturedPayload=overridePayload;
   return {content:'{"minutes":5}'};
  });
  await sandbox.request(c,{profile:'p1',tokens:100,debug:false,reasoningEffort:'auto'},'sys','prompt',100,null);
  assert.deepEqual(capturedPayload,{},'auto should send empty overridePayload');
  console.log('Test 7 PASS: reasoningEffort=auto sends no reasoning_effort override');
 }

 // --- Test 8: reasoningEffort=high passes reasoning_effort in overridePayload ---
 {
  let capturedPayload=null;
  const {sandbox,c}=makeContext(async(id,msgs,limit,opts,overridePayload)=>{
   capturedPayload=overridePayload;
   return {content:'{"minutes":5}'};
  });
  await sandbox.request(c,{profile:'p1',tokens:100,debug:false,reasoningEffort:'high'},'sys','prompt',100,null);
  assert.deepEqual(capturedPayload,{reasoning_effort:'high'});
  console.log('Test 8 PASS: reasoningEffort=high passes reasoning_effort=high');
 }

 // --- Test 9: reasoningEffort is passed in streaming path too ---
 {
  let capturedPayload=null;
  const {sandbox,c}=makeContext(async(id,msgs,limit,opts,overridePayload)=>{
   capturedPayload=overridePayload;
   return async function*(){yield {text:'{"minutes":5}',state:{reasoning:''}};};
  });
  await sandbox.request(c,{profile:'p1',tokens:100,debug:false,reasoningEffort:'medium'},'sys','prompt',100,null,()=>{});
  assert.deepEqual(capturedPayload,{reasoning_effort:'medium'});
  console.log('Test 9 PASS: reasoningEffort passed in streaming path');
 }

 // --- Test 10: missing reasoningEffort (legacy config) sends empty overridePayload ---
 {
  let capturedPayload=null;
  const {sandbox,c}=makeContext(async(id,msgs,limit,opts,overridePayload)=>{
   capturedPayload=overridePayload;
   return {content:'{"minutes":5}'};
  });
  await sandbox.request(c,{profile:'p1',tokens:100,debug:false},'sys','prompt',100,null);
  assert.deepEqual(capturedPayload,{},'missing reasoningEffort should send empty overridePayload');
  console.log('Test 10 PASS: missing reasoningEffort (legacy) sends no override');
 }

 // --- Test 11: reasoningEffort=none is sent explicitly in both request modes ---
 for(const stream of [false,true]){
  let capturedPayload=null;
  const {sandbox,c}=makeContext(async(id,msgs,limit,opts,overridePayload)=>{
   capturedPayload=overridePayload;
   if(stream)return async function*(){yield {text:'{"minutes":5}',state:{reasoning:''}};};
   return {content:'{"minutes":5}'};
  });
  await sandbox.request(c,{profile:'p1',tokens:100,debug:false,reasoningEffort:'none'},'sys','prompt',100,null,stream?()=>{}:null);
  assert.deepEqual(capturedPayload,{reasoning_effort:'none'});
 }
 console.log('Test 11 PASS: reasoningEffort=none sends reasoning_effort=none in both request modes');

 // JSON fixtures are a YAML subset. Simulate ST's final serialization after profile resolution.
 for(const source of ['openrouter','custom'])for(const stream of [false,true]){
  const custom=source==='custom';
  const params={include_body:'{"temperature":0.4,"reasoning_effort":"high","reasoning":{"enabled":false,"effort":"high","max_tokens":20,"exclude":true}}',exclude_body:'["seed","reasoning_effort","reasoning.effort"]',include_headers:'unchanged'};
  const profile=custom?{custom_include_body:params.include_body,custom_exclude_body:params.exclude_body}:{additional_parameters:params};
  const original=JSON.stringify(profile);
  let body;
  const {sandbox,c}=makeContext(async(id,messages,limit,options,override)=>{
   body=JSON.parse(JSON.stringify({...profile,reasoning_effort:'high',...override}));
   return {content:'OK'};
  });
  c.CONNECT_API_MAP.openai.source=source;
  for(const [level,value] of Object.entries({auto:'high',none:'none',min:'minimal',low:'low',medium:'medium',high:'high',max:'xhigh'})){
   await sandbox.request(c,{profile:'p1',reasoningEffort:level},'sys','prompt',100,null,stream?()=>{}:null);
   assert.equal(body.reasoning_effort,value);
   assert.equal(JSON.stringify(profile),original);
   if(level==='auto'){assert.deepEqual(body,{...profile,reasoning_effort:'high'});continue}
   const include=JSON.parse(custom?body.custom_include_body:body.additional_parameters.include_body);
   const fields=Object.assign({},...[include].flat());
   assert.equal(fields.temperature,0.4);
   assert.deepEqual(fields.reasoning,{exclude:true});
   assert.equal(fields.reasoning_effort,custom?value:undefined);
   const exclusions=JSON.parse(custom?body.custom_exclude_body:body.additional_parameters.exclude_body);
   assert(exclusions.includes('seed')&&!exclusions.includes(custom?'reasoning_effort':'reasoning.effort'));
  }
 }
 console.log('Profile precedence PASS: OpenRouter and Custom, all levels, both request modes');
 console.log('All thinking smoke tests passed.');
}
run().catch(e=>{console.error('FAIL:',e);process.exit(1)});
