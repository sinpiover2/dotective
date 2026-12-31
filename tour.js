// Guided tutorials: one direction at a time. Next appears when the desk shows that the step is done, however the student got there.
// Tutorials teach the moves of the tool. They do not say what the data show; that part belongs to the students.
//
// Each step has
//   say   the direction
//   done  given the desk, a short sentence once the step is done, or nothing
//   hint  something worth knowing from the start of the step
//   near  given the desk and how it looked when the step began, a nudge for a close miss, or nothing
//   help  more detail, shown with Show me
//   show  where to point: [{ring}] or [{ring, to, name}] for a drag
//   fix   does the step, for a student who cannot (self: it keeps its own Undo)
//   fixt  another name for the button that does the step; can says whether it can
//   ideas for a student who asks for one
//   ask   a question to think over. The app cannot judge the answer, so Next is there from the start
// A tutorial can say how to read its desk (desk), build its own start (make) and place new windows (slot).
const numberAcross=S=>S.plots.some(p=>['x','y'].some(k=>isNum(S.c,p[k].a)&&p[k].l==TOP));
const showing=(S,id)=>S.plots.find(p=>p.x.l&&p.x.a==id||p.y.l&&p.y.a==id);
const cleared=p=>!p.x.a&&!p.y.a&&!p.stack&&!p.ov&&!p.oh;
const nameOn=(S,id)=>document.querySelector(`.row[data-c="${S.c.id}"][data-a="${id}"] .an`);
const TOURS={moves:{t:'Tutorial: the basic moves',sample:'classd',tools:['stack'],needs:['Height','Gets to school by'],
 steps:[
  {say:'Every dot is one student. Click any dot to read its card.',
   hint:'The cards and the plot sit on the desk. To move either one, drag the bar at its top.',
   done:S=>picked(S.c).size&&'That student’s card is open. Click a few more if you like.',
   help:'Point at a dot and click once. The arrows at the top of the cards work too.',
   show:S=>[{ring:dotBox(S)}],
   fix:S=>{picked(S.c).add(0);curCase[S.c.id]=0}},
  {say:'On the cards, click the name “Height.”',
   done:S=>S.c.act==S.id.Height&&'Each dot is now colored by that student’s height.',
   near:(S,was)=>S.c.act&&S.c.act!=was.act?`The dots are colored by ${A(S.c,S.c.act).name}. That works the same way. Now try Height.`:showing(S,S.id.Height)?'You dragged Height to the plot, which comes later. To color the dots, click the name without dragging.':'',
   help:'Click the word itself, not the number beside it. Clicking it a second time turns the color off.',
   show:S=>[{ring:nameOn(S,S.id.Height)}],
   fix:S=>S.c.act=S.id.Height},
  {say:'Drag the name “Gets to school by” to the bottom of the plot, and let go.',
   done:S=>{const p=showing(S,S.id['Gets to school by']);return p&&(p.x.a==S.id['Gets to school by']?'The dots moved into groups. They are still the same students.':'You used the side, so the groups go up and down. That works too.')},
   near:(S,was)=>{const p=S.plots.find(p=>['x','y'].some(k=>p[k].a&&p[k].a!=was[k]));return p?'You put a different name on the plot. Now try Gets to school by.':S.c.act!=was.act?'That changed the color. This time, hold the button down while you move the name onto the plot.':''},
   help:'Press on the name, hold, slide to the words under the plot, then let go.',
   show:S=>[{ring:nameOn(S,S.id['Gets to school by']),to:axisBox(S),name:'Gets to school by'}],
   fix:S=>putAttr(S.plots[0],'x',S.id['Gets to school by'])},
  {say:'On the toolbar at the top, press one of the two Stack buttons.',
   done:S=>S.plots.some(p=>p.stack)&&'The dots are piled up. Try the other Stack button to compare.',
   help:'One button piles the dots upward. The other piles them sideways.',
   show:()=>showTool('stack'),
   fix:S=>S.plots[0].stack='v'},
  {say:'Now drag “Height” to the bottom of the plot.',
   done:S=>{const p=showing(S,S.id.Height);return p&&(p.x.a==S.id.Height?'Height took the place of the name that was there.':'You used the side. That works too.')},
   near:(S,was)=>S.plots.some(p=>['x','y'].some(k=>p[k].a&&p[k].a!=was[k]))?'You put a different name on the plot. Now try Height.':S.c.act!=was.act?'That changed the color. Hold the button down while you move the name onto the plot.':'',
   help:'Press on the name, hold, slide to the bottom of the plot, then let go.',
   show:S=>[{ring:nameOn(S,S.id.Height),to:axisBox(S),name:'Height'}],
   fix:S=>putAttr(S.plots[0],'x',S.id.Height)},
  {say:S=>`Pull any dot ${upward(S)?'up':'to the right'}, a long way, until the groups turn into a number line.`,
   done:S=>numberAcross(S)&&'That is a number line. Every dot sits at its own number.',
   near:(S,was)=>!S.plots.some(p=>['x','y'].some(k=>isNum(S.c,p[k].a)))?'There is no number name on the plot. Drag Height to the bottom first.':S.plots.some(p=>['x','y'].some(k=>isNum(S.c,p[k].a)&&p[k].l!=was[k+'l']))?'The number of groups changed. Pull a dot again, farther.':'',
   help:'Press on a dot, hold, and keep pulling. Out of room? Pull another dot, or press Number line by the axis.',
   show:S=>{const r=dotBox(S,1),up=upward(S);return[{ring:r,to:r&&{left:r.left+(up?0:290),top:r.top-(up?290:0),width:r.width,height:r.height},name:'pull'}]},
   fix:S=>{const p=S.plots[0],k=upward(S)?'y':'x';if(!isNum(S.c,p[k].a))putAttr(p,'x',S.id.Height);p[k].l=TOP;delete p[k].bw}},
  {say:'Start fresh. Below the plot, press Mix up, the two arrows in a circle.',
   done:S=>S.plots.some(cleared)&&'Mixed up again. You can always start a picture over, and Undo takes back one move at a time.',
   help:'It is the first button under the plot. It clears the picture and leaves the data alone.',
   show:S=>[{ring:views[S.plots[0].id].w.querySelector('.foot button')}],
   fix:S=>mixUp(S.plots[0])}],
 end:'Now make a picture of your own that shows something about this class.',after:'Then tell someone what you see. More tools, at the right end of the toolbar, has other ways to look.'}};

// Entering data: a question first, then attributes, cases, a unit, a check for mistakes and a saved file.
// The cases are things and not people, so nobody types in facts about a classmate. The app never makes up data unless a student asks, and then it says so.
const PENCILS=[['yellow',17.5],['yellow',12],['red',15],['blue',9.5],['green',14],['yellow',18],['blue',16.5],['red',7]];
function pencils(c,n){const a=[{id:uid('a'),name:'Color',type:'cat'},{id:uid('a'),name:'Length',unit:'cm',type:'num'}];c.name='Pencils (made up)';c.act=null;c.attrs=a;c.rows=PENCILS.slice(0,n).map(p=>({[a[0].id]:p[0],[a[1].id]:p[1]}));sel[c.id]?.clear();curCase[c.id]=0}
const dataSpots=()=>{const W=Math.max(880,desk.clientWidth),h=Math.max(300,desk.clientHeight-16-(W<1200?Math.max(0,82-$('tour').offsetHeight):0)),t=Math.round(Math.max(236,Math.min(360,W*.24)));return{cards:{X:8,Y:8,w:310,h},table:{X:326,Y:8,w:t,h},plot:{X:334+t,Y:8,w:W-342-t,h}}};
// Two spellings of one word, such as blue and Blue, make two groups.
function twins(c){for(const a of c.attrs)if(a.type=='cat'&&!a.f){const m={};for(const v of cats(c,a.id)){const k=v.toLowerCase().replace(/\s+/g,' ').trim();if(m[k])return[m[k],v];m[k]=v}}return null}
const twinNote=c=>{const t=twins(c);return t?`“${t[0]}” and “${t[1]}” count as two different values. Spell them the same way.`:''};
const units=t=>/^\s*[-+]?[\d.,]+\s*[^\d\s.,]/.test(t);
TOURS.data={t:'Tutorial: your own data',title:'My data',tools:['stack','table','plot'],
 make:()=>{const c=newColl('My data',[],[{}]);addObj({kind:'cards',coll:c.id,...dataSpots().cards})},
 slot:o=>{const c=C(o.coll);return c&&!c.from&&!c.hist&&/table|plot/.test(o.kind)&&!doc.objs.some(q=>q.kind==o.kind&&!q.hid)?dataSpots()[o.kind]:null},
 desk:i=>{const seen=doc.objs.filter(o=>!o.hid),mine=o=>{const c=C(o.coll);return c&&!c.from&&!c.hist},cards=seen.find(o=>o.kind=='cards'&&mine(o)),gone=t=>({lost:t+' Press Undo until it comes back, or start over.'});if(!cards)return gone('The cards are missing.');
  const c=C(cards.coll),table=tableOf(c),plots=plotsOf(c),attrs=c.attrs.filter(a=>!a.off&&!a.f&&!/^Attribute \d+$/.test(a.name));
  if(i>5&&i<8&&!table)return gone(`The table “${c.name}” is missing.`);if(i>6&&i<9&&!plots.length)return gone(`The plot “${c.name}” is missing.`);
  return{c,cards,table,plots,attrs,num:attrs.find(a=>a.type=='num'),full:c.rows.filter(r=>attrs.length&&attrs.every(a=>ok(r[a.id]))).length,look:{pick:[...picked(c)].join(),saves}}},
 steps:[
  {ask:1,say:'What would you like to find out about some things around you?',
   ideas:['Pencils in a cup: do some colors get used more than others?','Leaves under one tree: how much do they differ in length?','Books on a shelf: are the newer ones thicker?'],
   done:()=>'Choose things to look at or measure, such as pencils or leaves. Please do not use facts about people.'},
  {say:'What will you write down about each one? Type it in “<new attribute>” on the cards.',
   done:S=>S.attrs.length&&`“${S.attrs[0].name}” is an attribute. Each thing will have its own value for it.`,
   hint:'It could be Color, for example. Press Enter when you finish typing.',
   near:S=>S.c.attrs.length?'Give the new attribute a name. Press the small ▾ beside it.':'',
   help:'Look for the gray words <new attribute> on the cards, at the left.',
   show:S=>[{ring:$(S.cards.id+'new')}],
   fix:S=>S.c.attrs.push({id:uid('a'),name:'Color',type:'cat'})},
  {say:'Add a second attribute, one you can measure or count, such as Length.',
   done:S=>S.attrs.length>1&&'You can add more now or later.',
   help:'Click <new attribute> again, type a name and press Enter.',
   show:S=>[{ring:$(S.cards.id+'new')}],
   fix:S=>S.c.attrs.push({id:uid('a'),name:'Length',type:'num'})},
  {say:'This card is for your first thing. Type a value for each attribute.',
   hint:'Type only the number for a measurement. Its unit comes next.',
   done:S=>S.full&&S.num&&'One card holds one thing. In Dotective, that is called a case.',
   near:S=>{const r=S.c.rows.find(r=>S.attrs.some(a=>units(String(r[a.id]??''))));if(r&&!S.num){const v=r[S.attrs.find(a=>units(String(r[a.id]??''))).id];return`“${v}” has more than a number in it. Type only the number, so that it can go on a number line.`}return S.full&&!S.num?'All of these values are words. Change one, or add an attribute that has a number.':''},
   help:'Click in the Value column, beside the name of the attribute, and type. Enter goes to the next one.',
   show:S=>{const b=S.attrs.map(a=>$(S.cards.id+a.id)).filter(Boolean);return b.slice(0,6).map(ring=>({ring}))},
   fixt:'Made-up pencils',fix:S=>{pencils(S.c,1);delete S.c.attrs[1].unit}},
  {say:S=>`On the cards, type a unit for “${S?.num?.name||'Length'}” in the Unit column and press Enter.`,
   done:S=>{const a=S.attrs.find(a=>a.type=='num'&&a.unit);if(!a)return'';const v=col(S.c,a.id)[0];return`${ok(v)?`${show(v)} ${a.unit} says more than ${show(v)} alone.`:'The unit goes with every number in this attribute.'}`},
   hint:'A unit says what the number counts or measures.',
   near:S=>S.num?'':'None of the attributes has a number yet. Go back one step to add one.',
   help:'Unit is to the right of Value. It might be cm. For a count, name what you counted, such as pages.',
   show:S=>S.num?[{ring:$(S.cards.id+S.num.id+'u')}]:[],
   can:S=>S.num?.name=='Length',fix:S=>S.num.unit='cm'},
  {say:'You have one case. To add more, a table is quicker. On the toolbar at the top, press Table.',
   done:S=>S.table&&'The card and the table show the same data. Change one, and the other changes too.',
   help:'Table is at the left end of the toolbar, the gray band above these directions.',
   show:()=>showTool('table'),
   fix:S=>addObj({kind:'table',coll:S.c.id})},
  {say:'On the toolbar, press Plot.',
   done:S=>S.plots.length&&`${S.c.rows.length==1?'One dot, for the one thing you have written down.':'One dot for each thing you have written down.'}`,
   help:'Plot is beside Table on the toolbar.',
   show:()=>showTool('plot'),
   fix:S=>addObj(newPlot(S.c.id))},
  {say:S=>`In the table “${S?S.c.name:'My data'},” press New case. Fill in at least 6 things.`,
   hint:'Press Tab to go across. At the end of a row, Tab starts a new case.',
   done:S=>S.full>5&&`${S.full} things, and a dot for each one. Add as many more as you like.`,
   near:S=>S.full>1?`${S.full} so far. Each new case adds a dot to the plot.`:S.c.rows.length>1&&S.attrs.length?'Fill in a value for every attribute, all the way across the row.':'',
   help:'New case is under the last row of the table. Click any box to change it.',
   show:S=>{const b=[...views[S.table.id].w.querySelectorAll('button')].find(b=>b.textContent=='New case');return b?[{ring:b}]:[]},
   fixt:'Made-up pencils',fix:S=>pencils(S.c,8)},
  {say:'Check for mistakes. Click a dot in the plot, then compare its card with the real thing.',
   hint:'Everyone who types in data makes mistakes, so everyone checks.',
   done:(S,was)=>{const p=[...picked(S.c)];return p.length&&p.join()!=was.pick&&(twinNote(S.c)||`That dot is case ${p.at(-1)+1}. If a value is wrong, fix it on the card. Then check a few more.`)},
   near:S=>twinNote(S.c),
   help:'Point at a dot and click once. Its card comes up at the left.',
   show:S=>[{ring:dotBox({...S,id:{}})}],
   fix:S=>{const s=picked(S.c),k=s.has(0)&&s.size==1?1:0;s.clear();s.add(k);curCase[S.c.id]=k}},
  {say:'Press Save, at the top right, so that your data will be there next time.',
   done:(S,was)=>S.look.saves>was.saves&&'To open it again, choose File, then Open.',
   help:'Save asks for your name and puts it in the file name. If you cannot save here, skip this step.',
   show:()=>[{ring:$('bsave')}],
   self:1,fixt:'Skip this step',fix:()=>{doc.tour.far=Math.max(doc.tour.far,doc.tour.i+1);tourTick()}}],
 end:'Now use the plot to look into your own question.',after:'Drag an attribute to the plot to begin. What else would you need to write down to answer it?',
 ideas:['What did you expect to see before you looked? Does the plot agree?','Is one dot far from the others? Is it a mistake, or is that thing really different?','What might change if you added ten more things?']};
// Comparing two groups: students mark where most of each group is by eye, and only then see what a hat and an average say.
// Two marshes in lessons/fiddler-crabs.csv. The groups are not the same size, and the mean and the median do not agree, so there is something to argue about.
// Data: D. Johnson, 2019, Environmental Data Initiative, https://doi.org/10.6073/pasta/4c27d2e778d3325d3830a5142e3839bb
const CRABS={'Bare Cove':[23.4,17,19.2,16.4,21.5,22,22.2,22.4,21.9,19.8,21,18.4,20.2,18,11.6,19.6,18.1,15.2,19.2,20,21.8,21.4,17.3,11.4,10.2,12.9,9.4,12.7,11.6,10.1,11.8,11.5,9,10,10.9,10.2,9.9],'Cape Cod':[17.4,19.3,18.8,14.8,18.1,19.3,17.1,17.2,18.4,18.9,15.6,18.8,16.2,16.6,15.5,19.3,14.4,19.8,16.7,13.8,16.5,16.1,15.3,16.7,16.8,10.6,15.8]};
// For each group on the plot: how many cases, how many between its two lines, and whether a student has moved a line there.
function marked(p,L){if(!p.div||!L?.prim)return[];const h=L.prim=='x',Q=h?L.X:L.Y,O=h?L.Y:L.X;return Array.from({length:O.n},(_,i)=>{const n=nameOf(O,i),[a,b]=dvOf(p,n),v=L.cells.filter(q=>(h?q.j:q.i)==i).flatMap(q=>q.ids.map(k=>L.c.rows[k][Q.a]));return{n,a,b,h,i,all:v.length,in:v.filter(e=>e>=a&&e<=b).length,moved:!!p.div.g[n],v}}).filter(g=>g.all)}
const groupsOn=S=>{const p=S.plots[0],L=views[p.id].L;return marked(p,L)},twoRows=(S,p=S.plots[0])=>['x','y'].some(k=>p[k].a==S.id.Marsh&&p[k].l)&&['x','y'].some(k=>p[k].a==S.id.Width&&p[k].l==TOP);
const sideBox=S=>{const P=views[S.plots[0].id].L.P;return onPlot(S,4,P.t+P.h/2-40,Math.max(30,P.l-4),80)};
TOURS.compare={t:'Tutorial: compare two groups',title:'Two marshes',tools:['stack','counts','averages','hats','dividers'],needs:['Marsh','Width'],
 make:(W,H)=>{const a=[{id:uid('a'),name:'Marsh',type:'cat'},{id:uid('a'),name:'Width',unit:'mm',type:'num'}],r=Object.entries(CRABS).flatMap(([m,v])=>v.map(w=>({[a[0].id]:m,[a[1].id]:w}))),c=newColl('Fiddler crabs',a,r);addObj({kind:'cards',coll:c.id,X:8,Y:8,w:318,h:H-16});addObj(newPlotAt(c,334,8,W-342,H-16))},
 steps:[
  {ask:1,say:'Each dot is a crab from one of two marshes. How could you tell which marsh has the bigger crabs?',
   done:()=>'These are real crabs, 64 of them, measured in 2016 by D. Johnson. Width is the distance across the shell.'},
  {say:'On the cards, drag the name “Width” to the bottom of the plot.',
   done:S=>showing(S,S.id.Width)&&'The crabs are in groups by width, narrow to wide.',
   near:(S,was)=>showing(S,S.id.Marsh)?'That is Marsh, which comes later. Now try Width.':S.c.act!=was.act?'That changed the color. Hold the button down while you move the name onto the plot.':'',
   help:'Press on the name, hold, slide to the bottom of the plot, then let go.',
   show:S=>[{ring:nameOn(S,S.id.Width),to:axisBox(S),name:'Width'}],
   fix:S=>putAttr(S.plots[0],'x',S.id.Width)},
  {say:'Pull any dot along the plot, a long way, until the groups turn into a number line.',
   done:S=>numberAcross(S)&&'Now every crab sits at its own width.',
   near:(S,was)=>!showing(S,S.id.Width)?'Width is not on the plot. Drag it to the bottom first.':S.plots.some(p=>['x','y'].some(k=>p[k].a==S.id.Width&&p[k].l!=was[k+'l']))?'The number of groups changed. Pull a dot again, farther.':'',
   help:'Press on a dot, hold, and keep pulling. Out of room? Pull another dot, or press Number line by the axis.',
   show:S=>{const r=dotBox(S,1),up=S.plots[0].y.a==S.id.Width;return[{ring:r,to:r&&{left:r.left+(up?0:290),top:r.top-(up?290:0),width:r.width,height:r.height},name:'pull'}]},
   fix:S=>{const p=S.plots[0],k=p.y.a==S.id.Width?'y':'x';if(p[k].a!=S.id.Width)putAttr(p,k,S.id.Width);p[k].l=TOP;delete p[k].bw}},
  {say:S=>S?.plots[0].y.a==S?.id.Width&&S?`Drag the name “Marsh” to the bottom of the plot.`:'Drag the name “Marsh” to the left side of the plot.',
   done:S=>S.plots.some(p=>twoRows(S,p))&&'Each marsh has its own space, on the same number line.',
   near:S=>showing(S,S.id.Marsh)&&!showing(S,S.id.Width)?'Marsh took the place of Width. Press Undo, then let go of Marsh at the other edge.':showing(S,S.id.Marsh)?'Width is not on a number line now. Pull a dot until it is.':'',
   help:'Press on the name, hold, slide to the left edge of the plot, then let go.',
   show:S=>[{ring:nameOn(S,S.id.Marsh),to:S.plots[0].y.a==S.id.Width?axisBox(S):sideBox(S),name:'Marsh'}],
   fix:S=>{const p=S.plots[0],k=p.y.a==S.id.Width?'y':'x';if(p[k].a!=S.id.Width)putAttr(p,k,S.id.Width);p[k].l=TOP;delete p[k].bw;putAttr(p,k=='x'?'y':'x',S.id.Marsh);p[k].l=TOP}},
  {say:'On the toolbar at the top, press one of the two Stack buttons.',
   done:S=>S.plots.some(p=>p.stack)&&'Now you can see where the crabs pile up in each marsh.',
   help:'If the dots pile up in an odd way, try the other Stack button.',
   show:()=>showTool('stack'),
   fix:S=>S.plots[0].stack=S.plots[0].y.a==S.id.Width?'h':'v'},
  {say:'On the toolbar, press Dividers. It is the button above “Div.”',
   done:S=>S.plots.some(p=>p.div)&&'Each marsh has two lines of its own, with shading between them.',
   near:S=>twoRows(S)?'':'The dividers need Width on a number line and Marsh on the other edge.',
   help:'Dividers mark off part of a group.',
   show:()=>showTool('dividers'),
   fix:S=>{const p=S.plots[0],Q=[views[p.id].L.X,views[p.id].L.Y].find(q=>q.a==S.id.Width);p.div={def:[+(Q.lo+(Q.hi-Q.lo)*.35).toFixed(1),+(Q.lo+(Q.hi-Q.lo)*.65).toFixed(1)],g:{}}}},
  {say:'In each marsh, drag the two lines so that most of the crabs are between them.',
   hint:'Use your eyes. There is more than one good place for the lines.',
   done:S=>{const G=groupsOn(S);return G.length>1&&G.every(g=>g.moved&&g.in>g.all/2&&g.in<g.all)&&'Between your lines: '+G.map(g=>`${g.in} of ${g.all} in ${g.n}`).join(', ')+'.'},
   near:S=>{const G=groupsOn(S);if(!G.length)return'The lines are gone. On the toolbar, press Dividers.';if(!G.some(g=>g.moved))return'';const few=G.find(g=>g.moved&&g.in<=g.all/2),all=G.find(g=>g.moved&&g.in==g.all),left=G.find(g=>!g.moved);
    return few?`${few.n} has ${few.in} of its ${few.all} crabs between the lines. Most means more than half.`:all?`Every crab in ${all.n} is between the lines. Bring them in to where most of the crabs are.`:left?`Now move the lines for ${left.n}.`:''},
   help:'Press on a small square at the end of a line, hold, and move it.',
   show:S=>{const p=S.plots[0],L=views[p.id].L;return groupsOn(S).flatMap(g=>[g.a,g.b].map(v=>({ring:g.h?onPlot(S,L.px(v)-9,L.ct(g.i)-4,18,18):onPlot(S,L.cl(g.i)+L.cw-14,L.py(v)-9,18,18)})))},
   fixt:'Place them for me',fix:S=>{const p=S.plots[0];for(const g of groupsOn(S)){const v=[...g.v].sort((a,b)=>a-b),n=v.length;p.div.g[g.n]=[v[Math.floor(n*.2)],v[Math.ceil(n*.9)-1]]}}},
  {ask:1,say:'Look at your lines. What would you say now about the crabs in the two marshes?',
   done:()=>'Compare where the shaded parts sit and how wide they are. Then look at the crabs you left out.'},
  {say:'Now see another way to mark a group. On the toolbar, under Hat, box, press the hat.',
   done:S=>S.plots.some(p=>p.hat)&&'The top of each hat covers the middle half of the crabs. The brim reaches the smallest and the largest.',
   near:S=>S.plots.some(p=>p.box)?'That is a box plot. Press the small ▾ beside the hat to choose a hat.':'',
   help:'Your own lines will stay on the plot.',
   show:()=>showTool('hats'),
   fix:S=>{S.plots[0].hat='pct';S.plots[0].box=false}},
  {say:'Under Center on the toolbar, turn on both the mean and the median.',
   done:S=>S.plots.some(p=>p.avg.mean&&p.avg.median)&&'Do they agree about which marsh has the bigger crabs?',
   near:S=>{const p=S.plots.find(p=>p.avg.mean||p.avg.median);return p?`That is the ${p.avg.mean?'mean':'median'}. Now turn on the ${p.avg.mean?'median':'mean'} too.`:''},
   help:'Point at a button to see its name. The mean is a triangle, and the median is an upside-down T.',
   show:()=>showTool('averages'),
   fix:S=>{S.plots[0].avg.mean=S.plots[0].avg.median=true}},
  {ask:1,say:'How do the hats and the averages compare with the lines you drew?',
   done:()=>'Each one keeps something about the crabs and leaves something out. What does each one leave out?'}],
 end:'Now make your case. Which marsh has the bigger crabs, and how sure are you?',after:'Keep on the plot only what helps your case.',
 ideas:['Press n and % under Counts. When is a percent fairer than a count?','Look at the crabs in Bare Cove again. Is there a story that an average would hide?','If someone caught 30 different crabs in each marsh, what might change?']};
// The sampler tutorial: a coin, a run, one number kept from each run, and the pile those numbers make. It stops before saying what the pile means.
// New windows go to set places, so that the box, the flips and the pile all stay in sight.
const coinSpots=()=>{const W=Math.max(880,desk.clientWidth),H=Math.max(440,desk.clientHeight-16),a=340,b=Math.max(300,Math.min(360,W*.26)),x=a+b+24,t=Math.max(332,H-200);return{box:{X:8,Y:8,w:a,h:t},flips:{X:8,Y:t+16,w:a,h:H-t-8},plot:{X:a+16,Y:8,w:b,h:H},kept:{X:x,Y:8,w:W-x-8,h:174},pile:{X:x,Y:190,w:W-x-8,h:H-182}}};
const pileLine=n=>({lo:-n*.05,hi:n*1.05});
// When Repeat changes, a pile of counts needs a number line to match.
function stretch(s,was){for(const o of doc.objs)if(o.kind=='plot'&&C(o.coll)?.hist?.sampler==s.id&&o.x.hi===pileLine(was).hi)Object.assign(o.x,pileLine(s.rep))}
const headOf=(o,name)=>o&&[...views[o.id].w.querySelectorAll('.an')].find(e=>e.textContent==name);
const tableOf=c=>c&&doc.objs.find(o=>o.kind=='table'&&o.coll==c.id&&!o.hid),plotsOf=c=>c?doc.objs.filter(o=>o.kind=='plot'&&o.coll==c.id&&!o.hid):[];
const coinSides=s=>{const v=s.devs[0].items.map(t=>String(t.v).trim());return v.length==2&&v.some(x=>/^h/i.test(x))&&v.some(x=>/^t/i.test(x))};
TOURS.sampler={t:'Tutorial: the sampler',clear:1,tools:['stack','counts','plot'],
 make:()=>{const s=newSampler();s.name='Coin';s.devs[0].name='Coin';addObj({...s,...coinSpots().box})},
 slot:o=>{const s=doc.objs.find(q=>q.kind=='sampler'),c=C(o.coll),at=coinSpots();if(!s||!c)return null;const flips=c.id==s.res,kept=c.hist?.sampler==s.id;if(!flips&&!kept||doc.objs.some(q=>q.kind==o.kind&&q.coll==c.id))return null;
  if(o.kind=='table')return flips?at.flips:at.kept;if(o.kind!='plot')return null;if(flips)return at.plot;
  // The pile gets a number line that is long enough from the start, so it does not shift as results come in.
  const a=c.attrs.find(a=>a.q),top=a?.q.fn=='n'?s.rep:a?.q.fn=='pct'?100:0;return top?{...at.pile,x:{a:a.id,l:TOP,...pileLine(top)},stack:'v'}:at.pile},
 desk:i=>{const s=doc.objs.find(o=>o.kind=='sampler'&&!o.hid);if(!s)return{lost:'The sampler is missing. Press Undo until it comes back, or start over.'};
  const c=C(s.res),h=Object.values(doc.colls).find(d=>d.hist?.sampler==s.id),p=plotsOf(c),hp=plotsOf(h)[0],flips=tableOf(c),kept=tableOf(h),gone=t=>({lost:t+' Press Undo until it comes back, or start over.'}),busy=!!views[s.id]?.busy?.()||!!collecting;
  if(i>1&&i<10&&!c?.rows.length&&!busy)return{lost:'There are no flips to work with. Press RUN to make some.'};if(i==3&&!flips)return gone(`The table “${c.name}” is missing.`);if(i>2&&i<7&&!p.length)return gone(`The plot “${c.name}” is missing.`);if(i>6&&i<10&&!kept)return gone(`The table “${h?.name||'History of Coin'}” is missing.`);if(i==9&&!hp)return gone(`The plot “${h.name}” is missing.`);
  return{s,c,h,p,hp,flips,kept,busy,name:s.devs[0].name,look:{n:h?.rows.length||0,plots:p.length}}},
 steps:[
  {say:'Make this box a coin. Press the three dots under it, type “heads, tails” and press Enter.',
   hint:'The space below the directions is the desk. Your windows go there.',
   done:S=>coinSides(S.s)&&'Two balls, one for each side of a coin.',
   near:S=>{const v=S.s.devs[0].items.map(t=>String(t.v));return v.join()=='a,b,c'?'':v.length==1?'The box has one ball now. Put a comma between heads and tails.':v.length>2?`The box has ${v.length} balls. A coin has two sides.`:'Two balls. Now name them heads and tails.'},
   help:'A small box opens. Type heads, a comma, and tails. Then press Enter.',
   show:S=>[{ring:views[S.s.id].w.querySelector('.pm button[title="Enter a range"]')}],
   fix:S=>S.s.devs[0].items=fillFrom('heads, tails')},
  {say:'Press RUN and follow one flip from the box to the table.',
   done:S=>S.c?.rows.length&&`${S.c.rows.length} flips are in the table “${S.c.name}.” To move a window on the desk, drag the bar at its top.`,
   hint:'The slider beside RUN changes the speed. You can move it during a run.',
   busy:'Each ball that leaves the box becomes a row in the table. The slider beside RUN changes the speed, even now.',
   help:'RUN is the black button at the top of the sampler. The slider beside it changes the speed.',
   show:S=>[{ring:views[S.s.id].w.querySelector('.srun .go')}],
   self:1,fix:S=>views[S.s.id].run()},
  {say:'Now a picture of the flips. On the toolbar at the top, press Plot.',
   done:S=>S.p.length&&'Every dot is one flip.',
   help:'Plot is at the left end of the toolbar, the gray band above these directions.',
   show:()=>showTool('plot'),
   fix:S=>addObj(newPlot(S.c.id))},
  {say:S=>`Drag the name “${S?S.name:'Coin'}” from the table “${S?S.c.name:'Results of Coin'}” to the bottom of the plot.`,
   done:S=>S.p.some(p=>p.x.l&&p.x.a=='d:'+S.name||p.y.l&&p.y.a=='d:'+S.name)&&'The flips moved into two groups.',
   help:'Press on the name at the top of the table, hold, slide to the bottom of the plot, then let go.',
   show:S=>[{ring:headOf(S.flips,S.name),to:axisBox({plots:S.p}),name:S.name}],
   fix:S=>putAttr(S.p[0],'x','d:'+S.name)},
  {say:'Stack the flips. On the toolbar, press one of the two Stack buttons.',
   done:S=>S.p.some(p=>p.stack)&&'The flips are piled up, one dot for each flip.',
   help:'One button piles the dots upward. The other piles them sideways.',
   show:()=>showTool('stack'),
   fix:S=>S.p[0].stack='v'},
  {say:'Count each group. On the toolbar, under Counts, press n.',
   done:S=>S.p.some(p=>p.n||p.pct)&&'Each group shows how many flips it has.',
   help:'The % button works here too.',
   show:()=>showTool('counts'),
   fix:S=>S.p[0].n=true},
  {say:S=>`Under the plot “${S?S.c.name:'Results of Coin'},” press “Collect a statistic” and pick a count.`,
   done:S=>S.h?.attrs.some(a=>a.q)&&`One number from ${S.s.rep} flips is now in a table of its own, “${S.h.name}.”`,
   near:S=>S.p.some(p=>p.n||p.pct)?'':'There is no number on the plot to keep. On the toolbar, under Counts, press n.',
   help:'The button is at the bottom right of the plot. The list shows every number on the plot.',
   show:S=>[{ring:views[S.p[0].id].w.querySelector('.keep')}],
   fix:S=>{const p=S.p[0];p.n=true;const L=views[p.id].L,z=statsOf(p,L).find(z=>/^count h/i.test(z.t))||statsOf(p,L)[0];if(z)keepStat(S.s,z,round(measure(S.c,z)))}},
  {say:S=>`In the table “${S?S.h.name:'History of Coin'},” change 100 to 5 and press Collect. Follow one number.`,
   done:(S,was)=>S.h.rows.length>Math.max(1,was.n)&&`Each row is one number from its own set of ${S.s.rep} flips.`,
   busy:'The box makes a new set of flips, and one number from it goes to the table. The slider beside RUN changes the speed.',
   hint:'The slider beside RUN changes the speed here too.',
   help:'The 100 is beside the Collect button. Click it, type 5, then press Collect.',
   show:S=>[{ring:views[S.kept.id].w.querySelector('.collect input')},{ring:views[S.kept.id].w.querySelector('.collect .go')}],
   self:1,fix:S=>{collect(S.h,5)}},
  {say:S=>`Make a picture of these numbers. Click the table “${S?S.h.name:'History of Coin'},” then press Plot on the toolbar.`,
   done:S=>S.hp&&`Look again at what a dot is. Here, one dot is a whole set of ${S.s.rep} flips.`,
   near:(S,was)=>S.p.length>was.plots?`That plot shows single flips. Press Undo, click the table “${S.h.name},” then press Plot.`:'',
   help:'Clicking the table first tells Plot which numbers to use.',
   show:S=>[{ring:views[S.kept.id].w.querySelector('.bar')},...showTool('plot')],
   fix:S=>addObj(newPlot(S.h.id))},
  {say:S=>`In the table “${S?S.h.name:'History of Coin'},” type 100, press Collect and watch the new plot.`,
   done:(S,was)=>S.h.rows.length-was.n>=50&&`${S.h.rows.length} dots, and each one is a set of ${S.s.rep} flips.`,
   hint:'The slider beside RUN changes the speed. To turn the animation off, uncheck Animate.',
   busy:'Every new dot is another set of flips.',
   near:(S,was)=>S.h.rows.length>was.n?`${S.h.rows.length-was.n} more so far. Keep collecting.`:'',
   help:'Any large number will do. To turn the animation off, uncheck Animate.',
   show:S=>[{ring:views[S.kept.id].w.querySelector('.collect input')},{ring:views[S.kept.id].w.querySelector('.collect .go')}],
   self:1,fix:S=>{collect(S.h,100)}},
  {ask:1,say:S=>`Look at the plot “${S?.h?.name||'History of Coin'}.” What does a fair coin usually do in ${S?S.s.rep:10} flips?`,
   done:()=>'The shape the dots make is called a distribution. Which results are common, and which are rare?'},
  {ask:1,say:'Which results would make you doubt a coin, and how confident would you be?',
   done:()=>'Point to something in the plot that supports your answer. Then find out whether someone else agrees.'}],
 end:'Now investigate a chance question of your own.',after:'Clear the desk to start with a new box. Undo brings the coin back.',
 ideas:['Does the distribution change shape with 20 or 50 flips, not 10? Press Erase in the table, change Repeat, and collect again.','What if the box holds 2 heads and 1 tails? Could a friend tell from the plot?','If you guess on a true or false quiz with 10 questions, how often would you get 7 or more right?']};
// The parts a tutorial needs. One that needs a held part is not offered, so that nobody is stuck on a step.
const tourNeeds={sampler:['n','collect'],compare:['separate','stack','dividers','hat','mean','median','n']},tourOK=k=>(TOURS[k].tools||[]).every(toolCan)&&canAll(tourNeeds[k]||[]);
const showTool=k=>{if(!toolsOn().has(k))setTools([...toolsOn(),k]);return[{ring:where[k]}]};

// ---- reading the desk ----
function tourDesk(T){for(const c of Object.values(doc.colls)){const id={};for(const n of T.needs){const a=c.attrs.find(a=>a.name==n&&!a.off);if(a)id[n]=a.id}
  if(T.needs.some(n=>!id[n]))continue;const seen=doc.objs.filter(o=>o.coll==c.id&&!o.hid),plots=seen.filter(o=>o.kind=='plot'),cur=curPlot();
  if(plots.length&&seen.some(o=>o.kind=='cards'))return{c,id,plots:plots.sort((a,b)=>(b==cur)-(a==cur))}}return null}
// What a tutorial's steps look at. Something missing comes back as {lost: what to do about it}.
const readDesk=T=>T.desk?T.desk(doc.tour.i):tourDesk(T)||{lost:'The cards or the plot are missing. Press Undo until they come back, or start over.'};
const tourSlot=o=>{const T=tour();return T?.slot?.(o)||{}};
const look=S=>S.look||({act:S.c.act,x:S.plots[0].x.a,y:S.plots[0].y.a,xl:S.plots[0].x.l,yl:S.plots[0].y.l});
const upward=S=>{const p=S?.plots[0];return!!p&&isNum(S.c,p.y.a)&&(p.y.a==S.id.Height||!isNum(S.c,p.x.a))};
const tour=()=>{const t=doc.tour,T=t&&Object.hasOwn(TOURS,t.id)&&TOURS[t.id];if(!T||![t.i,t.far].every(Number.isInteger)||t.i<0||t.i>T.steps.length||t.far<t.i){delete doc.tour;return null}return T};
// Boxes on the screen, for pointing.
const onPlot=(S,x,y,w,h)=>{const r=views[S.plots[0].id].canvas.getBoundingClientRect();return{left:r.left+x,top:r.top+y,width:w,height:h}};
const axisBox=S=>{const P=views[S.plots[0].id].L.P;return onPlot(S,P.l,P.b-10,P.w,34)};
function dotBox(S,low){const v=views[S.plots[0].id].L.pos.filter(q=>q&&!q.pie);if(!v.length)return null;const up=upward(S),q=low?v.reduce((a,b)=>(up?b.y>a.y:b.x<a.x)?b:a):v[0];return onPlot(S,q.x-q.w/2-4,q.y-q.h/2-4,q.w+8,q.h+8)}

// ---- the strip of directions ----
// It has its own row above the desk, so it never covers the work.
let tourAt=null,tourWas=null,tourHelp=false,tourSaid='',tourIdea=-1;const tourSnaps={};
const tourKey=()=>doc.tour.id+doc.tour.i;
function tourTick(){const T=doc.tour&&tour(),bar=$('tour'),was=bar.hidden;bar.hidden=!T;document.body.classList.toggle('touring',!!T);if(!T){tourAt=null;stopShow();if(!was)placePanel();return}
 const t=doc.tour,step=T.steps[t.i],R=readDesk(T),S=R.lost?null:R;
 if(tourAt!=tourKey()){tourAt=tourKey();tourWas=null;tourHelp=false;tourIdea=-1;stopShow()}
 if(S&&!tourWas){tourWas=look(S);tourSnaps[tourAt]||=snap()}
 const last=!step,ideas=last?T.ideas:step.ideas,fin=S&&!S.busy&&step?.done(S,tourWas)||'';
 if(fin&&t.far==t.i){t.far++;stopShow();touch(true)}
 const ready=!last&&t.far>t.i,say=last?T.end:typeof step.say=='function'?step.say(S):step.say;
 const note=last?(tourIdea<0?T.after:ideas[tourIdea]):!S?R.lost:S.busy?step?.busy||'':tourIdea>=0?ideas[tourIdea]:fin||(ready?'You have done this step. Try it again, or go on.':step.near?.(S,tourWas)||(tourHelp?step.help:step.hint||''));
 const more=!ready&&tourHelp&&S&&!S.busy&&note!=step?.help?' '+(step?.help||''):'';
 $('tourn').textContent=last?'Your turn':step.ask?'Think it over':`Step ${T.steps.slice(0,t.i+1).filter(q=>!q.ask).length} of ${T.steps.filter(q=>!q.ask).length}`;if($('tours').textContent!=say)$('tours').textContent=say;if(tourSaid!=note+more||$('tourm').textContent!=tourSaid)$('tourm').textContent=tourSaid=note+more;
 $('tourm').classList.toggle('yes',!!S&&ready);$('tournext').hidden=!ready;const quiet=ready||last||!S||S.busy;$('tourshow').hidden=quiet||!can('showme');$('tourshow').textContent=tourHelp?'Show me again':'Show me';$('tourdo').hidden=quiet||!can('doit')||!tourHelp&&can('showme')||!step.fix||step.can&&!step.can(S);$('tourdo').textContent=step?.fixt||'Do it for me';$('tourcred').hidden=!last||!!T.clear;$('tourback').disabled=!t.i;$('tourover').hidden=!!S||last;$('touridea').hidden=!ideas;$('touridea').textContent=tourIdea<0?'Give me an idea':'Another idea';$('tourclear').hidden=!last||!T.clear;$('tourx').textContent=last?'Close':'Leave tutorial'}
function tourGo(i){doc.tour.i=i;tourTick();touch(true);$('tours').focus({preventScroll:true})}
// Back puts the desk the way it was when that step began. Undo brings the later picture back.
function tourBack(){const t=doc.tour,i=t.i-1,s=tourSnaps[t.id+i];if(!s){tourGo(i);return}
 push();const d=JSON.parse(s);d.tour={...t,i};d.tools=doc.tools;d.title=doc.title;if('who'in doc)d.who=doc.who;setDoc(d);$('tours').focus({preventScroll:true})}
// Leaving keeps the desk. Undo must not bring the directions back.
function tourLeave(){const drop=s=>{const d=JSON.parse(s);delete d.tour;return JSON.stringify(d)};hist=hist.map(drop);fut=fut.map(drop);delete doc.tour;tourTick();touch();desk.focus?.();toast('Your work is still on the desk. To see the tutorial again, open File.')}
function startTour(k){const T=TOURS[k];for(const i in tourSnaps)delete tourSnaps[i];$('tours').textContent=T.steps[0].say;$('tour').hidden=false;document.body.classList.add('touring');
 sample(T.sample,{title:T.title||T.t,tools:T.tools&&[...T.tools],tour:{id:k,i:0,far:0}},T.make);source='tutorial='+k;lessonTools=T.tools?[...T.tools]:null}

// ---- Show me: point at the place, and act out a drag without doing it ----
let shown=[],showT;
function stopShow(){clearTimeout(showT);for(const e of shown)e.remove();shown=[]}
function tourShow(){const T=tour(),step=T?.steps[doc.tour.i];const S=T&&readDesk(T);if(!step||!S||S.lost)return;tourHelp=true;tourTick();stopShow();
 const spots=step.show(S);spots.find(s=>s.ring instanceof Element)?.ring.scrollIntoView({block:'nearest',inline:'nearest'});
 const box=r=>r instanceof Element?r.getBoundingClientRect():r,mark=(r,c)=>{const e=el('div',{className:c});e.style.cssText=`left:${r.left-4}px;top:${r.top-4}px;width:${r.width+8}px;height:${r.height+8}px`;document.body.append(e);shown.push(e)};
 for(const s of spots){const a=box(s.ring);if(!a||!a.width)continue;mark(a,'tourring');if(!s.to)continue;
  if(s.name!='pull')mark(s.to,'tourring');const g=el('div',{className:'tourghost',textContent:s.name=='pull'?'':s.name});if(s.name=='pull')g.classList.add('dot');document.body.append(g);shown.push(g);
  const w=g.offsetWidth/2,h=g.offsetHeight/2,at=r=>`translate(${r.left+r.width/2-w}px,${r.top+r.height/2-h}px)`;g.style.transform=at(s.to);
  if(!still.matches)g.animate([{transform:at(a),offset:0},{transform:at(a),offset:.2},{transform:at(s.to),offset:.8},{transform:at(s.to),offset:1}],{duration:2200,iterations:3,easing:'ease-in-out'})}
 showT=setTimeout(stopShow,6600)}
function tourDo(){const T=tour(),S=T&&readDesk(T),step=T?.steps[doc.tour.i];if(!S||S.lost||!step)return;stopShow();step.self?step.fix(S):act(()=>step.fix(S))}
// A new box, ready for a student's own question. Undo brings the earlier work back.
function tourClear(){const T=tour();if(T?.make)act(()=>{doc.colls={};doc.objs=[];T.make()})}
$('touridea').onclick=()=>{const T=tour(),I=(T.steps[doc.tour.i]||T).ideas;tourIdea=(tourIdea+1)%I.length;tourTick()};$('tourclear').onclick=tourClear;
$('tournext').onclick=()=>tourGo(doc.tour.i+1);$('tourback').onclick=tourBack;$('tourshow').onclick=tourShow;$('tourdo').onclick=tourDo;$('tourx').onclick=tourLeave;$('tourover').onclick=()=>startTour(doc.tour.id);
addEventListener('pointerdown',e=>{if(!$('tour').contains(e.target))stopShow()},true);
