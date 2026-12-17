import{W as Je}from"./three-webgl-B8o9P-Vm.js";import{aa as oe,a6 as fe,cf as Ue,al as Qe,b0 as te,cg as et,b as ze,as as Ge,a8 as me,aW as he,D as ve,g as ne,ch as tt,C as ot,c2 as at,ci as Oe,cj as st,ck as Ve,aS as nt,an as it,a7 as Be,cl as rt,cm as ct}from"./three-core-cJ8-G__o.js";(function(){const v=document.createElement("link").relList;if(v&&v.supports&&v.supports("modulepreload"))return;for(const g of document.querySelectorAll('link[rel="modulepreload"]'))f(g);new MutationObserver(g=>{for(const x of g)if(x.type==="childList")for(const y of x.addedNodes)y.tagName==="LINK"&&y.rel==="modulepreload"&&f(y)}).observe(document,{childList:!0,subtree:!0});function p(g){const x={};return g.integrity&&(x.integrity=g.integrity),g.referrerPolicy&&(x.referrerPolicy=g.referrerPolicy),g.crossOrigin==="use-credentials"?x.credentials="include":g.crossOrigin==="anonymous"?x.credentials="omit":x.credentials="same-origin",x}function f(g){if(g.ep)return;g.ep=!0;const x=p(g);fetch(g.href,x)}})();const lt="/sunwake-web/assets/dawn-4rENXaUO.png",ft="/sunwake-web/assets/islands-DpCdrYNk.png",{clamp:N,lerp:ee,smoothstep:j,damp:Q}=Ue,pe=m=>N(m,0,1),S=m=>({value:m});function ue(m){return()=>(m=Math.imul(1664525,m)+1013904223>>>0,m/4294967296)}const ae=`
uniform float time, travel, night, rising, flash, skyWidth, sunHeight;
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
`,pt=`
varying vec3 vPos;
varying vec2 vUv;
void main(){
  vUv=uv;
  vec4 w=modelMatrix*vec4(position,1.);
  vPos=w.xyz;
  gl_Position=projectionMatrix*viewMatrix*w;
}`;function K(m,v,p,f=pt,g={}){return new oe(m,new fe({uniforms:v,vertexShader:f,fragmentShader:ae+p,...g}))}function W(m,v,p,f){m.setAttribute(v,new Qe(p,f))}const dt=`
varying vec3 ray;
void main(){
  ray = vec3(position.xy / vec2(projectionMatrix[0][0],projectionMatrix[1][1]),-1.)*mat3(viewMatrix);
  gl_Position=vec4(position.xy,1.,1.);
}`,mt=`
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
  float eclipse=1.-smoothstep(.141,.142,length(q-vec2((travel<620.?.322:-.322)*(1.-night),.013)));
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
  gl_FragColor=vec4(c,1.);
}`,ht=`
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
}`,vt=`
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
}`;function ut(m,v,p,f){const g=K(new te(2,2),{...v,sky:S(p)},mt,dt,{depthWrite:!1,depthTest:!1});g.renderOrder=-100,g.frustumCulled=!1,m.add(g);const x=[[3,451,124],[467,996,7],[1004,1653,227],[1654,2170,47]].map(([s,t,e])=>{const n=new te((t-s)/(661-e),1),l=n.attributes.uv;for(let d=0;d<l.count;d++)l.setXY(d,(s+(t-s)*l.getX(d))/2172,1-(661-(661-e)*l.getY(d))/724);return n}),y=new et,b=ue(931),k=[],u=K(x[0],{...v,atlas:S(f)},ht).material;function c(s,t,e,o,n=!1,l=1){const d=new oe(x[s],u);d.scale.set(o*l,o,1),d.position.set(t,o*.5-.35,-e),n?(k.push({mesh:d,x:t,height:o,width:l}),y.add(d)):m.add(d)}for(let s=-10;s<=10;s++){const t=s*58,e=(.58+b())*(18+Math.min(1,Math.abs(t)/205)*64);c(2,t,430+b()*76,e,!1,(1.35+b()*.65)*(s%2?-1:1))}for(const s of[-1,1])for(let t=0;t<6;t++){const e=(15+t*9+b()*17)*(s===1?.86:1.08);c(t===2?0:2,s*(46+45*t),245+26*b(),e,!1,s*(1.2+b()*.38))}c(1,-66,123,54,!0),c(3,65,99,42,!0),c(0,-61,58,29,!0),c(2,93,207,50,!0);for(let s=222;s<1690;s+=48+b()*21)for(const t of[-1,1]){const e=21+b()*46,o=b()>.5?2:0,n=t*(48+b()*42+e*.39);c(b()>.77?t>0?1:3:o,n,s+b()*34,e,!0)}m.add(y);const z=new ze(8,8,{depthBuffer:!0}),a=K(new te(1900,1100).rotateX(-Math.PI/2),{...v,mirror:S(z.texture)},vt);a.position.z=-460,m.add(a);const i=new Ge;return{resize(s,t){z.setSize(Math.round(s*.62),Math.round(t*.62));const e=Ue.smoothstep(s/t,.4,1.55);for(const{mesh:o,x:n,height:l,width:d}of k){const r=l*(.62+.38*e);o.position.x=n*(.39+.61*e),o.position.y=r*.5-.35,o.scale.set(r*d,r,1)}},draw(s,t,e){y.position.z=v.travel.value*.78,i.projectionMatrix.copy(t.projectionMatrix),i.position.copy(t.position),i.position.y*=-1;const{x:o,y:n,z:l}=t.rotation;i.rotation.set(-o,n,-l,t.rotation.order),a.visible=!1,s.setRenderTarget(z),s.render(m,i),s.setRenderTarget(e),a.visible=!0,s.render(m,t)}}}function gt(m,v){const g=new me,x=[];for(let t=0;t<4;t++)for(let e=1;e<46;e++){const o=(t*46+e)*2;x.push(o-2,o-1,o,o,o-1,o+1)}g.setIndex(x),W(g,"position",new Float32Array(1104),3),W(g,"uv",new Float32Array(736),2);const y=S(0),b=K(g,{...v,energy:y},`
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
    }`,void 0,{transparent:!0,depthWrite:!1,side:ve,forceSinglePass:!0,blending:he});b.frustumCulled=!1,b.renderOrder=3,m.add(b);const k=Array.from({length:4},()=>Array.from({length:46},()=>new ne)),u=new ne,c=new ne,z=new ne,{position:a,uv:i}=g.attributes;let s=-1;return(t,e,o,n)=>{const l=v.travel.value;if(b.visible=o>.02,!b.visible){s=-1;return}y.value=o*(.38+.49*n+v.flash.value*.59);for(let d=0;d<4;d++){const r=k[d];if(s<0)for(const h of r)h.copy(t[d]);else if(s!==l){r.unshift(r.pop());for(let h=1;h<46;h++)r[h].z+=l-s}r[0].copy(t[d]);for(let h=1;h<45;h++)z.addVectors(r[h-1],r[h+1]).multiplyScalar(.5),r[h].lerp(z,.44);for(let h=0;h<46;h++){const M=r[h],P=2*(d*46+h),A=Math.max(h/45,(M.z-r[0].z)/(d<2?9:7)),F=(d<2?.22:.283)*(.82+n*.6)*(1-.55*Math.min(1,A));c.subVectors(e.position,M),u.subVectors(r[Math.min(45,h+1)],r[Math.max(h-1,0)]).cross(c).normalize().multiplyScalar(F),a.setXYZ(P,M.x-u.x,M.y-u.y,M.z-u.z),a.setXYZ(P+1,M.x+u.x,M.y+u.y,M.z+u.z),i.setXY(P,-1,A),i.setXY(P+1,1,A)}}a.needsUpdate=i.needsUpdate=!0,s=l}}const xt=ae+`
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
}`,yt=ae+`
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
}`;function wt(){const m=[],v=[],p=[],f=[];function g(c,z,a,i,s,t,e){m.push(c,z,a),v.push(i,s),p.push(t,e)}function x(c,z,a){for(let i=0;i<z;i++)for(let s=0;s<a;s++){const t=c+i*(a+1)+s,e=t+a+1;f.push(t,e,t+1,e,e+1,t+1)}}function y(c,z,a,i,s,t,e,o=0){const n=m.length/3,l=z>=4?30:14;for(let d=0;d<=l;d++){const r=d/l,h=1-r,M=i.map((D,O)=>D*h*h+2*h*r*s[O]+r*r*t[O]),P=ee(s[0]-i[0],t[0]-s[0],r),A=ee(s[2]-i[2],t[2]-s[2],r),F=Math.atan2(A,P),q=Math.pow(Math.sin(Math.PI*Math.pow(r,.83)),z<1?.77:.61),ie=e*(q+.19*h);for(let D=-2;D<=2;D++){const O=D/2,V=ie*O;g(c*(M[0]-Math.sin(F)*V),M[1]+V*(o-.26*O),M[2]+Math.cos(F)*V,O,r,z,a)}}x(n,l,4)}for(const c of[-1,1]){const z=[[4.29,-1.27],[4.17,-.62],[4.1,-.01],[3.96,.5],[3.67,.93],[3.38,1.25],[3.1,1.5],[2.76,1.64],[2.43,1.7],[2.12,1.75]];z.forEach(([a,i],s)=>{const t=s/(z.length-1);y(c,0,t,[1.71-t*.9,.041-.042*t,-.53+.58*t],[2.82-t*1.1,.02,-.52+1.44*t],[a,.25-.47*t,i],.276+t*.018,.1)});for(let a=0;a<10;a++){const i=a/9;y(c,0,1-i,[1.18-i*1.12,.04,-.3],[1.7-1.61*i,.014,.68],[1.94-1.61*i,-.17+.09*i,1.72-.52*i*i],.194,-.14)}for(let a=0;a<2;a++){const i=a?15:18;for(let s=0;s<i;s++){const t=s/(i-1),e=.06+t*1.87,o=-.26-.34*Math.sin(t*1.9),n=.131+a*.071,l=a?.6:1.14;y(c,1+a,t,[e*.8,n,o],[e+t*.38,n+.062,o+l*.39],[e+.24+t*(a?.38:.98),n-.05,o+l*(1.16-.34*t*t)],a?.144:.17,.12)}}y(c,3,0,[.04,.2,-.27],[1.3,.29,-.77],[2.31,.166,-.57],.061),y(c,3,1,[1.74,.153,-.52],[3.18,.22,-.79],[4.58,.49,-1.6],.03),y(c,3,.4,[1.72,.142,-.34],[3.33,.134,-.26],[4.55,.268,-.48],.021);for(let a=0;a<4;a++){const i=a/3;y(c,4,i*c,[.045,-.012-.044*i,.37],[.4+i*.74,-.03-.18*i,1.88],[.4+i*1.58,-.33+.42*i,3.39-1.13*i],.195-i*.059,i*c*.37)}y(c,5,c*.51,[.05,-.12,.4],[.57,-.23,2.56],[1.66,-.39,4.34],.128,.29),y(c,6,c,[.12,0,.7],[1.15,-.36,2.58],[2.45,.06,3.76],.043),y(c,6,c*.39,[.03,.043,.36],[.06,-.054,2.6],[.52,-.38,4.15],.023);for(let a=0;a<5;a++){const i=a/4;y(c,1,i,[.065,.413-i*.05,-.45+i*.42],[.28,.39-i*.083,.06+i*.26],[.29+i*.16,.32-i*.16,.32+i*.44],.092)}y(c,7,c,[.046,.63,-.94],[.144,.98,-.82],[.267,1.29,-.28],.039),y(c,7,c*.41,[.04,.62,-.89],[.19,.93,-.67],[.359,1.1,.021],.028)}y(1,7,.1,[0,.63,-.91],[.02,1.1,-.72],[0,1.44,-.35],.041),y(1,4,.1,[.03,.23,.23],[0,.07,1.86],[.014,-.23,3.14],.158);const b=[[-1.38,.481,.003,.006],[-1.14,.537,.109,.087],[-1.012,.562,.156,.136],[-.88,.555,.171,.173],[-.73,.485,.15,.169],[-.58,.329,.144,.212],[-.36,.18,.245,.26],[-.112,.068,.319,.299],[.157,.054,.34,.266],[.426,.002,.292,.203],[.71,-.023,.216,.126],[.96,-.116,.096,.049],[1.23,-.17,.004,.008]],k=m.length/3;b.forEach(([c,z,a,i],s)=>{for(let t=0;t<=24;t++){const e=(t/12-1)*Math.PI;g(Math.sin(e)*a,z+Math.cos(e)*i,c,e/Math.PI,s/(b.length-1),8,1)}}),x(k,b.length-1,24);const u=new me;return W(u,"position",m,3),W(u,"uv",v,2),W(u,"plume",p,2),u.setIndex(f),u}function bt(m,v){const p={beat:S(.73),strength:S(.144),bank:S(0),speed:S(0),heat:S(0)},f=new oe(wt(),new fe({uniforms:{...v,...p},vertexShader:xt,fragmentShader:yt,side:ve}));m.add(f);const g=gt(m,v),x=Array.from({length:4},()=>new ne);return(y,b,k,u,c,z)=>{const a=v.time.value;p.beat.value+=y*(2.26+b*2.71+u*.7),p.strength.value=Q(p.strength.value,.123+b*(.112+u*.102),4.6,y),p.bank.value=k,p.speed.value=b,p.heat.value=c,f.position.copy(v.bird.value),f.position.y+=Math.sin(a*1.8)*.062-Math.cos(p.beat.value)*.054,f.rotation.set(.227+u*.17+.032*Math.sin(a*1.27),-.31*k,-.66*k+.041*Math.sin(a*1.31),"YXZ"),f.updateMatrixWorld();const i=p.strength.value,s=p.beat.value+1.27*.25;for(let t=0;t<2;t++){const e=t*2-1,o=.32+Math.sin(s)*i-k*e*.08,n=-.091+Math.sin(s-.62)*i*1.18,l=.49+Math.sin(s-1.23)*i*1.31,d=1.34*Math.cos(o)+.96*Math.cos(n)+1.99*Math.cos(l),r=.25+1.34*Math.sin(o)+.96*Math.sin(n)+1.99*Math.sin(l)+1.27*(.13+.061*4.29);x[t].set(e*d,r,-1.27+b*.18*4.29).applyMatrix4(f.matrixWorld);const h=Math.sin(a*3-2.17*2.6+e*1.02);x[t+2].set(e*1.66+h*.66-k*.93,-.39+Math.sin(a*3.6-2.17*2.4+e*1.53)*.19+b*.18,4.34+h*.072).applyMatrix4(f.matrixWorld)}g(x,z,b,c)}}const Z=8.6,se=16,qe=["壹 · 霞海","贰 · 星灯","叁 · 天阙"],Xe=m=>17*m+.125*m*m,Mt=[[3.6,0,4.1],[2.65,-4.8,4],[2.55,-6.8,5.8],[2.52,-1.2,7.3],[2.51,5.8,6.4],[2.44,3.8,4],[2.42,-3.8,4.3],[2.41,0,6.5],[2.94,6.2,9.8],[2.29,1,10.3],[2.24,-6.4,7.2],[2.21,-2,4.2],[2.21,5.4,4.7],[2.17,6.9,8.2],[2.18,-1.6,10.1],[2.15,-6.6,7.8],[2.62,.4,4],[2.05,6.5,4],[1.98,1.9,5.4],[1.93,-6.4,8.1],[1.91,-3,6],[1.88,4.6,4.2],[1.87,-4.2,6.4],[1.89,0,9.6]];let ye=0;const E=Mt.map(([m,v,p],f)=>{ye+=m;const g=3.67-Math.floor(f/8)*.25;return{t:ye,x:v,y:p,r:g,z:Xe(ye),duration:m}}),$=E.at(-1).t;function zt(m,v){const p=E[v-1],f=E[v];if(!f)return p.y+j(m-$,.3,4)*5;const g=N((m-(p?.t??0))/f.duration,0,1),x=v===1||v===11||v===17?2.35:.47;return ee(p?.y??7.19,f.y,j(g,0,1))-x*Math.sin(Math.PI*g)**2}function kt(m,v,p){const f=Math.abs(m.x-v),g=f<=m.r*.87,x=f<=.95;return{hit:g,perfect:x,points:g?(x?200:100)+Math.min(p,10)*20:0}}const Pt=`
uniform float fade,aligned,spin,impact,miss;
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
  c=mix(c,vec3(.32,.61,.7),miss*.83);
  c+=vec3(.61,.42,.212)*impact;
  gl_FragColor=vec4(c,min(1.,alpha)*fade);
}`,At=ae+`
attribute vec2 sizePhase;
attribute float brightness;
varying vec2 tint;
void main(){
  vec4 p=modelViewMatrix*vec4(position,1.);
  gl_Position=projectionMatrix*p;
  gl_PointSize=clamp(sizePhase.x*viewport.y/max(.18,-p.z),1.,120.);
  tint=vec2(sizePhase.y,brightness);
}`,Ct=`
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
}`;function Ft(m,v,p){const f=new me;W(f,"position",new Float32Array(p*3),3),W(f,"sizePhase",new Float32Array(p*2),2),W(f,"brightness",new Float32Array(p),1);const g=new tt(f,new fe({uniforms:v,vertexShader:At,fragmentShader:Ct,transparent:!0,blending:he,depthWrite:!1}));g.frustumCulled=!1,g.renderOrder=5,m.add(g);let x=0;return{add(y,b,k,u,c,z){const a=f.attributes;a.position.setXYZ(x,y,b,k),a.sizePhase.setXY(x,u,c),a.brightness.setX(x,z),x++},upload(){f.setDrawRange(0,x);for(const y of Object.values(f.attributes))y.needsUpdate=!0;x=0}}}function St(m,v){const p=ue(47),f=new te(2.84,2.84),g=E.map(({x:u,y:c},z)=>{const a={...v,fade:S(0),aligned:S(0),spin:S(z),impact:S(0),miss:S(0)},i=K(f,a,Pt,void 0,{transparent:!0,depthWrite:!1});return i.position.set(u,c,0),i.renderOrder=1,m.add(i),i}),x=Ft(m,v,810),y=Array.from({length:370},()=>({x:p()*50-25,y:p()*24-2,z:p()*71,drift:p()*2+1,scale:.072+p()**3*.65,seed:p()})),b=Array.from({length:240},()=>({a:p()*Math.PI*2,v:p()*11,r:p()*.84,d:p()*16-7,f:p()}));let k;return{pass(u,c){k={index:u,perfect:c,at:v.time.value}},reset(){k=null},draw(u,c,z){const a=v.time.value,i=v.bird.value.x,s=v.travel.value;for(const t of y){const e=(t.z+a*t.drift+s*.94)%71-59,o=t.y+1.5*Math.sin(a*t.drift*.19+t.x),n=N((9-e)*.17,0,1)*(.63+.55*Math.cos(a*t.drift+t.z));o>0&&x.add(t.x+Math.sin(a*.8+t.z),o,e,t.scale,t.seed,n)}for(let t=0;t<E.length;t++){const e=g[t],o=E[t],n=s-o.z,l=k?.index===t;if(e.visible=u>0&&n>-111&&n<11,!e.visible)continue;const d=e.material.uniforms;if(d.fade.value=Math.min(1,u*1.8)*j(n,-111,-44)*(1-j(n,0,l?8.5:5)),d.aligned.value=1-j(Math.abs(i-o.x),.95,o.r*.87),d.impact.value=l?1:0,d.miss.value=t<c&&!l?1:0,e.position.z=n,e.scale.setScalar(o.r*(1+(l?.092:.013)*Math.max(0,n))),t===c&&n<0){for(let r=0;r<16;r++){const h=r*2.65+1;if(n+h>-.55)break;const M=o.y+(v.bird.value.y-o.y)*h/-n,P=u*(.76+.25*Math.sin(r*1.6+a*5))*(1-j(n+h,-4,0));x.add(o.x,M-.16,n+h,.43+.12*(r%3===0),.6,P)}for(let r=0;r<72;r++){const h=r*2.4+a*(.33+r%5*.11),M=o.r*(1.03+.15*Math.sin(h*6+r+a));x.add(o.x+Math.cos(h)*M,o.y+Math.sin(h)*M,n+Math.sin(h*4+r),.13+.48*(r%6)/5,.4,u)}}}if(k&&a-k.at<1.17){const t=a-k.at,{x:e,y:o,r:n}=E[k.index];for(const l of b){const d=n*l.r+t*(l.v+3.4),r=1-j(t,.08,.48+l.f*.69);r<.01||x.add(e+Math.cos(l.a)*d,o+Math.sin(l.a)*d-2.75*t**2,.4+t*(l.d+7.3),(.16+l.f*.48)*(k.perfect?1.41:1),l.f,r*1.55)}}for(let t=0;t<74;t++){const e=(t/74+a*.67)%1,o=t*7.23+a,n=e*(1.35+z*1.3);x.add(i+Math.cos(o)*n,v.bird.value.y+Math.sin(o)*e*.95-.4-e*.86,v.bird.value.z+1+e*6,.094+.24*e,.7,(1-e)*(.7+z))}x.upload()}}}function Tt(){let m,v,p,f,g=!0,x=0,y=0;const b=a=>220*2**(a/12);function k(){if(!g||!window.AudioContext)return;if(m){m.resume();return}const a=m=new AudioContext;v=a.createGain(),v.gain.value=.44,v.connect(a.destination);const i=a.createDelay();i.delayTime.value=.37;const s=a.createGain();s.gain.value=.29,i.connect(s),s.connect(i),s.connect(v),p=a.createGain(),p.connect(i),p.connect(v);const t=a.createBuffer(1,2*a.sampleRate,a.sampleRate),e=t.getChannelData(0);for(let l=0;l<e.length;l++)e[l]=Math.random()*2-1;const o=a.createBufferSource();o.buffer=t,o.loop=!0,f=a.createBiquadFilter(),f.type="lowpass",f.frequency.value=405;const n=a.createGain();n.gain.value=.147,o.connect(f).connect(n).connect(v),o.start()}function u(a,i,s,t,e="sine",o=.009,n=1){if(!g||!m)return;const l=m.currentTime+s,d=m.createOscillator(),r=m.createGain();d.type=e,d.frequency.setValueAtTime(a,l),d.frequency.exponentialRampToValueAtTime(a*n,l+t),r.gain.setValueAtTime(0,l),r.gain.linearRampToValueAtTime(i,l+o),r.gain.exponentialRampToValueAtTime(1e-4,l+t),d.connect(r).connect(p),d.start(l),d.stop(l+t+.05)}function c(a,i,s=0){const t=b(a);u(t,i,s,2.22,"triangle",.007,.997),u(t*2.003,i*.54,s,.89),u(t*3.013,i*.34,s,.43),u(t*4.008,i*.12,s,1.47)}function z(a){m&&v.gain.setTargetAtTime(g&&a?.44:0,m.currentTime,.045)}return{begin(){k(),z(!0),x=y=0,[-5,2,7,14].forEach((a,i)=>c(a,.137,i*.095))},setActive:z,toggle(a){return g=!g,a&&k(),z(a),g},loop(a,i,s,t){if(!m||!g||(f.frequency.setTargetAtTime(386+Math.abs(s)*560+t*1410+64*Math.sin(a*1.6),m.currentTime,.08),a<y))return;const e=[-12,-17,-21,-19,-12,-17,-21,-14][Math.floor(x/8)%8],o=[0,7,12,14,16,19,14,12,7,9,14,16,19,21,24,19];x%8===0&&(u(b(e),.24,0,5.2,"sine",.18),u(b(e+7),.109,0,5.1,"sine",.49),u(107,.18,0,.78,"sine",.018,.35)),(x%4!==3||a>39)&&c(o[x%16]-(i>.5?12:0),x%4===0?.093:.057),x++,y=a+(a>39?.244:i>.53?.444:.361)},hit(a,i){const s=[7,9,12,14,16,19,21,24][(a-1)%8];c(s,.21),i&&(u(b(s+12),.126,.034,2.3),c(s+7,.09,.093)),u(186,.27,0,.51,"sine",.014,.26)},miss(){u(136,.143,0,.8,"sine",.08,.59)},end(a){(a?[-12,0,7,12,16,19,24,28]:[-17,-5,2,7,9]).forEach((s,t)=>c(s,.177,t*(a?.113:.27)))}}}const _t=ae+`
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
}`,Lt=`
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
}`,X=1390154,we=3429225,R=5575713,Y=13381145,je=16205593,_=16756537,L=9916453,Et=1213317,be=1140082,de=1057588;function De(m){const v=[],p=[],f=[],g=[],x=new ot;function y(s,t,e,o,n,l=0,d=0,r=d,h=0,M=0){const P=v.length/3;v.push(...s,...t,...e,...o),x.setHex(n,at);for(let A=0;A<4;A++)p.push(x.r,x.g,x.b);f.push(l,d,h,l,d,M,l,r,M,l,r,h),g.push(P,P+1,P+2,P,P+2,P+3)}function b(s,t,e,o=10,n=0){const l=(d,r)=>{const[h,M]=e[d],P=(r+.5)*Math.PI*2/o;return[s+Math.cos(P)*M,h,t+Math.sin(P)*M]};for(let d=0;d<e.length-1;d++)for(let r=0;r<o;r++)y(l(d,r),l(d,r+1),l(d+1,r+1),l(d+1,r),e[d][2],n,d%2,(d+1)%2)}function k(s,t,e,o,n,l,d){const r=s-o/2,h=s+o/2,M=t-n/2,P=t+n/2,A=e-l/2,F=e+l/2;y([r,M,F],[h,M,F],[h,P,F],[r,P,F],d),y([r,M,A],[r,M,F],[r,P,F],[r,P,A],d),y([h,M,F],[h,M,A],[h,P,A],[h,P,F],d),y([r,M,A],[h,M,A],[h,M,F],[r,M,F],d),y([r,P,F],[h,P,F],[h,P,A],[r,P,A],d)}function u(s,t,e,o){const n=(l,d,r)=>[t+l*o,d*o,r];b(s,e,[n(-1.65,.018,R),n(-.98,.088,je),n(-.78,.08,_),n(-.62,.026,L),n(-.53,.26,_),n(-.44,.3,Y),n(.44,.3,L),n(.49,.32,_),n(.56,.01)],8),b(s,e,[n(-.44,.303,16736561),n(-.22,.45,16756275),n(.25,.45,16738597),n(.44,.303)],10,1)}function c(s,t,e,o,n){const l=[[-.5,-.45,L],[-.45,-.42,_],[-.42,.42,Y],[.42,.45,_],[.45,.5,L]];for(const[d,r,h]of l){const M=(P,A)=>[s+n*A,t-o*P+Math.abs(A)*P*.61,e];for(let P=0;P<24;P++){const A=P/24,F=(P+1)/24;y(M(A,d),M(A,r),M(F,r),M(F,d),P===20||P===22?_:h,2,A,F,d,r)}}}function z(s,t,e){b(s,0,[[t,.56*e,X],[t+.23*e,.54*e,L],[t+.4*e,.33*e,_],[t+.69*e,.44*e,_],[t+1.09*e,.179*e,L],[t+1.4*e,.25*e,_],[t+2.46*e,.002]],8)}function a(s,t){const e=m?16.7:6.3;b(s,0,[[-1,2.37,de],[.29,2.37,we],[.56,2.09,X],[.62,2.09,de],[.7,1.85,_],[.76,1.85,X],[.86,1.58,we],[1.43,1.35,de],[1.56,1.38,_],[1.65,1.31,X],[1.99,1.07,we],[2.11,1.21,L],[2.21,1.19,_],[2.28,.97,Y],[2.55,.92,L],[2.68,.91,Y],[e-1.65,.78,L],[e-1.58,.87,_],[e-1.48,.88,R],[e-.8,.83,_],[e-.72,.97,X],[e-.46,1.25,L],[e-.32,1.31,_],[e-.21,1.35,Y],[e,1.36,X],[e,.01]],12);for(let o=0;o<8;o++){const n=Math.PI*o/4;b(s+.87*Math.cos(n),.87*Math.sin(n),[[2.66,.026,L],[e-1.65,.022]],4)}if(!m){b(s,0,[[e,.91,16286498],[e+1.23,.84,16761675],[e+2.07,.85]],8,1);for(let o=0;o<8;o++){const n=Math.PI*(o+.5)/4;b(s+Math.cos(n),Math.sin(n),[[e,.099,R],[e+2.15,.087]],6)}b(s,0,[[e+1.94,1.07,L],[e+2.09,1.46,Y],[e+2.25,1.48,de],[e+2.41,2.12,_],[e+2.51,2.13,be],[e+2.61,1.62,X],[e+3.24,.5,_],[e+3.32,.53,be],[e+3.39,.02]],8),z(s,e+3.26,.54),b(s,0,[[e+.11,1.08,R],[e+.17,1.08,L],[e+.24,1.06,R],[e+.27,1.06]],8),b(s,0,[[e+1.7,1.05,R],[e+1.77,1.04,L],[e+1.83,1.05]],8),k(s,e-.41,0,5.8,.155,.155,L);for(let o=0;o<6;o++){const n=o*Math.PI/3,l=Math.cos(n),d=Math.sin(n);for(const r of[-1,1]){const h=(M,P)=>[s+l*.84-M*d,e+1.05+P,d*.84+l*M];y(h(-.035,r*.5),h(.032,r*.61),h(.36,0),h(.27,0),R),y(h(.035,r*.5),h(-.032,r*.61),h(-.36,0),h(-.27,0),R)}}c(s+1.97*t,e-.44,0,4.73,.92),b(s-2.59*t,0,[[e-1,.027,R],[e-.38,.035]],4),u(s-2.59*t,e-1.13,0,.94)}}if(m){let s=function(e,o,n,l){for(const d of[-1,1]){const r=(h,M)=>{const P=h/40-1,A=l*.4*Math.pow(Math.abs(P),5),F=l*(.61*(1-M)**2);return[e+P*n*(.936+.064*M),o+F+A*(.91+.31*M),M*l*d]};for(let h=0;h<80;h++){for(let M=0;M<4;M++)y(r(h,M/4),r(h+1,M/4),r(h+1,(M+1)/4),r(h,(M+1)/4),h%2?be:X);for(const M of[0,1]){const P=r(h,M),A=r(h+1,M),F=M===0?.25:-.13;y(P,A,[A[0],A[1]+F,A[2]],[P[0],P[1]+F,P[2]],_)}}}};for(const e of[-1,1]){const o=e*15.6;a(o,e),k(o,17.5,0,2.22,3.01,1.81,Y),k(o,17.56,0,8.5,.44,1.62,L),s(o,17.93,5.6,2.3),z(o,19.38,.82),c(o+e*2.42,17.45,0,13.6,2.23),u(o-e*2.59,15.59,0,2.08),u(o+e*3.9,16.27,0,1.38);for(let n=0;n<5;n++)k(e*(14.84-n*.57),14.2+n*.48,0,.58,1.48,1.17,Y),k(e*(14.84-n*.57),13.58+n*.48,.69,.81,.11,.21,_)}k(0,16.99,0,31.65,1.04,1.48,R),k(0,16.44,0,31.65,.105,1.58,_),k(0,17.6,0,31.65,.55,1.69,Et),k(0,18.01,0,33.62,.27,1.83,je);for(let e=-11;e<=11;e++)k(e*1.13,17.11,.94,.18,.84,.33,L),k(e*1.13,18.2,.92,.26,.63,1.12,Y);s(0,18.3,16.1,3.27),z(0,20.31,1.12);const t=(e,o,n)=>[e*Math.cos(o),17.5+e*Math.sin(o),n];for(let e=0;e<48;e++){const o=e*Math.PI/24,n=(e+1)*Math.PI/24;for(const[l,d,r,h]of[[0,1.53,1.98,X],[1.31,1.42,2.01,_],[.8,.9,2.02,L],[0,.64,2.05,_]])y(t(l,o,r),t(l,n,r),t(d,n,r),t(d,o,r),h);e%2===0&&y(t(.74,o-.08,2.04),t(1.21,o,2.04),t(.74,o+.08,2.04),t(.73,o,2.04),_)}for(const e of[-1,1])for(let o=0;o<6;o++){const n=1.19+o*1.32,l=16.66+o*.043;y([e*n,l,1.51],[e*(n+1.02),l+.12,1.51],[e*(n+3.2),17.74,1.51],[e*(n+1.41),17.45,1.51],o%2?_:L)}for(let e=-2;e<=2;e++)b(e*4.5,.17,[[16.19,.029,R],[16.49,.029]],4),u(e*4.5,15.77,.17,1.08)}else a(0,1);const i=new me;return W(i,"position",v,3),W(i,"ink",p,3),W(i,"surface",f,3),i.setIndex(g),i}function It(m,v){const p=De(!1),f=De(!0),g=K(p,v,Lt,_t,{side:ve}).material,x=[],y=new te(12,12).rotateX(-Math.PI/2),b=K(y,v,`
    varying vec2 vUv;
    void main(){
      vec2 p=(vUv-.5)*12.;
      float d=length(p)+.145*noise(p*4.+time);
      float ridge=sin(d*8.-time*3.8+sin(atan(p.x,p.y)*4.));
      float ripple=exp(-12.*abs(d-2.54))+.41*pow(max(ridge,0.),8.)*exp(-.75*(d-2.4));
      float fade=smoothstep(2.3,2.47,d)*(1.-smoothstep(4.,5.2,d));
      gl_FragColor=vec4(.69,.91,.85,fade*ripple*.78);
    }`,void 0,{transparent:!0,blending:he,depthWrite:!1}).material;function k(u,c,z,a=1){const i=new oe(u,g);i.position.x=c,i.scale.set(c<0?-a:a,a,a);for(const s of u===p?[0]:[-15.6,15.6]){const t=new oe(y,b);t.position.set(s,.042,0),i.add(t)}x.push({m:i,z}),m.add(i)}for(const u of[-1,1])for(const c of[1,3,6,8,13])k(p,(18.5+c%3*3)*u,E[c].z+6,.88+c%3*.19);for(const u of[16,19,22,23])k(f,0,E[u].z+14,u===23?1.24:1);return()=>{for(const{m:u,z:c}of x)u.position.z=v.travel.value-c,u.visible=u.position.z>-224&&u.position.z<52}}const qt=ae+`
attribute vec4 seat;
varying vec2 coord;
varying float brightness, age;
void main(){
  float seed=seat.w*22.;
  float t=time*.7+seed;
  vec3 center=seat.xyz;
  center.z+=travel;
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
}`,jt=`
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
}`;function Dt(m,v){const p=ue(954),f=[];for(let k=0;k<1050;k++){const u=k%2?1:-1,c=p(),z=c*c*45,a=(z<14?13:1)+Math.pow(p(),1.46)*58;f.push(u*a,z,-(395+p()*557),.38+Math.pow(p(),2)*1.14)}const g=new Oe(new Float32Array(f),4);function x(k,u){const c=new Ve().copy(k);c.setAttribute("seat",g),c.instanceCount=g.count;const z=new oe(c,new fe({vertexShader:qt,fragmentShader:jt,defines:u?{PAPER:1}:{},uniforms:v,transparent:!0,blending:u?nt:he,depthWrite:u}));return z.frustumCulled=!1,z.renderOrder=u?-2:-1,m.add(z),z}const y=x(new st(.56,.38,1.42,8,1,!0),!0),b=x(new te(6,6),!1);return()=>{y.visible=b.visible=v.travel.value>180&&v.travel.value<975}}const We=`
varying vec2 coord;
void main(){
  coord=uv;
  gl_Position=vec4(position.xy,0.,1.);
}`,Wt=`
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
}`,Rt=`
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
  float grain=(hash(gl_FragCoord.xy+fract(time)*79.)-.5)*.019;
  gl_FragColor=vec4(color+grain,1.);
}`;function Ut(m,v){const p=new ze(4,4,{samples:2}),f=new ze(4,4,{depthBuffer:!1}),g=f.clone(),x=new te(2,2),y=new it(-1,1,1,-1,0,1),b=new Be,k=S(p.texture),u=S(1),c=K(x,{...v,source:k,cutoff:u,stepUV:S(b)},Wt,We,{depthTest:!1,depthWrite:!1}),z=K(x,{...v,sceneImage:S(p.texture),soft:S(g.texture)},Rt,We,{depthTest:!1,depthWrite:!1});return{frame:p,resize(a,i){p.setSize(a,i),f.setSize(Math.ceil(a/4),Math.ceil(i/4)),g.setSize(f.width,f.height)},show(){b.set(1.6/f.width,0),u.value=1,k.value=p.texture,m.setRenderTarget(f),m.render(c,y),b.set(0,1.6/f.height),u.value=0,k.value=f.texture,m.setRenderTarget(g),m.render(c,y),m.setRenderTarget(null),m.render(z,y)}}}const Gt=ae+`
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
}`;function Ot(m,v){const p=new Ve,f=[],g=(c,z,a)=>f.push(...c,...z,...a);for(const c of[-1,1]){const z=[0,.015,-.2],a=[c*.44,0,-.26],i=[c*.41,0,.16],s=[0,-.071,.24],t=[c,.099,.24];g(z,a,i),g(z,i,s),g(a,i,t),g(i,[c*.53,.02,-.16],[c*.88,.08,.35]),g([0,.015,-.52],[c*.132,-.03,.01],s),g([0,-.019,.08],[c*.123,-.097,.5],[0,-.034,.41])}W(p,"position",f,3);const x=ue(108),y=[];p.instanceCount=E.length+24;for(let c=0;c<p.instanceCount;c++)y.push(x(),x(),x(),c);p.setAttribute("seed",new Oe(new Float32Array(y),4));const b=S(0),k=S(0),u=new oe(p,new fe({uniforms:{...v,soar:b,lights:k,count:S(E.length)},vertexShader:Gt,fragmentShader:"varying vec3 tint;void main(){gl_FragColor=vec4(tint,1.);}",side:ve}));return u.frustumCulled=!1,m.add(u),(c,z)=>{b.value=Math.max(0,c-$),k.value=z}}const C=m=>document.getElementById(m),H=C("world"),Me=(m,v)=>String(m).padStart(v,"0"),Re="sunwake.best",G=Tt();async function Vt(){const m=new Je({canvas:H,alpha:!1,powerPreference:"high-performance"}),v=new rt,p=new Ge(52,1,.18,810);p.rotation.order="YXZ";const f={time:S(0),travel:S(0),night:S(0),rising:S(0),flash:S(0),skyWidth:S(2),sunHeight:S(.207),viewport:S(new Be),bird:S(new ne(0,7.19,0))};let g=0;const x=w=>w.then(T=>(window.__GAME_LOADING__?.setProgress?.(++g,2),T)),y=new ct,[b,k]=await Promise.all([x(y.loadAsync(lt)),x(y.loadAsync(ft))]),u=ut(v,f,b,k),c=bt(v,f),z=St(v,f),a=It(v,f),i=Dt(v,f),s=Ot(v,f),t=Ut(m,f),e=f.bird.value;let o="title",n=0,l=0,d=0,r=0,h=0,M=0,P=0,A=0,F=0,q=0,ie=0,D=0,O=0,V=null,ke=0,Pe=0,re;const J=new Set,Ae=()=>pe((1.36-p.aspect)*1.15);function Ce(){const w=innerWidth,T=innerHeight,U=Math.min(devicePixelRatio,2,Math.sqrt(32e5/(w*T)));m.setSize(Math.round(w*U),Math.round(T*U),!1),m.getDrawingBufferSize(f.viewport.value),u.resize(H.width,H.height),t.resize(H.width,H.height),p.aspect=w/T,p.updateProjectionMatrix(),f.skyWidth.value=Math.max(1.25,p.aspect*1.15),(o==="paused"||o==="result")&&Te(0)}addEventListener("resize",Ce);function ce(w){o=w,document.body.dataset.state=w,C("panel").hidden=w!=="paused"&&w!=="result",C("pause").hidden=w!=="flight",J.clear(),V=null,document.activeElement instanceof HTMLButtonElement&&document.activeElement.blur()}function Fe(w){n=l=d=r=h=M=P=A=F=q=ie=D=O=0,f.flash.value=0,e.set(0,7.19,0),z.reset(),C("caught").textContent="00",C("score").textContent="000000",C("chapter").textContent=qe[0],C("distance").style.width="0%",C("lesson").style.opacity="1",re?.cancel(),ce(w),w==="flight"?G.begin():G.setActive(!1)}function le(){o==="flight"&&(ce("paused"),G.setActive(!1),C("caption").textContent="SUNWAKE",C("result").textContent="歇羽",C("summary").innerHTML="左右移动，穿过日环<br>已点亮 "+q+" 道，目标 "+se+" 道",C("again").textContent="继续",re?.pause())}function ge(){o==="paused"?(ce("flight"),G.setActive(!0),re?.play()):(o==="title"||o==="result")&&Fe("flight")}function Ye(){const w=q>=se;let T=D;try{T=Math.max(D,Number(localStorage.getItem(Re))||0),localStorage.setItem(Re,T)}catch{}C("caption").textContent=w?"DAYBREAK":"TWILIGHT",C("result").textContent=q===E.length?"万羽朝阳":w?"旭日重光":"长夜未尽",C("summary").innerHTML="<strong>"+Me(D,6)+"</strong>日环 "+q+" / "+E.length+"　圆心 "+ie+"<br>最长连击 "+F+"　最佳分数 "+T+(w?"":"<br>距离唤醒太阳还差 "+(se-q)+" 道日环"),C("again").textContent="再飞一次",ce("result"),G.setActive(!1)}C("launch").onclick=C("again").onclick=ge,C("pause").onclick=le,C("home").onclick=()=>Fe("title"),C("sound").onclick=()=>{const w=G.toggle(o==="flight");C("sound").setAttribute("aria-pressed",String(w)),C("sound").setAttribute("aria-label",w?"关闭声音":"开启声音")},C("fullscreen").hidden=!document.fullscreenEnabled,C("fullscreen").onclick=async()=>{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen().catch(()=>{})},document.addEventListener("fullscreenchange",()=>{C("fullscreen").setAttribute("aria-label",document.fullscreenElement?"退出全屏":"全屏")}),addEventListener("keydown",w=>{if(!(w.altKey||w.ctrlKey||w.metaKey)){if(w.code==="Space"||w.code==="Enter"){if(document.activeElement instanceof HTMLButtonElement)return;w.preventDefault(),w.repeat||(o==="flight"?le():ge())}w.code==="Escape"&&!w.repeat&&(o==="paused"?ge():le()),w.code==="KeyM"&&!w.repeat&&C("sound").click(),w.code==="KeyF"&&!w.repeat&&C("fullscreen").click(),o==="flight"&&J.add(w.code)}}),addEventListener("keyup",w=>J.delete(w.code)),addEventListener("blur",le),document.addEventListener("visibilitychange",()=>{document.hidden&&le()}),H.addEventListener("pointerdown",w=>{o!=="flight"||!w.isPrimary||(V=w.pointerId,ke=w.clientX,Pe=d,H.setPointerCapture(V),w.pointerType==="mouse"&&Se(w))});function Se(w){o!=="flight"||!w.isPrimary||(w.pointerType==="mouse"?d=N((w.clientX/innerWidth-.5)*Z*2.3,-Z,Z):V===w.pointerId&&(d=N(Pe+(w.clientX-ke)*Z*2.85/innerWidth,-Z,Z)))}H.addEventListener("pointermove",Se),H.addEventListener("lostpointercapture",()=>{V=null});function He(){const{hit:w,perfect:T,points:U}=kt(E[l],e.x,A),I=C("praise");w?(A++,q++,T&&ie++,F=Math.max(F,A),D+=U,C("caught").textContent=Me(q,2),C("score").textContent=Me(D,6),f.flash.value=T?1:.63,z.pass(l,T),I.innerHTML=(T?"正中":"入环")+"<small>"+(A>1?"× "+A+"　":"")+"+"+U+"</small>",G.hit(A,T)):(A=0,I.textContent="错过",G.miss()),re?.cancel(),re=I.animate([{opacity:0,transform:"translateY(14px) scale(.78)"},{opacity:1,transform:"translateY(0) scale(1)",offset:.12},{opacity:1,transform:"translateY(-6px)",offset:.6},{opacity:0,transform:"translateY(-26px)"}],{duration:1150,easing:"ease-out",fill:"forwards"}),l++,(l===8||l===16)&&(C("chapter").textContent=qe[++O]),l===E.length&&(ce("soar"),G.end(q>=se))}function Ne(w){n+=w;const T=J.has("KeyD")||J.has("ArrowRight"),U=J.has("KeyA")||J.has("ArrowLeft");l===E.length?d=0:d=N(d+(Number(T)-Number(U))*w*16,-Z,Z);const I=e.x,B=e.y;r=Q(r,d,14.8,w),e.x=Q(I,r,14.8,w),h=Q(h,N((e.x-I)/(w*18),-1,1),7.25,w),l<E.length&&n>=E[l].t&&He(),e.y=zt(n,l)+j(n,$,$+3.9)**2*(17.8+6*Ae()),M=Q(M,N((e.y-B)/(w*6),-1,1),6.7,w),P=Q(P,pe(A/6),4.2,w),f.flash.value=Q(f.flash.value,0,4.6,w),o==="flight"&&(G.loop(n,f.night.value,h,f.flash.value),C("distance").style.width=100*pe(n/$)+"%",C("praise").classList.toggle("light",f.night.value>.42),C("lesson").style.opacity=String(1-j(n,3.1,4.4))),n>$+4.8&&Ye()}function Te(w){const T=f.time.value,U=Ae(),I=j(n,0,1.55),B=j(n,$,$+3.9),Le=q>=se,Ke=j(n,16.5,26.4)*(1-j(n,36,46.3));f.travel.value=Xe(n),f.night.value=Ke+(Le?0:B*.87),f.rising.value=(Le?B:0)+.2*pe(q/se),f.sunHeight.value=.207-.022*I+.025*Math.sin(n*.136)+.03*B;const Ze=ee(1.24,4.05,I),Ee=ee(Math.max(11.55,10.6/p.aspect),Math.max(16.6,13.5/p.aspect),I),$e=e.x*ee(.016,.007,U)-h*.016,Ie=B*B;e.z=-Ie*39,p.position.set(e.x-.52*h+.154*Math.sin(T*.41)*(1-I),e.y+Ze*Ee/ee(11.55,16.6,I)-Ie*(17.8+6*U),Ee),p.rotation.set(-.033-.048*I+.058*B,$e+.0018*Math.sin(T*.19),h*.049),p.fov=52+1.8*I+f.flash.value*3.7-4*B,p.updateProjectionMatrix(),c(w,I,h,M,P,p),z.draw(I,l,P),a(),i(),s(n,q),u.draw(m,p,t.frame),t.show()}Ce();let xe=performance.now();function _e(w){const T=N((w-xe)*.001,0,.083);xe=w,o!=="paused"&&o!=="result"&&(f.time.value+=T,T>0&&o!=="title"&&Ne(T),Te(T)),requestAnimationFrame(_e)}await C("title").querySelector("img").decode(),_e(xe),window.__GAME_LOADING__?.ready?.()}Vt().catch(m=>{console.error(m),window.__GAME_LOADING__?.fail?.("载入失败，请确认已开启硬件加速后重试")});
