import {optimizeStockClubs} from './stock-club-search.js';
import {diagnoseDecision} from './decision-diagnosis.js';
import {samples,evaluate,optimizeTargets} from './model.js';

export const SHOT_COUNT=4000;
export const SIMULATION_PROTOCOL=1;
// Pure calculation boundary: no DOM, storage, animation or mode-specific scoring.
// Both targets use the same full seeded draw bank, including cached lesson guides.
export async function calculateShot({aim,pattern,scenario,costs,seed},{guide=null,yieldControl=async()=>{}}={}){
 const draws=samples(SHOT_COUNT,seed),result=evaluate(aim,pattern,scenario,costs,draws,true);
 const best=guide||await (pattern.stockOnly?optimizeStockClubs:optimizeTargets)(aim,pattern,scenario,costs,draws,yieldControl);
 const comparison={aim:best.aim,pattern:best.pattern,evaluated:best.evaluated,result:evaluate(best.aim,best.pattern,scenario,costs,draws,true)};
 if(!guide&&!pattern.stockOnly)comparison.diagnosis=await diagnoseDecision(aim,pattern,scenario,costs,draws,result,yieldControl);
 return{result,comparison};
}
