import { studies } from './studies';
// Coordinates are in a 1200 × 900 stage, centred on the origin.
// Per point: x, y (down), depth, radiance, diameter.
type Dot = (x:number,y:number,z:number,light:number,size?:number)=>void;
export type Generator = (dot:Dot, random:()=>number)=>void;
const {sin,cos,PI,abs,pow}=Math;
const tau=PI*2;

// Two fans of filaments sweep through a narrow, twisted throat.
const silk:Generator=(dot,r)=>{
  for(let i=0;i<610;i++) {
    const a=tau*(i+r()*.15)/610;
    const light=.09+.91*pow(r(),4);
    for(let j=0;j<520;j++) {
      const t=(j+r())/260-1, u=abs(t);
      const phase=a+1.02*t+.18*sin(t*4);
      const c=cos(phase),s=sin(phase);
      const radius=495*t*(1-.019*t);
      const x=radius*c + 23*c + 16*s - 56 - 33*t - 95*sin(t*3.15);
      const z=radius*s + 27*s - 16*c;
      const y=t*(354-85*u*u)+z*.246+x*.143 + 16*sin(phase*3+t)*t*t+1;
      const spread=pow(r(),15)*pow(u,4)*Math.max(0,x/2.25);
      const gleam=.55+.65*cos(phase*2+3*t)+.44*s;
      const edge=pow(u,75)*(.81-.28*c);
      const flux=(.10+light*(.22+Math.max(0,gleam))+edge*1.84)*(.32+r()*.72);
      dot(x+spread+(r()-.5)*.85,y+(r()-.5)*(.7+spread*.74),z,flux*(.30+.47*u),.65+r()*1.05);
    }
  }
};

// Lorenz flow with a thin expanding neighbourhood of trajectories.
const attractor:Generator=(dot,r)=>{
  let x=.1,y=0,z=0;
  for(let i=0;i<180000;i++){
    const dt=.0016;
    const dx=10*(y-x),dy=x*(28-z)-y,dz=x*y-8*z/3;
    x+=dx*dt;y+=dy*dt;z+=dz*dt;
    if(i<2000) continue;
    const spread=pow(r(),7)*32;
    dot(x*23+(r()-.5)*spread, (26-z)*15+x*3+(r()-.5)*spread, y*13,.1+.42*r(),.65+r());
  }
};

// Exploded circuit planes, right angled traces and vertical vias.
const circuitry:Generator=(dot,r)=>{
  for(let layer=-2;layer<=2;layer++){
    for(let i=0;i<150;i++) {
      const x=Math.floor(r()*26)*22-286,z=Math.floor(r()*26)*22-286;
      const length=20+Math.floor(r()*90);
      for(let j=0;j<length;j++){
        const a=x+Math.min(j,48),b=z+Math.max(0,j-48);
        dot((a-b)*.84+55,(a+b)*.33+layer*103,(a+b)*.6,.16+r()*.46);
      }
      if(layer<2 && i%3===0) for(let j=0;j<103;j++) {
        dot((x-z)*.84+55,(x+z)*.33+layer*103+j,(x+z)*.6,.16);
      }
      dot((x-z)*.84+55,(x+z)*.33+layer*103,(x+z)*.6,1,4);
    }
  }
};

const terrain:Generator=(dot,r)=>{
  for(let i=0;i<252;i++) for(let j=0;j<700;j++){
    const x=(j+r())/700*2-1,z=i/126-1;
    const ridges=sin(6*x+3*z)+.52*cos(15*x-9*z)+.28*sin(32*z+20*x)+.08*sin(72*x-19*z);
    const h=Math.exp(-2.4*(x*x+z*z))*(283+90*ridges);
    dot(345*x-218*z,126*x+182*z-h+70,200*(x+z),.1+r()*.46,1.125);
  }
};

const manifold:Generator=(dot,r)=>{
  for(let i=0;i<165000;i++){
    const t=r()*tau, v=r()*tau, d=33+58*pow(r(),4);
    const radius=295+134*cos(3*t)+d*sin(v);
    dot(radius*cos(2*t),radius*sin(2*t)*.78,170*sin(3*t)+d*cos(v),.08+r()*.47,.75+r());
  }
};

const tree:Generator=(dot,r)=>{
  function branch(x:number,y:number,z:number,angle:number,len:number,n:number){
    const dx=len*sin(angle),dy=-len*cos(angle),dz=(r()-.5)*len;
    for(let j=0;j<len*(n+1)*1.6;j++) {
      const t=r(),spread=n*n*.25+1.5;
      dot(48+.86*(x+dx*t+(r()-.5)*spread),y+dy*t+(r()-.5)*spread,z+dz*t,.064+r()*.34,.65+r());
    }
    if(n>0) for(const side of [-1,1]) {
      branch(x+dx,y+dy,z+dz,angle+side*(.32+r()*.52),len*(.68+.12*r()),n-1);
    }
  }
  branch(0,401,0,0,195,11);
};

const shapes:Record<string,Generator>={...studies,math:silk,physics:attractor,code:circuitry,map:terrain,llm:manifold,fp:tree};
export function sculpture(key:string) {
  let seed=9203;
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  let points=new Float32Array(5*120000);
  let i=0;
  (shapes[key]??silk)((x,y,z,light,size=1.35)=>{
    if(i===points.length) {
      const larger=new Float32Array(points.length*2);
      larger.set(points);
      points=larger;
    }
    points[i++]=x;points[i++]=y;points[i++]=z;points[i++]=light;points[i++]=size;
  },random);
  return points.subarray(0,i);
}
