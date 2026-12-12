// TORIL 2026-12-12 — prototype de transaction de migration, non intégré.
// Source index.html: 9eda104b6cfd28fd496b098cd0bd8933d233c30b
// À combiner avec repairCollection et les migrations existantes. Ne jamais appeler newProfile si status=blocked.
function migrateSafely(storage,key,transform){
 const raw=storage.getItem(key);
 if(raw===null)return {status:"new"};
 let profile;
 try{profile=JSON.parse(raw);if(!profile||profile.version!==2||!Array.isArray(profile.owned)||!Array.isArray(profile.deck))throw Error("Profil non reconnu");}catch(e){return {status:"blocked",reason:"invalid"}}
 let next,serialized;
 try{next=transform(profile);if(!next||next.version!==2||!Array.isArray(next.owned)||!Array.isArray(next.deck))throw Error("Migration invalide");serialized=JSON.stringify(next);}catch(e){return {status:"blocked",reason:"migration"}}
 if(serialized===raw)return {status:"unchanged",profile:next};
 const backup=key+":pre-migration";
 try{if(storage.getItem(backup)===null)storage.setItem(backup,raw);if(storage.getItem(backup)===null)throw Error("Backup absent");if(storage.getItem(key)!==raw)return {status:"blocked",reason:"concurrent"};storage.setItem(key,serialized);}catch(e){return {status:"blocked",reason:"storage"}}
 return {status:"migrated",profile:next};
}
function selfTest(fn){
 let n=0;const eq=(a,b)=>{if(JSON.stringify(a)!==JSON.stringify(b))throw Error(JSON.stringify([a,b]));n++};
 const key="toril-v02-profile",p={version:2,owned:["a","old"],deck:["a"],gold:123,sapphire:45},raw=JSON.stringify(p);
 const make=(initial,fail)=>{const m=new Map(initial);return {getItem:k=>m.get(k)??null,setItem:(k,v)=>{if(k===fail)throw Error("quota");m.set(k,v)}}};
 const repair=x=>({...x,owned:["a"],archivedOwned:["old"]});
 let s=make([[key,raw]]);eq(fn(s,key,repair).status,"migrated");eq(s.getItem(key+":pre-migration"),raw);eq(JSON.parse(s.getItem(key)).gold,123);eq(JSON.parse(s.getItem(key)).sapphire,45);eq(fn(s,key,repair).status,"unchanged");
 eq(fn(s,key,x=>({...x,gold:124})).status,"migrated");eq(s.getItem(key+":pre-migration"),raw);
 s=make([[key,raw]],key+":pre-migration");eq(fn(s,key,repair).status,"blocked");eq(s.getItem(key),raw);
 s=make([[key,raw]],key);eq(fn(s,key,repair).status,"blocked");eq(s.getItem(key),raw);eq(s.getItem(key+":pre-migration"),raw);
 s=make([[key,"{"]]);eq(fn(s,key,repair).status,"blocked");eq(s.getItem(key),"{");
 s=make([]);eq(fn(s,key,repair).status,"new");eq(s.getItem(key),null);
 s=make([[key,raw]]);eq(fn(s,key,()=>{throw Error()}).status,"blocked");eq(s.getItem(key),raw);
 eq(fn(s,key,()=>null).status,"blocked");eq(s.getItem(key),raw);
 return n;
}
module.exports={migrateSafely};
if(require.main===module)console.log(selfTest(migrateSafely)+' assertions réussies');
