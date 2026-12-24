import {siteConfig} from './site-config.js'
import {reachGoal} from './metrika.js'
import {Vortex} from './Vortex'
import {drawCard} from './cards'
import {WORKS} from '../works'
import './style.css'
import {stamp} from './ink.js'
import {briefs} from './briefs.js'
const ids=['nastya','maria','liza','elnur','lina','vasilisa','nastya-sim'];
const profiles=ids.map(id=>{
 const p=WORKS.find(w=>w.brand===({nastya:'Настя',maria:'Мария',liza:'Лиза',elnur:'Эльнур',lina:'Лина',vasilisa:'Василиса','nastya-sim':'Настя Сим'})[id]);
 return {...p,img:id,quarterTurn:id==="vasilisa",photos:p.photos||[p.img]};
});
const assets={'nastya-portrait':profiles[0].photos[1],'maria-second':profiles[1].photos[1]};
const root=document.getElementById('yi-contact');
const [hero,story,atlas,note,shows]=['.encounter','.story','.atlas','.note','.shows'].map(key=>root.querySelector(key));
const bands=[...atlas.querySelectorAll('[data-topic]')].sort((a,b)=>a.dataset.topic-b.dataset.topic);
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const program=[
   {img:'film',head:['После','титров'],size:9.55,text:'Смотрим короткий метр вместе с режиссёром. Выбираем по одному кадру, к которому хочется вернуться. С них и начинаем разговор.'},
   {img:'draft',head:['Покажи, пока','не готово'],size:6.87,text:'Приноси черновик и один вопрос. Когда показываешь первую сборку фильма, можно просто спросить «Где тебе стало скучно?»'},
   {img:'studio',head:['Open','Studio'],size:9.72,text:'Печатаем плакаты в две краски. Первый слой делаешь ты, второй — человек за соседним столом. В конце меняемся оттисками.'},
   {img:'sound',head:['Sound','Session'],size:9.18,text:'Ставим по минуте из незаконченных треков. Если слышишь, где мог бы вступить твой голос или инструмент, предложи записать партию вместе.'},
   {img:'festival',head:['На одной','площадке'],size:7.53,text:'Днём здесь выставка, вечером — концерт. Между ними можно открыть скетчбук вместе с автором и увидеть, с чего всё началось.'}
 ];
 root.querySelectorAll('button:not([type])').forEach(el=>el.type='button');
 root.lang='ru';
 const {cos,sin,sqrt,min,max}=Math;
 const clamp=(v,lo=0,hi=1)=>max(lo,min(v,hi));
 const mix=(a,b,t)=>a+(b-a)*t;
 let last=0,selected=-1;
 const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
 function gradient(stops){
   const arr=new Uint8ClampedArray(3*1024),xs=stops.map(a=>[a[0]*1023,rgb(a[1])]);
   let j=0;
   for(let k=0;k<=1023;k++){
     while(j<xs.length-2&&xs[j+1][0]<k)j++;
     const q=(k-xs[j][0])/(xs[j+1][0]-xs[j][0]),m=q*q*(3-2*q);
     for(let c=0;c<3;c++)arr[3*k+c]=mix(xs[j][1][c],xs[j+1][1][c],m);
   }
   return arr;
 }
 const shared=gradient([[0,'#080914'],[.32,'#1b163d'],[.47,'#45367f'],[.55,'#9d7dda'],[.69,'#e6adfc'],[.75,'#eaff95'],[.89,'#a4d099'],[1,'#99b3dd']]);
 const idle=gradient([[0,'#f7ebcb'],[.26,'#ffe0ce'],[.44,'#ffb2d4'],[.58,'#baabff'],[.73,'#99c5ff'],[.84,'#b8e8dc'],[1,'#e9ffad']]);
 let blend=0, painted=-100;
 const ru=t=>t.replace(/(?<![\p{L}\p{N}-])((?:а|без|в|во|для|до|за|и|из|к|на|над|не|ни|но|о|об|от|по|под|при|про|с|со|у))[ \t]+(?=[\p{L}\p{N}«„"(])/giu,'$1\u00a0');
 function swipe(el,fn){
   let at=null;
   el.addEventListener('pointerdown',e=>{
     if(e.target.closest('button,a')||!e.isPrimary)return;
     at=e;el.setPointerCapture(e.pointerId);
   });
   el.addEventListener('pointerup',e=>{
     if(!at)return;
     let dx=e.clientX-at.clientX,dy=e.clientY-at.clientY;
     at=null;
     if(Math.abs(dx)>34&&Math.abs(dx)>Math.abs(dy)*1.4)fn(dx<0?1:-1);
   });
   el.addEventListener('pointercancel',()=>at=null);
 }
 const canvas=hero.querySelector('.field'), ctx=canvas.getContext('2d',{alpha:false});
 const W=canvas.width,H=canvas.height,frame=ctx.createImageData(W,H);
 const cta=hero.querySelector('.next'),headline=hero.querySelector('.line');
 const overlay=document.querySelector('#profile'), detail=overlay.querySelector('.detail');
 const pinned=detail.querySelector('.snapshot'),portrait=pinned.querySelector('img'),arrows=pinned.querySelector('.gallery');
 const wave=new Float32Array(W),curv=new Float32Array(W);
 function paint(t){
   canvas.style.opacity=String(1-(1-blend)**2);
   if(!blend)return;
   const out=frame.data;
   for(let i=0;i<W;i++){
     const u=i/W;
     wave[i]=sin(t*.87+5.2*u)*.17+cos(t*1.19+u*10.2)*.054;
     curv[i]=.9+.17*cos(u*7.2+t);
   }
   let k=0;
   for(let j=0;j<H;j++){
     const v=2*j/H-1,a=sin(v*5-t*.78)*.097,dr=cos(2.4*v+t*.9)*.13+.17*v;
     for(let i=0;i<W;i++){
       const u=2*i/W-1,dx=u+.12*tx+.1*x+dr,dy=v+.22*y;
       const a1=dx+.18*dy+a,a2=dy*curv[i]+wave[i]+a*.56;
       const d=sqrt(.8*a1*a1+.64*a2*a2);
       const valley=1.05*u*u+1.1*(v+.05)*(v+.05);
       const k1=3*((clamp(.8*d+.025-.18*max(0,1-valley*3.3))*1023)|0);
       for(let c=0;c<3;c++)out[k++]=mix(idle[k1+c],shared[k1+c],blend);
       out[k++]=255;
     }
   }
   ctx.putImageData(frame,0,0);
 }

const exit=detail.querySelector('.exit');

let x=0,y=0,tx=0,ty=0,walk=0,spot=-1,current=-1,page=0,paired=false;
 function link(title,url){
   const a=document.createElement('a');
   a.className='cursor-interaction';a.href=url;a.rel='noopener noreferrer';a.target='_blank';a.textContent=title+' ↗';
   return a;
 }
 function fill(list,rows){
   list.replaceChildren();
   rows.forEach(([label,text,cls,url])=>{
     if(!text)return;
     const wrap=document.createElement('div'),key=document.createElement('dt'),val=document.createElement('dd');
     wrap.className=cls||'';key.textContent=label;
     val.append(url?link(text,url):ru(text));wrap.append(key,val);list.append(wrap);
   });
 }
 function setPhoto(n){
   if(current<0)return;
   const p=profiles[current],len=p.photos.length;
   page=(n+len)%len;
   portrait.src=p.photos[page];portrait.alt=p.fullName+' · '+(page+1);
   portrait.classList.toggle('upright',p.quarterTurn);
   portrait.style.objectPosition=p.photoPositions?.[page]||(p.photoX===1?'right center':'50% 34%');
   arrows.hidden=len<2;
   arrows.querySelector('span').textContent=(page+1)+' / '+len;
 }
const cover=detail.querySelector('.profile-cover');
const profileColors=[
 ['#ffa3c6','#9486ff','#ffdb84'],['#92caff','#b786ff','#ffb9cf'],
 ['#94e7c7','#70bcff','#e1ff86'],['#ffb779','#ff859b','#c6bdff'],
 ['#c7adff','#ff85c6','#a8f4fc'],['#ffab98','#a08cff','#fff496'],
 ['#9ee3ff','#81e9b9','#ffa6d8']
];
detail.onpointermove=e=>{
 if(reduce.matches||e.pointerType==='touch')return;
 const r=detail.getBoundingClientRect();
 cover.style.setProperty('--dx',((e.clientX-r.left)/r.width-.5)*56+'%');
 cover.style.setProperty('--dy',((e.clientY-r.top)/r.height-.5)*56+'%');
};
function resetGlow(){
 cover.style.removeProperty('--dx');cover.style.removeProperty('--dy');
}
detail.onpointerleave=resetGlow;
function fillProfile(i,idx){
   const p=profiles[i];if(!p)return;
   current=i;
   resetGlow();
   ['--accent','--bloom','--light'].forEach((key,n)=>cover.style.setProperty(key,profileColors[i][n]));
   const find=sel=>detail.querySelector(sel);
   find('h2').textContent=p.fullName;
   find('.profession').textContent=p.title;
   find('.links').replaceChildren(...(p.socialLinks||[]).map(l=>link(l.label,l.url)));
   const age=p.age?p.age+(p.age===21?' год':p.age>=22&&p.age<=24?' года':' лет'):'';
   const work=p.experience&&(p.experience.endsWith('курс')?p.experience:p.experience+' в сфере');
   find('.metadata').textContent=[p.city,age,work].filter(Boolean).map(t=>t.replaceAll(' ','\u00a0')).join(' · ');
   find('.about').textContent=ru(p.text);
   find('.intro h3').textContent=p.text?'О себе':'Проект и планы';
   const titles=[
     'Подготовка к съёмкам короткого метра',
     'Капсульная коллекция мебели для гостиной',
     'Лампы для российского бренда декоративных предметов интерьера и мебели',
     p.project,p.project,'Лендинг для учебного проекта','Медиапроект и сайт для продажи артефакта'
   ];
   fill(find('.work'),[['Текущий проект',titles[i]],['В поиске',p.openTo]]);
   fill(find('.likes'),[['Любимая музыка',p.music,'music',p.musicUrl],['Любимая игра',p.game],['Любимый фильм',p.film],['Формат общения',p.format,'comms'],['Интересы',p.interests,'hobbies'],['Знак зодиака',p.zodiac,'zodiac']]);
   setPhoto(idx);
 }
 function movePhoto(dir){
   if(current<0||profiles[current].photos.length<2)return;
   setPhoto(page+dir);
 }
 arrows.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>movePhoto(i?1:-1));
 swipe(pinned,movePhoto);
 const bill=shows.querySelector('.bill'),feature=shows.querySelector('.feature');
 const picks=[...shows.querySelectorAll('.picks button')];
 const paperColors=[['#c0daf7','#ff8ace','#fff05c'],['#e0fa91','#fc89c3','#ff785e'],['#ffb1c6','#98bcff','#9dffca'],['#c8b6ff','#ff7f50','#faf993'],['#96dec2','#faf59a','#f2a7e6']];
 const stub=feature.querySelector('.tear');
 const saved=new Set();
 try{for(const id of JSON.parse(localStorage.getItem('yi:ideas')||'[]'))if(program.some(p=>p.img===id))saved.add(id)}catch{}
 picks.forEach((b,i)=>{b.setAttribute('aria-label',b.textContent+' · '+program[i].head.join(' '));b.onclick=()=>{switchBill(i,true);}});
 function switchBill(i,animate=false){
   if(i===selected||!program[i]||feature.classList.contains('ripping'))return;
   const dir=(i-selected+5)%5===4?-1:1;
   selected=i;const entry=program[i];
   updateTicket();
   stamp(stub.querySelector('.seal'),i);
   picks.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
   ['--paper','--beam','--edge'].forEach((n,j)=>shows.style.setProperty(n,paperColors[i][j]));
   shows.style.setProperty('--size',entry.size+'vw');
   bill.querySelector('.edition span').textContent=picks[i].textContent;
   bill.querySelector('.edition b').textContent='0'+(i+1)+' / 05';
   bill.querySelector('h2').replaceChildren(...entry.head.map(t=>{const s=document.createElement('span');s.textContent=t;return s}));
   bill.querySelector('p').textContent=ru(entry.text);
   if(animate&&!reduce.matches){
     const ticket=feature.querySelector('.ticket');
     ticket.animate([{transform:'translateX('+dir*45+'%)',opacity:.26},{transform:'translateX(0)',opacity:1}],{duration:520,easing:'cubic-bezier(.13,.86,.2,1)'});
     bill.querySelector('h2').animate([{transform:'translateX('+dir*8+'%)',opacity:0},{transform:'translateX(0)',opacity:1}],{duration:550,easing:'cubic-bezier(.17,.72,.18,1)'});
   }
 }
 function alternate(dir){switchBill((selected+dir+program.length)%program.length,true);}
 switchBill(0);
 swipe(feature,alternate);
 shows.querySelectorAll('.advance>button').forEach((b,i)=>b.onclick=()=>alternate(i?1:-1));
 shows.onkeydown=e=>{
   if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
     e.preventDefault();alternate(e.key==='ArrowLeft'?-1:1);
     if(picks.includes(e.target))picks[selected].focus({preventScroll:true});
   }
 };
 feature.onpointermove=e=>{
   if(reduce.matches)return;
   const r=feature.getBoundingClientRect();
   feature.style.setProperty('--roll',((e.clientX-r.left)/r.width-.5)*25+'%');
   feature.style.setProperty('--lift',((e.clientY-r.top)/r.height-.5)*13+'%');
 };
 feature.onpointerleave=()=>{feature.style.removeProperty('--roll');feature.style.removeProperty('--lift')};
const stage=hero.querySelector('.stage'), names=hero.querySelector('.names');
const match=hero.querySelector('.match'), letter=hero.querySelector('.letter');
const covers=[1,1,0,0,0,0,0];
const palettes=[['#ff6d1c','#ff0aaf','#ffad32'],['#6742ff','#ff349a','#e476ff'],['#4765ff','#11ceff','#4fffbb'],['#6547ff','#9a54ff','#7b9aff'],['#ee2f4b','#fe7528','#ff3b96'],['#4b7df9','#16efba','#00d1ff'],['#066bd9','#00dd97','#1ae6d7']];
document.querySelectorAll('[data-cover]').forEach(im=>im.src=assets[im.dataset.cover]);
for(const el of root.querySelectorAll('.lit')){
  const flare=document.createElement('span');
  flare.className='flare';flare.setAttribute('aria-hidden','true');
  flare.replaceChildren(...Array.from(el.childNodes,n=>n.cloneNode(true)));
  el.append(flare);
}
// Follow the real line breaks, including after font loading and resizing.
const echoes=[...root.querySelectorAll('.echo')].map((el,i)=>{
 const palette=palettes[el.dataset.palette];
 palette.forEach((value,j)=>el.style.setProperty('--tint'+(j+1),value));
 const spot={el,phase:i*.7,x:.48,y:.51,lines:[]};
 const range=document.createRange();
 range.selectNodeContents(el.firstChild);
 const measure=()=>{
   const box=el.getBoundingClientRect();
   const em=parseFloat(getComputedStyle(el).fontSize);
   // The halo and the masked copy extend half an em on all sides.
   spot.w=box.width+em;spot.h=box.height+em;spot.pad=em/2;
   spot.lines=Array.from(range.getClientRects(),r=>({
     x:(r.left-box.left+em*.7)/spot.w,
     width:max(0,r.width-em*.4)/spot.w,
     y:(r.top-box.top+r.height/2+spot.pad)/spot.h
   }));
 };
 new ResizeObserver(measure).observe(el);
 document.fonts.ready.then(measure);
 el.addEventListener('pointermove',e=>{
   if(reduce.matches||!spot.lines.length)return;
   const box=el.getBoundingClientRect();
   spot.pointer={x:(e.clientX-box.left+spot.pad)/spot.w,y:(e.clientY-box.top+spot.pad)/spot.h};
 });
 const release=()=>{spot.pointer=null};
 el.addEventListener('pointerleave',release);
 el.addEventListener('pointercancel',release);
 el.addEventListener('pointerup',e=>{if(e.pointerType==='touch')release()});
 return spot;
});
function moveEchoes(dt){
 for(const spot of echoes){
   if(!spot.visible||!spot.lines.length)continue;
   const phase=walk*.32+spot.phase;
   const line=spot.lines[Math.floor(phase)%spot.lines.length];
   const sweep=(1-cos(phase*Math.PI))/2;
   const ease=1-Math.exp(-dt*(spot.pointer?18:5));
   spot.x=mix(spot.x,spot.pointer?.x??line.x+line.width*sweep,ease);
   spot.y=mix(spot.y,spot.pointer?.y??line.y,ease);
   spot.el.style.setProperty('--px',spot.x*100+'%');
   spot.el.style.setProperty('--py',spot.y*100+'%');
 }
}
const sheets=profiles.map(p=>drawCard(p,null,0));
const maxStep=profiles.length-1;
const track=hero.parentElement;
const span=()=>Math.max(1,track.clientHeight-hero.offsetHeight);
const getStep=()=>clamp(-track.getBoundingClientRect().top/span())*maxStep;
const setStep=(i,mode='instant')=>window.scrollTo({top:clamp(i,0,maxStep)/maxStep*span(),behavior:mode});
const smoothScroll=()=>reduce.matches?'instant':'smooth';
let vx, goal=getStep(), currentStep=goal, lead=0, drag=null, over=false, syncTimer=0, pointerPos=0;
let active=true, hasStory=false,lastFocus=stage;
let cx=.55,cy=.48,colors=palettes[0].map(rgb);



function onFrame(n){
 currentStep=n;
 lead=((Math.round(n)%profiles.length)+profiles.length)%profiles.length;
}
try{
 vx=new Vortex(stage,{canvases:sheets,colors:palettes.map(p=>p[0]),dark:false,reduced:reduce.matches,onFrame});

 vx.setTarget(goal);
}catch(e){
 // Keep portraits accessible even if the browser disables WebGL.
 stage.classList.add('fallback');
}
const backup=[];
profiles.forEach((p,i)=>{
 const im=new Image(),page=covers[i];
 im.alt=p.fullName;im.draggable=false;
 im.onload=()=>{drawCard(p,im,page,sheets[i]);vx?.refresh(i)};
 im.src=p.photos[page];
 if(!vx){
   const b=document.createElement('button');b.type='button';b.append(im);
   im.classList.toggle('upright',p.quarterTurn);
   im.style.objectPosition=p.photoPositions?.[page]||(p.photoX===1?'right center':'50% 36%');
   b.onclick=()=>show(i,b);stage.append(b);backup.push(b);
 }
});
function fallback(dt){
 onFrame(mix(currentStep,goal,reduce.matches?1:1-Math.exp(-6*dt)));
 const h=stage.clientHeight,w=stage.clientWidth;
 backup.forEach((el,i)=>{
   const k=(i-currentStep+7)%7,a=2.75+k*Math.PI*2/7+(reduce.matches?0:walk*.05);
   const size=min(w*.225,h*.222)*(1-.37*k/7);
   el.style.width=size+'px';
   el.style.left=(w*.5+(w*.46-size*.51)*cos(a))+'px';
   el.style.top=(h*.5-(h*.5-size*.71-75)*sin(a))+'px';
   el.style.transform='translate(-50%,-50%) perspective(600px) rotateY('+(-cos(a)*25)+'deg) rotateZ('+(sin(2*a)*-8)+'deg)';
 })
}
// Start the same color transition on the two snapshots before the full reveal.
function setPair(state){
 if(current>=0)return;
 paired=state;spot=-1;vx?.setHover(-1);vx?.setMatch(paired);
 hero.classList.toggle('paired',paired);
 if(reduce.matches){blend=Number(paired);paint(walk)}
 cta.setAttribute('aria-pressed',String(paired));
 cta.querySelector('.label').textContent=paired?'Все анкеты':'Что их связывает?';
 headline.setAttribute('aria-hidden',String(paired));
 for(const el of [match,names,letter]) el.setAttribute('aria-hidden',String(!paired));
 for(const b of names.children)b.tabIndex=paired?0:-1;

}
cta.onclick=()=>setPair(!paired);
function show(i,trigger=stage){
 if(current>=0||!profiles[i])return;
 lastFocus=trigger;spot=-1;vx?.setHover(-1);clearTimeout(syncTimer);
 const rect=trigger===stage?vx?.bounds(i):trigger.querySelector('img')?.getBoundingClientRect();
 fillProfile(i,covers[i]);
 overlay.showModal();
 overlay.scrollTop=detail.scrollTop=0;
 exit.focus({preventScroll:true});
 if(reduce.matches)return;
 const ease='cubic-bezier(.19,.83,.18,1)';
 const dst=pinned.getBoundingClientRect();
 const timings={duration:540,easing:ease};
 if(rect?.width&&rect?.height){
   const fromX=rect.left+rect.width/2-dst.left-dst.width/2;
   const fromY=rect.top+rect.height/2-dst.top-dst.height/2;
   const w=rect.width/dst.width,h=rect.height/dst.height;
   pinned.animate([{transform:'translate('+fromX+'px,'+fromY+'px) scale('+w+','+h+')'}, {transform:'none'}],timings);
   portrait.animate([{transform:'scale('+max(1,h/w)+','+max(1,w/h)+')'},{transform:'none'}],timings);
 }
}
function close(){
 if(current===-1)return;
 overlay.close();
 current=-1;page=0;lastFocus.focus({preventScroll:true});
}
exit.onclick=close;
overlay.oncancel=e=>{e.preventDefault();close()};
overlay.addEventListener('click',e=>{if(e.target===overlay)close()});
Array.from(names.children).forEach((b,i)=>b.onclick=()=>show(i,b));
function pick(e){
 const index=vx?.pick(e.clientX,e.clientY)??-1;
 return paired&&index>1?-1:index;
}
function updateAim(e){
 const r=hero.getBoundingClientRect();
 tx=2*(e.clientX-r.left)/r.width-1;ty=2*(e.clientY-r.top)/r.height-1;
 vx?.setPointer(tx,ty);
}
stage.onpointerdown=e=>{
 if(current>=0||!e.isPrimary||e.button!==0||!vx)return;
 clearTimeout(syncTimer);
 drag={id:e.pointerId,x:e.clientX,y:e.clientY,start:goal,at:pick(e),moved:false};
 stage.setPointerCapture(e.pointerId);
};
hero.onpointermove=e=>{
 if(current>=0)return;
 updateAim(e);
 over=e.pointerType==='mouse';
 if(over)pointerPos=performance.now();
 if(drag&&drag.id===e.pointerId){
   const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
   if(Math.abs(dx)+Math.abs(dy)>6||drag.moved){
     stage.classList.add('drag');drag.moved=true;
     if(e.pointerType==='touch'&&Math.abs(dy)>Math.abs(dx))return;
     if(!paired)setStep(drag.start-dx/(stage.clientWidth*.24)+dy/(stage.clientHeight*.36));
   }
 }
 const hit=e.target.closest('.stage')&&!drag?.moved?pick(e):-1;
 if(hit!==spot){spot=hit;vx?.setHover(hit);stage.classList.toggle('hot',hit>=0)}
};
function clearDrag(){drag=null;stage.classList.remove('drag')}
stage.onpointercancel=clearDrag;
stage.onpointerup=e=>{
 if(!drag||e.pointerId!==drag.id)return;
 const {at,moved}=drag;clearDrag();
 if(!moved&&at>=0)show(at);
 else if(moved&&!paired)setStep(Math.round(getStep()),smoothScroll());
};
hero.onpointerleave=()=>{over=false;spot=-1;tx=ty=0;vx?.setHover(-1);vx?.setPointer(0,0);stage.classList.remove('hot')};
function syncScroll(){
 goal=getStep();vx?.setTarget(goal);hero.classList.toggle('scrolled',goal>.08);
 clearTimeout(syncTimer);
 if(paired&&scrollY>span()+hero.clientHeight*.8)setPair(false);
 if(drag||current>=0||paired||reduce.matches||goal>=maxStep)return;
 syncTimer=setTimeout(()=>{
   if(drag||current>=0||scrollY>=span()||paired)return;
   if(Math.abs(goal-Math.round(goal))>.05)setStep(Math.round(goal),'smooth')
 },215);
}
addEventListener('scroll',syncScroll,{passive:true});
addEventListener('resize',syncScroll);
reduce.onchange=()=>{vx?.setReduced(reduce.matches);if(reduce.matches){blend=Number(paired);paint(walk)}};
addEventListener('keydown',e=>{
 if(e.metaKey||e.ctrlKey||e.altKey)return;
 if(current>=0){
   if(e.key==='Escape'){e.preventDefault();close();return}
   if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();movePhoto(e.key==='ArrowLeft'?-1:1)}
   if(e.key==='Tab'){
     const a=Array.from(detail.querySelectorAll('a,button')).filter(el=>el.offsetWidth>0);
     if((e.shiftKey&&document.activeElement===a[0])||(!e.shiftKey&&document.activeElement===a.at(-1))){
       e.preventDefault();(e.shiftKey?a.at(-1):a[0]).focus();
     }
   }
   return;
 }
 if(scrollY>span()+2||e.target.closest('input,textarea,select'))return;

 if(e.key==='Escape'&&paired){setPair(false);return}
 if(e.target.closest('select,button,a'))return;
 if(!paired&&e.key==='Enter'){e.preventDefault();show(Math.round(getStep()))}
 if(!paired&&(e.key==='ArrowRight'||e.key==='ArrowLeft')){
   e.preventDefault();setStep((Math.round(getStep())+(e.key==='ArrowRight'?1:-1)+7)%7,smoothScroll())
 }
});
const io=new IntersectionObserver(entries=>{
 for(const e of entries){
   if(e.target===hero)active=e.isIntersecting;

   if(e.target===story)hasStory=e.isIntersecting;
   const echo=echoes.find(spot=>spot.el===e.target);
   if(echo)echo.visible=e.isIntersecting;

 }
});
[hero,story,...echoes.map(spot=>spot.el)].forEach(el=>io.observe(el));
function draw(ts){
 requestAnimationFrame(draw);
 if(document.hidden||ts-last<15)return;
 const dt=min(70,ts-last)*.001;last=ts;
 if(!reduce.matches)walk+=dt;
 if(!reduce.matches&&current<0)moveEchoes(dt);
 if(active&&current<0){
   if(!vx)fallback(dt);
   x=mix(x,tx,.085);y=mix(y,ty,.085);
   if(!reduce.matches && ts-painted>=32){
     blend=clamp(blend+(paired?1:-1)*Math.min(.09,(ts-painted)/830));
     painted=ts;paint(walk)
   }
   const follow=over&&ts-pointerPos<1600&&!reduce.matches;
   const a=1-Math.exp(-dt*6.6);
   const lit=spot>=0?spot:lead;
   let aimX=follow?clamp(.5+tx*.55,.19,.81):.5+.235*sin(walk*.84+currentStep*.84+.48);
   let aimY=follow?clamp(.5+ty*.52,.24,.76):.5-.154*cos(walk*.88+currentStep*1.29);
   if(reduce.matches){aimX=.57;aimY=.37}
   cx=mix(cx,aimX,a);cy=mix(cy,aimY,a);
   hero.style.setProperty('--px',cx*100+'%');hero.style.setProperty('--py',cy*100+'%');
   const palette=palettes[lit];
   colors.forEach((col,i)=>{
     const next=rgb(palette[i]);
     colors[i]=col.map((v,c)=>mix(v,next[c],a));
     hero.style.setProperty('--tint'+(i+1),'rgb('+colors[i].map(Math.round).join(',')+')');
   });
 }

 if(hasStory&&current<0&&!reduce.matches){
   const box=weave.getBoundingClientRect();
   const pos=reduce.matches?.5:clamp((innerHeight-box.top)/(innerHeight+box.height));
   weave.style.setProperty('--sway',(pos-.5)*min(innerHeight*.32,260)+'px');
 }
}
paint(0);
requestAnimationFrame(draw);
syncScroll();

function measureHeadline(){
 vx?.reserveTitle(headline.offsetWidth/hero.clientWidth,headline.offsetHeight/hero.clientHeight)
}
new ResizeObserver(measureHeadline).observe(headline);
measureHeadline()


// The portraits and the example projects are one interaction.
const examples=[
 {a:0,b:1,roles:['Кино','Предметный дизайн'],text:'Настя готовит короткий метр, Мария проектирует мебель. Обе любят Disco Elysium. Каким бы получился номер в отеле из игры, если бы они собрали декорации вместе?'},
 {a:2,b:5,roles:['Свет','Фотография'],text:'Лиза делает лампы, Василиса снимает фото и видео. А если снять один и тот же портрет при свете трёх разных ламп?'},
 {a:4,b:6,roles:['Айдентика','Веб-дизайн'],text:'Лина любит айдентику, Настя Сим делает медиапроект. А если придумать для него обложку, которая меняется в зависимости от того, что ты читаешь?'}
];
const weave=story.querySelector('.weave');
const people=[...weave.querySelectorAll('.person')];
let pair=0;
function example(next,animate=true){
 pair=next;
 const e=examples[pair];
 story.style.setProperty('--splash',['#d6fc82','#ffbc9f','#a9ecff'][pair]);
 story.querySelector('.possibility').textContent=ru(e.text);
 people.forEach((person,k)=>{
   const index=k?e.b:e.a,p=profiles[index],cover=covers[index];
   const img=person.querySelector('img');
   img.src=p.photos[cover];
   img.classList.toggle('upright',p.quarterTurn);
   img.style.objectPosition=p.photoPositions?.[cover]||(p.photoX===1?'right center':'50% 35%');
   const role=person.parentElement.querySelector('span');
   role.textContent=e.roles[k];
   person.setAttribute('aria-label',p.brand+' '+p.line);
   if(animate&&!reduce.matches)role.animate([{opacity:0,translate:'0 30%'},{opacity:1,translate:'none'}],{duration:580,easing:'cubic-bezier(.2,.78,.2,1)'});
   person.onclick=()=>show(index,person);
   if(animate&&!reduce.matches)img.animate([{clipPath:'inset(100% 0 0 0)',transform:'scale(1.18)'},{clipPath:'inset(0)',transform:'none'}],{duration:630,delay:90*k,fill:'backwards',easing:'cubic-bezier(.2,.78,.2,1)'});
 });
 if(animate&&!reduce.matches)story.querySelector('.possibility').animate([{opacity:0,translate:'0 20px'},{opacity:1,translate:'0 0'}],{duration:490,easing:'ease-out'});
}
example(0,false);
story.querySelector('.swap').onclick=()=>example((pair+1)%examples.length);

const noteTitle=note.querySelector('.message'),copy=note.querySelector('.copy');
let topicIndex=1,ideaIndex=0,take=0,copying;
function setMessage(i,j,v=0){
 topicIndex=i;ideaIndex=j;take=v;
 const item=briefs[i][j];
 clearTimeout(copying);copy.textContent='Скопировать';
 note.style.setProperty('--glow',bands[i].style.getPropertyValue('--m'));
 note.querySelector('.subject').textContent=ru(item[0]+' · '+item[1]);
 noteTitle.textContent='«'+ru(item[2+v])+'»';
 if(!reduce.matches)noteTitle.animate([{opacity:.1,translate:'0 12px',filter:'blur(7px)'},{opacity:1,translate:'0 0',filter:'blur(0)'}],{duration:430,easing:'ease-out'});
}
note.querySelector('.shuffle').onclick=()=>setMessage(topicIndex,(ideaIndex+take)%briefs[topicIndex].length,1-take);
copy.onclick=async()=>{
 try{
   await navigator.clipboard.writeText(noteTitle.textContent.slice(1,-1).replaceAll('\u00a0',' '));
   copy.textContent='Скопировано';
 }catch{
   const range=document.createRange();range.setStart(noteTitle.firstChild,1);range.setEnd(noteTitle.firstChild,noteTitle.textContent.length-1);
   const sel=getSelection();sel.removeAllRanges();sel.addRange(range);
   copy.textContent='Текст выделен';
 }
 clearTimeout(copying);copying=setTimeout(()=>copy.textContent='Скопировать',2400);
};
setMessage(0,0);

// Keep the newly opened heading visible when the previous answer collapses.
root.querySelectorAll('#how details').forEach(item=>item.addEventListener('toggle',()=>{
 if(item.open && item.getBoundingClientRect().top<0 && item.contains(document.activeElement))
   item.scrollIntoView({block:'start',behavior:smoothScroll()});
}));
// Let the moving light follow the pointer inside the selected control.
for(const button of [...bands,copy]){
 button.addEventListener('pointermove',e=>{
   if(reduce.matches||e.pointerType==='touch'||button.getAttribute('aria-pressed')==='false')return;
   const box=button.getBoundingClientRect();
   button.style.setProperty('--track',((e.clientX-box.left)/box.width-.5)*44+'%');
 });
 button.addEventListener('pointerleave',()=>button.style.removeProperty('--track'));
}
const choices=atlas.querySelector('.topics-choices');
const descriptions=atlas.querySelectorAll('.topics-description');
bands.forEach((button,i)=>{
 button.onclick=()=>{
   if(button.getAttribute('aria-pressed')==='true')return;
   bands.forEach((b,j)=>{
     b.setAttribute('aria-pressed',String(j===i));
     descriptions[j].setAttribute('aria-hidden',String(j!==i));
   });
   setMessage(i,0);
 };
});
new IntersectionObserver(([entry])=>{
 if(entry.intersectionRatio>=.5)choices.setAttribute('data-arrived','');
 else if(!entry.isIntersecting)choices.removeAttribute('data-arrived');
},{threshold:[0,.5]}).observe(choices);

// Tearing a ticket only bookmarks that format on this device.
function updateTicket(){
 const keep=saved.has(program[selected].img);
 stub.classList.toggle('kept',keep);
 stub.setAttribute('aria-pressed',String(keep));
 stub.setAttribute('aria-label',(keep?'Убрать из сохранённых':'Оторвать билет и сохранить')+' «'+program[selected].head.join(' ')+'»');
 stub.querySelector('.stub-title').textContent=keep?'✓ Сохранено':'Хочу пойти';
 stub.querySelector('.detach').textContent=keep?'Убрать из списка':'Оторвать билет ↗';
 stub.querySelector('.stub-hint').textContent=keep?'В твоих интересах':'Сохранить идею встречи';
 shows.querySelector('.status').textContent=keep?'Идея сохранена в этом браузере':'Будущие форматы встреч · выбери, что тебе интересно';
 shows.querySelector('.saved-count').textContent='Сохранено: '+saved.size+' из '+program.length;
 picks.forEach((b,j)=>{
    const marked=saved.has(program[j].img);
    b.classList.toggle('marked',marked);
    b.setAttribute('aria-label',b.textContent+' · '+program[j].head.join(' ')+(marked?' · Сохранено':''));
 });
}
stub.onclick=()=>{
 if(feature.classList.contains('ripping'))return;
 const id=program[selected].img,remove=saved.has(id);
 if(!remove)feature.classList.add('ripping');
 setTimeout(()=>{
   if(remove)saved.delete(id);else saved.add(id);
   feature.classList.remove('ripping');
   updateTicket();
   try{localStorage.setItem('yi:ideas',JSON.stringify([...saved]))}
   catch{if(!remove)shows.querySelector('.status').textContent='Сохранено до закрытия страницы'}
 },remove||reduce.matches?0:700);
};

const accessPanel=document.querySelector('#join');
const accessButton=document.querySelector('.access-toggle');
function toggleAccess(open){
 accessButton.setAttribute('aria-expanded',String(open));
 accessPanel.hidden=!open;
 if(open)accessPanel.scrollIntoView({block:'nearest',behavior:smoothScroll()});
}
accessButton.onclick=()=>toggleAccess(accessPanel.hidden);
document.querySelector('a[href="#join"]').addEventListener('click',()=>toggleAccess(true));
if(location.hash==='#join')toggleAccess(true);
window.addEventListener('hashchange',()=>{if(location.hash==='#join')toggleAccess(true)});

const form=document.querySelector('#request');
const done=document.querySelector('.sent'),issue=form.querySelector('.problem');
const nameInput=form.elements.namedItem('name'),email=form.elements.namedItem('email');
const submit=form.querySelector('button');
form.oninput=e=>{e.target.setCustomValidity('');issue.textContent=''};
form.onsubmit=async e=>{
 e.preventDefault();
 if(submit.disabled)return;
 const payload={name:nameInput.value.trim(),email:email.value.trim(),consent:form.elements.namedItem('consent').checked};
 if(!payload.consent){form.reportValidity();return}
 if(!payload.name){nameInput.setCustomValidity('Введи имя');nameInput.reportValidity();return}
 if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(payload.email)){email.setCustomValidity('Проверь адрес почты');email.reportValidity();return}
 submit.disabled=true;nameInput.readOnly=email.readOnly=true;submit.textContent='Отправляем…';issue.textContent='';
 try{
   const result=await fetch(siteConfig.waitlistEndpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),signal:AbortSignal.timeout(16000)});
   if(!result.ok||!(await result.json()).ok)throw Error();
   form.reset();form.hidden=true;done.hidden=false;done.focus({preventScroll:true});reachGoal('early_access_submit');
 }catch{
   issue.textContent='Не удалось сохранить заявку. Попробуй ещё раз чуть позже.';
 }finally{submit.disabled=false;nameInput.readOnly=email.readOnly=false;submit.textContent='Хочу доступ'}
};
