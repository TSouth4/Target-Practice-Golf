import {readFile,writeFile,readdir,mkdir,copyFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
const root=fileURLToPath(new URL('../',import.meta.url)),dist=path.join(root,'dist');
const names=(await readdir(dist)).filter(n=>n.endsWith('.js')||n==='styles.css').sort();
const hash=createHash('sha256');
for(const name of names){hash.update(name+'\0');hash.update(await readFile(path.join(dist,name)));}
const release=hash.digest('hex').slice(0,16),folder=path.join(dist,'releases',release);
await mkdir(folder,{recursive:true});
for(const name of names)await copyFile(path.join(dist,name),path.join(folder,name));
let html=await readFile(path.join(dist,'index.html'),'utf8');
html=html.replace(/href="(?:releases\/[a-f0-9]+\/)?styles\.css"/,`href="releases/${release}/styles.css"`).replace(/src="(?:releases\/[a-f0-9]+\/)?(?:app|boot)\.js"/,`src="releases/${release}/boot.js"`);
await writeFile(path.join(dist,'index.html'),html);
console.log('Prepared complete asset release '+release+' ('+names.length+' files)');

// Same app shell and release, with a session-only boot and one different control.
let trial=html.replace(`releases/${release}/boot.js`,`releases/${release}/club-trial-boot.js`);
trial=trial.replace('<div id="aimDepthWrap">','<div id="trialClubWrap"><label for="trialClub">Choose club<select id="trialClub"></select></label></div><div id="aimDepthWrap">');
trial=trial.replace('<div id="practiceScreen">','<div id="practiceScreen"><p class="club-trial-note"><a href="index.html">← Back to the normal app</a> · Club selection test · nothing here is saved to your progress</p>');
await writeFile(path.join(dist,'club-test.html'),trial);

// Repeatable owner review cases reuse the actual app in a disposable session.
const {REVIEW_EXAMPLES}=await import('../dist/review-examples.js');
let review=html.replace(`releases/${release}/boot.js`,`releases/${release}/review-boot.js`);
review=review.replace('<div id="practiceScreen">','<div id="practiceScreen"><section class="review-case-note"><a href="review-examples.html">← All review examples</a> · <a href="index.html">Normal app</a><h2 id="reviewCaseTitle"></h2><p id="reviewCaseQuestions"></p><small>Fixed starting example · results stay in this disposable session</small><button id="reviewCaseReset" class="secondary">Reset example</button></section>');
await writeFile(path.join(dist,'review-example.html'),review);
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const cards=REVIEW_EXAMPLES.map(c=>`<section><h2>${esc(c.title)}</h2><p>${c.handicap} handicap · ${c.difficulty} conditions · ${esc(c.landscape)}</p><ul>${c.questions.map(q=>`<li>${esc(q)}</li>`).join('')}</ul><a class="button" href="review-example.html?case=${c.key}">Open fixed example →</a></section>`).join('');
await writeFile(path.join(dist,'review-examples.html'),`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Content and recommendation review · Target Practice</title><style>body{font:16px/1.6 Arial;background:#f5f4ed;color:#173f35;margin:0}main{max-width:1000px;margin:auto;padding:24px}header img{max-width:340px;width:80%}h1{line-height:1.2}section{border:1px solid #ccd5c2;background:#fffef9;padding:20px;border-radius:12px;margin:20px 0}a{color:inherit}.button{display:inline-block;padding:10px 16px;background:#173f35;color:white;border-radius:8px;text-decoration:none;min-height:24px}li{margin:8px 0}</style><main><header><a href="index.html"><img src="assets/target-practice-logo.png" alt="Target Practice"></a></header><h1>New content and recommendation review</h1><p>Choose an example, make your own decision, then reveal and compare. These are review questions, not claims that the recommendation is correct. Each link starts the same hole, profile and conditions. Nothing here changes your normal progress.</p><p>Tell us the example name, your target and what you would change. The new heavy-rough recovery cost is an illustrative teaching assumption, not measured player data. There are no automatic penalty strokes or lost balls in these areas.</p>${cards}<a href="index.html">Back to normal app</a></main></html>`);
