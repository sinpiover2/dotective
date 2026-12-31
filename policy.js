// Guided investigations: what a teacher shows, lets students add, or holds for later.
// One set of rules (can, vis, eff) decides what every menu, picture, formula and file may show.
// This is classroom guidance, not a lock. A student can always start an ordinary desk somewhere else.
//
// Each part has an id, a name, what it covers, and the toolbar tool it belongs to, if any.
// A part marked free can be shown or left for students to add, but not held.
const PARTS=[
 {t:'Fit a line',k:[
  ['myline','My line','A line students place and drag','line'],['myeq','Equation of My line','The equation of the line a student placed','line'],
  ['connect','Connecting lines','Lines that join the dots','line'],['diag','The line y = x','','line'],
  ['fit','Line of best fit','The computer’s line, its equation, and anything measured from it','line'],['r','Correlation and R²','Also covariance','line'],
  ['linedist','Distances from a line or an average','Drawn for every dot, with the Ruler','ruler'],['linesum','Totals of those distances','Sum, mean or median of the distances','ruler']]},
 {t:'Organize the cases',k:[
  ['separate','Separate','','separate',1],['order','Order','','order',1],['stack','Stack','','stack',1],['label','Label','','label',1],['key','Color key','','key',1],['dividers','Dividers','','dividers'],['reference','Reference lines','','reference'],
  ['usegroups','Use this plot’s groups','Fills in a Summary Table or bars from a plot'],['links','Make a linked view','Buttons that build the table from the bars, or the bars from the table']]},
 {t:'Count and choose the whole',k:[
  ['n','Counts','On plots, dividers, tables and bars','counts'],['totals','Totals','The edges of a Summary Table, and the size of each bar'],['pct','Percentages','Exact percents, everywhere','counts'],
  ['summary','Summary Table','','summary'],['bars','Segmented bars','','bars']]},
 {t:'Describe a distribution',k:[
  ['mean','Mean','','averages'],['median','Median','','averages'],['mode','Mode','','averages'],['midrange','Midrange','','averages'],['avgnum','The number beside a center or spread','Hold this to show only the marker','averages'],['avgline','Average lines','','averages'],
  ['range','Range','','spread'],['quart','Quartiles and IQR','On plots, in formulas, and dividers set to the middle 50%','spread'],['mad','Mean absolute deviation (MAD)','','spread'],['sd','Standard deviation (SD)','On plots and in formulas','spread'],
  ['hat','Hat plots','','hats'],['box','Box plots','','hats'],['meter','Color meter','','meter']]},
 {t:'Chance and help',k:[
  ['sampler','Sampler','','sampler',1],['collect','Collect a statistic','Keeps a number from each run','sampler'],['bulk','More than 10 at a time','Longer runs and longer collections','sampler'],['showme','Show me','In the tutorials'],['doit','Do it for me','In the tutorials']]},
 {t:'Windows',k:[['cards','Cards','','cards',1],['table','Table','','table',1],['plot','Plot','','plot',1],['slider','Slider','','slider',1],['text','Text','','text',1]]}];
const PART={},TOOLPARTS={};for(const g of PARTS)for(const[id,t,d,tool,free]of g.k){PART[id]={id,t,d,tool,free,g:g.t};if(tool)(TOOLPARTS[tool]||=[]).push(id)}
// Where a student finds a tool once it is released
const WHERE={line:'Lines',ruler:'Ruler',counts:'Counts',averages:'Center',spread:'Spread',hats:'Hat, box'};
// Plans: one question for the teacher, and the few tools that would answer it. ask is what the teacher picks, t is the name students see.
const PRESETS={
 dots:{ask:'How to organize the data',t:'Organize the dots',d:'Counts, the Summary Table, bars and percents wait.',s:{usegroups:'hold',links:'hold',n:'hold',totals:'hold',pct:'hold',summary:'hold',bars:'hold'}},
 eye:{ask:'Which group has the bigger share',t:'Compare by eye',d:'Exact percents wait. Counts and 100% bars are ready.',s:{pct:'hold'}},
 fit:{ask:'Where a line belongs',t:'Fit by hand',d:'The computer’s line, equations and correlation wait.',s:{connect:'add',diag:'add',meter:'add',myeq:'hold',fit:'hold',r:'hold',linesum:'hold'}},
 typical:{ask:'What is typical, or how spread out',t:'Find what is typical',d:'Center, spread, hat plots, box plots and the color meter wait.',s:{mean:'hold',median:'hold',mode:'hold',midrange:'hold',avgnum:'hold',avgline:'hold',range:'hold',mad:'hold',sd:'hold',hat:'hold',box:'hold',quart:'hold',meter:'hold'}},
 chance:{ask:'What chance will do',t:'Watch what chance does',d:'Collecting results and long runs wait. Students start with short runs.',s:{collect:'hold',bulk:'hold'}},
 open:{ask:'Nothing. They are just exploring',t:'Open exploration',d:'Every tool is ready.',s:{}}};
// Releases, in teaching order. Parts that belong together share one code. Any part not named here is a release of its own.
const STEPS=[{id:'step_counts',t:'Counts and the Summary Table',k:['n','totals','summary','usegroups']},{id:'step_bars',t:'Segmented bars',k:['bars','links']},{id:'pct',t:'Exact percents',k:['pct']},
 {id:'myeq',t:'The equation of their own line',k:['myeq']},{id:'step_fit',t:'The computer’s line of best fit',k:['fit','linesum']},{id:'r',t:'Correlation and R²',k:['r']},
 {id:'step_avg',t:'Center: mean, median, mode, midrange',k:['mean','median','mode','midrange','avgnum','avgline','meter']},{id:'step_spread',t:'Range, IQR, MAD, hat plots and box plots',k:['range','quart','mad','hat','box']},{id:'sd',t:'Standard deviation',k:['sd']},
 {id:'collect',t:'Collect a statistic',k:['collect']},{id:'bulk',t:'Long runs',k:['bulk']},{id:'step_help',t:'Help in the tutorials',k:['showme','doit']}];
for(const id in PART)if(!STEPS.some(q=>q.k.includes(id)))STEPS.push({id,t:PART[id].t,k:[id]});
const STEP=Object.fromEntries(STEPS.map(q=>[q.id,q]));
// The releases for the parts in ids. A step with one part left goes by that part's own name.
const stepsFor=ids=>STEPS.map(q=>({...q,k:q.k.filter(k=>ids.includes(k))})).filter(q=>q.k.length).map(q=>q.k.length==1&&STEP[q.id].k.length>1&&!(q.id=='step_bars'&&q.k[0]=='bars')?{...q,t:PART[q.k[0]].t}:q);

let GD=null;// the rules in force on this desk, or null for ordinary exploration
const can=id=>!GD||GD.s[id]!='hold'||GD.rel.includes(id);
const canAll=ids=>!GD||ids.every(can);
// On show, not just allowed: a part left for students to add stays out of the menus until they add it.
const vis=id=>!GD||can(id)&&(GD.s[id]!='add'||GD.add.includes(id));
const toolCan=t=>!GD||!TOOLPARTS[t]||TOOLPARTS[t].some(can);
const heldNow=()=>GD?Object.keys(PART).filter(id=>!can(id)):[];
const newId=(n=6)=>Array.from(crypto.getRandomValues(new Uint8Array(n)),b=>'23456789abcdefghjkmnpqrstuvwxyz'[b%31]).join('');
// Take rules from a link or a file, and keep only what makes sense.
function cleanGuide(g){if(!g||typeof g!='object'||typeof g.s!='object'||!g.s)return null;const s={},ids=v=>Array.isArray(v)?[...new Set(v.filter(x=>Object.hasOwn(PART,x)))]:[];
 for(const id in PART){const v=g.s[id];if(v=='add'||v=='hold'&&!PART[id].free)s[id]=v}
 const codes={};if(g.codes&&typeof g.codes=='object')for(const id in g.codes)if((Object.hasOwn(PART,id)||Object.hasOwn(STEP,id))&&/^[a-z0-9]{4,20}$/.test(g.codes[id]))codes[id]=g.codes[id];
 return{v:1,id:/^[a-z0-9]{3,20}$/.test(g.id||'')?g.id:newId(),name:String(g.name||'Guided investigation').slice(0,60),s,rel:ids(g.rel),add:ids(g.add),codes}}
// The toolbar a guided desk starts with
const guideTools=s=>ALLTOOLS.filter(t=>!TOOLPARTS[t]||TOOLPARTS[t].some(id=>!s[id]));

// ---- links ----
const guideQuery=g=>{const of=v=>Object.keys(g.s).filter(id=>g.s[id]==v).join(','),q=['guided='+encodeURIComponent(g.name),'id='+g.id];if(of('hold'))q.push('hold='+of('hold'));if(of('add'))q.push('add='+of('add'));const c=Object.entries(g.codes||{}).filter(([id])=>(STEP[id]?.k||[id]).some(k=>g.s[k]=='hold'));if(c.length)q.push('codes='+c.map(e=>e.join('.')).join(','));return q.join('&')};
function guideFrom(q){if(!q.has('guided')&&!q.has('hold'))return null;const s={};for(const v of['add','hold'])for(const id of(q.get(v)||'').split(','))if(id)s[id.trim()]=v;return cleanGuide({name:q.get('guided'),id:q.get('id')||'link',s,codes:Object.fromEntries((q.get('codes')||'').split(',').filter(Boolean).map(e=>e.split('.')))})}

// ---- one answer for pictures and readouts ----
const averageNumber=k=>canAll([k,'avgnum']);
// A plot as this desk may show it. The plot itself is not changed.
function eff(o){if(!GD)return o;const avg={};for(const k in o.avg)avg[k]=o.avg[k]&&can(k);const M=o.mall,m=o.met,part=id=>can(id);
 return{...o,avg,num:o.num&&part('avgnum'),avl:o.avl&&part('avgline'),n:o.n&&part('n'),pct:part('pct')?o.pct:'',line:part('myline')?o.line:null,fit:o.fit&&part('fit'),diag:o.diag&&part('diag'),
  con:part('connect')?o.con:'',hat:part('hat')&&(!/^(mad|sd)$/.test(o.hat)||part(o.hat))?o.hat:'',sp:Object.fromEntries(spreadsOn(o).filter(k=>part(SPART[k])).map(k=>[k,true])),box:o.box&&part('box'),div:part('dividers')?o.div:null,refx:part('reference')?o.refx:[],refy:part('reference')?o.refy:[],rul:toolCan('ruler')?o.rul:null,
  met:m&&part('meter')&&can(m.f||'mean')?m:null,mall:M&&measureOK(M.ref)?M:null}}
const measureOK=ref=>can('linedist')&&(ref=='mine'?can('myline'):ref=='fit'?can('fit'):ref=='diag'?can('diag'):can(ref));
// The parts a collected statistic needs
const statParts=q=>q.fn=='n'?['n']:q.fn=='pct'?['pct']:q.fn=='slope'?['fit']:q.fn=='r'?['r']:q.fn=='diff'?[q.m||'mean','avgnum']:[q.fn,'avgnum'];
// The parts a formula's functions need
const FNPARTS={linregrslope:['fit'],linregrintercept:['fit'],correlation:['r'],rsquared:['r'],covariance:['r'],mean:['mean','avgnum'],median:['median','avgnum'],midrange:['midrange','avgnum'],q1:['quart'],q3:['quart'],iqr:['quart'],percentile:['quart'],stddev:['sd','avgnum'],samplestddev:['sd','avgnum'],popstddev:['sd','avgnum'],variance:['sd','avgnum'],popvariance:['sd','avgnum'],stderror:['sd','avgnum'],count:['n'],proportion:['pct']};
const fnOK=n=>canAll(FNPARTS[n]||[]);
const usesHeld=f=>Object.keys(FNPARTS).some(n=>!fnOK(n)&&new RegExp('(^|[^\\p{L}\\p{N}_])'+n+'\\s*\\(','iu').test(f||''));

// ---- answers already on a desk ----
// Lists what a desk already gives away, and takes it out of the copy it is given. With keepFormulas, a formula stays but has no values until its function is released.
function strip(d,keepFormulas){const F=[],say=(t,kind='out')=>F.push({t,kind}),off=(o,k,v)=>{o[k]=v};
 for(const o of d.objs){const nm=`The plot “${d.colls[o.coll]?.name||''}”`;
  if(o.kind=='plot'){const A1=[['fit','fit',false,'shows the line of best fit'],['diag','diag',false,'shows y = x'],['n','n',false,'shows counts'],['pct','pct','','shows percents'],['hat','hat','','has a hat plot'],['box','box',false,'has a box plot'],['con','connect','','has connecting lines'],['line','myline',null,'has a line already placed'],['met','meter',null,'has the color meter'],['div','dividers',null,'has dividers']];
   for(const[k,id,v,t]of A1)if(o[k]&&!can(id)){off(o,k,v);say(`${nm} ${t}.`)}
   if(/^(mad|sd)$/.test(o.hat)&&!can(o.hat)){o.hat='';say(`${nm} has a hat plot.`)}
   for(const k of spreadsOn(o))if(!can(SPART[k])){o.sp[k]=false;say(`${nm} shows the ${SPREAD[k][0]}.`)}
   for(const k in o.avg||{})if(o.avg[k]&&!can(k)){o.avg[k]=false;say(`${nm} shows the ${k}.`)}
   if(o.mall&&!measureOK(o.mall.ref)){o.mall=null;say(`${nm} measures from a line or average that is held.`)}
   if(!can('reference')&&(o.refx?.length||o.refy?.length)){o.refx=[];o.refy=[];say(`${nm} has reference lines.`)}}
  if(o.kind=='summary'&&o.mode!='n'&&!can('pct')){o.mode='n';say('A Summary Table shows percents.')}if(o.kind=='bars'&&o.show&&!can('pct')){o.show=false;say('Segmented bars show their numbers.')}if(o.kind=='bars'&&!can('n'))o.scale='pct';
  if(o.kind=='sampler'&&o.stat?.rp&&!can('pct')){o.stat.rp=false;say(`The sampler “${o.name}” keeps a running percent.`)}
  if(o.kind=='text'&&String(o.t||'').trim())say(`Read this note for answers: “${String(o.t).trim().slice(0,60)}${o.t.trim().length>60?'…':''}”`,'read');
  if(o.kind=='pic')say('A picture is on the desk. Check that it does not show an answer.','read');if(o.kind=='plot'&&o.bg)say(`${nm} has a background picture. Check it.`,'read');if(o.kind=='plot'&&o.ink?.length)say(`${nm} has a drawing on it. Check it.`,'read')}
 if(!can('summary')||!can('bars')){const w=d.objs.filter(o=>o.kind=='summary'&&!can('summary')||o.kind=='bars'&&!can('bars'));if(w.length){d.objs=d.objs.filter(o=>!w.includes(o));w.forEach(o=>say(o.kind=='bars'?'Segmented bars are on the desk.':'A Summary Table is on the desk.'))}}
 for(const c of Object.values(d.colls)){const bad=c.attrs.filter(a=>a.q&&!canAll(statParts(a.q))||a.src&&!measureOK(a.src)||a.f&&usesHeld(a.f)&&!keepFormulas);
  if(bad.length){for(const a of bad){say(`The column “${a.name}” in “${c.name}” holds a result that is held for later.`);c.rows.forEach(r=>delete r[a.id])}c.attrs=c.attrs.filter(a=>!bad.includes(a))}
  for(const a of c.attrs)if(!a.f&&!a.q&&/slope|intercept|best fit|predict|residual|correlation|r²|r2|percent|average|\bmean\b|median/i.test(a.name))say(`The column “${a.name}” in “${c.name}” may be an answer. Check it.`,'read')}
 return F}

// ---- releasing ----
let waiting=[];// releases that arrive during a drag wait until the hand lets go
function release(ids,quiet,say){if(!GD)return[];const now=ids.filter(id=>PART[id]&&!can(id));if(!now.length)return[];if(hand){waiting.push([now,quiet,say]);return now}
 GD.rel.push(...now);if(doc.tools)for(const id of now){const t=PART[id].tool;if(t&&!doc.tools.includes(t))doc.tools=ALLTOOLS.filter(x=>x==t||doc.tools.includes(x))}
 render();if(!panel.hidden)panel.redraw?.();
 if(!quiet)toast(say||now.map(id=>{const p=PART[id],w=WHERE[p.tool];return id=='myeq'?'The equation of My line now shows below the plot.':`${p.t} ${/s$/.test(p.t)&&!/^(Mean|R²)/.test(p.t)?'are':'is'} available${w&&w!=p.t?' in '+w:''}.`}).join(' '));return now}
const landed=()=>{const w=waiting;waiting=[];for(const[ids,q,say]of w)release(ids,q,say)};
// The rules belong to the desk in this window. A file opened here follows them, even if it was saved with fewer.
function bindGuide(){if(GD){doc.guide=GD;delete doc.plan;doc.tools=doc.tools?doc.tools.filter(toolCan):startTools()}else delete doc.guide}
function enforce(g){GD=g;bindGuide()}
const startTools=()=>guideTools(Object.fromEntries(Object.entries(GD.s).filter(([id])=>!GD.rel.includes(id)&&!GD.add.includes(id))));
