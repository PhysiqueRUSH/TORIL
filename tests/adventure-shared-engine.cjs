const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const scripts=Array.from(html.matchAll(/<script>([\s\S]*?)<\/script>/g),m=>m[1]);
const context=vm.createContext({console});vm.runInContext(scripts[0]+'\n'+scripts[1],context);
const res=vm.runInContext(`(()=>{
const cards=DATA.flatMap(f=>f.cards.map(c=>({...c,f:f.id}))),by=Object.fromEntries(cards.map(c=>[c.id,c]));
const result={classic:0,adventure:0,cycles:0,ko:0,draw:0,maxDuels:0,totalDuels:0,wins:0};
let seed=12345678;const r=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
const same=(c,m)=>{if(!c)throw Error(m)};
function act(g,rec){const a=aiMove(g,'novice',r),b=aiChoose(g,0,'novice',r);const l=duel(g,b.c,b.m,a.c,a.m,rec,b.favor,a.favor);for(const i of [...(g.pendingBlockade||[])]){const opts=blockTargets(g,i);if(opts.length)resolveBlockade(g,i,opts[0].id)}autoExotic(g,0);autoExotic(g,1);return l}
for(let n=0;n<100;n++){let a=shuffle(cards,r).slice(0,10),b=shuffle(cards,r).slice(0,10),g=makeGame(a,b,r);same(g.s.every(s=>s.hp===15&&s.en<=15),'classic cap');while(!g.ended)act(g,true);same(g.round<=4&&g.log.length===g.round,'classic rounds');result.classic++}
const clan=cards.filter(c=>c.f===22);
for(let n=0;n<500;n++){const level=AI_LEVELS[n%10][0],a=shuffle(clan,r).slice(0,4),b=TORIL_MIRABAR_TEAMS[n%10].map(id=>by[id]),g=adventureGame(a,b,level,r);same(g.s.every(s=>s.hp===30&&s.en===15),'adventure initial');for(let k=0;k<120&&!g.ended;k++){const round=g.round,prior=g.s.map(s=>s.hp);const l=act(g,true);same(l.round===k+1,'unique duel index');same(g.s.every(s=>s.hp>=0&&s.hp<=30&&s.en>=0&&s.en<=15),'resource caps');same(g.ended===g.s.some(s=>s.hp===0),'KO only');if(!g.ended&&round===3){same(g.round===0&&g.s.every(s=>s.used.length===0&&s.en>=12),'cycle renewal');result.cycles++;}same(g.s.every(s=>s.hand.length===4),'fixed roster');}
 if(g.ended){result.ko++;if(g.s.every(s=>s.hp===0))result.draw++;}result.maxDuels=Math.max(result.maxDuels,g.log.length);result.totalDuels+=g.log.length;result.wins+=Number(g.s[0].hp>g.s[1].hp);result.adventure++;}
// Check higher-level AI lookahead across a cycle boundary.
const g=adventureGame(clan.slice(0,4),TORIL_MIRABAR_TEAMS[9].map(id=>by[id]),'demigod',r);for(let k=0;k<4&&!g.ended;k++){const a=aiMove(g,'demigod',r),b=aiChoose(g,0,'novice',r);duel(g,b.c,b.m,a.c,a.m,true,b.favor,a.favor);autoExotic(g,0);autoExotic(g,1);}
if(!g.ended){same(g.round===0,'strong AI crossed cycle');same(!!aiMove(g,'demigod',r)?.c,'strong AI next cycle')}
return result})()`,context,{timeout:120000});
assert.equal(res.classic,100);assert.equal(res.adventure,500);assert.equal(res.ko,500);assert.ok(res.cycles>0);console.log(JSON.stringify(res));
