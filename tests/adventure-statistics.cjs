// Statistical driver v2. Uses the existing real-engine regression harness.
const {spawnSync}=require('node:child_process');
const fs=require('node:fs'),path=require('node:path');
const levels=['easy','novice','scout','normal','veteran','champion','expert','paragon','archmage','demigod'];
const policies=['minimum','balanced','maximum','tactical'];
const count=Number(process.env.TORIL_RUNS||10);
if(!Number.isInteger(count)||count<1||count>1000)throw Error('TORIL_RUNS must be 1..1000');
const shard=Number(process.env.TORIL_SEED_OFFSET||0);
if(!Number.isInteger(shard)||shard<0||shard>10000)throw Error('Invalid seed shard');
const rows=[], failures=[];
for(const level of levels)for(let i=0;i<count;i++){
 const seed=(20261222+shard*count+i)>>>0,offset=i%10;
 for(const tactical of [false,true]){
 const expectedPolicies=tactical?['tactical']:policies.slice(0,3);
 const r=spawnSync(process.execPath,[path.join(__dirname,'adventure-strategies.cjs')],{encoding:'utf8',timeout:420000,env:{...process.env,TORIL_TACTICAL:tactical?'1':'0',TORIL_LEVEL:level,TORIL_SEED:String(seed),TORIL_PARTY_OFFSET:String(offset)}});
 try{
 if(r.error||r.status!==0)throw Error(String(r.error||r.stderr||r.status));
 const batch=r.stdout.trim().split(/\r?\n/).filter(s=>s.startsWith('{')).map(JSON.parse);
 if(batch.length!==expectedPolicies.length||new Set(batch.map(x=>x.policy)).size!==expectedPolicies.length||batch.some(x=>x.level!==level||x.seed!==seed||x.offset!==offset||!expectedPolicies.includes(x.policy)||!Array.isArray(x.hp)||x.hp.length!==2||!x.hp.every(Number.isFinite)||!Number.isInteger(x.duels)||x.duels<1||!Array.isArray(x.errors)||x.errors.length))throw Error('Invalid result batch');
 rows.push(...batch);
 }catch(e){failures.push({level,seed,offset,tactical,error:String(e).slice(0,2000)});}
 }
}
const summary=levels.flatMap(level=>policies.map(policy=>{
 const a=rows.filter(x=>x.level===level&&x.policy===policy),n=a.length;
 const wins=a.filter(x=>x.hp[0]>0&&x.hp[1]<=0).length,losses=a.filter(x=>x.hp[0]<=0&&x.hp[1]>0).length;
 return {level,policy,n,wins,losses,other:n-wins-losses,winRate:n?wins/n:null,meanDuels:n?a.reduce((s,x)=>s+x.duels,0)/n:null};
}));
const report={version:3,shard,expected:levels.length*count*policies.length,completed:rows.length,summary,failures,rows};
fs.writeFileSync(process.env.TORIL_REPORT||'adventure-statistics.json',JSON.stringify(report,null,2));
console.table(summary);if(failures.length||rows.length!==report.expected||summary.some(x=>x.other))process.exitCode=1;
