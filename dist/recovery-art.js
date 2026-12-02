import {inPoly,lie} from './model.js';
// Decoration follows the scored polygons; grass tufts are not collision objects.
export function drawRecoveryAreas(s,project,style,{map=false}={}){
 let html='';for(const [index,h]of s.hazards.entries()){if(!h.recoveryArea)continue;const heavy=h.heavyRough,desert=style==='desert',fill=heavy?(desert?'#b3a078':'#989451'):'#929c65',points=h.poly.map(([x,y])=>{const p=project({x,y});return`${p.x.toFixed(2)},${p.y.toFixed(2)}`;}).join(' '),clip=`recoveryClip${index}`;
 html+=`<defs><clipPath id="${clip}"><polygon points="${points}"/></clipPath></defs><g data-recovery-area="${heavy?'heavy':'normal'}" data-recovery-style="${style}" pointer-events="none"><polygon points="${points}" fill="${fill}" stroke="${heavy?'#d5c487':'#85945b'}" stroke-width="1"/><g clip-path="url(#${clip})">`;
 const xs=h.poly.map(p=>p[0]),ys=h.poly.map(p=>p[1]),area=(Math.max(...xs)-Math.min(...xs))*(Math.max(...ys)-Math.min(...ys)),step=area>2500?6:2.5;let count=0,path='',stones='';
 for(let y=Math.min(...ys)+1;y<Math.max(...ys)&&count<700;y+=step*1.4)for(let x=Math.min(...xs)+1;x<Math.max(...xs)&&count<700;x+=step){const px=x+Math.sin(x*3+y)*step*.25,py=y+Math.cos(y*2+x)*step*.2;if(!inPoly({x:px,y:py},h.poly)||lie({x:px,y:py},s)!=='rough')continue;count++;const p=project({x:px,y:py}),q=map?{x:p.x,y:p.y-3}:project({x:px,y:py,z:heavy?.6+.3*Math.sin(x+y)**2:.2}),height=Math.max(map?3:.7,p.y-q.y),bend=(Math.sin(x*7+y)>0?1:-1)*height*.35;
 if(desert){stones+=`<ellipse cx="${p.x.toFixed(2)}" cy="${p.y.toFixed(2)}" rx="${Math.max(1,height*.3).toFixed(2)}" ry="${Math.max(.6,height*.14).toFixed(2)}" fill="#d0c5a1"/>`;path+=`M${p.x.toFixed(2)} ${p.y.toFixed(2)}l${(-height*.3).toFixed(2)} ${(-height*.7).toFixed(2)}m${(height*.3).toFixed(2)} ${(height*.7).toFixed(2)}l${(height*.4).toFixed(2)} ${(-height*.65).toFixed(2)}`;}
 else path+=`M${p.x.toFixed(2)} ${p.y.toFixed(2)}q${bend.toFixed(2)} ${(-height*.6).toFixed(2)} ${(bend-height*.25).toFixed(2)} ${(-height).toFixed(2)}M${p.x.toFixed(2)} ${p.y.toFixed(2)}l${(height*.25).toFixed(2)} ${(-height*.8).toFixed(2)}`;
 }
 html+=stones+`<path d="${path}" fill="none" stroke="${desert?'#777e55':heavy?'#ddd197':'#b9bd83'}" stroke-width="${map?.7:1}" opacity=".9"/></g></g>`;
 }return html;
}
