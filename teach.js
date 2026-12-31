// The teacher's side of a guided investigation: choose, check, preview, share. Students never see this panel.
// The choices sit in doc.plan. They do nothing to this desk. They become doc.guide in the copy that students open.
let teaching=false,stash=null;
const newPlan=()=>{const s={};if(doc.tools)for(const t of ALLTOOLS)if(!doc.tools.includes(t))for(const id of TOOLPARTS[t]||[])s[id]='add';return{v:1,id:newId(),secret:newId(10),preset:'',name:'Guided investigation',s}};
// ---- release codes: each one opens one step, or one part, of one activity, with no internet needed ----
// The student copy holds only a fingerprint of each code. Like the sampler's lock, this is guidance, not real security.
const codeFor=(p,id)=>{let n=parseInt(scramble(p.secret+'/'+id),36)%28629151,s='';for(let i=0;i<5;i++){s+='23456789abcdefghjkmnpqrstuvwxyz'[n%31];n=Math.floor(n/31)}return s.toUpperCase()};
const codeKey=s=>String(s).toLowerCase().replace(/[^a-z0-9]/g,''),mark=(id,part,code)=>scramble(id+'/'+part+'/'+codeKey(code));
const heldIn=p=>Object.keys(PART).filter(k=>p.s[k]=='hold'),planSteps=p=>stepsFor(heldIn(p));
const guideOf=p=>cleanGuide({id:p.id,name:p.name,s:p.s,rel:[],add:[],codes:Object.fromEntries([...new Set([...planSteps(p).map(q=>q.id),...heldIn(p)])].map(k=>[k,mark(p.id,k,codeFor(p,k))]))});
function enterCode(v){if(!GD||!codeKey(v))return;const hit=Object.keys(GD.codes).find(k=>mark(GD.id,k,v)==GD.codes[k]);
 if(!hit)toast('That code did not work, and nothing changed. Check each letter, and that the code is for this activity.');else{const q=STEP[hit]||{t:PART[hit].t,k:[hit]};if(canAll(q.k))toast(`${q.t}: already available.`);else giveStep(stepsFor(q.k.filter(k=>!can(k)))[0])}}
const giveStep=q=>release(q.k,false,q.k.length>1?`New: ${q.t}.`:'');

// ---- the copy students get ----
function studentCopy(){const g=guideOf(doc.plan),d=JSON.parse(snap()),was=GD;for(const k of['plan','who','tour','tools'])delete d[k];GD=g;const found=strip(d);GD=was;d.guide=g;d.tools=guideTools(g.s);return{d,found}}
const guidedLink=()=>source&&home()+'?'+source+'&'+guideQuery(guideOf(doc.plan));
const saveActivity=async()=>{const{d}=studentCopy();await give(fname(doc.title+' - student activity')+'.json',new Blob([JSON.stringify({app:'dotective',...d})],{type:'application/json'}))};
// Preview runs on a copy. The teacher's desk, history and file wait untouched.
function preview(){if(sv){clearTimeout(sv);sv=0;keep()}const{d}=studentCopy();stash={doc:snap(),hist,fut,fh,dirty,lesson,source,lessonTools};closePanel();settled=false;hist=[];fut=[];fh=null;dirty=false;GD=d.guide;lessonTools=[...d.tools];for(const k in sel)delete sel[k];setDoc(d);showState();previewBar()}
function endPreview(){const s=stash;if(!s)return;stash=null;GD=null;for(const k in sel)delete sel[k];setDoc(JSON.parse(s.doc));({hist,fut,fh,dirty,lesson,source,lessonTools}=s);settled=true;buttons();showState();previewBar();guidePanel()}
function previewBar(){const B=$('preview');B.hidden=!stash;document.body.classList.toggle('previewing',!!stash);placePanel();if(!stash)return;const r=el('button',{id:'pv-r',textContent:'Release a tool ▾',onclick:()=>{const h=stepsFor(heldNow());menu(r,h.length?[{h:'Try a release'},...h.map(q=>({t:q.t,f:()=>giveStep(q)}))]:[{h:'Nothing is held now.'}])}});
 B.replaceChildren(el('b',{textContent:'Student preview: '+GD.name}),el('span',{textContent:'This is a copy. Your own desk is safe.'}),r,el('button',{id:'pv-x',className:'go',textContent:'Back to my desk',onclick:endPreview}))}

// ---- the panel ----
const STATE={show:'Show now',add:'Student can add',hold:'Hold for later'};
const openGroups=new Set();let choosing=false;// all the choices show again after Choose another
function guidePanel(){teaching=true;if(!doc.plan){doc.plan=newPlan();touch()}panel.setAttribute('aria-label','Guided investigation');
 const p=()=>doc.plan,set=f=>{f();touch();draw()},names=v=>Object.keys(p().s).filter(id=>p().s[id]==v).map(id=>PART[id].t);
 const pick=(id,v,f,label,free)=>{const s=el('select',{id,onchange:()=>f(s.value)},...(v?[]:[el('option',{value:'',textContent:'Mixed',selected:true,disabled:true})]),...Object.entries(STATE).filter(([k])=>k!='hold'||!free).map(([k,t])=>el('option',{value:k,textContent:t,selected:k==v})));s.setAttribute('aria-label',label);s.className=v||'';return s};
 const st=id=>p().s[id]||'show',put=(id,v)=>{if(v=='show')delete p().s[id];else p().s[id]=v;p().preset=''};
 const draw=panel.redraw=()=>{if(!doc.plan){closePanel();return}const f=document.activeElement?.id,y=panel.scrollTop,P=p(),H=names('hold'),D=names('add'),Q=planSteps(P),picked1=P.preset||Object.keys(P.s).length,{found}=studentCopy(),out=found.filter(q=>q.kind=='out'),read=found.filter(q=>q.kind=='read'),u=guidedLink();
  const line=(id,q)=>el('label',{className:'gp'},el('span',{},el('b',{textContent:q.t}),q.d?el('small',{textContent:q.d}):null),pick('gp-'+id,st(id),v=>set(()=>put(id,v)),q.t,q.free));
  const share=!picked1?[]:[
   out.length?el('div',{},el('p',{textContent:'These answers are on your desk. The student copy leaves them out:'}),el('ul',{},...out.map(q=>el('li',{textContent:q.t})))):null,
   read.length?el('div',{},el('p',{textContent:'Dotective cannot judge these. Please look:'}),el('ul',{},...read.map(q=>el('li',{textContent:q.t})))):null,
   el('div',{className:'btns'},el('button',{id:'gp-v',className:'go',textContent:'Preview as a student',onclick:preview}),el('button',{id:'gp-s',textContent:'Save student activity…',onclick:saveActivity}),u?(()=>{const b=el('button',{id:'gp-c',textContent:'Copy student link',onclick:async()=>{try{await navigator.clipboard.writeText(guidedLink());b.textContent='Copied'}catch{toast('Copy the link from the box below.')}}});return b})():null,H.length?el('button',{id:'gp-k',textContent:'Release codes…',onclick:()=>showCodes()}):null),
   u?el('input',{id:'gp-u',readOnly:true,value:u,ariaLabel:'Student link',onfocus:e=>e.target.select()}):null,
   el('small',{textContent:(u?'The link opens the original activity, without changes made on this desk. To share your changes, save a student activity. ':'')+'Save, at the top of the screen, keeps your own copy with every tool. This guides a class. It is not a lock.'})];
  panel.replaceChildren(...[el('div',{className:'tpb'},el('b',{textContent:'Guided investigation'}),el('button',{id:'tp-x',textContent:'Done',onclick:closePanel})),
   el('h3',{id:'gp-ask',textContent:'What should students figure out for themselves?'}),
   el('div',{className:'presets'},...Object.entries(PRESETS).filter(([k])=>choosing||!P.preset||k==P.preset).map(([k,q])=>{const b=el('button',{id:'gp-p-'+k,onclick:()=>set(()=>{choosing=false;P.s={...q.s};P.preset=k;P.name=k=='open'?'Guided investigation':q.t})},el('b',{textContent:q.ask}),el('small',{textContent:q.d}));b.setAttribute('aria-pressed',P.preset==k);return b})),
   P.preset&&!choosing&&el('button',{id:'gp-a',textContent:'Choose another',onclick:()=>{choosing=true;draw();$('gp-p-'+P.preset)?.focus()}}),
   !picked1&&el('p',{textContent:'Pick one. Dotective holds the tools that would answer it, until you release them. Your own desk keeps every tool.'}),
   Q.length?el('div',{className:'gsteps'},el('p',{},el('b',{textContent:'You release, when the class is ready:'})),el('ol',{},...Q.map(q=>el('li',{textContent:q.t}))),el('p',{textContent:'Everything else is ready from the start.'})):P.preset&&el('p',{textContent:'Every tool is ready from the start.'}),
   ...share,
   el('details',{id:'gp-fine',open:openGroups.has('fine')},el('summary',{id:'gp-f',onclick:()=>openGroups.has('fine')?openGroups.delete('fine'):openGroups.add('fine')},'Fine-tune',el('small',{textContent:' You can skip this.'})),
   el('label',{className:'gname'},'Name students see ',el('input',{id:'gp-n',value:P.name,maxLength:60,onchange:e=>set(()=>P.name=e.target.value.trim()||'Guided investigation')})),
   el('div',{className:'gsum'},el('p',{},el('b',{textContent:'Held for later: '}),H.join(', ')||'nothing'),el('p',{},el('b',{textContent:'Students can add: '}),D.join(', ')||'nothing extra')),
   ...PARTS.map(g=>{const ch=g.k.filter(([id])=>st(id)!='show').length,box=el('details',{open:openGroups.has(g.t)},el('summary',{onclick:()=>openGroups.has(g.t)?openGroups.delete(g.t):openGroups.add(g.t)},g.t,ch?el('small',{textContent:` ${ch} changed`}):null)),seen=new Set();
    for(const[id,,,tool]of g.k){const sibs=tool&&g.k.filter(k=>k[3]==tool);if(sibs?.length>1&&WHERE[tool]&&!seen.has(tool)){seen.add(tool);const v=new Set(sibs.map(k=>st(k[0])));box.append(el('label',{className:'gp all'},el('span',{},el('b',{textContent:`${WHERE[tool]}: all together`})),pick('gp-all-'+tool,v.size==1?[...v][0]:'',v=>set(()=>sibs.forEach(k=>put(k[0],v))),WHERE[tool]+': all together')))}
     box.append(line(id,PART[id]))}return box})),
   el('div',{className:'btns'},el('button',{id:'gp-o',textContent:'Back to ordinary exploration',onclick:()=>{closePanel();delete doc.plan;touch();toast('This desk no longer has a guided investigation.')}}))].filter(Boolean));
  if(f)$(f)?.focus({preventScroll:true});panel.scrollTop=y};
 panel.hidden=false;draw();placePanel();$('tp-x').focus({preventScroll:true})}
// Codes to read out or project. One at a time is easier to read from the back of the room.
function showCodes(){const P=doc.plan,D=$('codes'),Q=planSteps(P),H=heldIn(P);let one=false;const list=()=>D.replaceChildren(el('h2',{textContent:'Release codes: '+P.name}),el('p',{textContent:'Students press the name of the investigation at the top of their screen, then type the code. Codes work without the internet.'}),
  el('div',{className:'codes'},...(one?H.map(id=>({id,t:PART[id].t})):Q).map(q=>el('button',{onclick:()=>big(q)},el('span',{textContent:q.t}),el('b',{textContent:codeFor(P,q.id)})))),el('p',{},el('small',{textContent:'Press one to show it large. If you change what is held, share the activity again.'})),
  el('div',{className:'btns'},H.length>Q.length?el('button',{textContent:one?'Codes for each step':'A code for every tool',onclick:()=>{one=!one;list()}}):null,el('button',{className:'go',textContent:'Close',onclick:()=>D.close()}))),
  big=q=>D.replaceChildren(el('h2',{textContent:q.t}),el('p',{className:'bigcode',textContent:codeFor(P,q.id)}),el('div',{className:'btns'},el('button',{textContent:'All the codes',onclick:list}),el('button',{className:'go',textContent:'Close',onclick:()=>D.close()})));list();D.showModal()}

// ---- what students see: the name of the investigation, and a place for a code ----
$('guided').onclick=e=>{const codes=GD&&Object.keys(GD.codes).length;menu(e.currentTarget,[{h:GD.name+'. Your teacher may add tools as you go.'},codes&&{in:'Release code',v:'',f:enterCode},'-',{t:'Start an ordinary desk…',f:leaveGuide}])};
function leaveGuide(){if(stash){toast('This is a preview. Press Back to my desk.');return}$('leave').showModal()}
$('leaveno').onclick=()=>$('leave').close();
$('leavego').onclick=()=>{$('leave').close();GD=null;forget();hist=[];fut=[];closePanelQuiet();setDoc({v:2,next:1,title:'Untitled',colls:{},objs:[]});buttons()};
const closePanelQuiet=()=>{if(!panel.hidden){panel.hidden=true;placePanel()}};
function badge(){const b=$('guided');b.hidden=!GD;if(GD)b.textContent=GD.name+' ▾'}
