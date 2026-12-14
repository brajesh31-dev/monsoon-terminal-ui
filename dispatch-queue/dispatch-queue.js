const tag='monsoon-dispatch-queue';
const services=Object.freeze({
 R14:'Riverside',G20:'Garden Loop',N06:'North Quay',A31:'Airport',S22:'South Mills',C09:'City Circle'
});
const LIMIT=4;
const initials=['R14','G20','N06'];
const valid=id=>typeof id==='string'&&Object.hasOwn(services,id);
const list=ids=>[...new Set(ids.filter(valid))].slice(0,LIMIT);
const rowData=(id,index)=>({id,label:services[id],status:index===0?'Ready':'Waiting'});
const empty=Object.freeze({id:'—',label:'Open slot',status:'—'});

export class MonsoonDispatchQueue extends HTMLElement{
 #ids=[...initials];#departed=null;#root;#rows;#panels;#service;#insert;#add;#dispatch;#status;#motion;#drag=null;
 constructor(){
  super();const r=this.attachShadow({mode:'open'});
  const trails=Array.from({length:86},(_,i)=>{const x=i*109%670,y=i*i*17%264,k=7+i%26;return '<path d="M'+x+' '+y+'l'+(-k*.22)+' '+k+'" opacity="'+(.15+i%7*.09)+'"/>';}).join('');
  r.innerHTML=`<style>
   :host{display:block;color:#f1eddf;font:15px/1.48 system-ui,sans-serif}.console{border:1px solid #867e71;border-radius:16px;padding:clamp(12px,4vw,26px);background:linear-gradient(151deg,#424747,#292f32 55%,#211e26);box-shadow:inset 0 0 0 4px #b1a39924,inset 0 0 0 5px #d1ba9765,0 17px 43px #1c1a256f}
   header{display:flex;justify-content:space-between;align-items:baseline;gap:.4em;flex-wrap:wrap;color:#e6c89b;font:700 .74rem/1.5 ui-monospace,monospace;letter-spacing:.11em}output{letter-spacing:.02em;color:#f4e9c4}
   .case{position:relative;overflow:hidden;isolation:isolate;border-radius:10px;border:1px solid #7f8a80;background:#222931;margin:13px 0 17px;padding:20px clamp(8px,4vw,38px) 18px;box-shadow:inset 0 0 0 4px #637c8033,inset 0 0 0 5px #9bb6a455}
   .rain{position:absolute;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none}.frames{display:grid;gap:4px;filter:drop-shadow(0 4px 6px #090d16b9)}.frame{position:relative;perspective:380px;isolation:isolate;overflow:hidden;min-height:35px;border-radius:5px;border:1px solid #777870;background:#343940;color:#e7e4cb;box-shadow:inset 0 0 0 1px #11181e}
   .line{display:grid;grid-template-columns:minmax(2.4ch,.4fr) minmax(0,1.7fr) minmax(0,.8fr);align-items:center;gap:.25rem .3rem;height:35px;padding:0 .52rem;font:700 clamp(.61rem,3vw,.98rem)/1 ui-monospace,monospace;letter-spacing:.055em;text-transform:uppercase;white-space:nowrap}.line span{overflow:hidden;text-overflow:ellipsis}.line .vehicle{color:#c6ccb0}.line .ready{color:#fbda8d}.line .waiting{color:#acbeb6}.line .vacant{color:#9aa7a2}
   .line::after{content:"";pointer-events:none;position:absolute;inset:49% 0 auto;height:2px;background:#151b23;box-shadow:0 1px #a0a08d46}.frame::after{content:"";position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 9px #0d141a7a;border-top:1px solid #b5bda66d;border-bottom:1px solid #1b2636}
   .half{position:absolute;inset:0;backface-visibility:hidden;pointer-events:none;overflow:hidden;transform-origin:center center}.half.before{clip-path:inset(0 0 50% 0);background:linear-gradient(#4f5356,#2c343e);z-index:2;animation:fall 590ms cubic-bezier(.23,.58,.29,1) both}.half.hold{clip-path:inset(50% 0 0 0);background:linear-gradient(#41444b,#2a3339);z-index:3;animation:hold 590ms linear both}.half.after{clip-path:inset(50% 0 0 0);background:linear-gradient(#43434c,#272f37);z-index:3;animation:land 590ms cubic-bezier(.18,.66,.24,1.15) both}.pulse{position:absolute;inset:45% 0 auto;height:7px;background:linear-gradient(90deg,transparent,#f4cc72c7,transparent);opacity:0;pointer-events:none;z-index:5;animation:tick 590ms both}
   @keyframes fall{0%,11%{transform:rotateX(0)}26%{transform:rotateX(19deg)}51%{transform:rotateX(-95deg);opacity:1}52%,100%{transform:rotateX(-95deg);opacity:0}}
   @keyframes hold{0%,51%{opacity:1}52%,100%{opacity:0}}
   @keyframes land{0%,50%{transform:rotateX(91deg);opacity:0}52%{transform:rotateX(89deg);opacity:1}79%{transform:rotateX(-8deg)}92%{transform:rotateX(2deg)}100%{transform:rotateX(0)}}
   @keyframes tick{0%,48%,82%,100%{opacity:0}58%{opacity:.82}69%{opacity:.27}}
   .queue{list-style:none;margin:.65rem 0;padding:0;display:grid;gap:.36rem}.entry{display:grid;grid-template-columns:auto minmax(74px,1fr) auto;gap:.35em .45em;align-items:center;padding:.25em .36em;border:1px solid #9ba39861;border-radius:7px;background:#3b4546}.entry[data-target]{outline:2px dashed #ffdf86;outline-offset:1px}.entry .identity{min-width:0;color:#fff3df;display:block}.entry .identity small{display:block;color:#d6d9bd}.grip{touch-action:none;cursor:grab;display:grid;align-self:stretch;place-items:center;min-width:35px;min-height:44px;border-radius:5px;color:#f1d8a8;background:#25363d;font:600 18px monospace}.grip[data-held]{cursor:grabbing;background:#5b695f}.row-actions,.form,.controls{display:flex;gap:.35rem;align-items:end;flex-wrap:wrap}
   button,select{color:#fff2d4;background:#414849;border:1px solid #a0a491;border-radius:6px;min-height:44px;padding:0 .57em;font:650 .88rem system-ui,sans-serif}button{cursor:pointer}button[aria-disabled=true]{opacity:.58;cursor:default}button:focus-visible,select:focus-visible{outline:2px solid white;outline-offset:2px}.form label{display:block;color:#e0dccb;font-weight:650;font-size:.87rem}.form select{display:block;max-width:100%;margin-top:4px}h3{font-size:1rem;margin:.5rem 0}.help{color:#c9d4d1;margin:.65em 0 0;font-size:.84rem}
   @media(max-width:350px){.entry{grid-template-columns:auto 1fr}.row-actions{grid-column:2}}@media(prefers-reduced-motion:reduce){.half,.pulse{display:none;animation:none}}
  </style><section class="console"><header><span>MT / 01 · DISPATCH QUEUE</span><output role="status" aria-live="polite">Queue ready</output></header>
  <div class="case" aria-hidden="true"><svg class="rain" viewBox="0 0 670 264" preserveAspectRatio="none"><defs><linearGradient id="back" x2=".78" y2="1"><stop stop-color="#535953"/><stop offset=".5" stop-color="#293744"/><stop offset="1" stop-color="#151e2b"/></linearGradient><radialGradient id="lamp"><stop stop-color="#fff3bd" stop-opacity=".63"/><stop offset="1" stop-color="#bfd5af" stop-opacity="0"/></radialGradient></defs><rect width="670" height="264" fill="url(#back)"/><ellipse cx="170" cy="49" rx="155" ry="87" fill="url(#lamp)"/><ellipse cx="503" cy="94" rx="109" ry="85" fill="url(#lamp)"/><g fill="none" stroke="#a7c2b7" stroke-width="1">${trails}</g><path d="M30 11h606m-602 242h600M19 24v213m631-213v213" stroke="#9bada4" stroke-width="1" opacity=".76"/></svg><div class="frames"></div></div>
  <h3>Service order</h3><ol class="queue" aria-label="Queued services"></ol>
  <div class="form"><label>Service<select class="service" aria-label="Service"></select></label><label>Insert position<select class="insert" aria-label="Insert position"><option value="end">At end</option><option value="front">At front</option><option value="second">After first</option></select></label><button class="add" type="button">Insert service</button></div>
  <p class="controls"><button class="dispatch" type="button">Dispatch first service</button></p><p class="help">Use Up or Down to reorder, or drag a row grip. The first service is Ready; dispatch removes it and promotes the next. Example services only.</p></section>`;
  this.#root=r;this.#rows=r.querySelector('.queue');this.#panels=r.querySelector('.frames');this.#service=r.querySelector('.service');this.#insert=r.querySelector('.insert');
  this.#add=r.querySelector('.add');this.#dispatch=r.querySelector('.dispatch');this.#status=r.querySelector('output');this.#motion=matchMedia('(prefers-reduced-motion: reduce)');
  this.#add.addEventListener('click',()=>{
   const id=this.#service.value;
   if(!valid(id)||this.#ids.includes(id)||this.#ids.length>=LIMIT)return;
   const next=[...this.#ids],loc=this.#insert.value==='front'?0:this.#insert.value==='second'?Math.min(1,next.length):next.length;
   next.splice(loc,0,id);this.#apply(next,'insert',id,null);
  });
  this.#dispatch.addEventListener('click',()=>{
   if(!this.#ids.length)return;
   this.#departed=this.#ids[0];this.#apply(this.#ids.slice(1),'dispatch',this.#departed,null);
  });
  this.#rows.addEventListener('click',e=>{
   const b=e.target.closest('button[data-move]');
   if(!b)return;
   const id=b.closest('.entry').dataset.id,from=this.#ids.indexOf(id),to=from+Number(b.dataset.move);
   this.#move(from,to,b.dataset.move);
  });
  for(const type of ['pointerdown','pointermove','pointerup','pointercancel','lostpointercapture'])this.#rows.addEventListener(type,e=>this.#gesture(e));
 }
 connectedCallback(){const attr=this.getAttribute('services');if(attr!==null)this.#ids=list(attr.split(/[ ,]+/));this.#render(this.#ids,false);this.#status.value=this.#ids[0]?this.#ids[0]+' ready':'Queue empty';}
 disconnectedCallback(){this.#clearDrag();for(const x of this.#panels.querySelectorAll('.half,.pulse'))x.remove();}
 get value(){return this.#ids.map(rowData);}
 set value(raw){if(!Array.isArray(raw))return;const next=list(raw.map(x=>typeof x==='object'&&x!==null?x.id:x));this.#apply(next,null,null,null);}
 #move(from,to,focus){
  if(from===to||from<0||to<0||from>=this.#ids.length||to>=this.#ids.length)return;
  const next=[...this.#ids],id=next.splice(from,1)[0];next.splice(to,0,id);this.#apply(next,'move',id,focus);
 }
 #clearDrag(){
  const drag=this.#drag;this.#drag=null;
  if(!drag)return;
  drag.grip.removeAttribute('data-held');
  if(drag.grip.hasPointerCapture(drag.id))drag.grip.releasePointerCapture(drag.id);
  for(const row of this.#rows.children)row.removeAttribute('data-target');
 }
 #target(x,y){
  const box=this.#rows.getBoundingClientRect();
  if(x<box.left-12||x>box.right+12||y<box.top-7||y>box.bottom+7)return -1;
  let best=-1,dist=Infinity;
  [...this.#rows.children].forEach((row,pos)=>{const r=row.getBoundingClientRect(),d=Math.abs(y-(r.top+r.height/2));if(d<dist){dist=d;best=pos;}});
  return best;
 }
 #gesture(e){
  if(e.type==='pointerdown'){
   const grip=e.target.closest('.grip');if(!grip||!e.isPrimary||e.button!==0||this.#drag)return;
   this.#drag={id:e.pointerId,grip,from:[...this.#rows.children].indexOf(grip.parentElement)};
   grip.dataset.held='';grip.setPointerCapture(e.pointerId);
   return;
  }
  const drag=this.#drag;if(!drag||drag.id!==e.pointerId)return;
  if(e.type==='pointermove'){const to=this.#target(e.clientX,e.clientY);[...this.#rows.children].forEach((r,p)=>r.toggleAttribute('data-target',p===to));return;}
  this.#clearDrag();
  if(e.type==='pointerup')this.#move(drag.from,this.#target(e.clientX,e.clientY),null);
 }
 #apply(next,action,id,focus){
  const prior=this.#ids,changed=prior.length!==next.length||prior.some((a,i)=>a!==next[i]);if(!changed)return;
  this.#clearDrag();this.#ids=next;this.#render(prior,Boolean(action));
  if(focus&&id)this.#rows.querySelector('[data-id="'+id+'"] [data-move="'+focus+'"]')?.focus();
  if(!action){this.#status.value=next[0]?next[0]+' ready':'Queue empty';return;}
  const detail={action,service:id,queue:this.value,departed:this.#departed};
  this.#status.value=(action==='dispatch'?id+' departed':action==='insert'?id+' inserted':id+' moved')+': '+(next[0]?next[0]+' ready':'queue empty');
  this.dispatchEvent(new CustomEvent('monsoon-change',{detail,bubbles:true,composed:true}));
 }
 #line(data){
  const row=document.createElement('div');row.className='line';
  for(const [v,cls] of [[data.id,'vehicle'],[data.label,'destination'],[data.status,data.status==='Ready'?'ready':data.status==='Waiting'?'waiting':'vacant']]){
   const s=document.createElement('span');s.textContent=v;s.className=cls;row.append(s);
  }
  return row;
 }
 #render(prior,animate){
  const options=Object.keys(services).filter(id=>!this.#ids.includes(id));
  const preferred=this.#service.value;this.#service.replaceChildren(...options.map(id=>new Option(id+' · '+services[id],id)));
  if(options.includes(preferred))this.#service.value=preferred;
  this.#add.setAttribute('aria-disabled',String(this.#ids.length>=LIMIT||options.length===0));
  this.#dispatch.setAttribute('aria-disabled',String(this.#ids.length===0));
  this.#rows.replaceChildren(...this.value.map(({id,label,status},i)=>{
   const item=document.createElement('li');item.className='entry';item.dataset.id=id;
   const grip=document.createElement('span');grip.className='grip';grip.setAttribute('aria-hidden','true');grip.textContent='⠿';
   const title=document.createElement('span');title.className='identity';title.textContent=id+' · '+label;
   const note=document.createElement('small');note.textContent=status;title.append(note);
   const buttons=document.createElement('div');buttons.className='row-actions';
   for(const n of [-1,1]){
    const b=document.createElement('button');b.type='button';b.dataset.move=n;b.textContent=n===-1?'Up':'Down';
    b.setAttribute('aria-label','Move '+id+(n===-1?' up':' down'));
    b.setAttribute('aria-disabled',String(i+n<0||i+n>=this.#ids.length));buttons.append(b);
   }
   item.append(grip,title,buttons);return item;
  }));
  for(let i=0;i<LIMIT;i++){
   let panel=this.#panels.children[i];
   if(!panel){panel=document.createElement('div');panel.className='frame';this.#panels.append(panel);}
   const old=prior[i]?rowData(prior[i],i):empty,now=this.#ids[i]?rowData(this.#ids[i],i):empty;
   if(panel.dataset.service===now.id&&panel.firstChild)continue;
   panel.dataset.service=now.id;panel.replaceChildren(this.#line(now));
   if(animate&&!this.#motion.matches&&old.id!==now.id){
    for(const [where,data] of [['before',old],['hold',old],['after',now]]){
     const h=document.createElement('div');h.className='half '+where;h.append(this.#line(data));
     h.addEventListener('animationend',()=>h.remove(),{once:true});panel.append(h);
    }
    const flash=document.createElement('div');flash.className='pulse';flash.addEventListener('animationend',()=>flash.remove(),{once:true});panel.append(flash);
   }
  }
 }
}
if(!customElements.get(tag))customElements.define(tag,MonsoonDispatchQueue);
