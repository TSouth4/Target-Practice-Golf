import test from 'node:test';import assert from 'node:assert/strict';
import {SCENARIOS,lie,inPoly,samples,evaluate,basicPattern,DEFAULT_COSTS} from '../dist/model.js';
import {generateScenario,nextScenario} from '../dist/practice.js';
import {CHALLENGE_VERSION,challengeFamily,moveChallengeFlag} from '../dist/challenge-variety.js';
import {validateTeeScenario} from '../dist/tee-generator.js';
import {greenBounds,greenBoundaryExtremes} from '../dist/green-geometry.js';
import {conditionsFor,validConditions,validConditionSchedule} from '../dist/conditions.js';
import {createRound,readRound} from '../dist/rounds.js';import {createCourse,readCourse} from '../dist/course.js';
import {completedRoundEntry,dashboardData,readRoundHistory} from '../dist/dashboard.js';
const profile={handicap:'20',limit:225,difficulty:'random',layoutVersion:'variety-v2',challengeVersion:CHALLENGE_VERSION};
test('challenge families generate validated geometry with clear creek, narrowing and peninsula decisions',()=>{
 for(const b of SCENARIOS.filter(b=>b.challenge))for(let seed=1;seed<=100;seed++){const s=generateScenario(b,seed,'variety-v2');assert.equal(s.challengeFallback,undefined);assert.deepEqual(validateTeeScenario(s,{minimumReach:s.type==='tee'?180:160}),[]);assert.equal(lie(s.pin,s),'green');assert.deepEqual(s,generateScenario(b,seed,'variety-v2'));
 if(b.id==='carry-choice'){const h=s.hazards.find(h=>h.kind==='water'),near=Math.min(...h.poly.map(p=>p[1])),far=Math.max(...h.poly.map(p=>p[1]));assert.equal(lie({x:0,y:(near+far)/2},s),'water');assert.ok(['fairway','rough'].includes(lie({x:0,y:near-10},s)));assert.ok(['fairway','rough'].includes(lie({x:0,y:far+10},s)));}
 if(b.id==='peninsula'){const box=greenBounds(s.green);assert.equal(lie({x:box.minX-10,y:s.green.y},s),'water');assert.equal(lie({x:box.maxX+10,y:s.green.y},s),'water');assert.equal(lie({x:s.green.x,y:box.maxY+12},s),'water');assert.notEqual(lie({x:s.green.x,y:box.minY-10},s),'water');}
 }
});
test('next selection avoids the recent decision family when alternatives exist',()=>{for(let seed=1;seed<=100;seed++){const id=nextScenario('creek-tee','mixed',seed,['narrow','creek-tee']);assert.ok(!['carry','narrow'].includes(challengeFamily(id)));assert.notEqual(id,'creek-tee');}});
test('random conditions are bounded, deterministic, varied, saved and per-slot in assessments',()=>{
 const seen=new Set();for(let seed=1;seed<=300;seed++){const c=conditionsFor('random',seed);assert.equal(validConditions(c),true);assert.deepEqual(c,conditionsFor('random',seed));seen.add(c.difficulty);}assert.deepEqual([...seen].sort(),['easy','hard','medium']);
 for(const kind of ['practice','assessment']){const r=createRound(kind,1234,profile);assert.ok(validConditionSchedule(r.profile,r.schedule,kind==='assessment'));assert.ok(readRound(JSON.stringify(r)));assert.ok(new Set(r.schedule.map(s=>s.conditions.difficulty)).size>1);assert.deepEqual(r,createRound(kind,1234,profile));}
 const c=createCourse(1234,profile);assert.ok(readCourse(JSON.stringify(c)));assert.ok(c.schedule.some(s=>s.id==='peninsula'));assert.ok(new Set(c.schedule.map(s=>s.conditions.difficulty)).size>1);
});
test('occasional pairs change the flag only, keep weather/draws and remain on the green',()=>{
 const r=createRound('practice',1236,profile),a=r.schedule[3],b=r.schedule[4];assert.equal(a.pinVariant,'front');assert.equal(b.pinVariant,'back');assert.equal(a.id,b.id);assert.equal(a.holeSeed,b.holeSeed);assert.equal(a.drawSeed,b.drawSeed);assert.deepEqual(a.conditions,b.conditions);
 const base=SCENARIOS.find(s=>s.id===a.id),first=moveChallengeFlag(generateScenario(base,a.holeSeed,profile.layoutVersion),'front'),second=moveChallengeFlag(generateScenario(base,b.holeSeed,profile.layoutVersion),'back');assert.deepEqual(first.green,second.green);assert.deepEqual(first.hazards,second.hazards);assert.notDeepEqual(first.pin,second.pin);assert.ok(first.length<second.length);for(const s of [first,second]){assert.equal(lie(s.pin,s),'green');assert.ok(greenBoundaryExtremes(s.green,s.pin).front.distance>=3-1e-8);}
 r.schedule[3].pinVariant='bad';assert.equal(readRound(JSON.stringify(r)),null);
});
test('random rounds archive actual conditions for difficulty breakdowns',()=>{
 const r=createRound('practice',1234,profile);r.answers=r.schedule.map((_,index)=>({index,kind:'balanced',score:90,regret:.05,dx:0,dy:0}));r.index=4;r.status='complete';r.completedAt='2026-12-01T12:00:00Z';const entry=completedRoundEntry(r);assert.ok(entry);assert.equal(readRoundHistory(JSON.stringify([entry])).length,1);
 for(const difficulty of ['easy','medium','hard']){const expected=r.schedule.filter(s=>s.conditions.difficulty===difficulty).length;assert.equal(dashboardData([],[entry],difficulty).count,expected);}assert.equal(dashboardData([],[entry]).count,5);
});
