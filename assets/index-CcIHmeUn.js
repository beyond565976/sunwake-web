import{W as Bt}from"./three-webgl-BCxt_tal.js";import{aa as ie,a6 as re,cf as at,al as Gt,b0 as ee,a8 as pe,cg as it,aW as Pe,D as he,ch as Ut,b as je,as as nt,g as ne,C as jt,c2 as Xt,ci as ct,cj as Yt,ck as rt,aS as qt,H as Rt,U as Ot,an as Wt,a7 as lt,cl as Vt,cm as Ht}from"./three-core-Bz_urCIH.js";(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const x of document.querySelectorAll('link[rel="modulepreload"]'))d(x);new MutationObserver(x=>{for(const m of x)if(m.type==="childList")for(const g of m.addedNodes)g.tagName==="LINK"&&g.rel==="modulepreload"&&d(g)}).observe(document,{childList:!0,subtree:!0});function a(x){const m={};return x.integrity&&(m.integrity=x.integrity),x.referrerPolicy&&(m.referrerPolicy=x.referrerPolicy),x.crossOrigin==="use-credentials"?m.credentials="include":x.crossOrigin==="anonymous"?m.credentials="omit":m.credentials="same-origin",m}function d(x){if(x.ep)return;x.ep=!0;const m=a(x);fetch(x.href,m)}})();const Nt="/sunwake-web/assets/dawn-4rENXaUO.png",Kt="/sunwake-web/assets/islands-DpCdrYNk.png",{clamp:Q,lerp:V,smoothstep:Y,damp:q}=at,et=e=>Q(e,0,1),F=e=>({value:e});function ve(e){return()=>(e=Math.imul(1664525,e)+1013904223>>>0,e/4294967296)}const le=`
uniform float time, travel, night, rising, flash, rush, storm, gust, skyWidth, sunHeight, fire, blaze, streak, shield;
uniform vec2 viewport;
uniform vec3 bird;
float sq(float a){return a*a;}
float saturate1(float x){return clamp(x,0.,1.);}
float hash(vec2 p){
  vec3 p3 = fract(vec3(p.xyx)*.1031);
  p3 += dot(p3, p3.yzx+33.33);
  return fract((p3.x+p3.y)*p3.z);
}
float noise(vec2 v){
  vec2 i=floor(v), f=fract(v);
  f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1)), f.x),f.y);
}
vec3 haze(float x){
  float lit = exp(-abs(x)*2.65);
  return mix(mix(vec3(.976,.595,.50),vec3(1.,.888,.55),lit),
             mix(vec3(.34,.455,.635),vec3(.96,.595,.41),lit),night);
}
vec3 inMist(vec3 color, vec3 p){
  vec3 toCam = cameraPosition-p;
  float d=length(toCam);
  float vapor=exp(-max(0., p.y)*.34);
  float mist=1.-exp(-d*(.0039+vapor*.009));
  vec3 fog=haze(toCam.x/d);
  return mix(color*mix(vec3(1),vec3(.51,.65,.9),night),fog,mist);
}
`,Zt=`
varying vec3 vPos;
varying vec2 vUv;
void main(){
  vUv=uv;
  vec4 w=modelMatrix*vec4(position,1.);
  vPos=w.xyz;
  gl_Position=projectionMatrix*viewMatrix*w;
}`;function $(e,o,a,d=Zt,x={}){return new ie(e,new re({uniforms:o,vertexShader:d,fragmentShader:le+a,...x}))}function N(e,o,a,d){e.setAttribute(o,new Gt(a,d))}const me=13,Ye=1.7,qe=17.7,Z=9.7,ke=[["霞海","贴着浪尖的火线飞过，掠取真火"],["星灯","青灯自带一束真火，飞近即可收入"],["雷云","墨云压顶，贴着云底的火线穿过"],["天阙","携真火穿赤环，火值翻倍"],["日宫","浪与云交错，化凤追日"]],Ae=[["初羽",23,5.25,"D3塔7 B2瀑28 F5~峡30 G3雁26 E1塔29 B4~瀑30 A2峡27 D1雁27 D5~阙30"],["潮汐",24,5.1,"D2雁7 F1~塔29 G3瀑27 E5峡28 A1~瀑31 C2塔26 F4雁27 B1~峡30 D5阙28"],["破浪",25,5,"C3峡7 A2瀑26 D1~塔29 G3雁28 F5瀑27 A2~峡30 D4雁26 G1~峡29 D5阙28"],["引灯",24,5,"D3灯7 E4*塔27 G5*雁26 E1~瀑29 C2*灯26 A4*峡26 B5塔25 F2~雁29 D1*瀑26 D5阙25"],["星河",25,4.8,"E2灯7 G3*塔25 E5*瀑26 B1~雁29 A3峡26 C1*灯26 G4*峡26 D5~雁28 C1*瀑25 D4阙25"],["万灯归一",26,4.65,"D4塔7 G5*灯24 E2~峡28 B3*雁25 A5*瀑26 F1~塔29 G4*峡25 D3瀑24 A1*雁26 D5~阙29"],["听雷",25,4.9,"D3雁7 B2>峡26 C4~瀑29 F5塔26 G3<峡26 D1~雁28 A5>峡26 D4>塔25 E1<峡26 D4阙25"],["逆风岭",26,4.65,"D2峡7 F4<塔25 G5~雁28 D3瀑25 B1>峡26 A3~塔29 D5>雁24 G3<瀑27 E1<峡25 D2阙25"],["裂云",27,4.5,"C4雁7 A3>峡24 D1~瀑28 G4<塔26 E5!雁24 C2~峡28 A4>瀑25 F2!峡26 G1<雁24 D5阙26"],["双阙",26,4.7,"D3阙7 B2~塔29 C4峡25 F3?阙27 D1~雁28 B4?瀑27 E5阙24 G2~塔29 C1?阙27 D5阙26"],["云梯",27,4.55,"C2塔7 A1~阙28 C4?瀑26 E5峡24 G2~阙28 D1?塔26 B4雁25 D3?阙27 G5~塔28 D5?阙26"],["九重门",28,4.35,"D3阙7 G4~塔28 D1?阙26 B3>峡25 C2?瀑26 F4阙24 G1<塔25 D3?阙27 B5~峡28 D5?阙26"],["曦光",27,4.65,"D3灯7 B1*瀑26 E2~雁28 G5峡26 D4?塔27 B2*灯26 A4>峡26 D5~阙29 E1?雁27 D5阙26"],["焚天",28,4.5,"D1雁8 G3*灯25 E5!阙25 B2~瀑28 C4?塔27 F2*峡26 G5~雁28 A2>瀑27 B5?塔27 D5阙26"],["万羽朝阳",29,4.4,"D2塔7 B1~瀑28 E3*灯25 G5!雁25 D4?峡27 A2>塔25 C5*阙26 G1~峡29 E4?阙26 D5阙26"]].map(([e,o,a,d])=>[e,o,a,d.split(" ")]),ft=[["l ll sl lls",.7,0,2100,4200],["ls lsl sls",.85,0,2600,4800],["sl lms msl sms",.95,.12,2800,5e3],["ls sl lsl",.9,0,3300,5800],["sl msl lsm",1,.15,3300,5800],["ms lms sml",1,.25,3300,5800],["lL sL lSl",.9,0,2900,5200],["Ls sLm SlS",1,.15,2900,5200],["LsL mLs SmL",1.05,.25,2900,5200],["msl lms sLs",1,.15,3200,5800],["Lsm msL slm",1.05,.25,3200,5800],["mLm sMs LmS",1.1,.3,3200,5800],["msL lSm sLm",1.05,.25,3300,5900],["mLs MsL sMm",1.1,.35,3300,5900],["mMs LmS MsM",1.15,.4,3300,5900]].map(([e,o,a,d,x])=>({pattern:e.split(" "),swell:o,drift:a,two:d,three:x})),dt=e=>ft[e],mt=2.8,$t={l:[.1,.6],s:[.12,2.1],m:[.42,1.5]},Ce=(e,o,a)=>e.base+e.amp*Math.sin(e.k*o+e.phase+e.drift*a);function Jt(e,o,a,d){const{pattern:x,swell:m,drift:g}=ft[e];return[...x[(o-1)%x.length]].map((y,b,M)=>{const[p,w]=$t[y.toLowerCase()],l=y!==y.toLowerCase(),c=e*7+o*5+b*3,n={z:a.z-a.span*(M.length===1?.56:.8-b*.22-(3-M.length)*.11),hang:l,k:p,amp:w*m*d,base:l?11.2:4.7,phase:c*2.4,drift:g*d*(c%2?2:-2)};if(a.stream){const{x:i,y:s}=a.stream(Math.max(0,(n.z-a.start)/(a.z-a.start))),f=l?s+1.5:s-1.5;if(n.z>a.start&&(l?f>8:f<8)){n.drift=0;const h=n.amp*Math.sin(p*i+n.phase);n.base=Math.max(l?9.5:2.4+n.amp*.5,f-h)}}return n})}const pt=e=>Math.floor(e/3),ht=e=>pt(e)+1+"−"+(e%3+1),R=Ae.length;function vt(e,o=1,a={x:0,y:Z,z:0},d=1){const[,x,m,g]=Ae[e],y=pt(e);return g.map((b,M)=>{const[,p,w,l,c,n]=b.match(/^([A-G])([1-5])([~*!?<>]?)([峡瀑雁灯阙塔])(\d+)$/),i=(p.charCodeAt(0)-68)*3.7*o,s=Z+(Number(w)-3)*3.45,f=l==="!"?m*.72:m,h=(l===">"?1:l==="<"?-1:0)*o,k=y===4?Math.max(0,1-(g.length-1-M)/4):0,t=x*(1+.32*k),r=(x+6)*(1+.32*k),u=t*(M===0&&a.z?26:Number(n)),z=a.z+u,C={x:i,y:s,z,r:f,span:u,chapter:y,view:c,wind:h,sprint:k,speed:r};if(l==="~"){const{x:P,y:D}=a,_=a.z+t*9,E=(a.x+i>0?-1:1)*8,L=a.y+s>2*Z?3:16;C.stream=T=>{const I=T<.5,B=.5-.5*Math.cos(Math.PI*(I?T*2:T*2-1));return{x:I?V(P,E,B):V(E,i,B),y:I?V(D,L,B):V(L,s,B),z:V(_,z,T)}},C.start=_}return l==="?"&&(C.risk={x:i>0?-9:9,y:s>=Z?5:14,r:m*.64}),l==="*"&&(C.lamp={x:V(a.x,i,.6),y:V(a.y,s,.6),z:z-u*.26}),C.waves=M||a.z?Jt(e,M||g.length,C,d):[],a=C,C})}function Qt(e){return{rings:e===R?[]:vt(e)}}function ut(e){const o=e.leg%ke.length*3+Math.floor(Math.random()*3),a=vt(o,Math.random()<.5?1:-1,e.rings.at(-1),Math.min(1.35,1+e.leg*.04));e.rings.push(...a),e.leg++}function gt(e,o,a,d){const x=e.risk&&Math.hypot(e.risk.x-o,e.risk.y-a)<=e.risk.r*.9?e.risk:e,m=Math.hypot(x.x-o,x.y-a),g=m<=x.r*.9,y=g&&m<=1.45,b=x!==e,M=g?(y?200:100)+Math.min(d,10)*20+(b?250:0):0;return{hit:g,perfect:y,points:M,risk:b,target:x}}function Re(e){const o=e-75;return o>0?75+o/(1+o/105):e}function xt(e){const o=Re(e)-22;return o>0?22+o/(1+o/44):e}const es=`
uniform float fade,aligned,spin,impact,miss,risk,distant;
varying vec2 vUv;
float stripe(float d,float w,float aa) {
  return 1.-smoothstep(w-aa,w+aa,abs(d));
}
void main(){
  vec2 p=(vUv-.5)*2.84;
  float r=length(p);
  float aa=min(.018,fwidth(r)*.65+.0006);
  if(r>1.41) discard;
  float a=atan(p.y,p.x);
  float pulse=.5+.5*sin(time*3.4);
  float arc=sin(a*6.-time*.84+spin);
  float corona=exp(-abs(r-1.)*12.);
  float hot=exp(-abs(r-1.)*29.);
  float disc=stripe(r-1.,.056,aa);
  float center=stripe(r-1.,.014,aa);
  float glow=corona*(.54+aligned*.31);
  float inside=stripe(r-.907,.0045,aa)*smoothstep(-.34,-.16,arc);
  float outside=stripe(r-1.1,.006,aa)*smoothstep(.06,.2,cos(3.*a+time*1.1));
  float notch=stripe(r-1.052,.023,aa)*smoothstep(.89,.96,cos(a*64.+time*1.5));
  float orbit=inside+outside+notch;
  float beads=pow(.5+.5*cos(a*6.-time*.84+spin),110.)*exp(-abs(r-.91)*45.);
  // Four gold lozenges hold the enamel ring. The one at its crown is the largest.
  vec2 d=vec2(min(abs(p.x),abs(p.y)),max(abs(p.x),abs(p.y)));
  float crown=step(.64,p.y);
  float stone=d.x*1.45+abs(d.y-1.035);
  float gem=1.-smoothstep(.093-aa,.093+aa,stone-.046*crown);
  float frame=stripe(stone-.144-.061*crown,.012,aa);
  float outer=exp(-abs(stone-.141-.06*crown)*33.);
  float embers=noise(vec2(a*36.-time*.74+spin,r*24.+time*1.8));
  float fire=embers*corona;
  vec3 scarlet=vec3(.92,.144,.031);
  vec3 amber=vec3(1.,.54,.063);
  vec3 gold=vec3(1.,.867,.332);
  vec3 light=vec3(1.,1.,.865);
  vec3 c=mix(scarlet,amber,fire);
  c=mix(c,vec3(.46,.052,.046),stripe(abs(r-1.)-.043,.018,aa));
  c=mix(c,gold,hot*.64+aligned*.08);
  c=mix(c,light,center);
  c=mix(c,light,min(1.,orbit+beads*.83));
  c=mix(c,vec3(.98,.316,.05),frame);
  c=mix(c,mix(light,scarlet,smoothstep(.026,.11,stone)),gem);
  c+=.52*vec3(.83,.51,.09)*fire;
  float alpha=max(max(glow+fire*.35,disc),min(1.,orbit+beads+frame+gem+outer*.31));
  float crossLight=exp(-min(abs(p.x),abs(p.y))*64.-r*8.);
  float point=exp(-r*13.);
  float star=(crossLight+point)*(.75+.38*pulse+aligned*.44);
  float aim=stripe(r-.178,.005,aa)*aligned*step(.22,sin(a*4.+time*1.8));
  c=mix(c,mix(amber,light,clamp(star+aim,0.,1.)),1.-smoothstep(.34,.56,r));
  alpha=max(alpha,star+aim*.82);
  float marker=abs(p.x)*1.39+abs(p.y);
  c=mix(c,vec3(.68,.095,.035),stripe(marker-.106,.038,aa));
  c=mix(c,light,1.-smoothstep(.04,.09,marker));
  alpha=max(alpha,1.-smoothstep(.13,.149,marker));
  // Keep a continuous gold core and a dark rim against the sun at small sizes.
  float outline = stripe(r-1.,.19,.036)*distant;
  c=mix(c,mix(vec3(.265,.027,.044),vec3(1.42,.91,.29),stripe(r-1.,.082,.025)),outline);
  alpha=max(alpha,outline);
  c=mix(c,vec3(1.,.045,.087)+hot*vec3(.0,.47,.3),risk*(.86-.45*outline*(1.-hot)));
  c=mix(c,vec3(.32,.61,.7),miss*.83);
  c+=vec3(.61,.42,.212)*impact;
  gl_FragColor=vec4(c,min(1.,alpha)*fade);
}`,ts=le+`
attribute vec2 sizePhase;
attribute float brightness;
varying vec2 tint;
void main(){
  vec4 p=modelViewMatrix*vec4(position,1.);
  gl_Position=projectionMatrix*p;
  gl_PointSize=clamp(sizePhase.x*viewport.y/max(.18,-p.z),1.,120.);
  tint=vec2(sizePhase.y,brightness);
}`,ss=`
varying vec2 tint;
void main() {
  vec2 p=(gl_PointCoord-.5)*2.;
  float r=length(p);
  if(r>1.)discard;
  float streak=exp(-(abs(p.x)*2.+abs(p.y))*5.);
  float intensity=exp(-r*4.)*.8+exp(-r*r*34.)*.64+streak;
  vec3 edge=mix(vec3(1.,.21,.026),vec3(1.,.62,.169),tint.x);
  vec3 color=mix(edge,vec3(1.,.98,.71),exp(-7.*r));
  gl_FragColor=vec4(color,tint.y*intensity);
}`;function os(e,o,a){const d=new pe;N(d,"position",new Float32Array(a*3),3),N(d,"sizePhase",new Float32Array(a*2),2),N(d,"brightness",new Float32Array(a),1);const x=new it(d,new re({uniforms:o,vertexShader:ts,fragmentShader:ss,transparent:!0,blending:Pe,depthWrite:!1}));x.frustumCulled=!1,x.renderOrder=5,e.add(x);let m=0;return{add(g,y,b,M,p,w){const l=d.attributes;l.position.setXYZ(m,g,y,b),l.sizePhase.setXY(m,M,p),l.brightness.setX(m,w),m++},upload(){d.setDrawRange(0,m);for(const g of Object.values(d.attributes))g.needsUpdate=!0;m=0}}}function as(e,o){const a=ve(47),d=new ee(2.84,2.84),x=Array.from({length:4},(p,w)=>{const l={...o,fade:F(0),aligned:F(0),spin:F(w),impact:F(0),miss:F(0),risk:F(0),distant:F(0)},c=$(d,l,es,void 0,{transparent:!0,depthWrite:!1});return c.renderOrder=1,e.add(c),c}),m=os(e,o,1200),g=Array.from({length:370},()=>({x:a()*50-25,y:a()*24-2,z:a()*71,drift:a()*2+1,scale:.072+a()**3*.65,seed:a()})),y=Array.from({length:240},()=>({a:a()*Math.PI*2,v:a()*11,r:a()*.84,d:a()*16-7,f:a()}));let b,M=-1/0;return{pass(p,w){b={target:p,perfect:w,at:o.time.value}},launch(){M=o.time.value},reset(){M=-1/0,b=null},draw(p,{rings:w,index:l},c){const n=o.time.value,i=o.bird.value.x,s=o.travel.value;for(const t of g){const r=(t.z+n*t.drift+s*.94)%71-59,u=t.y+1.5*Math.sin(n*t.drift*.19+t.x),z=Q((9-r)*.17,0,1)*(.63+.55*Math.cos(n*t.drift+t.z));u>0&&m.add(t.x+Math.sin(n*.8+t.z),u,r,t.scale,t.seed,z)}for(const t of x)t.visible=!1;let f=0;function h(t,r,u){const z=s-w[r].z;if(p<=0||z>=11)return;const C=r>l?1-Y(w[l].z-s,4,42):1;if(!C)return;const P=x[f++],D=b?.target===t;P.visible=!0;const _=P.material.uniforms;if(_.fade.value=Math.min(1,p*1.8)*C*(1-Y(z,0,D?8.5:5)),_.aligned.value=1-Y(Math.hypot(i-t.x,o.bird.value.y-t.y),1.45,t.r*.9),_.impact.value=D?1:0,_.miss.value=r<l&&!D?1:0,_.risk.value=u?1:0,_.distant.value=Y(-z,50,160),P.position.set(t.x,t.y,-Re(-z)),P.scale.setScalar(t.r*(1+.25*_.distant.value+(D?.092:.013)*Math.max(0,z))),r===l&&z<0&&z>-6*w[r].speed){for(let E=0;E<30;E++){const L=(E/30+n*.18)%1,T=Math.sin(Math.PI*L),I=Y(-z,9,32)*T*_.fade.value,B=L*5+n*.8;m.add(i+(t.x-i)*L+Math.cos(B)*T*1.9,o.bird.value.y+(t.y-o.bird.value.y)*L+Math.sin(B)*T,P.position.z*L-2*(1-L),.32+.23*Math.sin(E*4),.9,I)}for(let E=0;E<72;E++){const L=E*2.4+n*(.33+E%5*.11),T=t.r*(1.03+.15*Math.sin(L*6+E+n));m.add(t.x+Math.cos(L)*T,t.y+Math.sin(L)*T,P.position.z+Math.sin(L*4+E),.13+.48*(E%6)/5,.4,_.fade.value)}}}for(let t=Math.max(0,l-1);t<=Math.min(l+1,w.length-1);t++)h(w[t],t,!1),w[t].risk&&h(w[t].risk,t,!0);const k=n-M;if(k<.85){const t=k/.85;for(let r=0;r<90;r++){const u=(r/90+n*.9)%1,z=r%2?1:-1;m.add(i+z*(1.7+u*2.4+t*7),o.bird.value.y+u*u*(1.8+t*5)-.7,1+u*2.2+t*6,.24+u*.26,1,(1-t)*Math.sin(u*Math.PI))}}if(o.streak.value>.02)for(let t=0;t<28;t++){const r=(s+t*23.71)%56-44,u=t*2.4,z=5+t%7;for(let C=0;C<6;C++)m.add(i+Math.cos(u)*z,o.bird.value.y+Math.sin(u)*z*.78,r-C*.44,.38-C*.04,.88,o.streak.value*(1-C/6))}if(b&&n-b.at<1.17){const t=n-b.at,{x:r,y:u,r:z}=b.target;for(const C of y){const P=z*C.r+t*(C.v+3.4),D=1-Y(t,.08,.48+C.f*.69);D<.01||m.add(r+Math.cos(C.a)*P,u+Math.sin(C.a)*P-2.75*t**2,.4+t*(C.d+7.3),(.16+C.f*.48)*(b.perfect?1.41:1),C.f,D*1.55)}}for(let t=0;t<74;t++){const r=(t/74+n*.67)%1,u=t*7.23+n,z=r*(1.35+c*1.3);m.add(i+Math.cos(u)*z,o.bird.value.y+Math.sin(u)*r*.95-.4-r*.86,o.bird.value.z+1+r*6,.094+.24*r,.7,(1-r)*(.7+c))}m.upload()}}}const is=`
varying vec2 vUv;
varying vec3 vPos;
uniform float opacity, inverted;
void main(){
  float x=vUv.x;
  float d=vUv.y;
  float a=opacity*(1.-smoothstep(18.,33.,abs(x)));
  float flow=x-time*1.65;
  if(d<0.){
    // Gold streamers and travelling beads centred in the playable band.
    float n=noise(vec2(flow*1.9,time*3.));
    float h=d+${(mt+.35)/2}+.088*sin(flow*3.)+.08*(n-.5);
    float w=max(.048,fwidth(d)*.57);
    float core=1.-smoothstep(.043,.069+w,abs(h));
    float silk=exp(-abs(h+.31*sin(flow*1.47+time)*n)*9.);
    float bead=length(vec2((fract(flow*.277)-.5)*3.61,h));
    float glint=exp(-bead*6.);
    float flame=noise(vec2(flow*4.,d*2.+time*5.));
    float glow=exp(-abs(h)*(2.1-flame));
    vec3 c=mix(vec3(.91,.235,.01),vec3(1.85,1.02,.27),silk);
    c+=vec3(1.4,1.35,.79)*(core+glint);
    float outline=1.-smoothstep(.15,.26+w,abs(h));
    c=mix(c,vec3(.42,.068,.012),outline*(1.-core)*.84);
    gl_FragColor=vec4(c,a*min(1.,outline+silk*.48+glow*.36+glint));
    return;
  }
  float slope=d+.17*sin(x*1.8+time);
  vec2 p=vec2(x+.39*sin(slope+x*.6+time),d);
  float n=noise(p*vec2(1.63,.71)+vec2(0.,time*1.7));
  float cut=noise(p*vec2(5.7,1.8)+vec2(n,time*2.4));
  float wash=noise(vec2(x*.67,d*.45+time*.8));
  float comb=pow(.5+.5*sin(p.x*18.+wash*11.),6.);
  float streaks=.36*n+.21*cut+.43*wash;
  vec3 deep=mix(vec3(.018,.074,.124),vec3(.065,.045,.139),inverted);
  vec3 jade=mix(vec3(.024,.53,.57),vec3(.38,.31,.63),inverted);
  vec3 c=mix(deep,jade,streaks*(.24+exp(-d*.54)));
  c+=vec3(.24,.46,.52)*comb*cut*exp(-d*.56);
  float scallop=d-.18-.56*n*n-.23*cut-.19*wash;
  float foam=(1.-smoothstep(-.16,.08,scallop))*.86+exp(-abs(scallop-.18)*23.)*.58;
  c=mix(c,vec3(.83,.99,1.)*(.68+cut*.38),min(1.,foam));
  c+=vec3(1.,.56,.16)*exp(-d*6.);
  float foot=exp(-abs(vPos.y)*1.7)*(1.-inverted);
  c+=vec3(.54,.79,.84)*foot*(cut+wash*.43);
  c=mix(c,haze(vPos.x*.023),.11*smoothstep(28.,135.,-vPos.z));
  gl_FragColor=vec4(c,a*(1.-smoothstep(3.,10.,d)*inverted));
}`;function ns(){const e=ve(85),o=[],a=[],d=[];function x(g,y,b,M,p,w){const l=o.length/3;for(let c=0;c<=12;c++){const n=c/12,i=n**4,s=p*(.92-.76*n+.38*Math.sin(n*3.14)),f=g+b*(n-i*.12),h=y-M*(1-(1-n)**3-.54*i);for(const t of[-1,1])o.push(f+t*s*Math.cos(3.7*n),h+t*s*Math.sin(3.7*n)*Math.sign(b),w),a.push(t,n);const k=l+c*2;c&&d.push(k-2,k-1,k,k,k-1,k+1)}}for(let g=-30;g<30;g+=1.6+e()*2.7){const y=g<0?1:-1,b=.48+e()*.69;for(let M=0;M<5;M++)x(g+y*M*.23,.67+M*.09,y*b*(1.12+e()*.81),.88+b*(.53+e()*.36)-M*.11,.1+e()*.098,.14+M*.038)}const m=new pe;return N(m,"position",o,3),N(m,"uv",a,2),m.setIndex(d),m}function cs(e,o){const a={...o,opacity:F(0),inverted:F(0)},d={transparent:!0,depthWrite:!1,side:he,forceSinglePass:!0},x=new ee(66,1,480,26),m=$(x,a,is,void 0,d),g=$(ns(),a,`
    uniform float opacity;
    varying vec2 vUv;
    varying vec3 vPos;
    void main(){
      vec3 ivory=mix(vec3(.26,.67,.76),vec3(1.06,1.11,1.),smoothstep(.05,.68,vUv.y));
      float a=opacity*(1.-smoothstep(18.,30.,abs(vPos.x)));
      gl_FragColor=vec4(ivory,a*(1.-.38*abs(vUv.x))*smoothstep(0.,.26,vUv.y));
    }`,void 0,d),y=g.geometry.attributes.position.clone(),{position:b,uv:M}=x.attributes;for(let i=0;i<=26;i++){const s=Math.max(0,(i-1)/25),f=i===0?-3.1:19*s**2;for(let h=0;h<=480;h++){const k=i*481+h;M.setXY(k,b.getX(k),f),b.setZ(k,i===0?0:-1.4*(1-Math.exp(-f*2.5))+.34*Math.min(9,f)**1.6)}}for(const i of[m,g])i.frustumCulled=!1,e.add(i);m.renderOrder=2,g.renderOrder=3;const p=ve(108),w=Array.from({length:380},()=>[p(),p(),p(),p()]),l=new pe;N(l,"position",new Float32Array(w.length*3),3),N(l,"size",new Float32Array(w.length),1);const c=new it(l,new re({uniforms:{...o,alpha:F(0),hot:F(0)},vertexShader:`
      uniform vec2 viewport;
      attribute float size;
      void main(){
        vec4 p=modelViewMatrix*vec4(position,1.);
        gl_PointSize=clamp(size*viewport.y/max(.1,-p.z),1.,48.);
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:`
      uniform float alpha, hot;
      void main(){
        float r=length(gl_PointCoord-.5);
        vec3 c=mix(vec3(.68,1.,1.2),vec3(1.7,.69,.09),hot);
        gl_FragColor=vec4(c+exp(-r*6.),(1.-smoothstep(.06,.5,r))*alpha);
      }`,transparent:!0,depthWrite:!1}));c.frustumCulled=!1,c.renderOrder=4,e.add(c);let n;return i=>{const s=i.rings[i.index],f=s?.waves[i.waveIndex]??i.rings[i.index+1]?.waves[0],h=f?.z-i.distance,k=Math.max(i.speed,s?.speed*2.4),t=1-Y(h/k,2.5,3.65);if(m.visible=g.visible=!!f&&t>0&&!i.done&&i.time>0,m.visible){const L=f.hang?-1:1,T=(1-t)*8;a.inverted.value=Number(f.hang),a.opacity.value=t,m.position.z=g.position.z=-xt(h);for(let B=0;B<=480;B++){const H=Ce(f,b.getX(B),i.time);for(let W=B;W<b.count;W+=481)b.setY(W,H-L*(M.getY(W)+T))}b.needsUpdate=!0;const I=g.geometry.attributes.position;for(let B=0;B<I.count;B++){const H=y.getX(B),W=y.getY(B)+.087*Math.sin(H*4+i.time*6);I.setY(B,Ce(f,H,i.time)-L*(W+T))}I.needsUpdate=!0}(!i.time||i.time<n?.at)&&(n=null);for(const L of i.events)L.wave&&L.type!=="bank"&&(n={...L,at:i.time});const r=i.time-n?.at;if(c.visible=r>=0&&r<.86,!c.visible)return;const{x:u,y:z,wave:C,type:P}=n,{size:D,position:_}=l.attributes,E=P==="smash";c.material.uniforms.hot.value=Number(E),c.material.uniforms.alpha.value=1-Y(r,.16,.86),w.forEach(([L,T,I,B],H)=>{const W=.56+L*2.3+r*(3+T*(E?26:14)),ue=B*.74+r*(3+I*13-15*r);_.setXYZ(H,u+(H%2?W:-W),z+(C.hang?-ue:ue),r*(L*12+3)),D.setX(H,(.041+B**4*.32)*(1.12-r))}),_.needsUpdate=D.needsUpdate=!0}}const rs=`
varying vec3 ray;
void main(){
  ray = vec3(position.xy / vec2(projectionMatrix[0][0],projectionMatrix[1][1]),-1.)*mat3(viewMatrix);
  gl_Position=vec4(position.xy,1.,1.);
}`,ls=`
varying vec3 ray;
uniform sampler2D sky;
void main() {
  vec2 p=ray.xy / max(.3,-ray.z);
  // Banking on a wide display can expose the ends of the panorama.
  float horizontal=p.x/skyWidth;
  float x=abs(horizontal);
  if(x>.43) x=.5-.07*exp(-((x-.43)/.07));
  float y=.022+1.98*p.y;
  if(y>.93) y=1.-.07*exp(-((y-.93)/.07));
  vec3 c=texture2D(sky,vec2(.5+sign(horizontal)*x,max(0.,y))).rgb;
  float h=max(0.,p.y);
  vec2 q=p-vec2(0,sunHeight);
  float radius=.145+.028*rising;
  float r=length(q);
  float a=atan(q.y,q.x);
  float aurora=exp(-r*4.);
  float dusk=smoothstep(0.,.45,h);
  vec3 duskColor = mix(vec3(.65,.23,.27),vec3(.026,.06,.23),dusk);
  vec3 moonlit = c.gbr*vec3(.17,.34,.54)+duskColor*vec3(.75,.7,.85)+c*vec3(.16,.18,.12);
  c=mix(c,moonlit,night);
  c=mix(c,haze(p.x),1.-smoothstep(-.02,.08,p.y));
  // A flecked gold leaf disc and the fine engraved orbits of a solar clock.
  float beams = .55*noise(vec2(87.*a, time*.18)) + .45*noise(vec2(233.*a,time*.23));
  float rays = exp(-abs(r-radius)*9.)*(.28+.72*beams);
  c+=vec3(.42,.204,.095)*rays + aurora*vec3(.48,.18,.025);
  float chord=abs(r-radius);
  float marks=smoothstep(.81,.99,cos(a*96.+time*.31));
  float circles=exp(-1200.*abs(r-radius-.019))+exp(-1900.*abs(r-radius-.061))*.74;
  circles+=(1.-smoothstep(0.,.001,abs(r-radius-.041)))*smoothstep(.61,.96,cos(a*8.+time*.16))*.58;
  circles+=marks*(1.-smoothstep(.001,.0032,abs(r-radius-.065)))*.65;
  c+=circles*vec3(1.,.74,.39);
  float granules=noise(q*95.)*.45+noise(q*31.)*.4+noise(q*300.)*.15;
  vec3 disc=mix(vec3(1.18,.56,.175),vec3(1.36,1.12,.78),clamp(.24+q.y*3.1+.51*granules,0.,1.));
  disc+=vec3(.02,.13,.18)*rising;
  float eclipse=1.-smoothstep(.141,.142,length(q-vec2(.322*(1.-night),.013)));
  disc=mix(disc,vec3(.085,.134,.26)+granules*vec3(.08,.05,.04)+vec3(.36,.145,.04)*exp(-100.*chord),eclipse*smoothstep(.08,.46,night));
  c=mix(c,disc,1.-smoothstep(radius-.00065,radius+.00065,r));
  c+=vec3(.78,.49,.17)*exp(-200.*chord);
  // Tiny stars and the glints along the celestial ring.
  vec2 stars=p*92.;
  float seed=hash(floor(stars));
  float twinkle=.6+.4*sin(time*(.7+seed*5.)+seed*490.);
  float star=exp(-length(fract(stars)-.5)*20.)*step(.923,seed)*twinkle;
  c+=star*vec3(.96,.98,1.)*smoothstep(.15,.4,h)*(.5+night*1.75);
  c+=vec3(.91,.64,.22)*pow(max(0.,cos(a*12.+time*.14)),270.)*exp(-250.*abs(r-radius-.061));
  c+=vec3(.27,.25,.14)*flash*aurora;
  if(storm>.001){
    vec2 w=p*vec2(4.,10.)+vec2(time*.16,travel*.001);
    float ink=noise(w)*.5+noise(w*2.3)*.29+noise(w*5.1)*.21;
    float cloud=smoothstep(.33,.78,ink+.19*p.y)*smoothstep(-.03,.16,h);
    c=mix(c,vec3(.046,.085,.215)+vec3(.22,.23,.31)*(1.-ink),storm*cloud*.94);
    float bolt=p.x-sign(gust)*(.34+.14*sin(floor(time*.69)*37.));
    bolt+=.095*(noise(vec2(h*23.,3.))-.5)+.024*noise(vec2(h*89.,7.));
    float spark=pow(max(0.,cos(time*4.34)),26.)*abs(gust);
    c+=vec3(.56,.76,1.)*spark*(exp(-abs(bolt)*550.)+cloud*.32+exp(-abs(bolt)*43.)*.41);
  }
  gl_FragColor=vec4(c,1.);
}`,fs=`
uniform sampler2D atlas;
varying vec3 vPos;
varying vec2 vUv;
void main(){
  vec4 pixel=texture2D(atlas,vUv);
  if(pixel.a<.43) discard;
  vec3 d=cameraPosition-vPos;
  float distance=length(d);
  float slope=abs(d.x/d.z);
  float high=smoothstep(0.,.23,vPos.y/distance);
  float farFog=smoothstep(80.,455.,distance);
  float low=exp(-max(.0,vPos.y)*.078);
  float layer=clamp(.025+farFog*.49+low*.42,0.,.85);
  vec3 ink=mix(vec3(.02,.113,.184), vec3(.48,.42,.59), farFog);
  vec3 c=mix(pixel.rgb,ink+pixel.rgb*.078,smoothstep(134.,335.,distance)*.96);
  c*=mix(vec3(.84,.91,.99),vec3(.38,.53,.8),night);
  c+=vec3(.98,.48,.18)*pow(pixel.r,4.)*(.1+night*.73);
  vec3 atmosphere=haze(slope);
  c=mix(c,atmosphere,layer*(1.-high*.36));
  c+=vec3(.99,.39,.13)*exp(-slope*4.1)*(1.-high*.6)*(.1+farFog*.42);
  float spray=noise(vPos.xy*vec2(.51,1.42)+time*.46);
  float mist=exp(-abs(vPos.y)*.41)*(.21+.46*spray);
  float foam=exp(-abs(vPos.y-.85*spray)*2.6)*(.24+.71*spray);
  c=mix(c,mix(vec3(.85,.97,1.),atmosphere,.34),mist+foam*.54);
  gl_FragColor=vec4(c,1.);
}`,ds=`
uniform sampler2D mirror;
varying vec3 vPos;
float crest(vec2 uv,float speed){
  return noise(uv+vec2(0.,speed))+noise(uv*1.82-vec2(speed*.5,speed*1.5))*.53;
}
void main(){
  vec3 look=vPos-cameraPosition;
  float dist=length(look);
  vec3 rd=look/dist;
  vec2 uv=gl_FragCoord.xy/viewport;
  vec2 p=vec2(vPos.x,vPos.z-travel);
  float t=time;
  // Three wave scales. Damp the fine wavelets as their projected footprint shrinks.
  float far=1.-smoothstep(24.,160.,dist);
  vec2 large=p*vec2(.24,.67);
  float wind=crest(large+vec2(t*.16,0.),t*.55);
  vec2 mid=p*vec2(.8,2.45)+wind*.72;
  float micro=crest(mid,-t*1.09);
  float fine=noise(p*vec2(2.4,10.)+micro*1.2+vec2(.6*t,1.7*t));
  float w=wind*.63+mix(.76,micro,.35+.65*far)*.47+far*(fine-.5)*.36;
  float ripple=w-.84;
  float waves=sin(large.y*2.7+2.4*wind+time*1.22)*.4+sin(large.y*4.24+wind*4.-time)*.16;
  float tilt=waves*.11+ripple*.37;
  vec2 m=vec2(uv.x,1.-uv.y);
  float horizon=clamp(7.*abs(rd.y),.0,1.);
  m+=vec2((micro-.75)*.029+tilt*.038,tilt*.298+abs(ripple)*.06)*horizon;
  vec3 ref=texture2D(mirror,clamp(m,.002,.998)).rgb;
  float steep=clamp(-rd.y*1.26,.0,.9);
  vec3 sea=mix(vec3(.012,.137,.221),vec3(.022,.428,.503),clamp(.04+w*.42+waves*.19,0.,1.));
  sea*=mix(vec3(1.),vec3(.31,.43,.65),night);
  float fresnel=.175+.82*exp(-steep*3.15);
  float warm=max(0.,ref.r-ref.b*.59);
  vec3 color=mix(sea,ref,clamp(fresnel+warm*.3+tilt*.43,.0,1.));
  float caustic=smoothstep(.93,1.15,w+waves*.29);
  color+=vec3(.08,.235,.237)*caustic*steep;
  float path=abs(rd.x+tilt*.245+sin(p.y*.7+wind*2.)*.025)/clamp(viewport.x/viewport.y,.52,1.);
  float center=exp(-sq(path*7.3));
  float gold=exp(-sq((rd.y+sunHeight+tilt*1.5)*6.));
  float spec=smoothstep(.4,.77,gold*1.26+wind*.33-.37);
  float motion=smoothstep(1.,29.,travel);
  color=mix(color,sea, .24*motion*warm+.21*center);
  vec3 light=mix(vec3(1.,.575,.157),vec3(.99,.343,.105),night);
  color=mix(color, light, center*(.24+spec*.39)*(.98-.65*night));
  color+=(vec3(1.,.73,.335)*spec+light*caustic*.76)*center*(.71-.39*night)*(.94-.56*motion);
  color+=vec3(1.,.84,.41)*pow(center*spec,3.)*(.42-.33*motion);
  color+=vec3(.32,.82,.8)*smoothstep(1.16,1.38,w+waves*.47)*(.11+far*.08);
  color=mix(color,haze(rd.x),smoothstep(100.,415.,dist)*.9);
  color=mix(color,sea*.54,smoothstep(.28,.6,-rd.y)*.77);
  float wake=abs(vPos.x-bird.x)-.47*vPos.z-1.3+.53*ripple;
  float froth=exp(-abs(wake)*3.1)*(.32+caustic+abs(waves)*.4);
  float spread=(1.-smoothstep(1.8,5.1,bird.y))*smoothstep(-2.,1.8,vPos.z);
  color+=vec3(.51,.84,.85)*spread*(froth+.47*froth*caustic)*exp(-vPos.z*.07);
  gl_FragColor=vec4(color,1.);
}`;function ms(e,o,a,d){const x=$(new ee(2,2),{...o,sky:F(a)},ls,rs,{depthWrite:!1,depthTest:!1});x.renderOrder=-100,x.frustumCulled=!1,e.add(x);const m=[[3,451,124],[467,996,7],[1004,1653,227],[1654,2170,47]].map(([s,f,h])=>{const t=new ee((f-s)/(661-h),1),r=t.attributes.uv;for(let u=0;u<r.count;u++)r.setXY(u,(s+(f-s)*r.getX(u))/2172,1-(661-(661-h)*r.getY(u))/724);return t}),g=new Ut,y=ve(931),b=[],M=$(m[0],{...o,atlas:F(d)},fs).material;function p(s,f,h,k,t=!1,r=1){const u=new ie(m[s],M);u.scale.set(k*r,k,1),u.position.set(f,k*.5-.35,-h),t?(b.push({mesh:u,x:f,height:k,width:r,z:h}),g.add(u)):e.add(u)}for(let s=-10;s<=10;s++){const f=s*58,h=(.58+y())*(18+Math.min(1,Math.abs(f)/205)*64);p(2,f,430+y()*76,h,!1,(1.35+y()*.65)*(s%2?-1:1))}for(const s of[-1,1])for(let f=0;f<6;f++){const h=(15+f*9+y()*17)*(s===1?.86:1.08);p(f===2?0:2,s*(46+45*f),245+26*y(),h,!1,s*(1.2+y()*.38))}p(1,-66,123,54,!0),p(3,65,99,42,!0),p(0,-61,58,29,!0),p(2,93,207,50,!0);for(let s=222;s<1510;s+=48+y()*21)for(const f of[-1,1]){const h=21+y()*46,k=y()>.5?2:0,t=f*(48+y()*42+h*.39);p(y()>.77?f>0?1:3:k,t,s+y()*34,h,!0)}e.add(g);const w=Array.from({length:8},(s,f)=>{const h=new ie(m[[1,3,0,2][f%4]],M);return e.add(h),h});function l(s,f){if(!s||s.view!=="瀑"&&s.view!=="峡")return;const h=s.x>0?1:-1;for(let k=0;k<4;k++){const t=w[f+k],r=s.view==="瀑";if(r!==k<2)continue;const u=k%2===0,z=u?r?53:42:r?43:59,C=o.travel.value-s.z-(u?56:122),P=z*(r?.8:.66),D=17+P*t.geometry.parameters.width/2;t.visible=C>-460&&C<48,t.position.set((u?h:-h)*D,z*.5-.35,C),t.scale.set(-h*P,z,1)}}const c=new je(8,8,{depthBuffer:!0}),n=$(new ee(1900,1100).rotateX(-Math.PI/2),{...o,mirror:F(c.texture)},ds);n.position.z=-460,e.add(n);const i=new nt;return{resize(s,f){c.setSize(Math.round(s*.5),Math.round(f*.5));const h=at.smoothstep(s/f,.4,1.55);for(const{mesh:k,x:t,height:r,width:u}of b){const z=r*(.62+.38*h);k.position.x=t*(.39+.61*h),k.position.y=z*.5-.35,k.scale.set(z*u,z,1)}},draw(s,f,h,k,t){for(const C of w)C.visible=!1;l(k,0),l(t,4);for(const{mesh:C,z:P}of b){const D=o.travel.value*.78-P;C.position.z=D-1640*Math.floor((D+1530)/1640),C.visible=C.position.z>-530}i.projectionMatrix.copy(f.projectionMatrix),i.position.copy(f.position),i.position.y*=-1;const{x:r,y:u,z}=f.rotation;i.rotation.set(-r,u,-z,f.rotation.order),n.visible=!1,s.setRenderTarget(c),s.render(e,i),s.setRenderTarget(h),n.visible=!0,s.render(e,f)}}}function ps(e,o){const x=new pe,m=[];for(let i=0;i<4;i++)for(let s=1;s<46;s++){const f=(i*46+s)*2;m.push(f-2,f-1,f,f,f-1,f+1)}x.setIndex(m),N(x,"position",new Float32Array(1104),3),N(x,"uv",new Float32Array(736),2);const g=F(0),y=$(x,{...o,energy:g},`
    varying vec2 vUv;
    uniform float energy;
    void main(){
      float x=abs(vUv.x);
      float age=vUv.y;
      float thread=sin(age*17.-time*6.+vUv.x*4.);
      float fringe=1.-smoothstep(.52,.99,x+thread*.14);
      float gold=exp(-abs(vUv.x+.32*thread)*6.);
      vec3 color=mix(vec3(1.,.103,.012),vec3(1.49,.75,.22),gold+.23*blaze);
      float opacity=(fringe*.55+gold*.5)*(1.-smoothstep(.08,.97,age));
      gl_FragColor=vec4(color,opacity*energy*smoothstep(0.,.14,age));
    }`,void 0,{transparent:!0,depthWrite:!1,side:he,forceSinglePass:!0,blending:Pe});y.frustumCulled=!1,y.renderOrder=3,e.add(y);const b=Array.from({length:4},()=>Array.from({length:46},()=>new ne)),M=new ne,p=new ne,w=new ne,{position:l,uv:c}=x.attributes;let n=-1;return(i,s,f,h)=>{const k=o.travel.value;if(y.visible=f>.02,!y.visible){n=-1;return}g.value=f*(.32+.22*h+o.fire.value*.09+o.streak.value*.54+o.blaze.value*.48);for(let t=0;t<4;t++){const r=b[t];if(n<0||n>k)for(const u of r)u.copy(i[t]);else if(n!==k){r.unshift(r.pop());for(let u=1;u<46;u++)r[u].z+=k-n}r[0].copy(i[t]);for(let u=1;u<45;u++)w.addVectors(r[u-1],r[u+1]).multiplyScalar(.5),r[u].lerp(w,.44);for(let u=0;u<46;u++){const z=(t<2?9:7)+o.rush.value*5,C=Math.max(.01,r[1].z-r[0].z),P=Math.min(u,u*z/(45*C)),D=Math.floor(P),_=w.copy(r[D]).lerp(r[Math.min(45,D+1)],P-D),E=2*(t*46+u),L=Math.max(u/45,(_.z-r[0].z)/z),T=Math.min(1,L),I=T*9-o.time.value*4.6+t*1.75,B=(t<2?.32:.46)*(1+o.blaze.value)*(1-T*.83)*(.91+.25*Math.sin(I)),H=_.x+T*(Math.sin(I)*.85+(t%2?.53:-.53)),W=_.y+T*Math.cos(I*.79)*.58;p.subVectors(s.position,_),M.subVectors(r[Math.min(45,D+1)],r[Math.max(D-1,0)]).cross(p).normalize().multiplyScalar(B),l.setXYZ(E,H-M.x,W-M.y,_.z-M.z),l.setXYZ(E+1,H+M.x,W+M.y,_.z+M.z),c.setXY(E,-1,L),c.setXY(E+1,1,L)}}l.needsUpdate=c.needsUpdate=!0,n=k}}const hs=le+`
attribute vec2 plume;
varying vec2 coord;
varying vec2 type;
uniform float beat, strength, bank, speed;
void main(){
  vec3 p=position;
  coord=uv;
  type=plume;
  if(plume.x<3.5){
    float span=abs(p.x);
    float arm=min(span,1.34);
    float wrist=clamp(span-1.34,0.,.96);
    float fingers=max(0.,span-2.3);
    float s=sign(p.x);
    float delay=p.z*.25;
    float a=.32+sin(beat-delay)*strength-bank*s*.08;
    float b=-.091+sin(beat-.62-delay)*strength*1.18;
    float c=.49+sin(beat-1.23-delay)*strength*1.31;
    p.x=s*(cos(a)*arm+cos(b)*wrist+cos(c)*fingers);
    p.y+=sin(a)*arm+sin(b)*wrist+sin(c)*fingers;
    p.y-=p.z*(.13+.061*span);
    p.y+=sin(uv.y*3.14159)*.076;
    p.y-=.18*fingers*sin(uv.y*3.14159)*1.4;
    p.z+=speed*.18*span+.21*fingers*sin(uv.y*3.14159);
  }else if(plume.x<6.5){
    float t=coord.y;
    float f=p.z*.5;
    float wave=sin(time*3.-f*2.6+plume.y*2.);
    p.x+=t*t*(wave*.66-bank*.93);
    p.y+=t*(sin(time*3.6-f*2.4+plume.y*3.)*.19+speed*.18);
    p.z+=wave*.072*t;
  }else if(plume.x<7.5){
    p.x+=sin(time*3.8+plume.y)*pow(uv.y,2.)*.087;
  }
  gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(p,1.);
}`,vs=le+`
varying vec2 coord;
varying vec2 type;
uniform float heat;
void main(){
  float k=type.x, seed=type.y;
  float x=clamp(abs(coord.x),0.,1.);
  float t=clamp(coord.y,0.,1.);
  float leaf=t-.11*x*x;
  vec3 wine=vec3(.265,.009,.087);
  vec3 red=vec3(.889,.048,.026);
  vec3 vermilion=vec3(1.,.268,.033);
  vec3 gold=vec3(1.,.704,.176);
  vec3 light=vec3(1.,.977,.683);
  vec3 c;
  if(k<7.5) {
    bool tail=k>3.5;
    float lightness=smoothstep(.1,.94,leaf);
    c=mix(wine,red,clamp(.12+lightness*.74+.18*seed,0.,1.));
    float glint=pow(1.-x,1.2);
    c+=vec3(.16,.09,.008)*glint;
    if(k<.5 || tail) {
      c=mix(c,vermilion,smoothstep(.45,.82,leaf));
      c=mix(c,gold,smoothstep(.78,.98,leaf));
      c=mix(c,light,smoothstep(.91,1.,leaf+heat*.085));
      c=mix(c,wine,smoothstep(.68,.99,x)*(.95-t*.71));
      float vein=(1.-smoothstep(.009,.035,x)) * smoothstep(.18,.52,t);
      c+=vein*vec3(.58,.34,.124);
      float rim=smoothstep(.76,.98,x)*smoothstep(.15,.74,t);
      c=mix(c,gold,rim);
      float barbs=.5+.5*cos((t-x*.122)*196.);
      c+=vec3(.156,.064,.025)*barbs*smoothstep(.0,.36,x);
      c+=vec3(.64,.35,.148)*exp(-95.*abs(t-x*.114-.67))*(1.-seed*.48);
      if(tail && k<5.5){
        // A flame-shaped eye in the long train feathers.
        float eye=length(vec2(coord.x*.34,(t-.765)*1.75));
        c=mix(c,wine,1.-smoothstep(.142,.166,eye));
        c=mix(c,gold,1.-smoothstep(.107,.128,eye));
        c=mix(c,light,1.-smoothstep(.05,.076,eye));
      }
    }else{
      c=mix(c,vermilion,smoothstep(.2,.98,leaf)*.68);
      c*=.66+.34*glint;
      float line=abs(t-.735-max(0.,1.-x)*.18);
      c=mix(c,gold,(1.-smoothstep(.006,.036,line))*.9);
      c=mix(c,gold,smoothstep(.85,.99,t)*.83);
    }
    if(k>5.5) c=mix(vermilion,light,smoothstep(.0,.73,t));
    if(k>2.5 && k<3.5)c=mix(gold,light,t);
    c+=vec3(.14,.095,.08)*heat*(1.-x);
  } else {
    c=mix(wine,red,.32+.66*pow(1.-x,1.8));
    float marking=abs(x-.28-.2*sin(t*16.));
    c=mix(c,gold,(1.-smoothstep(.04,.09,marking))*smoothstep(.46,.6,t));
    c+=vec3(.78,.404,.121)*exp(-sq((x+abs(t-.26)*1.9-.255)*27.));
    c=mix(c,gold,smoothstep(.72,.9,t));
    c=mix(c,gold,1.-smoothstep(.08,.105,t));
  }
  float thin=smoothstep(.36,1.,t)*(.32+.68*x);
  float lit=1.-smoothstep(.0,.47,abs(bird.x*.009));
  c*=mix(vec3(1.),vec3(.65,.52,.78),night);
  c=mix(c,c.bgr*vec3(.56,.7,.74),storm*.19);
  c+=thin*lit*vec3(.63,.27,.053)*(1.-night*.61);
  c+=vec3(.22,.43,.81)*thin*(night*.53+storm*.42+shield*.94);
  if(k>3.5 && k<6.5) {
    float alive=step(abs(seed)*2.78+.12,fire);
    c+=vec3(1.14,.56,.075)*alive*smoothstep(.13,.83,t);
  }
  float flicker=.82+.18*sin(seed*15.+time*12.+t*5.);
  vec3 gilded=mix(vec3(.96,.095,.018),vec3(2.14,1.41,.47),smoothstep(.12,.97,t+x*.37));
  c=mix(c,gilded*flicker+c*.33,blaze);
  gl_FragColor=vec4(c,1.);
}`;function us(){const e=[],o=[],a=[],d=[];function x(p,w,l,c,n,i,s){e.push(p,w,l),o.push(c,n),a.push(i,s)}function m(p,w,l){for(let c=0;c<w;c++)for(let n=0;n<l;n++){const i=p+c*(l+1)+n,s=i+l+1;d.push(i,s,i+1,s,s+1,i+1)}}function g(p,w,l,c,n,i,s,f=0){const h=e.length/3,k=w>=4?30:14;for(let t=0;t<=k;t++){const r=t/k,u=1-r,z=c.map((L,T)=>L*u*u+2*u*r*n[T]+r*r*i[T]),C=V(n[0]-c[0],i[0]-n[0],r),P=V(n[2]-c[2],i[2]-n[2],r),D=Math.atan2(P,C),_=Math.pow(Math.sin(Math.PI*Math.pow(r,.83)),w<1?.77:.61),E=s*(_+.19*u);for(let L=-2;L<=2;L++){const T=L/2,I=E*T;x(p*(z[0]-Math.sin(D)*I),z[1]+I*(f-.26*T),z[2]+Math.cos(D)*I,T,r,w,l)}}m(h,k,4)}for(const p of[-1,1]){const w=[[4.29,-1.27],[4.17,-.62],[4.1,-.01],[3.96,.5],[3.67,.93],[3.38,1.25],[3.1,1.5],[2.76,1.64],[2.43,1.7],[2.12,1.75]];w.forEach(([l,c],n)=>{const i=n/(w.length-1);g(p,0,i,[1.71-i*.9,.041-.042*i,-.53+.58*i],[2.82-i*1.1,.02,-.52+1.44*i],[l,.25-.47*i,c],.276+i*.018,.1)});for(let l=0;l<10;l++){const c=l/9;g(p,0,1-c,[1.18-c*1.12,.04,-.3],[1.7-1.61*c,.014,.68],[1.94-1.61*c,-.17+.09*c,1.72-.52*c*c],.194,-.14)}for(let l=0;l<2;l++){const c=l?15:18;for(let n=0;n<c;n++){const i=n/(c-1),s=.06+i*1.87,f=-.26-.34*Math.sin(i*1.9),h=.131+l*.071,k=l?.6:1.14;g(p,1+l,i,[s*.8,h,f],[s+i*.38,h+.062,f+k*.39],[s+.24+i*(l?.38:.98),h-.05,f+k*(1.16-.34*i*i)],l?.144:.17,.12)}}g(p,3,0,[.04,.2,-.27],[1.3,.29,-.77],[2.31,.166,-.57],.061),g(p,3,1,[1.74,.153,-.52],[3.18,.22,-.79],[4.58,.49,-1.6],.03),g(p,3,.4,[1.72,.142,-.34],[3.33,.134,-.26],[4.55,.268,-.48],.021);for(let l=0;l<4;l++){const c=l/3;g(p,4,c*p,[.045,-.012-.044*c,.37],[.4+c*.74,-.03-.18*c,1.88],[.4+c*1.58,-.33+.42*c,3.39-1.13*c],.195-c*.059,c*p*.37)}g(p,5,p*.51,[.05,-.12,.4],[.57,-.23,2.56],[1.66,-.39,4.34],.128,.29),g(p,6,p,[.12,0,.7],[1.15,-.36,2.58],[2.45,.06,3.76],.043),g(p,6,p*.39,[.03,.043,.36],[.06,-.054,2.6],[.52,-.38,4.15],.023);for(let l=0;l<5;l++){const c=l/4;g(p,1,c,[.065,.413-c*.05,-.45+c*.42],[.28,.39-c*.083,.06+c*.26],[.29+c*.16,.32-c*.16,.32+c*.44],.092)}g(p,7,p,[.046,.63,-.94],[.144,.98,-.82],[.267,1.29,-.28],.039),g(p,7,p*.41,[.04,.62,-.89],[.19,.93,-.67],[.359,1.1,.021],.028)}g(1,7,.1,[0,.63,-.91],[.02,1.1,-.72],[0,1.44,-.35],.041),g(1,4,.1,[.03,.23,.23],[0,.07,1.86],[.014,-.23,3.14],.158);const y=[[-1.38,.481,.003,.006],[-1.14,.537,.109,.087],[-1.012,.562,.156,.136],[-.88,.555,.171,.173],[-.73,.485,.15,.169],[-.58,.329,.144,.212],[-.36,.18,.245,.26],[-.112,.068,.319,.299],[.157,.054,.34,.266],[.426,.002,.292,.203],[.71,-.023,.216,.126],[.96,-.116,.096,.049],[1.23,-.17,.004,.008]],b=e.length/3;y.forEach(([p,w,l,c],n)=>{for(let i=0;i<=24;i++){const s=(i/12-1)*Math.PI;x(Math.sin(s)*l,w+Math.cos(s)*c,p,s/Math.PI,n/(y.length-1),8,1)}}),m(b,y.length-1,24);const M=new pe;return N(M,"position",e,3),N(M,"uv",o,2),N(M,"plume",a,2),M.setIndex(d),M}function gs(e,o){const a={beat:F(.73),strength:F(.144),bank:F(0),speed:F(0),heat:F(0)},d=new ie(us(),new re({uniforms:{...o,...a},vertexShader:hs,fragmentShader:vs,side:he}));e.add(d);const x=ps(e,o),m=Array.from({length:4},()=>new ne);return(g,y,b,M,p,w)=>{const l=o.time.value,c=o.rush.value;a.beat.value+=g*(2.26+y*2.71+M*.7-c*1.9),a.strength.value=q(a.strength.value,.123+y*(.112+M*.102-c*.108),4.6,g),a.bank.value=b,a.speed.value=y+c*1.65,a.heat.value=p,d.scale.set(1+o.blaze.value*.39,1+o.blaze.value*.23,1+o.blaze.value*.28),d.position.copy(o.bird.value),d.position.y+=Math.sin(l*1.8)*.062-Math.cos(a.beat.value)*.054,d.rotation.set(.227+M*.17+.032*Math.sin(l*1.27),-.31*b,-.66*b+.041*Math.sin(l*1.31),"YXZ"),d.updateMatrixWorld();const n=a.strength.value,i=a.beat.value+1.27*.25;for(let s=0;s<2;s++){const f=s*2-1,h=.32+Math.sin(i)*n-b*f*.08,k=-.091+Math.sin(i-.62)*n*1.18,t=.49+Math.sin(i-1.23)*n*1.31,r=1.34*Math.cos(h)+.96*Math.cos(k)+1.99*Math.cos(t),u=.25+1.34*Math.sin(h)+.96*Math.sin(k)+1.99*Math.sin(t)+1.27*(.13+.061*4.29);m[s].set(f*r,u,-1.27+a.speed.value*.18*4.29).applyMatrix4(d.matrixWorld);const z=Math.sin(l*3-2.17*2.6+f*1.02);m[s+2].set(f*1.66+z*.66-b*.93,-.39+Math.sin(l*3.6-2.17*2.4+f*1.53)*.19+a.speed.value*.18,4.34+z*.072).applyMatrix4(d.matrixWorld)}x(m,w,y,p)}}const xs=`
varying vec2 vUv;
varying vec3 vPos;
uniform float riding;
void main(){
  float d = -vPos.z;
  float fade = smoothstep(-8.,8.,d)*(1.-smoothstep(95.,210.,d));
  fade *= smoothstep(0.,.045,min(vUv.y,1.-vUv.y));
  float x = vUv.x*2.-1.;
  float z = vUv.y*38.-time*3.;
  float thread = x+.055*sin(z+x*6.);
  float filament = pow(max(0.,cos(thread*19.+.42*sin(z))),16.);
  float pulse = .5+.5*sin(z*1.8+thread*4.);
  float edge = exp(-abs(abs(thread)-.72)*34.);
  float soft = 1.-smoothstep(.24,1.,abs(x));
  vec3 color = mix(vec3(.024,.68,.75),vec3(.56,1.,.97),filament+edge);
  color = mix(color,vec3(1.,.95,.55),riding*.5*pulse);
  gl_FragColor = vec4(color,fade*(soft*(.21+filament*(.18+.58*pulse))+edge*.85));
}`;function ys(e,o){const d=new ee(1,1,1,96),x=F(0),m=$(d,{...o,riding:x},xs,void 0,{side:he,transparent:!0,depthWrite:!1});m.frustumCulled=!1,e.add(m);let g;return y=>{const b=y.time>0&&y.rings[y.index]?.stream;if(m.visible=!!b,!!b){if(b!==g){g=b;const M=d.attributes.position;for(let p=0;p<=96;p++){const w=1-p/96,{x:l,y:c,z:n}=b(w),i=2.3*Math.sin(2*Math.PI*w);M.setXYZ(2*p,l-4,c-i,-n),M.setXYZ(2*p+1,l+4,c+i,-n)}M.needsUpdate=!0}m.position.z=y.distance,x.value=y.surfing}}}function bs(){let e,o,a,d,x,m=!0,g=0,y=0;const b=c=>220*2**(c/12);function M(){if(!m||!window.AudioContext)return;if(e){e.resume();return}const c=e=new AudioContext;o=c.createGain(),o.gain.value=.44,o.connect(c.destination);const n=c.createDelay();n.delayTime.value=.37;const i=c.createGain();i.gain.value=.29,n.connect(i),i.connect(n),i.connect(o),a=c.createGain(),a.connect(n),a.connect(o);const s=c.createBuffer(1,2*c.sampleRate,c.sampleRate),f=s.getChannelData(0);for(let k=0;k<f.length;k++)f[k]=Math.random()*2-1;const h=c.createBufferSource();h.buffer=s,h.loop=!0,d=c.createBiquadFilter(),d.type="lowpass",d.frequency.value=405,x=c.createGain(),x.gain.value=.147,h.connect(d).connect(x).connect(o),h.start()}function p(c,n,i,s,f="sine",h=.009,k=1){if(!m||!e)return;const t=e.currentTime+i,r=e.createOscillator(),u=e.createGain();r.type=f,r.frequency.setValueAtTime(c,t),r.frequency.exponentialRampToValueAtTime(c*k,t+s),u.gain.setValueAtTime(0,t),u.gain.linearRampToValueAtTime(n,t+h),u.gain.exponentialRampToValueAtTime(1e-4,t+s),r.connect(u).connect(a),r.start(t),r.stop(t+s+.05)}function w(c,n,i=0){const s=b(c);p(s,n,i,2.22,"triangle",.007,.997),p(s*2.003,n*.54,i,.89),p(s*3.013,n*.34,i,.43),p(s*4.008,n*.12,i,1.47)}function l(c){e&&(o.gain.cancelScheduledValues(e.currentTime),o.gain.setTargetAtTime(m&&c?.44:0,e.currentTime,.045))}return{begin(){M(),l(!0),g=y=0,[-5,2,7,14].forEach((c,n)=>w(c,.137,n*.095))},setActive:l,toggle(c){return m=!m,c&&M(),l(c),m},loop(c,n,i,s,f,h){if(!e||!m||(x.gain.setTargetAtTime(.147+f*.14,e.currentTime,.105),d.frequency.setTargetAtTime(386+Math.abs(i)*560+s*1410+f*1660+64*Math.sin(c*1.6),e.currentTime,.08),c<y))return;const k=[-12,-17,-21,-19,-12,-17,-21,-14][Math.floor(g/8)%8],t=[0,7,12,14,16,19,14,12,7,9,14,16,19,21,24,19];g%8===0&&(p(b(k),.24,0,5.2,"sine",.18),p(b(k+7),.109,0,5.1,"sine",.49),p(107,.18,0,.78,"sine",.018,.35)),(g%4!==3||h)&&w(t[g%16]-(n>.5?12:0),g%4===0?.093:.057),g++,y=c+(h?.244:n>.53?.444:.361)},hit(c,n){const i=[7,9,12,14,16,19,21,24][(c-1)%8];w(i,.21),n&&(p(b(i+12),.126,.034,2.3),w(i+7,.09,.093)),p(186,.27,0,.51,"sine",.014,.26),p(134,.17,.06,1.3,"sine",.14,3.05),w(i+12,.096,.32)},cue(c){if(c==="fall"){if(!e||!m)return;x.gain.setTargetAtTime(0,e.currentTime,.04),l(!0),o.gain.setTargetAtTime(0,e.currentTime+.94,.05),p(348,.37,0,.84,"triangle",.02,.12),p(108,.48,.08,.92,"sine",.04,.27)}else c==="hurt"?(p(154,.38,0,.34,"triangle",.005,.31),p(76,.42,.05,.37,"sine",.006,.43)):c==="skim"?(p(640,.22,0,.26,"sine",.012,2.14),p(1390,.12,.07,.35,"sine",.01,1.28)):c==="bank"?(p(880,.21,0,.55),p(1320,.18,.08,.66)):c==="reborn"?(p(94,.45,0,1.35,"triangle",.03,6),p(311,.25,.29,1.06,"sine",.08,4.16)):c==="blaze"?(p(110,.32,0,1.16,"sawtooth",.16,4),p(660,.19,.14,1.15,"sine",.19,2)):c==="smash"&&(p(97,.47,0,.35,"triangle",.008,.19),p(412,.21,0,.27,"triangle",.012,2.7))},collect(){p(1174,.12,0,.44),p(1760,.09,.07,.6)},end(){[-12,0,7,12,16,19,24,28].forEach((n,i)=>w(n,.177,i*.113))}}}const ws=le+`
attribute vec3 ink;
attribute vec3 surface;
varying vec3 pigment;
varying vec3 world;
varying vec3 detail;
void main(){
  vec3 p=position;
  detail=surface;
  pigment=ink;
  if(surface.x>1.5){
    float f=surface.y;
    float phase=2.8*time+p.x*.63-f*7.;
    p.x+=f*(.8+sin(phase)*.88);
    p.y+=f*f*(.19*sin(time*3.+p.x)-.3);
    p.z+=f*f*2.7+sin(phase*1.41)*f*.61;
  }
  vec4 w=modelMatrix*vec4(p,1.);
  world=w.xyz;
  gl_Position=projectionMatrix*viewMatrix*w;
}`,Ms=`
varying vec3 pigment;
varying vec3 world;
varying vec3 detail;
void main(){
  vec3 n=normalize(cross(dFdx(world),dFdy(world)));
  float edge=pow(1.-abs(dot(n,normalize(cameraPosition-world))),2.);
  float light=.68+.19*n.y-.31*n.x*sign(world.x);
  float grain=noise(world.xy*vec2(4.,1.3)+world.z)*.16;
  vec3 c=pigment*(light+grain);
  c+=vec3(.69,.29,.06)*edge*(.24+pigment.r*.37);
  if(detail.x>.5&&detail.x<1.5){
    c=pigment*(1.1+.5*detail.y)+vec3(.18,.23,.044)*(.82+.18*sin(7.*time+world.x));
  }
  if(detail.x>1.5){
    vec2 cloth=vec2(detail.z,detail.y);
    float x=abs(cloth.x);
    float y=cloth.y;
    float seal=abs(length(vec2(x,(y-.375)*5.7))-.237);
    float flare=abs(.52-x*.12-y);
    float ray=abs(.6-x*.38-y);
    float arrow=abs(x*.38+abs(y-.38)-.135);
    float ornament=max(1.-smoothstep(.009,.031,seal),1.-smoothstep(.003,.011,arrow));
    ornament=max(ornament,(1.-smoothstep(.001,.005,min(flare,ray)))*(1.-smoothstep(.16,.27,x)));
    c=mix(c,vec3(1.,.661,.17),ornament*.91);
    c+=.16*pigment*sin(y*22.+time*2.);
  }
  if(detail.x<.5&&pigment.r>.6&&pigment.g<.26){
    float band=abs(fract(world.y*.73)-.5);
    float pattern=sin(atan(n.z,n.x)*8.+world.y*1.1);
    c+=vec3(.143,.033,.014)*pow(max(0.,cos(pattern*5.+band*9.)),6.);
  }
  c=inMist(c,world);
  if(detail.x>.5&&detail.x<1.5)c+=vec3(.58,.26,.035)*night;
  float d=length(world-cameraPosition);
  c=mix(c,haze((world.x-cameraPosition.x)/d),smoothstep(110.,218.,d)*.84);
  gl_FragColor=vec4(c,1.);
}`,se=1390154,Be=3429225,J=5575713,oe=13381145,tt=16205593,j=16756537,O=9916453,zs=1213317,Ge=1140082,ze=1057588;function st(e){const o=[],a=[],d=[],x=[],m=new jt;function g(n,i,s,f,h,k=0,t=0,r=t,u=0,z=0){const C=o.length/3;o.push(...n,...i,...s,...f),m.setHex(h,Xt);for(let P=0;P<4;P++)a.push(m.r,m.g,m.b);d.push(k,t,u,k,t,z,k,r,z,k,r,u),x.push(C,C+1,C+2,C,C+2,C+3)}function y(n,i,s,f=10,h=0){const k=(t,r)=>{const[u,z]=s[t],C=(r+.5)*Math.PI*2/f;return[n+Math.cos(C)*z,u,i+Math.sin(C)*z]};for(let t=0;t<s.length-1;t++)for(let r=0;r<f;r++)g(k(t,r),k(t,r+1),k(t+1,r+1),k(t+1,r),s[t][2],h,t%2,(t+1)%2)}function b(n,i,s,f,h,k,t){const r=n-f/2,u=n+f/2,z=i-h/2,C=i+h/2,P=s-k/2,D=s+k/2;g([r,z,D],[u,z,D],[u,C,D],[r,C,D],t),g([r,z,P],[r,z,D],[r,C,D],[r,C,P],t),g([u,z,D],[u,z,P],[u,C,P],[u,C,D],t),g([r,z,P],[u,z,P],[u,z,D],[r,z,D],t),g([r,C,D],[u,C,D],[u,C,P],[r,C,P],t)}function M(n,i,s,f){const h=(k,t,r)=>[i+k*f,t*f,r];y(n,s,[h(-1.65,.018,J),h(-.98,.088,tt),h(-.78,.08,j),h(-.62,.026,O),h(-.53,.26,j),h(-.44,.3,oe),h(.44,.3,O),h(.49,.32,j),h(.56,.01)],8),y(n,s,[h(-.44,.303,16736561),h(-.22,.45,16756275),h(.25,.45,16738597),h(.44,.303)],10,1)}function p(n,i,s,f,h){const k=[[-.5,-.45,O],[-.45,-.42,j],[-.42,.42,oe],[.42,.45,j],[.45,.5,O]];for(const[t,r,u]of k){const z=(C,P)=>[n+h*P,i-f*C+Math.abs(P)*C*.61,s];for(let C=0;C<24;C++){const P=C/24,D=(C+1)/24;g(z(P,t),z(P,r),z(D,r),z(D,t),C===20||C===22?j:u,2,P,D,t,r)}}}function w(n,i,s){y(n,0,[[i,.56*s,se],[i+.23*s,.54*s,O],[i+.4*s,.33*s,j],[i+.69*s,.44*s,j],[i+1.09*s,.179*s,O],[i+1.4*s,.25*s,j],[i+2.46*s,.002]],8)}function l(n,i){const s=e?16.7:6.3;y(n,0,[[-1,2.37,ze],[.29,2.37,Be],[.56,2.09,se],[.62,2.09,ze],[.7,1.85,j],[.76,1.85,se],[.86,1.58,Be],[1.43,1.35,ze],[1.56,1.38,j],[1.65,1.31,se],[1.99,1.07,Be],[2.11,1.21,O],[2.21,1.19,j],[2.28,.97,oe],[2.55,.92,O],[2.68,.91,oe],[s-1.65,.78,O],[s-1.58,.87,j],[s-1.48,.88,J],[s-.8,.83,j],[s-.72,.97,se],[s-.46,1.25,O],[s-.32,1.31,j],[s-.21,1.35,oe],[s,1.36,se],[s,.01]],12);for(let f=0;f<8;f++){const h=Math.PI*f/4;y(n+.87*Math.cos(h),.87*Math.sin(h),[[2.66,.026,O],[s-1.65,.022]],4)}if(!e){y(n,0,[[s,.91,16286498],[s+1.23,.84,16761675],[s+2.07,.85]],8,1);for(let f=0;f<8;f++){const h=Math.PI*(f+.5)/4;y(n+Math.cos(h),Math.sin(h),[[s,.099,J],[s+2.15,.087]],6)}y(n,0,[[s+1.94,1.07,O],[s+2.09,1.46,oe],[s+2.25,1.48,ze],[s+2.41,2.12,j],[s+2.51,2.13,Ge],[s+2.61,1.62,se],[s+3.24,.5,j],[s+3.32,.53,Ge],[s+3.39,.02]],8),w(n,s+3.26,.54),y(n,0,[[s+.11,1.08,J],[s+.17,1.08,O],[s+.24,1.06,J],[s+.27,1.06]],8),y(n,0,[[s+1.7,1.05,J],[s+1.77,1.04,O],[s+1.83,1.05]],8),b(n,s-.41,0,5.8,.155,.155,O);for(let f=0;f<6;f++){const h=f*Math.PI/3,k=Math.cos(h),t=Math.sin(h);for(const r of[-1,1]){const u=(z,C)=>[n+k*.84-z*t,s+1.05+C,t*.84+k*z];g(u(-.035,r*.5),u(.032,r*.61),u(.36,0),u(.27,0),J),g(u(.035,r*.5),u(-.032,r*.61),u(-.36,0),u(-.27,0),J)}}p(n+1.97*i,s-.44,0,4.73,.92),y(n-2.59*i,0,[[s-1,.027,J],[s-.38,.035]],4),M(n-2.59*i,s-1.13,0,.94)}}if(e){let n=function(s,f,h,k){for(const t of[-1,1]){const r=(u,z)=>{const C=u/40-1,P=k*.4*Math.pow(Math.abs(C),5),D=k*(.61*(1-z)**2);return[s+C*h*(.936+.064*z),f+D+P*(.91+.31*z),z*k*t]};for(let u=0;u<80;u++){for(let z=0;z<4;z++)g(r(u,z/4),r(u+1,z/4),r(u+1,(z+1)/4),r(u,(z+1)/4),u%2?Ge:se);for(const z of[0,1]){const C=r(u,z),P=r(u+1,z),D=z===0?.25:-.13;g(C,P,[P[0],P[1]+D,P[2]],[C[0],C[1]+D,C[2]],j)}}}};for(const s of[-1,1]){const f=s*15.6;l(f,s),b(f,17.5,0,2.22,3.01,1.81,oe),b(f,17.56,0,8.5,.44,1.62,O),n(f,17.93,5.6,2.3),w(f,19.38,.82),p(f+s*2.42,17.45,0,13.6,2.23),M(f-s*2.59,15.59,0,2.08),M(f+s*3.9,16.27,0,1.38);for(let h=0;h<5;h++)b(s*(14.84-h*.57),14.2+h*.48,0,.58,1.48,1.17,oe),b(s*(14.84-h*.57),13.58+h*.48,.69,.81,.11,.21,j)}b(0,16.99,0,31.65,1.04,1.48,J),b(0,16.44,0,31.65,.105,1.58,j),b(0,17.6,0,31.65,.55,1.69,zs),b(0,18.01,0,33.62,.27,1.83,tt);for(let s=-11;s<=11;s++)b(s*1.13,17.11,.94,.18,.84,.33,O),b(s*1.13,18.2,.92,.26,.63,1.12,oe);n(0,18.3,16.1,3.27),w(0,20.31,1.12);const i=(s,f,h)=>[s*Math.cos(f),17.5+s*Math.sin(f),h];for(let s=0;s<48;s++){const f=s*Math.PI/24,h=(s+1)*Math.PI/24;for(const[k,t,r,u]of[[0,1.53,1.98,se],[1.31,1.42,2.01,j],[.8,.9,2.02,O],[0,.64,2.05,j]])g(i(k,f,r),i(k,h,r),i(t,h,r),i(t,f,r),u);s%2===0&&g(i(.74,f-.08,2.04),i(1.21,f,2.04),i(.74,f+.08,2.04),i(.73,f,2.04),j)}for(const s of[-1,1])for(let f=0;f<6;f++){const h=1.19+f*1.32,k=16.66+f*.043;g([s*h,k,1.51],[s*(h+1.02),k+.12,1.51],[s*(h+3.2),17.74,1.51],[s*(h+1.41),17.45,1.51],f%2?j:O)}for(let s=-2;s<=2;s++)y(s*4.5,.17,[[16.19,.029,J],[16.49,.029]],4),M(s*4.5,15.77,.17,1.08)}else l(0,1);const c=new pe;return N(c,"position",o,3),N(c,"ink",a,3),N(c,"surface",d,3),c.setIndex(x),c}function ks(e,o){const a=st(!1),d=st(!0),x=$(a,o,Ms,ws,{side:he}).material,m=[],g=new ee(12,12).rotateX(-Math.PI/2),y=$(g,o,`
    varying vec2 vUv;
    void main(){
      vec2 p=(vUv-.5)*12.;
      float d=length(p)+.145*noise(p*4.+time);
      float ridge=sin(d*8.-time*3.8+sin(atan(p.x,p.y)*4.));
      float ripple=exp(-12.*abs(d-2.54))+.41*pow(max(ridge,0.),8.)*exp(-.75*(d-2.4));
      float fade=smoothstep(2.3,2.47,d)*(1.-smoothstep(4.,5.2,d));
      gl_FragColor=vec4(.69,.91,.85,fade*ripple*.78);
    }`,void 0,{transparent:!0,blending:Pe,depthWrite:!1}).material;function b(w){const l=new ie(w,x);for(const c of w===a?[0]:[-15.6,15.6]){const n=new ie(g,y);n.position.set(c,.042,0),l.add(n)}m.push(l),e.add(l)}for(let w=0;w<2;w++){for(let l=0;l<6;l++)b(a);for(let l=0;l<3;l++)b(d)}function M(w,l,c,n){const i=m[w];i.visible=c>-320&&c<50,i.position.set(l,0,c),i.scale.set(l<0?-n:n,n,n)}function p(w,l){if(!w)return;const c=o.travel.value-w.z;if(w.view==="塔"||w.view==="灯")for(let n=0;n<3;n++){const i=17+4*n,s=c-32-n*(29+n*9);M(l+n*2,-i,s,1.23-n*.1),M(l+n*2+1,i,s,1.23-n*.1)}else w.view==="阙"&&(M(l+6,0,c-38,1.34),M(l+7,0,c-94,1.54),M(l+8,0,c-159,1.84))}return(w,l)=>{for(const c of m)c.visible=!1;p(w,0),p(l,9),!l&&o.travel.value<155&&(M(9,-21,o.travel.value-106,1.07),M(10,21,o.travel.value-106,1.07))}}const Cs=le+`
attribute vec4 seat;
varying vec2 coord;
varying float brightness, age;
void main(){
  float seed=seat.w*22.;
  float t=time*.7+seed;
  vec3 center=seat.xyz;
  center.z=mod(center.z+travel+557.-22.,557.)-535.;
  center.x+=sin(t*.53+seat.y)*1.92;
  center.y+=sin(t+seat.x)*.42+2.1*sin(t*.36)+3.;
  age=seed;
  brightness=(.94+.06*sin(t*8.))*smoothstep(-210.,-70.,center.z)*(1.-smoothstep(-5.,16.,center.z));
  coord=uv;
  vec3 p=position*seat.w;
  #ifdef PAPER
    float angle=seed+sin(t*.73)*.83;
    p.xz=mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*p.xz;
    float sway=.18*sin(t*1.4);
    p.xy=mat2(cos(sway),sin(sway),-sin(sway),cos(sway))*p.xy;
  #else
    p.z+=.62*seat.w;
  #endif
  gl_Position=projectionMatrix*viewMatrix*vec4(center+p,1.);
}`,Ps=`
varying vec2 coord;
varying float brightness, age;
void main(){
  if(brightness<.012)discard;
  vec2 uv=coord;
  #ifdef PAPER
    float h=uv.y;
    float rib=smoothstep(.84,.99,cos(uv.x*50.265));
    float flame=smoothstep(.05,.67,h)*(1.-smoothstep(.72,1.12,h)*.7);
    float rim=smoothstep(.028,.042,h)*(1.-smoothstep(.963,.982,h));
    vec3 paper=mix(vec3(1.,.13,.011),vec3(1.,.84,.415),flame);
    float band=min(abs(h-.124),abs(h-.905));
    paper+=vec3(.41,.29,.104)*exp(-band*130.);
    float emblem=abs(fract(uv.x*4.)-.5)*.78+abs(h-.51);
    paper=mix(paper,vec3(1.,.285,.038),.66*(1.-smoothstep(.007,.034,abs(emblem-.185))));
    paper.rg+=.08*sin(age+uv.x*7.);
    paper*=.98+.02*sin(uv.y*151.);
    paper=mix(paper,vec3(.66,.093,.014),rib*.36);
    paper=mix(vec3(.74,.138,.041),paper,rim);
    paper+=vec3(.42,.187,.082)*smoothstep(.79,.94,h);
    gl_FragColor=vec4(paper,brightness);
  #else
    float d=length((uv-.5)*vec2(2.,1.83));
    float glow=exp(-d*5.)*.78+exp(-d*d*65.)*.32;
    glow*=1.-smoothstep(.78,1.,d);
    gl_FragColor=vec4(vec3(1.,.37+.1*sin(age),.035),glow*brightness);
  #endif
}`;function As(e,o){const a=ve(954),d=[];for(let M=0;M<1050;M++){const p=M%2?1:-1,w=a(),l=w*w*45,c=(l<14?13:1)+Math.pow(a(),1.46)*58;d.push(p*c,l,-(395+a()*557),.38+Math.pow(a(),2)*1.14)}const x=new ct(new Float32Array(d),4);function m(M,p){const w=new rt().copy(M);w.setAttribute("seat",x),w.instanceCount=x.count;const l=new ie(w,new re({vertexShader:Cs,fragmentShader:Ps,defines:p?{PAPER:1}:{},uniforms:o,transparent:!0,blending:p?qt:Pe,depthWrite:p}));return l.frustumCulled=!1,l.renderOrder=p?-2:-1,e.add(l),l}const g=m(new Yt(.56,.38,1.42,8,1,!0),!0),y=m(new ee(6,6),!1),b=new ie(new ee(5,5),new re({uniforms:o,transparent:!0,depthWrite:!1,vertexShader:`varying vec2 coord;
    void main(){
      coord=uv;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,fragmentShader:`varying vec2 coord;
    uniform float time;
    void main(){
      vec2 p=(coord-.5)*2.;
      float r=length(p);
      float aura=exp(-r*4.)*(1.+.18*sin(time*7.));
      p.x=abs(p.x);
      float shell=1.-smoothstep(.18,.21,max(p.x+.21*abs(p.y),abs(p.y)*.78));
      float rim=step(abs(abs(p.y)-.235),.025)*step(p.x,.18);
      float tassel=step(abs(p.x-.06),.021)*step(-.49,p.y)*step(p.y,-.23);
      float star=1.-smoothstep(.07,.105,p.x+abs(p.y)*.6);
      vec3 c=mix(vec3(.01,.91,.79),vec3(.1,.56,.63),shell);
      c=mix(c,vec3(1.,.96,.65),max(star,rim+tassel));
      gl_FragColor=vec4(c+aura*.56,max(max(shell,rim+tassel),aura*1.6));
    }`}));return b.renderOrder=2,e.add(b),(M,p)=>{g.visible=y.visible=M===1||M===4,b.visible=!!p&&!p.taken&&p.z>o.travel.value-2&&p.z<o.travel.value+115,b.visible&&b.position.set(p.x,p.y,o.travel.value-p.z)}}const ot=`
varying vec2 coord;
void main(){
  coord=uv;
  gl_Position=vec4(position.xy,0.,1.);
}`,Ds=`
uniform sampler2D source;
uniform vec2 stepUV;
uniform float cutoff;
varying vec2 coord;
vec3 tap(float n){
  vec3 p=texture2D(source,coord+n*stepUV).rgb;
  float light=dot(p,vec3(.47,.43,.1));
  return p*mix(1.,smoothstep(.55,.97,light),cutoff);
}
void main(){
  vec3 c=tap(0.)*.227027;
  c+=(tap(1.384615)+tap(-1.384615))*.316216;
  c+=(tap(3.230769)+tap(-3.230769))*.070270;
  gl_FragColor=vec4(c,1.);
}`,Ss=`
uniform sampler2D sceneImage, soft;
varying vec2 coord;
void main(){
  vec2 q=coord-.5;
  vec3 color=texture2D(sceneImage,coord).rgb;
  vec3 light=texture2D(soft,coord).rgb;
  float edge=smoothstep(.14,.78,length(q));
  color=mix(color,light,.035);
  color+=light*vec3(.99,.67,.382)*(.27+.19*night+.25*flash+.047*rising)*(max(vec3(0.),1.-color*.79));
  color*=1.-edge*vec3(.28,.255,.199);
  color+=vec3(.28,.15,.036)*edge*flash;
  if(streak>.01){
    float lane=atan(q.y,q.x)*51.;
    float ray=pow(noise(vec2(lane,length(q)*3.-time*5.)),5.);
    color+=vec3(1.,.86,.54)*smoothstep(.29,.7,length(q))*ray*streak*.74;
  }
  // Soft shoulder in the painted display space. Preserve the colour of hot gold.
  vec3 excess=max(color-.79,0.);
  color=min(color,.79)+.21*excess/(.21+excess);
  float grain=(hash(gl_FragCoord.xy+fract(time)*79.)-.5)*.019;
  gl_FragColor=vec4(color+grain,1.);
}`;function Fs(e,o){const a=e.extensions.has("EXT_color_buffer_float")?Rt:Ot,d=new je(4,4,{type:a}),x=new je(4,4,{type:a,depthBuffer:!1}),m=x.clone(),g=new ee(2,2),y=new Wt(-1,1,1,-1,0,1),b=new lt,M=F(d.texture),p=F(1),w=$(g,{...o,source:M,cutoff:p,stepUV:F(b)},Ds,ot,{depthTest:!1,depthWrite:!1}),l=$(g,{...o,sceneImage:F(d.texture),soft:F(m.texture)},Ss,ot,{depthTest:!1,depthWrite:!1});return{frame:d,resize(c,n){d.setSize(c,n),x.setSize(Math.ceil(c/4),Math.ceil(n/4)),m.setSize(x.width,x.height)},show(){b.set(1.6/x.width,0),p.value=1,M.value=d.texture,e.setRenderTarget(x),e.render(w,y),b.set(0,1.6/x.height),p.value=0,M.value=x.texture,e.setRenderTarget(m),e.render(w,y),e.setRenderTarget(null),e.render(l,y)}}}const Ls=le+`
attribute vec4 seed;
varying vec3 tint;
uniform float soar, lights, count;
uniform vec3 formation;
void main() {
  float id=seed.w;
  float side=mod(id,2.)*2.-1.;
  bool spirit=id<count;
  float wing=abs(position.x);
  float beat=time*(4.+seed.z*2.8)+seed.x*7.;
  float bend=.06+.62*sin(beat-wing*.89);
  vec3 p=position;
  p.y+=wing*bend+.23*sin(wing*3.);
  p.x*=cos(bend);
  vec3 origin;
  float yaw;
  float size;
  if(spirit) {
    float f=clamp((soar-.6*seed.y)/3.9,0.,1.);
    float surge=sin(f*3.14159);
    float span=(5.+seed.x*19.)*(.47+.52*surge);
    origin=vec3(side*span,1.+f*(34.+seed.y*9.)+surge*(seed.z*14.-3.),6.-f*(55.+seed.x*38.));
    yaw=side*(.04+surge*.24);
    size=(id<lights?1.:0.)*smoothstep(0.,.24,f)*(1.4+seed.y);
    float lum=.5+.5*sin(beat+wing*2.);
    tint=mix(vec3(1.,.29,.08),vec3(1.,.99,.7),.3+wing*.53+lum*.23);
  } else {
    float group=step(count+12.,id);
    float rank=mod(id,12.);
    float world=mod(time*6.6+group*120.+77.,260.)-130.;
    origin=vec3((world-rank*2.25)*(1.-2.*group),24.+group*9.+side*rank*.55+sin(time*.63+rank*.42)*1.3+seed.x*2.,-96.-side*rank*2.1-seed.y*6.);
    yaw=-1.02+2.04*group;
    size=.96+seed.y*.66;
    tint=mix(vec3(.26,.132,.127),vec3(.56,.272,.139),seed.y);
    tint=mix(tint,vec3(1.,.714,.34),night*.78);
    if(group<.5 && formation.z>-180. && formation.z<220.){
      float z=formation.z;
      float lift=smoothstep(28.,125.,z);
      float spread=4.2+rank*1.42+lift*12.;
      origin=vec3(formation.x+side*spread,formation.y+side*.65+rank*.36+lift*17.+sin(beat*.55)*.37,
                  -55.+z*.45+rank*1.55);
      size*=1.42*smoothstep(-180.,-112.,z)*(1.-smoothstep(129.,220.,z));
      yaw=side*(.04+.54*lift);
      tint=mix(vec3(.19,.054,.025),vec3(1.,.65,.21),.09+.24*night+pow(wing,4.)*.7);
    }
  }
  p.xz=mat2(cos(yaw),-sin(yaw),sin(yaw),cos(yaw))*p.xz;
  origin.y-=.16*sin(beat-.46);
  gl_Position=projectionMatrix*viewMatrix*vec4(origin+size*p,1.);
}`;function Ts(e,o){const a=new rt,d=[],x=(l,c,n)=>d.push(...l,...c,...n);for(const l of[-1,1]){const c=[0,.015,-.2],n=[l*.44,0,-.26],i=[l*.41,0,.16],s=[0,-.071,.24],f=[l,.099,.24];x(c,n,i),x(c,i,s),x(n,i,f),x(i,[l*.53,.02,-.16],[l*.88,.08,.35]),x([0,.015,-.52],[l*.132,-.03,.01],s),x([0,-.019,.08],[l*.123,-.097,.5],[0,-.034,.41])}N(a,"position",d,3);const m=ve(108),g=[],y=90;a.instanceCount=y+24;for(let l=0;l<a.instanceCount;l++)g.push(m(),m(),m(),l);a.setAttribute("seed",new ct(new Float32Array(g),4));const b=F(0),M=F(0),p=F(new ne),w=new ie(a,new re({uniforms:{...o,soar:b,lights:M,formation:p,count:F(y)},vertexShader:Ls,fragmentShader:"varying vec3 tint;void main(){gl_FragColor=vec4(tint,1.);}",side:he}));return w.frustumCulled=!1,e.add(w),(l,c,n,i)=>{const s=n?.view==="雁"&&o.travel.value-n.z<220?n:i;s?.view==="雁"?p.value.set(s.x,s.y+1.3,o.travel.value-s.z):p.value.z=-200,b.value=l,M.value=c}}const yt=3.5,bt=3,Es=4,Is=[0,100,300,600];function _s(e){const o={level:e,...Qt(e),leg:0,index:0,distance:0,time:0,x:0,y:Z,aimX:0,aimY:Z,vx:0,vy:0,drift:0,wind:0,combo:0,bestCombo:0,score:0,caught:0,perfects:0,lamps:0,misses:0,waveIndex:0,fire:0,skims:0,smashes:0,launches:0,feathers:bt,safe:0,blaze:0,blazes:0,reborn:!1,fallen:!1,floor:0,events:[],surfing:0,surfTime:0,ringBoost:0,perfectRush:!1,perfectBonus:0,rush:0,dive:0,skim:0,speed:0,done:!1};return e===R&&ut(o),o.chapter=o.rings[0].chapter,o}function Xe(e,o,a){e.aimX=Q(o,-me,me),e.aimY=Q(a,Ye,qe)}function wt(e){if(!e.done||e.fallen||e.level===R)return 0;const{two:o,three:a}=dt(e.level);return e.score>=a&&!e.reborn?3:e.score>=o?2:1}function Mt(e,o){const a=Is[e.fire]*(o?2:1);return e.score+=a,e.fire=0,a}function zt(e,o){e.safe||e.blaze||(e.fire=0,e.combo=0,e.perfectRush=!1,e.safe=1.6,e.feathers--,e.feathers>0?e.events.push({type:"hurt",cause:o}):e.reborn?(e.fallen=e.done=!0,e.events.push({type:"fall"})):(e.reborn=!0,e.feathers=2,e.safe=3,e.events.push({type:"reborn"})))}function kt(e){return e<.35?"hit":e<=mt?"skim":"clear"}function Bs(e,o){const a=Ce(o,e.x,e.time),d=o.hang?a-e.y:e.y-a,x={wave:o,x:e.x,y:a};if(o.passed=kt(d),o.passed==="hit")e.blaze?(e.smashes++,e.score+=150,e.fire=Math.min(3,e.fire+1),e.events.push({...x,type:"smash",points:150})):(e.events.push({...x,type:"splash"}),zt(e,o.hang?"触云":"撞浪"));else if(o.passed==="skim")e.skims++,e.score+=50,e.fire=Math.min(3,e.fire+1),e.events.push({...x,type:"skim",points:50});else if(e.fire){const m=e.fire>1&&e.feathers<bt;m&&e.feathers++,e.launches++,e.events.push({...x,type:"bank",points:Mt(e),healed:m})}}function Gs(e,o){const a=gt(o,e.x,e.y,e.combo);return e.perfectRush=a.perfect,a.hit?(e.combo++,e.caught++,a.perfect&&e.perfects++,e.bestCombo=Math.max(e.bestCombo,e.combo),e.score+=a.points,e.ringBoost=yt,e.fire===3&&(e.blaze=Es,e.blazes++,a.blaze=!0),a.bounty=Mt(e,a.risk)):(e.fire=e.combo=0,e.misses++,zt(e,"失环")),e.index++,e.waveIndex=0,e.level===R?(e.index===e.rings.length&&(e.rings=[o],e.index=1,ut(e)),e.chapter=e.rings[e.index].chapter):e.index===e.rings.length&&(e.done=!0),a}function Us(e,o,a){if(!o||o.taken||Math.abs(o.z-e.distance)>=30)return;const d=Math.hypot(o.x-e.x,o.y-e.y);d<6&&(o.x=q(o.x,e.x,8,a),o.y=q(o.y,e.y,8,a),d<2&&Math.abs(o.z-e.distance)<4&&(o.taken=!0,e.lamps++,e.score+=150,e.fire=Math.min(3,e.fire+1),e.events.push({type:"lamp"})))}function js(e,o,a){const d=e.y<3.8;e.skim=q(e.skim,d?1:0,3,a);let x=!1;if(o.stream&&e.distance>=o.start){const m=o.stream((e.distance-o.start)/(o.z-o.start));x=Math.hypot(e.x-m.x,e.y-m.y)<=4.5}if(e.surfing=q(e.surfing,x?1:0,4,a),x){const m=Math.floor(e.surfTime*60);e.surfTime+=a,e.score+=Math.floor(e.surfTime*60)-m}}function Ct(e,o){const a=e.rings[e.index],d=(a??e.rings.at(-1)).speed,x=Y(e.ringBoost,0,yt);e.rush=Math.max(x,e.blaze?1:0),e.perfectRush&&(e.perfectBonus=.2);const m=(1.9+e.perfectBonus)*x;e.speed=d*(1+Math.max(m,e.floor,.58*e.surfing,.5*e.dive)+.12*e.skim);const g=a?.waves[e.waveIndex]?.z??a?.z,y=a?Math.min(o,Math.max(0,g-e.distance)/e.speed):o;return e.distance+=e.speed*y,e.floor=q(e.floor,e.index?1.4:0,1.5,y),e.blaze=Math.max(0,e.blaze-y),e.safe=Math.max(0,e.safe-y),e.combo||(e.ringBoost=Math.max(0,e.ringBoost-y)),e.perfectRush||(e.perfectBonus=q(e.perfectBonus,0,6,y)),y}function Xs(e,o,a=0,d=0){e.events.length=0;let x;for(;o>1e-8&&!e.done;){const m=e.rings[e.index],y=1-(m.z-e.distance)/m.span,b=Ct(e,Math.min(o,1/90));e.time+=b,o-=b,e.wind=m.wind*Y(y,.24,.66),e.drift=q(e.drift,e.wind*3.35,2.1,b),(a||d)&&Xe(e,e.aimX+a*b*12.5,e.aimY+d*b*9.5);const M=e.aimX+e.drift*(1-(e.aimX/me)**2);e.vx=q(e.vx,Q((M-e.x)*4.4,-18,18),12,b),e.vy=q(e.vy,Q((e.aimY-e.y)*4.4,-13,13),12,b),e.x=Q(e.x+e.vx*b,-me,me),e.y=Q(e.y+e.vy*b,Ye,qe),js(e,m,b),e.dive=q(e.dive,Y(-e.vy,2,11),e.vy<-2?4:1.3,b),Us(e,m.lamp,b);const p=m.waves[e.waveIndex];p?p.z-e.distance<1e-7&&(e.waveIndex++,Bs(e,p)):m.z-e.distance<1e-7&&(x=Gs(e,m))}return x}const Pt="sunwake.journey.2",fe=e=>document.getElementById(e),At=e=>"★".repeat(e)+"☆".repeat(3-e);function Ys(){try{const e=JSON.parse(localStorage.getItem(Pt));if(Array.isArray(e))return e;const o=JSON.parse(localStorage.getItem("sunwake.journey.1"));if(Array.isArray(o))return o.map(a=>({stars:a?.stars}))}catch{}return[]}function qs(){const e=Array.from({length:R+1},()=>({score:0,stars:0}));function o(){const m=Ys();for(const[g,y]of e.entries()){const{score:b,stars:M}=m[g]||{};Number.isSafeInteger(b)&&b>y.score&&(y.score=b),g<R&&Number.isInteger(M)&&M>y.stars&&M<=3&&(y.stars=M)}}o();function a(){const m=e.findIndex(g=>!g.stars);return m<0?R:m}function d(m){o();const g=e[m.level];g.score=Math.max(g.score,m.score),g.stars=Math.max(g.stars,wt(m));let y=!0;try{localStorage.setItem(Pt,JSON.stringify(e))}catch{y=!1}return{best:g.score,saved:y}}function x(m){o();const g=a();fe("stars").textContent="★ "+e.reduce((y,b)=>y+b.stars,0)+" / 45",fe("chapters").replaceChildren();for(const[y,[b,M]]of ke.entries()){const p=document.createElement("div");p.className="scroll",p.innerHTML="<div><b>"+"壹贰叁肆伍"[y]+"</b>"+b+"<small>"+M+"</small></div>";for(let w=y*3;w<y*3+3;w++){const l=document.createElement("button"),c=e[w];l.disabled=w>g,l.classList.toggle("current",w===g);const n=l.disabled?"未解锁":c.stars?At(c.stars):"待启程";l.innerHTML="<span>"+ht(w)+"</span> "+Ae[w][0]+"<small>"+n+"</small>",l.title="最高分 "+c.score,l.onclick=()=>m(w),p.append(l)}fe("chapters").append(p)}fe("endless").disabled=g<R,fe("endless").textContent=g<R?"无尽 · 通关后开启":"无尽模式 · "+e[R].score,fe("endless").onclick=()=>m(R)}return{unlocked:a,save:d,show:x}}function Rs(){const e=document.getElementById("sight"),o=new ne;return(a,d)=>{const x=a.rings[a.index],m=x.waves[a.waveIndex],g=(m??x).z-a.distance;o.set(a.x,a.y,m?-xt(g):-Re(g)).project(d);const y=m?kt((a.y-Ce(m,a.x,a.time))*(m.hang?-1:1)):gt(x,a.x,a.y,a.combo).hit?"clear":"hit";e.dataset.mode!==y&&(e.dataset.mode=y),e.style.transform="translate("+(o.x+1)*innerWidth/2+"px,"+(1-o.y)*innerHeight/2+"px)"}}const A=e=>document.getElementById(e),ae=A("world"),Ue=(e,o)=>String(e).padStart(o,"0"),de=qs(),K=bs();async function Os(){const e=new Bt({canvas:ae,alpha:!1,powerPreference:"high-performance"}),o=new Vt,a=new nt(52,1,.18,810);a.rotation.order="YXZ";const d={time:F(0),travel:F(0),fire:F(0),blaze:F(0),streak:F(0),shield:F(0),night:F(0),rising:F(0),flash:F(0),rush:F(0),gust:F(0),storm:F(0),skyWidth:F(2),sunHeight:F(.207),viewport:F(new lt),bird:F(new ne(0,Z,0))};let x=0;const m=v=>v.then(S=>(window.__GAME_LOADING__?.setProgress?.(++x,2),S)),g=new Ht,[y,b]=await Promise.all([m(g.loadAsync(Nt)),m(g.loadAsync(Kt))]),M=ms(o,d,y,b),p=gs(o,d),w=cs(o,d),l=as(o,d),c=ys(o,d),n=ks(o,d),i=As(o,d),s=Ts(o,d),f=Fs(e,d),h=d.bird.value,k=Rs();let t,r,u,z,C,P,D,_=de.unlocked(),E=0,L=0,T=0,I=0,B=0,H=Z;const W=new Set,ue=()=>et((1.36-a.aspect)*1.15);function Oe(){const v=innerWidth,S=innerHeight,G=Math.min(devicePixelRatio,2,Math.sqrt(32e5/(v*S)));e.setSize(Math.round(v*G),Math.round(S*G),!1),e.getDrawingBufferSize(d.viewport.value),M.resize(ae.width,ae.height),f.resize(ae.width,ae.height),a.aspect=v/S,a.updateProjectionMatrix(),d.skyWidth.value=Math.max(1.25,a.aspect*1.15),(r==="paused"||r==="result")&&Ee(0)}addEventListener("resize",Oe);function ge(v){r=v,document.body.dataset.state=v,A("panel").hidden=v!=="paused"&&v!=="result",A("map").hidden=v!=="map",A("select").hidden=v!=="title",A("pause").hidden=v!=="flight",W.clear(),z=null,document.activeElement instanceof HTMLButtonElement&&document.activeElement.blur()}function xe(v){return v===R?"无尽模式":ht(v)+" · "+Ae[v][0]}function We(){A("goal").textContent=t.level===R?" / ∞":" / "+t.rings.length,A("distance").parentElement.hidden=t.level===R,A("chapter").textContent=ke[t.chapter][0]+" · "+xe(t.level),A("lesson").textContent=t.level===R?"循环飞行 · 暂停可归航":t.level===0?"穿日环 · 贴金线取火 · 飞高落袋回血":ke[t.chapter][1]}function De(v,S){t=_s(v),D?.cancel(),d.streak.value=0,E=L=T=I=0,d.flash.value=d.rush.value=d.gust.value=d.storm.value=0,h.set(0,Z,0),B=0,H=Z,l.reset(),A("caught").textContent="00",A("score").textContent="000000",A("distance").style.width="0%",A("lesson").style.opacity="1",u?.cancel(),ge(S),S==="flight"?(We(),He(),K.begin()):(K.setActive(!1),A("destination").textContent=xe(_))}function be(v){v<=de.unlocked()&&De(v,"flight")}function Se(){_=de.unlocked(),De(0,"title")}function Dt(){De(0,"map"),de.show(be)}function ye(){if(r!=="flight")return;ge("paused"),K.setActive(!1),A("caption").textContent=xe(t.level),A("result").textContent="歇羽";const v=dt(t.level);A("summary").innerHTML="贴金线取火 · 撞浪或漏环失去一羽<br>远离浪尖落袋 · 两束起回一羽<br>满三束穿环化凤四秒 · 赤环火值翻倍<br>"+(v?"二星 "+v.two+"　三星 "+v.three+"　涅槃后至多二星":"坠海或归航时结算"),A("again").textContent="继续",A("replay").hidden=!1,A("land").hidden=t.level!==R,u?.pause()}function Fe(){r==="paused"?(ge("flight"),K.setActive(!0),u?.play()):r==="title"?be(_):r==="result"&&be(C)}function Le(){const v=wt(t),S=t.level===R,{best:G,saved:U}=P,X=t.level===R-1;C=t.level+(v?1:0),A("land").hidden=!0,A("caption").textContent=xe(t.level)+(S?"":"　"+At(v)),A("result").textContent=t.fallen?"坠海":S?"归羽":X?"万羽朝阳":"旭日重光",A("summary").innerHTML="<strong>"+Ue(t.score,6)+"</strong>日环 "+t.caught+(S?"":" / "+t.rings.length)+"　正中 "+t.perfects+"<br>最长连击 "+t.bestCombo+"　最佳分数 "+G+"<br>掠火 "+t.skims+"　化凤 "+t.blazes+"　碎浪 "+t.smashes+(v?X?"<br>无尽模式已开启":"<br>下一关　"+xe(C):"")+(U?"":"<br>浏览器未允许保存，仅本次有效"),A("again").textContent=v?X?"无尽模式":"下一关":"再飞一次",A("replay").hidden=!v,ge("result"),K.setActive(!1),t.fallen&&K.cue("fall")}A("land").onclick=()=>{r!=="paused"||t.level!==R||(P=de.save(t),Le())},A("select").onclick=A("choose").onclick=Dt,A("replay").onclick=()=>{(r==="paused"||r==="result")&&be(t.level)},A("launch").onclick=A("again").onclick=Fe,A("pause").onclick=ye,A("home").onclick=A("back").onclick=Se,A("sound").onclick=()=>{const v=K.toggle(r==="flight");A("sound").setAttribute("aria-pressed",String(v)),A("sound").setAttribute("aria-label",v?"关闭声音":"开启声音")},A("fullscreen").hidden=!document.fullscreenEnabled,A("fullscreen").onclick=async()=>{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen().catch(()=>{})},document.addEventListener("fullscreenchange",()=>{A("fullscreen").setAttribute("aria-label",document.fullscreenElement?"退出全屏":"全屏")}),addEventListener("keydown",v=>{if(!(v.altKey||v.ctrlKey||v.metaKey)){if(v.code==="Space"||v.code==="Enter"){if(v.repeat)return v.preventDefault();if(document.activeElement instanceof HTMLButtonElement)return;v.preventDefault(),v.repeat||(r==="flight"?ye():Fe())}v.code==="Escape"&&!v.repeat&&(r==="map"?Se():r==="paused"?Fe():ye()),v.code==="KeyM"&&!v.repeat&&A("sound").click(),v.code==="KeyF"&&!v.repeat&&A("fullscreen").click(),r==="flight"&&W.add(v.code)}}),addEventListener("keyup",v=>W.delete(v.code)),addEventListener("blur",ye),document.addEventListener("visibilitychange",()=>{document.hidden&&ye()}),ae.addEventListener("pointerdown",v=>{r!=="flight"||!v.isPrimary||(z={id:v.pointerId,x:v.clientX,y:v.clientY},ae.setPointerCapture(v.pointerId),v.pointerType==="mouse"&&Ve(v))});function Ve(v){if(!(r!=="flight"||!v.isPrimary)){if(v.pointerType==="mouse")Xe(t,(v.clientX/innerWidth-.5)*me*2.4,Z-(v.clientY/innerHeight-.5)*(qe-Ye)*1.4);else if(z?.id===v.pointerId){const S=Math.max(38/innerWidth,26/innerHeight);Xe(t,t.aimX+(v.clientX-z.x)*S,t.aimY-(v.clientY-z.y)*S),z.x=v.clientX,z.y=v.clientY}}}ae.addEventListener("pointermove",Ve),ae.addEventListener("lostpointercapture",v=>{z?.id===v.pointerId&&(z=null)});function St({hit:v,perfect:S,points:G,risk:U,target:X,blaze:te,bounty:ce}){if(!v)return;d.flash.value=S?1:.63,d.streak.value=1,A("caught").textContent=Ue(t.caught,2),l.pass(X,S),K.hit(t.combo,S),te&&K.cue("blaze"),Ne((te?"化凤":U?"破险":S?"正中":"入环")+(ce?U?" · 双倍":" · 落袋":""),G+ce,t.combo)}function Ft({type:v,cause:S,points:G,healed:U}){if(v==="splash"||v==="fall")return;v==="lamp"?K.collect():K.cue(v),(v==="bank"||v==="reborn")&&l.launch();const X={hurt:S,reborn:"涅槃",bank:U?"落袋 · 回羽":"落袋",lamp:"青灯",skim:"掠火",smash:"碎浪"}[v];Ne(X,v==="lamp"?150:G);const te=v==="hurt"?"#ff233acc":v==="reborn"?"#ffb52bfa":v==="bank"?"#54fed9b0":"#ff912369";D?.cancel(),D=A("hud").animate([{boxShadow:"inset 0 0 12vh "+te},{boxShadow:"inset 0 0 0 transparent"}],v==="reborn"?1100:440)}function He(){for(const[v,S]of[["feathers",t.feathers],["fire",t.fire]]){const G=A(v);G.dataset.count!==String(S)&&(G.dataset.count=S,Array.from(G.children).forEach((U,X)=>U.classList.toggle("lit",X<S)))}}function Ne(v,S,G=0){A("praise").innerHTML=v+"<small>"+(G>1?"× "+G+"　":"")+(S?"+"+S:t.safe>2?"回两羽 · 至多二星":"−1 羽")+"</small>",u?.cancel(),u=A("praise").animate([{opacity:0,transform:"translateY(14px) scale(.78)"},{opacity:1,transform:"translateY(0) scale(1)",offset:.12},{opacity:1,transform:"translateY(-6px)",offset:.6},{opacity:0,transform:"translateY(-26px)"}],{duration:920,easing:"ease-out",fill:"forwards"})}function Te(v,S){const G=A(v);G.textContent!==S&&(G.textContent=S)}function Lt(){const v=t.rings[t.index],S=v.sprint>0;He();const G=v.wind>0?"横风 →":v.wind<0?"← 横风":"",U=t.blaze?"火凤 "+t.blaze.toFixed(1):t.safe?"护身 "+t.safe.toFixed(1):G||(v.risk?"赤环 · 双倍":S?"日宫冲刺":t.surfing>.45?"御风":t.perfectRush?"超速":t.combo?"全速":t.dive>.38?"俯冲":"");Te("effect",U);const X=t.surfing>.15||t.rush>.06||t.dive>.38||t.skim>.55||S;Te("speed",X?Math.round(t.speed)+" m/s":""),Te("event",t.chapter===1||v.lamp?"青灯 "+t.lamps:""),t.level!==R&&(A("distance").style.width=100*t.distance/t.rings.at(-1).z+"%"),A("lesson").style.opacity=String(1-Y(t.time,3.5,4.6)),K.loop(t.time,d.night.value,E,d.flash.value,d.rush.value,S)}const we=(v,S)=>Number(W.has(v)||W.has(S));function Tt(v){const S=h.x,G=h.y,U=t.chapter,X=t.score,te=Xs(t,v,we("ArrowRight","KeyD")-we("ArrowLeft","KeyA"),we("ArrowUp","KeyW")-we("ArrowDown","KeyS"));for(const ce of t.events)Ft(ce);if(X!==t.score&&(A("score").textContent=Ue(t.score,6)),te&&St(te),U!==t.chapter&&We(),t.done){if(r==="flight"){if(P=de.save(t),t.fallen){Le();return}ge("soar"),K.end()}else Ct(t,v);if(I+=v,I>4.8){Le();return}}else Lt();h.x=t.x*(1-Y(I,0,2.5)),h.y=t.y+Y(I,.3,4)*5+Y(I,0,3.9)**2*(17.8+6*ue()),E=q(E,Q((h.x-S)/(v*18),-1,1),7.25,v),L=q(L,Q((h.y-G)/(v*9),-1,1),6.7,v),T=q(T,et(t.combo/6+d.rush.value*.5),4.2,v),d.streak.value=Math.max(0,d.streak.value-v*1.65),d.flash.value=q(d.flash.value,0,4.6,v),d.rush.value=q(d.rush.value,Math.max(t.rush,t.dive*.52,t.surfing*.5)+t.skim*.21,8,v)}function Ee(v){const S=d.time.value,G=ue(),U=Y(t.time,0,1.55),X=t.fallen?0:Y(I,0,3.9),te=t.rings[t.index]?.sprint??(t.chapter===4?1:0),ce=t.index/t.rings.length,Ze=[0,.89+.1*Math.sin(t.time*.09),.69,.27,.53*(1-Y(ce,.15,.89))][t.chapter];d.travel.value=t.distance,d.fire.value=t.fire,d.blaze.value=Y(t.blaze,0,.36),d.shield.value=Y(t.safe,0,.32),t.blaze&&(d.streak.value=d.blaze.value),d.night.value=q(d.night.value,V(Ze,0,X)*U,3,v),d.storm.value=q(d.storm.value,t.chapter===2?U:Math.abs(t.wind)*.56,2,v),d.gust.value=t.wind,d.rising.value=X+.2*ce+.68*te,d.sunHeight.value=.207-.022*U+.025*Math.sin(t.time*.136)+.03*X;const $e=d.rush.value,It=V(1.24,3.65,U),Je=V(Math.max(11.55,10.6/a.aspect),Math.max(16.8,13.8/a.aspect),U)+$e*2.6;B=q(B,h.x,5.2,v),t.fallen||(H=q(H,h.y,5.8,v));const _t=h.x*V(.007,.002,G)-E*.052,Qe=X*X;h.z=-Qe*39,a.position.set(B*V(.75,.84,G)+.154*Math.sin(S*.41)*(1-U),H-(t.y-Z)*V(.19,.32,G)*(1-X)+It*Je/V(11.55,16.8,U)-Qe*(17.8+6*G),Je),a.rotation.set(-.033-.04*U+.052*X+.073*L,_t+.0018*Math.sin(S*.19),E*.12),a.fov=52+2.4*U+d.flash.value*1.4+$e*11-4*X,a.updateProjectionMatrix(),p(v,U,E,L,T,a);const Me=t.rings[t.index],_e=t.rings[t.index-1];l.draw(U,t,T),w(t),c(t),n(Me,_e),i(t.chapter,Me?.lamp),s(I,t.caught+t.launches+Math.floor(t.surfTime/2),_e,Me),M.draw(e,a,f.frame,Me,_e),f.show(),r==="flight"&&k(t,a)}Se(),Oe();let Ie=performance.now(),Et=1;function Ke(v){const S=Q((v-Ie)*.001,0,.083)*Et;Ie=v,r!=="paused"&&r!=="result"?(d.time.value+=S,S>0&&(r==="flight"||r==="soar")&&Tt(S),Ee(S)):t.fallen&&I<.86&&(I+=S,d.time.value+=S,t.events.length=0,h.y=V(t.y,-4,Math.min(1,I/.86)**2),L=-Math.min(1,I*4),Ee(S)),requestAnimationFrame(Ke)}await A("title").querySelector("img").decode(),Ke(Ie),window.__GAME_LOADING__?.ready?.()}Os().catch(e=>{console.error(e),window.__GAME_LOADING__?.fail?.("载入失败，请确认已开启硬件加速后重试")});
