import {greenBounds,greenPoint,greenBoundaryExtremes} from './green-geometry.js';
import {decorateScenario,fairwaySection} from './landscape.js';
import {validateTeeScenario} from './tee-generator.js';
export const CHALLENGE_VERSION='challenge-v2';
export function challengeFamily(id){return ['carry-choice','diagonal-creek','creek-tee','creek-par3','par5-carry'].includes(id)?'carry':['neck-choice','narrow','squeeze-par4'].includes(id)?'narrow':['bend','sharp-dogleg'].includes(id)?'turn':['peninsula','water','shore-green','shore-tee'].includes(id)?'water':['cedar','drivable','par5-open'].includes(id)?'distance':'green';}
export function createChallenge(source,definition,seed){
 const s=structuredClone(source),g=s.green,b=greenBounds(g);s.id=definition.id;s.name=definition.name;s.challenge=definition.challenge;s.challengeVersion=definition.id==='diagonal-creek'?CHALLENGE_VERSION:'challenge-v1';
 s.hazards=[];s.labels=[];delete s.backTrouble;const side=seed%2?1:-1;
 const water=(label,poly,drop)=>{s.hazards.push({kind:'water',label,poly,drop});const p=poly[1];s.labels.push({x:p[0],y:p[1],text:'WATER'});};
 if(s.challenge==='carry-choice'||s.challenge==='diagonal-creek'){
  const far=165+seed%46,near=far-(18+seed%16),left=s.bounds[0]+1,right=s.bounds[1]-1,dropY=near-8,[l,r]=fairwaySection(s,dropY);
  const slope=s.challenge==='diagonal-creek'?[0,.25,-.25,.5,-.5][seed%5]:0;
  water('Crossing creek',[[left,near+slope*left],[right,near+slope*right],[right,far+slope*right],[left,far+slope*left]],{x:(l+r)/2,y:dropY+slope*(l+r)/2});
  if(s.challenge==='diagonal-creek'){s.hazards[0].carryReadout=true;s.creekSlope=slope;}
  s.aimRange=[80,Math.min(330,b.minY-10)];s.aimY=Math.max(190,far+25);s.tag='Tee shot · carry or lay up';s.brief='You can stay short of the creek or try to carry it. Compare the distance you gain with how often your shorter misses reach the water. Check whether your clubs can clear the far bank.';if(s.challenge==='diagonal-creek'){s.tag='Tee shot · choose a creek crossing';s.brief='The creek crossing can be shorter on one side. Change your aim and check the distance to the far bank. Then weigh that crossing against a layup and the next shot it leaves. Wind and your misses still matter.';}
 }else if(s.challenge==='neck-choice'){
  const neck=200+seed%46,center=y=>g.x*y/g.y,width=y=>y<155?32:y<neck-20?32-(y-155)*.08:12+seed%9;
  const rows=[0,65,110,155,neck-21,neck,neck+35,Math.min(g.y-g.ry*.45,neck+90),g.y-g.ry*.45].filter((v,i,a)=>i===0||v>a[i-1]);
  s.fairway=[...rows.map(y=>[center(y)+width(y),y]),...[...rows].reverse().map(y=>[center(y)-width(y),y])];
  const near=neck-5,far=Math.min(neck+80,b.minY-14),inner=y=>center(y)+side*(width(y)+4),outer=s.bounds[side>0?1:0]-side,dropY=near-12;
  water('Water beside the narrow landing area',[[inner(near),near],[outer,near],[outer,far],[inner(far),far]],{x:center(dropY),y:dropY});
  const sandY=neck+18,x=center(sandY)-side*(width(sandY)+7);s.hazards.push({kind:'bunker',label:'Opposite-side bunker',poly:[[x-5,sandY-9],[x+5,sandY-9],[x+6,sandY+9],[x-6,sandY+9]]});s.labels.push({x,y:sandY,text:'SAND'});
  s.tag='Tee shot · wide short / narrow long';s.brief='The wide landing area gives your misses room. Farther ahead, the fairway narrows with water on one side and sand on the other. Decide whether the shorter next shot is worth that risk.';
 }else{
  const front=b.minY-7,back=b.maxY+7,outerBack=b.maxY+28,left=b.minX-6,right=b.maxX+6,outerL=left-22,outerR=right+22;
  s.bounds=[Math.min(s.bounds[0],outerL-4),Math.max(s.bounds[1],outerR+4)];s.maxY=Math.max(s.maxY,outerBack+18);
  const dropY=front-12,[l,r]=fairwaySection(s,dropY);water('Water around the green',[[outerL,front],[left,front],[left,back],[right,back],[right,front],[outerR,front],[outerR,outerBack],[outerL,outerBack]],{x:(l+r)/2,y:dropY});
  s.tag='Approach · peninsula green';s.brief='Water wraps around both sides and behind the green. The front leaves a land-based escape. Balance enough carry to reach the green with room for long and sideways misses.';
 }
 decorateScenario(s);
 const errors=validateTeeScenario(s,{minimumReach:s.type==='tee'?180:160});
 if(errors.length){const fallback=structuredClone(source);fallback.id=definition.id;fallback.name=definition.name;fallback.challengeFallback=true;return fallback;}
 return s;
}
export function moveChallengeFlag(s,placement){
 if(!['front','back'].includes(placement))return s;
 const g=s.green,length=Math.hypot(g.x,g.y),dx=g.x/length,dy=g.y/length,sign=placement==='front'?-1:1,candidates=[];
 for(let i=0;i<32;i++)for(const r of [.35,.55,.72]){const p=greenPoint(g,i/32*Math.PI*2,r);if(greenBoundaryExtremes(g,p).front.distance>=3)candidates.push(p);}
 candidates.sort((a,b)=>sign*((b.x-a.x)*dx+(b.y-a.y)*dy));s.pin=candidates[0]||{x:g.x,y:g.y};s.length=Math.round(Math.hypot(s.pin.x,s.pin.y));s.tag=s.tag?.replace(/^\d+ yards/,`${s.length} yards`);s.brief=placement==='front'?'Choose direction and carry for this front flag. You will face the same hole again with the flag farther back.':'The hole, wind and ground are unchanged, but the flag moved back. Decide whether your direction or carry should change.';s.pinPlacement=placement;return s;
}
