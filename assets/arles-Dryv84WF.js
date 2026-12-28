import{n as e,t}from"./meshopt_decoder.module-DxQSE4eI.js";import{Ct as n,Et as r,I as i,K as a,R,W as s,bt as c,f,gt as u,i as d,it as l,kt as _,m,n as h,ot as g,p,pt as x,q as y,r as b,v}from"./index-BOftIHYY.js";var S=`
  ${d}
  attribute vec4 _paint;
  attribute float _bounce;
  #ifdef WOVEN
    attribute vec3 _pin;
  #endif
  uniform float breakaway,part;
  varying vec3 P,rest,N;
  varying vec4 col;
  varying float ao;
  void main(){
    vec3 p=position;
    #ifdef WOVEN
      p=mix(_pin,p,breakaway);
    #endif
    P=(modelMatrix*vec4(p,1.)).xyz;
    rest=.0002*position;
    if(part==2. || part==3.){
      // The floor continues to the lower edge before wet paint peels off.
      P.z+=(1.-breakaway)*max(0.,-1.67-P.z)*(1.-smoothstep(2.32,3.10,-P.z));
      if(part==3.){
        float grow=smoothstep(.05,.87,breakaway);
        P.y=mix(-.02,P.y,grow);
      }
    }
    if(part==4.) {
      vec3 anchor=vec3(sign(P.x)*1.53,.23+P.y*.23,-2.9);
      P=mix(anchor,P,smoothstep(.14,.995,breakaway));
    }
    col=_paint;
    ao=_bounce;
    N=mat3(modelMatrix)*normal*5000.;
    gl_Position=projectionMatrix*viewMatrix*vec4(resolveVertex(P),1.);
  }
`,C=`
  ${b}
  uniform sampler2D strokes,diffuseAtlas;
  uniform float part,breakaway,opening,portal;
  varying vec3 P,rest,N;
  varying vec4 col;
  varying float ao;

  float soft(float a,float b,float x){return 1.-smoothstep(a,b,x);}
  float blob(vec2 q,vec2 scale){ q/=scale;return exp(-dot(q,q)); }
  vec2 sourceUV(vec3 p){
    return vec2(.5,1.-215./989.583333)+vec2(1040./1250.,1040./989.583333)*(p.xy-vec2(0.,1.28))/max(.01,-p.z);
  }
  vec3 pigment(vec3 p,vec3 n,int kind){
    // Locally orient the brush according to the cut of the wood and cloth.
    vec2 q=vec2(p.x+.71*p.z,p.y+.04*p.z);
    if(kind==4 || kind==5) q=vec2(p.y+.41*p.z,p.x+.54*p.z);
    if(kind==2 || kind==6 || part==2. || part==3.) q=p.xz+.37*p.y;
    if(kind==8 || kind==7)q=vec2(p.x+p.z,p.y+.67*p.z);
    vec3 dab=texture2D(strokes,q*vec2(.96,.53)).rgb-.5;
    vec3 thin=texture2D(strokes,q*vec2(3.1,1.2)).rgb-.5;
    return dab*vec3(.37,.24,.14)+thin*vec3(.29,.14,.18);
  }

  float sun(vec3 p){
    // Project light backwards through both leaves and their cross battens.
    vec2 g=p.xy+vec2(-.472,.752)*(p.z+4.63)-vec2(-1.034,.964);
    float pane=soft(.362,.46,abs(g.x))*soft(.80,.91,abs(g.y-.855));
    float slit=soft(.014,.052,abs(g.x-.16*opening));
    float rail=soft(.01,.04,abs(fract(g.y/.353+.121*opening+.13)-.5)*.353);
    return pane*(1.-.94*max(slit,rail));
  }
  float foot(vec2 p,vec2 foot,float r){
    vec2 d=(p-foot)/r;
    float t=clamp(dot(d,vec2(.41,.82)),0.,2.7);
    vec2 u=d-t*vec2(.48,.96);
    return max(.88*exp2(-.56*dot(d,d)),.52*exp2(-.36*dot(u,u)-t*.27));
  }
  // The atlas holds ambient visibility on the floor, slanted side walls,
  // back wall and polished top of the washstand. Keep each sample within
  // its own chart, including the footprint of filtered edge pixels.
  float visibility(vec2 uv,vec4 rect){
    vec2 p=rect.xy+clamp(uv*rect.zw,vec2(1.5),rect.zw-1.5);
    return texture2D(diffuseAtlas,p/vec2(768.,512.)).r;
  }
  float wallAO(vec3 p){
    float z=-p.z;
    float y=p.y/3.15;
    if(z>5.08+.288*p.x-.048)
      return visibility(vec2((p.x+1.97)/2.447,y),vec4(352.,0.,224.,272.));
    if(p.x<-.85)
      return visibility(vec2((z-2.86)/1.652,y),vec4(576.,0.,192.,272.));
    return visibility(vec2((5.22-z)/2.36,y),vec4(352.,272.,216.,240.));
  }
  float floorAO(vec3 p){
    vec2 q=p.xz;
    float ambient=visibility((vec2(q.x,-q.y)-vec2(-1.85,1.18))/vec2(3.7,4.4),vec4(0.,0.,352.,388.));
    float contact=0.;
    if(q.y> -3.42 && q.x<-.55){
      contact+=foot(q,mix(vec2(-1.31,-2.28),vec2(-1.652,-1.758),breakaway),.054);
      contact+=foot(q,mix(vec2(-.94,-2.128),vec2(-1.21,-1.49),breakaway),.057);
      contact+=foot(q,mix(vec2(-.997,-2.42),vec2(-1.133,-1.951),breakaway),.052);
      contact+=foot(q,mix(vec2(-1.274,-2.446),vec2(-1.551,-2.215),breakaway),.047);
      contact+=.71*blob(q-mix(vec2(-1.18,-2.29),vec2(-1.40,-1.83),breakaway),vec2(.36,.45));
    }
    float bounce=.64*blob(q-vec2(.645,-3.1),vec2(.69,1.35));
    float leg=foot(q,vec2(.305,-2.166),.095)+foot(q,vec2(1.244,-2.404),.102);
    return max(.065,1.-contact-leg)*(.11+.89*ambient*ambient)*(1.-bounce);
  }

  vec3 shade(){
    int kind=int(floor(255.*col.a+.5));
    vec3 n=N*inversesqrt(max(1e-5,dot(N,N)));
    vec3 v=normalize(cameraPosition-P);
    n=dot(n,v)<0.?-n:n;
    vec3 dab=pigment(rest,n,kind);
    vec3 ink=pow(max(vec3(.001),col.rgb),vec3(2.19));
    if(kind==12)ink=texture2D(uRevealSource,sourceUV(rest)).rgb;
    ink*=1.+dab.x+dab.z;
    float glancing=abs(dot(v,n));
    n=normalize(n+vec3(dab.y,.38*dab.x,-dab.y));
    vec3 key=normalize(vec3(-1.52,2.1,.55)-P);
    vec3 blue=vec3(.42,.50,.71)*(.75+.25*n.y);
    vec3 warm=vec3(1.,.68,.41)*(.14+.53*max(dot(key,n),0.));
    vec3 daylight=vec3(1.,.83,.54)*max(dot(n,normalize(vec3(-.47,.75,-1.))),0.);
    float ray=sun(P);
    float nearWindow=blob(P.xy-vec2(-1.02,1.64),vec2(.84,1.2))*smoothstep(2.18,4.53,-P.z);
    vec3 light=blue+warm+daylight*(.12+ray*3.9);
    float ambient=.34+.66*ao;
    if(part==2.||part==3.){
      ambient*=floorAO(P)*(.66+.2*smoothstep(-4.4,-2.0,P.z));
      light+=ray*vec3(.87,.60,.23);
    }
    if(part==8.){
      // Ochre binding turns up at the foot. Its painted edge follows the
      // Chicago contour on the quilt surface, fixed to rest coordinates.
      if(kind==6 && rest.x<.32 && rest.y<.54){
        vec2 trim=sourceUV(rest)*vec2(960.,-760.)+vec2(0.,760.);
        float dx=trim.x-556.;
        float edge=trim.y-(431.-.012*dx*dx);
        float band=smoothstep(505.,538.,trim.x)*smoothstep(-.85,.85,edge);
        vec3 flax=mix(vec3(.24,.055,.023),vec3(.74,.34,.036),smoothstep(0.,5.,edge));
        ink=mix(ink,flax*(1.+dab.x+dab.z),band);
      }
      // Broken shafts on the folds, blue shadow beneath the overhanging linen.
      if(kind==6||kind==5||kind==9){
        float drape=soft(.28,.42,P.x)*soft(.68,.82,P.y);
        float stripe=soft(.11,.21,abs(fract(P.z*.91+P.x*.54+.2)-.32));
        light+=drape*(.24+stripe*(kind==5?1.5:3.1))*vec3(1.17,.94,.71);
        if(kind==6) ink+=vec3(.031,.014,.012);
      }
      ambient*=.61+.35*smoothstep(.02,.68,P.y);
    }
    if(part==5.||part==9.){
      float shadeWall=part==9.?.91:wallAO(P);
      ambient*=(.53+.47*smoothstep(0.,.73,P.y))*(.14+.86*shadeWall*shadeWall);
      ambient*=.34+.38*soft(1.32,1.96,abs(P.x));
      ambient*=.79+.21*smoothstep(2.95,4.13,-P.z);
      light+=vec3(.56,.48,.32)*nearWindow;
    }
    if(part==10. && abs(P.y-.717)<.011){
      float basin=visibility((vec2(P.x,-P.z)-vec2(-1.78,3.16))/vec2(1.27,1.36),vec4(568.,272.,200.,240.));
      ambient*=.24+.76*basin;
    }
    if(part==1.)light+=vec3(.56,.39,.16)*(.45+.55*n.y);
    if(kind==12){light=vec3(.92);ambient=1.;}
    if(kind==0)light*=.68;
    float edge=kind==9||kind==13 ? .025 : (kind==3||kind==7||kind==8?.23:.10);
    float fresnel=soft(.0,edge+.023,glancing);
    vec3 lit=ink*light*ambient;
    vec3 reflected=reflect(-v,n);
    float spec=pow(max(0.,dot(reflected,key)),kind==8?34.:17.);
    lit+=vec3(1.,.86,.57)*spec*(kind==8?.44:.06)*ambient;
    lit=mix(lit,vec3(.011,.019,.06),fresnel*.8);
    if(kind==14){
      lit=ink*1.35+vec3(.092,.097,.02);
    }
    if(kind==15)lit=mix(vec3(.66,.97,.26),vec3(.51,.81,1.12),opening);
    if(kind!=0 && kind!=12){
      float shaft=blob(P.xy-vec2(-1.11,1.71)-vec2(.50,-.72)*(4.53+P.z),vec2(.67,.86));
      float haze=.084*nearWindow+.047*shaft;
      lit+=vec3(.95,.67,.36)*haze;
    }
    return lit/(.87+lit*.41);
  }
  void main(){
    if(part==4. && breakaway<=.14)discard;
    if(breakaway<1. && (part==2.||part==3.||part==1.)){
      // Extend the painted boundary as one continuous brush front. No board
      // tail may appear outside the gilt before the first sideways motion.
      vec2 d=abs(sourceUV(P)-.5)-.50001;
      float j=.76+.12*cos(25.*rest.x)+.05*cos(53.*rest.x);
      if(max(d.x,d.y) > breakaway*(part==1.?1.2:j))discard;
    }
    gl_FragColor=vec4(resolveColor(shade()),col.a>14.5/255.?1.-portal:1.);
    #include <colorspace_fragment>
  }
`,w=1040,T=23750/24,E=215-T/2,D={center:[0,.5078826121794872,-2.87],width:3587.5/w,height:T*2.87/w},O={eye:[0,1.28,0],target:[0,1.28,-2.87],fov:_(36*w/2175),shiftY:-.136455938697318},k={eye:[-.57,1.34,.78],target:[.021,.595,-2.87],fov:_(20.9),roll:.037},A=[-1.019,1.51,-4.473],j=[-1.385,.48,-1.853],M={source:{...O,fov:360/Math.PI*Math.atan(T/(2*w)),shiftY:E/1250},inside:{eye:[-.898,.957,-2.236],target:[-.318,1.074,-4.261],fov:_(19.68),roll:-.05},window:{eye:[-1.001,1.495,-4.043],target:A,fov:53.7,roll:.005}},N=s.smoothstep,P=new r(-1.435,.975,-4.59),F=new r(-.655,.971,-4.82),I={chair:1,boards:2,curls:3,ribbons:4,plaster:5,left:6,right:7,bed:8,doors:9,washstand:10};function L(e,t){let[n,r,i]=t,a=e[0]-n,R=e[1]-r,c=e[2]-i,f=1;function u(e,t){t<-1e-5&&(f=Math.min(f,Math.max(.025,e)/-t))}let d=(1-N(-e[2],1.34,2.49))*4.5;u(1.615+d+n+.104*(-i-2.86),a-.104*c),u(1.615+d-n-.555*(-i-2.86),-a+.555*c),u(4.902+i+.288*n,c+.288*a),i>-4.02&&u(4.055+i,c),u(2.832-r,-R),u(r-.075,R),(i+2.87)*(e[2]+2.87)<=0&&Math.abs(c)>.001&&r+R*((-2.87-i)/c)>1.795&&u(1.795-r,-R);let l=1-N(Math.abs(n+f*a+1.045),.4,.76);if(l>0&&i>-4.35&&u(5.54-1.22*l+i,c),f>=1)return e;let _=-i-c*f,m=N(e[1],.77,1.25)*N(_,2.72,3.8),h=s.lerp(r+R*f,Math.max(r+R*f,e[1]),m);return[n+a*f,Math.min(2.84,h),-_]}var o=async d=>{let[_,b]=await Promise.all([new e().setMeshoptDecoder(t).loadAsync(d.asset(`bedroom.glb`)),new n().loadAsync(d.asset(`light.png`))]),w=_.scene;w.name=`arles`;let T=function(){let e=5513,t=()=>((e=Math.imul(1664525,e)+0x3c6ef35f|0)>>>0)/4294967296,n=new Uint8Array(1048576);for(let e=0;e<n.length;e+=4)n[e]=128,n[e+1]=128,n[e+2]=t()*255,n[e+3]=255;for(let e=0;e<6800;e++){let e=t()*512,r=t()*512,i=8+t()*64,a=1+t()*7,R=t()*255,s=t()*5-2.5,c=t()*6;for(let t=0;t<i;t++){let f=t/i,u=a*Math.sqrt(f*(1-f)),d=e+s*Math.sin(f*4+c);for(let e=Math.ceil(-u);e<=u;e++){let i=4*((Math.floor(d+e)&511)+512*(Math.floor(r+t)&511));n[i]=.24*n[i]+.76*R,n[i+1]=Math.floor(128+110*e/Math.max(1,u))}}}let r=new v(n,512,512);return r.wrapS=r.wrapT=x,r.magFilter=i,r.minFilter=R,r.generateMipmaps=!0,r.needsUpdate=!0,r}(),E={},o=new Set;w.traverse(e=>{if(!(e instanceof a))return;let t=e.name,n=function(e,t,n,r){return new u({defines:n===1?{WOVEN:1}:{},side:2,toneMapped:!1,uniforms:{...h(e),part:{value:n},strokes:{value:t},diffuseAtlas:{value:r},portal:{value:0},opening:{value:0},breakaway:{value:0}},vertexShader:S,fragmentShader:C})}(d.source,T,I[t]??0,b);o.add(e.material),e.material=n,e.frustumCulled=!1,E[t]=e}),o.forEach(e=>e.dispose());let z=Object.values(E);d.scene.add(w);let B=function(e,t,n){let i=new a(new c(1,24,18),new u({toneMapped:!1,vertexShader:`
      varying vec3 n;
      void main(){
        n=normalize(normalMatrix*normal);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }
    `,fragmentShader:`
      varying vec3 n;
      void main(){
        vec3 q=normalize(n);
        float rim=pow(1.-abs(q.z),.65);
        vec3 hue=mix(vec3(.015,.064,.085),vec3(.78,1.19,.71),smoothstep(.01,.88,-q.y));
        hue+=vec3(.64,.92,1.5)*rim;
        hue+=vec3(1.,1.,.84)*pow(max(dot(q,normalize(vec3(-.41,.55,.72))),0.),19.)*2.22;
        hue+=vec3(.46,.55,.85)*pow(max(dot(q,normalize(vec3(.67,.12,.64))),0.),19.);
        gl_FragColor=vec4(hue,1.);
        #include <colorspace_fragment>
      }
    `}));i.name=`One drop`;let R=new l(1,1,1,28),f=new a(R,new u({toneMapped:!1,transparent:!0,depthWrite:!1,side:2,vertexShader:`
      varying vec2 st;
      void main(){
        st=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }
    `,fragmentShader:`
      varying vec2 st;
      void main(){
        float crest=1.-smoothstep(.07,.35,abs(st.x-.26));
        gl_FragColor=vec4(mix(vec3(.06,.15,.13),vec3(2.,1.92,1.5),crest),.86*smoothstep(0.,.82,st.y));
        #include <colorspace_fragment>
      }
    `}));f.name=`Silver trace`,f.frustumCulled=!1;let d=new m,_=1221,h=()=>((_=Math.imul(1664525,_)+0x3c6ef35f|0)>>>0)/4294967296,x=new Float32Array(669);for(let e=0;e<223;e++){let t=h();x.set([-1.02+t*.87+.57*(h()+h()-1),1.78-t*1.42+.56*(h()+h()-1),-4.37+t*1.96+h()*.73],e*3)}d.setAttribute(`position`,new p(x,3));let y=new g(d,new u({uniforms:{t:{value:0},height:{value:0},fade:{value:0}},transparent:!0,depthWrite:!1,blending:2,toneMapped:!1,vertexShader:`
      uniform float height,t,fade;
      varying float opacity;
      void main(){
        float a=fract(17.71*position.x+position.y*8.);
        vec3 p=position+vec3(.022*cos(t*.53+a*42.),.032*sin(t*.67+a*53.),.014*sin(.5*t+a));
        vec4 clip=projectionMatrix*modelViewMatrix*vec4(p,1.);
        gl_Position=clip;
        float d=max(.01,clip.w);
        gl_PointSize=clamp((.001+.004*a*a)*height/d,1.2,8.);
        opacity=fade*(.23+.47*a)*smoothstep(.1,.39,d);
      }
    `,fragmentShader:`
      varying float opacity;
      void main(){
        float d=length(gl_PointCoord-.5);
        gl_FragColor=vec4(1.,.86,.54,opacity*(1.-smoothstep(.1,.5,d)));
      }
    `}));y.name=`Sunlit dust`,e.add(i,f,y);let b=new r,v=new r,S=new r;function C(e){let r=Math.min(e/.76,1);return S.set(-1.361+.327*r,1.985-.58*e-.23*e*e,-4.49+.085*r),S.sub(n).applyQuaternion(t.quaternion).add(n),e>.76&&(S.x+=.28*(e-.76)),S}return{update(e,t){y.visible=t>.12;let n=y.material.uniforms;n.height.value=e.height,n.t.value=e.time,n.fade.value=s.smoothstep(t,.14,.81);let r=e.cues?.rain??0;if(i.visible=f.visible=r>0&&r<1&&t>.55,!i.visible)return;let a=.019*(1-s.smoothstep(r,.94,1))*s.smoothstep(r,0,.1);i.position.copy(C(r)),i.scale.set(a,1.44*a,a),i.rotation.z=.38,b.copy(e.camera.position).sub(i.position),v.set(b.z,0,-b.x).normalize();let c=R.getAttribute(`position`);for(let e=0;e<=28;e++){let t=e/28;C(Math.max(0,r-.38*t));let n=a*(.44-.42*t);c.setXYZ(e*2,S.x-v.x*n,S.y,S.z-v.z*n),c.setXYZ(e*2+1,S.x+v.x*n,S.y,S.z+v.z*n)}c.needsUpdate=!0},dispose(){for(let e of[i,f,y])e.geometry.dispose(),e.material.dispose()}}}(w,E.left,P),V=(e,t,n)=>{e.rotation.y=n,e.position.copy(t).applyQuaternion(e.quaternion).negate().add(t)},H=[],U=new y({visible:!1});for(let[e,t,n]of[[`chair`,j,[.58,1.08,.71]],[`bed`,[.55,.54,-2.95],[1.1,1.07,1.93]],[`washstand`,[-1.17,.49,-3.82],[.91,.99,.68]],[`window`,A,[.88,1.11,.23]],[`second`,[-.42,.46,-4.04],[.43,.85,.48]]]){let r=new a(new f(...n),U);r.name=e,r.position.set(...t),r.updateMatrixWorld(),H.push(r)}return{home:O,hero:k,poses:M,frame:D,pick:H,constrain:L,anchors:{window:A,chair:j,bed:[.55,.58,-2.95]},orbit:{pivot:[-.17,.69,-3.16],min:.19,max:5.5,minY:-.72,maxY:2.96},update(e){let t=N(e.reveal,.45,.98),n=e.cues?.shutter??0;E.window.material.uniforms.portal.value=+!!e.cues?.portal,w.visible=e.reveal>.08,V(E.left,P,-.78*n),V(E.right,F,.64*n),B.update(e,t);for(let e of z){let r=e.material.uniforms;r.breakaway.value=t,r.opening.value=n}},dispose(){w.removeFromParent(),B.dispose();for(let e of z)e.geometry.dispose(),e.material.dispose();for(let e of H)e.geometry.dispose();U.dispose(),T.dispose(),b.dispose()}}};export{L as constrain,o as createWorld};