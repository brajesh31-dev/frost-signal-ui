const cap=(n,min,max)=>Math.max(min,Math.min(max,n));
const unit=n=>cap(n,0,1);
const part=(n,a,b)=>unit((n-a)/(b-a));
const mix=(a,b,t)=>a+(b-a)*t;
const ease=t=>1-(1-t)**3;
const smooth=t=>t*t*(3-2*t);
const pulse=(n,a,b)=>n<=a||n>=b?0:Math.sin(Math.PI*part(n,a,b))**2;
const num=(v,last,max)=>(typeof v==='number'||typeof v==='string')&&String(v).trim()!==''&&Number.isFinite(Number(v))?cap(Math.round(Number(v)),0,max):last;
class FrostControl extends HTMLElement{
 static observedAttributes=['value','disabled'];
 #value=0;#pose={};
 #field;#fields;#out;#art;
 #reduced=matchMedia('(prefers-reduced-motion: reduce)');
 #motion=0;#time=0;#running=false;
 #held=NaN;#armed=-Infinity;#effort=.45;
 #motionChange=()=>this.#snap();
 constructor(){
  super();this.attachShadow({mode:'open'});
  this.shadowRoot.innerHTML=`<style>:host{display:block;color:#f1f7f5;font:500 .94rem/1.48 system-ui,sans-serif}article{overflow:hidden;border:1px solid #839fa8;border-radius:15px;background:linear-gradient(145deg,#405669,#263948 72%)}svg{display:block;width:100%;aspect-ratio:2/1;background:#293d4c}.label{fill:#dfeaea;font:12px monospace}.steel{fill:url(#metal);stroke:#c2d0cf;stroke-width:2}.panel{padding:1rem 1.12rem}h2{font:600 1.42rem/1.15 Georgia,serif;margin:0}p{color:#dce9e8;margin:.35rem 0 .72rem}fieldset{border:0;padding:0;margin:0;min-inline-size:0;display:flex;flex-wrap:wrap;gap:.5rem .8rem;align-items:center}label{display:flex;align-items:center;gap:.45rem}input{accent-color:#e8ba89;max-width:100%;min-height:44px}input[type=range]{width:clamp(88px,30vw,150px)}button,select{color:#fff1de;background:#2a3d4b;border:1px solid #acb9bc;border-radius:8px;padding:.45rem .74rem;min-height:44px;font:inherit}button:disabled{opacity:.58}progress{max-width:100%;accent-color:#f0bc87}:is(button,select,input):focus-visible{outline:3px solid #ffd295;outline-offset:4px}output{color:#f3d9b6;display:block;font-size:.83rem;margin-top:.55rem;letter-spacing:.08em}.needle{transform-origin:360px 180px}.clock-hand{transform-origin:360px 175px}.lever{transform-origin:475px 176px}.weight{transform-origin:360px 126px}.cards{transition:transform 620ms cubic-bezier(.22,.89,.24,1)}.w1,.w2,.w4{transition:opacity 380ms ease}@media(prefers-reduced-motion:reduce){.cards,.w1,.w2,.w4{transition:none}}</style><article><svg viewBox="0 0 720 360" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs>
<linearGradient id="night" x2="0" y2="1"><stop stop-color="#3e566b"/><stop offset=".55" stop-color="#263b50"/><stop offset="1" stop-color="#17282e"/></linearGradient>
<linearGradient id="metal"><stop stop-color="#4c6266"/><stop offset=".27" stop-color="#92a79f"/><stop offset=".42" stop-color="#becbc2"/><stop offset=".58" stop-color="#627d7f"/><stop offset="1" stop-color="#a1927b"/></linearGradient>
<linearGradient id="glass" x1="0" y1="1" x2="1" y2="0"><stop stop-color="#233a4a"/><stop offset=".42" stop-color="#527685"/><stop offset=".53" stop-color="#34586b"/><stop offset="1" stop-color="#8facb5"/></linearGradient>
<linearGradient id="snow" x2="0" y2="1"><stop stop-color="#e9fbfa"/><stop offset=".45" stop-color="#b6dfe2"/><stop offset="1" stop-color="#7797a5"/></linearGradient>
<linearGradient id="ember" x2="0" y2="1"><stop stop-color="#ffdc9c"/><stop offset=".53" stop-color="#d28e61"/><stop offset="1" stop-color="#81594f"/></linearGradient>
<radialGradient id="frost-light"><stop stop-color="#e0f6f8" stop-opacity=".73"/><stop offset="1" stop-color="#bbe5ee" stop-opacity="0"/></radialGradient>
<pattern id="cloth" width="7" height="7" patternUnits="userSpaceOnUse"><rect width="7" height="7" fill="#687787"/><path d="M0 7L7 0m-7 0L7 7" stroke="#b6c5df" stroke-opacity=".24"/><path d="M0 3h7m-3-3v7" stroke="#2e4350" stroke-opacity=".26"/></pattern>
<pattern id="textile" width="11" height="11" patternUnits="userSpaceOnUse"><rect width="11" height="11" fill="#4e6575"/><path d="M0 0h11m0 .5v11m-11-3h11" stroke="#b6d2d6" stroke-opacity=".27"/></pattern>
<pattern id="grid" width="26" height="26" patternUnits="userSpaceOnUse"><path d="M0 .5h26m-25.5 0v26" stroke="#d1e2e2" opacity=".13"/><circle cx="1" cy="1" r="1.2" fill="#c6d9d7" opacity=".49"/></pattern>
<clipPath id="door"><rect x="210" y="98" width="300" height="171" rx="7"/></clipPath><clipPath id="marker"><rect x="224" y="102" width="272" height="146" rx="7"/></clipPath>
</defs>
<rect x="4" y="4" width="712" height="352" rx="18" fill="url(#night)" stroke="#8ba7b0" stroke-width="2"/><rect x="17" y="17" width="686" height="326" rx="12" fill="url(#grid)" stroke="#718b98"/>
<path d="M31 81V31h52m554 0h52v50m0 197v52h-52m-554 0H31v-52" stroke="#d7bb96" stroke-width="2" fill="none"/>
<path d="M18 296l79-63 21 14 29-23 53 35 51-40 43 67 74-38 47 42 49-33 58 26 42-31 51 36 88-69v103H18z" fill="#8ba9b5" opacity=".14"/>
<path d="M26 285q109-18 184-12t153-2 148 5 175-4m-646 25q115-13 211-4t178 1 256-6" stroke="#b5d4d7" opacity=".32" fill="none"/>
<path d="M80 100l15 12-2 13m2-13 13-2m549-17-15 14 1 13m-1-13-14-2M69 256l14-10 14 4m-14-4 2-12m569 15-14-9-17 5m17-5 1-11" stroke="#d3e7e6" opacity=".38" stroke-width="1.5" fill="none"/>
<rect x="44" y="43" width="242" height="25" rx="4" fill="#2a4052" stroke="#7897a2"/><text x="56" y="60" class="label" letter-spacing="2">FROST SIGNAL / CABIN 06</text><circle cx="360" cy="175" r="108" class="steel"/><circle cx="360" cy="175" r="98" fill="url(#glass)"/><circle cx="360" cy="175" r="80" fill="#203746" stroke="#9dbac7" stroke-width="5" stroke-dasharray="3 8"/><circle cx="360" cy="175" r="57" fill="none" stroke="#819aaa" opacity=".45" stroke-width="8"/><circle class="arc" cx="360" cy="175" r="57" pathLength="100" fill="none" stroke="#e5b37f" stroke-width="8" stroke-linecap="round" transform="rotate(-90 360 175)"/><ellipse class="bell" cx="359" cy="165" rx="106" ry="87" fill="url(#frost-light)"/><g class="clock-hand"><path d="M356 183l4-62 4 62z" fill="#f5d29d"/><circle cx="360" cy="175" r="8" fill="url(#metal)"/></g><text x="49" y="319" class="label" letter-spacing="2">CHECK-IN CLOCK / 06</text></svg><div class="panel"><h2>Check-in Clock</h2><p>Run a short visual check-in, pause it, or return it to the start.</p><fieldset aria-label="Check-in Clock"><button id="a" type="button">Start check-in</button><button id="b" type="button">Reset clock</button><progress value="0" max="100" aria-label="Check-in progress"></progress></fieldset><output aria-hidden="true"></output></div></article>`;
  this.#art=this.shadowRoot.querySelector('svg');this.#field=this.shadowRoot.querySelector('fieldset');this.#out=this.shadowRoot.querySelector('output');this.#fields=[...this.#field.querySelectorAll('button,input,select')];const [a,b]=this.#fields;
  a.addEventListener('click',()=>{this.#running?this.#stop():this.#run();this.#render()});b.addEventListener('click',()=>{this.#stop();this.#set(0,true)});
 }
 connectedCallback(){this.#reduced.addEventListener('change',this.#motionChange);this.#render();this.#snap()}
 disconnectedCallback(){this.#reduced.removeEventListener('change',this.#motionChange);this.#stop();this.#snap()}
 attributeChangedCallback(name,old,raw){if(name==='disabled'){if(this.disabled){this.#stop();this.#snap()}this.#render()}else this.value=raw===null?0:raw}
 get disabled(){return this.hasAttribute('disabled')}
 set disabled(v){this.toggleAttribute('disabled',Boolean(v))}
 get value(){return this.#value}
 set value(v){this.#stop();this.#set(v,false)}
 #set(v,emit){
  const old=this.#value;
  this.#value=num(v,old,100);
  this.#time=this.#value;
  this.#render();
  if(old===this.#value){this.#draw({});return}
  if(!this.isConnected||this.#reduced.matches)this.#snap();else{this.#draw({});}
  if(emit)this.#emit();
 }
 #emit(){this.dispatchEvent(new CustomEvent('frost-value-change',{bubbles:true,composed:true,detail:{value:this.value}}))}
 #render(){const v=this.#value,out=this.#out,[a,b]=this.#fields;this.#field.disabled=this.disabled;a.textContent=this.#running?'Pause check-in':v===0?'Start check-in':v===100?'Run again':'Resume check-in';b.disabled=!this.#running&&!v;this.shadowRoot.querySelector('progress').value=v;out.value=v===100?'CHECK-IN COMPLETE':v+'% · '+(this.#running?'RUNNING':v?'PAUSED':'READY');}
 #draw(m){this.#pose=m;const v=this.#value,q=s=>this.#art.querySelector(s),sty=s=>q(s).style;const t=this.#time/100,reduced=this.#reduced.matches;sty('.arc').strokeDasharray=(t*100)+' 100';sty('.clock-hand').transform='rotate('+((reduced?Math.round(t*4)/4:t)*360)+'deg)';sty('.bell').opacity=String(reduced?0:pulse(t,.63,.98)*.88);}
 #snap(){this.#draw({});}
 #animate(len,draw,rest){
  cancelAnimationFrame(this.#motion);const start=performance.now();
  const tick=now=>{const time=Math.max(0,now-start);if(time>=len){this.#motion=0;this.#draw(rest());return}this.#draw(draw(time));this.#motion=requestAnimationFrame(tick);};
  this.#motion=requestAnimationFrame(tick);
 }
 #stop(){cancelAnimationFrame(this.#motion);this.#motion=0;this.#running=false}
 #run(){
 if(this.#value===100){this.#value=0;this.#time=0}
 const from=this.#time,at=performance.now();this.#running=true;
 const tick=now=>{
  if(!this.#running)return;
  const n=Math.min(100,from+(now-at)/32),old=this.#value;
  this.#time=n;this.#value=Math.floor(n);
  if(n>=100)this.#stop();
  this.#draw({});if(old!==this.#value)this.#render();
  if(n>=100)this.#emit();else this.#motion=requestAnimationFrame(tick);
 };this.#motion=requestAnimationFrame(tick);
}
}
if(!customElements.get('frost-clock'))customElements.define('frost-clock',FrostControl);
export {FrostControl};
