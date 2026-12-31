// Dotective plot: every case is an icon that can be separated, ordered and stacked.
const LV=[0,2,3,4,5,6,7,8,'line'],TOP=8;
const newPlot=c=>({kind:'plot',coll:c,x:{a:null,l:0},y:{a:null,l:0},stack:'',ov:null,oh:null,icon:'circle',size:0,seed:1,key:false,lab:null,n:false,pct:'',avg:{},num:true,avl:false,hat:'',hc:{},box:false,sp:{},div:null,refx:[],refy:[],rul:null,met:null,mall:null,con:'',line:null,fit:false,diag:false,filter:'',byCase:false,edges:false,plainIcons:false,bg:null,ink:[],hide:[],va:null});
function fixPlot(o){const d=newPlot(o.coll);for(const k in d)if(o[k]===undefined)o[k]=d[k];for(const k of['refx','refy'])if(!Array.isArray(o[k]))o[k]=o[k]===null?[]:[o[k]];if(o.div&&o.div.a!==undefined)o.div={def:[o.div.a,o.div.b],g:{}};return o}
const maxL=(c,a)=>!A(c,a)?0:isNum(c,a)?TOP:Math.max(1,cats(c,a).length-1);
function niceBins(lo,hi,n,int){for(let e=-6;e<12;e++)for(const m of[1,1.5,2,2.5,3,4,5,6,7,8,9]){const w=m*10**e;if(int&&w%1)continue;const s=Math.floor(lo/w+1e-9)*w;if(s+n*w>hi+w*1e-9)return{lo:+s.toPrecision(12),w}}}
function ticks(lo,hi,k){if(!(hi>lo))return[lo];const raw=(hi-lo)/k,e=10**Math.floor(Math.log10(raw)),w=[1,2,5,10].map(m=>m*e).find(m=>m>=raw*.999),o=[];for(let t=Math.ceil(lo/w-1e-9)*w;t<=hi+w*1e-9;t+=w)o.push(+t.toPrecision(12));return o}
function axisOf(c,s,rows,freeze){const{a,l}=s,rev=!!s.rev;if(!A(c,a)||!l)return{t:'none',n:1,a:null};
 const V=rows.map(r=>r[a]).filter(ok);if(!V.length)return isNum(c,a)&&l>=TOP&&s.lo<s.hi?{t:'line',n:1,a,lo:s.lo,hi:s.hi,d:0,rev}:{t:'none',n:1,a:null};
 if(isNum(c,a)){let lo=Math.min(...V),hi=Math.max(...V);const d=dec(V);
  if(l>=TOP){const p=(hi-lo||Math.abs(hi)||1)*.05;lo=freeze?.[0]??s.lo??lo-p;hi=freeze?.[1]??s.hi??hi+p;if(!(hi>lo))hi=lo+1;return{t:'line',n:1,a,lo,hi,d,rev}}
  let b=s.bw?{lo:s.lo??Math.floor(lo/s.bw+1e-9)*s.bw,w:s.bw}:niceBins(s.lo??lo,s.hi??hi,LV[l],d==0),n=s.bw?Math.max(1,Math.min(60,Math.floor(((s.hi??hi)-b.lo)/b.w+1e-9)+1)):LV[l];
  return{t:'bins',n,a,lo:b.lo,w:b.w,hi:b.lo+n*b.w,d,rev,idx:x=>Math.max(0,Math.min(n-1,Math.floor((x-b.lo)/b.w+1e-9)))}}
 const u=[...new Set(V.map(String))].sort(byName);
 if(s.g){const m=new Map();s.g.forEach((q,i)=>q.v.forEach(v=>m.set(v,i)));const more=u.some(v=>!m.has(v)),lab=s.g.map(q=>q.n);if(more)lab.push('All others');return{t:'cat',n:lab.length,a,labels:lab,g:s.g,all:!more,first:[...m.keys()],rev,idx:x=>m.get(String(x))??s.g.length}}
 const k=Math.min(l,maxL(c,a)),all=k+1>=u.length,lab=all?u:[...u.slice(0,k),'All others'],m=new Map(u.map((v,i)=>[v,all?i:Math.min(i,k)]));return{t:'cat',n:lab.length,a,labels:lab,first:u.slice(0,k),all,u,rev,idx:x=>m.get(String(x))}}
const groupsOf=X=>X.g?structuredClone(X.g).concat(X.all?[]:[{n:'All others',v:[]}]):X.labels.map((n,i)=>({n,v:!X.all&&i==X.n-1?X.u.slice(i):[n]}));
const condOf=(X,i)=>X.t=='none'?[]:X.t=='line'?[{a:X.a}]:X.t=='bins'?[{a:X.a,lo:X.lo+i*X.w,hi:X.lo+(i+1)*X.w}]:[!X.all&&i==X.n-1?{a:X.a,not:X.first}:X.g?{a:X.a,in:X.g[i].v}:{a:X.a,eq:X.labels[i]}];
const nameOf=(X,i)=>{if(X.t=='cat')return X.labels[i];if(X.t!='bins')return'';const a=X.lo+i*X.w,u=10**-X.d,b=a+X.w-u;return b-a<u/2?fmt(a):`${fmt(a,X.d)}–${fmt(b,X.d)}`};
const FONT=(w,s)=>`${w} ${s}px Schibsted,system-ui,sans-serif`;
const still=matchMedia('(prefers-reduced-motion:reduce)');
const pics=new Map();function picOf(src,then){let i=pics.get(src);if(!i){i=new Image();i.onload=then;i.src=src;pics.set(src,i)}return i.complete&&i.naturalWidth?i:null}
// Measures of spread. The heavy part of each bar is as long as its number.
const SPREAD={range:['Range','Range'],iqr:['IQR','Interquartile range (IQR)'],mad:['MAD','Mean absolute deviation (MAD)'],sd:['SD','Standard deviation (SD)']};
const spreadsOn=p=>Object.keys(SPREAD).filter(k=>p.sp?.[k]);
const AVG={mean:['#2f5fd0','#8fb0ff'],median:['#c62828','#ff8a80'],mode:['#a67c00','#e6b93c'],midrange:['#1f8a3b','#6fd089']};

// The cases a view includes: all but the hidden ones and those its filter leaves out
function casesOf(c,p){const hid=new Set(p.hide);let F=null,err='';if(p.filter)try{F=compile(p.filter,c)}catch(e){err=e.message}return{live:c.rows.map((_,k)=>k).filter(k=>!hid.has(k)&&(!F||F(c.rows[k],k))),err}}
function layout(p,W,H,cx,kw,fz={}){const c=C(p.coll),{live,err:ferr}=casesOf(c,p),rows=live.map(k=>c.rows[k]);
 const X=axisOf(c,p.x,rows,fz.x),Y=axisOf(c,p.y,rows,fz.y),both=X.t=='line'&&Y.t=='line';let icon=p.icon;
 const va=isNum(c,p.va)?p.va:isNum(c,c.act)?c.act:c.attrs.find(a=>a.type=='num')?.id;
 if(/^(bar|vc)/.test(icon)&&!va||icon=='barv'&&Y.t=='line'||icon=='barh'&&X.t=='line')icon='circle';if(icon=='pie'&&(X.t=='line'||Y.t=='line'))icon='circle';
 const bar=icon=='barv'||icon=='barh';cx.font=FONT(400,13);
 const ml=(Y.t=='none'?14:Y.t=='cat'?Math.min(W*.24,120,Math.max(...Y.labels.map(t=>cx.measureText(t).width),18)+38):Y.t=='bins'&&!p.edges?Math.max(...Array.from({length:Y.n},(_,i)=>cx.measureText(nameOf(Y,i)).width))+38:66)+(icon=='barv'?40:0);
 const P={l:ml,t:20,r:W-18-kw,b:H-(X.t=='none'?26:46)-(X.t=='line'||X.t=='bins'||Y.t=='line'||Y.t=='bins'?6:0)-(icon=='barh'?18:0)};P.w=Math.max(40,P.r-P.l);P.h=Math.max(30,P.b-P.t);P.r=P.l+P.w;P.b=P.t+P.h;
 const cw=P.w/X.n,ch=P.h/Y.n,fr=(Q,v)=>{const f=(v-Q.lo)/(Q.hi-Q.lo);return Q.rev?1-f:f},px=v=>P.l+fr(X,v)*P.w,py=v=>P.b-fr(Y,v)*P.h,real=Q=>Q.t=='line'||Q.t=='bins',un=(Q,f)=>Q.lo+(Q.rev?1-f:f)*(Q.hi-Q.lo);
 const ux=x=>un(X,(Math.max(P.l,Math.min(P.r,x))-P.l)/P.w),uy=y=>un(Y,(P.b-Math.max(P.t,Math.min(P.b,y)))/P.h);
 const cl=i=>P.l+(X.rev?X.n-1-i:i)*cw,ct=j=>(Y.t=='cat')!=!!Y.rev?P.t+j*ch:P.b-(j+1)*ch;
 const colAt=x=>{const i=Math.max(0,Math.min(X.n-1,Math.floor((x-P.l)/cw)));return X.rev?X.n-1-i:i},rowAt=y=>{const j=Math.max(0,Math.min(Y.n-1,Math.floor((y-P.t)/ch)));return(Y.t=='cat')!=!!Y.rev?j:Y.n-1-j};
 const prim=both||bar||icon=='pie'?null:real(X)&&Y.t!='line'?'x':real(Y)&&X.t!='line'?'y':null;
 const av=p.avg.mean||p.avg.median||p.avg.mode||p.avg.midrange,cnt=p.n||p.pct,hats=(p.hat?24:0)+(p.box?20:0)+spreadsOn(p).length*30+(spreadsOn(p).length&&prim=='y'&&av&&p.num?44:0),low=prim&&av?(prim=='x'?(p.num?28:14):16):0;
 const hdr=(cnt||(p.div&&prim)?19:3)+(prim=='x'?hats:0);
 const cells=[];for(let j=0;j<Y.n;j++)for(let i=0;i<X.n;i++)cells.push({i,j,l:cl(i),t:ct(j),ids:[]});
 let miss=0,off=0;const has=(Q,r)=>Q.t=='none'||ok(r[Q.a]),out=(Q,r)=>(Q.t=='line'||Q.t=='bins')&&(r[Q.a]<Q.lo-1e-9||r[Q.a]>Q.hi+1e-9);
 for(const k of live){const r=c.rows[k];if(!has(X,r)||!has(Y,r)){miss++;continue}if(out(X,r)||out(Y,r)){off++;continue}cells[(Y.idx?Y.idx(r[Y.a]):0)*X.n+(X.idx?X.idx(r[X.a]):0)].ids.push(k)}
 const N=live.length-miss-off,nmax=Math.max(1,...cells.map(q=>q.ids.length)),pos=Array(c.rows.length).fill(null);
 const sorter=o=>{if(!o||!A(c,o.a))return null;const m=isNum(c,o.a)?null:new Map(cats(c,o.a).map((v,i)=>[v,i])),s=o.d?-1:1,key=k=>{const v=c.rows[k][o.a];return ok(v)?s*(m?m.get(String(v)):v):1e99};return(a,b)=>key(a)-key(b)||a-b};
 const sv=sorter(p.ov),sh=sorter(p.oh),pile=p.stack=='h'?sh||sv:sv||sh,shuffle=p.byCase?(a,b)=>a-b:(a,b)=>rnd(a,p.seed+3)-rnd(b,p.seed+3);
 const auto=Math.max(5,Math.min(20,Math.sqrt(P.w*P.h/Math.max(N,1))*.42)),size=p.size||auto;let d=size,snap=0,val=null;
 const boxOf=q=>{const pad=X.t=='cat'||Y.t=='cat'?Math.min(12,cw*.06):2;return{l:q.l+pad+(prim=='y'?low+hats:0),r:q.l+cw-pad,t:q.t+hdr,b:q.t+ch-3-(prim=='x'?low:0)}};
 if(icon=='pie'){const R=Math.max(4,Math.min(cw,ch-hdr)/2-6);for(const q of cells){const n=q.ids.length;q.ids.sort(pile||sorter(c.act?{a:c.act}:null)||((a,b)=>a-b));const r=R*Math.sqrt(n/nmax);q.ids.forEach((k,i)=>pos[k]={pie:1,x:q.l+cw/2,y:q.t+hdr+(ch-hdr)/2,r,a:i/n*2*Math.PI-Math.PI/2,b:(i+1)/n*2*Math.PI-Math.PI/2,n,w:r,h:r})}}
 else if(bar){const V=icon=='barv',v=live.map(k=>c.rows[k][va]).filter(ok),A2=V?X:Y,sum=p.stack==(V?'v':'h')&&A2.t!='line'&&!v.some(x=>x<0);let lo=Math.min(0,...v),hi=Math.max(0,...v)||1;if(sum)hi=Math.max(1e-9,...cells.map(q=>S.sum(q.ids.map(k=>c.rows[k][va]).filter(ok))));
  val={a:va,lo,hi,sum,of:(q,x)=>{const B=boxOf(q);return V?B.b-(x-lo)/(hi-lo)*(B.b-B.t):B.l+(x-lo)/(hi-lo)*(B.r-B.l)}};
  for(const q of cells){const B=boxOf(q),L=V?B.r-B.l:B.b-B.t,w=A2.t=='line'?Math.max(2,Math.min(10,size/2)):Math.min(L/nmax,40);q.ids.sort((V?sh||sv:sv||sh)||((a,b)=>a-b));let at=0;q.ids.forEach((k,i)=>{const x=c.rows[k][va];if(!ok(x))return;const e=val.of(q,at+x),z=val.of(q,at);if(sum)at+=x;const th=Math.min(L,70),m=sum?(V?(B.l+B.r)/2:(B.t+B.b)/2):A2.t=='line'?(V?px(c.rows[k][X.a]):py(c.rows[k][Y.a])):(V?B.l:B.t)+w*(i+.5),g=sum?th:w*.92;
   pos[k]=V?{x:m,y:(e+z)/2,w:g,h:Math.max(1,Math.abs(e-z)),sq:1}:{x:(e+z)/2,y:m,w:Math.max(1,Math.abs(e-z)),h:g,sq:1}})}}
 else{const horiz=p.stack=='h'||(!p.stack&&icon=='fuse'&&X.t=='none'&&Y.t!='none'),Q=horiz?Y:X,O=horiz?X:Y,piles=(p.stack||icon=='fuse')&&O.t!='line'&&!both,sq=icon=='square'||icon=='fuse';
  if(!piles){const h=d/2+1,rank=s=>{const m=new Map();if(s)for(const q of cells)[...q.ids].sort(s).forEach((k,i)=>m.set(k,(i+.5)/q.ids.length));return m},rv=rank(sv),rh=rank(sh);
   for(const q of cells){const B=boxOf(q);for(const k of q.ids){const r=c.rows[k],u=rh.get(k)??rnd(k,p.seed),v=rv.has(k)?1-rv.get(k):rnd(k,p.seed+7);pos[k]={x:X.t=='line'?px(r[X.a]):B.l+h+u*Math.max(0,B.r-B.l-2*h),y:Y.t=='line'?py(r[Y.a]):B.t+h+v*Math.max(0,B.b-B.t-2*h),w:d,h:d,sq}}}}
  else{const B0=boxOf(cells[0]),along=Math.max(4,horiz?B0.b-B0.t:B0.r-B0.l),up=Math.max(4,horiz?B0.r-B0.l:B0.b-B0.t);for(const q of cells)q.ids.sort(pile||shuffle);
   if(Q.t=='line'){const res=10**-Q.d,ppu=Math.abs(horiz?py(1)-py(0):px(1)-px(0)),fixed=!!p.size;let g,tall=1;
    // The step the data themselves use, such as whole or half inches.
    let own=0;for(const q of cells)for(const k of q.ids){let a=Math.round((c.rows[k][Q.a]-Q.lo)/res),b=own;while(a>0){[a,b]=[b%a,a]}own=b}const st=(own||1)*res;
    for(d=fixed?size:Math.min(24,auto*1.25);;d-=.5){const s=Math.max(1,Math.ceil(d*.92/(st*ppu)-1e-6)),wide=s*st;g=cells.map(q=>{const m=new Map();for(const k of q.ids){const b=Math.floor((c.rows[k][Q.a]-Q.lo)/wide+1e-9);m.has(b)||m.set(b,[]);m.get(b).push(k)}return m});snap=s>1?wide:0;tall=Math.max(1,...g.flatMap(m=>[...m.values()].map(v=>v.length)));if(fixed||tall*d<=up||d<=6)break}
    const gap=Math.min(d,(up-d)/Math.max(1,tall-1));cells.forEach((q,z)=>{const B=boxOf(q);for(const[b,ids]of g[z])ids.forEach((k,n)=>{const v=snap?Q.lo+(b+.5)*snap-st/2:c.rows[k][Q.a];pos[k]=horiz?{x:B.l+d/2+gap*n,y:py(v),w:d,h:d,sq,n}:{x:px(v),y:B.b-d/2-gap*n,w:d,h:d,sq,n}})})}
   else if(icon=='fuse'){const t=Math.min(40,up/nmax);d=t;cells.forEach(q=>{const B=boxOf(q);q.ids.forEach((k,n)=>pos[k]=horiz?{x:B.l+t*(n+.5),y:(B.t+B.b)/2,w:t,h:B.b-B.t,sq,n}:{x:(B.l+B.r)/2,y:B.b-t*(n+.5),w:B.r-B.l,h:t,sq,n})})}
   else{let m=1,rn=1;const col1=nmax*Math.max(6,size*.8)<=up;for(d=p.size?size:Math.min(24,auto*1.25);;d-=.5){m=col1?1:Math.max(1,Math.floor(along/d));rn=Math.ceil(nmax/m);if(p.size||rn*d<=up||d<=3)break}
    const u=Math.min(m,nmax),gap=Math.min(d,(up-d)/Math.max(1,rn-1));cells.forEach(q=>{const B=boxOf(q),o=(along-u*d)/2;q.ids.forEach((k,n)=>{const a=n%m,b=n/m|0;pos[k]=horiz?{x:B.l+d/2+gap*b,y:B.t+o+d*(a+.5),w:d,h:d,sq,n:b}:{x:B.l+o+d*(a+.5),y:B.b-d/2-gap*b,w:d,h:d,sq,n:b}})})}}
  if(icon=='vcircle'){const v=live.map(k=>Math.abs(c.rows[k][va])).filter(x=>x>0),M=Math.max(...v,1e-9),big=p.size||Math.min(32,auto*1.6);pos.forEach((q,k)=>{if(q)q.w=q.h=Math.max(2,big*Math.sqrt(Math.abs(c.rows[k][va]||0)/M))})}}
 return{c,X,Y,P,cw,ch,px,py,ux,uy,colAt,rowAt,cl,ct,cells,pos,d,snap,miss,off,N,both,prim,hdr,low,icon,val,live,cnt,av,boxOf,ferr,shown:live.length}}

const dvOf=(o,g)=>o.div.g[g]||o.div.def;
// Every statistic now showing, in a form the history can measure again.
function statsOf(p,L){p=eff(p);const{X,Y,c,cells,prim}=L,o=[];
 for(const q of cells){const w=[...condOf(X,q.i),...condOf(Y,q.j)],where=[nameOf(X,q.i),nameOf(Y,q.j)].filter(Boolean).join(', ');if(p.n)o.push({fn:'n',w,t:'count'+(where?' '+where:'')});if(p.pct){const d=p.pct=='row'?[...condOf(Y,q.j),...(X.a?[{a:X.a}]:[])]:p.pct=='col'?[...condOf(X,q.i),...(Y.a?[{a:Y.a}]:[])]:[X,Y].filter(z=>z.a).map(z=>({a:z.a}));o.push({fn:'pct',w,d,t:'percent'+(where?' '+where:'')})}}
 if(prim){const h=prim=='x',Q=h?X:Y,O=h?Y:X,v=A(c,Q.a).name;
  for(let g=0;g<O.n;g++){const w=[{a:Q.a},...condOf(O,g)],nm=nameOf(O,g),e=nm?', '+nm:'';for(const k of['mean','median','midrange'])if(p.avg[k]&&averageNumber(k))o.push({fn:k,a:Q.a,w,t:`${k} of ${v}${e}`});
   if(p.div){const[a,b]=dvOf(p,nm);for(const[t,z]of[['below',{a:Q.a,lt:a}],['inside',{a:Q.a,lo:a,hi:b,inc:1}],['above',{a:Q.a,gt:b}]]){const zw=[z,...condOf(O,g)];if((p.n||!p.pct)&&can('n'))o.push({fn:'n',w:zw,t:`count ${t} divider${e}`});if(p.pct)o.push({fn:'pct',w:zw,d:w,t:`percent ${t} divider${e}`})}}}
  if(O.n==2)for(const k of['mean','median'])if(p.avg[k]&&averageNumber(k))o.push({fn:'diff',m:k,a:Q.a,w:[{a:Q.a},...condOf(O,0)],d:[{a:Q.a},...condOf(O,1)],t:`difference in ${k}s (${nameOf(O,1)} − ${nameOf(O,0)})`})}
 if(L.both&&p.fit)o.push({fn:'slope',a:X.a,b:Y.a,t:'slope of best fit'});if(L.both&&p.fit&&can('r'))o.push({fn:'r',a:X.a,b:Y.a,t:'r'});return o}

const TOOL_ART={arrow:['Choose','<path class="f" d="M6 3v16l4-4 3 6 2.5-1.2L12.700 14H18z"/>'],many:['Several: click dots to add or remove them','<path class="f" d="M3 3v13l3.300-3.300 2.400 5 2.200-1-2.400-4.700H13z"/><path d="M18 13v8M14 17h8"/>'],val:['Drag a value','<path d="M20 12H5m0 0 5-5m-5 5 5 5"/><circle class="f" cx="19" cy="12" r="3"/>'],add:['Add a case','<circle cx="11" cy="13" r="7"/><path d="M11 9.500v7M7.500 13h7M19 3v6M16 6h6"/>'],pen:['Draw','<path d="m4 20 1-5L16 4l4 4L9 19z"/>'],erase:['Erase a drawing','<path d="m8 19-5-5L14 4l7 7-8 8zM8 9l7 7"/>'],brush:['Brush: sweep to highlight','<path d="M12 3v8M7 11h10v4H7zM8 15v6M12 15v6M16 15v6"/>']};
function plotView(o,body){fixPlot(o);const raw=o;// what the student made; eff(raw) is what this desk may show
 const key=el('div',{className:'key'}),stage=el('div',{className:'stage'}),cv=el('canvas',{tabIndex:0,role:'img'}),tip=el('div',{className:'tip',hidden:true}),calc=el('div',{className:'calc'}),foot=el('div',{className:'foot'});const sw={x:axisSwitch(o,'x'),y:axisSwitch(o,'y')};stage.append(cv,key,tip,sw.x,sw.y);body.append(stage,calc,foot);
 const cx=cv.getContext('2d');let W=0,H=0,L=null,cur=[],anim=0,ghost=null,grips=[],g=null,drop=null,mn=Infinity,mt=0,fz={},moved='',gf=new Map(),gm=new Map(),gu=1;
 // markers glide from where they last were to where they belong now
 const glide=(k,t)=>{const a=gf.get(k),v=a===undefined||gu>=1?t:a+(t-a)*gu;gm.set(k,v);return v};const V={tool:'arrow'};
 const text=(t,x,y,q={})=>{cx.font=FONT(q.b?700:400,q.s||13);cx.fillStyle=q.c||K.ink;cx.textAlign=q.a||'left';cx.textBaseline=q.v||'alphabetic';if(q.halo){cx.strokeStyle=K.bg;cx.lineWidth=4;cx.lineJoin='round';cx.strokeText(t,x,y,q.w)}cx.fillText(t,x,y,q.w)};
 const ln=(x,y,u,v,c,w=1,ds=[])=>{cx.beginPath();cx.setLineDash(ds);cx.moveTo(x,y);cx.lineTo(u,v);cx.strokeStyle=c;cx.lineWidth=w;cx.stroke();cx.setLineDash([])};
 const cut=(t,w)=>{cx.font=FONT(400,13);if(cx.measureText(t).width<=w)return t;while(t.length>1&&cx.measureText(t+'…').width>w)t=t.slice(0,-1);return t+'…'};
 const knob=(x,y,col,drag,r=4)=>{cx.fillStyle=col;cx.fillRect(x-r,y-r,2*r,2*r);grips.push({x,y,drag})},edge=(v,at,a,b,drag)=>grips.push({v,at,a,b,drag});
 const pairs=()=>L.live.filter(k=>L.pos[k]).map(k=>[L.c.rows[k][L.X.a],L.c.rows[k][L.Y.a]]),mine=()=>{const{p,q}=o.line,m=(q[1]-p[1])/(q[0]-p[0]);return{m,b:p[1]-m*p[0]}};
 const lineFor=r=>!measureOK(r)&&r!='fit'?null:r=='mine'?o.line&&mine():r=='diag'?{m:1,b:0}:r=='fit'&&can('fit')?(p=>p.length>1?S.fit(p):null)(pairs()):null;
 const DRK=()=>K.dark?1:0;
 // the distances that Measure all adds up
 function diffs(){const o=eff(raw),M=o.mall,{c,X,Y,prim,both,cells,pos,px,py}=L;if(!M)return[];
  if(both){const f=lineFor(M.ref);if(!f||!isFinite(f.m))return[];return[{n:'',it:L.live.filter(k=>pos[k]).map(k=>{const x=c.rows[k][X.a],y=c.rows[k][Y.a],e=f.m*x+f.b;return{k,d:y-e,s:[px(x),py(y),px(x),py(e)]}})}]}
  if(!prim||!/mean|median|midrange/.test(M.ref))return[];const h=prim=='x',Q=h?X:Y,O=h?Y:X;return Array.from({length:O.n},(_,g)=>{const ids=cells.filter(q=>(h?q.j:q.i)==g).flatMap(q=>q.ids);if(!ids.length)return null;const e=S[M.ref](ids.map(k=>c.rows[k][Q.a]));return{n:nameOf(O,g),e,it:ids.sort((a,b)=>a-b).map(k=>({k,d:c.rows[k][Q.a]-e,s:h?[pos[k].x,pos[k].y,px(e),pos[k].y]:[pos[k].x,pos[k].y,pos[k].x,py(e)]}))}}).filter(Boolean)}
 V.saveDiffs=()=>{if(!diffs().length)return;const q={id:uid('a'),name:o.mall.abs?'Distance':'Difference',type:'num',src:o.mall.ref};L.c.attrs.push(q);for(const d of diffs())for(const i of d.it)L.c.rows[i.k][q.id]=+(o.mall.abs?Math.abs(i.d):i.d).toPrecision(8);L.c.act=q.id};
 V.measure=()=>{clearInterval(mt);const n=L.N;mn=0;if(still.matches)mn=Infinity;else mt=setInterval(()=>{mn+=Math.max(1,n/50);if(mn>=n){mn=Infinity;clearInterval(mt)}draw();info()},45);draw();info()};
 // color meter
 const metOK=()=>eff(o).met&&(L.prim||L.both),metH=()=>L.both||L.prim=='x',metA=()=>isNum(L.c,L.c.act)?L.c.act:L.both?L.Y.a:null;
 const metVals=(at,w,a)=>{const Q=metH()?L.X:L.Y;return L.live.filter(k=>L.pos[k]&&Math.abs(L.c.rows[k][Q.a]-at)<=w/2&&ok(L.c.rows[k][a])).map(k=>L.c.rows[k][a])},metF=()=>S[o.met.f||'mean'];
 V.snap=()=>act(()=>{const m=o.met,v=metVals(m.c,m.w,metA());if(v.length)(m.snaps||=[]).push([m.c,m.w,metF()(v)]);m.c+=m.w});
 function draw(){const o=eff(raw);if(!L||!W||cur.length!=L.c.rows.length||L.c!=C(o.coll))return;const{c,X,Y,P,cw,ch,px,py,cells,prim,both,cl,ct}=L,dk=DRK();grips=[];cx.clearRect(0,0,W,H);
  if(o.bg){const i=picOf(o.bg,draw);if(i){cx.globalAlpha=.85;cx.drawImage(i,P.l,P.t,P.w,P.h);cx.globalAlpha=1}}
  const dv=prim&&o.div,h=prim!='y',Q=h?X:Y,O=h?Y:X,pp=h?px:py,GN=prim?Array.from({length:O.n},(_,i)=>i):[],lo=i=>h?ct(i):cl(i),span=h?ch:cw;
  if(dv){cx.fillStyle=K.shade;for(const i of GN){const[a,b]=dvOf(o,nameOf(O,i)),u=Math.min(pp(a),pp(b)),w=Math.abs(pp(a)-pp(b));h?cx.fillRect(u,lo(i),w,span):cx.fillRect(lo(i),u,span,w)}}
  if(metOK()){const m=o.met,H1=metH(),z=H1?px:py,a=metA(),col=a&&valueColor(c,a),bandf=(at,w,fill)=>{const u=z(at-w/2),v=z(at+w/2);cx.fillStyle=fill;H1?cx.fillRect(Math.min(u,v),P.t,Math.abs(v-u),P.h):cx.fillRect(P.l,Math.min(u,v),P.w,Math.abs(v-u))};cx.globalAlpha=.55;for(const[at,w,e]of m.snaps||[])if(col)bandf(at,w,col(e));cx.globalAlpha=1;if(can('avgnum'))for(const[at,w,e]of m.snaps||[])text(sig(e),H1?z(at):P.r-6,H1?P.t+14:z(at),{a:H1?'center':'right',halo:1});
   if(!m.off){const v=a?metVals(m.c,m.w,a):[],e=v.length?metF()(v):null;cx.globalAlpha=.6;bandf(m.c,m.w,e===null?K.soft:col(e));cx.globalAlpha=1}}
  for(let i=1;i<X.n;i++)ln(P.l+i*cw,P.t,P.l+i*cw,P.b,K.grid);for(let j=1;j<Y.n;j++)ln(P.l,P.t+j*ch,P.r,P.t+j*ch,K.grid);
  if(X.t!='none')ln(P.l,P.b,P.r,P.b,K.ink,1.500);if(Y.t=='line'||Y.t=='bins')ln(P.l,P.t,P.l,P.b,K.ink,1.500);
  const by=k=>o[k]&&A(c,o[k].a)?', ordered by '+A(c,o[k].a).name:'';
  if(X.t=='none')text(o.oh?A(c,o.oh.a)?.name+' order':'Drop an attribute here',(P.l+P.r)/2,H-8,{a:'center',c:K.mute});else{{const real=Q=>Q.t=='line'||Q.t=='bins',side=tight(X,Y,W)?118:200,m=(P.l+P.r)/2,room=2*Math.min(real(X)?W-side-m:W-m,real(Y)?m-side:m);text(cut(ttl(A(c,X.a))+by('oh'),Math.max(60,room*.93)),m,H-(real(X)||real(Y)?10:7),{a:'center',b:1})};
   const box=(t,x)=>{cx.font=FONT(400,13);const w=cx.measureText(t).width+8;cx.strokeStyle=K.grid;cx.lineWidth=1;cx.strokeRect(x-w/2,P.b+6,w,17);text(t,x,P.b+19,{a:'center'})};
   if(X.t=='cat')X.labels.forEach((t,i)=>text(cut(t,cw-6),cl(i)+cw/2,P.b+18,{a:'center'}));
   else if(X.t=='bins'&&!o.edges){cx.font=FONT(400,13);const w=Math.max(...Array.from({length:X.n},(_,i)=>cx.measureText(nameOf(X,i)).width))+8,sk=Math.ceil(w/cw);for(let i=0;i<X.n;i++)if(i%sk==0)(i==0||i==X.n-1?box:(t,x)=>text(t,x,P.b+19,{a:'center'}))(nameOf(X,i),cl(i)+cw/2)}
   else{const T=X.t=='line'?ticks(X.lo,X.hi,Math.min(14,P.w/58)):Array.from({length:X.n+1},(_,i)=>X.lo+i*X.w),sk=X.t=='bins'?Math.ceil(44/cw):1;T.forEach((t,i)=>{if(i%sk)return;ln(px(t),P.b,px(t),P.b+5,K.ink);i==0||i==T.length-1?box(fmt(t),px(t)):text(fmt(t),px(t),P.b+19,{a:'center'})})}}
  if(Y.t!='none'){cx.save();cx.translate(15,(P.t+P.b)/2);cx.rotate(-Math.PI/2);text(cut(ttl(A(c,Y.a))+by('ov'),P.h+30),0,0,{a:'center',b:1});cx.restore();const e=L.icon=='barv'?40:0;
   if(Y.t=='cat')Y.labels.forEach((t,j)=>text(cut(t,P.l-32-e),P.l-8-e,ct(j)+ch/2,{a:'right',v:'middle'}));else if(Y.t=='bins'&&!o.edges){for(let j=0;j<Y.n;j++)if(ch>13||j%2==0)text(nameOf(Y,j),P.l-8,ct(j)+ch/2,{a:'right',v:'middle'})}
   else{const T=Y.t=='line'?ticks(Y.lo,Y.hi,Math.max(2,P.h/34)):Array.from({length:Y.n+1},(_,i)=>Y.lo+i*Y.w);T.forEach(t=>{ln(P.l-5,py(t),P.l,py(t),K.ink);text(fmt(t),P.l-9,py(t),{a:'right',v:'middle'})})}}
  if(L.val){const v=L.val,V1=L.icon=='barv',bt=Math.max(...cells.map(q=>q.t));for(const q of cells)if(V1?q.l<=P.l+1:q.t==bt)ticks(v.lo,v.hi,V1?Math.max(2,ch/36):Math.max(2,cw/70)).forEach(t=>V1?(ln(P.l-4,v.of(q,t),P.l,v.of(q,t),K.ink),text(fmt(t),P.l-7,v.of(q,t),{a:'right',v:'middle'})):(ln(v.of(q,t),P.b,v.of(q,t),P.b+4,K.ink),text(fmt(t),v.of(q,t),P.b+16+(X.t=='none'?0:16),{a:'center'})))}
  // row baselines, distances and connecting lines go under the icons
  if(prim=='x'&&L.low)for(const i of GN)ln(P.l,lo(i)+ch-L.low,P.r,lo(i)+ch-L.low,K.ink,1);
  if(o.mall){const n0=[...diffs()];let i=0;cx.globalAlpha=.8;for(const d of n0)for(const q of d.it){if(i++>=mn)break;ln(...q.s,q.d>=0?'#7b2fbe':'#c26a00',1.500)}cx.globalAlpha=1}
  if(o.con&&cur.length){const path=(ids,col=K.ink)=>{cx.beginPath();ids.forEach((q,i)=>i?cx.lineTo(q.x,q.y):cx.moveTo(q.x,q.y));cx.strokeStyle=col;cx.lineWidth=1.700;cx.stroke()},on=L.live.filter(k=>cur[k]),at=ks=>ks.map(k=>cur[k]);let how=o.con;if(how=='auto')how=o.stack&&!both?'stack':L.av&&prim&&O.n>1?'avg':'attr';const a=A(c,c.act)?c.act:X.a||Y.a;
   if(how=='case')path(at(on));else if(how=='attr'){const a2=X.t=='line'?X.a:a;path(at([...on].filter(k=>ok(c.rows[k][a2])).sort((p,q)=>isNum(c,a2)?c.rows[p][a2]-c.rows[q][a2]:byName(String(c.rows[p][a2]),String(c.rows[q][a2])))))}
   else if(how=='equal'&&a){const m=new Map();for(const k of on){const v=String(c.rows[k][a]??'');m.has(v)||m.set(v,[]);m.get(v).push(k)}const hue=valueColor(c,a);for(const ks of m.values())path(at(ks),A(c,c.act)?hue(c.rows[ks[0]][a]):K.ink)}
   else if(how=='stack'){const H2=o.stack=='h',rowsN=(H2?X:Y).n;for(let z=0;z<rowsN;z++){const m=new Map();for(const q of cells)if((H2?q.i:q.j)==z)for(const k of q.ids){const p=cur[k];if(!p)continue;const b=Math.round(H2?p.y:p.x),t=m.get(b),e=H2?p.x+p.w/2:p.y-p.h/2;if(!t||(H2?e>t.x:e<t.y))m.set(b,H2?{x:e,y:p.y}:{x:p.x,y:e})}path([...m.values()].sort((a,b)=>H2?a.y-b.y:a.x-b.x))}}
   else if(how=='avg'&&prim){for(const k in AVG)if(o.avg[k]&&S[k]){const pt=[];for(const i of GN){const v=cells.filter(q=>(h?q.j:q.i)==i).flatMap(q=>q.ids.map(k=>c.rows[k][Q.a]));if(v.length){const e=pp(S[k](v)),m=lo(i)+span/2;pt.push(h?{x:e,y:m}:{x:m,y:e})}}path(pt,AVG[k][dk])}}}
  // the cases
  const hue=valueColor(c,c.act),S2=picked(c),noA=!A(c,c.act);cx.lineJoin='miter';
  if(o.icon!='none')for(let k=0;k<cur.length;k++){const q=ghost&&ghost.k==k&&!cur[k]?.pie?{...cur[k],x:ghost.x,y:ghost.y}:cur[k];if(!q)continue;const on=S2.has(k);cx.fillStyle=on&&noA?'#ffe14d':hue(c.rows[k]?.[c.act]);cx.beginPath();
   if(q.pie){cx.moveTo(q.x,q.y);cx.arc(q.x,q.y,q.r,q.a,q.b);cx.closePath();cx.fill();cx.strokeStyle=q.r*(q.b-q.a)<4?cx.fillStyle:K.rim;cx.lineWidth=.7;cx.stroke();continue}
   const thin=o.plainIcons||(L.val?.sum?L.N>60:Math.min(q.w,q.h)<5);if(q.sq){const e=thin?-.3:.5;cx.rect(q.x-q.w/2+e/2,q.y-q.h/2+e/2,Math.max(.6,q.w-e),Math.max(.6,q.h-e))}else cx.arc(q.x,q.y,Math.max(.8,q.w/2-.5),0,7);cx.fill();if(!thin){cx.strokeStyle=K.rim;cx.lineWidth=q.sq?.8:1;cx.stroke()}}
  if(!ghost)for(const k of S2){const q=cur[k];if(!q||o.icon=='none')continue;cx.beginPath();if(q.pie){cx.moveTo(q.x,q.y);cx.arc(q.x,q.y,q.r+2,q.a,q.b);cx.closePath()}else if(q.sq)cx.rect(q.x-q.w/2,q.y-q.h/2,q.w,q.h);else cx.arc(q.x,q.y,q.w/2+.5,0,7);cx.strokeStyle=K.ink;cx.lineWidth=2.500;cx.stroke()}
  // the rest of the whole, when a table or bars made the choice
  if(!ghost&&o.icon!='none'){const w=wholeIds(c);if(w)for(const k of w){const q=cur[k];if(!q||S2.has(k))continue;cx.beginPath();if(q.pie){cx.moveTo(q.x,q.y);cx.arc(q.x,q.y,q.r+1,q.a,q.b);cx.closePath()}else if(q.sq)cx.rect(q.x-q.w/2,q.y-q.h/2,q.w,q.h);else cx.arc(q.x,q.y,q.w/2+1.500,0,7);cx.strokeStyle=K.ink;cx.lineWidth=2;cx.setLineDash([3,3]);cx.stroke();cx.setLineDash([])}}
  if(A(c,o.lab)&&cur.length<=600)cur.forEach((q,k)=>{if(q&&!q.pie)text(show(c.rows[k]?.[o.lab]),q.x+q.w/2+3,q.y,{v:'middle',halo:1})});
  // counts and percents
  if(L.cnt&&!dv){const rn=[],cn=[];for(const q of cells){rn[q.j]=(rn[q.j]||0)+q.ids.length;cn[q.i]=(cn[q.i]||0)+q.ids.length}for(const q of cells){const n=q.ids.length,den=o.pct=='row'?rn[q.j]:o.pct=='col'?cn[q.i]:L.N,t=[o.n?n:'',o.pct?(den?fmt(100*n/den,0)+'%':'–'):''].filter(x=>x!=='');text(t.join(o.n&&o.pct?' (':'')+(o.n&&o.pct?')':''),q.l+cw-6,q.t+14,{a:'right',halo:1,w:cw-8})}}
  const marks=[];
  if(L.val&&!L.val.sum)for(const q of cells){const w=q.ids.map(k=>c.rows[k][L.val.a]).filter(ok);if(w.length)for(const k of['mean','median'])if(o.avg[k]){const v=S[k](w),e=L.val.of(q,v),co=AVG[k][dk];L.icon=='barv'?ln(q.l+1,e,q.l+cw-1,e,co,2):ln(e,q.t+1,e,q.t+ch-1,co,2);if(o.num)L.icon=='barv'?text(`${k} ${sig(v)}`,q.l+cw-5,e-5,{a:'right',b:1,halo:1}):text(`${k} ${sig(v)}`,e+4,q.t+14,{b:1,halo:1})}}
  if(prim){const d=Q.d+1;
   for(const z of GN){const nm=nameOf(O,z),v=cells.filter(q=>(h?q.j:q.i)==z).flatMap(q=>q.ids.map(k=>c.rows[k][Q.a]));if(!v.length)continue;const f=S.five(v),a0=lo(z),a1=a0+span;let y=a0+(L.cnt||dv?19:3);
    let tg='';const pg=(v,i)=>glide(nm+tg+i,pp(v)),seg=(a,b,u,w,i=0,j=1)=>h?ln(pg(a,i),u,pg(b,j),u,K.ink,w):ln(u,pg(a,i),u,pg(b,j),K.ink,w),tick=(a,u,v,w,i)=>h?ln(pg(a,i),u,pg(a,i),v,K.ink,w):ln(u,pg(a,i),v,pg(a,i),K.ink,w);
    if(dv){const D=dvOf(o,nm),n=[v.filter(e=>e<D[0]).length,v.filter(e=>e>=D[0]&&e<=D[1]).length,v.filter(e=>e>D[1]).length],t=n.map(e=>[o.n||!o.pct?e:'',o.pct?fmt(100*e/v.length,0)+'%':''].filter(e=>e!=='').join('  ')),mid=[(Q.lo+D[0])/2,(D[0]+D[1])/2,(D[1]+Q.hi)/2];
     if(L.cnt)t.forEach((s,i)=>h?text(s,pp(mid[i]),a0+14,{a:'center',halo:1,b:i==1}):text(s,a1-6,pp(mid[i]),{a:'right',v:'middle',halo:1,b:i==1}));
     [0,1].forEach(i=>{const s=(x,y)=>{const w=h?x:y,D2=[...dvOf(o,nm)];D2[i]=+w.toFixed(Q.d);if(i?D2[1]<D2[0]:D2[0]>D2[1])D2[i]=D2[1-i];o.div.g[nm]=D2};const e=pp(D[i]);cx.fillStyle=K.bg;cx.strokeStyle=K.ink;cx.lineWidth=1.500;const bx=h?e:a1-5,byy=h?a0+5:e;cx.fillRect(bx-5,byy-5,10,10);cx.strokeRect(bx-5,byy-5,10,10);grips.push({x:bx,y:byy,drag:s});edge(h,e,a0,a1,s)})}
    if(o.hat||o.box){let q=h?y+2:a0+L.low+2;
     if(o.hat){const m=S.hat(v,o.hat),U=o.hc[nm]||[m.a,m.b],a=h?q+18:q+2,b=h?q+2:q+18;tg='hat';cx.fillStyle=K.bg;const c0=pg(U[0],2),c1=pg(U[1],3);h?cx.fillRect(c0,b,c1-c0,16):cx.fillRect(a,c0,16,c1-c0);seg(m.min,m.max,a,2.500);seg(U[0],U[1],b,1.500,2,3);tick(U[0],a,b,1.500,2);tick(U[1],a,b,1.500,3);[0,1].forEach(i=>edge(h,pp(U[i]),h?b-3:a-3,h?a+3:b+3,(x,y)=>{const w=+(h?x:y).toFixed(Q.d+1),n=[...U];n[i]=i?Math.max(n[0],Math.min(m.max,w)):Math.min(n[1],Math.max(m.min,w));o.hc[nm]=n}));q+=24}
     if(o.box){tg='box';const a=q+2,b=q+15,m=q+8.500;seg(f.min,f.q1,m,1.500,0,1);seg(f.q3,f.max,m,1.500,2,3);seg(f.q1,f.q3,a,1.500,1,2);seg(f.q1,f.q3,b,1.500,1,2);tick(f.q1,a,b,1.500,1);tick(f.q3,a,b,1.500,2);tick(f.med,a,b,3,4);tick(f.min,m-4,m+4,1.500,0);tick(f.max,m-4,m+4,1.500,3)}}
    // spread: the number is the length of the heavy bar. MAD and SD reach that far on both sides of the mean.
    spreadsOn(o).forEach((k,i)=>{if(k=='sd'&&v.length<2)return;const m=S.mean(v),two=k=='mad'||k=='sd',e=k=='range'?f.max-f.min:k=='iqr'?f.q3-f.q1:S[k](v),s=(h?y+2:a0+L.low+2)+(o.hat?24:0)+(o.box?20:0)+i*30+(!h&&L.av&&o.num?44:0),u=s+21,box=[P.l,P.r,P.t,P.b],at=x=>h?Math.max(box[0],Math.min(box[1],x)):Math.max(box[2],Math.min(box[3],x)),A1=at(glide(nm+'sp'+k+0,pp(two?m-e:k=='range'?f.min:f.q1))),B1=at(glide(nm+'sp'+k+1,pp(two?m+e:k=='range'?f.max:f.q3))),M1=two?at(glide(nm+'sp'+k+2,pp(m))):A1,L2=(a,b,w)=>h?ln(a,u,b,u,K.ink,w):ln(u,a,u,b,K.ink,w),T2=(p,r)=>h?ln(p,u-r,p,u+r,K.ink,1.500):ln(u-r,p,u+r,p,K.ink,1.500);
     L2(A1,B1,1.200);L2(M1,B1,4);T2(A1,5);T2(B1,5);if(two)T2(M1,5);
     const t=SPREAD[k][0]+(can('avgnum')?' '+fmt(e,d):'');cx.font=FONT(700,13);const w=cx.measureText(t).width/2+2,c0=(M1+B1)/2;if(h)text(t,Math.max(P.l+w,Math.min(P.r-w,c0)),u-8,{a:'center',b:1,halo:1});else{cx.save();cx.translate(u-8,Math.max(P.t+w,Math.min(P.b-w,c0)));cx.rotate(-Math.PI/2);text(t,0,0,{a:'center',b:1,halo:1});cx.restore()}});
    // averages: small markers beside the axis, with a line only if asked
    const M=[];if(o.avg.mean)M.push(['mean',S.mean(v)]);if(o.avg.median)M.push(['median',f.med]);if(o.avg.midrange)M.push(['midrange',S.midrange(v)]);if(o.avg.mode)S.modes(v).slice(0,3).forEach(m=>M.push(['mode',m]));M.sort((a,b)=>a[1]-b[1]);const bs=h?a1-L.low:a0+L.low;
    M.forEach(([n,e],i)=>{marks.push([e,z,n]);const co=AVG[n][dk],p=glide(nm+n+(n=='mode'?i:''),pp(e));if(o.avl)h?ln(p,y+(L.hats||0),p,bs,co,1.500,[5,3]):ln(bs,p,a1,p,co,1.500,[5,3]);cx.save();cx.translate(h?p:bs,h?bs:p);if(!h)cx.rotate(Math.PI/2);cx.fillStyle=cx.strokeStyle=co;cx.lineWidth=2;cx.beginPath();if(n=='mean'){cx.moveTo(0,2);cx.lineTo(5.500,12);cx.lineTo(-5.500,12);cx.closePath();cx.fill()}else if(n=='median'){cx.moveTo(0,2);cx.lineTo(0,12);cx.moveTo(-5,12);cx.lineTo(5,12);cx.stroke()}else if(n=='mode'){cx.moveTo(0,2);cx.lineTo(5,7);cx.lineTo(0,12);cx.lineTo(-5,7);cx.closePath();cx.fill()}else{cx.arc(0,7,4.500,0,7);cx.stroke()}cx.restore();
     if(o.num){const t=fmt(e,d),near=M[i+1]&&Math.abs(pp(M[i+1][1])-p)<44,nr=i&&Math.abs(pp(M[i-1][1])-p)<44;h?text(t,p+(near?-3:nr?3:0),bs+25,{a:near?'right':nr?'left':'center',c:co,b:1}):text(t,bs+4,p-4,{c:co,b:1,halo:1})}})}}
  if(metOK()&&!o.met.off){const m=o.met,H1=metH(),z=H1?px:py,a=metA(),v=a?metVals(m.c,m.w,a):[],e=v.length?metF()(v):null,u=z(m.c-m.w/2),w=z(m.c+m.w/2),R=H1?X:Y;cx.strokeStyle=K.ink;cx.lineWidth=1.500;H1?cx.strokeRect(u,P.t,w-u,P.h):cx.strokeRect(P.l,u,P.w,w-u);if(can('avgnum'))H1?text(e===null?'–':sig(e),(u+w)/2,P.t+14,{a:'center',b:1,halo:1}):text(e===null?'–':sig(e),P.r-6,(u+w)/2,{a:'right',v:'middle',b:1,halo:1});
   const mv=(x,y)=>{m.c=H1?x:y;m.t0=Math.min(m.t0??m.c,m.c);m.t1=Math.max(m.t1??m.c,m.c)};H1?knob((u+w)/2,P.t+26,K.ink,mv,5):knob(P.r-50,(u+w)/2,K.ink,mv,5);[[u,-1],[w,1]].forEach(([p,s])=>edge(H1,p,H1?P.t:P.l,H1?P.b:P.r,(x,y)=>m.w=Math.max((R.hi-R.lo)*.02,2*Math.abs((H1?x:y)-m.c))))}
  if(metOK()&&o.met.trace&&metH()&&Y.t=='line'){const m=o.met,a0=m.t0??m.c,a1=m.t1??m.c;cx.beginPath();let on=0;for(let i=0;i<=140;i++){const x=a0+(a1-a0)*i/140,v=metVals(x,m.w,Y.a);if(!v.length){on=0;continue}const q=[px(x),py(metF()(v))];on?cx.lineTo(...q):cx.moveTo(...q);on=1}cx.strokeStyle='#7b2fbe';cx.lineWidth=3;cx.stroke()}
  if(o.rul&&prim){const r=o.rul,m=h?P.t+22:P.r-26,pu=dk?'#c79bff':'#7b2fbe';for(const e of['a','b'])h?ln(pp(r[e]),P.t+8,pp(r[e]),P.b,pu,1.500,[4,3]):ln(P.l,pp(r[e]),P.r-10,pp(r[e]),pu,1.500,[4,3]);h?ln(pp(r.a),m,pp(r.b),m,pu,2):ln(m,pp(r.a),m,pp(r.b),pu,2);const s=Math.sign(pp(r.b)-pp(r.a))||1;cx.fillStyle=pu;cx.beginPath();h?(cx.moveTo(pp(r.b),m),cx.lineTo(pp(r.b)-10*s,m-6),cx.lineTo(pp(r.b)-10*s,m+6)):(cx.moveTo(m,pp(r.b)),cx.lineTo(m-6,pp(r.b)-10*s),cx.lineTo(m+6,pp(r.b)-10*s));cx.fill();text(fmt(Math.abs(r.b-r.a),d1()),h?(pp(r.a)+pp(r.b))/2:m-10,h?m-6:(pp(r.a)+pp(r.b))/2,{a:h?'center':'right',b:1,halo:1,c:pu});
   for(const e of['a','b']){const at=marks.find(k=>Math.abs(k[0]-r[e])<1e-9);if(at){const zz=lo(at[1]),q=h?[pp(r[e]),zz+span-L.low+7]:[zz+L.low-7,pp(r[e])];cx.beginPath();cx.arc(...q,10,0,7);cx.strokeStyle=pu;cx.lineWidth=1.500;cx.stroke()}const D=(x,y,X1,Y1)=>{const w=h?x:y,nk=marks.map(k=>[Math.abs(pp(k[0])-pp(w)),k[0]]).sort((a,b)=>a[0]-b[0])[0];if(nk&&nk[0]<9&&can('avgnum')){r[e]=nk[1];return}const k=hit(X1,Y1,4);r[e]=k>=0?c.rows[k][Q.a]:+w.toFixed(Q.d)};edge(h,pp(r[e]),h?P.t:P.l,h?P.b:P.r,D)}}
  const rd=dk?'#ff8a80':'#c62828';if(X.t=='line'||X.t=='bins')o.refx.forEach((v,i)=>{ln(px(v),P.t,px(v),P.b,rd,1.500);text(fmt(v,X.d),px(v),P.t-6,{a:'center',halo:1});knob(px(v),P.t,rd,x=>o.refx[i]=+x.toFixed(X.d));edge(true,px(v),P.t,P.b,x=>o.refx[i]=+x.toFixed(X.d))});
  if(Y.t=='line'||Y.t=='bins')o.refy.forEach((v,i)=>{ln(P.l,py(v),P.r,py(v),rd,1.500);text(fmt(v,Y.d),P.r-8,py(v)-6,{a:'right',halo:1});knob(P.r,py(v),rd,(x,y)=>o.refy[i]=+y.toFixed(Y.d));edge(false,py(v),P.l,P.r,(x,y)=>o.refy[i]=+y.toFixed(Y.d))});
  if(both){const pts=pairs();if(pts.length){for(const k of['mean','median'])if(o.avg[k]){const a=S[k](pts.map(q=>q[0])),b=S[k](pts.map(q=>q[1])),co=AVG[k][dk];ln(px(a),P.t,px(a),P.b,co,1.500);ln(P.l,py(b),P.r,py(b),co,1.500);if(o.num){text(fmt(a,X.d+1),px(a)+5,P.b-6,{b:1,halo:1,c:co});text(fmt(b,Y.d+1),P.l+6,py(b)-6,{b:1,halo:1,c:co})}}
    cx.save();cx.beginPath();cx.rect(P.l,P.t,P.w,P.h);cx.clip();const full=(f,w,ds)=>f&&isFinite(f.m)&&ln(px(X.lo),py(f.m*X.lo+f.b),px(X.hi),py(f.m*X.hi+f.b),K.ink,w,ds);if(o.fit){const f=lineFor('fit');if(f&&isFinite(f.m))ln(P.l,glide('fit0',py(f.m*L.ux(P.l)+f.b)),P.r,glide('fit1',py(f.m*L.ux(P.r)+f.b)),K.ink,2,[7,5])}if(o.diag)full({m:1,b:0},1.500,[2,3]);if(o.line)full(mine(),3);cx.restore();
    if(o.line)for(const e of['p','q']){const x=px(o.line[e][0]),y=py(o.line[e][1]);cx.beginPath();cx.arc(x,y,8,0,7);cx.fillStyle=K.bg;cx.fill();cx.strokeStyle=K.ink;cx.lineWidth=2.500;cx.stroke();grips.push({x,y,drag:(x,y)=>{const z=o.line[e=='p'?'q':'p'],min=(X.hi-X.lo)*.05;if(Math.abs(x-z[0])<min)x=z[0]+(o.line[e][0]>z[0]?min:-min);o.line[e]=[x,y]}})}}}
  for(const s of o.ink){cx.beginPath();s.forEach(([u,v],i)=>i?cx.lineTo(P.l+u*P.w,P.t+v*P.h):cx.moveTo(P.l+u*P.w,P.t+v*P.h));cx.strokeStyle=dk?'#9db4ff':'#1f2f8f';cx.lineWidth=3;cx.lineJoin=cx.lineCap='round';cx.stroke();cx.lineCap='butt'}
  if(g?.brush){const r=band(g);cx.strokeStyle=K.ink;cx.lineWidth=1.500;cx.strokeRect(...r)}
  if(g?.box){cx.strokeStyle=K.ink;cx.lineWidth=1;cx.setLineDash([4,3]);cx.strokeRect(g.x,g.y,g.u-g.x,g.v-g.y);cx.setLineDash([])}
  if(g?.bin!==undefined&&g.on){text(g.name,g.u+10,g.v-8,{b:1,halo:1});const z=binAt(g.u,g.v);if(z){cx.strokeStyle=K.ink;cx.lineWidth=z.merge?3:1.500;g.ax=='x'?z.merge?cx.strokeRect(cl(z.i)+2,P.b+3,cw-4,22):ln(z.p,P.b+2,z.p,P.b+26,K.ink,4):z.merge?cx.strokeRect(24,ct(z.i)+3,P.l-28,ch-6):ln(24,z.p,P.l,z.p,K.ink,4)}}
  if(drop)for(const z of['x','y']){const r=zone(z);cx.strokeStyle=K.ink;cx.lineWidth=drop==z?4:1;cx.strokeRect(...r)}}
 const d1=()=>(L.prim=='x'?L.X:L.Y).d+1,band=g=>L.prim=='y'||(!L.prim&&!L.both&&L.Y.t=='line')?[L.P.l,g.v-17,L.P.w,34]:L.both||L.prim!='x'?[g.u-32,g.v-32,64,64]:[g.u-17,L.P.t,34,L.P.h];
 const binAt=(x,y)=>{const{P,cw,ch,X,Y,cl,ct}=L,h=g.ax=='x',i=h?L.colAt(x):L.rowAt(y),f=h?(x-cl(i))/cw:(y-ct(i))/ch;if(i==g.bin)return null;return f>.25&&f<.75?{i,merge:1}:{i,after:f>=.75,p:h?cl(i)+(f>=.75?cw:0):ct(i)+(f>=.75?ch:0)}};
 const side=()=>70;// how far into the plot the side axis catches a dropped attribute
 const zone=z=>z=='x'?[L.P.l,L.P.b-14,L.P.w,Math.max(24,H-L.P.b+8)]:[4,L.P.t,L.P.l+side()-4,L.P.h];
 V.drop=(x,y,go)=>{const r=cv.getBoundingClientRect();x-=r.left;y-=r.top;if(x<0||y<0||x>r.width||y>r.height){if(drop){drop=null;draw()}return null}const z=x<L.P.l+side()&&y<L.P.b-10?'y':'x';drop=go?null:z;if(!go)draw();return z};
 function place(now){if(!W||!H||!C(o.coll))return;legend();L=layout(eff(o),W,H,cx,key.hidden?0:key.offsetWidth+4,fz);V.L=L;const to=L.pos,c=L.c;let from=cur;cancelAnimationFrame(anim);
  if(c.runs!==V.runs){if(V.runs!==undefined&&!V.grow)from=[];V.runs=c.runs}// a fresh run is a fresh sample, so its cases arrive as new ones
  const jump=()=>{cur=to.map(q=>q&&{...q});gu=1;draw()},was=from.length;if(now||still.matches||to.length<was||to.length>4000){jump();return}
  const far=(a,b)=>!a||!b?a!=b:!!a.pie!=!!b.pie||Math.abs(b.x-a.x)+Math.abs(b.y-a.y)+Math.abs(b.w-a.w)+Math.abs(b.h-a.h)>.5||b.pie&&Math.abs(a.a-b.a)+Math.abs(a.b-b.b)+Math.abs(a.r-b.r)>.01;
  gf=new Map(gm);if(to.length==was&&!to.some((q,k)=>far(from[k],q))&&!L.av&&!eff(o).hat&&!eff(o).box&&!spreadsOn(eff(o)).length){jump();return}
  const t0=performance.now(),D=V.ms||(doc.slow?2800:720),nw=to.length-was,late=k=>k<was||nw<2?0:.55*(k-was)/nw,ease=u=>u<.5?4*u**3:1-(-2*u+2)**3/2,fall=u=>1-(1-u)**2,step=()=>{const u=Math.min(1,(performance.now()-t0)/D);gu=ease(u);
   cur=to.map((b,k)=>{if(!b)return b;const a=from[k],dl=late(k),v=Math.max(0,Math.min(1,(u-dl)/(1-dl))),e=k<was?gu:fall(v);if(b.pie){const s=a?.pie?a:{...b,r:0};return{...b,x:s.x+(b.x-s.x)*e,y:s.y+(b.y-s.y)*e,r:s.r+(b.r-s.r)*e,a:s.a+(b.a-s.a)*e,b:s.b+(b.b-s.b)*e}}
    if(k>=was&&v<=0)return null;const s=a&&!a.pie?a:a?.pie?{x:a.x+a.r*.6*Math.cos((a.a+a.b)/2),y:a.y+a.r*.6*Math.sin((a.a+a.b)/2),w:b.w,h:b.h}:k>=was?{x:b.x,y:-b.h,w:b.w,h:b.h}:b;return{x:s.x+(b.x-s.x)*e,y:s.y+(b.y-s.y)*e,w:s.w+(b.w-s.w)*e,h:s.h+(b.h-s.h)*e,sq:b.sq}});draw();if(u<1)anim=requestAnimationFrame(step)};step()}
 function legend(){const c=C(o.coll),a=c.act;key.replaceChildren();key.hidden=!(o.key&&A(c,a));if(key.hidden)return;key.append(el('b',{textContent:A(c,a).name}));
  if(isNum(c,a)){const v=col(c,a);if(v.length){const i=el('i',{className:'r'});i.style.background=`linear-gradient(90deg,${ramp(hueOf(c,a))})`;key.append(i,el('span',{className:'ends'},el('span',{},fmt(Math.min(...v))),el('span',{},fmt(Math.max(...v)))))}}
  else{const u=cats(c,a),h=valueColor(c,a);u.slice(0,12).forEach(t=>{const i=el('i');i.style.background=h(t);key.append(el('button',{onclick:e=>{const s=picked(c);if(!e.shiftKey)s.clear();c.rows.forEach((r,k)=>String(r[a])==t&&s.add(k));refresh()}},i,t))});if(u.length>12)key.append(el('small',{textContent:`and ${u.length-12} more`}))}}
 function info(){const o=eff(raw),{c,X,Y,prim}=L,cn=can('n');calc.replaceChildren();const say=(...t)=>calc.append(el('span',{},...t));
  if(L.ferr)say('The filter needs fixing: '+L.ferr);else if(o.filter)say(el('b',{textContent:'Filter: '}),o.filter+(cn?` (${L.shown} of ${c.rows.length})`:''));
  if(o.rul&&prim){const r=o.rul,d=d1();say(`${fmt(r.b,d)} − ${fmt(r.a,d)} = ${fmt(r.b-r.a,d)}`)}
  if(metOK()&&!o.met.off&&can('avgnum')){const a=metA(),v=a?metVals(o.met.c,o.met.w,a):[];say(a?`${{mean:'Mean',median:'Median',midrange:'Midrange'}[o.met.f||'mean']} of ${cn?v.length+' ':'the '}cases of ${A(c,a).name} = ${v.length?sig(metF()(v)):'–'}`:'Click a number attribute on the cards to give the meter something to average.')}
  if(L.both){const p=pairs(),sx=plain(A(c,X.a).name).toLowerCase(),sy=plain(A(c,Y.a).name).toLowerCase(),eq=(t,f,x='')=>say(el('b',{textContent:t+': '}),`${sy} = ${sig(f.m)} × ${sx} ${f.b<0?'−':'+'} ${sig(Math.abs(f.b))}${x}`);if(o.line&&p.length&&can('myeq'))eq('My line',mine());if(o.fit&&p.length>1){const f=S.fit(p);if(isFinite(f.m))eq('Best fit',f,can('r')?`, r = ${fmt(f.r,2)}`:'')}}
  if(o.mall&&can('linesum')){const D=diffs(),M=o.mall;let i=0;const nm={mean:'the mean',median:'the median',midrange:'the midrange',mine:'my line',fit:'the best fit',diag:'y = x'}[M.ref],T=D.map(g=>{const v=[];for(const q of g.it){if(i++>=mn)break;v.push(M.abs?Math.abs(q.d):q.d)}const r=v.length?S[M.f||'sum'](v):0;return(g.n?g.n+' ':'')+sig(Math.abs(r)<1e-7?0:r)});if(D.length)say(el('b',{textContent:`${{sum:'Sum',mean:'Mean',median:'Median'}[M.f||'sum']} of ${M.abs?'distances':'differences'} from ${nm}: `}),T.join(' · ')+(M.abs&&M.f=='mean'&&M.ref=='mean'&&vis('mad')&&can('avgnum')?'. This is the mean absolute deviation (MAD).':''));else say(L.both?'Add that line first, then measure from it.':'Put a number attribute on one axis to measure from its average.')}
  for(const k of['x','y']){sw[k].show(k=='x'?X:Y);sw[k].classList.toggle('tight',tight(X,Y,W))}
  calc.hidden=!calc.childNodes.length;const n=[];if(L.miss)n.push(`${L.miss} missing a value`);if(L.off)n.push(`＊ ${L.off} outside the axis`);if(o.hide.length)n.push(`${cn?o.hide.length:'some'} hidden`);if(L.snap)n.push(`stacked to the nearest ${fmt(L.snap)}`);if(L.val)n.push((L.val.sum?'bars add up ':'bars show ')+A(c,L.val.a).name);V.note.textContent=n.join(' · ');V.snapb.hidden=!(metOK()&&!o.met.off&&metA());V.keep.hidden=!can('collect')||!doc.objs.some(s=>s.kind=='sampler'&&s.res==o.coll);
  V.icon.value=o.icon;V.size.value=o.size||Math.round(L.d);for(const k in tb2)tb2[k].setAttribute('aria-pressed',V.tool==k);cv.setAttribute('aria-label',`Plot of ${cn?L.N:'the'} cases of ${c.name}. Across: ${A(c,o.x.a)?.name||'nothing'}. Up: ${A(c,o.y.a)?.name||'nothing'}. `+(X.t!='line'&&Y.t!='line'?L.cells.map(q=>`${nameOf(X,q.i)} ${nameOf(Y,q.j)}`+(cn?`: ${q.ids.length}`:'')).join('; '):''))}
 V.icon=el('select',{onchange:e=>act(()=>{o.icon=e.target.value;if(/^(bar|vc)/.test(o.icon))o.va=isNum(C(o.coll),C(o.coll).act)?C(o.coll).act:null})},...[['circle','Circle Icon'],['square','Square Icon'],['barh','Value Bar Horizontal'],['barv','Value Bar Vertical'],['vcircle','Value Circle'],['fuse','Fuse Rectangular'],['pie','Fuse Circular'],['none','Hide Icons']].map(([v,t])=>el('option',{value:v,textContent:t})));V.icon.setAttribute('aria-label','Icon type');
 V.size=el('input',{type:'range',min:1,max:32,oninput:e=>{o.size=+e.target.value;place(1);info();touch()}});V.size.setAttribute('aria-label','Icon size');V.note=el('small');V.snapb=el('button',{textContent:'Snapshot',onclick:()=>V.snap()});
 // Only a plot of sampler results has a number worth collecting again and again.
 V.keep=el('button',{className:'keep',textContent:'Collect a statistic',title:'Keep a number from this plot, then run the sampler again for more',onclick:()=>collectMenu(V.keep,o)});
 const mix=el('button',{title:'Mix up',onclick:()=>act(()=>mixUp(o))},icon('<path d="M19 9a7.500 7.500 0 0 0-13.500-1M5 3.500V8h4.500M5 15a7.500 7.500 0 0 0 13.500 1M19 20.500V16h-4.500"/>'));mix.setAttribute('aria-label','Mix up');
 const tb2={};for(const k in TOOL_ART){const b=tb2[k]=el('button',{title:TOOL_ART[k][0],onclick:()=>{V.tool=V.tool==k?'arrow':k;info()}},icon(TOOL_ART[k][1]));b.setAttribute('aria-label',TOOL_ART[k][0])}
 foot.append(mix,V.icon,V.size,el('div',{className:'hand'},...Object.values(tb2)),V.snapb,V.note,V.keep);
 // ---- hands on the plot ----
 let tipT=0;const at=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
 const near=(x,y,s)=>cur.map((q,k)=>[q&&!q.pie?Math.hypot(Math.max(0,Math.abs(x-q.x)-q.w/2),Math.max(0,Math.abs(y-q.y)-q.h/2)):99,k]).filter(q=>q[0]<=s).sort((a,b)=>a[0]-b[0]).map(q=>q[1]);
 function hit(x,y,s){let b=-1,m=1e9;cur.forEach((q,k)=>{if(!q)return;if(q.pie){const a=(Math.atan2(y-q.y,x-q.x)+Math.PI/2+4*Math.PI)%(2*Math.PI)-Math.PI/2;if(Math.hypot(x-q.x,y-q.y)<q.r&&a>=q.a&&a<q.b)b=k;return}const dx=Math.max(0,Math.abs(x-q.x)-q.w/2),dy=Math.max(0,Math.abs(y-q.y)-q.h/2),d=dx*dx+dy*dy+((x-q.x)**2+(y-q.y)**2)*1e-4;if(dx*dx+dy*dy<=s*s&&d<m){m=d;b=k}});return b}
 // A finger covers about 44 pixels, so handles and lines reach farther for touch.
 const grip=(x,y,big)=>{let b=-1,m=big?24:14;grips.forEach((q,i)=>{const d=q.at===undefined?Math.hypot(x-q.x,y-q.y):(q.v?y>=q.a-6&&y<=q.b+6:x>=q.a-6&&x<=q.b+6)?Math.abs((q.v?x:y)-q.at)*(big?1.200:2.300)+3:99;if(d<m){m=d;b=i}});return b};
 // What a drag may change, so that a drag that is interrupted leaves no trace.
 const mark0=()=>{const H=holdHist(),O=holdObj(o),c=C(o.coll),s=[...picked(c)],cc=curCase[c.id];return k=>{O();const r=k&&C(o.coll).rows[k.at];if(r){for(const a in r)delete r[a];Object.assign(r,k.row)}sel[c.id]=new Set(s);curCase[c.id]=cc;H()}};let back=null;
 const quit=()=>{const w=g;g=null;ghost=null;fz={};cv.style.cursor='default';if(w)back?.(w.val!==undefined?{at:w.val,row:w.row}:null);back=null;recalc();for(const q of doc.objs)if(q.coll==o.coll)views[q.id]?.up?.(1)};
 const own=c=>!c.from&&!c.hist,inv=(Q,h,x,y)=>Q.t=='line'?+(h?L.ux(x):L.uy(y)).toFixed(Q.d):Q.t=='bins'?+(Q.lo+(h?L.colAt(x):L.rowAt(y))*Q.w).toPrecision(12):Q.t=='cat'?(i=>Q.g?Q.g[i]?.v[0]:!Q.all&&i==Q.n-1?undefined:isNaN(+Q.labels[i])?Q.labels[i]:Q.labels[i])(h?L.colAt(x):L.rowAt(y)):undefined;
 const binEdge=(x,y,r=4)=>{const{X,Y,P,cw,ch}=L;if(X.t=='bins'&&y>P.t&&y<P.b){const i=Math.round((x-P.l)/cw);if(i>0&&i<X.n&&Math.abs(x-P.l-i*cw)<r)return{ax:'x',i}}if(Y.t=='bins'&&x>P.l&&x<P.r){const i=Math.round((P.b-y)/ch);if(i>0&&i<Y.n&&Math.abs(P.b-i*ch-y)<r)return{ax:'y',i}}return null};
 cv.onpointerdown=e=>{if(e.button||hand||!L)return;back=mark0();begin(e);if(g)grasp(e,cv,{move:mv1,done:up1,undo:quit})};
 const begin=e=>{const[x,y]=at(e),big=byTouch(e);tip.hidden=true;const{P,X,Y,c}=L,t=V.tool;
  if(t=='pen'){push();const s=[[(x-P.l)/P.w,(y-P.t)/P.h]];o.ink.push(s);g={ink:s};return}if(t=='erase'){push();g={wipe:1,on:1};wipe(x,y);return}
  if(t=='brush'){g={brush:1,u:x,v:y};sweep();return}
  if(t=='add'&&x>P.l&&y<P.b){if(!own(c)){toast('These cases came from a sampler, so new ones come from pressing Run.');return}act(()=>{const r={};for(const[Q,h]of[[X,1],[Y,0]])if(Q.a&&!A(c,Q.a).f){const v=inv(Q,h,x,y);if(v!==undefined)r[Q.a]=v}c.rows.push(r);curCase[c.id]=c.rows.length-1;picked(c).clear();picked(c).add(c.rows.length-1)});return}
  const k=hit(x,y,e.pointerType=='mouse'?2:10);
  if(t=='val'){if(k<0)return;if(!own(c)){toast('These cases came from a sampler. Copy them to a new collection to change them.');return}if(!X.a&&!Y.a){toast('Put an attribute on an axis first, then drag an icon to change its value.');return}push();g={val:k,row:{...c.rows[k]},x,y,on:1,ox:c.rows[k][X.a],oy:c.rows[k][Y.a]};fz={x:X.t=='line'?[X.lo,X.hi]:null,y:Y.t=='line'?[Y.lo,Y.hi]:null};picked(c).clear();picked(c).add(k);curCase[c.id]=k;return}
  const i=grip(x,y,big);if(i>=0){g={i,x,y,k,tap:big,add:e.shiftKey||t=='many'};return}
  if(y>P.b+4||x<P.l-4){const h=y>P.b+4,Q=h?X:Y,lab=Q.t=='cat'&&(h?y<P.b+26&&x>P.l:x>24&&y>P.t&&y<P.b);g={ax:h?'x':'y',x,y,u:x,v:y};if(lab){g.bin=h?L.colAt(x):L.rowAt(y);g.name=Q.labels[g.bin]}return}
  const be=k<0&&binEdge(x,y,big?14:4);if(be){g={be,on:0,x,y};return}
  g=k>=0?{k,x,y,lx:o.x.l,ly:o.y.l,add:e.shiftKey||t=='many',big}:{box:1,x,y,u:x,v:y,add:e.shiftKey||t=='many'}};
 const wipe=(x,y)=>{const{P}=L;o.ink=o.ink.filter(s=>!s.some(([u,v])=>Math.hypot(P.l+u*P.w-x,P.t+v*P.h-y)<9));draw()};
 const sweep=()=>{const[a,b,w,h]=band(g),s=picked(L.c);s.clear();cur.forEach((q,k)=>{if(q&&q.x>=a&&q.x<=a+w&&q.y>=b&&q.y<=b+h)s.add(k)});refresh()};
 cv.onpointermove=e=>{if(!hand&&e.pointerType=='mouse')hover(e)};
 const hover=e=>{const[x,y]=at(e);if(!L)return;const{Y,P,c}=L;const t=V.tool,i=t=='arrow'?grip(x,y):-1,k=hit(x,y,2),be=t=='arrow'&&i<0&&k<0&&binEdge(x,y);cv.style.cursor=t=='pen'||t=='add'?'crosshair':t=='val'?'default':t!='arrow'?'default':i>=0?(grips[i].at===undefined?'move':grips[i].v?'ew-resize':'ns-resize'):be?(be.ax=='x'?'col-resize':'row-resize'):k<0&&(y>P.b+4||x<P.l-4)?'default':'default';if(k<0||i>=0||e.pointerType!='mouse'){tip.hidden=true;return}const T=[...new Set([o.x.a,o.y.a,L.val?.a,c.act])].filter(a=>A(c,a));tip.textContent=T.length?T.map(a=>`${A(c,a).name}: ${show(c.rows[k]?.[a])||'–'}`).join('\n'):`case ${k+1}`;tell1(x,y)};
 const tell1=(x,y)=>{tip.hidden=false;tip.style.left=Math.min(W-tip.offsetWidth-4,x+14)+'px';tip.style.top=Math.max(2,y-tip.offsetHeight-10)+'px'};
 const mv1=e=>{const[x,y]=at(e);if(!L||!g)return;const{X,Y,P,c}=L;
  if(g.ink){g.ink.push([(x-P.l)/P.w,(y-P.t)/P.h]);draw();return}if(g.wipe){wipe(x,y);return}if(g.brush){g.u=x;g.v=y;sweep();return}
  if(g.val!==undefined){const r=c.rows[g.val],put=(Q,h,o0)=>{if(!Q.a||A(c,Q.a).f)return;const v=Q.t=='line'?+Math.max(Q.lo,Math.min(Q.hi,o0+(h?L.ux(x)-L.ux(g.x):L.uy(y)-L.uy(g.y)))).toFixed(Q.d):inv(Q,h,x,y);if(v!==undefined&&(Q.t=='line'||(h?L.colAt(x)!=L.colAt(g.x)||g.mx:L.rowAt(y)!=L.rowAt(g.y)||g.my))){r[Q.a]=v;if(h)g.mx=1;else g.my=1}};if(X.t!='none')put(X,1,g.ox);if(Y.t!='none')put(Y,0,g.oy);recalc();for(const q of doc.objs)if(q.coll==c.id)views[q.id]?.up(1);return}
  if(g.be){if(!g.on){push();g.on=1}const h=g.be.ax=='x',Q=h?X:Y,raw=((h?L.ux(x):L.uy(y))-Q.lo)/(Q.rev?Q.n-g.be.i:g.be.i),u=10**-Q.d,w=Math.max(u,+(Math.round(raw/u)*u).toPrecision(8));if(w!=Q.w&&(Q.hi-Q.lo)/w<60){o[g.be.ax].bw=w;o[g.be.ax].lo=Q.lo;o[g.be.ax].l=Math.max(1,Math.min(TOP-1,o[g.be.ax].l));place(1);info()}return}
  if(g.ax){g.u=x;g.v=y;if(g.bin!==undefined&&(g.on||Math.hypot(x-g.x,y-g.y)>7)){g.on=1;draw()}return}
  if(g.i>=0){if(!g.on){push();g.on=1}grips[g.i]?.drag(X.a?L.ux(x):0,Y.a?L.uy(y):0,x,y);draw();info();return}
  if(g.box){g.u=x;g.v=y;draw();return}
  const dx=x-g.x,dy=g.y-y;if(!g.dir){if(Math.hypot(dx,dy)<9)return;const dir=Math.abs(dx)>Math.abs(dy)?'x':'y',z=dir=='x'?'y':'x';if(!A(c,o[dir].a)&&!(A(c,c.act)&&c.act!=o[z].a)){toast('First click an attribute on the cards. Then drag an icon to separate by it.');g=null;letGo();return}push();if(!A(c,o[dir].a)){const a=A(c,c.act)&&c.act!=o[z].a?c.act:null;o[dir]={a,l:0}}g.dir=dir;loose(o)}
  ghost={k:g.k,x,y};const s=o[g.dir],l=Math.max(0,Math.min(maxL(c,s.a),(g.dir=='x'?g.lx:g.ly)+Math.round((g.dir=='x'?dx:dy)/40)));if(l!=s.l){s.l=l;delete s.bw;delete s.g;place();info()}else draw()};
 const up1=e=>{if(!g)return;const w=g,c=L.c;back=null;cv.style.cursor='default';
  if(w.bin!==undefined&&w.on){const z=reaches(V.w,e.clientX,e.clientY)&&binAt(w.u,w.v);g=null;if(z){const Q=L[w.ax=='x'?'X':'Y'],G=groupsOf(Q);act(()=>{const m=G[w.bin];if(z.merge){const t=G[z.i];t.n=t.n+' or '+m.n;t.v=t.v.concat(m.v);G.splice(w.bin,1)}else{const t=G[z.i];G.splice(w.bin,1);const flip=w.ax=='x'?!!Q.rev:!!Q.rev;G.splice(G.indexOf(t)+(z.after!=flip?1:0),0,m)}o[w.ax].g=G})}else draw();return}
  g=null;
  if(w.val!==undefined){fz={};render()}else if(w.dir){if(cur[w.k]&&ghost)cur[w.k]={...cur[w.k],x:ghost.x,y:ghost.y};ghost=null;render()}else if(w.brush)draw();else if(w.ink||w.on)render();
  else if(w.ax){const Q=L[w.ax=='x'?'X':'Y'];w.bin!==undefined?binMenu(o,w.ax,Q,w.bin,e.clientX,e.clientY):axisMenu(o,w.ax,e.clientX,e.clientY)}
  else if(w.box){const s=picked(c);if(!w.add)s.clear();const l=Math.min(w.x,w.u),r=Math.max(w.x,w.u),t=Math.min(w.y,w.v),b=Math.max(w.y,w.v);if(r-l+b-t>6)cur.forEach((q,k)=>{if(q&&q.x>=l&&q.x<=r&&q.y>=t&&q.y<=b)s.add(k)});refresh()}
  else if(w.k>=0&&(w.i===undefined||w.tap)){const s=picked(c);// tapping a crowd again moves to the next dot under the finger
   if(w.big||w.tap){const n=near(w.x,w.y,10),i=n.indexOf([...s][0]);if(!w.add&&s.size==1&&i>=0&&n.length>1)w.k=n[(i+1)%n.length];const T=[...new Set([o.x.a,o.y.a,c.act])].filter(a=>A(c,a));tip.textContent=[`case ${w.k+1}`,...T.map(a=>`${A(c,a).name}: ${show(c.rows[w.k]?.[a])||'–'}`)].join('\n');tell1(w.x,w.y);clearTimeout(tipT);tipT=setTimeout(()=>tip.hidden=true,3500)}
   if(w.add&&s.has(w.k))s.delete(w.k);else{if(!w.add)s.clear();s.add(w.k)}curCase[c.id]=w.k;refresh()}};
 cv.ondblclick=()=>{if(metOK()&&!o.met.off&&metA())V.snap()};cv.onpointerleave=e=>{if(!byTouch(e))tip.hidden=true};
 cv.onkeydown=e=>{const m={ArrowRight:['x',1],ArrowLeft:['x',-1],ArrowUp:['y',1],ArrowDown:['y',-1]}[e.key];if(m){e.preventDefault();separate(o,...m)}else if(e.shiftKey&&/^[+_=-]$/.test(e.key)){e.preventDefault();o.size=Math.max(1,Math.min(32,(o.size||Math.round(L.d))+(/[+=]/.test(e.key)?1:-1)));place(1);info();touch()}};
 const ro=new ResizeObserver(()=>{const r=stage.getBoundingClientRect(),d=devicePixelRatio||1;if(!r.width||!r.height)return;if(moved==r.width+'x'+r.height)return;moved=r.width+'x'+r.height;W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0);const first=!L;place(1);if(L)info();if(first&&L)tools()});ro.observe(stage);// the toolbar can't know what this plot allows until it is laid out
 V.up=now=>{if(!W)return;place(now);if(L)info()};V.draw=draw;V.canvas=cv;V.key=key;V.kill=()=>{ro.disconnect();cancelAnimationFrame(anim);clearInterval(mt)};return V}

const loose=o=>{o.div=o.rul=o.met=o.line=o.mall=null;o.refx=[];o.refy=[];o.hc={}};
const mixUp=o=>Object.assign(o,{...newPlot(o.coll),key:o.key,seed:o.seed+1,filter:o.filter,bg:o.bg});
function separate(o,ax,d){const c=C(o.coll),s=o[ax];if(!A(c,s.a)){const z=o[ax=='x'?'y':'x'].a;if(!A(c,c.act)||c.act==z){toast('First click an attribute on the cards.');return}act(()=>{o[ax]={a:c.act,l:1};loose(o)});return}
 const l=Math.max(0,Math.min(maxL(c,s.a),s.l+d));if(l!=s.l||s.g)act(()=>{s.l=l;delete s.bw;delete s.g;loose(o)})}
// Two ways to spread out a number: into groups, or along a number line. The switch sits beside the axis it changes.
// In a small plot, each switch shows only the choice that would change something.
const tight=(X,Y,W)=>{const n=Q=>Q.t=='line'||Q.t=='bins';return W<(n(X)&&n(Y)?520:320)};
function axisSwitch(raw,ax){const go=line=>()=>{const o=obj(raw.id),s=o[ax];if((s.l>=TOP)==line)return;act(()=>{if(line){s.pl=s.l;if(s.bw)s.pw=s.bw;s.l=TOP;delete s.bw}else{s.l=Math.max(1,Math.min(TOP-1,s.pl||1));if(s.pw)s.bw=s.pw;delete s.pl;delete s.pw}loose(o)})};
 const b=[['Groups',false],['Number line',true]].map(([t,line])=>el('button',{textContent:t,onclick:go(line)})),B=el('div',{className:'axsw '+ax,hidden:true},el('span',{textContent:ax=='x'?'↔':'↕',ariaHidden:'true'}),...b);B.setAttribute('role','group');B.setAttribute('aria-label',ax=='x'?'Across':'Up');
 B.show=Q=>{const on=Q.t=='line'||Q.t=='bins';B.hidden=!on||!vis('separate');b[0].setAttribute('aria-pressed',Q.t=='bins');b[1].setAttribute('aria-pressed',Q.t=='line')};return B}
function putAttr(o,ax,a){const c=C(o.coll),z=ax=='x'?'y':'x';if(o[z].a==a)o[z]={a:null,l:0};o[ax]={a,l:isNum(c,a)?1:maxL(c,a)};loose(o)}
