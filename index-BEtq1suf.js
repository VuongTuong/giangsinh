import{r as W,j as d,P as Yt,a as Xt,M as Qt,C as ee,c as oe,X as se,d as Wt,D as ae,e as ie,f as re,g as ce,G as le,i as he}from"./ui-vendor-CXJ7NuQz.js";
import{G as Z,M as v,a as rt,D as Lt,b as h,B as G,C as ht,c as Dt,S as ct,d as lt,A as dt,e as Q,V as it,T as Pt,f as vt,g as gt,h as K,P as bt,O as qt,I as mt,i as Rt,j as ue,E as fe,k as ot,l as st,R as yt,F as pe,H as we,m as me,n as $t,o as Nt,p as ge,q as Gt,r as kt,s as Ht,t as be,u as ye,v as xe,w as Me,W as Se,x as Ce,y as Pe,z as ve,J as Ee,K as Te,L as Re,N as je,Q as Ae}from"./three-engine-CcZqdHPU.js";
import{S as It,C as Ne}from"./user-photos-CdhRaaLZ.js";

const _d=new qt(),_c=new Rt(),_p=new Map(),_m=new Map(),_g=new Map();
function cacheGeo(k,fn){let g=_g.get(k);if(!g){g=fn();_g.set(k,g)}return g}
function cacheMat(k,fn){let m=_m.get(k);if(!m){m=fn();_m.set(k,m)}return m}
function cacheSpriteMat(hex,tex,op=.72){const k=`sp_${hex}_${op}`;let m=_p.get(k);if(!m){m=new lt({map:tex,color:hex,transparent:!0,opacity:op,blending:dt,depthWrite:!1});_p.set(k,m)}return m}
function makeCanvas(w,h2){const c=document.createElement("canvas");c.width=w;c.height=h2;return c}
function makeGlowTex(inner="rgba(255,228,150,1)",mid="rgba(255,190,80,.42)"){
  const c=makeCanvas(64,64),ctx=c.getContext("2d"),g=ctx.createRadialGradient(32,32,0,32,32,32);
  g.addColorStop(0,inner);g.addColorStop(.3,mid);g.addColorStop(.68,"rgba(255,170,60,.09)");g.addColorStop(1,"rgba(0,0,0,0)");
  ctx.fillStyle=g;ctx.fillRect(0,0,64,64);
  const t=new ot(c);t.colorSpace=st;return t;
}
function makeSmokeTex(){
  const c=makeCanvas(64,64),ctx=c.getContext("2d"),g=ctx.createRadialGradient(32,32,2,32,32,30);
  g.addColorStop(0,"rgba(238,244,255,.78)");g.addColorStop(.48,"rgba(200,214,238,.34)");g.addColorStop(1,"rgba(180,198,228,0)");
  ctx.fillStyle=g;ctx.fillRect(0,0,64,64);
  const t=new ot(c);t.colorSpace=st;return t;
}
function makeMoonTex(){
  const c=makeCanvas(256,256),ctx=c.getContext("2d");
  const g=ctx.createRadialGradient(104,96,12,128,128,128);
  g.addColorStop(0,"#fffdf0");g.addColorStop(.55,"#f8ebc8");g.addColorStop(.86,"#e6d2a4");g.addColorStop(1,"#cbb282");
  ctx.fillStyle=g;ctx.fillRect(0,0,256,256);
  [[88,92,26,.12],[152,78,18,.1],[172,148,30,.14],[112,164,22,.1],[64,154,14,.09],[136,120,16,.08]].forEach(([x,y,r,a])=>{
    const cg=ctx.createRadialGradient(x,y,1,x,y,r);
    cg.addColorStop(0,`rgba(130,112,86,${a})`);cg.addColorStop(1,"rgba(130,112,86,0)");
    ctx.fillStyle=cg;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();
  });
  const t=new ot(c);t.colorSpace=st;return t;
}
function makeNeedleTex(){
  const c=makeCanvas(512,512),ctx=c.getContext("2d");
  ctx.strokeStyle="#2d1a0e";ctx.lineWidth=11;ctx.lineCap="round";
  ctx.beginPath();ctx.moveTo(256,16);ctx.lineTo(256,482);ctx.stroke();
  const greens=["#031f12","#052b18","#083b21","#0b4b29","#105c32","#166e3c","#1d8047","#289455"];
  for(let layer=0;layer<2;layer++){
    const rows=layer===0?34:40;
    for(let r=0;r<rows;r++){
      const u=r/(rows-1),y=26+u*448,span=Math.sin(Math.min(1,u*1.1)*Math.PI*.88)*218+28,twigs=layer===0?11:13;
      for(const side of[-1,1]){
        if(layer===0){
          ctx.strokeStyle="#24160d";ctx.lineWidth=5*(1-u*.42);
          ctx.beginPath();ctx.moveTo(256,y);ctx.lineTo(256+side*span*.86,y+32+u*18);ctx.stroke();
        }
        for(let k=0;k<twigs;k++){
          const v2=k/(twigs-1),bx=256+side*span*.86*v2,by=y+(32+u*18)*v2;
          const len=(layer===0?38:32)+((r*17+k*11)%24);
          const ang=Math.PI/2+side*(.4+v2*.58)+((k%3)-1)*.22;
          const ex=bx+Math.sin(ang)*len,ey=by+Math.cos(ang)*len*.74;
          ctx.strokeStyle=greens[layer===0?(r+k)%3:2+((r+k)%6)];
          ctx.lineWidth=layer===0?4.9:3.2;
          ctx.beginPath();ctx.moveTo(bx,by);ctx.lineTo(ex,ey);ctx.stroke();
          if(layer===1&&(r+k)%4===0&&v2>.38){
            ctx.strokeStyle="rgba(232,245,255,.78)";ctx.lineWidth=3.2;
            ctx.beginPath();ctx.moveTo(bx+(ex-bx)*.54,by+(ey-by)*.54);ctx.lineTo(ex,ey);ctx.stroke();
          }
        }
      }
    }
  }
  const t=new ot(c);t.colorSpace=st;t.anisotropy=4;return t;
}
function makeStoneTex(baseHex="#73839e",mortarHex="#333e52",rx=2,ry=2){
  const c=makeCanvas(512,512),ctx=c.getContext("2d"),b=makeCanvas(512,512),bc=b.getContext("2d");
  ctx.fillStyle=mortarHex;ctx.fillRect(0,0,512,512);bc.fillStyle="#242424";bc.fillRect(0,0,512,512);
  const rows=12,rh=512/rows,base=new Rt(baseHex);
  for(let r=0;r<rows;r++){
    const off=r%2===0?0:51,cols=5,cw=512/cols;
    for(let k=-1;k<=cols;k++){
      const sh=.76+((r*19+k*37)%14)*.028,col=base.clone().multiplyScalar(sh),x=k*cw+off,y=r*rh;
      ctx.fillStyle=`#${col.getHexString()}`;ctx.beginPath();ctx.roundRect(x+2,y+2,cw-4,rh-4,4);ctx.fill();
      ctx.fillStyle="rgba(255,255,255,.045)";ctx.fillRect(x+4,y+4,cw-8,5);
      ctx.fillStyle="rgba(0,0,0,.1)";
      for(let d2=0;d2<10;d2++)ctx.fillRect(x+6+((d2*23+r*11)%(cw-16)),y+5+((d2*17)%(rh-10)),4,3);
      const bv=Math.round(190*sh);bc.fillStyle=`rgb(${bv},${bv},${bv})`;bc.beginPath();bc.roundRect(x+3,y+3,cw-6,rh-6,4);bc.fill();
    }
  }
  const map=new ot(c);map.wrapS=map.wrapT=yt;map.repeat.set(rx,ry);map.colorSpace=st;map.anisotropy=4;
  const bumpMap=new ot(b);bumpMap.wrapS=bumpMap.wrapT=yt;bumpMap.repeat.set(rx,ry);
  return{map,bumpMap};
}
function makeRoofTex(baseHex="#1e3157",snowChance=.46,trimSnow=!0){
  const c=makeCanvas(512,512),ctx=c.getContext("2d");
  ctx.fillStyle="#0e1729";ctx.fillRect(0,0,512,512);
  const rows=14,cols=12,rh=512/rows,cw=512/cols,base=new Rt(baseHex);
  for(let r=0;r<rows;r++){
    const off=r%2===0?0:cw/2;
    for(let k=-1;k<=cols;k++){
      const sh=.78+((r*13+k*23)%10)*.04,col=base.clone().multiplyScalar(sh),x=k*cw+off,y=r*rh;
      ctx.fillStyle=`#${col.getHexString()}`;ctx.beginPath();ctx.roundRect(x+1.5,y+1.5,cw-3,rh-3,[2,2,7,7]);ctx.fill();
      if(trimSnow&&((r*7+k*11)%10)/10<snowChance){
        ctx.fillStyle="rgba(232,243,255,.72)";ctx.beginPath();ctx.roundRect(x+2,y+2,cw-4,rh*.36,[2,2,5,5]);ctx.fill();
      }
    }
  }
  const t=new ot(c);t.wrapS=t.wrapT=yt;t.colorSpace=st;t.anisotropy=4;return t;
}
function makeLogWallTex(baseHex="#7a4822"){
  const c=makeCanvas(512,512),ctx=c.getContext("2d"),b=makeCanvas(512,512),bc=b.getContext("2d"),base=new Rt(baseHex);
  ctx.fillStyle="#1f1006";ctx.fillRect(0,0,512,512);bc.fillStyle="#141414";bc.fillRect(0,0,512,512);
  const logs=8,lh=512/logs;
  for(let i=0;i<logs;i++){
    const y=i*lh,tone=.84+((i*17)%5)*.065,col=base.clone().multiplyScalar(tone);
    const l2=col.clone().multiplyScalar(1.24),dk=col.clone().multiplyScalar(.55);
    const gr=ctx.createLinearGradient(0,y,0,y+lh);
    gr.addColorStop(0,`#${dk.getHexString()}`);gr.addColorStop(.28,`#${l2.getHexString()}`);
    gr.addColorStop(.62,`#${col.getHexString()}`);gr.addColorStop(1,`#${dk.getHexString()}`);
    ctx.fillStyle=gr;ctx.fillRect(0,y+2,512,lh-4);
    ctx.strokeStyle="rgba(30,14,4,.22)";ctx.lineWidth=1.5;
    for(let g2=0;g2<5;g2++){
      ctx.beginPath();const gy=y+10+g2*((lh-20)/4);ctx.moveTo(0,gy);
      for(let x=64;x<=512;x+=64)ctx.lineTo(x,gy+Math.sin(x*.028+i*2+g2)*2.4);
      ctx.stroke();
    }
    ctx.fillStyle="rgba(220,206,184,.22)";ctx.fillRect(0,y+lh-2,512,2);
    const bg=bc.createLinearGradient(0,y,0,y+lh);
    bg.addColorStop(0,"#1c1c1c");bg.addColorStop(.5,"#eaeaea");bg.addColorStop(1,"#1c1c1c");
    bc.fillStyle=bg;bc.fillRect(0,y+2,512,lh-4);
  }
  const map=new ot(c);map.wrapS=map.wrapT=yt;map.repeat.set(2,1);map.colorSpace=st;map.anisotropy=4;
  const bumpMap=new ot(b);bumpMap.wrapS=bumpMap.wrapT=yt;bumpMap.repeat.set(2,1);
  return{map,bumpMap};
}
function makeWoodTex(baseHex="#643e21"){
  const c=makeCanvas(256,256),ctx=c.getContext("2d"),base=new Rt(baseHex);
  ctx.fillStyle=baseHex;ctx.fillRect(0,0,256,256);
  for(let i=0;i<8;i++){
    ctx.fillStyle=`#${base.clone().multiplyScalar(.78+(i%3)*.11).getHexString()}`;
    ctx.fillRect(0,i*32,256,30);ctx.fillStyle="rgba(0,0,0,.3)";ctx.fillRect(0,i*32+30,256,2);
  }
  const t=new ot(c);t.wrapS=t.wrapT=yt;t.colorSpace=st;t.anisotropy=4;return t;
}
function makeWindowTex(){
  const c=makeCanvas(128,160),ctx=c.getContext("2d");
  const g=ctx.createLinearGradient(0,0,0,160);
  g.addColorStop(0,"#ffe99e");g.addColorStop(.45,"#ffc65c");g.addColorStop(1,"#f08e2e");
  ctx.fillStyle=g;ctx.fillRect(0,0,128,160);
  ctx.fillStyle="rgba(130,36,24,.32)";
  ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(38,0);ctx.quadraticCurveTo(22,78,0,160);ctx.closePath();ctx.fill();
  ctx.beginPath();ctx.moveTo(128,0);ctx.lineTo(90,0);ctx.quadraticCurveTo(106,78,128,160);ctx.closePath();ctx.fill();
  ctx.strokeStyle="rgba(56,32,16,.75)";ctx.lineWidth=4;
  for(let i=-160;i<220;i+=34){ctx.beginPath();ctx.moveTo(i,0);ctx.lineTo(i+128,160);ctx.stroke();ctx.beginPath();ctx.moveTo(i+128,0);ctx.lineTo(i,160);ctx.stroke()}
  ctx.fillStyle="rgba(255,250,220,.45)";ctx.beginPath();ctx.ellipse(64,122,22,16,0,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle="#2a1a10";ctx.lineWidth=8;ctx.strokeRect(4,4,120,152);
  ctx.beginPath();ctx.moveTo(64,0);ctx.lineTo(64,160);ctx.moveTo(0,80);ctx.lineTo(128,80);ctx.stroke();
  const t=new ot(c);t.colorSpace=st;return t;
}
function makeStainedGlassTex(){
  const c=makeCanvas(256,256),ctx=c.getContext("2d");
  ctx.fillStyle="#121c33";ctx.fillRect(0,0,256,256);
  const cols=["#ffd166","#e63946","#38bdf8","#10b981","#f4a261","#c084fc"];
  for(let i=0;i<12;i++){
    const a1=(i/12)*Math.PI*2,a2=((i+1)/12)*Math.PI*2;
    ctx.beginPath();ctx.moveTo(128,128);ctx.arc(128,128,118,a1,a2);ctx.closePath();
    ctx.fillStyle=cols[i%cols.length];ctx.fill();
    ctx.strokeStyle="#1a2234";ctx.lineWidth=5;ctx.stroke();
  }
  const g=ctx.createRadialGradient(128,128,6,128,128,62);
  g.addColorStop(0,"#fffbe0");g.addColorStop(.55,"#ffd166");g.addColorStop(1,"#e63946");
  ctx.fillStyle=g;ctx.beginPath();ctx.arc(128,128,58,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle="#1a2234";ctx.lineWidth=6;ctx.stroke();
  ctx.strokeStyle="#ffd166";ctx.lineWidth=4;ctx.beginPath();ctx.arc(128,128,118,0,Math.PI*2);ctx.stroke();
  const t=new ot(c);t.colorSpace=st;return t;
}
function makeClockTex(){
  const c=makeCanvas(256,256),ctx=c.getContext("2d");
  const g=ctx.createRadialGradient(128,128,10,128,128,122);
  g.addColorStop(0,"#fff8dc");g.addColorStop(.82,"#fde4a6");g.addColorStop(1,"#d99b26");
  ctx.fillStyle=g;ctx.beginPath();ctx.arc(128,128,120,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle="#1e293b";ctx.lineWidth=8;ctx.stroke();
  ctx.strokeStyle="#7c4a0d";ctx.lineWidth=3;ctx.beginPath();ctx.arc(128,128,96,0,Math.PI*2);ctx.stroke();
  for(let i=0;i<12;i++){
    const a=(i/12)*Math.PI*2-Math.PI/2;
    ctx.strokeStyle="#1e293b";ctx.lineWidth=i%3===0?7:4;
    ctx.beginPath();ctx.moveTo(128+Math.cos(a)*82,128+Math.sin(a)*82);ctx.lineTo(128+Math.cos(a)*106,128+Math.sin(a)*106);ctx.stroke();
  }
  ctx.lineCap="round";ctx.strokeStyle="#111827";
  ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(128,128);ctx.lineTo(128,64);ctx.stroke();
  ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(128,128);ctx.lineTo(170,128);ctx.stroke();
  ctx.fillStyle="#b81d24";ctx.beginPath();ctx.arc(128,128,9,0,Math.PI*2);ctx.fill();
  const t=new ot(c);t.colorSpace=st;return t;
}
function makePlaqueTex(){
  const c=makeCanvas(384,112),ctx=c.getContext("2d");
  const g=ctx.createLinearGradient(0,0,0,112);
  g.addColorStop(0,"#7f1d1d");g.addColorStop(.5,"#a81c28");g.addColorStop(1,"#5c1218");
  ctx.fillStyle=g;ctx.beginPath();ctx.roundRect(6,6,372,100,22);ctx.fill();
  ctx.strokeStyle="#ffd166";ctx.lineWidth=6;ctx.stroke();
  ctx.strokeStyle="rgba(255,235,160,.45)";ctx.lineWidth=2;ctx.beginPath();ctx.roundRect(16,16,352,80,15);ctx.stroke();
  ctx.fillStyle="#fff5d0";ctx.textAlign="center";ctx.textBaseline="middle";
  ctx.font="bold 44px Georgia,serif";ctx.fillText("✦ Noël ✦",192,50);
  ctx.font="600 18px sans-serif";ctx.fillStyle="#ffd166";ctx.fillText("MERRY CHRISTMAS",192,82);
  const t=new ot(c);t.colorSpace=st;return t;
}
function makePlazaTex(){
  const c=makeCanvas(512,512),ctx=c.getContext("2d"),b=makeCanvas(512,512),bc=b.getContext("2d");
  const cx=256,cy=256;
  const gr=ctx.createRadialGradient(cx,cy,18,cx,cy,256);
  gr.addColorStop(0,"#3a465c");gr.addColorStop(.55,"#2f3b52");gr.addColorStop(.86,"#44536b");gr.addColorStop(1,"#dbe7f8");
  ctx.fillStyle=gr;ctx.fillRect(0,0,512,512);
  bc.fillStyle="#4a4a4a";bc.fillRect(0,0,512,512);
  const rings=[54,88,124,160,196,228];
  rings.forEach((r,ri)=>{
    const count=Math.max(12,Math.round(r*.24));
    for(let i=0;i<count;i++){
      const a1=(i/count)*Math.PI*2,a2=((i+1)/count)*Math.PI*2-.018;
      const sh=.85+((i*13+ri*7)%7)*.05;
      const col=ri===0?"#6e232a":ri===5?"#6b7c96":ri%2===0?"#485873":"#3d4c66";
      const rc=new Rt(col).multiplyScalar(sh);
      ctx.beginPath();ctx.arc(cx,cy,r,a1,a2);ctx.arc(cx,cy,r-28,a2,a1,!0);ctx.closePath();
      ctx.fillStyle=`#${rc.getHexString()}`;ctx.fill();
      ctx.strokeStyle="rgba(14,22,38,.5)";ctx.lineWidth=2;ctx.stroke();
      const bv=Math.round(165*sh);bc.beginPath();bc.arc(cx,cy,r-2,a1,a2);bc.arc(cx,cy,r-26,a2,a1,!0);bc.closePath();
      bc.fillStyle=`rgb(${bv},${bv},${bv})`;bc.fill();
    }
  });
  ctx.strokeStyle="rgba(255,209,102,.65)";ctx.lineWidth=3.5;
  [60,126,198].forEach((r)=>{ctx.beginPath();ctx.arc(cx,cy,r,0,Math.PI*2);ctx.stroke()});
  ctx.fillStyle="rgba(255,209,102,.52)";
  for(let i=0;i<8;i++){
    const a=(i/8)*Math.PI*2;
    ctx.beginPath();ctx.moveTo(cx+Math.cos(a)*28,cy+Math.sin(a)*28);
    ctx.lineTo(cx+Math.cos(a+.12)*108,cy+Math.sin(a+.12)*108);
    ctx.lineTo(cx+Math.cos(a)*126,cy+Math.sin(a)*126);
    ctx.lineTo(cx+Math.cos(a-.12)*108,cy+Math.sin(a-.12)*108);
    ctx.closePath();ctx.fill();
  }
  for(let i=0;i<220;i++){
    const a=(i/220)*Math.PI*2+((i*11)%7)*.02,rad=228+((i*23)%28);
    ctx.fillStyle="rgba(232,242,255,.58)";ctx.beginPath();ctx.arc(cx+Math.cos(a)*rad,cy+Math.sin(a)*rad,3+(i%7),0,Math.PI*2);ctx.fill();
  }
  const map=new ot(c);map.colorSpace=st;map.anisotropy=4;
  const bumpMap=new ot(b);
  return{map,bumpMap};
}
function makeSnowTex(){
  const c=makeCanvas(256,256),ctx=c.getContext("2d");
  ctx.fillStyle="#dbe6f6";ctx.fillRect(0,0,256,256);
  for(let i=0;i<820;i++){
    const x=(i*53)%256,y=(i*97)%256;
    ctx.fillStyle=i%4===0?"rgba(255,255,255,.92)":i%4===1?"rgba(175,200,234,.36)":"rgba(205,222,248,.4)";
    ctx.fillRect(x,y,i%4===0?2:4,i%4===0?2:3);
  }
  const t=new ot(c);t.wrapS=t.wrapT=yt;t.repeat.set(16,16);t.colorSpace=st;t.anisotropy=4;return t;
}
function makeStripedAwningTex(cA,cB){
  const c=makeCanvas(256,128),ctx=c.getContext("2d"),n=8,sw=256/n;
  for(let i=0;i<n;i++){ctx.fillStyle=i%2===0?cA:cB;ctx.fillRect(i*sw,0,sw,128)}
  ctx.fillStyle="#ffd166";ctx.fillRect(0,118,256,6);
  ctx.fillStyle="rgba(240,248,255,.68)";ctx.fillRect(0,0,256,22);
  const t=new ot(c);t.colorSpace=st;return t;
}
function makeCandyTex(){
  const c=makeCanvas(128,256),ctx=c.getContext("2d");
  ctx.fillStyle="#f8fafc";ctx.fillRect(0,0,128,256);
  ctx.fillStyle="#d62828";
  for(let i=-2;i<10;i++){
    ctx.beginPath();ctx.moveTo(0,i*42);ctx.lineTo(128,i*42+48);ctx.lineTo(128,i*42+68);ctx.lineTo(0,i*42+20);ctx.closePath();ctx.fill();
  }
  ctx.fillStyle="#1b7a43";
  for(let i=-2;i<10;i++){
    ctx.beginPath();ctx.moveTo(0,i*42+26);ctx.lineTo(128,i*42+74);ctx.lineTo(128,i*42+80);ctx.lineTo(0,i*42+32);ctx.closePath();ctx.fill();
  }
  const t=new ot(c);t.wrapS=t.wrapT=yt;t.colorSpace=st;return t;
}
function makeSkyDome(){
  const c=makeCanvas(64,256),ctx=c.getContext("2d"),g=ctx.createLinearGradient(0,0,0,256);
  g.addColorStop(0,"#020510");g.addColorStop(.32,"#060e28");g.addColorStop(.58,"#0e2048");
  g.addColorStop(.82,"#183568");g.addColorStop(1,"#2a4f86");
  ctx.fillStyle=g;ctx.fillRect(0,0,64,256);
  const t=new ot(c);t.colorSpace=st;
  return new h(new Q(96,28,20),new rt({map:t,side:ye,fog:!1}));
}
function makeBow(colorHex){
  const g=new Z(),mat=cacheMat(`bow_${colorHex}`,()=>new v({color:colorHex,metalness:.42,roughness:.24}));
  const lG=cacheGeo("bowLoop",()=>new gt(.11,.032,7,12));
  const tG=cacheGeo("bowTail",()=>new G(.055,.17,.015));
  const kG=cacheGeo("bowKnot",()=>new Q(.052,8,8));
  [-1,1].forEach((s)=>{
    const loop=new h(lG,mat);loop.position.set(s*.1,.06,0);loop.rotation.y=s*.3;loop.scale.set(1.25,.78,1);g.add(loop);
    const tail=new h(tG,mat);tail.position.set(s*.07,0,.06);tail.rotation.z=s*.45;g.add(tail);
  });
  const knot=new h(kG,mat);knot.position.y=.045;g.add(knot);
  return g;
}
function makeGiftBox(size,boxColor,ribbonColor,cast=!1){
  const g=new Z(),hh=size*.78;
  const bG=cacheGeo("uBox",()=>new G(1,1,1));
  const bM=cacheMat(`gb_${boxColor}`,()=>new v({color:boxColor,roughness:.32,metalness:.14}));
  const rM=cacheMat(`gr_${ribbonColor}`,()=>new v({color:ribbonColor,metalness:.78,roughness:.18}));
  const body=new h(bG,bM);body.scale.set(size,hh,size);body.position.y=hh/2;
  if(cast){body.castShadow=!0;body.receiveShadow=!0}
  g.add(body);
  const lid=new h(bG,bM);lid.scale.set(size*1.07,hh*.24,size*1.07);lid.position.y=hh*.92;g.add(lid);
  const r1=new h(bG,rM);r1.scale.set(size*1.09,hh*1.06,size*.14);r1.position.y=hh*.52;g.add(r1);
  const r2=new h(bG,rM);r2.scale.set(size*.14,hh*1.06,size*1.09);r2.position.y=hh*.52;g.add(r2);
  const bow=makeBow(ribbonColor);bow.position.y=hh*1.05;bow.scale.setScalar(size*1.18);g.add(bow);
  return g;
}
function addSpriteGlow(parent,hex,x,y,z,scale,glowTex,op=.72){
  const s=new ct(cacheSpriteMat(hex,glowTex,op));
  s.position.set(x,y,z);s.scale.set(scale,scale,1);parent.add(s);return s;
}
function buildChristmasTree(needleTex,barkTex,glowTex){
  const group=new Z();
  const skirt=new h(new K(3.65,4.15,.16,32),cacheMat("skirt",()=>new v({color:0x8e1620,roughness:.78,metalness:.06})));
  skirt.position.y=.08;skirt.receiveShadow=!0;group.add(skirt);
  const skirtRim=new h(new gt(4.02,.12,8,36),cacheMat("skirtGold",()=>new v({color:0xffd166,emissive:0x664400,emissiveIntensity:.18,metalness:.88,roughness:.2})));
  skirtRim.rotation.x=Math.PI/2;skirtRim.position.y=.12;group.add(skirtRim);
  const trunk=new h(new K(.46,.92,2.7,12),new v({map:barkTex,color:0x5e341a,roughness:.92}));
  trunk.position.y=1.35;trunk.castShadow=!0;group.add(trunk);
  const core=new h(new ht(2.9,9.85,16),new v({color:0x031d0f,roughness:.95}));
  core.position.y=6.2;core.castShadow=!0;group.add(core);
  const boughGeo=new bt(1,1,2,2),pa=boughGeo.attributes.position;
  for(let i=0;i<pa.count;i++){const y=pa.getY(i),x=pa.getX(i);pa.setZ(i,-y*y*.42-Math.abs(x)*.2)}
  boughGeo.computeVertexNormals();
  const boughMat=new v({map:needleTex,alphaTest:.34,side:Lt,roughness:.72,metalness:.04});
  const matrices=[],tiers=20;
  for(let f=0;f<tiers;f++){
    const t=f/(tiers-1),y=1.65+t*9.2,rad=(1-t*.85)*2.78+.14,cnt=Math.max(8,Math.round((1-t*.62)*30));
    const sx=(1-t*.6)*2.72+.72,sy=(1-t*.56)*2.86+.78;
    for(let m=0;m<cnt;m++){
      const jit=Math.sin(f*7.3+m*13.7)*.12,ang=(m/cnt)*Math.PI*2+f*.43+jit,rr=rad+Math.cos(f*3.1+m*5.7)*.24;
      _d.position.set(Math.cos(ang)*rr,y+Math.sin(m*4.1)*.12,Math.sin(ang)*rr);
      _d.lookAt(Math.cos(ang)*(rr+5),y-2.35+t*1.4,Math.sin(ang)*(rr+5));
      _d.rotateZ(Math.sin(f*5+m*3)*.16);_d.scale.set(sx,sy,1);_d.updateMatrix();
      matrices.push(_d.matrix.clone());
    }
  }
  for(let f=0;f<6;f++){
    _d.position.set(0,11.0,0);_d.rotation.set(0,(f/6)*Math.PI,0);_d.scale.set(1.25,1.68,1);_d.updateMatrix();
    matrices.push(_d.matrix.clone());
  }
  const boughs=new mt(boughGeo,boughMat,matrices.length);
  matrices.forEach((m,i)=>boughs.setMatrixAt(i,m));
  boughs.instanceMatrix.needsUpdate=!0;boughs.castShadow=!0;boughs.receiveShadow=!0;group.add(boughs);
  const goldPts=[],pearlPts=[],berryPts=[];
  for(let f=0;f<=132;f++){
    const t=f/132,y=1.82+t*8.78,r=(1-t*.85)*4.12+.36;
    const a1=t*Math.PI*10,a2=a1+Math.PI,a3=a1+Math.PI*.52;
    goldPts.push(new it(Math.cos(a1)*r,y+Math.sin(a1*3)*.14,Math.sin(a1)*r));
    pearlPts.push(new it(Math.cos(a2)*(r*.96),y+Math.cos(a2*3)*.12,Math.sin(a2)*(r*.96)));
    berryPts.push(new it(Math.cos(a3)*(r*.98),y-.18+Math.sin(a3*2)*.1,Math.sin(a3)*(r*.98)));
  }
  group.add(new h(new Pt(new vt(goldPts),132,.064,6,!1),new v({color:0xffd166,emissive:0xffa500,emissiveIntensity:.55,metalness:.92,roughness:.16})));
  group.add(new h(new Pt(new vt(pearlPts),132,.04,5,!1),new v({color:0xfff4f6,emissive:0xff9bb0,emissiveIntensity:.35,metalness:.75,roughness:.2})));
  group.add(new h(new Pt(new vt(berryPts),120,.038,5,!1),new v({color:0xc1121f,emissive:0x780000,emissiveIntensity:.32,metalness:.35,roughness:.26})));
  const lc=260,lPal=[0xffe082,0xff5f6d,0x62d4ff,0x3ef0a0,0xfff6d8,0xffa6c9];
  const lightsMesh=new mt(new Q(.09,6,6),new rt({color:0xffffff}),lc);
  const lx=new Float32Array(lc),ly=new Float32Array(lc),lz=new Float32Array(lc),lp=new Float32Array(lc);
  for(let f=0;f<lc;f++){
    const t=f/lc,y=1.65+t*9.08,r=(1-t*.85)*4.16+.36+Math.sin(f*3.7)*.14,ang=t*Math.PI*19;
    const x=Math.cos(ang)*r,z=Math.sin(ang)*r,hex=lPal[f%lPal.length];
    lx[f]=x;ly[f]=y;lz[f]=z;lp[f]=f*.618*Math.PI*2;
    lightsMesh.setColorAt(f,_c.setHex(hex));
    if(f%5===0)addSpriteGlow(group,hex,x,y,z,.86,glowTex,.66);
  }
  if(lightsMesh.instanceColor)lightsMesh.instanceColor.needsUpdate=!0;
  group.add(lightsMesh);
  const bc=84,bPal=[0xd62828,0xffbe0b,0x14b8a6,0x3b82f6,0xa855f7,0xfb7185,0xf59e0b];
  const baubles=new mt(new Q(.21,12,12),new v({color:0xffffff,metalness:.92,roughness:.1}),bc);
  const caps=new mt(new K(.055,.06,.085,7),new v({color:0xffd166,metalness:.92,roughness:.18}),bc);
  for(let f=0;f<bc;f++){
    const t=(f+.5)/bc,y=1.82+t*8.42,r=(1-t*.84)*4.0+.4,ang=f*2.39996+.9,x=Math.cos(ang)*r,z=Math.sin(ang)*r;
    _d.position.set(x,y,z);_d.rotation.set(0,0,0);_d.scale.setScalar(.84+(f%3)*.17);_d.updateMatrix();
    baubles.setMatrixAt(f,_d.matrix);baubles.setColorAt(f,_c.setHex(bPal[f%bPal.length]));
    _d.position.set(x,y+.2,z);_d.scale.setScalar(1);_d.updateMatrix();caps.setMatrixAt(f,_d.matrix);
  }
  baubles.instanceMatrix.needsUpdate=!0;if(baubles.instanceColor)baubles.instanceColor.needsUpdate=!0;caps.instanceMatrix.needsUpdate=!0;
  group.add(baubles);group.add(caps);
  const starGroup=new Z(),sShape=new ue();
  for(let i=0;i<16;i++){
    const rad=i%2===0?(i%4===0?1.18:.86):.38,ang=(i*Math.PI)/8-Math.PI/2;
    if(i===0)sShape.moveTo(Math.cos(ang)*rad,Math.sin(ang)*rad);
    else sShape.lineTo(Math.cos(ang)*rad,Math.sin(ang)*rad);
  }
  sShape.closePath();
  const sGeo=new fe(sShape,{depth:.2,bevelEnabled:!0,bevelSize:.055,bevelThickness:.055,bevelSegments:2});
  const sMat=new v({color:0xfff0aa,emissive:0xffb703,emissiveIntensity:1.5,metalness:.88,roughness:.12});
  const sMesh=new h(sGeo,sMat);sMesh.position.z=-.1;starGroup.add(sMesh);
  const ringMat=new rt({color:0xffe28a,transparent:!0,opacity:.68,blending:dt,depthWrite:!1});
  const ring1=new h(new gt(1.38,.028,6,40),ringMat);ring1.rotation.x=.55;starGroup.add(ring1);
  const ring2=new h(new gt(1.58,.022,6,40),ringMat);ring2.rotation.y=.85;ring2.rotation.x=-.42;starGroup.add(ring2);
  addSpriteGlow(starGroup,0xffd166,0,0,0,6.2,glowTex,.92);
  starGroup.position.y=11.95;group.add(starGroup);
  const giftColors=[[0xb81d24,0xffd166],[0x176348,0xf4a261],[0x1e40af,0xf8fafc],[0x7e22ce,0xffd166],[0xd62828,0xfff3b0],[0x9e2a2b,0xffd166],[0x0f4c5c,0xffd166],[0xe09f3e,0xb81d24]];
  const baseGifts=[[2.1,1.5,1.02],[-2.2,1.45,.96],[.9,2.65,.88],[-1.25,-2.25,.92],[2.45,-1.2,1.04],[-2.55,-.35,.84],[.2,-2.65,.94],[-.45,2.75,.8],[1.65,2.35,.78],[3.1,.35,.74],[-3.15,.65,.76],[-1.6,2.45,.76],[1.45,-2.55,.76],[-2.4,-1.85,.72],[2.75,1.85,.68],[.15,3.25,.7]];
  baseGifts.forEach(([x,z,sz],i)=>{
    const [bc2,rc]=giftColors[i%giftColors.length];
    const box=makeGiftBox(sz,bc2,rc,!0);
    box.position.set(x,.12,z);box.rotation.y=i*.68;group.add(box);
  });
  const mArr=lightsMesh.instanceMatrix.array;
  function updateFairyLights(time){
    for(let i=0;i<lc;i++){
      const s=.66+.64*(.5+.5*Math.sin(time*3.8+lp[i]));
      const o=i*16;
      mArr[o]=s;mArr[o+5]=s;mArr[o+10]=s;mArr[o+15]=1;
      mArr[o+12]=lx[i];mArr[o+13]=ly[i];mArr[o+14]=lz[i];
    }
    lightsMesh.instanceMatrix.needsUpdate=!0;
    ring1.rotation.z=time*.7;ring2.rotation.z=-time*.55;
  }
  return{treeGroup:group,starGroup,updateFairyLights};
}
function buildCathedral(stoneTex,roofTex,woodTex,windowTex,stainedTex,clockTex,glowTex){
  const castle=new Z(),flags=[];
  const stoneMat=new v({map:stoneTex.map,bumpMap:stoneTex.bumpMap,bumpScale:.16,roughness:.84});
  const trimMat=new v({color:0xa8b6cb,roughness:.7});
  const roofMat=new v({map:roofTex,roughness:.52,metalness:.14});
  const snowMat=cacheMat("snow",()=>new v({color:0xeef5ff,roughness:.52}));
  const goldMat=cacheMat("gold",()=>new v({color:0xffd166,emissive:0xaa6f00,emissiveIntensity:.32,metalness:.92,roughness:.18}));
  const winMat=cacheMat("litWin",()=>new rt({map:windowTex}));
  const darkWood=cacheMat("darkW",()=>new v({map:woodTex,color:0x422612,roughness:.86}));
  const bannerMat=new v({color:0xc1121f,side:Lt,roughness:.55});
  const greenMat=cacheMat("pineG",()=>new v({color:0x115e34,roughness:.82}));
  const redMat=cacheMat("redB",()=>new v({color:0xd62828,roughness:.36}));
  const uBox=cacheGeo("uBox",()=>new G(1,1,1));
  const fShape=new ue();fShape.moveTo(0,.44);fShape.lineTo(1.75,.12);fShape.lineTo(1.28,0);fShape.lineTo(1.75,-.12);fShape.lineTo(0,-.44);fShape.closePath();
  const flagGeo=new fe(fShape,{depth:.03,bevelEnabled:!1});
  function addArchWin(parent,x,y,z,w,h2,ry=0){
    const win=new Z();
    const frame=new h(uBox,trimMat);frame.scale.set(w+.24,h2+.2,.26);win.add(frame);
    const pane=new h(uBox,winMat);pane.scale.set(w,h2,.28);win.add(pane);
    const arch=new h(new Dt(w/2,14),winMat);arch.position.set(0,h2/2,.15);win.add(arch);
    const at=new h(new gt(w/2+.06,.075,6,14,Math.PI),goldMat);at.position.set(0,h2/2,.17);win.add(at);
    const sill=new h(uBox,snowMat);sill.scale.set(w+.46,.18,.42);sill.position.set(0,-h2/2-.1,.08);win.add(sill);
    win.position.set(x,y,z);win.rotation.y=ry;parent.add(win);
  }
  function addSwag(pA,pB,sag,n=9){
    const mid=pA.clone().add(pB).multiplyScalar(.5);mid.y-=sag;
    const curve=new vt([pA,mid,pB]);
    castle.add(new h(new Pt(curve,16,.11,5,!1),greenMat));
    for(let i=1;i<n;i++){
      const pt=curve.getPoint(i/n),hex=i%2===0?0xffe28a:0xff6b6b;
      const b=new h(cacheGeo("sBulb",()=>new Q(.09,6,6)),cacheMat(`sb_${hex}`,()=>new rt({color:hex})));
      b.position.copy(pt);b.position.z+=.14;castle.add(b);
      if(i%2===0)addSpriteGlow(castle,0xffd166,pt.x,pt.y,pt.z+.18,.95,glowTex,.58);
    }
  }
  function addTower(x,z,radius,height,spireH){
    const t=new Z();
    const plinth=new h(new K(radius*1.16,radius*1.24,2.2,18),trimMat);plinth.position.y=1.1;t.add(plinth);
    const body=new h(new K(radius,radius*1.06,height,20),stoneMat);body.position.y=height/2;body.castShadow=!0;body.receiveShadow=!0;t.add(body);
    [height*.35,height*.68].forEach((ry)=>{
      const band=new h(new K(radius*1.12,radius*1.12,.36,20),ry>height*.5?goldMat:trimMat);band.position.y=ry;t.add(band);
    });
    const crown=new h(new K(radius*1.22,radius*1.06,1.0,20),trimMat);crown.position.y=height-.1;t.add(crown);
    const merlons=10;
    for(let i=0;i<merlons;i++){
      const a=(i/merlons)*Math.PI*2;
      const m=new h(uBox,trimMat);m.scale.set(.6,.76,.52);
      m.position.set(Math.cos(a)*radius*1.08,height+.7,Math.sin(a)*radius*1.08);
      m.lookAt(0,height+.7,0);t.add(m);
    }
    const spire=new h(new ht(radius*1.38,spireH,20),roofMat);spire.position.y=height+spireH/2+.3;spire.castShadow=!0;t.add(spire);
    const rim=new h(new gt(radius*1.28,.16,7,22),snowMat);rim.rotation.x=Math.PI/2;rim.position.y=height+.36;t.add(rim);
    const gRing=new h(new gt(radius*.7,.07,6,18),goldMat);gRing.rotation.x=Math.PI/2;gRing.position.y=height+spireH*.48+.3;t.add(gRing);
    const finial=new h(new Q(.3,10,10),goldMat);finial.position.y=height+spireH+.45;t.add(finial);
    const dormer=new Z();
    const dBox=new h(uBox,trimMat);dBox.scale.set(.9,1.3,.9);dormer.add(dBox);
    const dCap=new h(new ht(.75,1.0,4),roofMat);dCap.rotation.y=Math.PI/4;dCap.position.y=1.1;dormer.add(dCap);
    const dWin=new h(uBox,winMat);dWin.scale.set(.56,.82,.94);dWin.position.y=.05;dormer.add(dWin);
    dormer.position.set(0,height+spireH*.28+.3,radius*.9);t.add(dormer);
    const levels=Math.max(2,Math.floor(height/4.8));
    for(let lv=0;lv<levels;lv++){
      const wy=4.2+lv*4.3;if(wy>height-2)continue;
      [-.52,0,.52].forEach((ang,idx)=>{
        if(idx===1||lv%2===0)addArchWin(t,Math.sin(ang)*(radius+.05),wy,Math.cos(ang)*(radius+.05),.68,1.38,ang);
      });
    }
    const pole=new h(new K(.055,.055,2.6,6),goldMat);pole.position.y=height+spireH+1.55;t.add(pole);
    const flag=new h(flagGeo,bannerMat);flag.position.set(.02,height+spireH+2.35,0);flag.userData={phase:Math.random()*Math.PI*2};t.add(flag);flags.push(flag);
    t.position.set(x,0,z);castle.add(t);
  }
  const base=new h(uBox,trimMat);base.scale.set(31,1.0,14.5);base.position.set(0,.5,0);base.receiveShadow=!0;castle.add(base);
  const nave=new h(uBox,stoneMat);nave.scale.set(23.2,10.8,8.0);nave.position.set(0,5.9,0);nave.castShadow=!0;nave.receiveShadow=!0;castle.add(nave);
  [-8.2,-5.8,5.8,8.2].forEach((wx)=>addArchWin(castle,wx,5.8,4.05,1.1,2.9,0));
  [-9.8,-6.9,-4.6,4.6,6.9,9.8].forEach((bx)=>{
    const butt=new h(uBox,trimMat);butt.scale.set(.68,11.0,1.2);butt.position.set(bx,5.9,4.2);castle.add(butt);
    const cap=new h(new ht(.6,1.5,4),snowMat);cap.rotation.y=Math.PI/4;cap.position.set(bx,12.0,4.2);castle.add(cap);
    const gCap=new h(new Q(.14,7,7),goldMat);gCap.position.set(bx,12.82,4.2);castle.add(gCap);
  });
  for(let px=-11;px<=11;px+=2){const m=new h(uBox,trimMat);m.scale.set(1.05,.95,.88);m.position.set(px,11.6,3.7);castle.add(m)}
  const keep=new h(uBox,stoneMat);keep.scale.set(9.8,17.8,8.5);keep.position.set(0,9.3,-1.2);keep.castShadow=!0;castle.add(keep);
  [-2.85,2.85].forEach((kx)=>addArchWin(castle,kx,14.1,3.1,.9,2.35,0));
  const clockFrame=new h(new gt(1.48,.17,8,28),goldMat);clockFrame.position.set(0,15.45,3.26);castle.add(clockFrame);
  const clockFace=new h(new Dt(1.38,28),new rt({map:clockTex}));clockFace.position.set(0,15.45,3.29);castle.add(clockFace);
  addSpriteGlow(castle,0xffdf8e,0,15.45,3.55,5.6,glowTex,.54);
  const keepRoof=new h(new ht(7.9,9.8,4),roofMat);keepRoof.rotation.y=Math.PI/4;keepRoof.position.set(0,23.0,-1.2);castle.add(keepRoof);
  const keepSnow=new h(new gt(5.35,.22,7,4),snowMat);keepSnow.rotation.x=Math.PI/2;keepSnow.rotation.z=Math.PI/4;keepSnow.position.set(0,18.35,-1.2);castle.add(keepSnow);
  const keepCross=new h(new K(.09,.09,2.8,7),goldMat);keepCross.position.set(0,28.7,-1.2);castle.add(keepCross);
  const keepCrossBar=new h(uBox,goldMat);keepCrossBar.scale.set(1.35,.15,.15);keepCrossBar.position.set(0,29.15,-1.2);castle.add(keepCrossBar);
  addSpriteGlow(castle,0xffd166,0,29.15,-1.1,3.2,glowTex,.65);
  const portal=new h(uBox,trimMat);portal.scale.set(6.4,7.1,1.7);portal.position.set(0,3.95,4.1);castle.add(portal);
  const pGable=new h(new ht(4.6,2.1,4),roofMat);pGable.rotation.y=Math.PI/4;pGable.position.set(0,8.2,4.1);castle.add(pGable);
  const portalArch=new h(uBox,darkWood);portalArch.scale.set(3.7,4.7,.38);portalArch.position.set(0,2.8,4.82);castle.add(portalArch);
  const portalGlow=new h(uBox,new rt({color:0xffca6b}));portalGlow.scale.set(3.2,4.3,.28);portalGlow.position.set(0,2.8,4.68);castle.add(portalGlow);
  addSpriteGlow(castle,0xffb84d,0,3.1,5.2,6.4,glowTex,.55);
  [-2.55,2.55].forEach((lx)=>{
    const w=new h(cacheGeo("cWreath",()=>new gt(.56,.14,7,18)),greenMat);w.position.set(lx,4.8,5.02);castle.add(w);
    const b=makeBow(0xd62828);b.position.set(lx,5.32,5.12);b.scale.setScalar(1.35);castle.add(b);
    const lGlow=new h(new Q(.24,9,9),new rt({color:0xffe599}));lGlow.position.set(lx,3.2,5.12);castle.add(lGlow);
    addSpriteGlow(castle,0xffd166,lx,3.2,5.22,2.4,glowTex,.82);
  });
  const roseGroup=new Z();
  roseGroup.add(new h(new gt(2.05,.22,8,28),goldMat));
  roseGroup.add(new h(new Dt(1.92,28),new rt({map:stainedTex})));
  for(let s=0;s<6;s++){const sp=new h(uBox,darkWood);sp.scale.set(.09,3.8,.1);sp.rotation.z=(s/6)*Math.PI;sp.position.z=.05;roseGroup.add(sp)}
  addSpriteGlow(roseGroup,0xffd166,0,0,.35,9.6,glowTex,.65);
  roseGroup.position.set(0,11.0,4.12);castle.add(roseGroup);
  addSwag(new it(-10.8,9.8,4.35),new it(-4.8,9.8,4.35),1.3,9);
  addSwag(new it(4.8,9.8,4.35),new it(10.8,9.8,4.35),1.3,9);
  addSwag(new it(-3.4,7.3,4.9),new it(3.4,7.3,4.9),.9,7);
  addTower(-11.8,2.6,2.5,14.2,7.2);addTower(11.8,2.6,2.5,14.2,7.2);
  addTower(-8.1,-2.5,2.75,18.4,8.8);addTower(8.1,-2.5,2.75,18.4,8.8);
  addTower(-4.5,-3.5,1.9,21.4,7.6);addTower(4.5,-3.5,1.9,21.4,7.6);
  castle.position.set(0,0,-24.5);
  return{castle,flags};
}
function buildLogCabin(cfg,logTex,roofTex,darkWoodTex,windowTex,glowTex,smokeTex){
  const{tintHex=0xffffff,roofTint=0xffffff,x,z,rotY,scale=1}=cfg;
  const g=new Z();
  const uBox=cacheGeo("uBox",()=>new G(1,1,1));
  const wallMat=cacheMat(`cw_${tintHex}`,()=>new v({color:tintHex,map:logTex.map,bumpMap:logTex.bumpMap,bumpScale:.14,roughness:.82}));
  const logEndMat=cacheMat("logEnd",()=>new v({color:0x9c6842,roughness:.88}));
  const darkWood=cacheMat("darkW",()=>new v({map:darkWoodTex,color:0x422612,roughness:.86}));
  const roofMat=cacheMat(`cr_${roofTint}`,()=>new v({color:roofTint,map:roofTex,roughness:.58}));
  const snowMat=cacheMat("snow",()=>new v({color:0xeef5ff,roughness:.52}));
  const baseMat=cacheMat("cBase",()=>new v({color:0x4e586a,roughness:.92}));
  const winMat=cacheMat("litWin",()=>new rt({map:windowTex}));
  const brassMat=cacheMat("gold",()=>new v({color:0xffd166,emissive:0xaa6f00,emissiveIntensity:.32,metalness:.92,roughness:.18}));
  const shutterMat=cacheMat("shutG",()=>new v({color:0x1b533b,roughness:.78}));
  const iceMat=cacheMat("icicle",()=>new v({color:0xdff4ff,emissive:0x5588aa,emissiveIntensity:.18,roughness:.15,metalness:.1,transparent:!0,opacity:.85}));
  const plinth=new h(uBox,baseMat);plinth.scale.set(5.2,.44,4.45);plinth.position.y=.22;plinth.receiveShadow=!0;g.add(plinth);
  const body=new h(uBox,wallMat);body.scale.set(4.8,3.15,4.0);body.position.y=2.0;body.castShadow=!0;body.receiveShadow=!0;g.add(body);
  const gableGeo=cacheGeo("cabGable",()=>{
    const s=new ue();s.moveTo(-2.4,0);s.lineTo(2.4,0);s.lineTo(0,2.25);s.closePath();
    return new fe(s,{depth:4.0,bevelEnabled:!1});
  });
  const gable=new h(gableGeo,wallMat);gable.position.set(0,3.55,-2.0);gable.castShadow=!0;g.add(gable);
  const slopeGeo=cacheGeo("cabSlope",()=>new G(3.65,.18,4.9));
  const snowSlopeGeo=cacheGeo("cabSnow",()=>new G(3.72,.14,4.96));
  [-1,1].forEach((side)=>{
    const roof=new h(slopeGeo,roofMat);roof.position.set(side*1.42,4.68,0);roof.rotation.z=side*-.74;roof.castShadow=!0;g.add(roof);
    const rs=new h(snowSlopeGeo,snowMat);rs.position.set(side*1.42,4.82,0);rs.rotation.z=side*-.74;g.add(rs);
  });
  const ridge=new h(new K(.15,.15,5.05,8),snowMat);ridge.rotation.x=Math.PI/2;ridge.position.set(0,5.96,0);g.add(ridge);
  const iceGeo=cacheGeo("icicleG",()=>new ht(.055,.34,5));
  for(let i=-2;i<=2;i++){
    const ic=new h(iceGeo,iceMat);ic.rotation.x=Math.PI;ic.position.set(i*.85,3.26,2.14);g.add(ic);
  }
  const endGeo=cacheGeo("logEndG",()=>new K(.16,.16,.48,7));
  for(let row=0;row<6;row++){
    const ly=.72+row*.48;
    [[-2.4,-2.0],[2.4,-2.0],[-2.4,2.0],[2.4,2.0]].forEach(([cx,cz])=>{
      const lx=new h(endGeo,logEndMat);lx.rotation.z=Math.PI/2;lx.position.set(cx+(cx<0?-.16:.16),ly,cz);g.add(lx);
    });
  }
  const chimney=new h(uBox,baseMat);chimney.scale.set(.86,2.8,.86);chimney.position.set(1.2,5.3,-.65);chimney.castShadow=!0;g.add(chimney);
  const chCap=new h(uBox,snowMat);chCap.scale.set(1.1,.24,1.1);chCap.position.set(1.2,6.78,-.65);g.add(chCap);
  const smokeMat=cacheMat("smokeMat",()=>new lt({map:smokeTex,transparent:!0,opacity:.48,depthWrite:!1}));
  const smokePuffs=[];
  for(let p=0;p<6;p++){
    const sp=new ct(smokeMat.clone());
    sp.userData={age:p/6,dx:(Math.random()-.5)*.5,dz:(Math.random()-.5)*.42,ox:1.2,oz:-.65};
    sp.position.set(1.2,6.95,-.65);g.add(sp);smokePuffs.push(sp);
  }
  const deck=new h(uBox,darkWood);deck.scale.set(2.4,.22,1.18);deck.position.set(0,.14,2.55);g.add(deck);
  const porchRoof=new h(uBox,roofMat);porchRoof.scale.set(2.6,.16,1.3);porchRoof.position.set(0,2.42,2.52);porchRoof.rotation.x=.26;g.add(porchRoof);
  const porchSnow=new h(uBox,snowMat);porchSnow.scale.set(2.66,.12,1.34);porchSnow.position.set(0,2.52,2.52);porchSnow.rotation.x=.26;g.add(porchSnow);
  const pPostG=cacheGeo("pPost",()=>new K(.075,.085,2.2,7));
  [-1.08,1.08].forEach((px)=>{const p=new h(pPostG,darkWood);p.position.set(px,1.25,2.95);g.add(p)});
  const doorF=new h(uBox,darkWood);doorF.scale.set(1.24,2.0,.16);doorF.position.set(0,1.32,2.02);g.add(doorF);
  const door=new h(uBox,cacheMat("doorW",()=>new v({color:0x6b2f1c,roughness:.76})));door.scale.set(1.02,1.84,.18);door.position.set(0,1.28,2.04);g.add(door);
  const knob=new h(cacheGeo("knob",()=>new Q(.05,7,7)),brassMat);knob.position.set(.35,1.24,2.16);g.add(knob);
  const wreath=new h(cacheGeo("cabWr",()=>new gt(.24,.07,7,14)),cacheMat("pineG",()=>new v({color:0x115e34,roughness:.82})));wreath.position.set(0,1.65,2.16);g.add(wreath);
  const wBow=new h(cacheGeo("wBowG",()=>new Q(.06,7,7)),cacheMat("redB",()=>new v({color:0xd62828,roughness:.36})));wBow.position.set(0,1.89,2.18);g.add(wBow);
  const pLantern=new h(cacheGeo("pLan",()=>new Q(.13,8,8)),new rt({color:0xffe49a}));pLantern.position.set(.78,1.95,2.65);g.add(pLantern);
  addSpriteGlow(g,0xffd166,.78,1.95,2.68,1.65,glowTex,.82);
  function addCabWin(wx,wy,wz,ry){
    const wg=new Z();
    const pane=new h(uBox,winMat);pane.scale.set(.96,1.02,.12);wg.add(pane);
    [-.63,.63].forEach((sx)=>{const sh=new h(uBox,shutterMat);sh.scale.set(.26,1.06,.08);sh.position.set(sx,0,.04);wg.add(sh)});
    const sill=new h(uBox,snowMat);sill.scale.set(1.24,.14,.3);sill.position.set(0,-.56,.08);wg.add(sill);
    addSpriteGlow(wg,0xffcf70,0,0,.22,2.1,glowTex,.36);
    wg.position.set(wx,wy,wz);wg.rotation.y=ry;g.add(wg);
  }
  addCabWin(-1.46,2.08,2.02,0);addCabWin(1.46,2.08,2.02,0);
  addCabWin(-2.42,2.08,0,-Math.PI/2);addCabWin(2.42,2.08,0,Math.PI/2);
  addCabWin(0,4.35,2.02,0);
  const bCols=[0xffe082,0xff6b6b,0x62d4ff,0x4ade80];
  const bGeo=cacheGeo("sBulb",()=>new Q(.09,6,6));
  for(let i=0;i<7;i++){
    const b=new h(bGeo,cacheMat(`sb_${bCols[i%4]}`,()=>new rt({color:bCols[i%4]})));
    b.scale.setScalar(.72);b.position.set(-2.1+i*.7,3.46,2.18);g.add(b);
  }
  g.position.set(x,0,z);g.rotation.y=rotY;g.scale.setScalar(scale);
  return{group:g,smokePuffs};
}
function buildSantaAndReindeer(glowTex){
  const rig=new Z();
  const redMat=new v({color:0xb81420,roughness:.28,metalness:.22});
  const velvetMat=new v({color:0x7f111a,roughness:.75});
  const goldMat=cacheMat("gold",()=>new v({color:0xffd166,emissive:0xaa6f00,emissiveIntensity:.32,metalness:.92,roughness:.18}));
  const furMat=new v({color:0xf8fafc,roughness:.85});
  const skinMat=new v({color:0xfad2b8,roughness:.58});
  const cheekMat=new v({color:0xf28482,roughness:.7});
  const darkMat=new v({color:0x151821,roughness:.42});
  const deerMat=new v({color:0x8a5628,roughness:.76});
  const deerLight=new v({color:0xdcc1a3,roughness:.82});
  const antlerMat=new v({color:0x5a3a22,roughness:.7});
  const hoofMat=new v({color:0x201812,roughness:.55});
  const sleigh=new Z();
  const sideShape=new ue();
  sideShape.moveTo(-1.35,.32);sideShape.quadraticCurveTo(-1.62,1.25,-1.05,1.88);
  sideShape.quadraticCurveTo(-.75,1.45,-.35,1.25);sideShape.lineTo(.92,1.22);
  sideShape.quadraticCurveTo(1.52,1.3,1.62,1.72);sideShape.quadraticCurveTo(1.38,.65,.88,.32);
  sideShape.closePath();
  const sideGeo=new fe(sideShape,{depth:.12,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:2});
  [-.82,.7].forEach((sz)=>{const s=new h(sideGeo,redMat);s.position.z=sz;sleigh.add(s)});
  const floor=new h(new G(2.45,.18,1.56),redMat);floor.position.set(.08,.4,0);sleigh.add(floor);
  const seat=new h(new G(1.25,.5,1.48),velvetMat);seat.position.set(-.45,.72,0);sleigh.add(seat);
  const back=new h(new G(.26,1.35,1.52),redMat);back.position.set(-1.12,1.28,0);back.rotation.z=.28;sleigh.add(back);
  [-.86,.86].forEach((rz)=>{
    const pts=[new it(-1.68,.38,rz),new it(-.5,.06,rz),new it(1.22,.06,rz),new it(1.96,.68,rz),new it(1.74,1.04,rz)];
    sleigh.add(new h(new Pt(new vt(pts),28,.078,7,!1),goldMat));
    [-.78,.68].forEach((sx)=>{const st2=new h(new K(.05,.05,.46,7),goldMat);st2.position.set(sx,.26,rz);sleigh.add(st2)});
    const rim=new h(new K(.05,.05,2.2,7),goldMat);rim.rotation.z=Math.PI/2;rim.position.set(.15,1.24,rz);sleigh.add(rim);
  });
  [-.82,.82].forEach((lz)=>{
    const l=new h(new Q(.15,8,8),new rt({color:0xffe89e}));l.position.set(1.42,1.32,lz);sleigh.add(l);
    addSpriteGlow(sleigh,0xffd166,1.42,1.32,lz,1.6,glowTex,.82);
  });
  const sack=new h(new Q(.88,12,12),new v({color:0x8b5a2b,roughness:.88}));
  sack.scale.set(.95,1.18,.88);sack.position.set(-.64,1.82,0);sleigh.add(sack);
  [[0xe63946,-.44,2.62,.28],[0x10b981,-.82,2.52,-.26],[0xffd166,-.42,2.48,-.38]].forEach(([c,px,py,pz])=>{
    const gf=makeGiftBox(.42,c,c===0xffd166?0xd62828:0xffd166,!1);
    gf.position.set(px,py,pz);gf.rotation.set(.28,.5,.18);sleigh.add(gf);
  });
  const santa=new Z();
  const torso=new h(new Q(.7,14,14),redMat);torso.scale.set(.98,1.15,.96);torso.position.y=1.66;santa.add(torso);
  const belt=new h(new gt(.62,.09,7,18),darkMat);belt.rotation.x=Math.PI/2;belt.position.y=1.48;santa.add(belt);
  const buckle=new h(new G(.14,.24,.28),goldMat);buckle.position.set(.62,1.48,0);santa.add(buckle);
  const collar=new h(new gt(.4,.13,7,16),furMat);collar.rotation.x=Math.PI/2;collar.position.y=2.3;santa.add(collar);
  const head=new h(new Q(.44,14,14),skinMat);head.position.y=2.72;santa.add(head);
  [-.14,.14].forEach((ez)=>{
    const eye=new h(new Q(.052,7,7),darkMat);eye.position.set(.39,2.8,ez);santa.add(eye);
    const ch=new h(new Q(.078,7,7),cheekMat);ch.scale.set(.55,.75,1);ch.position.set(.38,2.68,ez*1.45);santa.add(ch);
    const mu=new h(new Q(.13,8,8),furMat);mu.scale.set(.72,.66,1.38);mu.position.set(.39,2.59,ez*.9);santa.add(mu);
  });
  const sNose=new h(new Q(.088,8,8),new v({color:0xe63946,roughness:.42}));sNose.position.set(.45,2.71,0);santa.add(sNose);
  const beard=new h(new Q(.39,12,12),furMat);beard.scale.set(.88,1.28,.98);beard.position.set(.25,2.35,0);santa.add(beard);
  const hatBrim=new h(new gt(.43,.12,7,18),furMat);hatBrim.rotation.x=Math.PI/2;hatBrim.position.y=3.0;santa.add(hatBrim);
  const hatCone=new h(new ht(.42,1.08,12),redMat);hatCone.position.set(-.22,3.44,0);hatCone.rotation.z=.48;santa.add(hatCone);
  const pom=new h(new Q(.16,8,8),furMat);pom.position.set(-.48,3.86,0);santa.add(pom);
  const waveArm=new Z();waveArm.position.set(.18,2.2,.58);
  const armMesh=new h(new K(.16,.18,.88,8),redMat);armMesh.position.set(0,.38,.2);armMesh.rotation.x=.45;waveArm.add(armMesh);
  const cuff=new h(new gt(.16,.05,7,12),furMat);cuff.position.set(0,.72,.35);cuff.rotation.x=Math.PI/2+.45;waveArm.add(cuff);
  const mitten=new h(new Q(.165,8,8),darkMat);mitten.position.set(0,.82,.4);waveArm.add(mitten);
  santa.add(waveArm);santa.position.set(.38,.12,0);sleigh.add(santa);rig.add(sleigh);
  function makeReindeer(isR){
    const r=new Z();
    const body=new h(new K(.34,.38,1.42,10),deerMat);body.rotation.z=Math.PI/2;body.position.y=1.08;r.add(body);
    const chest=new h(new Q(.34,10,10),deerLight);chest.position.set(.56,1.1,0);r.add(chest);
    const tail=new h(new Q(.14,7,7),deerLight);tail.position.set(-.76,1.25,0);r.add(tail);
    const neck=new h(new K(.18,.26,.82,9),deerMat);neck.position.set(.72,1.54,0);neck.rotation.z=-.38;r.add(neck);
    const col=new h(new gt(.24,.058,7,14),redMat);col.position.set(.66,1.38,0);col.rotation.y=Math.PI/2;col.rotation.x=.38;r.add(col);
    const bell=new h(new Q(.09,7,7),goldMat);bell.position.set(.88,1.24,0);r.add(bell);
    const hd=new h(new Q(.26,12,12),deerMat);hd.scale.set(1.24,.92,.85);hd.position.set(.98,1.88,0);r.add(hd);
    const snout=new h(new K(.1,.16,.42,8),deerLight);snout.rotation.z=-Math.PI/2;snout.position.set(1.25,1.82,0);r.add(snout);
    [-.14,.14].forEach((ez)=>{
      const eye=new h(new Q(.046,7,7),darkMat);eye.position.set(1.08,1.96,ez);r.add(eye);
      const ear=new h(new Q(.09,7,7),deerMat);ear.scale.set(.55,1.28,.45);ear.position.set(.78,2.04,ez*1.45);ear.rotation.x=ez*2.5;r.add(ear);
    });
    [-.13,.13].forEach((az)=>{
      const mA=new h(new K(.026,.048,.74,6),antlerMat);mA.position.set(.88,2.3,az);mA.rotation.x=az*2.6;mA.rotation.z=.25;r.add(mA);
      const t1=new h(new K(.018,.026,.34,5),antlerMat);t1.position.set(.98,2.38,az*1.45);t1.rotation.z=-.65;r.add(t1);
      const t2=new h(new K(.016,.024,.3,5),antlerMat);t2.position.set(.8,2.46,az*1.58);t2.rotation.z=.5;r.add(t2);
    });
    if(isR){
      const rn=new h(new Q(.115,10,10),new rt({color:0xff2442}));rn.position.set(1.46,1.84,0);r.add(rn);
      addSpriteGlow(r,0xff3b52,1.46,1.84,0,1.65,glowTex,.95);
    }else{
      const dn=new h(new Q(.068,7,7),darkMat);dn.position.set(1.44,1.84,0);r.add(dn);
    }
    const legs=[];
    [[.48,.2],[.48,-.2],[-.48,.2],[-.48,-.2]].forEach(([lx2,lz2],i)=>{
      const pv=new Z();pv.position.set(lx2,.92,lz2);
      const lm=new h(new K(.075,.055,.78,7),deerMat);lm.position.y=-.36;pv.add(lm);
      const hf=new h(new K(.058,.062,.14,7),hoofMat);hf.position.y=-.74;pv.add(hf);
      pv.rotation.z=i<2?-.5:.5;r.add(pv);legs.push(pv);
    });
    r.userData={legs};return r;
  }
  const rCoords=[[3.15,-.32,-.95,!1],[3.15,-.32,.95,!1],[5.75,-.08,0,!0]];
  const reindeerList=rCoords.map(([x,y,z,isR])=>{const rd=makeReindeer(isR);rd.position.set(x,y,z);rig.add(rd);return rd});
  const reinPts=[new it(1.22,1.42,-.52),new it(3.75,1.08,-.95),new it(6.48,1.34,0)];
  rig.add(new h(new Pt(new vt(reinPts),22,.038,5,!1),goldMat));
  rig.add(new h(new Pt(new vt(reinPts.map((p)=>new it(p.x,p.y,-p.z))),22,.038,5,!1),goldMat));
  const aura=addSpriteGlow(rig,0xffe099,.8,1.9,0,9.4,glowTex,.42);aura.scale.set(9.4,5.4,1);
  rig.scale.setScalar(1.36);
  return{rig,wavingArm:waveArm,reindeerList};
}
function buildChristmasTrain(woodTex,glowTex,smokeTex){
  const track=new Z(),R=11.05;
  const railMat=cacheMat("railM",()=>new v({color:0x94a3b8,metalness:.88,roughness:.24}));
  const tieMat=cacheMat("tieM",()=>new v({map:woodTex,color:0x4a2f1a,roughness:.88}));
  [-.26,.26].forEach((dr)=>{
    const r=new h(new gt(R+dr,.035,6,72),railMat);r.rotation.x=Math.PI/2;r.position.y=.08;track.add(r);
  });
  const tieGeo=new G(.76,.05,.14),ties=new mt(tieGeo,tieMat,64);
  for(let i=0;i<64;i++){
    const a=(i/64)*Math.PI*2;
    _d.position.set(Math.cos(a)*R,.045,Math.sin(a)*R);
    _d.rotation.set(0,-a,0);_d.scale.setScalar(1);_d.updateMatrix();
    ties.setMatrixAt(i,_d.matrix);
  }
  ties.instanceMatrix.needsUpdate=!0;track.add(ties);
  const red=cacheMat("trRed",()=>new v({color:0xb81420,roughness:.3,metalness:.25}));
  const green=cacheMat("trGrn",()=>new v({color:0x146342,roughness:.34,metalness:.2}));
  const gold=cacheMat("gold",()=>new v({color:0xffd166,emissive:0xaa6f00,emissiveIntensity:.32,metalness:.92,roughness:.18}));
  const iron=cacheMat("trIron",()=>new v({color:0x1c2330,metalness:.75,roughness:.38}));
  const winM=cacheMat("trWin",()=>new rt({color:0xffe699}));
  const wheelGeo=cacheGeo("trWhl",()=>new K(.22,.22,.1,12));
  const wheels=[];
  function addWheels(parent,zs){
    zs.forEach((z)=>{
      [-.36,.36].forEach((x)=>{
        const w=new h(wheelGeo,iron);w.rotation.z=Math.PI/2;w.position.set(x,.26,z);parent.add(w);
        const hub=new h(cacheGeo("trHub",()=>new Q(.07,6,6)),gold);hub.position.set(x+(x>0?.06:-.06),.26,z);parent.add(hub);
        wheels.push(w);
      });
    });
  }
  const trainGroup=new Z();
  const loco=new Z();
  const chassis=new h(new G(.76,.16,1.85),iron);chassis.position.set(0,.34,0);loco.add(chassis);
  const boiler=new h(new K(.32,.32,1.15,14),red);boiler.rotation.x=Math.PI/2;boiler.position.set(0,.72,.28);loco.add(boiler);
  const band1=new h(new K(.34,.34,.08,14),gold);band1.rotation.x=Math.PI/2;band1.position.set(0,.72,.52);loco.add(band1);
  const dome=new h(new Q(.15,10,10),gold);dome.position.set(0,1.04,.16);loco.add(dome);
  const stack=new h(new K(.15,.1,.48,10),iron);stack.position.set(0,1.16,.66);loco.add(stack);
  const sRim=new h(new gt(.15,.035,6,12),gold);sRim.rotation.x=Math.PI/2;sRim.position.set(0,1.4,.66);loco.add(sRim);
  const cab=new h(new G(.82,.86,.78),red);cab.position.set(0,.84,-.52);loco.add(cab);
  const cabRoof=new h(new G(.94,.1,.92),green);cabRoof.position.set(0,1.3,-.52);loco.add(cabRoof);
  const cWin=new h(new G(.85,.34,.42),winM);cWin.position.set(0,.94,-.52);loco.add(cWin);
  const nose=new h(new ht(.38,.42,4),iron);nose.rotation.x=Math.PI/2;nose.rotation.y=Math.PI/4;nose.position.set(0,.28,1.06);loco.add(nose);
  const headL=new h(new Q(.12,8,8),winM);headL.position.set(0,.76,.92);loco.add(headL);
  addSpriteGlow(loco,0xffea99,0,.76,1.05,2.2,glowTex,.92);
  addWheels(loco,[-.58,.08,.58]);
  trainGroup.add(loco);
  const smokeMat=cacheMat("tSmk",()=>new lt({map:smokeTex,transparent:!0,opacity:.55,depthWrite:!1}));
  const puffs=[];
  for(let i=0;i<7;i++){
    const sp=new ct(smokeMat.clone());sp.userData={age:i/7};track.add(sp);puffs.push(sp);
  }
  const cars=[{mat:green,ang:-.17},{mat:red,ang:-.33}];
  const carGroups=cars.map(({mat},ci)=>{
    const cg=new Z();
    const base=new h(new G(.76,.14,1.45),iron);base.position.set(0,.34,0);cg.add(base);
    const body=new h(new G(.78,.68,1.36),mat);body.position.set(0,.72,0);cg.add(body);
    const roof=new h(new G(.88,.1,1.46),gold);roof.position.set(0,1.1,0);cg.add(roof);
    [-.36,.36].forEach((wz)=>{const w=new h(new G(.82,.26,.34),winM);w.position.set(0,.78,wz);cg.add(w)});
    const gift=makeGiftBox(.34,ci===0?0xd62828:0x10b981,0xffd166,!1);
    gift.position.set(0,1.15,0);cg.add(gift);
    addWheels(cg,[-.42,.42]);
    track.add(cg);return cg;
  });
  track.add(trainGroup);
  function updateTrain(time){
    const ang=time*.22;
    const tx=Math.cos(ang)*R,tz=Math.sin(ang)*R;
    trainGroup.position.set(tx,0,tz);
    trainGroup.rotation.y=-ang;
    cars.forEach((c,i)=>{
      const ca=ang+c.ang;
      carGroups[i].position.set(Math.cos(ca)*R,0,Math.sin(ca)*R);
      carGroups[i].rotation.y=-ca;
    });
    for(let i=0;i<wheels.length;i++)wheels[i].rotation.x=time*5.2;
    for(let i=0;i<puffs.length;i++){
      const p=puffs[i],age=(p.userData.age+time*.55)%1;
      const pa=ang-age*.16;
      p.position.set(Math.cos(pa)*R,1.45+age*1.9,Math.sin(pa)*R);
      const sc=.32+age*1.15;p.scale.set(sc,sc,1);p.material.opacity=Math.sin(age*Math.PI)*.48;
    }
  }
  return{track,updateTrain};
}
function buildPineForest(needleTex,barkTex,spots,glowTex){
  const g=new Z();
  const trunkMat=cacheMat("pBark",()=>new v({map:barkTex,color:0x54321c,roughness:.9}));
  const trunkGeo=cacheGeo("pTrunk",()=>new K(.18,.3,1.4,7));
  const boughGeo=cacheGeo("pBough",()=>new bt(1,1));
  const boughMat=new v({map:needleTex,alphaTest:.35,side:Lt,roughness:.85});
  const mats=[];
  spots.forEach(([x,z,sc],si)=>{
    const tr=new h(trunkGeo,trunkMat);tr.position.set(x,.7*sc,z);tr.scale.setScalar(sc);g.add(tr);
    for(let y=0;y<6;y++){
      const t=y/5,py=(1.1+t*3.4)*sc,rad=(1.22-t*.9)*sc,cnt=7-Math.floor(t*3);
      for(let k=0;k<cnt;k++){
        const a=(k/cnt)*Math.PI*2+y*.5;
        _d.position.set(x+Math.cos(a)*rad,py,z+Math.sin(a)*rad);
        _d.lookAt(x+Math.cos(a)*(rad+3),py-.9*sc,z+Math.sin(a)*(rad+3));
        _d.scale.set(1.68*(1-t*.5)*sc,1.76*(1-t*.48)*sc,1);_d.updateMatrix();
        mats.push(_d.matrix.clone());
      }
    }
    if(si%4===0)addSpriteGlow(g,si%8===0?0xffe082:0xff9aa2,x,2.9*sc,z,1.35*sc,glowTex,.42);
  });
  const inst=new mt(boughGeo,boughMat,mats.length);
  mats.forEach((m,i)=>inst.setMatrixAt(i,m));inst.instanceMatrix.needsUpdate=!0;g.add(inst);
  return g;
}
function buildLamppost(x,z,glowTex){
  const g=new Z();
  const iron=cacheMat("iron",()=>new v({color:0x192130,metalness:.84,roughness:.28}));
  const base=new h(cacheGeo("lpBase",()=>new K(.18,.34,.62,9)),iron);base.position.y=.31;g.add(base);
  const pole=new h(cacheGeo("lpPole",()=>new K(.07,.105,3.9,9)),iron);pole.position.y=2.22;pole.castShadow=!0;g.add(pole);
  const bar=new h(cacheGeo("lpBar",()=>new G(.7,.06,.06)),iron);bar.position.y=3.55;g.add(bar);
  const wreath=new h(cacheGeo("lpWr",()=>new gt(.22,.06,6,14)),cacheMat("pineG",()=>new v({color:0x115e34,roughness:.82})));wreath.position.set(0,3.22,.12);g.add(wreath);
  const bow=new h(cacheGeo("wBowG",()=>new Q(.06,7,7)),cacheMat("redB",()=>new v({color:0xd62828,roughness:.36})));bow.position.set(0,3.44,.14);g.add(bow);
  const cap=new h(cacheGeo("lpCap",()=>new ht(.42,.3,6)),iron);cap.position.y=4.44;g.add(cap);
  const bulb=new h(cacheGeo("lpBulb",()=>new K(.24,.18,.38,6)),cacheMat("lpBMat",()=>new rt({color:0xffe8a3})));bulb.position.y=4.12;g.add(bulb);
  addSpriteGlow(g,0xffd166,0,4.12,0,3.45,glowTex,.88);
  g.position.set(x,0,z);return g;
}
function buildMarketStall(x,z,rotY,cA,cB,woodTex,glowTex){
  const g=new Z();
  const darkW=cacheMat("darkW",()=>new v({map:woodTex,color:0x422612,roughness:.86}));
  const cntW=cacheMat("cntW",()=>new v({map:woodTex,color:0x7a4a24,roughness:.8}));
  const snowMat=cacheMat("snow",()=>new v({color:0xeef5ff,roughness:.52}));
  const awnM=new v({map:makeStripedAwningTex(cA,cB),roughness:.62,side:Lt});
  const base=new h(new G(3.45,1.06,1.92),cntW);base.position.y=.53;base.castShadow=!0;base.receiveShadow=!0;g.add(base);
  const top=new h(new G(3.72,.14,2.24),darkW);top.position.y=1.08;g.add(top);
  [[-1.56,-.82],[1.56,-.82],[-1.56,.82],[1.56,.82]].forEach(([px,pz],i)=>{
    const ph=i<2?2.78:2.4,p=new h(new G(.14,ph,.14),darkW);p.position.set(px,ph/2,pz);p.castShadow=!0;g.add(p);
  });
  const roof=new h(new G(3.98,.1,2.6),awnM);roof.position.set(0,2.68,.06);roof.rotation.x=.22;roof.castShadow=!0;g.add(roof);
  const rSnow=new h(new G(4.02,.1,.94),snowMat);rSnow.position.set(0,2.88,-.62);rSnow.rotation.x=.22;g.add(rSnow);
  const lamp=new h(cacheGeo("pLan",()=>new Q(.13,8,8)),cacheMat("lpBMat",()=>new rt({color:0xffe8a3})));lamp.position.set(0,2.28,.35);g.add(lamp);
  addSpriteGlow(g,0xffd166,0,2.28,.35,2.2,glowTex,.74);
  for(let i=-2;i<=2;i++){
    const b=new h(cacheGeo("sBulb",()=>new Q(.09,6,6)),cacheMat(i%2===0?"sb_16769674":"sb_16739179",()=>new rt({color:i%2===0?0xffe28a:0xff6b6b})));
    b.scale.setScalar(.7);b.position.set(i*.8,2.34,1.26);g.add(b);
  }
  [[-1.08,.2,.42,0xd62828,0xffd166],[-.42,-.1,.36,0x1b7a43,0xffe5ec],[.98,.15,.4,0x274c77,0xffd166]].forEach(([gx,gz,gs,bc2,rc])=>{
    const gf=makeGiftBox(gs,bc2,rc,!1);gf.position.set(gx,1.15,gz);gf.rotation.y=gx*1.2;g.add(gf);
  });
  [.24,.48].forEach((jx,i)=>{
    const mug=new h(cacheGeo("mugG",()=>new K(.09,.08,.2,8)),cacheMat(`mug_${i}`,()=>new v({color:i===0?0xc1121f:0x1b7a43,roughness:.4})));
    mug.position.set(jx,1.25,.42);g.add(mug);
  });
  const w=new h(cacheGeo("lpWr",()=>new gt(.22,.06,6,14)),cacheMat("pineG",()=>new v({color:0x115e34,roughness:.82})));w.position.set(0,2.95,1.25);g.add(w);
  g.position.set(x,0,z);g.rotation.y=rotY;return g;
}
function buildParkBench(x,z,rotY,woodTex){
  const g=new Z();
  const wood=cacheMat("bWood",()=>new v({map:woodTex,color:0x6f4324,roughness:.8}));
  const iron=cacheMat("iron",()=>new v({color:0x192130,metalness:.84,roughness:.28}));
  const snow=cacheMat("snow",()=>new v({color:0xeef5ff,roughness:.52}));
  const uBox=cacheGeo("uBox",()=>new G(1,1,1));
  [-.9,.9].forEach((lx)=>{
    const lF=new h(uBox,iron);lF.scale.set(.1,.52,.1);lF.position.set(lx,.26,.22);g.add(lF);
    const lB=new h(uBox,iron);lB.scale.set(.1,1.02,.1);lB.position.set(lx,.51,-.24);g.add(lB);
    const a=new h(uBox,iron);a.scale.set(.09,.08,.58);a.position.set(lx,.72,0);g.add(a);
  });
  [.14,-.02,-.18].forEach((sz)=>{const pl=new h(uBox,wood);pl.scale.set(2.15,.08,.13);pl.position.set(0,.52,sz);pl.castShadow=!0;g.add(pl)});
  [.78,.96].forEach((by)=>{const bk=new h(uBox,wood);bk.scale.set(2.15,.14,.07);bk.position.set(0,by,-.25);g.add(bk)});
  const ts=new h(uBox,snow);ts.scale.set(1.9,.06,.12);ts.position.set(0,1.05,-.24);g.add(ts);
  g.position.set(x,0,z);g.rotation.y=rotY;return g;
}
function buildCandyCane(x,z,rotY,candyTex,scale=1){
  const g=new Z();
  const geo=cacheGeo("caneG",()=>{
    const pts=[new it(0,0,0),new it(0,1.92,0),new it(.18,2.4,0),new it(.56,2.52,0),new it(.84,2.3,0),new it(.86,1.95,0)];
    return new Pt(new vt(pts),26,.145,10,!1);
  });
  const mat=cacheMat("caneM",()=>new v({map:candyTex,roughness:.24,metalness:.1}));
  const mesh=new h(geo,mat);mesh.castShadow=!0;g.add(mesh);
  g.position.set(x,0,z);g.rotation.y=rotY;g.scale.setScalar(scale);return g;
}
function buildEntranceArch(x,z,plaqueTex,glowTex){
  const g=new Z();
  const greenMat=cacheMat("pineG",()=>new v({color:0x115e34,roughness:.82}));
  const goldMat=cacheMat("gold",()=>new v({color:0xffd166,emissive:0xaa6f00,emissiveIntensity:.32,metalness:.92,roughness:.18}));
  const woodMat=cacheMat("archW",()=>new v({color:0x4a2e19,roughness:.88}));
  [-3.0,3.0].forEach((px)=>{
    const post=new h(new K(.18,.22,4.4,10),woodMat);post.position.set(px,2.2,0);post.castShadow=!0;g.add(post);
    const wrap=new h(new K(.3,.32,3.9,10),greenMat);wrap.position.set(px,2.05,0);g.add(wrap);
    const finial=new h(new Q(.2,9,9),goldMat);finial.position.set(px,4.55,0);g.add(finial);
  });
  const arch=new h(new gt(3.0,.35,9,32,Math.PI),greenMat);arch.position.set(0,4.1,0);g.add(arch);
  const bGeo=cacheGeo("sBulb",()=>new Q(.09,6,6));
  for(let i=0;i<=12;i++){
    const a=(i/12)*Math.PI,bx=Math.cos(a)*3.06,by=4.1+Math.sin(a)*3.06;
    const col=i%2===0?0xffe49e:0xff6b6b;
    const b=new h(bGeo,cacheMat(`sb_${col}`,()=>new rt({color:col})));b.position.set(bx,by,.36);g.add(b);
    if(i%3===0)addSpriteGlow(g,0xffd166,bx,by,.38,1.5,glowTex,.58);
  }
  const plaque=new h(new bt(2.55,.74),new rt({map:plaqueTex,transparent:!0}));
  plaque.position.set(0,5.8,.38);g.add(plaque);
  const bow=makeBow(0xd62828);bow.position.set(0,7.2,.36);bow.scale.setScalar(2.7);g.add(bow);
  g.position.set(x,0,z);return g;
}
function buildFenceRing(radius,woodTex,glowTex){
  const g=new Z();
  const postMat=cacheMat("fPostM",()=>new v({map:woodTex,color:0x5a381f,roughness:.88}));
  const snowMat=cacheMat("snow",()=>new v({color:0xeef5ff,roughness:.52}));
  const postG=cacheGeo("fPostG",()=>new K(.11,.13,1.15,7));
  const capG=cacheGeo("fCapG",()=>new Q(.13,7,6));
  const railG=cacheGeo("uBox",()=>new G(1,1,1));
  const bGeo=cacheGeo("sBulb",()=>new Q(.09,6,6));
  const count=28;
  for(let i=0;i<count;i++){
    const a1=(i/count)*Math.PI*2,a2=((i+1)/count)*Math.PI*2;
    const x1=Math.cos(a1)*radius,z1=Math.sin(a1)*radius,x2=Math.cos(a2)*radius,z2=Math.sin(a2)*radius;
    const isFront=(z1>radius*.85&&Math.abs(x1)<3.6)||Math.abs(Math.sin(a1)-1)<.08;
    const isBack=z1<-radius*.82&&Math.abs(x1)<4.6;
    if(isFront||isBack)continue;
    const post=new h(postG,postMat);post.position.set(x1,.575,z1);g.add(post);
    const cap=new h(capG,snowMat);cap.scale.set(1.12,.55,1.12);cap.position.set(x1,1.18,z1);g.add(cap);
    const mx=(x1+x2)/2,mz=(z1+z2)/2,len=Math.hypot(x2-x1,z2-z1),ang=Math.atan2(x2-x1,z2-z1);
    if(!(Math.abs(mx)<4.4&&(mz>radius*.82||mz<-radius*.82))){
      [.45,.9].forEach((ry)=>{
        const r=new h(railG,postMat);r.scale.set(.08,.1,len);r.position.set(mx,ry,mz);r.rotation.y=ang;g.add(r);
      });
      const col=i%2===0?0xffe49e:0xff857a;
      const b=new h(bGeo,cacheMat(`sb_${col}`,()=>new rt({color:col})));b.scale.setScalar(.86);b.position.set(mx,.88,mz);g.add(b);
      if(i%2===0)addSpriteGlow(g,0xffd166,mx,.88,mz,1.15,glowTex,.45);
    }
  }
  return g;
}
function buildMountains(){
  const g=new Z();
  function ridge(a,seed){
    const n1=Math.abs(Math.sin(a*4+seed)),n2=Math.abs(Math.sin(a*9-seed*1.7))*.48,n3=Math.abs(Math.cos(a*17+seed*2.3))*.24;
    const n4=Math.sin(a*31-seed*.9)*.1;
    const sh=Math.pow(Math.max(0,1-(n1*.56+n2*.42+n3*.28)),1.55);
    return Math.max(.08,Math.min(1,sh+n4*.5+.14));
  }
  function range(ir2,or2,maxH,segA,segR,seed,sLine){
    const pos=[],cols=[],idx=[];
    const rLow=new Rt(0x0f1a2d),rMid=new Rt(0x243654),snowC=new Rt(0xdce8fa),tmp=new Rt();
    for(let ir=0;ir<=segR;ir++){
      const vf=ir/segR,rad=ir2+(or2-ir2)*vf,prof=Math.sin(vf*Math.PI);
      for(let ia=0;ia<=segA;ia++){
        const a=(ia/segA)*Math.PI*2,rn=ridge(a,seed);
        const mc=(Math.sin(a*23+ir*1.9+seed)*.08+Math.cos(a*37-ir*2.6)*.05)*prof;
        const hv=Math.max(-1.2,maxH*rn*Math.pow(prof,.88)+maxH*mc-.8);
        pos.push(Math.cos(a)*rad,hv,Math.sin(a)*rad);
        const hn=Math.max(0,Math.min(1,(hv+.6)/(maxH*.86)));
        const sp=Math.max(0,Math.min(1,(hn-sLine+Math.sin(a*14+seed)*.08+mc*.6)/.2));
        if(sp>.01)tmp.copy(rMid).lerp(snowC,sp*sp*(3-2*sp));
        else tmp.copy(rLow).lerp(rMid,Math.min(1,hn/Math.max(.1,sLine)));
        cols.push(tmp.r,tmp.g,tmp.b);
      }
    }
    const stride=segA+1;
    for(let ir=0;ir<segR;ir++)for(let ia=0;ia<segA;ia++){
      const p0=ir*stride+ia,p1=p0+1,p2=(ir+1)*stride+ia,p3=p2+1;
      idx.push(p0,p2,p1,p1,p2,p3);
    }
    const geo=new Nt();geo.setAttribute("position",new ge(pos,3));geo.setAttribute("color",new ge(cols,3));geo.setIndex(idx);geo.computeVertexNormals();
    const mesh=new h(geo,new v({vertexColors:!0,roughness:.9,metalness:.05,side:Lt}));mesh.receiveShadow=!0;return mesh;
  }
  g.add(range(42,62,17,112,10,1.2,.54));
  g.add(range(54,82,34,128,12,3.7,.4));
  return g;
}
function buildClouds(){
  const c=makeCanvas(256,128),ctx=c.getContext("2d");
  [[64,72,42,.44],[108,56,52,.56],[156,60,48,.52],[194,76,38,.4],[128,78,58,.38]].forEach(([px,py,pr,op])=>{
    const gr=ctx.createRadialGradient(px,py,2,px,py,pr);
    gr.addColorStop(0,`rgba(218,232,255,${op})`);gr.addColorStop(.55,`rgba(155,182,226,${op*.45})`);gr.addColorStop(1,"rgba(100,130,180,0)");
    ctx.fillStyle=gr;ctx.beginPath();ctx.arc(px,py,pr,0,Math.PI*2);ctx.fill();
  });
  const tex=new ot(c);tex.colorSpace=st;
  const g=new Z(),clouds=[];
  for(let i=0;i<14;i++){
    const ang=(i/14)*Math.PI*2+(i%3)*.14,rad=45+(i%4)*8,y=15+(i%5)*2.4;
    const sp=new ct(new lt({map:tex,transparent:!0,opacity:.5+(i%3)*.1,depthWrite:!1,fog:!1}));
    const w=20+(i%4)*6;sp.scale.set(w,w*.4,1);sp.position.set(Math.cos(ang)*rad,y,Math.sin(ang)*rad);
    sp.userData={ang,rad,y,speed:.008+(i%4)*.003};g.add(sp);clouds.push(sp);
  }
  return{group:g,clouds};
}
function buildAurora(){
  const c=makeCanvas(512,128),ctx=c.getContext("2d");
  const g=ctx.createLinearGradient(0,0,0,128);
  g.addColorStop(0,"rgba(0,0,0,0)");g.addColorStop(.26,"rgba(120,100,255,.22)");
  g.addColorStop(.55,"rgba(56,238,192,.48)");g.addColorStop(.82,"rgba(34,197,232,.28)");g.addColorStop(1,"rgba(0,0,0,0)");
  ctx.fillStyle=g;ctx.fillRect(0,0,512,128);
  for(let i=0;i<56;i++){
    const x=i*9.2,vg=ctx.createLinearGradient(x,0,x,128);
    vg.addColorStop(0,"rgba(255,255,255,0)");
    vg.addColorStop(.5,i%3===0?"rgba(100,255,205,.38)":i%3===1?"rgba(130,175,255,.24)":"rgba(195,125,255,.22)");
    vg.addColorStop(1,"rgba(255,255,255,0)");
    ctx.fillStyle=vg;ctx.fillRect(x,0,3+(i%5),128);
  }
  const tex=new ot(c);tex.colorSpace=st;
  const group=new Z(),ribbons=[];
  [{y:31,z:-54,rad:48,h2:18,span:1.85,off:.0,op:.56},{y:36,z:-60,rad:54,h2:21,span:1.55,off:.5,op:.44}].forEach((cfg,idx)=>{
    const geo=new bt(1,cfg.h2,48,6),pa=geo.attributes.position;
    for(let i=0;i<pa.count;i++){
      const u=pa.getX(i),vy=pa.getY(i),a=(u)*cfg.span+cfg.off;
      const wave=Math.sin(u*8+idx*1.7)*4.2+Math.cos(u*14)*1.8;
      pa.setXYZ(i,Math.sin(a)*(cfg.rad+wave),vy+Math.sin(u*5)*2.4,-Math.cos(a)*(cfg.rad+wave));
    }
    geo.computeVertexNormals();
    const mat=new rt({map:tex,transparent:!0,opacity:cfg.op,blending:dt,depthWrite:!1,side:Lt,fog:!1});
    const m=new h(geo,mat);m.position.y=cfg.y;group.add(m);ribbons.push({mesh:m,baseOp:cfg.op,baseY:cfg.y,idx});
  });
  return{group,ribbons};
}
function buildSkyLanterns(glowTex){
  const g=new Z(),count=14,list=[];
  const bodyG=new K(.32,.24,.64,9);
  const bodyM=new rt({color:0xffb84d,transparent:!0,opacity:.92});
  for(let i=0;i<count;i++){
    const l=new Z();
    l.add(new h(bodyG,bodyM));
    addSpriteGlow(l,0xffa630,0,0,0,2.8,glowTex,.62);
    const ang=(i/count)*Math.PI*2+Math.random()*.4,rad=22+Math.random()*28,y=10+Math.random()*24;
    l.position.set(Math.cos(ang)*rad,y,Math.sin(ang)*rad);
    l.userData={ang,rad,y,speed:.55+Math.random()*.55,phase:Math.random()*Math.PI*2};
    g.add(l);list.push(l);
  }
  return{group:g,list};
}
function buildShootingStars(){
  const g=new Z(),list=[];
  const geo2=new Pt(new vt([new it(0,0,0),new it(-5.2,-1.6,0)]),8,.09,5,!1);
  for(let i=0;i<2;i++){
    const mat=new rt({color:0xfff6d0,transparent:!0,opacity:0,blending:dt,depthWrite:!1,fog:!1});
    const m=new h(geo2,mat);
    g.add(m);
    list.push({mesh:m,phase:i*5.5+2.0});
  }
  return{group:g,list};
}
function buildCampfire(x,z,glowTex){
  const g=new Z();
  const sMat=cacheMat("cfStone",()=>new v({color:0x525b68,roughness:.92}));
  const lMat=cacheMat("cfLog",()=>new v({color:0x4b2c18,roughness:.88}));
  const stG=cacheGeo("cfSG",()=>new Q(.22,7,6));
  const lgG=cacheGeo("cfLG",()=>new K(.09,.1,1.1,7));
  for(let i=0;i<8;i++){
    const a=(i/8)*Math.PI*2,s=new h(stG,sMat);
    s.scale.set(1.2,.72,1);s.position.set(Math.cos(a)*.62,.14,Math.sin(a)*.62);g.add(s);
  }
  [0,1.05,2.1].forEach((ry)=>{const lg=new h(lgG,lMat);lg.rotation.z=Math.PI/2;lg.rotation.y=ry;lg.position.y=.18;g.add(lg)});
  const flame=new h(new ht(.28,.82,7),new rt({color:0xff7b1c}));flame.position.y=.46;g.add(flame);
  const core=new h(new ht(.16,.52,7),new rt({color:0xffe484}));core.position.y=.4;g.add(core);
  const halo=addSpriteGlow(g,0xff9630,0,.68,0,3.4,glowTex,.85);
  const eCount=12,ePos=new Float32Array(eCount*3),ePh=new Float32Array(eCount);
  for(let i=0;i<eCount;i++){ePh[i]=Math.random()}
  const eGeo=new Nt();eGeo.setAttribute("position",new Ht(ePos,3));
  g.add(new Gt(eGeo,new kt({size:.22,map:glowTex,color:0xffb84d,transparent:!0,opacity:.9,blending:dt,depthWrite:!1})));
  g.position.set(x,0,z);
  return{group:g,flame,core,halo,ePos,eGeo,ePh};
}
function buildWoodpile(x,z,rotY,woodTex){
  const g=new Z();
  const logMat=cacheMat("wpLog",()=>new v({map:woodTex,color:0x764724,roughness:.88}));
  const snowMat=cacheMat("snow",()=>new v({color:0xeef5ff,roughness:.52}));
  const logG=cacheGeo("wpLG",()=>new K(.12,.12,1.1,7));
  [4,3,2].forEach((cnt,r)=>{
    for(let i=0;i<cnt;i++){
      const lg=new h(logG,logMat);lg.rotation.x=Math.PI/2;lg.position.set((i-(cnt-1)/2)*.25,.12+r*.21,0);lg.castShadow=!0;g.add(lg);
    }
  });
  const snow=new h(cacheGeo("uBox",()=>new G(1,1,1)),snowMat);snow.scale.set(1.05,.08,1.0);snow.position.set(0,.68,0);g.add(snow);
  g.position.set(x,0,z);g.rotation.y=rotY;return g;
}
function buildBoulders(){
  const g=new Z();
  const sM=cacheMat("bRock",()=>new v({color:0x445060,roughness:.92}));
  const sn=cacheMat("snow",()=>new v({color:0xeef5ff,roughness:.52}));
  const rG=cacheGeo("bRockG",()=>new Q(1,7,6));
  [[-20,-4,1.1],[20,-3.5,1.05],[-16,-21,1.4],[16,-21,1.35],[-25,6,1.25],[25,6,1.2],[-18,22,1.15],[18,22,1.15],[-12,-16,.9],[12,-16,.95]].forEach(([x,z,s],i)=>{
    const r=new h(rG,sM);r.scale.set(s*1.3,s*.72,s);r.position.set(x,s*.3,z);r.rotation.y=i*1.1;g.add(r);
    const c=new h(rG,sn);c.scale.set(s*.92,s*.32,s*.7);c.position.set(x,s*.68,z);g.add(c);
  });
  return g;
}
function buildSnowMounds(){
  const g=new Z();
  const mat=cacheMat("moundM",()=>new v({color:0xdee8f8,roughness:.88}));
  const geo=cacheGeo("moundG",()=>new Q(1,14,10));
  [[-32,-26,8.5,2.7,7],[32,-26,9.5,3.0,7],[-35,8,7.5,2.2,6.5],[35,8,8,2.4,7],[-34,-8,6.5,2.0,6],[34,-8,6.5,2.0,6],[-28,28,8,2.0,6.5],[28,28,8,2.0,6.5]].forEach(([x,z,sx,sy,sz])=>{
    const m=new h(geo,mat);m.scale.set(sx,sy,sz);m.position.set(x,-sy*.35,z);m.receiveShadow=!0;g.add(m);
  });
  return g;
}
function buildSnowman(x,z,rotY,scarfColor=0xd62828,scale=1){
  const g=new Z();
  const snow=cacheMat("smSnow",()=>new v({color:0xf4f8ff,roughness:.62}));
  const coal=cacheMat("smCoal",()=>new v({color:0x111827,roughness:.45}));
  const scarf=cacheMat(`smSc_${scarfColor}`,()=>new v({color:scarfColor,roughness:.76}));
  const wood=cacheMat("smWood",()=>new v({color:0x4a2f18,roughness:.9}));
  const sG=cacheGeo("smBall",()=>new Q(1,14,12));
  [[.66,.58],[.47,1.4],[.34,2.04]].forEach(([r,y])=>{const b=new h(sG,snow);b.scale.setScalar(r);b.position.y=y;b.castShadow=!0;g.add(b)});
  [-.1,.1].forEach((ex)=>{
    const e=new h(sG,coal);e.scale.setScalar(.042);e.position.set(ex,2.12,.295);g.add(e);
    const ch=new h(sG,cacheMat("smChk",()=>new v({color:0xf4a5a5,roughness:.7})));ch.scale.setScalar(.048);ch.position.set(ex*1.65,2.02,.28);g.add(ch);
  });
  [-.1,-.05,0,.05,.1].forEach((mx)=>{const d2=new h(sG,coal);d2.scale.setScalar(.022);d2.position.set(mx,1.94+Math.abs(mx)*.22,.32);g.add(d2)});
  const nose=new h(cacheGeo("smNose",()=>new ht(.062,.34,8)),cacheMat("smNoseM",()=>new v({color:0xf77f00,roughness:.5})));
  nose.rotation.x=Math.PI/2;nose.position.set(0,2.03,.4);g.add(nose);
  [1.56,1.35,1.14].forEach((by)=>{const bt2=new h(sG,coal);bt2.scale.setScalar(.048);bt2.position.set(0,by,.44);g.add(bt2)});
  const sc=new h(cacheGeo("smScG",()=>new gt(.32,.09,7,16)),scarf);sc.rotation.x=Math.PI/2;sc.position.y=1.74;g.add(sc);
  const tl=new h(new G(.14,.56,.07),scarf);tl.position.set(.22,1.48,.32);tl.rotation.z=-.25;g.add(tl);
  const brim=new h(cacheGeo("smBr",()=>new K(.44,.44,.06,16)),coal);brim.position.y=2.3;g.add(brim);
  const crown=new h(cacheGeo("smCr",()=>new K(.25,.27,.46,16)),coal);crown.position.y=2.55;g.add(crown);
  const band=new h(cacheGeo("smBd",()=>new K(.278,.278,.09,16)),scarf);band.position.y=2.38;g.add(band);
  [-1,1].forEach((s)=>{
    const arm=new h(cacheGeo("smArm",()=>new K(.025,.04,.88,5)),wood);arm.position.set(s*.66,1.52,0);arm.rotation.z=s*-.95;g.add(arm);
  });
  g.position.set(x,0,z);g.rotation.y=rotY;g.scale.setScalar(scale);return g;
}
function createCoverPhotoTexture(imageUrl){
  const size=288,c=makeCanvas(size,size),ctx=c.getContext("2d");
  ctx.fillStyle="#162440";ctx.fillRect(0,0,size,size);
  const tex=new ot(c);tex.colorSpace=st;tex.anisotropy=4;
  const img=new Image();img.crossOrigin="anonymous";img.decoding="async";
  img.onload=()=>{
    const iw=img.naturalWidth||img.width,ih=img.naturalHeight||img.height;
    if(iw>0&&ih>0){
      const side=Math.min(iw,ih);
      ctx.clearRect(0,0,size,size);
      ctx.drawImage(img,(iw-side)/2,(ih-side)/2,side,side,0,0,size,size);
      ctx.strokeStyle="rgba(255,209,102,.22)";ctx.lineWidth=4;ctx.strokeRect(2,2,size-4,size-4);
      tex.needsUpdate=!0;
    }
  };
  img.src=imageUrl;return tex;
}
function buildScene(scene){
  scene.fog=new pe(0x07122a,.0112);
  scene.add(makeSkyDome());
  const glowTex=makeGlowTex();
  const snowFlakeTex=makeGlowTex("rgba(255,255,255,1)","rgba(220,238,255,.52)");
  const smokeTex=makeSmokeTex();
  const needleTex=makeNeedleTex();
  const stoneTex=makeStoneTex("#72839e","#2e384b",2,2);
  const roofTex=makeRoofTex("#1c2f58",.46,!0);
  const cabRoofTex=makeRoofTex("#d8d8d8",.52,!0);
  const logTex=makeLogWallTex("#7d4d27");
  const woodTex=makeWoodTex("#643e21");
  const windowTex=makeWindowTex();
  const stainedTex=makeStainedGlassTex();
  const clockTex=makeClockTex();
  const plaqueTex=makePlaqueTex();
  const plazaTex=makePlazaTex();
  const snowTex=makeSnowTex();
  const candyTex=makeCandyTex();
  const moonTex=makeMoonTex();

  scene.add(new we(0x9ec2ff,0x1d2945,.66));
  const moonLight=new me(0xd2e4ff,1.12);
  moonLight.position.set(18,34,22);moonLight.castShadow=!0;
  moonLight.shadow.mapSize.set(1024,1024);
  moonLight.shadow.camera.near=4;moonLight.shadow.camera.far=82;
  moonLight.shadow.camera.left=-30;moonLight.shadow.camera.right=30;
  moonLight.shadow.camera.top=30;moonLight.shadow.camera.bottom=-30;
  moonLight.shadow.bias=-.0005;moonLight.shadow.normalBias=.03;
  scene.add(moonLight);
  const treeWarm=new $t(0xffc864,6.2,30);treeWarm.position.set(0,6.2,1.6);scene.add(treeWarm);
  const castleWarm=new $t(0xffbd63,4.8,36);castleWarm.position.set(0,9.5,-16.5);scene.add(castleWarm);

  const moon=new h(new Q(3.0,22,22),new rt({map:moonTex,fog:!1}));
  moon.position.set(-28,28,-48);scene.add(moon);
  addSpriteGlow(scene,0xfff0c8,-28,28,-48,18,glowTex,.36);
  addSpriteGlow(scene,0xdceaff,-28,28,-48,26,glowTex,.22);

  const ground=new h(new Dt(88,52),new v({map:snowTex,roughness:.92}));
  ground.rotation.x=-Math.PI/2;ground.receiveShadow=!0;scene.add(ground);

  const iceRink=new h(new gt(10.65,1.05,6,64),new v({color:0x8ad6ff,emissive:0x1b4b7a,emissiveIntensity:.22,roughness:.12,metalness:.35,transparent:!0,opacity:.68}));
  iceRink.rotation.x=Math.PI/2;iceRink.scale.z=.12;iceRink.position.y=.018;scene.add(iceRink);

  const plaza=new h(new Dt(9.85,56),new v({map:plazaTex.map,bumpMap:plazaTex.bumpMap,bumpScale:.12,roughness:.78,metalness:.08}));
  plaza.rotation.x=-Math.PI/2;plaza.position.y=.03;plaza.receiveShadow=!0;scene.add(plaza);

  const starPts=[],starCols=[],sPal=[new Rt(0xffffff),new Rt(0xffe9a8),new Rt(0xbbe1ff),new Rt(0xffd2d2)];
  for(let i=0;i<900;i++){
    const a=Math.random()*Math.PI*2,p=Math.random()*Math.PI*.46,r=62+Math.random()*16;
    starPts.push(r*Math.sin(p)*Math.cos(a),r*Math.cos(p)+4,r*Math.sin(p)*Math.sin(a));
    const c=sPal[i%sPal.length];starCols.push(c.r,c.g,c.b);
  }
  const starGeo=new Nt();starGeo.setAttribute("position",new ge(starPts,3));starGeo.setAttribute("color",new ge(starCols,3));
  scene.add(new Gt(starGeo,new kt({vertexColors:!0,size:.42,transparent:!0,opacity:.95,fog:!1})));

  const snowCount=1400,snowPos=new Float32Array(snowCount*3),snowVel=new Float32Array(snowCount),snowDr=new Float32Array(snowCount);
  for(let i=0;i<snowCount;i++){
    snowPos[i*3]=(Math.random()-.5)*66;snowPos[i*3+1]=Math.random()*32;snowPos[i*3+2]=(Math.random()-.5)*66;
    snowVel[i]=1.05+Math.random()*2.3;snowDr[i]=Math.random()*Math.PI*2;
  }
  const snowGeo=new Nt();snowGeo.setAttribute("position",new Ht(snowPos,3));
  scene.add(new Gt(snowGeo,new kt({size:.42,map:snowFlakeTex,transparent:!0,opacity:.9,depthWrite:!1})));

  const magicCount=120,magicPos=new Float32Array(magicCount*3),magicBase=new Float32Array(magicCount*3);
  for(let i=0;i<magicCount;i++){
    const a=Math.random()*Math.PI*2,r=4.2+Math.random()*8.2,y=.8+Math.random()*12.5;
    magicBase[i*3]=a;magicBase[i*3+1]=y;magicBase[i*3+2]=r;
    magicPos[i*3]=Math.cos(a)*r;magicPos[i*3+1]=y;magicPos[i*3+2]=Math.sin(a)*r;
  }
  const magicGeo=new Nt();magicGeo.setAttribute("position",new Ht(magicPos,3));
  scene.add(new Gt(magicGeo,new kt({size:.38,map:glowTex,color:0xffe494,transparent:!0,opacity:.78,blending:dt,depthWrite:!1})));

  const{castle,flags}=buildCathedral(stoneTex,roofTex,woodTex,windowTex,stainedTex,clockTex,glowTex);
  scene.add(castle);

  const smokeList=[];
  const cabCfgs=[
    {tintHex:0xffffff,roofTint:0x8c1d28,x:-15.6,z:-7.5,rotY:.62,scale:1},
    {tintHex:0xebd0b0,roofTint:0x1b4d3e,x:-17.6,z:1.8,rotY:1.05,scale:1.04},
    {tintHex:0xdab590,roofTint:0x22365c,x:-14.6,z:10.0,rotY:1.55,scale:.96},
    {tintHex:0xf2dac0,roofTint:0x6b2c26,x:-21.4,z:-14.5,rotY:.42,scale:.92},
    {tintHex:0xffffff,roofTint:0x1b4d3e,x:15.6,z:-6.8,rotY:-.62,scale:1.02},
    {tintHex:0xecd1b2,roofTint:0x8c1d28,x:17.2,z:2.2,rotY:-1.02,scale:1.04},
    {tintHex:0xd5b088,roofTint:0x22365c,x:14.2,z:10.0,rotY:-1.5,scale:.95},
    {tintHex:0xf4dcc2,roofTint:0x6b2c26,x:21.0,z:-14.2,rotY:-.45,scale:.92},
    {tintHex:0xebd1b0,roofTint:0x8c1d28,x:-13.2,z:18.6,rotY:2.38,scale:.98},
    {tintHex:0xdcb792,roofTint:0x1b4d3e,x:13.2,z:18.6,rotY:-2.38,scale:.98},
    {tintHex:0xf5ddc2,roofTint:0x22365c,x:-23.8,z:14.4,rotY:2.0,scale:.9},
    {tintHex:0xe2be98,roofTint:0x8c1d28,x:23.8,z:14.4,rotY:-2.0,scale:.9}
  ];
  cabCfgs.forEach((cfg)=>{const{group,smokePuffs}=buildLogCabin(cfg,logTex,cabRoofTex,woodTex,windowTex,glowTex,smokeTex);scene.add(group);smokeList.push(...smokePuffs)});

  scene.add(buildSnowMounds());
  scene.add(buildMountains());
  scene.add(buildBoulders());
  const aurora=buildAurora();scene.add(aurora.group);
  const clouds=buildClouds();scene.add(clouds.group);
  const lanterns=buildSkyLanterns(glowTex);scene.add(lanterns.group);
  const meteors=buildShootingStars();scene.add(meteors.group);

  const campfires=[buildCampfire(-7.6,1.4,glowTex),buildCampfire(7.6,1.4,glowTex),buildCampfire(0,7.5,glowTex)];
  campfires.forEach((c)=>scene.add(c.group));

  [[-13.8,-5.2,.6],[13.8,-4.8,-.6],[-15.2,4.2,1.1],[15.0,4.5,-1.1],[-12.6,12.4,1.5],[12.2,12.4,-1.5]].forEach(([wx,wz,wy])=>scene.add(buildWoodpile(wx,wz,wy,woodTex)));
  scene.add(buildFenceRing(12.6,woodTex,glowTex));
  scene.add(buildEntranceArch(0,-13.4,plaqueTex,glowTex));

  const train=buildChristmasTrain(woodTex,glowTex,smokeTex);
  scene.add(train.track);

  [[-12.2,-1.8,1.35,"#c1121f","#f8fafc"],[12.2,-1.8,-1.35,"#1b7a43","#ffd166"],[-11.8,8.4,2.15,"#274c77","#f8fafc"],[11.8,8.4,-2.15,"#b81d24","#ffe5ec"]].forEach(([sx,sz,sr,ca,cb])=>scene.add(buildMarketStall(sx,sz,sr,ca,cb,woodTex,glowTex)));
  [[-6.2,6.2,2.35],[6.2,6.2,-2.35],[-6.5,-6.2,.78],[6.5,-6.2,-.78]].forEach(([bx,bz,br])=>scene.add(buildParkBench(bx,bz,br,woodTex)));
  [[-3.6,12.8,0,1.02],[3.6,12.8,Math.PI,1.02],[-5.8,14.8,.4,.88],[5.8,14.8,Math.PI-.4,.88],[-11.8,-9.8,.8,.85],[11.8,-9.8,Math.PI-.8,.85],[-8.2,2.2,.2,.78],[8.2,2.2,Math.PI-.2,.78]].forEach(([cx,cz,cr,cs])=>scene.add(buildCandyCane(cx,cz,cr,candyTex,cs)));

  const{rig:santaRig,wavingArm,reindeerList}=buildSantaAndReindeer(glowTex);scene.add(santaRig);
  const trailCount=56,trailPos=new Float32Array(trailCount*3),trailGeo=new Nt();
  trailGeo.setAttribute("position",new Ht(trailPos,3));
  scene.add(new Gt(trailGeo,new kt({size:.78,map:glowTex,color:0xffd166,transparent:!0,opacity:.82,blending:dt,depthWrite:!1})));

  [[-8.6,5.4],[8.6,5.4],[-9.4,-4.4],[9.4,-4.4],[-4.8,9.4],[4.8,9.4],[-11.5,-13.5],[11.5,-13.5]].forEach(([lx2,lz2])=>scene.add(buildLamppost(lx2,lz2,glowTex)));
  scene.add(buildSnowman(-5.2,4.4,.58,0xd62828,1.05));
  scene.add(buildSnowman(5.6,4.8,-.55,0x1b7a43,.96));
  scene.add(buildSnowman(-10.2,4.5,.88,0x3b82f6,.88));
  scene.add(buildSnowman(10.0,5.2,-.95,0xe09f3e,.92));
  scene.add(buildSnowman(-.9,8.4,.12,0xd62828,.82));

  scene.add(buildPineForest(needleTex,woodTex,[
    [-22,-13,1.35],[-19.5,-19,1.2],[22,-15,1.3],[-23,8.5,1.15],[22,9,1.32],[-15,-24.5,1.45],[15,-24.5,1.45],
    [-9,-29,1.55],[9,-29,1.55],[0,-34,1.7],[-25,-4,1.25],[25,-4,1.25],[-18,15,1.15],[18,15,1.15],[-21,21,1.45],
    [21,21,1.45],[-27,2,1.5],[27,2,1.5],[-26,-18,1.55],[26,-18,1.55],[-17,26,1.4],[17,26,1.4],[-29,-11,1.35],
    [29,-11,1.35],[-32,-22,1.65],[32,-22,1.65],[-34,4,1.6],[34,4,1.6],[-28,19,1.55],[28,19,1.55],[-12,-36,1.75],[12,-36,1.75]
  ],glowTex));

  const treePivot=new Z();scene.add(treePivot);
  const{treeGroup,starGroup,updateFairyLights}=buildChristmasTree(needleTex,woodTex,glowTex);
  treePivot.add(treeGroup);
  const polaroidGroup=new Z();treePivot.add(polaroidGroup);

  const fallingGifts=[],fgCols=[[0xd62828,0xffd166],[0x1b7a43,0xffe5ec],[0x274c77,0xffd166],[0x9b5de5,0xf8f9fa],[0xf77f00,0xffffff],[0xe63946,0x2ec4b6]];
  for(let i=0;i<22;i++){
    const[bc2,rc]=fgCols[i%fgCols.length],sz=.38+(i%4)*.09;
    const box=makeGiftBox(sz,bc2,rc,!1);
    const angle=(i/22)*Math.PI*2+Math.random()*.35,radius=8.8+Math.random()*6.6,y=Math.random()*16+2.5;
    box.position.set(Math.cos(angle)*radius,y,Math.sin(angle)*radius);
    box.userData={angle,radius,speedY:.85+Math.random()*.95,rx:(Math.random()-.5)*1.4,ry:(Math.random()-.5)*1.6,rz:(Math.random()-.5)*1.2,ph:Math.random()*Math.PI*2};
    scene.add(box);fallingGifts.push(box);
  }

  let clickableMeshes=[];
  function syncPolaroids(photos){
    while(polaroidGroup.children.length>0)polaroidGroup.remove(polaroidGroup.children[0]);
    clickableMeshes=[];
    const total=photos.length;
    const frameMat=cacheMat("pFrameM",()=>new v({color:0xfffdf8,roughness:.3}));
    const trimMat=cacheMat("gold",()=>new v({color:0xffd166,emissive:0xaa6f00,emissiveIntensity:.32,metalness:.92,roughness:.18}));
    const frameGeo=cacheGeo("pFrameG",()=>new G(1.02,1.2,.054));
    const hookGeo=cacheGeo("pHookG",()=>new K(.038,.038,.18,7));
    const imgGeo=cacheGeo("pImgG",()=>new bt(.88,.88));
    const hitGeo=cacheGeo("pHitG",()=>new bt(1.16,1.32));
    const hitMat=cacheMat("pHitM",()=>new rt({transparent:!0,opacity:0,depthWrite:!1}));
    photos.forEach((photo,idx)=>{
      const t=(idx+.6)/(total+.8),y=2.0+t*7.8,rad=(1-t*.84)*4.12+.72,ang=idx*2.39996;
      const holder=new Z();holder.position.set(Math.cos(ang)*rad,y,Math.sin(ang)*rad);
      holder.lookAt(Math.cos(ang)*(rad+5),y+.22,Math.sin(ang)*(rad+5));
      holder.rotateZ((idx%2===0?1:-1)*.04);
      const fr=new h(frameGeo,frameMat);fr.castShadow=!0;holder.add(fr);
      const hk=new h(hookGeo,trimMat);hk.position.set(0,.63,0);holder.add(hk);
      const pic=new h(imgGeo,new rt({map:createCoverPhotoTexture(photo.imageUrl)}));
      pic.position.set(0,.07,.034);pic.userData={slotIndex:idx};holder.add(pic);
      const hit=new h(hitGeo,hitMat);hit.position.z=.042;hit.userData={slotIndex:idx};holder.add(hit);
      polaroidGroup.add(holder);clickableMeshes.push(hit);
    });
  }

  function animate(time,delta=.016){
    const dt2=Math.min(delta,.05);
    treePivot.rotation.y=time*.095+Math.sin(time*.24)*.16;
    for(let i=0;i<snowCount;i++){
      const o=i*3;
      let y=snowPos[o+1]-snowVel[i]*dt2;
      let x=snowPos[o]+Math.sin(time*.8+snowDr[i])*.42*dt2;
      if(y<0){y=32;x=(Math.random()-.5)*66}
      snowPos[o]=x;snowPos[o+1]=y;
    }
    snowGeo.attributes.position.needsUpdate=!0;
    for(let i=0;i<magicCount;i++){
      const o=i*3,a=magicBase[o]+time*.14,r=magicBase[o+2];
      magicPos[o]=Math.cos(a)*r;
      magicPos[o+1]=magicBase[o+1]+Math.sin(time*1.3+i)*.55;
      magicPos[o+2]=Math.sin(a)*r;
    }
    magicGeo.attributes.position.needsUpdate=!0;
    for(let i=0;i<fallingGifts.length;i++){
      const bx=fallingGifts[i],u=bx.userData;
      bx.position.y-=u.speedY*dt2;
      const a=u.angle+time*.075;
      bx.position.x=Math.cos(a)*(u.radius+Math.sin(time+u.ph)*.38);
      bx.position.z=Math.sin(a)*(u.radius+Math.cos(time+u.ph)*.38);
      bx.rotation.x+=u.rx*dt2;bx.rotation.y+=u.ry*dt2;bx.rotation.z+=u.rz*dt2;
      if(bx.position.y<-.5)bx.position.y=17.5+Math.random()*4;
    }
    starGroup.rotation.y=time*.85;
    updateFairyLights(time);
    train.updateTrain(time);
    for(let i=0;i<aurora.ribbons.length;i++){
      const r=aurora.ribbons[i];
      r.mesh.rotation.y=Math.sin(time*.09+r.idx)*.12;
      r.mesh.position.y=r.baseY+Math.sin(time*.22+r.idx)*.8;
      r.mesh.material.opacity=r.baseOp+Math.sin(time*.42+r.idx*1.5)*.08;
    }
    for(let i=0;i<clouds.clouds.length;i++){
      const cl=clouds.clouds[i],u=cl.userData,a=u.ang+time*u.speed;
      cl.position.set(Math.cos(a)*u.rad,u.y+Math.sin(time*.2+u.ang)*.45,Math.sin(a)*u.rad);
    }
    for(let i=0;i<lanterns.list.length;i++){
      const l=lanterns.list[i],u=l.userData,y=(u.y+time*u.speed)%34+8,a=u.ang+time*.04;
      l.position.set(Math.cos(a)*u.rad+Math.sin(time*.6+u.phase)*1.1,y,Math.sin(a)*u.rad);
    }
    for(let i=0;i<meteors.list.length;i++){
      const mt2=meteors.list[i],cyc=(time+mt2.phase)%9.5;
      if(cyc<1.2){
        const k=cyc/1.2;
        mt2.mesh.position.set(28-k*58,38-k*14,-46-i*6);
        mt2.mesh.material.opacity=Math.sin(k*Math.PI)*.9;
      }else mt2.mesh.material.opacity=0;
    }
    for(let i=0;i<campfires.length;i++){
      const cf=campfires[i],fl=.88+Math.sin(time*11+i*2.1)*.14+Math.cos(time*17+i)*.08;
      cf.flame.scale.set(1,fl,1);cf.core.scale.set(1,fl*.95,1);
      cf.halo.scale.set(3.1+fl*.5,3.1+fl*.5,1);cf.halo.material.opacity=.74+Math.sin(time*9+i)*.1;
      const ep=cf.ePos;
      for(let j=0;j<cf.ePh.length;j++){
        const age=(cf.ePh[j]+time*.65)%1,o=j*3;
        ep[o]=Math.sin(age*8+j)*.26;ep[o+1]=.4+age*2.2;ep[o+2]=Math.cos(age*7+j)*.26;
      }
      cf.eGeo.attributes.position.needsUpdate=!0;
    }
    for(let i=0;i<flags.length;i++)flags[i].rotation.y=Math.sin(time*3.4+flags[i].userData.phase)*.26;
    for(let i=0;i<smokeList.length;i++){
      const p=smokeList[i],u=p.userData,age=(u.age+time*.15)%1;
      p.position.set(u.ox+u.dx*age*4.2+Math.sin(time*1.3+age*6)*.22,6.95+age*4.8,u.oz+u.dz*age*3);
      const sc=.62+age*2.2;p.scale.set(sc,sc,1);p.material.opacity=Math.sin(age*Math.PI)*.5;
    }
    const pT=time*.17;
    const fx=Math.sin(pT)*17.2,fz=Math.sin(pT*2)*8.6-5.2,fy=11.6+Math.sin(time*.95)*1.15+Math.cos(pT)*.75;
    const dx=Math.cos(pT)*17.2,dz=Math.cos(pT*2)*17.2;
    santaRig.position.set(fx,fy,fz);
    santaRig.rotation.y=Math.atan2(-dz,dx);
    santaRig.rotation.z=Math.sin(time*1.1)*.085;
    wavingArm.rotation.z=Math.sin(time*4.2)*.38;
    for(let i=0;i<reindeerList.length;i++){
      const rd=reindeerList[i];
      rd.position.y=(i===2?-.08:-.32)+Math.sin(time*5.6+i*1.1)*.18;
      rd.rotation.z=Math.cos(time*5.6+i*1.1)*.08;
      const legs=rd.userData.legs;
      for(let li=0;li<legs.length;li++)legs[li].rotation.z=Math.sin(time*10+i*1.3+(li<2?0:Math.PI))*.52;
    }
    for(let i=0;i<trailCount;i++){
      const lag=(i+1)*.045,lt2=pT-lag,o=i*3;
      trailPos[o]=Math.sin(lt2)*17.2+Math.sin(time*3+i)*.42;
      trailPos[o+1]=11.6+Math.sin((time-lag*6)*.95)*1.15+Math.cos(lt2)*.75+Math.cos(i*2.1)*.32;
      trailPos[o+2]=Math.sin(lt2*2)*8.6-5.2;
    }
    trailGeo.attributes.position.needsUpdate=!0;
  }
  return{syncPolaroids,animate,getClickableMeshes:()=>clickableMeshes};
}
function TreeCanvas({photos,onSelectPhoto}){
  const mountRef=W.useRef(null),apiRef=W.useRef(null),cbRef=W.useRef(onSelectPhoto);
  W.useEffect(()=>{cbRef.current=onSelectPhoto},[onSelectPhoto]);
  W.useEffect(()=>{
    const el=mountRef.current;if(!el)return;
    const scene=new xe(),w0=Math.max(1,el.clientWidth),h0=Math.max(1,el.clientHeight),asp0=Math.max(.45,w0/h0);
    const camera=new Me(asp0<.85?56:asp0<1.2?50:46,asp0,.1,195);
    camera.position.set(asp0<.85?4.2:6.2,asp0<.85?8.4:7.8,asp0<.85?27.5:asp0<1.2?24.2:22.4);
    const renderer=new Se({antialias:!0,powerPreference:"high-performance",stencil:!1});
    renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75));
    renderer.setSize(w0,h0);renderer.outputColorSpace=st;
    renderer.shadowMap.enabled=!0;renderer.shadowMap.type=Ce;renderer.shadowMap.autoUpdate=!1;
    renderer.toneMapping=Pe;renderer.toneMappingExposure=1.08;
    el.appendChild(renderer.domElement);
    const pmrem=new ve(renderer),envRT=pmrem.fromScene(new Ee(),.04);
    scene.environment=envRT.texture;scene.environmentIntensity=.42;
    const controls=new Te(camera,renderer.domElement);
    controls.enableDamping=!0;controls.dampingFactor=.08;
    controls.rotateSpeed=.85;controls.zoomSpeed=.92;controls.panSpeed=.65;
    controls.enablePan=!1;controls.target.set(0,5.2,0);
    controls.minDistance=6.2;controls.maxDistance=29;controls.maxPolarAngle=Math.PI/2-.06;
    const api=buildScene(scene);apiRef.current=api;api.syncPolaroids(photos);
    renderer.shadowMap.needsUpdate=!0;
    const ray=new je(),mouse=new Re();
    let downPos={x:0,y:0},dragging=!1,lastHover=0,rect=renderer.domElement.getBoundingClientRect();
    const onDown=(e)=>{dragging=!0;downPos={x:e.clientX,y:e.clientY}};
    const onMove=(e)=>{
      if(dragging)return;
      const now=performance.now();if(now-lastHover<90)return;lastHover=now;
      mouse.x=((e.clientX-rect.left)/Math.max(1,rect.width))*2-1;
      mouse.y=-((e.clientY-rect.top)/Math.max(1,rect.height))*2+1;
      ray.setFromCamera(mouse,camera);
      renderer.domElement.style.cursor=ray.intersectObjects(api.getClickableMeshes(),!1).length>0?"pointer":"grab";
    };
    const onUp=(e)=>{
      dragging=!1;
      if(Math.hypot(e.clientX-downPos.x,e.clientY-downPos.y)>6)return;
      mouse.x=((e.clientX-rect.left)/Math.max(1,rect.width))*2-1;
      mouse.y=-((e.clientY-rect.top)/Math.max(1,rect.height))*2+1;
      ray.setFromCamera(mouse,camera);
      const hits=ray.intersectObjects(api.getClickableMeshes(),!1);
      if(hits.length>0){const idx=hits[0].object.userData.slotIndex;if(typeof idx==="number")cbRef.current(idx)}
    };
    const dom=renderer.domElement;
    dom.addEventListener("pointerdown",onDown,{passive:!0});
    dom.addEventListener("pointermove",onMove,{passive:!0});
    dom.addEventListener("pointerup",onUp,{passive:!0});
    const onResize=()=>{
      if(!el)return;
      const w=Math.max(1,el.clientWidth),h2=Math.max(1,el.clientHeight),asp=w/h2;
      camera.fov=asp<.85?56:asp<1.2?50:46;camera.aspect=asp;camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75));
      renderer.setSize(w,h2);rect=dom.getBoundingClientRect();
    };
    window.addEventListener("resize",onResize);
    const clock=new Ae();let raf=0;
    const tick=()=>{
      raf=requestAnimationFrame(tick);
      if(document.hidden)return;
      const dt2=clock.getDelta();
      api.animate(clock.elapsedTime,dt2);
      controls.update();
      renderer.render(scene,camera);
    };
    tick();
    return()=>{
      cancelAnimationFrame(raf);window.removeEventListener("resize",onResize);
      dom.removeEventListener("pointerdown",onDown);dom.removeEventListener("pointermove",onMove);dom.removeEventListener("pointerup",onUp);
      controls.dispose();envRT.dispose();pmrem.dispose();renderer.dispose();
      if(dom.parentNode===el)el.removeChild(dom);
    };
  },[]);
  W.useEffect(()=>{if(apiRef.current)apiRef.current.syncPolaroids(photos)},[photos]);
  return d.jsx("div",{ref:mountRef,className:"canvas-mount","aria-label":"Cây thông Giáng Sinh 3D tương tác"});
}
const NOTES={C3:130.81,F3:174.61,G3:196,A3:220,C4:261.63,D4:293.66,E4:329.63,F4:349.23,G4:392,A4:440,B4:493.88,C5:523.25,D5:587.33,E5:659.25,F5:698.46,G5:783.99,A5:880,B5:987.77,C6:1046.5};
const JINGLE=[
  ["E5",1,"C3",["C4","E4","G4"],1],["E5",1],["E5",2],["E5",1,"C3",["C4","E4","G4"],1],["E5",1],["E5",2],
  ["E5",1,"C3",["C4","E4","G4"],0],["G5",1],["C5",1.5],["D5",.5],["E5",4,"C3",["C4","E4","G4"],1],
  ["F5",1,"F3",["F4","A4","C5"],1],["F5",1],["F5",1.5],["F5",.5],["F5",1,"C3",["C4","E4","G4"],0],["E5",1],["E5",1],["E5",.5],["E5",.5],
  ["E5",1,"G3",["G4","B4","D5"],1],["D5",1],["D5",1],["E5",1],["D5",2,"G3",["G4","B4","D5"],0],["G5",2],
  ["E5",1,"C3",["C4","E4","G4"],1],["E5",1],["E5",2],["E5",1,"C3",["C4","E4","G4"],1],["E5",1],["E5",2],
  ["E5",1,"C3",["C4","E4","G4"],0],["G5",1],["C5",1.5],["D5",.5],["E5",4,"C3",["C4","E4","G4"],1],
  ["F5",1,"F3",["F4","A4","C5"],1],["F5",1],["F5",1.5],["F5",.5],["F5",1,"C3",["C4","E4","G4"],0],["E5",1],["E5",1],["E5",.5],["E5",.5],
  ["G5",1,"G3",["G4","B4","D5"],1],["G5",1],["F5",1],["D5",1],["C5",4,"C3",["C4","E4","G4"],1],
  ["G4",1,"C3",["C4","E4","G4"],1],["E5",1],["D5",1],["C5",1],["G4",3,"C3",["C4","E4","G4"],0],["G4",.5],["G4",.5],
  ["G4",1,"C3",["C4","E4","G4"],1],["E5",1],["D5",1],["C5",1],["A4",4,"F3",["F4","A4","C5"],0],
  ["A4",1,"F3",["F4","A4","C5"],1],["F5",1],["E5",1],["D5",1],["G5",2,"G3",["G4","B4","D5"],1],["G5",2],
  ["A5",1,"G3",["G4","B4","D5"],1],["G5",1],["F5",1],["D5",1],["E5",4,"C3",["C4","E4","G4"],1],
  ["G4",1,"C3",["C4","E4","G4"],1],["E5",1],["D5",1],["C5",1],["G4",4,"C3",["C4","E4","G4"],0],
  ["G4",1,"C3",["C4","E4","G4"],1],["E5",1],["D5",1],["C5",1],["A4",4,"F3",["F4","A4","C5"],0],
  ["A4",1,"F3",["F4","A4","C5"],1],["F5",1],["E5",1],["D5",1],["G5",1,"G3",["G4","B4","D5"],1],["G5",1],["G5",1],["G5",1],
  ["A5",1,"G3",["G4","B4","D5"],1],["G5",1],["F5",1],["D5",1],["C5",4,"C3",["C4","E4","G4"],1]
];
class JingleBellsPlayer{
  constructor(){this.ctx=null;this.master=null;this.noiseBuf=null;this.isPlaying=!1;this.index=0;this.timer=null;this.tempo=165}
  _ensure(){
    if(!this.ctx){
      const AC=window.AudioContext||window.webkitAudioContext;this.ctx=new AC();
      const comp=this.ctx.createDynamicsCompressor();comp.threshold.value=-10;comp.knee.value=18;comp.ratio.value=6;
      this.master=this.ctx.createGain();this.master.gain.value=1;this.master.connect(comp);comp.connect(this.ctx.destination);
      const len=Math.floor(this.ctx.sampleRate*.14);this.noiseBuf=this.ctx.createBuffer(1,len,this.ctx.sampleRate);
      const d2=this.noiseBuf.getChannelData(0);for(let i=0;i<len;i++)d2[i]=(Math.random()*2-1)*Math.exp(-i/(len*.25));
    }
    if(this.ctx.state==="suspended")this.ctx.resume();
  }
  _celesta(freq,dur){
    if(!this.ctx||!freq)return;
    const now=this.ctx.currentTime,g=this.ctx.createGain(),end=now+Math.max(.4,dur*1.2);
    g.gain.setValueAtTime(.001,now);g.gain.exponentialRampToValueAtTime(.55,now+.012);g.gain.exponentialRampToValueAtTime(.001,Math.max(now+.35,now+dur*1.15));
    const o1=this.ctx.createOscillator();o1.type="sine";o1.frequency.setValueAtTime(freq,now);o1.connect(g);
    const o2=this.ctx.createOscillator();o2.type="triangle";o2.frequency.setValueAtTime(freq*2,now);const g2=this.ctx.createGain();g2.gain.value=.2;o2.connect(g2);g2.connect(g);
    const o3=this.ctx.createOscillator();o3.type="sine";o3.frequency.setValueAtTime(freq*3.005,now);const g3=this.ctx.createGain();g3.gain.value=.08;o3.connect(g3);g3.connect(g);
    g.connect(this.master);o1.start(now);o2.start(now);o3.start(now);o1.stop(end);o2.stop(end);o3.stop(end);
  }
  _pad(bf,chord,dur){
    if(!this.ctx)return;
    const now=this.ctx.currentTime,end=now+dur;
    const bg=this.ctx.createGain();bg.gain.setValueAtTime(.001,now);bg.gain.linearRampToValueAtTime(.24,now+.04);bg.gain.exponentialRampToValueAtTime(.001,end);
    const bo=this.ctx.createOscillator();bo.type="sine";bo.frequency.setValueAtTime(bf,now);bo.connect(bg);bg.connect(this.master);bo.start(now);bo.stop(end+.05);
    (chord||[]).forEach((n)=>{
      const f=NOTES[n];if(!f)return;
      const cg=this.ctx.createGain();cg.gain.setValueAtTime(.001,now);cg.gain.linearRampToValueAtTime(.09,now+.06);cg.gain.exponentialRampToValueAtTime(.001,end);
      const co=this.ctx.createOscillator();co.type="triangle";co.frequency.setValueAtTime(f,now);co.connect(cg);cg.connect(this.master);co.start(now);co.stop(end+.05);
    });
  }
  _bell(){
    if(!this.ctx||!this.noiseBuf)return;
    const now=this.ctx.currentTime,src=this.ctx.createBufferSource();src.buffer=this.noiseBuf;
    const fl=this.ctx.createBiquadFilter();fl.type="bandpass";fl.frequency.value=6800;fl.Q.value=2.6;
    const g=this.ctx.createGain();g.gain.setValueAtTime(.11,now);g.gain.exponentialRampToValueAtTime(.001,now+.13);
    src.connect(fl);fl.connect(g);g.connect(this.master);src.start(now);
  }
  _step(){
    if(!this.isPlaying)return;
    const[n,beats,bass,chord,bell]=JINGLE[this.index],bSec=60/this.tempo,dur=beats*bSec;
    this._celesta(NOTES[n],dur);if(bass)this._pad(NOTES[bass],chord,Math.max(bSec*3.2,dur*1.4));if(bell)this._bell();
    this.index=(this.index+1)%JINGLE.length;this.timer=setTimeout(()=>this._step(),dur*1000);
  }
  play(){this._ensure();if(!this.isPlaying){this.isPlaying=!0;this._step()}}
  pause(){this.isPlaying=!1;clearTimeout(this.timer)}
}
const musicPlayer=new JingleBellsPlayer();
function MusicPill(){
  const[playing,setPlaying]=W.useState(!1);
  const toggle=()=>{if(playing){musicPlayer.pause();setPlaying(!1)}else{musicPlayer.play();setPlaying(!0)}};
  return d.jsxs("div",{className:"music-player-pill",children:[
    d.jsx("button",{type:"button",className:`music-play-btn ${playing?"playing":""}`,onClick:toggle,"aria-label":playing?"Tạm dừng Jingle Bells":"Phát Jingle Bells",children:playing?d.jsx(Yt,{size:13}):d.jsx(Xt,{size:13})}),
    d.jsxs("div",{className:"music-meta",children:[d.jsx(Qt,{size:11,color:"#ffd166"}),d.jsx("span",{className:"music-title",children:"Jingle Bells"})]})
  ]});
}
function createFallbackPhotos(n=24){
  const pal=[["#1a3a5c","#0d1f33","Đêm Giáng Sinh lung linh"],["#2b1e4a","#140c29","Quà nhỏ dưới gốc thông"],["#123c2d","#091f17","Ngọt ngào mùa lễ hội"],["#3d1828","#1f0b14","Cây thông rực rỡ sắc màu"]];
  const msg="Chúc bạn một mùa Giáng Sinh an lành, ấm áp bên những người thân yêu nhất!";
  return Array.from({length:n},(_,i)=>{
    const f=pal[i%pal.length],c=makeCanvas(360,360),ctx=c.getContext("2d"),g=ctx.createLinearGradient(0,0,0,360);
    g.addColorStop(0,f[0]);g.addColorStop(1,f[1]);ctx.fillStyle=g;ctx.fillRect(0,0,360,360);
    return{id:`slot-${i+1}`,index:i,caption:`${f[2]} #${i+1}`,message:msg,imageUrl:c.toDataURL("image/png")};
  });
}
function GreetingModal({photos,selectedIndex,greeting,onClose,onNavigate}){
  const[copied,setCopied]=W.useState(!1);
  if(selectedIndex===null)return null;
  const current=photos[selectedIndex];if(!current)return null;
  const bodyMsg=current.message||greeting.message;
  const copyMsg=async()=>{
    try{await navigator.clipboard.writeText(`${greeting.title}\n${greeting.recipient}\n“${bodyMsg}”\n— ${greeting.signature}`);setCopied(!0);setTimeout(()=>setCopied(!1),1800)}catch{}
  };
  const downloadCard=()=>{
    const c=makeCanvas(760,920),ctx=c.getContext("2d");
    ctx.fillStyle="#0d1b33";ctx.fillRect(0,0,760,920);
    ctx.fillStyle="#fffdf8";ctx.beginPath();ctx.roundRect(80,50,600,640,16);ctx.fill();
    const img=new Image();img.crossOrigin="anonymous";
    img.onload=()=>{
      const iw=img.naturalWidth||img.width,ih=img.naturalHeight||img.height,ta=540/510;
      let sx=0,sy=0,sw=iw,sh=ih;
      if(iw/ih>ta){sw=ih*ta;sx=(iw-sw)/2}else{sh=iw/ta;sy=(ih-sh)/2}
      ctx.drawImage(img,sx,sy,sw,sh,110,80,540,510);
      ctx.fillStyle="#1e293b";ctx.font="bold 26px sans-serif";ctx.textAlign="center";ctx.fillText(current.caption||`Ảnh #${selectedIndex+1}`,380,648);
      ctx.fillStyle="#ffd166";ctx.font="bold 28px sans-serif";ctx.fillText(greeting.title,380,745);
      ctx.fillStyle="#e2e8f0";ctx.font="20px sans-serif";ctx.fillText(bodyMsg.slice(0,68),380,795);
      ctx.fillStyle="#94a3b8";ctx.font="italic 18px sans-serif";ctx.fillText(`From: ${greeting.signature}`,380,850);
      const a=document.createElement("a");a.download=`christmas-card-${selectedIndex+1}.png`;a.href=c.toDataURL("image/png");a.click();
    };
    img.src=current.imageUrl;
  };
  return d.jsx("div",{className:"modal-backdrop",onClick:onClose,role:"dialog","aria-modal":"true","aria-label":"Xem ảnh và thiệp Giáng Sinh",children:
    d.jsxs("div",{className:"dual-card-container",onClick:(e)=>e.stopPropagation(),children:[
      d.jsxs("div",{className:"polaroid-showcase",children:[
        d.jsxs("div",{className:"polaroid-frame-lg",children:[
          d.jsx("div",{className:"polaroid-img-wrap",children:d.jsx("img",{src:current.imageUrl,alt:current.caption})}),
          d.jsxs("div",{className:"polaroid-caption-lg",children:[d.jsx("span",{children:current.caption}),d.jsxs("small",{children:[selectedIndex+1," / ",photos.length]})]})
        ]}),
        d.jsxs("div",{className:"polaroid-nav",children:[
          d.jsx("button",{type:"button",className:"nav-circle-btn",onClick:()=>onNavigate((selectedIndex-1+photos.length)%photos.length),"aria-label":"Ảnh trước",children:d.jsx(ee,{size:20})}),
          d.jsx("button",{type:"button",className:"nav-circle-btn",onClick:()=>onNavigate((selectedIndex+1)%photos.length),"aria-label":"Ảnh tiếp theo",children:d.jsx(oe,{size:20})})
        ]})
      ]}),
      d.jsxs("div",{className:"greeting-glass-card",children:[
        d.jsx("button",{type:"button",className:"modal-close-btn",onClick:onClose,"aria-label":"Đóng",children:d.jsx(se,{size:18})}),
        d.jsx("div",{className:"card-thumb-badge",children:d.jsx("img",{src:current.imageUrl,alt:""})}),
        d.jsxs("div",{className:"card-sparkles",children:[d.jsx(Wt,{size:15,className:"text-gold"}),d.jsx("span",{children:"THƯ CHÚC MỪNG GIÁNG SINH"}),d.jsx(Wt,{size:15,className:"text-gold"})]}),
        d.jsx("h2",{className:"card-title-script",children:greeting.title}),
        d.jsx("p",{className:"card-recipient",children:greeting.recipient}),
        d.jsx("div",{className:"card-divider"}),
        d.jsxs("p",{className:"card-body-msg",children:["“",bodyMsg,"”"]}),
        d.jsxs("p",{className:"card-signature",children:["From: ",greeting.signature]}),
        d.jsxs("div",{className:"card-actions-row",children:[
          d.jsxs("button",{type:"button",className:"btn-gold",onClick:downloadCard,children:[d.jsx(ae,{size:15}),"Lưu thiệp"]}),
          d.jsxs("button",{type:"button",className:"btn-glass",onClick:copyMsg,children:[d.jsx(ie,{size:15}),copied?"Đã chép!":"Sao chép"]}),
          d.jsx("button",{type:"button",className:"btn-glass",onClick:onClose,children:"Đóng"})
        ]})
      ]})
    ]})
  });
}
function App(){
  const[photos]=W.useState(()=>Array.isArray(It)&&It.length>0?It:createFallbackPhotos(24));
  const[greeting]=W.useState(Ne);
  const[selectedIndex,setSelectedIndex]=W.useState(null);
  const[showUI,setShowUI]=W.useState(!0);
  return d.jsxs("div",{className:"app-root",children:[
    d.jsx(TreeCanvas,{photos,onSelectPhoto:(idx)=>setSelectedIndex(idx)}),
    d.jsxs("header",{className:"top-header",children:[
      d.jsx("h1",{className:"main-title",children:"Giáng Sinh"}),
      d.jsx("p",{className:"sub-title",children:greeting.subtitle})
    ]}),
    d.jsxs("div",{className:"bottom-ui",children:[
      showUI&&d.jsxs("div",{className:"greeting-banner",children:[
        d.jsx("div",{className:"banner-recipient",children:greeting.recipient}),
        d.jsxs("p",{className:"banner-message",children:["“",greeting.message,"”"]}),
        d.jsxs("div",{className:"banner-signature",children:["— ",greeting.signature]})
      ]}),
      d.jsxs("div",{className:"controls-row",children:[
        d.jsxs("button",{type:"button",className:"toggle-controls-btn",onClick:()=>setShowUI((v2)=>!v2),children:[showUI?d.jsx(re,{size:13}):d.jsx(ce,{size:13}),showUI?"Ẩn điều khiển":"Hiện điều khiển"]}),
        showUI&&d.jsx("span",{className:"hint-pill",children:"Kéo xoay • Cuộn zoom • Chạm ảnh"})
      ]}),
      showUI&&d.jsxs("div",{className:"control-bar",children:[
        d.jsx("div",{className:"control-group",children:d.jsxs("button",{type:"button",className:"ctrl-btn",onClick:()=>setSelectedIndex(0),children:[d.jsx(le,{size:14}),"Lật thiệp"]})}),
        d.jsx(MusicPill,{})
      ]})
    ]}),
    d.jsx(GreetingModal,{photos,selectedIndex,greeting,onClose:()=>setSelectedIndex(null),onNavigate:(idx)=>setSelectedIndex(idx)})
  ]});
}
he.createRoot(document.getElementById("root")).render(d.jsx(App,{}));
