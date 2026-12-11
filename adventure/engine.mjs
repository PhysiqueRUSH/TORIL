import {profiles,campaigns} from './data.mjs';
export const difficulty={
  "novice": {
    "label": "Conteur",
    "level": 0,
    "recovery": 1
  },
  "normal": {
    "label": "Aventurier",
    "level": 1,
    "recovery": 1
  },
  "hard": {
    "label": "Vétéran",
    "level": 2,
    "recovery": 1
  },
  "legend": {
    "label": "Légende",
    "level": 3,
    "recovery": 1
  }
};
export function derive(p){const [str,dex,con,int,wis,cha]=p.stats;return {physical:str/4,magic:int/4,physicalRes:Math.min(.5,dex*.02),magicRes:Math.min(.5,wis*.02),hp:con,energy:Math.ceil(cha/2),silence:Math.min(.35,cha*.015),dex}}

export function unit(id,side){const p=profiles[id];if(!p)throw Error("Profil absent : "+id);const s=derive(p);return {id,side,hp:s.hp,energy:s.energy}}

export function chooseParty(ids,owned,faction=1){if(!campaigns[faction]||ids.length!==4||new Set(ids).size!==4||ids.some(id=>!owned.includes(id)||profiles[id]?.faction!==faction))throw Error("Quatre cartes distinctes possédées de la faction sont requises.");return [...ids]}

export function score(p){const x=derive(p),damage=p.affinity==="arcane"?x.magic:p.affinity==="physique"?x.physical:Math.max(x.physical,x.magic)+.35;return damage*x.hp/(1-(x.physicalRes+x.magicRes)/2)*(1+x.energy*.025+x.silence*.4)}

export function selectEnemies(act,mode,faction=1){const list=Object.values(profiles).filter(p=>p.faction===campaigns[faction].acts[act].enemy).sort((a,b)=>score(a)-score(b));const rank=difficulty[mode].level;const offsets=faction===1?[0,0,0,0]:[0,0,0,1];const start=Math.min(offsets[rank]+(rank===0?0:Math.floor(act/4)),list.length-4);return list.slice(start,start+4).map(p=>p.id)}

export function alive(a){return a.filter(x=>x.hp>0)}

export function nextOrder(b){return alive(b.turn==="ally"?b.allies:b.enemies)}

export function actor(b,id){return nextOrder(b).find(u=>u.id===id)||null}

export function createBattle(ids,act,mode,previous=null){const faction=profiles[ids[0]]?.faction;if(!campaigns[faction]||!difficulty[mode]||ids.length!==4||new Set(ids).size!==4||ids.some(id=>profiles[id]?.faction!==faction)||!Number.isInteger(act)||act<0||act>=campaigns[faction].acts.length)throw Error("Campagne invalide");const allies=previous===null?ids.map(id=>unit(id,"ally")):previous.filter(x=>x.hp>0).map(x=>({...x}));if(!allies.length||new Set(allies.map(x=>x.id)).size!==allies.length||allies.some(x=>!ids.includes(x.id)||x.side!=="ally"||x.hp>derive(profiles[x.id]).hp||x.energy<0||x.energy>derive(profiles[x.id]).energy))throw Error("Compagnie survivante invalide");return {version:2,act,mode,faction,allies,enemies:selectEnemies(act,mode,faction).map(id=>unit(id,"enemy")),turn:"ally",round:1,exchanges:0,result:null,log:[],fallen:[]}}

export function kinds(u){const a=profiles[u.id].affinity;return a==="mixte"?["physical","magic"]:a==="arcane"?["magic"]:["physical"]}

export function ward(u,type){const p=profiles[u.id];const rules={"01-01":{magic:.06},"01-02":{magic:.04},"01-03":{physical:.05},"01-04":{magic:.05},"01-05":{physical:.04},"01-06":{magic:.03},"01-07":{magic:.04},"01-08":{physical:.03},"01-09":{physical:.03},"01-10":{physical:.02},"01-11":{magic:.04},"01-12":{physical:.04}};return rules[u.id]?.[type]|| (p.affinity==="arcane"&&type==="magic"?.02:p.affinity==="physique"&&type==="physical"?.02:0)}

export function factionWard(u,type){const f=profiles[u.id].faction;return (([1,5,14].includes(f)&&type==="magic")||([3,6,15].includes(f)&&type==="physical"))?.025:0}

export function damage(a,t,type,boost,silenced=false){const x=derive(profiles[a.id]),y=derive(profiles[t.id]);const res=Math.min(.6,y[type+"Res"]+(silenced?0:ward(t,type)+factionWard(t,type)));return Math.round(x[type]*(1+.2*boost)*(1-res)*100)/100}

export function resolve(b,command,rng=Math.random){if(b.result)throw Error("Combat terminé");const a=actor(b,command.attacker);if(!a||a.hp<=0)throw Error("Combattant invalide");const t=(a.side==="ally"?b.enemies:b.allies).find(u=>u.id===command.target&&u.hp>0);const {type,boost}=command;if(!t||!kinds(a).includes(type)||!Number.isInteger(boost)||boost<0||boost>Math.min(3,a.energy))throw Error("Action invalide");a.energy-=boost;const silenced=rng()<derive(profiles[a.id]).silence;const dealt=damage(a,t,type,boost,silenced);t.hp=Math.max(0,Math.round((t.hp-dealt)*100)/100);if(t.hp===0){b.fallen.push({id:t.id,side:t.side,round:b.round});t.energy=0}b.log.push(`${profiles[a.id].name} → ${profiles[t.id].name} : ${dealt.toFixed(2)} dégâts ${type==="magic"?"magiques":"physiques"}${silenced?" · talent et bonus défensifs neutralisés":""}${t.hp===0?" · mort définitive pour la campagne":""}.`);b.exchanges++;if(!alive(b.enemies).length)b.result="victory";else if(!alive(b.allies).length)b.result="defeat";else{b.turn=b.turn==="ally"?"enemy":"ally";if(b.exchanges%2===0){b.round++;for(const u of [...alive(b.allies),...alive(b.enemies)])u.energy=Math.min(derive(profiles[u.id]).energy,u.energy+1)}}return b}

export function aiCommand(b,rng=Math.random,level=difficulty[b.mode].level){const actors=nextOrder(b),targets=alive(b.turn==="ally"?b.enemies:b.allies),options=[];for(const a of actors)for(const t of targets)for(const type of kinds(a))for(let boost=0;boost<=Math.min(a.energy,(b.faction===1?([0,1,1,1][level]??3):([0,1,1,2][level]??3)));boost++){const d=damage(a,t,type,boost),kill=d>=t.hp;let value=Math.min(t.hp,d)+(kill?(level>=2?8:3):0)-boost*(level>=2?.33:.20);if(level>=2){value+=d/t.hp*.65;if(!kill&&a.energy<3)value-=boost*.2}if(level>=3){value+=score(profiles[t.id])*.004;if(kill)value+=2;value+=a.energy*.025}if(level===4){const threat=score(profiles[t.id]);value+=Math.min(3,threat*.015)*(kill?1:.4);value+=a.hp*.035;value+=d/t.hp*.4;}options.push({attacker:a.id,target:t.id,type,boost,value})}if(!options.length)throw Error("Aucun duel disponible");if(level<4&&rng()<(b.faction===1?[1,.92,.82,.74]:[1,.85,.82,.72])[level])return options[Math.floor(rng()*options.length)];return options.sort((a,b)=>b.value-a.value)[0]}

export function recover(b){if(b.result!=="victory")throw Error("Acte non gagné");const rule=difficulty[b.mode];return alive(b.allies).map(x=>{const s=derive(profiles[x.id]);return {...x,hp:Math.min(s.hp,Math.round((x.hp+(s.hp-x.hp)*rule.recovery)*100)/100),energy:Math.min(s.energy,x.energy+Math.ceil((s.energy-x.energy)*rule.recovery))}})}

