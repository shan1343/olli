var V=Object.defineProperty;var H=(y,e,t)=>e in y?V(y,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):y[e]=t;var w=(y,e,t)=>H(y,typeof e!="symbol"?e+"":e,t);import{cH as b,ci as M,cn as _,co as z}from"./crsHistory-BVlY3z1x.js";import{g as L}from"./gwanakScene-DG2MXm7q.js";import"./index-ClZ2IHNu.js";import"./react-BR83dhEY.js";import"./KakaoNotice-B1sgl9GE.js";const B=30,R=1024,P=1536,F=b.right-b.left,D=b.top-b.bottom,S=`
uniform vec2 uView, uOffset, uAt; uniform float uZoom, uEye, uLevel, uRelief; uniform vec4 uTurn; uniform float uTilt;
vec4 place(vec3 p){
  vec2 d=p.xy-uAt; float up=p.z-uLevel;
  float across=d.x*uTurn.x-d.y*uTurn.y, away=d.x*uTurn.y+d.y*uTurn.x;
  float w=1.+(away*uTurn.w-up*uTurn.z)*uTilt/uEye;
  float n=max(4.,uEye*.04), f=uEye+4200.;
  return vec4(2.*(uOffset.x*w+across*uZoom)/uView.x, 2.*(-uOffset.y*w+(away*uTurn.z+up*uTurn.w)*uZoom)/uView.y,
    w*(f+n)/(f-n)-2.*f*n/((f-n)*uEye), w);
}`,k=`
uniform vec3 uSun, uWarm, uShade, uGround, uDimmed, uAccent, uLateColour, uRideColour; uniform float uLit, uDim, uDay, uTexel;
uniform mat4 uShadowM; uniform highp sampler2DShadow uShadow; uniform sampler2D uWay, uRide; uniform vec4 uHere, uGoalAt; uniform vec2 uFog;
const vec2 mapAt=vec2(${b.left}.,${b.bottom}.), mapSpan=vec2(${F}.,${D}.);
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
  vec3 far=mix(uGround,uDimmed*(uDay>.5?1.22:.5),uDim);
  return mix(c,far,max(smoothstep(uFog.x,uFog.y,d)*.92,beyond(p))*(1.-keep*.75));
}
`,W=`#version 300 es
layout(location=0) in vec3 aP; layout(location=1) in vec2 aSlope; ${S}
out vec3 vP; out vec2 vSlope; out float vH, vD;
void main(){ vP=vec3(aP.xy,aP.z*uRelief); vSlope=aSlope*uRelief; vH=aP.z; gl_Position=place(vP); vD=gl_Position.w*uEye; }`,$=`#version 300 es
precision highp float; in vec3 vP; in vec2 vSlope; in float vH, vD; out vec4 o; uniform float uZoom; ${k}
uniform sampler2D uPlan; uniform vec3 uLine;
float ring(float every, float px){ float v=vH/every, f=fwidth(v); return (1.-smoothstep(px*.5,px*.5+1.,abs(fract(v-.5)-.5)/max(f,1e-5)))*(1.-smoothstep(.10,.34,f)); }
void main(){
  vec2 uv=(vP.xy-mapAt)/mapSpan; vec3 n=normalize(vec3(-vSlope,1.));
  vec4 plan=texture(uPlan,uv);
  float sun=mix(1.,sunlit(vP,n),uLit);
  float slope=clamp(dot(n,uSun)/max(uSun.z,.2),0.,1.6);
  vec3 c=uGround;
  c=mix(c,uDay>.5?vec3(.865,.895,.94):c*2.2,plan.g*.9*uLit);            // mapped footpaths
  c*=mix(1.,.80+.20*slope,uLit);
  c*=mix(1.,1.-.34*plan.r,uLit);                                         // buildings sit on the ground
  c*=mix(uShade,mix(vec3(1.),uWarm,uLit),sun);
  c=mix(c,uLine,ring(10.,.7)*(uDay>.5?.20:.30)); c=mix(c,uLine,ring(50.,1.1)*(uDay>.5?.32:.55));
  // The way: a sharp core cut from the distance, and light that falls off around it.
  vec4 m=texture(uWay,uv); float ride=texture(uRide,uv).r;
  float w=max(1.7,2.1/uZoom), aa=max(.35,.75/uZoom);
  vec4 d=(1.-m)*${B}.; vec4 core=(1.-smoothstep(w-aa,w+aa,d))*step(.004,m);
  float thin=(1.-smoothstep(w*.42-aa,w*.42+aa,d.g))*step(.004,m.g);
  vec3 way=mix(uAccent,uRideColour,step(m.r*.94,ride)*step(.01,ride));
  c=mix(c,uDay>.5?mix(c,uAccent,.55):uAccent,thin*.75);
  c=mix(c,way,pow(m.r,3.2)*.34); c=mix(c,uLateColour,pow(m.b,3.)*.40);
  float rim=(1.-smoothstep(w+w*.55-aa,w+w*.55+aa,d.r))*step(.004,m.r), rimB=(1.-smoothstep(w+w*.55-aa,w+w*.55+aa,d.b))*step(.004,m.b);
  c=mix(c,uDay>.5?vec3(1.):vec3(.05,.08,.14),max(rim,rimB)*.9);
  float keep=max(max(core.r,core.b)*.8,pow(m.b,3.)*.4);
  c=mix(c,way,core.r); c=mix(c,uLateColour,core.b);
  o=vec4(air(c,vP.xy,vD,keep),1.);
}`,Y=`#version 300 es
layout(location=0) in vec3 aP; layout(location=1) in vec4 aN; layout(location=2) in vec4 aFace; ${S}
out vec3 vP, vN; out vec4 vFace; out float vKind, vD;
void main(){ vP=vec3(aP.xy,aP.z*uRelief+aN.w); vN=aN.xyz; vFace=aFace; vKind=aFace.w; gl_Position=place(vP); vD=gl_Position.w*uEye; }`,q=`#version 300 es
precision highp float; in vec3 vP, vN; in vec4 vFace; in float vKind, vD; out vec4 o; ${k}
uniform vec3 uPlain, uCampus, uUsed; uniform float uGoal, uBegun, uVeil;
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
  }
  // Light of the way on the walls beside it.
  vec4 m=texture(uWay,(vP.xy+n.xy*7.-mapAt)/mapSpan); float low=roof?.12:exp(-max(vFace.y,0.)/11.);
  c=mix(c,uAccent,m.r*m.r*low*.55*uLit); c=mix(c,uLateColour,m.b*m.b*low*.70*uLit);
  o=vec4(air(c,vP.xy,vD,used*(goal>.5?1.:.35)),1.)*uVeil;
}`,N=`#version 300 es
precision mediump float; void main(){}`,K=`#version 300 es
layout(location=0) in vec3 aP; layout(location=1) in vec4 aN; uniform mat4 uSunM; uniform float uRelief;
void main(){ gl_Position=uSunM*vec4(aP.xy,aP.z*uRelief+aN.w,1.); }`,I=`layout(location=0) in vec4 aP; uniform vec4 uA, uB;
vec3 skin(){ return mix(uA.xyz,uB.xyz,aP.w)+aP.xyz*mix(uA.w,uB.w,aP.w); }`,Z=`#version 300 es
${S} ${I} out vec3 vN;
void main(){ vN=aP.xyz; gl_Position=place(skin()); }`,j=`#version 300 es
${I} uniform mat4 uSunM; void main(){ gl_Position=uSunM*vec4(skin(),1.); }`,Q=`#version 300 es
precision highp float; in vec3 vN; out vec4 o; uniform vec3 uTint, uSun, uWarm, uShade; uniform float uGhost;
void main(){ vec3 n=normalize(vN); float l=smoothstep(-.35,.85,dot(n,uSun)), sky=.5+.5*n.z;
  vec3 c=uTint*mix(uShade*.78,uWarm*1.12,l)+uTint*sky*.10+vec3(.10)*pow(1.-abs(n.z),3.)*l;
  o=uGhost>0.?vec4(uTint,1.)*uGhost:vec4(c,1.); }`,G=`layout(location=0) in vec3 aP; layout(location=1) in vec3 aN; uniform vec4 uStand; uniform float uSize;
vec3 turn(vec3 v){ float s=sin(uStand.w), c=cos(uStand.w); return vec3(s*v.x+c*v.y,c*v.x-s*v.y,v.z); }
vec3 skin(){ return uStand.xyz+turn(aP)*uSize; }`,J=`#version 300 es
${S} ${G} out vec3 vN, vP, vL;
void main(){ vN=turn(aN); vL=aN; vP=aP; gl_Position=place(skin()); }`,tt=`#version 300 es
${G} uniform mat4 uSunM; void main(){ gl_Position=uSunM*vec4(skin(),1.); }`,et=`#version 300 es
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
}`,ot=`#version 300 es
layout(location=0) in vec4 aSeg; layout(location=1) in vec4 aAt; layout(location=2) in vec2 aCorner;
flat out vec4 vSeg; flat out vec4 vAt; out vec2 vP;
const vec2 mapAt=vec2(${b.left}.,${b.bottom}.), mapSpan=vec2(${F}.,${D}.);
void main(){ vec2 a=aSeg.xy, b=aSeg.zw, d=b-a; float l=length(d); d=l>0.?d/l:vec2(1,0);
  vP=mix(a,b,aCorner.x*.5+.5)+(d*aCorner.x+vec2(-d.y,d.x)*aCorner.y)*${B}.;
  vSeg=aSeg; vAt=aAt; gl_Position=vec4((vP-mapAt)/mapSpan*2.-1.,0.,1.); }`,at=`#version 300 es
precision highp float; flat in vec4 vSeg; flat in vec4 vAt; in vec2 vP; layout(location=0) out vec4 o; layout(location=1) out vec4 oRide;
uniform float uNow, uGap;
// Closeness to the part of this piece walked between two times.
float near(float from, float to){
  float span=max(vAt.y-vAt.x,1e-4), a=clamp((from-vAt.x)/span,0.,1.), b=clamp((to-vAt.x)/span,0.,1.);
  if(to<=vAt.x||from>=vAt.y||b<=a) return 0.;
  vec2 d=vSeg.zw-vSeg.xy; float t=clamp(dot(vP-vSeg.xy,d)/max(dot(d,d),1e-4),a,b);
  return max(0.,1.-distance(vP,vSeg.xy+d*t)/${B}.);
}
void main(){ float r=near(0.,min(uNow,uGap)); o=vec4(r,near(uNow,1e4),near(uGap,uNow),0.); oRide=vec4(vAt.z*r,0.,0.,1.); }`,it=`#version 300 es
layout(location=0) in vec4 aP; layout(location=1) in float aTop; ${S} uniform float uGap, uTall, uNow, uShown;
out float vAt, vUp, vD; out vec2 vXY;
void main(){ float late=max(0.,aP.w-uGap); vAt=aP.w; vUp=aTop*late*uTall; vXY=aP.xy;
  gl_Position=place(vec3(aP.xy,aP.z*uRelief+vUp+.4)); vD=gl_Position.w*uEye; }`,st=`#version 300 es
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
}`,E=y=>[1,3,5].map(e=>parseInt(y.slice(e,e+2),16)/255),U={ground:E("#F4F6FA"),line:E("#64748B"),plain:E("#D8E1EC"),campus:E("#B7C6DB"),used:E("#3B5BDB"),shade:[.64,.71,.85],warm:[1.01,1,.985],dimmed:E("#2A3A68"),accent:E("#1D4ED8"),late:E("#DC2626"),hot:E("#FF9C8E"),ride:E("#007765"),bus:E("#8534AC")},C={ground:E("#0D1120"),line:E("#5670B0"),plain:E("#1B2340"),campus:E("#303D66"),used:E("#7EA8FF"),shade:[.42,.48,.66],warm:[1.25,1.3,1.45],dimmed:E("#161D38"),accent:E("#72ACFF"),late:E("#FF6152"),hot:E("#FFC0B4"),ride:E("#51EDC9"),bus:E("#DFAAFF")};function nt(y){const e=y.reduce((i,[s,n],r)=>{const[l,c]=y[(r+1)%y.length];return i+s*c-l*n},0),t=y.map((i,s)=>s),o=[];e<0&&t.reverse();const a=(i,s,n)=>(s[0]-i[0])*(n[1]-i[1])-(s[1]-i[1])*(n[0]-i[0]);for(let i=y.length*y.length;t.length>2&&i;i--){const s=t.findIndex((r,l)=>{const[c,u,h]=[t.at(l-1),t[l],t[(l+1)%t.length]].map(f=>y[f]);return a(c,u,h)>0&&t.every(f=>[c,u,h].includes(y[f])||!(a(c,u,y[f])>=0&&a(u,h,y[f])>=0&&a(h,c,y[f])>=0))}),n=Math.max(0,s);o.push(t.at(n-1),t[n],t[(n+1)%t.length]),t.splice(n,1)}return o}class O{constructor(e,t){w(this,"programs");w(this,"ground");w(this,"blocks",null);w(this,"ball");w(this,"coach");w(this,"route",null);w(this,"curtain",null);w(this,"plan");w(this,"way");w(this,"ride");w(this,"wayBuffer");w(this,"shadow");w(this,"shadowBuffer");w(this,"shadowSize",0);w(this,"kinds",new Map);w(this,"places",new Map);w(this,"drawn",[]);w(this,"pieces",[]);w(this,"folds",[]);w(this,"width",1);w(this,"height",1);w(this,"quality",0);w(this,"lost",!1);this.canvas=e,this.gl=t,e.addEventListener("webglcontextlost",()=>{this.lost=!0},{once:!0}),this.programs={terrain:this.program(W,$),block:this.program(Y,q),blockDepth:this.program(K,N),limb:this.program(Z,Q),limbDepth:this.program(j,N),coach:this.program(J,et),coachDepth:this.program(tt,N),way:this.program(ot,at),curtain:this.program(it,st)},this.ground=this.terrain(),this.ball=this.capsule(),this.coach=this.box([1.2,.4,.39],.54,.1),this.plan=this.drawPlan(),this.way=this.texture(R,P),this.ride=this.texture(R,P),this.wayBuffer=t.createFramebuffer(),t.bindFramebuffer(t.FRAMEBUFFER,this.wayBuffer),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,this.way,0),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT1,t.TEXTURE_2D,this.ride,0),t.drawBuffers([t.COLOR_ATTACHMENT0,t.COLOR_ATTACHMENT1]),this.shadowBuffer=t.createFramebuffer(),this.sizeShadow(2048),t.bindFramebuffer(t.FRAMEBUFFER,null)}static create(e){const t=e.getContext("webgl2",{alpha:!1,antialias:!0,powerPreference:"low-power",stencil:!1});if(!t)return null;try{return new O(e,t)}catch(o){return console.warn("[campus] 재생 화면을 만들지 못해 기본 지도로 보여 줍니다.",o),null}}destroy(){var e;(e=this.gl.getExtension("WEBGL_lose_context"))==null||e.loseContext(),this.lost=!0}resize(e,t){const o=[Math.min(1.5,devicePixelRatio||1),1,.8][this.quality];this.width=e,this.height=t;const a=Math.round(e*o),i=Math.round(t*o);(this.canvas.width!==a||this.canvas.height!==i)&&(this.canvas.width=a,this.canvas.height=i),this.sizeShadow(this.quality?1024:2048)}program(e,t){const{gl:o}=this,a=o.createProgram();for(const[s,n]of[[o.VERTEX_SHADER,e],[o.FRAGMENT_SHADER,t]]){const r=o.createShader(s);if(o.shaderSource(r,n),o.compileShader(r),!o.getShaderParameter(r,o.COMPILE_STATUS)&&!o.isContextLost())throw new Error(o.getShaderInfoLog(r)??"shader");o.attachShader(a,r),o.deleteShader(r)}if(o.linkProgram(a),!o.getProgramParameter(a,o.LINK_STATUS))throw new Error(o.getProgramInfoLog(a)??"link");const i={};for(let s=0;s<o.getProgramParameter(a,o.ACTIVE_UNIFORMS);s++){const n=o.getActiveUniform(a,s).name;i[n]=o.getUniformLocation(a,n)}return{id:a,at:i}}mesh(e,t,o,a=0){const{gl:i}=this,s=i.createVertexArray(),n=t.reduce((c,u)=>c+u)*4,r=e instanceof Float32Array?e:new Float32Array(e);i.bindVertexArray(s),i.bindBuffer(i.ARRAY_BUFFER,i.createBuffer()),i.bufferData(i.ARRAY_BUFFER,r,i.STATIC_DRAW);let l=0;return t.forEach((c,u)=>{i.enableVertexAttribArray(u),i.vertexAttribPointer(u,c,i.FLOAT,!1,n,l),a&&i.vertexAttribDivisor(u,a),l+=c*4}),o&&(i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,i.createBuffer()),i.bufferData(i.ELEMENT_ARRAY_BUFFER,o,i.STATIC_DRAW)),i.bindVertexArray(null),{vao:s,count:o?o.length:r.length*4/n}}box(e,t,o){const a=[],i=e.map(n=>[0,.3,.65,1].map(r=>-n+o*r).concat([1,.65,.3,0].map(r=>n-o*r))),s=n=>{const r=n.map((u,h)=>Math.max(o-e[h],Math.min(e[h]-o,u))),l=n.map((u,h)=>u-r[h]),c=Math.hypot(...l);a.push(...r.map((u,h)=>u+l[h]/c*o+(h===2?t:0)),...l.map(u=>u/c))};for(const n of[0,1,2])for(const r of[-1,1])for(let l=0;l<7;l++)for(let c=0;c<7;c++)for(const[u,h]of[[0,0],[1,0],[0,1],[1,0],[1,1],[0,1]]){const f=[0,0,0],p=(n+1)%3,x=(n+2)%3;f[n]=e[n]*r,f[p]=i[p][l+u],f[x]=i[x][c+h],s(f)}return this.mesh(a,[3,3])}drop(e){e&&this.gl.deleteVertexArray(e.vao)}texture(e,t){const{gl:o}=this,a=o.createTexture();o.bindTexture(o.TEXTURE_2D,a),o.texStorage2D(o.TEXTURE_2D,1,o.RGBA8,e,t);for(const[i,s]of[[o.TEXTURE_MIN_FILTER,o.LINEAR],[o.TEXTURE_MAG_FILTER,o.LINEAR],[o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE],[o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE]])o.texParameteri(o.TEXTURE_2D,i,s);return a}sizeShadow(e){if(this.shadowSize===e)return;const{gl:t}=this;this.shadowSize&&t.deleteTexture(this.shadow),this.shadowSize=e,this.shadow=t.createTexture(),t.bindTexture(t.TEXTURE_2D,this.shadow),t.texStorage2D(t.TEXTURE_2D,1,t.DEPTH_COMPONENT24,e,e);for(const[o,a]of[[t.TEXTURE_MIN_FILTER,t.LINEAR],[t.TEXTURE_MAG_FILTER,t.LINEAR],[t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE],[t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE],[t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE],[t.TEXTURE_COMPARE_FUNC,t.LEQUAL]])t.texParameteri(t.TEXTURE_2D,o,a);t.bindFramebuffer(t.FRAMEBUFFER,this.shadowBuffer),t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,this.shadow,0),t.drawBuffers([t.NONE]),t.readBuffer(t.NONE),t.bindFramebuffer(t.FRAMEBUFFER,null)}terrain(){const t=Math.floor(F/20)+1,o=Math.floor(D/20)+1,a=new Float32Array(t*o*5),i=new Uint32Array((t-1)*(o-1)*6),s=(r,l,c,u)=>[34,60].reduce((h,f)=>h+(M(r+c*f,l+u*f)-M(r-c*f,l-u*f))/(4*f),0);let n=0;for(let r=0;r<o;r++)for(let l=0;l<t;l++){const c=b.left+l*20,u=b.bottom+r*20;if(a.set([c,u,M(c,u),s(c,u,1,0),s(c,u,0,1)],(r*t+l)*5),l+1===t||r+1===o)continue;const h=r*t+l;i.set([h,h+1,h+t,h+1,h+t+1,h+t],n),n+=6}return this.mesh(a,[3,2],i)}drawPlan(){const{gl:e}=this,t=document.createElement("canvas"),o=t.getContext("2d");t.width=R,t.height=P;const a=R/F,i=P/D,s=([l,c])=>[(l-b.left)*a,(c-b.bottom)*i];o.fillStyle="#000",o.fillRect(0,0,R,P),o.globalCompositeOperation="lighter",o.lineCap=o.lineJoin="round",o.lineWidth=3,o.strokeStyle="#0f0",o.beginPath();for(const[l,c]of L.links)o.moveTo(...s(L.points[l])),o.lineTo(...s(L.points[c]));o.stroke(),o.fillStyle="#000",o.shadowColor="#f00",o.shadowOffsetX=4*R,o.shadowBlur=11;for(const{ring:l}of[..._,...z]){o.beginPath();for(const c of l){const[u,h]=s(c);o.lineTo(u-4*R,h)}o.fill()}const n=e.createTexture();e.bindTexture(e.TEXTURE_2D,n),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,e.RGBA,e.UNSIGNED_BYTE,t),e.generateMipmap(e.TEXTURE_2D),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR);const r=e.getExtension("EXT_texture_filter_anisotropic");return r&&e.texParameteri(e.TEXTURE_2D,r.TEXTURE_MAX_ANISOTROPY_EXT,4),n}capsule(){const e=[],t=[];for(let i=0;i<=8;i++)for(let s=0;s<=12;s++){const n=-Math.PI/2+Math.PI*i/8,r=2*Math.PI*s/12;if(e.push(Math.cos(n)*Math.cos(r),Math.cos(n)*Math.sin(r),Math.sin(n),i*2>=8?1:0),i<8&&s<12){const l=i*13+s,c=l+12+1;t.push(l,l+1,c,l+1,c+1,c)}}return this.mesh(e,[4],new Uint32Array(t))}setBuildings(e){const t=[];this.kinds=new Map([...e.keys()].map((a,i)=>[a,i+2])),this.places.clear();const o=(a,i,s,n)=>{const r=t.length/11,l=a.reduce((h,[f,p],x)=>{const[m,d]=a[(x+1)%a.length];return h+f*d-m*p},0),c=Math.min(...a.map(([h,f])=>M(h,f)))-i-1.5;let u=0;a.forEach((h,f)=>{const p=a[(f+1)%a.length],x=Math.hypot(p[0]-h[0],p[1]-h[1]);if(!x)return;const m=Math.sign(l)/x,d=(p[1]-h[1])*m,v=(h[0]-p[0])*m;for(const[g,T,A]of[[h,u,c],[p,u+x,c],[p,u+x,s],[h,u,c],[p,u+x,s],[h,u,s]])t.push(g[0],g[1],i,d,v,0,A,T,A,s,n);u+=x});for(const h of nt(a))t.push(a[h][0],a[h][1],i,0,0,1,s,0,s,s,n);this.places.set(a,{first:r,count:t.length/11-r})};for(const a of z)o(a.ring,a.ground,8,0);for(const a of _)o(a.ring,a.ground,e.get(a.id)??15,this.kinds.get(a.id)??1);this.drop(this.blocks),this.blocks=this.mesh(t,[3,4,4])}setLegs(e){if(e===this.drawn)return;this.drawn=e,this.drop(this.route),this.drop(this.curtain);const t=[],o=[];this.pieces=[],this.folds=[];for(const{track:a}of e){const i=t.length/10,s=o.length/5;a.forEach((n,r)=>{for(const c of[0,1])o.push(n.x,n.y,M(n.x,n.y),n.at,c);const l=a[r-1];if(l)for(const[c,u]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])t.push(l.x,l.y,n.x,n.y,l.at,n.at,n.ride?1:0,0,c,u)}),this.pieces.push({first:i,count:t.length/10-i}),this.folds.push({first:s,count:o.length/5-s})}this.route=this.mesh(t.length?t:[0],[4,4,2]),this.curtain=this.mesh(o.length?o:[0],[4,1])}use(e,t){const{gl:o}=this,{at:a}=e,{camera:i}=t,s=t.day?U:C;o.useProgram(e.id),o.uniform2f(a.uView??null,this.width,this.height),o.uniform2f(a.uOffset??null,...i.offset),o.uniform2f(a.uAt??null,i.x,i.y),o.uniform4f(a.uTurn??null,i.ch,i.sh,i.cp,i.sp);for(const[n,r]of Object.entries({uZoom:i.zoom,uEye:i.eye,uLevel:i.z,uTilt:i.tilt,uRelief:t.relief,uLit:t.lit,uDim:t.dim,uDay:Number(t.day)}))o.uniform1f(a[n]??null,r);for(const[n,r]of Object.entries({uSun:t.sun,uWarm:s.warm,uShade:s.shade,uGround:s.ground,uDimmed:s.dimmed,uAccent:s.accent,uLateColour:s.late,uRideColour:t.bus?s.bus:s.ride,uHot:s.hot,uLine:s.line,uPlain:s.plain,uCampus:s.campus,uUsed:s.used}))a[n]&&o.uniform3f(a[n],...r);return a}draw(e){const{gl:t}=this,{camera:o}=e;if(this.lost||!this.blocks)return;this.setLegs(e.legs);const a=this.pose(e),i=e.figure.seat>.5&&e.figure.size>.02;t.disable(t.DEPTH_TEST),t.enable(t.BLEND),t.blendEquation(t.MAX),t.bindFramebuffer(t.FRAMEBUFFER,this.wayBuffer),t.viewport(0,0,R,P),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.useProgram(this.programs.way.id),t.bindVertexArray(this.route.vao),e.legs.forEach((m,d)=>{const v=this.pieces[d];v.count&&(t.uniform1f(this.programs.way.at.uNow,d<e.leg?m.total:d===e.leg?e.now:0),t.uniform1f(this.programs.way.at.uGap,m.gap),t.drawArrays(t.TRIANGLES,v.first,v.count))}),t.blendEquation(t.FUNC_ADD),t.disable(t.BLEND),t.enable(t.DEPTH_TEST);const s=Math.min(1500,Math.max(450,700/o.zoom)),n=this.sunMatrix(e,s);if(e.lit>0){t.bindFramebuffer(t.FRAMEBUFFER,this.shadowBuffer),t.viewport(0,0,this.shadowSize,this.shadowSize),t.clear(t.DEPTH_BUFFER_BIT),t.enable(t.POLYGON_OFFSET_FILL),t.polygonOffset(1.5,2);const{blockDepth:m,limbDepth:d}=this.programs;t.useProgram(m.id),t.uniformMatrix4fv(m.at.uSunM,!1,n),t.uniform1f(m.at.uRelief,e.relief),t.bindVertexArray(this.blocks.vao),t.drawArrays(t.TRIANGLES,0,this.blocks.count),t.useProgram(d.id),t.uniformMatrix4fv(d.at.uSunM,!1,n),this.drawLimbs(a,d.at),i&&(t.useProgram(this.programs.coachDepth.id),t.uniformMatrix4fv(this.programs.coachDepth.at.uSunM,!1,n),this.drawCoach(e,this.programs.coachDepth.at)),t.disable(t.POLYGON_OFFSET_FILL)}const r=e.day?U:C,l=r.ground.map((m,d)=>m+(r.dimmed[d]*(e.day?1.22:.5)-m)*e.dim);t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,this.canvas.width,this.canvas.height),t.clearColor(l[0],l[1],l[2],1),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT);const c=e.veils.flatMap(([m,d])=>{const v=this.places.get(m);return v&&d>.01?[{...v,amount:d}]:[]}).sort((m,d)=>m.first-d.first),u=e.goal?_.find(m=>m.id===e.goal):void 0,h=[["uShadow",this.shadow],["uWay",this.way],["uRide",this.ride],["uPlan",this.plan]];h.forEach(([,m],d)=>{t.activeTexture(t.TEXTURE0+d),t.bindTexture(t.TEXTURE_2D,m)});const f=[.5,0,0,0,0,.5,0,0,0,0,.5,0,.5,.5,.5,1],p=rt(f,n);for(const[m,d]of[[this.programs.block,this.blocks],[this.programs.terrain,this.ground]]){const v=this.use(m,e);h.forEach(([T],A)=>{v[T]&&t.uniform1i(v[T],A)}),t.uniformMatrix4fv(v.uShadowM??null,!1,p),t.uniform1f(v.uTexel??null,2*s/this.shadowSize);const g=Math.max(60,74/o.zoom);if(t.uniform4f(v.uHere,e.at[0],e.at[1],g,1),t.uniform4f(v.uGoalAt,(u==null?void 0:u.x)??0,(u==null?void 0:u.y)??0,g*1.25,u?1:0),t.uniform2f(v.uFog,o.eye+500,o.eye+2600),t.uniform1f(v.uGoal??null,e.goal?this.kinds.get(e.goal)??-1:-1),t.uniform1f(v.uBegun??null,Number(e.late)),t.bindVertexArray(d.vao),d===this.ground)t.drawElements(t.TRIANGLES,d.count,t.UNSIGNED_INT,0);else{t.uniform1f(v.uVeil,1);let T=0;for(const{first:A,count:X}of[...c,{first:d.count,count:0}])A>T&&t.drawArrays(t.TRIANGLES,T,A-T),T=A+X}}a.length&&(t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),t.depthFunc(t.GREATER),t.depthMask(!1),this.drawTraveller(e,a,i,.5),t.depthFunc(t.LEQUAL),t.depthMask(!0),t.disable(t.BLEND),this.drawTraveller(e,a,i,0)),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),t.depthMask(!1);const x=this.use(this.programs.curtain,e);if(t.uniform1f(x.uTall,e.tall),t.bindVertexArray(this.curtain.vao),e.legs.forEach((m,d)=>{d>e.leg||m.total<=m.gap||!this.folds[d].count||(t.uniform1f(x.uGap,m.gap),t.uniform1f(x.uNow,d<e.leg?m.total:e.now),t.uniform1f(x.uShown,d<e.leg?m.total:e.shown),t.drawArrays(t.TRIANGLE_STRIP,this.folds[d].first,this.folds[d].count))}),t.depthMask(!0),c.length){const m=this.programs.block.at;t.useProgram(this.programs.block.id),t.bindVertexArray(this.blocks.vao),t.colorMask(!1,!1,!1,!1);for(const{first:d,count:v}of c)t.drawArrays(t.TRIANGLES,d,v);t.colorMask(!0,!0,!0,!0);for(const{first:d,count:v,amount:g}of c)t.uniform1f(m.uVeil,1-.84*g),t.drawArrays(t.TRIANGLES,d,v)}t.disable(t.BLEND),t.bindVertexArray(null)}sunMatrix({camera:e,sun:t,relief:o},a){const i=Math.hypot(t[0],t[1])||1,s=[-t[1]/i,t[0]/i,0],n=[-t[2]*s[1],t[2]*s[0],t[0]*s[1]-t[1]*s[0]],r=a*.45*e.sp,l=[e.x+e.sh*r,e.y+e.ch*r,e.z],c=2*a/this.shadowSize,u=m=>Math.round(m/c)*c,h=m=>m[0]*l[0]+m[1]*l[1]+m[2]*l[2],f=1400+200*o,p=1/a,x=-1/f;return[s[0]*p,n[0]*p,t[0]*x,0,s[1]*p,n[1]*p,t[1]*x,0,s[2]*p,n[2]*p,t[2]*x,0,-u(h(s))*p,-u(h(n))*p,-h(t)*x,1]}pose({figure:e,relief:t,day:o}){if(e.size<.02)return[];const a=Math.sin(e.heading),i=Math.cos(e.heading),s=e.size,n=o?U:C,r=(f,p,x,m)=>[e.x+(a*f+i*p)*s,e.y+(i*f-a*p)*s,e.z*t+x*s,m*s],l=n.accent,c=o?[.98,.93,.88]:[.92,.95,1],u=o?[.14,.2,.42]:[.52,.62,.86];if(e.seat>.5)return[-.72,.74].map(f=>({a:r(f,-.32,.15,.15),b:r(f,.32,.15,.15),tint:u}));const h=[{a:r(0,0,.52,.085),b:r(.015,0,.745,.115),tint:l},{a:r(.03,0,.925,.098),b:r(.03,0,.945,.098),tint:c},{a:r(-.135,0,.56,.075),b:r(-.125,0,.74,.08),tint:u}];for(const f of[-1,1]){const p=Math.sin(e.stride+(f>0?Math.PI:0))*e.swing,x=Math.max(0,Math.cos(e.stride+(f>0?Math.PI:0)))*e.swing,m=p*.62,d=m-.25*e.swing-x*.85,v=[Math.sin(m)*.23,.485-Math.cos(m)*.23],g=[v[0]+Math.sin(d)*.22,v[1]-Math.cos(d)*.22];h.push({a:r(0,f*.055,.485,.062),b:r(v[0],f*.055,v[1],.052),tint:u},{a:r(v[0],f*.055,v[1],.052),b:r(g[0],f*.055,g[1],.042),tint:u},{a:r(g[0],f*.055,g[1],.042),b:r(g[0]+.06,f*.055,g[1]-.005,.034),tint:c},{a:r(0,f*.145,.755,.042),b:r(-p*.24,f*.175,.525,.036),tint:l})}return h}drawTraveller(e,t,o,a){const i=this.use(this.programs.limb,e);if(this.gl.uniform1f(i.uGhost,a),(!o||!a)&&this.drawLimbs(t,i,e),!o)return;const s=this.use(this.programs.coach,e);this.gl.uniform1f(s.uGhost,a),this.drawCoach(e,s)}drawCoach({figure:e,relief:t},o){const{gl:a}=this;a.uniform4f(o.uStand,e.x,e.y,e.z*t,e.heading),a.uniform1f(o.uSize,e.size),a.bindVertexArray(this.coach.vao),a.drawArrays(a.TRIANGLES,0,this.coach.count)}drawLimbs(e,t,o){const{gl:a}=this;a.bindVertexArray(this.ball.vao);for(const{a:i,b:s,tint:n}of e)a.uniform4f(t.uA,...i),a.uniform4f(t.uB,...s),o&&a.uniform3f(t.uTint,...n),a.drawElements(a.TRIANGLES,this.ball.count,a.UNSIGNED_INT,0)}}function rt(y,e){return Array.from({length:16},(t,o)=>[0,1,2,3].reduce((a,i)=>a+y[i*4+o%4]*e[(o>>2)*4+i],0))}function dt(y,e){const t=Math.PI/180,o=e?288:105,a=37.46*t,i=2*Math.PI*(o-81)/364,s=9.87*Math.sin(2*i)-7.53*Math.cos(i)-1.5*Math.sin(i),n=23.45*t*Math.sin(i),r=((y+s+4*(126.95-135))/4-180)*t,l=Math.asin(Math.sin(a)*Math.sin(n)+Math.cos(a)*Math.cos(n)*Math.cos(r)),c=Math.atan2(Math.sin(r),Math.cos(r)*Math.sin(a)-Math.tan(n)*Math.cos(a))+Math.PI,u=Math.max(11*t,l);return[Math.sin(c)*Math.cos(u),Math.cos(c)*Math.cos(u),Math.sin(u)]}export{O as ReplayStage,dt as sunOver};
