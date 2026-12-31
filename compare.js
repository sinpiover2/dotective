// Summary Table and segmented bars: two more views of the same cases.
// Both use one calculation, cross(), so a cell, a segment and the dots are always the same cases.
// A case is known by its place in the collection, never by a game number or a row on the screen.
const newSummary=c=>({kind:'summary',coll:c,r:{a:null,l:0},c:{a:null,l:0},mode:'n',hide:[],filter:''});
const newBars=c=>({kind:'bars',coll:c,by:{a:null,l:0},fill:{a:null,l:0},scale:'pct',base:{},show:false,hide:[],filter:'',link:null});
const isCmp=o=>o?.kind=='summary'||o?.kind=='bars',SLOTS=o=>o.kind=='bars'?['by','fill']:['r','c'],blank=()=>({a:null,l:0});
function fixCompare(o){const d=(o.kind=='bars'?newBars:newSummary)(o.coll);for(const k in d)if(o[k]===undefined||o[k]===null&&k!='link')o[k]=d[k];if(!Array.isArray(o.hide))o.hide=[];return o}
const FEW=10,field=(c,a)=>!isNum(c,a)?{a,l:999}:cats(c,a).length<=FEW?{a,l:3,each:true}:{a,l:3};

// ---- the shared calculation ----
// Categories come from the whole collection, so a group that a filter empties still has its place. Groups made on a plot keep the plot's names and order.
function groupAxis(c,s,live){if(!A(c,s.a))return{t:'none',n:1,a:null};
 if(s.each&&isNum(c,s.a)){const u=cats(c,s.a),m=new Map(u.map((v,i)=>[v,i]));return u.length?{t:'cat',n:u.length,a:s.a,labels:u.map(v=>fmt(+v)),u,first:u,all:true,each:true,idx:x=>m.get(String(x))}:{t:'none',n:1,a:null}}
 return axisOf(c,isNum(c,s.a)&&!s.bw?{...s,l:Math.min(s.l||3,TOP-1)}:s,s.g?live.map(k=>c.rows[k]):c.rows)}
// r and k are the two directions: down the side and across the top of a table, or what divides a bar and one bar for each.
function cross(o){const c=C(o.coll),[sr,sk]=o.kind=='bars'?[o.fill,o.by]:[o.r,o.c],{live,err}=casesOf(c,o),R=groupAxis(c,sr,live),K=groupAxis(c,sk,live),cells=Array.from({length:R.n},()=>Array.from({length:K.n},()=>[])),all=[];let miss=0;
 const has=(s,r)=>!A(c,s.a)||ok(r[s.a]),at=(X,r)=>X.idx?X.idx(r[X.a]):0;
 for(const k of live){const r=c.rows[k];if(!has(sr,r)||!has(sk,r)){miss++;continue}cells[at(R,r)][at(K,r)].push(k);all.push(k)}
 const rows=cells.map(q=>q.flat()),cols=Array.from({length:K.n},(_,k)=>cells.flatMap(q=>q[k]));
 return{c,R,K,cells,rows,cols,all,miss,err,live,out:c.rows.length-live.length,two:R.a!=null&&K.a!=null}}
// A part of the table is {r,k}. Leaving one out means the total in that direction.
const partIds=(x,q)=>q.r==null?q.k==null?x.all:x.cols[q.k]:q.k==null?x.rows[q.r]:x.cells[q.r][q.k];
const wholeOf=(mode,q)=>mode=='col'?{k:q.k}:mode=='row'?{r:q.r}:mode=='all'?{}:null;
const modeOf=o=>o.kind=='bars'?'col':can('pct')?o.mode:'n';
// Exact tenths from whole numbers, so 5 of 16 is 31.3 and rounding never adds up along the way
const tenths=(n,d)=>d?(Math.floor((2000*n+d)/(2*d))/10).toFixed(1)+'%':'–';
const nounOf=(c,n)=>{const w=c.noun||'case';return n==1?w:/(s|x|ch|sh)$/.test(w)?w+'es':/[^aeiou]y$/.test(w)?w.slice(0,-1)+'ies':w+'s'};
const nameIn=(x,X,i)=>X.t=='bins'||X.each?`${plain(A(x.c,X.a).name)} ${nameOf(X,i)}`:nameOf(X,i);
const partName=(x,q)=>[q.k!=null&&x.K.a!=null&&nameIn(x,x.K,q.k),q.r!=null&&x.R.a!=null&&nameIn(x,x.R,q.r)].filter(Boolean).join(', ');
const wholeName=(x,w,n)=>{const p=partName(x,w);return(p?p+' ':'')+nounOf(x.c,n)};
// How much, in words, for a time when the number is held
const about=(n,d)=>{if(!d)return'nothing, because the group is empty';const f=n/d,near=t=>Math.abs(f-t)<.03;return!n?'none of the whole':n==d?'all of the whole':near(.25)?'about a quarter of the whole':near(.5)?'about half of the whole':near(.75)?'about three quarters of the whole':f<.25?'less than a quarter of the whole':f<.5?'between a quarter and half of the whole':f<.75?'between half and three quarters of the whole':'more than three quarters of the whole'};
const count=n=>can('n')?String(n):'?',size=n=>can('n')&&can('totals')?String(n):'?';
// The sentence for one part: how many, out of what, and what percent if that is allowed
function tellPart(x,q,mode,words){const n=partIds(x,q).length,w=wholeOf(mode,q),nm=partName(x,q)||'Everything',full=q.r==null&&q.k==null;if(!w)return`${nm}: ${full?size(n):count(n)} ${nounOf(x.c,n)}`;
 const d=partIds(x,w).length,same=(w.r??null)===(q.r??null)&&(w.k??null)===(q.k??null);if(same)return`${nm}: ${full||q.r==null||q.k==null?size(n):count(n)} ${nounOf(x.c,n)}, the whole ${w.r==null&&w.k==null?'collection shown':x.two?'group':'bar'}`;
 const rest=partName(x,{r:w.r!=null?null:q.r,k:w.k!=null?null:q.k}),share=!d?'no percent, because this group is empty':can('pct')?tenths(n,d):words?about(n,d):'';return`${rest}: ${count(n)} of ${size(d)} ${wholeName(x,w,d)}${share?' = '+share:''}`}

// ---- choosing ----
const lead={};// the view that made the present choice, by collection
const sameSet=(s,ids)=>s.size==ids.length&&ids.every(k=>s.has(k));
function choose(o,q,add){const x=cross(o),s=picked(x.c),ids=partIds(x,q);if(add&&ids.length&&ids.every(k=>s.has(k)))ids.forEach(k=>s.delete(k));else{if(!add)s.clear();ids.forEach(k=>s.add(k))}lead[x.c.id]={id:o.id,q:{r:q.r??null,k:q.k??null},sel:[...s]};if(ids.length)curCase[x.c.id]=ids[0];refresh()}
// Which part, if any, is exactly the chosen cases
function partChosen(o,x=cross(o)){const s=picked(x.c);if(!s.size)return null;const l=lead[x.c.id],try1=q=>{const r=q.r,k=q.k;return(r==null||r<x.R.n)&&(k==null||k<x.K.n)&&sameSet(s,partIds(x,q))};if(l?.id==o.id&&try1(l.q))return l.q;
 for(let r=0;r<x.R.n;r++)for(let k=0;k<x.K.n;k++)if(try1({r,k}))return{r,k};for(let k=0;k<x.K.n;k++)if(try1({k}))return{r:null,k};for(let r=0;r<x.R.n;r++)if(try1({r}))return{r,k:null};return try1({})?{r:null,k:null}:null}
// The other cases in the same whole. Plots ring them with dashes. They are not chosen.
function wholeIds(c){const l=lead[c.id],s=picked(c);if(!l||!s.size||!sameSet(s,l.sel))return null;let o=obj(l.id);if(!o||o.coll!=c.id)return null;if(modeOf(o)=='n')o=barsOf(o);if(!o)return null;const x=cross(o),q=partChosen(o,x),w=q&&wholeOf(modeOf(o),q);return w?new Set(partIds(x,w)):null}

// ---- table and bars stay in step ----
const barsOf=t=>doc.objs.find(b=>b.kind=='bars'&&b.link==t.id),tableFor=b=>{const t=b.link&&obj(b.link);return t?.kind=='summary'&&t.coll==b.coll?t:null},copyOf=s=>structuredClone(s);
function sync(o){const t=o.kind=='summary'?o:tableFor(o),b=o.kind=='bars'?o:barsOf(o);if(!t||!b)return;
 if(o==t){b.hide=[...t.hide];b.filter=t.filter;if(t.r.a&&t.c.a){const down=t.mode=='row'||t.mode!='col'&&(b.by.a==t.r.a||b.by.a!=t.c.a&&b.fill.a==t.c.a);b.by=copyOf(down?t.r:t.c);b.fill=copyOf(down?t.c:t.r)}else{b.by=blank();b.fill=copyOf(t.r.a?t.r:t.c)}}
 else{t.hide=[...b.hide];t.filter=b.filter;const down=t.r.a&&t.r.a==b.by.a||t.c.a&&t.c.a==b.fill.a;t.r=copyOf(down?b.by:b.fill);t.c=copyOf(down?b.fill:b.by);if(/row|col/.test(t.mode))t.mode=down?'row':'col'}}
function putField(o,slot,a){const c=C(o.coll),z=SLOTS(o).find(k=>k!=slot);if(o[z].a==a)[o[slot],o[z]]=[o[z],o[slot]];else o[slot]=field(c,a);sync(o)}
const transpose=t=>act(()=>{[t.r,t.c]=[t.c,t.r];t.mode={row:'col',col:'row'}[t.mode]||t.mode;sync(t)}),switchGroups=b=>act(()=>{[b.by,b.fill]=[b.fill,b.by];sync(b)});
const setMode=(t,m)=>act(()=>{t.mode=m;sync(t);const c=C(t.coll),s=picked(c);if(partChosen(t))lead[c.id]={id:t.id,q:partChosen(t),sel:[...s]}});

// ---- making one view from another ----
// What a plot's axes offer. A number line has no groups yet, so it is explained and left blank.
function plotFields(p){const L=views[p.id]?.L,c=C(p.coll);if(!L)return null;const lines=[],get=X=>{if(X.t=='line'){lines.push(plain(A(c,X.a).name));return blank()}if(X.t=='none')return blank();if(X.t=='bins')return{a:X.a,l:Math.min(TOP-1,3),bw:X.w,lo:X.lo,hi:+(X.lo+X.n*X.w-X.w/2).toPrecision(12)};return X.g||!X.all||p.hide.length||p.filter?{a:X.a,l:999,g:groupsOf(X).filter(g=>g.v.length)}:{a:X.a,l:999}};
 return{x:get(L.X),y:get(L.Y),lines,hide:[...p.hide],filter:p.filter}}
const lineNote=l=>l.length&&toast(`“${l.join('” and “')}” is a number line on the plot, so it has no groups yet. Pull a dot back until you see groups.`);
const plotsFor=c=>doc.objs.filter(p=>p.kind=='plot'&&!p.hid&&p.coll==c&&(p.x.l&&p.x.a||p.y.l&&p.y.a)),plotName=p=>{const c=C(p.coll);return['y','x'].map(k=>p[k].l&&A(c,p[k].a)?.name).filter(Boolean).map(plain).join(' by ')||'no groups'};
function usePlot(o,a){if(!can('usegroups'))return;const P=plotsFor(o.coll),go=p=>{const f=plotFields(p);if(!f)return;if(!f.x.a&&!f.y.a){lineNote(f.lines);return}const set=down=>act(()=>{if(o.kind=='bars'){o.by=down?f.y:f.x;o.fill=down?f.x:f.y;if(!o.fill.a)[o.by,o.fill]=[o.fill,o.by]}else{o.r=f.y;o.c=f.x}o.hide=f.hide;o.filter=f.filter;sync(o)});if(o.kind=='bars'&&f.x.a&&f.y.a)askWhole(a,C(o.coll),f.x,f.y,set);else set(false);lineNote(f.lines)};
 if(!P.length)toast('No plot has groups yet. Drag an attribute to a plot first.');else if(P.length==1)go(P[0]);else menu(a,[{h:'Which plot?'},...P.map((p,i)=>({t:`Plot ${i+1}: ${plotName(p)}`,f:()=>go(p)}))])}
// set(false) makes one bar for each group in the first field, set(true) for the second
function askWhole(a,c,one,two,set){const say=s=>{const X=groupAxis(c,s,c.rows.map((_,k)=>k));return`Each ${plain(A(c,s.a).name)}, such as ${nameOf(X,0)||'the first group'}`};menu(a,[{h:'What should one full bar represent?'},{t:say(one),f:()=>set(false)},{t:say(two),f:()=>set(true)}])}
const bringUp=o=>{act(()=>{delete o.hid;active=o.id});views[o.id].w.scrollIntoView({block:'nearest',inline:'nearest'})};
function showBars(t,a){if(!can('links')||!can('bars'))return;const b=barsOf(t);if(b){bringUp(b);return}const make=down=>act(()=>{if(t.r.a&&t.c.a&&can('pct'))t.mode=down?'row':'col';const n={...newBars(t.coll),by:copyOf(down?t.r:t.c),fill:copyOf(down?t.c:t.r),hide:[...t.hide],filter:t.filter,link:t.id};if(!n.fill.a)[n.by,n.fill]=[n.fill,n.by];addObj(n)});
 if(!t.r.a&&!t.c.a)toast('Choose an attribute for the table first.');else if(t.r.a&&t.c.a&&!/row|col/.test(t.mode))askWhole(a,C(t.coll),t.c,t.r,make);else make(t.mode=='row'&&!!t.r.a)}
function showSummary(b){if(!can('links')||!can('summary'))return;const t=tableFor(b);if(t){bringUp(t);return}act(()=>{const n=addObj({...newSummary(b.coll),r:copyOf(b.fill),c:copyOf(b.by),mode:b.by.a&&can('pct')?'col':'n',hide:[...b.hide],filter:b.filter});b.link=n.id})}
function fromPlot(p,kind,a){const f=plotFields(p);if(!f)return;if(!f.x.a&&!f.y.a){f.lines.length?lineNote(f.lines):toast('This plot has no groups yet. Drag an attribute to it first.');return}
 if(kind=='summary')act(()=>addObj({...newSummary(p.coll),r:f.y,c:f.x,hide:f.hide,filter:f.filter}));else{const set=down=>act(()=>{const n={...newBars(p.coll),by:down?f.y:f.x,fill:down?f.x:f.y,hide:f.hide,filter:f.filter};if(!n.fill.a)[n.by,n.fill]=[n.fill,n.by];addObj(n)});f.x.a&&f.y.a?askWhole(a,C(p.coll),f.x,f.y,set):set(false)}lineNote(f.lines)}

// ---- pieces both views use ----
function fieldMenu(o,slot,a){const c=C(o.coll),s=o[slot],n=isNum(c,s.a),list=t=>c.attrs.filter(q=>!q.off&&q.type==t).map(q=>({t:q.name+(t=='num'?' (in groups)':''),on:s.a==q.id,f:()=>act(()=>putField(o,slot,q.id))}));
 menu(a,[{h:SAY[slot]},...list('cat'),...list('num'),...(s.a?['-',n&&{in:'Group width',v:s.each?'':+(groupAxis(c,s,[]).w||0).toPrecision(6)||'',f:v=>{const w=toNum(v);if(w>0)act(()=>{o[slot]={a:s.a,l:3,bw:w};sync(o)})}},n&&cats(c,s.a).length<=60&&{t:'Each number by itself',on:s.each,f:()=>act(()=>{o[slot]={a:s.a,l:3,each:!s.each};sync(o)})},{t:'Take it off',f:()=>act(()=>{o[slot]=blank();sync(o)})}]:[])])}
const SAY={r:'Down the side',c:'Across the top',by:'One bar for each…',fill:'Divide each bar by…'};
function slotButton(o,slot){const c=C(o.coll),q=A(c,o[slot].a),b=el('button',{id:o.id+'-'+slot,className:'slot'+(q?'':' open'),onclick:()=>fieldMenu(o,slot,b)},q?plain(q.name)+' ▾':SAY[slot]);b.dataset.slot=slot;b.setAttribute('aria-label',`${SAY[slot]} ${q?q.name:'nothing yet'}. Choose an attribute.`);b.title=q?'Choose another attribute, or drag one here':'Press to choose, or drag an attribute here';return b}
// Dropping an attribute: on a slot, or on the nearest half of the window
const dropper=(o,body)=>(x,y,go)=>{const S=[...body.querySelectorAll('[data-slot]')],r=body.getBoundingClientRect(),inside=x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom;let hit=null;if(inside&&S.length){const d=b=>{const q=b.getBoundingClientRect();return Math.hypot(Math.max(q.left-x,0,x-q.right),Math.max(q.top-y,0,y-q.bottom))};hit=S.reduce((a,b)=>d(b)<d(a)?b:a)}S.forEach(b=>b.classList.toggle('drop',!go&&b==hit));return hit?.dataset.slot||null};
const chosenIn=(x,ids)=>{const s=picked(x.c);let n=0;for(const k of ids)if(s.has(k))n++;return n};
function readout(o,x,q,box){const s=picked(x.c),p=q||partChosen(o,x),t=[];if(p)t.push(el('span',{textContent:tellPart(x,p,modeOf(o))}));
 else if(s.size){const w=[];x.cells.forEach((r,i)=>r.forEach((ids,k)=>{const n=chosenIn(x,ids);if(n)w.push(`${can('n')?`${n} of ${ids.length}`:'some'} in ${partName(x,{r:i,k})||'the group'}`)}));t.push(el('span',{textContent:w.length?`Chosen: ${w.slice(0,4).join('; ')}${w.length>4?'; and more':''}`:'The chosen cases are not in this '+(o.kind=='bars'?'graph.':'table.')}))}
 if(s.size)t.push(el('button',{id:o.id+'-clear',textContent:'Clear',title:'Clear the selection',onclick:()=>{s.clear();refresh()}}));const any=SLOTS(o).some(k=>A(x.c,o[k].a))&&(o.kind!='bars'||A(x.c,o.fill.a));if(!t.length)t.push(el('span',{className:'hint',textContent:'Press any part to choose its '+nounOf(x.c,2)+'.'}));box.replaceChildren(...t);box.hidden=!any&&!s.size}
function footnote(o,x){const n=[],num=v=>can('n')?v:'some';if(x.err)n.push('The filter needs fixing: '+x.err);else if(o.filter)n.push(`Filter: ${o.filter}`);if(x.out&&!x.err)n.push(`${num(x.live.length)} of ${can('n')?x.c.rows.length:'all'} shown`);if(x.miss)n.push(`${num(x.miss)} left out, missing a value`);return n}
// Arrow keys move between cells or segments
const arrows=(o,e)=>{const m={ArrowRight:[0,1],ArrowLeft:[0,-1],ArrowDown:[1,0],ArrowUp:[-1,0]}[e.key],b=e.target.closest('[data-r]');if(!m||!b)return;e.preventDefault();const S=[...e.currentTarget.querySelectorAll('[data-r]')],a=b.getBoundingClientRect(),mid=r=>[r.left+r.width/2,r.top+r.height/2],[x,y]=mid(a);let best=null,d=1e9;for(const s of S){if(s==b)continue;const[u,v]=mid(s.getBoundingClientRect()),f=m[1]?(u-x)*m[1]:(v-y)*m[0],g=m[1]?Math.abs(v-y):Math.abs(u-x);if(f<2)continue;const z=f+g*4;if(z<d){d=z;best=s}}best?.focus()};
const pressAdd=e=>e.shiftKey||e.ctrlKey||e.metaKey||several();

// ---- the Summary Table ----
function summaryView(o,body){fixCompare(o);const V={},top=el('div',{className:'cmpbar'}),box=el('div',{className:'scroll'}),say=el('div',{className:'say1',role:'status'}),foot=el('div',{className:'cmpfoot'});body.append(top,box,say,foot);box.onkeydown=e=>arrows(o,e);
 V.drop=dropper(o,body);
 V.up=()=>{const x=cross(o),{c,R,K}=x,m=modeOf(o),f=document.activeElement?.id,sx=box.scrollLeft,sy=box.scrollTop,ra=A(c,o.r.a),ca=A(c,o.c.a),none=!ra&&!ca,q0=partChosen(o,x),w0=q0&&wholeOf(m,q0),wide=w0&&new Set(partIds(x,w0));
  const modes=[['n','Counts'],['row',`Percent of each ${ra?plain(ra.name):'row'} (each row)`],['col',`Percent of each ${ca?plain(ca.name):'column'} (each column)`],['all',`Percent of all ${nounOf(c,2)}`]],pick=el('select',{id:o.id+'-mode',onchange:()=>setMode(o,pick.value)},...modes.filter(([k])=>k=='n'||k=='all'||x.two).map(([k,t])=>el('option',{value:k,textContent:t,selected:k==m})));pick.setAttribute('aria-label','What the table shows');
  top.replaceChildren(...[!none&&can('pct')&&pick,!none&&el('button',{id:o.id+'-tr',textContent:'Transpose',title:'Trade the side and the top',onclick:()=>transpose(o)}),!none&&vis('links')&&vis('bars')&&(!barsOf(o)||barsOf(o).hid)&&(()=>{const b=el('button',{id:o.id+'-bars',textContent:barsOf(o)?'Go to the bars':'Show as segmented bars',onclick:()=>showBars(o,b)});return b})(),vis('usegroups')&&none&&(()=>{const b=el('button',{id:o.id+'-use',textContent:'Use this plot’s groups',onclick:()=>usePlot(o,b)});return b})()].filter(Boolean));top.hidden=!top.childNodes.length;
  const cell=(q,h)=>{const ids=partIds(x,q),n=ids.length,w=wholeOf(m,q),d=w?partIds(x,w).length:0,total=q.r==null||q.k==null,num=total?size(n):count(n),k=chosenIn(x,ids),b=el('button',{id:`${o.id}-${q.r??'t'}-${q.k??'t'}`,className:'cell'+(total?' total':'')+(k&&k==n?' all':k?' some':''),onclick:e=>choose(o,q,pressAdd(e))});b.dataset.r=q.r??'';b.dataset.k=q.k??'';
   if(num=='?')b.append(el('i',{className:'blankline'}));else if(w)b.append(el('b',{textContent:tenths(n,d)}),el('small',{textContent:num+(k&&k<n?` · ${k} chosen`:'')}));else b.append(el('b',{textContent:num}));
   if(k&&k<n&&!(w&&num!='?'))b.append(el('small',{className:'some',textContent:can('n')?`${k} chosen`:'some chosen'}));
   b.setAttribute('aria-label',tellPart(x,q,m,1)+(k?k==n?'. All chosen':`. ${can('n')?k:'Some'} chosen`:''));b.setAttribute('aria-pressed',!!k&&k==n);b.onfocus=()=>readout(o,x,q,say);b.onblur=()=>readout(o,x,null,say);
   return el(h||'td',{className:wide&&n&&!(k==n)&&ids.every(i=>wide.has(i))?'whole':''},b)};
  const head=(X,i)=>{const t=nameOf(X,i);return el('span',{className:'hn',textContent:t,title:t})},T=el('table',{className:'sum'});T.setAttribute('aria-label',`Summary of ${c.name}`);
  if(none)box.replaceChildren(el('div',{className:'start'},slotButton(o,'c'),slotButton(o,'r'),el('div',{className:'sketch',ariaHidden:'true'},...Array.from({length:9},()=>el('i')))));
  else{const cs=[...Array(K.n).keys()];
   T.append(el('thead',{},el('tr',{},el('th',{className:'corner'}),el('th',{colSpan:K.n+(ca?1:0),className:'field'+(K.n>5?' many':'')},slotButton(o,'c'))),el('tr',{},el('th',{className:'field side'},slotButton(o,'r')),...(ca?cs.map(k=>el('th',{scope:'col'},head(K,k))):[el('th',{scope:'col'},m=='n'?'Count':'')]),ca?el('th',{scope:'col'},'Total'):null)));
   const B=el('tbody');for(let r=0;r<R.n;r++)B.append(el('tr',{},el('th',{scope:'row'},ra?head(R,r):m=='n'?'Count':''),...cs.map(k=>cell({r,k})),ca?cell({r,k:null}):null));if(ra)B.append(el('tr',{className:'tot'},el('th',{scope:'row'},'Total'),...cs.map(k=>cell({r:null,k})),ca?cell({r:null,k:null}):null));T.append(B);box.replaceChildren(T)}
  box.scrollLeft=sx;box.scrollTop=sy;readout(o,x,null,say);
  const n=footnote(o,x);if(!none&&m!='n'){n.unshift(m=='all'?`The whole is all ${size(x.all.length)=='?'?'the':x.all.length} ${nounOf(c,x.all.length)}.`:`Each ${m=='row'?'row':'column'} is a whole: one ${plain((m=='row'?ra:ca).name)}.`);if([...x.rows,...x.cols].some(q=>!q.length))n.push('– means that group is empty, so it has no percent')}
  if(barsOf(o))n.push('Linked to the bars');foot.textContent=n.join(' · ');foot.hidden=!n.length;if(f&&document.activeElement?.id!=f&&$(f)&&body.contains($(f)))$(f).focus({preventScroll:true})};return V}

// ---- segmented bars ----
// Each outcome has a pattern as well as a color, so the key still works in gray.
const WEAVE=['none','repeating-linear-gradient(45deg,#0004 0 1.5px,#0000 1.5px 7px)','radial-gradient(#0006 1.3px,#0000 1.8px) 0 0/8px 8px','repeating-linear-gradient(0deg,#0004 0 1.5px,#0000 1.5px 7px)','repeating-linear-gradient(-45deg,#0004 0 1.5px,#0000 1.5px 7px)','repeating-linear-gradient(90deg,#0004 0 1.5px,#0000 1.5px 7px)'];
function fillColor(x){const{R,c}=x;if(R.a==null)return()=>K.dark?'#5f86b8':'#b5cdec';if(R.t=='bins'||R.each){const r=ramp(hueOf(c,R.a));return i=>mixc(r[0],r[1],R.n>1?.15+.85*i/(R.n-1):.5)}const h=valueColor(c,R.a);return i=>{const g=R.g?R.g[i]?.v[0]:R.first.includes(R.labels[i])||R.all?R.labels[i]:null;return g==null?h(null):h(g)}}
function barsView(o,body){fixCompare(o);const V={},top=el('div',{className:'cmpbar'}),stage=el('div',{className:'bstage'}),say=el('div',{className:'say1',role:'status'}),foot=el('div',{className:'cmpfoot'});body.append(top,stage,say,foot);V.drop=dropper(o,body);let scr=null;
 V.up=()=>{const x=cross(o),{c,R,K:B}=x,f=document.activeElement?.id,fa=A(c,o.fill.a),ba=A(c,o.by.a),cnt=o.scale=='n'&&can('n'),sx=scr?.scrollLeft||0,q0=partChosen(o,x),w0=q0&&wholeOf('col',q0);
  const lab=(t,k)=>el('div',{className:'role'},el('span',{textContent:t}),slotButton(o,k)),sc=(k,t)=>{const b=el('button',{id:`${o.id}-s-${k}`,textContent:t,disabled:k=='n'&&!can('n'),onclick:()=>act(()=>o.scale=k)});b.setAttribute('aria-pressed',(k=='n')==cnt);return b};
  top.replaceChildren(...[lab('One bar for each','by'),lab('Divide each bar by','fill'),fa&&el('div',{className:'two',role:'group',ariaLabel:'Scale'},sc('n','Counts'),sc('pct','100%')),fa&&(cnt?can('n'):can('pct')||can('n'))&&(()=>{const b=el('button',{id:o.id+'-show',textContent:cnt||!can('pct')?'Show counts on the bars':'Show exact percents',onclick:()=>act(()=>o.show=!o.show)});b.setAttribute('aria-pressed',!!o.show);return b})(),fa&&ba&&el('button',{id:o.id+'-sw',textContent:'Switch groups',title:'Trade what makes a bar and what divides it',onclick:()=>switchGroups(o)}),fa&&vis('links')&&vis('summary')&&(!tableFor(o)||tableFor(o).hid)&&el('button',{id:o.id+'-tab',textContent:tableFor(o)?'Go to the table':'Make the linked table',onclick:()=>showSummary(o)}),!fa&&!ba&&vis('usegroups')&&(()=>{const b=el('button',{id:o.id+'-use',textContent:'Use this plot’s groups',onclick:()=>usePlot(o,b)});return b})()].filter(Boolean));
  if(!fa){stage.replaceChildren(el('p',{className:'wait',textContent:ba?`Now choose what divides each ${plain(ba.name)} bar.`:'Choose two attributes. Each bar will show how one group divides.'}));scr=null}
  else{const col=fillColor(x),at=R.labels?.indexOf(o.base[o.fill.a])??-1,order=[...Array(R.n).keys()];if(at>0){order.splice(at,1);order.unshift(at)}
   const big=Math.max(1,...x.cols.map(q=>q.length)),T=cnt?ticks(0,big,5).filter(t=>t%1==0):[0,25,50,75,100],hi=cnt?Math.max(big,T.at(-1)):100,H=Math.max(60,stage.clientHeight-62);
   const axis=el('div',{className:'baxis'},...T.map(t=>{const i=el('i',{textContent:cnt?t:t+'%'});i.style.bottom=100*t/hi+'%';return i}));axis.setAttribute('aria-hidden','true');
   const bars=x.cols.map((all,k)=>{const N=all.length,den=cnt?hi:N,bar=el('div',{className:'bbar'+(w0&&w0.k===k&&N?' whole':'')}),zones=[];let sum=0;
    for(const r of order){const ids=x.cells[r][k],n=ids.length;if(!n)continue;const y0=sum/den,y1=(sum+=n)/den,p=chosenIn(x,ids),q={r,k},s=el('button',{id:`${o.id}-${r}-${k}`,className:'seg'+(p==n?' all':p?' some':'')});s.dataset.r=r;s.dataset.k=k;s.style.bottom=100*y0+'%';s.style.height=100*(y1-y0)+'%';s.style.background=WEAVE[r%6]=='none'?col(r):`${WEAVE[r%6]},${col(r)}`.replace(/(radial.*?px 8px),(#\w+)/,'$1,$2');
     if(p&&p<n){const z=el('i',{className:'share'});z.style.height=100*p/n+'%';s.append(z)}if(o.show&&(y1-y0)*H>17)s.append(el('b',{textContent:cnt||!can('pct')?count(n):tenths(n,N)}));
     s.setAttribute('aria-label',tellPart(x,q,'col',1)+(p?p==n?'. All chosen':`. ${can('n')?p:'Some'} chosen`:''));s.setAttribute('aria-pressed',p==n);s.onfocus=()=>{if(s.matches(':focus-visible'))readout(o,x,q,say)};s.onblur=()=>readout(o,x,null,say);s.onpointerenter=e=>{if(!byTouch(e)&&!partChosen(o,x))readout(o,x,q,say)};s.onpointerleave=s.onblur;zones.push([(y0+y1)/2,(y1-y0)*H,q]);bar.append(s)}
    // A sliver is hard to hit, so presses near it count as presses on it
    bar.onclick=e=>{const r=bar.getBoundingClientRect(),y=(r.bottom-e.clientY)/r.height,reach=(e.pointerType=='touch'?12:7)/H,thin=e.detail?zones.filter(z=>z[1]<14&&Math.abs(z[0]-y)<reach).sort((a,b)=>Math.abs(a[0]-y)-Math.abs(b[0]-y))[0]:null,s=e.target.closest('.seg'),q=thin?.[2]||s&&{r:+s.dataset.r,k:+s.dataset.k};if(q)choose(o,q,pressAdd(e))};
    if(!N)bar.append(el('span',{className:'nobar',textContent:'no cases'}));const nm=ba?nameOf(B,k):`All ${nounOf(c,2)}`,p=chosenIn(x,all),l=el('button',{id:`${o.id}-t-${k}`,className:'blab'+(p&&p==N?' all':''),title:nm,onclick:e=>choose(o,{r:null,k},pressAdd(e))},el('span',{textContent:nm}),el('small',{textContent:size(N)=='?'?'':B.n>6?N:`${N} ${nounOf(c,N)}`}));l.dataset.r='';l.dataset.k=k;l.setAttribute('aria-label',`${nm}: ${size(N)=='?'?'':N+' '+nounOf(c,N)}. Choose the whole bar.`);l.onfocus=()=>readout(o,x,{r:null,k},say);l.onblur=()=>readout(o,x,null,say);
    return el('div',{className:'bcol'},bar,l)});
   scr=el('div',{className:'bscroll'},el('div',{className:'bgrid'},...T.map(t=>{const i=el('i');i.style.bottom=100*t/hi+'%';return i})),...bars);scr.onkeydown=e=>arrows(o,e);scr.setAttribute('role','group');scr.setAttribute('aria-label',`${cnt?'Stacked counts':'100% bars'}: one bar for each ${ba?ba.name:'collection'}, divided by ${fa.name}`);
   const key=el('div',{className:'bkey'},el('b',{textContent:plain(fa.name)}),...[...order].reverse().map(r=>{const i=el('i');i.style.background=WEAVE[r%6]=='none'?col(r):`${WEAVE[r%6]},${col(r)}`;const nm=nameOf(R,r);return el('div',{},el('button',{id:`${o.id}-${r}-t`,title:`Choose every ${nm}`,onclick:e=>choose(o,{r,k:null},pressAdd(e))},i,nm),r!=order[0]&&R.t=='cat'?el('button',{className:'low',textContent:'↓',title:`Put ${nm} at the bottom`,ariaLabel:`Put ${nm} at the bottom of every bar`,id:`${o.id}-b-${r}`,onclick:()=>act(()=>o.base={...o.base,[o.fill.a]:R.labels[r]})}):null)}));
   stage.replaceChildren(axis,scr,key);scr.scrollLeft=sx}
  readout(o,x,null,say);const n=footnote(o,x);if(fa&&!cnt)n.unshift(ba?`Each full bar is one ${plain(ba.name)}`:'The bar is every case shown');if(tableFor(o))n.push('Linked to the table');foot.textContent=n.join(' · ');foot.hidden=!n.length;if(f&&document.activeElement?.id!=f&&$(f)&&body.contains($(f)))$(f).focus({preventScroll:true})};
 let h=0;const ro=new ResizeObserver(()=>{if(Math.abs(stage.clientHeight-h)>8){h=stage.clientHeight;if(o.show&&C(o.coll))V.up()}});ro.observe(stage);V.kill=()=>ro.disconnect();return V}

// Choices in the Options menu
function compareOpts(o,a){const c=C(o.coll),s=picked(c),keep=f=>act(()=>{f();sync(o)});return[...SLOTS(o).map(k=>({t:`${SAY[k]} ${A(c,o[k].a)?.name||''}`,f:()=>fieldMenu(o,k,a)})),'-',o.kind=='summary'?{t:'Transpose',off:!o.r.a&&!o.c.a,f:()=>transpose(o)}:{t:'Switch groups',off:!o.by.a||!o.fill.a,f:()=>switchGroups(o)},vis('usegroups')&&{t:'Use a plot’s groups',f:()=>usePlot(o,a)},{in:'Filter: keep cases where',v:o.filter,f:v=>{if(v.trim())try{compile(v,c)}catch(e){toast('Not yet: '+e.message+'.');return}keep(()=>o.filter=v.trim())}},{t:'Hide chosen cases',off:!s.size,f:()=>keep(()=>{o.hide=[...new Set([...o.hide,...s])];s.clear()})},{t:'Show hidden cases',off:!o.hide.length,f:()=>keep(()=>o.hide=[])},{t:'Clear the selection',off:!s.size,f:()=>{s.clear();refresh()}},
 (o.kind=='summary'?barsOf(o):tableFor(o))&&{t:o.kind=='summary'?'Unlink from the bars':'Unlink from the table',f:()=>act(()=>(o.kind=='bars'?o:barsOf(o)).link=null)}]}
