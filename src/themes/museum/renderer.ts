import { sculpture } from './sculptures';

const vertex = `
attribute vec3 position;
attribute vec2 material;
uniform vec2 scale;
uniform vec3 motion;
uniform float size;
uniform mediump float halo;
varying mediump float energy;
void main(){
  vec3 p=position;
  float theta=motion.x;
  float phi=motion.y;
  float wave=sin(motion.z+p.x*.006+p.z*.004);
  p.x+=wave*6.;
  p.y+=6.*cos(motion.z+p.y*.007+p.x*.002);
  p.xz=mat2(cos(theta),sin(theta),-sin(theta),cos(theta))*p.xz;
  p.yz=mat2(cos(phi),sin(phi),-sin(phi),cos(phi))*p.yz;
  gl_Position=vec4(p.xy*scale,0.,1.);
  float width=material.y*size;
  gl_PointSize=max(1.,width+halo);
  energy=material.x*(1.+p.z*.0008)*min(1.,width*width);
}`;
const fragment = `
precision mediump float;
varying mediump float energy;
uniform mediump float halo;
uniform mediump vec3 tint;
void main(){
  vec2 v=gl_PointCoord*2.-1.;
  float d=dot(v,v);
  float gain=halo>0.? .093*exp(-3.5*d):1.05*(1.-smoothstep(.14,1.,d));
  gl_FragColor=vec4(tint*gain*energy,gain*energy);
}`;

function webgl(canvas:HTMLCanvasElement) {
  const gl=canvas.getContext('webgl',{alpha:true,antialias:false,premultipliedAlpha:true});
  if(!gl) return;
  const program=gl.createProgram()!;
  for(const [type,src] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]] as const) {
    const shader=gl.createShader(type)!;
    gl.shaderSource(shader,src);
    gl.compileShader(shader);
    gl.attachShader(program,shader);
  }
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS)) {console.warn(gl.getProgramInfoLog(program));return;}
  gl.useProgram(program);
  const uniform=(name:string)=>gl.getUniformLocation(program,name);
  const scale=uniform('scale'),motion=uniform('motion'),size=uniform('size'),halo=uniform('halo'),tint=uniform('tint');
  gl.uniform3f(tint,1.,.935,.88);
  const buffer=gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
  const position=gl.getAttribLocation(program,'position');
  const material=gl.getAttribLocation(program,'material');
  gl.enableVertexAttribArray(position);
  gl.enableVertexAttribArray(material);
  const attributes=(step:number)=>{
    gl.vertexAttribPointer(position,3,gl.FLOAT,false,20*step,0);
    gl.vertexAttribPointer(material,2,gl.FLOAT,false,20*step,12);
  };
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE,gl.ONE);
  let count=0;
  return {
    tint(r:number,g:number,b:number) {
      gl.uniform3f(tint,r,g,b);
    },
    upload(data:Float32Array) {
      gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);
      count=data.length/5;
    },
    draw(yaw:number,pitch:number,time:number) {
      const {width:w,height:h}=canvas;
      const unit=Math.min(w/1200,h/900);
      gl.viewport(0,0,w,h);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(scale,2*unit/w,-2*unit/h);
      gl.uniform3f(motion,yaw,pitch,time);
      gl.uniform1f(size,Math.pow(unit,.65)*1.32);
      attributes(1);
      gl.uniform1f(halo,0);
      gl.drawArrays(gl.POINTS,0,count);
      attributes(11);
      gl.uniform1f(halo,21*unit);
      gl.drawArrays(gl.POINTS,0,Math.floor(count/11));
    }
  };
}

const TINTS:Record<string,[number,number,number]>={github:[1,.78,.36]};

export function mount(stage:HTMLElement) {
  const canvas=stage.querySelector('canvas')!;
  const gpu=webgl(canvas);
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  let yaw=0,pitch=0,turn=0,tilt=0,drag=0,frame=0,last=0,visible=true;
  let start:number|undefined;
  let key='math';
  function poster(){
    stage.style.backgroundImage=`url(/museum/${key}.webp)`;
    stage.style.cursor='auto';
    canvas.hidden=true;
  }
  canvas.addEventListener('webglcontextlost',poster);
  function paint(now:number) {
    frame=0;
    if(!visible || canvas.hidden || !gpu || document.hidden) return;
    const moving=!reduce.matches;
    const time=moving ? now*.00032 : 0;
    if(now-last>=32 || !moving) {
      last=now;
      yaw+=(turn-yaw)*(moving ? .14 : 1);
      pitch+=(tilt-pitch)*(moving ? .14 : 1);
      gpu.draw(yaw+.058*Math.sin(time*.55),pitch+.032*Math.sin(time*.8),time);
    }
    if(moving) schedule();
  }
  function schedule(){if(!frame)frame=requestAnimationFrame(paint)}
  function resize(){
    const ratio=Math.min(devicePixelRatio,2);
    const width=Math.round(stage.clientWidth*ratio);
    const height=Math.round(stage.clientHeight*ratio);
    if(canvas.width!==width || canvas.height!==height) {
      canvas.width=width;
      canvas.height=height;
    }
    schedule();
  }
  new ResizeObserver(resize).observe(stage);
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule()}).observe(stage);
  reduce.onchange=schedule;
  document.addEventListener('visibilitychange',schedule);
  stage.onpointerdown=e=>{
    start=e.clientX;
    drag=turn;
    stage.setPointerCapture(e.pointerId);
  };
  stage.onpointermove=e=>{
    if(start!==undefined) turn=drag+(e.clientX-start)*.005;
    else if(!reduce.matches && e.pointerType==='mouse') {
      const box=stage.getBoundingClientRect();
      turn=drag+((e.clientX-box.left)/box.width-.5)*.36;
      tilt=((e.clientY-box.top)/box.height-.5)*.2;
    }
    schedule();
  };
  stage.onlostpointercapture=()=>{start=undefined;drag=turn};
  stage.onpointerleave=()=>{turn=drag;tilt=0};
  return {
    show(id:string) {
      key=id;
      turn=drag=tilt=yaw=pitch=0;
      if(!gpu || canvas.hidden) return poster();
      const [tr,tg,tb]=TINTS[id] ?? [1,.935,.88];
      gpu.tint(tr,tg,tb);
      gpu.upload(sculpture(key));
      resize();
    }
  };
}
