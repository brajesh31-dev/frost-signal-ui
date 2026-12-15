import {spawn} from "node:child_process";
import {mkdir,mkdtemp,readFile,rm,writeFile} from "node:fs/promises";
import {tmpdir} from "node:os";
import {join,resolve,sep} from "node:path";
import {createServer} from "node:http";
import assert from "node:assert/strict";
const browserPath=process.env.CHROMIUM_BIN||"chromium";
const root=resolve("site"),sleep=ms=>new Promise(r=>setTimeout(r,ms));
const dir=await mkdtemp(join(tmpdir(),"frost-browser-"));
const server=createServer(async(req,res)=>{
 try{
  const pathname=new URL(req.url,"http://localhost").pathname;
  let path=resolve(root,"."+decodeURIComponent(pathname)+(pathname.endsWith("/")?"index.html":""));
  if(!path.startsWith(root+sep))return res.writeHead(403).end();
  const body=await readFile(path);
  const types={html:"text/html",css:"text/css",js:"text/javascript",svg:"image/svg+xml"};
  res.writeHead(200,{"Content-Type":types[path.split(".").pop()]||"text/plain"}).end(body);
 }catch{res.writeHead(404).end()}
});
await new Promise(r=>server.listen(0,"127.0.0.1",r));
const base="http://127.0.0.1:"+server.address().port;
const browser=spawn(browserPath,["--no-sandbox","--headless","--disable-dev-shm-usage","--user-data-dir="+dir,"--remote-debugging-port=0","about:blank"],{stdio:"ignore"});
let socket,seq=0;const slots=new Map(),errors=[];
try{
 const port=await (async()=>{for(let j=0;j<100;j++){try{return (await readFile(join(dir,"DevToolsActivePort"),"utf8")).split("\n")[0]}catch{await sleep(70)}}throw Error("Chromium did not start")})();
 const [tab]=await(await fetch("http://127.0.0.1:"+port+"/json/list")).json();
 socket=new WebSocket(tab.webSocketDebuggerUrl);
 await new Promise((ok,fail)=>{socket.addEventListener("open",ok,{once:true});socket.addEventListener("error",fail,{once:true})});
 socket.addEventListener("message",e=>{const m=JSON.parse(e.data);if(m.method==="Runtime.exceptionThrown")errors.push(m.params.exceptionDetails.text);if(slots.has(m.id)){const [ok,fail]=slots.get(m.id);slots.delete(m.id);m.error?fail(Error(m.error.message)):ok(m.result)}});
 const cdp=(method,params={})=>new Promise((ok,fail)=>{const id=++seq;slots.set(id,[ok,fail]);socket.send(JSON.stringify({id,method,params}))});
 const expr=async expression=>{const r=await cdp("Runtime.evaluate",{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);return r.result.value};
 const go=async (route,tag)=>{await cdp("Page.navigate",{url:base+route});for(let j=0;j<100;j++){try{if(await expr("location.pathname==="+JSON.stringify(route)+" && !!customElements.get("+JSON.stringify(tag)+") && !!document.querySelector("+JSON.stringify(tag)+")?.shadowRoot"))return}catch{}await sleep(40)}throw Error("Route not ready: "+route)};
 const key=async(key,code=key,v=0)=>{for(const type of ["keyDown","keyUp"])await cdp("Input.dispatchKeyEvent",{type,key,code,windowsVirtualKeyCode:v,nativeVirtualKeyCode:v})};
 const inspect=(m,s)=>expr("(()=>{const e=document.querySelector('frost-"+m+"');const b=e.shadowRoot.querySelector('input,button,select');return "+s+"})()");




 const evidence=process.env.FROST_MOTION_EVIDENCE;
 if(evidence)await mkdir(evidence,{recursive:true});
 const snapshot=async(name,tag)=>{
  if(!evidence)return;
  const clip=await expr("(()=>{const r=document.querySelector("+JSON.stringify(tag)+").getBoundingClientRect();return {x:scrollX+r.x,y:scrollY+r.y,width:r.width,height:r.height,scale:1}})()");
  const shot=await cdp("Page.captureScreenshot",{format:"png",captureBeyondViewport:true,clip});
  await writeFile(join(evidence,name+".png"),Buffer.from(shot.data,"base64"));
 };
 const modes=["flap","dial","marker","band","tally","clock","window","trim"];
 const deep=(m,s)=>expr("(async()=>{const e=document.querySelector('frost-"+m+"');const rt=e.shadowRoot;const q=n=>rt.querySelector(n);"+s+"})()");
 const style=(m,s,p)=>deep(m,"return getComputedStyle(q("+JSON.stringify(s)+"))."+p);
 const opacity=async(m,s)=>Number(await style(m,s,"opacity"));
 const waitFor=async(fn,ms=1600,message="visual state timed out")=>{const at=Date.now();while(Date.now()-at<ms){const v=await fn();if(v)return v;await sleep(23)}throw Error(message)};
 const press=type=>cdp("Input.dispatchKeyEvent",{type,key:" ",code:"Space",windowsVirtualKeyCode:32,nativeVirtualKeyCode:32});
 await cdp("Runtime.enable");
 await cdp("Emulation.setDeviceMetricsOverride",{width:1280,height:960,deviceScaleFactor:1,mobile:false});
 await go("/","frost-flap");
 assert.equal(await expr("document.querySelectorAll('main>section').length"),8);
 const marker=await(await fetch(base+"/version.json")).json();
 assert.equal(marker.version,JSON.parse(await readFile("package.json","utf8")).version);
 assert.equal(marker.sha,process.env.GITHUB_SHA||null);
 await deep("flap","window.changes=[];e.addEventListener('frost-value-change',ev=>changes.push(ev.detail.value));q('#a').focus()");
 await press("keyDown");
 await waitFor(async()=>Number((await style("flap",".latch","transform")).split(",").at(-2))>13,2400,"held buckle should preload");
 await sleep(150);
 assert.equal(await inspect("flap","e.value"),0);
 assert.equal(await opacity("flap",".draft"),0);
 await snapshot("01-flap-desktop-preload","frost-flap");
 await press("keyUp");
 assert.equal(await inspect("flap","e.value"),1);
 assert.equal(await inspect("flap","b.getAttribute('aria-pressed')"),"true");
 assert.equal(await opacity("flap",".powder"),0);
 await waitFor(async()=>await opacity("flap",".powder")>.65,2200,"no powder crest measured after long hold");
 await snapshot("02-flap-desktop-crest","frost-flap");
 await waitFor(async()=>await opacity("flap",".powder")===0);
 assert.equal(await opacity("flap",".draft"),.63);
 await snapshot("03-flap-desktop-settled","frost-flap");
 await key(" ","Space",32);
 await waitFor(async()=>await opacity("flap",".draft")===0);
 await key(" ","Space",32);
 let short=0;
 const until=Date.now()+1220;
 while(Date.now()<until){short=Math.max(short,await opacity("flap",".powder"));await sleep(24)}
 assert.ok(short>.23&&short<.65,"a short hold must produce a milder powder crest: "+short);
 assert.deepEqual(await expr("changes"),[1,0,1]);
 await go("/dial/","frost-dial");
 // The exact Chromium compositor remains real; only this control's frame
 // timestamps are stepped deterministically to guarantee intermediate evidence.
 const motion=await deep("dial",`
  const raf=window.requestAnimationFrame,caf=window.cancelAnimationFrame;
  const oldNow=Object.getOwnPropertyDescriptor(performance,"now");
  const jobs=new Map(),angles=[];let id=0,now=performance.now(),peak=0;
  try{
   window.requestAnimationFrame=fn=>{jobs.set(++id,fn);return id};
   window.cancelAnimationFrame=n=>jobs.delete(n);
   Object.defineProperty(performance,"now",{value:()=>now,configurable:true});
   e.value=90;
   for(let i=0;i<52&&jobs.size;i++){
    now+=16;const batch=[...jobs.values()];jobs.clear();for(const fn of batch)fn(now);
    const m=new DOMMatrixReadOnly(getComputedStyle(q(".needle")).transform);
    angles.push(Math.atan2(m.m12,m.m11)*180/Math.PI);
    peak=Math.max(Number(getComputedStyle(q(".needle-halo")).opacity),peak);
   }
   return {angles,peak,remaining:jobs.size};
  }finally{window.requestAnimationFrame=raf;window.cancelAnimationFrame=caf;if(oldNow)Object.defineProperty(performance,"now",oldNow);else delete performance.now}
 `);
 assert.equal(motion.remaining,0);
 assert.ok(motion.angles.length>20&&motion.angles.every(Number.isFinite));
 assert.ok(motion.angles.some(a=>a>104),"analog needle should overshoot");
 assert.ok(Math.abs(motion.angles.at(-1)-101.6)<.06,"analog needle should settle exactly");
 assert.ok(motion.peak>.75,"larger change should give a visible dial crest");
 await snapshot("04-dial-desktop-settled","frost-dial");
 await go("/clock/","frost-clock");
 await deep("clock","window.changes=[];e.addEventListener('frost-value-change',ev=>changes.push(ev.detail.value));q('#a').focus()");
 await key(" ","Space",32);await waitFor(async()=>await inspect("clock","e.value")>=37,2300,"clock did not advance");
 await key(" ","Space",32);
 const at=await inspect("clock","e.value"),position=await style("clock",".clock-hand","transform");
 await sleep(250);
 assert.equal(await inspect("clock","e.value"),at);
 assert.equal(await style("clock",".clock-hand","transform"),position);
 await snapshot("05-clock-desktop-paused","frost-clock");
 await key(" ","Space",32);
 await waitFor(async()=>await inspect("clock","e.value")===100,4200,"clock did not complete");
 assert.equal(await opacity("clock",".bell"),0);
 assert.deepEqual(await expr("changes"),[100]);
 await deep("clock","q('#b').focus()"); await key(" ","Space",32);
 assert.deepEqual(await expr("changes"),[100,0]);
 await cdp("Emulation.setDeviceMetricsOverride",{width:390,height:844,deviceScaleFactor:2,mobile:true});
 await cdp("Emulation.setTouchEmulationEnabled",{enabled:true,maxTouchPoints:1});
 await go("/flap/","frost-flap");
 await deep("flap","q('#a').scrollIntoView({block:'center'})");
 const pt=await deep("flap","const r=q('#a').getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2}");
 await cdp("Input.dispatchTouchEvent",{type:"touchStart",touchPoints:[pt]}); await sleep(165);
 await cdp("Input.dispatchTouchEvent",{type:"touchCancel",touchPoints:[]});
 assert.equal(await inspect("flap","e.value"),0);
 await waitFor(async()=>await style("flap",".latch","transform")==="matrix(1, 0, 0, 1, 0, 0)");
 await cdp("Input.dispatchTouchEvent",{type:"touchStart",touchPoints:[pt]});
 await cdp("Input.dispatchTouchEvent",{type:"touchEnd",touchPoints:[]});
 assert.equal(await inspect("flap","e.value"),1);
 await waitFor(async()=>await opacity("flap",".powder")>.2);
 await snapshot("06-flap-mobile-crest","frost-flap");
 await cdp("Emulation.setEmulatedMedia",{features:[{name:"prefers-reduced-motion",value:"reduce"}]});
 for(const m of modes){
  await go("/"+m+"/","frost-"+m);
  assert.equal(await expr("document.documentElement.scrollWidth <= innerWidth"),true,m);
  assert.equal(await expr(JSON.stringify(modes)+".filter(m=>customElements.get('frost-'+m)).length"),1,m);
  await deep(m,"q('#a').focus()");
  if(m==="flap"){await key(" ","Space",32);assert.equal(await inspect(m,"e.value"),1);assert.equal(await opacity(m,".powder"),0);assert.equal(await opacity(m,".draft"),.63);await snapshot("07-flap-mobile-reduced","frost-flap");}
  if(m==="dial"){await key("End","End",35);assert.equal(await inspect(m,"e.value"),100);}
  if(m==="marker"){await key("End","End",35);await key("Enter","Enter",13);assert.equal(await inspect(m,"e.value"),2);assert.equal(await style(m,".cards","transitionDuration"),"0s");}
  if(m==="band"){await key("End","End",35);assert.deepEqual(await inspect(m,"e.value"),[74,74]);await deep(m,"q('#b').focus()");await key("End","End",35);assert.deepEqual(await inspect(m,"e.value"),[74,100]);}
  if(m==="tally"){for(let i=0;i<4;i++)await key(" ","Space",32);assert.equal(await inspect(m,"e.value"),4);assert.equal(await deep(m,"return q('#a').disabled"),true);}
  if(m==="clock"){await deep(m,"e.value=56");assert.equal(await deep(m,"return q('progress').value"),56);assert.equal(await opacity(m,".bell"),0);}
  if(m==="window"){await key(" ","Space",32);await deep(m,"rt.querySelectorAll('input[data-bit]')[2].focus()");await key(" ","Space",32);assert.equal(await inspect(m,"e.value"),4);}
  if(m==="trim"){await key("End","End",35);assert.equal(await inspect(m,"e.value"),100);assert.equal(await style(m,".right","strokeWidth"),"3px");}
 }
 await go("/examples/cabin-panel/","frost-dial");
 assert.equal(await expr("document.querySelector('#value').textContent"),"Warmth target: 36%; open windows: left.");
 await deep("dial","q('#a').focus()");
 await key("End","End",35);
 assert.equal(await expr("document.querySelector('#value').textContent"),"Warmth target: 100%; open windows: left.");
 assert.equal(await expr("document.querySelector('#status').textContent"),"Native warmth target changed.");
 await deep("window","rt.querySelectorAll('input[data-bit]')[1].focus()");
 await key(" ","Space",32);
 assert.equal(await expr("document.querySelector('#value').textContent"),"Warmth target: 100%; open windows: left, middle.");
 await expr("document.querySelector('#restore').click()");
 assert.equal(await expr("document.querySelector('#value').textContent"),"Warmth target: 36%; open windows: left.");
 assert.equal(await expr("document.querySelector('#status').textContent"),"Initial settings restored.");
 assert.equal(await expr("document.documentElement.scrollWidth <= innerWidth"),true);
 assert.deepEqual(errors,[]);
 console.log("Chromium: nine routes and exact Pages identity; flap hold/tap/cancel, deterministic dial poses, clock pause/resume, 390px native keyboard/touch and reduced motion.");
}finally{
 socket?.close();browser.kill();server.close();await sleep(200);await rm(dir,{recursive:true,force:true,maxRetries:3});
}
