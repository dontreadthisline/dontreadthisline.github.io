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

// The barbs sweep towards the tip. Small gaps follow the grain of the vane.
const quill:Generator=(dot,r)=>{
  function strand(t:number,side:number,v:number,light:number){
    const w=side*v*164*pow(Math.max(0,sin(PI*t)),.72)*(side===1?.78:1);
    const u=t+.14+v*.19*(1-t);
    const x=-435+874*u, y=338-695*u-106*sin(u*PI);
    dot(.88*(x+w*.61)-32,.88*(y+w*.86)+24,w*.32+sin(u*PI)*90-45,light,1.65);
  }
  for(let i=0;i<14500;i++){
    const t=r()-.18;
    strand(t,0,0,.68);
  }
  for(const side of [-1,1]) for(let i=0;i<410;i++){
    const t=(i+r())/410;
    const cut=sin(32*t+side*3)>.995 || sin(77*t+side)>.993;
    const length=cut?.32+r()*.36:.97+r()*.03;
    const sheen=.07+.31*pow(.5+.5*cos(12*t+side),4);
    for(let k=0;k<145;k++){
      const v=r()*length;
      strand(t,side,v,(sheen+.38*pow(v,8))*(.35+r()));
    }
  }
};

// Folded paper crane. Adjacent facets share vertices and catch different light.
const crane:Generator=(dot,r)=>{
  type Point=[number,number,number];
  const fold=(a:Point,b:Point,c:Point,tone:number)=>{
    const area=Math.abs((b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]))/2;
    for(let i=0;i<area*.68+1800;i++){
      let u=r(),v=r();
      if(u+v>1){u=1-u;v=1-v;}
      if(i<1800){u=r();v=0;}
      const axis=(j:number)=>a[j]+u*(b[j]-a[j])+v*(c[j]-a[j]);
      dot(axis(0),axis(1),axis(2),i<1800?.41:tone*(.3+v+r()),1.6);
    }
  };
  const breast:Point=[-149,99,53],tail:Point=[191,68,19],keel:Point=[13,252,12];
  const back:Point=[-10,9,-62],wing:Point=[52,127,134],tip:Point=[464,-290,175];
  const neck:Point=[-337,-138,16],head:Point=[-384,-85,26];
  fold([-274,-344,-216],back,breast,.17);
  fold(back,[-274,-344,-216],tail,.056);
  fold([509,-49,-89],tail,back,.27);
  fold(neck,breast,back,.29);
  fold(breast,neck,head,.1);
  fold([-502,9,31],neck,head,.46);
  fold(breast,keel,wing,.29);
  fold(keel,tail,wing,.09);
  fold(breast,wing,back,.13);
  fold(wing,tip,back,.28);
  fold(tip,tail,wing,.095);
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

export const studies:Record<string,Generator>={books:leaves,notes:quill,works:crane,about:nautilus};
