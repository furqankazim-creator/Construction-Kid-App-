const content=require('./content.json');
const categories=[{id:'construction',label:'Construction',description:'Dig, lift, and build',icon:'hammer-outline'},{id:'emergency',label:'Emergency',description:'Help and protect people',icon:'medical-outline'},{id:'road',label:'Road',description:'Travel on streets and roads',icon:'car-outline'},{id:'water',label:'Water',description:'Sail across lakes and seas',icon:'boat-outline'}];
const extra={
 ambulance:{purpose:'Carries people who need medical help to a hospital.',look:'A white and red vehicle with windows, a patient area, and emergency lights.',see:'On roads and near hospitals.',build:'Make a long body, add four wheels, and draw a red cross and lights.'},
 police:{fact:'Police teams may use a low patrol car, a taller SUV, or a motorcycle for different jobs.',purpose:'Helps police officers travel around and keep people safe.',look:'A blue and white car with a light bar on the roof and four wheels.',see:'On roads and near police stations.',build:'Make a car body, add wheels, and put a red and blue light bar on top.'},
 car:{fact:'Cars can have different body shapes, such as sedans, SUVs, and hatchbacks. A hybrid describes how a car gets its power.',purpose:'Carries people from one place to another.',look:'A small blue car with doors, windows, headlights, and four wheels.',see:'On streets, roads, and in parking spaces.',build:'Make a small body, add four wheels, then draw windows and doors.'},
 sailboat:{purpose:'Uses wind in its sails to travel across water.',look:'A boat with a long hull, a tall mast, and big triangular sails. It has no wheels.',see:'On lakes and at sea.',build:'Make a hull, add a mast, then attach a paper sail. Your model can stay on a dry surface.'},
 fire:{purpose:'Carries firefighters and equipment to help put out fires.',look:'A bright red truck with a long ladder, hoses, emergency lights, and big wheels.',see:'On roads, at fire stations, and where firefighters are helping.',build:'Make a long red body, add wheels, and put a cardboard ladder on top.'},
 moto:{fact:'Motorcycles lean a little to turn, and riders use their feet to balance when stopped.',purpose:'Carries a rider along roads on two wheels.',look:'A red motorcycle with two wheels, handlebars, a seat, and a headlight.',see:'On streets and roads.',build:'Make a narrow body with two wheels. Add a seat and handlebars. Use a cardboard stand to hold it up.'}
};
const legacyQuizVehicles=content.PARTS_VEHICLES.filter(partVehicle=>!partVehicle.category).map(vehicle=>vehicle.art);
const vehicles=content.PARTS_VEHICLES.map(partVehicle=>{
 const {name,art,color,bg,parts,fact}=partVehicle;
 const original=content.VEHICLES.find(vehicle=>vehicle.art===art);
 const details=partVehicle.category?partVehicle:extra[art];
 const category=partVehicle.category||(original?'construction':['ambulance','police','fire'].includes(art)?'emergency':art==='sailboat'?'water':'road');
 return {
  name,art,color,bg,category,fact:fact||details?.fact,
  purpose:original?.purpose||details.purpose,
  look:original?.look||details.look,
  see:original?.see||details.see,
  parts:original?.parts||parts.slice(0,5).map(part=>part.name),
  build:details?.build||`Make a sturdy body for your ${name}. Add wheels or tracks, then make its special working parts.`
 };
});
const words=[...content.WORDS,
 {word:'Emergency',meaning:'A situation when someone needs help right away',color:'#E05260'},
 {word:'Passenger',meaning:'A person who travels in a vehicle without driving it',color:'#4D96FF'},
 {word:'Rider',meaning:'A person who travels on a motorcycle or bicycle',color:'#D96A08'},
 {word:'Sail',meaning:'A large piece of cloth that catches wind to move a boat',color:'#00B8A9'},
 {word:'Hull',meaning:'The body of a boat that floats in the water',color:'#4D96FF'},
 {word:'Steer',meaning:'To control which way a vehicle goes',color:'#06D6A0'},
 {word:'Siren',meaning:'A warning sound used by emergency vehicles',color:'#E05260'},
 {word:'Trunk',meaning:'A separate space for luggage at the back of a car',color:'#357ADB'},
 {word:'Hybrid',meaning:'A vehicle that uses both a fuel engine and an electric motor',color:'#078676'},
 {word:'Liftgate',meaning:'A rear door that lifts up to open a cargo area',color:'#B75520'},
 {word:'Light bar',meaning:'A row of warning lights on an emergency vehicle',color:'#385D9B'},
 {word:'Pannier',meaning:'A container that carries things on the side of a motorcycle or bike',color:'#435B82'},
 {word:'Coupe',meaning:'A car with a fixed roof and usually two side doors',color:'#B52B37'},
 {word:'Brake disc',meaning:'A round part that brake pads squeeze to slow a wheel',color:'#B52B37'},
 {word:'Helmet',meaning:'A strong hat that helps protect a rider’s head',color:'#B57E00'}];
function quizProgress(p,category){return category==='construction'?p.quiz:(p.quizGroups?.[category]||[])}
module.exports={vehicles,categories,words,quizProgress,legacyQuizVehicles};
