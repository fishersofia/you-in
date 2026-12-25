import * as THREE from 'three';

// Miniatures made from the project's own palette and geometry. No borrowed
// assets or pointer-trail cutouts. Only one sculpture renders at a time.
export function initTopicSculptures(container) {
  if (!container || !matchMedia('(hover:hover) and (pointer:fine)').matches ||
      matchMedia('(prefers-reduced-motion:reduce)').matches || innerWidth <= 760) return;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});
  } catch { return; }
  renderer.setClearColor(0xffffff,0);
  renderer.setPixelRatio(Math.min(1.6,devicePixelRatio));
  renderer.outputColorSpace=THREE.SRGBColorSpace;
  renderer.toneMapping=THREE.NeutralToneMapping;
  renderer.toneMappingExposure=1.04;
  renderer.domElement.className='topic-sculpture-canvas';
  container.append(renderer.domElement);
  const scene=new THREE.Scene();
  const camera=new THREE.PerspectiveCamera(36,1,.1,30);
  camera.position.set(0,0,5.9);
  scene.add(new THREE.HemisphereLight(0xf8fdff,0x646476,2.1));
  const key=new THREE.DirectionalLight(0xffffff,3.0);key.position.set(-3,4,5);scene.add(key);
  const rim=new THREE.DirectionalLight(0xc0e2ff,1.35);rim.position.set(3,-1,3);scene.add(rim);

  const palette=[
    ['#e6ff2e','#0ad8ce','#128780'],
    ['#ffed32','#ff8637','#f33155'],
    ['#ffb6e4','#fb5073','#9d2a70'],
    ['#9ff4ff','#5574f8','#be72f0'],
    ['#dfff45','#38e6a3','#4669e5'],
    ['#aba4ff','#f39fe5','#6f57e8'],
    ['#ffcb55','#f4774f','#8263ec']
  ];
  const colorAt=(palette,t)=>{
    const a=new THREE.Color(palette[0]),b=new THREE.Color(palette[1]),c=new THREE.Color(palette[2]);
    return t<.52?a.lerp(b,t/.52):b.lerp(c,(t-.52)/.48);
  };
  function addColor(g,index){
    g.computeBoundingBox();const min=g.boundingBox.min,max=g.boundingBox.max;
    const pos=g.attributes.position,arr=new Float32Array(pos.count*3);
    for(let i=0;i<pos.count;i++){
      const tx=(pos.getX(i)-min.x)/Math.max(.001,max.x-min.x),ty=(pos.getY(i)-min.y)/Math.max(.001,max.y-min.y);
      const c=colorAt(palette[index],Math.max(0,Math.min(1,.70*(1-ty)+.3*tx)));
      arr[i*3]=c.r;arr[i*3+1]=c.g;arr[i*3+2]=c.b;
    }
    g.setAttribute('color',new THREE.BufferAttribute(arr,3));
    return g;
  }
  const mat=(side=THREE.FrontSide)=>new THREE.MeshStandardMaterial({vertexColors:true,roughness:.43,metalness:.1,side});
  const dark=new THREE.MeshStandardMaterial({color:0x171719,roughness:.43,metalness:.25});
  const white=new THREE.MeshStandardMaterial({color:0xf4f5ea,roughness:.6});
  const mesh=(g,index,side)=>new THREE.Mesh(addColor(g,index),mat(side));
  const cylinder=(r1,r2,h,m)=>new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,h,64),m);
  const torus=(r,t,index)=>mesh(new THREE.TorusGeometry(r,t,20,90),index);

  // A mathematical ribbon, with a genuine curved surface and gradient light.
  function ribbon(fn,segments=95,strips=12){
    const verts=[],ix=[];
    for(let i=0;i<=segments;i++)for(let j=0;j<=strips;j++){const v=fn(i/segments,j/strips-.5);verts.push(...v);}
    for(let i=0;i<segments;i++)for(let j=0;j<strips;j++){const a=i*(strips+1)+j,b=a+strips+1;ix.push(a,b,a+1,b,b+1,a+1);}
    const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(verts,3));geo.setIndex(ix);geo.computeVertexNormals();return geo;
  }
  function fold(){
    const group=new THREE.Group();
    const g=ribbon((t,v)=>{const a=t*Math.PI*1.52-2.1;return [1.03*Math.sin(a),1.88*(t-.5)+v*.31, .62*Math.cos(a)+v*.82*Math.cos(a+.7)];});
    const a=mesh(g,0,THREE.DoubleSide);group.add(a);
    const second=mesh(ribbon((t,v)=>{const p=t*Math.PI*1.52-2.1;return [.87*Math.sin(p),1.88*(t-.5)+v*.32,.56*Math.cos(p)+v*.66*Math.cos(p+.7)];}),0,THREE.DoubleSide);
    second.rotation.set(.14,.07,Math.PI*.52);group.add(second);return group;
  }
  function cinema(){
    const group=new THREE.Group(),reel=torus(.66,.16,1);reel.rotation.set(.1,.2,.3);group.add(reel);
    const glass=cylinder(.47,.47,.12,dark);glass.rotation.x=Math.PI/2;group.add(glass);
    const front=torus(.35,.07,1);front.position.z=.13;group.add(front);
    const fin=mesh(ribbon((t,v)=>{const a=t*3.6-1.6;return [t*1.7-.85, .58*Math.sin(a)+v*.35, .50*Math.cos(a)+v*.18];}),1,THREE.DoubleSide);
    fin.rotation.z=-.42;fin.position.set(0,-.45,.32);group.add(fin);return group;
  }
  function textile(){
    const group=new THREE.Group();
    const g=ribbon((t,v)=>{const a=t*Math.PI*2.15;const c=.72+.12*Math.sin(a*2);const w=.73;return [c*Math.cos(a)+v*w*Math.cos(a*.5)*Math.cos(a),1.85*(t-.5)+v*w*Math.sin(a*.5),c*Math.sin(a)+v*w*Math.cos(a*.5)*Math.sin(a)];},128,18);
    const body=mesh(g,2,THREE.DoubleSide);body.rotation.z=-.22;group.add(body);return group;
  }
  function audio(){
    const group=new THREE.Group(),disc=cylinder(.87,.87,.12,dark);disc.rotation.x=Math.PI/2;group.add(disc);
    const top=mesh(new THREE.CircleGeometry(.84,80),3,THREE.DoubleSide);top.position.z=.065;group.add(top);
    for(let i=0;i<7;i++){const r=.23+i*.093;const g=new THREE.TorusGeometry(r,.012,8,90);const line=new THREE.Mesh(g,dark);line.position.z=.077;group.add(line);}
    const label=mesh(new THREE.CircleGeometry(.29,56),3,THREE.DoubleSide);label.position.z=.1;group.add(label);
    const hole=new THREE.Mesh(new THREE.CircleGeometry(.06,30),dark);hole.position.z=.11;group.add(hole);
    group.rotation.x=.25;return group;
  }
  function motion(){
    const group=new THREE.Group(),knot=mesh(new THREE.TorusKnotGeometry(.67,.19,124,20,2,3),4);group.add(knot);
    const wire=new THREE.Mesh(new THREE.TorusKnotGeometry(.67,.191,90,10,2,3),new THREE.MeshBasicMaterial({color:0x151518,wireframe:true,transparent:true,opacity:.11}));group.add(wire);return group;
  }
  function ink(){
    const group=new THREE.Group();
    const path=new THREE.CatmullRomCurve3([[-.9,-.6,.1],[-.53,-.15,-.1],[.12,.05,.22],[.45,.52,.2],[.92,.4,-.14]].map(v=>new THREE.Vector3(...v)));
    const stroke=mesh(new THREE.TubeGeometry(path,60,.13,12,false),5);group.add(stroke);
    const nib=new THREE.Mesh(new THREE.ConeGeometry(.19,.62,4),dark);nib.rotation.z=-.53;nib.position.set(.56,.49,.04);group.add(nib);
    const body=cylinder(.16,.18,.72,mat());addColor(body.geometry,5);body.rotation.z=-.53;body.position.set(.32,.08,.04);group.add(body);return group;
  }
  function mic(){
    const group=new THREE.Group();
    const capsule=mesh(new THREE.CapsuleGeometry(.34,.47,8,48),6);capsule.rotation.z=-.46;capsule.position.y=.2;group.add(capsule);
    for(let i=0;i<7;i++){const ring=new THREE.Mesh(new THREE.TorusGeometry(.343-.009*Math.max(0,i-3),.015,8,64),dark);ring.rotation.x=Math.PI/2;ring.rotation.z=-.46;ring.position.set(.046*(i-3),.25+.065*(i-3),0);group.add(ring);}
    const base=mesh(new THREE.CylinderGeometry(.13,.21,.56,36),6);base.position.set(-.22,-.48,0);base.rotation.z=-.46;group.add(base);return group;
  }
  const build=[fold,cinema,textile,audio,motion,ink,mic],objects=build.map(fn=>{
    const g=fn();const bounds=new THREE.Box3().setFromObject(g),s=bounds.getSize(new THREE.Vector3()),c=bounds.getCenter(new THREE.Vector3());
    // Recenter each study and normalize its visual silhouette.
    const wrap=new THREE.Group();g.position.sub(c);wrap.add(g);wrap.scale.setScalar(2.42/Math.max(s.x,s.y,s.z));wrap.visible=false;scene.add(wrap);return wrap;
  });
  let active=0,visible=false,raf=0,last=0,angle=.25,targetX=0,targetY=0,shown=1,selected=-1;
  function choose(){
    const n=Number(container.dataset.art)||0;if(n===selected)return;
    for(const o of objects)o.visible=false;
    active=n;objects[active].visible=true;shown=.75;angle+=.17;selected=n;wake();
  }
  function resize(){const w=container.clientWidth;if(!w)return;renderer.setSize(w,w,false);camera.aspect=1;camera.updateProjectionMatrix();wake();}
  function frame(t){
    raf=0;if(!visible||document.hidden)return;
    if(t-last<29){raf=requestAnimationFrame(frame);return;}
    const dt=Math.min(.06,(t-last)/1000||.03);last=t;
    angle+=dt*.32;shown+=(1-shown)*Math.min(1,dt*11);
    const o=objects[active];o.rotation.x=.16+targetY*.32+Math.sin(angle*.62)*.12;o.rotation.y=.35+Math.sin(angle*.92)*.55+targetX*.45;o.rotation.z=Math.sin(angle*.75)*.14;
    const g=o.children[0];g.scale.setScalar(shown);
    renderer.render(scene,camera);raf=requestAnimationFrame(frame);
  }
  function wake(){if(visible&&!raf){last=0;raf=requestAnimationFrame(frame);}}
  const pointer=container.parentElement;
  pointer.addEventListener('pointermove',e=>{const b=pointer.getBoundingClientRect();targetX=(e.clientX-b.left)/b.width-.5;targetY=(e.clientY-b.top)/b.height-.5;},{passive:true});
  pointer.addEventListener('pointerleave',()=>{targetX=targetY=0;});
  new MutationObserver(choose).observe(container,{attributes:true,attributeFilter:['data-art']});
  new ResizeObserver(resize).observe(container);
  new IntersectionObserver(es=>{visible=es[0].isIntersecting;if(visible){resize();wake();}else if(raf){cancelAnimationFrame(raf);raf=0;}},{threshold:.1}).observe(container);
  document.addEventListener('visibilitychange',wake);
  renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();container.classList.remove('has-sculptures');visible=false;if(raf)cancelAnimationFrame(raf);raf=0;});
  choose();resize();renderer.render(scene,camera);container.classList.add('has-sculptures');
}
