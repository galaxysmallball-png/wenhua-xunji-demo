"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[3436],{55981:(e,t,r)=>{r.d(t,{Q:()=>u});var a=r(54568),o=r(73959),n=r(17941),i=r(17163),s=r(7620),l=r(66339),m=r(65433);let p=["key","fill","rim","ambient","environment","pedestal","floor","shadow","beam"];function c(){let e=new Uint8Array(16384);for(let t=0;t<64;t++)for(let r=0;r<64;r++){let a=(64*t+r)*4,o=Math.hypot((2*r+1)/64-1,(2*t+1)/64-1);e.set([255,255,255,Math.round(255*Math.max(0,1-o*o)**2.8)],a)}let t=new l.GYF(e,64,64,l.GWd);return t.magFilter=t.minFilter=l.k6q,t.needsUpdate=!0,t}function d(){let e=new Uint8Array(65536),t=7347;for(let r=0;r<128;r++)for(let a=0;a<128;a++){let o=Math.round(233+4*Math.sin(a/128*Math.PI*6+Math.cos(r/128*Math.PI*4))+((t=Math.imul(t,1664525)+0x3c6ef35f>>>0)/0x100000000-.5)*27);e.set([o,o,o,255],(128*r+a)*4)}let r=new l.GYF(e,128,128,l.GWd);return r.wrapS=r.wrapT=l.GJx,r.repeat.set(4,4),r.magFilter=l.k6q,r.minFilter=l.$_I,r.generateMipmaps=!0,r.needsUpdate=!0,r}function u({layout:e,lighting:t,beamLevel:r}){let f=(0,i.D)(e=>e.invalidate),h=(0,s.useRef)(null),x=(0,s.useRef)(null),y=(0,s.useRef)(null),v=(0,s.useRef)(null),g=(0,s.useRef)(null),b=(0,s.useRef)(null),M=m.B5[t],w=(0,s.useRef)(M).current,P=(0,s.useRef)({...w}),j=(0,s.useRef)({from:{...P.current},started:-1/0}),S=(0,s.useMemo)(()=>{let t=new l.B69,r=new l.B69;return t.position.copy(e.keyTarget),r.position.copy(e.center),{key:t,portrait:r}},[e]),{center:R,height:z,ground:F,pedestalRadius:k,keyDistance:A}=e,I=(0,s.useMemo)(()=>{let e;return{top:(e=e=>new l.nzx(e.map(([e,t])=>new l.I9Y(e*k,t*z)),112))([[0,-.023],[.959,-.023],[.983,-.018],[.987,-.013],[.981,-.006],[.966,-.002],[.948,0],[0,0]]),side:e([[0,-.081],[.91,-.081],[.962,-.079],[.984,-.074],[.988,-.066],[.988,-.028],[.983,-.022],[.958,-.02],[0,-.02]])}},[k,z]),C=(0,s.useMemo)(c,[]),T=(0,s.useMemo)(d,[]),_=(0,s.useMemo)(()=>t=>{t.uniforms.spotFootprint={value:new l.I9Y(.94*k,.82*k)},t.uniforms.spotCenter={value:new l.I9Y(e.beam.bottom.x-R.x,e.beam.bottom.z-R.z)},t.vertexShader="varying vec2 plinthPosition;\n"+t.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\nplinthPosition = position.xz;"),t.fragmentShader="varying vec2 plinthPosition;\nuniform vec2 spotFootprint, spotCenter;\n"+t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float distanceFromSpot = length((plinthPosition - spotCenter) / spotFootprint);
      diffuseColor.rgb *= mix(0.64, 1.11, 1.0 - smoothstep(0.11, 1.2, distanceFromSpot));`)},[e,R,k]),W=(0,s.useMemo)(()=>(0,a.jsxs)(o.OH,{resolution:128,frames:1,environmentIntensity:w.environment,children:[(0,a.jsx)(n.O,{color:"#fff1dc",intensity:2.45,position:[-z,1.68*z,1.06*z],target:R.toArray(),"scale-x":1.35*z,"scale-y":1.45*z}),(0,a.jsx)(n.O,{color:"#e6edf3",intensity:1.27,position:[1.17*z,.91*z,.96*z],target:R.toArray(),"scale-x":1.6*z,"scale-y":1.44*z}),(0,a.jsx)(n.O,{color:"#ece0d2",intensity:1.54,position:[.71*z,1.21*z,-(1.16*z)],target:R.toArray(),"scale-x":.94*z,"scale-y":1.54*z}),(0,a.jsx)(n.O,{color:"#c0afa0",intensity:.4,position:[0,-.76,0],rotation:[-Math.PI/2,0,0],scale:2.5*z})]}),[R,z,w.environment]);(0,s.useEffect)(()=>()=>{I.top.dispose(),I.side.dispose(),C.dispose(),T.dispose()},[I,C,T]),(0,s.useLayoutEffect)(()=>{j.current={from:{...P.current},started:performance.now()},f()},[t,f]),(0,i.F)(({scene:e,invalidate:t})=>{if(!h.current||!x.current||!y.current||!v.current||!g.current||!b.current)return;let a=P.current,{from:o,started:n}=j.current,i=matchMedia("(prefers-reduced-motion: reduce)").matches?1:l.cj9.smoothstep(performance.now()-n,0,520);for(let e of p)a[e]=l.cj9.lerp(o[e],M[e],i);h.current.intensity=a.key*A**2,h.current.shadow.intensity=a.shadow,x.current.intensity=a.fill,y.current.intensity=a.rim,v.current.intensity=a.ambient,g.current.intensity=a.pedestal*z**2,b.current.opacity=a.floor,r.current=a.beam,e.environmentIntensity=a.environment,i<1&&t()});let q=F-.083*z;return(0,a.jsxs)(a.Fragment,{children:[W,(0,a.jsx)("primitive",{object:S.key}),(0,a.jsx)("primitive",{object:S.portrait}),(0,a.jsx)("spotLight",{ref:h,position:e.keyPosition,target:S.key,color:"#fff0db",intensity:w.key*A**2,distance:e.keyRange,decay:2,angle:e.keyAngle,penumbra:.76,castShadow:!0,"shadow-mapSize":[1024,1024],"shadow-camera-near":e.shadowNear,"shadow-bias":-12e-5,"shadow-normalBias":.002,"shadow-radius":4.1,"shadow-intensity":w.shadow}),(0,a.jsx)("directionalLight",{ref:x,color:"#eef0f0",intensity:w.fill,target:S.portrait,position:[-(.62*z),.95*z,1.68*z]}),(0,a.jsx)("directionalLight",{ref:y,color:"#f4ddc6",intensity:w.rim,target:S.portrait,position:[.65*z,1.44*z,-(1.07*z)]}),(0,a.jsx)("hemisphereLight",{ref:v,color:"#d5dce3",groundColor:"#70645c",intensity:w.ambient}),(0,a.jsx)("pointLight",{ref:g,color:"#ffe8d2",intensity:w.pedestal*z**2,decay:2,distance:1.04*z,position:[R.x-.09*z,F+.36*z,R.z+.12*z]}),(0,a.jsxs)("group",{position:[R.x,F,R.z],children:[(0,a.jsx)("mesh",{geometry:I.top,receiveShadow:!0,children:(0,a.jsx)("meshStandardMaterial",{color:"#c8b9a5",map:T,bumpMap:T,bumpScale:.0026,roughness:.84,metalness:.025,onBeforeCompile:_})}),(0,a.jsx)("mesh",{geometry:I.side,receiveShadow:!0,children:(0,a.jsx)("meshStandardMaterial",{color:"#454441",map:T,roughness:.78,metalness:.12})})]}),(0,a.jsxs)("mesh",{position:[R.x+.04*z,q,.06*z],rotation:[-Math.PI/2,0,0],renderOrder:1,children:[(0,a.jsx)("planeGeometry",{args:[6.2*k,4.4*k]}),(0,a.jsx)("meshBasicMaterial",{ref:b,map:C,color:"#b4a394",transparent:!0,opacity:w.floor,depthWrite:!1})]}),(0,a.jsxs)("mesh",{position:[R.x+.018*z,q+.001,R.z+.014*z],rotation:[-Math.PI/2,0,0],renderOrder:2,children:[(0,a.jsx)("planeGeometry",{args:[3.02*k,2.87*k]}),(0,a.jsx)("meshBasicMaterial",{map:C,color:"#241e1a",transparent:!0,opacity:.64,depthWrite:!1})]}),(0,a.jsxs)("mesh",{position:[0,F+.0016,0],rotation:[-Math.PI/2,0,0],renderOrder:3,children:[(0,a.jsx)("planeGeometry",{args:[.24*z,.2*z]}),(0,a.jsx)("meshBasicMaterial",{map:C,color:"#382a24",transparent:!0,opacity:.63,depthWrite:!1})]})]})}},89330:(e,t,r)=>{r.d(t,{r:()=>m});var a=r(54568),o=r(17163),n=r(7620),i=r(66339);let s=`
  varying vec3 worldPosition;

  void main() {
    vec4 positionInWorld = modelMatrix * vec4(position, 1.0);
    worldPosition = positionInWorld.xyz;
    gl_Position = projectionMatrix * viewMatrix * positionInWorld;
  }
`,l=`
  varying vec3 worldPosition;
  uniform vec3 beamTop, beamAxis, volumeMin, volumeMax, beamColor;
  uniform float beamLength, topRadius, bottomRadius, level, nearPlane, farPlane;
  uniform vec2 screenSize;
  uniform sampler2D opaqueDepth;

  void main() {
    vec3 ray = normalize(worldPosition - cameraPosition);
    vec3 inverseRay = mix(vec3(-1.0), vec3(1.0), step(vec3(0.0), ray))
      / max(abs(ray), vec3(0.00001));
    vec3 a = (volumeMin - cameraPosition) * inverseRay;
    vec3 b = (volumeMax - cameraPosition) * inverseRay;
    vec3 entry = min(a, b);
    vec3 exit = max(a, b);
    float facing = -(viewMatrix * vec4(ray, 0.0)).z;
    float start = max(nearPlane / facing, max(max(entry.x, entry.y), entry.z));
    float stop = min(min(exit.x, exit.y), exit.z);

    // Opaque geometry terminates the ray before any light behind the bronze is integrated.
    vec2 screenUV = gl_FragCoord.xy / screenSize;
    float depth = texture2D(opaqueDepth, screenUV).r;
    float opaqueDistance = nearPlane * farPlane
      / ((farPlane - depth * (farPlane - nearPlane)) * facing);
    float foreground = opaqueDistance < stop ? 0.56 : 1.0;
    stop = min(stop, opaqueDistance);
    if (stop <= start) discard;

    const int samples = 24;
    float stepSize = (stop - start) / float(samples);
    vec3 samplePosition = cameraPosition + ray * (start + stepSize * 0.5);
    float densitySum = 0.0;

    for (int i = 0; i < samples; i++) {
      vec3 fromTop = samplePosition - beamTop;
      float alongAxis = dot(fromTop, beamAxis);
      float progress = clamp(alongAxis / beamLength, 0.0, 1.0);
      float radius = mix(topRadius, bottomRadius, pow(progress, 3.0));
      float radial = length(fromTop - alongAxis * beamAxis) / radius;
      float edge = 1.0 - smoothstep(0.0, 1.0, radial);
      float endFade = smoothstep(0.0, 0.14, progress) * (1.0 - smoothstep(0.94, 1.0, progress));
      densitySum += edge * edge * endFade * mix(1.85, 0.58, progress);
      samplePosition += ray * stepSize;
    }

    float opacity = (1.0 - exp(-densitySum * stepSize * level)) * foreground;
    if (opacity < 0.002) discard;
    gl_FragColor = vec4(beamColor, opacity);
    #include <colorspace_fragment>
  }
`;function m({beam:e,level:t}){let r=(0,n.useRef)(null),p=(0,n.useRef)(null),c=(0,n.useMemo)(()=>({target:new i.nWS(1,1,{depthTexture:new i.VCu(1,1,i.bkx)}),material:new i.CSG({colorWrite:!1}),hidden:[],size:new i.I9Y}),[]),d=(0,n.useMemo)(()=>{let t=new i.Pq0(1,Math.hypot(e.axis.x,e.axis.z),1).multiplyScalar(e.bottomRadius),r=e.top.clone().min(e.bottom).sub(t),a=e.top.clone().max(e.bottom).add(t);return{center:r.clone().lerp(a,.5),dimensions:a.clone().sub(r),uniforms:{beamTop:{value:e.top},beamAxis:{value:e.axis},beamLength:{value:e.top.distanceTo(e.bottom)},topRadius:{value:e.topRadius},bottomRadius:{value:e.bottomRadius},volumeMin:{value:r},volumeMax:{value:a},beamColor:{value:new i.Q1f("#e9d0af")},level:{value:0},nearPlane:{value:0},farPlane:{value:0},screenSize:{value:c.size},opaqueDepth:{value:c.target.depthTexture}}}},[e,c]);return(0,n.useEffect)(()=>()=>{c.target.dispose(),c.material.dispose()},[c]),(0,o.F)(({camera:e,gl:a,scene:o})=>{if(!r.current||!p.current||!(e instanceof i.ubm))return;let{target:n,material:s,size:l,hidden:m}=c;a.getDrawingBufferSize(l),n.setSize(Math.max(1,Math.round(.8*l.x)),Math.max(1,Math.round(.8*l.y)));let u=p.current.uniforms;u.level.value=10*t.current/d.uniforms.beamLength.value,u.nearPlane.value=e.near,u.farPlane.value=e.far;let f=a.getRenderTarget(),h=o.overrideMaterial,x=a.shadowMap.enabled;o.traverseVisible(e=>{e instanceof i.eaF&&(Array.isArray(e.material)?e.material.every(e=>e.transparent):e.material.transparent)&&(m.push(e),e.visible=!1)});try{o.overrideMaterial=s,a.shadowMap.enabled=!1,a.setRenderTarget(n),a.clear(!1,!0,!1),a.render(o,e)}finally{for(let e of m)e.visible=!0;m.length=0,o.overrideMaterial=h,a.shadowMap.enabled=x,a.setRenderTarget(f)}}),(0,a.jsxs)("mesh",{ref:r,position:d.center,renderOrder:4,children:[(0,a.jsx)("boxGeometry",{args:d.dimensions.toArray()}),(0,a.jsx)("shaderMaterial",{ref:p,vertexShader:s,fragmentShader:l,uniforms:d.uniforms,side:i.hsX,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1})]})}}}]);