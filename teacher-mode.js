(()=>{'use strict';
const pinKey='math.teacher.pin.v1',activeKey='math.teacher.active.v1';
const header=document.querySelector('.top'),bar=header?.querySelector('.toolbar');if(!bar)return;
const b=document.createElement('button');b.type='button';bar.append(b);
const d=document.createElement('dialog');d.style.cssText='max-width: min(340px, 90vw);border:0;border-radius:14px;padding:20px;color:#14283c';d.innerHTML='<form method="dialog"><h2>Lærermodus</h2><p id="teacher-info"></p><label>PIN (4 sifre)<input id="teacher-pin" type="password" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" required style="display:block;width:100%;box-sizing:border-box;margin:8px 0;padding:10px"></label><p id="teacher-error" role="alert"></p><button type="submit" value="ok">Fortsett</button> <button type="button" id="teacher-cancel">Avbryt</button> <button type="button" id="teacher-reset">Glemt PIN?</button></form>';document.body.append(d);
const get=k=>localStorage.getItem(k),active=()=>get(activeKey)==='1'&&!!get(pinKey);
function render(){b.textContent=active()?'Avslutt lærermodus':'Lærer';document.documentElement.dataset.teacher=active()?'true':'false';window.dispatchEvent(new CustomEvent('math-teacher-change',{detail:{active:active()}}))}
window.mathTeacher={isActive:active};
const input=d.querySelector('input'),info=d.querySelector('#teacher-info'),err=d.querySelector('#teacher-error'),reset=d.querySelector('#teacher-reset');
function prepare(){input.value='';err.textContent='';info.textContent=get(pinKey)?'Skriv din lokale PIN.':'Velg en PIN for denne nettleseren.';reset.hidden=!get(pinKey)}
b.onclick=()=>{if(active()){localStorage.removeItem(activeKey);render()}else{prepare();d.showModal();input.focus()}};
d.querySelector('#teacher-cancel').onclick=()=>d.close();
reset.onclick=()=>{if(confirm('Nullstille lokal PIN og velge en ny?')){localStorage.removeItem(pinKey);localStorage.removeItem(activeKey);render();prepare();input.focus()}};
d.querySelector('form').onsubmit=e=>{e.preventDefault();if(!/^[0-9]{4}$/.test(input.value))return;if(get(pinKey)&&get(pinKey)!==input.value){err.textContent='Feil PIN.';return}localStorage.setItem(pinKey,input.value);localStorage.setItem(activeKey,'1');d.close();render()};
window.addEventListener('storage',e=>{if(e.key===pinKey||e.key===activeKey)render()});render();
})();