// TORIL — regression migration économie v7, 2026-12-11
// Source initiale : 5aa6b8b1b3af9427cdfee41f35300704b96420e6
const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const s=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const prices=s.match(/const LEGACY_ITEM_PRICES=\{[^}]+\};/)?.[0];
const start=s.indexOf('function migrateEconomy'),end=s.indexOf('const retiredCards=',start);
assert.ok(prices&&start>=0&&end>start,'Extraction impossible : adapter le test au nouveau moteur');
const migrate=new Function(prices+s.slice(start,end)+'return migrateEconomy;')();
function test(migrate,assert){
let x={gold:100,sapphire:42,economyVersion:6,items:["dagger","dagger","unknown"],loadouts:{},owned:["a"],deck:["a"],wins:3};
assert(migrate(x)===true,"migration");assert(x.gold===320,"refund unique");assert(x.sapphire===42,"poudre");assert(x.owned.join()==="a"&&x.deck.join()==="a"&&x.wins===3,"progression");assert(!Object.hasOwn(x,"items")&&!Object.hasOwn(x,"loadouts"),"legacy removed");assert(x.economyVersion===7,"version");const before=JSON.stringify(x);assert(migrate(x)===false&&JSON.stringify(x)===before,"idempotence");
x={gold:100,sapphire:42,economyVersion:7};assert(migrate(x)===false,"current profile");
x={gold:Number.MAX_SAFE_INTEGER-1,items:["dagger"]};assert(migrate(x)&&x.gold===Number.MAX_SAFE_INTEGER&&x.sapphire===0,"overflow");
x={gold:-1,items:["dagger"]};assert(migrate(x)===false&&x.gold===-1,"invalid gold");
x={gold:0,sapphire:-2,economyVersion:7};assert(migrate(x)&&x.sapphire===0,"invalid powder");
}
let n=0;test(migrate,(ok,msg)=>{assert.ok(ok,msg);n++});console.log(n+' assertions réussies');
