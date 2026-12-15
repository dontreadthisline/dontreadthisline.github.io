import type { Generator } from './sculptures';
const {sin,cos,PI,pow,exp}=Math;
const tau=PI*2;

// Curled leaves bound along a diagonal spine. Concentrate light along the cut edges.
const leaves:Generator=(dot,r)=>{
  for(const side of [-1,1]) for(let leaf=0;leaf<20;leaf++){
    const f=leaf/19;
    const angle=.05+1.16*pow(f,3.8);
    for(let i=0;i<5200;i++){
      const u=i<470?1:r();
      const v=i<470?r():i<940?1:i<1200?0:r();
      const z=(v-.5)*520;
      const w=u*405;
      const x=side*w*cos(angle)+z*.31;
      const arc=sin(u*PI)*(.5+f*.5)*101;
      const y=153+z*.48-side*w*.065-arc-w*sin(angle)-f*21;
      const strength=i<1200?.25:.012+.083*pow(f,6);
      dot(x,y,z,strength*(.45+r()),1+r()*.8);
    }
  }
};

// Concentric armillary bands, each rotating about a different axis.
const armillary:Generator=(dot,r)=>{
  for(let i=0;i<5;i++){
    const radius=402-i*59;
    const angle=i*.68-.62;
    for(let n=0;n<19500;n++){
      const a=tau*r(), b=tau*r();
      const width=10+5*cos(a*2);
      const x=(radius+width*cos(b))*cos(a);
      const y=(radius+width*cos(b))*sin(a)*.52+width*sin(b);
      const z=radius*sin(a)*.85;
      const shine=pow(.5+.5*cos(a*3+angle),6);
      const edge=pow(.5+.5*cos(b+.6),5);
      dot(x*cos(angle)-y*sin(angle),x*sin(angle)+y*cos(angle),z,
        (.035+.47*shine+.18*edge)*(.4+r()),1+r());
    }
    // Index marks at five-degree intervals on the two outer rims.
    if(i<2) for(let j=0;j<72;j++) {
      const a=tau*j/72;
      for(let k=0;k<(j%6===0?46:22);k++){
        const x=(radius+15+k)*cos(a),y=(radius+15+k)*sin(a)*.52;
        dot(x*cos(angle)-y*sin(angle),x*sin(angle)+y*cos(angle),radius*sin(a)*.85,.34);
      }
    }
  }
};

// A logarithmic spiral swept by a widening, finely ribbed shell.
const nautilus:Generator=(dot,r)=>{
  for(let i=0;i<148000;i++){
    const t=pow(r(),1.45)*tau*2.65;
    const a=t+.53;
    const b=r()*tau;
    const radius=288*exp(-.19*t);
    const ridge=pow(.5+.5*cos(t*45+1.8*cos(b)),6);
    const tube=radius*(.56+.023*ridge);
    const d=radius+cos(b)*tube;
    const z=tube*sin(b);
    const x=d*cos(a);
    const y=d*sin(a);
    const light=.045+.24*ridge+.38*pow(.5+.5*cos(b-1.2),4);
    dot(x-60,y*.96-z*.22-60,z,light*(.3+1.2*r())*exp(-.19*t),1.4+r()*.7);
  }
};

export const studies:Record<string,Generator>={notes:leaves,works:armillary,about:nautilus};
