var Ph=Object.defineProperty,ds=(e,t)=>()=>(e&&(t=e(e=0)),t),Lh=(e,t)=>{for(var r in t)Ph(e,r,{get:t[r],enumerable:!0})},Tl,El,Al=ds(()=>{Tl=`<div class="wp"><style>.wp{position:relative;width:min(230px,56vw);aspect-ratio:4/3;margin:auto}.wp svg,.wp div{position:absolute;inset:0;width:100%;height:100%;display:block;overflow:visible}
.wpShade{transform-origin:50% 90%;animation:wpShade 1.5s infinite}.wpHop{transform-origin:50% 90%;animation:wpHop 1.5s infinite}.wpLid{transform-origin:50% 44%;animation:wpLid 1.5s infinite}.wpStar{transform-origin:50% 30%;animation:wpStar 1.5s infinite}
@keyframes wpShade{0%,18%,62%,100%{transform:scaleX(1);opacity:.45}38%{transform:scaleX(.72);opacity:.2}}
@keyframes wpHop{0%,62%,100%{transform:none}12%{transform:scale(1.07,.9)}22%{transform:translateY(-8%) scale(.96,1.05) rotate(-2deg)}38%{transform:translateY(-20%) rotate(3deg)}54%{transform:none}58%{transform:scale(1.05,.94)}}
@keyframes wpLid{0%,24%,70%,100%{transform:none}40%{transform:translateY(-9%) rotate(-7deg)}56%{transform:translateY(-3%) rotate(3deg)}}
@keyframes wpStar{0%,28%,80%,100%{opacity:0;transform:scale(.6)}46%{opacity:1;transform:scale(1)}}</style>
<svg class="wpShade" viewBox="0 0 200 150"><ellipse cx="100" cy="136" rx="46" ry="5"/></svg>
<div class="wpHop"><svg class="" viewBox="0 0 200 150"><path d="M62 76h76v54a5 5 0 0 1-5 5H67a5 5 0 0 1-5-5z" fill="#c8323c"/><path d="M62 76h76v8H62z" fill="#8f1f2b" opacity=".55"/><path d="M92 76h16v59H92z" fill="#f6d98a"/></svg>
<svg class="wpLid" viewBox="0 0 200 150"><rect x="56" y="60" width="88" height="18" rx="4" fill="#dc4450"/><path d="M92 60h16v18H92z" fill="#ffe7a6"/><path d="M100 60C84 62 70 52 74 43s22-3 26 15c4-18 22-24 26-15s-10 19-26 17z" fill="#f6d98a"/><path d="M100 59c-9 0-19-5-18-10s14-1 18 10zM100 59c9 0 19-5 18-10s-14-1-18 10z" fill="#c89f45"/><circle cx="100" cy="58" r="5" fill="#ffe7a6"/></svg></div>
<svg class="wpStar" viewBox="0 0 200 150"><path fill="#ffe7a6" d="M48 40l2.600 6.400L57 49l-6.400 2.600L48 58l-2.600-6.400L39 49l6.400-2.600zM154 28l2 5 5 2-5 2-2 5-2-5-5-2 5-2zM150 66l1.600 4 4 1.600-4 1.600-1.600 4-1.600-4-4-1.600 4-1.600z"/></svg></div>`,El='<style>#sway svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}.wsPhone{transform-origin:50% 50%;animation:wsPush 1.1s ease-in-out infinite alternate}.wsMark{transform-origin:50% 100%;animation:wsMark 1.1s ease-in-out infinite alternate}@keyframes wsPush{0%{transform:translateY(16%) scale(1.12)}100%{transform:translateY(-22%) scale(.74)}}@keyframes wsMark{0%{transform:scale(.8);opacity:.5}100%{transform:scale(1.05);opacity:1}}</style><svg class="wsMark" viewBox="0 0 120 60"><path d="M60-8 104 8 60 24 16 8z" transform="translate(0 -14)" fill="none" stroke="#ffffffb0" stroke-width="2.500" stroke-dasharray="5 5" stroke-linejoin="round"/></svg><svg class="wsPhone" viewBox="0 0 120 60"><rect x="46" y="6" width="28" height="48" rx="5" fill="#15171c" stroke="#fff" stroke-width="3"/><path d="M50 40l10-5 10 5-10 6z" fill="#ffe7a6"/><path d="M57 11h6" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>'});function Rl(e){let t=document.createElement("style");t.textContent=Dh,document.head.append(t),document.body.insertAdjacentHTML("beforeend",Uh(e)),Ue("#wait").innerHTML=e.wait??Tl,Ue("#sway").innerHTML=El;let r=(h="")=>{Ue("#say").textContent!==h&&(Ue("#say").textContent=h)},i,a,n,s,o={say:r,stand:Si,hint(h,c){r(h),clearTimeout(i),i=setTimeout(()=>r(),c*1e3)},fail(h,c,u){le("FAILED "+h+": "+String(c?.message||c?.name||c).slice(0,240),{stack:String(c?.stack||"").slice(0,300)}),clearTimeout(a),r(u),o.sway(!1)},waitFor(h,c){clearTimeout(a),h&&(a=setTimeout(()=>{le("slow: "+h),r(c)},15e3))},sway(h){Ue("#sway").classList.toggle("on",h)},busy(h){Ue("#start")?.classList.add("busy"),Ue("#line")&&(Ue("#line").textContent=h)},idle(h,c){let u=Ue("#go");u&&(Ue("#start").classList.remove("busy"),Ue("#line").textContent=e.line,u.textContent=h,u.onclick=c||l)},live(h){let c=Ue("#wait");c&&!h&&(c.classList.add("over"),document.body.append(c)),Ue("#start")?.remove()},done(){Ue("#wait")?.remove()},onStart(h){n=h,s&&h(s)}};function l(){le("start tapped"),o.busy("Loading\u2026"),s=Promise.all([window.DeviceMotionEvent,window.DeviceOrientationEvent].filter(h=>h?.requestPermission).map(h=>h.requestPermission().catch(c=>"error "+c.message))),n?.(s)}return Ue("#go").onclick=l,addEventListener("pageshow",h=>{h.persisted&&location.reload()}),le("page opened"),isSecureContext||r("This page needs the https link."),o}var Cl,Si,ea,le,Ue,Dh,Uh,na=ds(()=>{Al(),Cl=new URLSearchParams(location.search),Si=Cl.has("stand"),ea=window.isPhone??matchMedia("(pointer: coarse)").matches,le=(e,t)=>{try{window.trail?.("AR "+e,t)}catch{}(Si||Cl.has("talk"))&&console.log("AR",e,JSON.stringify(t||{}))},Ue=e=>document.querySelector(e),Dh=`*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}html,body{margin:0;height:100%;overflow:hidden;background:#15171c;overscroll-behavior:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:#fff}
#cam,#top{position:fixed;inset:0;width:100%;height:100%;display:block}#cam{touch-action:none;outline:none}#top{pointer-events:none;z-index:1}
#start{position:fixed;inset:0;background:#15171c;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px;padding:24px 28px 110px;text-align:center;z-index:6}#start h1{font-size:27px;line-height:1.2;margin:0;font-weight:700;text-wrap:balance}#start p{margin:0;font-size:17px;line-height:1.45;color:#cfd3dc;max-width:19em}
#wait{max-width:100%;pointer-events:none}#start.busy #go{visibility:hidden}#wait.over{position:fixed;left:0;right:0;bottom:calc(env(safe-area-inset-bottom) + 90px);display:grid;place-items:center;transform:scale(.7);transform-origin:50% 100%;z-index:4}
#sway{position:fixed;left:50%;bottom:calc(env(safe-area-inset-bottom) + 96px);margin-left:-60px;width:120px;height:60px;z-index:4;pointer-events:none;transition:opacity .4s;opacity:0;filter:drop-shadow(0 2px 5px #0008)}#sway.on{opacity:1}#sway.high{bottom:calc(env(safe-area-inset-bottom) + 196px)}
.ar{font:600 17px/1 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:#15171c;background:#fff;border:0;border-radius:99px;padding:0 20px;min-height:54px;touch-action:manipulation;box-shadow:0 4px 16px #0005}.ar:active{transform:scale(.96)}.ar:disabled{opacity:.5}.ar:focus-visible{outline:3px solid #7ab8ff;outline-offset:3px}
#go{font-size:20px;min-height:66px;padding:0 38px}#legal{position:absolute;left:20px;right:20px;bottom:calc(env(safe-area-inset-bottom) + 14px);font-size:11px;line-height:1.4;color:#9aa0ad}#legal a{color:inherit}
#say{position:fixed;left:50%;top:calc(env(safe-area-inset-top) + 74px);transform:translateX(-50%);max-width:calc(100% - 32px);width:max-content;background:#15171ce0;border-radius:18px;padding:12px 18px;font-size:16px;line-height:1.35;text-align:center;z-index:8;pointer-events:none}#say:empty{display:none}
#tools{position:fixed;left:0;right:0;bottom:calc(env(safe-area-inset-bottom) + 18px);display:none;flex-wrap:wrap;gap:10px;justify-content:center;padding:0 14px;z-index:5;pointer-events:none}#tools.on{display:flex}#tools button{pointer-events:auto}#here{background:#15171ce6;color:#fff}
#pad{position:fixed;left:calc(env(safe-area-inset-left) + 16px);bottom:calc(env(safe-area-inset-bottom) + 18px);width:156px;height:156px;border-radius:50%;z-index:5;touch-action:none;display:none;background:radial-gradient(circle,#2a2e3899 0 40%,#15171cb3 72%);border:3px solid #ffffff80;box-shadow:0 5px 20px #0005}#pad.show{display:block}
#pad::before{content:'';position:absolute;inset:0;background:conic-gradient(from -9deg,#fff 0 18deg,#0000 0 90deg,#fff 0 108deg,#0000 0 180deg,#fff 0 198deg,#0000 0 270deg,#fff 0 288deg,#0000 0);border-radius:50%;-webkit-mask:radial-gradient(circle,#0000 0 60px,#000 61px 66px,#0000 67px);mask:radial-gradient(circle,#0000 0 60px,#000 61px 66px,#0000 67px);opacity:.8}
#pad i{position:absolute;left:50%;top:50%;width:70px;height:70px;margin:-35px;border-radius:50%;background:radial-gradient(circle at 36% 28%,#fff,#e8ebf2 50%,#b9bfcc);box-shadow:0 5px 12px #0007;transition:transform .12s ease-out;will-change:transform}#pad.on i{transition:none}#pad.on{border-color:#fff}
#tools.stick{left:auto;right:calc(env(safe-area-inset-right) + 14px);width:172px;padding:0;flex-direction:column;align-items:flex-end}
#back{position:fixed;left:calc(env(safe-area-inset-left) + 14px);top:calc(env(safe-area-inset-top) + 14px);width:52px;height:52px;border-radius:50%;background:#15171cb3;display:grid;place-items:center;z-index:9}#back svg{width:26px;height:26px}`,Uh=e=>`<canvas id="cam" aria-label="The room through the camera"></canvas><canvas id="top" aria-hidden="true"></canvas>
<div id="start"><div id="wait" aria-hidden="true"></div><h1>${e.title}</h1><p id="line">${e.line}</p><button id="go" class="ar">Start the camera</button>
<div id="legal">Room tracking: 8th Wall XR Engine, made by Niantic Spatial, Inc. \xA9 2026 Niantic Spatial, Inc. All rights reserved. Used under the <a href="${new URL("./xr/LICENSE.txt",import.meta.url).href}" target="_blank" rel="noopener">XR Engine License Agreement</a>, which disclaims all warranties.</div></div>
<div id="sway" aria-hidden="true"></div><div id="say" role="status"></div><div id="tools"><button id="here" class="ar">Put it here</button></div><div id="pad" role="application" aria-label="Drive it"><i></i></div>${e.back?`<a id="back" href="${e.back}" aria-label="Back"><svg viewBox="0 0 26 26" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M16 5 8 13l8 8"/></svg></a>`:""}`});function is(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ie[e&255]+Ie[e>>8&255]+Ie[e>>16&255]+Ie[e>>24&255]+"-"+Ie[t&255]+Ie[t>>8&255]+"-"+Ie[t>>16&15|64]+Ie[t>>24&255]+"-"+Ie[r&63|128]+Ie[r>>8&255]+"-"+Ie[r>>16&255]+Ie[r>>24&255]+Ie[i&255]+Ie[i>>8&255]+Ie[i>>16&255]+Ie[i>>24&255]).toLowerCase()}function Ee(e,t,r){return Math.max(t,Math.min(r,e))}function vu(e,t){return(e%t+t)%t}function aa(e,t,r){return(1-r)*e+r*t}function fs(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function Fe(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}function nh(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function xr(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function yu(){let e=xr("canvas");return e.style.display="block",e}function Ms(e){e in Vl||(Vl[e]=!0,console.warn(e))}function Mu(e,t,r){return new Promise(function(i,a){function n(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:a();break;case e.TIMEOUT_EXPIRED:setTimeout(n,r);break;default:i()}}setTimeout(n,r)})}function Su(e){let t=e.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function bu(e){let t=e.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}function En(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Hi(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}function la(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Eo.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function ha(e,t,r,i,a){for(let n=0,s=e.length-3;n<=s;n+=3){jn.fromArray(e,n);let o=a.x*Math.abs(jn.x)+a.y*Math.abs(jn.y)+a.z*Math.abs(jn.z),l=t.dot(jn),h=r.dot(jn),c=i.dot(jn);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}function ba(e,t,r){return r<0&&(r+=1),r>1&&(r-=1),r<1/6?e+(t-e)*6*r:r<1/2?t:r<2/3?e+(t-e)*6*(2/3-r):e}function Nu(e,t,r,i,a,n,s,o){let l;if(t.side===Le?l=i.intersectTriangle(s,n,a,!0,o):l=i.intersectTriangle(a,n,s,t.side===Xn,o),l===null)return null;js.copy(o),js.applyMatrix4(e.matrixWorld);let h=r.ray.origin.distanceTo(js);return h<r.near||h>r.far?null:{distance:h,point:js.clone(),object:e}}function tr(e,t,r,i,a,n,s,o,l,h){e.getVertexPosition(o,$s),e.getVertexPosition(l,Js),e.getVertexPosition(h,Ks);let c=Nu(e,t,r,i,$s,Js,Ks,sc);if(c){let u=new B;ai.getBarycoord(sc,$s,Js,Ks,u),a&&(c.uv=ai.getInterpolatedAttribute(a,o,l,h,u,new St)),n&&(c.uv1=ai.getInterpolatedAttribute(n,o,l,h,u,new St)),s&&(c.normal=ai.getInterpolatedAttribute(s,o,l,h,u,new B),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let d={a:o,b:l,c:h,normal:new B,materialIndex:0};ai.getNormal($s,Js,Ks,d.normal),c.face=d,c.barycoord=u}return c}function $i(e){let t={};for(let r in e){t[r]={};for(let i in e[r]){let a=e[r][i];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[r][i]=null):t[r][i]=a.clone():Array.isArray(a)?t[r][i]=a.slice():t[r][i]=a}}return t}function Ne(e){let t={};for(let r=0;r<e.length;r++){let i=$i(e[r]);for(let a in i)t[a]=i[a]}return t}function Fu(e){let t=[];for(let r=0;r<e.length;r++)t.push(e[r].clone());return t}function sh(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}function rh(){let e=null,t=!1,r=null,i=null;function a(n,s){r(n,s),i=e.requestAnimationFrame(a)}return{start:function(){t!==!0&&r!==null&&(i=e.requestAnimationFrame(a),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(n){r=n},setContext:function(n){e=n}}}function Hu(e){let t=new WeakMap;function r(o,l){let h=o.array,c=o.usage,u=h.byteLength,d=e.createBuffer();e.bindBuffer(l,d),e.bufferData(l,h,c),o.onUploadCallback();let p;if(h instanceof Float32Array)p=e.FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?p=e.HALF_FLOAT:p=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=e.SHORT;else if(h instanceof Uint32Array)p=e.UNSIGNED_INT;else if(h instanceof Int32Array)p=e.INT;else if(h instanceof Int8Array)p=e.BYTE;else if(h instanceof Uint8Array)p=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,h){let c=l.array,u=l.updateRanges;if(e.bindBuffer(h,o),u.length===0)e.bufferSubData(h,0,c);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],_=u[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let _=u[p];e.bufferSubData(h,_.start*c.BYTES_PER_ELEMENT,c,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function n(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=t.get(o);(!c||c.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,r(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,o,l),h.version=o.version}}return{get:a,remove:n,update:s}}function wp(e,t,r,i,a,n,s){let o=new te(0),l=n===!0?0:1,h,c,u=null,d=0,p=null;function g(w){let v=w.isScene===!0?w.background:null;return v&&v.isTexture&&(v=(w.backgroundBlurriness>0?r:t).get(v)),v}function _(w){let v=!1,M=g(w);M===null?f(o,l):M&&M.isColor&&(f(M,1),v=!0);let F=e.xr.getEnvironmentBlendMode();F==="additive"?i.buffers.color.setClear(0,0,0,1,s):F==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(e.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function m(w,v){let M=g(v);M&&(M.isCubeTexture||M.mapping===qr)?(c===void 0&&(c=new ee(new on(1,1,1),new mn({name:"BackgroundCubeMaterial",uniforms:$i(un.backgroundCube.uniforms),vertexShader:un.backgroundCube.vertexShader,fragmentShader:un.backgroundCube.fragmentShader,side:Le,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(F,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(c)),ni.copy(v.backgroundRotation),ni.x*=-1,ni.y*=-1,ni.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ni.y*=-1,ni.z*=-1),c.material.uniforms.envMap.value=M,c.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(bp.makeRotationFromEuler(ni)),c.material.toneMapped=ie.getTransfer(M.colorSpace)!==he,(u!==M||d!==M.version||p!==e.toneMapping)&&(c.material.needsUpdate=!0,u=M,d=M.version,p=e.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(h===void 0&&(h=new ee(new $n(2,2),new mn({name:"BackgroundMaterial",uniforms:$i(un.background.uniforms),vertexShader:un.background.vertexShader,fragmentShader:un.background.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(h)),h.material.uniforms.t2D.value=M,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.toneMapped=ie.getTransfer(M.colorSpace)!==he,M.matrixAutoUpdate===!0&&M.updateMatrix(),h.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||d!==M.version||p!==e.toneMapping)&&(h.material.needsUpdate=!0,u=M,d=M.version,p=e.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null))}function f(w,v){w.getRGB(nr,sh(e)),i.buffers.color.setClear(nr.r,nr.g,nr.b,v,s)}return{getClearColor:function(){return o},setClearColor:function(w,v=1){o.set(w),l=v,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,f(o,l)},render:_,addToRenderList:m}}function Tp(e,t){let r=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},a=d(null),n=a,s=!1;function o(S,P,O,D,V){let J=!1,K=u(D,O,P);n!==K&&(n=K,h(n.object)),J=p(S,D,O,V),J&&g(S,D,O,V),V!==null&&t.update(V,e.ELEMENT_ARRAY_BUFFER),(J||s)&&(s=!1,M(S,P,O,D),V!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return e.createVertexArray()}function h(S){return e.bindVertexArray(S)}function c(S){return e.deleteVertexArray(S)}function u(S,P,O){let D=O.wireframe===!0,V=i[S.id];V===void 0&&(V={},i[S.id]=V);let J=V[P.id];J===void 0&&(J={},V[P.id]=J);let K=J[D];return K===void 0&&(K=d(l()),J[D]=K),K}function d(S){let P=[],O=[],D=[];for(let V=0;V<r;V++)P[V]=0,O[V]=0,D[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:O,attributeDivisors:D,object:S,attributes:{},index:null}}function p(S,P,O,D){let V=n.attributes,J=P.attributes,K=0,oe=O.getAttributes();for(let X in oe)if(oe[X].location>=0){let Ve=V[X],it=J[X];if(it===void 0&&(X==="instanceMatrix"&&S.instanceMatrix&&(it=S.instanceMatrix),X==="instanceColor"&&S.instanceColor&&(it=S.instanceColor)),Ve===void 0||Ve.attribute!==it||it&&Ve.data!==it.data)return!0;K++}return n.attributesNum!==K||n.index!==D}function g(S,P,O,D){let V={},J=P.attributes,K=0,oe=O.getAttributes();for(let X in oe)if(oe[X].location>=0){let Ve=J[X];Ve===void 0&&(X==="instanceMatrix"&&S.instanceMatrix&&(Ve=S.instanceMatrix),X==="instanceColor"&&S.instanceColor&&(Ve=S.instanceColor));let it={};it.attribute=Ve,Ve&&Ve.data&&(it.data=Ve.data),V[X]=it,K++}n.attributes=V,n.attributesNum=K,n.index=D}function _(){let S=n.newAttributes;for(let P=0,O=S.length;P<O;P++)S[P]=0}function m(S){f(S,0)}function f(S,P){let O=n.newAttributes,D=n.enabledAttributes,V=n.attributeDivisors;O[S]=1,D[S]===0&&(e.enableVertexAttribArray(S),D[S]=1),V[S]!==P&&(e.vertexAttribDivisor(S,P),V[S]=P)}function w(){let S=n.newAttributes,P=n.enabledAttributes;for(let O=0,D=P.length;O<D;O++)P[O]!==S[O]&&(e.disableVertexAttribArray(O),P[O]=0)}function v(S,P,O,D,V,J,K){K===!0?e.vertexAttribIPointer(S,P,O,V,J):e.vertexAttribPointer(S,P,O,D,V,J)}function M(S,P,O,D){_();let V=D.attributes,J=O.getAttributes(),K=P.defaultAttributeValues;for(let oe in J){let X=J[oe];if(X.location>=0){let Ve=V[oe];if(Ve===void 0&&(oe==="instanceMatrix"&&S.instanceMatrix&&(Ve=S.instanceMatrix),oe==="instanceColor"&&S.instanceColor&&(Ve=S.instanceColor)),Ve!==void 0){let it=Ve.normalized,pt=Ve.itemSize,at=t.get(Ve);if(at===void 0)continue;let q=at.buffer,ye=at.type,Ye=at.bytesPerElement,ft=ye===e.INT||ye===e.UNSIGNED_INT||Ve.gpuType===cl;if(Ve.isInterleavedBufferAttribute){let et=Ve.data,mt=et.stride,dt=Ve.offset;if(et.isInstancedInterleavedBuffer){for(let Rt=0;Rt<X.locationSize;Rt++)f(X.location+Rt,et.meshPerAttribute);S.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let Rt=0;Rt<X.locationSize;Rt++)m(X.location+Rt);e.bindBuffer(e.ARRAY_BUFFER,q);for(let Rt=0;Rt<X.locationSize;Rt++)v(X.location+Rt,pt/X.locationSize,ye,it,mt*Ye,(dt+pt/X.locationSize*Rt)*Ye,ft)}else{if(Ve.isInstancedBufferAttribute){for(let et=0;et<X.locationSize;et++)f(X.location+et,Ve.meshPerAttribute);S.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Ve.meshPerAttribute*Ve.count)}else for(let et=0;et<X.locationSize;et++)m(X.location+et);e.bindBuffer(e.ARRAY_BUFFER,q);for(let et=0;et<X.locationSize;et++)v(X.location+et,pt/X.locationSize,ye,it,pt*Ye,pt/X.locationSize*et*Ye,ft)}}else if(K!==void 0){let it=K[oe];if(it!==void 0)switch(it.length){case 2:e.vertexAttrib2fv(X.location,it);break;case 3:e.vertexAttrib3fv(X.location,it);break;case 4:e.vertexAttrib4fv(X.location,it);break;default:e.vertexAttrib1fv(X.location,it)}}}}w()}function F(){z();for(let S in i){let P=i[S];for(let O in P){let D=P[O];for(let V in D)c(D[V].object),delete D[V];delete P[O]}delete i[S]}}function A(S){if(i[S.id]===void 0)return;let P=i[S.id];for(let O in P){let D=P[O];for(let V in D)c(D[V].object),delete D[V];delete P[O]}delete i[S.id]}function R(S){for(let P in i){let O=i[P];if(O[S.id]===void 0)continue;let D=O[S.id];for(let V in D)c(D[V].object),delete D[V];delete O[S.id]}}function z(){y(),s=!0,n!==a&&(n=a,h(n.object))}function y(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:z,resetDefaultState:y,dispose:F,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:m,disableUnusedAttributes:w}}function Ep(e,t,r){let i;function a(h){i=h}function n(h,c){e.drawArrays(i,h,c),r.update(c,i,1)}function s(h,c,u){u!==0&&(e.drawArraysInstanced(i,h,c,u),r.update(c,i,u))}function o(h,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,c,0,u);let d=0;for(let p=0;p<u;p++)d+=c[p];r.update(d,i,1)}function l(h,c,u,d){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<h.length;g++)s(h[g],c[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(i,h,0,c,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=c[_]*d[_];r.update(g,i,1)}}this.setMode=a,this.render=n,this.renderInstances=s,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Ap(e,t,r,i){let a;function n(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(R){return!(R!==rn&&i.convert(R)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let z=R===Fs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==An&&i.convert(R)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==fn&&!z)}function l(R){if(R==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=r.precision!==void 0?r.precision:"highp",c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let u=r.logarithmicDepthBuffer===!0,d=r.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),f=e.getParameter(e.MAX_VERTEX_ATTRIBS),w=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),v=e.getParameter(e.MAX_VARYING_VECTORS),M=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),F=g>0,A=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:w,maxVaryings:v,maxFragmentUniforms:M,vertexTextures:F,maxSamples:A}}function Cp(e){let t=this,r=null,i=0,a=!1,n=!1,s=new sn,o=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||a;return a=d,i=u.length,p},this.beginShadows=function(){n=!0,c(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(u,d){r=c(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,f=e.get(u);if(!a||g===null||g.length===0||n&&!m)n?c(null):h();else{let w=n?0:i,v=w*4,M=f.clippingState||null;l.value=M,M=c(g,d,v,p);for(let F=0;F!==v;++F)M[F]=r[F];f.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function h(){l.value!==r&&(l.value=r,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function c(u,d,p,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let f=p+_*4,w=d.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<f)&&(m=new Float32Array(f));for(let v=0,M=p;v!==_;++v,M+=4)s.copy(u[v]).applyMatrix4(w,o),s.normal.toArray(m,M),m[M+3]=s.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Rp(e){let t=new WeakMap;function r(s,o){return o===Ya?s.mapping=Xi:o===Za&&(s.mapping=qi),s}function i(s){if(s&&s.isTexture){let o=s.mapping;if(o===Ya||o===Za)if(t.has(s)){let l=t.get(s).texture;return r(l,s.mapping)}else{let l=s.image;if(l&&l.height>0){let h=new Io(l.height);return h.fromEquirectangularTexture(e,s),t.set(s,h),s.addEventListener("dispose",a),r(h.texture,s.mapping)}else return null}}return s}function a(s){let o=s.target;o.removeEventListener("dispose",a);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function n(){t=new WeakMap}return{get:i,dispose:n}}function Ip(e){let t=[],r=[],i=[],a=e,n=e-Bi+1+oc.length;for(let s=0;s<n;s++){let o=Math.pow(2,a);r.push(o);let l=1/o;s>e-Bi?l=oc[s-e+Bi-1]:s===0&&(l=0),i.push(l);let h=1/(o-2),c=-h,u=1+h,d=[c,c,u,c,u,u,c,c,u,u,c,u],p=6,g=6,_=3,m=2,f=1,w=new Float32Array(_*g*p),v=new Float32Array(m*g*p),M=new Float32Array(f*g*p);for(let A=0;A<p;A++){let R=A%3*2/3-1,z=A>2?0:-1,y=[R,z,0,R+2/3,z,0,R+2/3,z+1,0,R,z,0,R+2/3,z+1,0,R,z+1,0];w.set(y,_*g*A),v.set(d,m*g*A);let S=[A,A,A,A,A,A];M.set(S,f*g*A)}let F=new Ae;F.setAttribute("position",new ve(w,_)),F.setAttribute("uv",new ve(v,m)),F.setAttribute("faceIndex",new ve(M,f)),t.push(F),a>Bi&&a--}return{lodPlanes:t,sizeLods:r,sigmas:i}}function hc(e,t,r){let i=new Cn(e,t,r);return i.texture.mapping=qr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ir(e,t,r,i,a){e.viewport.set(t,r,i,a),e.scissor.set(t,r,i,a)}function Pp(e,t,r){let i=new Float32Array(oi),a=new B(0,1,0);return new mn({name:"SphericalGaussianBlur",defines:{n:oi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/r,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:xl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function uc(){return new mn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function dc(){return new mn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function xl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Lp(e){let t=new WeakMap,r=null;function i(o){if(o&&o.isTexture){let l=o.mapping,h=l===Ya||l===Za,c=l===Xi||l===qi;if(h||c){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return r===null&&(r=new Ji(e)),u=h?r.fromEquirectangular(o,u):r.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return h&&p&&p.height>0||c&&p&&a(p)?(r===null&&(r=new Ji(e)),u=h?r.fromEquirectangular(o):r.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",n),u.texture):null}}}return o}function a(o){let l=0,h=6;for(let c=0;c<h;c++)o[c]!==void 0&&l++;return l===h}function n(o){let l=o.target;l.removeEventListener("dispose",n);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function s(){t=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:s}}function Dp(e){let t={};function r(i){if(t[i]!==void 0)return t[i];let a;switch(i){case"WEBGL_depth_texture":a=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=e.getExtension(i)}return t[i]=a,a}return{has:function(i){return r(i)!==null},init:function(){r("EXT_color_buffer_float"),r("WEBGL_clip_cull_distance"),r("OES_texture_float_linear"),r("EXT_color_buffer_half_float"),r("WEBGL_multisampled_render_to_texture"),r("WEBGL_render_shared_exponent")},get:function(i){let a=r(i);return a===null&&Ms("THREE.WebGLRenderer: "+i+" extension not supported."),a}}}function Up(e,t,r,i){let a={},n=new WeakMap;function s(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let _=d.morphAttributes[g];for(let m=0,f=_.length;m<f;m++)t.remove(_[m])}d.removeEventListener("dispose",s),delete a[d.id];let p=n.get(d);p&&(t.remove(p),n.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,r.memory.geometries--}function o(u,d){return a[d.id]===!0||(d.addEventListener("dispose",s),a[d.id]=!0,r.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)t.update(d[g],e.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let _=p[g];for(let m=0,f=_.length;m<f;m++)t.update(_[m],e.ARRAY_BUFFER)}}function h(u){let d=[],p=u.index,g=u.attributes.position,_=0;if(p!==null){let w=p.array;_=p.version;for(let v=0,M=w.length;v<M;v+=3){let F=w[v+0],A=w[v+1],R=w[v+2];d.push(F,A,A,R,R,F)}}else if(g!==void 0){let w=g.array;_=g.version;for(let v=0,M=w.length/3-1;v<M;v+=3){let F=v+0,A=v+1,R=v+2;d.push(F,A,A,R,R,F)}}else return;let m=new(nh(d)?Mr:yr)(d,1);m.version=_;let f=n.get(u);f&&t.remove(f),n.set(u,m)}function c(u){let d=n.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&h(u)}else h(u);return n.get(u)}return{get:o,update:l,getWireframeAttribute:c}}function Np(e,t,r){let i;function a(d){i=d}let n,s;function o(d){n=d.type,s=d.bytesPerElement}function l(d,p){e.drawElements(i,p,n,d*s),r.update(p,i,1)}function h(d,p,g){g!==0&&(e.drawElementsInstanced(i,p,n,d*s,g),r.update(p,i,g))}function c(d,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,n,d,0,g);let _=0;for(let m=0;m<g;m++)_+=p[m];r.update(_,i,1)}function u(d,p,g,_){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)h(d[f]/s,p[f],_[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,n,d,0,_,0,g);let f=0;for(let w=0;w<g;w++)f+=p[w]*_[w];r.update(f,i,1)}}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function Fp(e){let t={geometries:0,textures:0},r={frame:0,calls:0,triangles:0,points:0,lines:0};function i(n,s,o){switch(r.calls++,s){case e.TRIANGLES:r.triangles+=o*(n/3);break;case e.LINES:r.lines+=o*(n/2);break;case e.LINE_STRIP:r.lines+=o*(n-1);break;case e.LINE_LOOP:r.lines+=o*n;break;case e.POINTS:r.points+=o*n;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function a(){r.calls=0,r.triangles=0,r.points=0,r.lines=0}return{memory:t,render:r,programs:null,autoReset:!0,reset:a,update:i}}function Op(e,t,r){let i=new WeakMap,a=new ue;function n(s,o,l){let h=s.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=c!==void 0?c.length:0,d=i.get(o);if(d===void 0||d.count!==u){let p=function(){z.dispose(),i.delete(o),o.removeEventListener("dispose",p)};d!==void 0&&d.texture.dispose();let g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],w=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],M=0;g===!0&&(M=1),_===!0&&(M=2),m===!0&&(M=3);let F=o.attributes.position.count*M,A=1;F>t.maxTextureSize&&(A=Math.ceil(F/t.maxTextureSize),F=t.maxTextureSize);let R=new Float32Array(F*A*4*u),z=new vr(R,F,A,u);z.type=fn,z.needsUpdate=!0;let y=M*4;for(let S=0;S<u;S++){let P=f[S],O=w[S],D=v[S],V=F*A*4*S;for(let J=0;J<P.count;J++){let K=J*y;g===!0&&(a.fromBufferAttribute(P,J),R[V+K+0]=a.x,R[V+K+1]=a.y,R[V+K+2]=a.z,R[V+K+3]=0),_===!0&&(a.fromBufferAttribute(O,J),R[V+K+4]=a.x,R[V+K+5]=a.y,R[V+K+6]=a.z,R[V+K+7]=0),m===!0&&(a.fromBufferAttribute(D,J),R[V+K+8]=a.x,R[V+K+9]=a.y,R[V+K+10]=a.z,R[V+K+11]=D.itemSize===4?a.w:1)}}d={count:u,texture:z,size:new St(F,A)},i.set(o,d),o.addEventListener("dispose",p)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",s.morphTexture,r);else{let p=0;for(let _=0;_<h.length;_++)p+=h[_];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(e,"morphTargetBaseInfluence",g),l.getUniforms().setValue(e,"morphTargetInfluences",h)}l.getUniforms().setValue(e,"morphTargetsTexture",d.texture,r),l.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:n}}function Bp(e,t,r,i){let a=new WeakMap;function n(l){let h=i.render.frame,c=l.geometry,u=t.get(l,c);if(a.get(u)!==h&&(t.update(u),a.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),a.get(l)!==h&&(r.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&r.update(l.instanceColor,e.ARRAY_BUFFER),a.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;a.get(d)!==h&&(d.update(),a.set(d,h))}return u}function s(){a=new WeakMap}function o(l){let h=l.target;h.removeEventListener("dispose",o),r.remove(h.instanceMatrix),h.instanceColor!==null&&r.remove(h.instanceColor)}return{update:n,dispose:s}}function ss(e,t,r){let i=e[0];if(i<=0||i>0)return e;let a=t*r,n=pc[a];if(n===void 0&&(n=new Float32Array(a),pc[a]=n),t!==0){i.toArray(n,0);for(let s=1,o=0;s!==t;++s)o+=r,e[s].toArray(n,o)}return n}function Se(e,t){if(e.length!==t.length)return!1;for(let r=0,i=e.length;r<i;r++)if(e[r]!==t[r])return!1;return!0}function be(e,t){for(let r=0,i=t.length;r<i;r++)e[r]=t[r]}function Zr(e,t){let r=mc[t];r===void 0&&(r=new Int32Array(t),mc[t]=r);for(let i=0;i!==t;++i)r[i]=e.allocateTextureUnit();return r}function zp(e,t){let r=this.cache;r[0]!==t&&(e.uniform1f(this.addr,t),r[0]=t)}function kp(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),r[0]=t.x,r[1]=t.y);else{if(Se(r,t))return;e.uniform2fv(this.addr,t),be(r,t)}}function Vp(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),r[0]=t.x,r[1]=t.y,r[2]=t.z);else if(t.r!==void 0)(r[0]!==t.r||r[1]!==t.g||r[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),r[0]=t.r,r[1]=t.g,r[2]=t.b);else{if(Se(r,t))return;e.uniform3fv(this.addr,t),be(r,t)}}function Hp(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z||r[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=t.w);else{if(Se(r,t))return;e.uniform4fv(this.addr,t),be(r,t)}}function Gp(e,t){let r=this.cache,i=t.elements;if(i===void 0){if(Se(r,t))return;e.uniformMatrix2fv(this.addr,!1,t),be(r,t)}else{if(Se(r,i))return;_c.set(i),e.uniformMatrix2fv(this.addr,!1,_c),be(r,i)}}function Wp(e,t){let r=this.cache,i=t.elements;if(i===void 0){if(Se(r,t))return;e.uniformMatrix3fv(this.addr,!1,t),be(r,t)}else{if(Se(r,i))return;xc.set(i),e.uniformMatrix3fv(this.addr,!1,xc),be(r,i)}}function Xp(e,t){let r=this.cache,i=t.elements;if(i===void 0){if(Se(r,t))return;e.uniformMatrix4fv(this.addr,!1,t),be(r,t)}else{if(Se(r,i))return;gc.set(i),e.uniformMatrix4fv(this.addr,!1,gc),be(r,i)}}function qp(e,t){let r=this.cache;r[0]!==t&&(e.uniform1i(this.addr,t),r[0]=t)}function Yp(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),r[0]=t.x,r[1]=t.y);else{if(Se(r,t))return;e.uniform2iv(this.addr,t),be(r,t)}}function Zp(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),r[0]=t.x,r[1]=t.y,r[2]=t.z);else{if(Se(r,t))return;e.uniform3iv(this.addr,t),be(r,t)}}function $p(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z||r[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=t.w);else{if(Se(r,t))return;e.uniform4iv(this.addr,t),be(r,t)}}function Jp(e,t){let r=this.cache;r[0]!==t&&(e.uniform1ui(this.addr,t),r[0]=t)}function Kp(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),r[0]=t.x,r[1]=t.y);else{if(Se(r,t))return;e.uniform2uiv(this.addr,t),be(r,t)}}function Qp(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),r[0]=t.x,r[1]=t.y,r[2]=t.z);else{if(Se(r,t))return;e.uniform3uiv(this.addr,t),be(r,t)}}function jp(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z||r[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=t.w);else{if(Se(r,t))return;e.uniform4uiv(this.addr,t),be(r,t)}}function tm(e,t,r){let i=this.cache,a=r.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a);let n;this.type===e.SAMPLER_2D_SHADOW?(fc.compareFunction=eh,n=fc):n=ah,r.setTexture2D(t||n,a)}function em(e,t,r){let i=this.cache,a=r.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),r.setTexture3D(t||lh,a)}function nm(e,t,r){let i=this.cache,a=r.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),r.setTextureCube(t||ch,a)}function im(e,t,r){let i=this.cache,a=r.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),r.setTexture2DArray(t||oh,a)}function sm(e){switch(e){case 5126:return zp;case 35664:return kp;case 35665:return Vp;case 35666:return Hp;case 35674:return Gp;case 35675:return Wp;case 35676:return Xp;case 5124:case 35670:return qp;case 35667:case 35671:return Yp;case 35668:case 35672:return Zp;case 35669:case 35673:return $p;case 5125:return Jp;case 36294:return Kp;case 36295:return Qp;case 36296:return jp;case 35678:case 36198:case 36298:case 36306:case 35682:return tm;case 35679:case 36299:case 36307:return em;case 35680:case 36300:case 36308:case 36293:return nm;case 36289:case 36303:case 36311:case 36292:return im}}function rm(e,t){e.uniform1fv(this.addr,t)}function am(e,t){let r=ss(t,this.size,2);e.uniform2fv(this.addr,r)}function om(e,t){let r=ss(t,this.size,3);e.uniform3fv(this.addr,r)}function lm(e,t){let r=ss(t,this.size,4);e.uniform4fv(this.addr,r)}function cm(e,t){let r=ss(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,r)}function hm(e,t){let r=ss(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,r)}function um(e,t){let r=ss(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,r)}function dm(e,t){e.uniform1iv(this.addr,t)}function fm(e,t){e.uniform2iv(this.addr,t)}function pm(e,t){e.uniform3iv(this.addr,t)}function mm(e,t){e.uniform4iv(this.addr,t)}function gm(e,t){e.uniform1uiv(this.addr,t)}function xm(e,t){e.uniform2uiv(this.addr,t)}function _m(e,t){e.uniform3uiv(this.addr,t)}function vm(e,t){e.uniform4uiv(this.addr,t)}function ym(e,t,r){let i=this.cache,a=t.length,n=Zr(r,a);Se(i,n)||(e.uniform1iv(this.addr,n),be(i,n));for(let s=0;s!==a;++s)r.setTexture2D(t[s]||ah,n[s])}function Mm(e,t,r){let i=this.cache,a=t.length,n=Zr(r,a);Se(i,n)||(e.uniform1iv(this.addr,n),be(i,n));for(let s=0;s!==a;++s)r.setTexture3D(t[s]||lh,n[s])}function Sm(e,t,r){let i=this.cache,a=t.length,n=Zr(r,a);Se(i,n)||(e.uniform1iv(this.addr,n),be(i,n));for(let s=0;s!==a;++s)r.setTextureCube(t[s]||ch,n[s])}function bm(e,t,r){let i=this.cache,a=t.length,n=Zr(r,a);Se(i,n)||(e.uniform1iv(this.addr,n),be(i,n));for(let s=0;s!==a;++s)r.setTexture2DArray(t[s]||oh,n[s])}function wm(e){switch(e){case 5126:return rm;case 35664:return am;case 35665:return om;case 35666:return lm;case 35674:return cm;case 35675:return hm;case 35676:return um;case 5124:case 35670:return dm;case 35667:case 35671:return fm;case 35668:case 35672:return pm;case 35669:case 35673:return mm;case 5125:return gm;case 36294:return xm;case 36295:return _m;case 36296:return vm;case 35678:case 36198:case 36298:case 36306:case 35682:return ym;case 35679:case 36299:case 36307:return Mm;case 35680:case 36300:case 36308:case 36293:return Sm;case 36289:case 36303:case 36311:case 36292:return bm}}function vc(e,t){e.seq.push(t),e.map[t.id]=t}function Tm(e,t,r){let i=e.name,a=i.length;for(La.lastIndex=0;;){let n=La.exec(i),s=La.lastIndex,o=n[1],l=n[2]==="]",h=n[3];if(l&&(o=o|0),h===void 0||h==="["&&s+2===a){vc(r,h===void 0?new Po(o,e,t):new Lo(o,e,t));break}else{let c=r.map[o];c===void 0&&(c=new Do(o),vc(r,c)),r=c}}}function yc(e,t,r){let i=e.createShader(t);return e.shaderSource(i,r),e.compileShader(i),i}function Cm(e,t){let r=e.split(`
`),i=[],a=Math.max(t-6,0),n=Math.min(t+6,r.length);for(let s=a;s<n;s++){let o=s+1;i.push(`${o===t?">":" "} ${o}: ${r[s]}`)}return i.join(`
`)}function Rm(e){ie._getMatrix(Mc,ie.workingColorSpace,e);let t=`mat3( ${Mc.elements.map(r=>r.toFixed(4))} )`;switch(ie.getTransfer(e)){case Yr:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Sc(e,t,r){let i=e.getShaderParameter(t,e.COMPILE_STATUS),a=e.getShaderInfoLog(t).trim();if(i&&a==="")return"";let n=/ERROR: 0:(\d+)/.exec(a);if(n){let s=parseInt(n[1]);return r.toUpperCase()+`

`+a+`

`+Cm(e.getShaderSource(t),s)}else return a}function Im(e,t){let r=Rm(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${r[1]}( vec4( value.rgb * ${r[0]}, value.a ) );`,"}"].join(`
`)}function Pm(e,t){let r;switch(t){case iu:r="Linear";break;case su:r="Reinhard";break;case ru:r="Cineon";break;case au:r="ACESFilmic";break;case lu:r="AgX";break;case ll:r="Neutral";break;case ou:r="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),r="Linear"}return"vec3 "+e+"( vec3 color ) { return "+r+"ToneMapping( color ); }"}function Lm(){ie.getLuminanceCoefficients(sr);let e=sr.x.toFixed(4),t=sr.y.toFixed(4),r=sr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${r} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Dm(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ss).join(`
`)}function Um(e){let t=[];for(let r in e){let i=e[r];i!==!1&&t.push("#define "+r+" "+i)}return t.join(`
`)}function Nm(e,t){let r={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){let n=e.getActiveAttrib(t,a),s=n.name,o=1;n.type===e.FLOAT_MAT2&&(o=2),n.type===e.FLOAT_MAT3&&(o=3),n.type===e.FLOAT_MAT4&&(o=4),r[s]={type:n.type,location:e.getAttribLocation(t,s),locationSize:o}}return r}function Ss(e){return e!==""}function bc(e,t){let r=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,r).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function wc(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Uo(e){return e.replace(Fm,Bm)}function Bm(e,t){let r=Qt[t];if(r===void 0){let i=Om.get(t);if(i!==void 0)r=Qt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Uo(r)}function Tc(e){return e.replace(zm,km)}function km(e,t,r,i){let a="";for(let n=parseInt(t);n<parseInt(r);n++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return a}function Ec(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Vm(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===Hc?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===ol?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===wn&&(t="SHADOWMAP_TYPE_VSM"),t}function Hm(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case Xi:case qi:t="ENVMAP_TYPE_CUBE";break;case qr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Gm(e){let t="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case qi:t="ENVMAP_MODE_REFRACTION";break}return t}function Wm(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case Gc:t="ENVMAP_BLENDING_MULTIPLY";break;case eu:t="ENVMAP_BLENDING_MIX";break;case nu:t="ENVMAP_BLENDING_ADD";break}return t}function Xm(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let r=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,r),112)),texelHeight:i,maxMip:r}}function qm(e,t,r,i){let a=e.getContext(),n=r.defines,s=r.vertexShader,o=r.fragmentShader,l=Vm(r),h=Hm(r),c=Gm(r),u=Wm(r),d=Xm(r),p=Dm(r),g=Um(n),_=a.createProgram(),m,f,w=r.glslVersion?"#version "+r.glslVersion+`
`:"";r.isRawShaderMaterial?(m=["#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,g].filter(Ss).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,g].filter(Ss).join(`
`),f.length>0&&(f+=`
`)):(m=[Ec(r),"#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,g,r.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",r.batching?"#define USE_BATCHING":"",r.batchingColor?"#define USE_BATCHING_COLOR":"",r.instancing?"#define USE_INSTANCING":"",r.instancingColor?"#define USE_INSTANCING_COLOR":"",r.instancingMorph?"#define USE_INSTANCING_MORPH":"",r.useFog&&r.fog?"#define USE_FOG":"",r.useFog&&r.fogExp2?"#define FOG_EXP2":"",r.map?"#define USE_MAP":"",r.envMap?"#define USE_ENVMAP":"",r.envMap?"#define "+c:"",r.lightMap?"#define USE_LIGHTMAP":"",r.aoMap?"#define USE_AOMAP":"",r.bumpMap?"#define USE_BUMPMAP":"",r.normalMap?"#define USE_NORMALMAP":"",r.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",r.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",r.displacementMap?"#define USE_DISPLACEMENTMAP":"",r.emissiveMap?"#define USE_EMISSIVEMAP":"",r.anisotropy?"#define USE_ANISOTROPY":"",r.anisotropyMap?"#define USE_ANISOTROPYMAP":"",r.clearcoatMap?"#define USE_CLEARCOATMAP":"",r.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",r.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",r.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",r.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",r.specularMap?"#define USE_SPECULARMAP":"",r.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",r.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",r.roughnessMap?"#define USE_ROUGHNESSMAP":"",r.metalnessMap?"#define USE_METALNESSMAP":"",r.alphaMap?"#define USE_ALPHAMAP":"",r.alphaHash?"#define USE_ALPHAHASH":"",r.transmission?"#define USE_TRANSMISSION":"",r.transmissionMap?"#define USE_TRANSMISSIONMAP":"",r.thicknessMap?"#define USE_THICKNESSMAP":"",r.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",r.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",r.mapUv?"#define MAP_UV "+r.mapUv:"",r.alphaMapUv?"#define ALPHAMAP_UV "+r.alphaMapUv:"",r.lightMapUv?"#define LIGHTMAP_UV "+r.lightMapUv:"",r.aoMapUv?"#define AOMAP_UV "+r.aoMapUv:"",r.emissiveMapUv?"#define EMISSIVEMAP_UV "+r.emissiveMapUv:"",r.bumpMapUv?"#define BUMPMAP_UV "+r.bumpMapUv:"",r.normalMapUv?"#define NORMALMAP_UV "+r.normalMapUv:"",r.displacementMapUv?"#define DISPLACEMENTMAP_UV "+r.displacementMapUv:"",r.metalnessMapUv?"#define METALNESSMAP_UV "+r.metalnessMapUv:"",r.roughnessMapUv?"#define ROUGHNESSMAP_UV "+r.roughnessMapUv:"",r.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+r.anisotropyMapUv:"",r.clearcoatMapUv?"#define CLEARCOATMAP_UV "+r.clearcoatMapUv:"",r.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+r.clearcoatNormalMapUv:"",r.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+r.clearcoatRoughnessMapUv:"",r.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+r.iridescenceMapUv:"",r.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+r.iridescenceThicknessMapUv:"",r.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+r.sheenColorMapUv:"",r.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+r.sheenRoughnessMapUv:"",r.specularMapUv?"#define SPECULARMAP_UV "+r.specularMapUv:"",r.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+r.specularColorMapUv:"",r.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+r.specularIntensityMapUv:"",r.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+r.transmissionMapUv:"",r.thicknessMapUv?"#define THICKNESSMAP_UV "+r.thicknessMapUv:"",r.vertexTangents&&r.flatShading===!1?"#define USE_TANGENT":"",r.vertexColors?"#define USE_COLOR":"",r.vertexAlphas?"#define USE_COLOR_ALPHA":"",r.vertexUv1s?"#define USE_UV1":"",r.vertexUv2s?"#define USE_UV2":"",r.vertexUv3s?"#define USE_UV3":"",r.pointsUvs?"#define USE_POINTS_UV":"",r.flatShading?"#define FLAT_SHADED":"",r.skinning?"#define USE_SKINNING":"",r.morphTargets?"#define USE_MORPHTARGETS":"",r.morphNormals&&r.flatShading===!1?"#define USE_MORPHNORMALS":"",r.morphColors?"#define USE_MORPHCOLORS":"",r.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+r.morphTextureStride:"",r.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+r.morphTargetsCount:"",r.doubleSided?"#define DOUBLE_SIDED":"",r.flipSided?"#define FLIP_SIDED":"",r.shadowMapEnabled?"#define USE_SHADOWMAP":"",r.shadowMapEnabled?"#define "+l:"",r.sizeAttenuation?"#define USE_SIZEATTENUATION":"",r.numLightProbes>0?"#define USE_LIGHT_PROBES":"",r.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",r.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ss).join(`
`),f=[Ec(r),"#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,g,r.useFog&&r.fog?"#define USE_FOG":"",r.useFog&&r.fogExp2?"#define FOG_EXP2":"",r.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",r.map?"#define USE_MAP":"",r.matcap?"#define USE_MATCAP":"",r.envMap?"#define USE_ENVMAP":"",r.envMap?"#define "+h:"",r.envMap?"#define "+c:"",r.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",r.lightMap?"#define USE_LIGHTMAP":"",r.aoMap?"#define USE_AOMAP":"",r.bumpMap?"#define USE_BUMPMAP":"",r.normalMap?"#define USE_NORMALMAP":"",r.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",r.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",r.emissiveMap?"#define USE_EMISSIVEMAP":"",r.anisotropy?"#define USE_ANISOTROPY":"",r.anisotropyMap?"#define USE_ANISOTROPYMAP":"",r.clearcoat?"#define USE_CLEARCOAT":"",r.clearcoatMap?"#define USE_CLEARCOATMAP":"",r.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",r.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",r.dispersion?"#define USE_DISPERSION":"",r.iridescence?"#define USE_IRIDESCENCE":"",r.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",r.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",r.specularMap?"#define USE_SPECULARMAP":"",r.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",r.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",r.roughnessMap?"#define USE_ROUGHNESSMAP":"",r.metalnessMap?"#define USE_METALNESSMAP":"",r.alphaMap?"#define USE_ALPHAMAP":"",r.alphaTest?"#define USE_ALPHATEST":"",r.alphaHash?"#define USE_ALPHAHASH":"",r.sheen?"#define USE_SHEEN":"",r.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",r.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",r.transmission?"#define USE_TRANSMISSION":"",r.transmissionMap?"#define USE_TRANSMISSIONMAP":"",r.thicknessMap?"#define USE_THICKNESSMAP":"",r.vertexTangents&&r.flatShading===!1?"#define USE_TANGENT":"",r.vertexColors||r.instancingColor||r.batchingColor?"#define USE_COLOR":"",r.vertexAlphas?"#define USE_COLOR_ALPHA":"",r.vertexUv1s?"#define USE_UV1":"",r.vertexUv2s?"#define USE_UV2":"",r.vertexUv3s?"#define USE_UV3":"",r.pointsUvs?"#define USE_POINTS_UV":"",r.gradientMap?"#define USE_GRADIENTMAP":"",r.flatShading?"#define FLAT_SHADED":"",r.doubleSided?"#define DOUBLE_SIDED":"",r.flipSided?"#define FLIP_SIDED":"",r.shadowMapEnabled?"#define USE_SHADOWMAP":"",r.shadowMapEnabled?"#define "+l:"",r.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",r.numLightProbes>0?"#define USE_LIGHT_PROBES":"",r.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",r.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",r.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",r.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",r.toneMapping!==Wn?"#define TONE_MAPPING":"",r.toneMapping!==Wn?Qt.tonemapping_pars_fragment:"",r.toneMapping!==Wn?Pm("toneMapping",r.toneMapping):"",r.dithering?"#define DITHERING":"",r.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,Im("linearToOutputTexel",r.outputColorSpace),Lm(),r.useDepthPacking?"#define DEPTH_PACKING "+r.depthPacking:"",`
`].filter(Ss).join(`
`)),s=Uo(s),s=bc(s,r),s=wc(s,r),o=Uo(o),o=bc(o,r),o=wc(o,r),s=Tc(s),o=Tc(o),r.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",r.glslVersion===kl?"":"layout(location = 0) out highp vec4 pc_fragColor;",r.glslVersion===kl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let v=w+m+s,M=w+f+o,F=yc(a,a.VERTEX_SHADER,v),A=yc(a,a.FRAGMENT_SHADER,M);a.attachShader(_,F),a.attachShader(_,A),r.index0AttributeName!==void 0?a.bindAttribLocation(_,0,r.index0AttributeName):r.morphTargets===!0&&a.bindAttribLocation(_,0,"position"),a.linkProgram(_);function R(P){if(e.debug.checkShaderErrors){let O=a.getProgramInfoLog(_).trim(),D=a.getShaderInfoLog(F).trim(),V=a.getShaderInfoLog(A).trim(),J=!0,K=!0;if(a.getProgramParameter(_,a.LINK_STATUS)===!1)if(J=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,_,F,A);else{let oe=Sc(a,F,"vertex"),X=Sc(a,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(_,a.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+O+`
`+oe+`
`+X)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(D===""||V==="")&&(K=!1);K&&(P.diagnostics={runnable:J,programLog:O,vertexShader:{log:D,prefix:m},fragmentShader:{log:V,prefix:f}})}a.deleteShader(F),a.deleteShader(A),z=new Gi(a,_),y=Nm(a,_)}let z;this.getUniforms=function(){return z===void 0&&R(this),z};let y;this.getAttributes=function(){return y===void 0&&R(this),y};let S=r.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=a.getProgramParameter(_,Em)),S},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(_),this.program=void 0},this.type=r.shaderType,this.name=r.shaderName,this.id=Am++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=F,this.fragmentShader=A,this}function Zm(e,t,r,i,a,n,s){let o=new Cs,l=new No,h=new Set,c=[],u=a.logarithmicDepthBuffer,d=a.vertexTextures,p=a.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return h.add(y),y===0?"uv":`uv${y}`}function m(y,S,P,O,D){let V=O.fog,J=D.geometry,K=y.isMeshStandardMaterial?O.environment:null,oe=(y.isMeshStandardMaterial?r:t).get(y.envMap||K),X=oe&&oe.mapping===qr?oe.image.height:null,Ve=g[y.type];y.precision!==null&&(p=a.getMaxPrecision(y.precision),p!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",p,"instead."));let it=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,pt=it!==void 0?it.length:0,at=0;J.morphAttributes.position!==void 0&&(at=1),J.morphAttributes.normal!==void 0&&(at=2),J.morphAttributes.color!==void 0&&(at=3);let q,ye,Ye,ft;if(Ve){let Dt=un[Ve];q=Dt.vertexShader,ye=Dt.fragmentShader}else q=y.vertexShader,ye=y.fragmentShader,l.update(y),Ye=l.getVertexShaderID(y),ft=l.getFragmentShaderID(y);let et=e.getRenderTarget(),mt=e.state.buffers.depth.getReversed(),dt=D.isInstancedMesh===!0,Rt=D.isBatchedMesh===!0,ke=!!y.map,ht=!!y.matcap,C=!!oe,se=!!y.aoMap,rt=!!y.lightMap,_t=!!y.bumpMap,st=!!y.normalMap,Ot=!!y.displacementMap,vt=!!y.emissiveMap,xt=!!y.metalnessMap,L=!!y.roughnessMap,x=y.anisotropy>0,H=y.clearcoat>0,ce=y.dispersion>0,He=y.iridescence>0,_e=y.sheen>0,gt=y.transmission>0,ct=x&&!!y.anisotropyMap,Mt=H&&!!y.clearcoatMap,Ct=H&&!!y.clearcoatNormalMap,nt=H&&!!y.clearcoatRoughnessMap,yt=He&&!!y.iridescenceMap,ut=He&&!!y.iridescenceThicknessMap,Ft=_e&&!!y.sheenColorMap,Tt=_e&&!!y.sheenRoughnessMap,j=!!y.specularMap,Y=!!y.specularColorMap,je=!!y.specularIntensityMap,U=gt&&!!y.transmissionMap,pe=gt&&!!y.thicknessMap,Z=!!y.gradientMap,Q=!!y.alphaMap,lt=y.alphaTest>0,Ge=!!y.alphaHash,wt=!!y.extensions,At=Wn;y.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(At=e.toneMapping);let It={shaderID:Ve,shaderType:y.type,shaderName:y.name,vertexShader:q,fragmentShader:ye,defines:y.defines,customVertexShaderID:Ye,customFragmentShaderID:ft,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:p,batching:Rt,batchingColor:Rt&&D._colorsTexture!==null,instancing:dt,instancingColor:dt&&D.instanceColor!==null,instancingMorph:dt&&D.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:et===null?e.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:ns,alphaToCoverage:!!y.alphaToCoverage,map:ke,matcap:ht,envMap:C,envMapMode:C&&oe.mapping,envMapCubeUVHeight:X,aoMap:se,lightMap:rt,bumpMap:_t,normalMap:st,displacementMap:d&&Ot,emissiveMap:vt,normalMapObjectSpace:st&&y.normalMapType===uu,normalMapTangentSpace:st&&y.normalMapType===th,metalnessMap:xt,roughnessMap:L,anisotropy:x,anisotropyMap:ct,clearcoat:H,clearcoatMap:Mt,clearcoatNormalMap:Ct,clearcoatRoughnessMap:nt,dispersion:ce,iridescence:He,iridescenceMap:yt,iridescenceThicknessMap:ut,sheen:_e,sheenColorMap:Ft,sheenRoughnessMap:Tt,specularMap:j,specularColorMap:Y,specularIntensityMap:je,transmission:gt,transmissionMap:U,thicknessMap:pe,gradientMap:Z,opaque:y.transparent===!1&&y.blending===ki&&y.alphaToCoverage===!1,alphaMap:Q,alphaTest:lt,alphaHash:Ge,combine:y.combine,mapUv:ke&&_(y.map.channel),aoMapUv:se&&_(y.aoMap.channel),lightMapUv:rt&&_(y.lightMap.channel),bumpMapUv:_t&&_(y.bumpMap.channel),normalMapUv:st&&_(y.normalMap.channel),displacementMapUv:Ot&&_(y.displacementMap.channel),emissiveMapUv:vt&&_(y.emissiveMap.channel),metalnessMapUv:xt&&_(y.metalnessMap.channel),roughnessMapUv:L&&_(y.roughnessMap.channel),anisotropyMapUv:ct&&_(y.anisotropyMap.channel),clearcoatMapUv:Mt&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:Ct&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:yt&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ft&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:Tt&&_(y.sheenRoughnessMap.channel),specularMapUv:j&&_(y.specularMap.channel),specularColorMapUv:Y&&_(y.specularColorMap.channel),specularIntensityMapUv:je&&_(y.specularIntensityMap.channel),transmissionMapUv:U&&_(y.transmissionMap.channel),thicknessMapUv:pe&&_(y.thicknessMap.channel),alphaMapUv:Q&&_(y.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(st||x),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!J.attributes.uv&&(ke||Q),fog:!!V,useFog:y.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:mt,skinning:D.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:at,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:y.dithering,shadowMapEnabled:e.shadowMap.enabled&&P.length>0,shadowMapType:e.shadowMap.type,toneMapping:At,decodeVideoTexture:ke&&y.map.isVideoTexture===!0&&ie.getTransfer(y.map.colorSpace)===he,decodeVideoTextureEmissive:vt&&y.emissiveMap.isVideoTexture===!0&&ie.getTransfer(y.emissiveMap.colorSpace)===he,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Oe,flipSided:y.side===Le,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:wt&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(wt&&y.extensions.multiDraw===!0||Rt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return It.vertexUv1s=h.has(1),It.vertexUv2s=h.has(2),It.vertexUv3s=h.has(3),h.clear(),It}function f(y){let S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(let P in y.defines)S.push(P),S.push(y.defines[P]);return y.isRawShaderMaterial===!1&&(w(S,y),v(S,y),S.push(e.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function w(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapCubeUVHeight),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.morphAttributeCount),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function v(y,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),y.push(o.mask)}function M(y){let S=g[y.type],P;if(S){let O=un[S];P=Ou.clone(O.uniforms)}else P=y.uniforms;return P}function F(y,S){let P;for(let O=0,D=c.length;O<D;O++){let V=c[O];if(V.cacheKey===S){P=V,++P.usedTimes;break}}return P===void 0&&(P=new qm(e,S,y,n),c.push(P)),P}function A(y){if(--y.usedTimes===0){let S=c.indexOf(y);c[S]=c[c.length-1],c.pop(),y.destroy()}}function R(y){l.remove(y)}function z(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:M,acquireProgram:F,releaseProgram:A,releaseShaderCache:R,programs:c,dispose:z}}function $m(){let e=new WeakMap;function t(s){return e.has(s)}function r(s){let o=e.get(s);return o===void 0&&(o={},e.set(s,o)),o}function i(s){e.delete(s)}function a(s,o,l){e.get(s)[o]=l}function n(){e=new WeakMap}return{has:t,get:r,remove:i,update:a,dispose:n}}function Jm(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function Ac(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Cc(){let e=[],t=0,r=[],i=[],a=[];function n(){t=0,r.length=0,i.length=0,a.length=0}function s(u,d,p,g,_,m){let f=e[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},e[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=_,f.group=m),t++,f}function o(u,d,p,g,_,m){let f=s(u,d,p,g,_,m);p.transmission>0?i.push(f):p.transparent===!0?a.push(f):r.push(f)}function l(u,d,p,g,_,m){let f=s(u,d,p,g,_,m);p.transmission>0?i.unshift(f):p.transparent===!0?a.unshift(f):r.unshift(f)}function h(u,d){r.length>1&&r.sort(u||Jm),i.length>1&&i.sort(d||Ac),a.length>1&&a.sort(d||Ac)}function c(){for(let u=t,d=e.length;u<d;u++){let p=e[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:r,transmissive:i,transparent:a,init:n,push:o,unshift:l,finish:c,sort:h}}function Km(){let e=new WeakMap;function t(i,a){let n=e.get(i),s;return n===void 0?(s=new Cc,e.set(i,[s])):a>=n.length?(s=new Cc,n.push(s)):s=n[a],s}function r(){e=new WeakMap}return{get:t,dispose:r}}function Qm(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let r;switch(t.type){case"DirectionalLight":r={direction:new B,color:new te};break;case"SpotLight":r={position:new B,direction:new B,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":r={position:new B,color:new te,distance:0,decay:0};break;case"HemisphereLight":r={direction:new B,skyColor:new te,groundColor:new te};break;case"RectAreaLight":r={color:new te,position:new B,halfWidth:new B,halfHeight:new B};break}return e[t.id]=r,r}}}function jm(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let r;switch(t.type){case"DirectionalLight":r={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"SpotLight":r={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"PointLight":r={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=r,r}}}function eg(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function ng(e){let t=new Qm,r=jm(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new B);let a=new B,n=new re,s=new re;function o(h){let c=0,u=0,d=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let p=0,g=0,_=0,m=0,f=0,w=0,v=0,M=0,F=0,A=0,R=0;h.sort(eg);for(let y=0,S=h.length;y<S;y++){let P=h[y],O=P.color,D=P.intensity,V=P.distance,J=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)c+=O.r*D,u+=O.g*D,d+=O.b*D;else if(P.isLightProbe){for(let K=0;K<9;K++)i.probe[K].addScaledVector(P.sh.coefficients[K],D);R++}else if(P.isDirectionalLight){let K=t.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let oe=P.shadow,X=r.get(P);X.shadowIntensity=oe.intensity,X.shadowBias=oe.bias,X.shadowNormalBias=oe.normalBias,X.shadowRadius=oe.radius,X.shadowMapSize=oe.mapSize,i.directionalShadow[p]=X,i.directionalShadowMap[p]=J,i.directionalShadowMatrix[p]=P.shadow.matrix,w++}i.directional[p]=K,p++}else if(P.isSpotLight){let K=t.get(P);K.position.setFromMatrixPosition(P.matrixWorld),K.color.copy(O).multiplyScalar(D),K.distance=V,K.coneCos=Math.cos(P.angle),K.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),K.decay=P.decay,i.spot[_]=K;let oe=P.shadow;if(P.map&&(i.spotLightMap[F]=P.map,F++,oe.updateMatrices(P),P.castShadow&&A++),i.spotLightMatrix[_]=oe.matrix,P.castShadow){let X=r.get(P);X.shadowIntensity=oe.intensity,X.shadowBias=oe.bias,X.shadowNormalBias=oe.normalBias,X.shadowRadius=oe.radius,X.shadowMapSize=oe.mapSize,i.spotShadow[_]=X,i.spotShadowMap[_]=J,M++}_++}else if(P.isRectAreaLight){let K=t.get(P);K.color.copy(O).multiplyScalar(D),K.halfWidth.set(P.width*.5,0,0),K.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=K,m++}else if(P.isPointLight){let K=t.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),K.distance=P.distance,K.decay=P.decay,P.castShadow){let oe=P.shadow,X=r.get(P);X.shadowIntensity=oe.intensity,X.shadowBias=oe.bias,X.shadowNormalBias=oe.normalBias,X.shadowRadius=oe.radius,X.shadowMapSize=oe.mapSize,X.shadowCameraNear=oe.camera.near,X.shadowCameraFar=oe.camera.far,i.pointShadow[g]=X,i.pointShadowMap[g]=J,i.pointShadowMatrix[g]=P.shadow.matrix,v++}i.point[g]=K,g++}else if(P.isHemisphereLight){let K=t.get(P);K.skyColor.copy(P.color).multiplyScalar(D),K.groundColor.copy(P.groundColor).multiplyScalar(D),i.hemi[f]=K,f++}}m>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Lt.LTC_FLOAT_1,i.rectAreaLTC2=Lt.LTC_FLOAT_2):(i.rectAreaLTC1=Lt.LTC_HALF_1,i.rectAreaLTC2=Lt.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=u,i.ambient[2]=d;let z=i.hash;(z.directionalLength!==p||z.pointLength!==g||z.spotLength!==_||z.rectAreaLength!==m||z.hemiLength!==f||z.numDirectionalShadows!==w||z.numPointShadows!==v||z.numSpotShadows!==M||z.numSpotMaps!==F||z.numLightProbes!==R)&&(i.directional.length=p,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=M+F-A,i.spotLightMap.length=F,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=R,z.directionalLength=p,z.pointLength=g,z.spotLength=_,z.rectAreaLength=m,z.hemiLength=f,z.numDirectionalShadows=w,z.numPointShadows=v,z.numSpotShadows=M,z.numSpotMaps=F,z.numLightProbes=R,i.version=tg++)}function l(h,c){let u=0,d=0,p=0,g=0,_=0,m=c.matrixWorldInverse;for(let f=0,w=h.length;f<w;f++){let v=h[f];if(v.isDirectionalLight){let M=i.directional[u];M.direction.setFromMatrixPosition(v.matrixWorld),a.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(a),M.direction.transformDirection(m),u++}else if(v.isSpotLight){let M=i.spot[p];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(v.matrixWorld),a.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(a),M.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let M=i.rectArea[g];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),s.identity(),n.copy(v.matrixWorld),n.premultiply(m),s.extractRotation(n),M.halfWidth.set(v.width*.5,0,0),M.halfHeight.set(0,v.height*.5,0),M.halfWidth.applyMatrix4(s),M.halfHeight.applyMatrix4(s),g++}else if(v.isPointLight){let M=i.point[d];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let M=i.hemi[_];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:i}}function Rc(e){let t=new ng(e),r=[],i=[];function a(c){h.camera=c,r.length=0,i.length=0}function n(c){r.push(c)}function s(c){i.push(c)}function o(){t.setup(r)}function l(c){t.setupView(r,c)}let h={lightsArray:r,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:a,state:h,setupLights:o,setupLightsView:l,pushLight:n,pushShadow:s}}function ig(e){let t=new WeakMap;function r(a,n=0){let s=t.get(a),o;return s===void 0?(o=new Rc(e),t.set(a,[o])):n>=s.length?(o=new Rc(e),s.push(o)):o=s[n],o}function i(){t=new WeakMap}return{get:r,dispose:i}}function ag(e,t,r){let i=new Rs,a=new St,n=new St,s=new ue,o=new Is({depthPacking:gl}),l=new Oo,h={},c=r.maxTextureSize,u={[Xn]:Le,[Le]:Xn,[Oe]:Oe},d=new mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new St},radius:{value:4}},vertexShader:sg,fragmentShader:rg}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new Ae;g.setAttribute("position",new ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ee(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hc;let f=this.type;this.render=function(A,R,z){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let y=e.getRenderTarget(),S=e.getActiveCubeFace(),P=e.getActiveMipmapLevel(),O=e.state;O.setBlending(Gn),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let D=f!==wn&&this.type===wn,V=f===wn&&this.type!==wn;for(let J=0,K=A.length;J<K;J++){let oe=A[J],X=oe.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",oe,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;a.copy(X.mapSize);let Ve=X.getFrameExtents();if(a.multiply(Ve),n.copy(X.mapSize),(a.x>c||a.y>c)&&(a.x>c&&(n.x=Math.floor(c/Ve.x),a.x=n.x*Ve.x,X.mapSize.x=n.x),a.y>c&&(n.y=Math.floor(c/Ve.y),a.y=n.y*Ve.y,X.mapSize.y=n.y)),X.map===null||D===!0||V===!0){let pt=this.type!==wn?{minFilter:qe,magFilter:qe}:{};X.map!==null&&X.map.dispose(),X.map=new Cn(a.x,a.y,pt),X.map.texture.name=oe.name+".shadowMap",X.camera.updateProjectionMatrix()}e.setRenderTarget(X.map),e.clear();let it=X.getViewportCount();for(let pt=0;pt<it;pt++){let at=X.getViewport(pt);s.set(n.x*at.x,n.y*at.y,n.x*at.z,n.y*at.w),O.viewport(s),X.updateMatrices(oe,pt),i=X.getFrustum(),M(R,z,X.camera,oe,this.type)}X.isPointLightShadow!==!0&&this.type===wn&&w(X,z),X.needsUpdate=!1}f=this.type,m.needsUpdate=!1,e.setRenderTarget(y,S,P)};function w(A,R){let z=t.update(_);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Cn(a.x,a.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,e.setRenderTarget(A.mapPass),e.clear(),e.renderBufferDirect(R,null,z,d,_,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,e.setRenderTarget(A.map),e.clear(),e.renderBufferDirect(R,null,z,p,_,null)}function v(A,R,z,y){let S=null,P=z.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)S=P;else if(S=z.isPointLight===!0?l:o,e.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let O=S.uuid,D=R.uuid,V=h[O];V===void 0&&(V={},h[O]=V);let J=V[D];J===void 0&&(J=S.clone(),V[D]=J,R.addEventListener("dispose",F)),S=J}if(S.visible=R.visible,S.wireframe=R.wireframe,y===wn?S.side=R.shadowSide!==null?R.shadowSide:R.side:S.side=R.shadowSide!==null?R.shadowSide:u[R.side],S.alphaMap=R.alphaMap,S.alphaTest=R.alphaTest,S.map=R.map,S.clipShadows=R.clipShadows,S.clippingPlanes=R.clippingPlanes,S.clipIntersection=R.clipIntersection,S.displacementMap=R.displacementMap,S.displacementScale=R.displacementScale,S.displacementBias=R.displacementBias,S.wireframeLinewidth=R.wireframeLinewidth,S.linewidth=R.linewidth,z.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let O=e.properties.get(S);O.light=z}return S}function M(A,R,z,y,S){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===wn)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,A.matrixWorld);let O=t.update(A),D=A.material;if(Array.isArray(D)){let V=O.groups;for(let J=0,K=V.length;J<K;J++){let oe=V[J],X=D[oe.materialIndex];if(X&&X.visible){let Ve=v(A,X,y,S);A.onBeforeShadow(e,A,R,z,O,Ve,oe),e.renderBufferDirect(z,null,O,Ve,A,oe),A.onAfterShadow(e,A,R,z,O,Ve,oe)}}}else if(D.visible){let V=v(A,D,y,S);A.onBeforeShadow(e,A,R,z,O,V,null),e.renderBufferDirect(z,null,O,V,A,null),A.onAfterShadow(e,A,R,z,O,V,null)}}let P=A.children;for(let O=0,D=P.length;O<D;O++)M(P[O],R,z,y,S)}function F(A){A.target.removeEventListener("dispose",F);for(let R in h){let z=h[R],y=A.target.uuid;y in z&&(z[y].dispose(),delete z[y])}}}function lg(e,t){function r(){let U=!1,pe=new ue,Z=null,Q=new ue(0,0,0,0);return{setMask:function(lt){Z!==lt&&!U&&(e.colorMask(lt,lt,lt,lt),Z=lt)},setLocked:function(lt){U=lt},setClear:function(lt,Ge,wt,At,It){It===!0&&(lt*=At,Ge*=At,wt*=At),pe.set(lt,Ge,wt,At),Q.equals(pe)===!1&&(e.clearColor(lt,Ge,wt,At),Q.copy(pe))},reset:function(){U=!1,Z=null,Q.set(-1,0,0,0)}}}function i(){let U=!1,pe=!1,Z=null,Q=null,lt=null;return{setReversed:function(Ge){if(pe!==Ge){let wt=t.get("EXT_clip_control");pe?wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.ZERO_TO_ONE_EXT):wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.NEGATIVE_ONE_TO_ONE_EXT);let At=lt;lt=null,this.setClear(At)}pe=Ge},getReversed:function(){return pe},setTest:function(Ge){Ge?et(e.DEPTH_TEST):mt(e.DEPTH_TEST)},setMask:function(Ge){Z!==Ge&&!U&&(e.depthMask(Ge),Z=Ge)},setFunc:function(Ge){if(pe&&(Ge=og[Ge]),Q!==Ge){switch(Ge){case ka:e.depthFunc(e.NEVER);break;case Va:e.depthFunc(e.ALWAYS);break;case Ha:e.depthFunc(e.LESS);break;case Wi:e.depthFunc(e.LEQUAL);break;case Ga:e.depthFunc(e.EQUAL);break;case Wa:e.depthFunc(e.GEQUAL);break;case Xa:e.depthFunc(e.GREATER);break;case qa:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}Q=Ge}},setLocked:function(Ge){U=Ge},setClear:function(Ge){lt!==Ge&&(pe&&(Ge=1-Ge),e.clearDepth(Ge),lt=Ge)},reset:function(){U=!1,Z=null,Q=null,lt=null,pe=!1}}}function a(){let U=!1,pe=null,Z=null,Q=null,lt=null,Ge=null,wt=null,At=null,It=null;return{setTest:function(Dt){U||(Dt?et(e.STENCIL_TEST):mt(e.STENCIL_TEST))},setMask:function(Dt){pe!==Dt&&!U&&(e.stencilMask(Dt),pe=Dt)},setFunc:function(Dt,bt,kt){(Z!==Dt||Q!==bt||lt!==kt)&&(e.stencilFunc(Dt,bt,kt),Z=Dt,Q=bt,lt=kt)},setOp:function(Dt,bt,kt){(Ge!==Dt||wt!==bt||At!==kt)&&(e.stencilOp(Dt,bt,kt),Ge=Dt,wt=bt,At=kt)},setLocked:function(Dt){U=Dt},setClear:function(Dt){It!==Dt&&(e.clearStencil(Dt),It=Dt)},reset:function(){U=!1,pe=null,Z=null,Q=null,lt=null,Ge=null,wt=null,At=null,It=null}}}let n=new r,s=new i,o=new a,l=new WeakMap,h=new WeakMap,c={},u={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,w=null,v=null,M=null,F=null,A=null,R=new te(0,0,0),z=0,y=!1,S=null,P=null,O=null,D=null,V=null,J=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,oe=0,X=e.getParameter(e.VERSION);X.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec(X)[1]),K=oe>=1):X.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),K=oe>=2);let Ve=null,it={},pt=e.getParameter(e.SCISSOR_BOX),at=e.getParameter(e.VIEWPORT),q=new ue().fromArray(pt),ye=new ue().fromArray(at);function Ye(U,pe,Z,Q){let lt=new Uint8Array(4),Ge=e.createTexture();e.bindTexture(U,Ge),e.texParameteri(U,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(U,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let wt=0;wt<Z;wt++)U===e.TEXTURE_3D||U===e.TEXTURE_2D_ARRAY?e.texImage3D(pe,0,e.RGBA,1,1,Q,0,e.RGBA,e.UNSIGNED_BYTE,lt):e.texImage2D(pe+wt,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,lt);return Ge}let ft={};ft[e.TEXTURE_2D]=Ye(e.TEXTURE_2D,e.TEXTURE_2D,1),ft[e.TEXTURE_CUBE_MAP]=Ye(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ft[e.TEXTURE_2D_ARRAY]=Ye(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ft[e.TEXTURE_3D]=Ye(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),s.setClear(1),o.setClear(0),et(e.DEPTH_TEST),s.setFunc(Wi),_t(!1),st(Pl),et(e.CULL_FACE),se(Gn);function et(U){c[U]!==!0&&(e.enable(U),c[U]=!0)}function mt(U){c[U]!==!1&&(e.disable(U),c[U]=!1)}function dt(U,pe){return u[U]!==pe?(e.bindFramebuffer(U,pe),u[U]=pe,U===e.DRAW_FRAMEBUFFER&&(u[e.FRAMEBUFFER]=pe),U===e.FRAMEBUFFER&&(u[e.DRAW_FRAMEBUFFER]=pe),!0):!1}function Rt(U,pe){let Z=p,Q=!1;if(U){Z=d.get(pe),Z===void 0&&(Z=[],d.set(pe,Z));let lt=U.textures;if(Z.length!==lt.length||Z[0]!==e.COLOR_ATTACHMENT0){for(let Ge=0,wt=lt.length;Ge<wt;Ge++)Z[Ge]=e.COLOR_ATTACHMENT0+Ge;Z.length=lt.length,Q=!0}}else Z[0]!==e.BACK&&(Z[0]=e.BACK,Q=!0);Q&&e.drawBuffers(Z)}function ke(U){return g!==U?(e.useProgram(U),g=U,!0):!1}let ht={[ri]:e.FUNC_ADD,[Bh]:e.FUNC_SUBTRACT,[zh]:e.FUNC_REVERSE_SUBTRACT};ht[kh]=e.MIN,ht[Vh]=e.MAX;let C={[Hh]:e.ZERO,[Gh]:e.ONE,[Wh]:e.SRC_COLOR,[Ba]:e.SRC_ALPHA,[Jh]:e.SRC_ALPHA_SATURATE,[Zh]:e.DST_COLOR,[qh]:e.DST_ALPHA,[Xh]:e.ONE_MINUS_SRC_COLOR,[za]:e.ONE_MINUS_SRC_ALPHA,[$h]:e.ONE_MINUS_DST_COLOR,[Yh]:e.ONE_MINUS_DST_ALPHA,[Kh]:e.CONSTANT_COLOR,[Qh]:e.ONE_MINUS_CONSTANT_COLOR,[jh]:e.CONSTANT_ALPHA,[tu]:e.ONE_MINUS_CONSTANT_ALPHA};function se(U,pe,Z,Q,lt,Ge,wt,At,It,Dt){if(U===Gn){_===!0&&(mt(e.BLEND),_=!1);return}if(_===!1&&(et(e.BLEND),_=!0),U!==Oh){if(U!==m||Dt!==y){if((f!==ri||M!==ri)&&(e.blendEquation(e.FUNC_ADD),f=ri,M=ri),Dt)switch(U){case ki:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ll:e.blendFunc(e.ONE,e.ONE);break;case Dl:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Ul:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case ki:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ll:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case Dl:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Ul:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}w=null,v=null,F=null,A=null,R.set(0,0,0),z=0,m=U,y=Dt}return}lt=lt||pe,Ge=Ge||Z,wt=wt||Q,(pe!==f||lt!==M)&&(e.blendEquationSeparate(ht[pe],ht[lt]),f=pe,M=lt),(Z!==w||Q!==v||Ge!==F||wt!==A)&&(e.blendFuncSeparate(C[Z],C[Q],C[Ge],C[wt]),w=Z,v=Q,F=Ge,A=wt),(At.equals(R)===!1||It!==z)&&(e.blendColor(At.r,At.g,At.b,It),R.copy(At),z=It),m=U,y=!1}function rt(U,pe){U.side===Oe?mt(e.CULL_FACE):et(e.CULL_FACE);let Z=U.side===Le;pe&&(Z=!Z),_t(Z),U.blending===ki&&U.transparent===!1?se(Gn):se(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),s.setFunc(U.depthFunc),s.setTest(U.depthTest),s.setMask(U.depthWrite),n.setMask(U.colorWrite);let Q=U.stencilWrite;o.setTest(Q),Q&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),vt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?et(e.SAMPLE_ALPHA_TO_COVERAGE):mt(e.SAMPLE_ALPHA_TO_COVERAGE)}function _t(U){S!==U&&(U?e.frontFace(e.CW):e.frontFace(e.CCW),S=U)}function st(U){U!==Nh?(et(e.CULL_FACE),U!==P&&(U===Pl?e.cullFace(e.BACK):U===Fh?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):mt(e.CULL_FACE),P=U}function Ot(U){U!==O&&(K&&e.lineWidth(U),O=U)}function vt(U,pe,Z){U?(et(e.POLYGON_OFFSET_FILL),(D!==pe||V!==Z)&&(e.polygonOffset(pe,Z),D=pe,V=Z)):mt(e.POLYGON_OFFSET_FILL)}function xt(U){U?et(e.SCISSOR_TEST):mt(e.SCISSOR_TEST)}function L(U){U===void 0&&(U=e.TEXTURE0+J-1),Ve!==U&&(e.activeTexture(U),Ve=U)}function x(U,pe,Z){Z===void 0&&(Ve===null?Z=e.TEXTURE0+J-1:Z=Ve);let Q=it[Z];Q===void 0&&(Q={type:void 0,texture:void 0},it[Z]=Q),(Q.type!==U||Q.texture!==pe)&&(Ve!==Z&&(e.activeTexture(Z),Ve=Z),e.bindTexture(U,pe||ft[U]),Q.type=U,Q.texture=pe)}function H(){let U=it[Ve];U!==void 0&&U.type!==void 0&&(e.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function ce(){try{e.compressedTexImage2D.apply(e,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function He(){try{e.compressedTexImage3D.apply(e,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function _e(){try{e.texSubImage2D.apply(e,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function gt(){try{e.texSubImage3D.apply(e,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ct(){try{e.compressedTexSubImage2D.apply(e,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Mt(){try{e.compressedTexSubImage3D.apply(e,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ct(){try{e.texStorage2D.apply(e,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function nt(){try{e.texStorage3D.apply(e,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function yt(){try{e.texImage2D.apply(e,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ut(){try{e.texImage3D.apply(e,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ft(U){q.equals(U)===!1&&(e.scissor(U.x,U.y,U.z,U.w),q.copy(U))}function Tt(U){ye.equals(U)===!1&&(e.viewport(U.x,U.y,U.z,U.w),ye.copy(U))}function j(U,pe){let Z=h.get(pe);Z===void 0&&(Z=new WeakMap,h.set(pe,Z));let Q=Z.get(U);Q===void 0&&(Q=e.getUniformBlockIndex(pe,U.name),Z.set(U,Q))}function Y(U,pe){let Z=h.get(pe).get(U);l.get(pe)!==Z&&(e.uniformBlockBinding(pe,Z,U.__bindingPointIndex),l.set(pe,Z))}function je(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),c={},Ve=null,it={},u={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,w=null,v=null,M=null,F=null,A=null,R=new te(0,0,0),z=0,y=!1,S=null,P=null,O=null,D=null,V=null,q.set(0,0,e.canvas.width,e.canvas.height),ye.set(0,0,e.canvas.width,e.canvas.height),n.reset(),s.reset(),o.reset()}return{buffers:{color:n,depth:s,stencil:o},enable:et,disable:mt,bindFramebuffer:dt,drawBuffers:Rt,useProgram:ke,setBlending:se,setMaterial:rt,setFlipSided:_t,setCullFace:st,setLineWidth:Ot,setPolygonOffset:vt,setScissorTest:xt,activeTexture:L,bindTexture:x,unbindTexture:H,compressedTexImage2D:ce,compressedTexImage3D:He,texImage2D:yt,texImage3D:ut,updateUBOMapping:j,uniformBlockBinding:Y,texStorage2D:Ct,texStorage3D:nt,texSubImage2D:_e,texSubImage3D:gt,compressedTexSubImage2D:ct,compressedTexSubImage3D:Mt,scissor:Ft,viewport:Tt,reset:je}}function Ic(e,t,r,i){let a=cg(i);switch(r){case Zc:return e*t;case Jc:return e*t;case Kc:return e*t*2;case dl:return e*t/a.components*a.byteLength;case fl:return e*t/a.components*a.byteLength;case Qc:return e*t*2/a.components*a.byteLength;case pl:return e*t*2/a.components*a.byteLength;case $c:return e*t*3/a.components*a.byteLength;case rn:return e*t*4/a.components*a.byteLength;case ml:return e*t*4/a.components*a.byteLength;case hr:case ur:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case dr:case fr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ka:case ja:return Math.max(e,16)*Math.max(t,8)/4;case Ja:case Qa:return Math.max(e,8)*Math.max(t,8)/2;case to:case eo:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case no:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case io:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case so:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ro:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ao:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case oo:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case lo:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case co:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ho:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case uo:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case fo:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case po:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case mo:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case xo:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case _o:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case pr:case vo:case yo:return Math.ceil(e/4)*Math.ceil(t/4)*16;case jc:case Mo:return Math.ceil(e/4)*Math.ceil(t/4)*8;case So:case bo:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${r} format.`)}function cg(e){switch(e){case An:case Xc:return{byteLength:1,components:1};case As:case qc:case Fs:return{byteLength:2,components:1};case hl:case ul:return{byteLength:2,components:4};case ui:case cl:case fn:return{byteLength:4,components:1};case Yc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${e}.`)}function hg(e,t,r,i,a,n,s){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new St,c=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,x){return p?new OffscreenCanvas(L,x):xr("canvas")}function _(L,x,H){let ce=1,He=xt(L);if((He.width>H||He.height>H)&&(ce=H/Math.max(He.width,He.height)),ce<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let _e=Math.floor(ce*He.width),gt=Math.floor(ce*He.height);u===void 0&&(u=g(_e,gt));let ct=x?g(_e,gt):u;return ct.width=_e,ct.height=gt,ct.getContext("2d").drawImage(L,0,0,_e,gt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+He.width+"x"+He.height+") to ("+_e+"x"+gt+")."),ct}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+He.width+"x"+He.height+")."),L;return L}function m(L){return L.generateMipmaps}function f(L){e.generateMipmap(L)}function w(L){return L.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?e.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function v(L,x,H,ce,He=!1){if(L!==null){if(e[L]!==void 0)return e[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let _e=x;if(x===e.RED&&(H===e.FLOAT&&(_e=e.R32F),H===e.HALF_FLOAT&&(_e=e.R16F),H===e.UNSIGNED_BYTE&&(_e=e.R8)),x===e.RED_INTEGER&&(H===e.UNSIGNED_BYTE&&(_e=e.R8UI),H===e.UNSIGNED_SHORT&&(_e=e.R16UI),H===e.UNSIGNED_INT&&(_e=e.R32UI),H===e.BYTE&&(_e=e.R8I),H===e.SHORT&&(_e=e.R16I),H===e.INT&&(_e=e.R32I)),x===e.RG&&(H===e.FLOAT&&(_e=e.RG32F),H===e.HALF_FLOAT&&(_e=e.RG16F),H===e.UNSIGNED_BYTE&&(_e=e.RG8)),x===e.RG_INTEGER&&(H===e.UNSIGNED_BYTE&&(_e=e.RG8UI),H===e.UNSIGNED_SHORT&&(_e=e.RG16UI),H===e.UNSIGNED_INT&&(_e=e.RG32UI),H===e.BYTE&&(_e=e.RG8I),H===e.SHORT&&(_e=e.RG16I),H===e.INT&&(_e=e.RG32I)),x===e.RGB_INTEGER&&(H===e.UNSIGNED_BYTE&&(_e=e.RGB8UI),H===e.UNSIGNED_SHORT&&(_e=e.RGB16UI),H===e.UNSIGNED_INT&&(_e=e.RGB32UI),H===e.BYTE&&(_e=e.RGB8I),H===e.SHORT&&(_e=e.RGB16I),H===e.INT&&(_e=e.RGB32I)),x===e.RGBA_INTEGER&&(H===e.UNSIGNED_BYTE&&(_e=e.RGBA8UI),H===e.UNSIGNED_SHORT&&(_e=e.RGBA16UI),H===e.UNSIGNED_INT&&(_e=e.RGBA32UI),H===e.BYTE&&(_e=e.RGBA8I),H===e.SHORT&&(_e=e.RGBA16I),H===e.INT&&(_e=e.RGBA32I)),x===e.RGB&&H===e.UNSIGNED_INT_5_9_9_9_REV&&(_e=e.RGB9_E5),x===e.RGBA){let gt=He?Yr:ie.getTransfer(ce);H===e.FLOAT&&(_e=e.RGBA32F),H===e.HALF_FLOAT&&(_e=e.RGBA16F),H===e.UNSIGNED_BYTE&&(_e=gt===he?e.SRGB8_ALPHA8:e.RGBA8),H===e.UNSIGNED_SHORT_4_4_4_4&&(_e=e.RGBA4),H===e.UNSIGNED_SHORT_5_5_5_1&&(_e=e.RGB5_A1)}return(_e===e.R16F||_e===e.R32F||_e===e.RG16F||_e===e.RG32F||_e===e.RGBA16F||_e===e.RGBA32F)&&t.get("EXT_color_buffer_float"),_e}function M(L,x){let H;return L?x===null||x===ui||x===Yi?H=e.DEPTH24_STENCIL8:x===fn?H=e.DEPTH32F_STENCIL8:x===As&&(H=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===ui||x===Yi?H=e.DEPTH_COMPONENT24:x===fn?H=e.DEPTH_COMPONENT32F:x===As&&(H=e.DEPTH_COMPONENT16),H}function F(L,x){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==qe&&L.minFilter!==dn?Math.log2(Math.max(x.width,x.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?x.mipmaps.length:1}function A(L){let x=L.target;x.removeEventListener("dispose",A),z(x),x.isVideoTexture&&c.delete(x)}function R(L){let x=L.target;x.removeEventListener("dispose",R),S(x)}function z(L){let x=i.get(L);if(x.__webglInit===void 0)return;let H=L.source,ce=d.get(H);if(ce){let He=ce[x.__cacheKey];He.usedTimes--,He.usedTimes===0&&y(L),Object.keys(ce).length===0&&d.delete(H)}i.remove(L)}function y(L){let x=i.get(L);e.deleteTexture(x.__webglTexture);let H=L.source,ce=d.get(H);delete ce[x.__cacheKey],s.memory.textures--}function S(L){let x=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(x.__webglFramebuffer[ce]))for(let He=0;He<x.__webglFramebuffer[ce].length;He++)e.deleteFramebuffer(x.__webglFramebuffer[ce][He]);else e.deleteFramebuffer(x.__webglFramebuffer[ce]);x.__webglDepthbuffer&&e.deleteRenderbuffer(x.__webglDepthbuffer[ce])}else{if(Array.isArray(x.__webglFramebuffer))for(let ce=0;ce<x.__webglFramebuffer.length;ce++)e.deleteFramebuffer(x.__webglFramebuffer[ce]);else e.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&e.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&e.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let ce=0;ce<x.__webglColorRenderbuffer.length;ce++)x.__webglColorRenderbuffer[ce]&&e.deleteRenderbuffer(x.__webglColorRenderbuffer[ce]);x.__webglDepthRenderbuffer&&e.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let H=L.textures;for(let ce=0,He=H.length;ce<He;ce++){let _e=i.get(H[ce]);_e.__webglTexture&&(e.deleteTexture(_e.__webglTexture),s.memory.textures--),i.remove(H[ce])}i.remove(L)}let P=0;function O(){P=0}function D(){let L=P;return L>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+a.maxTextures),P+=1,L}function V(L){let x=[];return x.push(L.wrapS),x.push(L.wrapT),x.push(L.wrapR||0),x.push(L.magFilter),x.push(L.minFilter),x.push(L.anisotropy),x.push(L.internalFormat),x.push(L.format),x.push(L.type),x.push(L.generateMipmaps),x.push(L.premultiplyAlpha),x.push(L.flipY),x.push(L.unpackAlignment),x.push(L.colorSpace),x.join()}function J(L,x){let H=i.get(L);if(L.isVideoTexture&&Ot(L),L.isRenderTargetTexture===!1&&L.version>0&&H.__version!==L.version){let ce=L.image;if(ce===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ye(H,L,x);return}}r.bindTexture(e.TEXTURE_2D,H.__webglTexture,e.TEXTURE0+x)}function K(L,x){let H=i.get(L);if(L.version>0&&H.__version!==L.version){ye(H,L,x);return}r.bindTexture(e.TEXTURE_2D_ARRAY,H.__webglTexture,e.TEXTURE0+x)}function oe(L,x){let H=i.get(L);if(L.version>0&&H.__version!==L.version){ye(H,L,x);return}r.bindTexture(e.TEXTURE_3D,H.__webglTexture,e.TEXTURE0+x)}function X(L,x){let H=i.get(L);if(L.version>0&&H.__version!==L.version){Ye(H,L,x);return}r.bindTexture(e.TEXTURE_CUBE_MAP,H.__webglTexture,e.TEXTURE0+x)}let Ve={[hi]:e.REPEAT,[li]:e.CLAMP_TO_EDGE,[$a]:e.MIRRORED_REPEAT},it={[qe]:e.NEAREST,[cu]:e.NEAREST_MIPMAP_NEAREST,[Bs]:e.NEAREST_MIPMAP_LINEAR,[dn]:e.LINEAR,[ia]:e.LINEAR_MIPMAP_NEAREST,[ci]:e.LINEAR_MIPMAP_LINEAR},pt={[du]:e.NEVER,[_u]:e.ALWAYS,[fu]:e.LESS,[eh]:e.LEQUAL,[pu]:e.EQUAL,[xu]:e.GEQUAL,[mu]:e.GREATER,[gu]:e.NOTEQUAL};function at(L,x){if(x.type===fn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===dn||x.magFilter===ia||x.magFilter===Bs||x.magFilter===ci||x.minFilter===dn||x.minFilter===ia||x.minFilter===Bs||x.minFilter===ci)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(L,e.TEXTURE_WRAP_S,Ve[x.wrapS]),e.texParameteri(L,e.TEXTURE_WRAP_T,Ve[x.wrapT]),(L===e.TEXTURE_3D||L===e.TEXTURE_2D_ARRAY)&&e.texParameteri(L,e.TEXTURE_WRAP_R,Ve[x.wrapR]),e.texParameteri(L,e.TEXTURE_MAG_FILTER,it[x.magFilter]),e.texParameteri(L,e.TEXTURE_MIN_FILTER,it[x.minFilter]),x.compareFunction&&(e.texParameteri(L,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(L,e.TEXTURE_COMPARE_FUNC,pt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===qe||x.minFilter!==Bs&&x.minFilter!==ci||x.type===fn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");e.texParameterf(L,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,a.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function q(L,x){let H=!1;L.__webglInit===void 0&&(L.__webglInit=!0,x.addEventListener("dispose",A));let ce=x.source,He=d.get(ce);He===void 0&&(He={},d.set(ce,He));let _e=V(x);if(_e!==L.__cacheKey){He[_e]===void 0&&(He[_e]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,H=!0),He[_e].usedTimes++;let gt=He[L.__cacheKey];gt!==void 0&&(He[L.__cacheKey].usedTimes--,gt.usedTimes===0&&y(x)),L.__cacheKey=_e,L.__webglTexture=He[_e].texture}return H}function ye(L,x,H){let ce=e.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(ce=e.TEXTURE_2D_ARRAY),x.isData3DTexture&&(ce=e.TEXTURE_3D);let He=q(L,x),_e=x.source;r.bindTexture(ce,L.__webglTexture,e.TEXTURE0+H);let gt=i.get(_e);if(_e.version!==gt.__version||He===!0){r.activeTexture(e.TEXTURE0+H);let ct=ie.getPrimaries(ie.workingColorSpace),Mt=x.colorSpace===Hn?null:ie.getPrimaries(x.colorSpace),Ct=x.colorSpace===Hn||ct===Mt?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let nt=_(x.image,!1,a.maxTextureSize);nt=vt(x,nt);let yt=n.convert(x.format,x.colorSpace),ut=n.convert(x.type),Ft=v(x.internalFormat,yt,ut,x.colorSpace,x.isVideoTexture);at(ce,x);let Tt,j=x.mipmaps,Y=x.isVideoTexture!==!0,je=gt.__version===void 0||He===!0,U=_e.dataReady,pe=F(x,nt);if(x.isDepthTexture)Ft=M(x.format===Zi,x.type),je&&(Y?r.texStorage2D(e.TEXTURE_2D,1,Ft,nt.width,nt.height):r.texImage2D(e.TEXTURE_2D,0,Ft,nt.width,nt.height,0,yt,ut,null));else if(x.isDataTexture)if(j.length>0){Y&&je&&r.texStorage2D(e.TEXTURE_2D,pe,Ft,j[0].width,j[0].height);for(let Z=0,Q=j.length;Z<Q;Z++)Tt=j[Z],Y?U&&r.texSubImage2D(e.TEXTURE_2D,Z,0,0,Tt.width,Tt.height,yt,ut,Tt.data):r.texImage2D(e.TEXTURE_2D,Z,Ft,Tt.width,Tt.height,0,yt,ut,Tt.data);x.generateMipmaps=!1}else Y?(je&&r.texStorage2D(e.TEXTURE_2D,pe,Ft,nt.width,nt.height),U&&r.texSubImage2D(e.TEXTURE_2D,0,0,0,nt.width,nt.height,yt,ut,nt.data)):r.texImage2D(e.TEXTURE_2D,0,Ft,nt.width,nt.height,0,yt,ut,nt.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Y&&je&&r.texStorage3D(e.TEXTURE_2D_ARRAY,pe,Ft,j[0].width,j[0].height,nt.depth);for(let Z=0,Q=j.length;Z<Q;Z++)if(Tt=j[Z],x.format!==rn)if(yt!==null)if(Y){if(U)if(x.layerUpdates.size>0){let lt=Ic(Tt.width,Tt.height,x.format,x.type);for(let Ge of x.layerUpdates){let wt=Tt.data.subarray(Ge*lt/Tt.data.BYTES_PER_ELEMENT,(Ge+1)*lt/Tt.data.BYTES_PER_ELEMENT);r.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Z,0,0,Ge,Tt.width,Tt.height,1,yt,wt)}x.clearLayerUpdates()}else r.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Z,0,0,0,Tt.width,Tt.height,nt.depth,yt,Tt.data)}else r.compressedTexImage3D(e.TEXTURE_2D_ARRAY,Z,Ft,Tt.width,Tt.height,nt.depth,0,Tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Y?U&&r.texSubImage3D(e.TEXTURE_2D_ARRAY,Z,0,0,0,Tt.width,Tt.height,nt.depth,yt,ut,Tt.data):r.texImage3D(e.TEXTURE_2D_ARRAY,Z,Ft,Tt.width,Tt.height,nt.depth,0,yt,ut,Tt.data)}else{Y&&je&&r.texStorage2D(e.TEXTURE_2D,pe,Ft,j[0].width,j[0].height);for(let Z=0,Q=j.length;Z<Q;Z++)Tt=j[Z],x.format!==rn?yt!==null?Y?U&&r.compressedTexSubImage2D(e.TEXTURE_2D,Z,0,0,Tt.width,Tt.height,yt,Tt.data):r.compressedTexImage2D(e.TEXTURE_2D,Z,Ft,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Y?U&&r.texSubImage2D(e.TEXTURE_2D,Z,0,0,Tt.width,Tt.height,yt,ut,Tt.data):r.texImage2D(e.TEXTURE_2D,Z,Ft,Tt.width,Tt.height,0,yt,ut,Tt.data)}else if(x.isDataArrayTexture)if(Y){if(je&&r.texStorage3D(e.TEXTURE_2D_ARRAY,pe,Ft,nt.width,nt.height,nt.depth),U)if(x.layerUpdates.size>0){let Z=Ic(nt.width,nt.height,x.format,x.type);for(let Q of x.layerUpdates){let lt=nt.data.subarray(Q*Z/nt.data.BYTES_PER_ELEMENT,(Q+1)*Z/nt.data.BYTES_PER_ELEMENT);r.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Q,nt.width,nt.height,1,yt,ut,lt)}x.clearLayerUpdates()}else r.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,yt,ut,nt.data)}else r.texImage3D(e.TEXTURE_2D_ARRAY,0,Ft,nt.width,nt.height,nt.depth,0,yt,ut,nt.data);else if(x.isData3DTexture)Y?(je&&r.texStorage3D(e.TEXTURE_3D,pe,Ft,nt.width,nt.height,nt.depth),U&&r.texSubImage3D(e.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,yt,ut,nt.data)):r.texImage3D(e.TEXTURE_3D,0,Ft,nt.width,nt.height,nt.depth,0,yt,ut,nt.data);else if(x.isFramebufferTexture){if(je)if(Y)r.texStorage2D(e.TEXTURE_2D,pe,Ft,nt.width,nt.height);else{let Z=nt.width,Q=nt.height;for(let lt=0;lt<pe;lt++)r.texImage2D(e.TEXTURE_2D,lt,Ft,Z,Q,0,yt,ut,null),Z>>=1,Q>>=1}}else if(j.length>0){if(Y&&je){let Z=xt(j[0]);r.texStorage2D(e.TEXTURE_2D,pe,Ft,Z.width,Z.height)}for(let Z=0,Q=j.length;Z<Q;Z++)Tt=j[Z],Y?U&&r.texSubImage2D(e.TEXTURE_2D,Z,0,0,yt,ut,Tt):r.texImage2D(e.TEXTURE_2D,Z,Ft,yt,ut,Tt);x.generateMipmaps=!1}else if(Y){if(je){let Z=xt(nt);r.texStorage2D(e.TEXTURE_2D,pe,Ft,Z.width,Z.height)}U&&r.texSubImage2D(e.TEXTURE_2D,0,0,0,yt,ut,nt)}else r.texImage2D(e.TEXTURE_2D,0,Ft,yt,ut,nt);m(x)&&f(ce),gt.__version=_e.version,x.onUpdate&&x.onUpdate(x)}L.__version=x.version}function Ye(L,x,H){if(x.image.length!==6)return;let ce=q(L,x),He=x.source;r.bindTexture(e.TEXTURE_CUBE_MAP,L.__webglTexture,e.TEXTURE0+H);let _e=i.get(He);if(He.version!==_e.__version||ce===!0){r.activeTexture(e.TEXTURE0+H);let gt=ie.getPrimaries(ie.workingColorSpace),ct=x.colorSpace===Hn?null:ie.getPrimaries(x.colorSpace),Mt=x.colorSpace===Hn||gt===ct?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);let Ct=x.isCompressedTexture||x.image[0].isCompressedTexture,nt=x.image[0]&&x.image[0].isDataTexture,yt=[];for(let Q=0;Q<6;Q++)!Ct&&!nt?yt[Q]=_(x.image[Q],!0,a.maxCubemapSize):yt[Q]=nt?x.image[Q].image:x.image[Q],yt[Q]=vt(x,yt[Q]);let ut=yt[0],Ft=n.convert(x.format,x.colorSpace),Tt=n.convert(x.type),j=v(x.internalFormat,Ft,Tt,x.colorSpace),Y=x.isVideoTexture!==!0,je=_e.__version===void 0||ce===!0,U=He.dataReady,pe=F(x,ut);at(e.TEXTURE_CUBE_MAP,x);let Z;if(Ct){Y&&je&&r.texStorage2D(e.TEXTURE_CUBE_MAP,pe,j,ut.width,ut.height);for(let Q=0;Q<6;Q++){Z=yt[Q].mipmaps;for(let lt=0;lt<Z.length;lt++){let Ge=Z[lt];x.format!==rn?Ft!==null?Y?U&&r.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,lt,0,0,Ge.width,Ge.height,Ft,Ge.data):r.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,lt,j,Ge.width,Ge.height,0,Ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Y?U&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,lt,0,0,Ge.width,Ge.height,Ft,Tt,Ge.data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,lt,j,Ge.width,Ge.height,0,Ft,Tt,Ge.data)}}}else{if(Z=x.mipmaps,Y&&je){Z.length>0&&pe++;let Q=xt(yt[0]);r.texStorage2D(e.TEXTURE_CUBE_MAP,pe,j,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(nt){Y?U&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,yt[Q].width,yt[Q].height,Ft,Tt,yt[Q].data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,j,yt[Q].width,yt[Q].height,0,Ft,Tt,yt[Q].data);for(let lt=0;lt<Z.length;lt++){let Ge=Z[lt].image[Q].image;Y?U&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,lt+1,0,0,Ge.width,Ge.height,Ft,Tt,Ge.data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,lt+1,j,Ge.width,Ge.height,0,Ft,Tt,Ge.data)}}else{Y?U&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Ft,Tt,yt[Q]):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,j,Ft,Tt,yt[Q]);for(let lt=0;lt<Z.length;lt++){let Ge=Z[lt];Y?U&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,lt+1,0,0,Ft,Tt,Ge.image[Q]):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,lt+1,j,Ft,Tt,Ge.image[Q])}}}m(x)&&f(e.TEXTURE_CUBE_MAP),_e.__version=He.version,x.onUpdate&&x.onUpdate(x)}L.__version=x.version}function ft(L,x,H,ce,He,_e){let gt=n.convert(H.format,H.colorSpace),ct=n.convert(H.type),Mt=v(H.internalFormat,gt,ct,H.colorSpace),Ct=i.get(x),nt=i.get(H);if(nt.__renderTarget=x,!Ct.__hasExternalTextures){let yt=Math.max(1,x.width>>_e),ut=Math.max(1,x.height>>_e);He===e.TEXTURE_3D||He===e.TEXTURE_2D_ARRAY?r.texImage3D(He,_e,Mt,yt,ut,x.depth,0,gt,ct,null):r.texImage2D(He,_e,Mt,yt,ut,0,gt,ct,null)}r.bindFramebuffer(e.FRAMEBUFFER,L),st(x)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ce,He,nt.__webglTexture,0,_t(x)):(He===e.TEXTURE_2D||He>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&He<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,ce,He,nt.__webglTexture,_e),r.bindFramebuffer(e.FRAMEBUFFER,null)}function et(L,x,H){if(e.bindRenderbuffer(e.RENDERBUFFER,L),x.depthBuffer){let ce=x.depthTexture,He=ce&&ce.isDepthTexture?ce.type:null,_e=M(x.stencilBuffer,He),gt=x.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ct=_t(x);st(x)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ct,_e,x.width,x.height):H?e.renderbufferStorageMultisample(e.RENDERBUFFER,ct,_e,x.width,x.height):e.renderbufferStorage(e.RENDERBUFFER,_e,x.width,x.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,gt,e.RENDERBUFFER,L)}else{let ce=x.textures;for(let He=0;He<ce.length;He++){let _e=ce[He],gt=n.convert(_e.format,_e.colorSpace),ct=n.convert(_e.type),Mt=v(_e.internalFormat,gt,ct,_e.colorSpace),Ct=_t(x);H&&st(x)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ct,Mt,x.width,x.height):st(x)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ct,Mt,x.width,x.height):e.renderbufferStorage(e.RENDERBUFFER,Mt,x.width,x.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function mt(L,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(r.bindFramebuffer(e.FRAMEBUFFER,L),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let H=i.get(x.depthTexture);H.__renderTarget=x,(!H.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),J(x.depthTexture,0);let ce=H.__webglTexture,He=_t(x);if(x.depthTexture.format===Vi)st(x)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,ce,0,He):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,ce,0);else if(x.depthTexture.format===Zi)st(x)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,ce,0,He):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,ce,0);else throw new Error("Unknown depthTexture format")}function dt(L){let x=i.get(L),H=L.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==L.depthTexture){let ce=L.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),ce){let He=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,ce.removeEventListener("dispose",He)};ce.addEventListener("dispose",He),x.__depthDisposeCallback=He}x.__boundDepthTexture=ce}if(L.depthTexture&&!x.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");mt(x.__webglFramebuffer,L)}else if(H){x.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(r.bindFramebuffer(e.FRAMEBUFFER,x.__webglFramebuffer[ce]),x.__webglDepthbuffer[ce]===void 0)x.__webglDepthbuffer[ce]=e.createRenderbuffer(),et(x.__webglDepthbuffer[ce],L,!1);else{let He=L.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,_e=x.__webglDepthbuffer[ce];e.bindRenderbuffer(e.RENDERBUFFER,_e),e.framebufferRenderbuffer(e.FRAMEBUFFER,He,e.RENDERBUFFER,_e)}}else if(r.bindFramebuffer(e.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=e.createRenderbuffer(),et(x.__webglDepthbuffer,L,!1);else{let ce=L.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,He=x.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,He),e.framebufferRenderbuffer(e.FRAMEBUFFER,ce,e.RENDERBUFFER,He)}r.bindFramebuffer(e.FRAMEBUFFER,null)}function Rt(L,x,H){let ce=i.get(L);x!==void 0&&ft(ce.__webglFramebuffer,L,L.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),H!==void 0&&dt(L)}function ke(L){let x=L.texture,H=i.get(L),ce=i.get(x);L.addEventListener("dispose",R);let He=L.textures,_e=L.isWebGLCubeRenderTarget===!0,gt=He.length>1;if(gt||(ce.__webglTexture===void 0&&(ce.__webglTexture=e.createTexture()),ce.__version=x.version,s.memory.textures++),_e){H.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(x.mipmaps&&x.mipmaps.length>0){H.__webglFramebuffer[ct]=[];for(let Mt=0;Mt<x.mipmaps.length;Mt++)H.__webglFramebuffer[ct][Mt]=e.createFramebuffer()}else H.__webglFramebuffer[ct]=e.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){H.__webglFramebuffer=[];for(let ct=0;ct<x.mipmaps.length;ct++)H.__webglFramebuffer[ct]=e.createFramebuffer()}else H.__webglFramebuffer=e.createFramebuffer();if(gt)for(let ct=0,Mt=He.length;ct<Mt;ct++){let Ct=i.get(He[ct]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=e.createTexture(),s.memory.textures++)}if(L.samples>0&&st(L)===!1){H.__webglMultisampledFramebuffer=e.createFramebuffer(),H.__webglColorRenderbuffer=[],r.bindFramebuffer(e.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ct=0;ct<He.length;ct++){let Mt=He[ct];H.__webglColorRenderbuffer[ct]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,H.__webglColorRenderbuffer[ct]);let Ct=n.convert(Mt.format,Mt.colorSpace),nt=n.convert(Mt.type),yt=v(Mt.internalFormat,Ct,nt,Mt.colorSpace,L.isXRRenderTarget===!0),ut=_t(L);e.renderbufferStorageMultisample(e.RENDERBUFFER,ut,yt,L.width,L.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ct,e.RENDERBUFFER,H.__webglColorRenderbuffer[ct])}e.bindRenderbuffer(e.RENDERBUFFER,null),L.depthBuffer&&(H.__webglDepthRenderbuffer=e.createRenderbuffer(),et(H.__webglDepthRenderbuffer,L,!0)),r.bindFramebuffer(e.FRAMEBUFFER,null)}}if(_e){r.bindTexture(e.TEXTURE_CUBE_MAP,ce.__webglTexture),at(e.TEXTURE_CUBE_MAP,x);for(let ct=0;ct<6;ct++)if(x.mipmaps&&x.mipmaps.length>0)for(let Mt=0;Mt<x.mipmaps.length;Mt++)ft(H.__webglFramebuffer[ct][Mt],L,x,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Mt);else ft(H.__webglFramebuffer[ct],L,x,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);m(x)&&f(e.TEXTURE_CUBE_MAP),r.unbindTexture()}else if(gt){for(let ct=0,Mt=He.length;ct<Mt;ct++){let Ct=He[ct],nt=i.get(Ct);r.bindTexture(e.TEXTURE_2D,nt.__webglTexture),at(e.TEXTURE_2D,Ct),ft(H.__webglFramebuffer,L,Ct,e.COLOR_ATTACHMENT0+ct,e.TEXTURE_2D,0),m(Ct)&&f(e.TEXTURE_2D)}r.unbindTexture()}else{let ct=e.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ct=L.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),r.bindTexture(ct,ce.__webglTexture),at(ct,x),x.mipmaps&&x.mipmaps.length>0)for(let Mt=0;Mt<x.mipmaps.length;Mt++)ft(H.__webglFramebuffer[Mt],L,x,e.COLOR_ATTACHMENT0,ct,Mt);else ft(H.__webglFramebuffer,L,x,e.COLOR_ATTACHMENT0,ct,0);m(x)&&f(ct),r.unbindTexture()}L.depthBuffer&&dt(L)}function ht(L){let x=L.textures;for(let H=0,ce=x.length;H<ce;H++){let He=x[H];if(m(He)){let _e=w(L),gt=i.get(He).__webglTexture;r.bindTexture(_e,gt),f(_e),r.unbindTexture()}}}let C=[],se=[];function rt(L){if(L.samples>0){if(st(L)===!1){let x=L.textures,H=L.width,ce=L.height,He=e.COLOR_BUFFER_BIT,_e=L.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,gt=i.get(L),ct=x.length>1;if(ct)for(let Mt=0;Mt<x.length;Mt++)r.bindFramebuffer(e.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Mt,e.RENDERBUFFER,null),r.bindFramebuffer(e.FRAMEBUFFER,gt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Mt,e.TEXTURE_2D,null,0);r.bindFramebuffer(e.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),r.bindFramebuffer(e.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let Mt=0;Mt<x.length;Mt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(He|=e.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(He|=e.STENCIL_BUFFER_BIT)),ct){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,gt.__webglColorRenderbuffer[Mt]);let Ct=i.get(x[Mt]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Ct,0)}e.blitFramebuffer(0,0,H,ce,0,0,H,ce,He,e.NEAREST),l===!0&&(C.length=0,se.length=0,C.push(e.COLOR_ATTACHMENT0+Mt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(C.push(_e),se.push(_e),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,se)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,C))}if(r.bindFramebuffer(e.READ_FRAMEBUFFER,null),r.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),ct)for(let Mt=0;Mt<x.length;Mt++){r.bindFramebuffer(e.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Mt,e.RENDERBUFFER,gt.__webglColorRenderbuffer[Mt]);let Ct=i.get(x[Mt]).__webglTexture;r.bindFramebuffer(e.FRAMEBUFFER,gt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Mt,e.TEXTURE_2D,Ct,0)}r.bindFramebuffer(e.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let x=L.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[x])}}}function _t(L){return Math.min(a.maxSamples,L.samples)}function st(L){let x=i.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Ot(L){let x=s.render.frame;c.get(L)!==x&&(c.set(L,x),L.update())}function vt(L,x){let H=L.colorSpace,ce=L.format,He=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||H!==ns&&H!==Hn&&(ie.getTransfer(H)===he?(ce!==rn||He!==An)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),x}function xt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(h.width=L.naturalWidth||L.width,h.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(h.width=L.displayWidth,h.height=L.displayHeight):(h.width=L.width,h.height=L.height),h}this.allocateTextureUnit=D,this.resetTextureUnits=O,this.setTexture2D=J,this.setTexture2DArray=K,this.setTexture3D=oe,this.setTextureCube=X,this.rebindTextures=Rt,this.setupRenderTarget=ke,this.updateRenderTargetMipmap=ht,this.updateMultisampleRenderTarget=rt,this.setupDepthRenderbuffer=dt,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=st}function ug(e,t){function r(i,a=Hn){let n,s=ie.getTransfer(a);if(i===An)return e.UNSIGNED_BYTE;if(i===hl)return e.UNSIGNED_SHORT_4_4_4_4;if(i===ul)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Yc)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Xc)return e.BYTE;if(i===qc)return e.SHORT;if(i===As)return e.UNSIGNED_SHORT;if(i===cl)return e.INT;if(i===ui)return e.UNSIGNED_INT;if(i===fn)return e.FLOAT;if(i===Fs)return e.HALF_FLOAT;if(i===Zc)return e.ALPHA;if(i===$c)return e.RGB;if(i===rn)return e.RGBA;if(i===Jc)return e.LUMINANCE;if(i===Kc)return e.LUMINANCE_ALPHA;if(i===Vi)return e.DEPTH_COMPONENT;if(i===Zi)return e.DEPTH_STENCIL;if(i===dl)return e.RED;if(i===fl)return e.RED_INTEGER;if(i===Qc)return e.RG;if(i===pl)return e.RG_INTEGER;if(i===ml)return e.RGBA_INTEGER;if(i===hr||i===ur||i===dr||i===fr)if(s===he)if(n=t.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(i===hr)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ur)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===dr)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===fr)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=t.get("WEBGL_compressed_texture_s3tc"),n!==null){if(i===hr)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ur)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===dr)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===fr)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ja||i===Ka||i===Qa||i===ja)if(n=t.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(i===Ja)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ka)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Qa)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ja)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===to||i===eo||i===no)if(n=t.get("WEBGL_compressed_texture_etc"),n!==null){if(i===to||i===eo)return s===he?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(i===no)return s===he?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===io||i===so||i===ro||i===ao||i===oo||i===lo||i===co||i===ho||i===uo||i===fo||i===po||i===mo||i===xo||i===_o)if(n=t.get("WEBGL_compressed_texture_astc"),n!==null){if(i===io)return s===he?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===so)return s===he?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ro)return s===he?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ao)return s===he?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===oo)return s===he?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===lo)return s===he?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===co)return s===he?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ho)return s===he?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===uo)return s===he?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===fo)return s===he?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===po)return s===he?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===mo)return s===he?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===xo)return s===he?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===_o)return s===he?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===pr||i===vo||i===yo)if(n=t.get("EXT_texture_compression_bptc"),n!==null){if(i===pr)return s===he?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===vo)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===yo)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===jc||i===Mo||i===So||i===bo)if(n=t.get("EXT_texture_compression_rgtc"),n!==null){if(i===pr)return n.COMPRESSED_RED_RGTC1_EXT;if(i===Mo)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===So)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===bo)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Yi?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:r}}function gg(e,t){function r(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,sh(e)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function a(m,f,w,v,M){f.isMeshBasicMaterial||f.isMeshLambertMaterial?n(m,f):f.isMeshToonMaterial?(n(m,f),u(m,f)):f.isMeshPhongMaterial?(n(m,f),c(m,f)):f.isMeshStandardMaterial?(n(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,M)):f.isMeshMatcapMaterial?(n(m,f),g(m,f)):f.isMeshDepthMaterial?n(m,f):f.isMeshDistanceMaterial?(n(m,f),_(m,f)):f.isMeshNormalMaterial?n(m,f):f.isLineBasicMaterial?(s(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,w,v):f.isSpriteMaterial?h(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function n(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,r(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,r(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,r(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Le&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,r(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Le&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,r(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,r(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,r(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let w=t.get(f),v=w.envMap,M=w.envMapRotation;v&&(m.envMap.value=v,ii.copy(M),ii.x*=-1,ii.y*=-1,ii.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ii.y*=-1,ii.z*=-1),m.envMapRotation.value.setFromMatrix4(mg.makeRotationFromEuler(ii)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,r(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,r(f.aoMap,m.aoMapTransform))}function s(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,r(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,w,v){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*w,m.scale.value=v*.5,f.map&&(m.map.value=f.map,r(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,r(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,r(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,r(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,r(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,r(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,w){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,r(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,r(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,r(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,r(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,r(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Le&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,r(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,r(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,r(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,r(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,r(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,r(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,r(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){let w=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function xg(e,t,r,i){let a={},n={},s=[],o=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,v){let M=v.program;i.uniformBlockBinding(w,M)}function h(w,v){let M=a[w.id];M===void 0&&(g(w),M=c(w),a[w.id]=M,w.addEventListener("dispose",m));let F=v.program;i.updateUBOMapping(w,F);let A=t.render.frame;n[w.id]!==A&&(d(w),n[w.id]=A)}function c(w){let v=u();w.__bindingPointIndex=v;let M=e.createBuffer(),F=w.__size,A=w.usage;return e.bindBuffer(e.UNIFORM_BUFFER,M),e.bufferData(e.UNIFORM_BUFFER,F,A),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,v,M),M}function u(){for(let w=0;w<o;w++)if(s.indexOf(w)===-1)return s.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){let v=a[w.id],M=w.uniforms,F=w.__cache;e.bindBuffer(e.UNIFORM_BUFFER,v);for(let A=0,R=M.length;A<R;A++){let z=Array.isArray(M[A])?M[A]:[M[A]];for(let y=0,S=z.length;y<S;y++){let P=z[y];if(p(P,A,y,F)===!0){let O=P.__offset,D=Array.isArray(P.value)?P.value:[P.value],V=0;for(let J=0;J<D.length;J++){let K=D[J],oe=_(K);typeof K=="number"||typeof K=="boolean"?(P.__data[0]=K,e.bufferSubData(e.UNIFORM_BUFFER,O+V,P.__data)):K.isMatrix3?(P.__data[0]=K.elements[0],P.__data[1]=K.elements[1],P.__data[2]=K.elements[2],P.__data[3]=0,P.__data[4]=K.elements[3],P.__data[5]=K.elements[4],P.__data[6]=K.elements[5],P.__data[7]=0,P.__data[8]=K.elements[6],P.__data[9]=K.elements[7],P.__data[10]=K.elements[8],P.__data[11]=0):(K.toArray(P.__data,V),V+=oe.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,O,P.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(w,v,M,F){let A=w.value,R=v+"_"+M;if(F[R]===void 0)return typeof A=="number"||typeof A=="boolean"?F[R]=A:F[R]=A.clone(),!0;{let z=F[R];if(typeof A=="number"||typeof A=="boolean"){if(z!==A)return F[R]=A,!0}else if(z.equals(A)===!1)return z.copy(A),!0}return!1}function g(w){let v=w.uniforms,M=0,F=16;for(let R=0,z=v.length;R<z;R++){let y=Array.isArray(v[R])?v[R]:[v[R]];for(let S=0,P=y.length;S<P;S++){let O=y[S],D=Array.isArray(O.value)?O.value:[O.value];for(let V=0,J=D.length;V<J;V++){let K=D[V],oe=_(K),X=M%F,Ve=X%oe.boundary,it=X+Ve;M+=Ve,it!==0&&F-it<oe.storage&&(M+=F-it),O.__data=new Float32Array(oe.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=M,M+=oe.storage}}}let A=M%F;return A>0&&(M+=F-A),w.__size=M,w.__cache={},this}function _(w){let v={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(v.boundary=4,v.storage=4):w.isVector2?(v.boundary=8,v.storage=8):w.isVector3||w.isColor?(v.boundary=16,v.storage=12):w.isVector4?(v.boundary=16,v.storage=16):w.isMatrix3?(v.boundary=48,v.storage=48):w.isMatrix4?(v.boundary=64,v.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),v}function m(w){let v=w.target;v.removeEventListener("dispose",m);let M=s.indexOf(v.__bindingPointIndex);s.splice(M,1),e.deleteBuffer(a[v.id]),delete a[v.id],delete n[v.id]}function f(){for(let w in a)e.deleteBuffer(a[w]);s=[],a={},n={}}return{bind:l,update:h,dispose:f}}function _l(){let e=0,t=0,r=0,i=0;function a(n,s,o,l){e=n,t=o,r=-3*n+3*s-2*o-l,i=2*n-2*s+o+l}return{initCatmullRom:function(n,s,o,l,h){a(s,o,h*(o-n),h*(l-s))},initNonuniformCatmullRom:function(n,s,o,l,h,c,u){let d=(s-n)/h-(o-n)/(h+c)+(o-s)/c,p=(o-s)/c-(l-s)/(c+u)+(l-o)/u;d*=c,p*=c,a(s,o,d,p)},calc:function(n){let s=n*n,o=s*n;return e+t*n+r*s+i*o}}}function Dc(e,t,r,i,a){let n=(i-t)*.5,s=(a-r)*.5,o=e*e,l=e*o;return(2*r-2*i+n+s)*l+(-3*r+3*i-2*n-s)*o+n*e+r}function vg(e,t){let r=1-e;return r*r*t}function yg(e,t){return 2*(1-e)*e*t}function Mg(e,t){return e*e*t}function ws(e,t,r,i){return vg(e,t)+yg(e,r)+Mg(e,i)}function Sg(e,t){let r=1-e;return r*r*r*t}function bg(e,t){let r=1-e;return 3*r*r*e*t}function wg(e,t){return 3*(1-e)*e*e*t}function Tg(e,t){return e*e*e*t}function Ts(e,t,r,i,a){return Sg(e,t)+bg(e,r)+wg(e,i)+Tg(e,a)}function hh(e,t,r,i,a){let n,s;if(a===Hg(e,t,r,i)>0)for(n=t;n<r;n+=i)s=Uc(n,e[n],e[n+1],s);else for(n=r-i;n>=t;n-=i)s=Uc(n,e[n],e[n+1],s);return s&&$r(s,s.next)&&(Us(s),s=s.next),s}function gi(e,t){if(!e)return e;t||(t=e);let r=e,i;do if(i=!1,!r.steiner&&($r(r,r.next)||ge(r.prev,r,r.next)===0)){if(Us(r),r=t=r.prev,r===r.next)break;i=!0}else r=r.next;while(i||r!==t);return t}function Ls(e,t,r,i,a,n,s){if(!e)return;!s&&n&&Fg(e,i,a,n);let o=e,l,h;for(;e.prev!==e.next;){if(l=e.prev,h=e.next,n?Cg(e,i,a,n):Ag(e)){t.push(l.i/r|0),t.push(e.i/r|0),t.push(h.i/r|0),Us(e),e=h.next,o=h.next;continue}if(e=h,e===o){s?s===1?(e=Rg(gi(e),t,r),Ls(e,t,r,i,a,n,2)):s===2&&Ig(e,t,r,i,a,n):Ls(gi(e),t,r,i,a,n,1);break}}}function Ag(e){let t=e.prev,r=e,i=e.next;if(ge(t,r,i)>=0)return!1;let a=t.x,n=r.x,s=i.x,o=t.y,l=r.y,h=i.y,c=a<n?a<s?a:s:n<s?n:s,u=o<l?o<h?o:h:l<h?l:h,d=a>n?a>s?a:s:n>s?n:s,p=o>l?o>h?o:h:l>h?l:h,g=i.next;for(;g!==t;){if(g.x>=c&&g.x<=d&&g.y>=u&&g.y<=p&&zi(a,o,n,l,s,h,g.x,g.y)&&ge(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Cg(e,t,r,i){let a=e.prev,n=e,s=e.next;if(ge(a,n,s)>=0)return!1;let o=a.x,l=n.x,h=s.x,c=a.y,u=n.y,d=s.y,p=o<l?o<h?o:h:l<h?l:h,g=c<u?c<d?c:d:u<d?u:d,_=o>l?o>h?o:h:l>h?l:h,m=c>u?c>d?c:d:u>d?u:d,f=qo(p,g,t,r,i),w=qo(_,m,t,r,i),v=e.prevZ,M=e.nextZ;for(;v&&v.z>=f&&M&&M.z<=w;){if(v.x>=p&&v.x<=_&&v.y>=g&&v.y<=m&&v!==a&&v!==s&&zi(o,c,l,u,h,d,v.x,v.y)&&ge(v.prev,v,v.next)>=0||(v=v.prevZ,M.x>=p&&M.x<=_&&M.y>=g&&M.y<=m&&M!==a&&M!==s&&zi(o,c,l,u,h,d,M.x,M.y)&&ge(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;v&&v.z>=f;){if(v.x>=p&&v.x<=_&&v.y>=g&&v.y<=m&&v!==a&&v!==s&&zi(o,c,l,u,h,d,v.x,v.y)&&ge(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;M&&M.z<=w;){if(M.x>=p&&M.x<=_&&M.y>=g&&M.y<=m&&M!==a&&M!==s&&zi(o,c,l,u,h,d,M.x,M.y)&&ge(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Rg(e,t,r){let i=e;do{let a=i.prev,n=i.next.next;!$r(a,n)&&uh(a,i,i.next,n)&&Ds(a,n)&&Ds(n,a)&&(t.push(a.i/r|0),t.push(i.i/r|0),t.push(n.i/r|0),Us(i),Us(i.next),i=e=n),i=i.next}while(i!==e);return gi(i)}function Ig(e,t,r,i,a,n){let s=e;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&zg(s,o)){let l=dh(s,o);s=gi(s,s.next),l=gi(l,l.next),Ls(s,t,r,i,a,n,0),Ls(l,t,r,i,a,n,0);return}o=o.next}s=s.next}while(s!==e)}function Pg(e,t,r,i){let a=[],n,s,o,l,h;for(n=0,s=t.length;n<s;n++)o=t[n]*i,l=n<s-1?t[n+1]*i:e.length,h=hh(e,o,l,i,!1),h===h.next&&(h.steiner=!0),a.push(Bg(h));for(a.sort(Lg),n=0;n<a.length;n++)r=Dg(a[n],r);return r}function Lg(e,t){return e.x-t.x}function Dg(e,t){let r=Ug(e,t);if(!r)return t;let i=dh(r,e);return gi(i,i.next),gi(r,r.next)}function Ug(e,t){let r=t,i=-1/0,a,n=e.x,s=e.y;do{if(s<=r.y&&s>=r.next.y&&r.next.y!==r.y){let d=r.x+(s-r.y)*(r.next.x-r.x)/(r.next.y-r.y);if(d<=n&&d>i&&(i=d,a=r.x<r.next.x?r:r.next,d===n))return a}r=r.next}while(r!==t);if(!a)return null;let o=a,l=a.x,h=a.y,c=1/0,u;r=a;do n>=r.x&&r.x>=l&&n!==r.x&&zi(s<h?n:i,s,l,h,s<h?i:n,s,r.x,r.y)&&(u=Math.abs(s-r.y)/(n-r.x),Ds(r,e)&&(u<c||u===c&&(r.x>a.x||r.x===a.x&&Ng(a,r)))&&(a=r,c=u)),r=r.next;while(r!==o);return a}function Ng(e,t){return ge(e.prev,e,t.prev)<0&&ge(t.next,e,e.next)<0}function Fg(e,t,r,i){let a=e;do a.z===0&&(a.z=qo(a.x,a.y,t,r,i)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==e);a.prevZ.nextZ=null,a.prevZ=null,Og(a)}function Og(e){let t,r,i,a,n,s,o,l,h=1;do{for(r=e,e=null,n=null,s=0;r;){for(s++,i=r,o=0,t=0;t<h&&(o++,i=i.nextZ,!!i);t++);for(l=h;o>0||l>0&&i;)o!==0&&(l===0||!i||r.z<=i.z)?(a=r,r=r.nextZ,o--):(a=i,i=i.nextZ,l--),n?n.nextZ=a:e=a,a.prevZ=n,n=a;r=i}n.nextZ=null,h*=2}while(s>1);return e}function qo(e,t,r,i,a){return e=(e-r)*a|0,t=(t-i)*a|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function Bg(e){let t=e,r=e;do(t.x<r.x||t.x===r.x&&t.y<r.y)&&(r=t),t=t.next;while(t!==e);return r}function zi(e,t,r,i,a,n,s,o){return(a-s)*(t-o)>=(e-s)*(n-o)&&(e-s)*(i-o)>=(r-s)*(t-o)&&(r-s)*(n-o)>=(a-s)*(i-o)}function zg(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!kg(e,t)&&(Ds(e,t)&&Ds(t,e)&&Vg(e,t)&&(ge(e.prev,e,t.prev)||ge(e,t.prev,t))||$r(e,t)&&ge(e.prev,e,e.next)>0&&ge(t.prev,t,t.next)>0)}function ge(e,t,r){return(t.y-e.y)*(r.x-t.x)-(t.x-e.x)*(r.y-t.y)}function $r(e,t){return e.x===t.x&&e.y===t.y}function uh(e,t,r,i){let a=lr(ge(e,t,r)),n=lr(ge(e,t,i)),s=lr(ge(r,i,e)),o=lr(ge(r,i,t));return!!(a!==n&&s!==o||a===0&&or(e,r,t)||n===0&&or(e,i,t)||s===0&&or(r,e,i)||o===0&&or(r,t,i))}function or(e,t,r){return t.x<=Math.max(e.x,r.x)&&t.x>=Math.min(e.x,r.x)&&t.y<=Math.max(e.y,r.y)&&t.y>=Math.min(e.y,r.y)}function lr(e){return e>0?1:e<0?-1:0}function kg(e,t){let r=e;do{if(r.i!==e.i&&r.next.i!==e.i&&r.i!==t.i&&r.next.i!==t.i&&uh(r,r.next,e,t))return!0;r=r.next}while(r!==e);return!1}function Ds(e,t){return ge(e.prev,e,e.next)<0?ge(e,t,e.next)>=0&&ge(e,e.prev,t)>=0:ge(e,t,e.prev)<0||ge(e,e.next,t)<0}function Vg(e,t){let r=e,i=!1,a=(e.x+t.x)/2,n=(e.y+t.y)/2;do r.y>n!=r.next.y>n&&r.next.y!==r.y&&a<(r.next.x-r.x)*(n-r.y)/(r.next.y-r.y)+r.x&&(i=!i),r=r.next;while(r!==e);return i}function dh(e,t){let r=new Yo(e.i,e.x,e.y),i=new Yo(t.i,t.x,t.y),a=e.next,n=t.prev;return e.next=t,t.prev=e,r.next=a,a.prev=r,i.next=r,r.prev=i,n.next=i,i.prev=n,i}function Uc(e,t,r,i){let a=new Yo(e,t,r);return i?(a.next=i.next,a.prev=i,i.next.prev=a,i.next=a):(a.prev=a,a.next=a),a}function Us(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Yo(e,t,r){this.i=e,this.x=t,this.y=r,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Hg(e,t,r,i){let a=0;for(let n=t,s=r-i;n<r;n+=i)a+=(e[s]-e[n])*(e[n+1]+e[s+1]),s=n;return a}function Nc(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Fc(e,t){for(let r=0;r<t.length;r++)e.push(t[r].x),e.push(t[r].y)}function Wg(e,t,r){if(r.shapes=[],Array.isArray(e))for(let i=0,a=e.length;i<a;i++){let n=e[i];r.shapes.push(n.uuid)}else r.shapes.push(e.uuid);return r.options=Object.assign({},t),t.extrudePath!==void 0&&(r.options.extrudePath=t.extrudePath.toJSON()),r}function cr(e,t,r){return!e||!r&&e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function Xg(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Vc(e,t){return e.distance-t.distance}function al(e,t,r,i){let a=!0;if(e.layers.test(t.layers)&&e.raycast(t,r)===!1&&(a=!1),a===!0&&i===!0){let n=e.children;for(let s=0,o=n.length;s<o;s++)al(n[s],t,r,!0)}}var Nh,Pl,Fh,Hc,ol,wn,Xn,Le,Oe,Gn,ki,Ll,Dl,Ul,Oh,ri,Bh,zh,kh,Vh,Hh,Gh,Wh,Xh,Ba,za,qh,Yh,Zh,$h,Jh,Kh,Qh,jh,tu,ka,Va,Ha,Wi,Ga,Wa,Xa,qa,Gc,eu,nu,Wn,iu,su,ru,au,ou,lu,ll,Wc,Xi,qi,Ya,Za,qr,hi,li,$a,qe,cu,Bs,dn,ia,ci,An,Xc,qc,As,cl,ui,fn,Fs,hl,ul,Yi,Yc,Zc,$c,rn,Jc,Kc,Vi,Zi,dl,fl,Qc,pl,ml,hr,ur,dr,fr,Ja,Ka,Qa,ja,to,eo,no,io,so,ro,ao,oo,lo,co,ho,uo,fo,po,mo,xo,_o,pr,vo,yo,jc,Mo,So,bo,mr,wo,sa,Nl,Fl,Ol,hu,gl,th,uu,Hn,Ce,ns,Yr,he,bi,Bl,du,fu,pu,eh,mu,gu,xu,_u,zl,kl,Tn,gr,qn,Ie,ra,To,St,jt,oa,Vl,ie,Hl,Gl,Wl,Xl,ql,wi,Eo,wu,_r,Tu,De,ue,Ao,Cn,vr,Co,pn,B,ca,Yl,an,vn,tn,zs,Ti,Ei,Ai,Fn,On,Qn,ps,ks,Vs,jn,Eu,ms,ua,di,yn,da,Hs,Bn,fa,Gs,pa,Yn,re,Ci,en,Au,Cu,zn,Ws,We,Zl,$l,$e,Cs,Ru,Jl,Ri,Mn,Xs,gs,Iu,Pu,Kl,Ql,jl,tc,Lu,Ii,ma,Be,nn,Sn,ga,bn,Pi,Li,ec,xa,_a,va,ya,Ma,Sa,ai,ih,kn,qs,te,Pe,Du,Zn,Je,Me,Ys,ve,yr,Mr,de,Uu,Ze,wa,Di,Xe,xs,Te,Ae,nc,ti,Zs,ic,$s,Js,Ks,Ta,Qs,sc,js,ee,on,Ou,Bu,zu,mn,Sr,Vn,rc,ac,Re,Ui,Ni,Ro,br,Io,Ea,ku,Vu,sn,ei,er,Rs,$n,Gu,Wu,Xu,qu,Yu,Zu,$u,Ju,Ku,Qu,ju,td,ed,nd,id,sd,rd,ad,od,ld,cd,hd,ud,dd,fd,pd,md,gd,xd,_d,vd,yd,Md,Sd,bd,wd,Td,Ed,Ad,Cd,Rd,Id,Pd,Ld,Dd,Ud,Nd,Fd,Od,Bd,zd,kd,Vd,Hd,Gd,Wd,Xd,qd,Yd,Zd,$d,Jd,Kd,Qd,jd,tf,ef,nf,sf,rf,af,of,lf,cf,hf,uf,df,ff,pf,mf,gf,xf,_f,vf,yf,Mf,Sf,bf,wf,Tf,Ef,Af,Cf,Rf,If,Pf,Lf,Df,Uf,Nf,Ff,Of,Bf,zf,kf,Vf,Hf,Gf,Wf,Xf,qf,Yf,Zf,$f,Jf,Kf,Qf,jf,tp,ep,np,ip,sp,rp,ap,op,lp,cp,hp,up,dp,fp,pp,mp,gp,xp,_p,vp,yp,Mp,Sp,Qt,Lt,un,nr,ni,bp,wr,Bi,oc,oi,Aa,lc,Ca,Ra,Ia,Pa,si,Fi,cc,Ji,Tr,ah,fc,oh,lh,ch,pc,mc,gc,xc,_c,Po,Lo,Do,La,Gi,Em,Am,Mc,sr,Fm,Om,zm,Ym,No,Fo,tg,Is,Oo,sg,rg,og,Bo,xe,dg,bs,fg,pg,zo,ko,ii,mg,Er,fi,Vo,Ki,Oi,Pc,rr,Lc,_g,_s,vs,Ar,pi,Ke,Ps,Ho,ar,Da,Ua,Na,Rn,Cr,Go,Rr,Wo,Ir,Pr,Lr,Dr,Xo,mi,Qi,Ur,Nr,ji,Eg,Es,Ns,Gg,Fr,ts,Or,Br,we,xi,es,Zo,$o,Jo,ln,_i,Ko,Qo,jo,zr,vi,tl,el,qg,nl,kr,Fa,Oc,Bc,Vr,zc,ys,Oa,il,Hr,sl,Gr,Wr,vl,Yg,yl,Zg,$g,Jg,Kg,Qg,jg,t0,rl,me,S0,kc,Xr,Jn=ds(()=>{Nh=0,Pl=1,Fh=2,Hc=1,ol=2,wn=3,Xn=0,Le=1,Oe=2,Gn=0,ki=1,Ll=2,Dl=3,Ul=4,Oh=5,ri=100,Bh=101,zh=102,kh=103,Vh=104,Hh=200,Gh=201,Wh=202,Xh=203,Ba=204,za=205,qh=206,Yh=207,Zh=208,$h=209,Jh=210,Kh=211,Qh=212,jh=213,tu=214,ka=0,Va=1,Ha=2,Wi=3,Ga=4,Wa=5,Xa=6,qa=7,Gc=0,eu=1,nu=2,Wn=0,iu=1,su=2,ru=3,au=4,ou=5,lu=6,ll=7,Wc=300,Xi=301,qi=302,Ya=303,Za=304,qr=306,hi=1e3,li=1001,$a=1002,qe=1003,cu=1004,Bs=1005,dn=1006,ia=1007,ci=1008,An=1009,Xc=1010,qc=1011,As=1012,cl=1013,ui=1014,fn=1015,Fs=1016,hl=1017,ul=1018,Yi=1020,Yc=35902,Zc=1021,$c=1022,rn=1023,Jc=1024,Kc=1025,Vi=1026,Zi=1027,dl=1028,fl=1029,Qc=1030,pl=1031,ml=1033,hr=33776,ur=33777,dr=33778,fr=33779,Ja=35840,Ka=35841,Qa=35842,ja=35843,to=36196,eo=37492,no=37496,io=37808,so=37809,ro=37810,ao=37811,oo=37812,lo=37813,co=37814,ho=37815,uo=37816,fo=37817,po=37818,mo=37819,xo=37820,_o=37821,pr=36492,vo=36494,yo=36495,jc=36283,Mo=36284,So=36285,bo=36286,mr=2300,wo=2301,sa=2302,Nl=2400,Fl=2401,Ol=2402,hu=3200,gl=3201,th=0,uu=1,Hn="",Ce="srgb",ns="srgb-linear",Yr="linear",he="srgb",bi=7680,Bl=519,du=512,fu=513,pu=514,eh=515,mu=516,gu=517,xu=518,_u=519,zl=35044,kl="300 es",Tn=2e3,gr=2001,qn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let r=this._listeners;return r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let i=r.indexOf(t);i!==-1&&r.splice(i,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let r=t.slice(0);for(let i=0,a=r.length;i<a;i++)r[i].call(this,e);e.target=null}}},Ie=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ra=Math.PI/180,To=180/Math.PI,St=class x0{constructor(t=0,r=0){x0.prototype.isVector2=!0,this.x=t,this.y=r}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,r){return this.x=t,this.y=r,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,r){switch(t){case 0:this.x=r;break;case 1:this.y=r;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,r){return this.x=t.x+r.x,this.y=t.y+r.y,this}addScaledVector(t,r){return this.x+=t.x*r,this.y+=t.y*r,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,r){return this.x=t.x-r.x,this.y=t.y-r.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let r=this.x,i=this.y,a=t.elements;return this.x=a[0]*r+a[3]*i+a[6],this.y=a[1]*r+a[4]*i+a[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,r){return this.x=Math.max(t.x,Math.min(r.x,this.x)),this.y=Math.max(t.y,Math.min(r.y,this.y)),this}clampScalar(t,r){return this.x=Math.max(t,Math.min(r,this.x)),this.y=Math.max(t,Math.min(r,this.y)),this}clampLength(t,r){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(r,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let r=Math.sqrt(this.lengthSq()*t.lengthSq());if(r===0)return Math.PI/2;let i=this.dot(t)/r;return Math.acos(Ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let r=this.x-t.x,i=this.y-t.y;return r*r+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,r){return this.x+=(t.x-this.x)*r,this.y+=(t.y-this.y)*r,this}lerpVectors(t,r,i){return this.x=t.x+(r.x-t.x)*i,this.y=t.y+(r.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,r=0){return this.x=t[r],this.y=t[r+1],this}toArray(t=[],r=0){return t[r]=this.x,t[r+1]=this.y,t}fromBufferAttribute(t,r){return this.x=t.getX(r),this.y=t.getY(r),this}rotateAround(t,r){let i=Math.cos(r),a=Math.sin(r),n=this.x-t.x,s=this.y-t.y;return this.x=n*i-s*a+t.x,this.y=n*a+s*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},jt=class y0{constructor(t,r,i,a,n,s,o,l,h){y0.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,r,i,a,n,s,o,l,h)}set(t,r,i,a,n,s,o,l,h){let c=this.elements;return c[0]=t,c[1]=a,c[2]=o,c[3]=r,c[4]=n,c[5]=l,c[6]=i,c[7]=s,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let r=this.elements,i=t.elements;return r[0]=i[0],r[1]=i[1],r[2]=i[2],r[3]=i[3],r[4]=i[4],r[5]=i[5],r[6]=i[6],r[7]=i[7],r[8]=i[8],this}extractBasis(t,r,i){return t.setFromMatrix3Column(this,0),r.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let r=t.elements;return this.set(r[0],r[4],r[8],r[1],r[5],r[9],r[2],r[6],r[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,r){let i=t.elements,a=r.elements,n=this.elements,s=i[0],o=i[3],l=i[6],h=i[1],c=i[4],u=i[7],d=i[2],p=i[5],g=i[8],_=a[0],m=a[3],f=a[6],w=a[1],v=a[4],M=a[7],F=a[2],A=a[5],R=a[8];return n[0]=s*_+o*w+l*F,n[3]=s*m+o*v+l*A,n[6]=s*f+o*M+l*R,n[1]=h*_+c*w+u*F,n[4]=h*m+c*v+u*A,n[7]=h*f+c*M+u*R,n[2]=d*_+p*w+g*F,n[5]=d*m+p*v+g*A,n[8]=d*f+p*M+g*R,this}multiplyScalar(t){let r=this.elements;return r[0]*=t,r[3]*=t,r[6]*=t,r[1]*=t,r[4]*=t,r[7]*=t,r[2]*=t,r[5]*=t,r[8]*=t,this}determinant(){let t=this.elements,r=t[0],i=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return r*s*c-r*o*h-i*n*c+i*o*l+a*n*h-a*s*l}invert(){let t=this.elements,r=t[0],i=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=c*s-o*h,d=o*l-c*n,p=h*n-s*l,g=r*u+i*d+a*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(a*h-c*i)*_,t[2]=(o*i-a*s)*_,t[3]=d*_,t[4]=(c*r-a*l)*_,t[5]=(a*n-o*r)*_,t[6]=p*_,t[7]=(i*l-h*r)*_,t[8]=(s*r-i*n)*_,this}transpose(){let t,r=this.elements;return t=r[1],r[1]=r[3],r[3]=t,t=r[2],r[2]=r[6],r[6]=t,t=r[5],r[5]=r[7],r[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let r=this.elements;return t[0]=r[0],t[1]=r[3],t[2]=r[6],t[3]=r[1],t[4]=r[4],t[5]=r[7],t[6]=r[2],t[7]=r[5],t[8]=r[8],this}setUvTransform(t,r,i,a,n,s,o){let l=Math.cos(n),h=Math.sin(n);return this.set(i*l,i*h,-i*(l*s+h*o)+s+t,-a*h,a*l,-a*(-h*s+l*o)+o+r,0,0,1),this}scale(t,r){return this.premultiply(oa.makeScale(t,r)),this}rotate(t){return this.premultiply(oa.makeRotation(-t)),this}translate(t,r){return this.premultiply(oa.makeTranslation(t,r)),this}makeTranslation(t,r){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,r,0,0,1),this}makeRotation(t){let r=Math.cos(t),i=Math.sin(t);return this.set(r,-i,0,i,r,0,0,0,1),this}makeScale(t,r){return this.set(t,0,0,0,r,0,0,0,1),this}equals(t){let r=this.elements,i=t.elements;for(let a=0;a<9;a++)if(r[a]!==i[a])return!1;return!0}fromArray(t,r=0){for(let i=0;i<9;i++)this.elements[i]=t[i+r];return this}toArray(t=[],r=0){let i=this.elements;return t[r]=i[0],t[r+1]=i[1],t[r+2]=i[2],t[r+3]=i[3],t[r+4]=i[4],t[r+5]=i[5],t[r+6]=i[6],t[r+7]=i[7],t[r+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},oa=new jt,Vl={},ie={enabled:!0,workingColorSpace:ns,spaces:{},convert:function(e,t,r){return this.enabled===!1||t===r||!t||!r||(this.spaces[t].transfer===he&&(e.r=En(e.r),e.g=En(e.g),e.b=En(e.b)),this.spaces[t].primaries!==this.spaces[r].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===he&&(e.r=Hi(e.r),e.g=Hi(e.g),e.b=Hi(e.b))),e},fromWorkingColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},toWorkingColorSpace:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===Hn?Yr:this.spaces[e].transfer},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,r){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},Hl=[.64,.33,.3,.6,.15,.06],Gl=[.2126,.7152,.0722],Wl=[.3127,.329],Xl=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ql=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),ie.define({[ns]:{primaries:Hl,whitePoint:Wl,transfer:Yr,toXYZ:Xl,fromXYZ:ql,luminanceCoefficients:Gl,workingColorSpaceConfig:{unpackColorSpace:Ce},outputColorSpaceConfig:{drawingBufferColorSpace:Ce}},[Ce]:{primaries:Hl,whitePoint:Wl,transfer:he,toXYZ:Xl,fromXYZ:ql,luminanceCoefficients:Gl,outputColorSpaceConfig:{drawingBufferColorSpace:Ce}}}),Eo=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{wi===void 0&&(wi=xr("canvas")),wi.width=e.width,wi.height=e.height;let r=wi.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),t=wi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=xr("canvas");t.width=e.width,t.height=e.height;let r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);let i=r.getImageData(0,0,e.width,e.height),a=i.data;for(let n=0;n<a.length;n++)a[n]=En(a[n]/255)*255;return r.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(En(t[r]/255)*255):t[r]=En(t[r]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},wu=0,_r=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wu++}),this.uuid=is(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let r={uuid:this.uuid,url:""},i=this.data;if(i!==null){let a;if(Array.isArray(i)){a=[];for(let n=0,s=i.length;n<s;n++)i[n].isDataTexture?a.push(la(i[n].image)):a.push(la(i[n]))}else a=la(i);r.url=a}return t||(e.images[this.uuid]=r),r}},Tu=0,De=class hs extends qn{constructor(t=hs.DEFAULT_IMAGE,r=hs.DEFAULT_MAPPING,i=li,a=li,n=dn,s=ci,o=rn,l=An,h=hs.DEFAULT_ANISOTROPY,c=Hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tu++}),this.uuid=is(),this.name="",this.source=new _r(t),this.mipmaps=[],this.mapping=r,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=n,this.minFilter=s,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new St(0,0),this.repeat=new St(1,1),this.center=new St(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let r=t===void 0||typeof t=="string";if(!r&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),r||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Wc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case hi:t.x=t.x-Math.floor(t.x);break;case li:t.x=t.x<0?0:1;break;case $a:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case hi:t.y=t.y-Math.floor(t.y);break;case li:t.y=t.y<0?0:1;break;case $a:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}},De.DEFAULT_IMAGE=null,De.DEFAULT_MAPPING=Wc,De.DEFAULT_ANISOTROPY=1,ue=class M0{constructor(t=0,r=0,i=0,a=1){M0.prototype.isVector4=!0,this.x=t,this.y=r,this.z=i,this.w=a}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,r,i,a){return this.x=t,this.y=r,this.z=i,this.w=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,r){switch(t){case 0:this.x=r;break;case 1:this.y=r;break;case 2:this.z=r;break;case 3:this.w=r;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,r){return this.x=t.x+r.x,this.y=t.y+r.y,this.z=t.z+r.z,this.w=t.w+r.w,this}addScaledVector(t,r){return this.x+=t.x*r,this.y+=t.y*r,this.z+=t.z*r,this.w+=t.w*r,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,r){return this.x=t.x-r.x,this.y=t.y-r.y,this.z=t.z-r.z,this.w=t.w-r.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let r=this.x,i=this.y,a=this.z,n=this.w,s=t.elements;return this.x=s[0]*r+s[4]*i+s[8]*a+s[12]*n,this.y=s[1]*r+s[5]*i+s[9]*a+s[13]*n,this.z=s[2]*r+s[6]*i+s[10]*a+s[14]*n,this.w=s[3]*r+s[7]*i+s[11]*a+s[15]*n,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let r=Math.sqrt(1-t.w*t.w);return r<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/r,this.y=t.y/r,this.z=t.z/r),this}setAxisAngleFromRotationMatrix(t){let r,i,a,n,s=t.elements,o=s[0],l=s[4],h=s[8],c=s[1],u=s[5],d=s[9],p=s[2],g=s[6],_=s[10];if(Math.abs(l-c)<.01&&Math.abs(h-p)<.01&&Math.abs(d-g)<.01){if(Math.abs(l+c)<.1&&Math.abs(h+p)<.1&&Math.abs(d+g)<.1&&Math.abs(o+u+_-3)<.1)return this.set(1,0,0,0),this;r=Math.PI;let f=(o+1)/2,w=(u+1)/2,v=(_+1)/2,M=(l+c)/4,F=(h+p)/4,A=(d+g)/4;return f>w&&f>v?f<.01?(i=0,a=.707106781,n=.707106781):(i=Math.sqrt(f),a=M/i,n=F/i):w>v?w<.01?(i=.707106781,a=0,n=.707106781):(a=Math.sqrt(w),i=M/a,n=A/a):v<.01?(i=.707106781,a=.707106781,n=0):(n=Math.sqrt(v),i=F/n,a=A/n),this.set(i,a,n,r),this}let m=Math.sqrt((g-d)*(g-d)+(h-p)*(h-p)+(c-l)*(c-l));return Math.abs(m)<.001&&(m=1),this.x=(g-d)/m,this.y=(h-p)/m,this.z=(c-l)/m,this.w=Math.acos((o+u+_-1)/2),this}setFromMatrixPosition(t){let r=t.elements;return this.x=r[12],this.y=r[13],this.z=r[14],this.w=r[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,r){return this.x=Math.max(t.x,Math.min(r.x,this.x)),this.y=Math.max(t.y,Math.min(r.y,this.y)),this.z=Math.max(t.z,Math.min(r.z,this.z)),this.w=Math.max(t.w,Math.min(r.w,this.w)),this}clampScalar(t,r){return this.x=Math.max(t,Math.min(r,this.x)),this.y=Math.max(t,Math.min(r,this.y)),this.z=Math.max(t,Math.min(r,this.z)),this.w=Math.max(t,Math.min(r,this.w)),this}clampLength(t,r){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(r,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,r){return this.x+=(t.x-this.x)*r,this.y+=(t.y-this.y)*r,this.z+=(t.z-this.z)*r,this.w+=(t.w-this.w)*r,this}lerpVectors(t,r,i){return this.x=t.x+(r.x-t.x)*i,this.y=t.y+(r.y-t.y)*i,this.z=t.z+(r.z-t.z)*i,this.w=t.w+(r.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,r=0){return this.x=t[r],this.y=t[r+1],this.z=t[r+2],this.w=t[r+3],this}toArray(t=[],r=0){return t[r]=this.x,t[r+1]=this.y,t[r+2]=this.z,t[r+3]=this.w,t}fromBufferAttribute(t,r){return this.x=t.getX(r),this.y=t.getY(r),this.z=t.getZ(r),this.w=t.getW(r),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ao=class extends qn{constructor(e=1,t=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ue(0,0,e,t),this.scissorTest=!1,this.viewport=new ue(0,0,e,t);let i={width:e,height:t,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);let a=new De(i,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);a.flipY=!1,a.generateMipmaps=r.generateMipmaps,a.internalFormat=r.internalFormat,this.textures=[];let n=r.count;for(let s=0;s<n;s++)this.textures[s]=a.clone(),this.textures[s].isRenderTargetTexture=!0;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let i=0,a=this.textures.length;i<a;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=r;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let r=0,i=e.textures.length;r<i;r++)this.textures[r]=e.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new _r(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cn=class extends Ao{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}},vr=class extends De{constructor(e=null,t=1,r=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:i},this.magFilter=qe,this.minFilter=qe,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Co=class extends De{constructor(e=null,t=1,r=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:i},this.magFilter=qe,this.minFilter=qe,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},pn=class{constructor(e=0,t=0,r=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=i}static slerpFlat(e,t,r,i,a,n,s){let o=r[i+0],l=r[i+1],h=r[i+2],c=r[i+3],u=a[n+0],d=a[n+1],p=a[n+2],g=a[n+3];if(s===0){e[t+0]=o,e[t+1]=l,e[t+2]=h,e[t+3]=c;return}if(s===1){e[t+0]=u,e[t+1]=d,e[t+2]=p,e[t+3]=g;return}if(c!==g||o!==u||l!==d||h!==p){let _=1-s,m=o*u+l*d+h*p+c*g,f=m>=0?1:-1,w=1-m*m;if(w>Number.EPSILON){let M=Math.sqrt(w),F=Math.atan2(M,m*f);_=Math.sin(_*F)/M,s=Math.sin(s*F)/M}let v=s*f;if(o=o*_+u*v,l=l*_+d*v,h=h*_+p*v,c=c*_+g*v,_===1-s){let M=1/Math.sqrt(o*o+l*l+h*h+c*c);o*=M,l*=M,h*=M,c*=M}}e[t]=o,e[t+1]=l,e[t+2]=h,e[t+3]=c}static multiplyQuaternionsFlat(e,t,r,i,a,n){let s=r[i],o=r[i+1],l=r[i+2],h=r[i+3],c=a[n],u=a[n+1],d=a[n+2],p=a[n+3];return e[t]=s*p+h*c+o*d-l*u,e[t+1]=o*p+h*u+l*c-s*d,e[t+2]=l*p+h*d+s*u-o*c,e[t+3]=h*p-s*c-o*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,i){return this._x=e,this._y=t,this._z=r,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let r=e._x,i=e._y,a=e._z,n=e._order,s=Math.cos,o=Math.sin,l=s(r/2),h=s(i/2),c=s(a/2),u=o(r/2),d=o(i/2),p=o(a/2);switch(n){case"XYZ":this._x=u*h*c+l*d*p,this._y=l*d*c-u*h*p,this._z=l*h*p+u*d*c,this._w=l*h*c-u*d*p;break;case"YXZ":this._x=u*h*c+l*d*p,this._y=l*d*c-u*h*p,this._z=l*h*p-u*d*c,this._w=l*h*c+u*d*p;break;case"ZXY":this._x=u*h*c-l*d*p,this._y=l*d*c+u*h*p,this._z=l*h*p+u*d*c,this._w=l*h*c-u*d*p;break;case"ZYX":this._x=u*h*c-l*d*p,this._y=l*d*c+u*h*p,this._z=l*h*p-u*d*c,this._w=l*h*c+u*d*p;break;case"YZX":this._x=u*h*c+l*d*p,this._y=l*d*c+u*h*p,this._z=l*h*p-u*d*c,this._w=l*h*c-u*d*p;break;case"XZY":this._x=u*h*c-l*d*p,this._y=l*d*c-u*h*p,this._z=l*h*p+u*d*c,this._w=l*h*c+u*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+n)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let r=t/2,i=Math.sin(r);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,r=t[0],i=t[4],a=t[8],n=t[1],s=t[5],o=t[9],l=t[2],h=t[6],c=t[10],u=r+s+c;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-o)*d,this._y=(a-l)*d,this._z=(n-i)*d}else if(r>s&&r>c){let d=2*Math.sqrt(1+r-s-c);this._w=(h-o)/d,this._x=.25*d,this._y=(i+n)/d,this._z=(a+l)/d}else if(s>c){let d=2*Math.sqrt(1+s-r-c);this._w=(a-l)/d,this._x=(i+n)/d,this._y=.25*d,this._z=(o+h)/d}else{let d=2*Math.sqrt(1+c-r-s);this._w=(n-i)/d,this._x=(a+l)/d,this._y=(o+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ee(this.dot(e),-1,1)))}rotateTowards(e,t){let r=this.angleTo(e);if(r===0)return this;let i=Math.min(1,t/r);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let r=e._x,i=e._y,a=e._z,n=e._w,s=t._x,o=t._y,l=t._z,h=t._w;return this._x=r*h+n*s+i*l-a*o,this._y=i*h+n*o+a*s-r*l,this._z=a*h+n*l+r*o-i*s,this._w=n*h-r*s-i*o-a*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let r=this._x,i=this._y,a=this._z,n=this._w,s=n*e._w+r*e._x+i*e._y+a*e._z;if(s<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,s=-s):this.copy(e),s>=1)return this._w=n,this._x=r,this._y=i,this._z=a,this;let o=1-s*s;if(o<=Number.EPSILON){let d=1-t;return this._w=d*n+t*this._w,this._x=d*r+t*this._x,this._y=d*i+t*this._y,this._z=d*a+t*this._z,this.normalize(),this}let l=Math.sqrt(o),h=Math.atan2(l,s),c=Math.sin((1-t)*h)/l,u=Math.sin(t*h)/l;return this._w=n*c+this._w*u,this._x=r*c+this._x*u,this._y=i*c+this._y*u,this._z=a*c+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),i=Math.sqrt(1-r),a=Math.sqrt(r);return this.set(i*Math.sin(e),i*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class E0{constructor(t=0,r=0,i=0){E0.prototype.isVector3=!0,this.x=t,this.y=r,this.z=i}set(t,r,i){return i===void 0&&(i=this.z),this.x=t,this.y=r,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,r){switch(t){case 0:this.x=r;break;case 1:this.y=r;break;case 2:this.z=r;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,r){return this.x=t.x+r.x,this.y=t.y+r.y,this.z=t.z+r.z,this}addScaledVector(t,r){return this.x+=t.x*r,this.y+=t.y*r,this.z+=t.z*r,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,r){return this.x=t.x-r.x,this.y=t.y-r.y,this.z=t.z-r.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,r){return this.x=t.x*r.x,this.y=t.y*r.y,this.z=t.z*r.z,this}applyEuler(t){return this.applyQuaternion(Yl.setFromEuler(t))}applyAxisAngle(t,r){return this.applyQuaternion(Yl.setFromAxisAngle(t,r))}applyMatrix3(t){let r=this.x,i=this.y,a=this.z,n=t.elements;return this.x=n[0]*r+n[3]*i+n[6]*a,this.y=n[1]*r+n[4]*i+n[7]*a,this.z=n[2]*r+n[5]*i+n[8]*a,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let r=this.x,i=this.y,a=this.z,n=t.elements,s=1/(n[3]*r+n[7]*i+n[11]*a+n[15]);return this.x=(n[0]*r+n[4]*i+n[8]*a+n[12])*s,this.y=(n[1]*r+n[5]*i+n[9]*a+n[13])*s,this.z=(n[2]*r+n[6]*i+n[10]*a+n[14])*s,this}applyQuaternion(t){let r=this.x,i=this.y,a=this.z,n=t.x,s=t.y,o=t.z,l=t.w,h=2*(s*a-o*i),c=2*(o*r-n*a),u=2*(n*i-s*r);return this.x=r+l*h+s*u-o*c,this.y=i+l*c+o*h-n*u,this.z=a+l*u+n*c-s*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let r=this.x,i=this.y,a=this.z,n=t.elements;return this.x=n[0]*r+n[4]*i+n[8]*a,this.y=n[1]*r+n[5]*i+n[9]*a,this.z=n[2]*r+n[6]*i+n[10]*a,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,r){return this.x=Math.max(t.x,Math.min(r.x,this.x)),this.y=Math.max(t.y,Math.min(r.y,this.y)),this.z=Math.max(t.z,Math.min(r.z,this.z)),this}clampScalar(t,r){return this.x=Math.max(t,Math.min(r,this.x)),this.y=Math.max(t,Math.min(r,this.y)),this.z=Math.max(t,Math.min(r,this.z)),this}clampLength(t,r){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(r,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,r){return this.x+=(t.x-this.x)*r,this.y+=(t.y-this.y)*r,this.z+=(t.z-this.z)*r,this}lerpVectors(t,r,i){return this.x=t.x+(r.x-t.x)*i,this.y=t.y+(r.y-t.y)*i,this.z=t.z+(r.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,r){let i=t.x,a=t.y,n=t.z,s=r.x,o=r.y,l=r.z;return this.x=a*l-n*o,this.y=n*s-i*l,this.z=i*o-a*s,this}projectOnVector(t){let r=t.lengthSq();if(r===0)return this.set(0,0,0);let i=t.dot(this)/r;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ca.copy(this).projectOnVector(t),this.sub(ca)}reflect(t){return this.sub(ca.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let r=Math.sqrt(this.lengthSq()*t.lengthSq());if(r===0)return Math.PI/2;let i=this.dot(t)/r;return Math.acos(Ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let r=this.x-t.x,i=this.y-t.y,a=this.z-t.z;return r*r+i*i+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,r,i){let a=Math.sin(r)*t;return this.x=a*Math.sin(i),this.y=Math.cos(r)*t,this.z=a*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,r,i){return this.x=t*Math.sin(r),this.y=i,this.z=t*Math.cos(r),this}setFromMatrixPosition(t){let r=t.elements;return this.x=r[12],this.y=r[13],this.z=r[14],this}setFromMatrixScale(t){let r=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),a=this.setFromMatrixColumn(t,2).length();return this.x=r,this.y=i,this.z=a,this}setFromMatrixColumn(t,r){return this.fromArray(t.elements,r*4)}setFromMatrix3Column(t,r){return this.fromArray(t.elements,r*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,r=0){return this.x=t[r],this.y=t[r+1],this.z=t[r+2],this}toArray(t=[],r=0){return t[r]=this.x,t[r+1]=this.y,t[r+2]=this.z,t}fromBufferAttribute(t,r){return this.x=t.getX(r),this.y=t.getY(r),this.z=t.getZ(r),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,r=Math.random()*2-1,i=Math.sqrt(1-r*r);return this.x=i*Math.cos(t),this.y=r,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ca=new B,Yl=new pn,an=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(tn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(tn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let r=tn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let r=e.geometry;if(r!==void 0){let a=r.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let n=0,s=a.count;n<s;n++)e.isMesh===!0?e.getVertexPosition(n,tn):tn.fromBufferAttribute(a,n),tn.applyMatrix4(e.matrixWorld),this.expandByPoint(tn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),zs.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),zs.copy(r.boundingBox)),zs.applyMatrix4(e.matrixWorld),this.union(zs)}let i=e.children;for(let a=0,n=i.length;a<n;a++)this.expandByObject(i[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,tn),tn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ps),ks.subVectors(this.max,ps),Ti.subVectors(e.a,ps),Ei.subVectors(e.b,ps),Ai.subVectors(e.c,ps),Fn.subVectors(Ei,Ti),On.subVectors(Ai,Ei),Qn.subVectors(Ti,Ai);let t=[0,-Fn.z,Fn.y,0,-On.z,On.y,0,-Qn.z,Qn.y,Fn.z,0,-Fn.x,On.z,0,-On.x,Qn.z,0,-Qn.x,-Fn.y,Fn.x,0,-On.y,On.x,0,-Qn.y,Qn.x,0];return!ha(t,Ti,Ei,Ai,ks)||(t=[1,0,0,0,1,0,0,0,1],!ha(t,Ti,Ei,Ai,ks))?!1:(Vs.crossVectors(Fn,On),t=[Vs.x,Vs.y,Vs.z],ha(t,Ti,Ei,Ai,ks))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,tn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(tn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},vn=[new B,new B,new B,new B,new B,new B,new B,new B],tn=new B,zs=new an,Ti=new B,Ei=new B,Ai=new B,Fn=new B,On=new B,Qn=new B,ps=new B,ks=new B,Vs=new B,jn=new B,Eu=new an,ms=new B,ua=new B,di=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let r=this.center;t!==void 0?r.copy(t):Eu.setFromPoints(e).getCenter(r);let i=0;for(let a=0,n=e.length;a<n;a++)i=Math.max(i,r.distanceToSquared(e[a]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ms.subVectors(e,this.center);let t=ms.lengthSq();if(t>this.radius*this.radius){let r=Math.sqrt(t),i=(r-this.radius)*.5;this.center.addScaledVector(ms,i/r),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ua.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ms.copy(e.center).add(ua)),this.expandByPoint(ms.copy(e.center).sub(ua))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},yn=new B,da=new B,Hs=new B,Bn=new B,fa=new B,Gs=new B,pa=new B,Yn=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,yn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=yn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(yn.copy(this.origin).addScaledVector(this.direction,t),yn.distanceToSquared(e))}distanceSqToSegment(e,t,r,i){da.copy(e).add(t).multiplyScalar(.5),Hs.copy(t).sub(e).normalize(),Bn.copy(this.origin).sub(da);let a=e.distanceTo(t)*.5,n=-this.direction.dot(Hs),s=Bn.dot(this.direction),o=-Bn.dot(Hs),l=Bn.lengthSq(),h=Math.abs(1-n*n),c,u,d,p;if(h>0)if(c=n*o-s,u=n*s-o,p=a*h,c>=0)if(u>=-p)if(u<=p){let g=1/h;c*=g,u*=g,d=c*(c+n*u+2*s)+u*(n*c+u+2*o)+l}else u=a,c=Math.max(0,-(n*u+s)),d=-c*c+u*(u+2*o)+l;else u=-a,c=Math.max(0,-(n*u+s)),d=-c*c+u*(u+2*o)+l;else u<=-p?(c=Math.max(0,-(-n*a+s)),u=c>0?-a:Math.min(Math.max(-a,-o),a),d=-c*c+u*(u+2*o)+l):u<=p?(c=0,u=Math.min(Math.max(-a,-o),a),d=u*(u+2*o)+l):(c=Math.max(0,-(n*a+s)),u=c>0?a:Math.min(Math.max(-a,-o),a),d=-c*c+u*(u+2*o)+l);else u=n>0?-a:a,c=Math.max(0,-(n*u+s)),d=-c*c+u*(u+2*o)+l;return r&&r.copy(this.origin).addScaledVector(this.direction,c),i&&i.copy(da).addScaledVector(Hs,u),d}intersectSphere(e,t){yn.subVectors(e.center,this.origin);let r=yn.dot(this.direction),i=yn.dot(yn)-r*r,a=e.radius*e.radius;if(i>a)return null;let n=Math.sqrt(a-i),s=r-n,o=r+n;return o<0?null:s<0?this.at(o,t):this.at(s,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){let r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,i,a,n,s,o,l=1/this.direction.x,h=1/this.direction.y,c=1/this.direction.z,u=this.origin;return l>=0?(r=(e.min.x-u.x)*l,i=(e.max.x-u.x)*l):(r=(e.max.x-u.x)*l,i=(e.min.x-u.x)*l),h>=0?(a=(e.min.y-u.y)*h,n=(e.max.y-u.y)*h):(a=(e.max.y-u.y)*h,n=(e.min.y-u.y)*h),r>n||a>i||((a>r||isNaN(r))&&(r=a),(n<i||isNaN(i))&&(i=n),c>=0?(s=(e.min.z-u.z)*c,o=(e.max.z-u.z)*c):(s=(e.max.z-u.z)*c,o=(e.min.z-u.z)*c),r>o||s>i)||((s>r||r!==r)&&(r=s),(o<i||i!==i)&&(i=o),i<0)?null:this.at(r>=0?r:i,t)}intersectsBox(e){return this.intersectBox(e,yn)!==null}intersectTriangle(e,t,r,i,a){fa.subVectors(t,e),Gs.subVectors(r,e),pa.crossVectors(fa,Gs);let n=this.direction.dot(pa),s;if(n>0){if(i)return null;s=1}else if(n<0)s=-1,n=-n;else return null;Bn.subVectors(this.origin,e);let o=s*this.direction.dot(Gs.crossVectors(Bn,Gs));if(o<0)return null;let l=s*this.direction.dot(fa.cross(Bn));if(l<0||o+l>n)return null;let h=-s*Bn.dot(pa);return h<0?null:this.at(h/n,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},re=class _0{constructor(t,r,i,a,n,s,o,l,h,c,u,d,p,g,_,m){_0.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,r,i,a,n,s,o,l,h,c,u,d,p,g,_,m)}set(t,r,i,a,n,s,o,l,h,c,u,d,p,g,_,m){let f=this.elements;return f[0]=t,f[4]=r,f[8]=i,f[12]=a,f[1]=n,f[5]=s,f[9]=o,f[13]=l,f[2]=h,f[6]=c,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _0().fromArray(this.elements)}copy(t){let r=this.elements,i=t.elements;return r[0]=i[0],r[1]=i[1],r[2]=i[2],r[3]=i[3],r[4]=i[4],r[5]=i[5],r[6]=i[6],r[7]=i[7],r[8]=i[8],r[9]=i[9],r[10]=i[10],r[11]=i[11],r[12]=i[12],r[13]=i[13],r[14]=i[14],r[15]=i[15],this}copyPosition(t){let r=this.elements,i=t.elements;return r[12]=i[12],r[13]=i[13],r[14]=i[14],this}setFromMatrix3(t){let r=t.elements;return this.set(r[0],r[3],r[6],0,r[1],r[4],r[7],0,r[2],r[5],r[8],0,0,0,0,1),this}extractBasis(t,r,i){return t.setFromMatrixColumn(this,0),r.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,r,i){return this.set(t.x,r.x,i.x,0,t.y,r.y,i.y,0,t.z,r.z,i.z,0,0,0,0,1),this}extractRotation(t){let r=this.elements,i=t.elements,a=1/Ci.setFromMatrixColumn(t,0).length(),n=1/Ci.setFromMatrixColumn(t,1).length(),s=1/Ci.setFromMatrixColumn(t,2).length();return r[0]=i[0]*a,r[1]=i[1]*a,r[2]=i[2]*a,r[3]=0,r[4]=i[4]*n,r[5]=i[5]*n,r[6]=i[6]*n,r[7]=0,r[8]=i[8]*s,r[9]=i[9]*s,r[10]=i[10]*s,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,this}makeRotationFromEuler(t){let r=this.elements,i=t.x,a=t.y,n=t.z,s=Math.cos(i),o=Math.sin(i),l=Math.cos(a),h=Math.sin(a),c=Math.cos(n),u=Math.sin(n);if(t.order==="XYZ"){let d=s*c,p=s*u,g=o*c,_=o*u;r[0]=l*c,r[4]=-l*u,r[8]=h,r[1]=p+g*h,r[5]=d-_*h,r[9]=-o*l,r[2]=_-d*h,r[6]=g+p*h,r[10]=s*l}else if(t.order==="YXZ"){let d=l*c,p=l*u,g=h*c,_=h*u;r[0]=d+_*o,r[4]=g*o-p,r[8]=s*h,r[1]=s*u,r[5]=s*c,r[9]=-o,r[2]=p*o-g,r[6]=_+d*o,r[10]=s*l}else if(t.order==="ZXY"){let d=l*c,p=l*u,g=h*c,_=h*u;r[0]=d-_*o,r[4]=-s*u,r[8]=g+p*o,r[1]=p+g*o,r[5]=s*c,r[9]=_-d*o,r[2]=-s*h,r[6]=o,r[10]=s*l}else if(t.order==="ZYX"){let d=s*c,p=s*u,g=o*c,_=o*u;r[0]=l*c,r[4]=g*h-p,r[8]=d*h+_,r[1]=l*u,r[5]=_*h+d,r[9]=p*h-g,r[2]=-h,r[6]=o*l,r[10]=s*l}else if(t.order==="YZX"){let d=s*l,p=s*h,g=o*l,_=o*h;r[0]=l*c,r[4]=_-d*u,r[8]=g*u+p,r[1]=u,r[5]=s*c,r[9]=-o*c,r[2]=-h*c,r[6]=p*u+g,r[10]=d-_*u}else if(t.order==="XZY"){let d=s*l,p=s*h,g=o*l,_=o*h;r[0]=l*c,r[4]=-u,r[8]=h*c,r[1]=d*u+_,r[5]=s*c,r[9]=p*u-g,r[2]=g*u-p,r[6]=o*c,r[10]=_*u+d}return r[3]=0,r[7]=0,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Au,t,Cu)}lookAt(t,r,i){let a=this.elements;return We.subVectors(t,r),We.lengthSq()===0&&(We.z=1),We.normalize(),zn.crossVectors(i,We),zn.lengthSq()===0&&(Math.abs(i.z)===1?We.x+=1e-4:We.z+=1e-4,We.normalize(),zn.crossVectors(i,We)),zn.normalize(),Ws.crossVectors(We,zn),a[0]=zn.x,a[4]=Ws.x,a[8]=We.x,a[1]=zn.y,a[5]=Ws.y,a[9]=We.y,a[2]=zn.z,a[6]=Ws.z,a[10]=We.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,r){let i=t.elements,a=r.elements,n=this.elements,s=i[0],o=i[4],l=i[8],h=i[12],c=i[1],u=i[5],d=i[9],p=i[13],g=i[2],_=i[6],m=i[10],f=i[14],w=i[3],v=i[7],M=i[11],F=i[15],A=a[0],R=a[4],z=a[8],y=a[12],S=a[1],P=a[5],O=a[9],D=a[13],V=a[2],J=a[6],K=a[10],oe=a[14],X=a[3],Ve=a[7],it=a[11],pt=a[15];return n[0]=s*A+o*S+l*V+h*X,n[4]=s*R+o*P+l*J+h*Ve,n[8]=s*z+o*O+l*K+h*it,n[12]=s*y+o*D+l*oe+h*pt,n[1]=c*A+u*S+d*V+p*X,n[5]=c*R+u*P+d*J+p*Ve,n[9]=c*z+u*O+d*K+p*it,n[13]=c*y+u*D+d*oe+p*pt,n[2]=g*A+_*S+m*V+f*X,n[6]=g*R+_*P+m*J+f*Ve,n[10]=g*z+_*O+m*K+f*it,n[14]=g*y+_*D+m*oe+f*pt,n[3]=w*A+v*S+M*V+F*X,n[7]=w*R+v*P+M*J+F*Ve,n[11]=w*z+v*O+M*K+F*it,n[15]=w*y+v*D+M*oe+F*pt,this}multiplyScalar(t){let r=this.elements;return r[0]*=t,r[4]*=t,r[8]*=t,r[12]*=t,r[1]*=t,r[5]*=t,r[9]*=t,r[13]*=t,r[2]*=t,r[6]*=t,r[10]*=t,r[14]*=t,r[3]*=t,r[7]*=t,r[11]*=t,r[15]*=t,this}determinant(){let t=this.elements,r=t[0],i=t[4],a=t[8],n=t[12],s=t[1],o=t[5],l=t[9],h=t[13],c=t[2],u=t[6],d=t[10],p=t[14],g=t[3],_=t[7],m=t[11],f=t[15];return g*(+n*l*u-a*h*u-n*o*d+i*h*d+a*o*p-i*l*p)+_*(+r*l*p-r*h*d+n*s*d-a*s*p+a*h*c-n*l*c)+m*(+r*h*u-r*o*p-n*s*u+i*s*p+n*o*c-i*h*c)+f*(-a*o*c-r*l*u+r*o*d+a*s*u-i*s*d+i*l*c)}transpose(){let t=this.elements,r;return r=t[1],t[1]=t[4],t[4]=r,r=t[2],t[2]=t[8],t[8]=r,r=t[6],t[6]=t[9],t[9]=r,r=t[3],t[3]=t[12],t[12]=r,r=t[7],t[7]=t[13],t[13]=r,r=t[11],t[11]=t[14],t[14]=r,this}setPosition(t,r,i){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=r,a[14]=i),this}invert(){let t=this.elements,r=t[0],i=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=t[9],d=t[10],p=t[11],g=t[12],_=t[13],m=t[14],f=t[15],w=u*m*h-_*d*h+_*l*p-o*m*p-u*l*f+o*d*f,v=g*d*h-c*m*h-g*l*p+s*m*p+c*l*f-s*d*f,M=c*_*h-g*u*h+g*o*p-s*_*p-c*o*f+s*u*f,F=g*u*l-c*_*l-g*o*d+s*_*d+c*o*m-s*u*m,A=r*w+i*v+a*M+n*F;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/A;return t[0]=w*R,t[1]=(_*d*n-u*m*n-_*a*p+i*m*p+u*a*f-i*d*f)*R,t[2]=(o*m*n-_*l*n+_*a*h-i*m*h-o*a*f+i*l*f)*R,t[3]=(u*l*n-o*d*n-u*a*h+i*d*h+o*a*p-i*l*p)*R,t[4]=v*R,t[5]=(c*m*n-g*d*n+g*a*p-r*m*p-c*a*f+r*d*f)*R,t[6]=(g*l*n-s*m*n-g*a*h+r*m*h+s*a*f-r*l*f)*R,t[7]=(s*d*n-c*l*n+c*a*h-r*d*h-s*a*p+r*l*p)*R,t[8]=M*R,t[9]=(g*u*n-c*_*n-g*i*p+r*_*p+c*i*f-r*u*f)*R,t[10]=(s*_*n-g*o*n+g*i*h-r*_*h-s*i*f+r*o*f)*R,t[11]=(c*o*n-s*u*n-c*i*h+r*u*h+s*i*p-r*o*p)*R,t[12]=F*R,t[13]=(c*_*a-g*u*a+g*i*d-r*_*d-c*i*m+r*u*m)*R,t[14]=(g*o*a-s*_*a-g*i*l+r*_*l+s*i*m-r*o*m)*R,t[15]=(s*u*a-c*o*a+c*i*l-r*u*l-s*i*d+r*o*d)*R,this}scale(t){let r=this.elements,i=t.x,a=t.y,n=t.z;return r[0]*=i,r[4]*=a,r[8]*=n,r[1]*=i,r[5]*=a,r[9]*=n,r[2]*=i,r[6]*=a,r[10]*=n,r[3]*=i,r[7]*=a,r[11]*=n,this}getMaxScaleOnAxis(){let t=this.elements,r=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(r,i,a))}makeTranslation(t,r,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,r,0,0,1,i,0,0,0,1),this}makeRotationX(t){let r=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,r,-i,0,0,i,r,0,0,0,0,1),this}makeRotationY(t){let r=Math.cos(t),i=Math.sin(t);return this.set(r,0,i,0,0,1,0,0,-i,0,r,0,0,0,0,1),this}makeRotationZ(t){let r=Math.cos(t),i=Math.sin(t);return this.set(r,-i,0,0,i,r,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,r){let i=Math.cos(r),a=Math.sin(r),n=1-i,s=t.x,o=t.y,l=t.z,h=n*s,c=n*o;return this.set(h*s+i,h*o-a*l,h*l+a*o,0,h*o+a*l,c*o+i,c*l-a*s,0,h*l-a*o,c*l+a*s,n*l*l+i,0,0,0,0,1),this}makeScale(t,r,i){return this.set(t,0,0,0,0,r,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,r,i,a,n,s){return this.set(1,i,n,0,t,1,s,0,r,a,1,0,0,0,0,1),this}compose(t,r,i){let a=this.elements,n=r._x,s=r._y,o=r._z,l=r._w,h=n+n,c=s+s,u=o+o,d=n*h,p=n*c,g=n*u,_=s*c,m=s*u,f=o*u,w=l*h,v=l*c,M=l*u,F=i.x,A=i.y,R=i.z;return a[0]=(1-(_+f))*F,a[1]=(p+M)*F,a[2]=(g-v)*F,a[3]=0,a[4]=(p-M)*A,a[5]=(1-(d+f))*A,a[6]=(m+w)*A,a[7]=0,a[8]=(g+v)*R,a[9]=(m-w)*R,a[10]=(1-(d+_))*R,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,r,i){let a=this.elements,n=Ci.set(a[0],a[1],a[2]).length(),s=Ci.set(a[4],a[5],a[6]).length(),o=Ci.set(a[8],a[9],a[10]).length();this.determinant()<0&&(n=-n),t.x=a[12],t.y=a[13],t.z=a[14],en.copy(this);let l=1/n,h=1/s,c=1/o;return en.elements[0]*=l,en.elements[1]*=l,en.elements[2]*=l,en.elements[4]*=h,en.elements[5]*=h,en.elements[6]*=h,en.elements[8]*=c,en.elements[9]*=c,en.elements[10]*=c,r.setFromRotationMatrix(en),i.x=n,i.y=s,i.z=o,this}makePerspective(t,r,i,a,n,s,o=Tn){let l=this.elements,h=2*n/(r-t),c=2*n/(i-a),u=(r+t)/(r-t),d=(i+a)/(i-a),p,g;if(o===Tn)p=-(s+n)/(s-n),g=-2*s*n/(s-n);else if(o===gr)p=-s/(s-n),g=-s*n/(s-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=c,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,r,i,a,n,s,o=Tn){let l=this.elements,h=1/(r-t),c=1/(i-a),u=1/(s-n),d=(r+t)*h,p=(i+a)*c,g,_;if(o===Tn)g=(s+n)*u,_=-2*u;else if(o===gr)g=n*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let r=this.elements,i=t.elements;for(let a=0;a<16;a++)if(r[a]!==i[a])return!1;return!0}fromArray(t,r=0){for(let i=0;i<16;i++)this.elements[i]=t[i+r];return this}toArray(t=[],r=0){let i=this.elements;return t[r]=i[0],t[r+1]=i[1],t[r+2]=i[2],t[r+3]=i[3],t[r+4]=i[4],t[r+5]=i[5],t[r+6]=i[6],t[r+7]=i[7],t[r+8]=i[8],t[r+9]=i[9],t[r+10]=i[10],t[r+11]=i[11],t[r+12]=i[12],t[r+13]=i[13],t[r+14]=i[14],t[r+15]=i[15],t}},Ci=new B,en=new re,Au=new B(0,0,0),Cu=new B(1,1,1),zn=new B,Ws=new B,We=new B,Zl=new re,$l=new pn,$e=class T0{constructor(t=0,r=0,i=0,a=T0.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=r,this._z=i,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,r,i,a=this._order){return this._x=t,this._y=r,this._z=i,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,r=this._order,i=!0){let a=t.elements,n=a[0],s=a[4],o=a[8],l=a[1],h=a[5],c=a[9],u=a[2],d=a[6],p=a[10];switch(r){case"XYZ":this._y=Math.asin(Ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-s,n)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ee(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,n),this._z=0);break;case"ZXY":this._x=Math.asin(Ee(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-s,h)):(this._y=0,this._z=Math.atan2(l,n));break;case"ZYX":this._y=Math.asin(-Ee(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,n)):(this._x=0,this._z=Math.atan2(-s,h));break;case"YZX":this._z=Math.asin(Ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,n)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ee(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,n)):(this._x=Math.atan2(-c,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+r)}return this._order=r,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,r,i){return Zl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Zl,r,i)}setFromVector3(t,r=this._order){return this.set(t.x,t.y,t.z,r)}reorder(t){return $l.setFromEuler(this),this.setFromQuaternion($l,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],r=0){return t[r]=this._x,t[r+1]=this._y,t[r+2]=this._z,t[r+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}},$e.DEFAULT_ORDER="XYZ",Cs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ru=0,Jl=new B,Ri=new pn,Mn=new re,Xs=new B,gs=new B,Iu=new B,Pu=new pn,Kl=new B(1,0,0),Ql=new B(0,1,0),jl=new B(0,0,1),tc={type:"added"},Lu={type:"removed"},Ii={type:"childadded",child:null},ma={type:"childremoved",child:null},Be=class us extends qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ru++}),this.uuid=is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=us.DEFAULT_UP.clone();let t=new B,r=new $e,i=new pn,a=new B(1,1,1);function n(){i.setFromEuler(r,!1)}function s(){r.setFromQuaternion(i,void 0,!1)}r._onChange(n),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:r},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new re},normalMatrix:{value:new jt}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=us.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=us.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,r){this.quaternion.setFromAxisAngle(t,r)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,r){return Ri.setFromAxisAngle(t,r),this.quaternion.multiply(Ri),this}rotateOnWorldAxis(t,r){return Ri.setFromAxisAngle(t,r),this.quaternion.premultiply(Ri),this}rotateX(t){return this.rotateOnAxis(Kl,t)}rotateY(t){return this.rotateOnAxis(Ql,t)}rotateZ(t){return this.rotateOnAxis(jl,t)}translateOnAxis(t,r){return Jl.copy(t).applyQuaternion(this.quaternion),this.position.add(Jl.multiplyScalar(r)),this}translateX(t){return this.translateOnAxis(Kl,t)}translateY(t){return this.translateOnAxis(Ql,t)}translateZ(t){return this.translateOnAxis(jl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Mn.copy(this.matrixWorld).invert())}lookAt(t,r,i){t.isVector3?Xs.copy(t):Xs.set(t,r,i);let a=this.parent;this.updateWorldMatrix(!0,!1),gs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mn.lookAt(gs,Xs,this.up):Mn.lookAt(Xs,gs,this.up),this.quaternion.setFromRotationMatrix(Mn),a&&(Mn.extractRotation(a.matrixWorld),Ri.setFromRotationMatrix(Mn),this.quaternion.premultiply(Ri.invert()))}add(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.add(arguments[r]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(tc),Ii.child=t,this.dispatchEvent(Ii),Ii.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let r=this.children.indexOf(t);return r!==-1&&(t.parent=null,this.children.splice(r,1),t.dispatchEvent(Lu),ma.child=t,this.dispatchEvent(ma),ma.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Mn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Mn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Mn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(tc),Ii.child=t,this.dispatchEvent(Ii),Ii.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,r){if(this[t]===r)return this;for(let i=0,a=this.children.length;i<a;i++){let n=this.children[i].getObjectByProperty(t,r);if(n!==void 0)return n}}getObjectsByProperty(t,r,i=[]){this[t]===r&&i.push(this);let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].getObjectsByProperty(t,r,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,t,Iu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,Pu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let r=this.matrixWorld.elements;return t.set(r[8],r[9],r[10]).normalize()}raycast(){}traverse(t){t(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].traverseVisible(t)}traverseAncestors(t){let r=this.parent;r!==null&&(t(r),r.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].updateMatrixWorld(t)}updateWorldMatrix(t,r){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),r===!0){let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].updateWorldMatrix(!1,!0)}}toJSON(t){let r=t===void 0||typeof t=="string",i={};r&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.visibility=this._visibility,a.active=this._active,a.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.geometryCount=this._geometryCount,a.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere={center:a.boundingSphere.center.toArray(),radius:a.boundingSphere.radius}),this.boundingBox!==null&&(a.boundingBox={min:a.boundingBox.min.toArray(),max:a.boundingBox.max.toArray()}));function n(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=n(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let u=l[h];n(t.shapes,u)}else n(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(n(t.materials,this.material[l]));a.material=o}else a.material=n(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(n(t.animations,l))}}if(r){let o=s(t.geometries),l=s(t.materials),h=s(t.textures),c=s(t.images),u=s(t.shapes),d=s(t.skeletons),p=s(t.animations),g=s(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),c.length>0&&(i.images=c),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=a,i;function s(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,r=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),r===!0)for(let i=0;i<t.children.length;i++){let a=t.children[i];this.add(a.clone())}return this}},Be.DEFAULT_UP=new B(0,1,0),Be.DEFAULT_MATRIX_AUTO_UPDATE=!0,Be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0,nn=new B,Sn=new B,ga=new B,bn=new B,Pi=new B,Li=new B,ec=new B,xa=new B,_a=new B,va=new B,ya=new ue,Ma=new ue,Sa=new ue,ai=class Un{constructor(t=new B,r=new B,i=new B){this.a=t,this.b=r,this.c=i}static getNormal(t,r,i,a){a.subVectors(i,r),nn.subVectors(t,r),a.cross(nn);let n=a.lengthSq();return n>0?a.multiplyScalar(1/Math.sqrt(n)):a.set(0,0,0)}static getBarycoord(t,r,i,a,n){nn.subVectors(a,r),Sn.subVectors(i,r),ga.subVectors(t,r);let s=nn.dot(nn),o=nn.dot(Sn),l=nn.dot(ga),h=Sn.dot(Sn),c=Sn.dot(ga),u=s*h-o*o;if(u===0)return n.set(0,0,0),null;let d=1/u,p=(h*l-o*c)*d,g=(s*c-o*l)*d;return n.set(1-p-g,g,p)}static containsPoint(t,r,i,a){return this.getBarycoord(t,r,i,a,bn)===null?!1:bn.x>=0&&bn.y>=0&&bn.x+bn.y<=1}static getInterpolation(t,r,i,a,n,s,o,l){return this.getBarycoord(t,r,i,a,bn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(n,bn.x),l.addScaledVector(s,bn.y),l.addScaledVector(o,bn.z),l)}static getInterpolatedAttribute(t,r,i,a,n,s){return ya.setScalar(0),Ma.setScalar(0),Sa.setScalar(0),ya.fromBufferAttribute(t,r),Ma.fromBufferAttribute(t,i),Sa.fromBufferAttribute(t,a),s.setScalar(0),s.addScaledVector(ya,n.x),s.addScaledVector(Ma,n.y),s.addScaledVector(Sa,n.z),s}static isFrontFacing(t,r,i,a){return nn.subVectors(i,r),Sn.subVectors(t,r),nn.cross(Sn).dot(a)<0}set(t,r,i){return this.a.copy(t),this.b.copy(r),this.c.copy(i),this}setFromPointsAndIndices(t,r,i,a){return this.a.copy(t[r]),this.b.copy(t[i]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,r,i,a){return this.a.fromBufferAttribute(t,r),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return nn.subVectors(this.c,this.b),Sn.subVectors(this.a,this.b),nn.cross(Sn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Un.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,r){return Un.getBarycoord(t,this.a,this.b,this.c,r)}getInterpolation(t,r,i,a,n){return Un.getInterpolation(t,this.a,this.b,this.c,r,i,a,n)}containsPoint(t){return Un.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Un.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,r){let i=this.a,a=this.b,n=this.c,s,o;Pi.subVectors(a,i),Li.subVectors(n,i),xa.subVectors(t,i);let l=Pi.dot(xa),h=Li.dot(xa);if(l<=0&&h<=0)return r.copy(i);_a.subVectors(t,a);let c=Pi.dot(_a),u=Li.dot(_a);if(c>=0&&u<=c)return r.copy(a);let d=l*u-c*h;if(d<=0&&l>=0&&c<=0)return s=l/(l-c),r.copy(i).addScaledVector(Pi,s);va.subVectors(t,n);let p=Pi.dot(va),g=Li.dot(va);if(g>=0&&p<=g)return r.copy(n);let _=p*h-l*g;if(_<=0&&h>=0&&g<=0)return o=h/(h-g),r.copy(i).addScaledVector(Li,o);let m=c*g-p*u;if(m<=0&&u-c>=0&&p-g>=0)return ec.subVectors(n,a),o=(u-c)/(u-c+(p-g)),r.copy(a).addScaledVector(ec,o);let f=1/(m+_+d);return s=_*f,o=d*f,r.copy(i).addScaledVector(Pi,s).addScaledVector(Li,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ih={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},kn={h:0,s:0,l:0},qs={h:0,s:0,l:0},te=class{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ce){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ie.toWorkingColorSpace(this,t),this}setRGB(e,t,r,i=ie.workingColorSpace){return this.r=e,this.g=t,this.b=r,ie.toWorkingColorSpace(this,i),this}setHSL(e,t,r,i=ie.workingColorSpace){if(e=vu(e,1),t=Ee(t,0,1),r=Ee(r,0,1),t===0)this.r=this.g=this.b=r;else{let a=r<=.5?r*(1+t):r+t-r*t,n=2*r-a;this.r=ba(n,a,e+1/3),this.g=ba(n,a,e),this.b=ba(n,a,e-1/3)}return ie.toWorkingColorSpace(this,i),this}setStyle(e,t=Ce){function r(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,n=i[1],s=i[2];switch(n){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return r(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return r(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return r(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=i[1],n=a.length;if(n===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(n===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ce){let r=ih[e.toLowerCase()];return r!==void 0?this.setHex(r,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=En(e.r),this.g=En(e.g),this.b=En(e.b),this}copyLinearToSRGB(e){return this.r=Hi(e.r),this.g=Hi(e.g),this.b=Hi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ce){return ie.fromWorkingColorSpace(Pe.copy(this),e),Math.round(Ee(Pe.r*255,0,255))*65536+Math.round(Ee(Pe.g*255,0,255))*256+Math.round(Ee(Pe.b*255,0,255))}getHexString(e=Ce){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ie.workingColorSpace){ie.fromWorkingColorSpace(Pe.copy(this),t);let r=Pe.r,i=Pe.g,a=Pe.b,n=Math.max(r,i,a),s=Math.min(r,i,a),o,l,h=(s+n)/2;if(s===n)o=0,l=0;else{let c=n-s;switch(l=h<=.5?c/(n+s):c/(2-n-s),n){case r:o=(i-a)/c+(i<a?6:0);break;case i:o=(a-r)/c+2;break;case a:o=(r-i)/c+4;break}o/=6}return e.h=o,e.s=l,e.l=h,e}getRGB(e,t=ie.workingColorSpace){return ie.fromWorkingColorSpace(Pe.copy(this),t),e.r=Pe.r,e.g=Pe.g,e.b=Pe.b,e}getStyle(e=Ce){ie.fromWorkingColorSpace(Pe.copy(this),e);let t=Pe.r,r=Pe.g,i=Pe.b;return e!==Ce?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(i*255)})`}offsetHSL(e,t,r){return this.getHSL(kn),this.setHSL(kn.h+e,kn.s+t,kn.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(kn),e.getHSL(qs);let r=aa(kn.h,qs.h,t),i=aa(kn.s,qs.s,t),a=aa(kn.l,qs.l,t);return this.setHSL(r,i,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,r=this.g,i=this.b,a=e.elements;return this.r=a[0]*t+a[3]*r+a[6]*i,this.g=a[1]*t+a[4]*r+a[7]*i,this.b=a[2]*t+a[5]*r+a[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pe=new te,te.NAMES=ih,Du=0,Zn=class extends qn{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Du++}),this.uuid=is(),this.name="",this.blending=ki,this.side=Xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ba,this.blendDst=za,this.blendEquation=ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=Wi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bi,this.stencilZFail=bi,this.stencilZPass=bi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let r=e[t];if(r===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(r):i&&i.isVector3&&r&&r.isVector3?i.copy(r):this[t]=r}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==ki&&(r.blending=this.blending),this.side!==Xn&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Ba&&(r.blendSrc=this.blendSrc),this.blendDst!==za&&(r.blendDst=this.blendDst),this.blendEquation!==ri&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==Wi&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bl&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==bi&&(r.stencilFail=this.stencilFail),this.stencilZFail!==bi&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==bi&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function i(a){let n=[];for(let s in a){let o=a[s];delete o.metadata,n.push(o)}return n}if(t){let a=i(e.textures),n=i(e.images);a.length>0&&(r.textures=a),n.length>0&&(r.images=n)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,r=null;if(t!==null){let i=t.length;r=new Array(i);for(let a=0;a!==i;++a)r[a]=t[a].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Je=class extends Zn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $e,this.combine=Gc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Me=new B,Ys=new St,ve=class{constructor(e,t,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=zl,this.updateRanges=[],this.gpuType=fn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let i=0,a=this.itemSize;i<a;i++)this.array[e+i]=t.array[r+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)Ys.fromBufferAttribute(this,t),Ys.applyMatrix3(e),this.setXY(t,Ys.x,Ys.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)Me.fromBufferAttribute(this,t),Me.applyMatrix3(e),this.setXYZ(t,Me.x,Me.y,Me.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)Me.fromBufferAttribute(this,t),Me.applyMatrix4(e),this.setXYZ(t,Me.x,Me.y,Me.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)Me.fromBufferAttribute(this,t),Me.applyNormalMatrix(e),this.setXYZ(t,Me.x,Me.y,Me.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)Me.fromBufferAttribute(this,t),Me.transformDirection(e),this.setXYZ(t,Me.x,Me.y,Me.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=fs(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=Fe(r,this.array)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=fs(t,this.array)),t}setX(e,t){return this.normalized&&(t=Fe(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=fs(t,this.array)),t}setY(e,t){return this.normalized&&(t=Fe(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=fs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Fe(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=fs(t,this.array)),t}setW(e,t){return this.normalized&&(t=Fe(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=Fe(t,this.array),r=Fe(r,this.array)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,i){return e*=this.itemSize,this.normalized&&(t=Fe(t,this.array),r=Fe(r,this.array),i=Fe(i,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=i,this}setXYZW(e,t,r,i,a){return e*=this.itemSize,this.normalized&&(t=Fe(t,this.array),r=Fe(r,this.array),i=Fe(i,this.array),a=Fe(a,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=i,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==zl&&(e.usage=this.usage),e}},yr=class extends ve{constructor(e,t,r){super(new Uint16Array(e),t,r)}},Mr=class extends ve{constructor(e,t,r){super(new Uint32Array(e),t,r)}},de=class extends ve{constructor(e,t,r){super(new Float32Array(e),t,r)}},Uu=0,Ze=new re,wa=new Be,Di=new B,Xe=new an,xs=new an,Te=new B,Ae=class b0 extends qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Uu++}),this.uuid=is(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(nh(t)?Mr:yr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,r){return this.attributes[t]=r,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,r,i=0){this.groups.push({start:t,count:r,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,r){this.drawRange.start=t,this.drawRange.count=r}applyMatrix4(t){let r=this.attributes.position;r!==void 0&&(r.applyMatrix4(t),r.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let n=new jt().getNormalMatrix(t);i.applyNormalMatrix(n),i.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ze.makeRotationFromQuaternion(t),this.applyMatrix4(Ze),this}rotateX(t){return Ze.makeRotationX(t),this.applyMatrix4(Ze),this}rotateY(t){return Ze.makeRotationY(t),this.applyMatrix4(Ze),this}rotateZ(t){return Ze.makeRotationZ(t),this.applyMatrix4(Ze),this}translate(t,r,i){return Ze.makeTranslation(t,r,i),this.applyMatrix4(Ze),this}scale(t,r,i){return Ze.makeScale(t,r,i),this.applyMatrix4(Ze),this}lookAt(t){return wa.lookAt(t),wa.updateMatrix(),this.applyMatrix4(wa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Di).negate(),this.translate(Di.x,Di.y,Di.z),this}setFromPoints(t){let r=this.getAttribute("position");if(r===void 0){let i=[];for(let a=0,n=t.length;a<n;a++){let s=t[a];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new de(i,3))}else{for(let i=0,a=r.count;i<a;i++){let n=t[i];r.setXYZ(i,n.x,n.y,n.z||0)}t.length>r.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),r.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new an);let t=this.attributes.position,r=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),r)for(let i=0,a=r.length;i<a;i++){let n=r[i];Xe.setFromBufferAttribute(n),this.morphTargetsRelative?(Te.addVectors(this.boundingBox.min,Xe.min),this.boundingBox.expandByPoint(Te),Te.addVectors(this.boundingBox.max,Xe.max),this.boundingBox.expandByPoint(Te)):(this.boundingBox.expandByPoint(Xe.min),this.boundingBox.expandByPoint(Xe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new di);let t=this.attributes.position,r=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let i=this.boundingSphere.center;if(Xe.setFromBufferAttribute(t),r)for(let n=0,s=r.length;n<s;n++){let o=r[n];xs.setFromBufferAttribute(o),this.morphTargetsRelative?(Te.addVectors(Xe.min,xs.min),Xe.expandByPoint(Te),Te.addVectors(Xe.max,xs.max),Xe.expandByPoint(Te)):(Xe.expandByPoint(xs.min),Xe.expandByPoint(xs.max))}Xe.getCenter(i);let a=0;for(let n=0,s=t.count;n<s;n++)Te.fromBufferAttribute(t,n),a=Math.max(a,i.distanceToSquared(Te));if(r)for(let n=0,s=r.length;n<s;n++){let o=r[n],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)Te.fromBufferAttribute(o,h),l&&(Di.fromBufferAttribute(t,h),Te.add(Di)),a=Math.max(a,i.distanceToSquared(Te))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,r=this.attributes;if(t===null||r.position===void 0||r.normal===void 0||r.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=r.position,a=r.normal,n=r.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ve(new Float32Array(4*i.count),4));let s=this.getAttribute("tangent"),o=[],l=[];for(let z=0;z<i.count;z++)o[z]=new B,l[z]=new B;let h=new B,c=new B,u=new B,d=new St,p=new St,g=new St,_=new B,m=new B;function f(z,y,S){h.fromBufferAttribute(i,z),c.fromBufferAttribute(i,y),u.fromBufferAttribute(i,S),d.fromBufferAttribute(n,z),p.fromBufferAttribute(n,y),g.fromBufferAttribute(n,S),c.sub(h),u.sub(h),p.sub(d),g.sub(d);let P=1/(p.x*g.y-g.x*p.y);isFinite(P)&&(_.copy(c).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(P),m.copy(u).multiplyScalar(p.x).addScaledVector(c,-g.x).multiplyScalar(P),o[z].add(_),o[y].add(_),o[S].add(_),l[z].add(m),l[y].add(m),l[S].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let z=0,y=w.length;z<y;++z){let S=w[z],P=S.start,O=S.count;for(let D=P,V=P+O;D<V;D+=3)f(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let v=new B,M=new B,F=new B,A=new B;function R(z){F.fromBufferAttribute(a,z),A.copy(F);let y=o[z];v.copy(y),v.sub(F.multiplyScalar(F.dot(y))).normalize(),M.crossVectors(A,y);let S=M.dot(l[z])<0?-1:1;s.setXYZW(z,v.x,v.y,v.z,S)}for(let z=0,y=w.length;z<y;++z){let S=w[z],P=S.start,O=S.count;for(let D=P,V=P+O;D<V;D+=3)R(t.getX(D+0)),R(t.getX(D+1)),R(t.getX(D+2))}}computeVertexNormals(){let t=this.index,r=this.getAttribute("position");if(r!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ve(new Float32Array(r.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let a=new B,n=new B,s=new B,o=new B,l=new B,h=new B,c=new B,u=new B;if(t)for(let d=0,p=t.count;d<p;d+=3){let g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);a.fromBufferAttribute(r,g),n.fromBufferAttribute(r,_),s.fromBufferAttribute(r,m),c.subVectors(s,n),u.subVectors(a,n),c.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),h.fromBufferAttribute(i,m),o.add(c),l.add(c),h.add(c),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,h.x,h.y,h.z)}else for(let d=0,p=r.count;d<p;d+=3)a.fromBufferAttribute(r,d+0),n.fromBufferAttribute(r,d+1),s.fromBufferAttribute(r,d+2),c.subVectors(s,n),u.subVectors(a,n),c.cross(u),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let r=0,i=t.count;r<i;r++)Te.fromBufferAttribute(t,r),Te.normalize(),t.setXYZ(r,Te.x,Te.y,Te.z)}toNonIndexed(){function t(o,l){let h=o.array,c=o.itemSize,u=o.normalized,d=new h.constructor(l.length*c),p=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*c;for(let f=0;f<c;f++)d[g++]=h[p++]}return new ve(d,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let r=new b0,i=this.index.array,a=this.attributes;for(let o in a){let l=a[o],h=t(l,i);r.setAttribute(o,h)}let n=this.morphAttributes;for(let o in n){let l=[],h=n[o];for(let c=0,u=h.length;c<u;c++){let d=h[c],p=t(d,i);l.push(p)}r.morphAttributes[o]=l}r.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let h=s[o];r.addGroup(h.start,h.count,h.materialIndex)}return r}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let r=this.index;r!==null&&(t.data.index={type:r.array.constructor.name,array:Array.prototype.slice.call(r.array)});let i=this.attributes;for(let l in i){let h=i[l];t.data.attributes[l]=h.toJSON(t.data)}let a={},n=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let u=0,d=h.length;u<d;u++){let p=h[u];c.push(p.toJSON(t.data))}c.length>0&&(a[l]=c,n=!0)}n&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let r={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(r));let a=t.attributes;for(let h in a){let c=a[h];this.setAttribute(h,c.clone(r))}let n=t.morphAttributes;for(let h in n){let c=[],u=n[h];for(let d=0,p=u.length;d<p;d++)c.push(u[d].clone(r));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let h=0,c=s.length;h<c;h++){let u=s[h];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},nc=new re,ti=new Yn,Zs=new di,ic=new B,$s=new B,Js=new B,Ks=new B,Ta=new B,Qs=new B,sc=new B,js=new B,ee=class extends Be{constructor(e=new Ae,t=new Je){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let r=e[t[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,a=r.length;i<a;i++){let n=r[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=i}}}}getVertexPosition(e,t){let r=this.geometry,i=r.attributes.position,a=r.morphAttributes.position,n=r.morphTargetsRelative;t.fromBufferAttribute(i,e);let s=this.morphTargetInfluences;if(a&&s){Qs.set(0,0,0);for(let o=0,l=a.length;o<l;o++){let h=s[o],c=a[o];h!==0&&(Ta.fromBufferAttribute(c,e),n?Qs.addScaledVector(Ta,h):Qs.addScaledVector(Ta.sub(t),h))}t.add(Qs)}return t}raycast(e,t){let r=this.geometry,i=this.material,a=this.matrixWorld;i!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),Zs.copy(r.boundingSphere),Zs.applyMatrix4(a),ti.copy(e.ray).recast(e.near),!(Zs.containsPoint(ti.origin)===!1&&(ti.intersectSphere(Zs,ic)===null||ti.origin.distanceToSquared(ic)>(e.far-e.near)**2))&&(nc.copy(a).invert(),ti.copy(e.ray).applyMatrix4(nc),!(r.boundingBox!==null&&ti.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,ti)))}_computeIntersections(e,t,r){let i,a=this.geometry,n=this.material,s=a.index,o=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,c=a.attributes.normal,u=a.groups,d=a.drawRange;if(s!==null)if(Array.isArray(n))for(let p=0,g=u.length;p<g;p++){let _=u[p],m=n[_.materialIndex],f=Math.max(_.start,d.start),w=Math.min(s.count,Math.min(_.start+_.count,d.start+d.count));for(let v=f,M=w;v<M;v+=3){let F=s.getX(v),A=s.getX(v+1),R=s.getX(v+2);i=tr(this,m,e,r,l,h,c,F,A,R),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=_.materialIndex,t.push(i))}}else{let p=Math.max(0,d.start),g=Math.min(s.count,d.start+d.count);for(let _=p,m=g;_<m;_+=3){let f=s.getX(_),w=s.getX(_+1),v=s.getX(_+2);i=tr(this,n,e,r,l,h,c,f,w,v),i&&(i.faceIndex=Math.floor(_/3),t.push(i))}}else if(o!==void 0)if(Array.isArray(n))for(let p=0,g=u.length;p<g;p++){let _=u[p],m=n[_.materialIndex],f=Math.max(_.start,d.start),w=Math.min(o.count,Math.min(_.start+_.count,d.start+d.count));for(let v=f,M=w;v<M;v+=3){let F=v,A=v+1,R=v+2;i=tr(this,m,e,r,l,h,c,F,A,R),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=_.materialIndex,t.push(i))}}else{let p=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let _=p,m=g;_<m;_+=3){let f=_,w=_+1,v=_+2;i=tr(this,n,e,r,l,h,c,f,w,v),i&&(i.faceIndex=Math.floor(_/3),t.push(i))}}}},on=class w0 extends Ae{constructor(t=1,r=1,i=1,a=1,n=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:r,depth:i,widthSegments:a,heightSegments:n,depthSegments:s};let o=this;a=Math.floor(a),n=Math.floor(n),s=Math.floor(s);let l=[],h=[],c=[],u=[],d=0,p=0;g("z","y","x",-1,-1,i,r,t,s,n,0),g("z","y","x",1,-1,i,r,-t,s,n,1),g("x","z","y",1,1,t,i,r,a,s,2),g("x","z","y",1,-1,t,i,-r,a,s,3),g("x","y","z",1,-1,t,r,i,a,n,4),g("x","y","z",-1,-1,t,r,-i,a,n,5),this.setIndex(l),this.setAttribute("position",new de(h,3)),this.setAttribute("normal",new de(c,3)),this.setAttribute("uv",new de(u,2));function g(_,m,f,w,v,M,F,A,R,z,y){let S=M/R,P=F/z,O=M/2,D=F/2,V=A/2,J=R+1,K=z+1,oe=0,X=0,Ve=new B;for(let it=0;it<K;it++){let pt=it*P-D;for(let at=0;at<J;at++){let q=at*S-O;Ve[_]=q*w,Ve[m]=pt*v,Ve[f]=V,h.push(Ve.x,Ve.y,Ve.z),Ve[_]=0,Ve[m]=0,Ve[f]=A>0?1:-1,c.push(Ve.x,Ve.y,Ve.z),u.push(at/R),u.push(1-it/z),oe+=1}}for(let it=0;it<z;it++)for(let pt=0;pt<R;pt++){let at=d+pt+J*it,q=d+pt+J*(it+1),ye=d+(pt+1)+J*(it+1),Ye=d+(pt+1)+J*it;l.push(at,q,Ye),l.push(q,ye,Ye),X+=6}o.addGroup(p,X,y),p+=X,d+=oe}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new w0(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ou={clone:$i,merge:Ne},Bu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mn=class extends Zn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bu,this.fragmentShader=zu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$i(e.uniforms),this.uniformsGroups=Fu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let r={};for(let i in this.extensions)this.extensions[i]===!0&&(r[i]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}},Sr=class extends Be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=Tn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Vn=new B,rc=new St,ac=new St,Re=class extends Sr{constructor(e=50,t=1,r=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=To*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ra*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return To*2*Math.atan(Math.tan(ra*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){Vn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Vn.x,Vn.y).multiplyScalar(-e/Vn.z),Vn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Vn.x,Vn.y).multiplyScalar(-e/Vn.z)}getViewSize(e,t){return this.getViewBounds(e,rc,ac),t.subVectors(ac,rc)}setViewOffset(e,t,r,i,a,n){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=i,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ra*.5*this.fov)/this.zoom,r=2*t,i=this.aspect*r,a=-.5*i,n=this.view;if(this.view!==null&&this.view.enabled){let o=n.fullWidth,l=n.fullHeight;a+=n.offsetX*i/o,t-=n.offsetY*r/l,i*=n.width/o,r*=n.height/l}let s=this.filmOffset;s!==0&&(a+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+i,t,t-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ui=-90,Ni=1,Ro=class extends Be{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Re(Ui,Ni,e,t);i.layers=this.layers,this.add(i);let a=new Re(Ui,Ni,e,t);a.layers=this.layers,this.add(a);let n=new Re(Ui,Ni,e,t);n.layers=this.layers,this.add(n);let s=new Re(Ui,Ni,e,t);s.layers=this.layers,this.add(s);let o=new Re(Ui,Ni,e,t);o.layers=this.layers,this.add(o);let l=new Re(Ui,Ni,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[r,i,a,n,s,o]=t;for(let l of t)this.remove(l);if(e===Tn)r.up.set(0,1,0),r.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===gr)r.up.set(0,-1,0),r.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:r,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,n,s,o,l,h]=this.children,c=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let g=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,i),e.render(t,a),e.setRenderTarget(r,1,i),e.render(t,n),e.setRenderTarget(r,2,i),e.render(t,s),e.setRenderTarget(r,3,i),e.render(t,o),e.setRenderTarget(r,4,i),e.render(t,l),r.texture.generateMipmaps=g,e.setRenderTarget(r,5,i),e.render(t,h),e.setRenderTarget(c,u,d),e.xr.enabled=p,r.texture.needsPMREMUpdate=!0}},br=class extends De{constructor(e,t,r,i,a,n,s,o,l,h){e=e!==void 0?e:[],t=t!==void 0?t:Xi,super(e,t,r,i,a,n,s,o,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Io=class extends Cn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let r={width:e,height:e,depth:1},i=[r,r,r,r,r,r];this.texture=new br(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:dn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let r={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new on(5,5,5),a=new mn({name:"CubemapFromEquirect",uniforms:$i(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Le,blending:Gn});a.uniforms.tEquirect.value=t;let n=new ee(i,a),s=t.minFilter;return t.minFilter===ci&&(t.minFilter=dn),new Ro(1,10,this).update(e,n),t.minFilter=s,n.geometry.dispose(),n.material.dispose(),this}clear(e,t,r,i){let a=e.getRenderTarget();for(let n=0;n<6;n++)e.setRenderTarget(this,n),e.clear(t,r,i);e.setRenderTarget(a)}},Ea=new B,ku=new B,Vu=new jt,sn=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,i){return this.normal.set(e,t,r),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){let i=Ea.subVectors(r,t).cross(ku.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let r=e.delta(Ea),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return a<0||a>1?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let r=t||Vu.getNormalMatrix(e),i=this.coplanarPoint(Ea).applyMatrix4(e),a=this.normal.applyMatrix3(r).normalize();return this.constant=-i.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ei=new di,er=new B,Rs=class{constructor(e=new sn,t=new sn,r=new sn,i=new sn,a=new sn,n=new sn){this.planes=[e,t,r,i,a,n]}set(e,t,r,i,a,n){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(r),s[3].copy(i),s[4].copy(a),s[5].copy(n),this}copy(e){let t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=Tn){let r=this.planes,i=e.elements,a=i[0],n=i[1],s=i[2],o=i[3],l=i[4],h=i[5],c=i[6],u=i[7],d=i[8],p=i[9],g=i[10],_=i[11],m=i[12],f=i[13],w=i[14],v=i[15];if(r[0].setComponents(o-a,u-l,_-d,v-m).normalize(),r[1].setComponents(o+a,u+l,_+d,v+m).normalize(),r[2].setComponents(o+n,u+h,_+p,v+f).normalize(),r[3].setComponents(o-n,u-h,_-p,v-f).normalize(),r[4].setComponents(o-s,u-c,_-g,v-w).normalize(),t===Tn)r[5].setComponents(o+s,u+c,_+g,v+w).normalize();else if(t===gr)r[5].setComponents(s,c,g,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ei.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ei.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ei)}intersectsSprite(e){return ei.center.set(0,0,0),ei.radius=.7071067811865476,ei.applyMatrix4(e.matrixWorld),this.intersectsSphere(ei)}intersectsSphere(e){let t=this.planes,r=e.center,i=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(r)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let r=0;r<6;r++){let i=t[r];if(er.x=i.normal.x>0?e.max.x:e.min.x,er.y=i.normal.y>0?e.max.y:e.min.y,er.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(er)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},$n=class A0 extends Ae{constructor(t=1,r=1,i=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:r,widthSegments:i,heightSegments:a};let n=t/2,s=r/2,o=Math.floor(i),l=Math.floor(a),h=o+1,c=l+1,u=t/o,d=r/l,p=[],g=[],_=[],m=[];for(let f=0;f<c;f++){let w=f*d-s;for(let v=0;v<h;v++){let M=v*u-n;g.push(M,-w,0),_.push(0,0,1),m.push(v/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let w=0;w<o;w++){let v=w+h*f,M=w+h*(f+1),F=w+1+h*(f+1),A=w+1+h*f;p.push(v,M,A),p.push(M,F,A)}this.setIndex(p),this.setAttribute("position",new de(g,3)),this.setAttribute("normal",new de(_,3)),this.setAttribute("uv",new de(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new A0(t.width,t.height,t.widthSegments,t.heightSegments)}},Gu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wu=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Xu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$u=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Ju=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ku=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Qu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ju=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,td=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ed=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,nd=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,id=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,sd=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,rd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ad=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,od=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ld=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,cd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,hd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ud=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,dd=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,fd=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,pd=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,md=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_d=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vd="gl_FragColor = linearToOutputTexel( gl_FragColor );",yd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Md=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Sd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,bd=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,wd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Td=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ed=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ad=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Id=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Pd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ld=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dd=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ud=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Nd=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Fd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Od=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zd=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kd=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Vd=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Hd=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Gd=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Wd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$d=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Kd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Qd=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ef=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,sf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rf=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,af=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,of=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,lf=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,cf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,df=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,ff=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_f=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,vf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Mf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tf=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Ef=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Af=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Cf=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Rf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,If=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Pf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lf=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Df=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Uf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Nf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ff=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Of=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Bf=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,zf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,kf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Vf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Hf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Gf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wf=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qf=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$f=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Jf=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Kf=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Qf=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,jf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ep=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,np=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ip=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,sp=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rp=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ap=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,op=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,lp=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cp=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,hp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,up=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,dp=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fp=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,pp=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mp=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,gp=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xp=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,_p=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,vp=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,yp=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Mp=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Sp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Qt={alphahash_fragment:Gu,alphahash_pars_fragment:Wu,alphamap_fragment:Xu,alphamap_pars_fragment:qu,alphatest_fragment:Yu,alphatest_pars_fragment:Zu,aomap_fragment:$u,aomap_pars_fragment:Ju,batching_pars_vertex:Ku,batching_vertex:Qu,begin_vertex:ju,beginnormal_vertex:td,bsdfs:ed,iridescence_fragment:nd,bumpmap_pars_fragment:id,clipping_planes_fragment:sd,clipping_planes_pars_fragment:rd,clipping_planes_pars_vertex:ad,clipping_planes_vertex:od,color_fragment:ld,color_pars_fragment:cd,color_pars_vertex:hd,color_vertex:ud,common:dd,cube_uv_reflection_fragment:fd,defaultnormal_vertex:pd,displacementmap_pars_vertex:md,displacementmap_vertex:gd,emissivemap_fragment:xd,emissivemap_pars_fragment:_d,colorspace_fragment:vd,colorspace_pars_fragment:yd,envmap_fragment:Md,envmap_common_pars_fragment:Sd,envmap_pars_fragment:bd,envmap_pars_vertex:wd,envmap_physical_pars_fragment:Nd,envmap_vertex:Td,fog_vertex:Ed,fog_pars_vertex:Ad,fog_fragment:Cd,fog_pars_fragment:Rd,gradientmap_pars_fragment:Id,lightmap_pars_fragment:Pd,lights_lambert_fragment:Ld,lights_lambert_pars_fragment:Dd,lights_pars_begin:Ud,lights_toon_fragment:Fd,lights_toon_pars_fragment:Od,lights_phong_fragment:Bd,lights_phong_pars_fragment:zd,lights_physical_fragment:kd,lights_physical_pars_fragment:Vd,lights_fragment_begin:Hd,lights_fragment_maps:Gd,lights_fragment_end:Wd,logdepthbuf_fragment:Xd,logdepthbuf_pars_fragment:qd,logdepthbuf_pars_vertex:Yd,logdepthbuf_vertex:Zd,map_fragment:$d,map_pars_fragment:Jd,map_particle_fragment:Kd,map_particle_pars_fragment:Qd,metalnessmap_fragment:jd,metalnessmap_pars_fragment:tf,morphinstance_vertex:ef,morphcolor_vertex:nf,morphnormal_vertex:sf,morphtarget_pars_vertex:rf,morphtarget_vertex:af,normal_fragment_begin:of,normal_fragment_maps:lf,normal_pars_fragment:cf,normal_pars_vertex:hf,normal_vertex:uf,normalmap_pars_fragment:df,clearcoat_normal_fragment_begin:ff,clearcoat_normal_fragment_maps:pf,clearcoat_pars_fragment:mf,iridescence_pars_fragment:gf,opaque_fragment:xf,packing:_f,premultiplied_alpha_fragment:vf,project_vertex:yf,dithering_fragment:Mf,dithering_pars_fragment:Sf,roughnessmap_fragment:bf,roughnessmap_pars_fragment:wf,shadowmap_pars_fragment:Tf,shadowmap_pars_vertex:Ef,shadowmap_vertex:Af,shadowmask_pars_fragment:Cf,skinbase_vertex:Rf,skinning_pars_vertex:If,skinning_vertex:Pf,skinnormal_vertex:Lf,specularmap_fragment:Df,specularmap_pars_fragment:Uf,tonemapping_fragment:Nf,tonemapping_pars_fragment:Ff,transmission_fragment:Of,transmission_pars_fragment:Bf,uv_pars_fragment:zf,uv_pars_vertex:kf,uv_vertex:Vf,worldpos_vertex:Hf,background_vert:Gf,background_frag:Wf,backgroundCube_vert:Xf,backgroundCube_frag:qf,cube_vert:Yf,cube_frag:Zf,depth_vert:$f,depth_frag:Jf,distanceRGBA_vert:Kf,distanceRGBA_frag:Qf,equirect_vert:jf,equirect_frag:tp,linedashed_vert:ep,linedashed_frag:np,meshbasic_vert:ip,meshbasic_frag:sp,meshlambert_vert:rp,meshlambert_frag:ap,meshmatcap_vert:op,meshmatcap_frag:lp,meshnormal_vert:cp,meshnormal_frag:hp,meshphong_vert:up,meshphong_frag:dp,meshphysical_vert:fp,meshphysical_frag:pp,meshtoon_vert:mp,meshtoon_frag:gp,points_vert:xp,points_frag:_p,shadow_vert:vp,shadow_frag:yp,sprite_vert:Mp,sprite_frag:Sp},Lt={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new St(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new St(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},un={basic:{uniforms:Ne([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:Ne([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new te(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:Ne([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:Ne([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:Ne([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new te(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:Ne([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:Ne([Lt.points,Lt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:Ne([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:Ne([Lt.common,Lt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:Ne([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:Ne([Lt.sprite,Lt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:Ne([Lt.common,Lt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:Ne([Lt.lights,Lt.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}},un.physical={uniforms:Ne([un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new St(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new St},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new St},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},nr={r:0,b:0,g:0},ni=new $e,bp=new re,wr=class extends Sr{constructor(e=-1,t=1,r=1,i=-1,a=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=i,this.near=a,this.far=n,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,i,a,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=i,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,i=(this.top+this.bottom)/2,a=r-e,n=r+e,s=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,n=a+l*this.view.width,s-=h*this.view.offsetY,o=s-h*this.view.height}this.projectionMatrix.makeOrthographic(a,n,s,o,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Bi=4,oc=[.125,.215,.35,.446,.526,.582],oi=20,Aa=new wr,lc=new te,Ca=null,Ra=0,Ia=0,Pa=!1,si=(1+Math.sqrt(5))/2,Fi=1/si,cc=[new B(-si,Fi,0),new B(si,Fi,0),new B(-Fi,0,si),new B(Fi,0,si),new B(0,si,-Fi),new B(0,si,Fi),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],Ji=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,r=.1,i=100){Ca=this._renderer.getRenderTarget(),Ra=this._renderer.getActiveCubeFace(),Ia=this._renderer.getActiveMipmapLevel(),Pa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,r,i,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ca,Ra,Ia),this._renderer.xr.enabled=Pa,e.scissorTest=!1,ir(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Xi||e.mapping===qi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ca=this._renderer.getRenderTarget(),Ra=this._renderer.getActiveCubeFace(),Ia=this._renderer.getActiveMipmapLevel(),Pa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let r=t||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,r={magFilter:dn,minFilter:dn,generateMipmaps:!1,type:Fs,format:rn,colorSpace:ns,depthBuffer:!1},i=hc(e,t,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hc(e,t,r);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ip(a)),this._blurMaterial=Pp(a,e,t)}return i}_compileMaterial(e){let t=new ee(this._lodPlanes[0],e);this._renderer.compile(t,Aa)}_sceneToCubeUV(e,t,r,i){let a=new Re(90,1,t,r),n=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],o=this._renderer,l=o.autoClear,h=o.toneMapping;o.getClearColor(lc),o.toneMapping=Wn,o.autoClear=!1;let c=new Je({name:"PMREM.Background",side:Le,depthWrite:!1,depthTest:!1}),u=new ee(new on,c),d=!1,p=e.background;p?p.isColor&&(c.color.copy(p),e.background=null,d=!0):(c.color.copy(lc),d=!0);for(let g=0;g<6;g++){let _=g%3;_===0?(a.up.set(0,n[g],0),a.lookAt(s[g],0,0)):_===1?(a.up.set(0,0,n[g]),a.lookAt(0,s[g],0)):(a.up.set(0,n[g],0),a.lookAt(0,0,s[g]));let m=this._cubeSize;ir(i,_*m,g>2?m:0,m,m),o.setRenderTarget(i),d&&o.render(u,a),o.render(e,a)}u.geometry.dispose(),u.material.dispose(),o.toneMapping=h,o.autoClear=l,e.background=p}_textureToCubeUV(e,t){let r=this._renderer,i=e.mapping===Xi||e.mapping===qi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=dc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=uc());let a=i?this._cubemapMaterial:this._equirectMaterial,n=new ee(this._lodPlanes[0],a),s=a.uniforms;s.envMap.value=e;let o=this._cubeSize;ir(t,0,0,3*o,2*o),r.setRenderTarget(t),r.render(n,Aa)}_applyPMREM(e){let t=this._renderer,r=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let a=1;a<i;a++){let n=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),s=cc[(i-a-1)%cc.length];this._blur(e,a-1,a,n,s)}t.autoClear=r}_blur(e,t,r,i,a){let n=this._pingPongRenderTarget;this._halfBlur(e,n,t,r,i,"latitudinal",a),this._halfBlur(n,e,r,r,i,"longitudinal",a)}_halfBlur(e,t,r,i,a,n,s){let o=this._renderer,l=this._blurMaterial;n!=="latitudinal"&&n!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,c=new ee(this._lodPlanes[i],l),u=l.uniforms,d=this._sizeLods[r]-1,p=isFinite(a)?Math.PI/(2*d):2*Math.PI/(2*oi-1),g=a/p,_=isFinite(a)?1+Math.floor(h*g):oi;_>oi&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${_} samples when the maximum is set to ${oi}`);let m=[],f=0;for(let A=0;A<oi;++A){let R=A/g,z=Math.exp(-R*R/2);m.push(z),A===0?f+=z:A<_&&(f+=2*z)}for(let A=0;A<m.length;A++)m[A]=m[A]/f;u.envMap.value=e.texture,u.samples.value=_,u.weights.value=m,u.latitudinal.value=n==="latitudinal",s&&(u.poleAxis.value=s);let{_lodMax:w}=this;u.dTheta.value=p,u.mipInt.value=w-r;let v=this._sizeLods[i],M=3*v*(i>w-Bi?i-w+Bi:0),F=4*(this._cubeSize-v);ir(t,M,F,3*v,2*v),o.setRenderTarget(t),o.render(c,Aa)}},Tr=class extends De{constructor(e,t,r,i,a,n,s,o,l,h=Vi){if(h!==Vi&&h!==Zi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&h===Vi&&(r=ui),r===void 0&&h===Zi&&(r=Yi),super(null,i,a,n,s,o,h,r,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=s!==void 0?s:qe,this.minFilter=o!==void 0?o:qe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ah=new De,fc=new Tr(1,1),oh=new vr,lh=new Co,ch=new br,pc=[],mc=[],gc=new Float32Array(16),xc=new Float32Array(9),_c=new Float32Array(4),Po=class{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=sm(t.type)}},Lo=class{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=wm(t.type)}},Do=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){let i=this.seq;for(let a=0,n=i.length;a!==n;++a){let s=i[a];s.setValue(e,t[s.id],r)}}},La=/(\w+)(\])?(\[|\.)?/g,Gi=class{constructor(e,t){this.seq=[],this.map={};let r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<r;++i){let a=e.getActiveUniform(t,i),n=e.getUniformLocation(t,a.name);Tm(a,n,this)}}setValue(e,t,r,i){let a=this.map[t];a!==void 0&&a.setValue(e,r,i)}setOptional(e,t,r){let i=t[r];i!==void 0&&this.setValue(e,r,i)}static upload(e,t,r,i){for(let a=0,n=t.length;a!==n;++a){let s=t[a],o=r[s.id];o.needsUpdate!==!1&&s.setValue(e,o.value,i)}}static seqWithValue(e,t){let r=[];for(let i=0,a=e.length;i!==a;++i){let n=e[i];n.id in t&&r.push(n)}return r}},Em=37297,Am=0,Mc=new jt,sr=new B,Fm=/^[ \t]*#include +<([\w\d./]+)>/gm,Om=new Map,zm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g,Ym=0,No=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,r=e.fragmentShader,i=this._getShaderStage(t),a=this._getShaderStage(r),n=this._getShaderCacheForMaterial(e);return n.has(i)===!1&&(n.add(i),i.usedTimes++),n.has(a)===!1&&(n.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){let t=this.shaderCache,r=t.get(e);return r===void 0&&(r=new Fo(e),t.set(e,r)),r}},Fo=class{constructor(e){this.id=Ym++,this.code=e,this.usedTimes=0}},tg=0,Is=class extends Zn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=hu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Oo=class extends Zn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},sg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`,og={[ka]:Va,[Ha]:Xa,[Ga]:qa,[Wi]:Wa,[Va]:ka,[Xa]:Ha,[qa]:Ga,[Wa]:Wi},Bo=class extends Re{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},xe=class extends Be{constructor(){super(),this.isGroup=!0,this.type="Group"}},dg={type:"move"},bs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let i=null,a=null,n=null,s=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){n=!0;for(let g of e.hand.values()){let _=t.getJointPose(g,r),m=this._getHandJoint(l,g);_!==null&&(m.matrix.fromArray(_.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=_.radius),m.visible=_!==null}let h=l.joints["index-finger-tip"],c=l.joints["thumb-tip"],u=h.position.distanceTo(c.position),d=.02,p=.005;l.inputState.pinching&&u>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,r),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1));s!==null&&(i=t.getPose(e.targetRaySpace,r),i===null&&a!==null&&(i=a),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(dg)))}return s!==null&&(s.visible=i!==null),o!==null&&(o.visible=a!==null),l!==null&&(l.visible=n!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let r=new xe;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}},fg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,zo=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,r){if(this.texture===null){let i=new De,a=e.properties.get(i);a.__webglTexture=t.texture,(t.depthNear!=r.depthNear||t.depthFar!=r.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,r=new mn({vertexShader:fg,fragmentShader:pg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ee(new $n(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ko=class extends qn{constructor(e,t){super();let r=this,i=null,a=1,n=null,s="local-floor",o=1,l=null,h=null,c=null,u=null,d=null,p=null,g=new zo,_=t.getContextAttributes(),m=null,f=null,w=[],v=[],M=new St,F=null,A=new Re;A.viewport=new ue;let R=new Re;R.viewport=new ue;let z=[A,R],y=new Bo,S=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ye=w[q];return ye===void 0&&(ye=new bs,w[q]=ye),ye.getTargetRaySpace()},this.getControllerGrip=function(q){let ye=w[q];return ye===void 0&&(ye=new bs,w[q]=ye),ye.getGripSpace()},this.getHand=function(q){let ye=w[q];return ye===void 0&&(ye=new bs,w[q]=ye),ye.getHandSpace()};function O(q){let ye=v.indexOf(q.inputSource);if(ye===-1)return;let Ye=w[ye];Ye!==void 0&&(Ye.update(q.inputSource,q.frame,l||n),Ye.dispatchEvent({type:q.type,data:q.inputSource}))}function D(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",D),i.removeEventListener("inputsourceschange",V);for(let q=0;q<w.length;q++){let ye=v[q];ye!==null&&(v[q]=null,w[q].disconnect(ye))}S=null,P=null,g.reset(),e.setRenderTarget(m),d=null,u=null,c=null,i=null,f=null,at.stop(),r.isPresenting=!1,e.setPixelRatio(F),e.setSize(M.width,M.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){a=q,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){s=q,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||n},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return c},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(m=e.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",D),i.addEventListener("inputsourceschange",V),_.xrCompatible!==!0&&await t.makeXRCompatible(),F=e.getPixelRatio(),e.getSize(M),i.renderState.layers===void 0){let ye={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(i,t,ye),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),f=new Cn(d.framebufferWidth,d.framebufferHeight,{format:rn,type:An,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil})}else{let ye=null,Ye=null,ft=null;_.depth&&(ft=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=_.stencil?Zi:Vi,Ye=_.stencil?Yi:ui);let et={colorFormat:t.RGBA8,depthFormat:ft,scaleFactor:a};c=new XRWebGLBinding(i,t),u=c.createProjectionLayer(et),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),f=new Cn(u.textureWidth,u.textureHeight,{format:rn,type:An,depthTexture:new Tr(u.textureWidth,u.textureHeight,Ye,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}f.isXRRenderTarget=!0,this.setFoveation(o),l=null,n=await i.requestReferenceSpace(s),at.setContext(i),at.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function V(q){for(let ye=0;ye<q.removed.length;ye++){let Ye=q.removed[ye],ft=v.indexOf(Ye);ft>=0&&(v[ft]=null,w[ft].disconnect(Ye))}for(let ye=0;ye<q.added.length;ye++){let Ye=q.added[ye],ft=v.indexOf(Ye);if(ft===-1){for(let mt=0;mt<w.length;mt++)if(mt>=v.length){v.push(Ye),ft=mt;break}else if(v[mt]===null){v[mt]=Ye,ft=mt;break}if(ft===-1)break}let et=w[ft];et&&et.connect(Ye)}}let J=new B,K=new B;function oe(q,ye,Ye){J.setFromMatrixPosition(ye.matrixWorld),K.setFromMatrixPosition(Ye.matrixWorld);let ft=J.distanceTo(K),et=ye.projectionMatrix.elements,mt=Ye.projectionMatrix.elements,dt=et[14]/(et[10]-1),Rt=et[14]/(et[10]+1),ke=(et[9]+1)/et[5],ht=(et[9]-1)/et[5],C=(et[8]-1)/et[0],se=(mt[8]+1)/mt[0],rt=dt*C,_t=dt*se,st=ft/(-C+se),Ot=st*-C;if(ye.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Ot),q.translateZ(st),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),et[10]===-1)q.projectionMatrix.copy(ye.projectionMatrix),q.projectionMatrixInverse.copy(ye.projectionMatrixInverse);else{let vt=dt+st,xt=Rt+st,L=rt-Ot,x=_t+(ft-Ot),H=ke*Rt/xt*vt,ce=ht*Rt/xt*vt;q.projectionMatrix.makePerspective(L,x,H,ce,vt,xt),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function X(q,ye){ye===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ye.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;let ye=q.near,Ye=q.far;g.texture!==null&&(g.depthNear>0&&(ye=g.depthNear),g.depthFar>0&&(Ye=g.depthFar)),y.near=R.near=A.near=ye,y.far=R.far=A.far=Ye,(S!==y.near||P!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),S=y.near,P=y.far),A.layers.mask=q.layers.mask|2,R.layers.mask=q.layers.mask|4,y.layers.mask=A.layers.mask|R.layers.mask;let ft=q.parent,et=y.cameras;X(y,ft);for(let mt=0;mt<et.length;mt++)X(et[mt],ft);et.length===2?oe(y,A,R):y.projectionMatrix.copy(A.projectionMatrix),Ve(q,y,ft)};function Ve(q,ye,Ye){Ye===null?q.matrix.copy(ye.matrixWorld):(q.matrix.copy(Ye.matrixWorld),q.matrix.invert(),q.matrix.multiply(ye.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ye.projectionMatrix),q.projectionMatrixInverse.copy(ye.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=To*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(u===null&&d===null))return o},this.setFoveation=function(q){o=q,u!==null&&(u.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(y)};let it=null;function pt(q,ye){if(h=ye.getViewerPose(l||n),p=ye,h!==null){let Ye=h.views;d!==null&&(e.setRenderTargetFramebuffer(f,d.framebuffer),e.setRenderTarget(f));let ft=!1;Ye.length!==y.cameras.length&&(y.cameras.length=0,ft=!0);for(let mt=0;mt<Ye.length;mt++){let dt=Ye[mt],Rt=null;if(d!==null)Rt=d.getViewport(dt);else{let ht=c.getViewSubImage(u,dt);Rt=ht.viewport,mt===0&&(e.setRenderTargetTextures(f,ht.colorTexture,u.ignoreDepthValues?void 0:ht.depthStencilTexture),e.setRenderTarget(f))}let ke=z[mt];ke===void 0&&(ke=new Re,ke.layers.enable(mt),ke.viewport=new ue,z[mt]=ke),ke.matrix.fromArray(dt.transform.matrix),ke.matrix.decompose(ke.position,ke.quaternion,ke.scale),ke.projectionMatrix.fromArray(dt.projectionMatrix),ke.projectionMatrixInverse.copy(ke.projectionMatrix).invert(),ke.viewport.set(Rt.x,Rt.y,Rt.width,Rt.height),mt===0&&(y.matrix.copy(ke.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ft===!0&&y.cameras.push(ke)}let et=i.enabledFeatures;if(et&&et.includes("depth-sensing")){let mt=c.getDepthInformation(Ye[0]);mt&&mt.isValid&&mt.texture&&g.init(e,mt,i.renderState)}}for(let Ye=0;Ye<w.length;Ye++){let ft=v[Ye],et=w[Ye];ft!==null&&et!==void 0&&et.update(ft,ye,l||n)}it&&it(q,ye),ye.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:ye}),p=null}let at=new rh;at.setAnimationLoop(pt),this.setAnimationLoop=function(q){it=q},this.dispose=function(){}}},ii=new $e,mg=new re,Er=class{constructor(e={}){let{canvas:t=yu(),context:r=null,depth:i=!0,stencil:a=!1,alpha:n=!1,antialias:s=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:c=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let d;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=r.getContextAttributes().alpha}else d=n;let p=new Uint32Array(4),g=new Int32Array(4),_=null,m=null,f=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ce,this.toneMapping=Wn,this.toneMappingExposure=1;let v=this,M=!1,F=0,A=0,R=null,z=-1,y=null,S=new ue,P=new ue,O=null,D=new te(0),V=0,J=t.width,K=t.height,oe=1,X=null,Ve=null,it=new ue(0,0,J,K),pt=new ue(0,0,J,K),at=!1,q=new Rs,ye=!1,Ye=!1,ft=new re,et=new re,mt=new B,dt=new ue,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ke=!1;function ht(){return R===null?oe:1}let C=r;function se(T,k){return t.getContext(T,k)}try{let T={alpha:!0,depth:i,stencil:a,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",Z,!1),t.addEventListener("webglcontextrestored",Q,!1),t.addEventListener("webglcontextcreationerror",lt,!1),C===null){let k="webgl2";if(C=se(k,T),C===null)throw se(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let rt,_t,st,Ot,vt,xt,L,x,H,ce,He,_e,gt,ct,Mt,Ct,nt,yt,ut,Ft,Tt,j,Y,je;function U(){rt=new Dp(C),rt.init(),j=new ug(C,rt),_t=new Ap(C,rt,e,j),st=new lg(C,rt),_t.reverseDepthBuffer&&u&&st.buffers.depth.setReversed(!0),Ot=new Fp(C),vt=new $m,xt=new hg(C,rt,st,vt,_t,j,Ot),L=new Rp(v),x=new Lp(v),H=new Hu(C),Y=new Tp(C,H),ce=new Up(C,H,Ot,Y),He=new Bp(C,ce,H,Ot),ut=new Op(C,_t,xt),Ct=new Cp(vt),_e=new Zm(v,L,x,rt,_t,Y,Ct),gt=new gg(v,vt),ct=new Km,Mt=new ig(rt),yt=new wp(v,L,x,st,He,d,o),nt=new ag(v,He,_t),je=new xg(C,Ot,_t,st),Ft=new Ep(C,rt,Ot),Tt=new Np(C,rt,Ot),Ot.programs=_e.programs,v.capabilities=_t,v.extensions=rt,v.properties=vt,v.renderLists=ct,v.shadowMap=nt,v.state=st,v.info=Ot}U();let pe=new ko(v,C);this.xr=pe,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let T=rt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=rt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(T){T!==void 0&&(oe=T,this.setSize(J,K,!1))},this.getSize=function(T){return T.set(J,K)},this.setSize=function(T,k,$=!0){if(pe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}J=T,K=k,t.width=Math.floor(T*oe),t.height=Math.floor(k*oe),$===!0&&(t.style.width=T+"px",t.style.height=k+"px"),this.setViewport(0,0,T,k)},this.getDrawingBufferSize=function(T){return T.set(J*oe,K*oe).floor()},this.setDrawingBufferSize=function(T,k,$){J=T,K=k,oe=$,t.width=Math.floor(T*$),t.height=Math.floor(k*$),this.setViewport(0,0,T,k)},this.getCurrentViewport=function(T){return T.copy(S)},this.getViewport=function(T){return T.copy(it)},this.setViewport=function(T,k,$,b){T.isVector4?it.set(T.x,T.y,T.z,T.w):it.set(T,k,$,b),st.viewport(S.copy(it).multiplyScalar(oe).round())},this.getScissor=function(T){return T.copy(pt)},this.setScissor=function(T,k,$,b){T.isVector4?pt.set(T.x,T.y,T.z,T.w):pt.set(T,k,$,b),st.scissor(P.copy(pt).multiplyScalar(oe).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(T){st.setScissorTest(at=T)},this.setOpaqueSort=function(T){X=T},this.setTransparentSort=function(T){Ve=T},this.getClearColor=function(T){return T.copy(yt.getClearColor())},this.setClearColor=function(){yt.setClearColor.apply(yt,arguments)},this.getClearAlpha=function(){return yt.getClearAlpha()},this.setClearAlpha=function(){yt.setClearAlpha.apply(yt,arguments)},this.clear=function(T=!0,k=!0,$=!0){let b=0;if(T){let E=!1;if(R!==null){let G=R.texture.format;E=G===ml||G===pl||G===fl}if(E){let G=R.texture.type,N=G===An||G===ui||G===As||G===Yi||G===hl||G===ul,W=yt.getClearColor(),I=yt.getClearAlpha(),ot=W.r,ne=W.g,tt=W.b;N?(p[0]=ot,p[1]=ne,p[2]=tt,p[3]=I,C.clearBufferuiv(C.COLOR,0,p)):(g[0]=ot,g[1]=ne,g[2]=tt,g[3]=I,C.clearBufferiv(C.COLOR,0,g))}else b|=C.COLOR_BUFFER_BIT}k&&(b|=C.DEPTH_BUFFER_BIT),$&&(b|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(b)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Z,!1),t.removeEventListener("webglcontextrestored",Q,!1),t.removeEventListener("webglcontextcreationerror",lt,!1),ct.dispose(),Mt.dispose(),vt.dispose(),L.dispose(),x.dispose(),He.dispose(),Y.dispose(),je.dispose(),_e.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",kt),pe.removeEventListener("sessionend",Vt),Wt.stop()};function Z(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Q(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let T=Ot.autoReset,k=nt.enabled,$=nt.autoUpdate,b=nt.needsUpdate,E=nt.type;U(),Ot.autoReset=T,nt.enabled=k,nt.autoUpdate=$,nt.needsUpdate=b,nt.type=E}function lt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ge(T){let k=T.target;k.removeEventListener("dispose",Ge),wt(k)}function wt(T){At(T),vt.remove(T)}function At(T){let k=vt.get(T).programs;k!==void 0&&(k.forEach(function($){_e.releaseProgram($)}),T.isShaderMaterial&&_e.releaseShaderCache(T))}this.renderBufferDirect=function(T,k,$,b,E,G){k===null&&(k=Rt);let N=E.isMesh&&E.matrixWorld.determinant()<0,W=Pn(T,k,$,b,E);st.setMaterial(b,N);let I=$.index,ot=1;if(b.wireframe===!0){if(I=ce.getWireframeAttribute($),I===void 0)return;ot=2}let ne=$.drawRange,tt=$.attributes.position,Pt=ne.start*ot,Nt=(ne.start+ne.count)*ot;G!==null&&(Pt=Math.max(Pt,G.start*ot),Nt=Math.min(Nt,(G.start+G.count)*ot)),I!==null?(Pt=Math.max(Pt,0),Nt=Math.min(Nt,I.count)):tt!=null&&(Pt=Math.max(Pt,0),Nt=Math.min(Nt,tt.count));let zt=Nt-Pt;if(zt<0||zt===1/0)return;Y.setup(E,b,W,$,I);let Bt,Ht=Ft;if(I!==null&&(Bt=H.get(I),Ht=Tt,Ht.setIndex(Bt)),E.isMesh)b.wireframe===!0?(st.setLineWidth(b.wireframeLinewidth*ht()),Ht.setMode(C.LINES)):Ht.setMode(C.TRIANGLES);else if(E.isLine){let Ut=b.linewidth;Ut===void 0&&(Ut=1),st.setLineWidth(Ut*ht()),E.isLineSegments?Ht.setMode(C.LINES):E.isLineLoop?Ht.setMode(C.LINE_LOOP):Ht.setMode(C.LINE_STRIP)}else E.isPoints?Ht.setMode(C.POINTS):E.isSprite&&Ht.setMode(C.TRIANGLES);if(E.isBatchedMesh)if(E._multiDrawInstances!==null)Ht.renderMultiDrawInstances(E._multiDrawStarts,E._multiDrawCounts,E._multiDrawCount,E._multiDrawInstances);else if(rt.get("WEBGL_multi_draw"))Ht.renderMultiDraw(E._multiDrawStarts,E._multiDrawCounts,E._multiDrawCount);else{let Ut=E._multiDrawStarts,Kt=E._multiDrawCounts,hn=E._multiDrawCount,Jt=I?H.get(I).bytesPerElement:1,Ln=vt.get(b).currentProgram.getUniforms();for(let Zt=0;Zt<hn;Zt++)Ln.setValue(C,"_gl_DrawID",Zt),Ht.render(Ut[Zt]/Jt,Kt[Zt])}else if(E.isInstancedMesh)Ht.renderInstances(Pt,zt,E.count);else if($.isInstancedBufferGeometry){let Ut=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Kt=Math.min($.instanceCount,Ut);Ht.renderInstances(Pt,zt,Kt)}else Ht.render(Pt,zt)};function It(T,k,$){T.transparent===!0&&T.side===Oe&&T.forceSinglePass===!1?(T.side=Le,T.needsUpdate=!0,jr(T,k,$),T.side=Xn,T.needsUpdate=!0,jr(T,k,$),T.side=Oe):jr(T,k,$)}this.compile=function(T,k,$=null){$===null&&($=T),m=Mt.get($),m.init(k),w.push(m),$.traverseVisible(function(E){E.isLight&&E.layers.test(k.layers)&&(m.pushLight(E),E.castShadow&&m.pushShadow(E))}),T!==$&&T.traverseVisible(function(E){E.isLight&&E.layers.test(k.layers)&&(m.pushLight(E),E.castShadow&&m.pushShadow(E))}),m.setupLights();let b=new Set;return T.traverse(function(E){if(!(E.isMesh||E.isPoints||E.isLine||E.isSprite))return;let G=E.material;if(G)if(Array.isArray(G))for(let N=0;N<G.length;N++){let W=G[N];It(W,$,E),b.add(W)}else It(G,$,E),b.add(G)}),w.pop(),m=null,b},this.compileAsync=function(T,k,$=null){let b=this.compile(T,k,$);return new Promise(E=>{function G(){if(b.forEach(function(N){vt.get(N).currentProgram.isReady()&&b.delete(N)}),b.size===0){E(T);return}setTimeout(G,10)}rt.get("KHR_parallel_shader_compile")!==null?G():setTimeout(G,10)})};let Dt=null;function bt(T){Dt&&Dt(T)}function kt(){Wt.stop()}function Vt(){Wt.start()}let Wt=new rh;Wt.setAnimationLoop(bt),typeof self<"u"&&Wt.setContext(self),this.setAnimationLoop=function(T){Dt=T,pe.setAnimationLoop(T),T===null?Wt.stop():Wt.start()},pe.addEventListener("sessionstart",kt),pe.addEventListener("sessionend",Vt),this.render=function(T,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(k),k=pe.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,k,R),m=Mt.get(T,w.length),m.init(k),w.push(m),et.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),q.setFromProjectionMatrix(et),Ye=this.localClippingEnabled,ye=Ct.init(this.clippingPlanes,Ye),_=ct.get(T,f.length),_.init(),f.push(_),pe.enabled===!0&&pe.isPresenting===!0){let G=v.xr.getDepthSensingMesh();G!==null&&Xt(G,k,-1/0,v.sortObjects)}Xt(T,k,0,v.sortObjects),_.finish(),v.sortObjects===!0&&_.sort(X,Ve),ke=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,ke&&yt.addToRenderList(_,T),this.info.render.frame++,ye===!0&&Ct.beginShadows();let $=m.state.shadowsArray;nt.render($,T,k),ye===!0&&Ct.endShadows(),this.info.autoReset===!0&&this.info.reset();let b=_.opaque,E=_.transmissive;if(m.setupLights(),k.isArrayCamera){let G=k.cameras;if(E.length>0)for(let N=0,W=G.length;N<W;N++){let I=G[N];Yt(b,E,T,I)}ke&&yt.render(T);for(let N=0,W=G.length;N<W;N++){let I=G[N];ta(_,T,I,I.viewport)}}else E.length>0&&Yt(b,E,T,k),ke&&yt.render(T),ta(_,T,k);R!==null&&(xt.updateMultisampleRenderTarget(R),xt.updateRenderTargetMipmap(R)),T.isScene===!0&&T.onAfterRender(v,T,k),Y.resetDefaultState(),z=-1,y=null,w.pop(),w.length>0?(m=w[w.length-1],ye===!0&&Ct.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,f.pop(),f.length>0?_=f[f.length-1]:_=null};function Xt(T,k,$,b){if(T.visible===!1)return;if(T.layers.test(k.layers)){if(T.isGroup)$=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(k);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||q.intersectsSprite(T)){b&&dt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(et);let G=He.update(T),N=T.material;N.visible&&_.push(T,G,N,$,dt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||q.intersectsObject(T))){let G=He.update(T),N=T.material;if(b&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),dt.copy(T.boundingSphere.center)):(G.boundingSphere===null&&G.computeBoundingSphere(),dt.copy(G.boundingSphere.center)),dt.applyMatrix4(T.matrixWorld).applyMatrix4(et)),Array.isArray(N)){let W=G.groups;for(let I=0,ot=W.length;I<ot;I++){let ne=W[I],tt=N[ne.materialIndex];tt&&tt.visible&&_.push(T,G,tt,$,dt.z,ne)}}else N.visible&&_.push(T,G,N,$,dt.z,null)}}let E=T.children;for(let G=0,N=E.length;G<N;G++)Xt(E[G],k,$,b)}function ta(T,k,$,b){let E=T.opaque,G=T.transmissive,N=T.transparent;m.setupLightsView($),ye===!0&&Ct.setGlobalState(v.clippingPlanes,$),b&&st.viewport(S.copy(b)),E.length>0&&$t(E,k,$),G.length>0&&$t(G,k,$),N.length>0&&$t(N,k,$),st.buffers.depth.setTest(!0),st.buffers.depth.setMask(!0),st.buffers.color.setMask(!0),st.setPolygonOffset(!1)}function Yt(T,k,$,b){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[b.id]===void 0&&(m.state.transmissionRenderTarget[b.id]=new Cn(1,1,{generateMipmaps:!0,type:rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float")?Fs:An,minFilter:ci,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace}));let E=m.state.transmissionRenderTarget[b.id],G=b.viewport||S;E.setSize(G.z,G.w);let N=v.getRenderTarget();v.setRenderTarget(E),v.getClearColor(D),V=v.getClearAlpha(),V<1&&v.setClearColor(16777215,.5),v.clear(),ke&&yt.render($);let W=v.toneMapping;v.toneMapping=Wn;let I=b.viewport;if(b.viewport!==void 0&&(b.viewport=void 0),m.setupLightsView(b),ye===!0&&Ct.setGlobalState(v.clippingPlanes,b),$t(T,$,b),xt.updateMultisampleRenderTarget(E),xt.updateRenderTargetMipmap(E),rt.has("WEBGL_multisampled_render_to_texture")===!1){let ot=!1;for(let ne=0,tt=k.length;ne<tt;ne++){let Pt=k[ne],Nt=Pt.object,zt=Pt.geometry,Bt=Pt.material,Ht=Pt.group;if(Bt.side===Oe&&Nt.layers.test(b.layers)){let Ut=Bt.side;Bt.side=Le,Bt.needsUpdate=!0,rs(Nt,$,b,zt,Bt,Ht),Bt.side=Ut,Bt.needsUpdate=!0,ot=!0}}ot===!0&&(xt.updateMultisampleRenderTarget(E),xt.updateRenderTargetMipmap(E))}v.setRenderTarget(N),v.setClearColor(D,V),I!==void 0&&(b.viewport=I),v.toneMapping=W}function $t(T,k,$){let b=k.isScene===!0?k.overrideMaterial:null;for(let E=0,G=T.length;E<G;E++){let N=T[E],W=N.object,I=N.geometry,ot=b===null?N.material:b,ne=N.group;W.layers.test($.layers)&&rs(W,k,$,I,ot,ne)}}function rs(T,k,$,b,E,G){T.onBeforeRender(v,k,$,b,E,G),T.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),E.onBeforeRender(v,k,$,b,T,G),E.transparent===!0&&E.side===Oe&&E.forceSinglePass===!1?(E.side=Le,E.needsUpdate=!0,v.renderBufferDirect($,k,b,E,T,G),E.side=Xn,E.needsUpdate=!0,v.renderBufferDirect($,k,b,E,T,G),E.side=Oe):v.renderBufferDirect($,k,b,E,T,G),T.onAfterRender(v,k,$,b,E,G)}function jr(T,k,$){k.isScene!==!0&&(k=Rt);let b=vt.get(T),E=m.state.lights,G=m.state.shadowsArray,N=E.state.version,W=_e.getParameters(T,E.state,G,k,$),I=_e.getProgramCacheKey(W),ot=b.programs;b.environment=T.isMeshStandardMaterial?k.environment:null,b.fog=k.fog,b.envMap=(T.isMeshStandardMaterial?x:L).get(T.envMap||b.environment),b.envMapRotation=b.environment!==null&&T.envMap===null?k.environmentRotation:T.envMapRotation,ot===void 0&&(T.addEventListener("dispose",Ge),ot=new Map,b.programs=ot);let ne=ot.get(I);if(ne!==void 0){if(b.currentProgram===ne&&b.lightsStateVersion===N)return Qr(T,W),ne}else W.uniforms=_e.getUniforms(T),T.onBeforeCompile(W,v),ne=_e.acquireProgram(W,I),ot.set(I,ne),b.uniforms=W.uniforms;let tt=b.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(tt.clippingPlanes=Ct.uniform),Qr(T,W),b.needsLights=e0(T),b.lightsStateVersion=N,b.needsLights&&(tt.ambientLightColor.value=E.state.ambient,tt.lightProbe.value=E.state.probe,tt.directionalLights.value=E.state.directional,tt.directionalLightShadows.value=E.state.directionalShadow,tt.spotLights.value=E.state.spot,tt.spotLightShadows.value=E.state.spotShadow,tt.rectAreaLights.value=E.state.rectArea,tt.ltc_1.value=E.state.rectAreaLTC1,tt.ltc_2.value=E.state.rectAreaLTC2,tt.pointLights.value=E.state.point,tt.pointLightShadows.value=E.state.pointShadow,tt.hemisphereLights.value=E.state.hemi,tt.directionalShadowMap.value=E.state.directionalShadowMap,tt.directionalShadowMatrix.value=E.state.directionalShadowMatrix,tt.spotShadowMap.value=E.state.spotShadowMap,tt.spotLightMatrix.value=E.state.spotLightMatrix,tt.spotLightMap.value=E.state.spotLightMap,tt.pointShadowMap.value=E.state.pointShadowMap,tt.pointShadowMatrix.value=E.state.pointShadowMatrix),b.currentProgram=ne,b.uniformsList=null,ne}function cn(T){if(T.uniformsList===null){let k=T.currentProgram.getUniforms();T.uniformsList=Gi.seqWithValue(k.seq,T.uniforms)}return T.uniformsList}function Qr(T,k){let $=vt.get(T);$.outputColorSpace=k.outputColorSpace,$.batching=k.batching,$.batchingColor=k.batchingColor,$.instancing=k.instancing,$.instancingColor=k.instancingColor,$.instancingMorph=k.instancingMorph,$.skinning=k.skinning,$.morphTargets=k.morphTargets,$.morphNormals=k.morphNormals,$.morphColors=k.morphColors,$.morphTargetsCount=k.morphTargetsCount,$.numClippingPlanes=k.numClippingPlanes,$.numIntersection=k.numClipIntersection,$.vertexAlphas=k.vertexAlphas,$.vertexTangents=k.vertexTangents,$.toneMapping=k.toneMapping}function Pn(T,k,$,b,E){k.isScene!==!0&&(k=Rt),xt.resetTextureUnits();let G=k.fog,N=b.isMeshStandardMaterial?k.environment:null,W=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:ns,I=(b.isMeshStandardMaterial?x:L).get(b.envMap||N),ot=b.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,ne=!!$.attributes.tangent&&(!!b.normalMap||b.anisotropy>0),tt=!!$.morphAttributes.position,Pt=!!$.morphAttributes.normal,Nt=!!$.morphAttributes.color,zt=Wn;b.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(zt=v.toneMapping);let Bt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Ht=Bt!==void 0?Bt.length:0,Ut=vt.get(b),Kt=m.state.lights;if(ye===!0&&(Ye===!0||T!==y)){let qt=T===y&&b.id===z;Ct.setState(b,T,qt)}let hn=!1;b.version===Ut.__version?(Ut.needsLights&&Ut.lightsStateVersion!==Kt.state.version||Ut.outputColorSpace!==W||E.isBatchedMesh&&Ut.batching===!1||!E.isBatchedMesh&&Ut.batching===!0||E.isBatchedMesh&&Ut.batchingColor===!0&&E.colorTexture===null||E.isBatchedMesh&&Ut.batchingColor===!1&&E.colorTexture!==null||E.isInstancedMesh&&Ut.instancing===!1||!E.isInstancedMesh&&Ut.instancing===!0||E.isSkinnedMesh&&Ut.skinning===!1||!E.isSkinnedMesh&&Ut.skinning===!0||E.isInstancedMesh&&Ut.instancingColor===!0&&E.instanceColor===null||E.isInstancedMesh&&Ut.instancingColor===!1&&E.instanceColor!==null||E.isInstancedMesh&&Ut.instancingMorph===!0&&E.morphTexture===null||E.isInstancedMesh&&Ut.instancingMorph===!1&&E.morphTexture!==null||Ut.envMap!==I||b.fog===!0&&Ut.fog!==G||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==Ct.numPlanes||Ut.numIntersection!==Ct.numIntersection)||Ut.vertexAlphas!==ot||Ut.vertexTangents!==ne||Ut.morphTargets!==tt||Ut.morphNormals!==Pt||Ut.morphColors!==Nt||Ut.toneMapping!==zt||Ut.morphTargetsCount!==Ht)&&(hn=!0):(hn=!0,Ut.__version=b.version);let Jt=Ut.currentProgram;hn===!0&&(Jt=jr(b,k,E));let Ln=!1,Zt=!1,Dn=!1,Gt=Jt.getUniforms(),yi=Ut.uniforms;if(st.useProgram(Jt.program)&&(Ln=!0,Zt=!0,Dn=!0),b.id!==z&&(z=b.id,Zt=!0),Ln||y!==T){st.buffers.depth.getReversed()?(ft.copy(T.projectionMatrix),Su(ft),bu(ft),Gt.setValue(C,"projectionMatrix",ft)):Gt.setValue(C,"projectionMatrix",T.projectionMatrix),Gt.setValue(C,"viewMatrix",T.matrixWorldInverse);let qt=Gt.map.cameraPosition;qt!==void 0&&qt.setValue(C,mt.setFromMatrixPosition(T.matrixWorld)),_t.logarithmicDepthBuffer&&Gt.setValue(C,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(b.isMeshPhongMaterial||b.isMeshToonMaterial||b.isMeshLambertMaterial||b.isMeshBasicMaterial||b.isMeshStandardMaterial||b.isShaderMaterial)&&Gt.setValue(C,"isOrthographic",T.isOrthographicCamera===!0),y!==T&&(y=T,Zt=!0,Dn=!0)}if(E.isSkinnedMesh){Gt.setOptional(C,E,"bindMatrix"),Gt.setOptional(C,E,"bindMatrixInverse");let qt=E.skeleton;qt&&(qt.boneTexture===null&&qt.computeBoneTexture(),Gt.setValue(C,"boneTexture",qt.boneTexture,xt))}E.isBatchedMesh&&(Gt.setOptional(C,E,"batchingTexture"),Gt.setValue(C,"batchingTexture",E._matricesTexture,xt),Gt.setOptional(C,E,"batchingIdTexture"),Gt.setValue(C,"batchingIdTexture",E._indirectTexture,xt),Gt.setOptional(C,E,"batchingColorTexture"),E._colorsTexture!==null&&Gt.setValue(C,"batchingColorTexture",E._colorsTexture,xt));let Nn=$.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&ut.update(E,$,Jt),(Zt||Ut.receiveShadow!==E.receiveShadow)&&(Ut.receiveShadow=E.receiveShadow,Gt.setValue(C,"receiveShadow",E.receiveShadow)),b.isMeshGouraudMaterial&&b.envMap!==null&&(yi.envMap.value=I,yi.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1),b.isMeshStandardMaterial&&b.envMap===null&&k.environment!==null&&(yi.envMapIntensity.value=k.environmentIntensity),Zt&&(Gt.setValue(C,"toneMappingExposure",v.toneMappingExposure),Ut.needsLights&&wl(yi,Dn),G&&b.fog===!0&&gt.refreshFogUniforms(yi,G),gt.refreshMaterialUniforms(yi,b,oe,K,m.state.transmissionRenderTarget[T.id]),Gi.upload(C,cn(Ut),yi,xt)),b.isShaderMaterial&&b.uniformsNeedUpdate===!0&&(Gi.upload(C,cn(Ut),yi,xt),b.uniformsNeedUpdate=!1),b.isSpriteMaterial&&Gt.setValue(C,"center",E.center),Gt.setValue(C,"modelViewMatrix",E.modelViewMatrix),Gt.setValue(C,"normalMatrix",E.normalMatrix),Gt.setValue(C,"modelMatrix",E.matrixWorld),b.isShaderMaterial||b.isRawShaderMaterial){let qt=b.uniformsGroups;for(let Kn=0,Mi=qt.length;Kn<Mi;Kn++){let v0=qt[Kn];je.update(v0,Jt),je.bind(v0,Jt)}}return Jt}function wl(T,k){T.ambientLightColor.needsUpdate=k,T.lightProbe.needsUpdate=k,T.directionalLights.needsUpdate=k,T.directionalLightShadows.needsUpdate=k,T.pointLights.needsUpdate=k,T.pointLightShadows.needsUpdate=k,T.spotLights.needsUpdate=k,T.spotLightShadows.needsUpdate=k,T.rectAreaLights.needsUpdate=k,T.hemisphereLights.needsUpdate=k}function e0(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(T,k,$){vt.get(T.texture).__webglTexture=k,vt.get(T.depthTexture).__webglTexture=$;let b=vt.get(T);b.__hasExternalTextures=!0,b.__autoAllocateDepthBuffer=$===void 0,b.__autoAllocateDepthBuffer||rt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),b.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,k){let $=vt.get(T);$.__webglFramebuffer=k,$.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(T,k=0,$=0){R=T,F=k,A=$;let b=!0,E=null,G=!1,N=!1;if(T){let W=vt.get(T);if(W.__useDefaultFramebuffer!==void 0)st.bindFramebuffer(C.FRAMEBUFFER,null),b=!1;else if(W.__webglFramebuffer===void 0)xt.setupRenderTarget(T);else if(W.__hasExternalTextures)xt.rebindTextures(T,vt.get(T.texture).__webglTexture,vt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let ne=T.depthTexture;if(W.__boundDepthTexture!==ne){if(ne!==null&&vt.has(ne)&&(T.width!==ne.image.width||T.height!==ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");xt.setupDepthRenderbuffer(T)}}let I=T.texture;(I.isData3DTexture||I.isDataArrayTexture||I.isCompressedArrayTexture)&&(N=!0);let ot=vt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(ot[k])?E=ot[k][$]:E=ot[k],G=!0):T.samples>0&&xt.useMultisampledRTT(T)===!1?E=vt.get(T).__webglMultisampledFramebuffer:Array.isArray(ot)?E=ot[$]:E=ot,S.copy(T.viewport),P.copy(T.scissor),O=T.scissorTest}else S.copy(it).multiplyScalar(oe).floor(),P.copy(pt).multiplyScalar(oe).floor(),O=at;if(st.bindFramebuffer(C.FRAMEBUFFER,E)&&b&&st.drawBuffers(T,E),st.viewport(S),st.scissor(P),st.setScissorTest(O),G){let W=vt.get(T.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+k,W.__webglTexture,$)}else if(N){let W=vt.get(T.texture),I=k||0;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,W.__webglTexture,$||0,I)}z=-1},this.readRenderTargetPixels=function(T,k,$,b,E,G,N){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let W=vt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&N!==void 0&&(W=W[N]),W){st.bindFramebuffer(C.FRAMEBUFFER,W);try{let I=T.texture,ot=I.format,ne=I.type;if(!_t.textureFormatReadable(ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!_t.textureTypeReadable(ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=T.width-b&&$>=0&&$<=T.height-E&&C.readPixels(k,$,b,E,j.convert(ot),j.convert(ne),G)}finally{let I=R!==null?vt.get(R).__webglFramebuffer:null;st.bindFramebuffer(C.FRAMEBUFFER,I)}}},this.readRenderTargetPixelsAsync=async function(T,k,$,b,E,G,N){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let W=vt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&N!==void 0&&(W=W[N]),W){let I=T.texture,ot=I.format,ne=I.type;if(!_t.textureFormatReadable(ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!_t.textureTypeReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=T.width-b&&$>=0&&$<=T.height-E){st.bindFramebuffer(C.FRAMEBUFFER,W);let tt=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,tt),C.bufferData(C.PIXEL_PACK_BUFFER,G.byteLength,C.STREAM_READ),C.readPixels(k,$,b,E,j.convert(ot),j.convert(ne),0);let Pt=R!==null?vt.get(R).__webglFramebuffer:null;st.bindFramebuffer(C.FRAMEBUFFER,Pt);let Nt=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Mu(C,Nt,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,tt),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,G),C.deleteBuffer(tt),C.deleteSync(Nt),G}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,k=null,$=0){T.isTexture!==!0&&(Ms("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,T=arguments[1]);let b=Math.pow(2,-$),E=Math.floor(T.image.width*b),G=Math.floor(T.image.height*b),N=k!==null?k.x:0,W=k!==null?k.y:0;xt.setTexture2D(T,0),C.copyTexSubImage2D(C.TEXTURE_2D,$,0,0,N,W,E,G),st.unbindTexture()},this.copyTextureToTexture=function(T,k,$=null,b=null,E=0){T.isTexture!==!0&&(Ms("WebGLRenderer: copyTextureToTexture function signature has changed."),b=arguments[0]||null,T=arguments[1],k=arguments[2],E=arguments[3]||0,$=null);let G,N,W,I,ot,ne,tt,Pt,Nt,zt=T.isCompressedTexture?T.mipmaps[E]:T.image;$!==null?(G=$.max.x-$.min.x,N=$.max.y-$.min.y,W=$.isBox3?$.max.z-$.min.z:1,I=$.min.x,ot=$.min.y,ne=$.isBox3?$.min.z:0):(G=zt.width,N=zt.height,W=zt.depth||1,I=0,ot=0,ne=0),b!==null?(tt=b.x,Pt=b.y,Nt=b.z):(tt=0,Pt=0,Nt=0);let Bt=j.convert(k.format),Ht=j.convert(k.type),Ut;k.isData3DTexture?(xt.setTexture3D(k,0),Ut=C.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(xt.setTexture2DArray(k,0),Ut=C.TEXTURE_2D_ARRAY):(xt.setTexture2D(k,0),Ut=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,k.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,k.unpackAlignment);let Kt=C.getParameter(C.UNPACK_ROW_LENGTH),hn=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Jt=C.getParameter(C.UNPACK_SKIP_PIXELS),Ln=C.getParameter(C.UNPACK_SKIP_ROWS),Zt=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,zt.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,zt.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,I),C.pixelStorei(C.UNPACK_SKIP_ROWS,ot),C.pixelStorei(C.UNPACK_SKIP_IMAGES,ne);let Dn=T.isDataArrayTexture||T.isData3DTexture,Gt=k.isDataArrayTexture||k.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let yi=vt.get(T),Nn=vt.get(k),qt=vt.get(yi.__renderTarget),Kn=vt.get(Nn.__renderTarget);st.bindFramebuffer(C.READ_FRAMEBUFFER,qt.__webglFramebuffer),st.bindFramebuffer(C.DRAW_FRAMEBUFFER,Kn.__webglFramebuffer);for(let Mi=0;Mi<W;Mi++)Dn&&C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,vt.get(T).__webglTexture,E,ne+Mi),T.isDepthTexture?(Gt&&C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,vt.get(k).__webglTexture,E,Nt+Mi),C.blitFramebuffer(I,ot,G,N,tt,Pt,G,N,C.DEPTH_BUFFER_BIT,C.NEAREST)):Gt?C.copyTexSubImage3D(Ut,E,tt,Pt,Nt+Mi,I,ot,G,N):C.copyTexSubImage2D(Ut,E,tt,Pt,Nt+Mi,I,ot,G,N);st.bindFramebuffer(C.READ_FRAMEBUFFER,null),st.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Gt?T.isDataTexture||T.isData3DTexture?C.texSubImage3D(Ut,E,tt,Pt,Nt,G,N,W,Bt,Ht,zt.data):k.isCompressedArrayTexture?C.compressedTexSubImage3D(Ut,E,tt,Pt,Nt,G,N,W,Bt,zt.data):C.texSubImage3D(Ut,E,tt,Pt,Nt,G,N,W,Bt,Ht,zt):T.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,E,tt,Pt,G,N,Bt,Ht,zt.data):T.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,E,tt,Pt,zt.width,zt.height,Bt,zt.data):C.texSubImage2D(C.TEXTURE_2D,E,tt,Pt,G,N,Bt,Ht,zt);C.pixelStorei(C.UNPACK_ROW_LENGTH,Kt),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,hn),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Jt),C.pixelStorei(C.UNPACK_SKIP_ROWS,Ln),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Zt),E===0&&k.generateMipmaps&&C.generateMipmap(Ut),st.unbindTexture()},this.copyTextureToTexture3D=function(T,k,$=null,b=null,E=0){return T.isTexture!==!0&&(Ms("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,b=arguments[1]||null,T=arguments[2],k=arguments[3],E=arguments[4]||0),Ms('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,k,$,b,E)},this.initRenderTarget=function(T){vt.get(T).__webglFramebuffer===void 0&&xt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?xt.setTextureCube(T,0):T.isData3DTexture?xt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?xt.setTexture2DArray(T,0):xt.setTexture2D(T,0),st.unbindTexture()},this.resetState=function(){F=0,A=0,R=null,st.reset(),Y.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=ie._getDrawingBufferColorSpace(e),t.unpackColorSpace=ie._getUnpackColorSpace()}},fi=class extends Be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $e,this.environmentIntensity=1,this.environmentRotation=new $e,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Vo=class extends De{constructor(e=null,t=1,r=1,i,a,n,s,o,l=qe,h=qe,c,u){super(null,n,s,o,l,h,i,a,c,u),this.isDataTexture=!0,this.image={data:e,width:t,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ki=class extends ve{constructor(e,t,r,i=1){super(e,t,r),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Oi=new re,Pc=new re,rr=[],Lc=new an,_g=new re,_s=new ee,vs=new di,Ar=class extends ee{constructor(e,t,r){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ki(new Float32Array(r*16),16),this.instanceColor=null,this.morphTexture=null,this.count=r,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<r;i++)this.setMatrixAt(i,_g)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new an),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let r=0;r<t;r++)this.getMatrixAt(r,Oi),Lc.copy(e.boundingBox).applyMatrix4(Oi),this.boundingBox.union(Lc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new di),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let r=0;r<t;r++)this.getMatrixAt(r,Oi),vs.copy(e.boundingSphere).applyMatrix4(Oi),this.boundingSphere.union(vs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let r=t.morphTargetInfluences,i=this.morphTexture.source.data.data,a=r.length+1,n=e*a+1;for(let s=0;s<r.length;s++)r[s]=i[n+s]}raycast(e,t){let r=this.matrixWorld,i=this.count;if(_s.geometry=this.geometry,_s.material=this.material,_s.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vs.copy(this.boundingSphere),vs.applyMatrix4(r),e.ray.intersectsSphere(vs)!==!1))for(let a=0;a<i;a++){this.getMatrixAt(a,Oi),Pc.multiplyMatrices(r,Oi),_s.matrixWorld=Pc,_s.raycast(e,rr);for(let n=0,s=rr.length;n<s;n++){let o=rr[n];o.instanceId=a,o.object=this,t.push(o)}rr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ki(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let r=t.morphTargetInfluences,i=r.length+1;this.morphTexture===null&&(this.morphTexture=new Vo(new Float32Array(i*this.count),i,this.count,dl,fn));let a=this.morphTexture.source.data.data,n=0;for(let l=0;l<r.length;l++)n+=r[l];let s=this.geometry.morphTargetsRelative?1:1-n,o=i*e;a[o]=s,a.set(r,o+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},pi=class extends De{constructor(e,t,r,i,a,n,s,o,l){super(e,t,r,i,a,n,s,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ke=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let r=this.getUtoTmapping(e);return this.getPoint(r,t)}getPoints(e=5){let t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return t}getSpacedPoints(e=5){let t=[];for(let r=0;r<=e;r++)t.push(this.getPointAt(r/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],r,i=this.getPoint(0),a=0;t.push(0);for(let n=1;n<=e;n++)r=this.getPoint(n/e),a+=r.distanceTo(i),t.push(a),i=r;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let r=this.getLengths(),i=0,a=r.length,n;t?n=t:n=e*r[a-1];let s=0,o=a-1,l;for(;s<=o;)if(i=Math.floor(s+(o-s)/2),l=r[i]-n,l<0)s=i+1;else if(l>0)o=i-1;else{o=i;break}if(i=o,r[i]===n)return i/(a-1);let h=r[i],c=r[i+1]-h,u=(n-h)/c;return(i+u)/(a-1)}getTangent(e,t){let r=e-1e-4,i=e+1e-4;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),n=this.getPoint(i),s=t||(a.isVector2?new St:new B);return s.copy(n).sub(a).normalize(),s}getTangentAt(e,t){let r=this.getUtoTmapping(e);return this.getTangent(r,t)}computeFrenetFrames(e,t){let r=new B,i=[],a=[],n=[],s=new B,o=new re;for(let d=0;d<=e;d++){let p=d/e;i[d]=this.getTangentAt(p,new B)}a[0]=new B,n[0]=new B;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),c=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=l&&(l=h,r.set(1,0,0)),c<=l&&(l=c,r.set(0,1,0)),u<=l&&r.set(0,0,1),s.crossVectors(i[0],r).normalize(),a[0].crossVectors(i[0],s),n[0].crossVectors(i[0],a[0]);for(let d=1;d<=e;d++){if(a[d]=a[d-1].clone(),n[d]=n[d-1].clone(),s.crossVectors(i[d-1],i[d]),s.length()>Number.EPSILON){s.normalize();let p=Math.acos(Ee(i[d-1].dot(i[d]),-1,1));a[d].applyMatrix4(o.makeRotationAxis(s,p))}n[d].crossVectors(i[d],a[d])}if(t===!0){let d=Math.acos(Ee(a[0].dot(a[e]),-1,1));d/=e,i[0].dot(s.crossVectors(a[0],a[e]))>0&&(d=-d);for(let p=1;p<=e;p++)a[p].applyMatrix4(o.makeRotationAxis(i[p],d*p)),n[p].crossVectors(i[p],a[p])}return{tangents:i,normals:a,binormals:n}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ps=class extends Ke{constructor(e=0,t=0,r=1,i=1,a=0,n=Math.PI*2,s=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=r,this.yRadius=i,this.aStartAngle=a,this.aEndAngle=n,this.aClockwise=s,this.aRotation=o}getPoint(e,t=new St){let r=t,i=Math.PI*2,a=this.aEndAngle-this.aStartAngle,n=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=i;for(;a>i;)a-=i;a<Number.EPSILON&&(n?a=0:a=i),this.aClockwise===!0&&!n&&(a===i?a=-i:a=a-i);let s=this.aStartAngle+e*a,o=this.aX+this.xRadius*Math.cos(s),l=this.aY+this.yRadius*Math.sin(s);if(this.aRotation!==0){let h=Math.cos(this.aRotation),c=Math.sin(this.aRotation),u=o-this.aX,d=l-this.aY;o=u*h-d*c+this.aX,l=u*c+d*h+this.aY}return r.set(o,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ho=class extends Ps{constructor(e,t,r,i,a,n){super(e,t,r,r,i,a,n),this.isArcCurve=!0,this.type="ArcCurve"}},ar=new B,Da=new _l,Ua=new _l,Na=new _l,Rn=class extends Ke{constructor(e=[],t=!1,r="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=r,this.tension=i}getPoint(e,t=new B){let r=t,i=this.points,a=i.length,n=(a-(this.closed?0:1))*e,s=Math.floor(n),o=n-s;this.closed?s+=s>0?0:(Math.floor(Math.abs(s)/a)+1)*a:o===0&&s===a-1&&(s=a-2,o=1);let l,h;this.closed||s>0?l=i[(s-1)%a]:(ar.subVectors(i[0],i[1]).add(i[0]),l=ar);let c=i[s%a],u=i[(s+1)%a];if(this.closed||s+2<a?h=i[(s+2)%a]:(ar.subVectors(i[a-1],i[a-2]).add(i[a-1]),h=ar),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(c),d),g=Math.pow(c.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(h),d);g<1e-4&&(g=1),p<1e-4&&(p=g),_<1e-4&&(_=g),Da.initNonuniformCatmullRom(l.x,c.x,u.x,h.x,p,g,_),Ua.initNonuniformCatmullRom(l.y,c.y,u.y,h.y,p,g,_),Na.initNonuniformCatmullRom(l.z,c.z,u.z,h.z,p,g,_)}else this.curveType==="catmullrom"&&(Da.initCatmullRom(l.x,c.x,u.x,h.x,this.tension),Ua.initCatmullRom(l.y,c.y,u.y,h.y,this.tension),Na.initCatmullRom(l.z,c.z,u.z,h.z,this.tension));return r.set(Da.calc(o),Ua.calc(o),Na.calc(o)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){let i=e.points[t];this.points.push(new B().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}},Cr=class extends Ke{constructor(e=new St,t=new St,r=new St,i=new St){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=r,this.v3=i}getPoint(e,t=new St){let r=t,i=this.v0,a=this.v1,n=this.v2,s=this.v3;return r.set(Ts(e,i.x,a.x,n.x,s.x),Ts(e,i.y,a.y,n.y,s.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Go=class extends Ke{constructor(e=new B,t=new B,r=new B,i=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=r,this.v3=i}getPoint(e,t=new B){let r=t,i=this.v0,a=this.v1,n=this.v2,s=this.v3;return r.set(Ts(e,i.x,a.x,n.x,s.x),Ts(e,i.y,a.y,n.y,s.y),Ts(e,i.z,a.z,n.z,s.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Rr=class extends Ke{constructor(e=new St,t=new St){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new St){let r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new St){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wo=class extends Ke{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){let r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ir=class extends Ke{constructor(e=new St,t=new St,r=new St){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new St){let r=t,i=this.v0,a=this.v1,n=this.v2;return r.set(ws(e,i.x,a.x,n.x),ws(e,i.y,a.y,n.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pr=class extends Ke{constructor(e=new B,t=new B,r=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new B){let r=t,i=this.v0,a=this.v1,n=this.v2;return r.set(ws(e,i.x,a.x,n.x),ws(e,i.y,a.y,n.y),ws(e,i.z,a.z,n.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lr=class extends Ke{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new St){let r=t,i=this.points,a=(i.length-1)*e,n=Math.floor(a),s=a-n,o=i[n===0?n:n-1],l=i[n],h=i[n>i.length-2?i.length-1:n+1],c=i[n>i.length-3?i.length-1:n+2];return r.set(Dc(s,o.x,l.x,h.x,c.x),Dc(s,o.y,l.y,h.y,c.y)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){let i=e.points[t];this.points.push(new St().fromArray(i))}return this}},Dr=Object.freeze({__proto__:null,ArcCurve:Ho,CatmullRomCurve3:Rn,CubicBezierCurve:Cr,CubicBezierCurve3:Go,EllipseCurve:Ps,LineCurve:Rr,LineCurve3:Wo,QuadraticBezierCurve:Ir,QuadraticBezierCurve3:Pr,SplineCurve:Lr}),Xo=class extends Ke{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let r=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Dr[r](t,e))}return this}getPoint(e,t){let r=e*this.getLength(),i=this.getCurveLengths(),a=0;for(;a<i.length;){if(i[a]>=r){let n=i[a]-r,s=this.curves[a],o=s.getLength(),l=o===0?0:1-n/o;return s.getPointAt(l,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let r=0,i=this.curves.length;r<i;r++)t+=this.curves[r].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],r;for(let i=0,a=this.curves;i<a.length;i++){let n=a[i],s=n.isEllipseCurve?e*2:n.isLineCurve||n.isLineCurve3?1:n.isSplineCurve?e*n.points.length:e,o=n.getPoints(s);for(let l=0;l<o.length;l++){let h=o[l];r&&r.equals(h)||(t.push(h),r=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,r=e.curves.length;t<r;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,r=this.curves.length;t<r;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,r=e.curves.length;t<r;t++){let i=e.curves[t];this.curves.push(new Dr[i.type]().fromJSON(i))}return this}},mi=class extends Xo{constructor(e){super(),this.type="Path",this.currentPoint=new St,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,r=e.length;t<r;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let r=new Rr(this.currentPoint.clone(),new St(e,t));return this.curves.push(r),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,r,i){let a=new Ir(this.currentPoint.clone(),new St(e,t),new St(r,i));return this.curves.push(a),this.currentPoint.set(r,i),this}bezierCurveTo(e,t,r,i,a,n){let s=new Cr(this.currentPoint.clone(),new St(e,t),new St(r,i),new St(a,n));return this.curves.push(s),this.currentPoint.set(a,n),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),r=new Lr(t);return this.curves.push(r),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,r,i,a,n){let s=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+s,t+o,r,i,a,n),this}absarc(e,t,r,i,a,n){return this.absellipse(e,t,r,r,i,a,n),this}ellipse(e,t,r,i,a,n,s,o){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,r,i,a,n,s,o),this}absellipse(e,t,r,i,a,n,s,o){let l=new Ps(e,t,r,i,a,n,s,o);if(this.curves.length>0){let c=l.getPoint(0);c.equals(this.currentPoint)||this.lineTo(c.x,c.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Qi=class R0 extends Ae{constructor(t=[new St(0,-.5),new St(.5,0),new St(0,.5)],r=12,i=0,a=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:r,phiStart:i,phiLength:a},r=Math.floor(r),a=Ee(a,0,Math.PI*2);let n=[],s=[],o=[],l=[],h=[],c=1/r,u=new B,d=new St,p=new B,g=new B,_=new B,m=0,f=0;for(let w=0;w<=t.length-1;w++)switch(w){case 0:m=t[w+1].x-t[w].x,f=t[w+1].y-t[w].y,p.x=f*1,p.y=-m,p.z=f*0,_.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:m=t[w+1].x-t[w].x,f=t[w+1].y-t[w].y,p.x=f*1,p.y=-m,p.z=f*0,g.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),l.push(p.x,p.y,p.z),_.copy(g)}for(let w=0;w<=r;w++){let v=i+w*c*a,M=Math.sin(v),F=Math.cos(v);for(let A=0;A<=t.length-1;A++){u.x=t[A].x*M,u.y=t[A].y,u.z=t[A].x*F,s.push(u.x,u.y,u.z),d.x=w/r,d.y=A/(t.length-1),o.push(d.x,d.y);let R=l[3*A+0]*M,z=l[3*A+1],y=l[3*A+0]*F;h.push(R,z,y)}}for(let w=0;w<r;w++)for(let v=0;v<t.length-1;v++){let M=v+w*t.length,F=M,A=M+t.length,R=M+t.length+1,z=M+1;n.push(F,A,z),n.push(R,z,A)}this.setIndex(n),this.setAttribute("position",new de(s,3)),this.setAttribute("uv",new de(o,2)),this.setAttribute("normal",new de(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new R0(t.points,t.segments,t.phiStart,t.phiLength)}},Ur=class C0 extends Qi{constructor(t=1,r=1,i=4,a=8){let n=new mi;n.absarc(0,-r/2,t,Math.PI*1.5,0),n.absarc(0,r/2,t,0,Math.PI*.5),super(n.getPoints(i),a),this.type="CapsuleGeometry",this.parameters={radius:t,length:r,capSegments:i,radialSegments:a}}static fromJSON(t){return new C0(t.radius,t.length,t.capSegments,t.radialSegments)}},Nr=class P0 extends Ae{constructor(t=1,r=1,i=1,a=32,n=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:r,height:i,radialSegments:a,heightSegments:n,openEnded:s,thetaStart:o,thetaLength:l};let h=this;a=Math.floor(a),n=Math.floor(n);let c=[],u=[],d=[],p=[],g=0,_=[],m=i/2,f=0;w(),s===!1&&(t>0&&v(!0),r>0&&v(!1)),this.setIndex(c),this.setAttribute("position",new de(u,3)),this.setAttribute("normal",new de(d,3)),this.setAttribute("uv",new de(p,2));function w(){let M=new B,F=new B,A=0,R=(r-t)/i;for(let z=0;z<=n;z++){let y=[],S=z/n,P=S*(r-t)+t;for(let O=0;O<=a;O++){let D=O/a,V=D*l+o,J=Math.sin(V),K=Math.cos(V);F.x=P*J,F.y=-S*i+m,F.z=P*K,u.push(F.x,F.y,F.z),M.set(J,R,K).normalize(),d.push(M.x,M.y,M.z),p.push(D,1-S),y.push(g++)}_.push(y)}for(let z=0;z<a;z++)for(let y=0;y<n;y++){let S=_[y][z],P=_[y+1][z],O=_[y+1][z+1],D=_[y][z+1];(t>0||y!==0)&&(c.push(S,P,D),A+=3),(r>0||y!==n-1)&&(c.push(P,O,D),A+=3)}h.addGroup(f,A,0),f+=A}function v(M){let F=g,A=new St,R=new B,z=0,y=M===!0?t:r,S=M===!0?1:-1;for(let O=1;O<=a;O++)u.push(0,m*S,0),d.push(0,S,0),p.push(.5,.5),g++;let P=g;for(let O=0;O<=a;O++){let D=O/a*l+o,V=Math.cos(D),J=Math.sin(D);R.x=y*J,R.y=m*S,R.z=y*V,u.push(R.x,R.y,R.z),d.push(0,S,0),A.x=V*.5+.5,A.y=J*.5*S+.5,p.push(A.x,A.y),g++}for(let O=0;O<a;O++){let D=F+O,V=P+O;M===!0?c.push(V,V+1,D):c.push(V+1,V,D),z+=3}h.addGroup(f,z,M===!0?1:2),f+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new P0(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ji=class extends mi{constructor(e){super(e),this.uuid=is(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let r=0,i=this.holes.length;r<i;r++)t[r]=this.holes[r].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,r=e.holes.length;t<r;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,r=this.holes.length;t<r;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,r=e.holes.length;t<r;t++){let i=e.holes[t];this.holes.push(new mi().fromJSON(i))}return this}},Eg={triangulate:function(e,t,r=2){let i=t&&t.length,a=i?t[0]*r:e.length,n=hh(e,0,a,r,!0),s=[];if(!n||n.next===n.prev)return s;let o,l,h,c,u,d,p;if(i&&(n=Pg(e,t,n,r)),e.length>80*r){o=h=e[0],l=c=e[1];for(let g=r;g<a;g+=r)u=e[g],d=e[g+1],u<o&&(o=u),d<l&&(l=d),u>h&&(h=u),d>c&&(c=d);p=Math.max(h-o,c-l),p=p!==0?32767/p:0}return Ls(n,s,r,o,l,p,0),s}},Es=class L0{static area(t){let r=t.length,i=0;for(let a=r-1,n=0;n<r;a=n++)i+=t[a].x*t[n].y-t[n].x*t[a].y;return i*.5}static isClockWise(t){return L0.area(t)<0}static triangulateShape(t,r){let i=[],a=[],n=[];Nc(t),Fc(i,t);let s=t.length;r.forEach(Nc);for(let l=0;l<r.length;l++)a.push(s),s+=r[l].length,Fc(i,r[l]);let o=Eg.triangulate(i,a);for(let l=0;l<o.length;l+=3)n.push(o.slice(l,l+3));return n}},Ns=class U0 extends Ae{constructor(t=new ji([new St(.5,.5),new St(-.5,.5),new St(-.5,-.5),new St(.5,-.5)]),r={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:r},t=Array.isArray(t)?t:[t];let i=this,a=[],n=[];for(let o=0,l=t.length;o<l;o++){let h=t[o];s(h)}this.setAttribute("position",new de(a,3)),this.setAttribute("uv",new de(n,2)),this.computeVertexNormals();function s(o){let l=[],h=r.curveSegments!==void 0?r.curveSegments:12,c=r.steps!==void 0?r.steps:1,u=r.depth!==void 0?r.depth:1,d=r.bevelEnabled!==void 0?r.bevelEnabled:!0,p=r.bevelThickness!==void 0?r.bevelThickness:.2,g=r.bevelSize!==void 0?r.bevelSize:p-.1,_=r.bevelOffset!==void 0?r.bevelOffset:0,m=r.bevelSegments!==void 0?r.bevelSegments:3,f=r.extrudePath,w=r.UVGenerator!==void 0?r.UVGenerator:Gg,v,M=!1,F,A,R,z;f&&(v=f.getSpacedPoints(c),M=!0,d=!1,F=f.computeFrenetFrames(c,!1),A=new B,R=new B,z=new B),d||(m=0,p=0,g=0,_=0);let y=o.extractPoints(h),S=y.shape,P=y.holes;if(!Es.isClockWise(S)){S=S.reverse();for(let ke=0,ht=P.length;ke<ht;ke++){let C=P[ke];Es.isClockWise(C)&&(P[ke]=C.reverse())}}let O=Es.triangulateShape(S,P),D=S;for(let ke=0,ht=P.length;ke<ht;ke++){let C=P[ke];S=S.concat(C)}function V(ke,ht,C){return ht||console.error("THREE.ExtrudeGeometry: vec does not exist"),ke.clone().addScaledVector(ht,C)}let J=S.length,K=O.length;function oe(ke,ht,C){let se,rt,_t,st=ke.x-ht.x,Ot=ke.y-ht.y,vt=C.x-ke.x,xt=C.y-ke.y,L=st*st+Ot*Ot,x=st*xt-Ot*vt;if(Math.abs(x)>Number.EPSILON){let H=Math.sqrt(L),ce=Math.sqrt(vt*vt+xt*xt),He=ht.x-Ot/H,_e=ht.y+st/H,gt=C.x-xt/ce,ct=C.y+vt/ce,Mt=((gt-He)*xt-(ct-_e)*vt)/(st*xt-Ot*vt);se=He+st*Mt-ke.x,rt=_e+Ot*Mt-ke.y;let Ct=se*se+rt*rt;if(Ct<=2)return new St(se,rt);_t=Math.sqrt(Ct/2)}else{let H=!1;st>Number.EPSILON?vt>Number.EPSILON&&(H=!0):st<-Number.EPSILON?vt<-Number.EPSILON&&(H=!0):Math.sign(Ot)===Math.sign(xt)&&(H=!0),H?(se=-Ot,rt=st,_t=Math.sqrt(L)):(se=st,rt=Ot,_t=Math.sqrt(L/2))}return new St(se/_t,rt/_t)}let X=[];for(let ke=0,ht=D.length,C=ht-1,se=ke+1;ke<ht;ke++,C++,se++)C===ht&&(C=0),se===ht&&(se=0),X[ke]=oe(D[ke],D[C],D[se]);let Ve=[],it,pt=X.concat();for(let ke=0,ht=P.length;ke<ht;ke++){let C=P[ke];it=[];for(let se=0,rt=C.length,_t=rt-1,st=se+1;se<rt;se++,_t++,st++)_t===rt&&(_t=0),st===rt&&(st=0),it[se]=oe(C[se],C[_t],C[st]);Ve.push(it),pt=pt.concat(it)}for(let ke=0;ke<m;ke++){let ht=ke/m,C=p*Math.cos(ht*Math.PI/2),se=g*Math.sin(ht*Math.PI/2)+_;for(let rt=0,_t=D.length;rt<_t;rt++){let st=V(D[rt],X[rt],se);ft(st.x,st.y,-C)}for(let rt=0,_t=P.length;rt<_t;rt++){let st=P[rt];it=Ve[rt];for(let Ot=0,vt=st.length;Ot<vt;Ot++){let xt=V(st[Ot],it[Ot],se);ft(xt.x,xt.y,-C)}}}let at=g+_;for(let ke=0;ke<J;ke++){let ht=d?V(S[ke],pt[ke],at):S[ke];M?(R.copy(F.normals[0]).multiplyScalar(ht.x),A.copy(F.binormals[0]).multiplyScalar(ht.y),z.copy(v[0]).add(R).add(A),ft(z.x,z.y,z.z)):ft(ht.x,ht.y,0)}for(let ke=1;ke<=c;ke++)for(let ht=0;ht<J;ht++){let C=d?V(S[ht],pt[ht],at):S[ht];M?(R.copy(F.normals[ke]).multiplyScalar(C.x),A.copy(F.binormals[ke]).multiplyScalar(C.y),z.copy(v[ke]).add(R).add(A),ft(z.x,z.y,z.z)):ft(C.x,C.y,u/c*ke)}for(let ke=m-1;ke>=0;ke--){let ht=ke/m,C=p*Math.cos(ht*Math.PI/2),se=g*Math.sin(ht*Math.PI/2)+_;for(let rt=0,_t=D.length;rt<_t;rt++){let st=V(D[rt],X[rt],se);ft(st.x,st.y,u+C)}for(let rt=0,_t=P.length;rt<_t;rt++){let st=P[rt];it=Ve[rt];for(let Ot=0,vt=st.length;Ot<vt;Ot++){let xt=V(st[Ot],it[Ot],se);M?ft(xt.x,xt.y+v[c-1].y,v[c-1].x+C):ft(xt.x,xt.y,u+C)}}}q(),ye();function q(){let ke=a.length/3;if(d){let ht=0,C=J*ht;for(let se=0;se<K;se++){let rt=O[se];et(rt[2]+C,rt[1]+C,rt[0]+C)}ht=c+m*2,C=J*ht;for(let se=0;se<K;se++){let rt=O[se];et(rt[0]+C,rt[1]+C,rt[2]+C)}}else{for(let ht=0;ht<K;ht++){let C=O[ht];et(C[2],C[1],C[0])}for(let ht=0;ht<K;ht++){let C=O[ht];et(C[0]+J*c,C[1]+J*c,C[2]+J*c)}}i.addGroup(ke,a.length/3-ke,0)}function ye(){let ke=a.length/3,ht=0;Ye(D,ht),ht+=D.length;for(let C=0,se=P.length;C<se;C++){let rt=P[C];Ye(rt,ht),ht+=rt.length}i.addGroup(ke,a.length/3-ke,1)}function Ye(ke,ht){let C=ke.length;for(;--C>=0;){let se=C,rt=C-1;rt<0&&(rt=ke.length-1);for(let _t=0,st=c+m*2;_t<st;_t++){let Ot=J*_t,vt=J*(_t+1),xt=ht+se+Ot,L=ht+rt+Ot,x=ht+rt+vt,H=ht+se+vt;mt(xt,L,x,H)}}}function ft(ke,ht,C){l.push(ke),l.push(ht),l.push(C)}function et(ke,ht,C){dt(ke),dt(ht),dt(C);let se=a.length/3,rt=w.generateTopUV(i,a,se-3,se-2,se-1);Rt(rt[0]),Rt(rt[1]),Rt(rt[2])}function mt(ke,ht,C,se){dt(ke),dt(ht),dt(se),dt(ht),dt(C),dt(se);let rt=a.length/3,_t=w.generateSideWallUV(i,a,rt-6,rt-3,rt-2,rt-1);Rt(_t[0]),Rt(_t[1]),Rt(_t[3]),Rt(_t[1]),Rt(_t[2]),Rt(_t[3])}function dt(ke){a.push(l[ke*3+0]),a.push(l[ke*3+1]),a.push(l[ke*3+2])}function Rt(ke){n.push(ke.x),n.push(ke.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),r=this.parameters.shapes,i=this.parameters.options;return Wg(r,i,t)}static fromJSON(t,r){let i=[];for(let n=0,s=t.shapes.length;n<s;n++){let o=r[t.shapes[n]];i.push(o)}let a=t.options.extrudePath;return a!==void 0&&(t.options.extrudePath=new Dr[a.type]().fromJSON(a)),new U0(i,t.options)}},Gg={generateTopUV:function(e,t,r,i,a){let n=t[r*3],s=t[r*3+1],o=t[i*3],l=t[i*3+1],h=t[a*3],c=t[a*3+1];return[new St(n,s),new St(o,l),new St(h,c)]},generateSideWallUV:function(e,t,r,i,a,n){let s=t[r*3],o=t[r*3+1],l=t[r*3+2],h=t[i*3],c=t[i*3+1],u=t[i*3+2],d=t[a*3],p=t[a*3+1],g=t[a*3+2],_=t[n*3],m=t[n*3+1],f=t[n*3+2];return Math.abs(o-c)<Math.abs(s-h)?[new St(s,1-l),new St(h,1-u),new St(d,1-g),new St(_,1-f)]:[new St(o,1-l),new St(c,1-u),new St(p,1-g),new St(m,1-f)]}},Fr=class I0 extends Ae{constructor(t=1,r=32,i=16,a=0,n=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:r,heightSegments:i,phiStart:a,phiLength:n,thetaStart:s,thetaLength:o},r=Math.max(3,Math.floor(r)),i=Math.max(2,Math.floor(i));let l=Math.min(s+o,Math.PI),h=0,c=[],u=new B,d=new B,p=[],g=[],_=[],m=[];for(let f=0;f<=i;f++){let w=[],v=f/i,M=0;f===0&&s===0?M=.5/r:f===i&&l===Math.PI&&(M=-.5/r);for(let F=0;F<=r;F++){let A=F/r;u.x=-t*Math.cos(a+A*n)*Math.sin(s+v*o),u.y=t*Math.cos(s+v*o),u.z=t*Math.sin(a+A*n)*Math.sin(s+v*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(A+M,1-v),w.push(h++)}c.push(w)}for(let f=0;f<i;f++)for(let w=0;w<r;w++){let v=c[f][w+1],M=c[f][w],F=c[f+1][w],A=c[f+1][w+1];(f!==0||s>0)&&p.push(v,M,A),(f!==i-1||l<Math.PI)&&p.push(M,F,A)}this.setIndex(p),this.setAttribute("position",new de(g,3)),this.setAttribute("normal",new de(_,3)),this.setAttribute("uv",new de(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new I0(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},ts=class D0 extends Ae{constructor(t=1,r=.4,i=12,a=48,n=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:r,radialSegments:i,tubularSegments:a,arc:n},i=Math.floor(i),a=Math.floor(a);let s=[],o=[],l=[],h=[],c=new B,u=new B,d=new B;for(let p=0;p<=i;p++)for(let g=0;g<=a;g++){let _=g/a*n,m=p/i*Math.PI*2;u.x=(t+r*Math.cos(m))*Math.cos(_),u.y=(t+r*Math.cos(m))*Math.sin(_),u.z=r*Math.sin(m),o.push(u.x,u.y,u.z),c.x=t*Math.cos(_),c.y=t*Math.sin(_),d.subVectors(u,c).normalize(),l.push(d.x,d.y,d.z),h.push(g/a),h.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=a;g++){let _=(a+1)*p+g-1,m=(a+1)*(p-1)+g-1,f=(a+1)*(p-1)+g,w=(a+1)*p+g;s.push(_,m,w),s.push(m,f,w)}this.setIndex(s),this.setAttribute("position",new de(o,3)),this.setAttribute("normal",new de(l,3)),this.setAttribute("uv",new de(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new D0(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},Or=class N0 extends Ae{constructor(t=new Pr(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),r=64,i=1,a=8,n=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:r,radius:i,radialSegments:a,closed:n};let s=t.computeFrenetFrames(r,n);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new B,l=new B,h=new St,c=new B,u=[],d=[],p=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new de(u,3)),this.setAttribute("normal",new de(d,3)),this.setAttribute("uv",new de(p,2));function _(){for(let v=0;v<r;v++)m(v);m(n===!1?r:0),w(),f()}function m(v){c=t.getPointAt(v/r,c);let M=s.normals[v],F=s.binormals[v];for(let A=0;A<=a;A++){let R=A/a*Math.PI*2,z=Math.sin(R),y=-Math.cos(R);l.x=y*M.x+z*F.x,l.y=y*M.y+z*F.y,l.z=y*M.z+z*F.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=c.x+i*l.x,o.y=c.y+i*l.y,o.z=c.z+i*l.z,u.push(o.x,o.y,o.z)}}function f(){for(let v=1;v<=r;v++)for(let M=1;M<=a;M++){let F=(a+1)*(v-1)+(M-1),A=(a+1)*v+(M-1),R=(a+1)*v+M,z=(a+1)*(v-1)+M;g.push(F,A,z),g.push(A,R,z)}}function w(){for(let v=0;v<=r;v++)for(let M=0;M<=a;M++)h.x=v/r,h.y=M/a,p.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new N0(new Dr[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},Br=class extends Zn{static get type(){return"ShadowMaterial"}constructor(e){super(),this.isShadowMaterial=!0,this.color=new te(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}},we=class extends Zn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=th,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $e,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},xi=class extends we{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new St(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ee(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new te(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new te(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new te(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},es=class{constructor(e,t,r,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(r),this.sampleValues=t,this.valueSize=r,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,r=this._cachedIndex,i=t[r],a=t[r-1];r:{e:{let n;t:{i:if(!(e<i)){for(let s=r+2;;){if(i===void 0){if(e<a)break i;return r=t.length,this._cachedIndex=r,this.copySampleValue_(r-1)}if(r===s)break;if(a=i,i=t[++r],e<i)break e}n=t.length;break t}if(!(e>=a)){let s=t[1];e<s&&(r=2,a=s);for(let o=r-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===o)break;if(i=a,a=t[--r-1],e>=a)break e}n=r,r=0;break t}break r}for(;r<n;){let s=r+n>>>1;e<t[s]?n=s:r=s+1}if(i=t[r],a=t[r-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return r=t.length,this._cachedIndex=r,this.copySampleValue_(r-1)}this._cachedIndex=r,this.intervalChanged_(r,a,i)}return this.interpolate_(r,a,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,r=this.sampleValues,i=this.valueSize,a=e*i;for(let n=0;n!==i;++n)t[n]=r[a+n];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Zo=class extends es{constructor(e,t,r,i){super(e,t,r,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nl,endingEnd:Nl}}intervalChanged_(e,t,r){let i=this.parameterPositions,a=e-2,n=e+1,s=i[a],o=i[n];if(s===void 0)switch(this.getSettings_().endingStart){case Fl:a=e,s=2*t-r;break;case Ol:a=i.length-2,s=t+i[a]-i[a+1];break;default:a=e,s=r}if(o===void 0)switch(this.getSettings_().endingEnd){case Fl:n=e,o=2*r-t;break;case Ol:n=1,o=r+i[1]-i[0];break;default:n=e-1,o=t}let l=(r-t)*.5,h=this.valueSize;this._weightPrev=l/(t-s),this._weightNext=l/(o-r),this._offsetPrev=a*h,this._offsetNext=n*h}interpolate_(e,t,r,i){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,h=this._offsetPrev,c=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(r-t)/(i-t),g=p*p,_=g*p,m=-u*_+2*u*g-u*p,f=(1+u)*_+(-1.5-2*u)*g+(-.5+u)*p+1,w=(-1-d)*_+(1.5+d)*g+.5*p,v=d*_-d*g;for(let M=0;M!==s;++M)a[M]=m*n[h+M]+f*n[l+M]+w*n[o+M]+v*n[c+M];return a}},$o=class extends es{constructor(e,t,r,i){super(e,t,r,i)}interpolate_(e,t,r,i){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,h=(r-t)/(i-t),c=1-h;for(let u=0;u!==s;++u)a[u]=n[l+u]*c+n[o+u]*h;return a}},Jo=class extends es{constructor(e,t,r,i){super(e,t,r,i)}interpolate_(e){return this.copySampleValue_(e-1)}},ln=class{constructor(e,t,r,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=cr(t,this.TimeBufferType),this.values=cr(r,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,r;if(t.toJSON!==this.toJSON)r=t.toJSON(e);else{r={name:e.name,times:cr(e.times,Array),values:cr(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(r.interpolation=i)}return r.type=e.ValueTypeName,r}InterpolantFactoryMethodDiscrete(e){return new Jo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new $o(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Zo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case mr:t=this.InterpolantFactoryMethodDiscrete;break;case wo:t=this.InterpolantFactoryMethodLinear;break;case sa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let r="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(r);return console.warn("THREE.KeyframeTrack:",r),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mr;case this.InterpolantFactoryMethodLinear:return wo;case this.InterpolantFactoryMethodSmooth:return sa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let r=0,i=t.length;r!==i;++r)t[r]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let r=0,i=t.length;r!==i;++r)t[r]*=e}return this}trim(e,t){let r=this.times,i=r.length,a=0,n=i-1;for(;a!==i&&r[a]<e;)++a;for(;n!==-1&&r[n]>t;)--n;if(++n,a!==0||n!==i){a>=n&&(n=Math.max(n,1),a=n-1);let s=this.getValueSize();this.times=r.slice(a,n),this.values=this.values.slice(a*s,n*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let r=this.times,i=this.values,a=r.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let n=null;for(let s=0;s!==a;s++){let o=r[s];if(typeof o=="number"&&isNaN(o)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,s,o),e=!1;break}if(n!==null&&n>o){console.error("THREE.KeyframeTrack: Out of order keys.",this,s,o,n),e=!1;break}n=o}if(i!==void 0&&Xg(i))for(let s=0,o=i.length;s!==o;++s){let l=i[s];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,s,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),r=this.getValueSize(),i=this.getInterpolation()===sa,a=e.length-1,n=1;for(let s=1;s<a;++s){let o=!1,l=e[s],h=e[s+1];if(l!==h&&(s!==1||l!==e[0]))if(i)o=!0;else{let c=s*r,u=c-r,d=c+r;for(let p=0;p!==r;++p){let g=t[c+p];if(g!==t[u+p]||g!==t[d+p]){o=!0;break}}}if(o){if(s!==n){e[n]=e[s];let c=s*r,u=n*r;for(let d=0;d!==r;++d)t[u+d]=t[c+d]}++n}}if(a>0){e[n]=e[a];for(let s=a*r,o=n*r,l=0;l!==r;++l)t[o+l]=t[s+l];++n}return n!==e.length?(this.times=e.slice(0,n),this.values=t.slice(0,n*r)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),r=this.constructor,i=new r(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}},ln.prototype.TimeBufferType=Float32Array,ln.prototype.ValueBufferType=Float32Array,ln.prototype.DefaultInterpolation=wo,_i=class extends ln{constructor(e,t,r){super(e,t,r)}},_i.prototype.ValueTypeName="bool",_i.prototype.ValueBufferType=Array,_i.prototype.DefaultInterpolation=mr,_i.prototype.InterpolantFactoryMethodLinear=void 0,_i.prototype.InterpolantFactoryMethodSmooth=void 0,Ko=class extends ln{},Ko.prototype.ValueTypeName="color",Qo=class extends ln{},Qo.prototype.ValueTypeName="number",jo=class extends es{constructor(e,t,r,i){super(e,t,r,i)}interpolate_(e,t,r,i){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=(r-t)/(i-t),l=e*s;for(let h=l+s;l!==h;l+=4)pn.slerpFlat(a,0,n,l-s,n,l,o);return a}},zr=class extends ln{InterpolantFactoryMethodLinear(e){return new jo(this.times,this.values,this.getValueSize(),e)}},zr.prototype.ValueTypeName="quaternion",zr.prototype.InterpolantFactoryMethodSmooth=void 0,vi=class extends ln{constructor(e,t,r){super(e,t,r)}},vi.prototype.ValueTypeName="string",vi.prototype.ValueBufferType=Array,vi.prototype.DefaultInterpolation=mr,vi.prototype.InterpolantFactoryMethodLinear=void 0,vi.prototype.InterpolantFactoryMethodSmooth=void 0,tl=class extends ln{},tl.prototype.ValueTypeName="vector",el=class{constructor(e,t,r){let i=this,a=!1,n=0,s=0,o,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=r,this.itemStart=function(h){s++,a===!1&&i.onStart!==void 0&&i.onStart(h,n,s),a=!0},this.itemEnd=function(h){n++,i.onProgress!==void 0&&i.onProgress(h,n,s),n===s&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,c){return l.push(h,c),this},this.removeHandler=function(h){let c=l.indexOf(h);return c!==-1&&l.splice(c,2),this},this.getHandler=function(h){for(let c=0,u=l.length;c<u;c+=2){let d=l[c],p=l[c+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null}}},qg=new el,nl=class{constructor(e){this.manager=e!==void 0?e:qg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let r=this;return new Promise(function(i,a){r.load(e,i,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}},nl.DEFAULT_MATERIAL_NAME="__DEFAULT",kr=class extends Be{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new te(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Fa=new re,Oc=new B,Bc=new B,Vr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new St(512,512),this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rs,this._frameExtents=new St(1,1),this._viewportCount=1,this._viewports=[new ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,r=this.matrix;Oc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Oc),Bc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Bc),t.updateMatrixWorld(),Fa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fa),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(Fa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},zc=new re,ys=new B,Oa=new B,il=class extends Vr{constructor(){super(new Re(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new St(4,2),this._viewportCount=6,this._viewports=[new ue(2,1,1,1),new ue(0,1,1,1),new ue(3,1,1,1),new ue(1,1,1,1),new ue(3,0,1,1),new ue(1,0,1,1)],this._cubeDirections=[new B(1,0,0),new B(-1,0,0),new B(0,0,1),new B(0,0,-1),new B(0,1,0),new B(0,-1,0)],this._cubeUps=[new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,0,1),new B(0,0,-1)]}updateMatrices(e,t=0){let r=this.camera,i=this.matrix,a=e.distance||r.far;a!==r.far&&(r.far=a,r.updateProjectionMatrix()),ys.setFromMatrixPosition(e.matrixWorld),r.position.copy(ys),Oa.copy(r.position),Oa.add(this._cubeDirections[t]),r.up.copy(this._cubeUps[t]),r.lookAt(Oa),r.updateMatrixWorld(),i.makeTranslation(-ys.x,-ys.y,-ys.z),zc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zc)}},Hr=class extends kr{constructor(e,t,r=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=r,this.decay=i,this.shadow=new il}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},sl=class extends Vr{constructor(){super(new wr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Gr=class extends kr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.target=new Be,this.shadow=new sl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Wr=class extends Ae{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},vl="\\[\\]\\.:\\/",Yg=new RegExp("["+vl+"]","g"),yl="[^"+vl+"]",Zg="[^"+vl.replace("\\.","")+"]",$g=/((?:WC+[\/:])*)/.source.replace("WC",yl),Jg=/(WCOD+)?/.source.replace("WCOD",Zg),Kg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yl),Qg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yl),jg=new RegExp("^"+$g+Jg+Kg+Qg+"$"),t0=["material","materials","bones","map"],rl=class{constructor(e,t,r){let i=r||me.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let r=this._targetGroup.nCachedObjects_,i=this._bindings[r];i!==void 0&&i.getValue(e,t)}setValue(e,t){let r=this._bindings;for(let i=this._targetGroup.nCachedObjects_,a=r.length;i!==a;++i)r[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,r=e.length;t!==r;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,r=e.length;t!==r;++t)e[t].unbind()}},me=class In{constructor(t,r,i){this.path=r,this.parsedPath=i||In.parseTrackName(r),this.node=In.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,r,i){return t&&t.isAnimationObjectGroup?new In.Composite(t,r,i):new In(t,r,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Yg,"")}static parseTrackName(t){let r=jg.exec(t);if(r===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:r[2],objectName:r[3],objectIndex:r[4],propertyName:r[5],propertyIndex:r[6]},a=i.nodeName&&i.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let n=i.nodeName.substring(a+1);t0.indexOf(n)!==-1&&(i.nodeName=i.nodeName.substring(0,a),i.objectName=n)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,r){if(r===void 0||r===""||r==="."||r===-1||r===t.name||r===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(r);if(i!==void 0)return i}if(t.children){let i=function(n){for(let s=0;s<n.length;s++){let o=n[s];if(o.name===r||o.uuid===r)return o;let l=i(o.children);if(l)return l}return null},a=i(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,r){t[r]=this.targetObject[this.propertyName]}_getValue_array(t,r){let i=this.resolvedProperty;for(let a=0,n=i.length;a!==n;++a)t[r++]=i[a]}_getValue_arrayElement(t,r){t[r]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,r){this.resolvedProperty.toArray(t,r)}_setValue_direct(t,r){this.targetObject[this.propertyName]=t[r]}_setValue_direct_setNeedsUpdate(t,r){this.targetObject[this.propertyName]=t[r],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,r){this.targetObject[this.propertyName]=t[r],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,r){let i=this.resolvedProperty;for(let a=0,n=i.length;a!==n;++a)i[a]=t[r++]}_setValue_array_setNeedsUpdate(t,r){let i=this.resolvedProperty;for(let a=0,n=i.length;a!==n;++a)i[a]=t[r++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,r){let i=this.resolvedProperty;for(let a=0,n=i.length;a!==n;++a)i[a]=t[r++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,r){this.resolvedProperty[this.propertyIndex]=t[r]}_setValue_arrayElement_setNeedsUpdate(t,r){this.resolvedProperty[this.propertyIndex]=t[r],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,r){this.resolvedProperty[this.propertyIndex]=t[r],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,r){this.resolvedProperty.fromArray(t,r)}_setValue_fromArray_setNeedsUpdate(t,r){this.resolvedProperty.fromArray(t,r),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,r){this.resolvedProperty.fromArray(t,r),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,r){this.bind(),this.getValue(t,r)}_setValue_unbound(t,r){this.bind(),this.setValue(t,r)}bind(){let t=this.node,r=this.parsedPath,i=r.objectName,a=r.propertyName,n=r.propertyIndex;if(t||(t=In.findNode(this.rootNode,r.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=r.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let s=t[a];if(s===void 0){let h=r.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+a+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(n!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[n]!==void 0&&(n=t.morphTargetDictionary[n])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=n}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}},me.Composite=rl,me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},me.prototype.GetterByBindingType=[me.prototype._getValue_direct,me.prototype._getValue_array,me.prototype._getValue_arrayElement,me.prototype._getValue_toArray],me.prototype.SetterByBindingTypeAndVersioning=[[me.prototype._setValue_direct,me.prototype._setValue_direct_setNeedsUpdate,me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[me.prototype._setValue_array,me.prototype._setValue_array_setNeedsUpdate,me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[me.prototype._setValue_arrayElement,me.prototype._setValue_arrayElement_setNeedsUpdate,me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[me.prototype._setValue_fromArray,me.prototype._setValue_fromArray_setNeedsUpdate,me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],S0=new Float32Array(1),kc=new re,Xr=class{constructor(e,t,r=0,i=1/0){this.ray=new Yn(e,t),this.near=r,this.far=i,this.camera=null,this.layers=new Cs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return kc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(kc),this}intersectObject(e,t=!0,r=[]){return al(e,this,r,t),r.sort(Vc),r}intersectObjects(e,t=!0,r=[]){for(let i=0,a=e.length;i<a;i++)al(e[i],this,r,t);return r.sort(Vc),r}},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170")});function as(e){let t=new Je;return t.color.setScalar(e),t}var Jr,fh=ds(()=>{Jn(),Jr=class extends fi{constructor(){super();let e=new on;e.deleteAttribute("uv");let t=new we({side:Le}),r=new we,i=new Hr(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let a=new ee(e,t);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);let n=new ee(e,r);n.position.set(-10.906,2.009,1.846),n.rotation.set(0,-.195,0),n.scale.set(2.328,7.905,4.651),this.add(n);let s=new ee(e,r);s.position.set(-5.607,-.754,-.758),s.rotation.set(0,.994,0),s.scale.set(1.97,1.534,3.955),this.add(s);let o=new ee(e,r);o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),this.add(o);let l=new ee(e,r);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);let h=new ee(e,r);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let c=new ee(e,r);c.position.set(-2.193,-.369,-5.547),c.rotation.set(0,.516,0),c.scale.set(3.875,3.487,2.986),this.add(c);let u=new ee(e,as(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);let d=new ee(e,as(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);let p=new ee(e,as(17));p.position.set(14.904,12.198,-1.832),p.scale.set(.15,4.265,6.331),this.add(p);let g=new ee(e,as(43));g.position.set(-.462,8.89,14.52),g.scale.set(4.38,5.441,.088),this.add(g);let _=new ee(e,as(20));_.position.set(3.235,11.486,-12.541),_.scale.set(2.5,2,.1),this.add(_);let m=new ee(e,as(100));m.position.set(0,20,0),m.scale.set(1,.1,1),this.add(m)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}}}),gh={};Lh(gh,{createStage:()=>s0,phone:()=>ea,trail:()=>le});function s0(e,t){let r=gn("#cam"),i=gn("#top"),{say:a,hint:n,fail:s,waitFor:o}=t,l=580,h=new fi,c=new xe,u=new Re(60,1,2,3e3);h.add(c),c.visible=!1;let d,p,g=!1,_=!1,m=0,f=1,w=1,v=(j=c.rotation.y)=>{let Y=d.shade().mid,je=c.localToWorld(Y.clone());c.rotation.y=j,c.scale.setScalar(f*w),c.updateMatrixWorld(!0);let U=c.localToWorld(Y.clone());c.position.x+=je.x-U.x,c.position.z+=je.z-U.z,c.updateMatrixWorld(!0),Ot=!1},M=new Gr(16774372,1.7*(e.light??1));M.castShadow=!0,M.shadow.mapSize.set(1024,1024),M.shadow.bias=-6e-4,M.shadow.radius=5,c.add(M,M.target);let F=new ee(new $n(l*2,l*2).rotateX(-Math.PI/2),new Br({opacity:.5,depthWrite:!1}));F.receiveShadow=!0,F.renderOrder=-2,c.add(F);let A=document.createElement("canvas");A.width=A.height=64;{let j=A.getContext("2d"),Y=j.createRadialGradient(32,32,0,32,32,32);for(let je=0;je<=8;je++)Y.addColorStop(je/8,`rgba(0,0,0,${(.8*Math.pow(1-je/8,1.3)).toFixed(3)})`);j.fillStyle=Y,j.fillRect(0,0,64,64)}let R=new Je({map:new pi(A),transparent:!0,depthWrite:!1,toneMapped:!1}),z=new $n(1,1).rotateX(-Math.PI/2),y=[];function S(){let{mid:j,r:Y,spots:je=[]}=d.shade(),U=M.shadow.camera,pe=c.scale.x,Z=Y*pe;for(M.target.position.copy(j),M.position.copy(j).addScaledVector(xn(-.27,.9,.33),Y*3),Math.abs((U.right||0)-Z)>Z*.03&&(U.left=U.bottom=-Z,U.right=U.top=Z,U.near=Z*.5,U.far=Z*6,M.shadow.normalBias=Y*.003,U.updateProjectionMatrix());y.length<je.length;){let Q=new ee(z,R.clone());Q.renderOrder=-1,c.add(Q),y.push(Q)}y.forEach((Q,lt)=>{let Ge=je[lt];if(Q.visible=!!Ge,!Ge)return;let wt=Math.max(0,Ge.y||0),At=1.35+wt*.012;Q.position.set(Ge.x,.12,Ge.z),Q.rotation.y=Ge.turn||0,Q.scale.set(Ge.w*At+wt*.3,1,Ge.d*At+wt*.3),Q.material.opacity=.9*Math.exp(-wt/7)})}let P=()=>c.localToWorld(d.shade().mid.clone().setY(0)),O=new Xr,D=new sn(ph,0),V=xn(),J=(j,Y)=>(O.setFromCamera(new St(j/innerWidth*2-1,1-Y/innerHeight*2),u),O.ray),K=(j,Y)=>J(j,Y).intersectPlane(D,V)&&O.ray.origin.distanceTo(V)<1200?V:null;function oe(j){let Y=K(innerWidth/2,innerHeight*.58);return!Y||u.position.y<8?(j==="button"&&(n("Point the phone at the floor, then tap Put it here.",5),le("no floor there",{cameraHeightCm:Math.round(u.position.y)})),!1):(c.position.copy(Y),c.rotation.y=Math.atan2(u.position.x-Y.x,u.position.z-Y.z),c.scale.setScalar(f*w),c.visible=!0,c.updateMatrixWorld(!0),(!g||j==="button")&&(pt=it=null,d.home(c.worldToLocal(u.position.clone()))),g=!0,Ot=!1,S(),le("placed by "+j,{cameraHeightCm:Math.round(u.position.y),floorDistanceCm:Math.round(Math.hypot(Y.x-u.position.x,Y.z-u.position.z)),size:+c.scale.x.toFixed(2)}),!0)}let X=new Map,Ve=new re,it=null,pt=null,at=null,q=null,ye=(j,Y)=>{let je=J(j,Y).clone().applyMatrix4(Ve.copy(c.matrixWorld).invert());return je.direction.normalize(),je},Ye=j=>Math.max(1,j*.02);function ft(){let j=it;it=null;let Y=ye(j.p.x,j.p.y),je=j.at.clone().sub(Y.origin).dot(Y.direction),U=e.raise??22,pe=Math.max(.2,-Y.direction.y),Z=Math.min(.45,U/(je*pe));pt={...j,d:je,near:Z,up:Math.max(0,U-Z*je*-Y.direction.y),t:0,top:0,track:[]},d.grab(j.id,j.at.clone()),e.sound?.lift(),le("picked up",{id:typeof j.id=="string"?j.id:void 0,reachCm:Math.round(je)})}function et(j){let Y=pt;Y.t+=j;let je=os(Y.t/.4),U=je*je*(3-2*je),pe=ye(Y.p.x,Y.p.y),Z=Y.d*(1-Y.near*U),Q=pe.at(Z,xn());for(Q.y+=Y.up*U,Q.set(os(Q.x,-l,l),os(Q.y,2,300),os(Q.z,-l,l)),Y.top=Math.max(Y.top,Q.y),Y.track.push({t:m,at:Q.clone()});Y.track.length>2&&m-Y.track[0].t>.12;)Y.track.shift();d.drag(Q,{ray:pe,depth:Z,dt:j})}function mt(){let j=pt;pt=null;let Y=j.track[0],je=j.track.at(-1),U=Y&&je.t>Y.t?je.at.clone().sub(Y.at).divideScalar(je.t-Y.t):xn();le("let go",{highestCm:Math.round(j.top),heldSec:+j.t.toFixed(1),speedCmS:Math.round(U.length()),...d.letGo(U)||{}})}let dt=()=>{let[j,Y]=[...X.values()];return{d:Math.hypot(j.x-Y.x,j.y-Y.y),a:Math.atan2(Y.y-j.y,Y.x-j.x)}};r.addEventListener("pointerdown",j=>{if(!g||pt||X.size>1)return;try{r.setPointerCapture(j.pointerId)}catch{}let Y={x:j.clientX,y:j.clientY,x0:j.clientX,y0:j.clientY};if(X.set(j.pointerId,Y),X.size===2){it=null,q&&(q=null,d.floorOff?.());let Z=dt();at={d:Z.d/w,a:Z.a,turn:c.rotation.y};return}let je=ye(Y.x,Y.y),U=d.shade().mid,pe=d.pick(je,Ye(U.distanceTo(je.origin)));pe?it={...pe,p:Y,t:m}:d.floor&&(q=Y)}),r.addEventListener("pointermove",j=>{let Y=X.get(j.pointerId);if(Y&&(Y.x=j.clientX,Y.y=j.clientY,it?.p===Y&&Math.hypot(Y.x-Y.x0,Y.y-Y.y0)>8&&ft(),at&&X.size===2)){let je=dt(),U=os(je.d/at.d,.3,5);Math.abs(U-1)<.07&&(U=1),w=U,v(at.turn-(je.a-at.a)),n(U===1?"True size":Math.round(U*100)+"%",1.2)}});let Rt=j=>{let Y=X.get(j.pointerId);if(X.delete(j.pointerId)){if(at&&X.size<2){at=null,le("resized",{size:+w.toFixed(2)});return}if(it?.p===Y){let je=it;it=null,le("tapped it"),d.tap?.(je.id,je.at);return}if(pt?.p===Y)return mt();q===Y&&(q=null,d.floorOff?.())}};r.addEventListener("pointerup",Rt),r.addEventListener("pointercancel",Rt),document.addEventListener("contextmenu",j=>j.preventDefault());for(let j of["gesturestart","dblclick"])document.addEventListener(j,Y=>Y.preventDefault());let ke=gn("#pad"),ht=gn("#pad i"),C={id:null,x:0,y:0,t:0,runs:0},se=xn(),rt=xn();if(e.stick){gn("#tools").classList.add("stick");let j=je=>{let U=ke.getBoundingClientRect(),pe=U.width*.36,Z=(je.clientX-U.left-U.width/2)/pe,Q=(je.clientY-U.top-U.height/2)/pe,lt=Math.hypot(Z,Q),Ge=Math.min(1,lt);lt>1&&(Z/=lt,Q/=lt),ht.style.transform=`translate(${(Z*pe).toFixed(1)}px,${(Q*pe).toFixed(1)}px)`;let wt=Ge<.12?0:.25+.75*(Ge-.12)/.88;C.x=Ge?Z/Ge*wt:0,C.y=Ge?Q/Ge*wt:0},Y=je=>{C.id===null||je&&je.pointerId!==C.id||(C.runs++<12&&le("stick",{sec:+(m-C.t).toFixed(1)}),C.id=null,C.x=C.y=0,ht.style.transform="",ke.classList.remove("on"))};ke.addEventListener("pointerdown",je=>{if(je.preventDefault(),C.id===null){C.id=je.pointerId,C.t=m;try{ke.setPointerCapture(je.pointerId)}catch{}ke.classList.add("on"),j(je)}}),ke.addEventListener("pointermove",je=>{je.pointerId===C.id&&j(je)});for(let je of["pointerup","pointercancel","lostpointercapture"])ke.addEventListener(je,Y);addEventListener("blur",()=>Y())}function _t(){let j=u.matrixWorld.elements,Y=Math.min(1,Math.abs(j[9]));se.set(j[4]*Y-j[8]*(1-Y),0,j[6]*Y-j[10]*(1-Y)).normalize(),rt.set(-se.z,0,se.x).multiplyScalar(C.x).addScaledVector(se,-C.y).applyAxisAngle(ph,-c.rotation.y),pt&&rt.set(0,0,0),e.stick===!0?d.drive?.(rt.x,rt.z):e.stick(rt.x,rt.z,d)}gn("#here").onclick=()=>{oe("button")&&a()};for(let j of e.buttons||[]){let Y=document.createElement("button");Y.className="ar",Y.textContent=j.label,Y.onclick=()=>{if(!g)return;le("button "+Y.textContent),Ot=!1;let je=j.run(d,Y);typeof je=="string"&&(Y.textContent=je)},gn("#here").before(Y)}let st=()=>{gn("#tools").classList.add("on"),e.stick&&(ke.classList.add("show"),gn("#sway").classList.add("high"))},Ot=!1;function vt(j){if(m+=j,!g)return;if(it&&m-it.t>.14&&ft(),pt&&et(j),e.stick&&_t(),q){let je=K(q.x,q.y);je&&d.floor(c.worldToLocal(je.clone()))}d.step(j);let Y=!!d.still?.()&&!at&&Ot;Y||S(),p.shadowMap.needsUpdate=!Y,Ot=!0}let xt=()=>{let j=Math.min(2,devicePixelRatio||1);r.width=Math.round(innerWidth*j),r.height=Math.round(innerHeight*j),(i.width!==r.width||i.height!==r.height)&&(p?p.setSize(r.width,r.height,!1):(i.width=r.width,i.height=r.height)),Ot=!1},L=(async()=>{await new Promise(bt=>requestAnimationFrame(()=>setTimeout(bt,30))),d=await e.build({say:n,trail:le,sound:e.sound,phone:ea}),c.add(d.group),d.home(xn(0,120,100)),le("object ready",{three:"170"});let j=performance.now(),Y=0,je=j,U=async()=>{Y=Math.max(Y,performance.now()-je),await n0(),je=performance.now()};xt(),p=new Er({canvas:i,alpha:!0,antialias:!0,powerPreference:"high-performance"}),p.setPixelRatio(1),p.setSize(i.width,i.height,!1),p.setClearColor(0,0),p.toneMapping=e.tone??ll,p.shadowMap.enabled=!0,p.shadowMap.type=ol,await U();let pe=new Ji(p);h.environment=pe.fromScene(new Jr,.03).texture,h.environmentIntensity=.75*(e.light??1),pe.dispose(),await U(),i.style.visibility="hidden",c.visible=!0,S();let{mid:Z,r:Q}=d.shade(),lt=new Re(60,innerWidth/innerHeight,2,3e3);lt.position.copy(Z).add(xn(0,Q*1.6,Q*2.4)),lt.lookAt(Z),lt.updateMatrixWorld(!0);let Ge=await i0(p.compileAsync(h,lt),9e3);await U();let wt=new Set;h.traverse(bt=>{for(let kt of[].concat(bt.material||[]))for(let Vt of Object.values(kt))Vt?.isTexture&&Vt.image&&wt.add(Vt)});for(let bt of wt)p.initTexture(bt),await U();let At=[];h.traverseVisible(bt=>{bt.isMesh&&At.push(bt)});let It=At.map(bt=>bt.layers.mask);At.forEach(bt=>{bt.layers.mask=0});for(let bt=0;bt<At.length;bt++)At[bt].layers.mask=It[bt],p.render(h,lt),At[bt].layers.mask=0,await U();At.forEach((bt,kt)=>{bt.layers.mask=It[kt]}),p.render(h,lt),await U();let Dt={triangles:p.info.render.triangles,draws:p.info.render.calls};p.clear(),p.shadowMap.autoUpdate=!1,i.style.visibility="",c.visible=g,_=!0,le("drawing ready",{tookMs:Math.round(performance.now()-j),longestStepMs:Math.round(Y),shaders:Ge==="late"?"late":"ok",textures:wt.size,parts:At.length,...Dt})})();L.catch(j=>s("object",j,"It did not load. Please reload the page."));let x=0,H=0,ce=0,He=0,_e=0,gt={move:0,draw:0};function ct(j){if(!(!g||_e>5)){if(!ce){ce=He=j,x=H=gt.move=gt.draw=0;return}H=Math.max(H,j-He),He=j,x++,j-ce>1e4&&(le("frames, 10 s",{lap:++_e,fps:Math.round(x/(j-ce)*1e3),worstMs:Math.round(H),moveMs:+(gt.move/x).toFixed(1),drawMs:+(gt.draw/x).toFixed(1),cameraHeightCm:Math.round(u.position.y)}),ce=0)}}let Mt="Point at the floor and move the phone slowly forward and back.",Ct="Move the phone forward and back to get the true size.",nt=()=>performance.now();function yt(){let j=0,Y=0,je=0,U=0,pe=100,Z=0,Q="",lt=!1,Ge=0;return{name:"present",onCameraStatusChange:({status:wt})=>{le("camera "+wt),wt==="hasVideo"&&(t.live(_),a(Mt),t.sway(_),o("floor","Still looking for the floor. More light helps, and a rug or floorboards are easier to follow than a plain floor.")),wt==="failed"&&(o(),a("The camera did not open. In Settings, Apps, Safari, Camera, choose Allow, then try again."),t.idle("Try again",()=>location.reload()))},onStart:({canvasWidth:wt,canvasHeight:At,videoWidth:It,videoHeight:Dt})=>{XR8.XrController.updateCameraProjectionMatrix({origin:{x:0,y:1.3,z:0},facing:{w:1,x:0,y:0,z:0},cam:{pixelRectWidth:wt,pixelRectHeight:At,nearClipPlane:u.near,farClipPlane:u.far}}),le("camera picture on screen",{canvas:[wt,At],video:[It,Dt]})},onCanvasSizeChange:xt,onVideoSizeChange:xt,onDeviceOrientationChange:xt,onUpdate:({processCpuResult:wt})=>{let At=nt(),It=j?(At-j)/1e3:.016,Dt=Math.min(.05,It),bt=wt?.reality;if(j=At,!bt)return;let kt=bt.trackingStatus+" "+bt.trackingReason;kt!==Q&&(Q=kt,le("tracking "+kt,{cameraHeightCm:Math.round(bt.position.y*100)})),u.position.set(bt.position.x*100,bt.position.y*100,bt.position.z*100),u.quaternion.set(bt.rotation.x,bt.rotation.y,bt.rotation.z,bt.rotation.w),bt.intrinsics&&(u.projectionMatrix.fromArray(bt.intrinsics),u.projectionMatrixInverse.copy(u.projectionMatrix).invert()),u.updateMatrixWorld(!0);let Vt=bt.trackingStatus==="NORMAL";if(je+=It,Z++,Y=Vt?Y+Dt:0,g||(f=Vt?1:1/1.2),Vt&&!lt){lt=!0;let Yt=os(u.position.y/pe,.3,3);if(g){let $t=P();f*=Yt,c.position.x+=$t.x*(Yt-1),c.position.z+=$t.z*(Yt-1),c.updateMatrixWorld(!0),v()}le("true size known",{afterSec:+je.toFixed(1),fromCm:Math.round(pe),toCm:Math.round(u.position.y)}),Ge&&je>Ge&&a(),Ge=0}else Math.abs(u.position.y/pe-1)>.1&&le("tracking stumbled",{fromCm:Math.round(pe),toCm:Math.round(u.position.y)});lt&&f!==1&&(f=Math.abs(f-1)<.002?1:1+(f-1)*Math.exp(-Dt*3.5),g&&v());let Wt=Yt=>{oe(Yt)&&(o(),t.done(),st(),n(e.hint,9),Ge=lt?0:je+9.5,le("first floor",{sure:Vt,afterSec:+je.toFixed(1),fpsBefore:Math.round(Z/je),light:bt.lighting?.exposure}))};!g&&!_?je>2&&a("Getting it ready\u2026"):!g&&Y>.3?Wt("itself"):!g&&je>2&&At>U&&(U=At+400,Wt("patience"));let Xt=Ge>0&&je>Ge;Xt&&je>Ge+10?(Ge=0,a()):Xt&&!pt&&C.id===null&&a(Ct),t.sway(_&&!lt&&(!g||Xt&&Ge>0&&!pt)),pe=u.position.y;let ta=performance.now();vt(Dt),gt.move+=performance.now()-ta,ct(At)},onRender:()=>{if(!g)return;let wt=performance.now();p.render(h,u),gt.draw+=performance.now()-wt},onException:wt=>s("tracking engine",wt,"The room tracking stopped. Please reload the page.")}}let ut=Si?Promise.resolve():new Promise((j,Y)=>{if(window.XR8)return j();addEventListener("xrloaded",j,{once:!0});let je=document.createElement("script");je.src=new URL("./xr/xr.js",import.meta.url).href,je.async=!0,je.dataset.preloadChunks="slam",je.onerror=()=>Y(new Error("xr.js did not load")),document.head.append(je)});ut.then(()=>{if(Si)return;let j={allowedDevices:XR8.XrConfig.device().MOBILE};le("engine loaded",{fits:XR8.XrDevice.isDeviceBrowserCompatible(j),why:XR8.XrDevice.incompatibleReasons(j)})}).catch(()=>{});async function Ft(j){if(Si)return await L,Tt();let Y=await j;if(le("motion permission: "+(Y.join(", ")||"not needed")),Y.some(je=>je!=="granted")){a("Motion access was refused. Close this tab, open the link again and tap Allow."),t.idle("Try again");return}o("engine","This is taking a while to load. It is about 9 MB the first time.");try{await ut}catch(je){return s("engine",je,"The room tracking did not load. Please reload the page.")}t.busy("If your phone asks, tap Allow."),o("camera","The camera has not opened yet. If a question about the camera is showing, tap Allow.");try{xt(),XR8.XrController.configure({scale:"absolute",enableLighting:!0,disableWorldTracking:!1}),XR8.addCameraPipelineModules([XR8.GlTextureRenderer.pipelineModule(),XR8.XrController.pipelineModule(),yt()]),await XR8.run({canvas:r,allowedDevices:XR8.XrConfig.device().MOBILE})}catch(je){s("start",je,"The camera view did not start. Please reload the page.")}}t.onStart(Ft),window.arSpot=()=>{let j=c.localToWorld(d.shade().mid.clone()).project(u);return[(j.x+1)/2*innerWidth,(1-j.y)/2*innerHeight]},window.arState=()=>({placed:g,ready:_,base:+f.toFixed(3),eye:u.position.toArray().map(Math.round),size:+c.scale.x.toFixed(2),mid:d?.shade().mid.toArray().map(j=>+j.toFixed(1)),still:d?.still?.(),held:!!pt});function Tt(){xt(),p.autoClear=!1,t.live(!0),st();let j=document.createElement("canvas");j.width=j.height=1024;let Y=j.getContext("2d"),je=7,U=()=>(je=je*16807%2147483647)/2147483647;for(let At=0;At<8;At++){let It=-U()*500;for(;It<1024;){let Dt=380+U()*300,bt=44+U()*12;Y.fillStyle=`hsl(${28+U()*5},${30+U()*8}%,${bt}%)`,Y.fillRect(At*128,It,128,Dt);for(let kt=0;kt<26;kt++)Y.fillStyle=`rgba(60,30,10,${.03+U()*.07})`,Y.fillRect(At*128+U()*128,It,1+U()*3,Dt);Y.fillStyle="#0006",Y.fillRect(At*128,It,128,2),It+=Dt}Y.fillRect(At*128,0,2,1024)}let pe=new pi(j);pe.colorSpace=Ce,pe.wrapS=pe.wrapT=hi,pe.repeat.set(12,12),pe.anisotropy=8;let Z=new fi;Z.background=new te(12170410),Z.add(new ee(new $n(1200,1200).rotateX(-Math.PI/2),new Je({map:pe})));let Q=new ee(new on(30,.3,3),new Je({color:16777215}));Z.add(Q),u.fov=62;let lt=()=>{u.aspect=innerWidth/innerHeight,u.updateProjectionMatrix()};if(lt(),addEventListener("resize",()=>{xt(),lt()}),window.eye=(At,It,Dt,bt=0,kt=0,Vt=0)=>{u.position.set(At,It,Dt),u.lookAt(bt,kt,Vt),u.updateMatrixWorld(!0)},window.go=(At,It=60)=>{for(let Dt=0;Dt<At*It;Dt++)vt(1/It);return p.clear(),p.render(Z,u),p.clearDepth(),p.shadowMap.needsUpdate=!0,p.render(h,u),window.arState()},mh.get("stand")==="feed"){let At=yt(),It=u.clone(),Dt=0;nt=()=>Dt,gn("#tools").classList.remove("on"),Q.position.set(0,.15,0),Q.rotation.y=Math.PI/2,window.arFeed=bt=>{Dt=bt.ms;let kt=(Wt,Xt)=>{Wt.position.set(Xt[0]*100,Xt[1]*100,Xt[2]*100),Wt.rotation.set(Xt[3],0,0),Wt.updateMatrixWorld(!0)};kt(It,bt.true),kt(u,bt.seen);let Vt=u.quaternion;At.onUpdate({processCpuResult:{reality:{position:{x:bt.seen[0],y:bt.seen[1],z:bt.seen[2]},rotation:{x:Vt.x,y:Vt.y,z:Vt.z,w:Vt.w},trackingStatus:bt.status,trackingReason:"UNSPECIFIED"}}})},window.arDraw=()=>{p.clear(),p.render(Z,It),p.clearDepth(),p.shadowMap.needsUpdate=!0,g&&p.render(h,u)},window.arTrue=bt=>{let kt=xn(...bt).project(It);return[(kt.x+1)/2*innerWidth,(1-kt.y)/2*innerHeight]},window.arFloor=()=>{let bt=P().project(u);return[(bt.x+1)/2*innerWidth,(1-bt.y)/2*innerHeight]},window.ready=!0;return}let Ge=d.shade().r,wt=Math.max(70,Ge*2.1);if(eye(0,wt*1.05+10,wt,0,0,0),oe("itself"),Q.position.set(c.position.x,.15,c.position.z+Ge*.75),window.put=oe,go(.1),window.ready=!0,!mh.has("still")){let At=performance.now(),It=()=>{requestAnimationFrame(It);let Dt=performance.now();if(window.hold){At=Dt;return}go(0),vt(Math.min(.05,(Dt-At)/1e3)),At=Dt};It()}}return{say:n,trail:le,world:()=>d}}var xn,os,gn,ph,mh,n0,i0,xh=ds(()=>{Jn(),fh(),na(),xn=(e=0,t=0,r=0)=>new B(e,t,r),os=(e,t=0,r=1)=>Math.max(t,Math.min(r,e)),gn=e=>document.querySelector(e),ph=xn(0,1,0),mh=new URLSearchParams(location.search),n0=()=>new Promise(e=>setTimeout(e,0)),i0=(e,t)=>Promise.race([e,new Promise(r=>setTimeout(r,t,"late"))])});na();function Il(){let e,t,r,i=0,a=()=>{try{if(!e){e=new(window.AudioContext||window.webkitAudioContext),t=e.createDynamicsCompressor(),t.connect(e.destination),r=e.createBuffer(1,e.sampleRate,e.sampleRate);let o=r.getChannelData(0);for(let l=0;l<o.length;l++)o[l]=Math.random()*2-1}e.resume?.()}catch{}};for(let o of["pointerdown","pointerup","touchend"])addEventListener(o,a,{capture:!0,passive:!0});document.addEventListener("visibilitychange",()=>{e&&(document.hidden?e.suspend():e.resume())});let n=(o,l,h,c,u="bandpass",d=0)=>{if(!e)return;let p=e.currentTime+d,g=e.createBufferSource(),_=e.createBiquadFilter(),m=e.createGain();g.buffer=r,_.type=u,_.frequency.value=o,_.Q.value=c,m.gain.setValueAtTime(Math.max(2e-4,h),p),m.gain.exponentialRampToValueAtTime(1e-4,p+l),g.connect(_).connect(m).connect(t),g.start(p,Math.random()*.6,l+.02)},s=(o,l,h,c)=>{if(!e)return;let u=e.currentTime,d=e.createOscillator(),p=e.createGain();d.frequency.setValueAtTime(o,u),d.frequency.exponentialRampToValueAtTime(l,u+h),p.gain.setValueAtTime(Math.max(2e-4,c),u),p.gain.exponentialRampToValueAtTime(1e-4,u+h),d.connect(p).connect(t),d.start(u),d.stop(u+h+.02)};return{land(o,{weight:l=1,soft:h=!1}={}){if(!e||e.currentTime-i<.05)return;i=e.currentTime;let c=Math.min(1,o),u=Math.min(1,Math.log10(1+l)/1.3);if(h){n(170,.16,.7*c,.7,"lowpass"),n(900,.08,.16*c,.6);return}if(s(150-85*u,48,.09+.14*u,.8*c*(.35+u)),n(420-190*u,.09+.12*u,1.1*c,.9),n(1900-700*u,.035,.6*c,2),c>.35)for(let d=1;d<4;d++)n(2300+Math.random()*1600,.025,.22*c,3,"bandpass",.03*d+Math.random()*.02)},lift(){n(2400,.02,.35,2),n(800,.03,.25,2)},pop(){s(520,880,.09,.15)}}}function _h(e){let t=e.name||"present",r=Il(),i=!!e.world,a,n=Rl({back:e.back,wait:e.wait,title:e.title||`The ${t}, on your own floor`,line:e.line||"Turn the lights on, point the phone at the floor, and allow the camera and motion when it asks."});return Promise.resolve().then(()=>(xh(),gh)).then(({createStage:s})=>{a=s({sound:r,buttons:e.buttons,stick:e.stick,raise:e.raise,light:e.light,tone:e.tone,hint:e.hint||`Hold a finger on the ${t} to pick it up. Let go to drop it, or flick to throw it.`,build:i?e.world:async()=>{let{createThing:o}=await import("./thing.js");return o({...e,sound:r,trail:le})}},n)}).catch(s=>n.fail("files",s,"It did not load. Please reload the page.")),{say:n.hint,trail:le,world:()=>a?.world()}}Jn(),Jn();var Et=(e,t,r)=>new B(e,t,r),fe=(e,t=0,r=1)=>Math.max(t,Math.min(r,e)),ae=(e,t,r)=>e+(t-e)*r,Qe=(e,t,r)=>{let i=fe((r-e)/(t-e));return i*i*(3-2*i)},ze={uXL:{value:0},uXR:{value:0},uSlump:{value:1}},vh=2.75;function Os(e,t,r=e){let i=ze.uXL.value,a=ze.uXR.value,n=e.x,s=e.y,o=e.z,l=o*t,h=Qe(4,8.3,s),c=1-fe(l/3.75),u=Math.max((a-i)/2,1e-4),d=(n-(i+a)/2)/u,p=a>i?Math.sqrt(fe(1-d*d))*Math.min(1,u/5.5):0,g=Math.min(1,(a-i)/11),_=Math.exp(-((n/5.4)**2))*Qe(2.4,9.3,s)*1.22*ze.uSlump.value*(1-.9*g),m=1-.72*Qe(1.2,3.8,o);return r.set(n,s+.85*p*h*c-_*(1+.42*Math.min(o,1.6))*(.35+.65*m),t*(l+vh*p*h*c)+_*m)}var r0=`attribute float side; uniform float uXL, uXR, uSlump;
vec3 bagD(vec3 p, float s){ if (s == 0.) return p; float zz = p.z * s, w = smoothstep(4., 8.3, p.y), f = 1. - clamp(zz / 3.75, 0., 1.), L = max((uXR - uXL) * .5, 1e-4), q = (p.x - (uXL + uXR) * .5) / L;
 float pr = uXR > uXL ? sqrt(clamp(1. - q * q, 0., 1.)) * min(1., L / 5.5) : 0., o = min(1., (uXR - uXL) / 11.), k = exp(-(p.x / 5.4) * (p.x / 5.4)) * smoothstep(2.4, 9.3, p.y) * 1.22 * uSlump * (1. - .9 * o), h = 1. - .72 * smoothstep(1.2, 3.8, p.z);
 return vec3(p.x, p.y + .85 * pr * w * f - k * (1. + .42 * min(p.z, 1.6)) * (.35 + .65 * h), s * (zz + ${vh.toFixed(2)} * pr * w * f) + k * h); }
vec3 bagN(vec3 p, vec3 n, float s){ if (s == 0.) return n; vec3 a = normalize(abs(n.y) < .9 ? cross(n, vec3(0., 1., 0.)) : cross(n, vec3(1., 0., 0.))), b = cross(n, a), c = bagD(p, s); return normalize(cross(bagD(p + a * .04, s) - c, bagD(p + b * .04, s) - c)); }
`;function _n(e,t={}){return e.onBeforeCompile=r=>{Object.assign(r.uniforms,ze,t.uniforms||{}),r.vertexShader=r0+(t.vpre||"")+`
`+r.vertexShader.replace("#include <beginnormal_vertex>","vec3 objectNormal = bagN(position, normal, side);").replace("#include <begin_vertex>",`vec3 transformed = bagD(position, side); ${t.vert||""}`),t.fpre&&(r.fragmentShader=t.fpre+`
`+r.fragmentShader);for(let[i,a]of t.frag||[])r.fragmentShader=r.fragmentShader.replace(i,a);e.userData.shader=r},e.customProgramCacheKey=()=>"flex"+(t.key||""),e}var yh=[["#include <aomap_fragment>",`vec3 mr = inverseTransformDirection(reflect(-normalize(vViewPosition), normal), viewMatrix); float mb = smoothstep(-.55, .25, mr.y) * mix(.38, 1., smoothstep(.10, .24, abs(mr.x * .9 + mr.z * .35 - .12))) + .35 * smoothstep(.55, .95, mr.y);
  reflectedLight.indirectSpecular *= mix(vec3(.16, .115, .07), vec3(1.22, 1.18, 1.1), clamp(mb, 0., 1.));`]],Mh=e=>(e.onBeforeCompile=t=>{for(let[r,i]of yh)t.fragmentShader=t.fragmentShader.replace(r,i)},e.customProgramCacheKey=()=>"polish",e),a0=["#include <lights_fragment_begin>",`float kSh = 1.;
`+Qt.lights_fragment_begin.replace(/directLight\.color \*= (\( directLight\.visible && receiveShadow \) \? getShadow\( directionalShadowMap[^;]*);/,"kSh = $1; directLight.color *= kSh;")],o0={vpre:"attribute float ao; varying float vAO;",vert:"vAO = ao;",fpre:"varying float vAO;",frag:[["#include <aomap_fragment>","reflectedLight.indirectDiffuse *= vAO; reflectedLight.indirectSpecular *= mix(.35, 1., vAO); reflectedLight.directSpecular *= smoothstep(0., .5, vAO);"]]},l0=async e=>new Uint8Array(await new Response(e.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),c0=async e=>{let t=new Image,r=URL.createObjectURL(e);return t.src=r,await t.decode(),URL.revokeObjectURL(r),t};function h0(e,t){let r=0,i=n=>{let s=new Int32Array(n),o=0;for(let l=0;l<n;l++){let h=e[r+l]|e[r+n+l]<<8;o+=h>>>1^-(h&1),s[l]=o}return r+=n*2,s},a={};for(let n of t){let s=n.v,o=n.r.map(()=>i(s)),l=new Float32Array(s*3),h=new Float32Array(s*2),c=new Float32Array(s*3),u=n.r.map(([M,F],A)=>[M,F/(A<3?16383:8191)]),d=i(s),p=i(s),g=e.slice(r,r+s),_=new Float32Array(s);r+=s;for(let M=0;M<s;M++){for(let y=0;y<3;y++)l[M*3+y]=u[y][0]+o[y][M]*u[y][1];h[M*2]=u[3][0]+o[3][M]*u[3][1],h[M*2+1]=u[4][0]+o[4][M]*u[4][1],_[M]=e[r+M]-1;let F=d[M]/1023,A=p[M]/1023,R=1-Math.abs(F)-Math.abs(A);if(R<0){let y=F;F=(1-Math.abs(A))*(y<0?-1:1),A=(1-Math.abs(y))*(A<0?-1:1)}let z=Math.hypot(F,A,R)||1;c[M*3]=F/z,c[M*3+1]=A/z,c[M*3+2]=R/z}r+=s;let m=n.i,f=s<65536?new Uint16Array(m):new Uint32Array(m),w=0;for(let M=0;M<m;M++){let F=e[r+M]|e[r+m+M]<<8,A=w+1-(F>>>1^-(F&1));f[M]=A,A>w&&(w=A)}r+=m*2;let v=new Ae;for(let[M,F,A,R]of[["position",l,3],["normal",c,3],["uv",h,2],["side",_,1],["ao",g,1,!0]])v.setAttribute(M,new ve(F,A,R));v.setIndex(new ve(f,1)),v.computeBoundingSphere(),v.boundingSphere.radius+=4,a[n.name]=v}return a}var u0=typeof createImageBitmap=="function"&&(!/^Apple/.test(navigator.vendor)||+(/Version\/(\d+)/.exec(navigator.userAgent)?.[1]||0)>=17),d0=async e=>{let t=new De;try{if(!u0)throw 0;t.image=await createImageBitmap(e,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"}),t.flipY=!1}catch{t.image=await c0(e),t.flipY=!0}return t.needsUpdate=!0,t};async function Sh(e,t){let r=Math.min(8,t.capabilities.getMaxAnisotropy()),i=async(at,q,ye=!0)=>{let Ye=await d0(await e[at+".avif"]);return q&&(Ye.colorSpace=Ce),ye&&(Ye.wrapS=Ye.wrapT=hi),Ye.anisotropy=r,Ye},[a,n,s,o,l,h,c]=await Promise.all([e["bag.json"].then(at=>at.text()).then(JSON.parse),e["bag.bin"].then(l0),i("stripes",!1,!1),i("hair"),i("leather"),i("twill"),i("cloth")]),u=h0(n,a.parts),d=new xe;d.name="bag";let p={leather:new xi({color:723466,roughness:.46,clearcoat:.4,clearcoatRoughness:.3,normalMap:l,normalScale:new St(.32,.32)}),thread:new we({color:1052431,roughness:.62}),threadTan:new we({color:15324846,roughness:.75}),gold:new we({color:15123843,metalness:1,roughness:.13,envMapIntensity:1.25}),teeth:new we({color:15324064,metalness:1,roughness:.22,envMapIntensity:1.35}),tape:new we({color:789516,roughness:.92,side:Oe,normalMap:h,normalScale:new St(.8,.8)}),lining:new we({color:15127476,roughness:.88,normalMap:c,normalScale:new St(.8,.8)})};l.repeat.set(.42,.42),h.repeat.set(.9,.9),c.repeat.set(1/2.4,1/2.4);let g=at=>{let q=at.attributes.position,ye=new Float32Array(q.count*2);for(let Ye=0;Ye<q.count;Ye++)ye[Ye*2]=q.getZ(Ye),ye[Ye*2+1]=q.getX(Ye)+q.getY(Ye);at.setAttribute("uv",new ve(ye,2))};g(u.ridge),g(u.base);let _=_n(new Is({depthPacking:gl}),{key:"depth"}),m=(at,q,ye={})=>{let Ye=new ee(u[at],q);return Ye.name=at,Ye.castShadow=ye.cast??!0,Ye.receiveShadow=!0,Ye.customDepthMaterial=_,Ye.userData.tap=ye.tap||at,d.add(Ye),Ye},f={uStripe:{value:s},uHair:{value:o},uKey:{value:Et(0,1,0)},uKeyC:{value:new te(1,.95,.88)}},w=at=>({key:"hide"+at,uniforms:f,vpre:`attribute float ao; varying float vAO, vShell, vSide; varying vec2 vHide; varying vec3 vT; ${at?"attribute float shell;":""}`,vert:`vAO = ao; vHide = uv; vSide = side; ${at?"vShell = shell;":"vShell = 0.;"}
      float az = abs(position.z); float fur = max(smoothstep(1.16, 1.42, az), smoothstep(4.62, 4.2, position.y)) * smoothstep(.12, .5, position.y);
      float cn = exp(-(pow((abs(position.x) - 7.9) / 1.2, 2.) + pow((position.y - 8.7) / 1.1, 2.) + pow((az - 2.3) / 1., 2.)));
      transformed += objectNormal * vShell * (.19 + .16 * cn) * fur;
      vT = normalize(normalMatrix * (bagD(position + vec3(0., -.05, 0.) * (1. - abs(normal.y)) + vec3(0., 0., side * .05) * abs(normal.y), side) - bagD(position, side)));`,fpre:`varying float vAO, vShell, vSide; varying vec2 vHide; varying vec3 vT; uniform sampler2D uStripe, uHair; uniform vec3 uKey, uKeyC; float hR, hG, hTan;
`,frag:[["#include <map_fragment>",`
        vec2 hp = vHide; hp.x += .20 * sin(hp.y * .8 + 1.6 * sin(hp.x * .4)) + .10 * sin(hp.y * 1.9 + hp.x * 1.1) + .05 * sin(hp.y * 4.1 - hp.x * 2.3);
        vec2 hq = vec2(hp.x, -(hp.y + vShell * .30)) / 3.1; vec3 hr = texture2D(uHair, hq).rgb; hR = hr.r; hG = hr.g; float cl = texture2D(uHair, hq * .21 + .37).r;
        if (vShell > 0. && hR < vShell * .92) discard;
        vec2 su = vec2(vHide.x + (hG - .5) * .15 + (cl - .5) * .10, vHide.y + hr.b * .55 - .2); su = vec2((11.68 - su.x) / 23.36, clamp(su.y / 12.13, .004, .996) * .5); su.y = vSide > 0. ? 1. - su.y : .5 - su.y;
        float sd = (texture2D(uStripe, su).r - .5) * 1.8; hTan = smoothstep(-.02, .02, sd);
        vec3 tanC = mix(vec3(.46, .30, .145), vec3(.86, .665, .42), hG * .75 + hr.b * .25), blkC = mix(vec3(.0105, .0095, .0088), vec3(.088, .078, .070), hG * hG * hG);
        diffuseColor.rgb = mix(blkC, tanC, hTan) * mix(mix(.22, .50, hTan), mix(1.35, 1.12, hTan), smoothstep(.10, .85, hR + vShell * .22)) * mix(.93, 1.05, cl);`],["#include <roughnessmap_fragment>","float roughnessFactor = mix(.50, .62, hTan);"],["#include <normal_fragment_maps>",`
        vec3 T_ = normalize(vT), B_ = normalize(cross(normal, T_)); float slope = (texture2D(uHair, hq + vec2(1.2 / 1024., 0.)).r - texture2D(uHair, hq - vec2(1.2 / 1024., 0.)).r);
        float near_ = clamp(1.6 - length(fwidth(hq)) * 420., 0., 1.); normal = normalize(normal - B_ * slope * mix(2.4, 1.5, hTan) * near_ + T_ * (.30 + .18 * (hG - .5)));`],a0,["#include <aomap_fragment>",`
        float a_ = mix(.25, 1., vAO); reflectedLight.indirectDiffuse *= a_; reflectedLight.indirectSpecular *= a_ * mix(.16 + .75 * hG * hG * smoothstep(.2, .8, hR), .42, hTan);
        vec3 Hh = normalize(uKey + normalize(vViewPosition)); float th = dot(normalize(T_ + normal * (.22 + .3 * (hG - .5))), Hh); float kk = pow(max(0., 1. - th * th), 34.) * smoothstep(-.1, .5, dot(geometryNormal, uKey));
        reflectedLight.directSpecular = reflectedLight.directSpecular * .35 + uKeyC * kk * mix(.10, 1., kSh) * mix(.026 + .13 * hG * hG * hG, .05 + .08 * hG, hTan) * smoothstep(.1, .8, hR) * a_;`]]}),v=m("hide",_n(new we({roughness:.55,envMapIntensity:1}),w(0)),{tap:"hide"});v.material.shadowSide=Oe;let M=9,F=new Wr;F.index=u.hide.index;for(let at in u.hide.attributes)F.setAttribute(at,u.hide.attributes[at]);F.instanceCount=M,F.setAttribute("shell",new Ki(Float32Array.from({length:M},(at,q)=>(M-q)/M),1)),F.boundingSphere=u.hide.boundingSphere;let A=_n(new we({roughness:.55}),w(1)),R=new ee(F,A);R.name="fur",R.receiveShadow=!0,R.raycast=()=>{},d.add(R);let z=(at,q)=>_n(at,{...o0,key:q});m("trim",z(Object.assign(p.leather.clone(),{side:Oe}),"l")),m("ridge",z(p.leather.clone(),"l")),m("base",z(p.leather.clone(),"l")),m("tape",z(p.tape,"t"),{tap:"zip"}),m("teeth",_n(p.teeth,{key:"g",frag:yh}),{tap:"zip",cast:!1}),m("stitch",_n(p.thread,{key:"p"}),{cast:!1});let y=[],S=(at={})=>({key:"in"+(at.key||""),vpre:"attribute float ao; varying float vAO;",vert:"vAO = ao;",fpre:"varying float vAO; uniform float uXL, uXR;",frag:[...at.frag||[],["#include <aomap_fragment>",`
    float in_ = clamp(vAO, 0., 1.) * mix(.35, 1., clamp((uXR - uXL) / 14., 0., 1.)); vec3 deep = pow(vec3(max(in_, .02)), ${at.warm?"vec3(.70, .82, 1.02)":"vec3(1.)"});
    reflectedLight.indirectDiffuse *= deep * ${at.gain||"1."}; reflectedLight.indirectSpecular *= in_ * in_ * ${at.spec||".5"}; reflectedLight.directDiffuse *= ${at.warm?"vec3(1.04, .98, .92)":"vec3(1.)"} * smoothstep(.0, .35, vAO);`]]}),P=S({key:"cloth",warm:!0,gain:"vec3(1.36, 1.28, 1.30)",spec:".25",frag:[["#include <map_fragment>","vec3 cl_ = texture2D(normalMap, vNormalMapUv).xyz; float bl_ = texture2D(normalMap, vNormalMapUv * .043 + .31).z; diffuseColor.rgb *= mix(vec3(.60, .56, .50), vec3(1.20, 1.19, 1.17), cl_.z) * mix(.92, 1.06, bl_);"],["#include <normal_fragment_maps>","vec3 mapN = vec3((cl_.xy * 2. - 1.) * normalScale, 1.); normal = normalize(tbn * mapN);"]]}),O=_n(p.lining,P);O.side=O.shadowSide=Oe;let D=(at,q,ye)=>{let Ye=m(at,q,ye);return y.push(Ye),Ye};D("lining",O),D("pocket",O),D("stitch_tan",_n(p.threadTan,S({key:"t",warm:!0,gain:"1.2"})),{cast:!1}),D("stitch_label",_n(new we({color:657672,roughness:.6}),S({key:"k"})),{cast:!1});let V=document.createElement("canvas");V.width=1024,V.height=484;let J=V.getContext("2d");J.fillStyle="#1b1710",J.fillRect(0,0,1024,484),J.fillStyle="#b98f45";let K=(at,q,ye,Ye,ft)=>{J.font=`${ft} ${ye}px "Avenir Next", Montserrat, "Helvetica Neue", Arial, sans-serif`;let et=[...at].map(dt=>J.measureText(dt).width+Ye),mt=512-(et.reduce((dt,Rt)=>dt+Rt)-Ye)/2;J.textAlign="left",[...at].forEach((dt,Rt)=>{J.fillText(dt,mt,q),mt+=et[Rt]})};K("VERAFIED",258,84,17,500),K("NEW YORK",322,40,8,500);let oe=new pi(V);oe.colorSpace=Ce,oe.anisotropy=r;let X=l.clone();X.repeat.set(1.5,.7),X.needsUpdate=!0,D("label",_n(new xi({map:oe,roughness:.5,clearcoat:.25,clearcoatRoughness:.45,normalMap:X,normalScale:new St(.25,.25)}),S({key:"lab",spec:".8"})));let Ve=a.zip,it=a.len,pt=a.end;return{root:d,M:p,geo:u,hide:v,fur:R,sg:F,SH:M,inside:y,zipAt:(at,q=Et(0,0,0))=>{let ye=1;for(;ye<Ve.length-1&&Ve[ye][0]<at;)ye++;let Ye=Ve[ye-1],ft=Ve[ye],et=fe((at-Ye[0])/(ft[0]-Ye[0]));return q.set(ae(Ye[1],ft[1],et),ae(Ye[2],ft[2],et),0)},LZ:it,END:pt,hideU:f,tex:{leather:l,twill:h}}}Jn(),Jn();var wh=Et(0,0,1);function Kr(e,t,r,{closed:i=!0,planar:a=!0,uv:n=.5}={}){let s=t.length,o=i?s+1:s,l=new Float32Array(e*o*3),h=new Float32Array(e*o*3),c=new Float32Array(e*o*2),u=[];for(let M=0;M<e-1;M++)for(let F=0;F<o-1;F++){let A=M*o+F,R=A+1,z=A+o;u.push(A,z,R,R,z,z+1)}let d=new Ae;d.setAttribute("position",new ve(l,3)),d.setAttribute("normal",new ve(h,3)),d.setAttribute("uv",new ve(c,2)),d.setIndex(u);let p=new ee(d,r);p.castShadow=p.receiveShadow=!0,p.frustumCulled=!1;let g=t.map((M,F)=>{let A=t[(F+s-1)%s],R=t[(F+1)%s],z=R[1]-A[1],y=-(R[0]-A[0]),S=Math.hypot(z,y)||1;return[z/S,y/S]});t.reduce((M,F,A)=>{let R=t[(A+1)%s];return M+F[0]*R[1]-R[0]*F[1]},0)<0&&g.forEach(M=>{M[0]*=-1,M[1]*=-1});let _=Et(0,0,0),m=Et(0,0,0),f=Et(0,0,0),w=Et(0,1,0),v=null;return p.userData.shape=(M,F)=>{let A=0;w.set(0,1,0);for(let R=0;R<e;R++){_.copy(M[Math.min(e-1,R+1)]).sub(M[Math.max(0,R-1)]).normalize(),a?(f.copy(wh),m.crossVectors(_,f).normalize()):(R===0&&(w.set(0,1,0),Math.abs(_.y)>.9&&w.set(1,0,0)),m.copy(w).addScaledVector(_,-w.dot(_)).normalize(),w.copy(m),f.crossVectors(_,m)),R&&(A+=M[R].distanceTo(M[R-1]));let z=F?F(R/(e-1)):1;for(let y=0;y<o;y++){let S=t[y%s],P=g[y%s],O=(R*o+y)*3;for(let[D,V]of[["x",0],["y",1],["z",2]])l[O+V]=M[R][D]+(m[D]*S[0]+f[D]*S[1])*z,h[O+V]=m[D]*P[0]+f[D]*P[1];c[(R*o+y)*2]=A*n,c[(R*o+y)*2+1]=y/s*1.6*n}}if(v===null){let R=Et(l[0],l[1],l[2]),z=Et(l[o*3],l[o*3+1],l[o*3+2]),y=Et(l[3],l[4],l[5]);if(v=z.sub(R).cross(y.sub(R)).dot(Et(h[0],h[1],h[2]))<0,v){let S=d.index.array;for(let P=0;P<S.length;P+=3){let O=S[P];S[P]=S[P+1],S[P+1]=O}d.index.needsUpdate=!0}}d.attributes.position.needsUpdate=d.attributes.normal.needsUpdate=d.attributes.uv.needsUpdate=!0,d.boundingSphere=null},p}var bh=(e,t)=>Array.from({length:t},(r,i)=>[e*Math.cos(i/t*2*Math.PI),e*Math.sin(i/t*2*Math.PI)]);function Th(e,t){let{M:r,root:i,zipAt:a,LZ:n,END:s}=e,o=new xe;i.add(o);let l=Mh(new we({color:16045467,metalness:1,roughness:.07,envMapIntensity:1.8})),h=new xi({color:789259,roughness:.44,clearcoat:.35,clearcoatRoughness:.35,normalMap:e.tex.leather,normalScale:new St(.35,.35)}),c=(b,E,G,N,W=0,I=0,ot=0)=>{let ne=new ee(E,G);return ne.position.set(W,I,ot),ne.castShadow=ne.receiveShadow=!0,ne.userData.tap=N,b.add(ne),ne},u=84,d=[];for(let b=0;b<=14;b++){let E=-(Math.PI-.4)+b/14*2*(Math.PI-.4);d.push([.245*Math.cos(E),.245*Math.sin(E)])}d.push([-.32,.068],[-.42,.058],[-.435,0],[-.42,-.058],[-.32,-.068]);let p=[[7.72,-.45],[7.7,.3],[7.42,1.75],[6.15,4],[4.05,6.9],[1.75,9.3],[0,9.95]],g=[[7.72,-.45],[7.9,.3],[8.12,1.75],[7.65,3.9],[6,5.85],[3.3,7.15],[0,7.5]],_=new Nr(.036,.036,.2,6,1);_.rotateZ(Math.PI/2);let m=[1,-1].map(b=>{let E=new xe;E.position.set(0,8.95,2.2*b),o.add(E);let G=Kr(u,d,h);G.userData.tap="handle",E.add(G);let N=74,W=new Ar(_,r.threadLine||=new we({color:1644567,roughness:.6}),N*2);return W.frustumCulled=!1,E.add(W),{g:E,tube:G,st:W,ns:N,sd:b}}),f=b=>{let E=p.map(([N,W],I)=>[ae(g[I][0],N,b),ae(g[I][1],W,b)]),G=[...E.map(([N,W])=>Et(N,W,0)),...E.slice(0,-1).reverse().map(([N,W])=>Et(-N,W,0))];return new Rn(G,!1,"centripetal").getSpacedPoints(u-1)},w=new re,v=Et(0,0,0),M=Et(0,0,0),F=-1,A=[];function R(b,E){let G=fe((ze.uXR.value-ze.uXL.value)/14);for(let W of m){let I=Os(Et(7.7,8.9,2.2*W.sd),W.sd,Et(0,0,0));W.g.position.set(0,I.y,I.z),W.g.rotation.x=W.sd>0?ae(.16+G*1.05,-.21,b)+E:ae(-.1-G*.75,.21,b)+E}if(Math.abs(b-F)<1e-4)return;F=b;let N=f(b);A=N;for(let W of m){W.tube.userData.shape(N);for(let I=0;I<W.ns;I++){let ot=(I+1.5)/(W.ns+2)*(u-1),ne=Math.floor(ot),tt=ot-ne;v.lerpVectors(N[ne],N[ne+1],tt),M.subVectors(N[ne+1],N[ne]).normalize();let Pt=-M.y,Nt=M.x,zt=Pt*(0-v.x)+Nt*(3-v.y)>0?1:-1;for(let Bt of[0,1])w.makeBasis(M,Et(Pt,Nt,0),wh).setPosition(v.x+Pt*zt*.36,v.y+Nt*zt*.36,Bt?.058:-.058),W.st.setMatrixAt(I*2+Bt,w)}W.st.instanceMatrix.needsUpdate=!0}}let z=(b,E,G)=>{let N=new ji;return N.moveTo(-b/2+G,-E/2),N.lineTo(b/2-G,-E/2),N.quadraticCurveTo(b/2,-E/2,b/2,-E/2+G),N.lineTo(b/2-.05,E/2-G),N.quadraticCurveTo(b/2-.05,E/2,b/2-.05-G,E/2),N.lineTo(-b/2+.05+G,E/2),N.quadraticCurveTo(-b/2+.05,E/2,-b/2+.05,E/2-G),N.lineTo(-b/2,-E/2+G),N.quadraticCurveTo(-b/2,-E/2,-b/2+G,-E/2),N},y=new Ns(z(.66,.92,.16),{depth:.1,bevelThickness:.04,bevelSize:.04,bevelSegments:3,curveSegments:8}),S=(b,E,G)=>{let N=new Rn([Et(-b,-E+b,0),Et(-b,E-b,0),Et(-b*.7,E-b*.3,0),Et(0,E,0),Et(b*.7,E-b*.3,0),Et(b,E-b,0),Et(b,-E+b,0),Et(b*.7,-E+b*.3,0),Et(0,-E,0),Et(-b*.7,-E+b*.3,0)],!0);return new Or(N,48,G,10,!0)},P=new ji;{let b=[[0,.12],[1.12,-1.78],[-1.12,-1.78]],E=.1;b.forEach((N,W)=>{let I=b[(W+1)%3],ot=b[(W+2)%3],ne=(Nt,zt)=>{let Bt=Math.hypot(zt[0]-Nt[0],zt[1]-Nt[1]);return[(zt[0]-Nt[0])/Bt,(zt[1]-Nt[1])/Bt]},tt=ne(N,ot),Pt=ne(N,I);W?P.lineTo(N[0]+tt[0]*E,N[1]+tt[1]*E):P.moveTo(N[0]+tt[0]*E,N[1]+tt[1]*E),P.quadraticCurveTo(N[0],N[1],N[0]+Pt[0]*E,N[1]+Pt[1]*E)});let G=new mi;G.absarc(0,-.27,.105,0,7,!1),P.holes.push(G)}let O=new Ns(P,{depth:.09,bevelThickness:.035,bevelSize:.035,bevelSegments:4,curveSegments:10});O.translate(0,0,-.045);let D=new Qi([[0,.06],[.2,.06],[.235,.02],[.24,-.04],[.24,-1.86],[.235,-1.92],[.2,-1.96],[0,-1.96]].map(([b,E])=>new St(b,E)).reverse(),36),V=[-1,1].map(b=>{let E=new xe,G=c(E,y,l,"zip");o.add(E),e.inside.push(c(E,y,l,"zip",0,0,-.42)),c(E,new on(.2,.5,.16),l,"zip",0,0,.2),c(E,new ts(.2,.062,10,20,Math.PI),l,"zip",0,0,.22).rotation.set(Math.PI/2,Math.PI/2,0);let N=new xe;o.add(N);let W=c(N,S(.17,.36,.052),l,"zip",0,-.24,0),I=new xe;I.position.set(0,-.5,0),N.add(I);let ot=c(I,S(.13,.27,.045),l,"zip",0,0,0);return ot.rotation.y=Math.PI/2,c(I,b<0?O:D,l,"zip",0,b<0?-0:-.3,0),c(I,new Fr(1.3,8,6),new Je({visible:!1}),"zip",0,-1,.3),{g:E,piv:N,pull:I,dir:b,q:0,v:0,a:0,lastX:null}}),J=Et(0,0,0),K=Et(0,0,0),oe=Et(0,0,0),X=Et(0,0,0),Ve=Et(0,0,0),it=Et(0,0,0),pt=Et(0,0,0),at=new re,q=(b,E)=>(a(b,E),Os(E,1,E)),ye=!0;function Ye(b,E,G){for(let I of V){let ot=n/2+I.dir*-.56,ne=I.dir<0?n-s-.62:s+.62;I.at=ae(ot,ne,b)}let N=a(V[0].at,J).x,W=a(V[1].at,K).x;b>.002?(ze.uXL.value=Math.min(N+.35,0),ze.uXR.value=Math.max(W-.35,0)):ze.uXL.value=ze.uXR.value=0;for(let I of V){q(I.at,J),q(fe(I.at-.3,0,n),K),q(fe(I.at+.3,0,n),oe),oe.sub(K).normalize(),I.dir>0&&oe.negate();let ot=a(I.at,K),ne=Os(K,1,Et(0,0,0)),tt=Os(a(I.at,K),-1,Et(0,0,0));ne.add(tt).multiplyScalar(.5);let Pt=Math.exp(-((ne.x/5)**2))*(1-b*.9);X.set(-oe.y*(I.dir<0?1:-1),oe.x*(I.dir<0?1:-1),0),X.y<0&&Math.abs(ne.x)<8.4&&X.negate(),Math.abs(ne.x)>=8.4&&X.x*ne.x<0&&X.negate(),X.z+=Pt*.42,X.addScaledVector(oe,-X.dot(oe)).normalize(),pt.crossVectors(oe,X),at.makeBasis(pt,oe,X).setPosition(ne.x+X.x*.1,ne.y+X.y*.1,ne.z+X.z*.1),I.g.matrixAutoUpdate=!1,I.g.matrix.copy(at);let Nt=Qe(7.2,8.7,Math.abs(ne.x)),zt=Math.sign(ne.x)||1,Bt=.1+.37*ze.uSlump.value,Ht=Math.sqrt(1-Bt*Bt);Ve.set(zt*Nt*.1,-ae(Bt,1,Nt),ae(Ht,0,Nt)).normalize(),it.set(zt*Nt,ae(Ht,.1,Nt),ae(Bt,0,Nt)).normalize(),it.addScaledVector(Ve,-it.dot(Ve)).normalize();let Ut=ye?0:(ne.x-I.lastX)/Math.max(E,.004);I.lastX=ne.x;let Kt=fe((Ut-(I.pv||0))*.05,-3,3);I.pv=Ut,I.v+=(-I.a*70-I.v*3.2-Kt*14+G*60)*E,I.a=fe(I.a+I.v*E,-1.1,1.1),pt.crossVectors(Ve,it).negate(),at.makeBasis(pt,K.copy(Ve).negate(),it),I.piv.quaternion.setFromRotationMatrix(at),I.piv.position.copy(ne).addScaledVector(X,.44),I.piv.rotateZ(I.a*.7+I.dir*.05),I.pull.rotation.z=I.a*.5,I.pull.rotation.x=-.06,I.pull.rotation.y=Nt*I.dir*.5+I.a*.3}ye=!1}let ft=[[-.05,.42],[-.03,.22],[-.03,-.22],[-.05,-.42],[.05,-.42],[.06,-.22],[.06,.22],[.05,.42]].map(([b,E])=>[b,E]);for(let b of[1,-1]){let E=new Rn([[9.02,5.62],[9.24,5.66],[9.58,5.66],[9.8,5.44],[9.72,5.14],[9.42,5],[9.2,5.02],[9,5]].map(([N,W])=>Et(b*N,W,0)),!1,"centripetal").getSpacedPoints(27),G=Kr(28,ft,h);G.userData.shape(E),G.userData.tap="strap",o.add(G)}let et=new xe;t.scene.add(et);let mt=.215,dt=100,Rt=9,ke=[[-13.6,-1.2],[-15.5,-7.5],[-8,-11.5],[1.5,-9],[10.5,-12.8],[17.5,-8],[18,2.5],[11.5,10.2],[3,8.8],[-4.5,11.4],[-9.6,9.4],[-5.5,6.6],[3.5,6.9],[11.6,5.4],[13.2,1.2]],ht=new Rn([Et(-10.9,5,0),Et(-11.7,2.4,-.2),...ke.map(([b,E])=>Et(b,mt,E)),Et(11.7,2.4,.3),Et(10.9,5,0)],!1,"centripetal").getSpacedPoints(dt-1),C=107/(dt-1),se=ht.map(b=>b.clone()),rt=ht.map(b=>b.clone()),_t=[-1,1].map(b=>{let E=Array.from({length:Rt},(G,N)=>Et(b*(11.7+N*.9),Math.max(mt,2.4-N*.7),.6+N*.35*(b>0?1:-.4)));return{s:b,X:E,O:E.map(G=>G.clone())}}),st=Kr((dt-1)*2+1,bh(mt,10),h,{planar:!1});st.userData.tap="strap",et.add(st);let Ot=_t.map(()=>{let b=Kr(Rt*2+6,bh(mt,10),h,{planar:!1});return b.userData.tap="strap",et.add(b),b}),vt=new Qi([[0,-1.18],[.22,-1.18],[.262,-1.14],[.27,-1.08],[.27,.06],[.25,.1],[.2,.1]].map(([b,E])=>new St(b,E)),28),xt=[0,1].map(()=>c(et,new ts(.66,.105,14,40),l,"strap")),L=[0,1].map(()=>c(et,vt,l,"strap")),x=[0,1].map(()=>{let b=new xe;for(let G=0;G<3;G++)c(b,new ts(.37,.215,12,26),h,"strap",0,(G-1)*.385,0).rotation.set(Math.PI/2+.1,.08*(G-1),0);let E=c(b,new Ur(.2,.75,4,10),h,"strap",.28,0,.42);return E.rotation.z=.5,et.add(b),b}),H=[Et(0,0,0),Et(0,0,0)],ce=3,He=1,_e=1,gt=0,ct=0,Mt=0,Ct=46,nt=53,yt=2.7,ut={k:0,want:0,held:!1,at:Et(0,0,0),from:Et(0,0,0),off:[],arc:[],up:!1},Ft=52.8,Tt=6.2,j=Et(0,0,0),Y=Et(2.5,mt,17.5);for(let b=Ct;b<=nt;b++){let E=(b-(Ct+nt)/2)*C/yt;ut.arc.push(Et(Math.sin(E)*yt,(Math.cos(E)-1)*yt,0)),ut.off.push(Et(0,0,0))}let je=Et(0,0,0);function U(b,E,G,N){if(ut.want=b,b&&!ut.held){ut.held=!0,ut.up=!0,ut.k=0,ut.from.set(0,0,0);for(let tt=Ct;tt<=nt;tt++)ut.from.addScaledVector(se[tt],1/(nt-Ct+1));for(let tt=Ct;tt<=nt;tt++)ut.off[tt-Ct].copy(se[tt]).sub(ut.from)}if(!ut.held)return 0;let W=ut.k;!b&&ut.up&&(ut.up=!1,j.copy(Y),W>.98&&ut.from.copy(Y),ut.off.forEach((tt,Pt)=>tt.set(ut.arc[Pt].x,0,-ut.arc[Pt].y*1.3))),b&&!ut.up&&(ut.up=!0),b||ut.from.lerp(j,1-Math.exp(-E*7)),ut.k=fe(ut.k+(b?E/2:-E/2.1));let I=ut.k,ot=1-(1-I)**2.6,ne=5.32+Ft+Tt;if(!b&&I<=0){ut.held=!1;for(let tt=Ct;tt<=nt;tt++)rt[tt].copy(se[tt]);return 0}return ut.at.set(ae(ut.from.x,N,Qe(.08,.72,I)),ae(ut.from.y,ne,b?ae(Qe(0,1,I),ot,.5):Qe(0,1,I)),ae(ut.from.z,0,Qe(.22,.82,I))),Math.max(0,ut.at.y)}function pe(){let b=Qe(0,.4,ut.k),E=Math.cos(ut.yaw||0),G=Math.sin(ut.yaw||0);for(let N=Ct;N<=nt;N++){let W=ut.arc[N-Ct],I=ut.off[N-Ct];se[N].set(ut.at.x+ae(I.x,W.x*E,b),Math.max(mt,ut.at.y+ae(I.y,W.y,b)),ut.at.z+ae(I.z,-W.x*G,b))}}let Z=(b,E,G)=>{let N=b.distanceTo(E);N>G&&b.lerp(E,1-G/N)},Q=(b,E,G)=>{b.y<mt&&(b.y=mt,E.x=ae(b.x,E.x,G),E.z=ae(b.z,E.z,G),E.y=b.y)},lt=(b,E)=>{if(b.y>Mt+9||b.y<Mt)return;let G=9.15+E,N=3.72+E,W=G-Math.abs(b.x),I=N-Math.abs(b.z);W>0&&I>0&&(I<W?b.z=Math.sign(b.z||1)*N:b.x=Math.sign(b.x)*G)},Ge=(b,E,G,N,W)=>{let I=E.x-b.x,ot=E.y-b.y,ne=E.z-b.z,tt=Math.hypot(I,ot,ne)||1e-6,Pt=(tt-G)/tt/(N+W);b.x+=I*Pt*N,b.y+=ot*Pt*N,b.z+=ne*Pt*N,E.x-=I*Pt*W,E.y-=ot*Pt*W,E.z-=ne*Pt*W},wt=1/150;function At(b){let E=b/wt;wt=b;let G=(N,W,I)=>{I*=E;let ot=(N.x-W.x)*I,ne=(N.y-W.y)*I,tt=(N.z-W.z)*I;W.copy(N),N.x+=ot,N.y+=ne-981*b*b,N.z+=tt};for(let N=1;N<dt-1;N++)G(se[N],rt[N],.985);for(let N of _t)for(let W=0;W<Rt;W++)G(N.X[W],N.O[W],.985);for(let N=0;N<14;N++){if(se[0].copy(H[0]),se[dt-1].copy(H[1]),ut.held&&pe(),N&1)for(let I=dt-2;I>=0;I--)Ge(se[I],se[I+1],C,I===0?0:1,I+1===dt-1?0:1);else for(let I=0;I<dt-1;I++)Ge(se[I],se[I+1],C,I===0?0:1,I+1===dt-1?0:1);for(let I=0;I<dt-2;I++){let ot=se[I],ne=se[I+2],tt=ot.distanceTo(ne);tt<C*1.86&&Ge(ot,ne,ae(tt,C*1.86,.35),I===0?0:1,I+2===dt-1?0:1)}for(let I=0;I<dt-4;I++){if(ut.held&&I<nt&&I+4>Ct)continue;let ot=se[I],ne=se[I+4],tt=ot.distanceTo(ne);tt<C*3.62&&Ge(ot,ne,ae(tt,C*3.62,.22),I===0?0:1,I+4===dt-1?0:1)}let W=(I,ot)=>ut.held&&I<nt&&I+ot>Ct;for(let I=0;I<dt-9;I++){if(W(I,9))continue;let ot=se[I],ne=se[I+9],tt=ot.distanceTo(ne);tt<C*6.2&&Ge(ot,ne,ae(tt,C*6.2,.16),I===0?0:1,I+9===dt-1?0:1)}for(let I of _t){let ot=I.s<0?se[ce]:se[dt-1-ce];I.X[0].copy(ot),I.X[0].x+=I.s*.12,I.X[0].y-=.28;for(let ne=0;ne<Rt-1;ne++)Ge(I.X[ne],I.X[ne+1],.95,ne?1:0,1);for(let ne=0;ne<Rt-2;ne++){let tt=I.X[ne].distanceTo(I.X[ne+2]);tt<1.78&&Ge(I.X[ne],I.X[ne+2],ae(tt,1.78,.4),ne?1:0,1)}}if(N%5===4)for(let I=0;I<dt;I++)for(let ot=I+5;ot<dt;ot++){let ne=se[I],tt=se[ot],Pt=tt.x-ne.x,Nt=tt.z-ne.z;if(Pt*Pt+Nt*Nt>.2)continue;let zt=Math.hypot(Pt,tt.y-ne.y,Nt);if(zt<2*mt){let Bt=tt.y>=ne.y?tt:ne;Bt.y+=(2*mt-zt)*.5}}for(let I=1;I<dt-1;I++)lt(se[I],mt),se[I].y<mt&&(se[I].y=mt);for(let I of _t)for(let ot=1;ot<Rt;ot++)lt(I.X[ot],mt),I.X[ot].y<mt&&(I.X[ot].y=mt)}if(ut.held){for(let N=1;N<Ct;N++){Z(se[N],se[Ct],(Ct-N)*C*1.002),Z(se[N],se[0],N*C*1.002);let W=dt-1-N;Z(se[W],se[nt],(W-nt)*C*1.002),Z(se[W],se[dt-1],N*C*1.002)}pe()}for(let N=1;N<dt-1;N++)se[N].y<mt+.01&&(rt[N].x=ae(se[N].x,rt[N].x,.55),rt[N].z=ae(se[N].z,rt[N].z,.55),rt[N].y=se[N].y);for(let N of _t)for(let W=1;W<Rt;W++)N.X[W].y<mt+.01&&(N.O[W].x=ae(N.X[W].x,N.O[W].x,.5),N.O[W].z=ae(N.X[W].z,N.O[W].z,.5),N.O[W].y=N.X[W].y)}let It=Et(0,0,0),Dt=new pn,bt=Et(0,1,0),kt=Array.from({length:(dt-1)*2+1},()=>Et(0,0,0)),Vt=(b,E,G,N,W)=>{for(let I of["x","y","z"])W[I]=(-b[I]+9*E[I]+9*G[I]-N[I])/16};function Wt(){for(let b=0;b<dt;b++)kt[b*2].copy(se[b]),b<dt-1&&Vt(se[Math.max(0,b-1)],se[b],se[b+1],se[Math.min(dt-1,b+2)],kt[b*2+1]);st.userData.shape(kt,He<1?()=>He:void 0),_t.forEach((b,E)=>{let G=b.s,N=G<0?se[0]:se[dt-1],W=G<0?se[ce]:se[dt-1-ce],I=[],ot=Rt*2+6;It.copy(W).sub(N).normalize();let ne=Et(-It.z,0,It.x).normalize(),tt=[N.clone().addScaledVector(ne,.1),N.clone().lerp(W,.5).addScaledVector(ne,.42),W.clone().addScaledVector(ne,.22),...b.X.slice(1)];new Rn(tt,!1,"centripetal").getSpacedPoints(ot-1).forEach(Kt=>I.push(Kt)),Ot[E].userData.shape(I,He<1?()=>He:void 0),L[E].scale.setScalar(He),x[E].scale.setScalar(He),xt[E].scale.setScalar(He);let Pt=I[ot-1],Nt=I[ot-4];L[E].position.copy(Pt),L[E].quaternion.setFromUnitVectors(bt,It.copy(Nt).sub(Pt).normalize()),It.copy(se[G<0?ce+1:dt-2-ce]).sub(se[G<0?ce-1:dt-ce]).normalize(),x[E].position.copy(W).addScaledVector(ne,.1),x[E].quaternion.setFromUnitVectors(bt,It);let zt=Xt[E],Bt=se[G<0?2:dt-3];It.copy(Bt).sub(zt).normalize(),xt[E].position.copy(zt).addScaledVector(It,.6);let Ht=Et(0,0,1).addScaledVector(It,-It.z).normalize(),Ut=Et(0,0,0).crossVectors(It,Ht);at.makeBasis(It,Ht,Ut),xt[E].quaternion.setFromRotationMatrix(at)})}let Xt=[Et(0,0,0),Et(0,0,0)],ta=[Et(0,0,0),Et(0,0,0)];function Yt(){i.updateWorldMatrix(!0,!1),[-1,1].forEach((b,E)=>{Xt[E].set(b*9.66,5.32,0).applyMatrix4(i.matrixWorld),It.copy(se[b<0?2:dt-3]).sub(Xt[E]).normalize(),H[E].copy(Xt[E]).addScaledVector(It,1.18)})}let $t=!1;function rs(b,E,G,N=0){Mt=G,ut.yaw=N*.35,ut.held&&(ct=0);let W=E||ut.held?0:1;if(gt+=fe(W-gt,-b/.75,b/.75),et.visible=gt<.995,!et.visible)return!1;if(!$t){for(let ne=0;ne<90;ne++)Yt(),At(1/150);$t=!0,ct=0}Yt();let I=0;if(H.forEach((ne,tt)=>{I+=ne.distanceTo(ta[tt]),ta[tt].copy(ne)}),I>.002&&(ct=0),ct<60){let ne=fe(Math.ceil(b*150-.3),1,5),tt=fe(b/ne,1/400,1/120);for(let Nt=0;Nt<ne;Nt++)At(tt);let Pt=0;for(let Nt=0;Nt<dt;Nt++)Pt=Math.max(Pt,se[Nt].distanceTo(rt[Nt]));ct=Pt<.012?ct+1:0,Wt()}let ot=gt*gt*(3-2*gt);return et.position.set(0,ot*46,-ot*26),et.rotation.x=-ot*.5,ct<60||gt>0&&gt<1}let jr=null,cn=Et(0,0,0),Qr=Et(0,0,0),Pn=[Et(0,0,0),Et(0,0,0)];function wl(b,E,G,N=1){if(He=Math.max(.001,N),i.updateWorldMatrix(!0,!0),!!jr){if(gt>0){gt=Math.max(0,gt-G/.75);let W=gt*gt*(3-2*gt);et.position.set(0,W*46,-W*26),et.rotation.x=-W*.5}et.visible=gt<.995&&N>.01;for(let W=0;W<dt;W++)se[W].lerpVectors(i.localToWorld(cn.copy(jr.X[W])),E[W],b);Yt(),Pn[0].copy(H[0]).sub(se[0]),Pn[1].copy(H[1]).sub(se[dt-1]);for(let W=0;W<dt;W++){let I=W/(dt-1);se[W].addScaledVector(Pn[0],(1-I)**3).addScaledVector(Pn[1],I**3),rt[W].copy(se[W])}_t.forEach((W,I)=>{let ot=W.s<0?se[ce]:se[dt-1-ce];for(let ne=0;ne<Rt;ne++)i.localToWorld(cn.copy(jr.T[I][ne])),i.worldToLocal(Qr.copy(ot)),Qr.y-=.28+ne*.93,Qr.x=W.s*Math.max(Math.abs(Qr.x),9.9+Math.min(ne,3)*.08),Qr.z+=.25*Math.min(ne,2),i.localToWorld(Qr),W.X[ne].lerpVectors(cn,Qr,b),W.O[ne].copy(W.X[ne])}),Yt(),Wt(),ct=0}}let e0=()=>{i.updateWorldMatrix(!0,!0),jr={X:se.map(b=>i.worldToLocal(b.clone())),T:_t.map(b=>b.X.map(E=>i.worldToLocal(E.clone())))}},T=()=>{jr=null,ct=0,He<1&&(He=1,Wt()),et.visible=gt<.995},k=()=>{let b=0;for(let E of m)for(let G of A)b=Math.max(b,E.g.position.y+G.y*Math.cos(E.g.rotation.x));return b};function $(b){i.updateWorldMatrix(!0,!0);let E={zip:[],handle:[],strap:[]};for(let G=0;G<=40;G++)E.zip.push(q(n*G/40,Et(0,0,0)).applyMatrix4(i.matrixWorld));for(let G of V)for(let N of[-.4,-1.2,-1.9])E.zip.push(Et(0,N,0).applyMatrix4(G.piv.matrixWorld));for(let G of m)for(let N=6;N<u-6;N+=3)E.handle.push(A[N].clone().applyMatrix4(G.g.matrixWorld));return b&&E.strap.push(...se,..._t[0].X,..._t[1].X),E}return{slide:b=>{for(let E of[...se,...rt,..._t.flatMap(G=>[...G.X,...G.O])])b(E);ct=0},handleTop:k,wear:wl,pickUp:e0,putDown:T,hand:ut,moveHand:U,REACH:Ft,gone:()=>gt,targets:$,poseHandles:R,poseZip:Ye,poseCord:rs,sliders:V,wake:()=>{ct=0},W:et,handles:m}}var f0=["bag.json","bag.bin","stripes.avif","hair.avif","leather.avif","twill.avif","cloth.avif"],p0=e=>new Promise(t=>setTimeout(t,e)),Eh=async(e,t=4)=>{try{let r=await fetch(e);if(!r.ok)throw Error(e+" "+r.status);let i=await r.arrayBuffer();return new Blob([i],{type:e.endsWith(".avif")?"image/avif":""})}catch(r){if(!t)throw r;return await p0(1200),Eh(e,t-1)}},ls=[.186,.0905,.0775],Ml=.45,m0=[{size:ls,at:[0,ls[1]/2,0]}];async function Ah({base:e="assets/",sun:t=Et(-45,150,55)}={}){let r=Object.fromEntries(f0.map(P=>[P,Eh(e+P)])),i=await Sh(r,{capabilities:{getMaxAnisotropy:()=>4}}),a=new xe,n=new xe;a.name="zebra bag",n.add(i.root),a.add(n),n.rotation.order="ZXY",i.hideU.uKeyC.value.setRGB(1,.95,.87);let s=P=>{let O=a.parent;a.parent=null;let D=[a.position.clone(),a.quaternion.clone(),a.scale.clone()];a.position.set(0,0,0),a.quaternion.identity(),a.scale.set(1,1,1),a.updateMatrixWorld(!0);try{return P()}finally{a.position.copy(D[0]),a.quaternion.copy(D[1]),a.scale.copy(D[2]),a.parent=O,a.updateWorldMatrix(!0,!0)}},o=s(()=>Th(i,{scene:a})),l={open:0,lift:0,hang:0},h={open:0,lift:0},c={open:0,lift:0},u={a:0,v:0,x:0,xv:0,f:0,fv:0,tw:0,tv:0},d=new $e(0,0,0,"ZXY"),p=Et(0,0,0),g=Et(0,0,0),_=(P,O,D,V)=>{c[P]+=((l[P]-h[P])*O-c[P]*D)*V,h[P]+=c[P]*V},m=0,f=0,w=0;function v(P){let O=Math.max(1,Math.ceil(P/.008)),D=P/O;for(let mt=0;mt<O;mt++)_("open",26,8.6,D),_("lift",30,9.5,D),u.v+=(-u.a*(m>.5?15:26)-u.v*(m>.5?1.1:1.5))*D,u.a+=u.v*D,u.xv+=(-u.x*130-u.xv*7)*D,u.fv+=(-u.f*15-u.fv*1.3)*D,u.f+=u.fv*D,u.tv+=(-u.tw*5-u.tv*.8)*D,u.tw+=u.tv*D,u.x+=u.xv*D;let V=fe(h.open),J=fe(h.lift,-.02,1.1),K=Qe(0,.42,J),oe=fe((J-.34)/.66,0,1.1),X=oe*7.5,Ve=o.moveHand(l.hang&&V<.3,P,0,0),it=Ve-o.REACH-5.32;w&&o.hand.held&&(o.hand.at.y+=w);let pt=it<-.8?0:it<.8?(it+.8)**2/3.2:it,at=m;m=fe(pt/1.6),at<.02&&m>=.02&&l.hang&&(u.v+=.75,u.fv-=.55,u.tv+=.85);let q=Math.max(X,pt)+w,ye=Math.max(fe(oe),m),Ye=fe(ye*1.6),ft=pt>X?Ve-pt:19,et=u.a*(pt>X?.11:.16)*Ye+u.x*.022*(1-Ye);ze.uSlump.value=ae(1,pt>X?.8:.35,ye),d.set(u.f*.1*Math.max(m,fe(oe)),u.tw*.55*m,et),n.rotation.copy(d),p.set(0,-ft,0).applyEuler(d),n.position.set(p.x*Ye,q+(ft+p.y)*Ye,p.z*Ye),!Ye&&u.x&&(n.position.y=Math.abs(Math.sin(n.rotation.z))*8.6),o.poseZip(V,P,u.x*.08+u.a*.1*Ye),o.poseHandles(fe(K),(1-K)*u.x*.05);for(let mt of i.inside)mt.visible=V>.004;f=q,o.poseCord(P,1,q,n.rotation.y)}let M=i.root.children.find(P=>P.name==="stitch"),F=Et(0,0,0),A=Et(0,0,0),R=null;i.sg.instanceCount=2;let z=i.sg.attributes.shell,y=P=>{i.sg.instanceCount=P;for(let O=0;O<P;O++)z.setX(O,(P-O)/P);z.needsUpdate=!0};i.hide.onBeforeRender=(P,O,D)=>{g.copy(t),a.parent&&g.transformDirection(a.parent.matrixWorld),i.hideU.uKey.value.copy(g.normalize().transformDirection(D.matrixWorldInverse)),S(D)};function S(P){let O=F.setFromMatrixPosition(P.matrixWorld).distanceTo(A.setFromMatrixPosition(a.matrixWorld))/(a.matrixWorld.getMaxScaleOnAxis()||1),D=R?O<48:O<42;D!==R&&(R=D,y(D?4:2),M&&(M.visible=D))}return s(()=>v(1/60)),y(2),{group:a,rig:n,bag:i,fit:o,S:l,now:h,swing:u,sizeM:ls,weight:Ml,boxes:m0,step:P=>s(()=>v(P)),raise(P){w=P},look:S,targets:()=>s(()=>o.targets(1)),get height(){return f},get moving(){return Math.abs(c.lift)+Math.abs(c.open)>.01||l.hang||m>0},set(P){for(let O in P)if(l[O]!==P[O]&&(l[O]=P[O],P[O])){for(let D of O==="open"?["lift","hang"]:["open",O==="lift"?"hang":"lift"])l[D]=0;O==="lift"&&(u.v+=1.5),O==="hang"&&o.wake()}},warm(){let P=i.inside.map(O=>O.visible);for(let O of i.inside)O.visible=!0;return()=>i.inside.forEach((O,D)=>{O.visible=P[D]})}}}async function Ch({base:e="../assets/",trail:t=()=>{},sound:r=null,changed:i=()=>{}}={}){let a=await Ah({base:e}),n=a.group,s=Et(0,0,0),o=Et(0,0,0),l=Et(0,0,0),h=Et(0,0,0),c=Et(0,0,0),u=Et(0,1,0),d=0,p=0,g=null,_=0,m=0,f=0,w=0,v=D=>D.clone().sub(s).applyAxisAngle(u,-d),M=()=>{n.position.set(s.x,0,s.z),n.rotation.y=d};function F(){g=null,_=m=0,a.raise(0),s.set(0,0,0),d=p=-.35,a.set({open:0,lift:0,hang:0}),M(),i(a.S)}function A(D){if(D=Math.min(D,.05),!D)return;o.copy(s);let V=d;d+=(p-d)*(1-Math.exp(-D*14));let J=0;if(g){c.copy(g.at).setY(0).applyAxisAngle(u,d);let Ve=1-Math.exp(-D*13);s.x+=(g.to.x-c.x-s.x)*Ve,s.z+=(g.to.z-c.z-s.z)*Ve,J=Math.max(0,g.to.y-g.at.y-(g.id==="strap"?25:7.5))}if(g){let Ve=_;_+=(J-_)*(1-Math.exp(-D*11)),m=(_-Ve)/D}else _>0&&(m+=(-Math.min(70,14+_*5)-m)*(1-Math.exp(-D*9)),_=Math.max(0,_+m*D),_||(m=0));w&&!g&&a.height<.4&&(w=0,a.swing.xv+=.7,r?.land?.(.22,{weight:Ml,soft:!0})),f=Math.max(f,a.height),a.raise(_);let K=s.x-o.x,oe=s.z-o.z,X=d-V;if(K||oe||X){let Ve=Math.cos(-d),it=Math.sin(-d),pt=K*Ve+oe*it,at=-K*it+oe*Ve;a.fit.slide(q=>{let ye=q.x,Ye=q.z,ft=Math.cos(X),et=Math.sin(X);q.x=ye*ft-Ye*et-pt,q.z=ye*et+Ye*ft-at})}h.copy(l),l.set(K/D,0,oe/D).applyAxisAngle(u,-d),a.height>2&&(a.swing.v+=fe((l.x-h.x)*.035,-1.2,1.2),a.swing.fv-=fe((l.z-h.z)*.035,-1.2,1.2)),a.step(D),M()}let R=Et(0,0,0),z=new an,y=new Yn,S=Et(0,0,0);function P(D,V=1.5){y.origin.copy(v(D.origin)),y.direction.copy(D.direction).applyAxisAngle(u,-d);let J=null,K=1;for(let[Ve,it]of Object.entries(a.targets()))for(let pt of it){let at=y.distanceToPoint(pt)/(Ve==="zip"?.7+V*.5:.9+V*.8);at<K&&(K=at,J={id:Ve,l:pt.clone()})}let oe=a.height,X=z.set(Et(-9.3-V,oe-V,-3.9-V),Et(9.3+V,oe+9.1+V,3.9+V))&&y.intersectBox(z,S);return J&&X&&J.id==="strap"&&R.copy(J.l).distanceTo(y.origin)>S.distanceTo(y.origin)+4&&(J=null),!J&&X&&(J={id:"bag",l:S.clone()}),J&&{id:J.id,at:J.l.applyAxisAngle(u,d).add(s)}}let O=D=>{a.set({[D]:a.S[D]?0:1}),i(a.S),t("bag "+D,{on:a.S[D]})};F();for(let D=0;D<40;D++)a.step(1/60);return a.warm(),{group:n,home:F,step:A,pick:P,act:O,it:a,model:n,look:D=>a.look(D),S:a.S,still:()=>!g&&!_&&!a.moving&&Math.abs(p-d)<.001,grab(D,V){let J=v(V);J.y-=a.height,g={id:D==="strap"?"strap":"handle",at:J,to:V.clone()},f=0,w=0,a.set(g.id==="strap"?{hang:1}:{lift:1}),i(a.S)},drag(D){g&&g.to.copy(D)},letGo(){return g?(g=null,w=1,a.set({lift:0,hang:0}),i(a.S),{fromCm:Math.round(f)}):{fromCm:0}},turn(D){p+=D},tap(D){D==="zip"?O("open"):D==="handle"?O(a.S.hang?"hang":"lift"):D==="strap"?O(a.S.lift?"lift":"hang"):(a.swing.xv+=1.1,a.fit.wake())},shade(){let D=a.height;return{mid:Et(0,0,0).add(s),r:34,spots:[{x:s.x,z:s.z,w:ls[0]*100+1.5,d:ls[2]*100+1.5,turn:d,y:D}]}}}}Jn();function Rh(e,t=.6){let r=1,i=!1,a=0,n=new B,s=new xe,o=new Yn,l=p=>p.clone().sub(n).divideScalar(r),h=p=>p.clone().multiplyScalar(r).add(n),c=()=>{s.scale.setScalar(r),s.position.copy(n),s.updateMatrixWorld(!0)},u=p=>{let g=e.shade().mid,_=h(g);r=p,n.copy(_).addScaledVector(g,-r).setY(0),c(),a=3};s.add(e.group);let d=window.trail;return window.trail=(p,g)=>{!i&&p.startsWith("AR tracking LIMITED")&&r===1&&u(1.2/t),p==="AR true size known"&&(i=!0,u(1)),d?.(p,g)},{...e,group:s,home(p){n.set(0,0,0),c(),e.home(p)},pick(p,g){o.origin.copy(l(p.origin)),o.direction.copy(p.direction);let _=e.pick(o,g/r);return _&&{..._,at:h(_.at)}},grab:(p,g)=>e.grab(p,l(g)),drag:(p,g)=>e.drag(l(p),g),tap:(p,g)=>e.tap(p,l(g)),still:()=>a?(a--,!1):e.still(),shade(){let p=e.shade();return{mid:h(p.mid),r:p.r*r,spots:p.spots.map(g=>({...g,x:g.x*r+n.x,z:g.z*r+n.z,w:g.w*r,d:g.d*r,y:g.y*r}))}}}}var Sl="../index.html?bag"+(new URLSearchParams(location.search).get("as")==="phone"?"&as=phone":""),cs=e=>document.querySelector(e),Ih=e=>[e.open?"Close":"Open",e.lift?"Set down":"Lift by handles",e.hang?"Set down":"Lift by strap"],g0=e=>{let t=document.querySelectorAll("#tools button"),r=Ih(e);t.length>3&&r.forEach((i,a)=>{t[a].textContent!==i&&(t[a].textContent=i)})},bl=e=>t=>(t.act(e),Ih(t.S)[["open","lift","hang"].indexOf(e)]);if(!window.isPhone)document.body.innerHTML=`<div id="sorry"><h1>This part needs a phone</h1><p>Open the page on your phone and tap \u201CSee it on your table\u201D.</p><a href="${Sl}">Back to the bag</a></div>`;else{_h({name:"bag",back:Sl,raise:9,soft:!0,title:"The bag on your own table",line:"Your camera shows your table with the bag on it, at its real size. The picture never leaves your phone. Tap Start, tap Allow, then point at a table.",hint:"Touch the bag and hold to pick it up. Walk around it. Tap Put it here to move it.",world:async o=>Rh(await Ch({base:"../assets/",trail:o.trail,sound:o.sound,changed:g0})),buttons:[{label:"Open",run:bl("open")},{label:"Lift by handles",run:bl("lift")},{label:"Lift by strap",run:bl("hang")}]});let e=cs("#say"),t=cs("#go"),r=cs("#beat"),i=[["Point at the floor and move","Point at a table and move"],["Still looking for the floor. More light helps, and a rug or floorboards are easier to follow than a plain floor.","Still looking for the table. More light helps, and so does a table with a pattern or a few things on it."],["Point the phone at the floor","Point the phone at the table"]];cs("#start p").after(r);let a=document.createElement("a");a.id="home",a.href=Sl,a.textContent="Back to the bag";let n=()=>{let o=e.textContent,l=!!cs("#start");for(let[h,c]of i)if(o.includes(h)){e.textContent=o.replace(h,c);return}!l&&r.parentNode!==document.body&&document.body.append(r),r.classList.toggle("on",l?t.disabled&&!/reload/.test(o):o.startsWith("Getting it ready")),l&&/refused|did not|reload/.test(o)&&!a.isConnected&&(t.after(a),cs("#start").classList.add("no"))},s=new MutationObserver(n);s.observe(e,{childList:!0,characterData:!0,subtree:!0}),s.observe(t,{attributes:!0,attributeFilter:["disabled"]}),s.observe(document.body,{childList:!0}),n()}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
