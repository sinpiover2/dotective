// Dotective core: the document, statistics, formulas, parsing.
const $=i=>document.getElementById(i);
const el=(t,p={},...k)=>{const e=document.createElement(t);for(const a in p)a in e&&a!='list'?e[a]=p[a]:e.setAttribute(a,p[a]);e.append(...k.filter(x=>x!=null));return e};
let doc={v:2,next:1,title:'Untitled',colls:{},objs:[]};
const sel={},curCase={};// chosen cases, by collection. Not saved.
const uid=p=>p+doc.next++;
const C=id=>doc.colls[id];
const A=(c,id)=>c?.attrs.find(a=>a.id==id);
const isNum=(c,id)=>A(c,id)?.type=='num';
const ok=v=>v!==null&&v!==undefined&&v!=='';
const col=(c,id)=>c.rows.map(r=>r[id]).filter(ok);
const byName=(p,q)=>p.localeCompare(q,undefined,{numeric:true});
const cats=(c,id)=>[...new Set(col(c,id).map(String))].sort(byName);
const picked=c=>sel[c.id]||=new Set();
function newColl(name,attrs,rows,extra={}){const id=uid('c');return doc.colls[id]={id,name,attrs,rows,act:null,...extra}}

// ---- text in, numbers out ----
const toNum=s=>{if(typeof s=='number')return s;const t=String(s??'').replace(/,(?=\d{3}(\D|$))/g,'').replace('−','-').trim();return /^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(t)?+t:null};
function parseText(t){t=t.replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n');const s=t.split('\n')[0].includes('\t')?'\t':',',R=[];let r=[],c='',q=false;
 for(let i=0;i<t.length;i++){const h=t[i];if(q){if(h=='"'){if(t[i+1]=='"'){c+='"';i++}else q=false}else c+=h}else if(h=='"'&&c==='')q=true;else if(h==s){r.push(c);c=''}else if(h=='\n'){r.push(c);R.push(r);r=[];c=''}else c+=h}
 r.push(c);R.push(r);return R.map(r=>r.map(c=>c.trim())).filter(r=>r.some(c=>c!==''))}
function collFrom(R,name,extra){const n=Math.max(...R.map(r=>r.length)),B=R.slice(1);
 const attrs=Array.from({length:n},(_,i)=>{const v=B.map(r=>r[i]??'').filter(x=>x!=='');const num=v.length&&v.every(x=>toNum(x)!==null),h=R[0][i]||'Attribute '+(i+1),u=num&&/^(.+?)\s*\(([^()]{1,14})\)$/.exec(h);return{id:uid('a'),name:u?u[1]:h,unit:u?u[2]:'',type:num?'num':'cat'}});
 return newColl(name,attrs,B.map(r=>Object.fromEntries(attrs.map((a,i)=>[a.id,(r[i]??'')===''?null:a.type=='num'?toNum(r[i]):r[i]]))),extra)}

// ---- statistics ----
const S={
 sum:v=>v.reduce((a,b)=>a+b,0),mean:v=>S.sum(v)/v.length,
 mid:v=>{const n=v.length,m=n>>1;return n%2?v[m]:(v[m-1]+v[m])/2},// v already sorted
 median:v=>S.mid([...v].sort((a,b)=>a-b)),
 five(v){v=[...v].sort((a,b)=>a-b);const n=v.length,m=n>>1,lo=v.slice(0,m),hi=v.slice(n%2?m+1:m);return{min:v[0],q1:lo.length?S.mid(lo):v[0],med:S.mid(v),q3:hi.length?S.mid(hi):v[0],max:v[n-1]}},
 modes(v){const m=new Map();v.forEach(x=>m.set(x,(m.get(x)||0)+1));const t=Math.max(...m.values());return t<2?[]:[...m].filter(e=>e[1]==t).map(e=>e[0]).sort((a,b)=>a-b)},
 midrange:v=>(Math.min(...v)+Math.max(...v))/2,
 mad:v=>{const m=S.mean(v);return S.mean(v.map(x=>Math.abs(x-m)))},
 sd:v=>{const m=S.mean(v);return v.length<2?0:Math.sqrt(S.sum(v.map(x=>(x-m)**2))/(v.length-1))},
 fit(p){const mx=S.mean(p.map(q=>q[0])),my=S.mean(p.map(q=>q[1]));let xy=0,xx=0,yy=0;for(const[x,y]of p){xy+=(x-mx)*(y-my);xx+=(x-mx)**2;yy+=(y-my)**2}return{m:xy/xx,b:my-xy/xx*mx,r:xy/Math.sqrt(xx*yy)}},
 gaps:(p,m,b)=>({abs:S.mean(p.map(([x,y])=>Math.abs(y-m*x-b))),sq:S.mean(p.map(([x,y])=>(y-m*x-b)**2))}),
 hat(v,kind){const f=S.five(v),m=S.mean(v),r=f.max-f.min,k=kind=='range'?[f.min+r/3,f.max-r/3]:kind=='mad'?[m-S.mad(v),m+S.mad(v)]:kind=='sd'?[m-S.sd(v),m+S.sd(v)]:[f.q1,f.q3];return{min:f.min,max:f.max,a:Math.max(f.min,k[0]),b:Math.min(f.max,k[1])}}
};
const dec=v=>Math.min(4,Math.max(0,...v.map(x=>typeof x=='number'?(String(+x.toPrecision(12)).split('.')[1]||'').length:0)));
const fmt=(v,d=4)=>v===null||!isFinite(v)?'–':(+v.toFixed(d)).toLocaleString('en-US',{maximumFractionDigits:d,useGrouping:Math.abs(v)>=10000}).replace('-','−');
const sig=v=>{const a=Math.abs(v);return fmt(v,a>=100?0:a>=10?1:a>=1?2:3)};
const show=v=>!ok(v)?'':typeof v=='number'?fmt(v,4):String(v);
const ttl=a=>a.unit?`${a.name} (${a.unit})`:a.name;// the name with its unit
const plain=n=>n.replace(/\s*\(.*\)$/,'');
const rnd=(i,s)=>{let t=(i+1)*2654435761+s*1013904223>>>0;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296};

// ---- formulas: a small parser, so nothing typed is ever run as code ----
const FN={mod:(a,b)=>b?a-b*Math.floor(a/b):null,trunc:Math.trunc,sign:Math.sign,exp:Math.exp,ln:Math.log,log:Math.log10,sin:Math.sin,cos:Math.cos,tan:Math.tan,abs:Math.abs,round:(x,d=0)=>{const k=10**d;return Math.round(x*k)/k},floor:Math.floor,ceiling:Math.ceil,sqrt:Math.sqrt,min:Math.min,max:Math.max};
const pctl=(v,p)=>{v=[...v].sort((a,b)=>a-b);const i=(v.length-1)*p/100,k=Math.floor(i);return v[k]+(i-k)*((v[k+1]??v[k])-v[k])},pvar=v=>S.mean(v.map(x=>(x-S.mean(v))**2));
const TWO={correlation:p=>S.fit(p).r,rsquared:p=>S.fit(p).r**2,linregrslope:p=>S.fit(p).m,linregrintercept:p=>S.fit(p).b,covariance:p=>{const a=S.mean(p.map(q=>q[0])),b=S.mean(p.map(q=>q[1]));return S.sum(p.map(q=>(q[0]-a)*(q[1]-b)))/(p.length-1)}};
const TXT={concat:(...a)=>a.map(show).join(''),length:a=>show(a).length,lower:a=>show(a).toLowerCase(),upper:a=>show(a).toUpperCase(),includes:(a,b)=>show(a).toLowerCase().includes(show(b).toLowerCase())};
const AGG={q1:v=>S.five(v).q1,q3:v=>S.five(v).q3,iqr:v=>S.five(v).q3-S.five(v).q1,midrange:S.midrange,variance:v=>S.sd(v)**2,popstddev:v=>Math.sqrt(pvar(v)),popvariance:pvar,samplestddev:S.sd,stderror:v=>S.sd(v)/Math.sqrt(v.length),mean:S.mean,median:S.median,sum:S.sum,stddev:S.sd,lowest:v=>Math.min(...v),highest:v=>Math.max(...v),count:v=>v.length};
function compile(src,c,self){
 const names=[];for(const a of c.attrs)if(a.id!=self)for(const n of new Set([a.name,plain(a.name)]))names.push([n.toLowerCase(),r=>r[a.id]??null]);
 for(const o of doc.objs)if(o.kind=='slider')names.push([o.name.toLowerCase(),()=>o.v]);
 names.sort((p,q)=>q[0].length-p[0].length);
 const T=[],low=src.toLowerCase();let i=0;const word=/[\p{L}\p{N}_]/u;
 while(i<src.length){const h=src[i];if(/\s/.test(h)){i++;continue}
  const n=names.find(([n])=>n&&low.startsWith(n,i)&&!(word.test(n.at(-1))&&word.test(src[i+n.length]||'')));if(n&&!(/^\s*\(/.test(src.slice(i+n[0].length))&&(n[0]in FN||n[0]in AGG||n[0]in TWO||/^(first|last|prev|next|rank)$/.test(n[0])))){T.push({t:'v',f:n[1]});i+=n[0].length;continue}
  let m;if(m=/^(\d+\.?\d*|\.\d+)/.exec(src.slice(i)))T.push({t:'n',v:+m[0]});else if(m=/^"([^"]*)"|^'([^']*)'|^“([^”]*)”/.exec(src.slice(i)))T.push({t:'s',v:m[1]??m[2]??m[3]});
  else if(m=/^[\p{L}_][\p{L}\p{N}_]*/u.exec(src.slice(i)))T.push({t:'w',v:m[0].toLowerCase(),raw:m[0]});else if(m=/^(<=|>=|!=|<>|[-+*\/^()=<>,|≤≥≠×÷−·])/.exec(src.slice(i)))T.push({t:'o',v:({'×':'*','·':'*','÷':'/','−':'-','≤':'<=','≥':'>=','≠':'!=','<>':'!='})[m[0]]||m[0]});
  else throw Error(`“${h}” is not something a formula can use`);i+=m[0].length}
 let p=0;const at=v=>T[p]&&(T[p].t=='o'||T[p].t=='w')&&T[p].v==v,eat=v=>at(v)&&++p,need=v=>{if(!eat(v))throw Error(`a “${v}” is missing`)};
 const num=(f,g,op)=>(r,k)=>{const a=f(r,k),b=g(r,k);return!ok(a)||!ok(b)||isNaN(a)||isNaN(b)?null:op(+a,+b)};
 const or=()=>{let f=and();while(eat('or')){const a=f,b=and();f=(r,k)=>a(r,k)||b(r,k)}return f},and=()=>{let f=not();while(eat('and')){const a=f,b=not();f=(r,k)=>a(r,k)&&b(r,k)}return f};
 const not=()=>{if(eat('not')){const f=not();return(r,k)=>!f(r,k)}return cmp()};
 const cmp=()=>{const a=add();for(const o of['<=','>=','!=','=','<','>'])if(eat(o)){const b=add();return(r,k)=>{const x=a(r,k),y=b(r,k);if(!ok(x)||!ok(y))return null;if(o=='=')return String(x)==String(y);if(o=='!=')return String(x)!=String(y);return o=='<'?x<y:o=='>'?x>y:o=='<='?x<=y:x>=y}}return a};
 const add=()=>{let f=mul();for(;;)if(eat('+'))f=num(f,mul(),(a,b)=>a+b);else if(eat('-'))f=num(f,mul(),(a,b)=>a-b);else return f};
 const mul=()=>{let f=neg();for(;;)if(eat('*'))f=num(f,neg(),(a,b)=>a*b);else if(eat('/'))f=num(f,neg(),(a,b)=>b?a/b:null);else return f};
 const neg=()=>{if(eat('-')){const f=neg();return num(()=>0,f,(a,b)=>a-b)}return pow()};
 const pow=()=>{const a=atom();return eat('^')?num(a,neg(),(x,y)=>x**y):a};
 const atom=()=>{const t=T[p++];if(!t)throw Error('the formula stops too soon');if(t.t=='n'||t.t=='s')return()=>t.v;if(t.t=='v')return t.f;if(t.v=='('){const f=or();need(')');return f}if(t.v=='|'){const f=add();need('|');return num(f,()=>0,a=>Math.abs(a))}
  if(t.t=='w'){if(t.v=='case'||t.v=='caseindex')return(r,k)=>k+1;if(t.v=='pi'||t.v=='π')return()=>Math.PI;if(!eat('('))throw Error(`there is no attribute called “${t.raw}”`);const a=[];if(!at(')'))do a.push(or());while(eat(','));need(')');
   if(!fnOK(t.v))throw Error(`“${t.raw}” is held for later in this investigation`);
   const sd=p*7+(c.runs||1),R=c.rows,nums=f=>R.map((r,k)=>f(r,k));let m0;
   if(t.v=='random'){if(a.length==2)return(r,k)=>+a[0](r,k)+rnd(k,sd)*(a[1](r,k)-a[0](r,k));return(r,k)=>rnd(k,sd)}if(t.v=='randominteger')return(r,k)=>a[0](r,k)+Math.floor(rnd(k,sd)*(a[1](r,k)-a[0](r,k)+1));if(t.v=='randompick')return(r,k)=>a[Math.floor(rnd(k,sd)*a.length)](r,k);if(t.v=='randomnormal')return(r,k)=>+(a[0]?a[0](r,k):0)+(a[1]?a[1](r,k):1)*Math.sqrt(-2*Math.log(1-rnd(k,sd)))*Math.cos(2*Math.PI*rnd(k,sd+99));
   if(t.v=='prev')return(r,k)=>k?a[0](R[k-1],k-1):a[1]?a[1](r,k):0;if(t.v=='next')return(r,k)=>k<R.length-1?a[0](R[k+1],k+1):a[1]?a[1](r,k):0;if(t.v=='first')return()=>R.length?a[0](R[0],0):null;if(t.v=='last')return()=>R.length?a[0](R.at(-1),R.length-1):null;
   if(t.v=='rank'||t.v=='uniquerank')return(r,k)=>{m0||=nums(a[0]);const x=m0[k];if(!ok(x))return null;let b=0,e=0,u=0;m0.forEach((y,j)=>{if(!ok(y))return;if(y<x)b++;else if(y==x){e++;if(j<k)u++}});return t.v=='rank'?b+(e+1)/2:b+u+1};
   if(t.v=='runlength')return(r,k)=>{if(!m0){m0=[];let q,n=0;nums(a[0]).forEach((x,j)=>{n=j&&String(x)==String(q)?n+1:1;q=x;m0[j]=n})}return m0[k]};if(t.v=='zscore')return(r,k)=>{if(!m0){const v=nums(a[0]).filter(ok);m0=[S.mean(v),S.sd(v)]}const x=a[0](r,k);return ok(x)&&m0[1]?(x-m0[0])/m0[1]:null};
   if(t.v=='uniquevalues')return()=>m0??=new Set(nums(a[0]).filter(ok).map(String)).size;if(t.v=='proportion')return()=>{if(m0===undefined){const v=nums(a[0]).filter(x=>x!==null);m0=v.length?v.filter(Boolean).length/v.length:null}return m0};if(t.v=='percentile')return(r,k)=>{m0||=nums(a[1]).filter(ok);return m0.length?pctl(m0,a[0](r,k)):null};
   if(t.v in TWO)return()=>{if(m0===undefined){const v=R.map((r,k)=>[a[0](r,k),a[1](r,k)]).filter(q=>ok(q[0])&&ok(q[1]));m0=v.length>1?TWO[t.v](v):null}return m0};if(t.v in TXT)return(r,k)=>TXT[t.v](...a.map(f=>f(r,k)));
   if((t.v=='min'||t.v=='max')&&a.length==1)return()=>{if(m0===undefined){const v=nums(a[0]).filter(ok);m0=v.length?Math[t.v](...v):null}return m0};if(t.v=='if'){if(a.length!=3)throw Error('if needs three parts: if(test, yes, no)');return(r,k)=>{const q=a[0](r,k);return q===null?null:q?a[1](r,k):a[2](r,k)}}
   if(t.v in AGG){let m;return()=>{if(m===undefined){const v=c.rows.map((r,k)=>a[0]?a[0](r,k):1).filter(x=>ok(x)&&(t.v=='count'?x!==false:!isNaN(x)));m=v.length||t.v=='count'?AGG[t.v](v):null}return m}}
   if(t.v in FN)return(r,k)=>{const v=a.map(f=>f(r,k));return v.some(x=>!ok(x)||isNaN(x))?null:FN[t.v](...v.map(Number))};throw Error(`“${t.raw}” is not a function here`)}
  throw Error(`“${t.v}” is in an odd place`)};
 const f=or();if(p<T.length)throw Error('something is left over at the end');return f}
function recalc(){for(const c of Object.values(doc.colls)){const F=c.attrs.filter(a=>a.f);for(let q=0;q<Math.min(3,F.length);q++)for(const a of F){let f;try{f=compile(a.f,c,a.id);a.err=''}catch(e){a.err=e.message}
  const v=c.rows.map((r,k)=>{let x=f?f(r,k):null;if(typeof x=='boolean')x=x?'true':'false';return x===undefined||typeof x=='number'&&!isFinite(x)?null:typeof x=='number'?+x.toPrecision(12):x});a.type=v.some(x=>x!==null)&&v.every(x=>x===null||typeof x=='number')?'num':'cat';c.rows.forEach((r,k)=>r[a.id]=v[k])}}}

// ---- a statistic that can be measured again and again (for the history) ----
const test=(r,w)=>{const v=r[w.a];if(!ok(v))return false;return w.eq!==undefined?String(v)==w.eq:w.in?w.in.includes(String(v)):w.not?!w.not.includes(String(v)):w.lo!==undefined?v>=w.lo&&(w.inc?v<=w.hi:v<w.hi):w.lt!==undefined?v<w.lt:w.gt!==undefined?v>w.gt:true};
function measure(c,q){if(!canAll(statParts(q)))return null;const f=w=>c.rows.filter(r=>w.every(t=>test(r,t))),v=w=>f(w).map(r=>r[q.a]);
 if(q.fn=='n')return f(q.w).length;if(q.fn=='pct'){const d=f(q.d).length;return d?100*f(q.w).length/d:null}
 if(q.fn=='diff'){const a=v(q.w),b=v(q.d);const f=S[q.m||'mean'];return a.length&&b.length?f(b)-f(a):null}if(q.fn=='slope'||q.fn=='r'){const p=c.rows.filter(r=>ok(r[q.a])&&ok(r[q.b])).map(r=>[r[q.a],r[q.b]]);return p.length>1?S.fit(p)[q.fn=='r'?'r':'m']:null}
 const x=v(q.w);return x.length?S[q.fn](x):null}

// ---- color ----
const HUE=[['#257de0','#338ced'],['#f47230','#e76624'],['#00b894','#00a888'],['#f2a600','#d28e05'],['#ee7fac','#e24d8b'],['#008a17','#0aac23'],['#6a4ce2','#9887ef'],['#ec4647','#eb6263']];
let K={};function theme(){const m=v=>{const e=el('i');e.style.color=`var(${v})`;document.body.append(e);const c=getComputedStyle(e).color;e.remove();return c},bg=m('--bg');K={bg,ink:m('--ink'),mute:m('--mute'),line:m('--line'),soft:m('--soft'),grid:m('--grid'),shade:m('--shade'),rim:m('--rim'),dark:+(bg.match(/[\d.]+/g)||[255])[0]<128}}
const mixc=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.substr(i,2),16)*(1-t)+parseInt(b.substr(i,2),16)*t).toString(16).padStart(2,'0')).join('');
// Each number attribute has its own hue, light for low and dark for high.
const RAMP=[['#fff','#1f55c4'],['#fff','#b3500c'],['#fff','#00795f'],['#fff','#b0246c'],['#fff','#5232c4'],['#fff','#1f7a1f'],['#fff','#b8860b'],['#fff','#b02a2b']].map(([a,b])=>[a=='#fff'?'#ffffff':a,b]),RDARK=['#8fb8ff','#ffb37a','#6fe0c4','#ff9ccb','#b9a6ff','#8be08b','#f2cc60','#ff9a9a'];
const HUENAME=['blue','orange','teal','pink','violet','green','gold','red'];
const hueOf=(c,id)=>{const a=A(c,id);return a?.hue??Math.max(0,c.attrs.filter(q=>q.type=='num').indexOf(a))%8};
const ramp=(h=0)=>K.dark?['#2a2f36',RDARK[h]]:RAMP[h];
function valueColor(c,id){const g=K.dark?'#7d7d7d':'#a9a9a9';if(!A(c,id))return()=>K.dark?'#5f86b8':'#b5cdec';
 if(isNum(c,id)){const v=col(c,id),lo=Math.min(...v),hi=Math.max(...v),R=ramp(hueOf(c,id));return x=>ok(x)?mixc(R[0],R[1],hi>lo?Math.max(0,Math.min(1,(x-lo)/(hi-lo))):.5):g}
 const sh=A(c,id).hue||0,all=A(c,id).vals,m=new Map((all?[...new Set([...all,...cats(c,id)])].sort(byName):cats(c,id)).map((v,i)=>[v,i<8?HUE[(i+sh)%8][+K.dark]:g]));return x=>ok(x)?m.get(String(x))||g:g}
