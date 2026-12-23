import {siteConfig} from './site-config.js';
const key = 'you-in:analytics-consent:v1';
const id = Number(siteConfig.metrikaId);
const valid = Number.isSafeInteger(id) && id > 0;
const banner = document.querySelector('#analytics-consent');
const settings = document.querySelector('#analytics-settings');
let active=false, tag;
function get(){try{return localStorage.getItem(key)}catch{return null}}
function save(value){try{localStorage.setItem(key,value)}catch{}}
function start(){
  if(!valid || active)return;
  active=true;
  window.ym=window.ym||function(){(window.ym.a=window.ym.a||[]).push(arguments)};
  window.ym.l=Date.now();
  tag=document.createElement('script');
  tag.async=true;tag.src='https://mc.yandex.ru/metrika/tag.js?id='+id;document.head.appendChild(tag);
  window.ym(id,'init',{clickmap:false,trackLinks:true,accurateTrackBounce:true,webvisor:false});
}
function stop(){
  active=false;
  if(typeof window.ym==='function'){try{window.ym(id,'destruct')}catch{}}
  tag?.remove();
}
function choose(value){
 save(value);
 if(value==='accepted') start(); else stop();
 banner.hidden=true;
}
if(valid){
 settings.hidden=false;
 const stored=get();
 if(stored==='accepted')start();else if(stored!=='rejected')banner.hidden=false;
 settings.addEventListener('click',()=>banner.hidden=false);
 banner.querySelector('[data-consent="accept"]').addEventListener('click',()=>choose('accepted'));
 banner.querySelector('[data-consent="reject"]').addEventListener('click',()=>choose('rejected'));
}
export function reachGoal(goal){
 if(active&&get()!=='rejected'&&typeof window.ym==='function')window.ym(id,'reachGoal',goal);
}
