// TORIL — audit non destructif, Node.js 18+
// node tests/catalogue-audit.cjs [index.html] [--strict]
const fs=require('node:fs');
const audit=function(data){const cards=data.flatMap(f=>f.cards), counts={},issues=[],ids=new Set();for(const f of data){if(f.cards.length!==10)issues.push(`${f.name}: ${f.cards.length} cartes`);const leaders=f.cards.filter(c=>c.leader);if(leaders.length!==1)issues.push(`${f.name}: ${leaders.length} leaders`);for(const c of f.cards){if(ids.has(c.id))issues.push(`ID dupliqué: ${c.id}`);ids.add(c.id);counts[c.rarity]=(counts[c.rarity]||0)+1;if(![c.p,c.l].every(v=>Number.isInteger(v)&&v>=1&&v<=6))issues.push(`Stats invalides: ${c.id}`);if(c.leader&&(c.p!==6||c.l!==6||c.rarity!=="Mythique"))issues.push(`Leader non conforme: ${c.id} ${c.name}`);if(!c.leader&&(c.rarity==="Mythique"||(c.p===6&&c.l===6)))issues.push(`Non-leader mythique ou 6/6: ${c.id} ${c.name}`);}}const target={"Commun":80,"Peu commun":65,"Rare":50,"Épique":40,"Légendaire":35,"Mythique":30};if(data.length!==30||cards.length!==300)issues.push(`Catalogue étendu: ${data.length} factions, ${cards.length} cartes`);for(const [k,v] of Object.entries(target))if(counts[k]!==v)issues.push(`${k}: ${counts[k]||0}/${v}`);return {factions:data.length,cards:cards.length,counts,issues};};
const path=process.argv.slice(2).find(x=>!x.startsWith('--'))||'index.html';
const s=fs.readFileSync(path,'utf8');
const start=s.indexOf('const DATA=');
if(start<0)throw Error('Catalogue DATA introuvable');
const end=s.indexOf('];',start);
const report=audit(JSON.parse(s.slice(start+11,end+1)));
console.log(JSON.stringify(report,null,2));
if(process.argv.includes('--strict')&&report.issues.length)process.exitCode=1;
