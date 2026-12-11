// TORIL — prototype conservateur, 2026-12-11. Non intégré au jeu.
// Source inspectée: index.html blob f856180115a8e0e55e36da43622c3f2d916e3ae0
// Appeler après migration explicite des cartes retirées. Ne pas remplacer un profil invalide.
function repairCollection(profile, validIds) {
  if (!profile || profile.version !== 2 || !Array.isArray(profile.owned) || !Array.isArray(profile.deck)) throw new Error("Profil non reconnu");
  const valid = new Set(validIds);
  const archive = Array.isArray(profile.archivedOwned) ? profile.archivedOwned : [];
  if ([...profile.owned,...archive,...profile.deck].some(id=>typeof id!=="string")) throw new Error("Identifiant invalide");
  const all = [...new Set([...profile.owned,...archive])];
  const owned = all.filter(id=>valid.has(id));
  const archivedOwned = all.filter(id=>!valid.has(id));
  const ownedSet = new Set(owned);
  const deck = [...new Set(profile.deck)].filter(id=>ownedSet.has(id));
  for (const id of owned) {if(deck.length>=10)break;if(!deck.includes(id))deck.push(id);}
  return {...profile,owned,archivedOwned,deck};
}

function selfTest(repair) {
 const eq=(a,b)=>{if(JSON.stringify(a)!==JSON.stringify(b))throw Error("Assertion: "+JSON.stringify([a,b]));};
 const ids=Array.from({length:12},(_,i)=>"c"+i);
 const p={version:2,owned:[...ids,"old","c0"],deck:["old","c0","c0","foreign"],gold:12345,sapphire:987,wins:4,history:[{id:1}],needsFactionChoice:false};
 const original=JSON.stringify(p),q=repair(p,ids);
 eq(q.owned,ids);eq(q.archivedOwned,["old"]);eq(q.deck,ids.slice(0,10));eq(q.gold,p.gold);eq(q.sapphire,p.sapphire);eq(q.history,p.history);eq(q.wins,p.wins);eq(JSON.stringify(p),original);eq(repair(q,ids),q);
 const restored=repair(q,[...ids,"old"]);eq(restored.owned,[...ids,"old"]);eq(restored.archivedOwned,[]);
 const small=repair({...p,owned:["c0","old"],deck:["old"]},ids);eq(small.owned,["c0"]);eq(small.deck,["c0"]);eq(small.gold,p.gold);
 let rejected=false;try{repair({...p,owned:null},ids)}catch(e){rejected=true}eq(rejected,true);
 return 15;
}

module.exports={repairCollection};
if(require.main===module) console.log(selfTest(repairCollection)+' assertions réussies');
