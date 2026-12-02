import {inPoly,lie,segmentHitsPoly} from './model.js';
import {greenBounds} from './green-geometry.js';
import {fairwaySection} from './landscape.js';
import {touchesGreen,validPolygon} from './tee-generator.js';
export const RECOVERY_LAYOUT_VERSION='variety-v3';
export const recoveryName=style=>style==='desert'?'Scrub + gravel':style==='mountain'?'Long grass + scrub':['coast','lake','ocean','links'].includes(style)?'Native grasses':'Heavy rough';
const intersects=(a,b)=>a.some(([x,y])=>inPoly({x,y},b))||b.some(([x,y])=>inPoly({x,y},a))||a.some((p,i)=>segmentHitsPoly({x:p[0],y:p[1]},{x:a[(i+1)%a.length][0],y:a[(i+1)%a.length][1]},b));
export function addRecoveryAreas(s,seed,{landscape='woodland',difficulty='easy'}={}){
 s.layoutVersion=RECOVERY_LAYOUT_VERSION;s.recoveryAreas=true;s.recoveryStyle=landscape;
 const heavy=difficulty!=='easy',multiplier=difficulty==='hard'?2.3:1.7,name=recoveryName(landscape);
 if(landscape==='links'){
  s.hazards=s.hazards.map(h=>h.kind==='trees'?{...h,kind:'rough',label:heavy?name:'Native rough',forest:false,recoveryArea:true,heavyRough:heavy,recoveryMultiplier:heavy?multiplier:1}:h);s.woods=[];s.labels=s.labels.filter(l=>l.text!=='TREES');if(s.id==='cedar')s.name='The native-grass corridor';s.brief=s.brief.replace(/\bwoods\b/gi,'native rough').replace(/\btrees\b/gi,'native rough');
  return s;
 }
 if(!heavy||seed%(difficulty==='hard'?2:4)!==0)return s;
 const b=greenBounds(s.green),centerY=s.type==='tee'?Math.min(170+seed%81,b.minY-35):s.green.y-5,side=seed%3?1:-1;
 for(const shift of [0,-22,22])for(const width of [11,7,4]){
  const near=Math.max(55,centerY+shift-17),far=Math.min(s.maxY-12,centerY+shift+20),edge=y=>fairwaySection(s,y)[side<0?0:1]+side*3;
  const poly=[[edge(near),near],[edge(near)+side*width,near+3],[edge((near+far)/2)+side*(width+1),(near+far)/2],[edge(far)+side*width,far-3],[edge(far),far]];
  if(!validPolygon(poly)||touchesGreen(poly,s)||intersects(poly,s.fairway)||s.hazards.some(h=>intersects(poly,h.poly))||poly.some(([x,y])=>lie({x,y},s)!=='rough'))continue;
  s.hazards.push({kind:'rough',label:name,poly,heavyRough:true,recoveryArea:true,recoveryMultiplier:multiplier});return s;
 }
 return s;
}
