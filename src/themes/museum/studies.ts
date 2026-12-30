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

// The GitHub badge: a mote field inside the round mark, the octocat carved clear.
const github:Generator=(dot,r)=>{
  const d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12";
  const poly:[number,number][]=[];
  let px=0,py=0;
  const bez=(x1:number,y1:number,x2:number,y2:number,x3:number,y3:number)=>{
    for(let k=1;k<=10;k++){
      const t=k/10,u=1-t;
      poly.push([u*u*u*px+3*u*u*t*x1+3*u*t*t*x2+t*t*t*x3,
                 u*u*u*py+3*u*u*t*y1+3*u*t*t*y2+t*t*t*y3]);
    }
    px=x3;py=y3;
  };
  for(const part of d.split(/(?=[A-Za-z])/)){
    const c=part[0];
    const n=(part.slice(1).match(/-?(?:\d+\.?\d*|\.\d+)/g)??[]).map(Number);
    if(c==='M'||c==='m'){
      px=c==='m'?px+n[0]:n[0]; py=c==='m'?py+n[1]:n[1];
      if(poly.length===0) poly.push([px,py]);
    } else for(let i=0;i+6<=n.length;i+=6){
      const rel=c==='c';
      bez(px+(rel?n[i]:n[i]-px), py+(rel?n[i+1]:n[i+1]-py),
          px+(rel?n[i+2]:n[i+2]-px), py+(rel?n[i+3]:n[i+3]-py),
          px+(rel?n[i+4]:n[i+4]-px), py+(rel?n[i+5]:n[i+5]-py));
    }
  }
  const R=396;
  for(const p of poly){ p[0]=(p[0]-12)*33; p[1]=(p[1]-12)*33; }
  const inside=(x:number,y:number)=>{
    let odd=false;
    for(let i=0,j=poly.length-1;i<poly.length;j=i++){
      const a=poly[i],b=poly[j];
      if((a[1]>y)!==(b[1]>y) && x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0]) odd=!odd;
    }
    return odd;
  };
  const m=poly.length;
  const cum=new Float64Array(m+1);
  for(let i=0;i<m;i++){
    const a=poly[i],b=poly[(i+1)%m];
    cum[i+1]=cum[i]+Math.hypot(b[0]-a[0],b[1]-a[1]);
  }
  const L=cum[m];
  const dome=(x:number,y:number)=>52*(1-(x*x+y*y)/(R*R));
  let cursor=0;
  const N=50000;
  for(let k=0;k<N;k++){
    const target=L*(k+r()*.5)/N;
    while(cum[cursor+1]<target) cursor++;
    const a=poly[cursor],b=poly[(cursor+1)%m];
    const f=(target-cum[cursor])/((cum[cursor+1]-cum[cursor])||1);
    const x=a[0]+(b[0]-a[0])*f, y=a[1]+(b[1]-a[1])*f;
    const edge=Math.hypot(x,y)>.96*R;
    const jitter=edge?4:2.4;
    dot(x+(r()-.5)*jitter, y+(r()-.5)*jitter, dome(x,y)+(r()-.5)*9,
        edge ? .09+.1*r()+.06*pow(.5+.5*cos(target/L*tau*9),4) : .32+.26*r(),
        (edge?1.4:1.75)+r()*(edge?.5:.35));
  }
  // Coarse grid: badge ink, enclosed holes (the octocat), exterior.
  const GW=300, GH=225, CW=1200/GW, CH=900/GH;
  const cell=new Uint8Array(GW*GH);
  for(let gy=0;gy<GH;gy++) for(let gx=0;gx<GW;gx++)
    if(inside((gx+.5)*CW-600,(gy+.5)*CH-450)) cell[gy*GW+gx]=1;
  const flood:number[]=[];
  for(let i=0;i<GW;i++) flood.push(i,(GH-1)*GW+i);
  for(let i=0;i<GH;i++) flood.push(i*GW,i*GW+GW-1);
  while(flood.length){
    const i=flood.pop()!;
    if(cell[i]) continue;
    cell[i]=3;
    const gx=i%GW;
    if(gx>0) flood.push(i-1);
    if(gx<GW-1) flood.push(i+1);
    if(i>=GW) flood.push(i-GW);
    if(i<GW*(GH-1)) flood.push(i+GW);
  }
  for(let gy=0;gy<GH;gy++) for(let gx=0;gx<GW;gx++){
    const state=cell[gy*GW+gx];
    if(state===3) continue;
    const cat=state===0;
    for(let k=0;k<(cat?9:3);k++){
      const x=(gx+r())*CW-600, y=(gy+r())*CH-450;
      dot(x, y, dome(x,y)+(r()-.5)*12,
          cat ? .3+.15*r() : .05+.07*r(),
          (cat?1.3:1.1)+r()*.3);
    }
  }
};

export const studies:Record<string,Generator>={books:leaves,notes:quill,works:crane,about:nautilus,github};
