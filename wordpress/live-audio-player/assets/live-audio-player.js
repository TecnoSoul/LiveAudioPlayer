/*! LiveAudioPlayer | MIT | Generated: edit packages/ in https://github.com/TecnoSoul/LiveAudioPlayer */
(()=>{var et=Object.defineProperty;var H=i=>{throw TypeError(i)};var it=(i,s,t)=>s in i?et(i,s,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[s]=t;var G=(i,s,t)=>it(i,typeof s!="symbol"?s+"":s,t),D=(i,s,t)=>s.has(i)||H("Cannot "+t);var e=(i,s,t)=>(D(i,s,"read from private field"),t?t.call(i):s.get(i)),l=(i,s,t)=>s.has(i)?H("Cannot add the same private member more than once"):s instanceof WeakSet?s.add(i):s.set(i,t),o=(i,s,t,a)=>(D(i,s,"write to private field"),a?a.call(i,t):s.set(i,t),t),r=(i,s,t)=>(D(i,s,"access private method"),t);var X=(i,s,t,a)=>({set _(h){o(i,s,h,t)},get _(){return e(i,s,a)}});var st="live-audio-player",z=new Set,S=null;function V(i){for(let s of[...z])s!==i&&s.stop()}function nt(){return!S&&typeof BroadcastChannel=="function"&&(S=new BroadcastChannel(st),S.onmessage=i=>{i.data?.type==="play"&&V(null)},S.unref?.()),S}function q(i){V(i),z.add(i),nt()?.postMessage({type:"play"})}function W(i){z.delete(i)}function J(i,s=!0){if(!s)return 6e4;let t=Math.max(0,i-1);return Math.min(1e3*2**t,3e4)}var lt=()=>globalThis.navigator?.onLine!==!1,d,v,b,p,T,f,x,y,w,R,O,n,I,M,P,B,L,N,K,C=class extends EventTarget{constructor({audio:t=new Audio}={}){super();l(this,n);l(this,d);l(this,v,"");l(this,b,"idle");l(this,p,!1);l(this,T,!1);l(this,f,0);l(this,x,null);l(this,y,null);l(this,w,0);l(this,R,()=>{e(this,p)&&e(this,b)!=="playing"&&r(this,n,M).call(this)});l(this,O,()=>{document.visibilityState==="visible"&&e(this,x)&&r(this,n,M).call(this)});o(this,d,t),e(this,d).preload="none",r(this,n,K).call(this)}get state(){return e(this,b)}get active(){return e(this,p)}get url(){return e(this,v)}get attempts(){return e(this,f)}play(t){if(r(this,n,L).call(this),o(this,v,t||""),o(this,T,!1),o(this,f,0),!e(this,v)){r(this,n,I).call(this,"error");return}q(this),e(this,p)||(globalThis.addEventListener?.("online",e(this,R)),globalThis.document?.addEventListener("visibilitychange",e(this,O))),o(this,p,!0),r(this,n,M).call(this)}stop(){r(this,n,I).call(this,"idle")}toggle(t){e(this,p)&&t===e(this,v)?this.stop():this.play(t)}};d=new WeakMap,v=new WeakMap,b=new WeakMap,p=new WeakMap,T=new WeakMap,f=new WeakMap,x=new WeakMap,y=new WeakMap,w=new WeakMap,R=new WeakMap,O=new WeakMap,n=new WeakSet,I=function(t){o(this,p,!1),W(this),globalThis.removeEventListener?.("online",e(this,R)),globalThis.document?.removeEventListener("visibilitychange",e(this,O)),r(this,n,L).call(this),e(this,d).pause(),e(this,d).removeAttribute("src"),e(this,d).load(),o(this,f,0),r(this,n,N).call(this,t)},M=function(){r(this,n,L).call(this),o(this,w,0),r(this,n,N).call(this,e(this,T)?"reconnecting":"loading"),e(this,d).src=e(this,v),e(this,d).load(),e(this,d).play()?.catch(t=>{t.name==="NotAllowedError"&&this.stop()}),r(this,n,B).call(this,2e4)},P=function(){if(!(!e(this,p)||e(this,x))){if(X(this,f)._++,!e(this,T)&&e(this,f)>3){r(this,n,I).call(this,"error");return}r(this,n,L).call(this),r(this,n,N).call(this,e(this,T)?"reconnecting":"loading"),o(this,x,setTimeout(()=>r(this,n,M).call(this),J(e(this,f),lt())))}},B=function(t){clearTimeout(e(this,y)),o(this,y,setTimeout(()=>r(this,n,P).call(this),t))},L=function(){clearTimeout(e(this,x)),clearTimeout(e(this,y)),o(this,x,null),o(this,y,null)},N=function(t){o(this,b,t),this.dispatchEvent(new Event("change"))},K=function(){let t=e(this,d);t.addEventListener("playing",()=>{e(this,p)&&(r(this,n,L).call(this),o(this,T,!0),o(this,f,0),r(this,n,N).call(this,"playing"))});for(let a of["waiting","stalled"])t.addEventListener(a,()=>{e(this,b)==="playing"&&r(this,n,B).call(this,15e3)});t.addEventListener("timeupdate",()=>{e(this,b)!=="playing"||t.currentTime<=e(this,w)||(o(this,w,t.currentTime),clearTimeout(e(this,y)))}),t.addEventListener("pause",()=>{e(this,p)&&t.paused&&!t.ended&&!t.error&&this.stop()}),t.addEventListener("ended",()=>r(this,n,P).call(this)),t.addEventListener("error",()=>r(this,n,P).call(this))};function ht(i){try{let s=new URL(i),t=s.pathname.match(/^\/stream\/(.+)$/);return t?`${s.origin}/json/stream/${t[1]}`:null}catch{return null}}function Q(i,s){let t=ht(i);if(!t)return()=>{};let a=!1,h=null;async function c(){try{let _=await fetch(t),A=_.ok?await _.json():null;A&&!a&&s({track:A.nowplaying||"",cover:A.coverart||""})}catch{}a||(h=setTimeout(c,15e3))}return c(),()=>{a=!0,clearTimeout(h)}}var Z=`
:host {
  --lap-accent: #4c365a;
  --lap-bg: #fff;
  --lap-thumb-bg: #f0f0f5;
  --lap-text: #1a1a1a;
  --lap-muted: #666680;
  --lap-live: var(--lap-accent);
  --lap-radius: 12px;
  display: block;
  color: var(--lap-text);
  font-family: inherit;
}
:host([hidden]) { display: none; }
:host([theme="dark"]) {
  --lap-bg: #1e1e35;
  --lap-thumb-bg: #16162a;
  --lap-text: #fff;
  --lap-muted: #a0a0c0;
  --lap-live: var(--lap-text);
}
*, *::before, *::after { box-sizing: border-box; }
.player {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px;
  border-radius: var(--lap-radius);
  background: var(--lap-bg);
}
.thumb {
  flex: none;
  width: 64px;
  height: 64px;
  overflow: hidden;
  border-radius: 8px;
  background: var(--lap-thumb-bg);
}
img { display: block; width: 100%; height: 100%; object-fit: cover; }
.thumb[hidden] { display: none; }
.info { flex: 1; min-width: 0; line-height: 1.4; }
.name, .track { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.name { font-size: 15px; font-weight: 600; }
.status { font-size: 12px; color: var(--lap-muted); }
.status.live { font-weight: 600; color: var(--lap-live); }
.track { font-size: 12px; }
.track:empty { display: none; }
button {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: var(--lap-accent);
  color: #fff;
  cursor: pointer;
}
button:hover { filter: brightness(1.15); }
button:focus-visible { outline: 2px solid var(--lap-text); outline-offset: 2px; }
svg { width: 24px; height: 24px; fill: currentColor; }
.spinner {
  width: 22px;
  height: 22px;
  border: 2px solid rgba(255, 255, 255, 0.35);
  border-top-color: #fff;
  border-radius: 50%;
  animation: spin 0.75s linear infinite;
}
@keyframes spin { to { transform: rotate(360deg); } }
@media (prefers-reduced-motion: reduce) { .spinner { animation-duration: 3s; } }
`;var ct='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>',dt='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6h12v12H6z"/></svg>',pt='<span class="spinner"></span>',ut={idle:"Detenido",loading:"Conectando…",playing:"En vivo",reconnecting:"Reconectando…",error:"No se pudo conectar"},ft="Sin conexión. Seguimos intentando…",mt=6;function F(i){try{let{protocol:s,href:t}=new URL(i);return s==="http:"||s==="https:"?t:""}catch{return""}}var m,u,E,g,U,Y,k=class extends HTMLElement{constructor(){super();l(this,g);l(this,m,new C);l(this,u);l(this,E,null);let t=this.attachShadow({mode:"open"});t.innerHTML=`<style>${Z}</style>
      <div class="player" part="player">
        <div class="thumb" hidden><img alt=""></div>
        <div class="info">
          <div class="name"></div>
          <div class="status" role="status"></div>
          <div class="track"></div>
        </div>
        <button type="button" part="button"></button>
      </div>`,o(this,u,Object.fromEntries([".thumb","img",".name",".status",".track","button"].map(a=>[a.replace(".",""),t.querySelector(a)]))),e(this,u).img.addEventListener("error",()=>e(this,u).thumb.hidden=!0),e(this,u).button.addEventListener("click",()=>this.toggle()),e(this,m).addEventListener("change",()=>r(this,g,Y).call(this)),r(this,g,Y).call(this)}disconnectedCallback(){e(this,m).stop()}attributeChangedCallback(t,a,h){a!==h&&(t==="stream-url"&&e(this,m).active&&e(this,m).stop(),t==="station-name"&&r(this,g,Y).call(this),t==="station-image"&&r(this,g,U).call(this,h),t==="accent-color"&&this.style.setProperty("--lap-accent",h))}toggle(){e(this,m).toggle(F(this.getAttribute("stream-url")))}};m=new WeakMap,u=new WeakMap,E=new WeakMap,g=new WeakSet,U=function(t){let{thumb:a,img:h}=e(this,u),c=F(t);h.getAttribute("src")!==c&&(a.hidden=!c,c?h.src=c:h.removeAttribute("src"))},Y=function(){let{name:t,status:a,button:h}=e(this,u),{state:c,active:_,attempts:A}=e(this,m),$=this.getAttribute("station-name")||"Radio";t.textContent=$,a.textContent=c==="reconnecting"&&A>=mt?ft:ut[c],a.classList.toggle("live",c==="playing"),h.innerHTML=c==="playing"?dt:_?pt:ct,h.setAttribute("aria-label",`${_?"Detener":"Reproducir"} ${$}`),_&&!e(this,E)?o(this,E,Q(e(this,m).url,({track:tt,cover:j})=>{e(this,u).track.textContent=tt,F(j)&&r(this,g,U).call(this,j)})):!_&&e(this,E)&&(e(this,E).call(this),o(this,E,null),e(this,u).track.textContent="",r(this,g,U).call(this,this.getAttribute("station-image")))},G(k,"observedAttributes",["stream-url","station-name","station-image","accent-color"]);customElements.get("live-audio-player")||customElements.define("live-audio-player",k);})();
