import {greenOutline} from './green-geometry.js';
import {greenYardages} from './guidance.js';
// Terrain/flag/weather only. This interface deliberately accepts no aim or result.
export function greenWindData(scene,conditions){
 const length=Math.hypot(scene.green.x,scene.green.y)||1,dx=scene.green.x/length,dy=scene.green.y/length;
 const relative=p=>({x:(p.x-scene.green.x)*dy-(p.y-scene.green.y)*dx,y:(p.x-scene.green.x)*dx+(p.y-scene.green.y)*dy});
 const edge=greenOutline(scene.green).map(([x,y])=>relative({x,y})),spanX=Math.max(...edge.map(p=>Math.abs(p.x))),spanY=Math.max(...edge.map(p=>Math.abs(p.y))),scale=Math.min(45/(spanX||1),43/(spanY||1)),at=p=>{const q=relative(p);return{x:174+q.x*scale,y:60-q.y*scale};};
 const windX=conditions?.windX||0,windY=conditions?.windY||0,speed=Math.hypot(windX,windY),right=windX*dy-windY*dx,forward=windX*dx+windY*dy;
 return {outline:greenOutline(scene.green).map(([x,y])=>at({x,y})),flag:at(scene.pin),yardages:greenYardages(scene).map(p=>({...p,screen:at(p)})),wind:{speed,right,forward}};
}
export function windReadoutDescription({speed,right,forward}){
 if(speed<.05)return 'Calm. No wind.';
 const parts=[];if(Math.abs(right)>speed*.1)parts.push(right>0?'right':'left');if(Math.abs(forward)>speed*.1)parts.push(forward>0?'toward the green':'toward you');
 return `${Math.round(speed)} mph, blowing ${parts.join(' and ')}.`;
}
export function greenWindMarkup(scene,conditions){
 const data=greenWindData(scene,conditions),fmt=n=>n.toFixed(2),p=data.flag,positions={back:18,flag:60,front:102},names={front:'Front',flag:'Flag',back:'Back'};
 let html='<g data-green-info="shape-and-flag" fill="none" stroke="white" stroke-width="2" stroke-linejoin="round">';
 html+=`<polygon id="greenInfoOutline" points="${data.outline.map(p=>`${fmt(p.x)},${fmt(p.y)}`).join(' ')}"/><path d="M${fmt(p.x)} ${fmt(p.y)}v-10l7 2.5-7 3.5" fill="white" stroke-width="1.4"/>`;
 for(const item of data.yardages){const y=positions[item.kind],q=item.screen;html+=`<path data-yardage-edge="${item.kind}" d="M108 ${y-4}H123L${fmt(q.x)} ${fmt(q.y)}" stroke-width="1.2"/>`;}
 html+='</g><g fill="white" font-family="Arial,sans-serif" font-size="15" font-weight="600">';
 for(const item of data.yardages)html+=`<text x="6" y="${positions[item.kind]}">${names[item.kind]} ${Math.round(item.distance)} yd</text>`;
 const w=data.wind,desc=windReadoutDescription(w);html+='</g><path d="M250 20V100" stroke="white" opacity=".4"/>';
 html+=`<g data-wind-info="true" role="button" tabindex="0" aria-label="${desc}" fill="white"><title>${desc}</title><rect x="264" y="8" width="90" height="104" fill="transparent"/>`;
 if(w.speed<.05)html+='<text x="309" y="66" text-anchor="middle" font-size="17" font-family="Arial">Calm</text>';
 else {const ux=w.right/w.speed,uy=-w.forward/w.speed,x=309+ux*18,y=48+uy*18;html+=`<path data-wind-arrow="true" d="M${fmt(309-ux*18)} ${fmt(48-uy*18)}L${fmt(x)} ${fmt(y)}M${fmt(x-ux*10-uy*6)} ${fmt(y-uy*10+ux*6)}L${fmt(x)} ${fmt(y)}L${fmt(x-ux*10+uy*6)} ${fmt(y-uy*10-ux*6)}" fill="none" stroke="white" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><text x="309" y="98" text-anchor="middle" font-size="17" font-family="Arial">${Math.round(w.speed)} mph</text>`;}
 return html+'</g>';
}
