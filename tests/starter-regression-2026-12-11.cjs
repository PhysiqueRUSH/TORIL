// Regression test of the actual starter algorithm, not a duplicate implementation.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync(process.argv[2]||'index.html','utf8');
function section(a,b){const i=html.indexOf(a),j=html.indexOf(b,i+1);assert(i>=0&&j>i,'Missing source markers: '+a);return html.slice(i,j)}
const data=JSON.parse(section('const DATA=','const INDEPENDENTS=').slice(11).trim().replace(/;$/,''));
const cards=data.flatMap(f=>f.cards.map(c=>({...c,f:f.id})));
const context=vm.createContext({});
vm.runInContext(section('const shuffle=','/* TORIL — declarative tactical effects'),context);
const starter=context.starter;
let runs=0;
for(const f of data)for(let seed=1;seed<=200;seed++){
 let x=seed+f.id*100003;const rng=()=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return x/4294967296};
 const pack=starter(cards,rng,f.id),deck=pack.slice(0,10);
 assert.equal(pack.length,24);assert.equal(new Set(pack.map(c=>c.id)).size,24);
 assert(pack.every(c=>!c.leader&&!c.independent&&!c.lampOnly&&c.rarity!=='Mythique'));
 assert.equal(deck.filter(c=>c.f===f.id).length,5);
 assert.equal(new Set(deck.map(c=>c.f)).size,2);
 assert.equal(pack.filter(c=>c.f===f.id).length,6);
 runs++;
}
console.log(JSON.stringify({runs,factions:data.length,cards:cards.length,starterSize:24,deckSize:10}));
