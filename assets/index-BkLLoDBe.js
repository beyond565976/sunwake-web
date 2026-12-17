import{W as pt}from"./three-webgl-B8o9P-Vm.js";import{aa as oe,a6 as ce,cf as Ye,al as dt,b0 as te,cg as mt,b as ke,as as Re,a8 as ge,aW as xe,D as ye,g as ae,ch as ht,C as vt,c2 as ut,ci as Ue,cj as gt,ck as He,aS as xt,an as yt,a7 as Ve,cl as bt,cm as wt}from"./three-core-cJ8-G__o.js";(function(){const l=document.createElement("link").relList;if(l&&l.supports&&l.supports("modulepreload"))return;for(const m of document.querySelectorAll('link[rel="modulepreload"]'))r(m);new MutationObserver(m=>{for(const v of m)if(v.type==="childList")for(const u of v.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&r(u)}).observe(document,{childList:!0,subtree:!0});function f(m){const v={};return m.integrity&&(v.integrity=m.integrity),m.referrerPolicy&&(v.referrerPolicy=m.referrerPolicy),m.crossOrigin==="use-credentials"?v.credentials="include":m.crossOrigin==="anonymous"?v.credentials="omit":v.credentials="same-origin",v}function r(m){if(m.ep)return;m.ep=!0;const v=f(m);fetch(m.href,v)}})();const Dt="/sunwake-web/assets/dawn-4rENXaUO.png",Ct="/sunwake-web/assets/islands-DpCdrYNk.png",{clamp:R,lerp:$,smoothstep:q,damp:j}=Ye,Ae=t=>R(t,0,1),k=t=>({value:t});function be(t){return()=>(t=Math.imul(1664525,t)+1013904223>>>0,t/4294967296)}const ne=`
uniform float time, travel, night, rising, flash, rush, storm, gust, skyWidth, sunHeight;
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
`,Et=`
varying vec3 vPos;
varying vec2 vUv;
void main(){
  vUv=uv;
  vec4 w=modelMatrix*vec4(position,1.);
  vPos=w.xyz;
  gl_Position=projectionMatrix*viewMatrix*w;
}`;function Q(t,l,f,r=Et,m={}){return new oe(t,new ce({uniforms:l,vertexShader:r,fragmentShader:ne+f,...m}))}function O(t,l,f,r){t.setAttribute(l,new dt(f,r))}const Ft=`
varying vec3 ray;
void main(){
  ray = vec3(position.xy / vec2(projectionMatrix[0][0],projectionMatrix[1][1]),-1.)*mat3(viewMatrix);
  gl_Position=vec4(position.xy,1.,1.);
}`,At=`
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
  vec3 disc=mix(vec3(1.,.795,.335),vec3(1.,1.,.871),clamp(.58+q.y*2.8+.21*granules,0.,1.));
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
}`,Bt=`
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
  gl_FragColor=vec4(c,1.);
}`,Mt=`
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
  vec2 large=p*vec2(.27,.94);
  float wind=crest(large+vec2(t*.16,0.),t*.55);
  vec2 mid=p*vec2(.84,3.5)+wind*.72;
  float micro=crest(mid,-t*1.09);
  float fine=noise(p*vec2(2.4,10.)+micro*1.2+vec2(.6*t,1.7*t));
  float w=wind*.63+micro*.47+far*(fine-.5)*.45;
  float ripple=w-.84;
  float waves=sin(large.y*2.7+2.4*wind+time*1.22)*.4+sin(large.y*4.24+wind*4.-time)*.16;
  float tilt=waves*.17+ripple*.43;
  vec2 m=vec2(uv.x,1.-uv.y);
  float horizon=clamp(7.*abs(rd.y),.0,1.);
  m+=vec2((micro-.75)*.029+tilt*.038,tilt*.298+abs(ripple)*.06)*horizon;
  vec3 ref=texture2D(mirror,clamp(m,.002,.998)).rgb;
  float steep=clamp(-rd.y*1.26,.0,.9);
  vec3 sea=mix(vec3(.012,.137,.221),vec3(.022,.428,.503),clamp(.04+w*.46+waves*.41,0.,1.));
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
  color+=vec3(.32,.82,.8)*smoothstep(1.16,1.38,w+waves*.77)*(.22+far*.11);
  color=mix(color,haze(rd.x),smoothstep(100.,415.,dist)*.9);
  color=mix(color,sea*.54,smoothstep(.28,.6,-rd.y)*.77);
  float wake=abs(vPos.x-bird.x)-.47*vPos.z-1.3+.53*ripple;
  float froth=exp(-abs(wake)*3.1)*(.32+caustic+abs(waves)*.4);
  float spread=(1.-smoothstep(1.8,5.1,bird.y))*smoothstep(-2.,1.8,vPos.z);
  color+=vec3(.51,.84,.85)*spread*(froth+.47*froth*caustic)*exp(-vPos.z*.07);
  gl_FragColor=vec4(color,1.);
}`;function Gt(t,l,f,r){const m=Q(new te(2,2),{...l,sky:k(f)},At,Ft,{depthWrite:!1,depthTest:!1});m.renderOrder=-100,m.frustumCulled=!1,t.add(m);const v=[[3,451,124],[467,996,7],[1004,1653,227],[1654,2170,47]].map(([n,i,o])=>{const e=new te((i-n)/(661-o),1),d=e.attributes.uv;for(let w=0;w<d.count;w++)d.setXY(w,(n+(i-n)*d.getX(w))/2172,1-(661-(661-o)*d.getY(w))/724);return e}),u=new mt,b=be(931),C=[],c=Q(v[0],{...l,atlas:k(r)},Bt).material;function p(n,i,o,y,e=!1,d=1){const w=new oe(v[n],c);w.scale.set(y*d,y,1),w.position.set(i,y*.5-.35,-o),e?(C.push({mesh:w,x:i,height:y,width:d,z:o}),u.add(w)):t.add(w)}for(let n=-10;n<=10;n++){const i=n*58,o=(.58+b())*(18+Math.min(1,Math.abs(i)/205)*64);p(2,i,430+b()*76,o,!1,(1.35+b()*.65)*(n%2?-1:1))}for(const n of[-1,1])for(let i=0;i<6;i++){const o=(15+i*9+b()*17)*(n===1?.86:1.08);p(i===2?0:2,n*(46+45*i),245+26*b(),o,!1,n*(1.2+b()*.38))}p(1,-66,123,54,!0),p(3,65,99,42,!0),p(0,-61,58,29,!0),p(2,93,207,50,!0);for(let n=222;n<1510;n+=48+b()*21)for(const i of[-1,1]){const o=21+b()*46,y=b()>.5?2:0,e=i*(48+b()*42+o*.39);p(b()>.77?i>0?1:3:y,e,n+b()*34,o,!0)}t.add(u);const x=new ke(8,8,{depthBuffer:!0}),s=Q(new te(1900,1100).rotateX(-Math.PI/2),{...l,mirror:k(x.texture)},Mt);s.position.z=-460,t.add(s);const a=new Re;return{resize(n,i){x.setSize(Math.round(n*.62),Math.round(i*.62));const o=Ye.smoothstep(n/i,.4,1.55);for(const{mesh:y,x:e,height:d,width:w}of C){const h=d*(.62+.38*o);y.position.x=e*(.39+.61*o),y.position.y=h*.5-.35,y.scale.set(h*w,h,1)}},draw(n,i,o){for(const{mesh:w,z:h}of C){const D=l.travel.value*.78-h;w.position.z=D-1640*Math.floor((D+1530)/1640),w.visible=w.position.z>-530}a.projectionMatrix.copy(i.projectionMatrix),a.position.copy(i.position),a.position.y*=-1;const{x:y,y:e,z:d}=i.rotation;a.rotation.set(-y,e,-d,i.rotation.order),s.visible=!1,n.setRenderTarget(x),n.render(t,a),n.setRenderTarget(o),s.visible=!0,n.render(t,i)}}}function kt(t,l){const m=new ge,v=[];for(let i=0;i<4;i++)for(let o=1;o<46;o++){const y=(i*46+o)*2;v.push(y-2,y-1,y,y,y-1,y+1)}m.setIndex(v),O(m,"position",new Float32Array(1104),3),O(m,"uv",new Float32Array(736),2);const u=k(0),b=Q(m,{...l,energy:u},`
    varying vec2 vUv;
    uniform float energy;
    void main(){
      float x=abs(vUv.x);
      float age=vUv.y;
      float core=1.-smoothstep(.01,.13,x);
      float halo=exp(-x*3.63);
      float filament=exp(-abs(x-.47-.19*sin(time*3.-age*7.))*26.);
      vec3 color=mix(vec3(1.,.192,.031),vec3(1.,.836,.433),core);
      float opacity=(core*.59+halo*.69+filament*.33)*(1.-smoothstep(.0,1.,age));
      gl_FragColor=vec4(color,opacity*energy);
    }`,void 0,{transparent:!0,depthWrite:!1,side:ye,forceSinglePass:!0,blending:xe});b.frustumCulled=!1,b.renderOrder=3,t.add(b);const C=Array.from({length:4},()=>Array.from({length:46},()=>new ae)),c=new ae,p=new ae,x=new ae,{position:s,uv:a}=m.attributes;let n=-1;return(i,o,y,e)=>{const d=l.travel.value;if(b.visible=y>.02,!b.visible){n=-1;return}u.value=y*(.38+.49*e+l.flash.value*.59);for(let w=0;w<4;w++){const h=C[w];if(n<0||n>d)for(const D of h)D.copy(i[w]);else if(n!==d){h.unshift(h.pop());for(let D=1;D<46;D++)h[D].z+=d-n}h[0].copy(i[w]);for(let D=1;D<45;D++)x.addVectors(h[D-1],h[D+1]).multiplyScalar(.5),h[D].lerp(x,.44);for(let D=0;D<46;D++){const F=h[D],E=2*(w*46+D),M=Math.max(D/45,(F.z-h[0].z)/(w<2?9:7)),B=(w<2?.22:.283)*(.82+e*.6)*(1-.55*Math.min(1,M));p.subVectors(o.position,F),c.subVectors(h[Math.min(45,D+1)],h[Math.max(D-1,0)]).cross(p).normalize().multiplyScalar(B),s.setXYZ(E,F.x-c.x,F.y-c.y,F.z-c.z),s.setXYZ(E+1,F.x+c.x,F.y+c.y,F.z+c.z),a.setXY(E,-1,M),a.setXY(E+1,1,M)}}s.needsUpdate=a.needsUpdate=!0,n=d}}const zt=ne+`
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
}`,Pt=ne+`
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
  gl_FragColor=vec4(c,1.);
}`;function St(){const t=[],l=[],f=[],r=[];function m(p,x,s,a,n,i,o){t.push(p,x,s),l.push(a,n),f.push(i,o)}function v(p,x,s){for(let a=0;a<x;a++)for(let n=0;n<s;n++){const i=p+a*(s+1)+n,o=i+s+1;r.push(i,o,i+1,o,o+1,i+1)}}function u(p,x,s,a,n,i,o,y=0){const e=t.length/3,d=x>=4?30:14;for(let w=0;w<=d;w++){const h=w/d,D=1-h,F=a.map((ee,V)=>ee*D*D+2*D*h*n[V]+h*h*i[V]),E=$(n[0]-a[0],i[0]-n[0],h),M=$(n[2]-a[2],i[2]-n[2],h),B=Math.atan2(M,E),S=Math.pow(Math.sin(Math.PI*Math.pow(h,.83)),x<1?.77:.61),W=o*(S+.19*D);for(let ee=-2;ee<=2;ee++){const V=ee/2,N=W*V;m(p*(F[0]-Math.sin(B)*N),F[1]+N*(y-.26*V),F[2]+Math.cos(B)*N,V,h,x,s)}}v(e,d,4)}for(const p of[-1,1]){const x=[[4.29,-1.27],[4.17,-.62],[4.1,-.01],[3.96,.5],[3.67,.93],[3.38,1.25],[3.1,1.5],[2.76,1.64],[2.43,1.7],[2.12,1.75]];x.forEach(([s,a],n)=>{const i=n/(x.length-1);u(p,0,i,[1.71-i*.9,.041-.042*i,-.53+.58*i],[2.82-i*1.1,.02,-.52+1.44*i],[s,.25-.47*i,a],.276+i*.018,.1)});for(let s=0;s<10;s++){const a=s/9;u(p,0,1-a,[1.18-a*1.12,.04,-.3],[1.7-1.61*a,.014,.68],[1.94-1.61*a,-.17+.09*a,1.72-.52*a*a],.194,-.14)}for(let s=0;s<2;s++){const a=s?15:18;for(let n=0;n<a;n++){const i=n/(a-1),o=.06+i*1.87,y=-.26-.34*Math.sin(i*1.9),e=.131+s*.071,d=s?.6:1.14;u(p,1+s,i,[o*.8,e,y],[o+i*.38,e+.062,y+d*.39],[o+.24+i*(s?.38:.98),e-.05,y+d*(1.16-.34*i*i)],s?.144:.17,.12)}}u(p,3,0,[.04,.2,-.27],[1.3,.29,-.77],[2.31,.166,-.57],.061),u(p,3,1,[1.74,.153,-.52],[3.18,.22,-.79],[4.58,.49,-1.6],.03),u(p,3,.4,[1.72,.142,-.34],[3.33,.134,-.26],[4.55,.268,-.48],.021);for(let s=0;s<4;s++){const a=s/3;u(p,4,a*p,[.045,-.012-.044*a,.37],[.4+a*.74,-.03-.18*a,1.88],[.4+a*1.58,-.33+.42*a,3.39-1.13*a],.195-a*.059,a*p*.37)}u(p,5,p*.51,[.05,-.12,.4],[.57,-.23,2.56],[1.66,-.39,4.34],.128,.29),u(p,6,p,[.12,0,.7],[1.15,-.36,2.58],[2.45,.06,3.76],.043),u(p,6,p*.39,[.03,.043,.36],[.06,-.054,2.6],[.52,-.38,4.15],.023);for(let s=0;s<5;s++){const a=s/4;u(p,1,a,[.065,.413-a*.05,-.45+a*.42],[.28,.39-a*.083,.06+a*.26],[.29+a*.16,.32-a*.16,.32+a*.44],.092)}u(p,7,p,[.046,.63,-.94],[.144,.98,-.82],[.267,1.29,-.28],.039),u(p,7,p*.41,[.04,.62,-.89],[.19,.93,-.67],[.359,1.1,.021],.028)}u(1,7,.1,[0,.63,-.91],[.02,1.1,-.72],[0,1.44,-.35],.041),u(1,4,.1,[.03,.23,.23],[0,.07,1.86],[.014,-.23,3.14],.158);const b=[[-1.38,.481,.003,.006],[-1.14,.537,.109,.087],[-1.012,.562,.156,.136],[-.88,.555,.171,.173],[-.73,.485,.15,.169],[-.58,.329,.144,.212],[-.36,.18,.245,.26],[-.112,.068,.319,.299],[.157,.054,.34,.266],[.426,.002,.292,.203],[.71,-.023,.216,.126],[.96,-.116,.096,.049],[1.23,-.17,.004,.008]],C=t.length/3;b.forEach(([p,x,s,a],n)=>{for(let i=0;i<=24;i++){const o=(i/12-1)*Math.PI;m(Math.sin(o)*s,x+Math.cos(o)*a,p,o/Math.PI,n/(b.length-1),8,1)}}),v(C,b.length-1,24);const c=new ge;return O(c,"position",t,3),O(c,"uv",l,2),O(c,"plume",f,2),c.setIndex(r),c}function Tt(t,l){const f={beat:k(.73),strength:k(.144),bank:k(0),speed:k(0),heat:k(0)},r=new oe(St(),new ce({uniforms:{...l,...f},vertexShader:zt,fragmentShader:Pt,side:ye}));t.add(r);const m=kt(t,l),v=Array.from({length:4},()=>new ae);return(u,b,C,c,p,x)=>{const s=l.time.value;f.beat.value+=u*(2.26+b*2.71+c*.7),f.strength.value=j(f.strength.value,.123+b*(.112+c*.102),4.6,u),f.bank.value=C,f.speed.value=b,f.heat.value=p,r.position.copy(l.bird.value),r.position.y+=Math.sin(s*1.8)*.062-Math.cos(f.beat.value)*.054,r.rotation.set(.227+c*.17+.032*Math.sin(s*1.27),-.31*C,-.66*C+.041*Math.sin(s*1.31),"YXZ"),r.updateMatrixWorld();const a=f.strength.value,n=f.beat.value+1.27*.25;for(let i=0;i<2;i++){const o=i*2-1,y=.32+Math.sin(n)*a-C*o*.08,e=-.091+Math.sin(n-.62)*a*1.18,d=.49+Math.sin(n-1.23)*a*1.31,w=1.34*Math.cos(y)+.96*Math.cos(e)+1.99*Math.cos(d),h=.25+1.34*Math.sin(y)+.96*Math.sin(e)+1.99*Math.sin(d)+1.27*(.13+.061*4.29);v[i].set(o*w,h,-1.27+b*.18*4.29).applyMatrix4(r.matrixWorld);const D=Math.sin(s*3-2.17*2.6+o*1.02);v[i+2].set(o*1.66+D*.66-C*.93,-.39+Math.sin(s*3.6-2.17*2.4+o*1.53)*.19+b*.18,4.34+D*.072).applyMatrix4(r.matrixWorld)}m(v,x,b,p)}}const _t=`
uniform float fade,aligned,spin,impact,miss,risk;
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
  c=mix(c,vec3(1.,.045,.087)+hot*vec3(.0,.47,.3),risk*.86);
  c=mix(c,vec3(.32,.61,.7),miss*.83);
  c+=vec3(.61,.42,.212)*impact;
  gl_FragColor=vec4(c,min(1.,alpha)*fade);
}`,It=ne+`
attribute vec2 sizePhase;
attribute float brightness;
varying vec2 tint;
void main(){
  vec4 p=modelViewMatrix*vec4(position,1.);
  gl_Position=projectionMatrix*p;
  gl_PointSize=clamp(sizePhase.x*viewport.y/max(.18,-p.z),1.,120.);
  tint=vec2(sizePhase.y,brightness);
}`,Lt=`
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
}`;function qt(t,l,f){const r=new ge;O(r,"position",new Float32Array(f*3),3),O(r,"sizePhase",new Float32Array(f*2),2),O(r,"brightness",new Float32Array(f),1);const m=new ht(r,new ce({uniforms:l,vertexShader:It,fragmentShader:Lt,transparent:!0,blending:xe,depthWrite:!1}));m.frustumCulled=!1,m.renderOrder=5,t.add(m);let v=0;return{add(u,b,C,c,p,x){const s=r.attributes;s.position.setXYZ(v,u,b,C),s.sizePhase.setXY(v,c,p),s.brightness.setX(v,x),v++},upload(){r.setDrawRange(0,v);for(const u of Object.values(r.attributes))u.needsUpdate=!0;v=0}}}function jt(t,l){const f=be(47),r=new te(2.84,2.84),m=Array.from({length:8},(c,p)=>{const x={...l,fade:k(0),aligned:k(0),spin:k(p),impact:k(0),miss:k(0),risk:k(0)},s=Q(r,x,_t,void 0,{transparent:!0,depthWrite:!1});return s.renderOrder=1,t.add(s),s}),v=qt(t,l,1e3),u=Array.from({length:370},()=>({x:f()*50-25,y:f()*24-2,z:f()*71,drift:f()*2+1,scale:.072+f()**3*.65,seed:f()})),b=Array.from({length:240},()=>({a:f()*Math.PI*2,v:f()*11,r:f()*.84,d:f()*16-7,f:f()}));let C;return{pass(c,p){C={target:c,perfect:p,at:l.time.value}},reset(){C=null},draw(c,{rings:p,index:x},s){const a=l.time.value,n=l.bird.value.x,i=l.travel.value;for(const e of u){const d=(e.z+a*e.drift+i*.94)%71-59,w=e.y+1.5*Math.sin(a*e.drift*.19+e.x),h=R((9-d)*.17,0,1)*(.63+.55*Math.cos(a*e.drift+e.z));w>0&&v.add(e.x+Math.sin(a*.8+e.z),w,d,e.scale,e.seed,h)}for(const e of m)e.visible=!1;let o=0;function y(e,d,w){const h=i-p[d].z;if(c<=0||h<=-158||h>=11)return;const D=m[o++],F=C?.target===e;D.visible=!0;const E=D.material.uniforms;if(E.fade.value=Math.min(1,c*1.8)*q(h,-158,-79)*(1-q(h,0,F?8.5:5)),E.aligned.value=1-q(Math.hypot(n-e.x,l.bird.value.y-e.y),.95,e.r*.87),E.impact.value=F?1:0,E.miss.value=d<x&&!F?1:0,E.risk.value=w?1:0,D.position.set(e.x,e.y,h),D.scale.setScalar(e.r*(1+(F?.092:.013)*Math.max(0,h))),d===x&&h<0){const M=p[d+1];if(M)for(let B=1;B<20;B++){const S=B/20,W=S*S*(3-2*S);v.add(e.x+(M.x-e.x)*W,e.y+(M.y-e.y)*W,h-M.span*S,.46+.18*Math.sin(B-a*6),.87,c*.88)}for(let B=0;B<72;B++){const S=B*2.4+a*(.33+B%5*.11),W=e.r*(1.03+.15*Math.sin(S*6+B+a));v.add(e.x+Math.cos(S)*W,e.y+Math.sin(S)*W,h+Math.sin(S*4+B),.13+.48*(B%6)/5,.4,c)}}}for(let e=Math.max(0,x-1);e<=Math.min(x+2,p.length-1);e++)y(p[e],e,!1),p[e].risk&&y(p[e].risk,e,!0);if(C&&a-C.at<1.17){const e=a-C.at,{x:d,y:w,r:h}=C.target;for(const D of b){const F=h*D.r+e*(D.v+3.4),E=1-q(e,.08,.48+D.f*.69);E<.01||v.add(d+Math.cos(D.a)*F,w+Math.sin(D.a)*F-2.75*e**2,.4+e*(D.d+7.3),(.16+D.f*.48)*(C.perfect?1.41:1),D.f,E*1.55)}}for(let e=0;e<74;e++){const d=(e/74+a*.67)%1,w=e*7.23+a,h=d*(1.35+s*1.3);v.add(n+Math.cos(w)*h,l.bird.value.y+Math.sin(w)*d*.95-.4-d*.86,l.bird.value.z+1+d*6,.094+.24*d,.7,(1-d)*(.7+s))}v.upload()}}}function Wt(){let t,l,f,r,m=!0,v=0,u=0;const b=s=>220*2**(s/12);function C(){if(!m||!window.AudioContext)return;if(t){t.resume();return}const s=t=new AudioContext;l=s.createGain(),l.gain.value=.44,l.connect(s.destination);const a=s.createDelay();a.delayTime.value=.37;const n=s.createGain();n.gain.value=.29,a.connect(n),n.connect(a),n.connect(l),f=s.createGain(),f.connect(a),f.connect(l);const i=s.createBuffer(1,2*s.sampleRate,s.sampleRate),o=i.getChannelData(0);for(let d=0;d<o.length;d++)o[d]=Math.random()*2-1;const y=s.createBufferSource();y.buffer=i,y.loop=!0,r=s.createBiquadFilter(),r.type="lowpass",r.frequency.value=405;const e=s.createGain();e.gain.value=.147,y.connect(r).connect(e).connect(l),y.start()}function c(s,a,n,i,o="sine",y=.009,e=1){if(!m||!t)return;const d=t.currentTime+n,w=t.createOscillator(),h=t.createGain();w.type=o,w.frequency.setValueAtTime(s,d),w.frequency.exponentialRampToValueAtTime(s*e,d+i),h.gain.setValueAtTime(0,d),h.gain.linearRampToValueAtTime(a,d+y),h.gain.exponentialRampToValueAtTime(1e-4,d+i),w.connect(h).connect(f),w.start(d),w.stop(d+i+.05)}function p(s,a,n=0){const i=b(s);c(i,a,n,2.22,"triangle",.007,.997),c(i*2.003,a*.54,n,.89),c(i*3.013,a*.34,n,.43),c(i*4.008,a*.12,n,1.47)}function x(s){t&&l.gain.setTargetAtTime(m&&s?.44:0,t.currentTime,.045)}return{begin(){C(),x(!0),v=u=0,[-5,2,7,14].forEach((s,a)=>p(s,.137,a*.095))},setActive:x,toggle(s){return m=!m,s&&C(),x(s),m},loop(s,a,n,i,o,y){if(!t||!m||(r.frequency.setTargetAtTime(386+Math.abs(n)*560+i*1410+o*1250+64*Math.sin(s*1.6),t.currentTime,.08),s<u))return;const e=[-12,-17,-21,-19,-12,-17,-21,-14][Math.floor(v/8)%8],d=[0,7,12,14,16,19,14,12,7,9,14,16,19,21,24,19];v%8===0&&(c(b(e),.24,0,5.2,"sine",.18),c(b(e+7),.109,0,5.1,"sine",.49),c(107,.18,0,.78,"sine",.018,.35)),(v%4!==3||y)&&p(d[v%16]-(a>.5?12:0),v%4===0?.093:.057),v++,u=s+(y?.244:a>.53?.444:.361)},hit(s,a){const n=[7,9,12,14,16,19,21,24][(s-1)%8];p(n,.21),a&&(c(b(n+12),.126,.034,2.3),p(n+7,.09,.093)),c(186,.27,0,.51,"sine",.014,.26)},collect(){c(1174,.12,0,.44),c(1760,.09,.07,.6)},miss(){c(136,.143,0,.8,"sine",.08,.59)},end(s){(s?[-12,0,7,12,16,19,24,28]:[-17,-5,2,7,9]).forEach((n,i)=>p(n,.177,i*(s?.113:.27)))}}}const Ot=ne+`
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
}`,Xt=`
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
}`,K=1390154,Be=3429225,X=5575713,Z=13381145,We=16205593,z=16756537,_=9916453,Yt=1213317,Me=1140082,ve=1057588;function Oe(t){const l=[],f=[],r=[],m=[],v=new vt;function u(n,i,o,y,e,d=0,w=0,h=w,D=0,F=0){const E=l.length/3;l.push(...n,...i,...o,...y),v.setHex(e,ut);for(let M=0;M<4;M++)f.push(v.r,v.g,v.b);r.push(d,w,D,d,w,F,d,h,F,d,h,D),m.push(E,E+1,E+2,E,E+2,E+3)}function b(n,i,o,y=10,e=0){const d=(w,h)=>{const[D,F]=o[w],E=(h+.5)*Math.PI*2/y;return[n+Math.cos(E)*F,D,i+Math.sin(E)*F]};for(let w=0;w<o.length-1;w++)for(let h=0;h<y;h++)u(d(w,h),d(w,h+1),d(w+1,h+1),d(w+1,h),o[w][2],e,w%2,(w+1)%2)}function C(n,i,o,y,e,d,w){const h=n-y/2,D=n+y/2,F=i-e/2,E=i+e/2,M=o-d/2,B=o+d/2;u([h,F,B],[D,F,B],[D,E,B],[h,E,B],w),u([h,F,M],[h,F,B],[h,E,B],[h,E,M],w),u([D,F,B],[D,F,M],[D,E,M],[D,E,B],w),u([h,F,M],[D,F,M],[D,F,B],[h,F,B],w),u([h,E,B],[D,E,B],[D,E,M],[h,E,M],w)}function c(n,i,o,y){const e=(d,w,h)=>[i+d*y,w*y,h];b(n,o,[e(-1.65,.018,X),e(-.98,.088,We),e(-.78,.08,z),e(-.62,.026,_),e(-.53,.26,z),e(-.44,.3,Z),e(.44,.3,_),e(.49,.32,z),e(.56,.01)],8),b(n,o,[e(-.44,.303,16736561),e(-.22,.45,16756275),e(.25,.45,16738597),e(.44,.303)],10,1)}function p(n,i,o,y,e){const d=[[-.5,-.45,_],[-.45,-.42,z],[-.42,.42,Z],[.42,.45,z],[.45,.5,_]];for(const[w,h,D]of d){const F=(E,M)=>[n+e*M,i-y*E+Math.abs(M)*E*.61,o];for(let E=0;E<24;E++){const M=E/24,B=(E+1)/24;u(F(M,w),F(M,h),F(B,h),F(B,w),E===20||E===22?z:D,2,M,B,w,h)}}}function x(n,i,o){b(n,0,[[i,.56*o,K],[i+.23*o,.54*o,_],[i+.4*o,.33*o,z],[i+.69*o,.44*o,z],[i+1.09*o,.179*o,_],[i+1.4*o,.25*o,z],[i+2.46*o,.002]],8)}function s(n,i){const o=t?16.7:6.3;b(n,0,[[-1,2.37,ve],[.29,2.37,Be],[.56,2.09,K],[.62,2.09,ve],[.7,1.85,z],[.76,1.85,K],[.86,1.58,Be],[1.43,1.35,ve],[1.56,1.38,z],[1.65,1.31,K],[1.99,1.07,Be],[2.11,1.21,_],[2.21,1.19,z],[2.28,.97,Z],[2.55,.92,_],[2.68,.91,Z],[o-1.65,.78,_],[o-1.58,.87,z],[o-1.48,.88,X],[o-.8,.83,z],[o-.72,.97,K],[o-.46,1.25,_],[o-.32,1.31,z],[o-.21,1.35,Z],[o,1.36,K],[o,.01]],12);for(let y=0;y<8;y++){const e=Math.PI*y/4;b(n+.87*Math.cos(e),.87*Math.sin(e),[[2.66,.026,_],[o-1.65,.022]],4)}if(!t){b(n,0,[[o,.91,16286498],[o+1.23,.84,16761675],[o+2.07,.85]],8,1);for(let y=0;y<8;y++){const e=Math.PI*(y+.5)/4;b(n+Math.cos(e),Math.sin(e),[[o,.099,X],[o+2.15,.087]],6)}b(n,0,[[o+1.94,1.07,_],[o+2.09,1.46,Z],[o+2.25,1.48,ve],[o+2.41,2.12,z],[o+2.51,2.13,Me],[o+2.61,1.62,K],[o+3.24,.5,z],[o+3.32,.53,Me],[o+3.39,.02]],8),x(n,o+3.26,.54),b(n,0,[[o+.11,1.08,X],[o+.17,1.08,_],[o+.24,1.06,X],[o+.27,1.06]],8),b(n,0,[[o+1.7,1.05,X],[o+1.77,1.04,_],[o+1.83,1.05]],8),C(n,o-.41,0,5.8,.155,.155,_);for(let y=0;y<6;y++){const e=y*Math.PI/3,d=Math.cos(e),w=Math.sin(e);for(const h of[-1,1]){const D=(F,E)=>[n+d*.84-F*w,o+1.05+E,w*.84+d*F];u(D(-.035,h*.5),D(.032,h*.61),D(.36,0),D(.27,0),X),u(D(.035,h*.5),D(-.032,h*.61),D(-.36,0),D(-.27,0),X)}}p(n+1.97*i,o-.44,0,4.73,.92),b(n-2.59*i,0,[[o-1,.027,X],[o-.38,.035]],4),c(n-2.59*i,o-1.13,0,.94)}}if(t){let n=function(o,y,e,d){for(const w of[-1,1]){const h=(D,F)=>{const E=D/40-1,M=d*.4*Math.pow(Math.abs(E),5),B=d*(.61*(1-F)**2);return[o+E*e*(.936+.064*F),y+B+M*(.91+.31*F),F*d*w]};for(let D=0;D<80;D++){for(let F=0;F<4;F++)u(h(D,F/4),h(D+1,F/4),h(D+1,(F+1)/4),h(D,(F+1)/4),D%2?Me:K);for(const F of[0,1]){const E=h(D,F),M=h(D+1,F),B=F===0?.25:-.13;u(E,M,[M[0],M[1]+B,M[2]],[E[0],E[1]+B,E[2]],z)}}}};for(const o of[-1,1]){const y=o*15.6;s(y,o),C(y,17.5,0,2.22,3.01,1.81,Z),C(y,17.56,0,8.5,.44,1.62,_),n(y,17.93,5.6,2.3),x(y,19.38,.82),p(y+o*2.42,17.45,0,13.6,2.23),c(y-o*2.59,15.59,0,2.08),c(y+o*3.9,16.27,0,1.38);for(let e=0;e<5;e++)C(o*(14.84-e*.57),14.2+e*.48,0,.58,1.48,1.17,Z),C(o*(14.84-e*.57),13.58+e*.48,.69,.81,.11,.21,z)}C(0,16.99,0,31.65,1.04,1.48,X),C(0,16.44,0,31.65,.105,1.58,z),C(0,17.6,0,31.65,.55,1.69,Yt),C(0,18.01,0,33.62,.27,1.83,We);for(let o=-11;o<=11;o++)C(o*1.13,17.11,.94,.18,.84,.33,_),C(o*1.13,18.2,.92,.26,.63,1.12,Z);n(0,18.3,16.1,3.27),x(0,20.31,1.12);const i=(o,y,e)=>[o*Math.cos(y),17.5+o*Math.sin(y),e];for(let o=0;o<48;o++){const y=o*Math.PI/24,e=(o+1)*Math.PI/24;for(const[d,w,h,D]of[[0,1.53,1.98,K],[1.31,1.42,2.01,z],[.8,.9,2.02,_],[0,.64,2.05,z]])u(i(d,y,h),i(d,e,h),i(w,e,h),i(w,y,h),D);o%2===0&&u(i(.74,y-.08,2.04),i(1.21,y,2.04),i(.74,y+.08,2.04),i(.73,y,2.04),z)}for(const o of[-1,1])for(let y=0;y<6;y++){const e=1.19+y*1.32,d=16.66+y*.043;u([o*e,d,1.51],[o*(e+1.02),d+.12,1.51],[o*(e+3.2),17.74,1.51],[o*(e+1.41),17.45,1.51],y%2?z:_)}for(let o=-2;o<=2;o++)b(o*4.5,.17,[[16.19,.029,X],[16.49,.029]],4),c(o*4.5,15.77,.17,1.08)}else s(0,1);const a=new ge;return O(a,"position",l,3),O(a,"ink",f,3),O(a,"surface",r,3),a.setIndex(m),a}function Rt(t,l){const f=Oe(!1),r=Oe(!0),m=Q(f,l,Xt,Ot,{side:ye}).material,v=[],u=new te(12,12).rotateX(-Math.PI/2),b=Q(u,l,`
    varying vec2 vUv;
    void main(){
      vec2 p=(vUv-.5)*12.;
      float d=length(p)+.145*noise(p*4.+time);
      float ridge=sin(d*8.-time*3.8+sin(atan(p.x,p.y)*4.));
      float ripple=exp(-12.*abs(d-2.54))+.41*pow(max(ridge,0.),8.)*exp(-.75*(d-2.4));
      float fade=smoothstep(2.3,2.47,d)*(1.-smoothstep(4.,5.2,d));
      gl_FragColor=vec4(.69,.91,.85,fade*ripple*.78);
    }`,void 0,{transparent:!0,blending:xe,depthWrite:!1}).material;function C(c,p,x,s=1){const a=new oe(c,m);a.position.x=p,a.scale.set(p<0?-s:s,s,s);for(const n of c===f?[0]:[-15.6,15.6]){const i=new oe(u,b);i.position.set(n,.042,0),a.add(i)}v.push({m:a,z:x}),t.add(a)}for(const c of[-1,1])for(let p=0;p<5;p++)C(f,(18.5+p%3*3)*c,126+p*136,.88+p%3*.19);for(let c=0;c<5;c++)C(r,0,76+c*105,c%2?1.24:1);return(c,p)=>{for(const{m:x,z:s}of v){const a=x.geometry===r,n=a?525:680;x.position.z=(l.travel.value-s+n*2-52)%n-n+52,x.visible=x.position.z>-260&&(a?c>=3:c!==2&&!p)}}}const Ut=ne+`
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
}`,Ht=`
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
}`;function Vt(t,l){const f=be(954),r=[];for(let c=0;c<1050;c++){const p=c%2?1:-1,x=f(),s=x*x*45,a=(s<14?13:1)+Math.pow(f(),1.46)*58;r.push(p*a,s,-(395+f()*557),.38+Math.pow(f(),2)*1.14)}const m=new Ue(new Float32Array(r),4);function v(c,p){const x=new He().copy(c);x.setAttribute("seat",m),x.instanceCount=m.count;const s=new oe(x,new ce({vertexShader:Ut,fragmentShader:Ht,defines:p?{PAPER:1}:{},uniforms:l,transparent:!0,blending:p?xt:xe,depthWrite:p}));return s.frustumCulled=!1,s.renderOrder=p?-2:-1,t.add(s),s}const u=v(new gt(.56,.38,1.42,8,1,!0),!0),b=v(new te(6,6),!1),C=new oe(new te(5,5),new ce({uniforms:l,transparent:!0,depthWrite:!1,vertexShader:`varying vec2 coord;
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
    }`}));return C.renderOrder=2,t.add(C),(c,p)=>{u.visible=b.visible=c===1||c===4,C.visible=!!p&&!p.taken&&p.z>l.travel.value-2,C.visible&&C.position.set(p.x,p.y,l.travel.value-p.z)}}const Xe=`
varying vec2 coord;
void main(){
  coord=uv;
  gl_Position=vec4(position.xy,0.,1.);
}`,Nt=`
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
}`,Kt=`
uniform sampler2D sceneImage, soft;
varying vec2 coord;
void main(){
  vec2 q=coord-.5;
  vec3 color=texture2D(sceneImage,coord).rgb;
  vec3 light=texture2D(soft,coord).rgb;
  float edge=smoothstep(.14,.78,length(q));
  color=mix(color,light,.035);
  color+=light*vec3(.99,.67,.382)*(.27+.19*night+.25*flash+.047*rising)*(1.-color*.81);
  color*=1.-edge*vec3(.28,.255,.199);
  color+=vec3(.28,.15,.036)*edge*flash;
  if(rush>.01){
    float lane=atan(q.y,q.x)*51.;
    float ray=pow(noise(vec2(lane,length(q)*3.-time*5.)),5.);
    color+=vec3(1.,.86,.54)*smoothstep(.29,.7,length(q))*ray*rush*.87;
  }
  float grain=(hash(gl_FragCoord.xy+fract(time)*79.)-.5)*.019;
  gl_FragColor=vec4(color+grain,1.);
}`;function Zt(t,l){const f=new ke(4,4,{samples:2}),r=new ke(4,4,{depthBuffer:!1}),m=r.clone(),v=new te(2,2),u=new yt(-1,1,1,-1,0,1),b=new Ve,C=k(f.texture),c=k(1),p=Q(v,{...l,source:C,cutoff:c,stepUV:k(b)},Nt,Xe,{depthTest:!1,depthWrite:!1}),x=Q(v,{...l,sceneImage:k(f.texture),soft:k(m.texture)},Kt,Xe,{depthTest:!1,depthWrite:!1});return{frame:f,resize(s,a){f.setSize(s,a),r.setSize(Math.ceil(s/4),Math.ceil(a/4)),m.setSize(r.width,r.height)},show(){b.set(1.6/r.width,0),c.value=1,C.value=f.texture,t.setRenderTarget(r),t.render(p,u),b.set(0,1.6/r.height),c.value=0,C.value=r.texture,t.setRenderTarget(m),t.render(p,u),t.setRenderTarget(null),t.render(x,u)}}}const Jt=ne+`
attribute vec4 seed;
varying vec3 tint;
uniform float soar, lights, count;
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
  }
  p.xz=mat2(cos(yaw),-sin(yaw),sin(yaw),cos(yaw))*p.xz;
  origin.y-=.16*sin(beat-.46);
  gl_Position=projectionMatrix*viewMatrix*vec4(origin+size*p,1.);
}`;function $t(t,l){const f=new He,r=[],m=(x,s,a)=>r.push(...x,...s,...a);for(const x of[-1,1]){const s=[0,.015,-.2],a=[x*.44,0,-.26],n=[x*.41,0,.16],i=[0,-.071,.24],o=[x,.099,.24];m(s,a,n),m(s,n,i),m(a,n,o),m(n,[x*.53,.02,-.16],[x*.88,.08,.35]),m([0,.015,-.52],[x*.132,-.03,.01],i),m([0,-.019,.08],[x*.123,-.097,.5],[0,-.034,.41])}O(f,"position",r,3);const v=be(108),u=[],b=90;f.instanceCount=b+24;for(let x=0;x<f.instanceCount;x++)u.push(v(),v(),v(),x);f.setAttribute("seed",new Ue(new Float32Array(u),4));const C=k(0),c=k(0),p=new oe(f,new ce({uniforms:{...l,soar:C,lights:c,count:k(b)},vertexShader:Jt,fragmentShader:"varying vec3 tint;void main(){gl_FragColor=vec4(tint,1.);}",side:ye}));return p.frustumCulled=!1,t.add(p),(x,s)=>{C.value=x,c.value=s}}const re=8.6,Ne=1.6,Ke=12.8,H=7.2,ue=[["霞海","贴近海面，借浪加速"],["星灯","靠近青灯，牵引收集加 150 分"],["雷云","看风向，逆风修正航向"],["天阙","金环求稳，赤环更窄、加 250 分"],["日宫","金光升起时加速冲刺"]],se=[["初羽",18,3.55,.55,["D3 B2 B1 C1 E2 F3 E4 D4 C3 D2","E1 F1 G2 F3 E4 D5 C4 B3 B2 C1","D1 E1 F2 E3 D4 C4 B3 A2 B1 D1","F1 G2 F4 E5 C5 B4 C2 D1 E1 F2","E3 D4 B5 A4 B2 C1 E1 F2 G4 F3","D2 B1 A2 B4 D5 F4 E2 C1 D2 D4"]],["潮汐",19,3.4,.56,["D2 C1 A1 B2 D3 F2 G1 E1 D2 C4","A3 B1 D1 F1 G3 E4 D3 C1 A1 B2","D4 F5 G3 E1 C1 A2 B4 D3 F1 G1","F2 D4 B3 A1 C1 E2 G4 F2 D1 B1","A3 C5 E4 G2 F1 D1 B2 C4 E2 G1","E1 C2 A1 B3 D5 F3 G1 E1 C1 A2","B4 D3 F1 G1 E2 D1 B1 C2 E4 D5"]],["破浪",20,3.22,.58,["C3 A2 C1 F1 G3 E5 D4 C2 A1 B3","D5 F3 G1 D1 B2 A5 C4 D1 F1 G4","E5 C3 B1 E1 G2 F5 D4 B2 A1 C1","E3 G5 F2 D1 A1 B4 D5 F3 E1 C2","A4 B5 D2 F1 G3 E4 C1 B1 A3 C5","E2 G1 F4 D5 B3 A1 D1 F2 E5 C4","A1 C1 F2 G5 E3 B1 D1 G2 F4 D5"]],["引灯",20,3.28,.59,["D3 E4* G4 F5 D5* B4 A3 C3* D2 E1","G2* F3 E4 C5* B5 A4 B3* D3 E4 F5*","G3 E2 D1* C2 B4 A5* C4 E4 G5* F3","D2* B3 A4 C5 D4* F4 G3 F2* E3 D5","B4* A2 C1 D3* F4 G5 E5 C4* B3 D2","E4 G3* F1 D2 B3* A5 C5 D4* F3 E2","D1 C2* A3 B5 D4* E5 G4 F3* E4 D5"]],["星河",21,3.12,.6,["E3 G2* F1 D2* C4 B5* A4 C3 D2* F1","G3* E4 D5 B4* C2 A1* B3 D4* F5 G4","E3* C2 B1 D1* F2 G4* E5 D3 B2* A4","C5* E4 F2* D1 B2 A3* C4 E5* G3 F1","D2 B4* A5 C3* D1 F2* G4 E3* C2 B1","A3 C5* E4 G5* F3 D2* C1 A2 B4* D5","F4* G2 E1* C3 A4 B2* D1 E3* F5 D4"]],["万灯归一",22,2.98,.62,["D4 F5* G3* E2 D4* B5 A3* C1* E2 F4","G5* E3 C4* A5 B2* D1* F2 G4* E5 C3","B1* A3 D4* F3* E1 G2* F5 D3 B4* A2","C1* E3 G2* F4 D5* B3* A1 D2* E4 C5","A4 B2* E1* G3 F5* D4 C2* A3* B5 E4","G5 F2* D1* B3 C5* E3 G1* F3* D4 B2","A4* C5 D2* F1 G4* E3* B1 A3* C4 D2","F3* G5 E4* C2* B4 A5* C3 E2* F4 D5"]],["听雷",22,3.16,.62,["D3 C2 B3 D4 E4 F3 G2 E2 D3 C4","> B4 A3 C2 E1 F3 E5 D4 B3 C2 D1","< F2 G3 E4 C5 B4 C2 D3 F4 E3 D2","A2 B4 D5 F4 G2 E1 C2 A3 B5 D4","> C3 A4 B2 D1 E3 G4 E5 C4 A2 B1","< D2 F3 G5 F4 E2 D1 B2 C4 E5 G3","> F2 D4 B5 A3 C1 D3 F4 E5 C3 D4"]],["逆风岭",23,2.98,.64,["D3 F2 G4 E5 C4 B2 A3 C5 D3 F1","< G2 E3 C1 A2 B4 D5 F3 G1 E2 D4","> B5 A3 C4 E2 G3 F5 D4 C2 A1 B3","< E4 G5 F2 D1 B3 A5 C3 E2 G3 F4","D2 B1 A4 D5 F3 G2 E4 C3 A2 B5","> D4 C1 A2 B4 D3 F1 G4 E5 C2 B3","< D5 F4 G1 E2 C4 A3 B1 D2 F5 G3","> E1 C3 A5 B2 D1 F3 G5 E4 C2 D5"]],["裂云",24,2.84,.65,["> C4 A3 B1 D2! F4 G2 E3 C5! A4 D3","< F1 G3 E5! C2 B4 D5 F2! E1 C3 A5","> B2 D1 G3 F5! C4 B1 A3 D4! F2 E5","< G4 E2 C1! A4 C5 E3 G1! F4 D2 B3","> A5 C2 E4 G3! D1 B3 C5! F4 E2 A1","< C4 E5 G2! D1 B4 A2 D3 F5! G3 E1","> B2 A4 C5! D2 F1 G4 E3! B5 C2 D1","< G2 E4 F5! C3 A1 B4 D5! F2 E3 D5"]],["双阙",23,3.08,.65,["D3 B2 C4! E5 F3? D2 B3 A4! C5 E4","F2 D1? C3 E4! G5 F3 E2? C1 B2 D3!","F4 G2 E1? D3! B5 A4 C3? E2 F4 G5!","E3 D1? B2 A4 C5! D3 F2? G3 E5 D4","C2! B1 A3? D4 E5 F3! E1? C2 A3 C4!","D5 F4 G2? E3 D1! B3 C5? E4 G3 F1!","D2 C4 B3? A1 C2! D5 E3? G2 F4 D5!","B4 A2 D1? F2 G4! E3 C2? B4 D3 D5!"]],["云梯",24,2.9,.67,["C2 A1 B3! C5 D3? E1 F3! G5 F3 E1!","D2? B4 A5! B2 C1 D4! F5? G3 F1 D3!","B5 A3? C2 D4! E5 F2 G1! E3? D5 C2","B1 A4! C5 D2? F1 G4! E5 D3? C1 A3!","C4 E2? G1 F4! E5 D2 C1! B3? A5 D4","F2 G5! E3? D1 C4 A5! B2 D3? F5 G2!","E1 C3? A4 B1! D2 E5! G4 F2? D1 B4","A5 C2! E3? F5 G2! D1 C4 B2? C3 D5!"]],["九重门",25,2.76,.69,["D3 F5! G2 E1? C4! A3 B1 D2? F4 G5!","E3? B4 A2! C1 D4? F5 G3! D2 B3? C5!","> A4 C2! E1? G3 F5! D4 C1? B3 A5! D3","G4 E2? D5! B4 A1 C2? E4! F1 G3 D5!","< C3 A2! B5 D3? F1 G4! E5 C2? A3 D1!","E4? G5 F2! C1 B3? A5 C4! E2 G3? F5!","> D2 C5! A4 B1? D3 F4! G1 E3? C4 A2!","< B5 D4? F1 G3! E5 C2! D1? F2 E4 D5!"]],["曦光",25,2.96,.68,["D3 B1 C2* E4 F5! G3 E2* C1 B4 D5!","E3? G4 F1 D2* B5 A3 C2! E1 F4* D5","B3 A1! D2 F3? G5 E4* D1 B2 A4! C5","E2 G3* F5 D3! B1 C4? E5 F2* D1 A3","B5 D2! F1 E3* G4 D5 B3? C1 E2! F4","G2 E1* D3 B4! A2 D1 F3? G5 E4* C2","A3 B5! D4 F1 E2* G4 F5 D2! B3 A1","C2 E4 G3! F1 D2 B4! A5 C3 E2 D5!"]],["焚天",26,2.8,.7,["D2 F1 G4! E5 C3? A2 B4! D1 E3 G5","< F2 D3* B5 A3! C1 E4? G3 F1 D2! B4","> A5 C2! E1 G4? D5 B3* C1 A4 D2! F3","E5 G2* D1 C4! A3 B5 D3? F1 E4! C2","< A1 D2 B4! E5 G3 F1* C2 D5? E3 G4!","> F2 C1! A4 B5 D3? F4 G1 E2! C5 B3","A2 C4* D1 F2! G5 E3 B4? A1 C2! E5","G3 F1 D2! B5 A3 C1 D4! F5 E2 D3","C5 A4 B2! D1 F3 G5! E4 C2 D3 D5!"]],["万羽朝阳",27,2.7,.72,["D3 B1 E2 G1! F4 D5 B3? A1 C2 E5!","G4 E1* D3 B5! A2 C1* E4? F2 G5 D4!","> C2 A4 B5! D2 F1 G3? E5 C3* A1 D2!","< F4 G1 E2! B3 A5 C2? D4 F5! E1 C3","B5 D2? F4! G2 D1 C4? A3 B1! E2 F5","> G3 E4! C1 A2? B5 D3! F1 E4* D2 B3","A5 C4! E1 G2* F5 D3? B2 C5! E4 D1","B3 A1! C2 E5 F3! G1 E2 D4! B5 C3","E1 G2 F4! D5 B3 A1! C2 E3 D4 D5!"]]],we=t=>Math.floor(t/3),Ze=t=>we(t)+1+"−"+(t%3+1),P=se.length;function Qt(t,l,f){const r=t.split(" "),m=r[0]===">"?1:r[0]==="<"?-1:0;return m&&r.shift(),r.map(([v,u,b])=>{const C=(v.charCodeAt(0)-68)*2.4*f,c=H+(Number(u)-3)*2.3,p=b==="!"?l*.74:l,x={x:C,y:c,r:p,wind:m*f,lamp:b==="*"};return b==="?"&&(x.r+=.35,x.risk={x:C>0?-5.8:5.8,y:c>=H?4.3:10.2,r:l*.65}),x})}function Je(t,l,f=1,r={x:0,y:H,z:0}){const[,m,v]=se[t],u=l.flatMap(x=>Qt(x,v,f));let b=0,C=r;for(const[x,s]of u.entries()){const a=Math.hypot(s.x-C.x,s.y-C.y),n=x%10;s.span=x===0?1.6:C.risk?1.36:.77+a*.047+(n===0?.14:n===9?-.07:0),b+=s.span,C=s}let c=r.z;const p=(t<6?158:167)*l.length/se[t][4].length;for(const[x,s]of u.entries()){const a=we(t)===4?Math.max(0,(x/u.length-.65)/.35):0;if(s.span*=p*m/b,s.z=c+=s.span,s.sprint=a,s.speed=m*(1+.36*a),s.lamp){const n=u[x-1]??r;s.lamp={x:$(n.x,s.x,.68),y:$(n.y,s.y,.68),z:c-s.span*.38}}}return u}function eo(t){if(t===P)return{rings:[],goal:1/0};const l=Je(t,se[t][4]);return{rings:l,goal:Math.ceil(l.length*se[t][3]-1e-6)}}function $e(t){const l=[2,5,8,11,14][t.leg%5],f=se[l][4],r=Math.floor(Math.random()*(f.length-1)),m=Je(l,f.slice(r,r+2),Math.random()<.5?1:-1,t.rings.at(-1));for(const v of m)v.chapter=we(l),v.speed*=1+Math.min(.22,t.leg*.015);t.rings.push(...m),t.leg++}function to(t,l,f,r){const m=t.risk&&Math.hypot(t.risk.x-l,t.risk.y-f)<=t.risk.r*.87?t.risk:t,v=Math.hypot(m.x-l,m.y-f),u=v<=m.r*.87,b=u&&v<=.95,C=m!==t,c=u?(b?200:100)+Math.min(r,10)*20+(C?250:0):0;return{hit:u,perfect:b,points:c,risk:C,target:m}}function oo(t){const l={level:t,...eo(t),leg:0,index:0,distance:0,time:0,x:0,y:H,aimX:0,aimY:H,drift:0,wind:0,combo:0,bestCombo:0,score:0,caught:0,perfects:0,lamps:0,misses:0,boost:0,skim:0,speed:0,done:!1};return t===P&&$e(l),l.chapter=l.rings[0].chapter??we(t),l}function ze(t,l,f){t.aimX=R(l,-re,re),t.aimY=R(f,Ne,Ke)}function Qe(t){const l=t.rings.length;return t.caught<t.goal?0:t.caught>=l*.92&&t.perfects>=l*.4?3:t.caught>=l*.8?2:1}function so(t,l){const f=to(l,t.x,t.y,t.combo);return f.hit?(t.combo++,t.caught++,f.perfect&&t.perfects++,t.bestCombo=Math.max(t.bestCombo,t.combo),t.score+=f.points,t.boost=f.perfect?1.12:.96):(t.combo=t.boost=0,t.misses++),t.index++,t.level===P?(t.index===16&&$e(t),t.index===21&&(t.rings.splice(0,20),t.index=1),t.done=t.misses>=5,t.chapter=t.rings[t.index].chapter):t.done=t.index===t.rings.length,f}function ao(t,l,f=0,r=0){let m;for(;l>1e-8&&!t.done;){const v=t.rings[t.index],u=v.z-t.distance,b=1-u/v.span,C=.5*q(t.boost,0,.86);t.speed=v.speed*(1+C+.18*t.skim);const c=Math.min(l,1/90,u/t.speed);t.time+=c,l-=c,t.boost=Math.max(0,t.boost-c),t.wind=v.wind*q(b,.08,.42);const p=t.level===P?2.2:1.45+R(t.level-6,0,3)*.36;t.drift=j(t.drift,t.wind*p,3.8,c),(f||r)&&ze(t,t.aimX+f*c*15,t.aimY+r*c*12);const x=R(t.aimX+t.drift*(1-(t.aimX/re)**2),-re,re);t.x+=R(j(t.x,x,15,c)-t.x,-19*c,19*c),t.y+=R(j(t.y,t.aimY,15,c)-t.y,-15*c,15*c);const s=(t.chapter===0||t.chapter===4)&&t.y<3.1;t.skim=j(t.skim,s?1:0,s?6:3,c),t.distance+=t.speed*c;const a=v.lamp;if(a&&!a.taken&&Math.abs(a.z-t.distance)<14){const n=Math.hypot(a.x-t.x,a.y-t.y);n<3.8&&(a.x=j(a.x,t.x,9,c),a.y=j(a.y,t.y,9,c),n<1.75&&Math.abs(a.z-t.distance)<3&&(a.taken=!0,t.lamps++,t.score+=150))}v.z-t.distance<1e-7&&(m=so(t,v))}return m}const et="sunwake.journey.1",ie=t=>document.getElementById(t),tt=t=>"★".repeat(t)+"☆".repeat(3-t);function no(){try{const t=JSON.parse(localStorage.getItem(et));if(Array.isArray(t))return t}catch{}return[]}function io(){const t=Array.from({length:P+1},()=>({score:0,stars:0}));function l(){const v=no();for(const[u,b]of t.entries()){const{score:C,stars:c}=v[u]||{};Number.isSafeInteger(C)&&C>b.score&&(b.score=C),u<P&&Number.isInteger(c)&&c>b.stars&&c<=3&&(b.stars=c)}}l();function f(){const v=t.findIndex(u=>!u.stars);return v<0?P:v}function r(v){l();const u=t[v.level];u.score=Math.max(u.score,v.score),u.stars=Math.max(u.stars,Qe(v));let b=!0;try{localStorage.setItem(et,JSON.stringify(t))}catch{b=!1}return{best:u.score,saved:b}}function m(v){l();const u=f();ie("stars").textContent="★ "+t.reduce((b,C)=>b+C.stars,0)+" / 45",ie("chapters").replaceChildren();for(const[b,[C,c]]of ue.entries()){const p=document.createElement("div");p.className="scroll",p.innerHTML="<div><b>"+"壹贰叁肆伍"[b]+"</b>"+C+"<small>"+c+"</small></div>";for(let x=b*3;x<b*3+3;x++){const s=document.createElement("button"),a=t[x];s.disabled=x>u,s.classList.toggle("current",x===u);const n=s.disabled?"未解锁":a.stars?tt(a.stars):"待启程";s.innerHTML="<span>"+Ze(x)+"</span> "+se[x][0]+"<small>"+n+"</small>",s.title="最高分 "+a.score,s.onclick=()=>v(x),p.append(s)}ie("chapters").append(p)}ie("endless").disabled=u<P,ie("endless").textContent=u<P?"无尽 · 通关后开启":"无尽模式 · "+t[P].score,ie("endless").onclick=()=>v(P)}return{unlocked:f,save:r,show:m}}function ro(){const t=document.getElementById("radar").getContext("2d"),l=document.getElementById("sight"),f=new ae;t.setTransform(20,0,0,-20,240,160+20*H);function r(m,v){const{x:u,y:b,r:C,risk:c}=m;t.setLineDash(v?[.5,.48]:[]),t.strokeStyle=v?"#fff4dbad":"#ffda84",t.fillStyle="#ffbf4122",t.lineWidth=v?.2:.32;function p(x,s,a){t.beginPath(),t.arc(x,s,a*.87,0,2*Math.PI),t.stroke(),v||t.fill()}p(u,b,C),c&&(t.strokeStyle=v?"#ffa09199":"#ff7960",p(c.x,c.y,c.r))}return(m,v)=>{const u=m.rings[m.index],b=m.rings[m.index+1];f.set(m.x,m.y,m.distance-u.z).project(v),l.style.transform="translate("+(f.x+1)*innerWidth/2+"px,"+(1-f.y)*innerHeight/2+"px)",t.clearRect(-12,H-8,24,16),b&&r(b,!0),r(u,!1),t.setLineDash([]),t.beginPath(),t.moveTo(m.x-1.28,m.y-.38),t.lineTo(m.x,m.y+.68),t.lineTo(m.x+1.28,m.y-.38),t.lineTo(m.x,m.y-.08),t.closePath(),t.lineWidth=.24,t.strokeStyle="#073541",t.stroke(),t.fillStyle="#85ffef",t.fill()}}const A=t=>document.getElementById(t),J=A("world"),Ge=(t,l)=>String(t).padStart(l,"0"),de=io(),Y=Wt();async function co(){const t=new pt({canvas:J,alpha:!1,powerPreference:"high-performance"}),l=new bt,f=new Re(52,1,.18,810);f.rotation.order="YXZ";const r={time:k(0),travel:k(0),night:k(0),rising:k(0),flash:k(0),rush:k(0),gust:k(0),storm:k(0),skyWidth:k(2),sunHeight:k(.207),viewport:k(new Ve),bird:k(new ae(0,H,0))};let m=0;const v=g=>g.then(G=>(window.__GAME_LOADING__?.setProgress?.(++m,2),G)),u=new wt,[b,C]=await Promise.all([v(u.loadAsync(Dt)),v(u.loadAsync(Ct))]),c=Gt(l,r,b,C),p=Tt(l,r),x=jt(l,r),s=Rt(l,r),a=Vt(l,r),n=$t(l,r),i=Zt(t,r),o=r.bird.value,y=ro();let e,d,w,h,D,F,E=0,M=0,B=0,S=0;const W=new Set,ee=()=>Ae((1.36-f.aspect)*1.15);function V(){const g=innerWidth,G=innerHeight,L=Math.min(devicePixelRatio,2,Math.sqrt(32e5/(g*G)));t.setSize(Math.round(g*L),Math.round(G*L),!1),t.getDrawingBufferSize(r.viewport.value),c.resize(J.width,J.height),i.resize(J.width,J.height),f.aspect=g/G,f.updateProjectionMatrix(),r.skyWidth.value=Math.max(1.25,f.aspect*1.15),(d==="paused"||d==="result")&&_e(0)}addEventListener("resize",V);function N(g){d=g,document.body.dataset.state=g,A("panel").hidden=g!=="paused"&&g!=="result",A("map").hidden=g!=="map",A("select").hidden=g!=="title",A("pause").hidden=g!=="flight",W.clear(),h=null,document.activeElement instanceof HTMLButtonElement&&document.activeElement.blur()}function le(g){return g===P?"无尽模式":Ze(g)+" · "+se[g][0]}function Pe(){return e.level===P?"余羽 "+(5-e.misses):"目标 "+e.goal+" / "+e.rings.length}function Se(){A("goal").textContent=e.level===P?"∞":" / "+e.rings.length,A("chapter").textContent=ue[e.chapter][0]+" · "+le(e.level),A("lesson").innerHTML=(e.level===P?"漏五环结束本次飞行":"穿过 "+e.goal+" 道日环过关")+"<br>"+(e.level===0?"上下左右或斜飞 · 青羽对准环心":ue[e.chapter][1])}function De(g,G){e=oo(g),E=M=B=S=0,r.flash.value=r.rush.value=r.gust.value=r.storm.value=0,o.set(0,H,0),x.reset(),A("caught").textContent="00",A("score").textContent="000000",A("distance").style.width="0%",A("lesson").style.opacity="1",w?.cancel(),N(G),G==="flight"?(Se(),Y.begin()):(Y.setActive(!1),A("destination").textContent=le(de.unlocked()))}function me(g){g<=de.unlocked()&&De(g,"flight")}function Ce(){De(0,"title")}function ot(){De(0,"map"),de.show(me)}function fe(){d==="flight"&&(N("paused"),Y.setActive(!1),A("caption").textContent=le(e.level),A("result").textContent="歇羽",A("summary").innerHTML="鼠标 · 方向键 / WASD · 单指拖动<br>青羽对准金环，虚线预告下一环<br>穿环加速，正中基础分翻倍<br>"+ue[e.chapter][1]+"<br>已穿 "+e.caught+" 环　"+Pe()+(e.level===P?"":"<br>二星 80%　三星 92% 且圆心 40%"),A("again").textContent="继续",A("replay").hidden=!1,w?.pause())}function Ee(){d==="paused"?(N("flight"),Y.setActive(!0),w?.play()):d==="title"?me(de.unlocked()):d==="result"&&me(D)}function st(){const g=Qe(e),G=e.level===P,{best:L,saved:T}=F,I=e.level===P-1;D=e.level+(g?1:0),A("caption").textContent=le(e.level)+(G?"":"　"+tt(g)),A("result").textContent=G?"归羽":g?I?"万羽朝阳":"旭日重光":"长夜未尽",A("summary").innerHTML="<strong>"+Ge(e.score,6)+"</strong>日环 "+e.caught+(G?"":" / "+e.rings.length)+"　圆心 "+e.perfects+(e.lamps?"　青灯 "+e.lamps:"")+"<br>最长连击 "+e.bestCombo+"　最佳分数 "+L+(G?"":g?I?"<br>无尽模式已开启":"<br>下一关　"+le(D):"<br>还差 "+(e.goal-e.caught)+" 环过关")+(T?"":"<br>浏览器未允许保存，仅本次有效"),A("again").textContent=g?I?"无尽模式":"下一关":"再飞一次",A("replay").hidden=!g,N("result"),Y.setActive(!1)}A("select").onclick=A("choose").onclick=ot,A("replay").onclick=()=>me(e.level),A("launch").onclick=A("again").onclick=Ee,A("pause").onclick=fe,A("home").onclick=A("back").onclick=Ce,A("sound").onclick=()=>{const g=Y.toggle(d==="flight");A("sound").setAttribute("aria-pressed",String(g)),A("sound").setAttribute("aria-label",g?"关闭声音":"开启声音")},A("fullscreen").hidden=!document.fullscreenEnabled,A("fullscreen").onclick=async()=>{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen().catch(()=>{})},document.addEventListener("fullscreenchange",()=>{A("fullscreen").setAttribute("aria-label",document.fullscreenElement?"退出全屏":"全屏")}),addEventListener("keydown",g=>{if(!(g.altKey||g.ctrlKey||g.metaKey)){if(g.code==="Space"||g.code==="Enter"){if(document.activeElement instanceof HTMLButtonElement)return;g.preventDefault(),g.repeat||(d==="flight"?fe():Ee())}g.code==="Escape"&&!g.repeat&&(d==="map"?Ce():d==="paused"?Ee():fe()),g.code==="KeyM"&&!g.repeat&&A("sound").click(),g.code==="KeyF"&&!g.repeat&&A("fullscreen").click(),d==="flight"&&W.add(g.code)}}),addEventListener("keyup",g=>W.delete(g.code)),addEventListener("blur",fe),document.addEventListener("visibilitychange",()=>{document.hidden&&fe()}),J.addEventListener("pointerdown",g=>{d!=="flight"||!g.isPrimary||(h={id:g.pointerId,x:g.clientX,y:g.clientY},J.setPointerCapture(g.pointerId),g.pointerType==="mouse"&&Te(g))});function Te(g){if(!(d!=="flight"||!g.isPrimary)){if(g.pointerType==="mouse")ze(e,(g.clientX/innerWidth-.5)*re*2.4,H-(g.clientY/innerHeight-.5)*(Ke-Ne)*1.4);else if(h?.id===g.pointerId){const G=Math.max(24/innerWidth,17/innerHeight);ze(e,e.aimX+(g.clientX-h.x)*G,e.aimY-(g.clientY-h.y)*G),h.x=g.clientX,h.y=g.clientY}}}J.addEventListener("pointermove",Te),J.addEventListener("lostpointercapture",g=>{h?.id===g.pointerId&&(h=null)});function at({hit:g,perfect:G,points:L,risk:T,target:I}){const U=A("praise");g?(A("caught").textContent=Ge(e.caught,2),r.flash.value=G?1:.63,x.pass(I,G),U.innerHTML=(T?"破险":G?"正中":"入环")+"<small>"+(e.combo>1?"× "+e.combo+"　":"")+"+"+L+"</small>",Y.hit(e.combo,G)):(U.textContent="错过",Y.miss()),w?.cancel(),w=U.animate([{opacity:0,transform:"translateY(14px) scale(.78)"},{opacity:1,transform:"translateY(0) scale(1)",offset:.12},{opacity:1,transform:"translateY(-6px)",offset:.6},{opacity:0,transform:"translateY(-26px)"}],{duration:920,easing:"ease-out",fill:"forwards"})}function pe(g,G){const L=A(g);L.textContent!==G&&(L.textContent=G)}function nt(){const g=e.rings[e.index],G=g.sprint>0,T=(g.wind>0?"横风 →":g.wind<0?"← 横风":"")||(g.risk?"赤环 +250":G?"日宫冲刺":e.skim>.45?"掠水加速":e.boost>.15?"穿环加速":"");pe("effect",T),pe("speed",String(Math.round(e.speed))),pe("chain",Pe()+(e.combo>1?" · "+e.combo+" 连":"")),pe("event",e.chapter===1||g.lamp?"青灯 "+e.lamps:"");const I=e.level===P?(e.index%20+1-(g.z-e.distance)/g.span)/20:e.distance/e.rings.at(-1).z;A("distance").style.width=100*I+"%",A("praise").classList.toggle("light",r.night.value>.42),e.level===0&&e.index>0&&e.time<10&&pe("lesson","穿环加速 · 虚线预告下一环 · 贴海借浪"),A("lesson").style.opacity=String(1-q(e.time,e.level===0?8:4.1,e.level===0?9:5.1)),Y.loop(e.time,r.night.value,E,r.flash.value,r.rush.value,G)}const he=(g,G)=>Number(W.has(g)||W.has(G));function it(g){const G=o.x,L=o.y,T=e.chapter,I=e.lamps,U=ao(e,g,he("ArrowRight","KeyD")-he("ArrowLeft","KeyA"),he("ArrowUp","KeyW")-he("ArrowDown","KeyS"));if(e.lamps!==I&&Y.collect(),(U||e.lamps!==I)&&(A("score").textContent=Ge(e.score,6)),U&&at(U),T!==e.chapter&&Se(),e.done){if(d==="flight"&&(N("soar"),F=de.save(e),Y.end(e.caught>=e.goal||e.level===P)),S+=g,e.distance+=e.speed*g,S>4.8){st();return}}else nt();o.x=e.x*(1-q(S,0,2.5)),o.y=e.y+q(S,.3,4)*5+q(S,0,3.9)**2*(17.8+6*ee()),E=j(E,R((o.x-G)/(g*18),-1,1),7.25,g),M=j(M,R((o.y-L)/(g*9),-1,1),6.7,g),B=j(B,Ae(e.combo/6+r.rush.value*.5),4.2,g),r.flash.value=j(r.flash.value,0,4.6,g),r.rush.value=j(r.rush.value,e.done?0:q(e.boost,0,.86)+e.skim*.35,11,g)}function _e(g){const G=r.time.value,L=ee(),T=q(e.time,0,1.55),I=q(S,0,3.9),U=e.caught>=e.goal||e.level===P,Le=e.rings[e.index]?.sprint??(e.chapter===4?1:0),rt=e.level===P?e.index%20/20:e.distance/e.rings.at(-1).z,ct=[0,.89+.1*Math.sin(e.time*.09),.69,.27,.53*(1-q(rt,.15,.89))][e.chapter];r.travel.value=e.distance,r.night.value=j(r.night.value,$(ct,U?0:.87,I)*T,3,g),r.storm.value=j(r.storm.value,e.chapter===2?T:Math.abs(e.wind)*.56,2,g),r.gust.value=e.wind,r.rising.value=(U?I:0)+.2*Ae(e.caught/e.goal)+.68*Le,r.sunHeight.value=.207-.022*T+.025*Math.sin(e.time*.136)+.03*I;const lt=$(1.24,4.05,T),qe=$(Math.max(11.55,10.6/f.aspect),Math.max(16.6,13.5/f.aspect),T),ft=o.x*$(.016,.007,L)-E*.016,je=I*I;o.z=-je*39,f.position.set(o.x-.52*E+.154*Math.sin(G*.41)*(1-T),o.y+lt*qe/$(11.55,16.6,T)-je*(17.8+6*L),qe),f.rotation.set(-.033-.048*T+.058*I,ft+.0018*Math.sin(G*.19),E*.049),f.fov=52+1.8*T+r.flash.value*2.2+r.rush.value*3.8-4*I,f.updateProjectionMatrix(),p(g,T,E,M,B,f),x.draw(e.done&&e.level===P?0:T,e,B),s(e.chapter,Le),a(e.chapter,!e.done&&e.rings[e.index]?.lamp),n(S,e.caught),c.draw(t,f,i.frame),i.show(),d==="flight"&&y(e,f)}Ce(),V();let Fe=performance.now();function Ie(g){const G=R((g-Fe)*.001,0,.083);Fe=g,d!=="paused"&&d!=="result"&&(r.time.value+=G,G>0&&(d==="flight"||d==="soar")&&it(G),_e(G)),requestAnimationFrame(Ie)}await A("title").querySelector("img").decode(),Ie(Fe),window.__GAME_LOADING__?.ready?.()}co().catch(t=>{console.error(t),window.__GAME_LOADING__?.fail?.("载入失败，请确认已开启硬件加速后重试")});
