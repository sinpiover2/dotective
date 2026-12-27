// Guided tutorials: one direction at a time. Next appears when the desk shows that the step is done, however the student got there.
// Tutorials teach the moves of the tool. They do not say what the data show; that part belongs to the students.
//
// Each step has
//   say   the direction
//   done  given the desk, a short sentence once the step is done, or nothing
//   near  given the desk and how it looked when the step began, a nudge for a close miss, or nothing
//   help  more detail, shown with Show me
//   show  where to point: [{ring}] or [{ring, to, name}] for a drag
//   fix   does the step, for a student who cannot
const numberAcross=S=>S.plots.some(p=>['x','y'].some(k=>isNum(S.c,p[k].a)&&p[k].l==TOP));
const showing=(S,id)=>S.plots.find(p=>p.x.l&&p.x.a==id||p.y.l&&p.y.a==id);
const cleared=p=>!p.x.a&&!p.y.a&&!p.stack&&!p.ov&&!p.oh;
const nameOn=(S,id)=>document.querySelector(`.row[data-c="${S.c.id}"][data-a="${id}"] .an`);
const TOURS={moves:{t:'Tutorial: the basic moves',sample:'classd',tools:['stack'],needs:['Height','Gets to school by'],
 steps:[
  {say:'Every dot is one student. Click any dot to read its card.',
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
  {say:'Above the plot, press one of the two Stack buttons.',
   done:S=>S.plots.some(p=>p.stack)&&'The dots are piled up. Try the other Stack button to compare.',
   help:'One button piles the dots upward. The other piles them sideways.',
   show:()=>{if(!toolsOn().has('stack'))setTools([...toolsOn(),'stack']);return[{ring:where.stack}]},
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
   help:'Press on a dot, hold, and keep pulling. If you run out of room, let go and pull another dot.',
   show:S=>{const r=dotBox(S,1),up=upward(S);return[{ring:r,to:r&&{left:r.left+(up?0:290),top:r.top-(up?290:0),width:r.width,height:r.height},name:'pull'}]},
   fix:S=>{const p=S.plots[0],k=upward(S)?'y':'x';if(!isNum(S.c,p[k].a))putAttr(p,'x',S.id.Height);p[k].l=TOP;delete p[k].bw}},
  {say:'Start fresh. Below the plot, press Mix up, the two arrows in a circle.',
   done:S=>S.plots.some(cleared)&&'Mixed up again. You can always start a picture over, and Undo takes back one move at a time.',
   help:'It is the first button under the plot. It clears the picture and leaves the data alone.',
   show:S=>[{ring:views[S.plots[0].id].w.querySelector('.foot button')}],
   fix:S=>mixUp(S.plots[0])}],
 end:'Now make a picture of your own that shows something about this class.'}};

// ---- reading the desk ----
function tourDesk(T){for(const c of Object.values(doc.colls)){const id={};for(const n of T.needs){const a=c.attrs.find(a=>a.name==n&&!a.off);if(a)id[n]=a.id}
  if(T.needs.some(n=>!id[n]))continue;const seen=doc.objs.filter(o=>o.coll==c.id&&!o.hid),plots=seen.filter(o=>o.kind=='plot'),cur=curPlot();
  if(plots.length&&seen.some(o=>o.kind=='cards'))return{c,id,plots:plots.sort((a,b)=>(b==cur)-(a==cur))}}return null}
const look=S=>({act:S.c.act,x:S.plots[0].x.a,y:S.plots[0].y.a,xl:S.plots[0].x.l,yl:S.plots[0].y.l});
const upward=S=>{const p=S?.plots[0];return!!p&&isNum(S.c,p.y.a)&&(p.y.a==S.id.Height||!isNum(S.c,p.x.a))};
const tour=()=>{const t=doc.tour,T=t&&Object.hasOwn(TOURS,t.id)&&TOURS[t.id];if(!T||![t.i,t.far].every(Number.isInteger)||t.i<0||t.i>T.steps.length||t.far<t.i){delete doc.tour;return null}return T};
// Boxes on the screen, for pointing.
const onPlot=(S,x,y,w,h)=>{const r=views[S.plots[0].id].canvas.getBoundingClientRect();return{left:r.left+x,top:r.top+y,width:w,height:h}};
const axisBox=S=>{const P=views[S.plots[0].id].L.P;return onPlot(S,P.l,P.b-10,P.w,34)};
function dotBox(S,low){const v=views[S.plots[0].id].L.pos.filter(q=>q&&!q.pie);if(!v.length)return null;const up=upward(S),q=low?v.reduce((a,b)=>(up?b.y>a.y:b.x<a.x)?b:a):v[0];return onPlot(S,q.x-q.w/2-4,q.y-q.h/2-4,q.w+8,q.h+8)}

// ---- the strip of directions ----
// It has its own row above the desk, so it never covers the work.
let tourAt=null,tourWas=null,tourHelp=false,tourSaid='';const tourSnaps={};
const tourKey=()=>doc.tour.id+doc.tour.i;
function tourTick(){const T=doc.tour&&tour(),bar=$('tour'),was=bar.hidden;bar.hidden=!T;document.body.classList.toggle('touring',!!T);if(!T){tourAt=null;stopShow();if(!was)placePanel();return}
 const t=doc.tour,step=T.steps[t.i],S=tourDesk(T);
 if(tourAt!=tourKey()){tourAt=tourKey();tourWas=null;tourHelp=false;stopShow()}
 if(S&&!tourWas){tourWas=look(S);tourSnaps[tourAt]||=snap()}
 const last=!step,fin=S&&step?.done(S)||'';
 if(fin&&t.far==t.i){t.far++;stopShow();touch()}
 const ready=!last&&t.far>t.i,say=last?T.end:typeof step.say=='function'?step.say(S):step.say;
 const note=!S?'The cards or the plot are missing. Press Undo until they come back, or start over.':last?'Then tell someone what you see. More tools, at the top right, has other ways to look.':fin||(ready?'You have done this step. Try it again, or go on.':step.near?.(S,tourWas)||(tourHelp?step.help:''));
 const more=!ready&&tourHelp&&S&&note!=step?.help?' '+(step?.help||''):'';
 $('tourn').textContent=last?'Your turn':`Step ${t.i+1} of ${T.steps.length}`;if($('tours').textContent!=say)$('tours').textContent=say;if(tourSaid!=note+more||$('tourm').textContent!=tourSaid)$('tourm').textContent=tourSaid=note+more;
 $('tourm').classList.toggle('yes',!!S&&ready);$('tournext').hidden=!ready;$('tourshow').hidden=ready||last||!S;$('tourshow').textContent=tourHelp?'Show me again':'Show me';$('tourdo').hidden=ready||last||!S||!tourHelp;$('tourback').disabled=!t.i;$('tourover').hidden=!!S;$('tourx').textContent=last?'Close':'Leave tutorial'}
function tourGo(i){doc.tour.i=i;tourTick();touch();$('tours').focus({preventScroll:true})}
// Back puts the desk the way it was when that step began. Undo brings the later picture back.
function tourBack(){const t=doc.tour,i=t.i-1,s=tourSnaps[t.id+i];if(!s){tourGo(i);return}
 push();const d=JSON.parse(s);d.tour={...t,i};d.tools=doc.tools;d.title=doc.title;if('who'in doc)d.who=doc.who;setDoc(d);$('tours').focus({preventScroll:true})}
// Leaving keeps the desk. Undo must not bring the directions back.
function tourLeave(){const drop=s=>{const d=JSON.parse(s);delete d.tour;return JSON.stringify(d)};hist=hist.map(drop);fut=fut.map(drop);delete doc.tour;tourTick();touch();desk.focus?.();toast('Your work is still here. To see the tutorial again, open File.')}
function startTour(k){const T=TOURS[k];for(const i in tourSnaps)delete tourSnaps[i];$('tours').textContent=T.steps[0].say;$('tour').hidden=false;document.body.classList.add('touring');
 sample(T.sample,{title:T.t,tools:T.tools&&[...T.tools],tour:{id:k,i:0,far:0}});source='tutorial='+k;lessonTools=T.tools?[...T.tools]:null}

// ---- Show me: point at the place, and act out a drag without doing it ----
let shown=[],showT;
function stopShow(){clearTimeout(showT);for(const e of shown)e.remove();shown=[]}
function tourShow(){const T=tour(),step=T?.steps[doc.tour.i];let S=T&&tourDesk(T);if(!step||!S)return;tourHelp=true;tourTick();stopShow();
 const spots=step.show(S);spots.find(s=>s.ring instanceof Element)?.ring.scrollIntoView({block:'nearest',inline:'nearest'});
 const box=r=>r instanceof Element?r.getBoundingClientRect():r,mark=(r,c)=>{const e=el('div',{className:c});e.style.cssText=`left:${r.left-4}px;top:${r.top-4}px;width:${r.width+8}px;height:${r.height+8}px`;document.body.append(e);shown.push(e)};
 for(const s of spots){const a=box(s.ring);if(!a||!a.width)continue;mark(a,'tourring');if(!s.to)continue;
  if(s.name!='pull')mark(s.to,'tourring');const g=el('div',{className:'tourghost',textContent:s.name=='pull'?'':s.name});if(s.name=='pull')g.classList.add('dot');document.body.append(g);shown.push(g);
  const w=g.offsetWidth/2,h=g.offsetHeight/2,at=r=>`translate(${r.left+r.width/2-w}px,${r.top+r.height/2-h}px)`;g.style.transform=at(s.to);
  if(!still.matches)g.animate([{transform:at(a),offset:0},{transform:at(a),offset:.2},{transform:at(s.to),offset:.8},{transform:at(s.to),offset:1}],{duration:2200,iterations:3,easing:'ease-in-out'})}
 showT=setTimeout(stopShow,6600)}
function tourDo(){const T=tour(),S=T&&tourDesk(T);if(S)act(()=>T.steps[doc.tour.i].fix(S))}
$('tournext').onclick=()=>tourGo(doc.tour.i+1);$('tourback').onclick=tourBack;$('tourshow').onclick=tourShow;$('tourdo').onclick=tourDo;$('tourx').onclick=tourLeave;$('tourover').onclick=()=>startTour(doc.tour.id);
addEventListener('pointerdown',e=>{if(!$('tour').contains(e.target))stopShow()},true);
