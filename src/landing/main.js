import {siteConfig} from './site-config.js'
import {reachGoal} from './metrika.js'
import {Vortex} from './Vortex'
import {drawCard} from './cards'
import {WORKS} from '../works'
import './style.css'
import './dark.css'
import './tickets.css'
import './profiles.css'
import './display-font.css'
import './turquoise.css'
import './aura.css'
import './system-font.css'
import './story-motion.css'
import './scroll-guide.css'
import './how-deck.css'
import './accordion-variants.css'
import './final-polish.css'
import './acid-palette.css'
import './foil-tickets.css'
import {briefs} from './briefs.js'
if(new URLSearchParams(location.search).get('palette')!=='soft')document.documentElement.dataset.colorway='acid';
const ids=['nastya','maria','liza','elnur','lina','vasilisa','nastya-sim','olga'];
const profiles=ids.map(id=>{
 const p=WORKS.find(w=>w.brand===({nastya:'Настя',maria:'Мария',liza:'Лиза',elnur:'Эльнур',lina:'Лина',vasilisa:'Василиса','nastya-sim':'Настя Сим',olga:'Ольга'})[id]);
 return {...p,img:id,quarterTurn:id==="vasilisa",photos:p.photos||[p.img]};
});
const assets={'nastya-portrait':profiles[0].photos[1],'maria-second':profiles[1].photos[1]};
const root=document.getElementById('yi-contact');
const [hero,story,atlas,note,shows]=['.encounter','.story','.atlas','.note','.shows'].map(key=>root.querySelector(key));
const bands=[...atlas.querySelectorAll('[data-topic]')].sort((a,b)=>a.dataset.topic-b.dataset.topic);
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const program=[
   {img:'film',head:['После','титров'],text:'Смотрим короткий метр и остаёмся на разговор. Обсудим, почему один кадр запомнился сильнее остальных, и услышим, как его увидел кто-то другой.',agenda:'Показ / обсуждение / знакомство',take:'Любимый кадр или фильм',who:'Кино, фото, дизайн',kind:'Кинопоказ',note:'Не обязательно быть режиссёром.'},
   {img:'draft',head:['Не на','оценку'],text:'Встреча для работ, которые ещё не готовы. Принеси эскиз, первую сборку или сомнительную идею. Вместе разберём, что работает, а что хочется попробовать иначе.',agenda:'Эскизы / вопросы / обратная связь',take:'Незаконченная работа',who:'Любое направление',kind:'Разбор черновиков',note:'Без оценок. Только честный взгляд.'},
   {img:'studio',head:['Тираж','на двоих'],text:'Создаём постеры в парах: одна идея, два разных визуальных языка. Смешиваем формы и цвета, печатаем маленький тираж и меняемся экземплярами.',agenda:'Пары / печать / обмен тиражами',take:'Референс или набросок',who:'Графика, иллюстрация, фото',kind:'Воркшоп',note:'Один экземпляр останется у тебя.'},
   {img:'sound',head:['Демо','до релиза'],text:'Слушаем незавершённые треки и обсуждаем, какой образ возникает. Возможно, из одного звука вырастет совместный клип, обложка или новая версия песни.',agenda:'Демо / визуальные ассоциации / идеи',take:'Демо или любимый трек',who:'Музыка, motion, кино',kind:'Слушательская сессия',note:'Слушать тоже можно просто так.'},
   {img:'festival',head:['Встречаемся','у входа'],text:'Выбираем выставку, идём вместе и сравниваем впечатления. После можно продолжить разговор за кофе, обменяться находками или придумать что-нибудь своё.',agenda:'Выставка / впечатления / кофе',take:'Любопытство',who:'Все, кому интересно искусство',kind:'Выход в город',note:'Приходи, даже если никого не знаешь.'}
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
 const pinned=detail.querySelector('.snapshot'),portrait=pinned.querySelector('img'),arrows=detail.querySelector('.gallery');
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
const profileBody=detail.querySelector('.profile-body');
const profileBubble=detail.querySelector('.profile-bubble');
const profileNav=detail.querySelector('.profile-nav');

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
   const crop=p.photoPositions?.[page]||(p.photoX===1?'right center':'50% 34%');
   const mobileCrop={maria:['50% 30%','52% 42%'],liza:['50% 54%'],lina:['50% 15%'],vasilisa:['95% 50%']};
   portrait.style.setProperty('--crop',crop);
   portrait.style.setProperty('--mobile-crop',mobileCrop[p.img]?.[page]||crop);
   arrows.hidden=len<2;
   arrows.querySelector('.gallery-status').textContent='Фото '+(page+1)+' из '+len;
   arrows.querySelector('.photo-steps').replaceChildren(...Array.from({length:len},(_,i)=>{const step=document.createElement('i');step.classList.toggle('active',i===page);return step;}));
 }

const concept=new URLSearchParams(location.search).get('profile');
detail.dataset.look=['press','index'].includes(concept)?concept:'wave';
detail.classList.toggle('tight',new URLSearchParams(location.search).get('spacing')==='tight');
const tabs=[...detail.querySelectorAll('.profile-tabs button')];
let fitFrame=0;
function queueProfileFit(){cancelAnimationFrame(fitFrame);fitFrame=requestAnimationFrame(fitProfile);}
function fitProfile(){
 if(!overlay.open)return;
 detail.classList.remove('fit-compact','fit-tight','fit-scroll');
 if(detail.dataset.section==='project'&&!matchMedia('(max-width:740px), (max-height:600px)').matches){
  detail.dataset.section='about';tabs.forEach((t,i)=>t.setAttribute('aria-pressed',String(i===0)));
 }
 // Keep the entire active tab in the available panel at ordinary viewport sizes.
 const over=()=>profileBody.scrollHeight>profileBody.clientHeight+2;
 if(over())detail.classList.add('fit-compact');
 if(over())detail.classList.add('fit-tight');
 if(over())detail.classList.add('fit-scroll');
}
window.addEventListener('resize',queueProfileFit,{passive:true});
function setSection(index){
 detail.dataset.section=['about','likes','project'][index]||'about';
 tabs.forEach((tab,i)=>tab.setAttribute('aria-pressed',String(index===i)));
 profileBody.scrollTop=0;
 queueProfileFit();
}
tabs.forEach((tab,i)=>tab.onclick=()=>setSection(i));
detail.onpointermove=e=>{
 if(reduce.matches||e.pointerType==='touch')return;
 const r=detail.getBoundingClientRect();
 detail.style.setProperty('--dx',((e.clientX-r.left)/r.width-.5)*56+'%');
 detail.style.setProperty('--dy',((e.clientY-r.top)/r.height-.5)*56+'%');
};
function resetGlow(){
 detail.style.removeProperty('--dx');detail.style.removeProperty('--dy');
}
detail.onpointerleave=resetGlow;
function fillProfile(i,idx){
   const p=profiles[i];if(!p)return;
   current=i;
   detail.dataset.person=p.img;
   faces.forEach((face,j)=>face.setAttribute('aria-pressed',String(i===j)));
   profileBubble.scrollTop=profileBody.scrollTop=0;
   resetGlow();
   setSection(0);

   const find=sel=>detail.querySelector(sel);
   find('h2').textContent=p.fullName;
   find('.profession').textContent=p.title;
   find('h2').classList.toggle('long-name',p.fullName.length>14);
   find('.profession').classList.toggle('long-role',p.title.length>20);
   find('.links').replaceChildren(...(p.socialLinks||[]).map(l=>link(l.label,l.url)));
   const age=p.age?p.age+(p.age===21?' год':p.age>=22&&p.age<=24?' года':' лет'):'';
   const work=p.experience&&(p.experience.endsWith('курс')||p.experience==='Начинающий дизайнер'?p.experience:p.experience+' в сфере');
   find('.metadata').textContent=[p.city,age,work].filter(Boolean).join(' · ');
   find('.about').textContent=ru(p.text);

   find('.intro h3').textContent=p.text?'О себе':'Проект и планы';
   tabs[0].textContent=find('.intro h3').textContent;
   const titles=[
     'Подготовка к съёмкам короткого метра',
     'Капсульная коллекция мебели для гостиной',
     'Лампы для российского бренда декоративных предметов интерьера и мебели',
     p.project,p.project,'Лендинг для учебного проекта','Медиапроект и сайт для продажи артефакта'
   ];
   fill(find('.work'),[['Текущий проект',titles[i]||p.project],['В поиске',p.openTo]]);
   fill(find('.likes'),[['Любимая музыка',p.music,'music',p.musicUrl],['Любимая игра',p.game],['Любимые дизайнеры',p.designers],[p.img==='olga'?'Любимое кино':'Любимый фильм',p.film],['Формат общения',p.format,'comms'],['Интересы',p.interests,'hobbies'],['Знак зодиака',p.zodiac,'zodiac']]);
   setPhoto(idx);
   queueProfileFit();
 }
 function moveProfile(dir){
   if(current<0)return;
   const next=(current+dir+profiles.length)%profiles.length;
   fillProfile(next,covers[next]);
   if(!reduce.matches){
     for(const el of [profileBubble]){
       el.getAnimations().forEach(a=>a.cancel());
       el.animate([{opacity:.45,transform:`translateX(${dir*10}px)`},{opacity:1,transform:'none'}],{duration:300,easing:'cubic-bezier(.19,.83,.18,1)'});
     }
   }
 }
 profileNav.querySelector('.profile-prev').onclick=()=>moveProfile(-1);
 profileNav.querySelector('.profile-next').onclick=()=>moveProfile(1);
 function movePhoto(dir){
   if(current<0||profiles[current].photos.length<2)return;
   setPhoto(page+dir);
 }
 arrows.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>movePhoto(i?1:-1));
 swipe(pinned,movePhoto);
 // Collectible event tickets. The main sheet and the perforated stub remain separate.
 const eventRail=shows.querySelector('.event-rail');
 const foilTickets=new URLSearchParams(location.search).get('tickets')!=='classic';
 if(foilTickets)eventRail.dataset.ticketStyle='foil';
 const saved=new Set();try{for(const id of JSON.parse(localStorage.getItem('yi:ideas')||'[]'))if(program.some(p=>p.img===id))saved.add(id)}catch{}
 const eventButtons=[];
 program.forEach((entry,i)=>{
  const card=document.createElement('article');card.className='event-poster event-ticket';card.dataset.event=entry.img;
  const ticketMain=document.createElement('div');ticketMain.className='event-ticket-main';
  const top=document.createElement('div');top.className='event-ticket-top';
  const brand=document.createElement('span');brand.className='event-ticket-brand';brand.textContent='you in?';
  const label=document.createElement('span');label.className='event-kind';label.textContent=entry.kind;
  top.append(brand,label);
  const heading=document.createElement('h3');heading.textContent=entry.head.join(' ');
  const description=document.createElement('p');description.textContent=ru(entry.text);
  ticketMain.append(top,heading,description);
  if(foilTickets){
   const code=document.createElement('span');code.className='event-format-code';code.textContent='MEET / '+String(i+1).padStart(2,'0');
   const agenda=document.createElement('div');agenda.className='event-ticket-agenda';const agendaLabel=document.createElement('span'),agendaText=document.createElement('strong');agendaLabel.textContent='В программе';agendaText.textContent=ru(entry.agenda);agenda.append(agendaLabel,agendaText);
   const meta=document.createElement('dl');meta.className='event-ticket-meta';
   for(const [name,value] of [['С собой',entry.take],['Кому',entry.who]]){const row=document.createElement('div'),dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=name;dd.textContent=ru(value);row.append(dt,dd);meta.append(row);}
   const note=document.createElement('p');note.className='event-ticket-note';note.textContent=ru(entry.note);
   ticketMain.append(agenda,meta,note);top.append(code);
  }
  const button=document.createElement('button');button.type='button';button.className='event-save event-ticket-stub';button.dataset.event=entry.img;
  const stubType=document.createElement('span');stubType.className='stub-type';stubType.textContent=foilTickets?'YOU IN? / OFFLINE':'offline club';
  const stubLabel=document.createElement('strong');stubLabel.className='ticket-action';
  const stubHint=document.createElement('span');stubHint.className='ticket-hint';
  button.append(stubType,stubLabel,stubHint);
  button.addEventListener('click',()=>{
   const keep=saved.has(entry.img);if(keep)saved.delete(entry.img);else saved.add(entry.img);
   if(!keep&&!reduce.matches){button.getAnimations().forEach(a=>a.cancel());button.animate([{transform:'translate(0,0) rotate(0)'},{transform:innerWidth>740&&!foilTickets?'translate(13px,0) rotate(3deg)':'translate(0,12px) rotate(1.8deg)',offset:.64},{transform:innerWidth>740&&!foilTickets?'translateX(5px)':'translateY(4px)'}],{duration:450,easing:'cubic-bezier(.2,.8,.2,1)'});}
   try{localStorage.setItem('yi:ideas',JSON.stringify([...saved]));}catch{}syncSavedEvents();});
  card.append(ticketMain,button);eventRail.append(card);eventButtons.push(button);
 });
 function syncSavedEvents(){eventButtons.forEach((b,i)=>{const keep=saved.has(program[i].img);b.setAttribute('aria-pressed',String(keep));b.closest('.event-ticket').classList.toggle('kept',keep);b.querySelector('.ticket-action').textContent=keep?'Сохранено ✓':'Хочу пойти';b.querySelector('.ticket-hint').textContent=keep?'Убрать из списка':'Оторвать билет ↗';b.setAttribute('aria-label',(keep?'Убрать из сохранённых: ':'Оторвать и сохранить билет: ')+program[i].head.join(' '));});shows.querySelector('.saved-count').textContent='Сохранено: '+saved.size+' из '+program.length;}
 syncSavedEvents();
 let eventDrag=null;
 eventRail.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'||e.button!==0||e.target.closest('button'))return;eventDrag={id:e.pointerId,x:e.clientX,l:eventRail.scrollLeft};eventRail.setPointerCapture(e.pointerId);eventRail.classList.add('dragging');});
 eventRail.addEventListener('pointermove',e=>{if(eventDrag?.id===e.pointerId)eventRail.scrollLeft=eventDrag.l+eventDrag.x-e.clientX;});
 const stopEventDrag=e=>{if(eventDrag?.id!==e.pointerId)return;eventDrag=null;eventRail.classList.remove('dragging');};eventRail.addEventListener('pointerup',stopEventDrag);eventRail.addEventListener('pointercancel',stopEventDrag);eventRail.addEventListener('lostpointercapture',stopEventDrag);
 eventRail.addEventListener('keydown',e=>{if(e.target!==eventRail||!['ArrowLeft','ArrowRight'].includes(e.key))return;e.preventDefault();eventRail.scrollBy({left:(e.key==='ArrowRight'?1:-1)*eventRail.clientWidth*.68,behavior:smoothScroll()});});
const stage=hero.querySelector('.stage'), names=hero.querySelector('.names');
const match=hero.querySelector('.match'), letter=hero.querySelector('.letter');
const covers=[1,1,0,0,0,0,0,0];
const faces=profiles.map((person,i)=>{
 const btn=document.createElement('button'),img=new Image();
 btn.type='button';
 btn.setAttribute('aria-label',person.fullName);
 img.alt='';img.src=person.photos[covers[i]];
 if(person.quarterTurn)img.style.rotate='-90deg';
 btn.append(img);
 btn.onclick=()=>{if(current!==i)moveProfile(i-current)};
 profileNav.querySelector('.faces').append(btn);
 return btn;
});
const palettes=[['#ff6d1c','#ff0aaf','#ffad32'],['#6742ff','#ff349a','#e476ff'],['#4765ff','#11ceff','#4fffbb'],['#6547ff','#9a54ff','#7b9aff'],['#ee2f4b','#fe7528','#ff3b96'],['#4b7df9','#16efba','#00d1ff'],['#066bd9','#00dd97','#1ae6d7'],['#ff642e','#e82a87','#a398fd']];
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
   if(root.dataset.guide==='on'&&spot.el.closest('.story'))continue;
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
 vx=new Vortex(stage,{canvases:sheets,colors:palettes.map(p=>p[0]),dark:document.documentElement.dataset.theme==='dark',reduced:reduce.matches,onFrame});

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
   const count=profiles.length,k=(i-currentStep+count)%count,a=2.75+k*Math.PI*2/count+(reduce.matches?0:walk*.05);
   const size=min(w*.225,h*.222)*(1-.37*k/count);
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
 queueProfileFit();
 vx?.setPaused(true);
 overlay.scrollTop=detail.scrollTop=profileBody.scrollTop=0;
 exit.focus({preventScroll:true});
 if(reduce.matches)return;
 const ease='cubic-bezier(.19,.83,.18,1)';
 const dst=profileBubble.getBoundingClientRect();
 profileBubble.getAnimations().forEach(a=>a.cancel());
 const dx=rect?.width?clamp(rect.left+rect.width/2-dst.left-dst.width/2,-64,64):0;
 const dy=rect?.height?clamp(rect.top+rect.height/2-dst.top-dst.height/2,-48,48):12;
 profileBubble.animate([{opacity:0,transform:`translate(${dx}px,${dy}px) scale(.93)`},{opacity:1,transform:'none'}],{duration:420,easing:ease});
}
function close(){
 if(current===-1)return;
 for(const el of [pinned,profileBubble])el.getAnimations().forEach(a=>a.cancel());
 overlay.close();
 current=-1;page=0;vx?.setPaused(false);lastFocus.focus({preventScroll:true});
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
   if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();const dir=e.key==='ArrowLeft'?-1:1;if(e.target.closest('.gallery'))movePhoto(dir);else moveProfile(dir)}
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
   e.preventDefault();setStep((Math.round(getStep())+(['ArrowDown','ArrowRight'].includes(e.key)?1:-1)+profiles.length)%profiles.length,smoothScroll())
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
   const follow=over&&spot<0&&ts-pointerPos<1600&&!reduce.matches;
   const a=1-Math.exp(-dt*6.6);
   const lit=lead;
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
 {a:0,b:1,roles:['Кино','Предметный дизайн'],connection:'Disco Elysium',text:'Настя готовит короткий метр, Мария проектирует мебель. Обе любят Disco Elysium. Каким бы получился номер в отеле из игры, если бы они собрали декорации вместе?'},
 {a:2,b:5,roles:['Свет','Фотография'],connection:'Свет в кадре',text:'Лиза делает лампы, Василиса снимает фото и видео. А если снять один и тот же портрет при свете трёх разных ламп?'},
 {a:4,b:6,roles:['Айдентика','Веб-дизайн'],connection:'Визуальный стиль',text:'Лина любит айдентику, Настя Сим делает медиапроект. А если придумать для него обложку, которая меняется в зависимости от того, что ты читаешь?'}
];
const weave=story.querySelector('.weave');
const people=[...weave.querySelectorAll('.person')];
let pair=0;
function example(next,animate=true){
 pair=next;
 const e=examples[pair];
 story.querySelector('.possibility').textContent=ru(e.text);
 story.querySelector('.story-connection strong').textContent=e.connection;
 story.dataset.example=String(pair);
 people.forEach((person,k)=>{
   const index=k?e.b:e.a,p=profiles[index],cover=covers[index];
   const img=person.querySelector('img');
   img.src=p.photos[cover];
   img.classList.toggle('upright',p.quarterTurn);
   img.style.objectPosition=p.photoPositions?.[cover]||(p.photoX===1?'right center':'50% 35%');
   const role=person.parentElement.querySelector('span');
   role.textContent=e.roles[k];
   person.setAttribute('aria-label',p.brand+' '+p.line);

   person.onclick=()=>show(index,person);

 });
 if(animate&&!reduce.matches){playStoryPair();storyMotion(story.querySelector('.possibility'),850,0,22,520);}
}
function storyMotion(el,delay=0,x=0,y=24,duration=600){
 if(!el||reduce.matches)return;
 el.getAnimations().forEach(a=>a.cancel());
 el.animate([{opacity:0,transform:`translate(${x}px,${y}px) scale(.98)`,filter:'blur(5px)'},{opacity:1,transform:'none',filter:'blur(0px)'}],{duration,delay,fill:'backwards',easing:'cubic-bezier(.19,.82,.17,1)'});
}
function bounceConnection(el,delay=0){
 if(!el||reduce.matches)return;
 el.getAnimations().forEach(a=>a.cancel());
 const dx=innerWidth>980?Math.min(300,Math.max(100,innerWidth*.2)):64;
 el.animate([
  {opacity:0,transform:`perspective(760px) translate3d(${-dx}px,38px,-170px) rotateY(-36deg) rotateX(13deg) scale(.74)`,offset:0},
  {opacity:1,transform:'perspective(760px) translate3d(16px,-9px,45px) rotateY(6deg) rotateX(-3deg) scale(1.06)',offset:.68},
  {opacity:1,transform:'perspective(760px) translate3d(0,0,0) rotateY(0deg) rotateX(0deg) scale(1)',offset:1}
 ],{duration:770,delay,fill:'backwards',easing:'cubic-bezier(.19,.82,.17,1)'});
}
function playStoryPair(offset=0){
 const [first,second]=weave.querySelectorAll('.couple');
 storyMotion(first.querySelector('span'),offset+0,-60,12,630);
 storyMotion(first.querySelector('picture'),offset+140,-35,38,640);
 storyMotion(first.querySelector('b'),offset+300,0,25,540);
 storyMotion(second.querySelector('picture'),offset+440,45,28,640);
 storyMotion(second.querySelector('span'),offset+590,60,12,650);
 bounceConnection(weave.querySelector('.story-connection'),offset+800);
}
example(0,false);
// Position-driven reveal: forwards and backwards use exactly the same timeline.
const storyHeader=story.querySelector('.storytext'), storyFooter=story.querySelector('.storyfoot');
const [firstRow,secondRow]=weave.querySelectorAll('.couple');
const connection=weave.querySelector('.story-connection');
const revealItems=[
 [storyHeader.querySelector('h2'),storyHeader,0,0,36],
 [storyHeader.querySelector('p'),storyHeader,.065,24,26],
 [firstRow.querySelector('span'),firstRow,.01,-90,30],
 [firstRow.querySelector('picture'),firstRow,.08,-44,58],
 [firstRow.querySelector('b'),firstRow,.15,0,28],
 [secondRow.querySelector('picture'),secondRow,0,64,45],
 [secondRow.querySelector('span'),secondRow,.07,95,24],
 [connection,secondRow,.13,0,24],
 [storyFooter.querySelector('p'),storyFooter,0,-18,24],
 [storyFooter.querySelector('button'),storyFooter,.06,16,24]
];
for(const [el,, ,dx,dy] of revealItems){el.dataset.scrollReveal='';el.style.setProperty('--reveal-x',dx+'px');el.style.setProperty('--reveal-y',dy+'px');}
let storyFrame=0;
function updateStoryScroll(){
 storyFrame=0;
 if(reduce.matches){story.removeAttribute('data-scroll-motion');return;}
 story.setAttribute('data-scroll-motion','');
 const vh=innerHeight;
 const positions=new Map();
 const staged=innerWidth>740&&vh>=560;
 const storyTop=story.getBoundingClientRect().top;
 const scene=clamp((vh*.96-storyTop)/(vh*.96));
 const held=staged?clamp(-storyTop/Math.max(1,story.offsetHeight-vh)):0;
 story.style.setProperty('--pair-travel',(Math.sin(held*Math.PI)*30).toFixed(2)+'px');
 const phases=[0,.08,.18,.29,.39,.48,.55,.63,.68,.74];
 for(const [index,[el,anchor,delay]] of revealItems.entries()){
  if(!positions.has(anchor))positions.set(anchor,anchor.getBoundingClientRect().top);
  let top=positions.get(anchor);
  if(el===connection&&innerWidth<=980)top=Math.max(top,connection.offsetTop+weave.getBoundingClientRect().top-40);
  let progress=staged?clamp((scene-phases[index])/.24):clamp((vh*.98-top-delay*vh)/(vh*.30));
  progress=progress*progress*(3-2*progress);
  el.style.setProperty('--reveal',progress.toFixed(3));
  if(el===connection){
   const t=progress-1,arc=1+2.25*t*t*t+1.25*t*t;
   const mark=firstRow.querySelector('b').getBoundingClientRect(),frame=weave.getBoundingClientRect();
   const distance=innerWidth>980?clamp(connection.offsetLeft-(mark.right-frame.left)-18,70,380):64;
   connection.style.setProperty('--bounce-x',((arc-1)*distance).toFixed(2)+'px');
   connection.style.setProperty('--bounce-y',((1-arc)*36).toFixed(2)+'px');
   connection.style.setProperty('--bounce-z',((arc-1)*150).toFixed(2)+'px');
   connection.style.setProperty('--bounce-r',((arc-1)*34).toFixed(2)+'deg');
   connection.style.setProperty('--bounce-scale',(.76+.24*arc).toFixed(3));
  }
 }
}
function queueStoryScroll(){if(!storyFrame)storyFrame=requestAnimationFrame(updateStoryScroll);}
window.addEventListener('scroll',queueStoryScroll,{passive:true});window.addEventListener('resize',queueStoryScroll,{passive:true});
reduce.addEventListener?.('change',queueStoryScroll);
updateStoryScroll();
story.querySelector('.swap').onclick=()=>example((pair+1)%examples.length);
swipe(weave,delta=>example((pair+delta+examples.length)%examples.length));

const noteTitle=note.querySelector('.message'),copy=note.querySelector('.copy');
let topicIndex=1,ideaIndex=0,take=0,copying;
function setMessage(i,j,v=0){
 topicIndex=i;ideaIndex=j;take=v;
 const item=briefs[i][j];
 clearTimeout(copying);copy.textContent='Скопировать';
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

// Each shutter is a scene in the scroll timeline; clicking a heading also selects its scene.
const how=root.querySelector('#how'),howDeck=how.querySelector('.how-deck'),howItems=[...howDeck.querySelectorAll('details')];
const howVariant=new URLSearchParams(location.search).get('accordion');how.dataset.variant=/^(?:[1-9]|10)$/.test(howVariant||'')?howVariant:'3';
const howPanel=how.querySelector('.how-panel');const howTravel=()=>Math.max(1,how.offsetHeight-howPanel.offsetHeight);
let howFrame=0,howActive=0,howLock=0;
function scrollDeckEnabled(){return !reduce.matches&&innerHeight>=(innerWidth>740?560:810);}
function setHow(index){if(index===howActive&&howItems[index].open){howDeck.dataset.active=String(index);return;}howActive=index;howItems[index].open=true;howItems.forEach((el,i)=>{if(i!==index)el.open=false;});howDeck.dataset.active=String(index);}
function syncHow(){
 howFrame=0;
 const enabled=scrollDeckEnabled();
 how.toggleAttribute('data-scroll-deck',enabled);
 if(!enabled)return;
 const rect=how.getBoundingClientRect(),travel=howTravel();
 if(performance.now()<howLock)return;
 const index=Math.min(howItems.length-1,Math.floor(clamp(-rect.top/travel,0,.99999)*howItems.length));
 setHow(index);
}
function queueHow(){if(!howFrame)howFrame=requestAnimationFrame(syncHow);}
howItems.forEach((item,i)=>{
 const summary=item.querySelector('summary');
 summary.addEventListener('click',e=>{
  if(!scrollDeckEnabled())return;
  e.preventDefault();
  const t=how.getBoundingClientRect().top+scrollY,travel=howTravel();
  howLock=performance.now()+680;setHow(i);window.scrollTo({top:t+travel*(i+.5)/howItems.length,behavior:smoothScroll()});
  setTimeout(queueHow,710);
 });
 item.addEventListener('toggle',()=>{if(item.open){howActive=i;howDeck.dataset.active=String(i);}});
});
howDeck.addEventListener('keydown',e=>{if(!scrollDeckEnabled()||!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key)||!e.target.closest('summary'))return;e.preventDefault();const i=clamp(howActive+(['ArrowDown','ArrowRight'].includes(e.key)?1:-1),0,howItems.length-1);howItems[i].querySelector('summary').click();howItems[i].querySelector('summary').focus({preventScroll:true});});
window.addEventListener('scroll',queueHow,{passive:true});window.addEventListener('resize',queueHow,{passive:true});reduce.addEventListener?.('change',queueHow);syncHow();

// The editorial strip is a genuine horizontal, drag-scrollable rail. Vertical wheel motion still belongs to the page.
for(const rail of how.querySelectorAll('.scenario-rail')){
 let pointer=null;
 rail.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'||e.button!==0)return;pointer={id:e.pointerId,x:e.clientX,left:rail.scrollLeft};rail.setPointerCapture(e.pointerId);rail.classList.add('dragging');});
 rail.addEventListener('pointermove',e=>{if(pointer?.id!==e.pointerId)return;rail.scrollLeft=pointer.left+pointer.x-e.clientX;});
 const done=e=>{if(pointer?.id!==e.pointerId)return;pointer=null;rail.classList.remove('dragging');};
 rail.addEventListener('pointerup',done);rail.addEventListener('pointercancel',done);rail.addEventListener('lostpointercapture',done);
 rail.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight'].includes(e.key))return;e.preventDefault();rail.scrollBy({left:(e.key==='ArrowRight'?1:-1)*rail.clientWidth*.65,behavior:smoothScroll()});});
}

const choices=atlas.querySelector('.topics-choices');
const descriptions=atlas.querySelectorAll('.topics-description');
const crossings=[
 {related:1,idea:'Вместе придумать визуальный мир короткого метра.'},
 {related:3,idea:'Снять клип на ещё не выпущенный трек.'},
 {related:1,idea:'Собрать образ и снять авторский эдиториал.'},
 {related:4,idea:'Превратить звучание в движущуюся графику.'},
 {related:0,idea:'Оживить айдентику в короткой анимации.'},
 {related:0,idea:'Собрать иллюстрированный зин вместе.'},
 {related:2,idea:'Придумать визуальную историю о стиле.'}
];
const topicCrossing=atlas.querySelector('.topic-crossing'),topicLink=atlas.querySelector('.topic-link');
function showCrossing(i,animate=true){
 const match=crossings[i],label=bands[match.related].textContent.trim();
 atlas.dataset.currentTopic=String(i);
 topicLink.querySelector('.topic-related').textContent=label;
 topicCrossing.querySelector('.topic-idea').textContent=ru(match.idea);
 topicLink.onclick=()=>bands[match.related].click();
 if(animate&&!reduce.matches){
  topicCrossing.getAnimations().forEach(a=>a.cancel());
  topicCrossing.animate([{opacity:.3,transform:'translateX(15px)'},{opacity:1,transform:'none'}],{duration:460,easing:'cubic-bezier(.2,.8,.2,1)'});
 }
}
showCrossing(0,false);
bands.forEach((button,i)=>{
 button.onclick=()=>{
   if(button.getAttribute('aria-pressed')==='true')return;
   bands.forEach((b,j)=>{
     b.setAttribute('aria-pressed',String(j===i));
     descriptions[j].setAttribute('aria-hidden',String(j!==i));
   });
   setMessage(i,0);
   showCrossing(i);
 };
});
// Scroll-linked scene transitions, inspired by the pinned cinematic sections in the reference.
const atlasTitle=atlas.querySelector('h2'),atlasBottom=atlas.querySelector('.topics-bottom');
const extraScenes=[
 [how,[how.querySelector('.section-head'),howDeck]],
 [note,[note.querySelector('.note-head h2'),note.querySelector('.subject'),note.querySelector('.note-hint'),note.querySelector('.message'),note.querySelector('.actions')]],
 [shows,[shows.querySelector('.section-head'),shows.querySelector('.event-rail'),shows.querySelector('.event-info')]]
];
for(const [,parts] of extraScenes)for(const el of parts)if(el)el.dataset.scenePart='';
let sceneFrame=0;
function sceneEase(x){x=clamp(x);return x*x*(3-2*x)}
function updateSceneMotion(){
 sceneFrame=0;
 const vh=innerHeight;
 if(reduce.matches){root.removeAttribute('data-scene-motion');document.documentElement.removeAttribute('data-scene-motion');hero.style.removeProperty('--scene-out');story.style.removeProperty('--scene-out');return;}
 root.setAttribute('data-scene-motion','');document.documentElement.setAttribute('data-scene-motion','');
 const storyRect=story.getBoundingClientRect(),atlasRect=atlas.getBoundingClientRect();
 const heroOut=innerWidth>740?1-sceneEase((vh*.7-storyRect.top)/(vh*.7)):1;
 hero.style.setProperty('--scene-out',heroOut.toFixed(3));
 const storyOut=innerWidth>740?1-sceneEase((vh-storyRect.bottom)/(vh*.46)):1;
 story.style.setProperty('--scene-out',storyOut.toFixed(3));
 const scene=clamp((vh*.95-atlasRect.top)/(vh*.95));
 atlasTitle.style.setProperty('--scene-reveal',sceneEase(scene/.3).toFixed(3));
 const inOrder=[...choices.querySelectorAll('button')];
 inOrder.forEach((el,i)=>{
  const p=sceneEase((scene-.09-i*.078)/.36);
  el.style.setProperty('--scene-reveal',p.toFixed(3));
 });
 atlasBottom.style.setProperty('--scene-reveal',sceneEase((scene-.61)/.34).toFixed(3));
 for(const [section,parts] of extraScenes){
  if(!section)continue;
  const rect=section.getBoundingClientRect(),p=section.classList.contains('outro')&&scrollY+vh>=document.documentElement.scrollHeight-10?1:clamp((vh*.96-rect.top)/(vh*.96));
  parts.forEach((el,i)=>{if(!el)return;const visible=section.classList.contains('outro')?sceneEase((vh*.98-el.getBoundingClientRect().top)/(vh*.22)):sceneEase((p-i*.12)/.36);el.style.setProperty('--scene-reveal',visible.toFixed(3));});
 }
}
function queueSceneMotion(){if(!sceneFrame)sceneFrame=requestAnimationFrame(updateSceneMotion)}
window.addEventListener('scroll',queueSceneMotion,{passive:true});window.addEventListener('resize',queueSceneMotion,{passive:true});reduce.addEventListener?.('change',queueSceneMotion);updateSceneMotion();
// The light follows a continuous two-dimensional path across actual glyphs in each scene.
const guideEnabled=new URLSearchParams(location.search).get('guide')!=='off';
if(guideEnabled)root.dataset.guide='on';
const inkKnown=new Set();let inkX=0,inkY=0,inkGoal=null,inkLoop=0,inkActive=false;
function inkLines(el){
 const r=document.createRange();
 if(el.classList.contains('echo')&&el.firstChild)r.selectNode(el.firstChild);else r.selectNodeContents(el);
 return [...r.getClientRects()].filter(b=>b.width>2&&b.height>2);
}
function inkCopy(el){return el.classList.contains('echo')?el.firstChild?.textContent:el.textContent;}
function inkPoint(el){const box=el.getBoundingClientRect(),lines=inkLines(el),ln=lines[Math.floor((lines.length-1)*.5)]||box;return {x:ln.left+ln.width*.55,y:ln.top+ln.height*.5};}
function inkAnchors(){
 return [
  {section:story,points:[storyHeader.querySelector('.echo'),connection.querySelector('strong')]},
 ].map(g=>({...g,points:g.points.filter(el=>el&&el.getClientRects().length&&el.textContent.trim())}));
}
function updateInkGoal(){
 if(!guideEnabled||reduce.matches||current>=0){inkGoal=null;hero.style.removeProperty('--hero-guide');return;}
 const vh=innerHeight,groups=inkAnchors();
 const handoff=sceneEase(clamp((vh*.88-story.getBoundingClientRect().top)/(vh*.48)));
 hero.style.setProperty('--hero-guide',(1-handoff).toFixed(3));
 let active=groups.map(g=>({...g,rect:g.section.getBoundingClientRect()})).filter(g=>g.rect.top<vh*.86&&g.rect.bottom>vh*.10&&g.points.length).sort((a,b)=>{
  const dist=g=>vh*.38<g.rect.top?g.rect.top-vh*.38:vh*.38>g.rect.bottom?vh*.38-g.rect.bottom:0;
  return dist(a)-dist(b);
 })[0];
 if(!active){inkGoal=null;return;}
 const r=active.rect;
 let progress;
 if(active.section===story){progress=clamp((vh*.78-r.top)/(vh*.78+Math.max(0,story.offsetHeight-vh)));}
 else if(active.section===how&&scrollDeckEnabled()){
  const travel=howTravel();progress=r.top>0?clamp((vh*.80-r.top)/(vh*.8))*.23:clamp((-r.top/travel)*howItems.length-howActive,0,1);
 }else progress=clamp((vh*.84-r.top)/(Math.max(vh*.62,r.height)+vh*.32));
 const n=active.points.length,seg=clamp(progress*(n-1),0,n-1),i=Math.min(n-1,Math.floor(seg)),j=Math.min(n-1,i+1),blend=sceneEase(clamp((seg-i-.18)/.60)),a=inkPoint(active.points[i]),b=inkPoint(active.points[j]);
 inkGoal={x:mix(a.x,b.x,blend),y:mix(a.y,b.y,blend),from:active.points[i],to:active.points[j],blend,group:active,handoff,all:groups.flatMap(g=>g.points)};
 if(!inkActive){inkX=a.x;inkY=a.y;inkActive=true;}
}
let inkLast=0;
function animateInk(t){
 inkLoop=requestAnimationFrame(animateInk);
 if(t-inkLast<30)return;inkLast=t;
 if(!inkGoal||!guideEnabled||current>=0||reduce.matches){for(const el of inkKnown)el.style.setProperty('--ink-alpha','0');inkActive=false;return;}
 const a=inkPoint(inkGoal.from),b=inkPoint(inkGoal.to),box=inkGoal.from.getBoundingClientRect();
 const driftX=Math.sin(t*.0011)*Math.min(65,box.width*.14),driftY=Math.cos(t*.0015)*Math.min(13,box.height*.15);
 inkX=mix(inkX,mix(a.x,b.x,inkGoal.blend)+driftX,.16);inkY=mix(inkY,mix(a.y,b.y,inkGoal.blend)+driftY,.16);
 colors.forEach((col,i)=>document.documentElement.style.setProperty('--guide-color-'+(i+1),'rgb('+col.map(Math.round).join(',')+')'));
 const targets=inkGoal.all,measurements=targets.map(el=>({el,rect:el.getBoundingClientRect(),size:parseFloat(getComputedStyle(el).fontSize)}));
 let best=null,bestAlpha=0;
 for(const {el,rect:r,size} of measurements){
  if(!r.width||!r.height)continue;
  const radius=clamp(size*2.3,55,175),ry=clamp(size*1.3,28,90),distX=Math.max(r.left-inkX,0,inkX-r.right),distY=Math.max(r.top-inkY,0,inkY-r.bottom),distance=Math.hypot(distX/radius,distY/ry);
  const alpha=clamp(1-distance)*.94*inkGoal.handoff;
  if(alpha<.01){if(inkKnown.has(el))el.style.setProperty('--ink-alpha','0');continue;}
  inkKnown.add(el);el.dataset.inkGuided='';
  const copy=inkCopy(el);
  // The same native text metrics as the underlying run; no offset or padding added.
  const plain=el.classList.contains('echo')||el.children.length===0;
  if(plain&&copy&&el.dataset.inkCopy!==copy)el.dataset.inkCopy=copy;
  if(!plain)delete el.dataset.inkCopy;
  el.style.setProperty('--ink-x',((inkX-r.left)/r.width*100).toFixed(1)+'%');el.style.setProperty('--ink-y',((inkY-r.top)/r.height*100).toFixed(1)+'%');
  el.style.setProperty('--ink-alpha',alpha.toFixed(3));
  if(alpha>bestAlpha){bestAlpha=alpha;best=el;}
 }
 for(const el of inkKnown)if(!targets.includes(el))el.style.setProperty('--ink-alpha','0');
 if(best)root.dataset.guideTarget=(best.classList.contains('echo')?best.firstChild.textContent:best.textContent).trim().slice(0,65);else root.removeAttribute('data-guide-target');
}
let inkGoalFrame=0;
function queueGuide(){if(!inkGoalFrame)inkGoalFrame=requestAnimationFrame(()=>{inkGoalFrame=0;updateInkGoal()});}
window.addEventListener('scroll',queueGuide,{passive:true});window.addEventListener('resize',queueGuide,{passive:true});root.addEventListener('click',queueGuide);howItems.forEach(d=>d.addEventListener('toggle',queueGuide));reduce.addEventListener?.('change',queueGuide);updateInkGoal();if(guideEnabled)inkLoop=requestAnimationFrame(animateInk);

const accessPanel=document.querySelector('#join');
const accessButton=document.querySelector('.access-toggle');
function toggleAccess(open){
 accessButton.setAttribute('aria-expanded',String(open));
 accessPanel.hidden=!open;
 if(open)requestAnimationFrame(()=>accessPanel.scrollIntoView({block:'end',behavior:smoothScroll()}));
}
accessButton.onclick=()=>toggleAccess(accessPanel.hidden);
document.querySelector('a[href="#join"]').addEventListener('click',e=>{e.preventDefault();toggleAccess(true);history.replaceState(null,'','#join');});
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

if(['wave','index','press'].includes(concept)){
 show(0);
}
