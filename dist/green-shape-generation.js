import {greenLocal,greenPoint,greenBounds,validGreenGeometry,greenBoundaryExtremes} from './green-geometry.js';
import {touchesGreen} from './tee-generator.js';
import {lie} from './model.js';
export function shapedGreen(base,form,rotation=0){
 const g={...base,rotation,form};
 if(form==='angled')return g;
 g.geometryType='polygon';g.boundaryVersion=1;
 let points=form==='l-shape'?[[-.9,-.9],[.9,-.9],[.9,.12],[.12,.12],[.12,.9],[-.9,.9]]:Array.from({length:40},(_,i)=>{const t=i/40*Math.PI*2,a=Math.min(t,Math.PI*2-t),r=form==='kidney'?1-.48*Math.exp(-a*a/.22):.8+.2*Math.sin(t);return[Math.cos(t)*r,Math.sin(t)*r];});
 if(form==='l-shape'){const corners=points;points=[];for(let i=0;i<corners.length;i++){const a=corners[(i+corners.length-1)%corners.length],b=corners[i],c=corners[(i+1)%corners.length],cut=.14,da=Math.hypot(a[0]-b[0],a[1]-b[1]),dc=Math.hypot(c[0]-b[0],c[1]-b[1]),start=[b[0]+(a[0]-b[0])*cut/da,b[1]+(a[1]-b[1])*cut/da],end=[b[0]+(c[0]-b[0])*cut/dc,b[1]+(c[1]-b[1])*cut/dc];for(let j=0;j<=4;j++){const t=j/4,u=1-t;points.push([u*u*start[0]+2*u*t*b[0]+t*t*end[0],u*u*start[1]+2*u*t*b[1]+t*t*end[1]]);}}}
 g.boundary=points.map(([x,y])=>[x*g.rx,y*g.ry]);
 if(!validGreenGeometry(g))throw Error('Invalid generated green');return g;
}
// New layout version only. Old seeds/rounds retain their original geometry.
function safePin(g,t,r){
 const candidates=[greenPoint(g,t,r),greenPoint(g,t,r*.6),{x:g.x,y:g.y},...Array.from({length:12},(_,i)=>greenPoint(g,t+i*Math.PI/6,.5))];
 return candidates.find(p=>greenBoundaryExtremes(g,p).front.distance>=3-1e-8)||null;
}
export function applyGreenShape(s,seed){
 const original=s.green,slot=seed%8,form=['kidney','pear','l-shape','angled','angled','angled'][slot];s.layoutVersion='variety-v2';
 if(!form)return s;
 const q=greenLocal(s.pin,original),t=Math.atan2(q.y/original.ry,q.x/original.rx),r=Math.min(.78,Math.hypot(q.x/original.rx,q.y/original.ry)),sign=seed%2?1:-1;
 for(const degrees of [sign*(25+seed%16),sign*18,0]){
  if(form==='angled'&&!degrees)continue;
  const g=shapedGreen(original,form,degrees*Math.PI/180),box=greenBounds(g),pin=safePin(g,t,r);if(!pin)continue;const candidate={...s,green:g,pin};
  // Keep the existing hazards and recovery areas clear of the entire new surface.
  if(box.minX<=s.bounds[0]+2||box.maxX>=s.bounds[1]-2||s.hazards.some(h=>touchesGreen(h.poly,candidate))||lie(candidate.pin,candidate)!=='green')continue;
  s.green=g;s.pin=candidate.pin;s.maxY=Math.max(s.maxY,Math.ceil(box.maxY+25));
  if(s.type==='approach')s.aimRange=[s.aimRange[0],Math.max(s.aimRange[1],Math.ceil(box.maxY+20))];
  s.length=Math.round(Math.hypot(s.pin.x,s.pin.y));s.tag=s.tag?.replace(/^\d+ yards/,`${s.length} yards`);return s;
 }
 return s; // Keep the validated original if the new boundary cannot fit this hole.
}
