const tag='monsoon-connection-margin';
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export class MonsoonConnectionMargin extends HTMLElement{
 #data={interval:16,walk:8};#frame;#fields;#read;
 constructor(){
  super();const r=this.attachShadow({mode:'open'});
  r.innerHTML=`<style>
   :host{display:block;color:#eef1df;font:15px/1.5 system-ui,sans-serif}section{padding:clamp(13px,4vw,25px);border:1px solid #919891;border-radius:16px;background:linear-gradient(144deg,#485754,#25343f);box-shadow:inset 0 0 0 4px #b5beb01e,0 12px 33px #20263583}header{display:flex;justify-content:space-between;flex-wrap:wrap;gap:.4em;color:#d0dfc6;font:750 .73rem ui-monospace,monospace;letter-spacing:.08em}output{color:#f6ddb0}
   svg{display:block;width:100%;margin:13px 0;border:1px solid #a0b1ad88;border-radius:9px;background:#263e48}.walker{transform:translateX(calc(var(--walk,.4)*405px));transition:transform 450ms cubic-bezier(.19,.67,.23,1.18)}.depart{transform:translateX(calc(var(--interval,.53)*405px));transition:transform 420ms}.band{transform-origin:94px 0;transform:scaleX(var(--band,.4));transition:transform 515ms cubic-bezier(.17,.65,.26,1)}
   label{display:block;font-weight:680}.fields{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(130px,100%),1fr));gap:.45rem .75rem}input{width:100%;height:44px;margin:0;accent-color:#c0d6ab}input:focus-visible{outline:2px solid white;outline-offset:3px}small{color:#ccdbcd}@media(prefers-reduced-motion:reduce){.walker,.depart,.band{transition:none}}
   </style><section><header><span>MT / 02 · CONNECTION MARGIN</span><output aria-live="polite"></output></header>
   <svg viewBox="0 0 595 170" aria-hidden="true"><defs><pattern id="tracks" width="24" height="15" patternUnits="userSpaceOnUse"><path d="M0 7h24m-7-7v15" stroke="#abd2b8" stroke-width=".55" opacity=".37"/></pattern><linearGradient id="train"><stop stop-color="#769e96"/><stop offset="1" stop-color="#d0d8a2"/></linearGradient></defs><rect width="595" height="170" fill="#304f55"/><rect x="24" y="23" width="547" height="126" rx="16" fill="url(#tracks)" stroke="#acbbac"/><path d="M94 75h408v20H94Z" fill="#233946" stroke="#a1c2ae"/><path class="band" d="M94 76h405v18H94Z" fill="url(#train)"/><g class="walker"><path d="M94 70v41" stroke="#ffdf9a" stroke-width="2.2"/><path d="m89 104 5 6 5-6" fill="none" stroke="#ffe591" stroke-width="1.5"/></g><g class="depart"><path d="m87 66 7 9 7-9v-9H87Z" fill="#eec386" stroke="#a97c6f"/><path d="M94 75v31" stroke="#eec386" stroke-width="1.2" stroke-dasharray="3 2"/></g><text x="94" y="133" fill="#d2e8d3" font-size="12" font-family="ui-monospace,monospace">ARRIVAL</text><text x="503" y="133" text-anchor="end" fill="#d2e8d3" font-size="12" font-family="ui-monospace,monospace">30 MIN</text></svg>
   <div class="fields"><label>Minutes before departure<input data-key="interval" type="range" min="2" max="30" value="16"></label><label>Walking time<input data-key="walk" type="range" min="0" max="30" value="8"></label></div><small>Fixed 2-minute example boarding buffer. This is not a real trip prediction.</small></section>`;
  this.#frame=r.querySelector('section');this.#fields=[...r.querySelectorAll('input')];this.#read=r.querySelector('output');
  for(const input of this.#fields)input.addEventListener('input',()=>this.#apply({...this.#data,[input.dataset.key]:+input.value},true));
 }
 connectedCallback(){const init={...this.#data};for(const k in init)if(this.hasAttribute(k))init[k]=+this.getAttribute(k);this.#apply(init);}
 get value(){return {...this.#data,margin:this.#data.interval-this.#data.walk-2};}
 set value(v){if(v&&typeof v==='object')this.#apply({...this.#data,...v});}
 #apply(data,user=false){
  const interval=Number.isFinite(data.interval)?clamp(Math.round(data.interval),2,30):this.#data.interval,walk=Number.isFinite(data.walk)?clamp(Math.round(data.walk),0,30):this.#data.walk;
  const changed=interval!==this.#data.interval||walk!==this.#data.walk;this.#data={interval,walk};
  for(const input of this.#fields){const k=input.dataset.key;input.value=String(this.#data[k]);input.setAttribute('aria-valuetext',this.#data[k]+' minutes');}
  this.#frame.style.setProperty('--walk',String(walk/30));this.#frame.style.setProperty('--interval',String(interval/30));this.#frame.style.setProperty('--band',String(Math.min(1,(walk+2)/30)));
  const m=this.value.margin;this.#read.value=m<0?(-m)+' min short':m+' min margin';
  if(user&&changed)this.dispatchEvent(new CustomEvent('monsoon-change',{detail:this.value,bubbles:true,composed:true}));
 }
}
if(!customElements.get(tag))customElements.define(tag,MonsoonConnectionMargin);
