import{Et as e,I as t,K as n,L as r,T as i,W as h,a,bt as y,c,dt as l,f,gt as d,i as u,it as p,n as m,o,pt as g,q as _,r as b,s,v,w,x}from"./index-BOftIHYY.js";import{n as C,t as S}from"./meshopt_decoder.module-DxQSE4eI.js";var T=`
  uniform float uWalk,uTime,uBead,uWidth,uHeight,uWorld;
  uniform sampler2D uGrain;
  uniform vec3 uFoot[7];
  float clamp1(float x){return clamp(x,0.,1.);}
  float sq(float x){return x*x;}
  float deck(float x){return -.006*x*x;}
  vec4 fleck(vec2 p){return texture2D(uGrain,p/256.);}
  float n(vec2 p) {
    vec2 f=fract(p);
    return fleck(floor(p)+f*f*(3.-2.*f)+.5).x*2.-1.;
  }
`,E=`
  ${b}
  // Linear output with a soft shoulder. Pigments authored in sRGB are
  // linearized at the point of use. Keep the projective source untouched.
  vec3 finishInk(vec3 light){
    vec3 high=max(vec3(0.),light-.77);
    light=min(light,vec3(.77))+.23*high/(high+.23);
    vec2 p=gl_FragCoord.xy;
    float grain=dot(fleck(p).rgb-.5,vec3(.075,.064,.074));
    return resolveColor(light*(1.+grain)+grain*.009);
  }
`,D=`
  varying vec3 vWorld,vNormal,vRest;
  varying vec4 vDye;
  varying float vMaterial,vDirect;
`,O=`
  ${u}
  ${T}
  ${D}
  attribute vec4 _dye;
  attribute vec4 _cut;
  void main(){
    vec3 p=(modelMatrix*vec4(position,1.)).xyz;
    vRest=p;
    vNormal=normalize(mat3(modelMatrix)*normal);
    vDye=_dye;
    vec3 kind=floor(_cut.xyz*21.25+.5);
    vMaterial=kind.x;
    vDirect=_cut.w;
    if(kind.y>.5 && kind.y<7.5){
      // Full stride with a planted foot on each half. The swing passes the
      // stance leg and eases into the next step. The sandal follows the deck.
      int i=int(kind.y)-1;
      vec3 actor=uFoot[i];
      float stride=actor.y;
      float local=0.,lift=0.;
      float h=p.y-deck(p.x);
      float weight=1.-clamp1((h-.106)/.63);
      float phase=fract(uWalk*2.);
      float bob=sq(sin(3.14159*phase));
      if(kind.z>.5){
        float phaseA=kind.z==1.?0.:.5;
        float stepTime=fract(uWalk+phaseA);
        float swing=clamp1(stepTime*2.-1.);
        float planted=min(1.,stepTime*2.);
        local=(step(1.5,kind.z)-planted+swing*swing*(3.-2.*swing))*stride*.5*weight;
        lift=sin(swing*3.14159)*(.088+.05*step(2.5,kind.y))*weight;
        lift+=.026*(1.-weight)*sin(swing*3.14159);
      } else if(kind.x==4. && h<1.1) {
        float skirt=1.-smoothstep(.23,.89,h);
        if(kind.y<2.5) {
          float fold=1.-smoothstep(.21,.56,h);
          p.x+=(p.x-actor.x+stride*uWalk)*fold*.24*abs(cos(6.283185*uWalk));
          p.z+=(p.z-(i==0?-.7939:.4264))*fold*.088;
        }
        p.z+=skirt*.018*sin(15.*p.x+uWalk*12.+uTime*1.8);
        p.x+=skirt*.014*sin(15.*p.z+uWalk*12.+uTime*1.8);
      }
      float base=actor.x-stride*uWalk;
      float old=mix(deck(base),deck(p.x),weight);
      p.x+=stride*uWalk+local;
      p.z+=actor.z*(uWalk+local/stride);
      p.y+=mix(deck(actor.x),deck(p.x),weight)-old+lift;
      p.y+=smoothstep(.20,.88,h)*.032*bob;
    } else if(kind.y==8. || (p.y<-3.9 && p.z<-15. && p.z>-29. && p.x>2. && p.x<12.)){
      p.y+=sin(uTime*1.46)*.026;
    }
    // A portrait woodcut can show the feet of piles far below the horizon.
    // Use a local displacement only in the returning view, before parallax.
    #ifdef PILES
      p.y-=(1.-uWorld)*smoothstep(.3,4.27,-p.y)*smoothstep(-6.,6.,p.x)*3.65;
    #endif
    vWorld=p;
    gl_Position=projectionMatrix*viewMatrix*vec4(resolveVertex(p),1.);
  }
`,k=`
  ${T}
  ${E}
  ${D}
  const vec3 line=vec3(.003,.010,.027);
  const vec3 key=vec3(.338,.564,-.753);
  void main(){
    vec3 P=vWorld, p=vRest, V=normalize(cameraPosition-P);
    vec3 N=normalize(vNormal);
    vec3 pigment=pow(max(vDye.rgb,vec3(.001)),vec3(2.17));
    float m=floor(vMaterial+.5), occ=vDye.a;
    vec2 uv=p.xz+p.y*vec2(.671,.893);
    float wash=n(uv*6.)+.42*n(uv*21.);
    float fine=fleck(uv*133.).z-.5;
    float distanceToEye=length(P-cameraPosition);
    float facing=abs(dot(N,V));
    vec3 lit;
    #ifdef BANK
      float shade=dot(N,key)*.14+.94;
      float fog=smoothstep(19.,72.,distanceToEye)*.5;
      if(m==7.) {
        lit=pigment*vec3(.925,.814,.608);
        fog*=.44;
      } else {
        lit=pigment*shade*(1.+.14*wash+.21*fine);
        lit*=.86+.17*smoothstep(-4.,1.,p.y);
        if(m>9.5)lit*=.82+.21*smoothstep(-.21,.32,N.y);
      }
      vec3 haze=mix(vec3(.088,.159,.207),vec3(.446,.538,.55),smoothstep(-3.,9.,P.y)*.83);
      lit=mix(lit,haze,fog);
    #else
      if(!gl_FrontFacing)N=-N;
      float direct=max(0.,dot(key,N));
      float paper=1.-step(.45,abs(m-3.));
      float silk=1.-step(.45,abs(m-4.));
      float skin=1.-step(.45,abs(m-5.));
      float wet=1.-step(.45,abs(m-2.));
      float board=1.-step(.45,abs(m-9.));
      float footShade=1.,held=1.,shadow=1.;
      if(m==9. && N.y>.1) {
        // The pillars and three rails cast long stripes over the planks.
        float z=(P.z+2.24);
        float shadowX=P.x+z*.449;
        float head=z*.749+deck(P.x)-deck(shadowX);
        float dp=abs(fract(shadowX/1.09+.5)-.5)*1.09;
        float rail=min(abs(head-.826)-.068,min(abs(head-.463)-.046,abs(head-.095)-.05));
        float blocker=min(dp-.075,rail);
        float pen=.016+.075*clamp1(z);
        held=mix(.068,1.,smoothstep(-pen,pen,blocker)+
          (1.-smoothstep(-pen,pen,blocker))*smoothstep(.84,.97,head));
        for(int i=0;i<7;i++){
          vec2 d=P.xz-vec2(uFoot[i].x,i==0?-.7939:i==1?.4264:i==2?-1.1229:i==3?-.309:i==4?-.8202:i==5?-1.457:-1.322);
          d.y-=uFoot[i].z*uWalk;
          float stepLength=abs(uFoot[i].y)*.25;
          float stepTime=fract(2.*uWalk);
          vec2 under=d*vec2(1.9,3.6);
          footShade*=1.-.48*exp(-dot(under,under));
          float sole=d.x-stepLength*(1.-2.*stepTime)*sign(uFoot[i].y);
          footShade*=1.-.65*exp(-sq(sole*6.)-sq(d.y*7.));
          vec2 projection=d+vec2(.425,-.85);
          float size=i==0||i==1||i==4?.67:.41;
          shadow*=.10+.90*smoothstep(.03,size+.24,length(projection));
        }
        float grain=n(p.xz*vec2(179.,4.9)+wash*.14)+.63*n(p.xz*vec2(850.,23.));
        pigment*=1.+grain*.19;
        float edge=abs(fract((p.x+.1515)/.303)-.5);
        float seam=smoothstep(.461,.50,edge);
        pigment=mix(pigment,line,.80*seam);
        pigment+=vec3(.061,.051,.029)*smoothstep(.44,.47,edge)*(1.-seam);
      }
      float sun=direct*vDirect*held*shadow;
      vec3 sky=mix(vec3(.126,.169,.266),vec3(.527,.636,.791),N.y*.5+.5);
      float light=mix(1.,.49,paper+silk*.29+skin*.51);
      vec3 bounce=vec3(.29,.112,.041)*max(0.,-N.y+.17)*smoothstep(-.15,.4,P.y);
      lit=pigment*((sky+bounce)*(.61+.39*occ)+sun*vec3(1.06,.806,.55)*light);
      lit+=pigment*(paper*.41+skin*.121+silk*.07);
      lit*=.39+occ*.61;
      lit*=1.+(.12+.069*silk)*wash*(1.-skin*.85)+.21*fine*(1.-skin*.75);
      if(m==0.)lit=pigment*.85;
      if(m==8.)lit=pigment*1.52;
      // White sheen hugs the lacquer, wet seams and oiled folds. The
      // shoreline is lighter at the horizon so reflections stretch toward it.
      vec3 R=reflect(-V,N);
      float spec=pow(max(0.,dot(R,key)),36.+183.*wet+37.*board);
      float water=smoothstep(-.26,.37,wash+.24*fine)*board;
      float fres=pow(1.-facing,3.);
      float horizon=exp(-sq((R.y-.09+wash*.053)*4.8));
      float glimmer=(.74*board+1.05*wet+.26*paper+.11*silk+.25*skin);
      lit+=vec3(1.,.78,.49)*spec*(.8+wet*1.8)*glimmer*held*shadow*vDirect;
      lit+=vec3(.77,.90,1.)*horizon*(.032+.78*fres)*(.128+water*.45+wet*.36)*glimmer;
      lit+=vec3(.104,.159,.18)*water*pow(1.-facing,1.65);
      // Grazing lacquer reflects pale sky in long brush-shaped highlights.
      float varnish=smoothstep(.24,.81,N.y)*(.74+.26*sin(uv.x*128.));
      lit+=wet*vec3(1.,.61,.31)*(.035+.27*fres)*varnish;
      lit+=silk*vec3(.049,.093,.102)*max(.0,.22+wash*.4)*sq(1.-facing);
      lit*=footShade*(1.-board*.29*(1.-held*shadow));
      float contour=1.-smoothstep(.105,.249,facing-.049*wash);
      lit=mix(lit,line,contour*(.83-.77*board-.42*wet));
      lit=mix(lit,vec3(.112,.185,.232),.38*smoothstep(12.,31.,distanceToEye));
    #endif
    gl_FragColor=vec4(finishInk(lit),1.);
    #include <colorspace_fragment>
  }
`,A=`
  float canopy(vec2 p,vec2 slope,vec2 center,float h,float r,float tilt) {
    vec2 q=p+h*slope-center;
    float d=length(q);
    float hit=h-d*.62+q.x*tilt;
    d=length(p+hit*slope-center);
    return d<r?hit:-5.;
  }
  float cover(vec2 p,vec2 slope){
    float bob=.032*sq(sin(6.28318*uWalk));
    vec2 a=vec2(uFoot[0].x-.489,-1.02-.2*uWalk);
    vec2 b=vec2(uFoot[1].x-.602,.337+.11017*uWalk);
    vec2 c=vec2(uFoot[4].x+.395,-.947-.031*uWalk);
    float h=canopy(p,slope,a,1.824+deck(uFoot[0].x)+bob,.574,.25);
    h=max(h,canopy(p,slope,b,2.058+deck(uFoot[1].x)+bob,.649,.25));
    h=max(h,canopy(p,slope,c,2.208+deck(uFoot[4].x)+bob,.923,-.11));
    return h;
  }
`,j=`
  ${T}
  ${A}
  attribute vec4 seed;
  varying vec2 vShape;
  varying vec4 vColor;
  void main(){
    bool dark=seed.w<.41;
    float jitter=fract(seed.w*713.71);
    vec2 slope=dark?vec2(.366,.071):vec2(.169,.17);
    slope.x+=.036*(jitter-.5);
    float cycle=fract(seed.z-uTime*(.286+.174*jitter));
    float y=cycle*20.-4.26;
    float len=(.33+fract(seed.w*32.89)*.936)*(dark?1.82:.717);
    float ground=-4.27;
    vec2 a=seed.xy;
    if(abs(a.y)<3. && abs(a.x)<23.) {
      vec2 deckHit=a+slope*deck(a.x);
      if(abs(deckHit.y)<2.38)ground=deck(deckHit.x);
      if(abs(abs(a.y+slope.y*(deck(a.x)+.86))-2.24)<.09)ground=deck(a.x)+.89;
      ground=max(ground,cover(a,slope));
    }
    float bottom=max(y,ground);
    float vertical=mix(bottom,y+len,position.y);
    vec3 p=vec3(a.x+slope.x*vertical,vertical,a.y+slope.y*vertical);
    vec4 lens=viewMatrix*vec4(p,1.);
    float dist=-lens.z;
    vec4 clip=projectionMatrix*lens;
    vec3 velocity=mat3(viewMatrix)*vec3(slope.x,1.,slope.y);
    vec2 delta=velocity.xy*dist+lens.xy*velocity.z;
    vec2 side=normalize(vec2(-delta.y,delta.x));
    float w=clamp((.86+.68*jitter)*uHeight/678.,.73,2.42);
    clip.xy+=position.x*side*w*clip.w/vec2(uWidth,uHeight);
    gl_Position=clip;
    if(y+len<=ground||dist<.23)gl_Position=vec4(4.,4.,4.,1.);
    float alpha=(dark?.34:.41)*(.52+.56*jitter)*smoothstep(.33,1.8,dist);
    alpha*=smoothstep(.0,.16,cycle)*(1.-smoothstep(.91,1.,cycle));
    alpha*=smoothstep(.01,.22,uWorld);
    alpha*=.94-.67*smoothstep(.06,.67,uBead);
    vShape=position.xy;
    vColor=vec4(dark?vec3(.003,.009,.018):vec3(.83,.91,.862),alpha);
  }
`,M=`
  varying vec2 vShape;
  varying vec4 vColor;
  void main(){
    float f=vShape.y;
    gl_FragColor=vec4(vColor.rgb,vColor.a*(1.-.81*abs(vShape.x))*(4.*f*(1.-f)));
    #include <colorspace_fragment>
  }
`,N=`
  ${T}
  ${A}
  attribute vec4 seed;
  varying vec4 vColor;
  void main(){
    vec2 q=seed.xy;
    bool river=abs(q.y)>3.;
    float phase=fract(seed.z+uTime*(1.5+seed.w*1.85));
    float radius=mix(.022,.076,seed.w)*(river?4.1:1.);
    float h=deck(q.x)+.005;
    float center=river?-4.246:h;
    float front=phase*(2.-phase);
    vec3 p=vec3(q.x,center,q.y);
    if(abs(position.z)<.5){
      p.xz+=position.xy*radius*front;
    } else {
      float f=clamp1(phase*2.6-position.y*.213);
      vec3 dir=vec3(cos(position.x),0.,sin(position.x));
      p+=dir*radius*sqrt(f)+vec3(0.,f*(1.-f)*radius*4.38,0.);
      p.xz+=vec2(-dir.z,dir.x)*position.z*.0038;
    }
    vec4 lens=viewMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*lens;
    if(!river && cover(q,vec2(.162,.145))>.1)gl_Position=vec4(4.,4.,4.,1.);
    float opacity=(1.-smoothstep(5.,13.,-lens.z))*smoothstep(.01,.22,uWorld)*(1.-phase)*(river?.58:.96);
    if(abs(position.z)>.5 && (phase>.396||river))opacity=0.;
    vColor=vec4(mix(vec3(.446,.84,.96),vec3(.987,.844,.66),seed.w),opacity);
  }
`,P=`
  varying vec4 vColor;
  void main(){
    gl_FragColor=vColor;
    #include <colorspace_fragment>
  }
`;function F({uniforms:e,random:t},r){let h={transparent:!0,forceSinglePass:!0,side:2,depthWrite:!1,toneMapped:!1,blending:5,blendSrc:204,blendDst:205,blendSrcAlpha:200,blendDstAlpha:201},a=new i;a.setAttribute(`position`,new x([-1,0,0,1,0,0,-1,1,0,1,1,0],3)),a.setIndex([0,1,2,2,1,3]);let y=[];for(let e=0;e<(r?6900:12300);e++){let n=e%3==0;y.push((t()-.5)*(n?19:59)-1,(t()-.5)*(n?12:52)-1,t(),t())}a.setAttribute(`seed`,new w(new Float32Array(y),4));let c=new n(a,new d({...h,uniforms:e,vertexShader:j,fragmentShader:M})),l=new i,f=[],u=[];for(let e=0;e<2;e++)for(let t=0;t<=7;t++){let n=e*Math.PI+t*.33,r=f.length/3;for(let e of[.88,1])f.push(e*Math.cos(n),e*Math.sin(n),0);t>0&&u.push(r-2,r-1,r,r,r-1,r+1)}for(let e=0;e<3;e++){let t=f.length/3;for(let t of[0,1])for(let n of[-1,1])f.push(.2+e*2.4,t,n);u.push(t,t+1,t+2,t+2,t+1,t+3)}l.setAttribute(`position`,new x(f,3)),l.setIndex(u);let p=[];for(let e=0;e<(r?360:755);e++){let n=e%3==2;p.push((t()-.5)*(n?34:17)-1,n?-3-t()*22:(t()-.5)*4.28,t(),t())}l.setAttribute(`seed`,new w(new Float32Array(p),4));let m=new n(l,new d({...h,uniforms:e,vertexShader:N,fragmentShader:P}));return c.name=`Crossing blocks of rain`,m.name=`Rain on cedar and water`,m.frustumCulled=c.frustumCulled=!1,c.renderOrder=5,m.renderOrder=4,[c,m]}var I=`
  ${T}
  ${u}
  varying vec3 vNormal,vLocal,vEye;
  void main(){
    vec3 p=position;
    float taper=.26-.21*smoothstep(.0,.55,uBead);
    p.xz*=1.-p.y*taper;
    p.y*=1.+.16*smoothstep(.0,.16,uBead)*(1.-smoothstep(.16,.58,uBead));
    vLocal=p;
    vNormal=normalize(vec3(normal.x,normal.y+taper*(1.-normal.y*normal.y),normal.z));
    vec3 P=(modelMatrix*vec4(p,1.)).xyz;
    vEye=cameraPosition-P;
    gl_Position=projectionMatrix*viewMatrix*vec4(resolveVertex(P),1.);
  }
`,L=`
  ${T}
  ${E}
  uniform float uPortal;
  varying vec3 vNormal,vLocal,vEye;
  void main(){
    vec3 N=normalize(vNormal),V=normalize(vEye);
    vec3 R=reflect(-V,N);
    float e=abs(dot(N,V));
    float y=vLocal.y+.18*(1.-e);
    float f=smoothstep(.44,.96,uBead);
    vec3 base=mix(vec3(.012,.037,.094),vec3(.047,.31,.43),smoothstep(.06,1.,y));
    base=mix(base,vec3(.129,.548,.664),1.-smoothstep(-.84,-.23,y));
    base=mix(base,vec3(.964,.44,.054),1.-smoothstep(-.73,-.51,y+.061*N.z));
    base=mix(base,vec3(.011,.035,.071),1.-smoothstep(-.99,-.85,y));
    float grove=n(R.xz*7.)*.29+.14*n(R.xz*19.);
    vec3 garden=mix(vec3(.026,.11,.127),vec3(.265,.55,.29),smoothstep(-.82,.61,R.y+grove));
    garden+=vec3(.58,.304,.18)*(1.-smoothstep(.04,.18,abs(y+.4+grove*.14)));
    base=mix(base,garden,f);
    base+=vec3(.57,.84,1.)*pow(1.-e,4.);
    base*=smoothstep(.0,.129,e);
    float sparkle=pow(max(0.,dot(R,normalize(vec3(-.45,.81,-.374)))),76.);
    float glint=pow(max(0.,dot(R,normalize(vec3(.41,-.81,.56)))),109.);
    float rim=pow(max(0.,dot(R,normalize(vec3(.43,.59,.69)))),43.);
    base+=vec3(1.,.938,.75)*(2.8*sparkle+1.7*glint);
    base+=vec3(.66,.84,1.)*rim;
    gl_FragColor=vec4(finishInk(base),1.-uPortal);
    #include <colorspace_fragment>
  }
`,R=`
  ${T}
  ${u}
  varying vec3 vPoint;
  void main(){
    vec3 p=(modelMatrix*vec4(position,1.)).xyz;
    vPoint=p;
    #ifdef WATER
      p.y-=(1.-uWorld)*smoothstep(-6.,6.,p.x)*3.65*smoothstep(-.8,1.5,p.z);
    #endif
    gl_Position=projectionMatrix*viewMatrix*vec4(resolveVertex(p),1.);
  }
`,z=`
  ${T}
  ${E}
  varying vec3 vPoint;
  void main(){
    vec3 dir=normalize(vPoint-cameraPosition);
    vec2 p=vec2(dir.x*6.6-dir.z*4.5,dir.y*26.);
    float cloud=n(p)+.49*n(p*2.13)+.26*n(p*5.67)+.22*n(vPoint.xz*.284);
    float cut=n(vec2(p.x*4.,p.y*13.))+.38*n(p*24.)+.56*n(vPoint.xz*.115);
    float b=dir.y+cloud*.026+cut*.007+.237*(1.-uWorld);
    float sun=pow(max(0.,dot(dir,vec3(.47,.12,-.874))),7.);
    vec3 c=mix(vec3(.89,.78,.599),vec3(.216,.357,.435),smoothstep(-.012,.22,b));
    c=mix(c,vec3(.014,.065,.114),smoothstep(.127,.342,b));
    c=mix(c,vec3(.004,.016,.039),smoothstep(.264,.456,b));
    c+=vec3(.016,.028,.057)*smoothstep(.463,.794,b);
    c+=vec3(.94,.48,.152)*sun*exp(-sq((b-.07)*9.));
    c*=1.+.13*cloud+.083*cut+.17*(fleck(p*vec2(121.,22.)).z-.5);
    c*=1.-.14*smoothstep(.45,.54,n(vec2(p.x*1.38,p.y*8.1))+.14*cut);
    gl_FragColor=vec4(finishInk(c),1.);
    #include <colorspace_fragment>
  }
`,B=`
  ${T}
  ${E}
  varying vec3 vPoint;
  void main(){
    vec3 V=normalize(cameraPosition-vPoint);
    vec2 p=vPoint.xz;
    float t=uTime;
    vec2 q=mat2(.85,.527,-.527,.85)*p;
    float wave=n(q*vec2(.41,2.13)+.19*t)+.46*n(q*vec2(.87,5.38)-t*.18);
    float s=n(q*vec2(1.57,11.)+vec2(.0,wave*1.43)+.41*t);
    float white=n(q*vec2(2.14,41.)+s*.52-.74*t);
    float flicker=smoothstep(.50,.84,s+.48*white);
    vec3 c=mix(vec3(.008,.047,.115),vec3(.074,.33,.389),smoothstep(.4,11.,abs(p.y)+wave));
    c=mix(c,vec3(.261,.613,.582),smoothstep(8.,22.,abs(p.y)+wave));
    c=mix(c,vec3(.114,.221,.286),smoothstep(17.,59.,abs(p.y)+wave*3.));
    c*=1.+.106*wave+.105*s+.073*white;
    float glow=exp(-sq((q.x-1.2)/9.))*smoothstep(6.,15.,-p.y);
    c+=vec3(.43,.26,.135)*glow*(.5+.5*wave+.09*s);
    c+=vec3(.93,.722,.381)*flicker*glow;
    c+=vec3(.117,.184,.19)*smoothstep(.64,.81,white+.2*s);
    // Contact darkening and broken mirror of the pier pairs and raft.
    vec2 r=p+vec2(wave,s)*.043;
    vec2 d=vec2(abs(mod(r.x+1.1,2.2)-1.1),abs(abs(r.y)-2.2));
    c*=.53+.47*smoothstep(.31,.97,length(d));
    float depth=(abs(r.y)-2.23)/max(.05,abs(V.z))*sign(V.z*r.y);
    float x=r.x-V.x*depth+wave*.118;
    float beam=abs(mod(x+1.1,2.2)-1.1);
    float y=-4.27+V.y*depth-deck(x);
    if(depth>0. && y<1. && abs(x)<22.){
      float timber=max(1.-smoothstep(.27,.51,beam),1.-smoothstep(.13,.27,abs(beam-abs(y+1.94))));
      timber=max(timber,smoothstep(-.6,-.21,y));
      c=mix(c,mix(vec3(.014,.018,.032),vec3(.287,.072,.026),smoothstep(0.,.45,y)),timber*.47);
    }
    vec2 boat=mat2(.638,-.77,.77,.638)*(r-vec2(7.08,-22.38));
    c*=1.-.51*(1.-smoothstep(5.94,6.67,abs(boat.x)))*(1.-smoothstep(.47,1.18,abs(boat.y)+s*.15));
    gl_FragColor=vec4(finishInk(c),1.);
    #include <colorspace_fragment>
  }
`,V=[[-2.8296,-.7939,-1.239,-.2],[-3.08,.4264,-.876785,.11017],[-.311,-1.1229,-1.27,-.099],[1.984,-.309,.884,-.031],[2.1381,-.8202,.884,-.031],[2.336,-1.457,.884,-.031],[6.199,-1.322,-1.018,.164]],H=async i=>{let{scene:u}=await new C().setMeshoptDecoder(S).loadAsync(i.asset(`edo.glb`));u.name=`Edo`;let b=function(n){let i=71298,h=()=>((i=Math.imul(i,1664525)+0x3c6ef35f>>>0)>>>8)/16777216,a=new Uint8Array(262144);for(let e=0;e<a.length;e++)a[e]=h()*256;let y=new v(a,256,256,l);return y.wrapS=y.wrapT=g,y.generateMipmaps=y.needsUpdate=!0,y.magFilter=t,y.minFilter=r,{random:h,uniforms:{...m(n.source),uGrain:{value:y},uWalk:{value:0},uTime:{value:0},uBead:{value:0},uWidth:{value:1},uHeight:{value:1},uWorld:{value:1},uFoot:{value:Array.from({length:7},()=>new e)}}}}(i),{uniforms:w}=b,x=new Set,T=e=>new d({uniforms:w,vertexShader:O,fragmentShader:k,side:2,toneMapped:!1,defines:e}),E=T({}),D=T({PILES:1}),A=T({BANK:1});u.traverse(e=>{e instanceof n&&(x.add(e.material),e.material=e.name.startsWith(`bank`)?A:e.name===`pier`?D:E,e.name===`travelers`&&(e.frustumCulled=!1))}),x.forEach(e=>e.dispose());let j=function(e){let t={value:0},r=t=>new d({uniforms:{...e.uniforms,uPortal:t},vertexShader:I,fragmentShader:L,toneMapped:!1,transparent:!1,blending:0}),i=new n(new y(1,40,28),r(t));i.name=`Through the Canvas`;let c=new n(new y(1,16,12),r({value:0})),l=new n(new y(1,12,10),c.material);return{objects:[i,c,l],update:(e,n,r,y)=>{t.value=+(r>0);let f=-3.08-.876785*n,d=.032*Math.sin(2*Math.PI*n)**2;i.position.set(y[0],y[1]+d,y[2]);let u=h.smoothstep(e,.68,1);i.scale.set(.034+u*.003,.042-u*.004,.034+u*.003);let p=a(e*.88,n);l.position.set(p[0],p[1]+d-.074,p[2]),l.scale.set(.009,.011,.009),l.visible=e<.58;let m=.018*h.smoothstep(e,0,.15);c.position.set(f-.503,1.6086-.006*f*f+d-m,.95956+.11017*n);let o=.006*(1-h.smoothstep(e,.14,.39));c.scale.set(o,.028+m,o),c.visible=e<.39}}}(b),M=F(b,i.mobile||i.low);u.add(...function(e){let{uniforms:t}=e,r=new n(new y(116,36,24),new d({uniforms:t,vertexShader:R,fragmentShader:z,side:1,toneMapped:!1}));r.name=`Bokashi`,r.renderOrder=3;let i=new n(new p(202,202,48,48).rotateX(-Math.PI/2),new d({uniforms:t,vertexShader:R,fragmentShader:B,toneMapped:!1,defines:{WATER:1}}));return i.position.y=-4.27,i.name=`Sumida`,i.renderOrder=2,[i,r]}(b),...j.objects,...M),i.scene.add(u);let N={umbrella:[-4.557,2.032,.447],bead:a(0),deck:[-3,0,-.26],river:[5.32,-4.27,-13],raft:[5.42,-3.47,-24.25],blue:[-4.17,1.422,.562]},P=new _({visible:!1});function H(e,t,r){let i=new n(new f(...t),P);return i.name=e,i.position.fromArray(r),i.updateMatrixWorld(),i}let U=V.map(([e,t],n)=>H([`indigo`,`green`,`runner`,`blue`,`gold`,`brown`,`cloak`][n],[.5,1.52,.47],[e,.83,t]));return U.push(H(`raft`,[1.3,1.5,1.3],N.raft),H(`umbrella`,[1.2,.34,1.2],N.umbrella)),{home:s,hero:c.bridge,poses:c,frame:o,anchors:N,pick:U,orbit:{pivot:[-2,1,0],min:.17,max:18,minY:-3.82,maxY:15},constrain(e,t){let[n,r,i]=e,a=1-h.smoothstep(Math.abs(i),2.49,4.64),y=h.lerp(-3.82,.16-.006*n*n,a),c=h.smoothstep,l=Math.hypot(n-t[0],i-t[2]),f=c(l,1.8,3.1)*(1-c(l,4.7,6)),d=c(Math.abs(i),1.38,2.17)*(1-c(Math.abs(i),2.8,4.4)),u=c(n,-2.5,-.7)*(1-c(Math.abs(i+1.18),1.02,2.28))*(1-c(t[0],-3,-1.8)),p=Math.max(1.76*d,2.29*u)*f;return[n,Math.max(y,r,y+p),i]},update(e){u.visible=e.reveal>.08;for(let t of M)t.visible=e.reveal>.45;let t=h.smoothstep(e.reveal,.45,.91),n=(e.cues?.walk??1)*t,r=(e.cues?.bead??0)*t;w.uTime.value=e.time*t,w.uBead.value=r,w.uWalk.value=n,w.uHeight.value=e.height,w.uWidth.value=e.width,w.uWorld.value=t;for(let e=0;e<V.length;e++){let[t,r,i,h]=V[e];w.uFoot.value[e].set(t+i*n,i,h),U[e].position.set(t+i*n,.83,r+h*n),U[e].updateMatrixWorld()}let i=-3.08-.876785*n;N.umbrella[0]=i-.60208,N.umbrella[1]=2.129-.006*i*i,N.umbrella[2]=.33667+.11017*n,U[8].position.fromArray(N.umbrella),U[8].position.y-=.211,U[8].updateMatrixWorld(),N.bead=a(r,n),j.update(r,n,e.cues?.portal??0,N.bead)},dispose(){u.removeFromParent(),u.traverse(e=>{e instanceof n&&(e.geometry.dispose(),x.add(e.material))}),x.forEach(e=>e.dispose()),w.uGrain.value.dispose(),P.dispose(),U.forEach(e=>e.geometry.dispose())}}};export{H as createWorld};