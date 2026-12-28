import{Ct as p,Et as m,G,I,K as i,Ot as a,R as o,S as s,Tt as c,bt as l,ft as u,gt as d,ht as f,i as e,kt as t,m as h,mt as g,n as _,p as C,pt as y,r as n,rt as T,t as S,v,wt as w,x,yt as E}from"./index-BOftIHYY.js";var D=Object.defineProperty,r=(e,t)=>{let n=Object.setPrototypeOf({},null);for(var r in e)D(n,r,{get:e[r],enumerable:!0});return t&1||D(n,Symbol.toStringTag,{value:`Module`}),t&2?n:Object.preventExtensions(n)},k=Math.PI*2,A=(e,t,n)=>e+(t-e)*n;function j(e){let t=(t=0,n=1)=>(e=Math.imul(e,1664525)+0x3c6ef35f|0,A(t,n,(e>>>0)/4294967296));return{r:t,n:()=>(t()+t()+t()+t()-2)*1.73,pick:e=>e[Math.floor(t(0,e.length))]}}var M=e=>e.split(` `).map(e=>parseInt(e,16)),N=(e,t)=>(Math.min(255,(e>>16)*t)<<16)+(Math.min(255,(e>>8&255)*t)<<8)+Math.min(255,(e&255)*t)|0,P=class{p=[];c=[];uv=[];indices=[];get size(){return this.p.length/3}add(e,t,n,r,i=0,a=0,o=0){this.p.push(e,t,n),this.c.push(r>>16,r>>8&255,r&255),this.uv.push(i,a,o)}tri(e,t,n){this.indices.push(e,t,n)}quad(e,t,n,r){this.indices.push(e,t,n,e,n,r)}grid(e,t,n){for(let r=0;r<t-1;r++)for(let t=0;t<n-1;t++){let i=e+r*n+t;this.quad(i,i+1,i+1+n,i+n)}}mark([e,t,n],[r,i,a],[o,s,c],l,u=l,d=0,f=0){let p=this.size;this.add(e,t,n,l,0,.5,d),this.add(e+r*.41-o,t+i*.41-s+f,n+a*.41-c,l,.4,0,d),this.add(e+r*.71+o*.8,t+i*.71+s+f,n+a*.71+c*.8,u,.7,1,d),this.add(e+r,t+i,n+a,u,1,.5,d),this.quad(p,p+1,p+3,p+2)}finish(e=!1){let t=new h;return t.setAttribute(`position`,new x(this.p,3)),t.setAttribute(`pigment`,new w(this.c,3,!0)),t.setAttribute(`stroke`,new x(this.uv,3)),t.setIndex(this.indices),e&&t.computeVertexNormals(),t.computeBoundingSphere(),t.boundingSphere&&(t.boundingSphere.radius+=.23),this.p=[],this.c=[],this.uv=[],this.indices=[],{position:t.attributes.position.array,pigment:t.attributes.pigment.array,stroke:t.attributes.stroke.array,normal:t.attributes.normal?.array,index:t.index.array,sphere:t.boundingSphere}}},F=e=>1.936-.038*e*e+.023*e+.009*Math.sin(1.95*e),O=[[-5.89,-5.89],[-4.96,-4.96],[-3.55,-3.414],[-1.526,-1.428],[.623,.483],[2.636,2.488],[4.54,4.48],[5.86,5.86]],L=[.64,.75,.85,1.06,1.12,1.08,.95,.73];function R(e){let t=new P,n=new P,{r,pick:i}=j(9226);function a(e,n,i,a,o,s,c,l,u=1,d=0){let f=s*.5,p=c*.5,m=Math.min(.018,s*.16,c*.16),h=[[-f+m,-p],[f-m,-p],[f,-p+m],[f,p-m],[f-m,p],[-f+m,p],[-f,p-m],[-f,-p+m]];function g(s,c,f){let p=s/u,m=o*(p-.5),[g,_]=h[c%8],C=e===`x`?n+m:e===`y`?n+g+d*p:n+g,y=e===`y`?F(n)+i+m:F(C)+i+_,G=a+(e===`x`?g:e===`y`?_:m),T=N(l,f*(e===`y`?1-.26*(1-p)**5:1)*r(.971,1.026));t.add(C,y,G,T,m*1.46+n+a,(g+_)*3.2+i+n)}for(let n=0;n<8;n++){let r=t.size;for(let t=0;t<=u;t++){let r=e===`y`?[.82,.88,.9,1.04,1,.98,.79,.73][n]:L[n];g(t,n,r),g(t,n+1,r)}t.grid(r,u+1,2)}for(let e of[0,u]){let n=t.size;for(let t=0;t<8;t++)g(e,t,.84);for(let e=2;e<8;e++)t.tri(n,n+e-1,n+e)}}let o=M(`688b8b 739994 71a09c 7a9a9a 64918c 83a9a7`);for(let e=-40;e<=40;e++)a(`z`,e*.15,-.018,0,1.405,.147,.081,i(o));for(let[e]of O)a(`z`,e,-.175,0,1.37,.137,.145,4998744);for(let t of[-1,1]){let o=.604*t,s=(t,n,r,i)=>a(`x`,0,t,o,12.16,n,r,i,e?47:88);s(-.24,.16,.073,5256787),s(-.136,.186,.213,3769475),s(-.214,.201,.053,3761025),s(-.048,.207,.062,6594207),s(.028,.217,.045,8629415),s(.615,.082,.071,6070428),s(.577,.084,.025,4613768),s(1.207,.12,.111,6662050),s(1.26,.135,.036,0xa7cec2);for(let[s,c]of O){let l=c-s;a(`y`,s,.636,o,1.212,.123,.119,7777968,e?6:9,l),a(`y`,s,.08,o,.114,.205,.198,7708582),a(`y`,s+.094*l,.144,o,.035,.158,.149,0xb0c7c4),a(`y`,s+.92*l,1.137,o,.055,.145,.156,6854550);let u=M(`78c0bd 558395 478599 7b9eb6 598da4 627cb4 9bb2ce a7c6ca`);for(let e=0;e<67;e++){let e=r(.03,.81),a=r(.04,.205);n.mark([s+l*e+r(-.05,.05),F(s)+.03+1.21*e,o+t*r(.06,.063)],[l*a/1.21,a,0],[r(.002,.013),0,0],i(u))}}for(let[a,s,c,l,u]of[[-.128,.094,.058,540,`205871 447485 397a7b 397270 2a6067 458e97 599999 645479 448078`],[-.243,.102,.018,190,`514657 384f63 503953 69475d 3d4c6d`],[-.045,.105,.018,250,`75aaa8 40828b 8cb4bf 4d839b 8ca3ae`],[.612,.042,.018,230,`69c0ab 57a59d 579399 4f808f 7ab4bc`],[1.207,.061,.036,350,`479293 629aa2 6cb0ac 669eaa 738faf 72bcaa 6294aa`],[1.26,.069,.009,150,`d4dfc9 91bebb c2c9c8 a6d4ba aacac4`]]){let d=M(u);for(let u=0;u<l*(e?.65:1);u++){let e=r(-5.92,5.66),l=r(.036,.335);n.mark([e,F(e)+a+r(-c,c),o+t*(s+r(2e-4,.004))],[l,F(e+l)-F(e)+r(-.013,.013),0],[0,r(.002,Math.min(c,.019)),0],i(d))}}}return{timber:t.finish(!0),accents:n.finish()}}async function z(e){try{return await new Promise((t,n)=>{let r=new Worker(new URL(new URL(`garden.worker-B37laVhR.js`,import.meta.url).href,``+import.meta.url),{type:`module`});r.onmessage=e=>{r.terminate(),t(e.data)},r.onerror=e=>{e.preventDefault(),r.terminate(),n(e.message)},r.postMessage(e)})}catch{return(await S(async()=>{let{plant:e}=await import(`./plant-Dx9rcCqI.js`);return{plant:e}},[],import.meta.url)).plant(e)}}async function ee(e){let t=await z(e),n={};for(let e of Object.keys(t.geometry)){let r=t.geometry[e],i=new h;i.setAttribute(`position`,new C(r.position,3)),i.setAttribute(`pigment`,new C(r.pigment,3,!0)),i.setAttribute(`stroke`,new C(r.stroke,3)),i.setIndex(new C(r.index,1)),r.normal&&i.setAttribute(`normal`,new C(r.normal,3));let{center:a,radius:o}=r.sphere;i.boundingSphere=new E(new m(a.x,a.y,a.z),o),n[e]=i}let r=e?512:1024,i=new v(t.shadow,r,r*2,u);return i.magFilter=I,i.minFilter=o,i.generateMipmaps=!0,i.needsUpdate=!0,{geometry:n,shadow:i}}var B=[-.759,.043,5.266],V=[-.838,0,5.39];function H(e,t,n){let r=45.5/36,i=(.5-t)*3302/4096/r,a=(2.07-n)/(.18-i);return[(e-.5)*Math.hypot(1,.18)*a/r,11.2-a*(1+i*.18)]}var U=[M(`a42854 c92555 e85d77 ff8d9b ffbabf ffe9de`),M(`9a4264 cd7689 e6acbb ffe0d5 fff8e8 fffff6`),M(`af5247 f69229 ffc747 ffdc6a ffeba1 fff7df`),M(`8d1d4c c52259 e04a77 f47193 fbb9bc ffd8dd`)],W=M(`56865c 458270 62905a 377956 669265 5a967b 729459 40937b 619264 698052 6b927f 67a172 7ca24f 8aa44d 8da25e a5b454 829f62 66895f 428a79 5a9c80`),b=M(`ffcd38 ffc134 fffc94 e99221 ffdc55`),K=M(`87b496 b5b765 ab8d90 e7d9ac 669676 91bd8c a79bb8 96c7aa bca262 6489ae`);function q(e){let t=new P,n=new P,r=new P,i=new P,{r:a,n:o,pick:s}=j(3729),c=[],l=[],u=[];function d(e,t,n){return c.every(([r,i,a])=>(r-e)**2+(i-t)**2>(.94*(a+n))**2)}function f(e,t,n,r){c.push([e,t,n]),l.push([e,t,n,r])}f(B[0],B[2],.157,0),c.push([V[0]-.022,V[2]+.051,.185]);for(let[e,t,n,r]of[[.685417,.642119,.092,1],[.278125,.669251,.085,2],[.544792,.674419,.077,1],[.895833,.775194,.058,2],[.68125,.812661,.066,2],[.069792,.972868,.056,2],[.104,.777,.068,1],[.155,.775,.063,0],[.258,.769,.061,1],[.737,.702,.083,1],[.428,.753,.067,1],[.625,.53,.072,0],[.212,.543,.071,1],[.5,.517,.052,1],[.453,.408,.055,0],[.312,.446,.081,1],[.642,.455,.065,2],[.783,.546,.07,2],[.268,.507,.067,0],[.352,.56,.071,1]]){let[i,a]=H(e,t,.31*n+.009);d(i,a,n)&&f(i,a,n,r)}for(let[e,t,n,r]of[[-.311,5.207,.07,0],[-2.515,5.29,.12,1],[-1.88,4.44,.069,3],[.58,4.67,.097,2],[-.18,3.44,.083,1],[1.3,3.32,.13,0],[-2.63,3.28,.1,2],[-2.1,2.32,.094,1],[-1.34,1.94,.084,0],[-1.72,4.39,.074,1],[.045,5.674,.103,0],[-.241,5.92,.091,2]])d(e,t,n)&&f(e,t,n,r);function p(e,t,n,r,i,l=!1){for(let p=0;p<i;p++){let i=e+o()*n,p=t+o()*r;if(Math.abs(i)>4.46-.019*p*p||p>10.5||p<-7.15)continue;let m=a(.06,.186)*(p>6.2||p<0?.84:1);d(i,p,m)&&(l&&a()<.068&&Math.hypot(i+.76,p-5.27)>.695?f(i,p,m*.73,s([0,1,1,2,3])):(u.push([i,p,m]),c.push([i,p,m])))}}for(let[e,t]of l)p(e,t,.38,.2,17);for(let[e,t,n,r,i]of[[-2.48,5.89,.53,.39,62],[-.4,5.76,.55,.26,55],[.67,5.84,.88,.26,86],[-3.2,3.5,.53,.35,65],[-1.7,4.27,.43,.21,48],[1.1,3.2,1.16,.33,147],[-2.67,1.99,1.09,.26,82],[-1.59,1.64,1,.34,76],[2.47,1.31,1.09,.41,102],[.54,-.75,1.67,.26,144],[-2.86,-1.67,.98,.55,115],[.58,-3.19,1.24,.38,122],[2.43,-2.05,.88,.29,86],[-.68,-4.32,.93,.27,64],[-.18,-6.04,1.22,.54,137],[-1.15,7,.6,.18,65],[.78,7.3,.39,.18,31],[-.8,8.5,.9,.34,81],[1.29,9.1,.65,.37,78]])p(e,t,n,r,i,!0);l.forEach(([n,i,o,c],l)=>{let u=l===0,d=(n+.72)**2+(i-5.3)**2<(e?1.8:6),f=U[c],p=a(-.06,.078),m=u||d&&!e,h=u?9:m?5:3,g=u?6:m?4:2,_=u?1.12:a(.85,1.14),C=d||u?[[10,1,.21,.51],[10,.91,.395,.459],[9,.78,.528,.407],[8,.594,.611,.349],[7,.39,.596,.27]]:[[9,.94,.23,.55],[8,.77,.487,.51],[7,.45,.64,.373]];for(let[e,r,s,c]of C){let l=a(0,k);for(let d=0;d<e;d++){let m=l+k*d/e+a(-.079,.079),C=s*_+a(-.057,.057),y=a(-.11,.11),G=a(-.103,.103),T=o*a(.92,1.085),S=a(.946,1.053),v=t.size;for(let e=0;e<=h;e++){let a=e/h,o=Math.sin(a*Math.PI)**.79*(.68+.67*a)+.023,s=T*(.025+r*a**1.25),l=T*(C*(.79*a+.21*a*a)+.042*o+.026*a**6);for(let e=0;e<=g;e++){let r=2*e/g-1,d=T*(r*c*o*.5+y*a*a),h=s*Math.cos(m)-d*Math.sin(m),_=s*Math.sin(m)+d*Math.cos(m),C=o*T*(c*(.155*r*r+.038*Math.abs(r))+r*G*a),v=f[Math.round(5*a)];t.add(n+h,.002+l+C+p*h,i+_,N(v,S*(1+.07*Math.abs(r))*(.91+.09*a)),a,r,u?a:0)}}t.grid(v,h+1,g+1)}}for(let e=0;e<(u?74:d?32:10);e++){let e=a(0,k),t=Math.cos(e),c=Math.sin(e),l=o*a(.015,.158),u=n+l*t,d=i+l*c,f=o*.196,p=o*a(.258,.365);r.mark([u,f,d],[l*.65,p,l*.65],[-c*o*.037,0,t*o*.037],s(b),0xffed86),r.mark([u+l*.5*t,f+p*.79,d+l*.5*c],[l*.18,p*.32,l*.18],[-c*o*.043,0,t*o*.043],s(b),0xfff9af)}});for(let[t,o,c]of u){let l=(t+1)**2+(o-5.55)**2<(e?2.65:7.4),u=a(0,k),d=a(.77,.98),f=a(.032,.096),p=s(W),m=l?e?24:33:e?10:17,h=n.size,g=l?[.013,.35,.83,.956,1]:[.013,.84,1];for(let e of g)for(let r=0;r<=m;r++){let i=A(.11,k-.11,r/m),s=i+u,l=c*e*(.96-.065*Math.cos(i)+.036*Math.sin(6*s)+.021*Math.cos(9*s)+.019*Math.sin(17*s)),h=f*c*e**3*(.66+.34*Math.sin(5*s)+.2*Math.cos(11*s)+.19*Math.cos(s+3));n.add(t+l*Math.cos(s),.004+h+.0014*e*Math.sin(17*s),o+l*d*Math.sin(s),N(p,a(.94,1.06)*(.74+.26*e+.123*e**8)),i,e)}n.grid(h,g.length,m+1);for(let e=0;e<(l?8:2);e++){let e=a(.18,k-.18)+u,n=c*a(.16,.71);r.mark([t+Math.cos(e)*n,.0067,o+Math.sin(e)*n*d],[c*a(.08,.31),8e-4,a(-.008,.008)],[.002,0,c*a(.006,.047)],s(K))}if(l&&a()<.58){let e=a(.0019,.0067),n=i.size;for(let n=0;n<=4;n++)for(let r=0;r<=7;r++){let a=k*r/7,s=Math.PI*n/4;i.add(t+Math.sin(s)*Math.cos(a)*e,.0055+e*(.35+.84*Math.cos(s)),o+Math.sin(s)*Math.sin(a)*e,0xc9e6ed)}i.grid(n,5,8)}}let m=e?512:1024,h=new Uint8Array(m*m*2);h.fill(255);for(let[e,t,n]of c){if(e===V[0]-.022)continue;let r=(e+6)*m/12,i=(t+12)*m/12,a=n*m*.121;for(let e=Math.floor(i-a);e<i+a;e++)for(let t=Math.floor(r-a);t<r+a;t++){let n=Math.sqrt((t-r)**2+(e-i)**2)/a;n<1&&(h[t+m*e]*=.07+.93*n**2.34)}}return{petals:t.finish(!0),pads:n.finish(!0),dots:r.finish(),dew:i.finish(!0),shadow:h}}var J=`
  varying vec3 wp, colorDab, grain, worldNormal;
  varying vec2 rest;
  varying vec4 mirrorCoord;
  
  uniform float clockTime, splashTime;
  uniform vec2 strike;
  vec3 wave(vec2 p) {
    vec2 q=p-strike;
    float radius=length(q);
    vec3 a=vec3(1.1*p.x+5.7*p.y+clockTime*1.42,
                -3.1*p.x+13.5*p.y-clockTime*1.93,
                 4.4*p.x+26.3*p.y+clockTime*.96);
    vec3 amp=vec3(.00135,.00056,.00031);
    vec3 tangents=cos(a)*amp;
    vec3 field=vec3(dot(sin(a),amp),dot(tangents,vec3(1.1,-3.1,4.4)),dot(tangents,vec3(5.7,13.5,26.3)));
    float time=max(0.,splashTime);
    float front=radius-.71*time;
    float env=exp(-front*front*37.-time*1.46)*step(0.,splashTime);
    float phase=front*78.+time*11.;
    float pulse=cos(phase)*env;
    float grad=(-78.*sin(phase)*env-74.*front*pulse);
    return field+.00276*vec3(pulse,grad*q/max(.0001,radius));
  }

`,te=`
  ${e}
  ${J}
  attribute vec3 pigment,stroke;
  void main(){
    wp=(modelMatrix*vec4(position,1.)).xyz;
    worldNormal=mat3(modelMatrix)*normal;
    colorDab=pow(pigment,vec3(2.2));
    grain=stroke;
    rest=wp.xz;
    #if defined(WILLOW) || defined(IRIS) || defined(CANOPY)
      float wind=sin(.81*clockTime+wp.x*1.71+wp.z+wp.y*.46);
      wp.x+=stroke.z*(.049*wind+.021*sin(1.72*clockTime+wp.z*1.35+wp.y*.67));
      wp.z+=stroke.z*.036*sin(.93*clockTime+wp.x+wp.z*.47);
    #endif
    #if defined(PETALS) || defined(PADS) || defined(DOTS) || defined(DEW)
      wp.xz+=.0035*vec2(sin(.82*clockTime+wp.z),cos(.64*clockTime+wp.x));
      wp.y+=wave(wp.xz).x;
      #ifdef PETALS
        float t=max(0.,splashTime);
        wp.y+=stroke.z*.016*sin(21.*t)*exp(-t*4.6)*(1.-smoothstep(.05,.29,length(wp.xz-strike)));
      #endif
    #endif
    #if defined(POND) || defined(SCUMBLE)
      mirrorCoord=projectionMatrix*viewMatrix*vec4(wp.x,0.,wp.z,1.);
      wp.y+=wave(wp.xz).x;
    #endif
    gl_Position=projectionMatrix*viewMatrix*vec4(resolveVertex(wp),1.);
  }
`,ne=`
  ${n}
  ${J}
  uniform sampler2D paint, bough, reflectionMap, leafShadows;
  const vec3 sunRay=vec3(.438,.369,-.82);
  const vec3 sun=vec3(1.,.83,.53);
  const vec3 cool=vec3(.55,.72,1.);
  float sq(float x) { return x*x; }
  float dapple(vec3 p) {
    vec2 uv=(p.xz-vec2(.85,-1.25)*p.y)*.133;
    float large=texture2D(paint,uv).a;
    float small=texture2D(paint,2.6*uv+vec2(.015*sin(clockTime*.68),.3)).a;
    return smoothstep(.28,.704,large*.67+small*.33);
  }
  void main(){
    #ifndef SKY
      if(uRevealBypass>.5 && wp.y<-.008) discard;
    #endif
    vec3 viewDelta=wp-cameraPosition;
    float dist=length(viewDelta);
    vec3 eyeRay=viewDelta/max(.00001,dist);
    float lightDot=max(0.,dot(eyeRay,sunRay));
    vec3 col=colorDab;
    #ifdef SKY
      float light=pow(lightDot,12.);
      vec3 cloud=texture2D(paint,eyeRay.xz*1.61).rgb;
      col=mix(vec3(.98,.875,.677),vec3(.33,.63,.776),smoothstep(-.16,.93,eyeRay.y));
      col+=vec3(.21,.225,.21)*(cloud.y-.34)+sun*light*.68;
    #endif
    #if defined(TIMBER) || defined(ACCENTS)
      vec3 brush=texture2D(paint,grain.xy).rgb-.5;
      vec3 smallBrush=texture2D(paint,grain.xy*3.89).rgb-.5;
      float pool=exp(-.16*sq(wp.x+.24));
      float d=dapple(wp);
      vec3 shift=vec3(.78*brush.x+.93*brush.z,brush.x*.73+brush.y*.38,brush.y+.22*brush.x);
      col*=1.+shift+smallBrush*.4;
      col*=mix(vec3(.62,.706,.88),vec3(1.29,1.18,1.04),d*.53+pool*.47);
      float under=1.92-.038*sq(wp.x)+.023*wp.x;
      float cavity=smoothstep(0.,.58,.75-abs(wp.z))*(1.-smoothstep(under-.052,under,wp.y));
      col*=mix(vec3(1.),vec3(.091,.127,.172),cavity);
      // Project the sun-facing rail and posts onto the walking surface.
      float crossing=(wp.z+.604)*.937;
      float dx=wp.x+.46*crossing;
      float railShade=min(abs(crossing-.615),abs(crossing-1.18));
      float uprights=min(min(abs(dx+3.46),abs(dx+1.46)),min(abs(dx-.55),abs(dx-2.58)));
      float shadow=1.-smoothstep(.039,.089,min(railShade,uprights));
      float board=(1.-smoothstep(.445,.591,abs(wp.z)))*smoothstep(under-.027,under+.012,wp.y)*(1.-smoothstep(.031,.075,abs(wp.y-under)));
      col*=mix(vec3(1.),vec3(.37,.48,.62),shadow*board);
      col+=sun*.11*board*(1.-shadow)*d;
      #ifdef TIMBER
        vec3 N=normalize(worldNormal);
        float rim=pow(1.-abs(dot(N,eyeRay)),4.);
        col+=vec3(.079,.103,.159)*rim*(1.-cavity);
        float highlight=pow(abs(dot(N,normalize(eyeRay-vec3(.42,.72,.51)))),33.);
        col+=sun*(.13+brush.y*.24)*highlight*d;
      #endif
    #endif
    #if defined(EARTH) || defined(TRUNKS)
      col*=vec3(.58,.63,.872)+dapple(wp)*.72;
      col*=.62+texture2D(paint,grain.xy*1.6).xyz;
    #endif
    #ifdef CANOPY
      vec4 b=texture2D(bough,grain.xy);
      if(b.a<.4)discard;
      col*=.25+b.rgb*vec3(1.28,1.35,1.1);
    #endif
    #if defined(WILLOW) || defined(IRIS) || defined(CANOPY)
      float d=dapple(wp);
      float stem=smoothstep(-.16,1.57,wp.y);
      float warm=exp(-.25*sq(wp.x-2.66)-.025*sq(wp.z+3.5));
      vec3 light=mix(vec3(.29,.433,.571),vec3(1.52,1.21,.761),d*.891+warm*.109);
      col*=light*(.29+.77*stem);
      #ifdef IRIS
        col+=vec3(.082,.087,.035)*smoothstep(.1,.83,abs(grain.y))*stem*d;
      #endif
      #ifdef WILLOW
        float brightTip=pow(max(0.,grain.x),3.);
        col*=.89+.279*brightTip;
      #endif
      col+=sun*warm*stem*.059*d;
    #endif
    #ifdef PADS
      vec3 n=normalize(worldNormal);
      float angle=grain.x;
      float veins=pow(max(0.,cos(angle*15.+sin(angle*3.)+grain.y*.22)),23.)*grain.y;
      float edge=smoothstep(.938,1.,grain.y);
      vec3 brush=texture2D(paint,vec2(grain.y*.63,angle*.64)).rgb-.5;
      col*=1.+1.06*brush+veins*.41;
      col*=mix(vec3(.375,.55,.73),vec3(1.66,1.33,1.22),.23+.77*dapple(wp));
      col+=edge*vec3(.099,.126,.087)+veins*vec3(.06,.07,.037);
      col+=vec3(.085,.112,.156)*pow(1.-abs(dot(eyeRay,n)),4.);
    #endif
    #ifdef PETALS
      vec3 n=normalize(worldNormal);
      float t=grain.x,fold=abs(grain.y);
      vec3 brush=texture2D(paint,vec2(.63*t,.67*grain.y)).rgb-.5;
      float translucency=.46+.45*abs(dot(n,vec3(.357,.793,-.486)));
      float satin=pow(1.-abs(dot(n,eyeRay)),2.);
      float energy=.54+.357*translucency+.064*dapple(wp);
      col*=energy*(.53+.516*t+.136*fold+.44*brush);
      col+=vec3(.135,.072,.058)*satin*t+.057*sun*pow(t,6.);
      float rib=exp(-sq(grain.y*14.));
      col+=sun*(.046*rib+.066*pow(fold,8.))*sin(t*3.14);
      col*=1.+.14*(texture2D(paint,vec2(.51*t,grain.y*2.36)).r-.5);
    #endif
    #ifdef DOTS
      col*=.84+.43*grain.x+.29*dapple(wp);
    #endif
    #if defined(DEW) || defined(DROP)
      vec3 n=normalize(worldNormal);
      vec3 ray=reflect(eyeRay,n);
      float rim=pow(1.-abs(dot(n,eyeRay)),2.);
      col=mix(vec3(.033,.089,.137),vec3(.514,.839,.84),smoothstep(-.7,.5,ray.y));
      col+=vec3(.24,.154,.04)*exp(-sq(ray.y+.19)*39.);
      col*=.83+texture2D(paint,ray.xy*.23).g*.42;
      col+=vec3(.46,.58,.66)*rim+sun*2.*pow(max(0.,dot(ray,sunRay)),26.);
      col+=vec3(.94,1.,1.)*smoothstep(.90,.978,dot(ray,vec3(-.37,.83,.416)));
    #endif
    #ifdef POND
      vec3 w=wave(rest);
      vec4 brush=texture2D(paint,rest*vec2(.421,1.2));
      vec4 shade=texture2D(paint,rest*vec2(.19,.31)+vec2(.4,.57));
      vec2 uv=mirrorCoord.xy/mirrorCoord.w*.5+.5;
      vec2 grad=w.yz+(.0125*brush.rg-.00625);
      vec2 shift=(mat3(viewMatrix)*vec3(grad.x,grad.y*.77,grad.y)).xy;
      float falloff=smoothstep(0.,.095,min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y)));
      vec2 lookup=clamp(uv+vec2(.176,.244)*shift*falloff,vec2(.001),vec2(.999));
      vec3 reflected=texture2D(reflectionMap,lookup).rgb;
      float reflection=.492+.178*pow(1.-abs(eyeRay.y),3.);
      reflection+=.11*smoothstep(.24,.41,abs(eyeRay.y));
      float nearBridge=1.-smoothstep(.64,1.8,abs(wp.z));
      float ao=texture2D(leafShadows,rest/vec2(12.,24.)+.5).r;
      vec3 deep=mix(vec3(.058,.042,.104),vec3(.032,.196,.171),shade.a);
      deep+=vec3(.017,.041,.063)*brush.a;
      col=mix(deep,reflected*vec3(.67,.78,.95),reflection);
      col+=vec3(.007,.011,.027)*(.63+shade.g);
      col*=.81+.34*brush.g+.22*(shade.r-.5);
      col*=1.-nearBridge*.52;
      col*=.27+.73*ao;
      // The wake catches thin, broken pink and citron highlights at the crests.
      float wake=max(0.,splashTime);
      float crest=length(rest-strike)-.71*wake;
      float envelope=exp(-sq(5.7*crest)-wake*1.19)*step(0.,splashTime);
      float rings=pow(max(0.,cos(78.*crest+11.*wake)),28.);
      float shimmer=texture2D(paint,3.*rest).g;
      col+=mix(vec3(.82,.60,.78),vec3(.8,.91,.75),brush.a)*envelope*rings*smoothstep(.37,.75,shimmer);
      // Small patches of paint live on the surface, spanning pools of reflected green.
      col+=vec3(.088,.091,.115)*smoothstep(.67,.9,brush.r)*(.44+.71*shade.a);
      // Narrow, broken light catching the ridges of the reflected arch.
      float stretch=max(abs(grad.x),abs(grad.y));
      float gleam=smoothstep(.061,.138,stretch);
      float ribbon=smoothstep(.35,.9,brush.g)*.385+.037;
      col+=mix(cool,sun,brush.b)*gleam*ribbon;
      vec3 reflectionRay=reflect(eyeRay,normalize(vec3(-grad.x,1.,-grad.y)));
      float glint=pow(max(0.,dot(reflectionRay,sunRay)),42.);
      col+=sun*glint*(.048+brush.g*.11)+.054*sun*pow(brush.r,5.);
    #endif
    #ifdef SCUMBLE
      float light=.79+.34*sin(rest.x*3.41+rest.y*11.+1.37*clockTime);
      col*=light;
    #endif
    #ifndef SKY
      float distanceHaze=1.-exp(-.0027*max(0.,dist-1.)-.00088*sq(max(0.,dist-4.)));
      vec3 air=mix(vec3(.26,.383,.47),vec3(.98,.819,.436),pow(lightDot,6.));
      col=mix(col,air,min(.83,distanceHaze));
      float aureole=pow(lightDot,76.)*(1.-exp(-.083*dist));
      col+=sun*aureole*.416;
      // Soft-edged columns of warm haze in the gap between two willow crowns.
      vec3 toward=vec3(2.47,2.8,-3.7)-cameraPosition;
      float depth=clamp(dot(eyeRay,toward),0.,dist);
      vec3 beam=eyeRay*depth-toward;
      vec2 cut=beam.xz-vec2(.341,-.325)*beam.y;
      float fleck=.56+.26*sin(4.*cut.x+1.8*cut.y)+.16*sin(13.*cut.x+4.6*cut.y);
      float shafts=exp(-dot(cut,cut)*.4)*fleck;
      col+=shafts*vec3(.204,.161,.07)*smoothstep(.12,4.,depth);
    #endif
    gl_FragColor=vec4(resolveColor(max(vec3(0.),col)),1.);
    #include <colorspace_fragment>
  }
`,Y=Math.hypot(1,.18),X=6.8*36/45.5,Z=X*3302/4096,re={center:[0,2.07-1.224/Y,11.2-6.8/Y],width:X,height:Z},Q={eye:[0,2.07,11.2],target:[0,.054,0],fov:Math.atan(.5*Z/6.8)*360/Math.PI},ie={...Q,fov:Math.atan(.5*Z/6.8/.805)*360/Math.PI},$={source:Q,splash:{eye:[-1.069,.208,5.822],target:[-.838,.023,5.39],fov:t(30.5),near:.005},arch:{eye:[-1.85,.62,7.02],target:[.36,.78,-.5],fov:t(23.5),near:.012},lily:{eye:[-1.131,.204,6.097],target:[-.715,.074,5.21],fov:t(34),near:.005},reflection:{eye:[-.66,.9,6.4],target:[0,0,4.5],fov:t(26)},beneath:{eye:[.25,.57,.94],target:[.15,.84,-3.2],fov:t(20)},reverse:{eye:[.62,.844,-4.8],target:[-.09,1.17,1.21],fov:t(21)}},ae=r({createWorld:()=>oe}),oe=async e=>{let t=new p,n=e.low||e.mobile,[r,o,u]=await Promise.all([t.loadAsync(e.asset(`impasto.webp`)),t.loadAsync(e.asset(`bough.webp`)),ee(n)]);r.wrapS=r.wrapT=y;let m=new f,h=new s;m.name=`Giverny · garden`,h.name=`Giverny · pond`;let C=function(e,t){let{renderer:n,source:r}=e,i=new a(2,2,{colorSpace:g}),o=new T,s=new G().makeScale(1,-1,1);o.matrixAutoUpdate=o.matrixWorldAutoUpdate=!1;let c=_(r).uRevealBypass;return{target:i,render:function({width:r,height:a,camera:l}){let u=Math.min(e.low?.27:e.mobile?.38:.5,1080/Math.max(r,a));i.setSize(Math.max(1,Math.round(r*u)),Math.max(1,Math.round(a*u))),o.matrixWorld.multiplyMatrices(s,l.matrixWorld),o.matrixWorldInverse.copy(o.matrixWorld).invert(),o.projectionMatrix.copy(l.projectionMatrix),o.projectionMatrixInverse.copy(l.projectionMatrixInverse),o.near=l.near,o.far=l.far;let d=n.getRenderTarget(),f=n.shadowMap.autoUpdate,p=n.xr.enabled,m=c.value;c.value=1,n.xr.enabled=!1,n.shadowMap.autoUpdate=!1;try{n.setRenderTarget(i),n.render(t,o)}finally{n.setRenderTarget(d),n.shadowMap.autoUpdate=f,n.xr.enabled=p,c.value=m}}}}(e,m),{shadow:S,geometry:v}=u,w={..._(e.source),paint:{value:r},bough:{value:o},reflectionMap:{value:C.target.texture},leafShadows:{value:S},clockTime:{value:0},splashTime:{value:-1},strike:{value:new c(V[0],V[2])}},x=[],E=(e,t,n=m)=>{let r=new i(t,function(e,t){return new d({name:`Giverny · `+e,uniforms:t,defines:{[e.toUpperCase()]:1},vertexShader:te,fragmentShader:ne,toneMapped:!1,side:2})}(e,w));return r.name=`Giverny · `+e,n.add(r),x.push(r),r},{timber:D,accents:I,petals:A,pads:M,dots:N,dew:P,pond:O,scumble:L,...R}=v,z=E(`timber`,D);E(`accents`,I);let H=E(`petals`,A),U=E(`pads`,M);E(`dots`,N),E(`dew`,P);for(let[e,t]of Object.entries(R))E(e,t);let W=E(`sky`,new l(59,48,24));W.renderOrder=50,W.frustumCulled=!1;let b=E(`pond`,O,h);E(`scumble`,L,h);let{r:K}=j(875),q=E(`drop`,new l(1,28,20)),J=Array.from({length:10},(e,t)=>{let n=new i(new l(1,9,6),q.material);m.add(n);let r=t*k/10+K(-.18,.18),a=K(.18,.43);return{item:n,vx:a*Math.cos(r),vz:a*Math.sin(r),vy:K(.66,1.3),radius:K(.0012,.0044)}});return e.scene.add(m,h),{home:ie,frame:re,hero:$.arch,poses:$,orbit:{pivot:[.36,.78,-.5],min:.105,max:10.8,minY:.071,maxY:4.86},anchors:{lily:B,arch:[0,1.68,0],splash:V,willow:[-3.26,3.52,-1.67]},pick:[z,H,U,b],constrain([e,t,n]){let r=Math.cbrt((Math.abs(e)/2.91)**3+(Math.abs(n)/(n<0?4.61:8.56))**3);r>1&&(e/=r,n/=r);let i=F(e)-.383;return Math.abs(n)<.8&&t>i&&t<i+.51&&(t=t<i+.26?i:i+.51),Math.abs(Math.abs(n)-.605)<.143&&t>=i+.5&&t<i+1.75&&(n=Math.sign(n)*(Math.abs(n)<.605?.462:.748)),[e,t,n]},update(e){let t=e.reveal>.104;m.visible=h.visible=t,t&&(w.clockTime.value=e.time,w.splashTime.value=e.cues?.splash??(e.time+.53)%7,function(e){let t=.009-1.23*e-1.2*e*e;q.visible=e>-.045&&e<=.028,q.position.set(V[0],t,V[2]),q.scale.set(.014,.019,.014);for(let{item:t,vx:n,vy:r,vz:i,radius:a}of J){let o=e*(r-4.905*e);t.visible=o>0,t.position.set(V[0]+n*e,o,V[2]+i*e),t.scale.set(a,a*1.23,a)}}(w.splashTime.value),C.render(e))},dispose(){h.removeFromParent(),m.removeFromParent();for(let e of x)e.geometry.dispose(),e.material.dispose();for(let{item:e}of J)e.geometry.dispose();for(let e of[r,o,S])e.dispose();C.target.dispose()}}};export{F as a,A as c,oe as createWorld,N as d,R as i,M as l,q as n,P as o,V as r,j as s,ae as t,k as u};