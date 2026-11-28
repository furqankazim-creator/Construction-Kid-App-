const {words}=require('./catalog.cjs');
const card=(word,art)=>({id:word.toLowerCase(),...words.find(w=>w.word===word),art});
const question=(id,word,prompt,answer,choices)=>({id,word,prompt,answer,choices});
const stages=[
 {id:'builders-words',world:'Construction',title:'Busy builders',kind:'words',art:'dump',cards:[card('Transport','dump'),card('Construction','crane'),card('Heavy','loader'),card('Concrete','mixer'),card('Gravel','dump')]},
 {id:'builders-match',world:'Construction',title:'Match the big helpers',kind:'match',art:'crane',questions:[question('carry','Gravel','Which buddy carries gravel in a tipper box?','dump',['mixer','dump','crane']),question('lift','Heavy','Which buddy lifts heavy things high up?','crane',['loader','crane','dump']),question('mix','Concrete','Which buddy has a drum that mixes concrete?','mixer',['mixer','bulldozer','loader'])]},
 {id:'diggers-words',world:'Construction',title:'Digging discoveries',kind:'words',art:'excavator',cards:[card('Loads','loader'),card('Shallow','excavator'),card('Digging','excavator'),card('Soil','bulldozer'),card('Remove','loader')]},
 {id:'diggers-match',world:'Construction',title:'Match the earth movers',kind:'match',art:'loader',questions:[question('dig','Digging','Which buddy digs with a long arm and bucket?','excavator',['bulldozer','loader','excavator']),question('push','Soil','Which buddy pushes soil with a wide blade?','bulldozer',['bulldozer','crane','mixer']),question('scoop','Loads','Which buddy uses a front scoop to load a truck?','loader',['dump','loader','excavator'])]},
 {id:'rescue-words',world:'Emergency',title:'Helping heroes',kind:'words',art:'fire',cards:[card('Emergency','ambulance'),card('Siren','fire')]},
 {id:'rescue-match',world:'Emergency',title:'Who can help?',kind:'match',art:'ambulance',questions:[question('hospital','Emergency','Which buddy carries someone who needs medical help?','ambulance',['car','ambulance','police']),question('fire','Emergency','Which buddy carries firefighters and a hose?','fire',['fire','ambulance','loader']),question('police','Siren','Which buddy helps police officers keep people safe?','police',['moto','car','police'])]},
 {id:'road-words',world:'Road',title:'Ready for the road',kind:'words',art:'car',cards:[card('Passenger','car'),card('Rider','moto'),card('Helmet','moto'),card('Steer','car')]},
 {id:'road-match',world:'Road',title:'Road trip matches',kind:'match',art:'moto',questions:[question('passenger','Passenger','Which buddy has seats and doors for a family trip?','car',['sailboat','car','moto']),question('rider','Rider','Which buddy has two wheels and carries a rider?','moto',['police','moto','car']),question('steer','Steer','Which buddy has handlebars for steering?','moto',['car','sailboat','moto'])]},
 {id:'water-words',world:'Water',title:'Set sail with words',kind:'words',art:'sailboat',cards:[card('Sail','sailboat'),card('Hull','sailboat')]},
 {id:'water-match',world:'Water',title:'A water adventure',kind:'match',art:'sailboat',questions:[question('sail','Sail','Which buddy catches the wind with a sail?','sailboat',['crane','sailboat','moto']),question('hull','Hull','Which buddy has a hull that floats on water?','sailboat',['sailboat','car','ambulance']),question('water','Transport','Which buddy travels across water instead of a road?','sailboat',['fire','dump','sailboat'])]},
 {id:'car-garage-words',world:'Car Garage',title:'Explore the car garage',kind:'words',art:'sedan',cards:[
  card('Trunk','sedan'),card('Hybrid','hybrid'),card('Liftgate','suv')
 ]},
 {id:'car-garage-match',world:'Car Garage',title:'Which car fits?',kind:'match',art:'hybrid',questions:[
  question('trunk','Trunk','Which car has a separate trunk under a flat lid?','sedan',['suv','sedan','hybrid']),
  question('hybrid','Hybrid','Which car uses a gasoline engine and an electric motor?','hybrid',['hybrid','police_suv','sedan']),
  question('liftgate','Liftgate','Which tall family car has orange paint and a wide rear door that lifts?','suv',['sedan','hybrid','suv'])
 ]},
 {id:'police-garage-words',world:'Police Garage',title:'Lights and gear',kind:'words',art:'police_bike',cards:[
  card('Light bar','police_suv'),card('Pannier','police_bike')
 ]},
 {id:'police-garage-match',world:'Police Garage',title:'Choose the patrol vehicle',kind:'match',art:'police_suv',questions:[
  question('patrol','Light bar','Which low police car has four wheels and a light bar on its roof?','police',['police_suv','police_bike','police']),
  question('equipment','Liftgate','Which tall police vehicle has a liftgate for equipment?','police_suv',['police_suv','police','police_bike']),
  question('pannier','Pannier','Which police vehicle has two wheels and storage boxes called panniers?','police_bike',['police','police_bike','police_suv'])
 ]},
 {id:'sports-garage-words',world:'Sports Garage',title:'Look inside a sports coupe',kind:'words',art:'sports-coupe',cards:[
  card('Coupe','sports-coupe'),card('Brake disc','sports-coupe')
 ]},
 {id:'sports-garage-match',world:'Sports Garage',title:'Spot the sports coupe',kind:'match',art:'sports-coupe',questions:[
  question('coupe','Coupe','Which red car has a low fixed roof and two long side doors?','sports-coupe',['sports-coupe','sedan','suv'])
 ]}
];
const items=s=>s.kind==='words'?s.cards:s.questions;
const itemKey=(stage,item)=>stage.id+':'+item.id;
function completedItems(p,s){const saved=p.adventure?.[s.kind==='words'?'reviewed':'matched']||[];return items(s).filter(item=>saved.includes(itemKey(s,item))).length}
function isComplete(p,s){return completedItems(p,s)===items(s).length}
function isUnlocked(p,index){return index>=0&&index<stages.length&&stages.slice(0,index).every(s=>isComplete(p,s))}
function nextStage(p){const n=stages.findIndex(s=>!isComplete(p,s));return n===-1?stages.length-1:n}
function completedStages(p){return stages.filter(s=>isComplete(p,s)).length}
function recordItem(p,stageId,itemId,answer){const index=stages.findIndex(s=>s.id===stageId),stage=stages[index];if(!stage||!isUnlocked(p,index))return p;const item=items(stage).find(i=>i.id===itemId);if(!item||stage.kind==='match'&&answer!==item.answer)return p;const field=stage.kind==='words'?'reviewed':'matched',key=itemKey(stage,item);const adventure=p.adventure||{reviewed:[],matched:[]};if(adventure[field].includes(key))return p;return {...p,adventure:{...adventure,[field]:[...adventure[field],key]}}}
function restoreAdventure(raw){const result={reviewed:[],matched:[]};if(!raw||typeof raw!=='object')return result;for(const [field,kind]of [['reviewed','words'],['matched','match']])if(Array.isArray(raw[field])){const valid=new Set(stages.filter(s=>s.kind===kind).flatMap(s=>items(s).map(i=>itemKey(s,i))));result[field]=[...new Set(raw[field].filter(id=>valid.has(id)))]}return result}
module.exports={stages,items,itemKey,completedItems,isComplete,isUnlocked,nextStage,completedStages,recordItem,restoreAdventure};
