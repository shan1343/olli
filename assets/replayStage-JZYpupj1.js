var rt=Object.defineProperty;var ut=(w,o,t)=>o in w?rt(w,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):w[o]=t;var T=(w,o,t)=>ut(w,typeof o!="symbol"?o+"":o,t);import{cH as b,ci as _,cn as V,co as $}from"./crsHistory-DzhJV7JR.js";import{j as U}from"./gwanakScene-RIS0LuFa.js";import"./index-BsyViDi3.js";import"./react-BR83dhEY.js";import"./KakaoNotice-B1sgl9GE.js";const q=30,k=1024,B=1536,N=b.right-b.left,z=b.top-b.bottom,C=`
uniform vec2 uView, uOffset, uAt; uniform float uZoom, uEye, uLevel, uRelief; uniform vec4 uTurn; uniform float uTilt;
vec4 place(vec3 p){
  vec2 d=p.xy-uAt; float up=p.z-uLevel;
  float across=d.x*uTurn.x-d.y*uTurn.y, away=d.x*uTurn.y+d.y*uTurn.x;
  float w=1.+(away*uTurn.w-up*uTurn.z)*uTilt/uEye;
  float n=max(4.,uEye*.04), f=uEye+4200.;
  return vec4(2.*(uOffset.x*w+across*uZoom)/uView.x, 2.*(-uOffset.y*w+(away*uTurn.z+up*uTurn.w)*uZoom)/uView.y,
    w*(f+n)/(f-n)-2.*f*n/((f-n)*uEye), w);
}`,Y=`
uniform vec3 uSun, uWarm, uShade, uGround, uFar, uDimmed, uAccent, uLateColour, uRideColour; uniform float uLit, uDim, uDay, uTexel;
uniform mat4 uShadowM; uniform highp sampler2DShadow uShadow; uniform sampler2D uWay, uRide; uniform vec4 uHere, uGoalAt; uniform vec2 uFog;
const vec2 mapAt=vec2(${b.left}.,${b.bottom}.), mapSpan=vec2(${N}.,${z}.);
// Nine hardware-filtered taps under a tent. No noise, so a still picture stays still.
float sunlit(vec3 p, vec3 n){
  vec3 q=(uShadowM*vec4(p+n*uTexel*1.6,1.)).xyz;
  vec2 e=abs(q.xy-.5)*2.; float edge=smoothstep(.82,1.,max(e.x,e.y));
  if(edge>=1.||q.z>1.) return 1.;
  vec2 s=1.35/vec2(textureSize(uShadow,0)); float sum=0.;
  for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++) sum+=texture(uShadow,vec3(q.xy+vec2(x,y)*s,q.z-.0005))*float((2-abs(x))*(2-abs(y)));
  return mix(sum/16.,1.,edge);
}
float beyond(vec2 p){ return smoothstep(.78,1.05,length((p-vec2(10.,-60.))/vec2(790.,1330.))); }
vec3 air(vec3 c, vec2 p, float d, float keep){
  vec2 a=(p-uHere.xy)/uHere.z, b=(p-uGoalAt.xy)/uGoalAt.z;
  float spot=max(exp(-dot(a,a)),exp(-dot(b,b))*uGoalAt.w);
  float grey=dot(c,vec3(.3,.55,.15));
  c=mix(c,mix(uDimmed*(.42+.95*grey),c,.05),uDim*(1.-.92*spot)*(1.-keep));
  vec3 far=mix(uFar,uDimmed*(uDay>.5?1.22:.5),uDim);
  return mix(c,far,max(smoothstep(uFog.x,uFog.y,d)*.92,beyond(p)*(1.-uLit))*(1.-keep*.75));
}
`,ct=`#version 300 es
layout(location=0) in vec3 aP; layout(location=1) in vec2 aSlope; ${C}
out vec3 vP; out vec2 vSlope; out float vH, vD;
void main(){ vP=vec3(aP.xy,aP.z*uRelief); vSlope=aSlope*uRelief; vH=aP.z; gl_Position=place(vP); vD=gl_Position.w*uEye; }`,lt=`#version 300 es
precision highp float; in vec3 vP; in vec2 vSlope; in float vH, vD; out vec4 o; uniform float uZoom; ${Y}
uniform sampler2D uPlan; uniform vec3 uLine; uniform float uRipple, uDone; uniform vec3 uFloor;
float ring(float every, float px){ float v=vH/every, f=fwidth(v); return (1.-smoothstep(px*.5,px*.5+1.,abs(fract(v-.5)-.5)/max(f,1e-5)))*(1.-smoothstep(.10,.34,f)); }
void main(){
  vec2 uv=(vP.xy-mapAt)/mapSpan; vec3 n=normalize(vec3(-vSlope,1.));
  vec2 off=max(-uv,uv-1.); vec4 plan=texture(uPlan,uv)*(1.-smoothstep(0.,.004,max(off.x,off.y)));
  plan.b=max(plan.b,smoothstep(.70,1.02,length((vP.xy-vec2(10.,-60.))/vec2(790.,1330.)))*.75);
  float sun=mix(1.,sunlit(vP,n),uLit);
  float slope=clamp(dot(n,uSun)/max(uSun.z,.2),0.,1.6);
  vec3 c=uGround;
  c=mix(c,uDay>.5?vec3(.865,.895,.94):c*2.2,plan.g*.9*uLit);            // mapped footpaths
  c=mix(c,c*uFloor,plan.b*uLit);                                       // the floor of the groves
  c*=mix(1.,.80+.20*slope,uLit);
  c*=mix(1.,1.-.34*plan.r,uLit);                                         // buildings sit on the ground
  c*=mix(uShade,mix(vec3(1.),uWarm,uLit),sun);
  float here=1.-uLit*smoothstep(0.,.02,max(off.x,off.y)); c=mix(c,uLine,ring(10.,.7)*(uDay>.5?.20:.30)*here); c=mix(c,uLine,ring(50.,1.1)*(uDay>.5?.32:.55)*here);
  // The way: a sharp core cut from the distance, and light that falls off around it.
  vec4 m=texture(uWay,uv)*step(max(off.x,off.y),0.); float ride=texture(uRide,uv).r;
  float w=max(2.9,2.4/uZoom), aa=max(.35,.75/uZoom);
  vec4 d=(1.-m)*${q}.; vec4 core=(1.-smoothstep(w-aa,w+aa,d))*step(.004,m);
  vec3 blue=mix(uAccent,vec3(.16,.42,1.),uDay*.55), ink=uDay>.5?vec3(1.):vec3(.05,.08,.14);
  vec4 rims=(1.-smoothstep(w*1.45-aa,w*1.45+aa,d))*step(.004,m);
  vec3 on=mix(blue,uRideColour,step(max(m.r,m.g)*.94,ride)*step(.01,ride));
  vec3 done=mix(mix(ink,on,.34),on,uDone), later=mix(ink,on,.22);
  // Ahead is strong, behind is pale, the next trips are only hinted at.
  c=mix(c,on,max(pow(m.g,3.2),pow(m.r,3.2)*uDone)*.22*uLit); c=mix(c,uLateColour,pow(m.b,3.)*.40);
  c=mix(c,ink,max(max(rims.r,rims.g),max(rims.b,rims.a*.6))*.9);
  c=mix(c,later,core.a); c=mix(c,done,core.r); c=mix(c,on,core.g); c=mix(c,uLateColour,core.b);
  float keep=max(max(core.g,max(core.r,core.b))*.8,pow(m.b,3.)*.4);
  // The student has arrived: one ring runs out from the building and is gone.
  float far=distance(vP.xy,uGoalAt.xy)-14.-uRipple*42., ringW=max(2.2,2.6/uZoom);
  c=mix(c,uAccent,exp(-far*far/(ringW*ringW))*uRipple*(1.-uRipple)*(1.-uRipple)*2.6*uGoalAt.w);
  o=vec4(air(c,vP.xy,vD,keep),1.);
}`,ht=`#version 300 es
layout(location=0) in vec3 aP; layout(location=1) in vec4 aN; layout(location=2) in vec4 aFace; ${C}
out vec3 vP, vN; out vec4 vFace; out float vKind, vD;
void main(){ vP=vec3(aP.xy,aP.z*uRelief+aN.w); vN=aN.xyz; vFace=aFace; vKind=aFace.w; gl_Position=place(vP); vD=gl_Position.w*uEye; }`,ft=`#version 300 es
precision highp float; in vec3 vP, vN; in vec4 vFace; in float vKind, vD; out vec4 o; ${Y}
uniform vec3 uPlain, uCampus, uUsed; uniform float uGoal, uBegun, uVeil, uGlow, uUp, uDusk;
void main(){
  vec3 n=normalize(vN); bool roof=n.z>.5;
  float used=step(1.5,vKind), goal=used*(1.-step(.5,abs(vKind-uGoal)));
  vec3 base=vKind<.5?uPlain:vKind<1.5?uCampus:mix(uUsed,uLateColour,goal*uBegun);
  float ndl=dot(n,uSun), sun=mix(1.,sunlit(vP,n)*smoothstep(-.02,.10,ndl),uLit);
  vec3 c=base;
  if(uDay>.5) c=mix(c,vec3(1.),(used>.5?(roof?.10:.06):(roof?.42:.30))*uLit);
  if(roof) c*=mix(uShade,mix(vec3(1.),uWarm,uLit),sun)*1.03;
  else {
    // Flat map values first, so the change of renderer is a change of light and nothing else.
    float flatSide=used>.5?.86:(uDay>.5?.70:.62);
    vec3 lit=mix(uShade*(used>.5?1.02:.90),uWarm*(.80+.30*max(ndl,0.)),sun);
    c*=mix(vec3(flatSide),lit,uLit);
    c*=mix(1.,.78+.22*smoothstep(-2.,11.,vFace.y),uLit);
    float f=fwidth(vFace.y)*.5, row=fract(vFace.y/3.7), band=smoothstep(.34-f,.34+f,row)*(1.-smoothstep(.72-f,.72+f,row))*step(1.,vFace.y)*step(vFace.y,vFace.z-1.5);
    float bay=fract(vFace.x/4.2), fb=fwidth(vFace.x)*.35; band*=smoothstep(.10-fb,.10+fb,bay)*(1.-smoothstep(.90-fb,.90+fb,bay));
    float near=1.-smoothstep(.35,1.1,max(f,fb)*2.);
    c=mix(c,uDay>.5?c*.72+vec3(.0,.015,.05):c*1.5+vec3(.03,.05,.10),band*near*uLit*.75);
    c=mix(c,mix(c,vec3(uDay>.5?1.:.55),.45),smoothstep(vFace.z-.9,vFace.z-.5,vFace.y)*uLit);
    // Lamps. After sunset some windows anywhere, and all of them where the student is.
    float cell=fract(sin(dot(floor(vec2(vFace.x/4.2,vFace.y/3.7))+vKind*7.,vec2(12.9898,78.233)))*43758.5453);
    float level=vFace.y/vFace.z, inside=step(abs(vKind-uGlow),.5), up=inside*(1.-smoothstep(uUp*1.12-.10,uUp*1.12,level));
    float lamp=max(up*step(.16,cell)*mix(.80,1.,uDusk),step(1.-.42*uDusk,cell)*uDusk*.85);
    c=mix(c,vec3(1.,.85,.52),band*mix(.45,1.,near)*lamp*uLit);
    float front=(level-uUp*1.12)*9.; c=mix(c,vec3(.80,.89,1.),exp(-front*front)*inside*step(.001,uUp)*(1.-uUp)*uLit);
  }
  if(roof) c=mix(c,vec3(.72,.82,1.),step(abs(vKind-uGlow),.5)*smoothstep(.8,1.,uUp)*.22*uLit);
  // Light of the way on the walls beside it.
  vec4 m=texture(uWay,(vP.xy+n.xy*7.-mapAt)/mapSpan); float low=roof?.12:exp(-max(vFace.y,0.)/11.);
  c=mix(c,uAccent,m.r*m.r*low*.55*uLit); c=mix(c,uLateColour,m.b*m.b*low*.70*uLit);
  o=vec4(air(c,vP.xy,vD,used*(goal>.5?1.:.35)),1.)*uVeil;
}`,Z=`layout(location=0) in vec4 aP; layout(location=1) in vec3 aAt; layout(location=2) in vec3 aLook;
uniform sampler2D uWay; uniform vec4 uHere; uniform vec2 uBack; uniform float uGrown;
float size(){
  vec2 q=aAt.xy-uHere.xy; float along=dot(q,uBack), side=abs(q.x*uBack.y-q.y*uBack.x);
  // Room for the way, and a clear line from the camera to the student.
  float view=smoothstep(12.,24.,side)+(1.-smoothstep(-14.,-4.,along))+smoothstep(90.,150.,along);
  vec4 m=textureLod(uWay,(aAt.xy-vec2(${b.left}.,${b.bottom}.))/vec2(${N}.,${z}.),0.);
  return aLook.x*uGrown*mix(1.,min(1.,view),uHere.w)*(1.-smoothstep(.50,.72,max(max(m.r,m.a),max(m.g,m.b))));
}
vec3 bend(vec3 v){ float s=sin(aLook.y), c=cos(aLook.y); return vec3(v.x*c-v.y*s,v.x*s+v.y*c,v.z); }`,mt=`#version 300 es
${C} ${Z} uniform vec3 uLeaf[4]; out vec3 vP, vN, vC; out float vD, vUp;
void main(){ float k=size(); vec3 p=bend(aP.xyz); vP=vec3(aAt.xy,aAt.z*uRelief)+p*k; vUp=aP.z;
  vN=vec3(p.xy,(aP.z-.95)*.9); vC=aP.w>.5?vec3(.62,.60,.62):uLeaf[int(aLook.z)]*(.93+.14*fract(aLook.y*7.3)); gl_Position=place(vP); vD=gl_Position.w*uEye;
  // From far away single bright trees would flicker: they melt into the green.
  if(aP.w<.5) vC=mix(vC,uLeaf[1]*1.02,smoothstep(350.,1300.,vD)*.8); }`,vt=`#version 300 es
${Z} uniform mat4 uSunM; uniform float uRelief;
void main(){ gl_Position=uSunM*vec4(vec3(aAt.xy,aAt.z*uRelief)+bend(aP.xyz)*size(),1.); }`,dt=`#version 300 es
precision highp float; in vec3 vP, vN, vC; in float vD, vUp; out vec4 o; ${Y}
void main(){ vec3 n=normalize(vN); float l=smoothstep(-.45,.75,dot(n,uSun));
  float sun=l*sunlit(vP,n);
  vec3 c=vC*mix(uShade*1.06,uWarm*1.06,sun)*mix(.86,1.05,smoothstep(.2,1.5,vUp));
  o=vec4(air(c,vP.xy,vD,0.),1.); }`,pt=`#version 300 es
layout(location=0) in vec3 aP; ${C} uniform vec4 uMark, uDir; uniform float uSize;
void main(){ vec2 f=uDir.xy, r=vec2(f.y,-f.x), d=(f*aP.x+r*aP.y)*uSize;
  gl_Position=place(vec3(uMark.xy+d,uMark.z*uRelief+uDir.z*aP.x*uSize+1.1+aP.z)); }`,xt=`#version 300 es
precision highp float; out vec4 o; uniform vec4 uInk; void main(){ o=vec4(uInk.rgb,1.)*uInk.a; }`,j=`#version 300 es
out vec2 vP; void main(){ vP=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.); gl_Position=vec4(vP,0.,1.); }`,Q=`float hash(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
float soft(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y); }
float cloud(vec2 p){ float v=0., a=.5; for(int i=0;i<5;i++){ v+=a*soft(p); p=mat2(1.6,1.2,-1.2,1.6)*p; a*=.5; } return v; }`,yt=`#version 300 es
precision highp float; in vec2 vP; out vec4 o; uniform vec3 uFar, uTop, uGlowColour, uFlat; uniform float uHorizon, uLit, uDim, uAspect, uTurned, uDay; uniform vec4 uSunAt; ${Q}
void main(){ float up=vP.y-uHorizon; vec3 c=mix(uFar,uTop,smoothstep(0.,max(.35,1.-uHorizon),up));
  // Thin clouds that lie flat toward the horizon and turn with the camera.
  float h=max(up,.02); vec2 q=vec2((vP.x*uAspect*.5+uTurned)*1.6/(.35+h),1.9/(.12+h)); float puff=smoothstep(.50,.80,cloud(q))*smoothstep(.02,.20,up)*(1.-smoothstep(.9,1.6,up));
  c=mix(c,mix(vec3(1.),uGlowColour,uSunAt.z*.7),puff*.62*uDay*uLit);
  vec2 d=(vP-uSunAt.xy)*vec2(uAspect,1.); float r=length(d);
  float band=exp(-abs(vP.y-uHorizon)*5.5)*exp(-d.x*d.x*.35);
  c=mix(c,uGlowColour,clamp(exp(-r*2.1)*.95+band*.55,0.,1.)*uSunAt.z);
  c=mix(c,vec3(1.,.985,.90),(1.-smoothstep(.030,.042,r))*uSunAt.w);
  o=vec4(mix(c,uFlat,uDim)+(hash(gl_FragCoord.xy)-.5)/255.,1.); }`,gt=`#version 300 es
precision highp float; in vec2 vP; out vec4 o; uniform float uPass, uAspect, uNight; uniform vec3 uFar; ${Q}
void main(){ // It enters at the upper right, fills the picture and is left behind at the lower left.
  vec2 p=vec2(vP.x*uAspect,vP.y); float along=dot(p,normalize(vec2(1.,.75)))/1.7;
  float n=cloud(p*(1.5-.7*uPass)+vec2(uPass*2.4,uPass*1.7));
  float a=smoothstep(.0,.55,n-.42+(uPass*4.6-1.6)+along*.62)*smoothstep(.0,.55,n-.42+(1.-uPass)*4.6-1.6-along*.62);
  vec3 c=mix(vec3(.86,.905,.965),vec3(1.),smoothstep(.3,.75,n))*mix(vec3(1.),vec3(.50,.64,1.),step(.5,uNight)); o=vec4(mix(c,uFar,uNight),1.)*a; }`,H=`#version 300 es
precision mediump float; void main(){}`,wt=`#version 300 es
layout(location=0) in vec3 aP; layout(location=1) in vec4 aN; uniform mat4 uSunM; uniform float uRelief;
void main(){ gl_Position=uSunM*vec4(aP.xy,aP.z*uRelief+aN.w,1.); }`,J=`layout(location=0) in vec4 aP; uniform vec4 uA, uB;
vec3 skin(){ return mix(uA.xyz,uB.xyz,aP.w)+aP.xyz*mix(uA.w,uB.w,aP.w); }`,bt=`#version 300 es
${C} ${J} out vec3 vN;
void main(){ vN=aP.xyz; gl_Position=place(skin()); }`,Et=`#version 300 es
${J} uniform mat4 uSunM; void main(){ gl_Position=uSunM*vec4(skin(),1.); }`,At=`#version 300 es
precision highp float; in vec3 vN; out vec4 o; uniform vec3 uTint, uSun, uWarm, uShade; uniform float uGhost;
void main(){ vec3 n=normalize(vN); float l=smoothstep(-.35,.85,dot(n,uSun)), sky=.5+.5*n.z;
  vec3 c=uTint*mix(uShade*.78,uWarm*1.12,l)+uTint*sky*.10+vec3(.10)*pow(1.-abs(n.z),3.)*l;
  o=uGhost>0.?vec4(uTint,1.)*uGhost:vec4(c,1.); }`,tt=`layout(location=0) in vec3 aP; layout(location=1) in vec3 aN; uniform vec4 uStand; uniform float uSize;
vec3 turn(vec3 v){ float s=sin(uStand.w), c=cos(uStand.w); return vec3(s*v.x+c*v.y,c*v.x-s*v.y,v.z); }
vec3 skin(){ return uStand.xyz+turn(aP)*uSize; }`,Tt=`#version 300 es
${C} ${tt} out vec3 vN, vP, vL;
void main(){ vN=turn(aN); vL=aN; vP=aP; gl_Position=place(skin()); }`,Mt=`#version 300 es
${tt} uniform mat4 uSunM; void main(){ gl_Position=uSunM*vec4(skin(),1.); }`,Pt=`#version 300 es
precision highp float; in vec3 vN, vP, vL; out vec4 o; uniform vec3 uRideColour, uSun, uWarm, uShade; uniform float uGhost, uDay;
void main(){
  if(uGhost>0.){ o=vec4(uRideColour,1.)*uGhost; return; }
  vec3 n=normalize(vN), w=fwidth(vP)+1e-4;
  float end=step(.7,abs(vL.x)), side=step(.7,abs(vL.y)), low=mix(.50,.44,end*step(0.,vP.x));
  float band=smoothstep(low-w.z,low+w.z,vP.z)*(1.-smoothstep(.80-w.z,.80+w.z,vP.z));
  float post=smoothstep(.030-w.x,.030+w.x,abs(fract(vP.x/.37+.5)-.5)*.37)*(1.-smoothstep(1.06-w.x,1.06+w.x,abs(vP.x)));
  float pane=band*(side*post+end*(1.-smoothstep(.31-w.y,.31+w.y,abs(vP.y))));
  vec3 pale=mix(vec3(.86,.90,1.),vec3(.97,.98,1.),uDay), glass=mix(vec3(.98,.90,.66),vec3(.13,.20,.40),uDay);
  vec3 paint=mix(uRideColour,pale,smoothstep(.40-w.z,.40+w.z,vP.z));
  float l=smoothstep(-.35,.85,dot(n,uSun)), sky=.5+.5*n.z;
  vec3 c=paint*mix(uShade*.82,uWarm*1.06,l)+paint*sky*.08;
  o=vec4(mix(c,glass*mix(1.,.8+.4*l,uDay)+uDay*.10*sky,pane),1.);
}`,Ft=`#version 300 es
layout(location=0) in vec4 aSeg; layout(location=1) in vec4 aAt; layout(location=2) in vec2 aCorner;
flat out vec4 vSeg; flat out vec4 vAt; out vec2 vP;
const vec2 mapAt=vec2(${b.left}.,${b.bottom}.), mapSpan=vec2(${N}.,${z}.);
void main(){ vec2 a=aSeg.xy, b=aSeg.zw, d=b-a; float l=length(d); d=l>0.?d/l:vec2(1,0);
  vP=mix(a,b,aCorner.x*.5+.5)+(d*aCorner.x+vec2(-d.y,d.x)*aCorner.y)*${q}.;
  vSeg=aSeg; vAt=aAt; gl_Position=vec4((vP-mapAt)/mapSpan*2.-1.,0.,1.); }`,Rt=`#version 300 es
precision highp float; flat in vec4 vSeg; flat in vec4 vAt; in vec2 vP; layout(location=0) out vec4 o; layout(location=1) out vec4 oRide;
uniform float uNow, uGap, uLater;
// Closeness to the part of this piece walked between two times.
float near(float from, float to){
  float span=max(vAt.y-vAt.x,1e-4), a=clamp((from-vAt.x)/span,0.,1.), b=clamp((to-vAt.x)/span,0.,1.);
  if(to<=vAt.x||from>=vAt.y||b<=a) return 0.;
  vec2 d=vSeg.zw-vSeg.xy; float t=clamp(dot(vP-vSeg.xy,d)/max(dot(d,d),1e-4),a,b);
  return max(0.,1.-distance(vP,vSeg.xy+d*t)/${q}.);
}
void main(){ float r=near(0.,min(uNow,uGap)), g=near(uNow,1e4); o=uLater>.5?vec4(0.,0.,0.,g):vec4(r,g,near(uGap,uNow),0.); oRide=vec4(vAt.z*max(r,g),0.,0.,1.); }`,Dt=`#version 300 es
layout(location=0) in vec4 aP; layout(location=1) in float aTop; ${C} uniform float uGap, uTall, uNow, uShown;
out float vAt, vUp, vD; out vec2 vXY;
void main(){ float late=max(0.,aP.w-uGap); vAt=aP.w; vUp=aTop*late*uTall; vXY=aP.xy;
  gl_Position=place(vec3(aP.xy,aP.z*uRelief+vUp+.4)); vD=gl_Position.w*uEye; }`,St=`#version 300 es
precision highp float; in float vAt, vUp, vD; in vec2 vXY; out vec4 o; uniform float uGap, uTall, uNow, uShown, uDim; uniform vec3 uLateColour, uHot;
void main(){
  float late=vAt-uGap; if(late<0.||vAt>max(uNow,uShown)) discard;
  float height=late*uTall, f=clamp(vUp/max(height,.01),0.,1.), minute=fwidth(late);
  float done=1.-smoothstep(uNow-minute,uNow+minute,vAt);
  // One fold a minute, a stronger one every five.
  float one=1.-smoothstep(0.,1.4,abs(fract(late+.5)-.5)/max(minute,1e-4)), five=1.-smoothstep(.4,1.9,abs(fract(late/5.+.5)-.5)*5./max(minute,1e-4));
  float folds=max(one*.30*(1.-smoothstep(.12,.40,minute)),five*.62);
  float rim=1.-smoothstep(0.,2.6,(height-vUp)/max(fwidth(vUp),1e-4));
  float ghost=mix(.15,.60,uDim), body=mix(ghost,.52,done)*(.45+.55*f), a=max(max(body,folds*mix(.35+.35*uDim,.8,done)*(.35+.65*f)),rim*mix(.55+.45*uDim,1.,done));
  vec3 c=mix(mix(uLateColour,vec3(1.,.27,.22),uDim),uHot,max(rim*.55,folds*.45));
  o=vec4(c,1.)*a;
}`,E=w=>[1,3,5].map(o=>parseInt(w.slice(o,o+2),16)/255),G={ground:E("#F4F6FA"),line:E("#64748B"),plain:E("#D8E1EC"),campus:E("#B7C6DB"),used:E("#3B5BDB"),shade:[.64,.71,.85],warm:[1.01,1,.985],dimmed:E("#2A3A68"),accent:E("#1D4ED8"),late:E("#DC2626"),hot:E("#FF9C8E"),ride:E("#007765"),bus:E("#8534AC")},O={ground:E("#0D1120"),line:E("#5670B0"),plain:E("#1B2340"),campus:E("#303D66"),used:E("#7EA8FF"),shade:[.42,.48,.66],warm:[1.25,1.3,1.45],dimmed:E("#161D38"),accent:E("#72ACFF"),late:E("#FF6152"),hot:E("#FFC0B4"),ride:E("#51EDC9"),bus:E("#DFAAFF")},S=(w,o,t)=>w.map((e,i)=>e+(o[i]-e)*t),X=(w,o,t)=>{const e=Math.min(1,Math.max(0,(t-w)/(o-w)));return e*e*(3-2*e)},W={autumn:["#9DBF90","#86AE88","#C9C487","#E0B882"].map(E),spring:["#ACCBA4","#93B99A","#BDD6A6","#F0CDD6"].map(E),night:["#26364A","#213046","#3A3F4C","#3B3646"].map(E)};function K(w,o){const t=w?G:O;if(!w)return{warm:t.warm,shade:t.shade,far:t.ground,top:E("#131A33"),dusk:1-X(-4,6,o),gold:0};const e=1-X(4,25,o),i=1-X(-5,5,o);return{gold:e,dusk:i,warm:S(S(t.warm,[1.08,.955,.78],e),[.9,.79,.74],i),shade:S(S(t.shade,[.66,.655,.8],e),[.68,.64,.76],i),far:S(S(E("#EAF2FC"),E("#FBE3C2"),e),E("#F6C08E"),i),top:S(S(E("#A6C8F2"),E("#A3BFE8"),e),E("#8496C6"),i)}}function Lt(w){const o=w.reduce((a,[s,r],n)=>{const[u,c]=w[(n+1)%w.length];return a+s*c-u*r},0),t=w.map((a,s)=>s),e=[];o<0&&t.reverse();const i=(a,s,r)=>(s[0]-a[0])*(r[1]-a[1])-(s[1]-a[1])*(r[0]-a[0]);for(let a=w.length*w.length;t.length>2&&a;a--){const s=t.findIndex((n,u)=>{const[c,f,m]=[t.at(u-1),t[u],t[(u+1)%t.length]].map(v=>w[v]);return i(c,f,m)>0&&t.every(v=>[c,f,m].includes(w[v])||!(i(c,f,w[v])>=0&&i(f,m,w[v])>=0&&i(m,c,w[v])>=0))}),r=Math.max(0,s);e.push(t.at(r-1),t[r],t[(r+1)%t.length]),t.splice(r,1)}return e}class ot{constructor(o,t){T(this,"programs");T(this,"ground");T(this,"land");T(this,"blocks",null);T(this,"ball");T(this,"trees");T(this,"empty");T(this,"groves",[]);T(this,"arrow");T(this,"coach");T(this,"route",null);T(this,"curtain",null);T(this,"plan");T(this,"way");T(this,"ride");T(this,"wayBuffer");T(this,"shadow");T(this,"shadowBuffer");T(this,"shadowSize",0);T(this,"kinds",new Map);T(this,"places",new Map);T(this,"drawn",[]);T(this,"pieces",[]);T(this,"folds",[]);T(this,"width",1);T(this,"height",1);T(this,"quality",0);T(this,"lost",!1);T(this,"hour",K(!0,45));this.canvas=o,this.gl=t,o.addEventListener("webglcontextlost",()=>{this.lost=!0},{once:!0}),this.programs={terrain:this.program(ct,lt),block:this.program(ht,ft),blockDepth:this.program(wt,H),limb:this.program(bt,At),limbDepth:this.program(Et,H),coach:this.program(Tt,Pt),coachDepth:this.program(Mt,H),way:this.program(Ft,Rt),curtain:this.program(Dt,St),tree:this.program(mt,dt),treeDepth:this.program(vt,H),chevron:this.program(pt,xt),sky:this.program(j,yt),mist:this.program(j,gt)},this.ground=this.terrain(),this.land=this.outland(),this.ball=this.capsule(),this.trees=this.plant(),this.arrow=this.mesh([[-1,-.17],[.12,-.17],[.12,.17],[-1,-.17],[.12,.17],[-1,.17],[.06,-.56],[1,0],[.06,.56]].flatMap(([e,i])=>[e,i,0]),[3]),this.empty=t.createVertexArray(),this.coach=this.box([1.2,.4,.39],.54,.1),this.plan=this.drawPlan(),this.way=this.texture(k,B),this.ride=this.texture(k,B),this.wayBuffer=t.createFramebuffer(),t.bindFramebuffer(t.FRAMEBUFFER,this.wayBuffer),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,this.way,0),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT1,t.TEXTURE_2D,this.ride,0),t.drawBuffers([t.COLOR_ATTACHMENT0,t.COLOR_ATTACHMENT1]),this.shadowBuffer=t.createFramebuffer(),this.sizeShadow(2048),t.bindFramebuffer(t.FRAMEBUFFER,null)}static create(o){const t=o.getContext("webgl2",{alpha:!1,antialias:!0,powerPreference:"low-power",stencil:!1,failIfMajorPerformanceCaveat:!0});if(!t)return null;try{return new ot(o,t)}catch(e){return console.warn("[campus] 재생 화면을 만들지 못해 기본 지도로 보여 줍니다.",e),null}}destroy(){var o;(o=this.gl.getExtension("WEBGL_lose_context"))==null||o.loseContext(),this.lost=!0}resize(o,t){const e=[Math.min(1.5,devicePixelRatio||1),1,.8][this.quality];this.width=o,this.height=t;const i=Math.round(o*e),a=Math.round(t*e);(this.canvas.width!==i||this.canvas.height!==a)&&(this.canvas.width=i,this.canvas.height=a),this.sizeShadow(this.quality?1024:2048)}program(o,t){const{gl:e}=this,i=e.createProgram();for(const[s,r]of[[e.VERTEX_SHADER,o],[e.FRAGMENT_SHADER,t]]){const n=e.createShader(s);if(e.shaderSource(n,r),e.compileShader(n),!e.getShaderParameter(n,e.COMPILE_STATUS)&&!e.isContextLost())throw new Error(e.getShaderInfoLog(n)??"shader");e.attachShader(i,n),e.deleteShader(n)}if(e.linkProgram(i),!e.getProgramParameter(i,e.LINK_STATUS))throw new Error(e.getProgramInfoLog(i)??"link");const a={};for(let s=0;s<e.getProgramParameter(i,e.ACTIVE_UNIFORMS);s++){const r=e.getActiveUniform(i,s).name;a[r]=e.getUniformLocation(i,r)}return{id:i,at:a}}mesh(o,t,e,i=0){const{gl:a}=this,s=a.createVertexArray(),r=t.reduce((c,f)=>c+f)*4,n=o instanceof Float32Array?o:new Float32Array(o);a.bindVertexArray(s),a.bindBuffer(a.ARRAY_BUFFER,a.createBuffer()),a.bufferData(a.ARRAY_BUFFER,n,a.STATIC_DRAW);let u=0;return t.forEach((c,f)=>{a.enableVertexAttribArray(f),a.vertexAttribPointer(f,c,a.FLOAT,!1,r,u),i&&a.vertexAttribDivisor(f,i),u+=c*4}),e&&(a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,a.createBuffer()),a.bufferData(a.ELEMENT_ARRAY_BUFFER,e,a.STATIC_DRAW)),a.bindVertexArray(null),{vao:s,count:e?e.length:n.length*4/r}}box(o,t,e){const i=[],a=o.map(r=>[0,.3,.65,1].map(n=>-r+e*n).concat([1,.65,.3,0].map(n=>r-e*n))),s=r=>{const n=r.map((f,m)=>Math.max(e-o[m],Math.min(o[m]-e,f))),u=r.map((f,m)=>f-n[m]),c=Math.hypot(...u);i.push(...n.map((f,m)=>f+u[m]/c*e+(m===2?t:0)),...u.map(f=>f/c))};for(const r of[0,1,2])for(const n of[-1,1])for(let u=0;u<7;u++)for(let c=0;c<7;c++)for(const[f,m]of[[0,0],[1,0],[0,1],[1,0],[1,1],[0,1]]){const v=[0,0,0],x=(r+1)%3,y=(r+2)%3;v[r]=o[r]*n,v[x]=a[x][u+f],v[y]=a[y][c+m],s(v)}return this.mesh(i,[3,3])}drop(o){o&&this.gl.deleteVertexArray(o.vao)}texture(o,t){const{gl:e}=this,i=e.createTexture();e.bindTexture(e.TEXTURE_2D,i),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,o,t);for(const[a,s]of[[e.TEXTURE_MIN_FILTER,e.LINEAR],[e.TEXTURE_MAG_FILTER,e.LINEAR],[e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE],[e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE]])e.texParameteri(e.TEXTURE_2D,a,s);return i}sizeShadow(o){if(this.shadowSize===o)return;const{gl:t}=this;this.shadowSize&&t.deleteTexture(this.shadow),this.shadowSize=o,this.shadow=t.createTexture(),t.bindTexture(t.TEXTURE_2D,this.shadow),t.texStorage2D(t.TEXTURE_2D,1,t.DEPTH_COMPONENT24,o,o);for(const[e,i]of[[t.TEXTURE_MIN_FILTER,t.LINEAR],[t.TEXTURE_MAG_FILTER,t.LINEAR],[t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE],[t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE],[t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE],[t.TEXTURE_COMPARE_FUNC,t.LEQUAL]])t.texParameteri(t.TEXTURE_2D,e,i);t.bindFramebuffer(t.FRAMEBUFFER,this.shadowBuffer),t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,this.shadow,0),t.drawBuffers([t.NONE]),t.readBuffer(t.NONE),t.bindFramebuffer(t.FRAMEBUFFER,null)}terrain(){const t=Math.floor(N/20)+1,e=Math.floor(z/20)+1,i=new Float32Array(t*e*5),a=new Uint32Array((t-1)*(e-1)*6),s=(n,u,c,f)=>[34,60].reduce((m,v)=>m+(_(n+c*v,u+f*v)-_(n-c*v,u-f*v))/(4*v),0);let r=0;for(let n=0;n<e;n++)for(let u=0;u<t;u++){const c=b.left+u*20,f=b.bottom+n*20;if(i.set([c,f,_(c,f),s(c,f,1,0),s(c,f,0,1)],(n*t+u)*5),u+1===t||n+1===e)continue;const m=n*t+u;a.set([m,m+1,m+t,m+1,m+t+1,m+t],r),r+=6}return this.mesh(i,[3,2],a)}outland(){const i=[],a=[],s=(r,n)=>{const u=Math.hypot(Math.max(b.left-r,0,r-b.right),Math.max(b.bottom-n,0,n-b.top)),c=_(Math.min(b.right,Math.max(b.left,r)),Math.min(b.top,Math.max(b.bottom,n))),f=Math.min(1,u/2600);return c+(95-c)*f*f*(3-2*f)};for(let r=0;r<71;r++)for(let n=0;n<71;n++){const u=-5600+n*160,c=-5600+r*160,f=u>b.left+20&&u<b.right-20&&c>b.bottom+20&&c<b.top-20;i.push(u,c,s(u,c)-(f?60:1),(s(u+90,c)-s(u-90,c))/180,(s(u,c+90)-s(u,c-90))/180);const m=r*71+n;n+1<71&&r+1<71&&a.push(m,m+1,m+71,m+1,m+71+1,m+71)}return this.mesh(i,[3,2],new Uint32Array(a))}drawPlan(){const{gl:o}=this,t=document.createElement("canvas"),e=t.getContext("2d");t.width=k,t.height=B;const i=k/N,a=B/z,s=([u,c])=>[(u-b.left)*i,(c-b.bottom)*a];e.fillStyle="#000",e.fillRect(0,0,k,B),e.globalCompositeOperation="lighter",e.lineCap=e.lineJoin="round",e.lineWidth=3,e.strokeStyle="#0f0",e.beginPath();for(const[u,c]of U.links)e.moveTo(...s(U.points[u])),e.lineTo(...s(U.points[c]));e.stroke(),e.shadowColor="transparent",e.fillStyle="rgba(0,0,255,.16)";for(const[u,c,,f]of this.groves)for(const m of[f*1.1,f*2,f*2.8]){const[v,x]=s([u,c]);e.beginPath(),e.ellipse(v,x,m*i,m*a,0,0,7),e.fill()}e.fillStyle="#000",e.shadowColor="#f00",e.shadowOffsetX=4*k,e.shadowBlur=11;for(const{ring:u}of[...V,...$]){e.beginPath();for(const c of u){const[f,m]=s(c);e.lineTo(f-4*k,m)}e.fill()}const r=o.createTexture();o.bindTexture(o.TEXTURE_2D,r),o.texImage2D(o.TEXTURE_2D,0,o.RGBA8,o.RGBA,o.UNSIGNED_BYTE,t),o.generateMipmap(o.TEXTURE_2D),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR_MIPMAP_LINEAR);const n=o.getExtension("EXT_texture_filter_anisotropic");return n&&o.texParameteri(o.TEXTURE_2D,n.TEXTURE_MAX_ANISOTROPY_EXT,4),r}plant(){const{gl:o}=this,t=17,e=Math.ceil(N/t),i=Math.ceil(z/t);let a=7;const s=()=>(a=a*16807%2147483647)/2147483647,r=8,n=Math.ceil(N/r),u=Math.ceil(z/r),c=new Float32Array(n*u).fill(999),f=new Float32Array(n*u).fill(999),m=(p,h,l)=>{const d=Math.floor((h-b.left)/r),A=Math.floor((l-b.bottom)/r);d>=0&&A>=0&&d<n&&A<u&&(p[A*n+d]=0)},v=(p,[h,l],[d,A])=>{const M=Math.ceil(Math.hypot(d-h,A-l)/5)||1;for(let D=0;D<=M;D++)m(p,h+(d-h)*D/M,l+(A-l)*D/M)};for(const{ring:p,x:h,y:l}of[...V,...$])p.forEach((d,A)=>{const M=p[(A+1)%p.length];for(const D of[0,.25,.5,.75])v(c,[d[0]+(h-d[0])*D,d[1]+(l-d[1])*D],[M[0]+(h-M[0])*D,M[1]+(l-M[1])*D])});for(const[p,h]of U.links)v(f,U.points[p],U.points[h]);for(const p of[c,f])for(const h of[1,-1])for(let l=0;l<n*u;l++){const d=h>0?l:n*u-1-l;d%n!==(h>0?0:n-1)&&(p[d]=Math.min(p[d],p[d-h]+r)),d-h*n>=0&&d-h*n<n*u&&(p[d]=Math.min(p[d],p[d-h*n]+r))}const x=[];for(let p=0;p<i;p++)for(let h=0;h<e;h++){const l=b.left+(h+s())*t,d=b.bottom+(p+s())*t,A=Math.min(u-1,Math.floor((d-b.bottom)/r))*n+Math.min(n-1,Math.floor((l-b.left)/r)),[M,D,L,I]=[s(),s(),s(),s()],at=Math.hypot((l-10)/790,(d+60)/1330),it=.5+.5*Math.sin(l/61+1.7*Math.sin(d/83))*Math.cos(d/57+1.3*Math.sin(l/97)),st=Math.min(1,c[A]/110);if(c[A]<16||f[A]<16||at>1.12+.25*L||M>(.2+.72*st)*(.3+1*it))continue;const nt=I<.46?0:I<.84?1:I<.94?2:3;x.push([l,d,_(l,d)-.4,6.4+4.6*D,L*6.283,nt])}for(let p=x.length-1;p>0;p--){const h=Math.floor(s()*(p+1));[x[p],x[h]]=[x[h],x[p]]}const y=[],g=7,P=[[.3,.34],[.62,.62],[.6,1.08],[.34,1.46]],F=(p,h,l,d)=>{const A=l/g*6.283,M=d?1:1+.13*Math.sin(l*2.6+h*4);y.push(Math.cos(A)*p*M,Math.sin(A)*p*M,h,d)};for(let p=0;p<g;p++){for(let h=0;h+1<P.length;h++){const[l,d]=P[h],[A,M]=P[h+1];for(const[D,L,I]of[[l,d,p],[l,d,p+1],[A,M,p+1],[l,d,p],[A,M,p+1],[A,M,p]])F(D,L,I,0)}F(.34,1.46,p,0),F(.34,1.46,p+1,0),F(0,1.66,0,0)}for(let p=0;p<g;p+=2)F(.075,0,p,1),F(.075,0,p+2,1),F(.075,.5,p+1,1);const R=this.mesh(y,[4]);o.bindVertexArray(R.vao),o.bindBuffer(o.ARRAY_BUFFER,o.createBuffer()),o.bufferData(o.ARRAY_BUFFER,new Float32Array(x.flat()),o.STATIC_DRAW);for(const p of[1,2])o.enableVertexAttribArray(p),o.vertexAttribPointer(p,3,o.FLOAT,!1,24,(p-1)*12),o.vertexAttribDivisor(p,1);return o.bindVertexArray(null),this.groves=x,{...R,many:x.length}}capsule(){const o=[],t=[];for(let a=0;a<=8;a++)for(let s=0;s<=12;s++){const r=-Math.PI/2+Math.PI*a/8,n=2*Math.PI*s/12;if(o.push(Math.cos(r)*Math.cos(n),Math.cos(r)*Math.sin(n),Math.sin(r),a*2>=8?1:0),a<8&&s<12){const u=a*13+s,c=u+12+1;t.push(u,u+1,c,u+1,c+1,c)}}return this.mesh(o,[4],new Uint32Array(t))}setBuildings(o){const t=[];this.kinds=new Map([...o.keys()].map((i,a)=>[i,a+2])),this.places.clear();const e=(i,a,s,r)=>{const n=t.length/11,u=i.reduce((m,[v,x],y)=>{const[g,P]=i[(y+1)%i.length];return m+v*P-g*x},0),c=Math.min(...i.map(([m,v])=>_(m,v)))-a-1.5;let f=0;i.forEach((m,v)=>{const x=i[(v+1)%i.length],y=Math.hypot(x[0]-m[0],x[1]-m[1]);if(!y)return;const g=Math.sign(u)/y,P=(x[1]-m[1])*g,F=(m[0]-x[0])*g;for(const[R,p,h]of[[m,f,c],[x,f+y,c],[x,f+y,s],[m,f,c],[x,f+y,s],[m,f,s]])t.push(R[0],R[1],a,P,F,0,h,p,h,s,r);f+=y});for(const m of Lt(i))t.push(i[m][0],i[m][1],a,0,0,1,s,0,s,s,r);this.places.set(i,{first:n,count:t.length/11-n})};for(const i of $)e(i.ring,i.ground,8,0);for(const i of V)e(i.ring,i.ground,o.get(i.id)??15,this.kinds.get(i.id)??1);this.drop(this.blocks),this.blocks=this.mesh(t,[3,4,4])}setLegs(o){if(o===this.drawn)return;this.drawn=o,this.drop(this.route),this.drop(this.curtain);const t=[],e=[];this.pieces=[],this.folds=[];for(const{track:i}of o){const a=t.length/10,s=e.length/5;i.forEach((r,n)=>{for(const c of[0,1])e.push(r.x,r.y,_(r.x,r.y),r.at,c);const u=i[n-1];if(u)for(const[c,f]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])t.push(u.x,u.y,r.x,r.y,u.at,r.at,r.ride?1:0,0,c,f)}),this.pieces.push({first:a,count:t.length/10-a}),this.folds.push({first:s,count:e.length/5-s})}this.route=this.mesh(t.length?t:[0],[4,4,2]),this.curtain=this.mesh(e.length?e:[0],[4,1])}use(o,t){const{gl:e}=this,{at:i}=o,{camera:a}=t,s=t.day?G:O,r=this.hour;e.useProgram(o.id),e.uniform2f(i.uView??null,this.width,this.height),e.uniform2f(i.uOffset??null,...a.offset),e.uniform2f(i.uAt??null,a.x,a.y),e.uniform4f(i.uTurn??null,a.ch,a.sh,a.cp,a.sp);for(const[n,u]of Object.entries({uZoom:a.zoom,uEye:a.eye,uLevel:a.z,uTilt:a.tilt,uRelief:t.relief,uLit:t.lit,uDim:t.dim,uDay:Number(t.day)}))e.uniform1f(i[n]??null,u);for(const[n,u]of Object.entries({uSun:t.sun,uWarm:r.warm,uShade:r.shade,uFar:r.far,uGround:s.ground,uDimmed:s.dimmed,uAccent:s.accent,uLateColour:s.late,uRideColour:t.bus?s.bus:s.ride,uHot:s.hot,uLine:s.line,uPlain:s.plain,uCampus:s.campus,uUsed:s.used}))i[n]&&e.uniform3f(i[n],...u);return i}draw(o){var F,R,p;const{gl:t}=this,{camera:e}=o;if(this.lost||!this.blocks)return;const i=o.day?G:O,a=K(o.day,o.high);this.hour={...a,warm:S(i.warm,a.warm,o.lit),shade:S(i.shade,a.shade,o.lit),far:S(i.ground,a.far,o.lit),top:S(i.ground,a.top,o.lit)},this.setLegs(o.legs);const s=this.pose(o),r=o.figure.seat>.5&&o.figure.size>.02;t.disable(t.DEPTH_TEST),t.enable(t.BLEND),t.blendEquation(t.MAX),t.bindFramebuffer(t.FRAMEBUFFER,this.wayBuffer),t.viewport(0,0,k,B),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.useProgram(this.programs.way.id),t.bindVertexArray(this.route.vao),o.legs.forEach((h,l)=>{const d=this.pieces[l];d.count&&(t.uniform1f(this.programs.way.at.uNow,l<o.leg?h.total:l===o.leg?o.now:0),t.uniform1f(this.programs.way.at.uGap,h.gap),t.uniform1f(this.programs.way.at.uLater,+(l>o.leg)),t.drawArrays(t.TRIANGLES,d.first,d.count))}),t.blendEquation(t.FUNC_ADD),t.disable(t.BLEND),t.enable(t.DEPTH_TEST);const n=Math.min(1500,Math.max(450,700/e.zoom)),u=this.sunMatrix(o,n);if(o.lit>0){t.bindFramebuffer(t.FRAMEBUFFER,this.shadowBuffer),t.viewport(0,0,this.shadowSize,this.shadowSize),t.clear(t.DEPTH_BUFFER_BIT),t.enable(t.POLYGON_OFFSET_FILL),t.polygonOffset(1.5,2);const{blockDepth:h,limbDepth:l}=this.programs;t.useProgram(h.id),t.uniformMatrix4fv(h.at.uSunM,!1,u),t.uniform1f(h.at.uRelief,o.relief),t.bindVertexArray(this.blocks.vao),t.drawArrays(t.TRIANGLES,0,this.blocks.count),this.drawTrees(o,this.programs.treeDepth,u),t.useProgram(l.id),t.uniformMatrix4fv(l.at.uSunM,!1,u),this.drawLimbs(s,l.at),r&&(t.useProgram(this.programs.coachDepth.id),t.uniformMatrix4fv(this.programs.coachDepth.at.uSunM,!1,u),this.drawCoach(o,this.programs.coachDepth.at)),t.disable(t.POLYGON_OFFSET_FILL)}const c=o.day?G:O,f=this.hour.far.map((h,l)=>h+(c.dimmed[l]*(o.day?1.22:.5)-h)*o.dim);t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,this.canvas.width,this.canvas.height),t.clearColor(f[0],f[1],f[2],1),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT),o.lit>0&&this.drawSky(o,f);const m=o.veils.flatMap(([h,l])=>{const d=this.places.get(h);return d&&l>.01?[{...d,amount:l}]:[]}).sort((h,l)=>h.first-l.first),v=o.goal?V.find(h=>h.id===o.goal):void 0,x=[["uShadow",this.shadow],["uWay",this.way],["uRide",this.ride],["uPlan",this.plan]];x.forEach(([,h],l)=>{t.activeTexture(t.TEXTURE0+l),t.bindTexture(t.TEXTURE_2D,h)});const y=[.5,0,0,0,0,.5,0,0,0,0,.5,0,.5,.5,.5,1],g=_t(y,u);for(const[h,l]of[[this.programs.block,this.blocks],[this.programs.terrain,this.ground]]){const d=this.use(h,o);x.forEach(([M],D)=>{d[M]&&t.uniform1i(d[M],D)}),t.uniformMatrix4fv(d.uShadowM??null,!1,g),t.uniform1f(d.uTexel??null,2*n/this.shadowSize);const A=Math.max(60,74/e.zoom);if(t.uniform4f(d.uHere,o.at[0],o.at[1],A,1),t.uniform4f(d.uGoalAt,(v==null?void 0:v.x)??0,(v==null?void 0:v.y)??0,A*1.25,v?1:0),t.uniform2f(d.uFog,e.eye+500,e.eye+2600),t.uniform1f(d.uGlow??null,o.glow?this.kinds.get(o.glow.id)??-9:-9),t.uniform1f(d.uUp??null,((F=o.glow)==null?void 0:F.up)??0),t.uniform1f(d.uRipple??null,o.arrived&&((R=o.glow)==null?void 0:R.id)===o.goal?o.glow.up:0),t.uniform1f(d.uDusk??null,this.hour.dusk),t.uniform1f(d.uDone??null,+(o.leg>=o.legs.length)),d.uFloor&&t.uniform3f(d.uFloor,...o.day?o.autumn?[.845,.885,.8]:[.82,.9,.8]:[.8,.95,1]),t.uniform1f(d.uGoal??null,o.goal?this.kinds.get(o.goal)??-1:-1),t.uniform1f(d.uBegun??null,Number(o.late)),t.bindVertexArray(l.vao),l===this.ground)t.drawElements(t.TRIANGLES,l.count,t.UNSIGNED_INT,0),o.lit>0&&(t.bindVertexArray(this.land.vao),t.drawElements(t.TRIANGLES,this.land.count,t.UNSIGNED_INT,0));else{t.uniform1f(d.uVeil,1);let M=0;for(const{first:D,count:L}of[...m,{first:l.count,count:0}])D>M&&t.drawArrays(t.TRIANGLES,M,D-M),M=D+L}}if(o.lit>0){const{tree:h}=this.programs,l=this.use(h,o),d=Math.max(60,74/e.zoom);x.forEach(([A],M)=>{l[A]&&t.uniform1i(l[A],M)}),t.uniformMatrix4fv(l.uShadowM??null,!1,g),t.uniform1f(l.uTexel??null,2*n/this.shadowSize),t.uniform4f(l.uGoalAt??null,(v==null?void 0:v.x)??0,(v==null?void 0:v.y)??0,d*1.25,v?1:0),t.uniform2f(l.uFog,e.eye+500,e.eye+2600),t.uniform3fv(l["uLeaf[0]"],(o.day?o.autumn?W.autumn:W.spring:W.night).flat()),this.drawTrees(o,h),this.drawMarks(o)}if(s.length){t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),t.depthFunc(t.GREATER),t.depthMask(!1);const h=.5*(1-(((p=o.glow)==null?void 0:p.up)??0));h>.01&&this.drawTraveller(o,s,r,h),t.depthFunc(t.LEQUAL),t.depthMask(!0),t.disable(t.BLEND),this.drawTraveller(o,s,r,0)}t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),t.depthMask(!1);const P=this.use(this.programs.curtain,o);if(t.uniform1f(P.uTall,o.tall),t.bindVertexArray(this.curtain.vao),o.legs.forEach((h,l)=>{l>o.leg||h.total<=h.gap||!this.folds[l].count||(t.uniform1f(P.uGap,h.gap),t.uniform1f(P.uNow,l<o.leg?h.total:o.now),t.uniform1f(P.uShown,l<o.leg?h.total:o.shown),t.drawArrays(t.TRIANGLE_STRIP,this.folds[l].first,this.folds[l].count))}),t.depthMask(!0),m.length){const h=this.programs.block.at;t.useProgram(this.programs.block.id),t.bindVertexArray(this.blocks.vao),t.colorMask(!1,!1,!1,!1);for(const{first:l,count:d}of m)t.drawArrays(t.TRIANGLES,l,d);t.colorMask(!0,!0,!0,!0);for(const{first:l,count:d,amount:A}of m)t.uniform1f(h.uVeil,1-.84*A),t.drawArrays(t.TRIANGLES,l,d)}if(o.mist>0&&o.mist<1){const{id:h,at:l}=this.programs.mist;t.useProgram(h),t.disable(t.DEPTH_TEST),t.uniform1f(l.uPass,o.mist),t.uniform1f(l.uNight,o.day?.15:.82),t.uniform1f(l.uAspect,this.width/this.height),t.uniform3f(l.uFar,...this.hour.far),t.bindVertexArray(this.empty),t.drawArrays(t.TRIANGLES,0,3),t.enable(t.DEPTH_TEST)}t.disable(t.BLEND),t.bindVertexArray(null)}drawTrees(o,{id:t,at:e},i){const{gl:a}=this,s=o.camera,r=Math.max(60,74/s.zoom);a.useProgram(t),i&&(a.uniformMatrix4fv(e.uSunM,!1,i),a.uniform1f(e.uRelief,o.relief),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,this.way),a.uniform1i(e.uWay,1)),a.uniform4f(e.uHere,o.at[0],o.at[1],r,1),a.uniform2f(e.uBack,-s.sh,-s.ch),a.uniform1f(e.uGrown,o.lit),a.bindVertexArray(this.trees.vao),a.drawArraysInstanced(a.TRIANGLES,0,this.trees.count,Math.round(this.trees.many*[1,.6,.35][this.quality]))}drawMarks(o){const t=o.legs[o.leg],{gl:e}=this;if(!t||t.track.length<2||o.dim>.5)return;const{track:i}=t,a=this.use(this.programs.chevron,o),s=Math.max(8.5,15/o.camera.zoom),r=[0];for(let y=1;y<i.length;y++)r.push(r[y-1]+Math.hypot(i[y].x-i[y-1].x,i[y].y-i[y-1].y));const n=Math.max(1,i.findIndex(y=>y.at>=o.now)),u=i[n-1],c=i[n],f=r[n-1]+(r[n]-r[n-1])*Math.min(1,Math.max(0,(o.now-u.at)/(c.at-u.at||1))),m=s*9,v=m*3,x=y=>{const g=Math.min(r.length-1,Math.max(1,r.findIndex(p=>p>=y))),P=(y-r[g-1])/(r[g]-r[g-1]||1),F=i[g-1],R=i[g];return[F.x+(R.x-F.x)*P,F.y+(R.y-F.y)*P]};e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),e.depthMask(!1),e.bindVertexArray(this.arrow.vao);for(let y=0;y<3;y++){const g=(o.flow*s*3.4+y*m)%v,P=f+s*1.6+g,F=r.at(-1)-s*1.4,R=Math.min(1,g/(s*2),(v-g)/(s*5),Math.max(0,F-P)/(s*2))*o.lit;if(R<=0)continue;const p=x(P-s),h=x(P+s),l=Math.hypot(h[0]-p[0],h[1]-p[1])||1,[d,A]=x(P),M=(_(...h)-_(...p))/l;e.uniform4f(a.uMark,d,A,_(d,A),0),e.uniform4f(a.uDir,(h[0]-p[0])/l,(h[1]-p[1])/l,M*o.relief,0);for(const[D,L]of[[1.42,o.day?[.1,.27,.78]:[.05,.1,.25]],[1,[1,1,1]]])e.uniform1f(a.uSize,s*D),e.uniform4f(a.uInk,L[0],L[1],L[2],R),e.drawArrays(e.TRIANGLES,0,this.arrow.count)}e.depthMask(!0),e.disable(e.BLEND)}drawSky(o,t){const{gl:e,hour:i}=this,{camera:a,sun:s}=o,{id:r,at:n}=this.programs.sky,u=a.zoom*a.eye,c=(F,R)=>2*F/R,f=a.cp*u/(Math.max(.05,a.sp)*(a.tilt||1))-a.offset[1],m=s[0]*a.ch-s[1]*a.sh,v=s[0]*a.sh+s[1]*a.ch,x=(v*a.sp-s[2]*a.cp)*a.tilt;e.useProgram(r),e.uniform3f(n.uFar,...i.far),e.uniform3f(n.uTop,...i.top),e.uniform3f(n.uFlat,...t),e.uniform3f(n.uGlowColour,...S([1,.93,.74],[1,.72,.42],i.dusk)),e.uniform1f(n.uTurned,Math.atan2(a.sh,a.ch)*1.2),e.uniform1f(n.uDay,Number(o.day)),e.uniform1f(n.uLit,o.lit),e.uniform1f(n.uHorizon,c(f,this.height)),e.uniform1f(n.uDim,o.dim),e.uniform1f(n.uAspect,this.width/this.height);const y=Math.tan(Math.max(-3,o.high)*Math.PI/180)*Math.hypot(s[0],s[1]),g=(v*a.sp-y*a.cp)*a.tilt,P=o.day&&g>.02&&x>-9;e.uniform4f(n.uSunAt,P?c(m*u/g+a.offset[0],this.width):9,P?c((v*a.cp+y*a.sp)*u/g-a.offset[1],this.height):9,P?i.gold*o.lit*(1-.25*i.dusk):0,P?i.gold*o.lit*X(-1.5,.5,o.high):0),e.disable(e.DEPTH_TEST),e.bindVertexArray(this.empty),e.drawArrays(e.TRIANGLES,0,3),e.enable(e.DEPTH_TEST)}sunMatrix({camera:o,sun:t,relief:e},i){const a=Math.hypot(t[0],t[1])||1,s=[-t[1]/a,t[0]/a,0],r=[-t[2]*s[1],t[2]*s[0],t[0]*s[1]-t[1]*s[0]],n=i*.45*o.sp,u=[o.x+o.sh*n,o.y+o.ch*n,o.z],c=2*i/this.shadowSize,f=g=>Math.round(g/c)*c,m=g=>g[0]*u[0]+g[1]*u[1]+g[2]*u[2],v=1400+200*e,x=1/i,y=-1/v;return[s[0]*x,r[0]*x,t[0]*y,0,s[1]*x,r[1]*x,t[1]*y,0,s[2]*x,r[2]*x,t[2]*y,0,-f(m(s))*x,-f(m(r))*x,-m(t)*y,1]}pose({figure:o,relief:t,day:e}){if(o.size<.02)return[];const i=Math.sin(o.heading),a=Math.cos(o.heading),s=o.size,r=e?G:O,n=(v,x,y,g)=>[o.x+(i*v+a*x)*s,o.y+(a*v-i*x)*s,o.z*t+y*s,g*s],u=r.accent,c=e?[.98,.93,.88]:[.92,.95,1],f=e?[.14,.2,.42]:[.52,.62,.86];if(o.seat>.5)return[-.72,.74].map(v=>({a:n(v,-.32,.15,.15),b:n(v,.32,.15,.15),tint:f}));const m=[{a:n(0,0,.52,.085),b:n(.015,0,.745,.115),tint:u},{a:n(.03,0,.925,.098),b:n(.03,0,.945,.098),tint:c},{a:n(-.135,0,.56,.075),b:n(-.125,0,.74,.08),tint:f}];for(const v of[-1,1]){const x=Math.sin(o.stride+(v>0?Math.PI:0))*o.swing,y=Math.max(0,Math.cos(o.stride+(v>0?Math.PI:0)))*o.swing,g=x*.62,P=g-.25*o.swing-y*.85,F=[Math.sin(g)*.23,.485-Math.cos(g)*.23],R=[F[0]+Math.sin(P)*.22,F[1]-Math.cos(P)*.22];m.push({a:n(0,v*.055,.485,.062),b:n(F[0],v*.055,F[1],.052),tint:f},{a:n(F[0],v*.055,F[1],.052),b:n(R[0],v*.055,R[1],.042),tint:f},{a:n(R[0],v*.055,R[1],.042),b:n(R[0]+.06,v*.055,R[1]-.005,.034),tint:c},{a:n(0,v*.145,.755,.042),b:n(-x*.24,v*.175,.525,.036),tint:u})}return m}drawTraveller(o,t,e,i){const a=this.use(this.programs.limb,o);if(this.gl.uniform1f(a.uGhost,i),(!e||!i)&&this.drawLimbs(t,a,o),!e)return;const s=this.use(this.programs.coach,o);this.gl.uniform1f(s.uGhost,i),this.drawCoach(o,s)}drawCoach({figure:o,relief:t},e){const{gl:i}=this;i.uniform4f(e.uStand,o.x,o.y,o.z*t,o.heading),i.uniform1f(e.uSize,o.size),i.bindVertexArray(this.coach.vao),i.drawArrays(i.TRIANGLES,0,this.coach.count)}drawLimbs(o,t,e){const{gl:i}=this;i.bindVertexArray(this.ball.vao);for(const{a,b:s,tint:r}of o)i.uniform4f(t.uA,...a),i.uniform4f(t.uB,...s),e&&i.uniform3f(t.uTint,...r),i.drawElements(i.TRIANGLES,this.ball.count,i.UNSIGNED_INT,0)}}function _t(w,o){return Array.from({length:16},(t,e)=>[0,1,2,3].reduce((i,a)=>i+w[a*4+e%4]*o[(e>>2)*4+a],0))}function It(w,o){const{altitude:t,azimuth:e}=et(w,o),i=Math.max(11*Math.PI/180,t);return[Math.sin(e)*Math.cos(i),Math.cos(e)*Math.cos(i),Math.sin(i)]}const Gt=(w,o)=>et(w,o).altitude*180/Math.PI;function et(w,o){const t=Math.PI/180,e=o?288:105,i=37.46*t,a=2*Math.PI*(e-81)/364,s=9.87*Math.sin(2*a)-7.53*Math.cos(a)-1.5*Math.sin(a),r=23.45*t*Math.sin(a),n=((w+s+4*(126.95-135))/4-180)*t,u=Math.asin(Math.sin(i)*Math.sin(r)+Math.cos(i)*Math.cos(r)*Math.cos(n)),c=Math.atan2(Math.sin(n),Math.cos(n)*Math.sin(i)-Math.tan(r)*Math.cos(i))+Math.PI;return{altitude:u,azimuth:c}}export{ot as ReplayStage,Gt as sunHeight,It as sunOver};
