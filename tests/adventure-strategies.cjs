const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const h=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8'),scripts=Array.from(h.matchAll(/<script>([\s\S]*?)<\/script>/g),m=>m[1]);
const storage=new Map(),sessionStorage={getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,String(v)),removeItem:k=>storage.delete(k)};
const context=vm.createContext({console,sessionStorage,URLSearchParams,location:{search:''},history:{replaceState(){}},window:{torilAdventureOpen(){}},document:{querySelectorAll:()=>[]}});
// Opt-in calibration experiment; production HTML remains untouched.
const variant=process.env.TORIL_CALIBRATION||'baseline';
assert.ok(['baseline','troll-v1','illithid-v1'].includes(variant),'Unknown calibration variant');
let engine=scripts[0]+'\n'+scripts[1];
function replaceOnce(from,to){
 assert.equal(engine.split(from).length,2,'Calibration anchor changed');
 engine=engine.replace(from,to);
}
if(variant==='troll-v1')replaceOnce('rank===3?[min,avg,max]','rank===3?[min,avg,avg+2,max]');
if(variant==='illithid-v1')replaceOnce('rank===9?1/(1+Math.abs(e.m-g.s[1-i].en/left)*.22):1','rank===4?1/(1+Math.abs(e.m-g.s[1-i].en/left)*.5):rank===9?1/(1+Math.abs(e.m-g.s[1-i].en/left)*.22):1');
vm.runInContext(engine,context);
let ui=scripts[2];const get=(start,end)=>ui.slice(ui.indexOf(start),ui.indexOf(end,ui.indexOf(start)));
const harness=`
const CARDS=DATA.flatMap(f=>f.cards.map(c=>({...c,f:f.id}))),BY=Object.fromEntries(CARDS.map(c=>[c.id,c]));
let state={owned:CARDS.filter(c=>c.f===22).map(c=>c.id),gold:1234,sapphire:87,played:9,needsFactionChoice:false,starterPacks:null};
let mode='',game=null,screen='home',phase='choose',selected=null,bid=1,last=null,aiPending=null,torilFavor=false,torilEnergyTouched=false,torilArenaPreviewGame=null,torilPlayback=0,torilLivePaused=false,torilLive=null,torilArenaPrevious=null,torilDuelStep=0;
function render(){} function go(s){screen=s} function torilNotice(a,b){throw Error(a+': '+b)} function torilBattleRecord(){throw Error('classic history polluted')}function save(){throw Error('classic profile modified')}
function mookAwaiting(){return false}function torilPlayLive(){return Promise.resolve()}
\n`+get('function fight(){','async function abandon()')+get('function torilFinishDuel(){','function torilInspect(');
vm.runInContext(harness+'\n'+scripts.at(-1),context);
const policies=process.env.TORIL_TACTICAL==='1'?['tactical']:['minimum','balanced','maximum'];
const levels=vm.runInContext('AI_LEVELS.map(x=>x[0])',context);
const level=process.env.TORIL_LEVEL||'novice';
assert.ok(levels.includes(level),'Unknown difficulty');
const seed=Number(process.env.TORIL_SEED||'20261222');
assert.ok(Number.isInteger(seed)&&seed>=0&&seed<=0xffffffff,'Invalid seed');
const offset=Number(process.env.TORIL_PARTY_OFFSET||0);
assert.ok(Number.isInteger(offset)&&offset>=0,'Invalid party offset');
for(const policy of policies){
 storage.clear();
 vm.runInContext(`{let rng=${seed}>>>0;Math.random=()=>{rng=(Math.imul(1664525,rng)+1013904223)>>>0;return rng/4294967296}}`,context);
const result=vm.runInContext(`(()=>{
const sel={faction:22,difficulty:${JSON.stringify(level)},test:true,party:Array.from({length:4},(_,i)=>({id:state.owned[(${offset}+i)%state.owned.length]}))};sessionStorage.setItem(TORIL_ADVENTURE_SELECTION,JSON.stringify(sel));torilStartAdventure(false);
let errors=[];const check=(x,s)=>{if(!x)errors.push(s)};
check(screen==='battle'&&phase==='choose'&&game.s[0].hp===30,'start');
const profileBefore=JSON.stringify(state);
for(let n=0;n<40&&!game.ended;n++){
 if(phase==='result'){for(const i of [...(game.pendingBlockade||[])]){const opts=blockTargets(game,i);if(opts.length)resolveBlockade(game,i,opts[0].id)}autoExotic(game,0);phase='choose';aiPending=game.first===1?aiMove(game,mode):null}
 selected=playableCards(game,0)[0].id;const bids=legalBids(game,0);bid=${JSON.stringify(policy)}==='minimum'?bids[0]:${JSON.stringify(policy)}==='maximum'?bids.at(-1):nearestBid(bids,Math.floor(game.s[0].en/Math.max(1,4-game.round)));torilFavor=false;if(${JSON.stringify(policy)}==='tactical'){const before=JSON.stringify(game);const move=aiChoose(game,0,AI_LEVELS[6][0],()=>.5,game.first===1?aiPending?.c:null);check(JSON.stringify(game)===before,'tactical preview does not mutate game');check(playableCards(game,0).some(c=>c.id===move.c.id)&&legalBids(game,0,!!move.favor).includes(move.m),'tactical move legal');selected=move.c.id;bid=move.m;torilFavor=!!move.favor;}fight();
 if(phase==='choose'&&game.mirage)fight();
 check(phase==='anim','fight calls original duel');
 if(n===0){const before=game.log.length;game=null;torilStartAdventure(true);check(phase==='result'&&game.log.length===before,'resume mid animation');}
 else torilFinishDuel();
 if(n===3&&!game.ended){const before=JSON.stringify(game.s.map(s=>[s.hp,s.en]));game=null;torilStartAdventure(true);check(phase==='result'&&game.round===0&&JSON.stringify(game.s.map(s=>[s.hp,s.en]))===before,'resume after fourth duel');}
}
check(game.ended,'fight reaches KO');check(JSON.stringify(state)===profileBefore,'classic profile unchanged');const duels=game.log.length;const hp=game.s.map(s=>s.hp);const party=sel.party.map(c=>c.id);torilEndAdventure();check(screen==='home'&&!game&&torilAdventureCanResume(),'exit and retain result');return {duels,hp,party,errors}})()`,context,{timeout:120000});
assert.deepEqual(Array.from(result.errors),[]);console.log(JSON.stringify({level,seed,offset,policy,variant,...result}));
}
