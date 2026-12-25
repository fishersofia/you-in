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
import './refinements.css'
import './experience.css'
import {briefs} from './briefs.js'
if(new URLSearchParams(location.search).get('palette')!=='soft')document.documentElement.dataset.colorway='acid';
const ids=['nastya','maria','liza','elnur','lina','vasilisa','nastya-sim','olga','veronika'];
const profiles=ids.map(id=>{
 const p=WORKS.find(w=>w.brand===({nastya:'Настя',maria:'Мария',liza:'Лиза',elnur:'Эльнур',lina:'Лина',vasilisa:'Василиса','nastya-sim':'Настя Сим',olga:'Ольга',veronika:'Вероника'})[id]);
 return {...p,img:id,quarterTurn:id==="vasilisa",photos:p.photos||[p.img]};
});
const assets={'nastya-portrait':profiles[0].photos[1],'maria-second':profiles[1].photos[1]};
const root=document.getElementById('yi-contact');
const middleOptions=new URLSearchParams(location.search);
root.dataset.pairMode='tape';
root.dataset.professionMode=middleOptions.get('profession')==='field'?'field':'type';
const [hero,story,note,shows]=['.encounter','.story','.note','.shows'].map(key=>root.querySelector(key));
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
 const ru=t=>t.replace(/(?<![\p{L}\p{N}-])((?:а|без|в|во|для|до|за|и|из|к|ко|на|над|не|ни|но|о|об|обо|от|по|под|при|про|с|со|у|же|или|либо|через|перед|после|между|среди|около|вокруг|возле|кроме|ради|сквозь|сверх|вместо|из-за|из-под))[ \t]+(?=[\p{L}\p{N}«„"(])/giu,'$1\u00a0');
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
   portrait.classList.toggle('upright',p.quarterTurn&&page===0);
   const crop=p.photoPositions?.[page]||(p.photoX===1?'right center':'50% 34%');
   const mobileCrop={maria:['50% 30%','52% 42%'],liza:['50% 54%'],lina:['50% 15%'],vasilisa:['95% 50%']};
   portrait.style.setProperty('--crop',crop);
   portrait.style.setProperty('--mobile-crop',mobileCrop[p.img]?.[page]||crop);
   arrows.hidden=len<2;
   arrows.querySelector('.gallery-status').textContent='Фото '+(page+1)+' из '+len;
   const thumbs=arrows.querySelector('.photo-thumbs');
   if(thumbs.dataset.person!==p.img){
     thumbs.dataset.person=p.img;
     thumbs.replaceChildren(...p.photos.map((src,i)=>{
       const btn=document.createElement('button'),img=new Image();
       btn.type='button';btn.setAttribute('aria-label','Фото '+(i+1)+' из '+len);
       img.alt='';img.src=src;img.draggable=false;img.style.objectPosition=p.photoPositions?.[i]||'50% 30%';
       if(p.quarterTurn&&i===0)img.style.rotate='-90deg';
       btn.append(img);btn.onclick=()=>setPhoto(i);return btn;
     }));
   }
   [...thumbs.children].forEach((btn,i)=>btn.setAttribute('aria-pressed',String(i===page)));
 }

const concept=new URLSearchParams(location.search).get('profile');
detail.dataset.look=['press','index'].includes(concept)?concept:'wave';
detail.classList.toggle('tight',new URLSearchParams(location.search).get('spacing')==='tight');
const tabs=[...detail.querySelectorAll('.profile-tabs button')];
let fitFrame=0;
function queueProfileFit(){cancelAnimationFrame(fitFrame);fitFrame=requestAnimationFrame(fitProfile);}
function fitProfile(){
 if(!overlay.open)return;
 detail.style.removeProperty('--mobile-profile-height');
 detail.classList.remove('fit-compact','fit-tight','fit-scroll');
 if(detail.dataset.section==='project'&&!matchMedia('(max-width:740px), (max-height:600px)').matches){
  detail.dataset.section='about';tabs.forEach((t,i)=>t.setAttribute('aria-pressed',String(i===0)));
 }
 // Keep the entire active tab in the available panel at ordinary viewport sizes.
 const over=()=>profileBody.scrollHeight>profileBody.clientHeight+2;
 if(over())detail.classList.add('fit-compact');
 if(over())detail.classList.add('fit-tight');
 if(over())detail.classList.add('fit-scroll');
 if(matchMedia('(max-width:740px)').matches&&detail.dataset.look==='wave'&&!detail.classList.contains('fit-scroll')){
  // Size the card around the visible tab instead of reserving an enormous
  // blank area under a short biography. The portrait and navigation stay intact.
  const bodyRect=profileBody.getBoundingClientRect();
  const bodyTop=bodyRect.top;
  const bottom=Math.max(...[...profileBody.children].filter(el=>getComputedStyle(el).display!=='none').map(el=>el.getBoundingClientRect().bottom),bodyTop);
  // The opening animation scales profileBubble. Measure its layout height,
  // not its transient painted size, otherwise the direct-open path falls
  // back to the full 630px card even when a short tab fits in much less.
  const scaleY=bodyRect.height/Math.max(1,profileBody.offsetHeight)||1;
  const target=Math.ceil((bottom-bodyTop)/scaleY+16+profileNav.offsetHeight);
  detail.style.setProperty('--mobile-profile-height',Math.max(345,target)+'px');
  if(over()){
   const required=detail.offsetHeight+profileBody.scrollHeight-profileBody.clientHeight+3;
   detail.style.setProperty('--mobile-profile-height',Math.max(target,required)+'px');
   if(over())detail.style.removeProperty('--mobile-profile-height');
  }
 }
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
   detail.dataset.shortBio=String((p.text||'').length<210);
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
   find('.metadata').textContent=ru([p.city,age,work].filter(Boolean).join(' · '));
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
 swipe(pinned,movePhoto);
 // Collectible event tickets. The main sheet and the perforated stub remain separate.
 const eventRail=shows.querySelector('.event-rail');
 const foilTickets=new URLSearchParams(location.search).get('tickets')!=='classic';
 if(foilTickets)eventRail.dataset.ticketStyle='foil';
 const saved=new Set();try{for(const id of JSON.parse(localStorage.getItem('yi:ideas')||'[]'))if(program.some(p=>p.img===id))saved.add(id)}catch{}
 const eventButtons=[];
 const savedPanel=shows.querySelector('#saved-events'),savedToggle=shows.querySelector('.saved-count'),savedList=shows.querySelector('.saved-list'),savedStatus=shows.querySelector('.status');
 function showSaved(open){savedPanel.hidden=!open;savedToggle.setAttribute('aria-expanded',String(open));}
 savedToggle.onclick=()=>showSaved(savedPanel.hidden);
 savedPanel.querySelector('.saved-close').onclick=()=>{showSaved(false);savedToggle.focus();};
 savedPanel.querySelector('.saved-access').onclick=e=>{e.preventDefault();toggleAccess(true);};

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
   const agenda=document.createElement('div');agenda.className='event-ticket-agenda';const agendaLabel=document.createElement('span'),agendaText=document.createElement('strong');agendaLabel.textContent='В программе';agendaText.textContent=ru(entry.agenda);agenda.append(agendaLabel,agendaText);
   const meta=document.createElement('dl');meta.className='event-ticket-meta';
   for(const [name,value] of [['С собой',entry.take],['Кому',entry.who]]){const row=document.createElement('div'),dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=name;dd.textContent=ru(value);row.append(dt,dd);meta.append(row);}
   const note=document.createElement('p');note.className='event-ticket-note';note.textContent=ru(entry.note);
   ticketMain.append(agenda,meta,note);
  }
  const button=document.createElement('button');button.type='button';button.className='event-save event-ticket-stub';button.dataset.event=entry.img;
  const stubType=document.createElement('span');stubType.className='stub-type';stubType.textContent=foilTickets?'YOU IN? / OFFLINE':'offline club';
  const stubLabel=document.createElement('strong');stubLabel.className='ticket-action';
  const stubHint=document.createElement('span');stubHint.className='ticket-hint';
  button.append(stubType,stubLabel,stubHint);
  button.addEventListener('click',()=>{
   const keep=saved.has(entry.img);if(keep)saved.delete(entry.img);else saved.add(entry.img);
   if(!keep&&!reduce.matches){button.getAnimations().forEach(a=>a.cancel());button.animate([{transform:'translate(0,0) rotate(0)'},{transform:innerWidth>740?'translate(21px,-2px) rotate(4deg)':'translate(0,16px) rotate(2deg)',offset:.58},{transform:innerWidth>740?'translateX(5px)':'translateY(4px)'}],{duration:510,easing:'cubic-bezier(.22,.62,.27,1)'});}
   try{localStorage.setItem('yi:ideas',JSON.stringify([...saved]));}catch{}syncSavedEvents();if(!keep)showSaved(true);savedStatus.textContent=keep?'Билет убран из списка.':'Билет в твоём списке. Открой «Мои билеты».';});
  card.append(ticketMain,button);eventRail.append(card);eventButtons.push(button);
 });
 function syncSavedEvents(){eventButtons.forEach((b,i)=>{const keep=saved.has(program[i].img);b.setAttribute('aria-pressed',String(keep));b.closest('.event-ticket').classList.toggle('kept',keep);b.querySelector('.ticket-action').textContent=keep?'Сохранено ✓':'Хочу пойти';b.querySelector('.ticket-hint').textContent=keep?'Убрать из списка':'Оторвать билет ↗';b.setAttribute('aria-label',(keep?'Убрать из сохранённых: ':'Оторвать и сохранить билет: ')+program[i].head.join(' '));});savedToggle.textContent='Мои билеты ('+saved.size+') ↗';savedList.replaceChildren();
 for(const entry of program.filter(p=>saved.has(p.img))){const li=document.createElement('li'),title=document.createElement('strong'),kind=document.createElement('span'),remove=document.createElement('button');li.dataset.event=entry.img;title.textContent=entry.head.join(' ');kind.textContent=entry.kind;remove.type='button';remove.textContent='Убрать ×';remove.onclick=()=>{eventButtons[program.indexOf(entry)].click();savedToggle.focus();};li.append(title,kind,remove);savedList.append(li);}
 if(!saved.size){const li=document.createElement('li');li.textContent='Пока ни одного билета. Выбери встречу выше.';savedList.append(li);}}
 syncSavedEvents();
 let eventDrag=null;
 eventRail.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'||e.button!==0||e.target.closest('button'))return;eventDrag={id:e.pointerId,x:e.clientX,l:eventRail.scrollLeft};eventRail.setPointerCapture(e.pointerId);eventRail.classList.add('dragging');});
 eventRail.addEventListener('pointermove',e=>{if(eventDrag?.id===e.pointerId)eventRail.scrollLeft=eventDrag.l+eventDrag.x-e.clientX;});
 const stopEventDrag=e=>{if(eventDrag?.id!==e.pointerId)return;eventDrag=null;eventRail.classList.remove('dragging');};eventRail.addEventListener('pointerup',stopEventDrag);eventRail.addEventListener('pointercancel',stopEventDrag);eventRail.addEventListener('lostpointercapture',stopEventDrag);
 eventRail.addEventListener('keydown',e=>{if(e.target!==eventRail||!['ArrowLeft','ArrowRight'].includes(e.key))return;e.preventDefault();eventRail.scrollBy({left:(e.key==='ArrowRight'?1:-1)*eventRail.clientWidth*.68,behavior:smoothScroll()});});
 // Tickets advance automatically and respond to the pointer like a printed sheet.
 // Vertical page scrolling never disables autoplay; deliberate rail interactions
 // postpone it temporarily, while the pause button remains an explicit choice.
 const eventAuto=shows.querySelector('.event-auto');
 const ticketCards=[...eventRail.querySelectorAll('.event-ticket')];
 let ticketVisible=false,ticketPaused=reduce.matches,ticketDirection=1,ticketNextAt=Infinity,ticketTiltFrame=0,ticketTiltTimer=0;
 let hoverCard=null;
 const finePointer=matchMedia('(hover:hover) and (pointer:fine)');
 function postponeTickets(ms=7500){ticketNextAt=Math.max(Number.isFinite(ticketNextAt)?ticketNextAt:0,performance.now()+ms);}
 function setTicketPause(value){
  ticketPaused=value;
  eventAuto.setAttribute('aria-pressed',String(value));
  eventAuto.textContent=value?'▶':'Ⅱ';
  eventAuto.setAttribute('aria-label',value?'Продолжить автоматическое листание билетов':'Приостановить автоматическое листание билетов');
  eventAuto.title=value?'Продолжить':'Пауза';
  ticketNextAt=performance.now()+1100;
 }
 function resetHover(card=hoverCard){
  if(!card)return;
  card.style.setProperty('--ticket-hover-x','0deg');
  card.style.setProperty('--ticket-hover-y','0deg');
  card.style.setProperty('--ticket-rise','0px');
  if(hoverCard===card)hoverCard=null;
 }
 setTicketPause(ticketPaused);
 eventAuto.onclick=()=>setTicketPause(!ticketPaused);
 const ticketObserver=new IntersectionObserver(([entry])=>{
  const visible=entry.isIntersecting&&entry.intersectionRatio>=.25;
  if(visible!==ticketVisible){ticketVisible=visible;ticketNextAt=visible?performance.now()+1100:Infinity;}
 },{threshold:[0,.25,.5,1]});
 ticketObserver.observe(eventRail);
 eventRail.addEventListener('pointerdown',()=>{postponeTickets();resetHover();},{passive:true});
 eventRail.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY)||e.shiftKey)postponeTickets();},{passive:true});
 eventRail.addEventListener('keydown',()=>postponeTickets(),{passive:true});
 eventRail.addEventListener('pointermove',e=>{
  if(reduce.matches||!finePointer.matches||e.pointerType==='touch'||eventDrag)return;
  const card=e.target.closest('.event-ticket');
  if(!card){resetHover();return;}
  if(hoverCard!==card){resetHover();hoverCard=card;}
  const r=card.getBoundingClientRect();
  const x=Math.max(-1,Math.min(1,(e.clientX-r.left)/r.width*2-1));
  const y=Math.max(-1,Math.min(1,(e.clientY-r.top)/r.height*2-1));
  card.style.setProperty('--ticket-hover-x',(-y*8).toFixed(2)+'deg');
  card.style.setProperty('--ticket-hover-y',(x*10).toFixed(2)+'deg');
  card.style.setProperty('--ticket-rise','-3px');
  postponeTickets(1500);
 },{passive:true});
 eventRail.addEventListener('pointerleave',()=>resetHover());
 reduce.addEventListener?.('change',()=>{setTicketPause(reduce.matches);resetHover();});
 document.addEventListener('visibilitychange',()=>{ticketNextAt=document.hidden?Infinity:performance.now()+1100;});
 setInterval(()=>{
  if(!ticketVisible||ticketPaused||reduce.matches||document.hidden||eventDrag||!savedPanel.hidden||document.querySelector('dialog[open]'))return;
  if(eventRail.contains(document.activeElement)&&document.activeElement.matches(':focus-visible')){postponeTickets(1800);return;}
  if(performance.now()<ticketNextAt)return;
  ticketNextAt=performance.now()+3000;
  const maxScroll=eventRail.scrollWidth-eventRail.clientWidth;
  if(maxScroll<4)return;
  const points=[...new Set(ticketCards.map(card=>Math.min(maxScroll,Math.max(0,card.offsetLeft-ticketCards[0].offsetLeft))))].sort((a,b)=>a-b);
  const x=eventRail.scrollLeft;
  if(x>=maxScroll-6)ticketDirection=-1;
  else if(x<=6)ticketDirection=1;
  const choices=ticketDirection===1?points:points.slice().reverse();
  const next=choices.find(point=>ticketDirection===1?point>x+6:point<x-6);
  if(next!==undefined){resetHover();eventRail.scrollTo({left:next,behavior:'smooth'});}
 },200);
 function paintTicketTilt(){
  ticketTiltFrame=0;
  const center=eventRail.scrollLeft+eventRail.clientWidth/2;
  for(const card of ticketCards){
   const relative=(card.offsetLeft+card.offsetWidth/2-center)/eventRail.clientWidth;
   card.style.setProperty('--ticket-turn',Math.max(-3,Math.min(3,relative*6)).toFixed(2)+'deg');
   card.style.setProperty('--ticket-roll',Math.max(-.55,Math.min(.55,relative*1.1)).toFixed(2)+'deg');
  }
 }
 eventRail.addEventListener('scroll',()=>{
  if(reduce.matches)return;
  if(!ticketTiltFrame)ticketTiltFrame=requestAnimationFrame(paintTicketTilt);
  clearTimeout(ticketTiltTimer);
  ticketTiltTimer=setTimeout(()=>{for(const card of ticketCards){card.style.setProperty('--ticket-turn','0deg');card.style.setProperty('--ticket-roll','0deg');}},180);
 },{passive:true});

const stage=hero.querySelector('.stage'), names=hero.querySelector('.names');
const match=hero.querySelector('.match'), letter=hero.querySelector('.letter');
const covers=[1,1,0,0,0,0,0,0,1];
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
const palettes=[['#ff6d1c','#ff0aaf','#ffad32'],['#6742ff','#ff349a','#e476ff'],['#4765ff','#11ceff','#4fffbb'],['#6547ff','#9a54ff','#7b9aff'],['#ee2f4b','#fe7528','#ff3b96'],['#4b7df9','#16efba','#00d1ff'],['#066bd9','#00dd97','#1ae6d7'],['#ff642e','#e82a87','#a398fd'],['#1465f5','#69e5f4','#deff49']];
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
 profileBubble.animate([{opacity:0,transform:`translate(${dx}px,${dy}px) scale(.93)`},{opacity:1,transform:'none'}],{duration:420,easing:ease}).finished.then(queueProfileFit,()=>{});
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
 if(hit!==spot){spot=hit;vx?.setHover(hit);stage.classList.toggle('hot',hit>=0);hero.querySelector('.scroll-caption').textContent=hit>=0?profiles[hit].fullName+' ↗':'Листай или выбери фото';}
};
function clearDrag(){drag=null;stage.classList.remove('drag')}
stage.onpointercancel=clearDrag;
stage.onpointerup=e=>{
 if(!drag||e.pointerId!==drag.id)return;
 const {at,moved}=drag;clearDrag();
 if(!moved&&at>=0)show(at);
 else if(moved&&!paired)setStep(Math.round(getStep()),smoothScroll());
};
hero.onpointerleave=()=>{over=false;spot=-1;tx=ty=0;vx?.setHover(-1);vx?.setPointer(0,0);stage.classList.remove('hot');hero.querySelector('.scroll-caption').textContent='Листай или выбери фото';};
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
 if(!active&&(!hasStory||!echoes.some(e=>e.visible))){last=ts;return;}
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
 {a:0,b:1,roles:['Кино','Предметный дизайн'],connection:'Disco Elysium',text:'Обе любят Disco Elysium. А если вместе придумать декорации к фильму по игре?'},
 {a:2,b:5,photos:[1,1],roles:['Свет','Фотография'],connection:'Свет в кадре',text:'А если снять один и тот же портрет при свете трёх разных ламп?'},
 {a:4,b:6,roles:['Айдентика','Веб-дизайн'],connection:'Визуальный стиль',text:'А если придумать для медиапроекта обложку, которая меняется в зависимости от того, что ты читаешь?'},
 {a:7,b:3,photos:[1,0],roles:['Дизайн костюма','Продуктовый дизайн'],connection:'Кино',text:'Оба интересуются кино. А если придумать костюм и визуальный стиль для одного короткого метра?'}
];
const weave=story.querySelector('.weave');
const storyPlus=weave.querySelector('.story-plus');
let isConnected=false;
function renderIntersection(value,animate=false){
 const entry=examples[pair],intersection=story.querySelector('.story-connection'),strong=intersection.querySelector('strong'),possibility=story.querySelector('.possibility');
 intersection.querySelector('span').textContent=value?'Точка пересечения найдена':'Точка пересечения';
 strong.textContent=value?entry.connection:'Что общего?';
 possibility.textContent=value?ru(entry.text):ru('Нажми на плюс, чтобы найти общий интерес.');
 if(animate&&value&&!reduce.matches){storyMotion(strong,0,0,10,430);storyMotion(possibility,70,0,10,450);}
}
function setConnected(value){
 isConnected=value;story.dataset.connected=String(value);storyPlus.setAttribute('aria-pressed',String(value));storyPlus.setAttribute('aria-label',value?'Скрыть точку пересечения':'Показать общий интерес');storyPlus.title=value?'Скрыть совпадение':'Найти общее';story.querySelector('.magnet-hint').textContent=value?'Точка найдена · листай вбок ↔':'Листай вбок ↔';
 renderIntersection(value,true);
 if(typeof resetConnectionFlight==='function')resetConnectionFlight();
}
storyPlus.onclick=()=>{pairTouched=true;setConnected(!isConnected);schedulePair(isConnected?9600:7000);};
const people=[...weave.querySelectorAll('.person')];
let pair=0;
function example(next,animate=true){
 pair=next;
 if(animate)setConnected(false);
 const e=examples[pair];
 renderIntersection(isConnected);
 story.style.setProperty('--intersection-a',palettes[e.a][0]);story.style.setProperty('--intersection-b',palettes[e.b][1]);
 story.querySelector('.magnet-hint').textContent=isConnected?'Точка найдена · листай вбок ↔':'Листай вбок ↔';
 story.dataset.example=String(pair);
 people.forEach((person,k)=>{
   const index=k?e.b:e.a,p=profiles[index],cover=e.photos?.[k]??covers[index];
   const [rim,core,edge]=palettes[index];person.style.setProperty('--pair-rim',rim);person.style.setProperty('--pair-core',core);person.style.setProperty('--pair-edge',edge);
   const img=person.querySelector('img');
   img.src=p.photos[cover];
   img.classList.toggle('upright',p.quarterTurn&&cover===0);
   img.style.objectPosition=p.photoPositions?.[cover]||(p.photoX===1?'right center':'50% 35%');
   const role=person.parentElement.querySelector('span');
   role.textContent=e.roles[k];role.dataset.person=p.brand;role.dataset.long=String(e.roles[k].length>13);role.dataset.medium=String(e.roles[k].length>=8&&e.roles[k].length<=13);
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
function playStoryPair(offset=0){
 const [first,second]=weave.querySelectorAll('.couple');
 storyMotion(first.querySelector('span'),offset+0,0,8,450);
 storyMotion(first.querySelector('picture'),offset+80,0,12,460);
 storyMotion(storyPlus,offset+150,0,0,370);
 storyMotion(second.querySelector('picture'),offset+200,0,12,460);
 storyMotion(second.querySelector('span'),offset+280,0,8,450);
 if(typeof resetConnectionFlight==='function')resetConnectionFlight();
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
 [storyPlus,weave,.15,0,28],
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
 const staged=innerWidth>980&&vh>=610;
 const storyRect=story.getBoundingClientRect(),storyTop=storyRect.top;
 if(storyRect.top<vh&&storyRect.bottom>0){const box=weave.getBoundingClientRect();const pos=clamp((vh-box.top)/(vh+box.height));weave.style.setProperty('--sway',(pos-.5)*min(vh*.32,260)+'px');}
 const scene=clamp((vh*.96-storyTop)/(vh*.96));
 const held=staged?clamp(-storyTop/Math.max(1,story.offsetHeight-vh)):0;
 story.style.setProperty('--pair-travel',(Math.sin(held*Math.PI)*30).toFixed(2)+'px');
 if(root.dataset.pairMode==='tape')weave.style.setProperty('--tape-x',((held-.5)*Math.min(140,innerWidth*.115)).toFixed(2)+'px');
 const phases=[0,.08,.18,.29,.39,.48,.55,.63,.68,.74];
 for(const [index,[el,anchor,delay]] of revealItems.entries()){
  if(!positions.has(anchor))positions.set(anchor,anchor.getBoundingClientRect().top);
  let top=positions.get(anchor);
  if(el===connection&&innerWidth<=980)top=Math.max(top,connection.offsetTop+weave.getBoundingClientRect().top-40);
  let progress=staged?clamp((scene-phases[index])/.24):clamp((vh*.98-top-delay*vh)/(vh*.30));
  progress=progress*progress*(3-2*progress);
  el.style.setProperty('--reveal',progress.toFixed(3));

 }
}
function queueStoryScroll(){if(!storyFrame)storyFrame=requestAnimationFrame(updateStoryScroll);}
window.addEventListener('scroll',queueStoryScroll,{passive:true});window.addEventListener('resize',queueStoryScroll,{passive:true});
reduce.addEventListener?.('change',queueStoryScroll);
updateStoryScroll();
let flightRAF=0,flightLast=0,flight=null,flightDirty=true;
const storyPanel=story.querySelector('.story-panel');
const flightTargets=[storyHeader.querySelector('h2'),storyHeader.querySelector('p'),...weave.querySelectorAll('.couple > span,.story-plus,.person'),...storyFooter.children];
function resetConnectionFlight(){flight=null;flightDirty=true;if(!flightRAF)flightRAF=requestAnimationFrame(flyConnection);}
function flyConnection(now){
 flightRAF=0;
 const r=storyPanel.getBoundingClientRect();
 const active=!isConnected&&!changingPair&&!document.hidden&&!reduce.matches&&innerWidth>980&&innerHeight>=610&&r.top<innerHeight*.32&&r.bottom>innerHeight*.7;
 if(!active){connection.style.removeProperty('transform');flight=null;flightLast=0;return;}
 if(flightDirty||!flight){
  connection.style.transform='none';
  const base=connection.getBoundingClientRect();
  const bounds={l:16,t:16,r:r.width-base.width-16,b:r.height-base.height-16};
  const obstacles=flightTargets.map(el=>{const b=el.getBoundingClientRect();return {l:b.left-r.left-base.width-5,r:b.right-r.left+5,t:b.top-r.top-base.height-5,b:b.bottom-r.top+5};});
  const old=flight;
  flight={x:old?.x??base.left-r.left,y:old?.y??base.top-r.top,vx:old?.vx??(-160-Math.random()*30),vy:old?.vy??(105+Math.random()*40),impact:old?.impact??0,axis:old?.axis??'x',baseX:base.left-r.left,baseY:base.top-r.top,bounds,obstacles};
  const free=(x,y)=>x>=bounds.l&&x<=bounds.r&&y>=bounds.t&&y<=bounds.b&&!obstacles.some(o=>x>o.l&&x<o.r&&y>o.t&&y<o.b);
  if(!free(flight.x,flight.y)){
   let closest=null;for(let y=bounds.t;y<=bounds.b;y+=18)for(let x=bounds.l;x<=bounds.r;x+=18)if(free(x,y)){
    const d=Math.hypot(x-flight.x,y-flight.y);if(!closest||d<closest.d)closest={x,y,d};
   }
   if(closest){flight.x=closest.x;flight.y=closest.y;}
  }
  flightDirty=false;
 }
 const f=flight,dt=Math.min(.034,flightLast?(now-flightLast)/1000:.016);flightLast=now;
 const hit=(x,y)=>f.obstacles.some(o=>x>o.l&&x<o.r&&y>o.t&&y<o.b);
 // Short physical steps prevent tunnelling past thin letters on a slow frame.
 const steps=Math.max(1,Math.ceil(dt/.009));
 for(let step=0;step<steps;step++){
  const h=dt/steps;
  let nx=f.x+f.vx*h,ny=f.y+f.vy*h;
  let impactX=nx<f.bounds.l||nx>f.bounds.r||hit(nx,f.y);
  let impactY=ny<f.bounds.t||ny>f.bounds.b||hit(f.x,ny);
  if(!impactX&&!impactY&&hit(nx,ny)){impactX=impactY=true;}
  if(impactX){
   f.vx=-f.vx;f.vy+=Math.random()*50-25;f.impact=1;f.axis='x';
   nx=clamp(f.x+f.vx*h,f.bounds.l,f.bounds.r);
  }
  if(impactY){
   f.vy=-f.vy;f.vx+=Math.random()*50-25;f.impact=1;f.axis='y';
   ny=clamp(f.y+f.vy*h,f.bounds.t,f.bounds.b);
  }
  if(!hit(nx,f.y))f.x=nx;
  if(!hit(f.x,ny))f.y=ny;
  if(impactX||impactY){
   const speed=clamp(Math.hypot(f.vx,f.vy)*1.025,190,245);
   const length=Math.hypot(f.vx,f.vy)||1;
   f.vx=f.vx/length*speed;f.vy=f.vy/length*speed;
  }
 }
 f.impact*=Math.exp(-dt*13);
 const squash=f.impact*.095;
 const sx=f.axis==='x'?1-squash:1+squash*.65;
 const sy=f.axis==='y'?1-squash:1+squash*.65;
 const tilt=(f.vx>=0?1:-1)*f.impact*4;
 connection.style.transform='translate3d('+((f.x-f.baseX).toFixed(2))+'px,'+((f.y-f.baseY).toFixed(2))+'px,0) rotate('+tilt.toFixed(2)+'deg) scale('+sx.toFixed(3)+','+sy.toFixed(3)+')';
 flightRAF=requestAnimationFrame(flyConnection);
}
function wakeFlight(){flightDirty=true;if(!flightRAF)flightRAF=requestAnimationFrame(flyConnection);}
 window.addEventListener('scroll',wakeFlight,{passive:true});window.addEventListener('resize',resetConnectionFlight,{passive:true});
 document.addEventListener('visibilitychange',wakeFlight);reduce.addEventListener?.('change',wakeFlight);
 wakeFlight();
const pairTrack=weave.querySelector('.pair-track');
const pairPause=story.querySelector('.pair-pause'),pairNext=story.querySelector('.swap');
let changingPair=false,pairPaused=reduce.matches,pairVisible=false,nextPairAt=Infinity,pairTouched=false;
const pairDwell=7300;
function schedulePair(delay=pairDwell){nextPairAt=performance.now()+delay;}
function pausePair(value){
 pairPaused=value;pairPause.setAttribute('aria-pressed',String(value));pairPause.textContent=value?'▶':'Ⅱ';
 const title=value?'Продолжить автоматическую смену пар':'Приостановить автоматическую смену пар';
 pairPause.setAttribute('aria-label',title);pairPause.title=value?'Продолжить':'Пауза';
 schedulePair();
}
pairPause.onclick=()=>pausePair(!pairPaused);
pausePair(pairPaused);
reduce.addEventListener?.('change',()=>pausePair(reduce.matches));
const pairObserver=new IntersectionObserver(entries=>{
 pairVisible=entries[0].isIntersecting&&entries[0].intersectionRatio>=.63;
 if(pairVisible)schedulePair();else nextPairAt=Infinity;
},{threshold:[0,.63,1]});pairObserver.observe(storyPanel);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&pairVisible)schedulePair();});
for(const p of profiles){const img=new Image();img.src=p.photos[covers[profiles.indexOf(p)]]||p.photos[0];}
function pairAnimation(el,frames,duration,delay=0){
 if(!el)return null;
 return el.animate(frames,{duration,delay,fill:'both',easing:'cubic-bezier(.45,.04,.22,1)'});
}
function finishPairAnimations(animations){return Promise.all(animations.filter(Boolean).map(a=>a.finished.catch(()=>{})));}
async function changeStoryPair(delta=1,manual=true){
 if(changingPair)return;
 changingPair=true;pairTouched=false;if(manual&&pairVisible)schedulePair();
 const next=(pair+delta+examples.length)%examples.length;
 const fullTape=root.dataset.pairMode==='tape'&&innerWidth>980&&innerHeight>=610;
 if(reduce.matches||!fullTape){example(next,true);changingPair=false;schedulePair();return;}
 // Both sides move as one tape; the shared interest and explanation change
 // only as the old pair is completely out of view. There is no mismatched
 // instant where the next name is attached to the previous portrait.
 const label=story.querySelector('.story-connection'),possibility=story.querySelector('.possibility');
 setConnected(false);
 const distance=Math.min(130,innerWidth*.10)*Math.sign(delta||1);
 const outgoing=[
  pairAnimation(pairTrack,[{translate:'0px 0',opacity:1},{translate:(-distance*.16)+'px 0',opacity:.25,offset:.35},{translate:(-distance)+'px 0',opacity:0}],610),
  pairAnimation(label,[{opacity:1},{opacity:0}],330),
  pairAnimation(possibility,[{opacity:1},{opacity:0}],330)
 ];
 await finishPairAnimations(outgoing);
 example(next,false);resetConnectionFlight();
 outgoing.forEach(a=>a?.cancel());
 const incoming=[
  pairAnimation(pairTrack,[{translate:distance+'px 0',opacity:0},{translate:(distance*.12)+'px 0',opacity:.75,offset:.65},{translate:'0px 0',opacity:1}],790),
  pairAnimation(label,[{opacity:0},{opacity:1}],440,420),
  pairAnimation(possibility,[{opacity:0},{opacity:1}],440,470)
 ];
 await finishPairAnimations(incoming);incoming.forEach(a=>a?.cancel());
 changingPair=false;resetConnectionFlight();schedulePair(manual?9600:pairDwell);
}
pairNext.onclick=()=>changeStoryPair(1,true);
setInterval(()=>{
 if(!pairVisible||pairPaused||reduce.matches||document.hidden||changingPair||document.querySelector('dialog[open]'))return;
 if(story.querySelector('.person:hover,.story-plus:hover,.story-actions:hover,.person:focus-visible,.story-plus:focus-visible,.story-actions button:focus-visible')){schedulePair();return;}
 if(performance.now()>=nextPairAt)changeStoryPair(1,false);
 else if(!pairTouched&&!isConnected&&performance.now()>=nextPairAt-3400){setConnected(true);}
},240);
let storyPointerFrame=0,storyPointer={x:0,y:0};
story.addEventListener('pointermove',e=>{if(e.pointerType==='touch'||reduce.matches)return;const r=story.getBoundingClientRect();storyPointer={x:clamp((e.clientX-r.left)/r.width),y:clamp((e.clientY-r.top)/Math.min(r.height,innerHeight))};if(!storyPointerFrame)storyPointerFrame=requestAnimationFrame(()=>{storyPointerFrame=0;weave.style.setProperty('--mx',((storyPointer.x-.5)*35).toFixed(2)+'px');weave.style.setProperty('--my',((storyPointer.y-.5)*22).toFixed(2)+'px');weave.style.setProperty('--split',(44+storyPointer.x*12).toFixed(2)+'%');weave.style.setProperty('--tape-pointer',((storyPointer.x-.5)*Math.min(105,innerWidth*.09)).toFixed(2)+'px');});},{passive:true});
story.addEventListener('pointerleave',()=>{weave.style.setProperty('--mx','0px');weave.style.setProperty('--my','0px');weave.style.setProperty('--split','50%');weave.style.setProperty('--tape-pointer','0px');},{passive:true});

// A deliberate horizontal gesture advances one pair; ordinary vertical
// scrolling always continues through the page, without a scroll trap.
swipe(weave,delta=>changeStoryPair(delta,true));
let pairWheel=0,pairWheelLast=0,pairWheelLocked=false;
storyPanel.addEventListener('wheel',e=>{
 if(e.ctrlKey||Math.abs(e.deltaX)<=Math.abs(e.deltaY)*1.25)return;
 if(e.cancelable)e.preventDefault();
 const now=performance.now();
 if(now-pairWheelLast>260){pairWheel=0;pairWheelLocked=false;}
 pairWheelLast=now;
 if(pairWheelLocked||changingPair)return;
 pairWheel+=e.deltaX*(e.deltaMode===1?16:e.deltaMode===2?innerWidth:1);
 if(Math.abs(pairWheel)>=66){pairWheelLocked=true;changeStoryPair(Math.sign(pairWheel),true);}
},{passive:false});



const draftPhotos=[
 {src:new URL('../assets/draft-sofia-zine.jpg',import.meta.url).href,title:'Зин и предметная съёмка',kind:'Дизайн'},
 {src:new URL('../assets/draft-friend-flowers.jpg',import.meta.url).href,title:'Постановочная съёмка',kind:'Фотография'},
 {src:new URL('../assets/draft-double-portrait.jpg',import.meta.url).href,title:'Двойной портрет',kind:'Иллюстрация'},
 {src:new URL('../assets/draft-sofia-object.jpg',import.meta.url).href,title:'Эксперимент с прозрачной формой',kind:'Предметный дизайн'},
 {src:new URL('../assets/draft-friend-pins.jpg',import.meta.url).href,title:'Серия значков',kind:'Дизайн'},
 {src:new URL('../assets/draft-fashion.jpg',import.meta.url).href,title:'Работа над коллекцией',kind:'Мода'},
 {src:new URL('../assets/draft-modeling-looks.jpg',import.meta.url).href,title:'Образы перед показом',kind:'Моделинг'},
 {src:new URL('../assets/draft-friend-medusa.jpg',import.meta.url).href,title:'Графический набросок',kind:'Иллюстрация'},
 {src:new URL('../assets/draft-friend-set.jpg',import.meta.url).href,title:'На съёмочной площадке',kind:'Кино'},
 {src:new URL('../assets/draft-render.jpg',import.meta.url).href,title:'Пробный рендер',kind:'3D-графика'},
 {src:new URL('../assets/draft-friend-collage.jpg',import.meta.url).href,title:'Коллаж и визуальный поиск',kind:'Дизайн'}
];
const draftDialog=document.querySelector('#draft-preview');
const draftViewerImage=draftDialog.querySelector('img');
function fitDraftViewer(im){
 if(!im.naturalHeight)return;
 const ratio=im.naturalWidth/im.naturalHeight,maxWidth=Math.min(980,innerWidth*.94)-24,maxHeight=Math.min(630,innerHeight*.86-155);
 const height=Math.min(maxHeight,maxWidth/ratio),width=height*ratio,cardWidth=Math.max(Math.min(300,maxWidth),width)+24;
 draftDialog.style.setProperty('--viewer-width',Math.round(cardWidth)+'px');draftDialog.style.setProperty('--viewer-photo-height',Math.round(height)+'px');draftDialog.dataset.compact=String(cardWidth<540);
}
draftViewerImage.addEventListener('load',()=>fitDraftViewer(draftViewerImage));
window.addEventListener('resize',()=>{if(draftDialog.open)fitDraftViewer(draftViewerImage);},{passive:true});
let draftIndex=0;
function selectDraft(index){
 draftIndex=(index+draftPhotos.length)%draftPhotos.length;
 const photo=draftPhotos[draftIndex],img=draftDialog.querySelector('img');
 fitDraftViewer(archivePreload[draftIndex]);
 const kind=photo.kind==='Предметный дизайн'?'Дизайн':photo.kind;draftDialog.dataset.kind=kind;draftDialog.querySelector('.draft-kind').textContent=photo.kind;
 draftDialog.style.setProperty('--draft-image-url','url('+JSON.stringify(photo.src)+')');
 img.src=photo.src;img.alt=photo.title;draftDialog.querySelector('#draft-preview-title').textContent=photo.title;
 draftDialog.querySelector('.draft-position').textContent=(archiveItems.indexOf(draftIndex)+1)+' / '+archiveItems.length;
}
// A numbered collection: category filters change the actual set of works.
// Hover, keyboard focus and touch all select a real uploaded image.
const archive=document.querySelector('.process-gallery');
const archiveFilters=archive.querySelector('.archive-filters'),archiveNumbers=archive.querySelector('.archive-numbers'),archivePhoto=archive.querySelector('.archive-photo');
const archiveKinds=draftPhotos.map(photo=>photo.kind);
const archiveCategories=['Все','Дизайн','Фотография','Мода','Моделинг','Кино','3D-графика','Иллюстрация'];
let archiveCategory='Все',archiveSelected=0,archiveItems=[];
const archivePreload=draftPhotos.map(photo=>{const im=new Image();im.src=photo.src;return im;});
function sizeArchivePhoto(im){if(!im.naturalHeight)return;const ratio=im.naturalWidth/im.naturalHeight;archivePhoto.dataset.tall=String(ratio<.7);archivePhoto.style.setProperty('--archive-ratio',ratio);}
const archivePalette={'Дизайн':1,'Фотография':5,'Мода':0,'Моделинг':7,'Кино':3,'3D-графика':6,'Иллюстрация':4};
archivePhoto.addEventListener('load',()=>sizeArchivePhoto(archivePhoto));
function showArchive(index,animate=true){
 if(!archiveItems.includes(index))return;
 const photo=draftPhotos[index],changed=archiveSelected!==index||!archivePhoto.getAttribute('src');archiveSelected=index;
 archiveNumbers.querySelectorAll('button').forEach(button=>button.setAttribute('aria-pressed',String(Number(button.dataset.index)===index)));
 archive.querySelector('.archive-kind').textContent=archiveKinds[index];archive.querySelector('.archive-title').textContent=photo.title;
 const direction=archiveKinds[index]==='Предметный дизайн'?'Дизайн':archiveKinds[index];
 const [rim,core,edge]=palettes[archivePalette[direction]??0];archive.style.setProperty('--archive-rim',rim);archive.style.setProperty('--archive-core',core);archive.style.setProperty('--archive-edge',edge);
 archiveFilters.querySelectorAll('button').forEach(button=>button.dataset.current=String(button.textContent===direction));
 if(!changed)return;
 sizeArchivePhoto(archivePreload[index]);archivePhoto.src=photo.src;
 if(animate&&!reduce.matches){archivePhoto.getAnimations().forEach(a=>a.cancel());archivePhoto.animate([{opacity:.15,filter:'blur(8px)',scale:1.04},{opacity:1,filter:'blur(0px)',scale:1}],{duration:330,easing:'cubic-bezier(.22,.62,.27,1)'});}
}
function archiveRow(){return archiveNumbers.firstElementChild?.offsetHeight||1;}
let archiveScrollFrame=0,archiveWheelFrame=0,archiveWheelTarget=0,archiveWheelPosition=0,archiveWheelLast=0,archiveWheelTick=0;
function stopArchiveWheel(){if(archiveWheelFrame)cancelAnimationFrame(archiveWheelFrame);archiveWheelFrame=0;archiveNumbers.classList.remove('wheel-moving');}
function scrollArchive(index,smooth=true){stopArchiveWheel();const position=archiveItems.indexOf(index);if(position<0)return;archiveNumbers.scrollTo({top:position*archiveRow(),behavior:smooth&&!reduce.matches?'smooth':'instant'});if(!smooth||reduce.matches)showArchive(index);}
function filterArchive(category){
 archiveCategory=category;archiveItems=draftPhotos.map((_,i)=>i).filter(i=>category==='Все'||archiveKinds[i]===category||(category==='Дизайн'&&archiveKinds[i]==='Предметный дизайн'));
 archiveFilters.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.textContent===category)));
 archiveNumbers.replaceChildren();
 archiveItems.forEach((index,position)=>{const b=document.createElement('button'),n=document.createElement('span');b.type='button';b.dataset.index=String(index);n.textContent=String(position+1);b.append(n);b.setAttribute('aria-label',(position+1)+'. '+draftPhotos[index].title);b.setAttribute('aria-pressed','false');b.onclick=()=>scrollArchive(index);archiveNumbers.append(b);});
 const index=archiveItems.includes(archiveSelected)?archiveSelected:archiveItems[0];showArchive(index);scrollArchive(index,false);
}
archiveCategories.forEach(category=>{const b=document.createElement('button');b.type='button';b.textContent=category;b.dataset.kind=category;b.setAttribute('aria-pressed','false');b.onclick=()=>{filterArchive(category);const topic={'Дизайн':0,'Фотография':1,'Мода':2,'Моделинг':2,'Кино':1,'3D-графика':4,'Иллюстрация':5}[category];if(topic!==undefined)setMessage(topic,0);};archiveFilters.append(b);});
archiveNumbers.addEventListener('scroll',()=>{if(archiveScrollFrame)return;archiveScrollFrame=requestAnimationFrame(()=>{archiveScrollFrame=0;const position=Math.round(archiveNumbers.scrollTop/archiveRow());showArchive(archiveItems[Math.min(archiveItems.length-1,Math.max(0,position))]);});},{passive:true});
archiveNumbers.addEventListener('keydown',e=>{if(!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();const i=archiveItems.indexOf(archiveSelected),next=e.key==='Home'?0:e.key==='End'?archiveItems.length-1:Math.max(0,Math.min(archiveItems.length-1,i+(['ArrowDown','ArrowRight'].includes(e.key)?1:-1)));scrollArchive(archiveItems[next]);archiveNumbers.children[next]?.focus({preventScroll:true});});
// A restrained inertial wheel reel. High-resolution trackpads no longer
// skip half the archive; one gesture moves a few numbers at readable speed.
function animateArchiveWheel(t){
 const dt=Math.min(.04,(t-(archiveWheelTick||t-16))/1000);archiveWheelTick=t;
 const end=archiveNumbers.scrollHeight-archiveNumbers.clientHeight;
 if(t-archiveWheelLast>180)archiveWheelTarget=Math.max(0,Math.min(end,Math.round(archiveWheelTarget/archiveRow())*archiveRow()));
 const difference=archiveWheelTarget-archiveWheelPosition;
 const step=Math.sign(difference)*Math.min(Math.abs(difference),Math.max(.45,Math.abs(difference)*.14),230*dt);
 archiveWheelPosition+=step;archiveNumbers.scrollTop=Math.round(archiveWheelPosition);
 if(t-archiveWheelLast>180&&Math.abs(difference)<.7){archiveNumbers.scrollTop=Math.round(archiveWheelTarget);archiveWheelFrame=0;archiveNumbers.classList.remove('wheel-moving');return;}
 archiveWheelFrame=requestAnimationFrame(animateArchiveWheel);
}
function onArchiveWheel(e){
 if(e.ctrlKey||Math.abs(e.deltaY)<Math.abs(e.deltaX)||reduce.matches)return;
 const end=archiveNumbers.scrollHeight-archiveNumbers.clientHeight,actual=archiveNumbers.scrollTop;
 if(end<=1||(!archiveWheelFrame&&((e.deltaY<0&&actual<1)||(e.deltaY>0&&actual>=end-1))))return;
 e.preventDefault();
 if(!archiveWheelFrame){archiveNumbers.classList.add('wheel-moving');archiveWheelPosition=actual;archiveWheelTarget=actual;archiveWheelTick=0;archiveWheelFrame=requestAnimationFrame(animateArchiveWheel);}
 const pixels=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?archiveNumbers.clientHeight:1);
 archiveWheelTarget=Math.max(0,Math.min(end,archiveWheelPosition+archiveRow()*3.2,Math.max(archiveWheelPosition-archiveRow()*3.2,archiveWheelTarget+Math.max(-350,Math.min(350,pixels))*.49)));
 archiveWheelLast=performance.now();
}
archive.querySelector('.archive-visual').addEventListener('wheel',onArchiveWheel,{passive:false});
archiveNumbers.addEventListener('wheel',onArchiveWheel,{passive:false});
archiveNumbers.addEventListener('touchstart',stopArchiveWheel,{passive:true});
window.addEventListener('resize',()=>{scrollArchive(archiveSelected,false);sizeArchivePhoto(archivePhoto);},{passive:true});
archive.querySelector('.archive-open').onclick=()=>{selectDraft(archiveSelected);draftDialog.showModal();};
filterArchive('Все');

draftDialog.querySelector('.draft-close').onclick=()=>draftDialog.close();
function moveDraft(delta){const next=(archiveItems.indexOf(draftIndex)+delta+archiveItems.length)%archiveItems.length;selectDraft(archiveItems[next]);}
draftDialog.querySelector('.draft-prev').onclick=()=>moveDraft(-1);
draftDialog.querySelector('.draft-next').onclick=()=>moveDraft(1);
draftDialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();moveDraft(e.key==='ArrowLeft'?-1:1);}});
draftDialog.addEventListener('click',e=>{if(e.target===draftDialog)draftDialog.close();});
const noteTitle=note.querySelector('.message'),copy=note.querySelector('.copy');
let topicIndex=1,ideaIndex=0,take=0,copying;
function noteRu(t){
 return ru(t)
  .replace(/(?<![\p{L}\p{N}-])((?:или|что|как|чтобы|если|через|перед|после|между|около|когда))[ \t]+(?=[\p{L}\p{N}«„"(])/giu,'$1\u00a0')
  .replace(/([\p{L}\p{N}»])[ \t]+(ли|бы|же)(?=[\s.,!?;:»]|$)/giu,'$1\u00a0$2');
}
function setMessage(i,j,v=0){
 topicIndex=i;ideaIndex=j;take=v;
 const item=briefs[i][j];
 clearTimeout(copying);copy.textContent='Скопировать';delete copy.dataset.copyState;
 note.querySelector('.subject-title').textContent=noteRu(item[0]);
 note.querySelector('.subject-context').textContent=noteRu(item[1].match(/^.*?[.!?](?=\s|$)/)?.[0]||item[1]);
 note.dataset.paper=String((i*3+j*2+v)%6);

 noteTitle.textContent='«'+noteRu(item[2+v])+'»';
 if(!reduce.matches)noteTitle.getAnimations().forEach(a=>a.cancel());
 if(!reduce.matches)noteTitle.animate([{opacity:0,translate:'0 12px'},{opacity:1,translate:'0 0'}],{duration:320,easing:'cubic-bezier(.22,.62,.27,1)'});

}
note.querySelector('.shuffle').onclick=()=>setMessage(topicIndex,(ideaIndex+take)%briefs[topicIndex].length,1-take);
copy.onclick=async()=>{
 try{
   await navigator.clipboard.writeText(noteTitle.textContent.slice(1,-1).replaceAll('\u00a0',' '));
   copy.textContent='Скопировано ✓';copy.dataset.copyState='copied';
 }catch{
   const range=document.createRange();range.setStart(noteTitle.firstChild,1);range.setEnd(noteTitle.firstChild,noteTitle.textContent.length-1);
   const sel=getSelection();sel.removeAllRanges();sel.addRange(range);
   copy.textContent='Текст выделен';copy.dataset.copyState='selected';
 }
 clearTimeout(copying);copying=setTimeout(()=>{copy.textContent='Скопировать';delete copy.dataset.copyState;},2800);
};
setMessage(0,0);

// Reserve the envelope of every actual quote and every paper geometry.
// During a width transition, the next quote can momentarily occupy the
// previous, narrower shape; measuring all combinations covers that as well.
let noteMeasureFrame=0;
function measureMessageSpace(){
 noteMeasureFrame=0;
 const width=note.getBoundingClientRect().width;
 if(!width)return;
 const specimen=note.cloneNode(true);
 specimen.classList.add('note-measure');
 specimen.setAttribute('aria-hidden','true');
 specimen.inert=true;
 specimen.style.setProperty('--note-reserved','0px');
 specimen.style.width=width+'px';
 root.append(specimen);
 const title=specimen.querySelector('.subject-title'),context=specimen.querySelector('.subject-context'),quote=specimen.querySelector('.message');
 specimen.querySelector('.copy').textContent='Скопировано ✓';
 let reserve=0;
 for(const topic of briefs)for(const item of topic){
  title.textContent=noteRu(item[0]);
  context.textContent=noteRu(item[1].match(/^.*?[.!?](?=\s|$)/)?.[0]||item[1]);
  for(const copyText of item.slice(2)){
   quote.textContent='«'+noteRu(copyText)+'»';
   for(let shape=0;shape<6;shape++){
    specimen.dataset.paper=String(shape);
    reserve=Math.max(reserve,specimen.getBoundingClientRect().height);
   }
  }
 }
 specimen.remove();
 note.style.setProperty('--note-reserved',Math.ceil(reserve+2)+'px');
}
function queueMessageMeasure(){cancelAnimationFrame(noteMeasureFrame);noteMeasureFrame=requestAnimationFrame(measureMessageSpace);}
measureMessageSpace();
document.fonts?.ready.then(queueMessageMeasure);
window.addEventListener('resize',queueMessageMeasure,{passive:true});

const how=root.querySelector('#how'),howDeck=how.querySelector('.process-stage');
if(location.hash==='#directions'){history.replaceState(null,'','#how');requestAnimationFrame(()=>how.scrollIntoView({behavior:'instant'}));}

// Scroll-linked scene transitions, inspired by the pinned cinematic sections in the reference.
const extraScenes=[
 [how,[how.querySelector('.archive-side'),howDeck]],
 [note,[note.querySelector('.note-head'),note.querySelector('.paper-stage')]],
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
 const storyRect=story.getBoundingClientRect();
 const heroOut=innerWidth>740?1-sceneEase((vh*.7-storyRect.top)/(vh*.7)):1;
 hero.style.setProperty('--scene-out',heroOut.toFixed(3));
 const storyOut=1;
 story.style.setProperty('--scene-out',storyOut.toFixed(3));
 for(const [section,parts] of extraScenes){
  if(!section)continue;
  const rect=section.getBoundingClientRect(),p=section.classList.contains('outro')&&scrollY+vh>=document.documentElement.scrollHeight-10?1:clamp((vh*.96-rect.top)/(vh*.96));
  parts.forEach((el,i)=>{if(!el)return;const visible=section.classList.contains('outro')?sceneEase((vh*.98-el.getBoundingClientRect().top)/(vh*.22)):sceneEase((p-i*.12)/.36);el.style.setProperty('--scene-reveal',visible.toFixed(3));});
 }
}
function queueSceneMotion(){if(!sceneFrame)sceneFrame=requestAnimationFrame(updateSceneMotion)}
window.addEventListener('scroll',queueSceneMotion,{passive:true});window.addEventListener('resize',queueSceneMotion,{passive:true});reduce.addEventListener?.('change',queueSceneMotion);updateSceneMotion();
// Keep the opening glow exactly where it belongs. The former travelling ink
// no longer has targets on subsequent sections, so it needs no perpetual loop.
const guideEnabled=new URLSearchParams(location.search).get('guide')!=='off';
if(guideEnabled)root.dataset.guide='on';
let inkGoalFrame=0;
function updateInkGoal(){
 if(!guideEnabled||reduce.matches||current>=0){hero.style.removeProperty('--hero-guide');return;}
 const vh=innerHeight;
 const handoff=sceneEase(clamp((vh*.88-story.getBoundingClientRect().top)/(vh*.48)));
 hero.style.setProperty('--hero-guide',(1-handoff).toFixed(3));
}
function queueGuide(){if(!inkGoalFrame)inkGoalFrame=requestAnimationFrame(()=>{inkGoalFrame=0;updateInkGoal()});}
window.addEventListener('scroll',queueGuide,{passive:true});window.addEventListener('resize',queueGuide,{passive:true});reduce.addEventListener?.('change',queueGuide);updateInkGoal();

const accessPanel=document.querySelector('#join');
const accessButton=document.querySelector('.access-toggle');
const keepTouch=document.querySelector('.keep-touch');
function toggleAccess(open,animateTouch=false){
 accessButton.setAttribute('aria-expanded',String(open));
 keepTouch?.setAttribute('aria-expanded',String(open));
 accessPanel.hidden=!open;
 if(open){const scroll=()=>accessPanel.scrollIntoView({block:'end',behavior:smoothScroll()});
 if(animateTouch&&!reduce.matches)setTimeout(scroll,330);else requestAnimationFrame(scroll);}
}
accessButton.onclick=()=>toggleAccess(accessPanel.hidden);
if(keepTouch)keepTouch.onclick=()=>toggleAccess(accessPanel.hidden,true);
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
 }finally{submit.disabled=false;nameInput.readOnly=email.readOnly=false;submit.innerHTML='Жду приглашение <span aria-hidden="true">↗</span>'}
};

if(['wave','index','press'].includes(concept)){
 show(0);
}

// Apply nonbreaking spaces to static and newly rendered Russian copy without
// touching markup, SVG, inputs, or machine-readable values.
function polishCopy(node){
 if(node.nodeType===Node.TEXT_NODE){
   if(!node.parentElement||node.parentElement.closest('script,style,textarea,input,svg,canvas,[contenteditable=true]'))return;
   const text=ru(node.data);
   if(text!==node.data)node.data=text;
   return;
 }
 if(node.nodeType!==Node.ELEMENT_NODE||node.matches('script,style,textarea,input,svg,canvas,[contenteditable=true]'))return;
 const walker=document.createTreeWalker(node,NodeFilter.SHOW_TEXT);
 let text;while((text=walker.nextNode()))polishCopy(text);
}
polishCopy(document.body);
new MutationObserver(records=>{
 for(const record of records){
   if(record.type==='characterData')polishCopy(record.target);
   else for(const node of record.addedNodes)polishCopy(node);
 }
}).observe(document.body,{subtree:true,childList:true,characterData:true});
