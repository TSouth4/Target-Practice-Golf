import test from 'node:test';import assert from 'node:assert/strict';
import {SCENARIOS,lie,inPoly,remaining,evaluate,samples,DEFAULT_COSTS,basicPattern,heavyRoughAt,shotAt} from '../dist/model.js';
import {generateScenario} from '../dist/practice.js';import {vegetation} from '../dist/landscape.js';
import {createCourse,recordCourseShot,readCourse} from '../dist/course.js';import {validateTeeScenario} from '../dist/tee-generator.js';
import {hazardCallouts} from '../dist/guidance.js';import {drawRecoveryAreas} from '../dist/recovery-art.js';
function recoveryPoint(s){for(const h of s.hazards.filter(h=>h.heavyRough)){const xs=h.poly.map(p=>p[0]),ys=h.poly.map(p=>p[1]);for(let y=Math.min(...ys)+1;y<Math.max(...ys);y+=2)for(let x=Math.min(...xs)+1;x<Math.max(...xs);x+=2)if(inPoly({x,y},h.poly)&&lie({x,y},s)==='rough')return{x,y};}throw Error('No recovery point');}
test('links is treeless with scored grass areas; Easy uses ordinary rough',()=>{
 for(const difficulty of ['easy','medium','hard']){const s=generateScenario(SCENARIOS[0],17,'variety-v3',{landscape:'links',difficulty});assert.equal(s.hazards.some(h=>h.kind==='trees'),false);assert.deepEqual(vegetation(s,'links'),[]);assert.deepEqual(validateTeeScenario(s),[]);assert.equal(s.hazards.some(h=>h.heavyRough),difficulty!=='easy');assert.match(drawRecoveryAreas(s,p=>p,'links'),/data-recovery-area/);}
});
test('heavy rough has a harder next shot and stops rollout without a penalty or lost ball',()=>{
 const s=generateScenario(SCENARIOS[0],17,'variety-v3',{landscape:'links',difficulty:'hard'}),point=recoveryPoint(s),ordinary=structuredClone(s);ordinary.hazards.forEach(h=>{h.heavyRough=false;});assert.ok(remaining(point,s,DEFAULT_COSTS)>remaining(point,ordinary,DEFAULT_COSTS));
 const p={carry:Math.hypot(point.x,point.y),roll:15,sdSide:0,sdLong:0,rho:0,start:0,curve:0,bias:0,bigPct:0,bigShort:0},flight=shotAt(point,p,{z1:0,z2:0,u:1,sign:1},s);assert.ok(Math.hypot(flight.x-flight.landing.x,flight.y-flight.landing.y)<1e-8);
 const r=evaluate(point,p,s,DEFAULT_COSTS,samples(100,731),true);assert.equal(r.penalty,0);assert.equal(r.counts.rough,100);assert.equal(r.counts.ob,0);assert.equal(r.points.every(p=>p.heavyRough===true),true);assert.ok(Math.abs(r.expected-(1+remaining(point,s,DEFAULT_COSTS)))<1e-8);
});
test('ordinary holes receive occasional clear patches with environment-appropriate labels',()=>{
 let hard=0,medium=0,total=0;for(const b of SCENARIOS)for(let seed=1;seed<=30;seed++){total++;for(const difficulty of ['easy','medium','hard']){const s=generateScenario(b,seed,'variety-v3',{landscape:'woodland',difficulty}),patch=s.hazards.find(h=>h.heavyRough);assert.deepEqual(validateTeeScenario(s,{minimumReach:s.type==='tee'?180:160}),[]);if(difficulty==='easy')assert.equal(patch,undefined);if(patch){if(difficulty==='hard')hard++;else medium++;assert.equal(patch.kind,'rough');assert.ok(hazardCallouts(s,'woodland').some(h=>h.kind==='rough'));}}}
 assert.ok(hard>medium&&hard<total*.5&&medium>0);const desert=generateScenario(SCENARIOS[0],2,'variety-v3',{landscape:'desert',difficulty:'hard'});assert.equal(desert.hazards.find(h=>h.heavyRough).label,'Scrub + gravel');
});
test('Par-3 finish uses the same heavy-rough recovery cost and saved links rounds remain valid',()=>{
 const c=createCourse(1234,{handicap:'20',limit:225,difficulty:'hard',layoutVersion:'variety-v3',challengeVersion:'challenge-v2'},'links'),slot=c.schedule[0],s=generateScenario(SCENARIOS.find(b=>b.id===slot.id),slot.holeSeed,'variety-v3',{landscape:'links',difficulty:'hard'}),point=recoveryPoint(s),selected={...point,landing:{...point},kind:'rough',heavyRough:true},p={...basicPattern('20',s),conditions:slot.conditions};
 const r=recordCourseShot(c,[selected],s,{kind:'refine',score:70,regret:.2,label:'Refine',reason:'Heavy rough',action:'Compare'},point,p);assert.equal(r.penalty,0);assert.equal(r.finish.reference,remaining(point,s,DEFAULT_COSTS));assert.ok(readCourse(JSON.stringify(c)));
});
test('v2 layouts do not acquire recovery patches from new environment context',()=>{
 for(const b of SCENARIOS)for(const seed of [2,17])assert.deepEqual(generateScenario(b,seed,'variety-v2',{landscape:'links',difficulty:'hard'}),generateScenario(b,seed,'variety-v2'));
});
test('links is offered only where its tree-free scored geometry is supported',async()=>{
 const {nextLandscape}=await import('../dist/practice.js'),old=generateScenario(SCENARIOS[0],17,'variety-v2'),current=generateScenario(SCENARIOS[0],17,'variety-v3');let seen=false;for(let seed=1;seed<=100;seed++){assert.notEqual(nextLandscape('woodland',seed,old),'links');seen ||= nextLandscape('woodland',seed,current)==='links';}assert.equal(seen,true);
 const {assessmentSetting}=await import('../dist/learning-journey.js');assert.notEqual(assessmentSetting({handicap:'20',limit:225,layoutVersion:'variety-v2'}),assessmentSetting({handicap:'20',limit:225,layoutVersion:'variety-v3'}));
});
test('a rollout that enters heavy rough stops at its actual boundary',()=>{
 const s={recoveryAreas:true,green:{x:0,y:300,rx:20,ry:20},pin:{x:0,y:300},bounds:[-80,80],maxY:350,fairway:[[-30,0],[30,0],[30,280],[-30,280]],hazards:[{kind:'rough',heavyRough:true,recoveryMultiplier:2.3,poly:[[-10,110],[10,110],[10,140],[-10,140]]}]},p={carry:100,roll:30,sdSide:0,sdLong:0,rho:0,start:0,curve:0,bias:0,bigPct:0,bigShort:0},shot=shotAt({x:0,y:100},p,{z1:0,z2:0,u:1,sign:1},s);
 assert.equal(shot.landing.y,100);assert.ok(shot.y>=110&&shot.y<110.001);assert.equal(lie(shot,s),'rough');assert.ok(heavyRoughAt(shot,s));
});
