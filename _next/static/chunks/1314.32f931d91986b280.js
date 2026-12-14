"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[1314],{21314:(e,o,t)=>{t.r(o),t.d(o,{PatternCamera:()=>v,PatternError:()=>w,default:()=>M});var a=t(54568),r=t(50129),s=t(32620),n=t(17163),i=t(46546),l=t(7620),c=t(66339),m=t(89330),d=t(91999),h=t(55981);function p(e,o,t){if(!t)return[0,0,0];if(e.explode)return e.explode;let a=.145*o;return[0,.17*a,a]}var u=t(65433),g=t(80944),f=t(22142);let x=[0,1.2,0];function v({command:e,mode:o,dimensions:t,tableModel:r,technicalViews:i}){let m=(0,l.useRef)(null),{camera:d,size:h,invalidate:p}=(0,n.D)(),u=d instanceof c.qUd,g=!u||i?e.preset:void 0,f=h.width/Math.max(h.height,1),b=g?.clearance??.5*Math.hypot(t.x,t.z)+.17,y=Math.max(t.y+.44+(r?.48*t.z:0),(t.x+.26)/f),w=(0,l.useRef)(""),M=(0,l.useRef)(!0),j=(0,l.useMemo)(()=>({angles:new c.YHV,offset:new c.Pq0}),[]),P=(0,l.useMemo)(()=>({position:new c.YHV,target:new c.Pq0,zoom:1}),[]);return(0,l.useEffect)(()=>{p()},[e.revision,o,y,p]),(0,n.F)((a,s)=>{let n=m.current;if(!n)return;let i=[e.revision,o,Math.round(1e3*y)].join(":"),{angles:l,offset:f}=j;if(w.current!==i)if(w.current=i,M.current=!0,e.action)if(P.position.setFromVector3(f.copy(d.position).sub(n.target)),P.target.copy(n.target),P.zoom=d.zoom,"rotate"===e.action)P.position.theta+=Math.PI/6;else{let o="closer"===e.action;u?P.zoom=c.cj9.clamp(P.zoom*(o?1.24:.81),h.height/y/2,h.height/y*2.7):P.position.radius=c.cj9.clamp(P.position.radius*(o?.81:1.24),b,13)}else{let o=y/(2*Math.tan(c.cj9.degToRad(36)/2))*1.1+.27*t.z;P.target.set((e.center??0)*t.x,Math.max(.62,.46*t.y),0);let a=.17,s=1.3,n=o;if("side"===e.view&&(a=1.31,s=1.33),"back"===e.view&&(a=Math.PI+.13,s=1.38),"top"===e.view&&(a=.18,s=.24,n*=1.07),"detail"===e.view&&(a=-.2,s=1.38,n*=.56,P.target.y+=.19),r&&(P.target.y=.4*t.y,"front"===e.view&&(a=.26,s=.89),("side"===e.view||"back"===e.view)&&(s=.98),"detail"===e.view&&(s=.76)),g){let{target:e,scale:r}=g;({theta:a,phi:s}=g),P.target.set(e[0]*t.x,e[1]*t.y,e[2]*t.z),n=o*r}u&&(g||(a=0,s=r?.1:Math.PI/2),n=o+2),P.position.set(c.cj9.clamp(n,b,13),s,a),P.zoom=u?h.height/y/(g?.scale??1):1}if(!M.current)return;let x=matchMedia("(prefers-reduced-motion: reduce)").matches,v=x?1:1-Math.exp(-6*s);l.setFromVector3(f.copy(d.position).sub(n.target));let z=c.cj9.euclideanModulo(P.position.theta-l.theta+Math.PI,2*Math.PI)-Math.PI;l.set(c.cj9.lerp(l.radius,P.position.radius,v),c.cj9.lerp(l.phi,P.position.phi,v),l.theta+z*v),n.target.lerp(P.target,v),d.position.copy(f.setFromSpherical(l).add(n.target)),u&&(d.zoom=c.cj9.lerp(d.zoom,P.zoom,v),d.updateProjectionMatrix()),n.update(),M.current=!x&&(Math.abs(z)>.001||Math.abs(l.radius-P.position.radius)>.004||Math.abs(l.phi-P.position.phi)>.002||n.target.distanceToSquared(P.target)>2e-5||u&&Math.abs(d.zoom-P.zoom)>.025),M.current&&p()}),(0,a.jsx)(s.N,{ref:m,makeDefault:!0,target:x,enablePan:!1,enableRotate:!u,enableDamping:!0,dampingFactor:.1,rotateSpeed:.62,zoomSpeed:.74,minDistance:b,maxDistance:13,minZoom:h.height/y/2,maxZoom:h.height/y*2.7,minPolarAngle:u&&i?.001:.1,maxPolarAngle:Math.PI/2,onStart:()=>{M.current=!1}})}function b({part:e,material:o,displacement:t,shown:r,pose:s,onSelect:i,animate:m}){let d=(0,l.useRef)(null),h=(0,l.useRef)(null),p=(0,n.D)(e=>e.invalidate),u=(0,l.useRef)([...s?.pivot??[0,0,0]]);(0,l.useLayoutEffect)(()=>{e.geometry.morphAttributes.position&&h.current?.updateMorphTargets()},[e.geometry]),(0,f.ov)(o=>{h.current&&m&&m(e,h.current,o)}),(0,n.F)((e,o)=>{if(!d.current)return;let a=d.current.position,r=matchMedia("(prefers-reduced-motion: reduce)").matches?1:1-Math.exp(-5*o),[n,i,l]=t,[m,h,u]=s?.shift??[0,0,0],[g,f,x]=s?.pivot??[0,0,0],[v,b,y]=[n+m+g,i+h+f,l+u+x];a.set(c.cj9.lerp(a.x,v,r),c.cj9.lerp(a.y,b,r),c.cj9.lerp(a.z,y,r));let w=d.current.rotation,[M,j,P]=s?.rotation??[0,0,0];w.set(c.cj9.lerp(w.x,M,r),c.cj9.lerp(w.y,j,r),c.cj9.lerp(w.z,P,r)),Math.max(Math.abs(a.x-v),Math.abs(a.y-b),Math.abs(a.z-y),Math.abs(w.x-M),Math.abs(w.y-j),Math.abs(w.z-P))>.003&&p()});let[g,x,v]=s?.pivot??[0,0,0];return(0,a.jsx)("group",{name:e.title,ref:d,position:u.current,visible:r,dispose:null,children:(0,a.jsx)("mesh",{ref:h,position:[-g,-x,-v],geometry:e.geometry,material:o,castShadow:!0,receiveShadow:!0,onClick:r&&i?o=>{o.delta>4||(o.stopPropagation(),i(e.id))}:void 0})})}function y({layers:e,visible:o,exploded:t,offset:r,highlight:s,layerPoses:n,wornCopper:i,clay:m,layerAnimation:d,materialProgress:h,selectedLayers:u,onSelectLayer:f}){let x=(0,l.useMemo)(()=>{let e=(0,g.j)(s,i);if(!h)return e;for(let[o,t]of Object.entries(e)){if(!o.startsWith("copper-"))continue;let e=t.onBeforeCompile,a=t.customProgramCacheKey();t.customProgramCacheKey=()=>a+":modeling",t.onBeforeCompile=(o,a)=>{e.call(t,o,a),o.uniforms.modelFinish=h,o.fragmentShader=o.fragmentShader.replace("#include <common>","#include <common>\nuniform float modelFinish;").replace("#include <alphamap_fragment>",`#include <alphamap_fragment>
            diffuseColor.rgb = mix(vec3(.79,.75,.69), diffuseColor.rgb, modelFinish);`).replace("#include <normal_fragment_begin>","#include <normal_fragment_begin>\nvec3 clayNormal = normal;").replace("#include <clearcoat_normal_fragment_begin>",`#include <clearcoat_normal_fragment_begin>
            metalnessFactor *= modelFinish;
            roughnessFactor = mix(.86, roughnessFactor, modelFinish);
            normal = normalize(mix(clayNormal, normal, modelFinish));`)}}return e},[s,i,h]);(0,l.useEffect)(()=>()=>{for(let e of Object.values(x))e.dispose()},[x]);let v=(0,l.useMemo)(()=>m?new c._4j({color:"#e6e1d9",roughness:.86,metalness:0}):null,[m]);(0,l.useEffect)(()=>()=>v?.dispose(),[v]);let w=(0,l.useMemo)(()=>new Map([...new Set(e.filter(e=>u?.has(e.id)).map(e=>e.finish))].map(e=>{let o=x[e],t=o.clone();return t.onBeforeCompile=o.onBeforeCompile,t.customProgramCacheKey=o.customProgramCacheKey,t.emissive.set("#e7a457"),t.emissiveIntensity=.28,[e,t]})),[e,x,u]);return(0,l.useEffect)(()=>()=>{for(let e of w.values())e.dispose()},[w]),(0,a.jsx)("group",{position:r,children:e.map((e,r)=>(0,a.jsx)(b,{part:e,material:v??(u?.has(e.id)&&w.get(e.finish)||x[e.finish]),displacement:p(e,r,t),shown:o.has(e.id),pose:n?.[e.id],animate:d,onSelect:"stand"===e.id?void 0:f},e.id))})}class w extends l.Component{state={failed:!1};static getDerivedStateFromError(){return{failed:!0}}render(){return this.state.failed?(0,a.jsx)("p",{className:"needle-case-status",role:"alert",children:"当前浏览器无法打开 WebGL 展台。"}):this.props.children}}function M({mode:e,lighting:o,layers:t,visible:s,exploded:n,command:g,tableModel:f=!1,compactPedestal:x=!1,museumStudio:b=!1,studioLighting:j="standard",highlight:P=!1,layerPoses:z,copperDisplay:F=!1,wornCopper:C,clay:S,orthogonalViews:R=!1,layerAnimation:_,materialProgress:N,selectedLayers:H,onSelectLayer:k}){let{size:B,offset:q,shifted:E}=(0,l.useMemo)(()=>{let e=new c.NRn;for(let{geometry:o,hidden:a}of t)!a&&(o.boundingBox||o.computeBoundingBox(),o.boundingBox&&e.union(o.boundingBox));let o=e.getCenter(new c.Pq0),a=e.getSize(new c.Pq0),r=new c.Pq0(-o.x,.012-e.min.y,-o.z),s=new c.NRn(e.min.clone().add(r),e.max.clone().add(r));return{size:a,offset:r,shifted:s}},[t]),I=F||R,$=(0,l.useMemo)(()=>(function(e,o,t,a,r){let s=new c.NRn,n=[],i=new c.Pq0;for(let[l,m]of e.entries()){let{id:e,geometry:d,hidden:h}=m;if((o.size?!o.has(e):h)||(d.boundingBox||d.computeBoundingBox(),!d.boundingBox||d.boundingBox.isEmpty()))continue;let[u,g,f]=p(m,l,a);i.set(t.x+u,t.y+g,t.z+f);let x=d.boundingBox.clone(),v=r?.[e];if(v){let e=new c.Pq0(...v.pivot??[0,0,0]);x.translate(e.clone().negate()).applyMatrix4(new c.kn4().makeRotationFromEuler(new c.O9p(...v.rotation??[0,0,0]))),i.add(e).add(new c.Pq0(...v.shift))}x.translate(i),s.union(x),n.push(x)}let l=s.getCenter(new c.Pq0),m=e=>Math.hypot(Math.max(l.x-e.min.x,e.max.x-l.x),Math.max(l.z-e.min.z,e.max.z-l.z)),d=n.reduce((e,o)=>Math.max(e,m(o)),.5),h=Math.max(4.95,s.max.y+1.5*d),u=n.reduce((e,o)=>Math.max(e,m(o)/(h-o.max.y)),.5/h);return{centerX:l.x,centerZ:l.z,height:h,angle:Math.atan(1.65*u),beamRadius:u*h*1.32}})(t,s,q,n,z),[t,s,q,n,z]),O=(0,l.useMemo)(()=>b?(0,u.CA)(E,!0):null,[b,E]),D=(0,l.useRef)(u.B5[j].beam);return(0,a.jsx)(w,{children:(0,a.jsxs)(i.Hl,{orthographic:"2d"===e,shadows:!b||"percentage",dpr:[1,1.5],frameloop:"demand",camera:{position:[0,2,7],fov:36,near:.06,far:30},gl:b?{outputColorSpace:c.er$,toneMapping:c.FV,toneMappingExposure:1.05}:void 0,"aria-label":"文化资产三维模型",fallback:(0,a.jsx)("p",{className:"needle-case-status",role:"alert",children:"当前浏览器不支持 WebGL。"}),resize:{offsetSize:!0},style:{position:"absolute",inset:0},children:[b&&O&&"3d"===e?(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(h.Q,{layout:O,lighting:j,beamLevel:D}),(0,a.jsx)(m.r,{beam:O.beam,level:D})]}):(0,a.jsx)(d.S,{lighting:o,light:$,pedestalScale:x?.86:f?2.84:2.1,compact:x,copperDisplay:F,technical:I&&"2d"===e}),(0,a.jsx)(v,{command:g,mode:e,dimensions:B,tableModel:f,technicalViews:I}),(0,a.jsx)(y,{layers:t,visible:s,exploded:n,offset:q,highlight:P,layerPoses:z,wornCopper:C,clay:S,layerAnimation:_,materialProgress:N,selectedLayers:H,onSelectLayer:k}),(0,a.jsx)(r.H,{})]},e)})}},80944:(e,o,t)=>{t.d(o,{j:()=>s});var a=t(66339);let r={base:{color:"#574537",roughness:.76,metalness:.62},relief:{color:"#946b45",roughness:.68,metalness:.72},edge:{color:"#ab865b",roughness:.62,metalness:.72},inlay:{color:"#acae92",roughness:.57,metalness:.15},assumed:{color:"#936e5b",roughness:.78,metalness:.42},groove:{color:"#392e29",roughness:.84,metalness:.42},"black-copper":{color:"#18171b",roughness:.51,metalness:.53},silver:{color:"#eef3f8",roughness:.17,metalness:.92},gold:{color:"#e7be6b",roughness:.21,metalness:.9},wood:{color:"#865437",roughness:.79,metalness:0},"end-grain":{color:"#aa8359",roughness:.87,metalness:0},cloth:{color:"#ded1b2",roughness:.95,metalness:0},paper:{color:"#e8dec8",roughness:.93,metalness:0},fiber:{color:"#a59268",roughness:.88,metalness:0},wall:{color:"#7e6d59",roughness:.97,metalness:0},floor:{color:"#5e5d59",roughness:.94,metalness:0},"armor-lacquer":{color:"#211916",roughness:.43,metalness:.04},"armor-edge":{color:"#4c3027",roughness:.64,metalness:0},"armor-cord":{color:"#9a3422",roughness:.39,metalness:.01},"armor-shell":{color:"#eee4d2",roughness:.24,metalness:.02},"armor-mount":{color:"#372922",roughness:.71,metalness:0},"armor-bronze":{color:"#b28b5a",roughness:.36,metalness:.76},"copper-body":{color:"#a16a50",roughness:.49,metalness:.79},"copper-lid":{color:"#9c664f",roughness:.49,metalness:.78},"copper-edge":{color:"#ac7256",roughness:.38,metalness:.76},"copper-cut":{color:"#e0a078",roughness:.62,metalness:.42},"saddle-lacquer":{color:"#2c201f",roughness:.48,metalness:0},"saddle-vermilion":{color:"#9b3528",roughness:.55,metalness:0},"saddle-wood":{color:"#775138",roughness:.78,metalness:0},"saddle-worn":{color:"#926e51",roughness:.85,metalness:0},"saddle-leather":{color:"#472f26",roughness:.81,metalness:0},"saddle-felt":{color:"#776e61",roughness:.95,metalness:0},"saddle-cord":{color:"#9e866b",roughness:.93,metalness:0},"saddle-mount":{color:"#3b4148",roughness:.86,metalness:0},"saddle-stirrup":{color:"#694932",roughness:.72,metalness:0}};function s(e=!1,o=!0){return Object.fromEntries(Object.entries(r).map(([t,r])=>{let s="saddle-lacquer"===t||"saddle-vermilion"===t,n="armor-lacquer"===t,i="armor-cord"===t,l="armor-shell"===t,c="silver"===t||"gold"===t,m="black-copper"===t,d=["wood","end-grain","saddle-wood","saddle-worn","saddle-stirrup","armor-mount"].includes(t),h=t.startsWith("saddle-")&&"saddle-mount"!==t,p=n?new a.uSd({...r,clearcoat:.53,clearcoatRoughness:.39,sheen:.16,sheenRoughness:.71,sheenColor:"#4f3f36"}):i?new a.uSd({...r,sheen:.83,sheenColor:"#d17d57",sheenRoughness:.53,clearcoat:.19}):l?new a.uSd({...r,clearcoat:.85,clearcoatRoughness:.14,iridescence:.36,iridescenceIOR:1.35}):c?new a.uSd({...r,clearcoat:.36,clearcoatRoughness:.1,envMapIntensity:1.45}):m?new a.uSd({...r,clearcoat:.23,clearcoatRoughness:.42,sheen:.22,sheenRoughness:.79,sheenColor:"#3d3439",envMapIntensity:.81}):s?new a.uSd({...r,clearcoat:.26,clearcoatRoughness:.49}):new a._4j(r);e&&t.startsWith("armor-")&&"armor-mount"!==t&&(p.emissive.set("armor-edge"===t?"#527d9f":"#bb7942"),p.emissiveIntensity="armor-edge"===t?.32:.16);let u=t.startsWith("copper-");return p.customProgramCacheKey=()=>"surface:"+t+(u&&o?":worn":""),p.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>","#include <common>\nvarying vec3 patinaPoint;").replace("#include <begin_vertex>","#include <begin_vertex>\npatinaPoint = position;"),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 patinaPoint;
        float pHash(vec3 p) {
          p = fract(p * .3183099 + vec3(.17,.43,.71)); p *= 19.;
          return fract(p.x*p.y*p.z*(p.x+p.y+p.z));
        }
        float pNoise(vec3 p) {
          vec3 i=floor(p), f=fract(p);
          f=f*f*(3.-2.*f);
          return mix(
            mix(mix(pHash(i),pHash(i+vec3(1,0,0)),f.x),mix(pHash(i+vec3(0,1,0)),pHash(i+vec3(1,1,0)),f.x),f.y),
            mix(mix(pHash(i+vec3(0,0,1)),pHash(i+vec3(1,0,1)),f.x),mix(pHash(i+vec3(0,1,1)),pHash(i+vec3(1,1,1)),f.x),f.y),f.z);
        }
        ${n?`
          float leatherGrain(vec2 p) {
            vec2 tile = floor(p), samplePoint = fract(p);
            float nearest = 9., second = 9.;
            for (int y = -1; y <= 1; y++) {
              for (int x = -1; x <= 1; x++) {
                vec2 cell = vec2(float(x), float(y));
                vec2 seed = tile + cell;
                vec2 wobble = vec2(pHash(vec3(seed, .63)), pHash(vec3(seed, .79)));
                vec2 delta = cell + .22 + .56 * wobble - samplePoint;
                float d = dot(delta, delta);
                second = min(second, max(nearest, d));
                nearest = min(d, nearest);
              }
            }
            return smoothstep(.008, .31, second - nearest);
          }
        `:""}
      `).replace("#include <color_fragment>",`#include <color_fragment>
        vec3 scales = ${d?"vec3(4.,82.,117.)":"paper"===t||"cloth"===t?"vec3(145.,104.,65.)":"vec3(17.)"};
        float wear = pNoise(patinaPoint*scales) * .69 + pNoise(patinaPoint*104.)*.24 + pNoise(patinaPoint*370.)*.07;
        diffuseColor.rgb *= ${c?".95 + wear * .10":m?".86 + wear * .24":u?".92 + wear * .17":l?".94 + wear * .12":".63 + wear * .66"};
        ${h?`
          float grain = pNoise(patinaPoint * ${d?"vec3(8.,75.,4.)":s?"vec3(8.,35.,12.)":"vec3(132.,166.,146.)"});
          float pores = pNoise(patinaPoint * 215.);
          diffuseColor.rgb *= .89 + grain * .20 + pores * .052;
        `:""}
        ${n?`
          vec3 hide = patinaPoint * vec3(39., 48., 43.);
          vec2 hideUV = vec2(atan(hide.x, hide.z) * 26., hide.y + .51 * hide.z);
          float grain = leatherGrain(hideUV + vec2(pNoise(hide * .38), pNoise(hide * .48)) * .94);
          float pores = pNoise(hide * 4.8);
          float wrinkles = (1. - grain) * (.51 + .49 * pNoise(hide * .21));
          diffuseColor.rgb *= .85 + wear * .24 + grain * .20 - wrinkles * .20;
        `:""}
        ${m?`
          float satin = pNoise(patinaPoint * vec3(190., 62., 140.));
          float strikes = smoothstep(.24, .78, pNoise(patinaPoint * 44. + pNoise(patinaPoint * 87.) * .68));
          diffuseColor.rgb *= mix(vec3(.85, .83, .90), vec3(1.18, 1.03, .91), strikes) * (.94 + satin * .13);
        `:""}
        ${u&&"copper-cut"!==t?`
          float hammer = pNoise(patinaPoint * vec3(47., 39., 47.) + .8 * pNoise(patinaPoint * 70.));
          float micro = pNoise(patinaPoint * 192.);
          diffuseColor.rgb *= .94 + hammer * .08 + micro * .035;
          ${o?`
            float heat = ${"copper-body"===t?"(1. - smoothstep(.02, .55, patinaPoint.y + .20 * wear))":".10"};
            diffuseColor.rgb *= mix(vec3(1.), vec3(.46,.40,.39), heat * .69);
            diffuseColor.rgb *= mix(vec3(1.03,.99,.95), vec3(.83,.74,.69), smoothstep(.46,.83,wear) * .54);
          `:""}
        `:""}
      `).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        ${c?"roughnessFactor = clamp(roughnessFactor + wear * .06 - .03, .08, .24);":m?"roughnessFactor = clamp(roughnessFactor + wear * .11 - .06 + satin * .055 - strikes * .11, .40, .65);":l?"roughnessFactor = clamp(roughnessFactor + wear * .08 - .04, .16, .34);":i?"roughnessFactor = clamp(roughnessFactor + wear * .10 - .05, .26, .48);":"roughnessFactor = clamp(roughnessFactor + wear*.22 - .09, .35, .93);"}
        ${h?"roughnessFactor = clamp(roughnessFactor + grain*.12 - .05, .35, .97);":""}
        ${n?"roughnessFactor = clamp(roughnessFactor + grain * .16 - .06 + wrinkles * .12, .28, .66);":""}
        ${u&&"copper-cut"!==t?`
          float rubbed = ${"copper-body"===t?"smoothstep(1.32,1.443,patinaPoint.y)":"copper-edge"===t?".78":".28"};
          roughnessFactor = clamp(roughnessFactor + hammer*.10 - rubbed*.08 - .013, .32, .68);
        `:""}
      `).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        ${u&&"copper-cut"!==t||h||n||m?`
          vec3 dpx = dFdx(-vViewPosition), dpy = dFdy(-vViewPosition);
          vec3 tx = cross(dpy, normal), ty = cross(normal, dpx);
          float determinant = dot(dpx, tx);
          float textureHeight = ${n?"grain * .00052 + pores * .00007 - wrinkles * .00034":m?"strikes * .00086 + satin * .00012":h?"grain * .00014 + pores * .00003":"hammer * .00029 + micro * .00004"};
          vec3 grad = (tx * dFdx(textureHeight) + ty * dFdy(textureHeight)) * sign(determinant);
          normal = normalize(max(abs(determinant), .000000001) * normal - grad);
        `:""}
      `)},[t,p]}))}},91999:(e,o,t)=>{t.d(o,{S:()=>h});var a=t(54568),r=t(73959),s=t(17941),n=t(7620),i=t(17163),l=t(50129),c=t(66339);function m({lighting:e,light:o,strength:t=1}){let{centerX:r,centerZ:s,height:i,beamRadius:l}=o,d=i-.018,h=(0,n.useMemo)(()=>({beamColor:{value:new c.Q1f("warm"===e?"#f7d9b6":"#cfdef5")},beamOrigin:{value:new c.Pq0(r,.018,s)},beamHeight:{value:d},beamRadius:{value:l},beamDensity:{value:.79*t/Math.sqrt(Math.max(1,l))}}),[e,r,s,d,l,t]);return(0,a.jsxs)("mesh",{position:[r,.018+d/2,s],scale:[2*l,d,2*l],raycast:()=>{},children:[(0,a.jsx)("boxGeometry",{}),(0,a.jsx)("shaderMaterial",{transparent:!0,depthWrite:!1,side:c.hsX,toneMapped:!1,uniforms:h,vertexShader:`
          varying vec3 worldPoint;
          varying vec4 screenPoint;
          void main() {
            worldPoint = (modelMatrix * vec4(position, 1.)).xyz;
            screenPoint = projectionMatrix * viewMatrix * vec4(worldPoint, 1.);
            gl_Position = screenPoint;
          }
        `,fragmentShader:`
          uniform vec3 beamColor, beamOrigin;
          uniform float beamHeight, beamRadius, beamDensity;
          varying vec3 worldPoint;
          varying vec4 screenPoint;
          void main() {
            vec3 eyeToPoint = worldPoint - cameraPosition;
            vec3 origin = cameraPosition - beamOrigin;
            vec3 ray = normalize(eyeToPoint);
            if (isOrthographic) {
              ray = -vec3(viewMatrix[0].z, viewMatrix[1].z, viewMatrix[2].z);
              origin += eyeToPoint - ray * dot(eyeToPoint, ray);
            }
            vec3 inv = mix(vec3(-1.), vec3(1.), step(vec3(0.), ray)) / max(abs(ray), vec3(.00001));
            vec3 a = (vec3(-beamRadius, 0., -beamRadius) - origin) * inv;
            vec3 b = (vec3(beamRadius, beamHeight, beamRadius) - origin) * inv;
            vec3 low = min(a, b), high = max(a, b);
            float enter = max(0., max(low.x, max(low.y, low.z)));
            float leave = min(high.x, min(high.y, high.z));
            if (leave <= enter) discard;
            float stride = (leave - enter) / 22.;
            float amount = 0.;
            for (int i = 0; i < 22; i++) {
              vec3 p = origin + ray * (enter + (float(i) + .5) * stride);
              float height = p.y / beamHeight;
              float radius = mix(beamRadius, clamp(beamRadius * .04, .05, .13), height);
              float soft = 1. - smoothstep(.06, 1., length(p.xz) / radius);
              float fade = smoothstep(0., .15, height) * (1. - smoothstep(.84, 1., height));
              amount += soft * soft * fade * (.38 + height * .84) * stride;
            }
            float topEdge = 1. - screenPoint.y / screenPoint.w;
            float alpha = (1. - exp(-amount * beamDensity)) * smoothstep(0., .12, topEdge);
            gl_FragColor = vec4(beamColor, alpha);
            #include <colorspace_fragment>
          }
        `})]})}function d(){let e=new Uint8Array(16384);for(let o=0;o<64;o++)for(let t=0;t<64;t++){let a=Math.hypot((t+.5)*2/64-1,(o+.5)*2/64-1);e[4*(64*o+t)+3]=255*Math.max(0,1-a**2)**2.6}let o=new c.GYF(e,64,64,c.GWd);return o.magFilter=o.minFilter=c.k6q,o.needsUpdate=!0,o}function h({lighting:e,light:o,pedestalScale:t=1,compact:p=!1,copperDisplay:u=!1,technical:g=!1,lanternLight:f=!1}){let x=(0,n.useMemo)(()=>new c.B69,[]),v="warm"===e,b=u||f,y=(0,n.useContext)(l.j),w=(0,n.useRef)(null),M=(0,n.useRef)(0),j=(0,i.D)(e=>e.invalidate);(0,n.useEffect)(()=>{y?.visible&&j()},[y?.visible,j]);let P=(f?49:96)*(o.height/4.95)**2;(0,i.F)(({invalidate:e},o)=>{if(!y||!w.current)return;let t=matchMedia("(prefers-reduced-motion: reduce)").matches;M.current=y.visible?Math.min(1,M.current+(t?1:Math.min(o,.05)/1.25)):0;let a=M.current;w.current.intensity=P*(.58+.42*a*a*(3-2*a)),y.visible&&a<1&&e()});let z=(0,n.useMemo)(()=>new c.nzx([[0,-.222],[.715,-.222],[.741,-.213],[.764,-.192],[.767,-.174],[.767,-.049],[.763,-.029],[.751,-.013],[.736,-.003],[.712,0],[0,0]].map(([e,o])=>new c.I9Y(e,o)),128),[]),F=(0,n.useMemo)(d,[]);(0,n.useEffect)(()=>()=>{z.dispose(),F.dispose()},[z,F]);let C=(0,n.useMemo)(()=>b?new c.nzx([[0,-.044],[.754,-.044],[.767,-.036],[.767,-.016],[.761,-.005],[.748,0],[0,0]].map(([e,o])=>new c.I9Y(e,o)),128):null,[b]);return(0,n.useEffect)(()=>()=>C?.dispose(),[C]),(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)(r.OH,{resolution:128,environmentIntensity:f?.54:.83,children:[(0,a.jsx)(s.O,{color:v?"#ffe1b7":"#e6efff",intensity:3.55,position:[-3,3,3],target:[0,1.3,0],"scale-x":2.6,"scale-y":5.2}),(0,a.jsx)(s.O,{color:v?"#ffcf9d":"#9fc4e5",intensity:3.6,position:[2.35,2.8,-3.4],target:[0,1.2,0],"scale-x":1.4,"scale-y":4.5}),(0,a.jsx)(s.O,{color:"#eee7db",intensity:1.15,position:[3,.2,3],target:[0,1.1,0],"scale-x":3.4,"scale-y":2.5})]},e),(0,a.jsx)("hemisphereLight",{color:v?"#f3dfc6":"#d1def0",groundColor:"#3f434c",intensity:f?.65:1.24}),(0,a.jsx)("primitive",{object:x,position:[o.centerX,0,o.centerZ]}),(0,a.jsx)("spotLight",{ref:w,target:x,position:[o.centerX,o.height,o.centerZ],color:v?"#ffe1b4":"#ffefd9",intensity:P,angle:o.angle,penumbra:.65,decay:2,castShadow:!0,"shadow-mapSize":[1024,1024],"shadow-bias":-15e-5,"shadow-normalBias":.005,"shadow-radius":4,"shadow-camera-far":2.3*o.height}),(0,a.jsx)("directionalLight",{color:"#f8f0e8",position:[-2.8,2.4,4],intensity:f?1.1:2.06}),(0,a.jsx)("directionalLight",{color:v?"#ffd197":"#adccef",position:[2.4,2.8,-3.4],intensity:f?1.61:2.9}),!g&&(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(m,{lighting:e,light:o,strength:f?.56:1}),(0,a.jsxs)("group",{scale:[t,b?.62:p?.35:1,t],children:[C&&(0,a.jsx)("mesh",{geometry:C,receiveShadow:!0,children:(0,a.jsx)("meshStandardMaterial",{color:"#ac977d",roughness:.91})}),(0,a.jsxs)("group",{"position-y":C?-.046:0,children:[(0,a.jsx)("mesh",{geometry:z,receiveShadow:!0,children:(0,a.jsx)("meshStandardMaterial",{color:p||b?"#29292c":v?"#383237":"#28323e",metalness:p||b?0:.32,roughness:p||b?.88:.64})}),(0,a.jsxs)("mesh",{position:[0,-.183,0],rotation:[-Math.PI/2,0,0],children:[(0,a.jsx)("torusGeometry",{args:[.767,.0032,8,128]}),(0,a.jsx)("meshStandardMaterial",{color:v?"#635354":"#516275",metalness:.58,roughness:.48})]}),(0,a.jsxs)("mesh",{position:[0,-.228,0],rotation:[-Math.PI/2,0,0],children:[(0,a.jsx)("planeGeometry",{args:[3.15,2.3]}),(0,a.jsx)("meshBasicMaterial",{map:F,transparent:!0,opacity:.52,depthWrite:!1,toneMapped:!1})]})]}),(0,a.jsxs)("mesh",{position:[-.015,.0011,0],rotation:[-Math.PI/2,0,0],children:[(0,a.jsx)("planeGeometry",{args:u?[1.16,1.14]:[.67,.6]}),(0,a.jsx)("meshBasicMaterial",{map:F,transparent:!0,opacity:.87,depthWrite:!1,toneMapped:!1})]})]})]})]})}}}]);