const assert = require('node:assert/strict');
const fs = require('node:fs');
const source = fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
const start=source.indexOf('async function importSave(el)'), end=source.indexOf('function render(',start);
assert.ok(start>=0 && end>start);
const code=source.slice(start,end);

async function run(code,assert){
 const KEY='toril-v02-profile', original=JSON.stringify({gold:100}), incoming={gold:350};
 for(const scenario of ['success','invalid','cancel','backup-quota','write-quota','concurrent']){
  const map=new Map([[KEY,original]]), notices=[];
  let renders=0, confirms=0;
  const localStorage={getItem:k=>map.get(k)??null,setItem(k,v){
   if(scenario==='backup-quota'&&k===KEY+':pre-import'||scenario==='write-quota'&&k===KEY)throw Error('quota');
   map.set(k,v);
   if(scenario==='concurrent'&&k===KEY+':pre-import')map.set(KEY,'concurrent');
  }};
  const prepareSavedProfile=x=>{if(!Number.isFinite(x.gold))throw Error('invalid');return x};
  const torilConfirm=async()=>{confirms++;return scenario!=='cancel'};
  const torilNotice=(...args)=>notices.push(args);
  const render=()=>renders++;
  const api=new Function('KEY','localStorage','prepareSavedProfile','torilConfirm','torilNotice','render','let state={gold:100},saveOK=false,game={},torilPlayback=0;'+code+';return {importSave,inspect:()=>({state,saveOK,game,torilPlayback})}')(KEY,localStorage,prepareSavedProfile,torilConfirm,torilNotice,render);
  await api.importSave({files:[{text:async()=>scenario==='invalid'?'{}':JSON.stringify(incoming)}]});
  if(scenario==='success'){
   assert.deepEqual(api.inspect(),{state:incoming,saveOK:true,game:null,torilPlayback:1});
   assert.equal(map.get(KEY),JSON.stringify(incoming));assert.equal(map.get(KEY+':pre-import'),original);assert.equal(renders,1);assert.equal(notices.length,0);
  }else{
   assert.equal(api.inspect().state.gold,100);assert.equal(api.inspect().saveOK,false);assert.equal(renders,0);
   assert.equal(map.get(KEY),scenario==='concurrent'?'concurrent':original);
   assert.equal(notices.length,scenario==='cancel'?0:1);
   if(scenario==='invalid')assert.equal(confirms,0);
  }
 }
}
run(code,assert).then(()=>console.log('6 import scenarios passed')).catch(e=>{console.error(e);process.exitCode=1});
