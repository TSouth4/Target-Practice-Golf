import {REVIEW_EXAMPLES} from './review-examples.js';
const chosen=REVIEW_EXAMPLES.find(c=>c.key===new URL(location.href).searchParams.get('case'))||REVIEW_EXAMPLES[0];
const settings={scenario:chosen.scenario,holeSeed:chosen.seed,seed:731,layoutVersion:chosen.layoutVersion,landscape:chosen.landscape,difficulty:chosen.difficulty,basicHandicap:chosen.handicap,practiceMode:'free',controlsTutorialSeen:true};
const session={version:1,scenario:chosen.scenario,holeSeed:chosen.seed,seed:731,layoutVersion:chosen.layoutVersion,landscape:chosen.landscape,difficulty:chosen.difficulty,aim:{x:0,y:190},hasAim:false,practiceFilter:'mixed',recent:[chosen.scenario],encounter:'review-'+chosen.key};
const memory=new Map([['golfaim101-v2',JSON.stringify(settings)],['target-practice-free-session-v1',JSON.stringify(session)],['target-practice-introduction-v1',JSON.stringify({version:'introduction-v1',status:'skipped'})]]);
// A disposable session, installed before app startup; never reads the real saves.
Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{getItem:k=>memory.get(k)??null,setItem:(k,v)=>memory.set(k,String(v)),removeItem:k=>memory.delete(k),clear:()=>memory.clear()}});
document.body.classList.add('review-session');await import('./boot.js');
document.getElementById('homeContinuePractice').dispatchEvent(new Event('click'));
document.getElementById('reviewCaseTitle').textContent=chosen.title;
document.getElementById('reviewCaseQuestions').textContent=chosen.questions.join(' ');

document.getElementById('reviewCaseReset').onclick=()=>location.reload();
