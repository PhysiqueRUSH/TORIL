import {profiles,campaigns} from './data.mjs';
export const difficulty={
  "novice": {
    "label": "Conteur",
    "level": 0,
    "recovery": 1,
    "healKO": true
  },
  "normal": {
    "label": "Aventurier",
    "level": 1,
    "recovery": 1,
    "healKO": true
  },
  "hard": {
    "label": "Vétéran",
    "level": 2,
    "recovery": 0.95,
    "healKO": true
  },
  "legend": {
    "label": "Légende",
    "level": 3,
    "recovery": 0.87,
    "healKO": true
  }
};
export function derive(p){const [str,dex,con,int,wis,cha]=p.stats;return {physical:str/4,magic:int/4,physicalRes:Math.min(.5,dex*.02),magicRes:Math.min(.5,wis*.02),hp:con,energy:Math.ceil(cha/2),silence:Math.min(.35,cha*.015),dex}}

export function unit(id,side){const p=profiles[id];if(!p)throw Error("Profil absent : "+id);const s=derive(p);return {id,side,hp:s.hp,energy:s.energy}}

export function chooseParty(ids,owned,faction=1){if(!campaigns[faction]||ids.length!==4||new Set(ids).size!==4||ids.some(id=>!owned.includes(id)||profiles[id]?.faction!==faction))throw Error("Quatre cartes distinctes possédées de la faction sont requises.");return [...ids]}

export function score(p){const x=derive(p),damage=p.affinity==="arcane"?x.magic:p.affinity==="physique"?x.physical:Math.max(x.physical,x.magic)+.35;return damage*x.hp/(1-(x.physicalRes+x.magicRes)/2)*(1+x.energy*.025+x.silence*.4)}

export function selectEnemies(act,mode,faction=1){const list=Object.values(profiles).filter(p=>p.faction===campaigns[faction].acts[act].enemy).sort((a,b)=>score(a)-score(b));const rank=difficulty[mode].level;const offsets=faction===22?[0,0,1,2]:faction===15?[0,1,2,3]:[0,0,1,1];const start=Math.min(offsets[rank]+(rank===0?0:Math.floor(act/4)),list.length-4);return list.slice(start,start+4).map(p=>p.id)}

export function alive(a){return a.filter(x=>x.hp>0)}

export function nextOrder(b){return [...alive(b.allies),...alive(b.enemies)].sort((a,c)=>derive(profiles[c.id]).dex-derive(profiles[a.id]).dex||((a.side===b.first?0:1)-(c.side===b.first?0:1))||a.id.localeCompare(c.id)).map(x=>x.side+":"+x.id)}

export function actor(b){const k=b.order[0];return k&&[...b.allies,...b.enemies].find(x=>x.side+":"+x.id===k)}

export function createBattle(ids,act,mode,previous=null){const b={act,mode,allies:previous?previous.map(x=>({...x})):ids.map(id=>unit(id,"ally")),enemies:selectEnemies(act,mode,profiles[ids[0]].faction).map(id=>unit(id,"enemy")),first:"ally",round:1,order:[],result:null,log:[]};b.order=nextOrder(b);return b}

export function kinds(u){const a=profiles[u.id].affinity;return a==="mixte"?["physical","magic"]:a==="arcane"?["magic"]:["physical"]}

export function ward(u,type){const p=profiles[u.id];const rules={"01-01":{magic:.06},"01-02":{magic:.04},"01-03":{physical:.05},"01-04":{magic:.05},"01-05":{physical:.04},"01-06":{magic:.03},"01-07":{magic:.04},"01-08":{physical:.03},"01-09":{physical:.03},"01-10":{physical:.02},"01-11":{magic:.04},"01-12":{physical:.04}};return rules[u.id]?.[type]|| (p.affinity==="arcane"&&type==="magic"?.02:p.affinity==="physique"&&type==="physical"?.02:0)}

export function factionWard(u,type){const f=profiles[u.id].faction;return (([1,5,14].includes(f)&&type==="magic")||([3,6,15].includes(f)&&type==="physical"))?.025:0}

export function damage(a,t,type,boost,silenced=false){const x=derive(profiles[a.id]),y=derive(profiles[t.id]);const res=Math.min(.6,y[type+"Res"]+(silenced?0:ward(t,type)+factionWard(t,type)));return Math.round(x[type]*(1+.2*boost)*(1-res)*100)/100}

export function resolve(b,command,rng=Math.random){if(b.result)throw Error("Combat terminé");const a=actor(b);if(!a||a.hp<=0)throw Error("Tour invalide");const t=(a.side==="ally"?b.enemies:b.allies).find(u=>u.id===command.target&&u.hp>0);const {type,boost}=command;if(!t||!kinds(a).includes(type)||!Number.isInteger(boost)||boost<0||boost>Math.min(3,a.energy))throw Error("Action invalide");a.energy-=boost;const silenced=rng()<derive(profiles[a.id]).silence;const dealt=damage(a,t,type,boost,silenced);t.hp=Math.max(0,Math.round((t.hp-dealt)*100)/100);b.log.push(`${profiles[a.id].name} → ${profiles[t.id].name} : ${dealt.toFixed(2)} dégâts ${type==="magic"?"magiques":"physiques"}${silenced?" · talent et bonus défensifs neutralisés":""}${t.hp===0?" · hors combat":""}.`);b.order.shift();b.order=b.order.filter(k=>[...b.allies,...b.enemies].some(x=>x.hp>0&&x.side+":"+x.id===k));if(!alive(b.enemies).length)b.result="victory";else if(!alive(b.allies).length)b.result="defeat";else if(!b.order.length){b.round++;b.first=b.first==="ally"?"enemy":"ally";for(const u of [...alive(b.allies),...alive(b.enemies)])u.energy=Math.min(derive(profiles[u.id]).energy,u.energy+1);b.order=nextOrder(b)}return b}

export function aiCommand(b,rng=Math.random,level=difficulty[b.mode].level){const a=actor(b);const targets=alive(a.side==="ally"?b.enemies:b.allies);const options=[];for(const t of targets)for(const type of kinds(a))for(let boost=0;boost<=Math.min(a.energy,level===0?1:level===1?2:3);boost++){const d=damage(a,t,type,boost),kill=d>=t.hp;let value=Math.min(t.hp,d)+(kill?(level>=2?6:2):0)-boost*(level>=2?.35:.15);if(level>=2){value+=d/t.hp*.4;if(!kill&&a.energy<3)value-=boost*.15}if(level===3){value+=derive(profiles[t.id]).dex*.015;if(kill)value+=2;}options.push({target:t.id,type,boost,value})}if(level===0||level===1&&rng()<0.6||level===2&&rng()<0.3)return options[Math.floor(rng()*options.length)];return options.sort((a,b)=>b.value-a.value)[0]}

export function recover(b){if(b.result!=="victory")throw Error("Acte non gagné");const rule=difficulty[b.mode];return b.allies.map(x=>{const s=derive(profiles[x.id]);return {...x,hp:x.hp===0?(rule.healKO?Math.ceil(s.hp*rule.recovery/2):0):Math.min(s.hp,Math.round((x.hp+(s.hp-x.hp)*rule.recovery)*100)/100),energy:x.hp===0&&!rule.healKO?0:Math.min(s.energy,x.energy+Math.ceil((s.energy-x.energy)*rule.recovery))}})}
