// Continuous threads between the two portraits, drawn at the device's resolution.
const tau = Math.PI * 2
export function createThread(canvas){
 const c = canvas.getContext('2d')
 let width=0,height=0,at=0,hover=0
 const api={dirty:true,paint(time,progress){
   if(!this.dirty && time-at<1/32)return
   at=time
   this.dirty=false
   hover+=(this.aim-hover)*.09
   if(!width)return
   c.clearRect(0,0,width,height)
   const small=width<740
   const center=small?.41:.53
   const wave=Math.sin(time*.69)*.04+.18*(progress-.5)+.04*hover
   const strength=(small?.1:.18)+.025*Math.cos(time*.42)
   const grad=c.createLinearGradient(0,0,width,0)
   grad.addColorStop(0,'#5743f3')
   grad.addColorStop(.23,'#7f76ff')
   grad.addColorStop(.42,'#9d96fe')
   grad.addColorStop(.55,'#7699e8')
   grad.addColorStop(.75,'#8cad54')
   grad.addColorStop(1,'#afdc22')
   c.strokeStyle=grad
   c.lineWidth=width>900?1.3:.95
   for(let j=0;j<31;j++){
     const s=j/30-.5, v=center+wave
     c.globalAlpha=.26+.5*(1-Math.abs(s*1.6))
     c.beginPath()
     c.moveTo(-10,height*(v+.17+s*.32))
     c.bezierCurveTo(width*.13,height*(v-.52-s*.2),width*.31,height*(v-.16+s*.83),width*.4,height*(v+strength+s*.18))
     c.bezierCurveTo(width*.53,height*(v+strength*2.26-s*.17),width*.62,height*(v+strength*2.35-s*.33),width*.68,height*(v+.08+s*.14))
     c.bezierCurveTo(width*.8,height*(v-.59+s*.57),width*.91,height*(v+.22-s*.62),width+10,height*(v-.07-s*.33))
     c.stroke()
   }
 },aim:0}
 new ResizeObserver(()=>{
    const dpr=Math.min(devicePixelRatio||1,2)
    width=canvas.clientWidth;height=canvas.clientHeight
    canvas.width=width*dpr;canvas.height=height*dpr;c.setTransform(dpr,0,0,dpr,0,0)
    api.dirty=true
 }).observe(canvas)
 canvas.parentElement.addEventListener('pointermove',e=>{api.aim=(e.clientX/Math.max(1,width)-.5)*2})
 canvas.parentElement.addEventListener('pointerleave',()=>api.aim=0)
 return api
}

// The same line work appears on the event stub and the project covers.
const ns='http://www.w3.org/2000/svg'
function shape(tag,attrs){
 const el=document.createElementNS(ns,tag)
 for(const [key,value] of Object.entries(attrs))el.setAttribute(key,value)
 return el
}
export function stamp(svg,seed){
 const g=shape('g',{fill:'none',stroke:'currentColor','stroke-width':1.45,transform:'translate(80 80)'})
 for(let i=0;i<26;i++){
   const angle=i*180/26
   const y=10+12*Math.sin(i/26*tau*(seed+1))
   g.append(shape('ellipse',{rx:72,ry:Math.max(7,17+y*.91),transform:'rotate('+angle+')'}))
 }
 svg.replaceChildren(g)
}
export function drawPoster(seed){
 const el=document.createElement('div')
 el.className='art art'+(seed%5)
 el.setAttribute('aria-hidden','true')
 const svg=shape('svg',{viewBox:'0 0 320 320',preserveAspectRatio:'xMidYMid slice'})
 const g=shape('g',{fill:'none',stroke:'currentColor','stroke-width':1.7,transform:'translate(160 160)'})
 const type=seed%7
 for(let i=0;i<40;i++){
  const t=i/39,a=t*tau
  let path
  if(type===0)path=shape('ellipse',{rx:137,ry:20+45*t,transform:'rotate('+(t*173)+')'})
  if(type===1)path=shape('rect',{x:-113,y:-82,width:226,height:164,rx:3,transform:'rotate('+(t*114-65)+') translate(0 '+(30*Math.sin(a))+')'})
  if(type===2)path=shape('ellipse',{cx:9*Math.cos(a),cy:65*Math.sin(a),rx:126,ry:28,transform:'rotate('+(t*91-45)+')'})
  if(type===3)path=shape('path',{d:'M -200 '+(40*t-36)+' C -100 '+(-440*t+60)+' 40 '+(330*t+60)+' 210 '+(-140*t-18)})
  if(type===4)path=shape('rect',{x:-99,y:-99,width:198,height:198,rx:14,transform:'rotate('+(t*130)+') scale('+(1.32-t*1.24)+')'})
  if(type===5)path=shape('ellipse',{rx:102,ry:29,cx:42,cy:0,transform:'rotate('+(360*t)+')'})
  if(type===6)path=shape('path',{d:'M -162 2 Q -85 '+(-290+450*t)+' 0 0 T 162 0',transform:'rotate('+(t*154)+')'})
  g.append(path)
 }
 svg.append(g)
 el.append(svg)
 return el
}
