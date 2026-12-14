const tag='monsoon-platform-switch';
const allowed=['A','B','C'];
export class MonsoonPlatformSwitch extends HTMLElement{
 #active='A';#preview='A';#panel;#select;#ok;#cancel;#read;
 constructor(){
  super();const r=this.attachShadow({mode:'open'});
  const doors=allowed.map((p,i)=>'<g class="gate" data-platform="'+p+'" transform="translate('+(128+i*171)+' 0)"><rect x="-59" y="47" width="117" height="80" rx="11" fill="#3b3d51" stroke="#b5a8b0"/><path d="M-46 51h91v72H-46z" fill="url(#pane)"/><circle class="light" cy="36" r="5"/><text y="98" text-anchor="middle">'+p+'</text><path d="M0 118v22" stroke="#bfc6bc" opacity=".7"/></g>').join('');
  r.innerHTML=`<style>
   :host{display:block;color:#eee8f1;font:15px/1.5 system-ui,sans-serif}section{background:linear-gradient(146deg,#504b60,#313b4a 68%);border:1px solid #aaa3af;border-radius:16px;padding:clamp(13px,4vw,25px);box-shadow:inset 0 0 0 4px #c1b9c325,0 12px 30px #25283783}header{display:flex;gap:.38em;justify-content:space-between;flex-wrap:wrap;color:#e3d5e2;font:750 .73rem ui-monospace,monospace;letter-spacing:.09em}output{color:#f5d6b5}
   svg{display:block;width:100%;margin:13px 0;border:1px solid #b2a5b984;border-radius:10px;background:#253340}text{font:700 28px ui-monospace,monospace;fill:#c8cedb}.light{fill:#718998;transition:fill 295ms}.gate[data-preview] .light{fill:#eac693}.gate[data-active] .light{fill:#c5e2b2}.branch{transform:translateX(calc(var(--active,0)*171px));transition:transform 535ms cubic-bezier(.16,.7,.17,1.17)}label{display:block;font-weight:700}button,select{font:inherit;min-height:44px;color:#fff0df;background:#55556b;border:1px solid #bfadc4;border-radius:7px;padding:0 .6em}button{cursor:pointer}button[aria-disabled=true]{opacity:.53;cursor:default}button:focus-visible,select:focus-visible{outline:2px solid #fff;outline-offset:3px}.controls{display:flex;flex-wrap:wrap;gap:.5rem;align-items:end}select{display:block;margin-top:4px}p{color:#d6d0dd;font-size:.86rem}
   @media(prefers-reduced-motion:reduce){.light,.branch{transition:none}}
   </style><section><header><span>MT / 03 · PLATFORM SWITCH</span><output role="status" aria-live="polite"></output></header><svg viewBox="0 0 596 176" aria-hidden="true"><defs><linearGradient id="frame" x2=".72" y2="1"><stop stop-color="#6f7081"/><stop offset="1" stop-color="#374354"/></linearGradient><linearGradient id="pane"><stop stop-color="#5b6177"/><stop offset=".6" stop-color="#3d5264"/><stop offset="1" stop-color="#4e4b61"/></linearGradient><pattern id="tint" width="17" height="19" patternUnits="userSpaceOnUse"><path d="m1 17 5-12m6 13 3-8" stroke="#bac7c7" stroke-width=".73" opacity=".29"/></pattern></defs><rect x="24" y="21" width="548" height="136" rx="17" fill="url(#frame)" stroke="#c0b4c6"/><rect x="29" y="27" width="538" height="124" rx="12" fill="url(#tint)"/>${doors}<path d="M87 142h425" stroke="#acbcca" opacity=".63"/><g class="branch"><path d="m120 143 8-9 8 9-8 8Z" fill="#b4d8b3" stroke="#d8f0c0"/></g></svg>
   <div class="controls"><label>Stage a platform<select aria-label="Stage a platform"><option>A</option><option>B</option><option>C</option></select></label><button class="apply" type="button">Confirm switch</button><button class="cancel" type="button">Cancel preview</button></div>
   <p>The example route stays on its current platform until you confirm. Cancel discards a staged change.</p></section>`;
  this.#panel=r.querySelector('section');this.#select=r.querySelector('select');this.#ok=r.querySelector('.apply');this.#cancel=r.querySelector('.cancel');this.#read=r.querySelector('output');
  this.#select.addEventListener('change',()=>{this.#preview=this.#select.value;this.#sync();});
  this.#cancel.addEventListener('click',()=>{this.#preview=this.#active;this.#sync();});
  this.#ok.addEventListener('click',()=>{
   if(this.#active===this.#preview)return;
   const previous=this.#active;this.#active=this.#preview;this.#sync();
   this.dispatchEvent(new CustomEvent('monsoon-change',{detail:{platform:this.#active,previous},bubbles:true,composed:true}));
  });
 }
 connectedCallback(){this.value=this.getAttribute('value')??this.#active;}
 get value(){return this.#active;}
 set value(v){if(!allowed.includes(v))return;this.#active=v;this.#preview=v;this.#sync();}
 #sync(){
  this.#select.value=this.#preview;this.#panel.style.setProperty('--active',String(allowed.indexOf(this.#active)));
  for(const door of this.#panel.querySelectorAll('[data-platform]')){
   door.toggleAttribute('data-active',door.dataset.platform===this.#active);
   door.toggleAttribute('data-preview',door.dataset.platform===this.#preview&&this.#active!==this.#preview);
  }
  for(const b of [this.#ok,this.#cancel])b.setAttribute('aria-disabled',String(this.#active===this.#preview));
  this.#read.value='Platform '+this.#active+(this.#preview!==this.#active?' · '+this.#preview+' staged':' · confirmed');
 }
}
if(!customElements.get(tag))customElements.define(tag,MonsoonPlatformSwitch);
