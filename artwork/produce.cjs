'use strict';
const fs=require('node:fs'),path=require('node:path');
const ROOT=path.resolve(__dirname,'..'),DIR=path.join(ROOT,'artwork');
const read=p=>JSON.parse(fs.readFileSync(p,'utf8'));
const write=(p,v)=>{fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p+'.tmp',JSON.stringify(v,null,2)+'\n');fs.renameSync(p+'.tmp',p)};
const q=read(path.join(DIR,'queue.json')),progressPath=path.join(DIR,'progress.json'),protectionPath=path.join(DIR,'protected.json');
const by=Object.fromEntries(q.cards.map(c=>[c.id,c]));
const state=read(progressPath), protectedIds=new Set(read(protectionPath));
const indexPath=path.join(ROOT,'index.html');
const loadMap=()=>JSON.parse(fs.readFileSync(indexPath,'utf8').match(/const PORTRAITS=(\{[^}]+\})/)[1]);
const validId=id=>/^\d{2}-\d{2}$/.test(id)&&!!by[id];
const draft=id=>path.join(DIR,'drafts',id+'.webp');
const approved=id=>path.join(ROOT,'portraits',id+'.webp');
const locked=id=>protectedIds.has(id)||!!loadMap()[id]||!!by[id].existing||fs.existsSync(approved(id));
const ready=id=>!locked(id)&&!fs.existsSync(draft(id))&&!['rejected','draft','approved','generating','error'].includes(state[id]?.status);
const save=()=>write(progressPath,state);
function buildPrompt(c){
 return [
 'Créer UNE illustration originale indépendante, verticale 2:3, pour TORIL, jeu de cartes des Royaumes oubliés. Aucun texte, cadre, logo, bandeau, statistique, filigrane ou collage.',
 'Identité : '+c.name+' — '+c.title+'. Faction : '+c.faction+'.',
 'Biographie de référence : '+c.biography,
 'Description physique impérative : '+c.physical,
 'Précisions artistiques du catalogue : '+c.artNotes,
 'Capacité emblématique : '+c.ability+'. Divinité associée : '+(c.deity||'non précisée')+'.',
 c.scene?'Mise en scène précise : '+c.scene:'Inventer une scène unique et crédible à partir de cette biographie, dans un lieu distinct et approprié. Choisir une action, posture, gestuelle, orientation du regard et un angle de caméra propres à ce personnage. Ne pas répéter les poses génériques.',
 'Respecter strictement espèce, anatomie, âge apparent, équipement, culture et époque décrits. En cas de conflit, la description physique et la biographie priment. Les images fournies sont exclusivement des références de qualité, textures, lumière, réalisme et ambiance ; ne reprendre aucun visage, identité, costume, décor ou composition de ces références. Pour les deux représentations de Darien, maintenir son identité physique et adapter sa tenue à son allégeance.',
 'Direction : réalisme photographique fantastique, lumière cinématographique motivée par la scène, matières crédibles et détaillées, profondeur, couleurs riches et maîtrisées, expressivité naturelle. Le sujet est immédiatement reconnaissable à petite taille ; ne pas couper les caractéristiques essentielles. L’environnement raconte son histoire mais reste secondaire. Aucun signe moderne, aucune anatomie générique pour les créatures exotiques, aucun membre surnuméraire non prévu. Ne pas transformer la scène en affiche de plusieurs personnages.'
 ].join('\n\n')
}
function references(c){const monster=/illithid|naga|néogi|tressym|dragon|sahuagin|tyrannœil|drider|kraken|ogre|draegloth|yuan-ti/i.test(c.physical);const refs=monster?['xanathar.webp','jaheira.webp']:['jaheira.webp','jarlaxle.webp'];if(c.id==='29-12'&&fs.existsSync(draft('28-02')))refs.push('artwork/drafts/28-02.webp');if(c.id==='28-02'&&fs.existsSync(draft('29-12')))refs.push('artwork/drafts/29-12.webp');return refs.filter(p=>fs.existsSync(path.join(ROOT,p)))}
function selection(mode,ids,limit){
 if(ids.length)return ids.filter(id=>ready(id)).slice(0,limit);
 if(mode==='pilot')return q.pilot.filter(ready).slice(0,limit);
 return q.cards.map(c=>c.id).filter(ready).slice(0,limit);
}
function setMap(id){
 const txt=fs.readFileSync(indexPath,'utf8'),m=txt.match(/const PORTRAITS=(\{[^}]+\})/),map=JSON.parse(m[1]);
 if(map[id]&&map[id]!=='portraits/'+id+'.webp')throw Error('Portrait déjà associé : '+id);
 map[id]='portraits/'+id+'.webp';fs.writeFileSync(indexPath,txt.replace(m[0],'const PORTRAITS='+JSON.stringify(map)));
}
async function generate(id){
 if(!ready(id))return;const c=by[id],form=new FormData(),model=process.env.TORIL_IMAGE_MODEL||'gpt-image-1.5';
 const refs=references(c);form.append('model',model);form.append('prompt',buildPrompt(c));form.append('size','1024x1536');form.append('quality','high');form.append('output_format','webp');form.append('output_compression','94');form.append('n','1');
 for(const p of refs){const bytes=fs.readFileSync(path.join(ROOT,p));form.append('image[]',new Blob([bytes],{type:'image/webp'}),path.basename(p))}
 if(!refs.length)throw Error('Références graphiques introuvables');
 state[id]={status:'generating',date:new Date().toISOString(),model};save();
 try{
 const response=await fetch('https://api.openai.com/v1/images/edits',{method:'POST',headers:{Authorization:'Bearer '+process.env.OPENAI_API_KEY},body:form,signal:AbortSignal.timeout(600000)});
 const body=await response.json();if(!response.ok)throw Error('API HTTP '+response.status+': '+String(body.error?.message||'erreur').slice(0,250));
 const data=body.data?.[0]?.b64_json;if(!data)throw Error('Réponse sans image');
 const bytes=Buffer.from(data,'base64');if(bytes.length<10000||bytes.toString('ascii',0,4)!=='RIFF'||bytes.toString('ascii',8,12)!=='WEBP')throw Error('WebP invalide');
 fs.mkdirSync(path.dirname(draft(id)),{recursive:true});fs.writeFileSync(draft(id)+'.tmp',bytes);fs.renameSync(draft(id)+'.tmp',draft(id));state[id]={status:'draft',date:new Date().toISOString(),model,bytes:bytes.length};save();console.log(id+' '+c.name+' — à valider');
 }catch(e){state[id]={status:'error',date:new Date().toISOString(),message:String(e.message).slice(0,300)};save();throw e}
}
function verify(){if(q.cards.length!==312||new Set(q.cards.map(c=>c.id)).size!==312||q.pilot.length!==10||q.cards.some(c=>!c.physical||!c.biography||!validId(c.id)))throw Error('File invalide');if(q.pilot.some(id=>!validId(id)))throw Error('Pilote invalide');if(Object.keys(loadMap()).some(id=>!validId(id)))throw Error('Identifiant inconnu dans le jeu');console.log('Registre : '+q.cards.length+' ; protégés : '+q.cards.filter(c=>locked(c.id)).length+' ; à produire : '+q.cards.filter(c=>ready(c.id)).length)}
async function main(){
 const mode=process.env.MODE||'preview',ids=(process.env.IDS||'').split(/[,\s]+/).filter(Boolean),limit=Number(process.env.BATCH||10);
 if(ids.some(id=>!validId(id)))throw Error('Identifiant inconnu');if(!Number.isInteger(limit)||limit<1||limit>10)throw Error('Lot entre 1 et 10');
 verify();
 if(mode==='preview'){for(const id of selection('pilot',ids,limit))console.log(id+' '+by[id].name+'\n'+buildPrompt(by[id])+'\n');return}
 if(mode==='protect'){if(!ids.length)throw Error('Indiquer les identifiants à protéger');for(const id of ids)protectedIds.add(id);write(protectionPath,[...protectedIds].sort());return}
 if(mode==='approve'||mode==='reject'||mode==='retry'){
 if(!ids.length)throw Error('Indiquer les identifiants explicitement');
 for(const id of ids){if(locked(id))throw Error('Portrait protégé : '+id);if(mode!=='retry'&&(!fs.existsSync(draft(id))||state[id]?.status!=='draft'))throw Error('Pas de brouillon à valider : '+id);if(mode==='retry'&&!['rejected','error','generating'].includes(state[id]?.status))throw Error('Seuls les refus, erreurs ou interruptions peuvent être relancés : '+id)}
 for(const id of ids){if(mode==='approve'){fs.mkdirSync(path.dirname(approved(id)),{recursive:true});fs.renameSync(draft(id),approved(id));setMap(id);state[id]={...state[id],status:'approved',date:new Date().toISOString()}}else if(mode==='reject'){state[id]={...state[id],status:'rejected',date:new Date().toISOString()}}else{if(fs.existsSync(draft(id)))fs.unlinkSync(draft(id));delete state[id]}save()}return}
 if(!['pilot','generate','daily'].includes(mode))throw Error('Mode inconnu');
 if(mode==='daily'&&q.pilot.some(id=>!locked(id))){console.log('Production quotidienne suspendue : pilote non entièrement approuvé.');return}
 const jobs=selection(mode,ids,limit);if(!jobs.length){console.log('Aucun nouveau portrait à produire.');return}
 if(!process.env.OPENAI_API_KEY)throw Error('Configurer le secret OPENAI_API_KEY dans GitHub Actions.');
 for(const id of jobs){try{await generate(id)}catch(e){console.error(id+' : '+e.message);process.exitCode=1;break}}
}
if(require.main===module)main().catch(e=>{console.error(e.message);process.exitCode=1});
module.exports={buildPrompt,selection,verify};
