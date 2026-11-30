// Shared ellipse and validated star-shaped polygon geometry, in yards.
// Rotation is radians, positive counterclockwise. Polygon vertices are local yard offsets.
// Missing/zero rotation keeps the original arithmetic and geometry.
function checkType(g){if(g.geometryType!==undefined&&g.geometryType!=='ellipse'&&g.geometryType!=='polygon')throw Error('Unsupported green boundary geometry');}
export function greenLocal(p,g){checkType(g);const x=p.x-g.x,y=p.y-g.y;if(!g.rotation)return{x,y};const c=Math.cos(g.rotation),s=Math.sin(g.rotation);return{x:x*c+y*s,y:-x*s+y*c};}
export function greenLevel(p,g){const q=greenLocal(p,g);if(g.geometryType==='polygon'){if(!q.x&&!q.y)return 0;return 1/rayScale(g.boundary,q.x,q.y)**2;}return(q.x/g.rx)**2+(q.y/g.ry)**2;}
export function greenPoint(g,t,r=1){checkType(g);let x=Math.cos(t)*g.rx*r,y=Math.sin(t)*g.ry*r;if(g.geometryType==='polygon'){const scale=rayScale(g.boundary,Math.cos(t)*g.rx,Math.sin(t)*g.ry);x*=scale;y*=scale;}if(!g.rotation)return{x:g.x+x,y:g.y+y};const c=Math.cos(g.rotation),s=Math.sin(g.rotation);return{x:g.x+x*c-y*s,y:g.y+x*s+y*c};}
export function greenOutline(g,n=72,extra=0){if(g.geometryType==='polygon')return g.boundary.map(([x,y])=>{const p=worldPoint(g,x*(1+extra/g.rx),y*(1+extra/g.ry));return[p.x,p.y];});const ring={...g,rx:g.rx+extra,ry:g.ry+extra};return Array.from({length:n},(_,i)=>{const p=greenPoint(ring,i/n*Math.PI*2);return[p.x,p.y];});}
export function greenBounds(g){checkType(g);if(g.geometryType==='polygon'){const ring=greenOutline(g);return{minX:Math.min(...ring.map(p=>p[0])),maxX:Math.max(...ring.map(p=>p[0])),minY:Math.min(...ring.map(p=>p[1])),maxY:Math.max(...ring.map(p=>p[1]))};}const c=Math.cos(g.rotation||0),s=Math.sin(g.rotation||0),x=Math.hypot(g.rx*c,g.ry*s),y=Math.hypot(g.rx*s,g.ry*c);return{minX:g.x-x,maxX:g.x+x,minY:g.y-y,maxY:g.y+y};}
export function greenRadiusAlong(g,dx,dy){const q=greenLocal({x:g.x+dx,y:g.y+dy},g);if(g.geometryType==='polygon')return rayScale(g.boundary,q.x,q.y);return 1/Math.sqrt((q.x/g.rx)**2+(q.y/g.ry)**2);}

// Nearest/farthest boundary points from the player, not center-line intersections.
// Keep this separate from legacy yardages until the new display is integrated.
export function greenBoundaryExtremes(g,origin={x:0,y:0}){
 if(![origin.x,origin.y].every(Number.isFinite))throw Error('Invalid green player origin');
 if(g.geometryType==='polygon'){if(!validGreenGeometry(g))throw Error('Invalid polygon green boundary geometry');return polygonExtremes(g,origin);}
 if(g.geometryType!==undefined&&g.geometryType!=='ellipse')throw Error('Unsupported green boundary geometry');
 if(![g.x,g.y,g.rx,g.ry,g.rotation??0,origin.x,origin.y].every(Number.isFinite)||g.rx<=0||g.ry<=0)throw Error('Invalid green boundary geometry');
 if(g.rx===g.ry&&origin.x===g.x&&origin.y===g.y){const front=greenPoint(g,-Math.PI/2),back=greenPoint(g,Math.PI/2);return{front:{...front,distance:g.rx},back:{...back,distance:g.rx}};}
 const n=256,step=2*Math.PI/n,at=t=>{const p=greenPoint(g,t);return{...p,distance:Math.hypot(p.x-origin.x,p.y-origin.y)};},values=Array.from({length:n},(_,i)=>at(i*step).distance);
 function extreme(maximum){
  const sign=maximum?-1:1,candidates=[];
  for(let i=0;i<n;i++)if(sign*values[i]<=sign*values[(i+n-1)%n]&&sign*values[i]<=sign*values[(i+1)%n])candidates.push(i);
  if(!candidates.length)candidates.push(0);
  let best=null;
  // Refine every sampled local extreme, avoiding assumptions about which lobe wins.
  for(const i of candidates){let a=(i-1)*step,b=(i+1)*step;const ratio=(Math.sqrt(5)-1)/2;let c=b-ratio*(b-a),d=a+ratio*(b-a),fc=sign*at(c).distance,fd=sign*at(d).distance;
   for(let k=0;k<52;k++){if(fc<=fd){b=d;d=c;fd=fc;c=b-ratio*(b-a);fc=sign*at(c).distance;}else{a=c;c=d;fc=fd;d=a+ratio*(b-a);fd=sign*at(d).distance;}}
   const p=at((a+b)/2);if(!best||sign*p.distance<sign*best.distance)best=p;
  }return best;
 }
 return{front:extreme(false),back:extreme(true)};
}

function worldPoint(g,x,y){const c=Math.cos(g.rotation||0),s=Math.sin(g.rotation||0);return{x:g.x+x*c-y*s,y:g.y+x*s+y*c};}
function rayScale(poly,dx,dy){let nearest=Infinity;for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length],ex=b[0]-a[0],ey=b[1]-a[1],den=dx*ey-dy*ex;if(Math.abs(den)<1e-12)continue;const t=(a[0]*ey-a[1]*ex)/den,u=(a[0]*dy-a[1]*dx)/den;if(t>=0&&u>=-1e-9&&u<=1+1e-9)nearest=Math.min(nearest,t);}return nearest;}
export function greenAngles(g,n=72){if(g.geometryType!=='polygon')return Array.from({length:n},(_,i)=>i/n*Math.PI*2);return [...new Set([...Array.from({length:n},(_,i)=>i/n*Math.PI*2),...g.boundary.map(([x,y])=>(Math.atan2(y/g.ry,x/g.rx)+Math.PI*2)%(Math.PI*2))])].sort((a,b)=>a-b);}
function polygonExtremes(g,origin){const ring=greenOutline(g);let front=null,back=null;const measure=p=>({...p,distance:Math.hypot(p.x-origin.x,p.y-origin.y)});for(let i=0;i<ring.length;i++){const [ax,ay]=ring[i],[bx,by]=ring[(i+1)%ring.length],dx=bx-ax,dy=by-ay,t=Math.max(0,Math.min(1,((origin.x-ax)*dx+(origin.y-ay)*dy)/(dx*dx+dy*dy)));const near=measure({x:ax+t*dx,y:ay+t*dy}),far=measure({x:ax,y:ay});if(!front||near.distance<front.distance)front=near;if(!back||far.distance>back.distance)back=far;}return{front,back};}
export function validGreenGeometry(g){
 if(!g||![g.x,g.y,g.rx,g.ry,g.rotation??0].every(Number.isFinite)||g.rx<=0||g.ry<=0)return false;
 if(g.geometryType===undefined||g.geometryType==='ellipse')return true;
 if(g.geometryType!=='polygon'||g.boundaryVersion!==1||!Array.isArray(g.boundary)||g.boundary.length<3||g.boundary.length>128||g.boundary.some(p=>!Array.isArray(p)||p.length!==2||!p.every(Number.isFinite)))return false;
 const cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);let area=0;
 for(let i=0;i<g.boundary.length;i++){const a=g.boundary[i],b=g.boundary[(i+1)%g.boundary.length];area+=a[0]*b[1]-a[1]*b[0];if(Math.hypot(b[0]-a[0],b[1]-a[1])<1e-8||cross(a,b,[0,0])<=1e-8)return false;
  for(let j=i+2;j<g.boundary.length;j++){if(i===0&&j===g.boundary.length-1)continue;const c=g.boundary[j],d=g.boundary[(j+1)%g.boundary.length];if(Math.max(a[0],b[0])>=Math.min(c[0],d[0])&&Math.min(a[0],b[0])<=Math.max(c[0],d[0])&&Math.max(a[1],b[1])>=Math.min(c[1],d[1])&&Math.min(a[1],b[1])<=Math.max(c[1],d[1])&&cross(a,b,c)*cross(a,b,d)<=0&&cross(c,d,a)*cross(c,d,b)<=0)return false;}
 }return area>1;
}

const polygonBoxes=new WeakMap();
export function greenContains(p,g){
 if(g.geometryType!=='polygon')return greenLevel(p,g)<=1;
 const q=greenLocal(p,g);let box=polygonBoxes.get(g);if(!box){box={minX:Math.min(...g.boundary.map(p=>p[0])),maxX:Math.max(...g.boundary.map(p=>p[0])),minY:Math.min(...g.boundary.map(p=>p[1])),maxY:Math.max(...g.boundary.map(p=>p[1]))};polygonBoxes.set(g,box);}
 if(q.x<box.minX-1e-9||q.x>box.maxX+1e-9||q.y<box.minY-1e-9||q.y>box.maxY+1e-9)return false;
 let inside=false;for(let i=0,j=g.boundary.length-1;i<g.boundary.length;j=i++){
  const a=g.boundary[j],b=g.boundary[i],cross=(q.x-a[0])*(b[1]-a[1])-(q.y-a[1])*(b[0]-a[0]);
  if(Math.abs(cross)<1e-8&&q.x>=Math.min(a[0],b[0])-1e-9&&q.x<=Math.max(a[0],b[0])+1e-9&&q.y>=Math.min(a[1],b[1])-1e-9&&q.y<=Math.max(a[1],b[1])+1e-9)return true;
  if((a[1]>q.y)!==(b[1]>q.y)&&q.x<(b[0]-a[0])*(q.y-a[1])/(b[1]-a[1])+a[0])inside=!inside;
 }return inside;
}
