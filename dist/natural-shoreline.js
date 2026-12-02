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
