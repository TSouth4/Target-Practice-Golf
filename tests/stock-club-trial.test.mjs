import test from 'node:test';import assert from 'node:assert/strict';
import {basicPattern,SCENARIOS,patternAtTarget,samples,DEFAULT_COSTS,evaluate} from '../dist/model.js';
import {trainingBag,reachLimit} from '../dist/bag.js';
import {optimizeStockClubs} from '../dist/stock-club-search.js';
test('trial snaps to stock carry, preserving spread and the full bag reach',()=>{
 for(const type of ['tee','approach']){
 const scene=SCENARIOS.find(s=>s.type===type),base={...basicPattern('10',scene),aimMode:'carry'},p={...base,stockOnly:true};
 const bag=trainingBag(p);for(const club of bag){const d=club.stock-club.roll;if(d<50)continue;const shot=patternAtTarget({x:10,y:Math.sqrt(d*d-100)},p);assert.ok(Math.abs(shot.carry-d)<1e-8);assert.equal(shot.club,club.club);assert.ok(Math.abs(shot.sdSide-club.sdSide)<1e-8);assert.equal(reachLimit(shot),reachLimit(p));}
 const stock=patternAtTarget({x:0,y:151},p);assert.ok(bag.some(c=>Math.abs(c.stock-c.roll-stock.carry)<1e-8));assert.equal(patternAtTarget({x:0,y:151},base).carry,151);
 }
});
test('benchmark offers only feasible stock shots and retains shared seeded evaluation',async()=>{
 const s=SCENARIOS.find(s=>s.type==='approach'),p={...basicPattern('20',s),aimMode:'carry',stockOnly:true},draws=samples(150,123),aim={x:0,y:150};
 const best=await optimizeStockClubs(aim,p,s,DEFAULT_COSTS,draws);
 assert.ok(trainingBag(p).some(c=>Math.abs(c.stock-c.roll-best.pattern.carry)<1e-8));assert.ok(Math.abs(Math.hypot(best.aim.x,best.aim.y)-best.pattern.carry)<1e-8);assert.deepEqual(best.result,evaluate(best.aim,best.pattern,s,DEFAULT_COSTS,draws));
});
