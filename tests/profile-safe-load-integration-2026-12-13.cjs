const assert = require('node:assert/strict');
const fs = require('node:fs');
const source = fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
const start = source.indexOf('function migrateEconomy(');
const end = source.indexOf('function blockProfileLoad()',start);
assert.ok(start>=0 && end>start);
const CARDS = Array.from({length:12},(_,i)=>({id:'01-'+String(i+1).padStart(2,'0'),f:1}));
const BY = Object.fromEntries(CARDS.map(c=>[c.id,c]));
const api = new Function('CARDS','BY','LEGACY_ITEM_PRICES','rarity','price',source.slice(start,end)+';return {prepareSavedProfile,migrateSafely};')(CARDS,BY,{old:220},()=> 'Commun',()=>250);
const key='toril-v02-profile';
const profile={version:2,economyVersion:6,owned:['01-01','unknown','01-01'],deck:['unknown','01-01'],gold:100,sapphire:12,wins:4,losses:2,draws:0,played:6,items:['old'],history:[{win:true}]};
function storage(raw,fail){const m=new Map(raw===null?[]:[[key,raw]]);return {getItem:k=>m.get(k)??null,setItem(k,v){if(fail===k)throw Error('quota');m.set(k,v)}}}
const raw=JSON.stringify(profile);
const st=storage(raw);
const a=api.migrateSafely(st,key,api.prepareSavedProfile);
assert.equal(a.status,'migrated');
assert.equal(a.profile.gold,320);
assert.equal(a.profile.sapphire,12);
assert.equal(a.profile.wins,4);
assert.deepEqual(a.profile.history,profile.history);
assert.deepEqual(a.profile.owned,['01-01']);
assert.deepEqual(a.profile.deck,['01-01']);
assert.deepEqual(a.profile.archivedOwned,['unknown']);
assert.equal(st.getItem(key+':pre-migration'),raw);
assert.equal(api.migrateSafely(st,key,api.prepareSavedProfile).status,'unchanged');
for(const fail of [key,key+':pre-migration']){const f=storage(raw,fail);assert.equal(api.migrateSafely(f,key,api.prepareSavedProfile).status,'blocked');assert.equal(f.getItem(key),raw)}
const bad=storage('{');assert.equal(api.migrateSafely(bad,key,api.prepareSavedProfile).status,'blocked');assert.equal(bad.getItem(key),'{');
assert.equal(api.migrateSafely(storage(null),key,api.prepareSavedProfile).status,'new');
console.log('Integration assertions passed (synthetic catalogue, actual migration functions)');
