// TORIL — aperçu non destructif des corrections de leaders, 2026-12-10.
// Ne modifie ni index.html ni les sauvegardes. Prix et efficiency à réévaluer avant intégration.
const changes=[
  [
    "06-02",
    6,
    6,
    "Légendaire",
    6,
    5,
    "Légendaire"
  ],
  [
    "14-05",
    6,
    6,
    "Légendaire",
    5,
    6,
    "Légendaire"
  ],
  [
    "16-01",
    6,
    5,
    "Mythique",
    6,
    6,
    "Mythique"
  ],
  [
    "17-01",
    5,
    6,
    "Mythique",
    6,
    6,
    "Mythique"
  ],
  [
    "29-06",
    6,
    6,
    "Mythique",
    6,
    5,
    "Légendaire"
  ]
];
function preview(data){const copy=JSON.parse(JSON.stringify(data));const cards=copy.flatMap(f=>f.cards);for(const [id,p,l,rarity,np,nl,nr] of changes){const matches=cards.filter(c=>c.id===id);if(matches.length!==1)throw Error("ID absent ou dupliqué: "+id);const c=matches[0];if(c.p!==p||c.l!==l||c.rarity!==rarity)throw Error("Données modifiées: "+id);Object.assign(c,{p:np,l:nl,rarity:nr});}return copy;}
function anomalies(data){return data.flatMap(f=>f.cards.filter(c=>c.leader?(c.p!==6||c.l!==6||c.rarity!=="Mythique"):(c.rarity==="Mythique"||c.p===6&&c.l===6)).map(c=>c.id));}
module.exports={preview,anomalies};
if(require.main===module){const fs=require('node:fs');const s=fs.readFileSync(process.argv[2]||'index.html','utf8');const a=s.indexOf('const DATA=');if(a<0)throw Error('DATA introuvable');const b=s.indexOf('];',a);const d=JSON.parse(s.slice(a+11,b+1));const next=preview(d);console.log(JSON.stringify({before:anomalies(d),after:anomalies(next),changes},null,2));if(anomalies(next).length)process.exitCode=1;}
