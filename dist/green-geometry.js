// Shared ellipse geometry; rotation is radians, positive counterclockwise in yard coordinates.
// Missing/zero rotation keeps the original arithmetic and geometry.
export function greenLocal(p,g){const x=p.x-g.x,y=p.y-g.y;if(!g.rotation)return{x,y};const c=Math.cos(g.rotation),s=Math.sin(g.rotation);return{x:x*c+y*s,y:-x*s+y*c};}
export function greenLevel(p,g){const q=greenLocal(p,g);return(q.x/g.rx)**2+(q.y/g.ry)**2;}
export function greenPoint(g,t,r=1){const x=Math.cos(t)*g.rx*r,y=Math.sin(t)*g.ry*r;if(!g.rotation)return{x:g.x+x,y:g.y+y};const c=Math.cos(g.rotation),s=Math.sin(g.rotation);return{x:g.x+x*c-y*s,y:g.y+x*s+y*c};}
export function greenOutline(g,n=72,extra=0){const ring={...g,rx:g.rx+extra,ry:g.ry+extra};return Array.from({length:n},(_,i)=>{const p=greenPoint(ring,i/n*Math.PI*2);return[p.x,p.y];});}
export function greenBounds(g){const c=Math.cos(g.rotation||0),s=Math.sin(g.rotation||0),x=Math.hypot(g.rx*c,g.ry*s),y=Math.hypot(g.rx*s,g.ry*c);return{minX:g.x-x,maxX:g.x+x,minY:g.y-y,maxY:g.y+y};}
export function greenRadiusAlong(g,dx,dy){const q=greenLocal({x:g.x+dx,y:g.y+dy},g);return 1/Math.sqrt((q.x/g.rx)**2+(q.y/g.ry)**2);}

// Nearest/farthest boundary points from the player, not center-line intersections.
// Keep this separate from legacy yardages until the new display is integrated.
export function greenBoundaryExtremes(g,origin={x:0,y:0}){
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
