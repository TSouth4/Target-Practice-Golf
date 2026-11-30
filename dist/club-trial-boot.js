// Test session uses memory only: no reads or writes to the player's browser saves.
const entries=new Map([
 ['golfaim101-v2',JSON.stringify({practiceMode:'free',controlsTutorialSeen:true})],
 ['target-practice-introduction-v1',JSON.stringify({version:'introduction-v1',status:'skipped'})]
]);
Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{getItem:key=>entries.get(key)??null,setItem:(key,value)=>entries.set(key,String(value)),removeItem:key=>entries.delete(key),clear:()=>entries.clear()}});
globalThis.TARGET_PRACTICE_CLUB_TRIAL=true;
document.body.classList.add('club-trial');
await import('./boot.js');
document.getElementById('freePracticeMenu').dispatchEvent(new Event('click'));
document.getElementById('aimQuickHelp').textContent='Tap or drag to aim. Choose a stock club below.';
document.getElementById('practiceIntro').textContent='Club selection test · full stock shots · results are not saved';

document.querySelector('#basicHandicap option[value="custom"]').disabled=true;
