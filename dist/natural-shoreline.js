import {greenBounds,greenOutline} from './green-geometry.js';
import {validPolygon,touchesGreen} from './tee-generator.js';
// The sampled polygon is canonical for both painting and scoring.
function roundCorners(poly){const out=[];for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length];out.push([a[0]*.75+b[0]*.25,a[1]*.75+b[1]*.25],[a[0]*.25+b[0]*.75,a[1]*.25+b[1]*.75]);}return out;}
export function naturalPeninsula(s,seed){
 if(s.id!=='peninsula')return s;
 const water=s.hazards.find(h=>h.kind==='water');if(!water)return s;
 const g=s.green,b=greenBounds(g),ring=greenOutline(g),front=b.minY-7,back=b.maxY+9,outerBack=back+22;
 function section(y){y=Math.max(b.minY+.1,Math.min(b.maxY-.1,y));const xs=[];for(let i=0;i<ring.length;i++){const a=ring[i],c=ring[(i+1)%ring.length];if(a[1]!==c[1]&&y>=Math.min(a[1],c[1])&&y<=Math.max(a[1],c[1]))xs.push(a[0]+(c[0]-a[0])*(y-a[1])/(c[1]-a[1]));}return xs.length?[Math.min(...xs),Math.max(...xs)]:[b.minX,b.maxX];}
 for(const margin of [8,11,15]){
  const left=[],right=[];for(let i=0;i<=12;i++){const y=front+(back-front)*i/12,[l,r]=section(y),wave=1.5*(1+Math.sin(i*.8+seed));left.push([l-margin-wave,y]);right.push([r+margin+wave,y]);}
  const outerRight=Array.from({length:6},(_,i)=>[b.maxX+31+3*Math.sin(i*.9+seed),front+(outerBack-front)*i/5]);
  const outerLeft=Array.from({length:6},(_,i)=>[b.minX-31-3*Math.cos(i*.9+seed),outerBack-(outerBack-front)*i/5]);
  const poly=roundCorners([...left,...right.reverse(),...outerRight,...outerLeft]);
  if(!validPolygon(poly)||touchesGreen(poly,s))continue;
  water.poly=poly;water.shorelineVersion='natural-peninsula-v1';s.shorelineShape='natural-peninsula-v1';s.maxY=Math.max(s.maxY,outerBack+15);s.bounds=[Math.min(s.bounds[0],...poly.map(p=>p[0]-5)),Math.max(s.bounds[1],...poly.map(p=>p[0]+5))];
  return s;
 }
 return s;
}

// Keep straight/diagonal crossing decisions, but replace hard corners and ruler-
// straight banks with small, seeded curves. New banks stay inside the old water.
function softenBank(poly,seed,scale){
 const signed=poly.reduce((sum,a,i)=>{const b=poly[(i+1)%poly.length];return sum+a[0]*b[1]-b[0]*a[1];},0),orientation=Math.sign(signed),n=poly.length;
 const blend=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
 const corners=poly.map((p,i)=>{const a=poly[(i+n-1)%n],b=poly[(i+1)%n],incoming=Math.hypot(p[0]-a[0],p[1]-a[1]),outgoing=Math.hypot(b[0]-p[0],b[1]-p[1]),convex=((p[0]-a[0])*(b[1]-p[1])-(p[1]-a[1])*(b[0]-p[0]))*orientation>1e-7,cut=convex?Math.min(5,incoming*.16,outgoing*.16)*scale:0;return {p,start:blend(p,a,cut/incoming),end:blend(p,b,cut/outgoing),cut};});
 const out=[];for(let i=0;i<n;i++){const c=corners[i],next=corners[(i+1)%n];if(c.cut){for(let j=0;j<=4;j++){const t=j/4,a=blend(c.start,c.p,t),b=blend(c.p,c.end,t);out.push(blend(a,b,t));}}else out.push([...c.p]);
  const a=c.end,b=next.start,dx=b[0]-a[0],dy=b[1]-a[1],length=Math.hypot(dx,dy),steps=Math.max(2,Math.ceil(length/10));
  for(let j=1;j<steps;j++){const t=j/steps,wave=Math.sin(Math.PI*t)**2*(.65+.35*Math.sin(t*Math.PI*3+seed+i)),inset=Math.min(1.6,length*.035)*scale*wave,p=blend(a,b,t);out.push([p[0]-orientation*dy/(length||1)*inset,p[1]+orientation*dx/(length||1)*inset]);}
 }return out;
}
export function naturalWater(s,seed=0){
 naturalPeninsula(s,seed);
 for(const [index,h] of s.hazards.entries()){
  if(h.kind!=='water'||h.shorelineVersion?.startsWith('natural-'))continue;
  const original=h.poly;
  for(const scale of [1,.5,.2]){const poly=softenBank(original,seed+index*71,scale);
   if(!validPolygon(poly)||touchesGreen(poly,s)||poly.some(([x,y])=>!insideOrOn([x,y],original)))continue;
   // Verify segments too: concave coastlines must not bridge dry land.
   if(poly.some((a,i)=>{const b=poly[(i+1)%poly.length];return !insideOrOn([(a[0]+b[0])/2,(a[1]+b[1])/2],original);}))continue;
   h.poly=poly;h.shorelineVersion='natural-water-v1';delete h.mesh;break;
  }
 }
 return s;
}
function polygonArea(poly){return Math.abs(poly.reduce((sum,a,i)=>{const b=poly[(i+1)%poly.length];return sum+a[0]*b[1]-b[0]*a[1];},0)/2);}
function insideOrOn(p,poly){
 let inside=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){
  const a=poly[j],b=poly[i],dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy||1)));
  if(Math.hypot(p[0]-a[0]-dx*t,p[1]-a[1]-dy*t)<1e-7)return true;
  if((a[1]>p[1])!==(b[1]>p[1])&&p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0])inside=!inside;
 }return inside;
}

// The same constrained rounding applies to sand and recovery footprints. Keep
// tree-density metadata and recovery costs; only the canonical boundary changes.
export function naturalGroundHazards(s,seed=0){
 for(const [index,h] of s.hazards.entries()){
  if(!['bunker','trees'].includes(h.kind)&&!h.recoveryArea||h.edgeVersion)continue;
  const original=h.poly,alreadyTouches=touchesGreen(original,s);
  for(const scale of [1,.5,.2,.1]){const poly=softenBank(original,seed+index*71,scale);
   if(polygonArea(poly)<polygonArea(original)*.92||!validPolygon(poly)||!alreadyTouches&&touchesGreen(poly,s))continue;
   if(poly.some((a,i)=>{const b=poly[(i+1)%poly.length];return !insideOrOn(a,original)||!insideOrOn([(a[0]+b[0])/2,(a[1]+b[1])/2],original);}))continue;
   h.poly=poly;h.edgeVersion='natural-ground-v1';delete h.mesh;break;
  }
 }return s;
}
