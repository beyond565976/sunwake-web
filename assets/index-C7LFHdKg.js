import{W as Ze}from"./three-webgl-B8o9P-Vm.js";import{aa as te,a6 as le,cf as Re,al as $e,b0 as ee,cg as Je,b as ze,as as De,a8 as me,aW as he,D as ve,g as ne,ch as Qe,C as et,c2 as tt,ci as Ue,cj as ot,ck as Ve,aS as at,an as st,a7 as Be,cl as nt,cm as it}from"./three-core-cJ8-G__o.js";(function(){const v=document.createElement("link").relList;if(v&&v.supports&&v.supports("modulepreload"))return;for(const g of document.querySelectorAll('link[rel="modulepreload"]'))l(g);new MutationObserver(g=>{for(const x of g)if(x.type==="childList")for(const b of x.addedNodes)b.tagName==="LINK"&&b.rel==="modulepreload"&&l(b)}).observe(document,{childList:!0,subtree:!0});function f(g){const x={};return g.integrity&&(x.integrity=g.integrity),g.referrerPolicy&&(x.referrerPolicy=g.referrerPolicy),g.crossOrigin==="use-credentials"?x.credentials="include":g.crossOrigin==="anonymous"?x.credentials="omit":x.credentials="same-origin",x}function l(g){if(g.ep)return;g.ep=!0;const x=f(g);fetch(g.href,x)}})();const rt="/sunwake-web/assets/dawn-4rENXaUO.png",ct="/sunwake-web/assets/islands-DpCdrYNk.png",{clamp:G,lerp:Q,smoothstep:_,damp:J}=Re,pe=d=>G(d,0,1),F=d=>({value:d});function ue(d){return()=>(d=Math.imul(1664525,d)+1013904223>>>0,d/4294967296)}const oe=`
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
`,lt=`
varying vec3 vPos;
varying vec2 vUv;
void main(){
  vUv=uv;
  vec4 w=modelMatrix*vec4(position,1.);
  vPos=w.xyz;
  gl_Position=projectionMatrix*viewMatrix*w;
}`;function H(d,v,f,l=lt,g={}){return new te(d,new le({uniforms:v,vertexShader:l,fragmentShader:oe+f,...g}))}function j(d,v,f,l){d.setAttribute(v,new $e(f,l))}const ft=`
varying vec3 ray;
void main(){
  ray = vec3(position.xy / vec2(projectionMatrix[0][0],projectionMatrix[1][1]),-1.)*mat3(viewMatrix);
  gl_Position=vec4(position.xy,1.,1.);
}`,pt=`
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
}`,dt=`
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
}`,mt=`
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
}`;function ht(d,v,f,l){const g=H(new ee(2,2),{...v,sky:F(f)},pt,ft,{depthWrite:!1,depthTest:!1});g.renderOrder=-100,g.frustumCulled=!1,d.add(g);const x=[[3,451,124],[467,996,7],[1004,1653,227],[1654,2170,47]].map(([o,t,e])=>{const i=new ee((t-o)/(661-e),1),m=i.attributes.uv;for(let p=0;p<m.count;p++)m.setXY(p,(o+(t-o)*m.getX(p))/2172,1-(661-(661-e)*m.getY(p))/724);return i}),b=new Je,M=ue(931),k=[],u=H(x[0],{...v,atlas:F(l)},dt).material;function c(o,t,e,a,i=!1,m=1){const p=new te(x[o],u);p.scale.set(a*m,a,1),p.position.set(t,a*.5-.35,-e),i?(k.push({mesh:p,x:t,height:a,width:m}),b.add(p)):d.add(p)}for(let o=-10;o<=10;o++){const t=o*58,e=(.58+M())*(18+Math.min(1,Math.abs(t)/205)*64);c(2,t,430+M()*76,e,!1,(1.35+M()*.65)*(o%2?-1:1))}for(const o of[-1,1])for(let t=0;t<6;t++){const e=(15+t*9+M()*17)*(o===1?.86:1.08);c(t===2?0:2,o*(46+45*t),245+26*M(),e,!1,o*(1.2+M()*.38))}c(1,-66,123,54,!0),c(3,65,99,42,!0),c(0,-61,58,29,!0),c(2,93,207,50,!0);for(let o=222;o<1690;o+=48+M()*21)for(const t of[-1,1]){const e=21+M()*46,a=M()>.5?2:0,i=t*(48+M()*42+e*.39);c(M()>.77?t>0?1:3:a,i,o+M()*34,e,!0)}d.add(b);const z=new ze(8,8,{depthBuffer:!0}),s=H(new ee(1900,1100).rotateX(-Math.PI/2),{...v,mirror:F(z.texture)},mt);s.position.z=-460,d.add(s);const n=new De;return{resize(o,t){z.setSize(Math.round(o*.62),Math.round(t*.62));const e=Re.smoothstep(o/t,.4,1.55);for(const{mesh:a,x:i,height:m,width:p}of k){const r=m*(.62+.38*e);a.position.x=i*(.39+.61*e),a.position.y=r*.5-.35,a.scale.set(r*p,r,1)}},draw(o,t,e){b.position.z=v.travel.value*.78,n.projectionMatrix.copy(t.projectionMatrix),n.position.copy(t.position),n.position.y*=-1;const{x:a,y:i,z:m}=t.rotation;n.rotation.set(-a,i,-m,t.rotation.order),s.visible=!1,o.setRenderTarget(z),o.render(d,n),o.setRenderTarget(e),s.visible=!0,o.render(d,t)}}}function vt(d,v){const g=new me,x=[];for(let t=0;t<4;t++)for(let e=1;e<46;e++){const a=(t*46+e)*2;x.push(a-2,a-1,a,a,a-1,a+1)}g.setIndex(x),j(g,"position",new Float32Array(1104),3),j(g,"uv",new Float32Array(736),2);const b=F(0),M=H(g,{...v,energy:b},`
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
    }`,void 0,{transparent:!0,depthWrite:!1,side:ve,forceSinglePass:!0,blending:he});M.frustumCulled=!1,M.renderOrder=3,d.add(M);const k=Array.from({length:4},()=>Array.from({length:46},()=>new ne)),u=new ne,c=new ne,z=new ne,{position:s,uv:n}=g.attributes;let o=-1;return(t,e,a,i)=>{const m=v.travel.value;if(M.visible=a>.02,!M.visible){o=-1;return}b.value=a*(.38+.49*i+v.flash.value*.59);for(let p=0;p<4;p++){const r=k[p];if(o<0)for(const h of r)h.copy(t[p]);else if(o!==m){r.unshift(r.pop());for(let h=1;h<46;h++)r[h].z+=m-o}r[0].copy(t[p]);for(let h=1;h<45;h++)z.addVectors(r[h-1],r[h+1]).multiplyScalar(.5),r[h].lerp(z,.44);for(let h=0;h<46;h++){const w=r[h],P=2*(p*46+h),C=Math.max(h/45,(w.z-r[0].z)/(p<2?9:7)),S=(p<2?.22:.283)*(.82+i*.6)*(1-.55*Math.min(1,C));c.subVectors(e.position,w),u.subVectors(r[Math.min(45,h+1)],r[Math.max(h-1,0)]).cross(c).normalize().multiplyScalar(S),s.setXYZ(P,w.x-u.x,w.y-u.y,w.z-u.z),s.setXYZ(P+1,w.x+u.x,w.y+u.y,w.z+u.z),n.setXY(P,-1,C),n.setXY(P+1,1,C)}}s.needsUpdate=n.needsUpdate=!0,o=m}}const ut=oe+`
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
}`,gt=oe+`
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
}`;function xt(){const d=[],v=[],f=[],l=[];function g(c,z,s,n,o,t,e){d.push(c,z,s),v.push(n,o),f.push(t,e)}function x(c,z,s){for(let n=0;n<z;n++)for(let o=0;o<s;o++){const t=c+n*(s+1)+o,e=t+s+1;l.push(t,e,t+1,e,e+1,t+1)}}function b(c,z,s,n,o,t,e,a=0){const i=d.length/3,m=z>=4?30:14;for(let p=0;p<=m;p++){const r=p/m,h=1-r,w=n.map((W,V)=>W*h*h+2*h*r*o[V]+r*r*t[V]),P=Q(o[0]-n[0],t[0]-o[0],r),C=Q(o[2]-n[2],t[2]-o[2],r),S=Math.atan2(C,P),K=Math.pow(Math.sin(Math.PI*Math.pow(r,.83)),z<1?.77:.61),fe=e*(K+.19*h);for(let W=-2;W<=2;W++){const V=W/2,ae=fe*V;g(c*(w[0]-Math.sin(S)*ae),w[1]+ae*(a-.26*V),w[2]+Math.cos(S)*ae,V,r,z,s)}}x(i,m,4)}for(const c of[-1,1]){const z=[[4.29,-1.27],[4.17,-.62],[4.1,-.01],[3.96,.5],[3.67,.93],[3.38,1.25],[3.1,1.5],[2.76,1.64],[2.43,1.7],[2.12,1.75]];z.forEach(([s,n],o)=>{const t=o/(z.length-1);b(c,0,t,[1.71-t*.9,.041-.042*t,-.53+.58*t],[2.82-t*1.1,.02,-.52+1.44*t],[s,.25-.47*t,n],.276+t*.018,.1)});for(let s=0;s<10;s++){const n=s/9;b(c,0,1-n,[1.18-n*1.12,.04,-.3],[1.7-1.61*n,.014,.68],[1.94-1.61*n,-.17+.09*n,1.72-.52*n*n],.194,-.14)}for(let s=0;s<2;s++){const n=s?15:18;for(let o=0;o<n;o++){const t=o/(n-1),e=.06+t*1.87,a=-.26-.34*Math.sin(t*1.9),i=.131+s*.071,m=s?.6:1.14;b(c,1+s,t,[e*.8,i,a],[e+t*.38,i+.062,a+m*.39],[e+.24+t*(s?.38:.98),i-.05,a+m*(1.16-.34*t*t)],s?.144:.17,.12)}}b(c,3,0,[.04,.2,-.27],[1.3,.29,-.77],[2.31,.166,-.57],.061),b(c,3,1,[1.74,.153,-.52],[3.18,.22,-.79],[4.58,.49,-1.6],.03),b(c,3,.4,[1.72,.142,-.34],[3.33,.134,-.26],[4.55,.268,-.48],.021);for(let s=0;s<4;s++){const n=s/3;b(c,4,n*c,[.045,-.012-.044*n,.37],[.4+n*.74,-.03-.18*n,1.88],[.4+n*1.58,-.33+.42*n,3.39-1.13*n],.195-n*.059,n*c*.37)}b(c,5,c*.51,[.05,-.12,.4],[.57,-.23,2.56],[1.66,-.39,4.34],.128,.29),b(c,6,c,[.12,0,.7],[1.15,-.36,2.58],[2.45,.06,3.76],.043),b(c,6,c*.39,[.03,.043,.36],[.06,-.054,2.6],[.52,-.38,4.15],.023);for(let s=0;s<5;s++){const n=s/4;b(c,1,n,[.065,.413-n*.05,-.45+n*.42],[.28,.39-n*.083,.06+n*.26],[.29+n*.16,.32-n*.16,.32+n*.44],.092)}b(c,7,c,[.046,.63,-.94],[.144,.98,-.82],[.267,1.29,-.28],.039),b(c,7,c*.41,[.04,.62,-.89],[.19,.93,-.67],[.359,1.1,.021],.028)}b(1,7,.1,[0,.63,-.91],[.02,1.1,-.72],[0,1.44,-.35],.041),b(1,4,.1,[.03,.23,.23],[0,.07,1.86],[.014,-.23,3.14],.158);const M=[[-1.38,.481,.003,.006],[-1.14,.537,.109,.087],[-1.012,.562,.156,.136],[-.88,.555,.171,.173],[-.73,.485,.15,.169],[-.58,.329,.144,.212],[-.36,.18,.245,.26],[-.112,.068,.319,.299],[.157,.054,.34,.266],[.426,.002,.292,.203],[.71,-.023,.216,.126],[.96,-.116,.096,.049],[1.23,-.17,.004,.008]],k=d.length/3;M.forEach(([c,z,s,n],o)=>{for(let t=0;t<=24;t++){const e=(t/12-1)*Math.PI;g(Math.sin(e)*s,z+Math.cos(e)*n,c,e/Math.PI,o/(M.length-1),8,1)}}),x(k,M.length-1,24);const u=new me;return j(u,"position",d,3),j(u,"uv",v,2),j(u,"plume",f,2),u.setIndex(l),u}function yt(d,v){const f={beat:F(.73),strength:F(.144),bank:F(0),speed:F(0),heat:F(0)},l=new te(xt(),new le({uniforms:{...v,...f},vertexShader:ut,fragmentShader:gt,side:ve}));d.add(l);const g=vt(d,v),x=Array.from({length:4},()=>new ne);return(b,M,k,u,c,z)=>{const s=v.time.value;f.beat.value+=b*(2.26+M*2.71+u*.7),f.strength.value=J(f.strength.value,.123+M*(.112+u*.102),4.6,b),f.bank.value=k,f.speed.value=M,f.heat.value=c,l.position.copy(v.bird.value),l.position.y+=Math.sin(s*1.8)*.062-Math.cos(f.beat.value)*.054,l.rotation.set(.227+u*.17+.032*Math.sin(s*1.27),-.31*k,-.66*k+.041*Math.sin(s*1.31),"YXZ"),l.updateMatrixWorld();const n=f.strength.value,o=f.beat.value+1.27*.25;for(let t=0;t<2;t++){const e=t*2-1,a=.32+Math.sin(o)*n-k*e*.08,i=-.091+Math.sin(o-.62)*n*1.18,m=.49+Math.sin(o-1.23)*n*1.31,p=1.34*Math.cos(a)+.96*Math.cos(i)+1.99*Math.cos(m),r=.25+1.34*Math.sin(a)+.96*Math.sin(i)+1.99*Math.sin(m)+1.27*(.13+.061*4.29);x[t].set(e*p,r,-1.27+M*.18*4.29).applyMatrix4(l.matrixWorld);const h=Math.sin(s*3-2.17*2.6+e*1.02);x[t+2].set(e*1.66+h*.66-k*.93,-.39+Math.sin(s*3.6-2.17*2.4+e*1.53)*.19+M*.18,4.34+h*.072).applyMatrix4(l.matrixWorld)}g(x,z,M,c)}}const N=8.6,se=16,Ie=["壹 · 霞海","贰 · 星灯","叁 · 天阙"],Oe=d=>17*d+.125*d*d,bt=[[3.6,0,4.1],[2.65,-4.8,4],[2.55,-6.8,5.8],[2.52,-1.2,7.3],[2.51,5.8,6.4],[2.44,3.8,4],[2.42,-3.8,4.3],[2.41,0,6.5],[2.94,6.2,9.8],[2.29,1,10.3],[2.24,-6.4,7.2],[2.21,-2,4.2],[2.21,5.4,4.7],[2.17,6.9,8.2],[2.18,-1.6,10.1],[2.15,-6.6,7.8],[2.62,.4,4],[2.05,6.5,4],[1.98,1.9,5.4],[1.93,-6.4,8.1],[1.91,-3,6],[1.88,4.6,4.2],[1.87,-4.2,6.4],[1.89,0,9.6]];let ye=0;const I=bt.map(([d,v,f],l)=>{ye+=d;const g=3.67-Math.floor(l/8)*.25;return{t:ye,x:v,y:f,r:g,z:Oe(ye),duration:d}}),Z=I.at(-1).t;function wt(d,v){const f=I[v-1],l=I[v];if(!l)return f.y+_(d-Z,.3,4)*5;const g=G((d-(f?.t??0))/l.duration,0,1),x=v===1||v===11||v===17?2.35:.47;return Q(f?.y??7.19,l.y,_(g,0,1))-x*Math.sin(Math.PI*g)**2}function Mt(d,v,f){const l=Math.abs(d.x-v),g=l<=d.r*.87,x=l<=.95;return{hit:g,perfect:x,points:g?(x?200:100)+Math.min(f,10)*20:0}}const zt=`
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
}`,kt=oe+`
attribute vec2 sizePhase;
attribute float brightness;
varying vec2 tint;
void main(){
  vec4 p=modelViewMatrix*vec4(position,1.);
  gl_Position=projectionMatrix*p;
  gl_PointSize=clamp(sizePhase.x*viewport.y/max(.18,-p.z),1.,120.);
  tint=vec2(sizePhase.y,brightness);
}`,Pt=`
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
}`;function Ct(d,v,f){const l=new me;j(l,"position",new Float32Array(f*3),3),j(l,"sizePhase",new Float32Array(f*2),2),j(l,"brightness",new Float32Array(f),1);const g=new Qe(l,new le({uniforms:v,vertexShader:kt,fragmentShader:Pt,transparent:!0,blending:he,depthWrite:!1}));g.frustumCulled=!1,g.renderOrder=5,d.add(g);let x=0;return{add(b,M,k,u,c,z){const s=l.attributes;s.position.setXYZ(x,b,M,k),s.sizePhase.setXY(x,u,c),s.brightness.setX(x,z),x++},upload(){l.setDrawRange(0,x);for(const b of Object.values(l.attributes))b.needsUpdate=!0;x=0}}}function At(d,v){const f=ue(47),l=new ee(2.84,2.84),g=I.map(({x:u,y:c},z)=>{const s={...v,fade:F(0),aligned:F(0),spin:F(z),impact:F(0),miss:F(0)},n=H(l,s,zt,void 0,{transparent:!0,depthWrite:!1});return n.position.set(u,c,0),n.renderOrder=1,d.add(n),n}),x=Ct(d,v,810),b=Array.from({length:370},()=>({x:f()*50-25,y:f()*24-2,z:f()*71,drift:f()*2+1,scale:.072+f()**3*.65,seed:f()})),M=Array.from({length:240},()=>({a:f()*Math.PI*2,v:f()*11,r:f()*.84,d:f()*16-7,f:f()}));let k;return{pass(u,c){k={index:u,perfect:c,at:v.time.value}},reset(){k=null},draw(u,c,z){const s=v.time.value,n=v.bird.value.x,o=v.travel.value;for(const t of b){const e=(t.z+s*t.drift+o*.94)%71-59,a=t.y+1.5*Math.sin(s*t.drift*.19+t.x),i=G((9-e)*.17,0,1)*(.63+.55*Math.cos(s*t.drift+t.z));a>0&&x.add(t.x+Math.sin(s*.8+t.z),a,e,t.scale,t.seed,i)}for(let t=0;t<I.length;t++){const e=g[t],a=I[t],i=o-a.z,m=k?.index===t;if(e.visible=u>0&&i>-111&&i<11,!e.visible)continue;const p=e.material.uniforms;if(p.fade.value=Math.min(1,u*1.8)*_(i,-111,-44)*(1-_(i,0,m?8.5:5)),p.aligned.value=1-_(Math.abs(n-a.x),.95,a.r*.87),p.impact.value=m?1:0,p.miss.value=t<c&&!m?1:0,e.position.z=i,e.scale.setScalar(a.r*(1+(m?.092:.013)*Math.max(0,i))),t===c&&i<0){for(let r=0;r<16;r++){const h=r*2.65+1;if(i+h>-.55)break;const w=a.y+(v.bird.value.y-a.y)*h/-i,P=u*(.76+.25*Math.sin(r*1.6+s*5))*(1-_(i+h,-4,0));x.add(a.x,w-.16,i+h,.43+.12*(r%3===0),.6,P)}for(let r=0;r<72;r++){const h=r*2.4+s*(.33+r%5*.11),w=a.r*(1.03+.15*Math.sin(h*6+r+s));x.add(a.x+Math.cos(h)*w,a.y+Math.sin(h)*w,i+Math.sin(h*4+r),.13+.48*(r%6)/5,.4,u)}}}if(k&&s-k.at<1.17){const t=s-k.at,{x:e,y:a,r:i}=I[k.index];for(const m of M){const p=i*m.r+t*(m.v+3.4),r=1-_(t,.08,.48+m.f*.69);r<.01||x.add(e+Math.cos(m.a)*p,a+Math.sin(m.a)*p-2.75*t**2,.4+t*(m.d+7.3),(.16+m.f*.48)*(k.perfect?1.41:1),m.f,r*1.55)}}for(let t=0;t<74;t++){const e=(t/74+s*.67)%1,a=t*7.23+s,i=e*(1.35+z*1.3);x.add(n+Math.cos(a)*i,v.bird.value.y+Math.sin(a)*e*.95-.4-e*.86,v.bird.value.z+1+e*6,.094+.24*e,.7,(1-e)*(.7+z))}x.upload()}}}function Ft(){let d,v,f,l,g=!0,x=0,b=0;const M=s=>220*2**(s/12);function k(){if(!g||!window.AudioContext)return;if(d){d.resume();return}const s=d=new AudioContext;v=s.createGain(),v.gain.value=.44,v.connect(s.destination);const n=s.createDelay();n.delayTime.value=.37;const o=s.createGain();o.gain.value=.29,n.connect(o),o.connect(n),o.connect(v),f=s.createGain(),f.connect(n),f.connect(v);const t=s.createBuffer(1,2*s.sampleRate,s.sampleRate),e=t.getChannelData(0);for(let m=0;m<e.length;m++)e[m]=Math.random()*2-1;const a=s.createBufferSource();a.buffer=t,a.loop=!0,l=s.createBiquadFilter(),l.type="lowpass",l.frequency.value=405;const i=s.createGain();i.gain.value=.147,a.connect(l).connect(i).connect(v),a.start()}function u(s,n,o,t,e="sine",a=.009,i=1){if(!g||!d)return;const m=d.currentTime+o,p=d.createOscillator(),r=d.createGain();p.type=e,p.frequency.setValueAtTime(s,m),p.frequency.exponentialRampToValueAtTime(s*i,m+t),r.gain.setValueAtTime(0,m),r.gain.linearRampToValueAtTime(n,m+a),r.gain.exponentialRampToValueAtTime(1e-4,m+t),p.connect(r).connect(f),p.start(m),p.stop(m+t+.05)}function c(s,n,o=0){const t=M(s);u(t,n,o,2.22,"triangle",.007,.997),u(t*2.003,n*.54,o,.89),u(t*3.013,n*.34,o,.43),u(t*4.008,n*.12,o,1.47)}function z(s){d&&v.gain.setTargetAtTime(g&&s?.44:0,d.currentTime,.045)}return{begin(){k(),z(!0),x=b=0,[-5,2,7,14].forEach((s,n)=>c(s,.137,n*.095))},setActive:z,toggle(s){return g=!g,s&&k(),z(s),g},loop(s,n,o,t){if(!d||!g||(l.frequency.setTargetAtTime(386+Math.abs(o)*560+t*1410+64*Math.sin(s*1.6),d.currentTime,.08),s<b))return;const e=[-12,-17,-21,-19,-12,-17,-21,-14][Math.floor(x/8)%8],a=[0,7,12,14,16,19,14,12,7,9,14,16,19,21,24,19];x%8===0&&(u(M(e),.24,0,5.2,"sine",.18),u(M(e+7),.109,0,5.1,"sine",.49),u(107,.18,0,.78,"sine",.018,.35)),(x%4!==3||s>39)&&c(a[x%16]-(n>.5?12:0),x%4===0?.093:.057),x++,b=s+(s>39?.244:n>.53?.444:.361)},hit(s,n){const o=[7,9,12,14,16,19,21,24][(s-1)%8];c(o,.21),n&&(u(M(o+12),.126,.034,2.3),c(o+7,.09,.093)),u(186,.27,0,.51,"sine",.014,.26)},miss(){u(136,.143,0,.8,"sine",.08,.59)},end(s){(s?[-12,0,7,12,16,19,24,28]:[-17,-5,2,7,9]).forEach((o,t)=>c(o,.177,t*(s?.113:.27)))}}}const St=oe+`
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
}`,Tt=`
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
}`,O=1390154,be=3429225,R=5575713,X=13381145,qe=16205593,T=16756537,E=9916453,Lt=1213317,we=1140082,de=1057588;function _e(d){const v=[],f=[],l=[],g=[],x=new et;function b(o,t,e,a,i,m=0,p=0,r=p,h=0,w=0){const P=v.length/3;v.push(...o,...t,...e,...a),x.setHex(i,tt);for(let C=0;C<4;C++)f.push(x.r,x.g,x.b);l.push(m,p,h,m,p,w,m,r,w,m,r,h),g.push(P,P+1,P+2,P,P+2,P+3)}function M(o,t,e,a=10,i=0){const m=(p,r)=>{const[h,w]=e[p],P=(r+.5)*Math.PI*2/a;return[o+Math.cos(P)*w,h,t+Math.sin(P)*w]};for(let p=0;p<e.length-1;p++)for(let r=0;r<a;r++)b(m(p,r),m(p,r+1),m(p+1,r+1),m(p+1,r),e[p][2],i,p%2,(p+1)%2)}function k(o,t,e,a,i,m,p){const r=o-a/2,h=o+a/2,w=t-i/2,P=t+i/2,C=e-m/2,S=e+m/2;b([r,w,S],[h,w,S],[h,P,S],[r,P,S],p),b([r,w,C],[r,w,S],[r,P,S],[r,P,C],p),b([h,w,S],[h,w,C],[h,P,C],[h,P,S],p),b([r,w,C],[h,w,C],[h,w,S],[r,w,S],p),b([r,P,S],[h,P,S],[h,P,C],[r,P,C],p)}function u(o,t,e,a){const i=(m,p,r)=>[t+m*a,p*a,r];M(o,e,[i(-1.65,.018,R),i(-.98,.088,qe),i(-.78,.08,T),i(-.62,.026,E),i(-.53,.26,T),i(-.44,.3,X),i(.44,.3,E),i(.49,.32,T),i(.56,.01)],8),M(o,e,[i(-.44,.303,16736561),i(-.22,.45,16756275),i(.25,.45,16738597),i(.44,.303)],10,1)}function c(o,t,e,a,i){const m=[[-.5,-.45,E],[-.45,-.42,T],[-.42,.42,X],[.42,.45,T],[.45,.5,E]];for(const[p,r,h]of m){const w=(P,C)=>[o+i*C,t-a*P+Math.abs(C)*P*.61,e];for(let P=0;P<24;P++){const C=P/24,S=(P+1)/24;b(w(C,p),w(C,r),w(S,r),w(S,p),P===20||P===22?T:h,2,C,S,p,r)}}}function z(o,t,e){M(o,0,[[t,.56*e,O],[t+.23*e,.54*e,E],[t+.4*e,.33*e,T],[t+.69*e,.44*e,T],[t+1.09*e,.179*e,E],[t+1.4*e,.25*e,T],[t+2.46*e,.002]],8)}function s(o,t){const e=d?16.7:6.3;M(o,0,[[-1,2.37,de],[.29,2.37,be],[.56,2.09,O],[.62,2.09,de],[.7,1.85,T],[.76,1.85,O],[.86,1.58,be],[1.43,1.35,de],[1.56,1.38,T],[1.65,1.31,O],[1.99,1.07,be],[2.11,1.21,E],[2.21,1.19,T],[2.28,.97,X],[2.55,.92,E],[2.68,.91,X],[e-1.65,.78,E],[e-1.58,.87,T],[e-1.48,.88,R],[e-.8,.83,T],[e-.72,.97,O],[e-.46,1.25,E],[e-.32,1.31,T],[e-.21,1.35,X],[e,1.36,O],[e,.01]],12);for(let a=0;a<8;a++){const i=Math.PI*a/4;M(o+.87*Math.cos(i),.87*Math.sin(i),[[2.66,.026,E],[e-1.65,.022]],4)}if(!d){M(o,0,[[e,.91,16286498],[e+1.23,.84,16761675],[e+2.07,.85]],8,1);for(let a=0;a<8;a++){const i=Math.PI*(a+.5)/4;M(o+Math.cos(i),Math.sin(i),[[e,.099,R],[e+2.15,.087]],6)}M(o,0,[[e+1.94,1.07,E],[e+2.09,1.46,X],[e+2.25,1.48,de],[e+2.41,2.12,T],[e+2.51,2.13,we],[e+2.61,1.62,O],[e+3.24,.5,T],[e+3.32,.53,we],[e+3.39,.02]],8),z(o,e+3.26,.54),M(o,0,[[e+.11,1.08,R],[e+.17,1.08,E],[e+.24,1.06,R],[e+.27,1.06]],8),M(o,0,[[e+1.7,1.05,R],[e+1.77,1.04,E],[e+1.83,1.05]],8),k(o,e-.41,0,5.8,.155,.155,E);for(let a=0;a<6;a++){const i=a*Math.PI/3,m=Math.cos(i),p=Math.sin(i);for(const r of[-1,1]){const h=(w,P)=>[o+m*.84-w*p,e+1.05+P,p*.84+m*w];b(h(-.035,r*.5),h(.032,r*.61),h(.36,0),h(.27,0),R),b(h(.035,r*.5),h(-.032,r*.61),h(-.36,0),h(-.27,0),R)}}c(o+1.97*t,e-.44,0,4.73,.92),M(o-2.59*t,0,[[e-1,.027,R],[e-.38,.035]],4),u(o-2.59*t,e-1.13,0,.94)}}if(d){let o=function(e,a,i,m){for(const p of[-1,1]){const r=(h,w)=>{const P=h/40-1,C=m*.4*Math.pow(Math.abs(P),5),S=m*(.61*(1-w)**2);return[e+P*i*(.936+.064*w),a+S+C*(.91+.31*w),w*m*p]};for(let h=0;h<80;h++){for(let w=0;w<4;w++)b(r(h,w/4),r(h+1,w/4),r(h+1,(w+1)/4),r(h,(w+1)/4),h%2?we:O);for(const w of[0,1]){const P=r(h,w),C=r(h+1,w),S=w===0?.25:-.13;b(P,C,[C[0],C[1]+S,C[2]],[P[0],P[1]+S,P[2]],T)}}}};for(const e of[-1,1]){const a=e*15.6;s(a,e),k(a,17.5,0,2.22,3.01,1.81,X),k(a,17.56,0,8.5,.44,1.62,E),o(a,17.93,5.6,2.3),z(a,19.38,.82),c(a+e*2.42,17.45,0,13.6,2.23),u(a-e*2.59,15.59,0,2.08),u(a+e*3.9,16.27,0,1.38);for(let i=0;i<5;i++)k(e*(14.84-i*.57),14.2+i*.48,0,.58,1.48,1.17,X),k(e*(14.84-i*.57),13.58+i*.48,.69,.81,.11,.21,T)}k(0,16.99,0,31.65,1.04,1.48,R),k(0,16.44,0,31.65,.105,1.58,T),k(0,17.6,0,31.65,.55,1.69,Lt),k(0,18.01,0,33.62,.27,1.83,qe);for(let e=-11;e<=11;e++)k(e*1.13,17.11,.94,.18,.84,.33,E),k(e*1.13,18.2,.92,.26,.63,1.12,X);o(0,18.3,16.1,3.27),z(0,20.31,1.12);const t=(e,a,i)=>[e*Math.cos(a),17.5+e*Math.sin(a),i];for(let e=0;e<48;e++){const a=e*Math.PI/24,i=(e+1)*Math.PI/24;for(const[m,p,r,h]of[[0,1.53,1.98,O],[1.31,1.42,2.01,T],[.8,.9,2.02,E],[0,.64,2.05,T]])b(t(m,a,r),t(m,i,r),t(p,i,r),t(p,a,r),h);e%2===0&&b(t(.74,a-.08,2.04),t(1.21,a,2.04),t(.74,a+.08,2.04),t(.73,a,2.04),T)}for(const e of[-1,1])for(let a=0;a<6;a++){const i=1.19+a*1.32,m=16.66+a*.043;b([e*i,m,1.51],[e*(i+1.02),m+.12,1.51],[e*(i+3.2),17.74,1.51],[e*(i+1.41),17.45,1.51],a%2?T:E)}for(let e=-2;e<=2;e++)M(e*4.5,.17,[[16.19,.029,R],[16.49,.029]],4),u(e*4.5,15.77,.17,1.08)}else s(0,1);const n=new me;return j(n,"position",v,3),j(n,"ink",f,3),j(n,"surface",l,3),n.setIndex(g),n}function Et(d,v){const f=_e(!1),l=_e(!0),g=H(f,v,Tt,St,{side:ve}).material,x=[],b=new ee(12,12).rotateX(-Math.PI/2),M=H(b,v,`
    varying vec2 vUv;
    void main(){
      vec2 p=(vUv-.5)*12.;
      float d=length(p)+.145*noise(p*4.+time);
      float ridge=sin(d*8.-time*3.8+sin(atan(p.x,p.y)*4.));
      float ripple=exp(-12.*abs(d-2.54))+.41*pow(max(ridge,0.),8.)*exp(-.75*(d-2.4));
      float fade=smoothstep(2.3,2.47,d)*(1.-smoothstep(4.,5.2,d));
      gl_FragColor=vec4(.69,.91,.85,fade*ripple*.78);
    }`,void 0,{transparent:!0,blending:he,depthWrite:!1}).material;function k(u,c,z,s=1){const n=new te(u,g);n.position.x=c,n.scale.set(c<0?-s:s,s,s);for(const o of u===f?[0]:[-15.6,15.6]){const t=new te(b,M);t.position.set(o,.042,0),n.add(t)}x.push({m:n,z}),d.add(n)}for(const u of[-1,1])for(const c of[1,3,6,8,13])k(f,(18.5+c%3*3)*u,I[c].z+6,.88+c%3*.19);for(const u of[16,19,22,23])k(l,0,I[u].z+14,u===23?1.24:1);return()=>{for(const{m:u,z:c}of x)u.position.z=v.travel.value-c,u.visible=u.position.z>-224&&u.position.z<52}}const It=oe+`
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
}`,qt=`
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
}`;function _t(d,v){const f=ue(954),l=[];for(let k=0;k<1050;k++){const u=k%2?1:-1,c=f(),z=c*c*45,s=(z<14?13:1)+Math.pow(f(),1.46)*58;l.push(u*s,z,-(395+f()*557),.38+Math.pow(f(),2)*1.14)}const g=new Ue(new Float32Array(l),4);function x(k,u){const c=new Ve().copy(k);c.setAttribute("seat",g),c.instanceCount=g.count;const z=new te(c,new le({vertexShader:It,fragmentShader:qt,defines:u?{PAPER:1}:{},uniforms:v,transparent:!0,blending:u?at:he,depthWrite:u}));return z.frustumCulled=!1,z.renderOrder=u?-2:-1,d.add(z),z}const b=x(new ot(.56,.38,1.42,8,1,!0),!0),M=x(new ee(6,6),!1);return()=>{b.visible=M.visible=v.travel.value>180&&v.travel.value<975}}const je=`
varying vec2 coord;
void main(){
  coord=uv;
  gl_Position=vec4(position.xy,0.,1.);
}`,jt=`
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
}`,Wt=`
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
}`;function Rt(d,v){const f=new ze(4,4,{samples:2}),l=new ze(4,4,{depthBuffer:!1}),g=l.clone(),x=new ee(2,2),b=new st(-1,1,1,-1,0,1),M=new Be,k=F(f.texture),u=F(1),c=H(x,{...v,source:k,cutoff:u,stepUV:F(M)},jt,je,{depthTest:!1,depthWrite:!1}),z=H(x,{...v,sceneImage:F(f.texture),soft:F(g.texture)},Wt,je,{depthTest:!1,depthWrite:!1});return{frame:f,resize(s,n){f.setSize(s,n),l.setSize(Math.ceil(s/4),Math.ceil(n/4)),g.setSize(l.width,l.height)},show(){M.set(1.6/l.width,0),u.value=1,k.value=f.texture,d.setRenderTarget(l),d.render(c,b),M.set(0,1.6/l.height),u.value=0,k.value=l.texture,d.setRenderTarget(g),d.render(c,b),d.setRenderTarget(null),d.render(z,b)}}}const Dt=oe+`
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
}`;function Ut(d,v){const f=new Ve,l=[],g=(c,z,s)=>l.push(...c,...z,...s);for(const c of[-1,1]){const z=[0,.015,-.2],s=[c*.44,0,-.26],n=[c*.41,0,.16],o=[0,-.071,.24],t=[c,.099,.24];g(z,s,n),g(z,n,o),g(s,n,t),g(n,[c*.53,.02,-.16],[c*.88,.08,.35]),g([0,.015,-.52],[c*.132,-.03,.01],o),g([0,-.019,.08],[c*.123,-.097,.5],[0,-.034,.41])}j(f,"position",l,3);const x=ue(108),b=[];f.instanceCount=I.length+24;for(let c=0;c<f.instanceCount;c++)b.push(x(),x(),x(),c);f.setAttribute("seed",new Ue(new Float32Array(b),4));const M=F(0),k=F(0),u=new te(f,new le({uniforms:{...v,soar:M,lights:k,count:F(I.length)},vertexShader:Dt,fragmentShader:"varying vec3 tint;void main(){gl_FragColor=vec4(tint,1.);}",side:ve}));return u.frustumCulled=!1,d.add(u),(c,z)=>{M.value=Math.max(0,c-Z),k.value=z}}const A=d=>document.getElementById(d),Y=A("world"),Me=(d,v)=>String(d).padStart(v,"0"),We="sunwake.best",U=Ft();async function Vt(){const d=new Ze({canvas:Y,alpha:!1,powerPreference:"high-performance"}),v=new nt,f=new De(52,1,.18,810);f.rotation.order="YXZ";const l={time:F(0),travel:F(0),night:F(0),rising:F(0),flash:F(0),skyWidth:F(2),sunHeight:F(.207),viewport:F(new Be),bird:F(new ne(0,7.19,0))},g=new it,[x,b]=await Promise.all([g.loadAsync(rt),g.loadAsync(ct)]),M=ht(v,l,x,b),k=yt(v,l),u=At(v,l),c=Et(v,l),z=_t(v,l),s=Ut(v,l),n=Rt(d,l),o=l.bird.value;let t="title",e=0,a=0,i=0,m=0,p=0,r=0,h=0,w=0,P=0,C=0,S=0,K=0,fe=0,W=null,V=0,ae=0,ie;const $=new Set,ke=()=>pe((1.36-f.aspect)*1.15);function Pe(){const y=innerWidth,L=innerHeight,D=Math.min(devicePixelRatio,2,Math.sqrt(32e5/(y*L)));d.setSize(Math.round(y*D),Math.round(L*D),!1),d.getDrawingBufferSize(l.viewport.value),M.resize(Y.width,Y.height),n.resize(Y.width,Y.height),f.aspect=y/L,f.updateProjectionMatrix(),l.skyWidth.value=Math.max(1.25,f.aspect*1.15),(t==="paused"||t==="result")&&Fe(0)}addEventListener("resize",Pe);function re(y){t=y,document.body.dataset.state=y,A("panel").hidden=y!=="paused"&&y!=="result",A("pause").hidden=y!=="flight",$.clear(),W=null,document.activeElement instanceof HTMLButtonElement&&document.activeElement.blur()}function Ce(y){e=a=i=m=p=r=h=w=P=C=S=K=fe=0,l.flash.value=0,o.set(0,7.19,0),u.reset(),A("caught").textContent="00",A("score").textContent="000000",A("chapter").textContent=Ie[0],A("distance").style.width="0%",A("lesson").style.opacity="1",ie?.cancel(),re(y),y==="flight"?U.begin():U.setActive(!1)}function ce(){t==="flight"&&(re("paused"),U.setActive(!1),A("caption").textContent="SUNWAKE",A("result").textContent="歇羽",A("summary").innerHTML="左右移动，穿过日环<br>已点亮 "+C+" 道，目标 "+se+" 道",A("again").textContent="继续",ie?.pause())}function ge(){t==="paused"?(re("flight"),U.setActive(!0),ie?.play()):(t==="title"||t==="result")&&Ce("flight")}function Xe(){const y=C>=se;let L=K;try{L=Math.max(K,Number(localStorage.getItem(We))||0),localStorage.setItem(We,L)}catch{}A("caption").textContent=y?"DAYBREAK":"TWILIGHT",A("result").textContent=C===I.length?"万羽朝阳":y?"旭日重光":"长夜未尽",A("summary").innerHTML="<strong>"+Me(K,6)+"</strong>日环 "+C+" / "+I.length+"　圆心 "+S+"<br>最长连击 "+P+"　最佳分数 "+L+(y?"":"<br>距离唤醒太阳还差 "+(se-C)+" 道日环"),A("again").textContent="再飞一次",re("result"),U.setActive(!1)}A("launch").onclick=A("again").onclick=ge,A("pause").onclick=ce,A("home").onclick=()=>Ce("title"),A("sound").onclick=()=>{const y=U.toggle(t==="flight");A("sound").setAttribute("aria-pressed",String(y)),A("sound").setAttribute("aria-label",y?"关闭声音":"开启声音")},A("fullscreen").hidden=!document.fullscreenEnabled,A("fullscreen").onclick=async()=>{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen().catch(()=>{})},document.addEventListener("fullscreenchange",()=>{A("fullscreen").setAttribute("aria-label",document.fullscreenElement?"退出全屏":"全屏")}),addEventListener("keydown",y=>{if(!(y.altKey||y.ctrlKey||y.metaKey)){if(y.code==="Space"||y.code==="Enter"){if(document.activeElement instanceof HTMLButtonElement)return;y.preventDefault(),y.repeat||(t==="flight"?ce():ge())}y.code==="Escape"&&!y.repeat&&(t==="paused"?ge():ce()),y.code==="KeyM"&&!y.repeat&&A("sound").click(),y.code==="KeyF"&&!y.repeat&&A("fullscreen").click(),t==="flight"&&$.add(y.code)}}),addEventListener("keyup",y=>$.delete(y.code)),addEventListener("blur",ce),document.addEventListener("visibilitychange",()=>{document.hidden&&ce()}),Y.addEventListener("pointerdown",y=>{t!=="flight"||!y.isPrimary||(W=y.pointerId,V=y.clientX,ae=i,Y.setPointerCapture(W),y.pointerType==="mouse"&&Ae(y))});function Ae(y){t!=="flight"||!y.isPrimary||(y.pointerType==="mouse"?i=G((y.clientX/innerWidth-.5)*N*2.3,-N,N):W===y.pointerId&&(i=G(ae+(y.clientX-V)*N*2.85/innerWidth,-N,N)))}Y.addEventListener("pointermove",Ae),Y.addEventListener("lostpointercapture",()=>{W=null});function Ye(){const{hit:y,perfect:L,points:D}=Mt(I[a],o.x,w),q=A("praise");y?(w++,C++,L&&S++,P=Math.max(P,w),K+=D,A("caught").textContent=Me(C,2),A("score").textContent=Me(K,6),l.flash.value=L?1:.63,u.pass(a,L),q.innerHTML=(L?"正中":"入环")+"<small>"+(w>1?"× "+w+"　":"")+"+"+D+"</small>",U.hit(w,L)):(w=0,q.textContent="错过",U.miss()),ie?.cancel(),ie=q.animate([{opacity:0,transform:"translateY(14px) scale(.78)"},{opacity:1,transform:"translateY(0) scale(1)",offset:.12},{opacity:1,transform:"translateY(-6px)",offset:.6},{opacity:0,transform:"translateY(-26px)"}],{duration:1150,easing:"ease-out",fill:"forwards"}),a++,(a===8||a===16)&&(A("chapter").textContent=Ie[++fe]),a===I.length&&(re("soar"),U.end(C>=se))}function Ge(y){e+=y;const L=$.has("KeyD")||$.has("ArrowRight"),D=$.has("KeyA")||$.has("ArrowLeft");a===I.length?i=0:i=G(i+(Number(L)-Number(D))*y*16,-N,N);const q=o.x,B=o.y;m=J(m,i,14.8,y),o.x=J(q,m,14.8,y),p=J(p,G((o.x-q)/(y*18),-1,1),7.25,y),a<I.length&&e>=I[a].t&&Ye(),o.y=wt(e,a)+_(e,Z,Z+3.9)**2*(17.8+6*ke()),r=J(r,G((o.y-B)/(y*6),-1,1),6.7,y),h=J(h,pe(w/6),4.2,y),l.flash.value=J(l.flash.value,0,4.6,y),t==="flight"&&(U.loop(e,l.night.value,p,l.flash.value),A("distance").style.width=100*pe(e/Z)+"%",A("praise").classList.toggle("light",l.night.value>.42),A("lesson").style.opacity=String(1-_(e,3.1,4.4))),e>Z+4.8&&Xe()}function Fe(y){const L=l.time.value,D=ke(),q=_(e,0,1.55),B=_(e,Z,Z+3.9),Te=C>=se,He=_(e,16.5,26.4)*(1-_(e,36,46.3));l.travel.value=Oe(e),l.night.value=He+(Te?0:B*.87),l.rising.value=(Te?B:0)+.2*pe(C/se),l.sunHeight.value=.207-.022*q+.025*Math.sin(e*.136)+.03*B;const Ke=Q(1.24,4.05,q),Le=Q(Math.max(11.55,10.6/f.aspect),Math.max(16.6,13.5/f.aspect),q),Ne=o.x*Q(.016,.007,D)-p*.016,Ee=B*B;o.z=-Ee*39,f.position.set(o.x-.52*p+.154*Math.sin(L*.41)*(1-q),o.y+Ke*Le/Q(11.55,16.6,q)-Ee*(17.8+6*D),Le),f.rotation.set(-.033-.048*q+.058*B,Ne+.0018*Math.sin(L*.19),p*.049),f.fov=52+1.8*q+l.flash.value*3.7-4*B,f.updateProjectionMatrix(),k(y,q,p,r,h,f),u.draw(q,a,h),c(),z(),s(e,C),M.draw(d,f,n.frame),n.show()}Pe();let xe=performance.now();function Se(y){const L=G((y-xe)*.001,0,.083);xe=y,t!=="paused"&&t!=="result"&&(l.time.value+=L,L>0&&t!=="title"&&Ge(L),Fe(L)),requestAnimationFrame(Se)}await A("title").querySelector("img").decode(),Se(xe),requestAnimationFrame(()=>{const y=A("splash");y.classList.add("hide"),y.addEventListener("transitionend",()=>y.remove(),{once:!0})})}Vt().catch(d=>{console.error(d),A("splash").querySelector("span").textContent="载入失败，请确认已开启硬件加速并刷新"});
