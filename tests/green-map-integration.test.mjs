import test from 'node:test';
import assert from 'node:assert/strict';
import {setupDOM} from './dom-harness.mjs';
const dom=setupDOM(),$=dom.$;
await import('../dist/app.js?green-map-integration');
test('map contains terrain and weather only and uses accessible labeled details',async()=>{
 const map=$('greenMapReadout'),before=map.innerHTML,saved=dom.storage.get('golfaim101-v2');
 assert.match(before,/greenInfoOutline/);assert.match(before,/data-yardage-edge="front"/);assert.match(before,/data-wind-info/);assert.doesNotMatch(before,/idealCloud|shotCloud|yourContour|data-target/);
 await map.fire('click',{stopPropagation(){}});assert.equal($('greenMapDetails').hidden,false);assert.equal(map.attrs['aria-expanded'],'true');assert.match($('greenMapDetails').textContent,/Front.*Flag.*Back.*ground/);
 await map.fire('keydown',{key:' ',preventDefault(){},stopPropagation(){}});assert.equal($('greenMapDetails').hidden,true);assert.equal(dom.storage.get('golfaim101-v2'),saved);
 await map.fire('click',{stopPropagation(){}});$('aimX').value='12';await $('aimX').fire('input');assert.equal(map.innerHTML,before);assert.equal($('greenMapDetails').hidden,true);
 assert.doesNotMatch($('course').innerHTML,/green-yardage-callout/);
});
