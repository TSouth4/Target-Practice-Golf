import test from 'node:test';import assert from 'node:assert/strict';
import {HOLE_VARIETY_VERSION} from '../dist/hole-variety.js';
import {setupDOM} from './dom-harness.mjs';
const dom=setupDOM(),$=dom.$;
dom.storage.set('golfaim101-v2',JSON.stringify({scenario:'split',holeSeed:17,seed:17,layoutVersion:'variety-v1',practiceMode:'free'}));
await import('../dist/app.js?shape-save-compatibility');
test('restoring a v1 setting preserves its geometry version; starting fresh opts into the current layout',async()=>{
 assert.equal(JSON.parse(dom.storage.get('golfaim101-v2')).layoutVersion,'variety-v1');assert.doesNotMatch($('course').innerHTML,/studyMowingBands/);
 await $('freePracticeMenu').fire('click');assert.equal(JSON.parse(dom.storage.get('golfaim101-v2')).layoutVersion,HOLE_VARIETY_VERSION);
 await $('practiceRoundMenu').fire('click');const round=JSON.parse(dom.storage.get('target-practice-round-v1'));assert.equal(round.profile.layoutVersion,HOLE_VARIETY_VERSION);assert.equal(round.answers.length,0);
});
