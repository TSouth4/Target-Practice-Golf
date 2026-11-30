import {evaluate,patternAtTarget} from './model.js';
import {reachLimit} from './bag.js';
// Coaching evidence only. Never supplies the benchmark used for grades.
export function validDiagnosis(d){
 if(d===undefined)return true;
 return !!d&&d.version===1&&['direction','carry','both','unclear'].includes(d.issue)&&['direction','carry'].every(k=>d[k]&&Number.isFinite(d[k].gain)&&d[k].gain>=0&&Number.isFinite(d[k].change)&&typeof d[k].meaningful==='boolean');
}
export function classifyDiagnosis(direction,carry){
 return {version:1,issue:direction.meaningful?(carry.meaningful?'both':'direction'):(carry.meaningful?'carry':'unclear'),direction,carry};
}
export async function diagnoseDecision(aim,p,s,c,draws,result,yieldControl=async()=>{}){
 const radius=Math.hypot(aim.x,aim.y),theta=Math.atan2(aim.x,aim.y),range=s.aimXRange||[-60,60];
 async function scan(axis){
  let best=result,change=0;
  const values=axis==='direction'?Array.from({length:61},(_,i)=>range[0]+i*(range[1]-range[0])/60):Array.from({length:Math.floor((Math.min(330,reachLimit(p))-50)/5)+1},(_,i)=>50+i*5);
  for(let i=0;i<values.length;i++){
   const value=values[i],candidate=axis==='direction'?{x:value,y:Math.sqrt(Math.max(0,radius*radius-value*value))}:{x:Math.sin(theta)*value,y:Math.cos(theta)*value};
   if(axis==='direction'&&Math.abs(value)>radius||candidate.x<range[0]||candidate.x>range[1]||candidate.y<s.aimRange[0]||candidate.y>s.aimRange[1]||Math.hypot(candidate.x,candidate.y)>reachLimit(p)+1e-7)continue;
   const pattern=patternAtTarget(candidate,p);if(pattern.carry<50||pattern.carry>330)continue;
   const trial=evaluate(candidate,pattern,s,c,draws);
   if(trial.expected<best.expected){best=trial;change=axis==='direction'?candidate.x-aim.x:Math.hypot(candidate.x,candidate.y)-radius;}
   if(i%10===0)await yieldControl();
  }
  // Conservative uncertainty screen, not a confidence interval: draws are paired
  // and many candidates were searched. Small advantages remain inconclusive.
  const gain=Number.isFinite(result.expected)&&Number.isFinite(best.expected)?Math.max(0,result.expected-best.expected):0;
  return {gain,change,meaningful:gain>Math.max(.05,2*Math.hypot(result.se||0,best.se||0))};
 }
 return classifyDiagnosis(await scan('direction'),await scan('carry'));
}
