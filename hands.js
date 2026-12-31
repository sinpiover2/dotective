// One hand at a time. Every drag in the app starts here.
// A drag ends in one of two ways: done (the pointer was let go) or undo (the browser took the pointer away, the screen turned, or Esc).
// While a drag is on, other fingers do nothing.
let hand=null;const extra=new Set();
function grasp(e,t,{move,done,undo}){if(hand)return false;const id=e.pointerId,L={},end=(good,e)=>{if(hand?.id!==id)return;for(const k in L)removeEventListener(k,L[k],true);hand=null;$('ghost').hidden=true;try{good?done?.(e):undo?.()}finally{landed()}};
 L.pointermove=e=>{if(e.pointerId==id)move?.(e)};L.pointerup=e=>{if(e.pointerId==id)end(true,e)};L.pointercancel=L.lostpointercapture=e=>{if(e.pointerId==id)end(false,e)};
 try{t.setPointerCapture(id)}catch{}for(const k in L)addEventListener(k,L[k],true);hand={id,stop:()=>end(false)};return true}
const letGo=()=>hand?.stop();
addEventListener('pointerdown',e=>{if(hand&&e.pointerId!=hand.id){extra.add(e.pointerId);e.stopImmediatePropagation();e.preventDefault()}},true);
addEventListener('click',e=>{if(extra.delete(e.pointerId)){e.stopImmediatePropagation();e.preventDefault()}},true);
addEventListener('keydown',e=>{if(hand&&(e.key=='Escape'||e.ctrlKey||e.metaKey)){e.stopImmediatePropagation();e.preventDefault();if(e.key=='Escape')letGo()}},true);
addEventListener('blur',letGo);addEventListener('resize',letGo);
// Undo history as it was when a drag began, and an object put back the way it was.
const holdHist=()=>{const h=[...hist],f=[...fut];return()=>{hist=h;fut=f;buttons()}};
const holdObj=o=>{const was=structuredClone(o);return()=>{for(const k in o)delete o[k];Object.assign(o,was)}};
// Is this spot of the window really in view, or is it off the desk or under something else?
const reaches=(w,x,y)=>{const t=document.elementFromPoint(x,y);return!!t&&w.contains(t)};
const byTouch=e=>e.pointerType&&e.pointerType!='mouse';
