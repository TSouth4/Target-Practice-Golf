import {inPoly,lie} from './model.js';
// A clipped canopy texture explains wooded recovery from above. These crowns
// are decoration, not individual collision objects or extra scored tree areas.
export function drawOverheadTrees(s,project,color){
 let html='<g data-overhead-trees="true" pointer-events="none">';
 for(const [index,h] of s.hazards.entries()){
  if(h.kind!=='trees')continue;
  const clip=`overheadTrees${index}`,points=h.poly.map(([x,y])=>{const p=project({x,y});return `${p.x.toFixed(2)},${p.y.toFixed(2)}`;}).join(' '),xs=h.poly.map(p=>p[0]),ys=h.poly.map(p=>p[1]),step=h.forest?11:16;
  html+=`<defs><clipPath id="${clip}"><polygon points="${points}"/></clipPath></defs><g clip-path="url(#${clip})">`;let count=0;
  for(let y=Math.min(...ys)+3;y<Math.max(...ys)&&count<220;y+=step)for(let x=Math.min(...xs)+3;x<Math.max(...xs)&&count<220;x+=step){const p={x:x+Math.sin(y+x)*step*.3,y:y+Math.cos(x-y)*step*.3};if(!inPoly(p,h.poly)||lie(p,s)!=='trees')continue;count++;const a=project(p),b=project({x:p.x+3.5+1.5*Math.sin(x+y)**2,y:p.y}),r=Math.max(.5,Math.abs(b.x-a.x));html+=`<g fill="${color}" opacity=".45"><circle cx="${a.x.toFixed(2)}" cy="${a.y.toFixed(2)}" r="${r.toFixed(2)}"/><circle cx="${(a.x-r*.6).toFixed(2)}" cy="${(a.y+r*.2).toFixed(2)}" r="${(r*.65).toFixed(2)}"/><circle cx="${(a.x+r*.45).toFixed(2)}" cy="${(a.y-r*.4).toFixed(2)}" r="${(r*.7).toFixed(2)}"/></g><circle cx="${(a.x-r*.35).toFixed(2)}" cy="${(a.y-r*.3).toFixed(2)}" r="${(r*.7).toFixed(2)}" fill="#9cae79" opacity=".18"/>`;}
  html+='</g>';
 }return html+'</g>';
}
