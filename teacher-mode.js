(()=>{'use strict';
const activeKey='math.teacher.session.v2',configUrl=new URL('teacher-pin.json',document.currentScript.src);
const bar=document.querySelector('.top .toolbar');if(!bar)return;
let hash='';const b=document.createElement('button');b.type='button';b.textContent='Lærer';bar.append(b);const desktop=matchMedia('(min-width: 760px) and (pointer: fine)');function visibility(){b.hidden=!desktop.matches;if(!desktop.matches&&d.open)d.close()}desktop.addEventListener('change',visibility);
const d=document.createElement('dialog');d.style.cssText='max-width:min(340px,90vw);border:0;border-radius:14px;padding:20px;color:#14283c';d.innerHTML='<form><h2>Lærermodus</h2><label>PIN (6 sifre)<input type="password" inputmode="numeric" pattern="[0-9]{6}" maxlength="6" required style="display:block;width:100%;box-sizing:border-box;margin:8px 0;padding:10px"></label><p role="alert"></p><button type="submit">Logg inn</button> <button type="button">Avbryt</button></form>';document.body.append(d);
const active=()=>!!hash&&localStorage.getItem(activeKey)===hash;
function render(){b.textContent=active()?'Avslutt lærermodus':'Lærer';document.documentElement.dataset.teacher=String(active());window.dispatchEvent(new CustomEvent('math-teacher-change',{detail:{active:active()}}))}
window.mathTeacher={isActive:active};
const input=d.querySelector('input'),err=d.querySelector('[role=alert]');
b.onclick=()=>{if(active()){localStorage.removeItem(activeKey);render();return}input.value='';err.textContent=hash?'':'PIN er ikke konfigurert ennå.';d.showModal();input.focus()};
d.querySelector('button[type=button]').onclick=()=>d.close();
d.querySelector('form').onsubmit=async e=>{e.preventDefault();if(!hash){err.textContent='PIN er ikke konfigurert.';return}try{const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(input.value));const actual=Array.from(new Uint8Array(bytes),v=>v.toString(16).padStart(2,'0')).join('');if(actual!==hash){err.textContent='Feil PIN.';return}localStorage.setItem(activeKey,hash);d.close();render()}catch{err.textContent='Innlogging krever HTTPS.'}};
localStorage.removeItem('math.teacher.pin.v1');localStorage.removeItem('math.teacher.active.v1');
window.addEventListener('storage',e=>{if(e.key===activeKey)render()});render();visibility();
fetch(configUrl,{cache:'no-store'}).then(r=>{if(!r.ok)throw Error();return r.json()}).then(c=>{if(/^[a-f0-9]{64}$/.test(c.sha256))hash=c.sha256;render()}).catch(()=>{});
})();