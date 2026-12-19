import{W as bt}from"./three-webgl-B8o9P-Vm.js";import{aa as te,a6 as re,cf as $e,al as wt,b0 as ee,cg as Mt,b as Ie,as as Qe,a8 as Me,aW as ke,D as ve,g as oe,ch as kt,C as zt,c2 as Ct,ci as et,cj as At,ck as tt,aS as Pt,an as Dt,a7 as ot,cl as Ft,cm as Et}from"./three-core-cJ8-G__o.js";(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const M of document.querySelectorAll('link[rel="modulepreload"]'))p(M);new MutationObserver(M=>{for(const m of M)if(m.type==="childList")for(const g of m.addedNodes)g.tagName==="LINK"&&g.rel==="modulepreload"&&p(g)}).observe(document,{childList:!0,subtree:!0});function i(M){const m={};return M.integrity&&(m.integrity=M.integrity),M.referrerPolicy&&(m.referrerPolicy=M.referrerPolicy),M.crossOrigin==="use-credentials"?m.credentials="include":M.crossOrigin==="anonymous"?m.credentials="omit":m.credentials="same-origin",m}function p(M){if(M.ep)return;M.ep=!0;const m=i(M);fetch(M.href,m)}})();const St="/sunwake-web/assets/dawn-4rENXaUO.png",Tt="/sunwake-web/assets/islands-DpCdrYNk.png",{clamp:K,lerp:Y,smoothstep:X,damp:R}=$e,Ne=e=>K(e,0,1),E=e=>({value:e});function ze(e){return()=>(e=Math.imul(1664525,e)+1013904223>>>0,e/4294967296)}const se=`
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
`,Bt=`
varying vec3 vPos;
varying vec2 vUv;
void main(){
  vUv=uv;
  vec4 w=modelMatrix*vec4(position,1.);
  vPos=w.xyz;
  gl_Position=projectionMatrix*viewMatrix*w;
}`;function Z(e,a,i,p=Bt,M={}){return new te(e,new re({uniforms:a,vertexShader:p,fragmentShader:se+i,...M}))}function V(e,a,i,p){e.setAttribute(a,new wt(i,p))}const Gt=`
varying vec3 ray;
void main(){
  ray = vec3(position.xy / vec2(projectionMatrix[0][0],projectionMatrix[1][1]),-1.)*mat3(viewMatrix);
  gl_Position=vec4(position.xy,1.,1.);
}`,It=`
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
}`,_t=`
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
}`,Lt=`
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
}`;function jt(e,a,i,p){const M=Z(new ee(2,2),{...a,sky:E(i)},It,Gt,{depthWrite:!1,depthTest:!1});M.renderOrder=-100,M.frustumCulled=!1,e.add(M);const m=[[3,451,124],[467,996,7],[1004,1653,227],[1654,2170,47]].map(([t,c,v])=>{const x=new ee((c-t)/(661-v),1),s=x.attributes.uv;for(let l=0;l<s.count;l++)s.setXY(l,(t+(c-t)*s.getX(l))/2172,1-(661-(661-v)*s.getY(l))/724);return x}),g=new Mt,y=ze(931),k=[],C=Z(m[0],{...a,atlas:E(p)},_t).material;function h(t,c,v,o,x=!1,s=1){const l=new te(m[t],C);l.scale.set(o*s,o,1),l.position.set(c,o*.5-.35,-v),x?(k.push({mesh:l,x:c,height:o,width:s,z:v}),g.add(l)):e.add(l)}for(let t=-10;t<=10;t++){const c=t*58,v=(.58+y())*(18+Math.min(1,Math.abs(c)/205)*64);h(2,c,430+y()*76,v,!1,(1.35+y()*.65)*(t%2?-1:1))}for(const t of[-1,1])for(let c=0;c<6;c++){const v=(15+c*9+y()*17)*(t===1?.86:1.08);h(c===2?0:2,t*(46+45*c),245+26*y(),v,!1,t*(1.2+y()*.38))}h(1,-66,123,54,!0),h(3,65,99,42,!0),h(0,-61,58,29,!0),h(2,93,207,50,!0);for(let t=222;t<1510;t+=48+y()*21)for(const c of[-1,1]){const v=21+y()*46,o=y()>.5?2:0,x=c*(48+y()*42+v*.39);h(y()>.77?c>0?1:3:o,x,t+y()*34,v,!0)}e.add(g);const b=Array.from({length:8},(t,c)=>{const v=new te(m[[1,3,0,2][c%4]],C);return e.add(v),v});function d(t,c){if(!t||t.view!=="瀑"&&t.view!=="峡")return;const v=t.x>0?1:-1;for(let o=0;o<4;o++){const x=b[c+o],s=t.view==="瀑";if(s!==o<2)continue;const l=o%2===0,w=l?s?53:42:s?43:59,z=a.travel.value-t.z-(l?56:122),A=w*(s?.8:.66),D=17+A*x.geometry.parameters.width/2;x.visible=z>-460&&z<48,x.position.set((l?v:-v)*D,w*.5-.35,z),x.scale.set(-v*A,w,1)}}const r=new Ie(8,8,{depthBuffer:!0}),f=Z(new ee(1900,1100).rotateX(-Math.PI/2),{...a,mirror:E(r.texture)},Lt);f.position.z=-460,e.add(f);const n=new Qe;return{resize(t,c){r.setSize(Math.round(t*.62),Math.round(c*.62));const v=$e.smoothstep(t/c,.4,1.55);for(const{mesh:o,x,height:s,width:l}of k){const w=s*(.62+.38*v);o.position.x=x*(.39+.61*v),o.position.y=w*.5-.35,o.scale.set(w*l,w,1)}},draw(t,c,v,o,x){for(const z of b)z.visible=!1;d(o,0),d(x,4);for(const{mesh:z,z:A}of k){const D=a.travel.value*.78-A;z.position.z=D-1640*Math.floor((D+1530)/1640),z.visible=z.position.z>-530}n.projectionMatrix.copy(c.projectionMatrix),n.position.copy(c.position),n.position.y*=-1;const{x:s,y:l,z:w}=c.rotation;n.rotation.set(-s,l,-w,c.rotation.order),f.visible=!1,t.setRenderTarget(r),t.render(e,n),t.setRenderTarget(v),f.visible=!0,t.render(e,c)}}}function qt(e,a){const M=new Me,m=[];for(let n=0;n<4;n++)for(let t=1;t<46;t++){const c=(n*46+t)*2;m.push(c-2,c-1,c,c,c-1,c+1)}M.setIndex(m),V(M,"position",new Float32Array(1104),3),V(M,"uv",new Float32Array(736),2);const g=E(0),y=Z(M,{...a,energy:g},`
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
    }`,void 0,{transparent:!0,depthWrite:!1,side:ve,forceSinglePass:!0,blending:ke});y.frustumCulled=!1,y.renderOrder=3,e.add(y);const k=Array.from({length:4},()=>Array.from({length:46},()=>new oe)),C=new oe,h=new oe,b=new oe,{position:d,uv:r}=M.attributes;let f=-1;return(n,t,c,v)=>{const o=a.travel.value;if(y.visible=c>.02,!y.visible){f=-1;return}g.value=c*(.38+.49*v+a.flash.value*.59+a.rush.value*.44);for(let x=0;x<4;x++){const s=k[x];if(f<0||f>o)for(const l of s)l.copy(n[x]);else if(f!==o){s.unshift(s.pop());for(let l=1;l<46;l++)s[l].z+=o-f}s[0].copy(n[x]);for(let l=1;l<45;l++)b.addVectors(s[l-1],s[l+1]).multiplyScalar(.5),s[l].lerp(b,.44);for(let l=0;l<46;l++){const w=s[l],z=2*(x*46+l),A=Math.max(l/45,(w.z-s[0].z)/((x<2?9:7)+a.rush.value*5)),D=(x<2?.22:.283)*(.82+v*.6)*(1-.55*Math.min(1,A));h.subVectors(t.position,w),C.subVectors(s[Math.min(45,l+1)],s[Math.max(l-1,0)]).cross(h).normalize().multiplyScalar(D),d.setXYZ(z,w.x-C.x,w.y-C.y,w.z-C.z),d.setXYZ(z+1,w.x+C.x,w.y+C.y,w.z+C.z),r.setXY(z,-1,A),r.setXY(z+1,1,A)}}d.needsUpdate=r.needsUpdate=!0,f=o}}const Rt=se+`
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
}`,Ut=se+`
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
}`;function Wt(){const e=[],a=[],i=[],p=[];function M(h,b,d,r,f,n,t){e.push(h,b,d),a.push(r,f),i.push(n,t)}function m(h,b,d){for(let r=0;r<b;r++)for(let f=0;f<d;f++){const n=h+r*(d+1)+f,t=n+d+1;p.push(n,t,n+1,t,t+1,n+1)}}function g(h,b,d,r,f,n,t,c=0){const v=e.length/3,o=b>=4?30:14;for(let x=0;x<=o;x++){const s=x/o,l=1-s,w=r.map((S,T)=>S*l*l+2*l*s*f[T]+s*s*n[T]),z=Y(f[0]-r[0],n[0]-f[0],s),A=Y(f[2]-r[2],n[2]-f[2],s),D=Math.atan2(A,z),U=Math.pow(Math.sin(Math.PI*Math.pow(s,.83)),b<1?.77:.61),G=t*(U+.19*l);for(let S=-2;S<=2;S++){const T=S/2,I=G*T;M(h*(w[0]-Math.sin(D)*I),w[1]+I*(c-.26*T),w[2]+Math.cos(D)*I,T,s,b,d)}}m(v,o,4)}for(const h of[-1,1]){const b=[[4.29,-1.27],[4.17,-.62],[4.1,-.01],[3.96,.5],[3.67,.93],[3.38,1.25],[3.1,1.5],[2.76,1.64],[2.43,1.7],[2.12,1.75]];b.forEach(([d,r],f)=>{const n=f/(b.length-1);g(h,0,n,[1.71-n*.9,.041-.042*n,-.53+.58*n],[2.82-n*1.1,.02,-.52+1.44*n],[d,.25-.47*n,r],.276+n*.018,.1)});for(let d=0;d<10;d++){const r=d/9;g(h,0,1-r,[1.18-r*1.12,.04,-.3],[1.7-1.61*r,.014,.68],[1.94-1.61*r,-.17+.09*r,1.72-.52*r*r],.194,-.14)}for(let d=0;d<2;d++){const r=d?15:18;for(let f=0;f<r;f++){const n=f/(r-1),t=.06+n*1.87,c=-.26-.34*Math.sin(n*1.9),v=.131+d*.071,o=d?.6:1.14;g(h,1+d,n,[t*.8,v,c],[t+n*.38,v+.062,c+o*.39],[t+.24+n*(d?.38:.98),v-.05,c+o*(1.16-.34*n*n)],d?.144:.17,.12)}}g(h,3,0,[.04,.2,-.27],[1.3,.29,-.77],[2.31,.166,-.57],.061),g(h,3,1,[1.74,.153,-.52],[3.18,.22,-.79],[4.58,.49,-1.6],.03),g(h,3,.4,[1.72,.142,-.34],[3.33,.134,-.26],[4.55,.268,-.48],.021);for(let d=0;d<4;d++){const r=d/3;g(h,4,r*h,[.045,-.012-.044*r,.37],[.4+r*.74,-.03-.18*r,1.88],[.4+r*1.58,-.33+.42*r,3.39-1.13*r],.195-r*.059,r*h*.37)}g(h,5,h*.51,[.05,-.12,.4],[.57,-.23,2.56],[1.66,-.39,4.34],.128,.29),g(h,6,h,[.12,0,.7],[1.15,-.36,2.58],[2.45,.06,3.76],.043),g(h,6,h*.39,[.03,.043,.36],[.06,-.054,2.6],[.52,-.38,4.15],.023);for(let d=0;d<5;d++){const r=d/4;g(h,1,r,[.065,.413-r*.05,-.45+r*.42],[.28,.39-r*.083,.06+r*.26],[.29+r*.16,.32-r*.16,.32+r*.44],.092)}g(h,7,h,[.046,.63,-.94],[.144,.98,-.82],[.267,1.29,-.28],.039),g(h,7,h*.41,[.04,.62,-.89],[.19,.93,-.67],[.359,1.1,.021],.028)}g(1,7,.1,[0,.63,-.91],[.02,1.1,-.72],[0,1.44,-.35],.041),g(1,4,.1,[.03,.23,.23],[0,.07,1.86],[.014,-.23,3.14],.158);const y=[[-1.38,.481,.003,.006],[-1.14,.537,.109,.087],[-1.012,.562,.156,.136],[-.88,.555,.171,.173],[-.73,.485,.15,.169],[-.58,.329,.144,.212],[-.36,.18,.245,.26],[-.112,.068,.319,.299],[.157,.054,.34,.266],[.426,.002,.292,.203],[.71,-.023,.216,.126],[.96,-.116,.096,.049],[1.23,-.17,.004,.008]],k=e.length/3;y.forEach(([h,b,d,r],f)=>{for(let n=0;n<=24;n++){const t=(n/12-1)*Math.PI;M(Math.sin(t)*d,b+Math.cos(t)*r,h,t/Math.PI,f/(y.length-1),8,1)}}),m(k,y.length-1,24);const C=new Me;return V(C,"position",e,3),V(C,"uv",a,2),V(C,"plume",i,2),C.setIndex(p),C}function Xt(e,a){const i={beat:E(.73),strength:E(.144),bank:E(0),speed:E(0),heat:E(0)},p=new te(Wt(),new re({uniforms:{...a,...i},vertexShader:Rt,fragmentShader:Ut,side:ve}));e.add(p);const M=qt(e,a),m=Array.from({length:4},()=>new oe);return(g,y,k,C,h,b)=>{const d=a.time.value,r=a.rush.value;i.beat.value+=g*(2.26+y*2.71+C*.7-r*1.9),i.strength.value=R(i.strength.value,.123+y*(.112+C*.102-r*.108),4.6,g),i.bank.value=k,i.speed.value=y+r*1.65,i.heat.value=h,p.position.copy(a.bird.value),p.position.y+=Math.sin(d*1.8)*.062-Math.cos(i.beat.value)*.054,p.rotation.set(.227+C*.17+.032*Math.sin(d*1.27),-.31*k,-.66*k+.041*Math.sin(d*1.31),"YXZ"),p.updateMatrixWorld();const f=i.strength.value,n=i.beat.value+1.27*.25;for(let t=0;t<2;t++){const c=t*2-1,v=.32+Math.sin(n)*f-k*c*.08,o=-.091+Math.sin(n-.62)*f*1.18,x=.49+Math.sin(n-1.23)*f*1.31,s=1.34*Math.cos(v)+.96*Math.cos(o)+1.99*Math.cos(x),l=.25+1.34*Math.sin(v)+.96*Math.sin(o)+1.99*Math.sin(x)+1.27*(.13+.061*4.29);m[t].set(c*s,l,-1.27+i.speed.value*.18*4.29).applyMatrix4(p.matrixWorld);const w=Math.sin(d*3-2.17*2.6+c*1.02);m[t+2].set(c*1.66+w*.66-k*.93,-.39+Math.sin(d*3.6-2.17*2.4+c*1.53)*.19+i.speed.value*.18,4.34+w*.072).applyMatrix4(p.matrixWorld)}M(m,b,y,h)}}function st(e){const a=e-75;return a>0?75+a/(1+a/105):e}const Yt=`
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
  float outline = stripe(r-1.,.14,.035)*distant;
  c=mix(c,mix(vec3(.58,.085,.02),light,stripe(r-1.,.055,.028)),outline);
  alpha=max(alpha,outline);
  c=mix(c,vec3(1.,.045,.087)+hot*vec3(.0,.47,.3),risk*.86);
  c=mix(c,vec3(.32,.61,.7),miss*.83);
  c+=vec3(.61,.42,.212)*impact;
  gl_FragColor=vec4(c,min(1.,alpha)*fade);
}`,Ot=se+`
attribute vec2 sizePhase;
attribute float brightness;
varying vec2 tint;
void main(){
  vec4 p=modelViewMatrix*vec4(position,1.);
  gl_Position=projectionMatrix*p;
  gl_PointSize=clamp(sizePhase.x*viewport.y/max(.18,-p.z),1.,120.);
  tint=vec2(sizePhase.y,brightness);
}`,Vt=`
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
}`;function Ht(e,a,i){const p=new Me;V(p,"position",new Float32Array(i*3),3),V(p,"sizePhase",new Float32Array(i*2),2),V(p,"brightness",new Float32Array(i),1);const M=new kt(p,new re({uniforms:a,vertexShader:Ot,fragmentShader:Vt,transparent:!0,blending:ke,depthWrite:!1}));M.frustumCulled=!1,M.renderOrder=5,e.add(M);let m=0;return{add(g,y,k,C,h,b){const d=p.attributes;d.position.setXYZ(m,g,y,k),d.sizePhase.setXY(m,C,h),d.brightness.setX(m,b),m++},upload(){p.setDrawRange(0,m);for(const g of Object.values(p.attributes))g.needsUpdate=!0;m=0}}}function Nt(e,a){const i=ze(47),p=new ee(2.84,2.84),M=Array.from({length:4},(h,b)=>{const d={...a,fade:E(0),aligned:E(0),spin:E(b),impact:E(0),miss:E(0),risk:E(0),distant:E(0)},r=Z(p,d,Yt,void 0,{transparent:!0,depthWrite:!1});return r.renderOrder=1,e.add(r),r}),m=Ht(e,a,1200),g=Array.from({length:370},()=>({x:i()*50-25,y:i()*24-2,z:i()*71,drift:i()*2+1,scale:.072+i()**3*.65,seed:i()})),y=Array.from({length:240},()=>({a:i()*Math.PI*2,v:i()*11,r:i()*.84,d:i()*16-7,f:i()}));let k,C=-1/0;return{pass(h,b){k={target:h,perfect:b,at:a.time.value}},launch(){C=a.time.value},reset(){C=-1/0,k=null},draw(h,{rings:b,index:d,charge:r},f){const n=a.time.value,t=a.bird.value.x,c=a.travel.value;for(const s of g){const l=(s.z+n*s.drift+c*.94)%71-59,w=s.y+1.5*Math.sin(n*s.drift*.19+s.x),z=K((9-l)*.17,0,1)*(.63+.55*Math.cos(n*s.drift+s.z));w>0&&m.add(s.x+Math.sin(n*.8+s.z),w,l,s.scale,s.seed,z)}for(const s of M)s.visible=!1;let v=0;function o(s,l,w){const z=c-b[l].z;if(h<=0||z>=11)return;const A=l>d?1-X(b[d].z-c,4,42):1;if(!A)return;const D=M[v++],U=k?.target===s;D.visible=!0;const G=D.material.uniforms;if(G.fade.value=Math.min(1,h*1.8)*A*(1-X(z,0,U?8.5:5)),G.aligned.value=1-X(Math.hypot(t-s.x,a.bird.value.y-s.y),1.45,s.r*.9),G.impact.value=U?1:0,G.miss.value=l<d&&!U?1:0,G.risk.value=w?1:0,G.distant.value=X(-z,50,160),D.position.set(s.x,s.y,-st(-z)),D.scale.setScalar(s.r*(1+.12*G.distant.value+(U?.092:.013)*Math.max(0,z))),l===d&&z<0&&z>-6*b[l].speed){for(let S=0;S<30;S++){const T=(S/30+n*.18)%1,I=Math.sin(Math.PI*T),ue=X(-z,9,32)*I*G.fade.value,ce=T*5+n*.8;m.add(t+(s.x-t)*T+Math.cos(ce)*I*1.9,a.bird.value.y+(s.y-a.bird.value.y)*T+Math.sin(ce)*I,D.position.z*T-2*(1-T),.32+.23*Math.sin(S*4),.9,ue)}for(let S=0;S<72;S++){const T=S*2.4+n*(.33+S%5*.11),I=s.r*(1.03+.15*Math.sin(T*6+S+n));m.add(s.x+Math.cos(T)*I,s.y+Math.sin(T)*I,D.position.z+Math.sin(T*4+S),.13+.48*(S%6)/5,.4,G.fade.value)}}}for(let s=Math.max(0,d-1);s<=Math.min(d+1,b.length-1);s++)o(b[s],s,!1),b[s].risk&&o(b[s].risk,s,!0);const x=n-C;if(r||x<.85){const s=r?0:x/.85;for(let l=0;l<90;l++){const w=(l/90+n*.9)%1,z=l%2?1:-1;m.add(t+z*(1.7+w*2.4+s*7),a.bird.value.y+w*w*(1.8+s*5)-.7,1+w*2.2+s*6,.24+w*.26,1,(r||1-s)*Math.sin(w*Math.PI))}}if(a.rush.value>.02)for(let s=0;s<28;s++){const l=(c+s*23.71)%56-44,w=s*2.4,z=5+s%7;for(let A=0;A<6;A++)m.add(t+Math.cos(w)*z,a.bird.value.y+Math.sin(w)*z*.78,l-A*.44,.38-A*.04,.88,a.rush.value*(1-A/6))}if(k&&n-k.at<1.17){const s=n-k.at,{x:l,y:w,r:z}=k.target;for(const A of y){const D=z*A.r+s*(A.v+3.4),U=1-X(s,.08,.48+A.f*.69);U<.01||m.add(l+Math.cos(A.a)*D,w+Math.sin(A.a)*D-2.75*s**2,.4+s*(A.d+7.3),(.16+A.f*.48)*(k.perfect?1.41:1),A.f,U*1.55)}}for(let s=0;s<74;s++){const l=(s/74+n*.67)%1,w=s*7.23+n,z=l*(1.35+f*1.3);m.add(t+Math.cos(w)*z,a.bird.value.y+Math.sin(w)*l*.95-.4-l*.86,a.bird.value.z+1+l*6,.094+.24*l,.7,(1-l)*(.7+f))}m.upload()}}}const Kt=`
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
}`;function Zt(e,a){const p=new ee(1,1,1,96),M=E(0),m=Z(p,{...a,riding:M},Kt,void 0,{side:ve,transparent:!0,depthWrite:!1});m.frustumCulled=!1,e.add(m);let g;return y=>{const k=y.time>0&&y.rings[y.index]?.stream;if(m.visible=!!k,!!k){if(k!==g){g=k;const C=p.attributes.position;for(let h=0;h<=96;h++){const b=1-h/96,{x:d,y:r,z:f}=k(b),n=2.3*Math.sin(2*Math.PI*b);C.setXYZ(2*h,d-4,r-n,-f),C.setXYZ(2*h+1,d+4,r+n,-f)}C.needsUpdate=!0}m.position.z=y.distance,M.value=y.surfing}}}function Jt(){let e,a,i,p,M,m=!0,g=0,y=0;const k=r=>220*2**(r/12);function C(){if(!m||!window.AudioContext)return;if(e){e.resume();return}const r=e=new AudioContext;a=r.createGain(),a.gain.value=.44,a.connect(r.destination);const f=r.createDelay();f.delayTime.value=.37;const n=r.createGain();n.gain.value=.29,f.connect(n),n.connect(f),n.connect(a),i=r.createGain(),i.connect(f),i.connect(a);const t=r.createBuffer(1,2*r.sampleRate,r.sampleRate),c=t.getChannelData(0);for(let o=0;o<c.length;o++)c[o]=Math.random()*2-1;const v=r.createBufferSource();v.buffer=t,v.loop=!0,p=r.createBiquadFilter(),p.type="lowpass",p.frequency.value=405,M=r.createGain(),M.gain.value=.147,v.connect(p).connect(M).connect(a),v.start()}function h(r,f,n,t,c="sine",v=.009,o=1){if(!m||!e)return;const x=e.currentTime+n,s=e.createOscillator(),l=e.createGain();s.type=c,s.frequency.setValueAtTime(r,x),s.frequency.exponentialRampToValueAtTime(r*o,x+t),l.gain.setValueAtTime(0,x),l.gain.linearRampToValueAtTime(f,x+v),l.gain.exponentialRampToValueAtTime(1e-4,x+t),s.connect(l).connect(i),s.start(x),s.stop(x+t+.05)}function b(r,f,n=0){const t=k(r);h(t,f,n,2.22,"triangle",.007,.997),h(t*2.003,f*.54,n,.89),h(t*3.013,f*.34,n,.43),h(t*4.008,f*.12,n,1.47)}function d(r){e&&a.gain.setTargetAtTime(m&&r?.44:0,e.currentTime,.045)}return{begin(){C(),d(!0),g=y=0,[-5,2,7,14].forEach((r,f)=>b(r,.137,f*.095))},setActive:d,toggle(r){return m=!m,r&&C(),d(r),m},loop(r,f,n,t,c,v){if(!e||!m||(M.gain.setTargetAtTime(.147+c*.14,e.currentTime,.105),p.frequency.setTargetAtTime(386+Math.abs(n)*560+t*1410+c*1660+64*Math.sin(r*1.6),e.currentTime,.08),r<y))return;const o=[-12,-17,-21,-19,-12,-17,-21,-14][Math.floor(g/8)%8],x=[0,7,12,14,16,19,14,12,7,9,14,16,19,21,24,19];g%8===0&&(h(k(o),.24,0,5.2,"sine",.18),h(k(o+7),.109,0,5.1,"sine",.49),h(107,.18,0,.78,"sine",.018,.35)),(g%4!==3||v)&&b(x[g%16]-(f>.5?12:0),g%4===0?.093:.057),g++,y=r+(v?.244:f>.53?.444:.361)},hit(r,f){const n=[7,9,12,14,16,19,21,24][(r-1)%8];b(n,.21),f&&(h(k(n+12),.126,.034,2.3),b(n+7,.09,.093)),h(186,.27,0,.51,"sine",.014,.26),h(134,.17,.06,1.3,"sine",.14,3.05),b(n+12,.096,.32)},collect(){h(1174,.12,0,.44),h(1760,.09,.07,.6)},end(){[-12,0,7,12,16,19,24,28].forEach((f,n)=>b(f,.177,n*.113))}}}const $t=se+`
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
}`,Qt=`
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
}`,J=1390154,Te=3429225,H=5575713,$=13381145,Ke=16205593,B=16756537,q=9916453,eo=1213317,Be=1140082,we=1057588;function Ze(e){const a=[],i=[],p=[],M=[],m=new zt;function g(f,n,t,c,v,o=0,x=0,s=x,l=0,w=0){const z=a.length/3;a.push(...f,...n,...t,...c),m.setHex(v,Ct);for(let A=0;A<4;A++)i.push(m.r,m.g,m.b);p.push(o,x,l,o,x,w,o,s,w,o,s,l),M.push(z,z+1,z+2,z,z+2,z+3)}function y(f,n,t,c=10,v=0){const o=(x,s)=>{const[l,w]=t[x],z=(s+.5)*Math.PI*2/c;return[f+Math.cos(z)*w,l,n+Math.sin(z)*w]};for(let x=0;x<t.length-1;x++)for(let s=0;s<c;s++)g(o(x,s),o(x,s+1),o(x+1,s+1),o(x+1,s),t[x][2],v,x%2,(x+1)%2)}function k(f,n,t,c,v,o,x){const s=f-c/2,l=f+c/2,w=n-v/2,z=n+v/2,A=t-o/2,D=t+o/2;g([s,w,D],[l,w,D],[l,z,D],[s,z,D],x),g([s,w,A],[s,w,D],[s,z,D],[s,z,A],x),g([l,w,D],[l,w,A],[l,z,A],[l,z,D],x),g([s,w,A],[l,w,A],[l,w,D],[s,w,D],x),g([s,z,D],[l,z,D],[l,z,A],[s,z,A],x)}function C(f,n,t,c){const v=(o,x,s)=>[n+o*c,x*c,s];y(f,t,[v(-1.65,.018,H),v(-.98,.088,Ke),v(-.78,.08,B),v(-.62,.026,q),v(-.53,.26,B),v(-.44,.3,$),v(.44,.3,q),v(.49,.32,B),v(.56,.01)],8),y(f,t,[v(-.44,.303,16736561),v(-.22,.45,16756275),v(.25,.45,16738597),v(.44,.303)],10,1)}function h(f,n,t,c,v){const o=[[-.5,-.45,q],[-.45,-.42,B],[-.42,.42,$],[.42,.45,B],[.45,.5,q]];for(const[x,s,l]of o){const w=(z,A)=>[f+v*A,n-c*z+Math.abs(A)*z*.61,t];for(let z=0;z<24;z++){const A=z/24,D=(z+1)/24;g(w(A,x),w(A,s),w(D,s),w(D,x),z===20||z===22?B:l,2,A,D,x,s)}}}function b(f,n,t){y(f,0,[[n,.56*t,J],[n+.23*t,.54*t,q],[n+.4*t,.33*t,B],[n+.69*t,.44*t,B],[n+1.09*t,.179*t,q],[n+1.4*t,.25*t,B],[n+2.46*t,.002]],8)}function d(f,n){const t=e?16.7:6.3;y(f,0,[[-1,2.37,we],[.29,2.37,Te],[.56,2.09,J],[.62,2.09,we],[.7,1.85,B],[.76,1.85,J],[.86,1.58,Te],[1.43,1.35,we],[1.56,1.38,B],[1.65,1.31,J],[1.99,1.07,Te],[2.11,1.21,q],[2.21,1.19,B],[2.28,.97,$],[2.55,.92,q],[2.68,.91,$],[t-1.65,.78,q],[t-1.58,.87,B],[t-1.48,.88,H],[t-.8,.83,B],[t-.72,.97,J],[t-.46,1.25,q],[t-.32,1.31,B],[t-.21,1.35,$],[t,1.36,J],[t,.01]],12);for(let c=0;c<8;c++){const v=Math.PI*c/4;y(f+.87*Math.cos(v),.87*Math.sin(v),[[2.66,.026,q],[t-1.65,.022]],4)}if(!e){y(f,0,[[t,.91,16286498],[t+1.23,.84,16761675],[t+2.07,.85]],8,1);for(let c=0;c<8;c++){const v=Math.PI*(c+.5)/4;y(f+Math.cos(v),Math.sin(v),[[t,.099,H],[t+2.15,.087]],6)}y(f,0,[[t+1.94,1.07,q],[t+2.09,1.46,$],[t+2.25,1.48,we],[t+2.41,2.12,B],[t+2.51,2.13,Be],[t+2.61,1.62,J],[t+3.24,.5,B],[t+3.32,.53,Be],[t+3.39,.02]],8),b(f,t+3.26,.54),y(f,0,[[t+.11,1.08,H],[t+.17,1.08,q],[t+.24,1.06,H],[t+.27,1.06]],8),y(f,0,[[t+1.7,1.05,H],[t+1.77,1.04,q],[t+1.83,1.05]],8),k(f,t-.41,0,5.8,.155,.155,q);for(let c=0;c<6;c++){const v=c*Math.PI/3,o=Math.cos(v),x=Math.sin(v);for(const s of[-1,1]){const l=(w,z)=>[f+o*.84-w*x,t+1.05+z,x*.84+o*w];g(l(-.035,s*.5),l(.032,s*.61),l(.36,0),l(.27,0),H),g(l(.035,s*.5),l(-.032,s*.61),l(-.36,0),l(-.27,0),H)}}h(f+1.97*n,t-.44,0,4.73,.92),y(f-2.59*n,0,[[t-1,.027,H],[t-.38,.035]],4),C(f-2.59*n,t-1.13,0,.94)}}if(e){let f=function(t,c,v,o){for(const x of[-1,1]){const s=(l,w)=>{const z=l/40-1,A=o*.4*Math.pow(Math.abs(z),5),D=o*(.61*(1-w)**2);return[t+z*v*(.936+.064*w),c+D+A*(.91+.31*w),w*o*x]};for(let l=0;l<80;l++){for(let w=0;w<4;w++)g(s(l,w/4),s(l+1,w/4),s(l+1,(w+1)/4),s(l,(w+1)/4),l%2?Be:J);for(const w of[0,1]){const z=s(l,w),A=s(l+1,w),D=w===0?.25:-.13;g(z,A,[A[0],A[1]+D,A[2]],[z[0],z[1]+D,z[2]],B)}}}};for(const t of[-1,1]){const c=t*15.6;d(c,t),k(c,17.5,0,2.22,3.01,1.81,$),k(c,17.56,0,8.5,.44,1.62,q),f(c,17.93,5.6,2.3),b(c,19.38,.82),h(c+t*2.42,17.45,0,13.6,2.23),C(c-t*2.59,15.59,0,2.08),C(c+t*3.9,16.27,0,1.38);for(let v=0;v<5;v++)k(t*(14.84-v*.57),14.2+v*.48,0,.58,1.48,1.17,$),k(t*(14.84-v*.57),13.58+v*.48,.69,.81,.11,.21,B)}k(0,16.99,0,31.65,1.04,1.48,H),k(0,16.44,0,31.65,.105,1.58,B),k(0,17.6,0,31.65,.55,1.69,eo),k(0,18.01,0,33.62,.27,1.83,Ke);for(let t=-11;t<=11;t++)k(t*1.13,17.11,.94,.18,.84,.33,q),k(t*1.13,18.2,.92,.26,.63,1.12,$);f(0,18.3,16.1,3.27),b(0,20.31,1.12);const n=(t,c,v)=>[t*Math.cos(c),17.5+t*Math.sin(c),v];for(let t=0;t<48;t++){const c=t*Math.PI/24,v=(t+1)*Math.PI/24;for(const[o,x,s,l]of[[0,1.53,1.98,J],[1.31,1.42,2.01,B],[.8,.9,2.02,q],[0,.64,2.05,B]])g(n(o,c,s),n(o,v,s),n(x,v,s),n(x,c,s),l);t%2===0&&g(n(.74,c-.08,2.04),n(1.21,c,2.04),n(.74,c+.08,2.04),n(.73,c,2.04),B)}for(const t of[-1,1])for(let c=0;c<6;c++){const v=1.19+c*1.32,o=16.66+c*.043;g([t*v,o,1.51],[t*(v+1.02),o+.12,1.51],[t*(v+3.2),17.74,1.51],[t*(v+1.41),17.45,1.51],c%2?B:q)}for(let t=-2;t<=2;t++)y(t*4.5,.17,[[16.19,.029,H],[16.49,.029]],4),C(t*4.5,15.77,.17,1.08)}else d(0,1);const r=new Me;return V(r,"position",a,3),V(r,"ink",i,3),V(r,"surface",p,3),r.setIndex(M),r}function to(e,a){const i=Ze(!1),p=Ze(!0),M=Z(i,a,Qt,$t,{side:ve}).material,m=[],g=new ee(12,12).rotateX(-Math.PI/2),y=Z(g,a,`
    varying vec2 vUv;
    void main(){
      vec2 p=(vUv-.5)*12.;
      float d=length(p)+.145*noise(p*4.+time);
      float ridge=sin(d*8.-time*3.8+sin(atan(p.x,p.y)*4.));
      float ripple=exp(-12.*abs(d-2.54))+.41*pow(max(ridge,0.),8.)*exp(-.75*(d-2.4));
      float fade=smoothstep(2.3,2.47,d)*(1.-smoothstep(4.,5.2,d));
      gl_FragColor=vec4(.69,.91,.85,fade*ripple*.78);
    }`,void 0,{transparent:!0,blending:ke,depthWrite:!1}).material;function k(b){const d=new te(b,M);for(const r of b===i?[0]:[-15.6,15.6]){const f=new te(g,y);f.position.set(r,.042,0),d.add(f)}m.push(d),e.add(d)}for(let b=0;b<2;b++){for(let d=0;d<6;d++)k(i);for(let d=0;d<3;d++)k(p)}function C(b,d,r,f){const n=m[b];n.visible=r>-320&&r<50,n.position.set(d,0,r),n.scale.set(d<0?-f:f,f,f)}function h(b,d){if(!b)return;const r=a.travel.value-b.z;if(b.view==="塔"||b.view==="灯")for(let f=0;f<3;f++){const n=17+4*f,t=r-32-f*(29+f*9);C(d+f*2,-n,t,1.23-f*.1),C(d+f*2+1,n,t,1.23-f*.1)}else b.view==="阙"&&(C(d+6,0,r-38,1.34),C(d+7,0,r-94,1.54),C(d+8,0,r-159,1.84))}return(b,d)=>{for(const r of m)r.visible=!1;h(b,0),h(d,9),!d&&a.travel.value<155&&(C(9,-21,a.travel.value-106,1.07),C(10,21,a.travel.value-106,1.07))}}const oo=se+`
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
}`,so=`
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
}`;function ao(e,a){const i=ze(954),p=[];for(let C=0;C<1050;C++){const h=C%2?1:-1,b=i(),d=b*b*45,r=(d<14?13:1)+Math.pow(i(),1.46)*58;p.push(h*r,d,-(395+i()*557),.38+Math.pow(i(),2)*1.14)}const M=new et(new Float32Array(p),4);function m(C,h){const b=new tt().copy(C);b.setAttribute("seat",M),b.instanceCount=M.count;const d=new te(b,new re({vertexShader:oo,fragmentShader:so,defines:h?{PAPER:1}:{},uniforms:a,transparent:!0,blending:h?Pt:ke,depthWrite:h}));return d.frustumCulled=!1,d.renderOrder=h?-2:-1,e.add(d),d}const g=m(new At(.56,.38,1.42,8,1,!0),!0),y=m(new ee(6,6),!1),k=new te(new ee(5,5),new re({uniforms:a,transparent:!0,depthWrite:!1,vertexShader:`varying vec2 coord;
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
    }`}));return k.renderOrder=2,e.add(k),(C,h)=>{g.visible=y.visible=C===1||C===4,k.visible=!!h&&!h.taken&&h.z>a.travel.value-2&&h.z<a.travel.value+115,k.visible&&k.position.set(h.x,h.y,a.travel.value-h.z)}}const Je=`
varying vec2 coord;
void main(){
  coord=uv;
  gl_Position=vec4(position.xy,0.,1.);
}`,no=`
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
}`,io=`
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
}`;function ro(e,a){const i=new Ie(4,4,{samples:2}),p=new Ie(4,4,{depthBuffer:!1}),M=p.clone(),m=new ee(2,2),g=new Dt(-1,1,1,-1,0,1),y=new ot,k=E(i.texture),C=E(1),h=Z(m,{...a,source:k,cutoff:C,stepUV:E(y)},no,Je,{depthTest:!1,depthWrite:!1}),b=Z(m,{...a,sceneImage:E(i.texture),soft:E(M.texture)},io,Je,{depthTest:!1,depthWrite:!1});return{frame:i,resize(d,r){i.setSize(d,r),p.setSize(Math.ceil(d/4),Math.ceil(r/4)),M.setSize(p.width,p.height)},show(){y.set(1.6/p.width,0),C.value=1,k.value=i.texture,e.setRenderTarget(p),e.render(h,g),y.set(0,1.6/p.height),C.value=0,k.value=p.texture,e.setRenderTarget(M),e.render(h,g),e.setRenderTarget(null),e.render(b,g)}}}const co=se+`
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
}`;function lo(e,a){const i=new tt,p=[],M=(d,r,f)=>p.push(...d,...r,...f);for(const d of[-1,1]){const r=[0,.015,-.2],f=[d*.44,0,-.26],n=[d*.41,0,.16],t=[0,-.071,.24],c=[d,.099,.24];M(r,f,n),M(r,n,t),M(f,n,c),M(n,[d*.53,.02,-.16],[d*.88,.08,.35]),M([0,.015,-.52],[d*.132,-.03,.01],t),M([0,-.019,.08],[d*.123,-.097,.5],[0,-.034,.41])}V(i,"position",p,3);const m=ze(108),g=[],y=90;i.instanceCount=y+24;for(let d=0;d<i.instanceCount;d++)g.push(m(),m(),m(),d);i.setAttribute("seed",new et(new Float32Array(g),4));const k=E(0),C=E(0),h=E(new oe),b=new te(i,new re({uniforms:{...a,soar:k,lights:C,formation:h,count:E(y)},vertexShader:co,fragmentShader:"varying vec3 tint;void main(){gl_FragColor=vec4(tint,1.);}",side:ve}));return b.frustumCulled=!1,e.add(b),(d,r,f,n)=>{const t=f?.view==="雁"&&a.travel.value-f.z<220?f:n;t?.view==="雁"?h.value.set(t.x,t.y+1.3,a.travel.value-t.z):h.value.z=-200,k.value=d,C.value=r}}const ie=13,Le=1.7,je=17.7,O=9.7,he=[["霞海","贴海蓄力，拉高腾飞"],["星灯","循青灯入夜，靠近即可收集"],["雷云","乘风转向，穿出雷云"],["天阙","金环宽，赤环窄，两条路都能过关"],["日宫","越过天门，伴群鸟追日"]],Ce=[["初羽",23,5.25,"D3塔7 B2瀑28 F5~峡30 G3雁26 E1塔29 B4~瀑30 A2峡27 D1雁27 D5~阙30"],["潮汐",24,5.1,"D2雁7 F1~塔29 G3瀑27 E5峡28 A1~瀑31 C2塔26 F4雁27 B1~峡30 D5阙28"],["破浪",25,5,"C3峡7 A2瀑26 D1~塔29 G3雁28 F5瀑27 A2~峡30 D4雁26 G1~峡29 D5阙28"],["引灯",24,5,"D3灯7 E4*塔27 G5*雁26 E1~瀑29 C2*灯26 A4*峡26 B5塔25 F2~雁29 D1*瀑26 D5阙25"],["星河",25,4.8,"E2灯7 G3*塔25 E5*瀑26 B1~雁29 A3峡26 C1*灯26 G4*峡26 D5~雁28 C1*瀑25 D4阙25"],["万灯归一",26,4.65,"D4塔7 G5*灯24 E2~峡28 B3*雁25 A5*瀑26 F1~塔29 G4*峡25 D3瀑24 A1*雁26 D5~阙29"],["听雷",25,4.9,"D3雁7 B2>峡26 C4~瀑29 F5塔26 G3<峡26 D1~雁28 A5>峡26 D4>塔25 E1<峡26 D4阙25"],["逆风岭",26,4.65,"D2峡7 F4<塔25 G5~雁28 D3瀑25 B1>峡26 A3~塔29 D5>雁24 G3<瀑27 E1<峡25 D2阙25"],["裂云",27,4.5,"C4雁7 A3>峡24 D1~瀑28 G4<塔26 E5!雁24 C2~峡28 A4>瀑25 F2!峡26 G1<雁24 D5阙26"],["双阙",26,4.7,"D3阙7 B2~塔29 C4峡25 F3?阙27 D1~雁28 B4?瀑27 E5阙24 G2~塔29 C1?阙27 D5阙26"],["云梯",27,4.55,"C2塔7 A1~阙28 C4?瀑26 E5峡24 G2~阙28 D1?塔26 B4雁25 D3?阙27 G5~塔28 D5?阙26"],["九重门",28,4.35,"D3阙7 G4~塔28 D1?阙26 B3>峡25 C2?瀑26 F4阙24 G1<塔25 D3?阙27 B5~峡28 D5?阙26"],["曦光",27,4.65,"D3灯7 B1*瀑26 E2~雁28 G5峡26 D4?塔27 B2*灯26 A4>峡26 D5~阙29 E1?雁27 D5阙26"],["焚天",28,4.5,"D1雁8 G3*灯25 E5!阙25 B2~瀑28 C4?塔27 F2*峡26 G5~雁28 A2>瀑27 B5?塔27 D5阙26"],["万羽朝阳",29,4.4,"D2塔7 B1~瀑28 E3*灯25 G5!雁25 D4?峡27 A2>塔25 C5*阙26 G1~峡29 E4?阙26 D5阙26"]].map(([e,a,i,p])=>[e,a,i,p.split(" ")]),at=e=>Math.floor(e/3),nt=e=>at(e)+1+"−"+(e%3+1),L=Ce.length;function it(e,a=1,i={x:0,y:O,z:0}){const[,p,M,m]=Ce[e],g=at(e);return m.map((y,k)=>{const[,C,h,b,d,r]=y.match(/^([A-G])([1-5])([~*!?<>]?)([峡瀑雁灯阙塔])(\d+)$/),f=(C.charCodeAt(0)-68)*3.7*a,n=O+(Number(h)-3)*3.45,t=b==="!"?M*.72:M,c=(b===">"?1:b==="<"?-1:0)*a,v=g===4?Math.max(0,1-(m.length-1-k)/4):0,o=p*(1+.32*v),x=(p+6)*(1+.32*v),s=o*(k===0&&i.z?26:Number(r)),l=i.z+s,w={x:f,y:n,z:l,r:t,span:s,chapter:g,view:d,wind:c,sprint:v,speed:x};if(b==="~"){const{x:z,y:A}=i,D=i.z+o*9,U=(i.x+f>0?-1:1)*8,G=i.y+n>2*O?3:16;w.stream=S=>{const T=S<.5,I=.5-.5*Math.cos(Math.PI*(T?S*2:S*2-1));return{x:T?Y(z,U,I):Y(U,f,I),y:T?Y(A,G,I):Y(G,n,I),z:Y(D,l,S)}},w.start=D}return b==="?"&&(w.risk={x:f>0?-9:9,y:n>=O?5:14,r:M*.64}),b==="*"&&(w.lamp={x:Y(i.x,f,.6),y:Y(i.y,n,.6),z:l-s*.43}),i=w,w})}function fo(e){return{rings:e===L?[]:it(e)}}function rt(e){const a=e.leg%he.length*3+Math.floor(Math.random()*3),i=it(a,Math.random()<.5?1:-1,e.rings.at(-1));e.rings.push(...i),e.leg++}function po(e,a,i,p){const M=e.risk&&Math.hypot(e.risk.x-a,e.risk.y-i)<=e.risk.r*.9?e.risk:e,m=Math.hypot(M.x-a,M.y-i),g=m<=M.r*.9,y=g&&m<=1.45,k=M!==e,C=g?(y?200:100)+Math.min(p,10)*20+(k?250:0):0;return{hit:g,perfect:y,points:C,risk:k,target:M}}const ct=3.5;function mo(e){const a={level:e,...fo(e),leg:0,index:0,distance:0,time:0,x:0,y:O,aimX:0,aimY:O,vx:0,vy:0,drift:0,wind:0,combo:0,bestCombo:0,score:0,caught:0,perfects:0,lamps:0,misses:0,charge:0,launches:0,surfing:0,surfTime:0,boost:0,ringBoost:0,perfectRush:!1,perfectBonus:0,rush:0,dive:0,skim:0,speed:0,done:!1};return e===L&&rt(a),a.chapter=a.rings[0].chapter,a}function _e(e,a,i){e.aimX=K(a,-ie,ie),e.aimY=K(i,Le,je)}function lt(e){if(!e.done||e.level===L)return 0;const a=e.caught/e.rings.length;return a>=.8?3:a>=.5?2:1}function ho(e,a){const i=po(a,e.x,e.y,e.combo);return e.perfectRush=i.perfect,i.hit?(e.combo++,e.caught++,i.perfect&&e.perfects++,e.bestCombo=Math.max(e.bestCombo,e.combo),e.score+=i.points,e.ringBoost=ct):(e.combo=0,e.misses++),e.index++,e.level===L?(e.index===e.rings.length&&(e.rings=[a],e.index=1,rt(e)),e.chapter=e.rings[e.index].chapter):e.done=e.index===e.rings.length,i}function vo(e,a,i){if(!a||a.taken||Math.abs(a.z-e.distance)>=30)return;const p=Math.hypot(a.x-e.x,a.y-e.y);p<6&&(a.x=R(a.x,e.x,8,i),a.y=R(a.y,e.y,8,i),p<2&&Math.abs(a.z-e.distance)<4&&(a.taken=!0,e.lamps++,e.score+=150))}function uo(e,a,i){const p=e.y<3.8;e.skim=R(e.skim,p?1:0,3,i),p&&!e.boost&&!e.ringBoost?e.charge=Math.min(1,e.charge+i/1.2):e.charge<1?e.charge=Math.max(0,e.charge-i*1.5):e.y>O-1&&(e.charge=0,e.launches++,e.score+=180,e.boost=Math.max(3.2,e.boost));let M=!1;if(a.stream&&e.distance>=a.start){const m=a.stream((e.distance-a.start)/(a.z-a.start));M=Math.hypot(e.x-m.x,e.y-m.y)<=4.5}if(e.surfing=R(e.surfing,M?1:0,4,i),M){const m=Math.floor(e.surfTime*60);e.surfTime+=i,e.score+=Math.floor(e.surfTime*60)-m}}function ft(e,a){const i=e.rings[e.index],p=(i??e.rings.at(-1)).speed,M=X(e.ringBoost,0,ct),m=X(e.boost,0,2.4);e.rush=Math.max(M,m),e.perfectRush&&(e.perfectBonus=.2);const g=(1.9+e.perfectBonus)*M;e.speed=p*(1+Math.max(g,1.32*m,.58*e.surfing,.5*e.dive)+.12*e.skim);const y=i?Math.min(a,(i.z-e.distance)/e.speed):a;return e.distance+=e.speed*y,e.boost=Math.max(0,e.boost-y),e.combo||(e.ringBoost=Math.max(0,e.ringBoost-y)),e.perfectRush||(e.perfectBonus=R(e.perfectBonus,0,6,y)),y}function go(e,a,i=0,p=0){let M;for(;a>1e-8&&!e.done;){const m=e.rings[e.index],y=1-(m.z-e.distance)/m.span,k=ft(e,Math.min(a,1/90));e.time+=k,a-=k,e.wind=m.wind*X(y,.24,.66),e.drift=R(e.drift,e.wind*3.35,2.1,k),(i||p)&&_e(e,e.aimX+i*k*12.5,e.aimY+p*k*9.5);const C=e.aimX+e.drift*(1-(e.aimX/ie)**2);e.vx=R(e.vx,K((C-e.x)*4.4,-18,18),12,k),e.vy=R(e.vy,K((e.aimY-e.y)*4.4,-13,13),12,k),e.x=K(e.x+e.vx*k,-ie,ie),e.y=K(e.y+e.vy*k,Le,je),uo(e,m,k),e.dive=R(e.dive,X(-e.vy,2,11),e.vy<-2?4:1.3,k),vo(e,m.lamp,k),m.z-e.distance<1e-7&&(M=ho(e,m))}return M}const dt="sunwake.journey.2",ae=e=>document.getElementById(e),pt=e=>"★".repeat(e)+"☆".repeat(3-e);function xo(){try{const e=JSON.parse(localStorage.getItem(dt));if(Array.isArray(e))return e;const a=JSON.parse(localStorage.getItem("sunwake.journey.1"));if(Array.isArray(a))return a.map(i=>({stars:i?.stars}))}catch{}return[]}function yo(){const e=Array.from({length:L+1},()=>({score:0,stars:0}));function a(){const m=xo();for(const[g,y]of e.entries()){const{score:k,stars:C}=m[g]||{};Number.isSafeInteger(k)&&k>y.score&&(y.score=k),g<L&&Number.isInteger(C)&&C>y.stars&&C<=3&&(y.stars=C)}}a();function i(){const m=e.findIndex(g=>!g.stars);return m<0?L:m}function p(m){a();const g=e[m.level];g.score=Math.max(g.score,m.score),g.stars=Math.max(g.stars,lt(m));let y=!0;try{localStorage.setItem(dt,JSON.stringify(e))}catch{y=!1}return{best:g.score,saved:y}}function M(m){a();const g=i();ae("stars").textContent="★ "+e.reduce((y,k)=>y+k.stars,0)+" / 45",ae("chapters").replaceChildren();for(const[y,[k,C]]of he.entries()){const h=document.createElement("div");h.className="scroll",h.innerHTML="<div><b>"+"壹贰叁肆伍"[y]+"</b>"+k+"<small>"+C+"</small></div>";for(let b=y*3;b<y*3+3;b++){const d=document.createElement("button"),r=e[b];d.disabled=b>g,d.classList.toggle("current",b===g);const f=d.disabled?"未解锁":r.stars?pt(r.stars):"待启程";d.innerHTML="<span>"+nt(b)+"</span> "+Ce[b][0]+"<small>"+f+"</small>",d.title="最高分 "+r.score,d.onclick=()=>m(b),h.append(d)}ae("chapters").append(h)}ae("endless").disabled=g<L,ae("endless").textContent=g<L?"无尽 · 通关后开启":"无尽模式 · "+e[L].score,ae("endless").onclick=()=>m(L)}return{unlocked:i,save:p,show:M}}function bo(){const e=document.getElementById("sight"),a=new oe;return(i,p)=>{const M=i.rings[i.index],m=M.z-i.distance,g=i.combo?i.speed:M.speed,y=1-X(m/g,4.3,5.8);e.style.opacity=y,y&&(a.set(i.x,i.y,-st(m)).project(p),e.style.transform="translate("+(a.x+1)*innerWidth/2+"px,"+(1-a.y)*innerHeight/2+"px)")}}const P=e=>document.getElementById(e),Q=P("world"),Ge=(e,a)=>String(e).padStart(a,"0"),ne=yo(),N=Jt();async function wo(){const e=new bt({canvas:Q,alpha:!1,powerPreference:"high-performance"}),a=new Ft,i=new Qe(52,1,.18,810);i.rotation.order="YXZ";const p={time:E(0),travel:E(0),night:E(0),rising:E(0),flash:E(0),rush:E(0),gust:E(0),storm:E(0),skyWidth:E(2),sunHeight:E(.207),viewport:E(new ot),bird:E(new oe(0,O,0))};let M=0;const m=u=>u.then(F=>(window.__GAME_LOADING__?.setProgress?.(++M,2),F)),g=new Et,[y,k]=await Promise.all([m(g.loadAsync(St)),m(g.loadAsync(Tt))]),C=jt(a,p,y,k),h=Xt(a,p),b=Nt(a,p),d=Zt(a,p),r=to(a,p),f=ao(a,p),n=lo(a,p),t=ro(e,p),c=p.bird.value,v=bo();let o,x,s,l,w,z,A=0,D=0,U=0,G=0,S=0,T=O;const I=new Set,ue=()=>Ne((1.36-i.aspect)*1.15);function ce(){const u=innerWidth,F=innerHeight,_=Math.min(devicePixelRatio,2,Math.sqrt(32e5/(u*F)));e.setSize(Math.round(u*_),Math.round(F*_),!1),e.getDrawingBufferSize(p.viewport.value),C.resize(Q.width,Q.height),t.resize(Q.width,Q.height),i.aspect=u/F,i.updateProjectionMatrix(),p.skyWidth.value=Math.max(1.25,i.aspect*1.15),(x==="paused"||x==="result")&&Xe(0)}addEventListener("resize",ce);function le(u){x=u,document.body.dataset.state=u,document.body.classList.remove("cruising"),P("panel").hidden=u!=="paused"&&u!=="result",P("map").hidden=u!=="map",P("select").hidden=u!=="title",P("pause").hidden=u!=="flight",I.clear(),l=null,document.activeElement instanceof HTMLButtonElement&&document.activeElement.blur()}function fe(u){return u===L?"无尽模式":nt(u)+" · "+Ce[u][0]}function qe(){P("goal").textContent=o.level===L?" / ∞":" / "+o.rings.length,P("distance").parentElement.hidden=o.level===L,P("chapter").textContent=he[o.chapter][0]+" · "+fe(o.level),P("lesson").textContent=o.level===L?"循环飞行 · 暂停可归航":o.level===0?"跟着日环飞 · 靠近时用青羽瞄准环心":he[o.chapter][1]}function Ae(u,F){o=mo(u),A=D=U=G=0,p.flash.value=p.rush.value=p.gust.value=p.storm.value=0,c.set(0,O,0),S=0,T=O,b.reset(),P("caught").textContent="00",P("score").textContent="000000",P("distance").style.width="0%",P("lesson").style.opacity="1",s?.cancel(),le(F),F==="flight"?(qe(),N.begin()):(N.setActive(!1),P("destination").textContent=fe(ne.unlocked()))}function ge(u){u<=ne.unlocked()&&Ae(u,"flight")}function Pe(){Ae(0,"title")}function mt(){Ae(0,"map"),ne.show(ge)}function de(){x==="flight"&&(le("paused"),N.setActive(!1),P("caption").textContent=fe(o.level),P("result").textContent="歇羽",P("summary").innerHTML="鼠标 · 方向键 / WASD · 单指拖动<br>穿环保持全速 · 正中额外提速<br>贴海蓄满后拉高 +180 · 御风每秒 +60<br>"+he[o.chapter][1]+(o.level===L?"":"<br>抵达即过关 · 穿环一半得二星 · 八成得三星"),P("again").textContent="继续",P("replay").hidden=!1,P("land").hidden=o.level!==L,s?.pause())}function De(){x==="paused"?(le("flight"),N.setActive(!0),s?.play()):x==="title"?ge(ne.unlocked()):x==="result"&&ge(w)}function Re(){const u=lt(o),F=o.level===L,{best:_,saved:j}=z,W=o.level===L-1;w=o.level+(u?1:0),P("land").hidden=!0,P("caption").textContent=fe(o.level)+(F?"":"　"+pt(u)),P("result").textContent=F?"归羽":W?"万羽朝阳":"旭日重光",P("summary").innerHTML="<strong>"+Ge(o.score,6)+"</strong>日环 "+o.caught+(F?"":" / "+o.rings.length)+"　正中 "+o.perfects+"<br>最长连击 "+o.bestCombo+"　最佳分数 "+_+(F?"":W?"<br>无尽模式已开启":"<br>下一关　"+fe(w))+(j?"":"<br>浏览器未允许保存，仅本次有效"),P("again").textContent=u?W?"无尽模式":"下一关":"再飞一次",P("replay").hidden=!u,le("result"),N.setActive(!1)}P("land").onclick=()=>{z=ne.save(o),Re()},P("select").onclick=P("choose").onclick=mt,P("replay").onclick=()=>ge(o.level),P("launch").onclick=P("again").onclick=De,P("pause").onclick=de,P("home").onclick=P("back").onclick=Pe,P("sound").onclick=()=>{const u=N.toggle(x==="flight");P("sound").setAttribute("aria-pressed",String(u)),P("sound").setAttribute("aria-label",u?"关闭声音":"开启声音")},P("fullscreen").hidden=!document.fullscreenEnabled,P("fullscreen").onclick=async()=>{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen().catch(()=>{})},document.addEventListener("fullscreenchange",()=>{P("fullscreen").setAttribute("aria-label",document.fullscreenElement?"退出全屏":"全屏")}),addEventListener("keydown",u=>{if(!(u.altKey||u.ctrlKey||u.metaKey)){if(u.code==="Space"||u.code==="Enter"){if(document.activeElement instanceof HTMLButtonElement)return;u.preventDefault(),u.repeat||(x==="flight"?de():De())}u.code==="Escape"&&!u.repeat&&(x==="map"?Pe():x==="paused"?De():de()),u.code==="KeyM"&&!u.repeat&&P("sound").click(),u.code==="KeyF"&&!u.repeat&&P("fullscreen").click(),x==="flight"&&I.add(u.code)}}),addEventListener("keyup",u=>I.delete(u.code)),addEventListener("blur",de),document.addEventListener("visibilitychange",()=>{document.hidden&&de()}),Q.addEventListener("pointerdown",u=>{x!=="flight"||!u.isPrimary||(l={id:u.pointerId,x:u.clientX,y:u.clientY},Q.setPointerCapture(u.pointerId),u.pointerType==="mouse"&&Ue(u))});function Ue(u){if(!(x!=="flight"||!u.isPrimary)){if(u.pointerType==="mouse")_e(o,(u.clientX/innerWidth-.5)*ie*2.4,O-(u.clientY/innerHeight-.5)*(je-Le)*1.4);else if(l?.id===u.pointerId){const F=Math.max(38/innerWidth,26/innerHeight);_e(o,o.aimX+(u.clientX-l.x)*F,o.aimY-(u.clientY-l.y)*F),l.x=u.clientX,l.y=u.clientY}}}Q.addEventListener("pointermove",Ue),Q.addEventListener("lostpointercapture",u=>{l?.id===u.pointerId&&(l=null)});function ht({hit:u,perfect:F,points:_,risk:j,target:W}){u&&(p.flash.value=F?1:.63,P("caught").textContent=Ge(o.caught,2),b.pass(W,F),N.hit(o.combo,F),We(j?"破险":F?"正中":"入环",_,o.combo))}function We(u,F,_=0){P("praise").innerHTML=u+"<small>"+(_>1?"× "+_+"　":"")+"+"+F+"</small>",s?.cancel(),s=P("praise").animate([{opacity:0,transform:"translateY(14px) scale(.78)"},{opacity:1,transform:"translateY(0) scale(1)",offset:.12},{opacity:1,transform:"translateY(-6px)",offset:.6},{opacity:0,transform:"translateY(-26px)"}],{duration:920,easing:"ease-out",fill:"forwards"})}function Fe(u,F){const _=P(u);_.textContent!==F&&(_.textContent=F)}function vt(){const u=o.rings[o.index],F=u.sprint>0,_=o.time>4&&(u.z-o.distance)/u.speed>5.4&&o.rush<.8&&o.surfing<.1&&!o.charge;document.body.classList.toggle("cruising",_);const j=u.wind>0?"横风 →":u.wind<0?"← 横风":"",W=o.charge===1?"↑ 拉高腾飞":o.skim>.55&&o.charge?"蓄力 "+Math.floor(o.charge*100)+"%":o.perfectRush?"超速":o.combo?"全速":o.surfing>.45?"御风":o.rush>.06?"乘风":o.dive>.38?"俯冲":j||(u.risk&&u.z-o.distance<130?"赤环 +250":F?"日宫冲刺":o.skim>.55?"掠水":"");Fe("effect",W);const pe=o.surfing>.15||o.rush>.06||o.dive>.38||o.skim>.55||F;Fe("speed",pe?Math.round(o.speed)+" m/s":""),Fe("event",o.chapter===1||u.lamp?"青灯 "+o.lamps:""),o.level!==L&&(P("distance").style.width=100*o.distance/o.rings.at(-1).z+"%"),P("lesson").style.opacity=String(1-X(o.time,3.5,4.6)),N.loop(o.time,p.night.value,A,p.flash.value,p.rush.value,F)}const xe=(u,F)=>Number(I.has(u)||I.has(F));function ut(u){const F=c.x,_=c.y,j=o.chapter,W=o.lamps,pe=o.launches,ye=o.score,me=go(o,u,xe("ArrowRight","KeyD")-xe("ArrowLeft","KeyA"),xe("ArrowUp","KeyW")-xe("ArrowDown","KeyS"));if(o.lamps!==W&&N.collect(),o.launches!==pe&&(b.launch(),p.flash.value=.8,me?.hit||(N.hit(1,!1),We("腾飞",180))),ye!==o.score&&(P("score").textContent=Ge(o.score,6)),me&&ht(me),j!==o.chapter&&qe(),o.done){if(x==="flight"?(le("soar"),z=ne.save(o),N.end()):ft(o,u),G+=u,G>4.8){Re();return}}else vt();c.x=o.x*(1-X(G,0,2.5)),c.y=o.y+X(G,.3,4)*5+X(G,0,3.9)**2*(17.8+6*ue()),A=R(A,K((c.x-F)/(u*18),-1,1),7.25,u),D=R(D,K((c.y-_)/(u*9),-1,1),6.7,u),U=R(U,Ne(o.combo/6+p.rush.value*.5),4.2,u),p.flash.value=R(p.flash.value,0,4.6,u),p.rush.value=R(p.rush.value,Math.max(o.rush,o.dive*.52,o.surfing*.5)+o.skim*.21,8,u)}function Xe(u){const F=p.time.value,_=ue(),j=X(o.time,0,1.55),W=X(G,0,3.9),pe=o.rings[o.index]?.sprint??(o.chapter===4?1:0),ye=o.index/o.rings.length,me=[0,.89+.1*Math.sin(o.time*.09),.69,.27,.53*(1-X(ye,.15,.89))][o.chapter];p.travel.value=o.distance,p.night.value=R(p.night.value,Y(me,0,W)*j,3,u),p.storm.value=R(p.storm.value,o.chapter===2?j:Math.abs(o.wind)*.56,2,u),p.gust.value=o.wind,p.rising.value=W+.2*ye+.68*pe,p.sunHeight.value=.207-.022*j+.025*Math.sin(o.time*.136)+.03*W;const Oe=p.rush.value,xt=Y(1.24,3.65,j),Ve=Y(Math.max(11.55,10.6/i.aspect),Math.max(16.8,13.8/i.aspect),j)+Oe*2.6;S=R(S,c.x,5.2,u),T=R(T,c.y,5.8,u);const yt=c.x*Y(.007,.002,_)-A*.052,He=W*W;c.z=-He*39,i.position.set(S*Y(.75,.84,_)+.154*Math.sin(F*.41)*(1-j),T-(o.y-O)*Y(.19,.32,_)*(1-W)+xt*Ve/Y(11.55,16.8,j)-He*(17.8+6*_),Ve),i.rotation.set(-.033-.04*j+.052*W+.073*D,yt+.0018*Math.sin(F*.19),A*.12),i.fov=52+2.4*j+p.flash.value*1.4+Oe*11-4*W,i.updateProjectionMatrix(),h(u,j,A,D,U,i);const be=o.rings[o.index],Se=o.rings[o.index-1];b.draw(j,o,U),d(o),r(be,Se),f(o.chapter,be?.lamp),n(G,o.caught+o.launches+Math.floor(o.surfTime/2),Se,be),C.draw(e,i,t.frame,be,Se),t.show(),x==="flight"&&v(o,i)}Pe(),ce();let Ee=performance.now(),gt=1;function Ye(u){const F=K((u-Ee)*.001,0,.083)*gt;Ee=u,x!=="paused"&&x!=="result"&&(p.time.value+=F,F>0&&(x==="flight"||x==="soar")&&ut(F),Xe(F)),requestAnimationFrame(Ye)}await P("title").querySelector("img").decode(),Ye(Ee),window.__GAME_LOADING__?.ready?.()}wo().catch(e=>{console.error(e),window.__GAME_LOADING__?.fail?.("载入失败，请确认已开启硬件加速后重试")});
