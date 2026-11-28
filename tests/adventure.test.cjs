const {test}=require('node:test');
const assert=require('node:assert/strict');
const {emptyProgress,restore,stars}=require('../src/progress.cjs');
const {stages,items,itemKey,isComplete,isUnlocked,recordItem,nextStage,completedStages}=require('../src/adventure.cjs');
const {words,vehicles}=require('../src/catalog.cjs');
test('trail covers all vocabulary and vehicle types with alternating lesson and matching stages',()=>{assert.equal(stages.length,16);assert.deepEqual([...new Set(stages.filter(s=>s.kind==='words').flatMap(s=>s.cards.map(c=>c.word)))].sort(),words.map(w=>w.word).sort());const answers=new Set(stages.filter(s=>s.kind==='match').flatMap(s=>s.questions.map(q=>q.answer)));for(const v of vehicles)assert.ok(answers.has(v.art),v.art);for(const [i,s]of stages.entries()){assert.equal(s.kind,i%2?'match':'words');for(const item of items(s)){assert.ok(item.word);if(s.kind==='match')assert.ok(item.choices.includes(item.answer))}}});
test('later stages cannot be skipped and wrong choices never remove progress',()=>{const p=emptyProgress();assert.ok(isUnlocked(p,0));assert.equal(isUnlocked(p,1),false);assert.equal(recordItem(p,stages[1].id,stages[1].questions[0].id,stages[1].questions[0].answer),p);let next=p;for(const c of stages[0].cards)next=recordItem(next,stages[0].id,c.id);assert.ok(isComplete(next,stages[0]));assert.ok(isUnlocked(next,1));const q=stages[1].questions[0];assert.equal(recordItem(next,stages[1].id,q.id,q.choices.find(a=>a!==q.answer)),next);assert.equal(nextStage(next),1);assert.equal(stars(next),2)});
test('complete trail survives reload, supports quiet mode and awards each level once',()=>{let p={...emptyProgress(),muted:true};for(const [index,s]of stages.entries()){assert.ok(isUnlocked(p,index));for(const item of items(s))p=recordItem(p,s.id,item.id,s.kind==='match'?item.answer:undefined);assert.ok(isComplete(p,s));p=restore(JSON.parse(JSON.stringify(p)));assert.ok(isComplete(p,s))}assert.equal(completedStages(p),16);assert.equal(stars(p),32);assert.equal(p.muted,true);const before=p;assert.equal(recordItem(p,stages[0].id,stages[0].cards[0].id),before);assert.equal(stars(p),32)});
test('saved data ignores invalid trail entries and migrates old word and quiz launch preferences',()=>{const first=stages[0],key=itemKey(first,first.cards[0]);const p=restore({profile:{nickname:'Zoom',activity:'Quiz'},adventure:{reviewed:[key,key,'unknown',null],matched:['bad']}});assert.deepEqual(p.adventure,{reviewed:[key],matched:[]});assert.equal(p.profile.activity,'Adventure');assert.equal(restore({profile:{activity:'Words'}}).profile.activity,'Adventure');assert.deepEqual(restore({}).adventure,{reviewed:[],matched:[]})});

test('previously completed trail unlocks the first garage level without losing stars',()=>{
 const priorStages=stages.slice(0,10);
 const adventure={
  reviewed:priorStages.filter(s=>s.kind==='words').flatMap(s=>items(s).map(item=>itemKey(s,item))),
  matched:priorStages.filter(s=>s.kind==='match').flatMap(s=>items(s).map(item=>itemKey(s,item))),
 };
 const p=restore({adventure,quizGroups:{road:['car','moto'],emergency:['ambulance','police','fire']}});
 assert.equal(completedStages(p),10);
 assert.equal(stages[nextStage(p)]?.id,'car-garage-words');
 assert.equal(stars(p),26);
});

test('saved police garage completion unlocks the sports garage with all prior stars',()=>{
 const priorStages=stages.slice(0,14);
 const adventure={
  reviewed:priorStages.filter(stage=>stage.kind==='words').flatMap(stage=>items(stage).map(item=>itemKey(stage,item))),
  matched:priorStages.filter(stage=>stage.kind==='match').flatMap(stage=>items(stage).map(item=>itemKey(stage,item))),
 };
 const p=restore({adventure});
 assert.equal(completedStages(p),14);
 assert.equal(stages[nextStage(p)].id,'sports-garage-words');
 assert.equal(stars(p),28);
});
