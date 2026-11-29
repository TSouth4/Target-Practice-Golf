import {greenOutline} from './green-geometry.js';
import {greenBoundaryYardages} from './guidance.js';
// Terrain/flag/weather only. This interface deliberately accepts no aim or result.
export function greenWindData(scene,conditions){
 const length=Math.hypot(scene.green.x,scene.green.y)||1,dx=scene.green.x/length,dy=scene.green.y/length;
 const relative=p=>({x:(p.x-scene.green.x)*dy-(p.y-scene.green.y)*dx,y:(p.x-scene.green.x)*dx+(p.y-scene.green.y)*dy});
 const edge=greenOutline(scene.green).map(([x,y])=>relative({x,y})),spanX=Math.max(...edge.map(p=>Math.abs(p.x))),spanY=Math.max(...edge.map(p=>Math.abs(p.y))),scale=Math.min(35/(spanX||1),35/(spanY||1)),at=p=>{const q=relative(p);return{x:108+q.x*scale,y:43-q.y*scale};};
 const windX=conditions?.windX||0,windY=conditions?.windY||0,speed=Math.hypot(windX,windY),right=windX*dy-windY*dx,forward=windX*dx+windY*dy;
 return {outline:greenOutline(scene.green).map(([x,y])=>at({x,y})),flag:at(scene.pin),yardages:greenBoundaryYardages(scene).map(p=>({...p,screen:at(p)})),wind:{speed,right,forward}};
}
export function windReadoutDescription({speed,right,forward}){
 if(speed<.05)return 'Calm. No wind.';
 const parts=[];if(Math.abs(right)>speed*.1)parts.push(right>0?'right':'left');if(Math.abs(forward)>speed*.1)parts.push(forward>0?'toward the green':'toward you');
 return `${Math.round(speed)} mph, blowing ${parts.join(' and ')}.`;
}
export function greenWindMarkup(scene,conditions){
 const data=greenWindData(scene,conditions),fmt=n=>n.toFixed(2),p=data.flag,positions={back:16,flag:48,front:80};
 let html='<g data-green-info="shape-and-flag" fill="none" stroke="white" stroke-width="2" stroke-linejoin="round">';
 html+=`<polygon id="greenInfoOutline" points="${data.outline.map(p=>`${fmt(p.x)},${fmt(p.y)}`).join(' ')}"/><path d="M${fmt(p.x)} ${fmt(p.y)}v-10l7 2.5-7 3.5" fill="white" stroke-width="1.4"/>`;
 for(const item of data.yardages){const y=positions[item.kind],q=item.screen;html+=`<path data-yardage-edge="${item.kind}" d="M36 ${y-4}H51L${fmt(q.x)} ${fmt(q.y)}" stroke-width="1.2"/>`;}
 html+='</g><g fill="white" font-family="Arial,sans-serif" font-size="14" font-weight="600">';
 for(const item of data.yardages)html+=`<text x="6" y="${positions[item.kind]}">${Math.round(item.distance)}</text>`;
 const w=data.wind,desc=windReadoutDescription(w);html+='<text x="6" y="99" font-size="11" font-weight="400">yd</text></g>';
 html+=`<g data-wind-info="true" aria-label="${desc}" fill="white"><title>${desc}</title><rect x="4" y="101" width="152" height="30" fill="transparent"/>`;
 if(w.speed<.05)html+='<text x="80" y="119" text-anchor="middle" font-size="14" font-family="Arial">Calm</text>';
 else {const ux=w.right/w.speed,uy=-w.forward/w.speed,x=48+ux*10,y=114+uy*10;html+=`<path data-wind-arrow="true" d="M${fmt(48-ux*10)} ${fmt(114-uy*10)}L${fmt(x)} ${fmt(y)}M${fmt(x-ux*6-uy*4)} ${fmt(y-uy*6+ux*4)}L${fmt(x)} ${fmt(y)}L${fmt(x-ux*6+uy*4)} ${fmt(y-uy*6-ux*4)}" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><text x="105" y="119" text-anchor="middle" font-size="14" font-family="Arial">${Math.round(w.speed)} mph</text>`;}
 return html+'</g>';
}

export function greenReadoutDescription(scene,conditions){const names={front:'Front',flag:'Flag',back:'Back'};return greenBoundaryYardages(scene).map(p=>`${names[p.kind]} ${Math.round(p.distance)} yd`).join(' · ')+'. '+windReadoutDescription(greenWindData(scene,conditions).wind);}
