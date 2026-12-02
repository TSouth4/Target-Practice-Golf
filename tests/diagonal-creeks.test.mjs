import test from 'node:test';import assert from 'node:assert/strict';
import {SCENARIOS,lie,evaluate,samples,DEFAULT_COSTS} from '../dist/model.js';import {generateScenario} from '../dist/practice.js';
import {rayIntervals,hazardCallouts} from '../dist/guidance.js';import {validateTeeScenario} from '../dist/tee-generator.js';
import {createRound,readRound} from '../dist/rounds.js';import {CHALLENGE_VERSION} from '../dist/challenge-variety.js';
const base=SCENARIOS.find(s=>s.id==='diagonal-creek');
test('straight, gentle and sharp banks slope both ways and validate across seeds',()=>{
 const slopes=new Set();for(let seed=1;seed<=200;seed++){const s=generateScenario(base,seed,'variety-v2');assert.equal(s.challengeFallback,undefined);assert.deepEqual(validateTeeScenario(s),[]);slopes.add(s.creekSlope);assert.deepEqual(s,generateScenario(base,seed,'variety-v2'));const water=s.hazards.find(h=>h.carryReadout);for(const x of [-30,30]){const aim={x,y:200},length=Math.hypot(x,200),expectedFar=(165+seed%46)/(200/length-s.creekSlope*x/length),interval=rayIntervals(water.poly,aim)[0];assert.ok(Math.abs(interval[1]-expectedFar)<1e-5);const label=hazardCallouts(s,'woodland',aim).find(h=>h.aimBased);assert.ok(label.distance.startsWith(`${Math.round(interval[0])}–${Math.round(interval[1])} yd`));}}
 assert.deepEqual([...slopes].sort((a,b)=>a-b),[-.5,-.25,0,.25,.5]);
});
test('equal-carry targets can clear the short bank but land in water on the long side',()=>{
 const s=generateScenario(base,3,'variety-v2'),left={x:-25,y:168},right={x:25,y:168};assert.notEqual(lie(left,s),'water');assert.equal(lie(right,s),'water');const p={carry:Math.hypot(25,168),roll:0,sdSide:0,sdLong:0,rho:0,start:0,curve:0,bias:0,bigPct:0,bigShort:0},draws=samples(100,731);assert.equal(evaluate(left,p,s,DEFAULT_COSTS,draws).counts.water,0);assert.equal(evaluate(right,p,s,DEFAULT_COSTS,draws).counts.water,100);
});
test('labels identify straight-ahead, chosen aim and off-line terrain without inventing a carry',()=>{
 const s=generateScenario(base,3,'variety-v2');assert.match(hazardCallouts(s,'woodland').find(h=>h.aimBased).label,/AHEAD/);assert.match(hazardCallouts(s,'woodland',{x:0,y:200}).find(h=>h.aimBased).label,/AIM LINE/);const outside=hazardCallouts(s,'woodland',{x:1000,y:1}).find(h=>h.aimBased);assert.equal(outside.offAim,true);assert.equal(outside.distance,'Off aim line');
});
test('new rounds can select diagonals, while saved schedules remain readable',()=>{
 let seen=false;for(let seed=1;seed<=80;seed++){const r=createRound('practice',seed,{handicap:'20',limit:225,layoutVersion:'variety-v2',challengeVersion:CHALLENGE_VERSION});seen ||= r.schedule.some(s=>s.id==='diagonal-creek');assert.ok(readRound(JSON.stringify(r)));const old=createRound('practice',seed,{handicap:'20',limit:225,layoutVersion:'variety-v2',challengeVersion:'challenge-v1'});assert.equal(old.schedule.some(s=>s.id==='diagonal-creek'),false);}assert.equal(seen,true);
});
