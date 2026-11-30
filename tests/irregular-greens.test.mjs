import test from 'node:test';import assert from 'node:assert/strict';
import {greenShapeScene,IRREGULAR_GREEN_EXAMPLES} from '../dist/green-shape-fixtures.js';
import {greenOutline,greenPoint,greenAngles,greenContains,greenBoundaryExtremes,validGreenGeometry} from '../dist/green-geometry.js';
import {shapedGreen} from '../dist/green-shape-generation.js';
import {inGreen,lie,SCENARIOS,evaluate,samples,DEFAULT_COSTS} from '../dist/model.js';import {generateScenario} from '../dist/practice.js';
import {validateTeeScenario,touchesGreen} from '../dist/tee-generator.js';import {projectSurface,unprojectSurface,surfaceHeight} from '../dist/surfaces.js';
import {greenWindData} from '../dist/green-wind-readout.js';
const near=(a,b,t=1e-6)=>assert.ok(Math.abs(a-b)<t,`${a} != ${b}`);
test('irregular shapes share exact outline, pin, classification, distances and picking',()=>{
 for(const f of IRREGULAR_GREEN_EXAMPLES){const s=greenShapeScene(f.id),g=s.green;assert.equal(validGreenGeometry(g),true);assert.deepEqual(validateTeeScenario(s,{minimumReach:160}),[]);assert.equal(lie(s.pin,s),'green');
 for(const t of greenAngles(g)){assert.equal(inGreen(greenPoint(g,t,.99),s),true);assert.equal(inGreen(greenPoint(g,t,1.01),s),false);}
 const ring=greenOutline(g),data=greenWindData(s,{});assert.equal(data.outline.length,ring.length);
 const extremes=greenBoundaryExtremes(g);for(let i=0;i<ring.length;i++)for(let j=0;j<=50;j++){const a=ring[i],b=ring[(i+1)%ring.length],x=a[0]+(b[0]-a[0])*j/50,y=a[1]+(b[1]-a[1])*j/50,d=Math.hypot(x,y);assert.ok(d>=extremes.front.distance-1e-8&&d<=extremes.back.distance+1e-8);}
 for(const p of [g,greenPoint(g,3.8,.6),greenPoint(g,4.5,.6)]){const q=projectSurface(s,p,8),picked=unprojectSurface(s,q.x,q.y,8);assert.equal(inGreen(picked,s),true);near(picked.x,p.x,1);near(picked.y,p.y,1);}
 }
});
test('L-shaped notch is excluded from scoring, relief and hazard intersection',()=>{
 const g=shapedGreen({x:0,y:150,rx:20,ry:20},'l-shape'),s={green:g,hazards:[],fairway:[[-40,0],[40,0],[40,190],[-40,190]],bounds:[-75,75],maxY:220,pin:{x:-5,y:155}};
 const end={x:12,y:162},pattern={carry:Math.hypot(end.x,end.y),roll:0,sdSide:0,sdLong:0,bigPct:0,bigShort:0,start:0,curve:0,bias:0,rho:0};const outcomes=evaluate(end,pattern,s,DEFAULT_COSTS,samples(100,731));assert.equal(outcomes.counts.green,0);assert.equal(outcomes.counts.fairway,100);
 assert.equal(inGreen({x:12,y:162},s),false);assert.equal(surfaceHeight(s,{x:12,y:162}),0);assert.equal(touchesGreen([[10,160],[15,160],[15,165],[10,165]],s),false);assert.equal(touchesGreen([[-8,145],[-2,145],[-2,151],[-8,151]],s),true);
 assert.equal(greenContains({x:2.4,y:160},g),true);assert.equal(greenContains({x:2.41,y:160},g),false);
});
test('invalid, crossed, off-center-kernel and unsupported polygon versions are rejected',()=>{
 const g=shapedGreen({x:0,y:150,rx:20,ry:20},'l-shape');for(const change of [{boundaryVersion:2},{boundary:[[0,0],[2,2],[0,2],[2,0]]},{boundary:[[1,1],[3,1],[3,3],[1,3]]},{boundary:[[NaN,0],[1,0],[0,1]]}])assert.equal(validGreenGeometry({...g,...change}),false);
 assert.throws(()=>greenBoundaryExtremes(g,{x:NaN,y:0}),/Invalid/);
});
test('new generation mixes shapes safely while retaining old seeded geometry',()=>{
 const forms=new Set();for(const base of SCENARIOS)for(let seed=1;seed<=64;seed++){const s=generateScenario(base,seed,'variety-v2');forms.add(s.green.form||'oval');if(s.green.form)assert.ok(greenBoundaryExtremes(s.green,s.pin).front.distance>=3-1e-8);assert.deepEqual(validateTeeScenario(s,{minimumReach:s.type==='tee'?180:160}),[]);assert.equal(lie(s.pin,s),'green');if(seed<3)assert.deepEqual(s,generateScenario(base,seed,'variety-v2'));}
 for(const form of ['angled','kidney','pear','l-shape','oval'])assert.ok(forms.has(form));
 for(const base of SCENARIOS)for(const version of [null,'variety-v1']){const s=generateScenario(base,23,version);assert.equal(s.green.geometryType,undefined);assert.equal(s.green.rotation,undefined);}
});
