"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[3436],{55981:(e,t,r)=>{r.d(t,{Q:()=>p});var o=r(54568),a=r(73959),n=r(17941),i=r(17163),s=r(7620),l=r(66339),c=r(65433);let u=["key","fill","rim","ambient","environment","pedestal","floor","shadow","beam"];function m(){let e=new Uint8Array(16384);for(let t=0;t<64;t++)for(let r=0;r<64;r++){let o=(64*t+r)*4,a=Math.hypot((2*r+1)/64-1,(2*t+1)/64-1);e.set([255,255,255,Math.round(255*Math.max(0,1-a*a)**2.8)],o)}let t=new l.GYF(e,64,64,l.GWd);return t.magFilter=t.minFilter=l.k6q,t.needsUpdate=!0,t}function d(){let e=new Uint8Array(65536),t=7347;for(let r=0;r<128;r++)for(let o=0;o<128;o++){let a=Math.round(233+4*Math.sin(o/128*Math.PI*6+Math.cos(r/128*Math.PI*4))+((t=Math.imul(t,1664525)+0x3c6ef35f>>>0)/0x100000000-.5)*27);e.set([a,a,a,255],(128*r+o)*4)}let r=new l.GYF(e,128,128,l.GWd);return r.wrapS=r.wrapT=l.GJx,r.repeat.set(4,4),r.magFilter=l.k6q,r.minFilter=l.$_I,r.generateMipmaps=!0,r.needsUpdate=!0,r}function p({layout:e,lighting:t,beamLevel:r,workshop:f=!1,immediate:h=!1,settleLighting:x}){let y=(0,i.D)(e=>e.invalidate),v=(0,i.D)(e=>e.scene),g=(0,s.useRef)(null),b=(0,s.useRef)(null),M=(0,s.useRef)(null),w=(0,s.useRef)(null),P=(0,s.useRef)(null),j=(0,s.useRef)(null),S=c.B5[t],z=(0,s.useMemo)(()=>new l.Q1f(f&&"detail"===t?"#ffc58e":"#fff0db"),[f,t]),R=(0,s.useMemo)(()=>new l.Q1f(f&&"dark"===t?"#e4ecff":"#f4ddc6"),[f,t]),k=(0,s.useRef)(S).current,F=(0,s.useRef)({...k}),C=(0,s.useRef)({from:{...F.current},started:-1/0}),A=(0,s.useRef)({key:z.clone(),rim:R.clone()}),I=(0,s.useMemo)(()=>{let t=new l.B69,r=new l.B69;return t.position.copy(e.keyTarget),r.position.copy(e.center),{key:t,portrait:r}},[e]),{center:T,height:_,ground:D,pedestalRadius:L,keyDistance:W}=e,q=(0,s.useMemo)(()=>{let e;return{top:(e=e=>new l.nzx(e.map(([e,t])=>new l.I9Y(e*L,t*_)),112))([[0,-.023],[.959,-.023],[.983,-.018],[.987,-.013],[.981,-.006],[.966,-.002],[.948,0],[0,0]]),side:e([[0,-.081],[.91,-.081],[.962,-.079],[.984,-.074],[.988,-.066],[.988,-.028],[.983,-.022],[.958,-.02],[0,-.02]])}},[L,_]),G=(0,s.useMemo)(m,[]),O=(0,s.useMemo)(d,[]),B=(0,s.useMemo)(()=>t=>{t.uniforms.spotFootprint={value:new l.I9Y(.94*L,.82*L)},t.uniforms.spotCenter={value:new l.I9Y(e.beam.bottom.x-T.x,e.beam.bottom.z-T.z)},t.vertexShader="varying vec2 plinthPosition;\n"+t.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\nplinthPosition = position.xz;"),t.fragmentShader="varying vec2 plinthPosition;\nuniform vec2 spotFootprint, spotCenter;\n"+t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float distanceFromSpot = length((plinthPosition - spotCenter) / spotFootprint);
      diffuseColor.rgb *= mix(0.64, 1.11, 1.0 - smoothstep(0.11, 1.2, distanceFromSpot));`)},[e,T,L]),E=(0,s.useMemo)(()=>(0,o.jsxs)(a.OH,{resolution:128,frames:1,environmentIntensity:k.environment,children:[(0,o.jsx)(n.O,{color:"#fff1dc",intensity:2.45,position:[-_,1.68*_,1.06*_],target:T.toArray(),"scale-x":1.35*_,"scale-y":1.45*_}),(0,o.jsx)(n.O,{color:"#e6edf3",intensity:1.27,position:[1.17*_,.91*_,.96*_],target:T.toArray(),"scale-x":1.6*_,"scale-y":1.44*_}),(0,o.jsx)(n.O,{color:"#ece0d2",intensity:1.54,position:[.71*_,1.21*_,-(1.16*_)],target:T.toArray(),"scale-x":.94*_,"scale-y":1.54*_}),(0,o.jsx)(n.O,{color:"#c0afa0",intensity:.4,position:[0,-.76,0],rotation:[-Math.PI/2,0,0],scale:2.5*_})]}),[T,_,k.environment]);function U(e){if(!g.current||!b.current||!M.current||!w.current||!P.current||!j.current)return;let t=F.current,{from:o}=C.current;for(let r of u)t[r]=l.cj9.lerp(o[r],S[r],e);g.current.intensity=t.key*W**2,f&&(g.current.color.lerpColors(A.current.key,z,e),M.current.color.lerpColors(A.current.rim,R,e)),g.current.shadow.intensity=t.shadow,b.current.intensity=t.fill,M.current.intensity=t.rim,w.current.intensity=t.ambient,P.current.intensity=t.pedestal*_**2,j.current.opacity=t.floor,r.current=t.beam,v.environmentIntensity=t.environment}(0,s.useEffect)(()=>()=>{q.top.dispose(),q.side.dispose(),G.dispose(),O.dispose()},[q,G,O]),(0,s.useLayoutEffect)(()=>{C.current={from:{...F.current},started:h?-1/0:performance.now()},g.current&&M.current&&(A.current.key.copy(g.current.color),A.current.rim.copy(M.current.color)),y()},[t,h,y]),(0,s.useLayoutEffect)(()=>{if(x)return x.current=()=>{C.current.started=-1/0,U(1)},()=>{x.current=null}}),(0,i.F)(()=>{let e=matchMedia("(prefers-reduced-motion: reduce)").matches?1:l.cj9.smoothstep(performance.now()-C.current.started,0,520);U(e),e<1&&y()});let Y=D-.083*_;return(0,o.jsxs)(o.Fragment,{children:[E,(0,o.jsx)("primitive",{object:I.key}),(0,o.jsx)("primitive",{object:I.portrait}),(0,o.jsx)("spotLight",{ref:g,position:e.keyPosition,target:I.key,color:f?void 0:"#fff0db",intensity:k.key*W**2,distance:e.keyRange,decay:2,angle:e.keyAngle,penumbra:.76,castShadow:!0,"shadow-mapSize":[1024,1024],"shadow-camera-near":e.shadowNear,"shadow-bias":-12e-5,"shadow-normalBias":.002,"shadow-radius":4.1,"shadow-intensity":k.shadow}),(0,o.jsx)("directionalLight",{ref:b,color:"#eef0f0",intensity:k.fill,target:I.portrait,position:[-(.62*_),.95*_,1.68*_]}),(0,o.jsx)("directionalLight",{ref:M,color:f?void 0:"#f4ddc6",intensity:k.rim,target:I.portrait,position:[.65*_,1.44*_,-(1.07*_)]}),(0,o.jsx)("hemisphereLight",{ref:w,color:"#d5dce3",groundColor:"#70645c",intensity:k.ambient}),(0,o.jsx)("pointLight",{ref:P,color:"#ffe8d2",intensity:k.pedestal*_**2,decay:2,distance:1.04*_,position:[T.x-.09*_,D+.36*_,T.z+.12*_]}),(0,o.jsxs)("group",{position:[T.x,D,T.z],children:[(0,o.jsx)("mesh",{geometry:q.top,receiveShadow:!0,children:(0,o.jsx)("meshStandardMaterial",{color:"#c8b9a5",map:O,bumpMap:O,bumpScale:.0026,roughness:.84,metalness:.025,onBeforeCompile:B})}),(0,o.jsx)("mesh",{geometry:q.side,receiveShadow:!0,children:(0,o.jsx)("meshStandardMaterial",{color:"#454441",map:O,roughness:.78,metalness:.12})})]}),(0,o.jsxs)("mesh",{position:[T.x+.04*_,Y,T.z+.06*_],rotation:[-Math.PI/2,0,0],renderOrder:1,children:[(0,o.jsx)("planeGeometry",{args:[6.2*L,4.4*L]}),(0,o.jsx)("meshBasicMaterial",{ref:j,map:G,color:"#b4a394",transparent:!0,opacity:k.floor,depthWrite:!1})]}),(0,o.jsxs)("mesh",{position:[T.x+.018*_,Y+.001,T.z+.014*_],rotation:[-Math.PI/2,0,0],renderOrder:2,children:[(0,o.jsx)("planeGeometry",{args:[3.02*L,2.87*L]}),(0,o.jsx)("meshBasicMaterial",{map:G,color:"#241e1a",transparent:!0,opacity:.64,depthWrite:!1})]}),(0,o.jsxs)("mesh",{position:[T.x,D+.0016,T.z],rotation:[-Math.PI/2,0,0],renderOrder:3,children:[(0,o.jsx)("planeGeometry",{args:[.24*_,.2*_]}),(0,o.jsx)("meshBasicMaterial",{map:G,color:"#382a24",transparent:!0,opacity:.63,depthWrite:!1})]})]})}},89330:(e,t,r)=>{r.d(t,{r:()=>c});var o=r(54568),a=r(17163),n=r(7620),i=r(66339);let s=`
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
`;function c({beam:e,level:t}){let r=(0,n.useRef)(null),u=(0,n.useRef)(null),m=(0,n.useMemo)(()=>({target:new i.nWS(1,1,{depthTexture:new i.VCu(1,1,i.bkx)}),material:new i.CSG({colorWrite:!1}),hidden:[],size:new i.I9Y}),[]),d=(0,n.useMemo)(()=>{let t=new i.Pq0(1,Math.hypot(e.axis.x,e.axis.z),1).multiplyScalar(e.bottomRadius),r=e.top.clone().min(e.bottom).sub(t),o=e.top.clone().max(e.bottom).add(t);return{center:r.clone().lerp(o,.5),dimensions:o.clone().sub(r),uniforms:{beamTop:{value:e.top},beamAxis:{value:e.axis},beamLength:{value:e.top.distanceTo(e.bottom)},topRadius:{value:e.topRadius},bottomRadius:{value:e.bottomRadius},volumeMin:{value:r},volumeMax:{value:o},beamColor:{value:new i.Q1f("#e9d0af")},level:{value:0},nearPlane:{value:0},farPlane:{value:0},screenSize:{value:m.size},opaqueDepth:{value:m.target.depthTexture}}}},[e,m]);return(0,n.useEffect)(()=>()=>{m.target.dispose(),m.material.dispose()},[m]),(0,a.F)(({camera:e,gl:o,scene:a})=>{if(!r.current||!u.current||!(e instanceof i.ubm))return;let{target:n,material:s,size:l,hidden:c}=m;o.getDrawingBufferSize(l),n.setSize(Math.max(1,Math.round(.8*l.x)),Math.max(1,Math.round(.8*l.y)));let p=u.current.uniforms;p.level.value=10*t.current/d.uniforms.beamLength.value,p.nearPlane.value=e.near,p.farPlane.value=e.far;let f=o.getRenderTarget(),h=a.overrideMaterial,x=o.shadowMap.enabled;a.traverseVisible(e=>{e instanceof i.eaF&&(Array.isArray(e.material)?e.material.every(e=>e.transparent):e.material.transparent)&&(c.push(e),e.visible=!1)});try{a.overrideMaterial=s,o.shadowMap.enabled=!1,o.setRenderTarget(n),o.clear(!1,!0,!1),o.render(a,e)}finally{for(let e of c)e.visible=!0;c.length=0,a.overrideMaterial=h,o.shadowMap.enabled=x,o.setRenderTarget(f)}}),(0,o.jsxs)("mesh",{ref:r,position:d.center,renderOrder:4,children:[(0,o.jsx)("boxGeometry",{args:d.dimensions.toArray()}),(0,o.jsx)("shaderMaterial",{ref:u,vertexShader:s,fragmentShader:l,uniforms:d.uniforms,side:i.hsX,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1})]})}}}]);