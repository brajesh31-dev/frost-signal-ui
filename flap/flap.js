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
<rect x="44" y="43" width="242" height="25" rx="4" fill="#2a4052" stroke="#7897a2"/><text x="56" y="60" class="label" letter-spacing="2">FROST SIGNAL / CABIN 06</text><rect x="196" y="87" width="328" height="193" rx="16" class="steel"/><rect x="205" y="96" width="310" height="175" rx="9" fill="url(#night)"/><path d="M211 235l70-50 38 20 71-72 50 35 72-43v142H211z" fill="#425a6f"/><path d="M213 258q85-16 116-5t75-1 107-1" stroke="#d4e7ef" stroke-opacity=".5" fill="none"/><ellipse class="draft" cx="361" cy="196" rx="150" ry="82" fill="url(#frost-light)"/><g clip-path="url(#door)"><g class="flap"><path d="M210 95h300v163l-38 14H247l-37-15z" fill="url(#cloth)" stroke="#a8b6c4" stroke-width="2"/><path d="M216 114h289m-289 15h289m-289 99h289m-289 19h289" stroke="#102a39" stroke-opacity=".5" stroke-width="4"/><path d="M227 101v149m254-149v149" stroke="#d6d4c9" stroke-dasharray="3 4"/><path d="M351 95h18v165h-18z" fill="#354455"/><rect class="latch" x="334" y="145" width="53" height="26" rx="6" fill="url(#metal)" stroke="#e2d0a7"/><rect x="341" y="152" width="38" height="10" rx="3" fill="#25394b"/><path d="M229 254h253" stroke="#aebcc1" opacity=".59"/></g></g><path d="M204 99h311v172H204z" fill="none" stroke="url(#metal)" stroke-width="6"/><g class="powder" fill="none" stroke="#e5f2ef" stroke-width="2.2" stroke-linecap="round"><path d="M255 251q41-11 98 0t108 1m-180 12q60-13 93-3t71 0"/><path d="M261 245l-12-8m188 10l16-7m-64 8l14-11m-98 14l-8-9"/></g><text x="49" y="319" class="label" letter-spacing="2">SHELTER FLAP / 01</text></svg><div class="panel"><h2>Shelter Flap</h2><p>Hold to load the buckle; release to lift the insulated flap.</p><fieldset aria-label="Shelter Flap"><button id="a" type="button" aria-pressed="false">Lift flap</button></fieldset><output aria-hidden="true"></output></div></article>`;
  this.#art=this.shadowRoot.querySelector('svg');this.#field=this.shadowRoot.querySelector('fieldset');this.#out=this.shadowRoot.querySelector('output');this.#fields=[...this.#field.querySelectorAll('button,input,select')];const [a,b]=this.#fields;
  a.addEventListener('pointerdown',()=>this.#hold());a.addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter')this.#hold()});a.addEventListener('pointerup',()=>this.#arm());a.addEventListener('keyup',e=>{if(e.key===' '||e.key==='Enter')this.#arm()});for(const event of ['blur','pointercancel','pointerleave'])a.addEventListener(event,()=>this.#abort());a.addEventListener('click',()=>this.#set(1-this.#value,true));
 }
 connectedCallback(){this.#reduced.addEventListener('change',this.#motionChange);this.#render();this.#snap()}
 disconnectedCallback(){this.#reduced.removeEventListener('change',this.#motionChange);this.#stop();this.#snap()}
 attributeChangedCallback(name,old,raw){if(name==='disabled'){if(this.disabled){this.#stop();this.#snap()}this.#render()}else this.value=raw===null?0:raw}
 get disabled(){return this.hasAttribute('disabled')}
 set disabled(v){this.toggleAttribute('disabled',Boolean(v))}
 get value(){return this.#value}
 set value(v){this.#set(v,false)}
 #set(v,emit){
  const old=this.#value;
  this.#value=num(v,old,1);
  
  this.#render();
  if(old===this.#value){return}
  if(!this.isConnected||this.#reduced.matches)this.#snap();else{this.#arm();const effort=performance.now()-this.#armed<255?this.#effort:.45;this.#armed=-Infinity;const from={...this.#pose},open=Boolean(this.#value);this.#animate(open?1080:780,ms=>({open:mix(from.open??old,this.#value,ease(part(ms,open?99:0,open?633:510))),light:mix(from.light??old,this.#value,smooth(part(ms,open?337:0,open?771:480))),wake:(open?(.29+.7*effort):.23*(from.wake??0))*pulse(ms,open?419:28,open?1023:562),tension:(from.tension??0)*(1-part(ms,0,326))}),()=>({open:this.#value,light:this.#value}));}
  if(emit)this.#emit();
 }
 #emit(){this.dispatchEvent(new CustomEvent('frost-value-change',{bubbles:true,composed:true,detail:{value:this.value}}))}
 #render(){const v=this.#value,out=this.#out,[a,b]=this.#fields;this.#field.disabled=this.disabled;a.setAttribute('aria-pressed',String(Boolean(v)));out.value=v?'FLAP LIFTED':'FLAP CLOSED';a.textContent=v?'Lower flap':'Lift flap';}
 #draw(m){this.#pose=m;const v=this.#value,q=s=>this.#art.querySelector(s),sty=s=>q(s).style;const o=m.open??v,air=m.light??v,w=m.wake??0;sty('.flap').transform='translateY('+(-o*145)+'px)';sty('.latch').transform='translateX('+((m.tension??0)*16)+'px)';sty('.draft').opacity=String(unit(air*.63));sty('.powder').opacity=String(unit(w));sty('.powder').transform='translateY('+((1-w)*9)+'px)';}
 #snap(){cancelAnimationFrame(this.#motion);this.#motion=0;this.#held=NaN;this.#draw({});}
 #animate(len,draw,rest){
  cancelAnimationFrame(this.#motion);const start=performance.now();
  const tick=now=>{const time=Math.max(0,now-start);if(time>=len){this.#motion=0;this.#draw(rest());return}this.#draw(draw(time));this.#motion=requestAnimationFrame(tick);};
  this.#motion=requestAnimationFrame(tick);
 }
 #stop(){cancelAnimationFrame(this.#motion);this.#motion=0;this.#running=false}
 #hold(){
 if(this.disabled||this.#value||this.#reduced.matches||Number.isFinite(this.#held))return;
 const at=performance.now();this.#held=at;
 const tick=now=>{if(this.#held!==at)return;const tension=part(now-at,0,540);this.#draw({...this.#pose,tension});if(tension<1)requestAnimationFrame(tick)};
 requestAnimationFrame(tick);
}
#arm(){
 if(!Number.isFinite(this.#held))return;
 this.#effort=.45+.55*part(performance.now()-this.#held,0,540);
 const mark=this.#armed=performance.now();this.#held=NaN;
 setTimeout(()=>{if(this.#armed===mark&&!this.#value){this.#armed=-Infinity;this.#draw({...this.#pose,tension:0})}},260)
}
#abort(){
 if(!Number.isFinite(this.#held))return;
 this.#held=NaN;this.#armed=-Infinity;
 if(!this.#motion){const from=this.#pose.tension??0;this.#animate(195,ms=>({...this.#pose,tension:from*(1-part(ms,0,193))}),()=>({}))}
}
}
if(!customElements.get('frost-flap'))customElements.define('frost-flap',FrostControl);
export {FrostControl};
