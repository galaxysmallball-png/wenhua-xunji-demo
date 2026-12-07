"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[8650],{3:(e,t,o)=>{o.d(t,{S:()=>m});var a=o(7404),r=o(5731),s=o(6713),i=o(4928),n=o(1615);function l({lighting:e,light:t,strength:o=1}){let{centerX:r,centerZ:s,height:c,beamRadius:m}=t,d=c-.018,h=(0,i.useMemo)(()=>({beamColor:{value:new n.Q1f("warm"===e?"#f7d9b6":"#cfdef5")},beamOrigin:{value:new n.Pq0(r,.018,s)},beamHeight:{value:d},beamRadius:{value:m},beamDensity:{value:.79*o/Math.sqrt(Math.max(1,m))}}),[e,r,s,d,m,o]);return(0,a.jsxs)("mesh",{position:[r,.018+d/2,s],scale:[2*m,d,2*m],raycast:()=>{},children:[(0,a.jsx)("boxGeometry",{}),(0,a.jsx)("shaderMaterial",{transparent:!0,depthWrite:!1,side:n.hsX,toneMapped:!1,uniforms:h,vertexShader:`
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
        `})]})}function c(){let e=new Uint8Array(16384);for(let t=0;t<64;t++)for(let o=0;o<64;o++){let a=Math.hypot((o+.5)*2/64-1,(t+.5)*2/64-1);e[4*(64*t+o)+3]=255*Math.max(0,1-a**2)**2.6}let t=new n.GYF(e,64,64,n.GWd);return t.magFilter=t.minFilter=n.k6q,t.needsUpdate=!0,t}function m({lighting:e,light:t,pedestalScale:o=1,compact:d=!1,copperDisplay:h=!1,technical:p=!1,lanternLight:u=!1}){let g=(0,i.useMemo)(()=>new n.B69,[]),f="warm"===e,x=h||u,v=(0,i.useMemo)(()=>new n.nzx([[0,-.222],[.715,-.222],[.741,-.213],[.764,-.192],[.767,-.174],[.767,-.049],[.763,-.029],[.751,-.013],[.736,-.003],[.712,0],[0,0]].map(([e,t])=>new n.I9Y(e,t)),128),[]),b=(0,i.useMemo)(c,[]);(0,i.useEffect)(()=>()=>{v.dispose(),b.dispose()},[v,b]);let y=(0,i.useMemo)(()=>x?new n.nzx([[0,-.044],[.754,-.044],[.767,-.036],[.767,-.016],[.761,-.005],[.748,0],[0,0]].map(([e,t])=>new n.I9Y(e,t)),128):null,[x]);return(0,i.useEffect)(()=>()=>y?.dispose(),[y]),(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)(r.OH,{resolution:128,environmentIntensity:u?.54:.83,children:[(0,a.jsx)(s.O,{color:f?"#ffe1b7":"#e6efff",intensity:3.55,position:[-3,3,3],target:[0,1.3,0],"scale-x":2.6,"scale-y":5.2}),(0,a.jsx)(s.O,{color:f?"#ffcf9d":"#9fc4e5",intensity:3.6,position:[2.35,2.8,-3.4],target:[0,1.2,0],"scale-x":1.4,"scale-y":4.5}),(0,a.jsx)(s.O,{color:"#eee7db",intensity:1.15,position:[3,.2,3],target:[0,1.1,0],"scale-x":3.4,"scale-y":2.5})]},e),(0,a.jsx)("hemisphereLight",{color:f?"#f3dfc6":"#d1def0",groundColor:"#3f434c",intensity:u?.65:1.24}),(0,a.jsx)("primitive",{object:g,position:[t.centerX,0,t.centerZ]}),(0,a.jsx)("spotLight",{target:g,position:[t.centerX,t.height,t.centerZ],color:f?"#ffe1b4":"#ffefd9",intensity:(u?49:96)*(t.height/4.95)**2,angle:t.angle,penumbra:.65,decay:2,castShadow:!0,"shadow-mapSize":[1024,1024],"shadow-bias":-15e-5,"shadow-normalBias":.005,"shadow-radius":4,"shadow-camera-far":2.3*t.height}),(0,a.jsx)("directionalLight",{color:"#f8f0e8",position:[-2.8,2.4,4],intensity:u?1.1:2.06}),(0,a.jsx)("directionalLight",{color:f?"#ffd197":"#adccef",position:[2.4,2.8,-3.4],intensity:u?1.61:2.9}),!p&&(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(l,{lighting:e,light:t,strength:u?.56:1}),(0,a.jsxs)("group",{scale:[o,x?.62:d?.35:1,o],children:[y&&(0,a.jsx)("mesh",{geometry:y,receiveShadow:!0,children:(0,a.jsx)("meshStandardMaterial",{color:"#ac977d",roughness:.91})}),(0,a.jsxs)("group",{"position-y":y?-.046:0,children:[(0,a.jsx)("mesh",{geometry:v,receiveShadow:!0,children:(0,a.jsx)("meshStandardMaterial",{color:d||x?"#29292c":f?"#383237":"#28323e",metalness:d||x?0:.32,roughness:d||x?.88:.64})}),(0,a.jsxs)("mesh",{position:[0,-.183,0],rotation:[-Math.PI/2,0,0],children:[(0,a.jsx)("torusGeometry",{args:[.767,.0032,8,128]}),(0,a.jsx)("meshStandardMaterial",{color:f?"#635354":"#516275",metalness:.58,roughness:.48})]}),(0,a.jsxs)("mesh",{position:[0,-.228,0],rotation:[-Math.PI/2,0,0],children:[(0,a.jsx)("planeGeometry",{args:[3.15,2.3]}),(0,a.jsx)("meshBasicMaterial",{map:b,transparent:!0,opacity:.52,depthWrite:!1,toneMapped:!1})]})]}),(0,a.jsxs)("mesh",{position:[-.015,.0011,0],rotation:[-Math.PI/2,0,0],children:[(0,a.jsx)("planeGeometry",{args:h?[1.16,1.14]:[.67,.6]}),(0,a.jsx)("meshBasicMaterial",{map:b,transparent:!0,opacity:.87,depthWrite:!1,toneMapped:!1})]})]})]})]})}},8650:(e,t,o)=>{o.r(t),o.d(t,{PatternCamera:()=>p,PatternError:()=>f,default:()=>x});var a=o(7404),r=o(5296),s=o(895),i=o(2782),n=o(4928),l=o(1615),c=o(3);function m(e,t,o){if(!o)return[0,0,0];if(e.explode)return e.explode;let a=.145*t;return[0,.17*a,a]}let d={base:{color:"#574537",roughness:.76,metalness:.62},relief:{color:"#946b45",roughness:.68,metalness:.72},edge:{color:"#ab865b",roughness:.62,metalness:.72},inlay:{color:"#acae92",roughness:.57,metalness:.15},assumed:{color:"#936e5b",roughness:.78,metalness:.42},groove:{color:"#392e29",roughness:.84,metalness:.42},"black-copper":{color:"#29272b",roughness:.56,metalness:.76},silver:{color:"#e8e6dd",roughness:.45,metalness:.69},gold:{color:"#c59b58",roughness:.48,metalness:.7},wood:{color:"#865437",roughness:.79,metalness:0},"end-grain":{color:"#aa8359",roughness:.87,metalness:0},cloth:{color:"#ded1b2",roughness:.95,metalness:0},paper:{color:"#e8dec8",roughness:.93,metalness:0},fiber:{color:"#a59268",roughness:.88,metalness:0},wall:{color:"#7e6d59",roughness:.97,metalness:0},floor:{color:"#5e5d59",roughness:.94,metalness:0},"armor-lacquer":{color:"#302722",roughness:.51,metalness:0},"armor-edge":{color:"#524038",roughness:.72,metalness:0},"armor-cord":{color:"#843529",roughness:.76,metalness:0},"armor-shell":{color:"#c9b89a",roughness:.47,metalness:0},"armor-mount":{color:"#34383c",roughness:.96,metalness:0},"copper-body":{color:"#a16a50",roughness:.49,metalness:.79},"copper-lid":{color:"#9c664f",roughness:.49,metalness:.78},"copper-edge":{color:"#ac7256",roughness:.38,metalness:.76},"copper-cut":{color:"#e0a078",roughness:.62,metalness:.42},"saddle-lacquer":{color:"#2c201f",roughness:.48,metalness:0},"saddle-vermilion":{color:"#9b3528",roughness:.55,metalness:0},"saddle-wood":{color:"#775138",roughness:.78,metalness:0},"saddle-worn":{color:"#926e51",roughness:.85,metalness:0},"saddle-leather":{color:"#472f26",roughness:.81,metalness:0},"saddle-felt":{color:"#776e61",roughness:.95,metalness:0},"saddle-cord":{color:"#9e866b",roughness:.93,metalness:0},"saddle-mount":{color:"#3b4148",roughness:.86,metalness:0},"saddle-stirrup":{color:"#694932",roughness:.72,metalness:0}},h=[0,1.2,0];function p({command:e,mode:t,dimensions:o,tableModel:i,technicalViews:c}){let m=(0,n.useRef)(null),{camera:d,size:u,invalidate:g}=(0,s.D)(),f=d instanceof l.qUd,x=!f||c?e.preset:void 0,v=u.width/Math.max(u.height,1),b=x?.clearance??.5*Math.hypot(o.x,o.z)+.17,y=Math.max(o.y+.44+(i?.48*o.z:0),(o.x+.26)/v),w=(0,n.useRef)(""),M=(0,n.useRef)(!0),P=(0,n.useMemo)(()=>({angles:new l.YHV,offset:new l.Pq0}),[]),j=(0,n.useMemo)(()=>({position:new l.YHV,target:new l.Pq0,zoom:1}),[]);return(0,n.useEffect)(()=>{g()},[e.revision,t,y,g]),(0,s.F)((a,r)=>{let s=m.current;if(!s)return;let n=[e.revision,t,Math.round(1e3*y)].join(":"),{angles:c,offset:h}=P;if(w.current!==n)if(w.current=n,M.current=!0,e.action)if(j.position.setFromVector3(h.copy(d.position).sub(s.target)),j.target.copy(s.target),j.zoom=d.zoom,"rotate"===e.action)j.position.theta+=Math.PI/6;else{let t="closer"===e.action;f?j.zoom=l.cj9.clamp(j.zoom*(t?1.24:.81),u.height/y/2,u.height/y*2.7):j.position.radius=l.cj9.clamp(j.position.radius*(t?.81:1.24),b,13)}else{let t=y/(2*Math.tan(l.cj9.degToRad(36)/2))*1.1+.27*o.z;j.target.set((e.center??0)*o.x,Math.max(.62,.46*o.y),0);let a=.17,r=1.3,s=t;if("side"===e.view&&(a=1.31,r=1.33),"back"===e.view&&(a=Math.PI+.13,r=1.38),"top"===e.view&&(a=.18,r=.24,s*=1.07),"detail"===e.view&&(a=-.2,r=1.38,s*=.56,j.target.y+=.19),i&&(j.target.y=.4*o.y,"front"===e.view&&(a=.26,r=.89),("side"===e.view||"back"===e.view)&&(r=.98),"detail"===e.view&&(r=.76)),x){let{target:e,scale:i}=x;({theta:a,phi:r}=x),j.target.set(e[0]*o.x,e[1]*o.y,e[2]*o.z),s=t*i}f&&(x||(a=0,r=i?.1:Math.PI/2),s=t+2),j.position.set(l.cj9.clamp(s,b,13),r,a),j.zoom=f?u.height/y/(x?.scale??1):1}if(!M.current)return;let p=matchMedia("(prefers-reduced-motion: reduce)").matches,v=p?1:1-Math.exp(-6*r);c.setFromVector3(h.copy(d.position).sub(s.target));let z=l.cj9.euclideanModulo(j.position.theta-c.theta+Math.PI,2*Math.PI)-Math.PI;c.set(l.cj9.lerp(c.radius,j.position.radius,v),l.cj9.lerp(c.phi,j.position.phi,v),c.theta+z*v),s.target.lerp(j.target,v),d.position.copy(h.setFromSpherical(c).add(s.target)),f&&(d.zoom=l.cj9.lerp(d.zoom,j.zoom,v),d.updateProjectionMatrix()),s.update(),M.current=!p&&(Math.abs(z)>.001||Math.abs(c.radius-j.position.radius)>.004||Math.abs(c.phi-j.position.phi)>.002||s.target.distanceToSquared(j.target)>2e-5||f&&Math.abs(d.zoom-j.zoom)>.025),M.current&&g()}),(0,a.jsx)(r.N,{ref:m,makeDefault:!0,target:h,enablePan:!1,enableRotate:!f,enableDamping:!0,dampingFactor:.1,rotateSpeed:.62,zoomSpeed:.74,minDistance:b,maxDistance:13,minZoom:u.height/y/2,maxZoom:u.height/y*2.7,minPolarAngle:f&&c?.001:.1,maxPolarAngle:Math.PI/2,onStart:()=>{M.current=!1}})}function u({part:e,material:t,displacement:o,shown:r,pose:i,onSelect:c}){let m=(0,n.useRef)(null),d=(0,s.D)(e=>e.invalidate),h=(0,n.useRef)([...i?.pivot??[0,0,0]]);(0,s.F)((e,t)=>{if(!m.current)return;let a=m.current.position,r=matchMedia("(prefers-reduced-motion: reduce)").matches?1:1-Math.exp(-5*t),[s,n,c]=o,[h,p,u]=i?.shift??[0,0,0],[g,f,x]=i?.pivot??[0,0,0],[v,b,y]=[s+h+g,n+p+f,c+u+x];a.set(l.cj9.lerp(a.x,v,r),l.cj9.lerp(a.y,b,r),l.cj9.lerp(a.z,y,r));let w=m.current.rotation,[M,P,j]=i?.rotation??[0,0,0];w.set(l.cj9.lerp(w.x,M,r),l.cj9.lerp(w.y,P,r),l.cj9.lerp(w.z,j,r)),Math.max(Math.abs(a.x-v),Math.abs(a.y-b),Math.abs(a.z-y),Math.abs(w.x-M),Math.abs(w.y-P),Math.abs(w.z-j))>.003&&d()});let[p,g,f]=i?.pivot??[0,0,0];return(0,a.jsx)("group",{name:e.title,ref:m,position:h.current,visible:r,dispose:null,children:(0,a.jsx)("mesh",{position:[-p,-g,-f],geometry:e.geometry,material:t,castShadow:!0,receiveShadow:!0,onClick:r&&c?t=>{t.delta>4||(t.stopPropagation(),c(e.id))}:void 0})})}function g({layers:e,visible:t,exploded:o,offset:r,highlight:s,layerPoses:i,wornCopper:c,selectedLayers:h,onSelectLayer:p}){let f=(0,n.useMemo)(()=>(function(e=!1,t=!0){return Object.fromEntries(Object.entries(d).map(([o,a])=>{let r="saddle-lacquer"===o||"saddle-vermilion"===o,s="wood"===o||"end-grain"===o||"saddle-wood"===o||"saddle-worn"===o||"saddle-stirrup"===o,i=o.startsWith("saddle-")&&"saddle-mount"!==o,n=r?new l.uSd({...a,clearcoat:.26,clearcoatRoughness:.49}):new l._4j(a);e&&o.startsWith("armor-")&&"armor-mount"!==o&&(n.emissive.set("armor-edge"===o?"#527d9f":"#bb7942"),n.emissiveIntensity="armor-edge"===o?.32:.16);let c=o.startsWith("copper-");return n.customProgramCacheKey=()=>"surface:"+o+(c&&t?":worn":""),n.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>","#include <common>\nvarying vec3 patinaPoint;").replace("#include <begin_vertex>","#include <begin_vertex>\npatinaPoint = position;"),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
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
      `).replace("#include <color_fragment>",`#include <color_fragment>
        vec3 scales = ${s?"vec3(4.,82.,117.)":"paper"===o||"cloth"===o?"vec3(145.,104.,65.)":"vec3(17.)"};
        float wear = pNoise(patinaPoint*scales) * .69 + pNoise(patinaPoint*104.)*.24 + pNoise(patinaPoint*370.)*.07;
        diffuseColor.rgb *= ${c?".92 + wear * .17":".63 + wear * .66"};
        ${i?`
          float grain = pNoise(patinaPoint * ${s?"vec3(8.,75.,4.)":r?"vec3(8.,35.,12.)":"vec3(132.,166.,146.)"});
          float pores = pNoise(patinaPoint * 215.);
          diffuseColor.rgb *= .89 + grain * .20 + pores * .052;
        `:""}
        ${"armor-lacquer"===o?`
          vec3 hide = patinaPoint * vec3(37., 55., 49.);
          float grain = pNoise(hide + pNoise(hide * .47) * 2.4);
          float pores = pNoise(hide * 4.6);
          float wrinkles = smoothstep(.64, .82, grain) * (.45 + pores * .55);
          diffuseColor.rgb *= .82 + wear * .28 + grain * .22 - wrinkles * .18;
        `:""}
        ${c&&"copper-cut"!==o?`
          float hammer = pNoise(patinaPoint * vec3(47., 39., 47.) + .8 * pNoise(patinaPoint * 70.));
          float micro = pNoise(patinaPoint * 192.);
          diffuseColor.rgb *= .94 + hammer * .08 + micro * .035;
          ${t?`
            float heat = ${"copper-body"===o?"(1. - smoothstep(.02, .55, patinaPoint.y + .20 * wear))":".10"};
            diffuseColor.rgb *= mix(vec3(1.), vec3(.46,.40,.39), heat * .69);
            diffuseColor.rgb *= mix(vec3(1.03,.99,.95), vec3(.83,.74,.69), smoothstep(.46,.83,wear) * .54);
          `:""}
        `:""}
      `).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        roughnessFactor = clamp(roughnessFactor + wear*.22 - .09, .35, .93);
        ${i?"roughnessFactor = clamp(roughnessFactor + grain*.12 - .05, .35, .97);":""}
        ${"armor-lacquer"===o?"roughnessFactor += grain * .14 - .042;":""}
        ${c&&"copper-cut"!==o?`
          float rubbed = ${"copper-body"===o?"smoothstep(1.32,1.443,patinaPoint.y)":"copper-edge"===o?".78":".28"};
          roughnessFactor = clamp(roughnessFactor + hammer*.10 - rubbed*.08 - .013, .32, .68);
        `:""}
      `).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        ${c&&"copper-cut"!==o||i?`
          vec3 dpx = dFdx(-vViewPosition), dpy = dFdy(-vViewPosition);
          vec3 tx = cross(dpy, normal), ty = cross(normal, dpx);
          float determinant = dot(dpx, tx);
          float textureHeight = ${i?"grain * .00014 + pores * .00003":"hammer * .00029 + micro * .00004"};
          vec3 grad = (tx * dFdx(textureHeight) + ty * dFdy(textureHeight)) * sign(determinant);
          normal = normalize(max(abs(determinant), .000000001) * normal - grad);
        `:""}
      `)},[o,n]}))})(s,c),[s,c]);(0,n.useEffect)(()=>()=>{for(let e of Object.values(f))e.dispose()},[f]);let x=(0,n.useMemo)(()=>new Map([...new Set(e.filter(e=>h?.has(e.id)).map(e=>e.finish))].map(e=>{let t=f[e],o=t.clone();return o.onBeforeCompile=t.onBeforeCompile,o.customProgramCacheKey=t.customProgramCacheKey,o.emissive.set("#e7a457"),o.emissiveIntensity=.28,[e,o]})),[e,f,h]);return(0,n.useEffect)(()=>()=>{for(let e of x.values())e.dispose()},[x]),(0,a.jsx)("group",{position:r,children:e.map((e,r)=>(0,a.jsx)(u,{part:e,material:h?.has(e.id)&&x.get(e.finish)||f[e.finish],displacement:m(e,r,o),shown:t.has(e.id),pose:i?.[e.id],onSelect:"stand"===e.id?void 0:p},e.id))})}class f extends n.Component{state={failed:!1};static getDerivedStateFromError(){return{failed:!0}}render(){return this.state.failed?(0,a.jsx)("p",{className:"needle-case-status",role:"alert",children:"当前浏览器无法打开 WebGL 展台。"}):this.props.children}}function x({mode:e,lighting:t,layers:o,visible:r,exploded:s,command:d,tableModel:h=!1,compactPedestal:u=!1,highlight:v=!1,layerPoses:b,copperDisplay:y=!1,wornCopper:w,orthogonalViews:M=!1,selectedLayers:P,onSelectLayer:j}){let{size:z,offset:S}=(0,n.useMemo)(()=>{let e=new l.NRn;for(let{geometry:t,hidden:a}of o)!a&&(t.boundingBox||t.computeBoundingBox(),t.boundingBox&&e.union(t.boundingBox));let t=e.getCenter(new l.Pq0);return{size:e.getSize(new l.Pq0),offset:new l.Pq0(-t.x,.012-e.min.y,-t.z)}},[o]),C=y||M,F=(0,n.useMemo)(()=>(function(e,t,o,a,r){let s=new l.NRn,i=[],n=new l.Pq0;for(let[c,d]of e.entries()){let{id:e,geometry:h,hidden:p}=d;if((t.size?!t.has(e):p)||(h.boundingBox||h.computeBoundingBox(),!h.boundingBox||h.boundingBox.isEmpty()))continue;let[u,g,f]=m(d,c,a);n.set(o.x+u,o.y+g,o.z+f);let x=h.boundingBox.clone(),v=r?.[e];if(v){let e=new l.Pq0(...v.pivot??[0,0,0]);x.translate(e.clone().negate()).applyMatrix4(new l.kn4().makeRotationFromEuler(new l.O9p(...v.rotation??[0,0,0]))),n.add(e).add(new l.Pq0(...v.shift))}x.translate(n),s.union(x),i.push(x)}let c=s.getCenter(new l.Pq0),d=e=>Math.hypot(Math.max(c.x-e.min.x,e.max.x-c.x),Math.max(c.z-e.min.z,e.max.z-c.z)),h=i.reduce((e,t)=>Math.max(e,d(t)),.5),p=Math.max(4.95,s.max.y+1.5*h),u=i.reduce((e,t)=>Math.max(e,d(t)/(p-t.max.y)),.5/p);return{centerX:c.x,centerZ:c.z,height:p,angle:Math.atan(1.65*u),beamRadius:u*p*1.32}})(o,r,S,s,b),[o,r,S,s,b]);return(0,a.jsx)(f,{children:(0,a.jsxs)(i.Hl,{orthographic:"2d"===e,shadows:!0,dpr:[1,1.5],frameloop:"demand",camera:{position:[0,2,7],fov:36,near:.06,far:30},"aria-label":"文化资产三维模型",fallback:(0,a.jsx)("p",{className:"needle-case-status",role:"alert",children:"当前浏览器不支持 WebGL。"}),resize:{offsetSize:!0},style:{position:"absolute",inset:0},children:[(0,a.jsx)(c.S,{lighting:t,light:F,pedestalScale:u?.86:h?2.84:2.1,compact:u,copperDisplay:y,technical:C&&"2d"===e}),(0,a.jsx)(p,{command:d,mode:e,dimensions:z,tableModel:h,technicalViews:C}),(0,a.jsx)(g,{layers:o,visible:r,exploded:s,offset:S,highlight:v,layerPoses:b,wornCopper:w,selectedLayers:P,onSelectLayer:j})]},e)})}}}]);