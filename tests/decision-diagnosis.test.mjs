import test from 'node:test';
import assert from 'node:assert/strict';
import {diagnoseDecision,classifyDiagnosis,validDiagnosis} from '../dist/decision-diagnosis.js';
import {SCENARIOS,basicPattern,samples,evaluate,DEFAULT_COSTS} from '../dist/model.js';
import {learningRecommendation} from '../dist/learning-journey.js';
const axis=(gain=0,change=0)=>({gain,change,meaningful:gain>.05});
const evidence=(a,b)=>classifyDiagnosis(a,b);
test('independent evidence distinguishes both, neither and each axis',()=>{
 for(const [a,b,issue] of [[0,0,'unclear'],[.2,0,'direction'],[0,.2,'carry'],[.2,.2,'both']])assert.equal(evidence(axis(a),axis(b)).issue,issue);
 assert.equal(validDiagnosis(undefined),true);assert.equal(validDiagnosis({...evidence(axis(),axis()),direction:axis(NaN)}),false);
});
test('repeated cost, not grade labels or frequency alone, drives the lesson',()=>{
 const row=(a,b)=>({kind:'aggressive',diagnosis:evidence(axis(a,10),axis(b,15))});
 assert.equal(learningRecommendation([row(.1,0),row(.1,0),row(0,.8),row(0,.8),row(.1,0)]).title,'Check your intended carry');
 assert.equal(learningRecommendation([row(.2,.2),row(.2,.2)]).title,'Practice direction and carry');
 assert.equal(learningRecommendation([row(.8,0),row(0,0)]).lesson,null);
 assert.equal(learningRecommendation([row(0,0),row(0,0)]).lesson,null);
});
test('real calculations leave grade inputs intact and handle nonfinite costs',async()=>{
 const s=SCENARIOS.find(s=>s.type==='approach'),p=basicPattern('20',s),aim={x:0,y:p.carry},draws=samples(400,123),r=evaluate(aim,p,s,DEFAULT_COSTS,draws,true),before=JSON.stringify(r);
 const diagnosis=await diagnoseDecision(aim,p,s,DEFAULT_COSTS,draws,r);
 assert.equal(validDiagnosis(diagnosis),true);assert.equal(JSON.stringify(r),before);
 const unknown=await diagnoseDecision(aim,p,s,DEFAULT_COSTS,draws,{...r,expected:Infinity});assert.equal(unknown.issue,'unclear');
});

test('diagnosis survives completion history and rejects damaged optional evidence',async()=>{
 const {createRound,readRound,addRoundAnswer}=await import('../dist/rounds.js');
 const {completedRoundEntry,readRoundHistory}=await import('../dist/dashboard.js');
 const r=createRound('practice',87,{handicap:'10',limit:250}),diagnosis=evidence(axis(.2,8),axis());
 for(let i=0;i<5;i++){r.index=i;addRoundAnswer(r,{kind:'aggressive',score:80,regret:.2,dx:8,dy:0,diagnosis});}
 r.status='complete';r.completedAt='2026-11-30T12:00:00Z';
 assert.deepEqual(readRound(JSON.stringify(r)).answers[0].diagnosis,diagnosis);
 const saved=completedRoundEntry(r);assert.deepEqual(readRoundHistory(JSON.stringify([saved]))[0].decisions[0].diagnosis,diagnosis);
 r.answers[0].diagnosis={version:999};assert.equal(readRound(JSON.stringify(r)),null);
});
