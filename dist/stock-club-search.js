import {trainingBag} from './bag.js';
import {evaluate,aimAtDistance,patternAtTarget} from './model.js';
// The trial benchmark can choose only the same stock shots offered to the player.
export async function optimizeStockClubs(aim,p,s,c,draws,yieldControl=async()=>{}){
 let best=null,evaluated=0;const range=s.aimXRange||[-60,60];
 const bag=trainingBag({...p,stockBag:undefined});
 for(const club of bag){const carry=club.stock-club.roll;if(carry<50||carry>330)continue;
  const xs=new Set([aim.x]);for(let x=range[0];x<=range[1];x+=2)xs.add(x);
  for(const x of xs){if(Math.abs(x)>=carry)continue;const candidate={x,y:Math.sqrt(carry*carry-x*x)},pattern=patternAtTarget(candidate,p),result=evaluate(candidate,pattern,s,c,draws);evaluated++;if(!best||result.expected<best.result.expected)best={aim:candidate,pattern,result};}
  await yieldControl();
 }
 if(!best)throw Error('No stock shot is available.');return {...best,evaluated};
}
