(()=>{var Iu=Object.defineProperty;var Fs=(r,e,t)=>()=>{if(t)throw t[0];try{return r&&(e=r(r=0)),e}catch(n){throw t=[n],n}};var Za=(r,e)=>{for(var t in e)Iu(r,t,{get:e[t],enumerable:!0})};function $t(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(wt[r&255]+wt[r>>8&255]+wt[r>>16&255]+wt[r>>24&255]+"-"+wt[e&255]+wt[e>>8&255]+"-"+wt[e>>16&15|64]+wt[e>>24&255]+"-"+wt[t&63|128]+wt[t>>8&255]+"-"+wt[t>>16&255]+wt[t>>24&255]+wt[n&255]+wt[n>>8&255]+wt[n>>16&255]+wt[n>>24&255]).toLowerCase()}function Et(r,e,t){return Math.max(e,Math.min(t,r))}function ca(r,e){return(r%e+e)%e}function Eh(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function Th(r,e,t){return r!==e?(t-r)/(e-r):0}function us(r,e,t){return(1-t)*r+t*e}function Rh(r,e,t,n){return us(r,e,1-Math.exp(-t*n))}function Ch(r,e=1){return e-Math.abs(ca(r,e*2)-e)}function Lh(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function Ph(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function Ih(r,e){return r+Math.floor(Math.random()*(e-r+1))}function Dh(r,e){return r+Math.random()*(e-r)}function Nh(r){return r*(.5-Math.random())}function Fh(r){r!==void 0&&(Cc=r);let e=Cc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Oh(r){return r*ls}function Uh(r){return r*gs}function Lo(r){return(r&r-1)===0&&r!==0}function Dl(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Nl(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Bh(r,e,t,n,i){let s=Math.cos,a=Math.sin,o=s(t/2),c=a(t/2),l=s((e+n)/2),u=a((e+n)/2),h=s((e-n)/2),d=a((e-n)/2),m=s((n-e)/2),g=a((n-e)/2);switch(i){case"XYX":r.set(o*u,c*h,c*d,o*l);break;case"YZY":r.set(c*d,o*u,c*h,o*l);break;case"ZXZ":r.set(c*h,c*d,o*u,o*l);break;case"XZX":r.set(o*u,c*g,c*m,o*l);break;case"YXY":r.set(c*m,o*u,c*g,o*l);break;case"ZYZ":r.set(c*g,c*m,o*u,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function wn(r,e){switch(e.constructor){case Float32Array:return r;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Ze(r,e){switch(e.constructor){case Float32Array:return r;case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}function Fl(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function xs(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Li(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function to(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}function Vh(r){return r.convertSRGBToLinear(),Dn.set(r.r,r.g,r.b).applyMatrix3(zh),r.setRGB(Dn.x,Dn.y,Dn.z)}function Hh(r){return Dn.set(r.r,r.g,r.b).applyMatrix3(kh),r.setRGB(Dn.x,Dn.y,Dn.z).convertLinearToSRGB()}function no(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?ar.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function so(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){Zn.fromArray(r,s);let o=i.x*Math.abs(Zn.x)+i.y*Math.abs(Zn.y)+i.z*Math.abs(Zn.z),c=e.dot(Zn),l=t.dot(Zn),u=n.dot(Zn);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}function po(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}function td(r,e,t,n,i,s,a,o){let c;if(e.side===Ut?c=n.intersectTriangle(a,s,i,!0,o):c=n.intersectTriangle(i,s,a,e.side===ln,o),c===null)return null;Ks.copy(o),Ks.applyMatrix4(r.matrixWorld);let l=t.ray.origin.distanceTo(Ks);return l<t.near||l>t.far?null:{distance:l,point:Ks.clone(),object:r}}function Zs(r,e,t,n,i,s,a,o,c){r.getVertexPosition(a,ts),r.getVertexPosition(o,ns),r.getVertexPosition(c,is);let l=td(r,e,t,n,ts,ns,is,xo);if(l){i&&(Ys.fromBufferAttribute(i,a),Xs.fromBufferAttribute(i,o),js.fromBufferAttribute(i,c),l.uv=hs.getUV(xo,ts,ns,is,Ys,Xs,js,new we)),s&&(Ys.fromBufferAttribute(s,a),Xs.fromBufferAttribute(s,o),js.fromBufferAttribute(s,c),l.uv2=hs.getUV(xo,ts,ns,is,Ys,Xs,js,new we));let u={a,b:o,c,normal:new D,materialIndex:0};hs.getNormal(ts,ns,is,u.normal),l.face=u}return l}function Ui(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Ft(r){let e={};for(let t=0;t<r.length;t++){let n=Ui(r[t]);for(let i in n)e[i]=n[i]}return e}function nd(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Ul(r){return r.getRenderTarget()===null&&r.outputEncoding===Ve?an:ms}function Bl(){let r=null,e=!1,t=null,n=null;function i(s,a){t(s,a),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function cd(r,e){let t=e.isWebGL2,n=new WeakMap;function i(l,u){let h=l.array,d=l.usage,m=r.createBuffer();r.bindBuffer(u,m),r.bufferData(u,h,d),l.onUploadCallback();let g;if(h instanceof Float32Array)g=5126;else if(h instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(t)g=5131;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else g=5123;else if(h instanceof Int16Array)g=5122;else if(h instanceof Uint32Array)g=5125;else if(h instanceof Int32Array)g=5124;else if(h instanceof Int8Array)g=5120;else if(h instanceof Uint8Array)g=5121;else if(h instanceof Uint8ClampedArray)g=5121;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version}}function s(l,u,h){let d=u.array,m=u.updateRange;r.bindBuffer(h,l),m.count===-1?r.bufferSubData(h,0,d):(t?r.bufferSubData(h,m.offset*d.BYTES_PER_ELEMENT,d,m.offset,m.count):r.bufferSubData(h,m.offset*d.BYTES_PER_ELEMENT,d.subarray(m.offset,m.offset+m.count)),m.count=-1),u.onUploadCallback()}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let u=n.get(l);u&&(r.deleteBuffer(u.buffer),n.delete(l))}function c(l,u){if(l.isGLBufferAttribute){let d=n.get(l);(!d||d.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let h=n.get(l);h===void 0?n.set(l,i(l,u)):h.version<l.version&&(s(h.buffer,l,u),h.version=l.version)}return{get:a,remove:o,update:c}}function Hp(r,e,t,n,i,s,a){let o=new Se(0),c=s===!0?0:1,l,u,h=null,d=0,m=null;function g(f,x){let _=!1,y=x.isScene===!0?x.background:null;y&&y.isTexture&&(y=(x.backgroundBlurriness>0?t:e).get(y));let A=r.xr,b=A.getSession&&A.getSession();b&&b.environmentBlendMode==="additive"&&(y=null),y===null?p(o,c):y&&y.isColor&&(p(y,1),_=!0),(r.autoClear||_)&&r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil),y&&(y.isCubeTexture||y.mapping===Cr)?(u===void 0&&(u=new tt(new ri(1,1,1),new Pt({name:"BackgroundCubeMaterial",uniforms:Ui(cn.backgroundCube.uniforms),vertexShader:cn.backgroundCube.vertexShader,fragmentShader:cn.backgroundCube.fragmentShader,side:Ut,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,I,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=y,u.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.toneMapped=y.encoding!==Ve,(h!==y||d!==y.version||m!==r.toneMapping)&&(u.material.needsUpdate=!0,h=y,d=y.version,m=r.toneMapping),u.layers.enableAll(),f.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new tt(new dn(2,2),new Pt({name:"BackgroundMaterial",uniforms:Ui(cn.background.uniforms),vertexShader:cn.background.vertexShader,fragmentShader:cn.background.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=y.encoding!==Ve,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||d!==y.version||m!==r.toneMapping)&&(l.material.needsUpdate=!0,h=y,d=y.version,m=r.toneMapping),l.layers.enableAll(),f.unshift(l,l.geometry,l.material,0,0,null))}function p(f,x){f.getRGB(Js,Ul(r)),n.buffers.color.setClear(Js.r,Js.g,Js.b,x,a)}return{getClearColor:function(){return o},setClearColor:function(f,x=1){o.set(f),c=x,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(f){c=f,p(o,c)},render:g}}function Gp(r,e,t,n){let i=r.getParameter(34921),s=n.isWebGL2?null:e.get("OES_vertex_array_object"),a=n.isWebGL2||s!==null,o={},c=f(null),l=c,u=!1;function h(O,L,k,Q,V){let X=!1;if(a){let te=p(Q,k,L);l!==te&&(l=te,m(l.object)),X=x(O,Q,k,V),X&&_(O,Q,k,V)}else{let te=L.wireframe===!0;(l.geometry!==Q.id||l.program!==k.id||l.wireframe!==te)&&(l.geometry=Q.id,l.program=k.id,l.wireframe=te,X=!0)}V!==null&&t.update(V,34963),(X||u)&&(u=!1,v(O,L,k,Q),V!==null&&r.bindBuffer(34963,t.get(V).buffer))}function d(){return n.isWebGL2?r.createVertexArray():s.createVertexArrayOES()}function m(O){return n.isWebGL2?r.bindVertexArray(O):s.bindVertexArrayOES(O)}function g(O){return n.isWebGL2?r.deleteVertexArray(O):s.deleteVertexArrayOES(O)}function p(O,L,k){let Q=k.wireframe===!0,V=o[O.id];V===void 0&&(V={},o[O.id]=V);let X=V[L.id];X===void 0&&(X={},V[L.id]=X);let te=X[Q];return te===void 0&&(te=f(d()),X[Q]=te),te}function f(O){let L=[],k=[],Q=[];for(let V=0;V<i;V++)L[V]=0,k[V]=0,Q[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:k,attributeDivisors:Q,object:O,attributes:{},index:null}}function x(O,L,k,Q){let V=l.attributes,X=L.attributes,te=0,ne=k.getAttributes();for(let P in ne)if(ne[P].location>=0){let se=V[P],B=X[P];if(B===void 0&&(P==="instanceMatrix"&&O.instanceMatrix&&(B=O.instanceMatrix),P==="instanceColor"&&O.instanceColor&&(B=O.instanceColor)),se===void 0||se.attribute!==B||B&&se.data!==B.data)return!0;te++}return l.attributesNum!==te||l.index!==Q}function _(O,L,k,Q){let V={},X=L.attributes,te=0,ne=k.getAttributes();for(let P in ne)if(ne[P].location>=0){let se=X[P];se===void 0&&(P==="instanceMatrix"&&O.instanceMatrix&&(se=O.instanceMatrix),P==="instanceColor"&&O.instanceColor&&(se=O.instanceColor));let B={};B.attribute=se,se&&se.data&&(B.data=se.data),V[P]=B,te++}l.attributes=V,l.attributesNum=te,l.index=Q}function y(){let O=l.newAttributes;for(let L=0,k=O.length;L<k;L++)O[L]=0}function A(O){b(O,0)}function b(O,L){let k=l.newAttributes,Q=l.enabledAttributes,V=l.attributeDivisors;k[O]=1,Q[O]===0&&(r.enableVertexAttribArray(O),Q[O]=1),V[O]!==L&&((n.isWebGL2?r:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](O,L),V[O]=L)}function C(){let O=l.newAttributes,L=l.enabledAttributes;for(let k=0,Q=L.length;k<Q;k++)L[k]!==O[k]&&(r.disableVertexAttribArray(k),L[k]=0)}function I(O,L,k,Q,V,X){n.isWebGL2===!0&&(k===5124||k===5125)?r.vertexAttribIPointer(O,L,k,V,X):r.vertexAttribPointer(O,L,k,Q,V,X)}function v(O,L,k,Q){if(n.isWebGL2===!1&&(O.isInstancedMesh||Q.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;y();let V=Q.attributes,X=k.getAttributes(),te=L.defaultAttributeValues;for(let ne in X){let P=X[ne];if(P.location>=0){let q=V[ne];if(q===void 0&&(ne==="instanceMatrix"&&O.instanceMatrix&&(q=O.instanceMatrix),ne==="instanceColor"&&O.instanceColor&&(q=O.instanceColor)),q!==void 0){let se=q.normalized,B=q.itemSize,ue=t.get(q);if(ue===void 0)continue;let le=ue.buffer,he=ue.type,oe=ue.bytesPerElement;if(q.isInterleavedBufferAttribute){let me=q.data,Me=me.stride,J=q.offset;if(me.isInstancedInterleavedBuffer){for(let ce=0;ce<P.locationSize;ce++)b(P.location+ce,me.meshPerAttribute);O.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let ce=0;ce<P.locationSize;ce++)A(P.location+ce);r.bindBuffer(34962,le);for(let ce=0;ce<P.locationSize;ce++)I(P.location+ce,B/P.locationSize,he,se,Me*oe,(J+B/P.locationSize*ce)*oe)}else{if(q.isInstancedBufferAttribute){for(let me=0;me<P.locationSize;me++)b(P.location+me,q.meshPerAttribute);O.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let me=0;me<P.locationSize;me++)A(P.location+me);r.bindBuffer(34962,le);for(let me=0;me<P.locationSize;me++)I(P.location+me,B/P.locationSize,he,se,B*oe,B/P.locationSize*me*oe)}}else if(te!==void 0){let se=te[ne];if(se!==void 0)switch(se.length){case 2:r.vertexAttrib2fv(P.location,se);break;case 3:r.vertexAttrib3fv(P.location,se);break;case 4:r.vertexAttrib4fv(P.location,se);break;default:r.vertexAttrib1fv(P.location,se)}}}}C()}function T(){ee();for(let O in o){let L=o[O];for(let k in L){let Q=L[k];for(let V in Q)g(Q[V].object),delete Q[V];delete L[k]}delete o[O]}}function U(O){if(o[O.id]===void 0)return;let L=o[O.id];for(let k in L){let Q=L[k];for(let V in Q)g(Q[V].object),delete Q[V];delete L[k]}delete o[O.id]}function j(O){for(let L in o){let k=o[L];if(k[O.id]===void 0)continue;let Q=k[O.id];for(let V in Q)g(Q[V].object),delete Q[V];delete k[O.id]}}function ee(){z(),u=!0,l!==c&&(l=c,m(l.object))}function z(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:h,reset:ee,resetDefaultState:z,dispose:T,releaseStatesOfGeometry:U,releaseStatesOfProgram:j,initAttributes:y,enableAttribute:A,disableUnusedAttributes:C}}function Wp(r,e,t,n){let i=n.isWebGL2,s;function a(l){s=l}function o(l,u){r.drawArrays(s,l,u),t.update(u,s,1)}function c(l,u,h){if(h===0)return;let d,m;if(i)d=r,m="drawArraysInstanced";else if(d=e.get("ANGLE_instanced_arrays"),m="drawArraysInstancedANGLE",d===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[m](s,l,u,h),t.update(u,s,h)}this.setMode=a,this.render=o,this.renderInstances=c}function qp(r,e,t){let n;function i(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let I=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function s(I){if(I==="highp"){if(r.getShaderPrecisionFormat(35633,36338).precision>0&&r.getShaderPrecisionFormat(35632,36338).precision>0)return"highp";I="mediump"}return I==="mediump"&&r.getShaderPrecisionFormat(35633,36337).precision>0&&r.getShaderPrecisionFormat(35632,36337).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&r instanceof WebGL2RenderingContext,o=t.precision!==void 0?t.precision:"highp",c=s(o);c!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",c,"instead."),o=c);let l=a||e.has("WEBGL_draw_buffers"),u=t.logarithmicDepthBuffer===!0,h=r.getParameter(34930),d=r.getParameter(35660),m=r.getParameter(3379),g=r.getParameter(34076),p=r.getParameter(34921),f=r.getParameter(36347),x=r.getParameter(36348),_=r.getParameter(36349),y=d>0,A=a||e.has("OES_texture_float"),b=y&&A,C=a?r.getParameter(36183):0;return{isWebGL2:a,drawBuffers:l,getMaxAnisotropy:i,getMaxPrecision:s,precision:o,logarithmicDepthBuffer:u,maxTextures:h,maxVertexTextures:d,maxTextureSize:m,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:f,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:y,floatFragmentTextures:A,floatVertexTextures:b,maxSamples:C}}function Yp(r){let e=this,t=null,n=0,i=!1,s=!1,a=new Mn,o=new Ot,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let m=h.length!==0||d||n!==0||i;return i=d,n=h.length,m},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,m){let g=h.clippingPlanes,p=h.clipIntersection,f=h.clipShadows,x=r.get(h);if(!i||g===null||g.length===0||s&&!f)s?u(null):l();else{let _=s?0:n,y=_*4,A=x.clippingState||null;c.value=A,A=u(g,d,y,m);for(let b=0;b!==y;++b)A[b]=t[b];x.clippingState=A,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,m,g){let p=h!==null?h.length:0,f=null;if(p!==0){if(f=c.value,g!==!0||f===null){let x=m+p*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(f===null||f.length<x)&&(f=new Float32Array(x));for(let y=0,A=m;y!==p;++y,A+=4)a.copy(h[y]).applyMatrix4(_,o),a.normal.toArray(f,A),f[A+3]=a.constant}c.value=f,c.needsUpdate=!0}return e.numPlanes=p,e.numIntersection=0,f}}function Xp(r){let e=new WeakMap;function t(a,o){return o===Eo?a.mapping=Ii:o===To&&(a.mapping=Di),a}function n(a){if(a&&a.isTexture&&a.isRenderTargetTexture===!1){let o=a.mapping;if(o===Eo||o===To)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Do(c.height/2);return l.fromEquirectangularTexture(r,a),e.set(a,l),a.addEventListener("dispose",i),t(l.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}function jp(r){let e=[],t=[],n=[],i=r,s=r-Ti+1+Vc.length;for(let a=0;a<s;a++){let o=Math.pow(2,i);t.push(o);let c=1/o;a>r-Ti?c=Vc[a-r+Ti-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],m=6,g=6,p=3,f=2,x=1,_=new Float32Array(p*g*m),y=new Float32Array(f*g*m),A=new Float32Array(x*g*m);for(let C=0;C<m;C++){let I=C%3*2/3-1,v=C>2?0:-1,T=[I,v,0,I+2/3,v,0,I+2/3,v+1,0,I,v,0,I+2/3,v+1,0,I,v+1,0];_.set(T,p*g*C),y.set(d,f*g*C);let U=[C,C,C,C,C,C];A.set(U,x*g*C)}let b=new bt;b.setAttribute("position",new rt(_,p)),b.setAttribute("uv",new rt(y,f)),b.setAttribute("faceIndex",new rt(A,x)),e.push(b),i>Ti&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Wc(r,e,t){let n=new Bt(r,e,t);return n.texture.mapping=Cr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function $s(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function Kp(r,e,t){let n=new Float32Array(Jn),i=new D(0,1,0);return new Pt({name:"SphericalGaussianBlur",defines:{n:Jn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:la(),fragmentShader:`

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
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function qc(){return new Pt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:la(),fragmentShader:`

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
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function Yc(){return new Pt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:la(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function la(){return`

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
	`}function Zp(r){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Eo||c===To,u=c===Ii||c===Di;if(l||u)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let h=e.get(o);return t===null&&(t=new Bi(r)),h=l?t.fromEquirectangular(o,h):t.fromCubemap(o,h),e.set(o,h),h.texture}else{if(e.has(o))return e.get(o).texture;{let h=o.image;if(l&&h&&h.height>0||u&&h&&i(h)){t===null&&(t=new Bi(r));let d=l?t.fromEquirectangular(o):t.fromCubemap(o);return e.set(o,d),o.addEventListener("dispose",s),d.texture}else return null}}}return o}function i(o){let c=0,l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function s(o){let c=o.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Qp(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?t("EXT_color_buffer_float"):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let i=t(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Jp(r,e,t,n){let i={},s=new WeakMap;function a(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete i[d.id];let m=s.get(d);m&&(e.remove(m),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(h,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,t.memory.geometries++),d}function c(h){let d=h.attributes;for(let g in d)e.update(d[g],34962);let m=h.morphAttributes;for(let g in m){let p=m[g];for(let f=0,x=p.length;f<x;f++)e.update(p[f],34962)}}function l(h){let d=[],m=h.index,g=h.attributes.position,p=0;if(m!==null){let _=m.array;p=m.version;for(let y=0,A=_.length;y<A;y+=3){let b=_[y+0],C=_[y+1],I=_[y+2];d.push(b,C,C,I,I,b)}}else{let _=g.array;p=g.version;for(let y=0,A=_.length/3-1;y<A;y+=3){let b=y+0,C=y+1,I=y+2;d.push(b,C,C,I,I,b)}}let f=new(Fl(d)?dr:hr)(d,1);f.version=p;let x=s.get(h);x&&e.remove(x),s.set(h,f)}function u(h){let d=s.get(h);if(d){let m=h.index;m!==null&&d.version<m.version&&l(h)}else l(h);return s.get(h)}return{get:o,update:c,getWireframeAttribute:u}}function $p(r,e,t,n){let i=n.isWebGL2,s;function a(d){s=d}let o,c;function l(d){o=d.type,c=d.bytesPerElement}function u(d,m){r.drawElements(s,m,o,d*c),t.update(m,s,1)}function h(d,m,g){if(g===0)return;let p,f;if(i)p=r,f="drawElementsInstanced";else if(p=e.get("ANGLE_instanced_arrays"),f="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[f](s,m,o,d*c,g),t.update(m,s,g)}this.setMode=a,this.setIndex=l,this.render=u,this.renderInstances=h}function em(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case 4:t.triangles+=o*(s/3);break;case 1:t.lines+=o*(s/2);break;case 3:t.lines+=o*(s-1);break;case 2:t.lines+=o*s;break;case 0:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.frame++,t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function tm(r,e){return r[0]-e[0]}function nm(r,e){return Math.abs(e[1])-Math.abs(r[1])}function im(r,e,t){let n={},i=new Float32Array(8),s=new WeakMap,a=new Qe,o=[];for(let l=0;l<8;l++)o[l]=[l,0];function c(l,u,h){let d=l.morphTargetInfluences;if(e.isWebGL2===!0){let m=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,g=m!==void 0?m.length:0,p=s.get(u);if(p===void 0||p.count!==g){let O=function(){ee.dispose(),s.delete(u),u.removeEventListener("dispose",O)};p!==void 0&&p.texture.dispose();let _=u.morphAttributes.position!==void 0,y=u.morphAttributes.normal!==void 0,A=u.morphAttributes.color!==void 0,b=u.morphAttributes.position||[],C=u.morphAttributes.normal||[],I=u.morphAttributes.color||[],v=0;_===!0&&(v=1),y===!0&&(v=2),A===!0&&(v=3);let T=u.attributes.position.count*v,U=1;T>e.maxTextureSize&&(U=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);let j=new Float32Array(T*U*4*g),ee=new lr(j,T,U,g);ee.type=In,ee.needsUpdate=!0;let z=v*4;for(let L=0;L<g;L++){let k=b[L],Q=C[L],V=I[L],X=T*U*4*L;for(let te=0;te<k.count;te++){let ne=te*z;_===!0&&(a.fromBufferAttribute(k,te),j[X+ne+0]=a.x,j[X+ne+1]=a.y,j[X+ne+2]=a.z,j[X+ne+3]=0),y===!0&&(a.fromBufferAttribute(Q,te),j[X+ne+4]=a.x,j[X+ne+5]=a.y,j[X+ne+6]=a.z,j[X+ne+7]=0),A===!0&&(a.fromBufferAttribute(V,te),j[X+ne+8]=a.x,j[X+ne+9]=a.y,j[X+ne+10]=a.z,j[X+ne+11]=V.itemSize===4?a.w:1)}}p={count:g,texture:ee,size:new we(T,U)},s.set(u,p),u.addEventListener("dispose",O)}let f=0;for(let _=0;_<d.length;_++)f+=d[_];let x=u.morphTargetsRelative?1:1-f;h.getUniforms().setValue(r,"morphTargetBaseInfluence",x),h.getUniforms().setValue(r,"morphTargetInfluences",d),h.getUniforms().setValue(r,"morphTargetsTexture",p.texture,t),h.getUniforms().setValue(r,"morphTargetsTextureSize",p.size)}else{let m=d===void 0?0:d.length,g=n[u.id];if(g===void 0||g.length!==m){g=[];for(let y=0;y<m;y++)g[y]=[y,0];n[u.id]=g}for(let y=0;y<m;y++){let A=g[y];A[0]=y,A[1]=d[y]}g.sort(nm);for(let y=0;y<8;y++)y<m&&g[y][1]?(o[y][0]=g[y][0],o[y][1]=g[y][1]):(o[y][0]=Number.MAX_SAFE_INTEGER,o[y][1]=0);o.sort(tm);let p=u.morphAttributes.position,f=u.morphAttributes.normal,x=0;for(let y=0;y<8;y++){let A=o[y],b=A[0],C=A[1];b!==Number.MAX_SAFE_INTEGER&&C?(p&&u.getAttribute("morphTarget"+y)!==p[b]&&u.setAttribute("morphTarget"+y,p[b]),f&&u.getAttribute("morphNormal"+y)!==f[b]&&u.setAttribute("morphNormal"+y,f[b]),i[y]=C,x+=C):(p&&u.hasAttribute("morphTarget"+y)===!0&&u.deleteAttribute("morphTarget"+y),f&&u.hasAttribute("morphNormal"+y)===!0&&u.deleteAttribute("morphNormal"+y),i[y]=0)}let _=u.morphTargetsRelative?1:1-x;h.getUniforms().setValue(r,"morphTargetBaseInfluence",_),h.getUniforms().setValue(r,"morphTargetInfluences",i)}}return{update:c}}function sm(r,e,t,n){let i=new WeakMap;function s(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);return i.get(h)!==l&&(e.update(h),i.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),t.update(c.instanceMatrix,34962),c.instanceColor!==null&&t.update(c.instanceColor,34962)),h}function a(){i=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:a}}function Xi(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=Xc[i];if(s===void 0&&(s=new Float32Array(i),Xc[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function mt(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function gt(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function Ir(r,e){let t=jc[e];t===void 0&&(t=new Int32Array(e),jc[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function rm(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function om(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mt(t,e))return;r.uniform2fv(this.addr,e),gt(t,e)}}function am(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(mt(t,e))return;r.uniform3fv(this.addr,e),gt(t,e)}}function cm(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mt(t,e))return;r.uniform4fv(this.addr,e),gt(t,e)}}function lm(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(mt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),gt(t,e)}else{if(mt(t,n))return;Qc.set(n),r.uniformMatrix2fv(this.addr,!1,Qc),gt(t,n)}}function um(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(mt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),gt(t,e)}else{if(mt(t,n))return;Zc.set(n),r.uniformMatrix3fv(this.addr,!1,Zc),gt(t,n)}}function hm(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(mt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),gt(t,e)}else{if(mt(t,n))return;Kc.set(n),r.uniformMatrix4fv(this.addr,!1,Kc),gt(t,n)}}function dm(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function fm(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mt(t,e))return;r.uniform2iv(this.addr,e),gt(t,e)}}function pm(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mt(t,e))return;r.uniform3iv(this.addr,e),gt(t,e)}}function mm(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mt(t,e))return;r.uniform4iv(this.addr,e),gt(t,e)}}function gm(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function xm(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mt(t,e))return;r.uniform2uiv(this.addr,e),gt(t,e)}}function ym(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mt(t,e))return;r.uniform3uiv(this.addr,e),gt(t,e)}}function vm(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mt(t,e))return;r.uniform4uiv(this.addr,e),gt(t,e)}}function _m(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2D(e||kl,i)}function Am(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Vl,i)}function bm(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Hl,i)}function Mm(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||zl,i)}function wm(r){switch(r){case 5126:return rm;case 35664:return om;case 35665:return am;case 35666:return cm;case 35674:return lm;case 35675:return um;case 35676:return hm;case 5124:case 35670:return dm;case 35667:case 35671:return fm;case 35668:case 35672:return pm;case 35669:case 35673:return mm;case 5125:return gm;case 36294:return xm;case 36295:return ym;case 36296:return vm;case 35678:case 36198:case 36298:case 36306:case 35682:return _m;case 35679:case 36299:case 36307:return Am;case 35680:case 36300:case 36308:case 36293:return bm;case 36289:case 36303:case 36311:case 36292:return Mm}}function Sm(r,e){r.uniform1fv(this.addr,e)}function Em(r,e){let t=Xi(e,this.size,2);r.uniform2fv(this.addr,t)}function Tm(r,e){let t=Xi(e,this.size,3);r.uniform3fv(this.addr,t)}function Rm(r,e){let t=Xi(e,this.size,4);r.uniform4fv(this.addr,t)}function Cm(r,e){let t=Xi(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function Lm(r,e){let t=Xi(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Pm(r,e){let t=Xi(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function Im(r,e){r.uniform1iv(this.addr,e)}function Dm(r,e){r.uniform2iv(this.addr,e)}function Nm(r,e){r.uniform3iv(this.addr,e)}function Fm(r,e){r.uniform4iv(this.addr,e)}function Om(r,e){r.uniform1uiv(this.addr,e)}function Um(r,e){r.uniform2uiv(this.addr,e)}function Bm(r,e){r.uniform3uiv(this.addr,e)}function km(r,e){r.uniform4uiv(this.addr,e)}function zm(r,e,t){let n=this.cache,i=e.length,s=Ir(t,i);mt(n,s)||(r.uniform1iv(this.addr,s),gt(n,s));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||kl,s[a])}function Vm(r,e,t){let n=this.cache,i=e.length,s=Ir(t,i);mt(n,s)||(r.uniform1iv(this.addr,s),gt(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Vl,s[a])}function Hm(r,e,t){let n=this.cache,i=e.length,s=Ir(t,i);mt(n,s)||(r.uniform1iv(this.addr,s),gt(n,s));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Hl,s[a])}function Gm(r,e,t){let n=this.cache,i=e.length,s=Ir(t,i);mt(n,s)||(r.uniform1iv(this.addr,s),gt(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||zl,s[a])}function Wm(r){switch(r){case 5126:return Sm;case 35664:return Em;case 35665:return Tm;case 35666:return Rm;case 35674:return Cm;case 35675:return Lm;case 35676:return Pm;case 5124:case 35670:return Im;case 35667:case 35671:return Dm;case 35668:case 35672:return Nm;case 35669:case 35673:return Fm;case 5125:return Om;case 36294:return Um;case 36295:return Bm;case 36296:return km;case 35678:case 36198:case 36298:case 36306:case 35682:return zm;case 35679:case 36299:case 36307:return Vm;case 35680:case 36300:case 36308:case 36293:return Hm;case 36289:case 36303:case 36311:case 36292:return Gm}}function Jc(r,e){r.seq.push(e),r.map[e.id]=e}function qm(r,e,t){let n=r.name,i=n.length;for(Ao.lastIndex=0;;){let s=Ao.exec(n),a=Ao.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){Jc(t,l===void 0?new No(o,r,e):new Fo(o,r,e));break}else{let h=t.map[o];h===void 0&&(h=new Oo(o),Jc(t,h)),t=h}}}function $c(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}function Xm(r,e){let t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=i;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function jm(r){switch(r){case si:return["Linear","( value )"];case Ve:return["sRGB","( value )"];default:return console.warn("THREE.WebGLProgram: Unsupported encoding:",r),["Linear","( value )"]}}function el(r,e,t){let n=r.getShaderParameter(e,35713),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+Xm(r.getShaderSource(e),a)}else return i}function Km(r,e){let t=jm(e);return"vec4 "+r+"( vec4 value ) { return LinearTo"+t[0]+t[1]+"; }"}function Zm(r,e){let t;switch(e){case nh:t="Linear";break;case ih:t="Reinhard";break;case sh:t="OptimizedCineon";break;case oa:t="ACESFilmic";break;case rh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Qm(r){return[r.extensionDerivatives||r.envMapCubeUVHeight||r.bumpMap||r.tangentSpaceNormalMap||r.clearcoatNormalMap||r.flatShading||r.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(r.extensionFragDepth||r.logarithmicDepthBuffer)&&r.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",r.extensionDrawBuffers&&r.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(r.extensionShaderTextureLOD||r.envMap||r.transmission)&&r.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(as).join(`
`)}function Jm(r){let e=[];for(let t in r){let n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function $m(r,e){let t={},n=r.getProgramParameter(e,35721);for(let i=0;i<n;i++){let s=r.getActiveAttrib(e,i),a=s.name,o=1;s.type===35674&&(o=2),s.type===35675&&(o=3),s.type===35676&&(o=4),t[a]={type:s.type,location:r.getAttribLocation(e,a),locationSize:o}}return t}function as(r){return r!==""}function tl(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function nl(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Uo(r){return r.replace(eg,tg)}function tg(r,e){let t=Ue[e];if(t===void 0)throw new Error("Can not resolve #include <"+e+">");return Uo(t)}function il(r){return r.replace(ng,ig)}function ig(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function sl(r){let e="precision "+r.precision+` float;
precision `+r.precision+" int;";return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function sg(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===El?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===sa?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===os&&(e="SHADOWMAP_TYPE_VSM"),e}function rg(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Ii:case Di:e="ENVMAP_TYPE_CUBE";break;case Cr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function og(r){let e="ENVMAP_MODE_REFLECTION";return r.envMap&&r.envMapMode===Di&&(e="ENVMAP_MODE_REFRACTION"),e}function ag(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case ra:e="ENVMAP_BLENDING_MULTIPLY";break;case eh:e="ENVMAP_BLENDING_MIX";break;case th:e="ENVMAP_BLENDING_ADD";break}return e}function cg(r){let e=r.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function lg(r,e,t,n){let i=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=sg(t),l=rg(t),u=og(t),h=ag(t),d=cg(t),m=t.isWebGL2?"":Qm(t),g=Jm(s),p=i.createProgram(),f,x,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=[g].filter(as).join(`
`),f.length>0&&(f+=`
`),x=[m,g].filter(as).join(`
`),x.length>0&&(x+=`
`)):(f=[sl(t),"#define SHADER_NAME "+t.shaderName,g,t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.supportsVertexTextures?"#define VERTEX_TEXTURES":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMap&&t.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",t.normalMap&&t.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.displacementMap&&t.supportsVertexTextures?"#define USE_DISPLACEMENTMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularIntensityMap?"#define USE_SPECULARINTENSITYMAP":"",t.specularColorMap?"#define USE_SPECULARCOLORMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEENCOLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEENROUGHNESSMAP":"",t.vertexTangents?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUvs?"#define USE_UV":"",t.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(as).join(`
`),x=[m,sl(t),"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMap&&t.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",t.normalMap&&t.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularIntensityMap?"#define USE_SPECULARINTENSITYMAP":"",t.specularColorMap?"#define USE_SPECULARCOLORMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEENCOLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEENROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.vertexTangents?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUvs?"#define USE_UV":"",t.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Sn?"#define TONE_MAPPING":"",t.toneMapping!==Sn?Ue.tonemapping_pars_fragment:"",t.toneMapping!==Sn?Zm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ue.encodings_pars_fragment,Km("linearToOutputTexel",t.outputEncoding),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(as).join(`
`)),a=Uo(a),a=tl(a,t),a=nl(a,t),o=Uo(o),o=tl(o,t),o=nl(o,t),a=il(a),o=il(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,f=["precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,x=["#define varying in",t.glslVersion===Rc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Rc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let y=_+f+a,A=_+x+o,b=$c(i,35633,y),C=$c(i,35632,A);if(i.attachShader(p,b),i.attachShader(p,C),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p),r.debug.checkShaderErrors){let T=i.getProgramInfoLog(p).trim(),U=i.getShaderInfoLog(b).trim(),j=i.getShaderInfoLog(C).trim(),ee=!0,z=!0;if(i.getProgramParameter(p,35714)===!1){ee=!1;let O=el(i,b,"vertex"),L=el(i,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,35715)+`

Program Info Log: `+T+`
`+O+`
`+L)}else T!==""?console.warn("THREE.WebGLProgram: Program Info Log:",T):(U===""||j==="")&&(z=!1);z&&(this.diagnostics={runnable:ee,programLog:T,vertexShader:{log:U,prefix:f},fragmentShader:{log:j,prefix:x}})}i.deleteShader(b),i.deleteShader(C);let I;this.getUniforms=function(){return I===void 0&&(I=new Pi(i,p)),I};let v;return this.getAttributes=function(){return v===void 0&&(v=$m(i,p)),v},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.name=t.shaderName,this.id=Ym++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=C,this}function hg(r,e,t,n,i,s,a){let o=new ur,c=new Bo,l=[],u=i.isWebGL2,h=i.logarithmicDepthBuffer,d=i.vertexTextures,m=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v,T,U,j,ee){let z=j.fog,O=ee.geometry,L=v.isMeshStandardMaterial?j.environment:null,k=(v.isMeshStandardMaterial?t:e).get(v.envMap||L),Q=k&&k.mapping===Cr?k.image.height:null,V=g[v.type];v.precision!==null&&(m=i.getMaxPrecision(v.precision),m!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",m,"instead."));let X=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,te=X!==void 0?X.length:0,ne=0;O.morphAttributes.position!==void 0&&(ne=1),O.morphAttributes.normal!==void 0&&(ne=2),O.morphAttributes.color!==void 0&&(ne=3);let P,q,se,B;if(V){let Me=cn[V];P=Me.vertexShader,q=Me.fragmentShader}else P=v.vertexShader,q=v.fragmentShader,c.update(v),se=c.getVertexShaderID(v),B=c.getFragmentShaderID(v);let ue=r.getRenderTarget(),le=v.alphaTest>0,he=v.clearcoat>0,oe=v.iridescence>0;return{isWebGL2:u,shaderID:V,shaderName:v.type,vertexShader:P,fragmentShader:q,defines:v.defines,customVertexShaderID:se,customFragmentShaderID:B,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:m,instancing:ee.isInstancedMesh===!0,instancingColor:ee.isInstancedMesh===!0&&ee.instanceColor!==null,supportsVertexTextures:d,outputEncoding:ue===null?r.outputEncoding:ue.isXRRenderTarget===!0?ue.texture.encoding:si,map:!!v.map,matcap:!!v.matcap,envMap:!!k,envMapMode:k&&k.mapping,envMapCubeUVHeight:Q,lightMap:!!v.lightMap,aoMap:!!v.aoMap,emissiveMap:!!v.emissiveMap,bumpMap:!!v.bumpMap,normalMap:!!v.normalMap,objectSpaceNormalMap:v.normalMapType===wh,tangentSpaceNormalMap:v.normalMapType===Pr,decodeVideoTexture:!!v.map&&v.map.isVideoTexture===!0&&v.map.encoding===Ve,clearcoat:he,clearcoatMap:he&&!!v.clearcoatMap,clearcoatRoughnessMap:he&&!!v.clearcoatRoughnessMap,clearcoatNormalMap:he&&!!v.clearcoatNormalMap,iridescence:oe,iridescenceMap:oe&&!!v.iridescenceMap,iridescenceThicknessMap:oe&&!!v.iridescenceThicknessMap,displacementMap:!!v.displacementMap,roughnessMap:!!v.roughnessMap,metalnessMap:!!v.metalnessMap,specularMap:!!v.specularMap,specularIntensityMap:!!v.specularIntensityMap,specularColorMap:!!v.specularColorMap,opaque:v.transparent===!1&&v.blending===Ri,alphaMap:!!v.alphaMap,alphaTest:le,gradientMap:!!v.gradientMap,sheen:v.sheen>0,sheenColorMap:!!v.sheenColorMap,sheenRoughnessMap:!!v.sheenRoughnessMap,transmission:v.transmission>0,transmissionMap:!!v.transmissionMap,thicknessMap:!!v.thicknessMap,combine:v.combine,vertexTangents:!!v.normalMap&&!!O.attributes.tangent,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,vertexUvs:!!v.map||!!v.bumpMap||!!v.normalMap||!!v.specularMap||!!v.alphaMap||!!v.emissiveMap||!!v.roughnessMap||!!v.metalnessMap||!!v.clearcoatMap||!!v.clearcoatRoughnessMap||!!v.clearcoatNormalMap||!!v.iridescenceMap||!!v.iridescenceThicknessMap||!!v.displacementMap||!!v.transmissionMap||!!v.thicknessMap||!!v.specularIntensityMap||!!v.specularColorMap||!!v.sheenColorMap||!!v.sheenRoughnessMap,uvsVertexOnly:!(v.map||v.bumpMap||v.normalMap||v.specularMap||v.alphaMap||v.emissiveMap||v.roughnessMap||v.metalnessMap||v.clearcoatNormalMap||v.iridescenceMap||v.iridescenceThicknessMap||v.transmission>0||v.transmissionMap||v.thicknessMap||v.specularIntensityMap||v.specularColorMap||v.sheen>0||v.sheenColorMap||v.sheenRoughnessMap)&&!!v.displacementMap,fog:!!z,useFog:v.fog===!0,fogExp2:z&&z.isFogExp2,flatShading:!!v.flatShading,sizeAttenuation:v.sizeAttenuation,logarithmicDepthBuffer:h,skinning:ee.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:ne,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:r.shadowMap.enabled&&U.length>0,shadowMapType:r.shadowMap.type,toneMapping:v.toneMapped?r.toneMapping:Sn,useLegacyLights:r.useLegacyLights,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Tt,flipSided:v.side===Ut,useDepthPacking:!!v.depthPacking,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionDerivatives:v.extensions&&v.extensions.derivatives,extensionFragDepth:v.extensions&&v.extensions.fragDepth,extensionDrawBuffers:v.extensions&&v.extensions.drawBuffers,extensionShaderTextureLOD:v.extensions&&v.extensions.shaderTextureLOD,rendererExtensionFragDepth:u||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||n.has("EXT_shader_texture_lod"),customProgramCacheKey:v.customProgramCacheKey()}}function f(v){let T=[];if(v.shaderID?T.push(v.shaderID):(T.push(v.customVertexShaderID),T.push(v.customFragmentShaderID)),v.defines!==void 0)for(let U in v.defines)T.push(U),T.push(v.defines[U]);return v.isRawShaderMaterial===!1&&(x(T,v),_(T,v),T.push(r.outputEncoding)),T.push(v.customProgramCacheKey),T.join()}function x(v,T){v.push(T.precision),v.push(T.outputEncoding),v.push(T.envMapMode),v.push(T.envMapCubeUVHeight),v.push(T.combine),v.push(T.vertexUvs),v.push(T.fogExp2),v.push(T.sizeAttenuation),v.push(T.morphTargetsCount),v.push(T.morphAttributeCount),v.push(T.numDirLights),v.push(T.numPointLights),v.push(T.numSpotLights),v.push(T.numSpotLightMaps),v.push(T.numHemiLights),v.push(T.numRectAreaLights),v.push(T.numDirLightShadows),v.push(T.numPointLightShadows),v.push(T.numSpotLightShadows),v.push(T.numSpotLightShadowsWithMaps),v.push(T.shadowMapType),v.push(T.toneMapping),v.push(T.numClippingPlanes),v.push(T.numClipIntersection),v.push(T.depthPacking)}function _(v,T){o.disableAll(),T.isWebGL2&&o.enable(0),T.supportsVertexTextures&&o.enable(1),T.instancing&&o.enable(2),T.instancingColor&&o.enable(3),T.map&&o.enable(4),T.matcap&&o.enable(5),T.envMap&&o.enable(6),T.lightMap&&o.enable(7),T.aoMap&&o.enable(8),T.emissiveMap&&o.enable(9),T.bumpMap&&o.enable(10),T.normalMap&&o.enable(11),T.objectSpaceNormalMap&&o.enable(12),T.tangentSpaceNormalMap&&o.enable(13),T.clearcoat&&o.enable(14),T.clearcoatMap&&o.enable(15),T.clearcoatRoughnessMap&&o.enable(16),T.clearcoatNormalMap&&o.enable(17),T.iridescence&&o.enable(18),T.iridescenceMap&&o.enable(19),T.iridescenceThicknessMap&&o.enable(20),T.displacementMap&&o.enable(21),T.specularMap&&o.enable(22),T.roughnessMap&&o.enable(23),T.metalnessMap&&o.enable(24),T.gradientMap&&o.enable(25),T.alphaMap&&o.enable(26),T.alphaTest&&o.enable(27),T.vertexColors&&o.enable(28),T.vertexAlphas&&o.enable(29),T.vertexUvs&&o.enable(30),T.vertexTangents&&o.enable(31),T.uvsVertexOnly&&o.enable(32),v.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.skinning&&o.enable(4),T.morphTargets&&o.enable(5),T.morphNormals&&o.enable(6),T.morphColors&&o.enable(7),T.premultipliedAlpha&&o.enable(8),T.shadowMapEnabled&&o.enable(9),T.useLegacyLights&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.specularIntensityMap&&o.enable(15),T.specularColorMap&&o.enable(16),T.transmission&&o.enable(17),T.transmissionMap&&o.enable(18),T.thicknessMap&&o.enable(19),T.sheen&&o.enable(20),T.sheenColorMap&&o.enable(21),T.sheenRoughnessMap&&o.enable(22),T.decodeVideoTexture&&o.enable(23),T.opaque&&o.enable(24),v.push(o.mask)}function y(v){let T=g[v.type],U;if(T){let j=cn[T];U=id.clone(j.uniforms)}else U=v.uniforms;return U}function A(v,T){let U;for(let j=0,ee=l.length;j<ee;j++){let z=l[j];if(z.cacheKey===T){U=z,++U.usedTimes;break}}return U===void 0&&(U=new lg(r,T,v,s),l.push(U)),U}function b(v){if(--v.usedTimes===0){let T=l.indexOf(v);l[T]=l[l.length-1],l.pop(),v.destroy()}}function C(v){c.remove(v)}function I(){c.dispose()}return{getParameters:p,getProgramCacheKey:f,getUniforms:y,acquireProgram:A,releaseProgram:b,releaseShaderCache:C,programs:l,dispose:I}}function dg(){let r=new WeakMap;function e(s){let a=r.get(s);return a===void 0&&(a={},r.set(s,a)),a}function t(s){r.delete(s)}function n(s,a,o){r.get(s)[a]=o}function i(){r=new WeakMap}return{get:e,remove:t,update:n,dispose:i}}function fg(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function rl(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function ol(){let r=[],e=0,t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function a(h,d,m,g,p,f){let x=r[e];return x===void 0?(x={id:h.id,object:h,geometry:d,material:m,groupOrder:g,renderOrder:h.renderOrder,z:p,group:f},r[e]=x):(x.id=h.id,x.object=h,x.geometry=d,x.material=m,x.groupOrder=g,x.renderOrder=h.renderOrder,x.z=p,x.group=f),e++,x}function o(h,d,m,g,p,f){let x=a(h,d,m,g,p,f);m.transmission>0?n.push(x):m.transparent===!0?i.push(x):t.push(x)}function c(h,d,m,g,p,f){let x=a(h,d,m,g,p,f);m.transmission>0?n.unshift(x):m.transparent===!0?i.unshift(x):t.unshift(x)}function l(h,d){t.length>1&&t.sort(h||fg),n.length>1&&n.sort(d||rl),i.length>1&&i.sort(d||rl)}function u(){for(let h=e,d=r.length;h<d;h++){let m=r[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:o,unshift:c,finish:u,sort:l}}function pg(){let r=new WeakMap;function e(n,i){let s=r.get(n),a;return s===void 0?(a=new ol,r.set(n,[a])):i>=s.length?(a=new ol,s.push(a)):a=s[i],a}function t(){r=new WeakMap}return{get:e,dispose:t}}function mg(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Se};break;case"SpotLight":t={position:new D,direction:new D,color:new Se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Se,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Se,groundColor:new Se};break;case"RectAreaLight":t={color:new Se,position:new D,halfWidth:new D,halfHeight:new D};break}return r[e.id]=t,t}}}function gg(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}function yg(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function vg(r,e){let t=new mg,n=gg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0};for(let u=0;u<9;u++)i.probe.push(new D);let s=new D,a=new De,o=new De;function c(u,h){let d=0,m=0,g=0;for(let j=0;j<9;j++)i.probe[j].set(0,0,0);let p=0,f=0,x=0,_=0,y=0,A=0,b=0,C=0,I=0,v=0;u.sort(yg);let T=h===!0?Math.PI:1;for(let j=0,ee=u.length;j<ee;j++){let z=u[j],O=z.color,L=z.intensity,k=z.distance,Q=z.shadow&&z.shadow.map?z.shadow.map.texture:null;if(z.isAmbientLight)d+=O.r*L*T,m+=O.g*L*T,g+=O.b*L*T;else if(z.isLightProbe)for(let V=0;V<9;V++)i.probe[V].addScaledVector(z.sh.coefficients[V],L);else if(z.isDirectionalLight){let V=t.get(z);if(V.color.copy(z.color).multiplyScalar(z.intensity*T),z.castShadow){let X=z.shadow,te=n.get(z);te.shadowBias=X.bias,te.shadowNormalBias=X.normalBias,te.shadowRadius=X.radius,te.shadowMapSize=X.mapSize,i.directionalShadow[p]=te,i.directionalShadowMap[p]=Q,i.directionalShadowMatrix[p]=z.shadow.matrix,A++}i.directional[p]=V,p++}else if(z.isSpotLight){let V=t.get(z);V.position.setFromMatrixPosition(z.matrixWorld),V.color.copy(O).multiplyScalar(L*T),V.distance=k,V.coneCos=Math.cos(z.angle),V.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),V.decay=z.decay,i.spot[x]=V;let X=z.shadow;if(z.map&&(i.spotLightMap[I]=z.map,I++,X.updateMatrices(z),z.castShadow&&v++),i.spotLightMatrix[x]=X.matrix,z.castShadow){let te=n.get(z);te.shadowBias=X.bias,te.shadowNormalBias=X.normalBias,te.shadowRadius=X.radius,te.shadowMapSize=X.mapSize,i.spotShadow[x]=te,i.spotShadowMap[x]=Q,C++}x++}else if(z.isRectAreaLight){let V=t.get(z);V.color.copy(O).multiplyScalar(L),V.halfWidth.set(z.width*.5,0,0),V.halfHeight.set(0,z.height*.5,0),i.rectArea[_]=V,_++}else if(z.isPointLight){let V=t.get(z);if(V.color.copy(z.color).multiplyScalar(z.intensity*T),V.distance=z.distance,V.decay=z.decay,z.castShadow){let X=z.shadow,te=n.get(z);te.shadowBias=X.bias,te.shadowNormalBias=X.normalBias,te.shadowRadius=X.radius,te.shadowMapSize=X.mapSize,te.shadowCameraNear=X.camera.near,te.shadowCameraFar=X.camera.far,i.pointShadow[f]=te,i.pointShadowMap[f]=Q,i.pointShadowMatrix[f]=z.shadow.matrix,b++}i.point[f]=V,f++}else if(z.isHemisphereLight){let V=t.get(z);V.skyColor.copy(z.color).multiplyScalar(L*T),V.groundColor.copy(z.groundColor).multiplyScalar(L*T),i.hemi[y]=V,y++}}_>0&&(e.isWebGL2||r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=fe.LTC_FLOAT_1,i.rectAreaLTC2=fe.LTC_FLOAT_2):r.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=fe.LTC_HALF_1,i.rectAreaLTC2=fe.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=d,i.ambient[1]=m,i.ambient[2]=g;let U=i.hash;(U.directionalLength!==p||U.pointLength!==f||U.spotLength!==x||U.rectAreaLength!==_||U.hemiLength!==y||U.numDirectionalShadows!==A||U.numPointShadows!==b||U.numSpotShadows!==C||U.numSpotMaps!==I)&&(i.directional.length=p,i.spot.length=x,i.rectArea.length=_,i.point.length=f,i.hemi.length=y,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=C,i.spotShadowMap.length=C,i.directionalShadowMatrix.length=A,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=C+I-v,i.spotLightMap.length=I,i.numSpotLightShadowsWithMaps=v,U.directionalLength=p,U.pointLength=f,U.spotLength=x,U.rectAreaLength=_,U.hemiLength=y,U.numDirectionalShadows=A,U.numPointShadows=b,U.numSpotShadows=C,U.numSpotMaps=I,i.version=xg++)}function l(u,h){let d=0,m=0,g=0,p=0,f=0,x=h.matrixWorldInverse;for(let _=0,y=u.length;_<y;_++){let A=u[_];if(A.isDirectionalLight){let b=i.directional[d];b.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(x),d++}else if(A.isSpotLight){let b=i.spot[g];b.position.setFromMatrixPosition(A.matrixWorld),b.position.applyMatrix4(x),b.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(x),g++}else if(A.isRectAreaLight){let b=i.rectArea[p];b.position.setFromMatrixPosition(A.matrixWorld),b.position.applyMatrix4(x),o.identity(),a.copy(A.matrixWorld),a.premultiply(x),o.extractRotation(a),b.halfWidth.set(A.width*.5,0,0),b.halfHeight.set(0,A.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),p++}else if(A.isPointLight){let b=i.point[m];b.position.setFromMatrixPosition(A.matrixWorld),b.position.applyMatrix4(x),m++}else if(A.isHemisphereLight){let b=i.hemi[f];b.direction.setFromMatrixPosition(A.matrixWorld),b.direction.transformDirection(x),f++}}}return{setup:c,setupView:l,state:i}}function al(r,e){let t=new vg(r,e),n=[],i=[];function s(){n.length=0,i.length=0}function a(h){n.push(h)}function o(h){i.push(h)}function c(h){t.setup(n,h)}function l(h){t.setupView(n,h)}return{init:s,state:{lightsArray:n,shadowsArray:i,lights:t},setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function _g(r,e){let t=new WeakMap;function n(s,a=0){let o=t.get(s),c;return o===void 0?(c=new al(r,e),t.set(s,[c])):a>=o.length?(c=new al(r,e),o.push(c)):c=o[a],c}function i(){t=new WeakMap}return{get:n,dispose:i}}function Mg(r,e,t){let n=new vs,i=new we,s=new we,a=new Qe,o=new zo({depthPacking:Mh}),c=new Vo,l={},u=t.maxTextureSize,h={[ln]:Ut,[Ut]:ln,[Tt]:Tt},d=new Pt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new we},radius:{value:4}},vertexShader:Ag,fragmentShader:bg}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let g=new bt;g.setAttribute("position",new rt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let p=new tt(g,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=El,this.render=function(A,b,C){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||A.length===0)return;let I=r.getRenderTarget(),v=r.getActiveCubeFace(),T=r.getActiveMipmapLevel(),U=r.state;U.setBlending(Nn),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);for(let j=0,ee=A.length;j<ee;j++){let z=A[j],O=z.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;i.copy(O.mapSize);let L=O.getFrameExtents();if(i.multiply(L),s.copy(O.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(s.x=Math.floor(u/L.x),i.x=s.x*L.x,O.mapSize.x=s.x),i.y>u&&(s.y=Math.floor(u/L.y),i.y=s.y*L.y,O.mapSize.y=s.y)),O.map===null){let Q=this.type!==os?{minFilter:nt,magFilter:nt}:{};O.map=new Bt(i.x,i.y,Q),O.map.texture.name=z.name+".shadowMap",O.camera.updateProjectionMatrix()}r.setRenderTarget(O.map),r.clear();let k=O.getViewportCount();for(let Q=0;Q<k;Q++){let V=O.getViewport(Q);a.set(s.x*V.x,s.y*V.y,s.x*V.z,s.y*V.w),U.viewport(a),O.updateMatrices(z,Q),n=O.getFrustum(),y(b,C,O.camera,z,this.type)}O.isPointLightShadow!==!0&&this.type===os&&x(O,C),O.needsUpdate=!1}f.needsUpdate=!1,r.setRenderTarget(I,v,T)};function x(A,b){let C=e.update(p);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Bt(i.x,i.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,r.setRenderTarget(A.mapPass),r.clear(),r.renderBufferDirect(b,null,C,d,p,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value=A.mapSize,m.uniforms.radius.value=A.radius,r.setRenderTarget(A.map),r.clear(),r.renderBufferDirect(b,null,C,m,p,null)}function _(A,b,C,I,v,T){let U=null,j=C.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(j!==void 0)U=j;else if(U=C.isPointLight===!0?c:o,r.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){let ee=U.uuid,z=b.uuid,O=l[ee];O===void 0&&(O={},l[ee]=O);let L=O[z];L===void 0&&(L=U.clone(),O[z]=L),U=L}return U.visible=b.visible,U.wireframe=b.wireframe,T===os?U.side=b.shadowSide!==null?b.shadowSide:b.side:U.side=b.shadowSide!==null?b.shadowSide:h[b.side],U.alphaMap=b.alphaMap,U.alphaTest=b.alphaTest,U.map=b.map,U.clipShadows=b.clipShadows,U.clippingPlanes=b.clippingPlanes,U.clipIntersection=b.clipIntersection,U.displacementMap=b.displacementMap,U.displacementScale=b.displacementScale,U.displacementBias=b.displacementBias,U.wireframeLinewidth=b.wireframeLinewidth,U.linewidth=b.linewidth,C.isPointLight===!0&&U.isMeshDistanceMaterial===!0&&(U.referencePosition.setFromMatrixPosition(C.matrixWorld),U.nearDistance=I,U.farDistance=v),U}function y(A,b,C,I,v){if(A.visible===!1)return;if(A.layers.test(b.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&v===os)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,A.matrixWorld);let j=e.update(A),ee=A.material;if(Array.isArray(ee)){let z=j.groups;for(let O=0,L=z.length;O<L;O++){let k=z[O],Q=ee[k.materialIndex];if(Q&&Q.visible){let V=_(A,Q,I,C.near,C.far,v);r.renderBufferDirect(C,null,j,V,A,k)}}}else if(ee.visible){let z=_(A,ee,I,C.near,C.far,v);r.renderBufferDirect(C,null,j,z,A,null)}}let U=A.children;for(let j=0,ee=U.length;j<ee;j++)y(U[j],b,C,I,v)}}function wg(r,e,t){let n=t.isWebGL2;function i(){let F=!1,w=new Qe,N=null,K=new Qe(0,0,0,0);return{setMask:function(ie){N!==ie&&!F&&(r.colorMask(ie,ie,ie,ie),N=ie)},setLocked:function(ie){F=ie},setClear:function(ie,ve,Ee,Le,$e){$e===!0&&(ie*=Le,ve*=Le,Ee*=Le),w.set(ie,ve,Ee,Le),K.equals(w)===!1&&(r.clearColor(ie,ve,Ee,Le),K.copy(w))},reset:function(){F=!1,N=null,K.set(-1,0,0,0)}}}function s(){let F=!1,w=null,N=null,K=null;return{setTest:function(ie){ie?le(2929):he(2929)},setMask:function(ie){w!==ie&&!F&&(r.depthMask(ie),w=ie)},setFunc:function(ie){if(N!==ie){switch(ie){case Xu:r.depthFunc(512);break;case ju:r.depthFunc(519);break;case Ku:r.depthFunc(513);break;case So:r.depthFunc(515);break;case Zu:r.depthFunc(514);break;case Qu:r.depthFunc(518);break;case Ju:r.depthFunc(516);break;case $u:r.depthFunc(517);break;default:r.depthFunc(515)}N=ie}},setLocked:function(ie){F=ie},setClear:function(ie){K!==ie&&(r.clearDepth(ie),K=ie)},reset:function(){F=!1,w=null,N=null,K=null}}}function a(){let F=!1,w=null,N=null,K=null,ie=null,ve=null,Ee=null,Le=null,$e=null;return{setTest:function(je){F||(je?le(2960):he(2960))},setMask:function(je){w!==je&&!F&&(r.stencilMask(je),w=je)},setFunc:function(je,at,ht){(N!==je||K!==at||ie!==ht)&&(r.stencilFunc(je,at,ht),N=je,K=at,ie=ht)},setOp:function(je,at,ht){(ve!==je||Ee!==at||Le!==ht)&&(r.stencilOp(je,at,ht),ve=je,Ee=at,Le=ht)},setLocked:function(je){F=je},setClear:function(je){$e!==je&&(r.clearStencil(je),$e=je)},reset:function(){F=!1,w=null,N=null,K=null,ie=null,ve=null,Ee=null,Le=null,$e=null}}}let o=new i,c=new s,l=new a,u=new WeakMap,h=new WeakMap,d={},m={},g=new WeakMap,p=[],f=null,x=!1,_=null,y=null,A=null,b=null,C=null,I=null,v=null,T=!1,U=null,j=null,ee=null,z=null,O=null,L=r.getParameter(35661),k=!1,Q=0,V=r.getParameter(7938);V.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(V)[1]),k=Q>=1):V.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),k=Q>=2);let X=null,te={},ne=r.getParameter(3088),P=r.getParameter(2978),q=new Qe().fromArray(ne),se=new Qe().fromArray(P);function B(F,w,N){let K=new Uint8Array(4),ie=r.createTexture();r.bindTexture(F,ie),r.texParameteri(F,10241,9728),r.texParameteri(F,10240,9728);for(let ve=0;ve<N;ve++)r.texImage2D(w+ve,0,6408,1,1,0,6408,5121,K);return ie}let ue={};ue[3553]=B(3553,3553,1),ue[34067]=B(34067,34069,6),o.setClear(0,0,0,1),c.setClear(1),l.setClear(0),le(2929),c.setFunc(So),ke(!1),Te(Qa),le(2884),Re(Nn);function le(F){d[F]!==!0&&(r.enable(F),d[F]=!0)}function he(F){d[F]!==!1&&(r.disable(F),d[F]=!1)}function oe(F,w){return m[F]!==w?(r.bindFramebuffer(F,w),m[F]=w,n&&(F===36009&&(m[36160]=w),F===36160&&(m[36009]=w)),!0):!1}function me(F,w){let N=p,K=!1;if(F)if(N=g.get(w),N===void 0&&(N=[],g.set(w,N)),F.isWebGLMultipleRenderTargets){let ie=F.texture;if(N.length!==ie.length||N[0]!==36064){for(let ve=0,Ee=ie.length;ve<Ee;ve++)N[ve]=36064+ve;N.length=ie.length,K=!0}}else N[0]!==36064&&(N[0]=36064,K=!0);else N[0]!==1029&&(N[0]=1029,K=!0);K&&(t.isWebGL2?r.drawBuffers(N):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(N))}function Me(F){return f!==F?(r.useProgram(F),f=F,!0):!1}let J={[Ei]:32774,[Ou]:32778,[Uu]:32779};if(n)J[ec]=32775,J[tc]=32776;else{let F=e.get("EXT_blend_minmax");F!==null&&(J[ec]=F.MIN_EXT,J[tc]=F.MAX_EXT)}let ce={[Bu]:0,[ku]:1,[zu]:768,[Tl]:770,[Yu]:776,[Wu]:774,[Hu]:772,[Vu]:769,[Rl]:771,[qu]:775,[Gu]:773};function Re(F,w,N,K,ie,ve,Ee,Le){if(F===Nn){x===!0&&(he(3042),x=!1);return}if(x===!1&&(le(3042),x=!0),F!==Fu){if(F!==_||Le!==T){if((y!==Ei||C!==Ei)&&(r.blendEquation(32774),y=Ei,C=Ei),Le)switch(F){case Ri:r.blendFuncSeparate(1,771,1,771);break;case rr:r.blendFunc(1,1);break;case Ja:r.blendFuncSeparate(0,769,0,1);break;case $a:r.blendFuncSeparate(0,768,0,770);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Ri:r.blendFuncSeparate(770,771,1,771);break;case rr:r.blendFunc(770,1);break;case Ja:r.blendFuncSeparate(0,769,0,1);break;case $a:r.blendFunc(0,768);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}A=null,b=null,I=null,v=null,_=F,T=Le}return}ie=ie||w,ve=ve||N,Ee=Ee||K,(w!==y||ie!==C)&&(r.blendEquationSeparate(J[w],J[ie]),y=w,C=ie),(N!==A||K!==b||ve!==I||Ee!==v)&&(r.blendFuncSeparate(ce[N],ce[K],ce[ve],ce[Ee]),A=N,b=K,I=ve,v=Ee),_=F,T=!1}function Ne(F,w){F.side===Tt?he(2884):le(2884);let N=F.side===Ut;w&&(N=!N),ke(N),F.blending===Ri&&F.transparent===!1?Re(Nn):Re(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.premultipliedAlpha),c.setFunc(F.depthFunc),c.setTest(F.depthTest),c.setMask(F.depthWrite),o.setMask(F.colorWrite);let K=F.stencilWrite;l.setTest(K),K&&(l.setMask(F.stencilWriteMask),l.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),l.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),qe(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?le(32926):he(32926)}function ke(F){U!==F&&(F?r.frontFace(2304):r.frontFace(2305),U=F)}function Te(F){F!==Du?(le(2884),F!==j&&(F===Qa?r.cullFace(1029):F===Nu?r.cullFace(1028):r.cullFace(1032))):he(2884),j=F}function Oe(F){F!==ee&&(k&&r.lineWidth(F),ee=F)}function qe(F,w,N){F?(le(32823),(z!==w||O!==N)&&(r.polygonOffset(w,N),z=w,O=N)):he(32823)}function xt(F){F?le(3089):he(3089)}function lt(F){F===void 0&&(F=33984+L-1),X!==F&&(r.activeTexture(F),X=F)}function E(F,w,N){N===void 0&&(X===null?N=33984+L-1:N=X);let K=te[N];K===void 0&&(K={type:void 0,texture:void 0},te[N]=K),(K.type!==F||K.texture!==w)&&(X!==N&&(r.activeTexture(N),X=N),r.bindTexture(F,w||ue[F]),K.type=F,K.texture=w)}function M(){let F=te[X];F!==void 0&&F.type!==void 0&&(r.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Z(){try{r.compressedTexImage2D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function re(){try{r.compressedTexImage3D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ae(){try{r.texSubImage2D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function pe(){try{r.texSubImage3D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function xe(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function R(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function H(){try{r.texStorage2D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ge(){try{r.texStorage3D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function de(){try{r.texImage2D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ae(){try{r.texImage3D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function be(F){q.equals(F)===!1&&(r.scissor(F.x,F.y,F.z,F.w),q.copy(F))}function _e(F){se.equals(F)===!1&&(r.viewport(F.x,F.y,F.z,F.w),se.copy(F))}function Be(F,w){let N=h.get(w);N===void 0&&(N=new WeakMap,h.set(w,N));let K=N.get(F);K===void 0&&(K=r.getUniformBlockIndex(w,F.name),N.set(F,K))}function He(F,w){let K=h.get(w).get(F);u.get(w)!==K&&(r.uniformBlockBinding(w,K,F.__bindingPointIndex),u.set(w,K))}function Ge(){r.disable(3042),r.disable(2884),r.disable(2929),r.disable(32823),r.disable(3089),r.disable(2960),r.disable(32926),r.blendEquation(32774),r.blendFunc(1,0),r.blendFuncSeparate(1,0,1,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(513),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(519,0,4294967295),r.stencilOp(7680,7680,7680),r.clearStencil(0),r.cullFace(1029),r.frontFace(2305),r.polygonOffset(0,0),r.activeTexture(33984),r.bindFramebuffer(36160,null),n===!0&&(r.bindFramebuffer(36009,null),r.bindFramebuffer(36008,null)),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),d={},X=null,te={},m={},g=new WeakMap,p=[],f=null,x=!1,_=null,y=null,A=null,b=null,C=null,I=null,v=null,T=!1,U=null,j=null,ee=null,z=null,O=null,q.set(0,0,r.canvas.width,r.canvas.height),se.set(0,0,r.canvas.width,r.canvas.height),o.reset(),c.reset(),l.reset()}return{buffers:{color:o,depth:c,stencil:l},enable:le,disable:he,bindFramebuffer:oe,drawBuffers:me,useProgram:Me,setBlending:Re,setMaterial:Ne,setFlipSided:ke,setCullFace:Te,setLineWidth:Oe,setPolygonOffset:qe,setScissorTest:xt,activeTexture:lt,bindTexture:E,unbindTexture:M,compressedTexImage2D:Z,compressedTexImage3D:re,texImage2D:de,texImage3D:Ae,updateUBOMapping:Be,uniformBlockBinding:He,texStorage2D:H,texStorage3D:ge,texSubImage2D:ae,texSubImage3D:pe,compressedTexSubImage2D:xe,compressedTexSubImage3D:R,scissor:be,viewport:_e,reset:Ge}}function Sg(r,e,t,n,i,s,a){let o=i.isWebGL2,c=i.maxTextures,l=i.maxCubemapSize,u=i.maxTextureSize,h=i.maxSamples,d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new WeakMap,p,f=new WeakMap,x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(E,M){return x?new OffscreenCanvas(E,M):xs("canvas")}function y(E,M,Z,re){let ae=1;if((E.width>re||E.height>re)&&(ae=re/Math.max(E.width,E.height)),ae<1||M===!0)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap){let pe=M?Nl:Math.floor,xe=pe(ae*E.width),R=pe(ae*E.height);p===void 0&&(p=_(xe,R));let H=Z?_(xe,R):p;return H.width=xe,H.height=R,H.getContext("2d").drawImage(E,0,0,xe,R),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+E.width+"x"+E.height+") to ("+xe+"x"+R+")."),H}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+E.width+"x"+E.height+")."),E;return E}function A(E){return Lo(E.width)&&Lo(E.height)}function b(E){return o?!1:E.wrapS!==Ht||E.wrapT!==Ht||E.minFilter!==nt&&E.minFilter!==it}function C(E,M){return E.generateMipmaps&&M&&E.minFilter!==nt&&E.minFilter!==it}function I(E){r.generateMipmap(E)}function v(E,M,Z,re,ae=!1){if(o===!1)return M;if(E!==null){if(r[E]!==void 0)return r[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let pe=M;return M===6403&&(Z===5126&&(pe=33326),Z===5131&&(pe=33325),Z===5121&&(pe=33321)),M===33319&&(Z===5126&&(pe=33328),Z===5131&&(pe=33327),Z===5121&&(pe=33323)),M===6408&&(Z===5126&&(pe=34836),Z===5131&&(pe=34842),Z===5121&&(pe=re===Ve&&ae===!1?35907:32856),Z===32819&&(pe=32854),Z===32820&&(pe=32855)),(pe===33325||pe===33326||pe===33327||pe===33328||pe===34842||pe===34836)&&e.get("EXT_color_buffer_float"),pe}function T(E,M,Z){return C(E,Z)===!0||E.isFramebufferTexture&&E.minFilter!==nt&&E.minFilter!==it?Math.log2(Math.max(M.width,M.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?M.mipmaps.length:1}function U(E){return E===nt||E===or||E===cs?9728:9729}function j(E){let M=E.target;M.removeEventListener("dispose",j),z(M),M.isVideoTexture&&g.delete(M)}function ee(E){let M=E.target;M.removeEventListener("dispose",ee),L(M)}function z(E){let M=n.get(E);if(M.__webglInit===void 0)return;let Z=E.source,re=f.get(Z);if(re){let ae=re[M.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&O(E),Object.keys(re).length===0&&f.delete(Z)}n.remove(E)}function O(E){let M=n.get(E);r.deleteTexture(M.__webglTexture);let Z=E.source,re=f.get(Z);delete re[M.__cacheKey],a.memory.textures--}function L(E){let M=E.texture,Z=n.get(E),re=n.get(M);if(re.__webglTexture!==void 0&&(r.deleteTexture(re.__webglTexture),a.memory.textures--),E.depthTexture&&E.depthTexture.dispose(),E.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++)r.deleteFramebuffer(Z.__webglFramebuffer[ae]),Z.__webglDepthbuffer&&r.deleteRenderbuffer(Z.__webglDepthbuffer[ae]);else{if(r.deleteFramebuffer(Z.__webglFramebuffer),Z.__webglDepthbuffer&&r.deleteRenderbuffer(Z.__webglDepthbuffer),Z.__webglMultisampledFramebuffer&&r.deleteFramebuffer(Z.__webglMultisampledFramebuffer),Z.__webglColorRenderbuffer)for(let ae=0;ae<Z.__webglColorRenderbuffer.length;ae++)Z.__webglColorRenderbuffer[ae]&&r.deleteRenderbuffer(Z.__webglColorRenderbuffer[ae]);Z.__webglDepthRenderbuffer&&r.deleteRenderbuffer(Z.__webglDepthRenderbuffer)}if(E.isWebGLMultipleRenderTargets)for(let ae=0,pe=M.length;ae<pe;ae++){let xe=n.get(M[ae]);xe.__webglTexture&&(r.deleteTexture(xe.__webglTexture),a.memory.textures--),n.remove(M[ae])}n.remove(M),n.remove(E)}let k=0;function Q(){k=0}function V(){let E=k;return E>=c&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+c),k+=1,E}function X(E){let M=[];return M.push(E.wrapS),M.push(E.wrapT),M.push(E.wrapR||0),M.push(E.magFilter),M.push(E.minFilter),M.push(E.anisotropy),M.push(E.internalFormat),M.push(E.format),M.push(E.type),M.push(E.generateMipmaps),M.push(E.premultiplyAlpha),M.push(E.flipY),M.push(E.unpackAlignment),M.push(E.encoding),M.join()}function te(E,M){let Z=n.get(E);if(E.isVideoTexture&&xt(E),E.isRenderTargetTexture===!1&&E.version>0&&Z.__version!==E.version){let re=E.image;if(re===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{he(Z,E,M);return}}t.bindTexture(3553,Z.__webglTexture,33984+M)}function ne(E,M){let Z=n.get(E);if(E.version>0&&Z.__version!==E.version){he(Z,E,M);return}t.bindTexture(35866,Z.__webglTexture,33984+M)}function P(E,M){let Z=n.get(E);if(E.version>0&&Z.__version!==E.version){he(Z,E,M);return}t.bindTexture(32879,Z.__webglTexture,33984+M)}function q(E,M){let Z=n.get(E);if(E.version>0&&Z.__version!==E.version){oe(Z,E,M);return}t.bindTexture(34067,Z.__webglTexture,33984+M)}let se={[ti]:10497,[Ht]:33071,[fs]:33648},B={[nt]:9728,[or]:9984,[cs]:9986,[it]:9729,[aa]:9985,[un]:9987};function ue(E,M,Z){if(Z?(r.texParameteri(E,10242,se[M.wrapS]),r.texParameteri(E,10243,se[M.wrapT]),(E===32879||E===35866)&&r.texParameteri(E,32882,se[M.wrapR]),r.texParameteri(E,10240,B[M.magFilter]),r.texParameteri(E,10241,B[M.minFilter])):(r.texParameteri(E,10242,33071),r.texParameteri(E,10243,33071),(E===32879||E===35866)&&r.texParameteri(E,32882,33071),(M.wrapS!==Ht||M.wrapT!==Ht)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),r.texParameteri(E,10240,U(M.magFilter)),r.texParameteri(E,10241,U(M.minFilter)),M.minFilter!==nt&&M.minFilter!==it&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),e.has("EXT_texture_filter_anisotropic")===!0){let re=e.get("EXT_texture_filter_anisotropic");if(M.magFilter===nt||M.minFilter!==cs&&M.minFilter!==un||M.type===In&&e.has("OES_texture_float_linear")===!1||o===!1&&M.type===ps&&e.has("OES_texture_half_float_linear")===!1)return;(M.anisotropy>1||n.get(M).__currentAnisotropy)&&(r.texParameterf(E,re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy)}}function le(E,M){let Z=!1;E.__webglInit===void 0&&(E.__webglInit=!0,M.addEventListener("dispose",j));let re=M.source,ae=f.get(re);ae===void 0&&(ae={},f.set(re,ae));let pe=X(M);if(pe!==E.__cacheKey){ae[pe]===void 0&&(ae[pe]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),ae[pe].usedTimes++;let xe=ae[E.__cacheKey];xe!==void 0&&(ae[E.__cacheKey].usedTimes--,xe.usedTimes===0&&O(M)),E.__cacheKey=pe,E.__webglTexture=ae[pe].texture}return Z}function he(E,M,Z){let re=3553;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(re=35866),M.isData3DTexture&&(re=32879);let ae=le(E,M),pe=M.source;t.bindTexture(re,E.__webglTexture,33984+Z);let xe=n.get(pe);if(pe.version!==xe.__version||ae===!0){t.activeTexture(33984+Z),r.pixelStorei(37440,M.flipY),r.pixelStorei(37441,M.premultiplyAlpha),r.pixelStorei(3317,M.unpackAlignment),r.pixelStorei(37443,0);let R=b(M)&&A(M.image)===!1,H=y(M.image,R,!1,u);H=lt(M,H);let ge=A(H)||o,de=s.convert(M.format,M.encoding),Ae=s.convert(M.type),be=v(M.internalFormat,de,Ae,M.encoding,M.isVideoTexture);ue(re,M,ge);let _e,Be=M.mipmaps,He=o&&M.isVideoTexture!==!0,Ge=xe.__version===void 0||ae===!0,F=T(M,H,ge);if(M.isDepthTexture)be=6402,o?M.type===In?be=36012:M.type===$n?be=33190:M.type===Ci?be=35056:be=33189:M.type===In&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),M.format===ei&&be===6402&&M.type!==Ll&&M.type!==$n&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),M.type=$n,Ae=s.convert(M.type)),M.format===Ni&&be===6402&&(be=34041,M.type!==Ci&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),M.type=Ci,Ae=s.convert(M.type))),Ge&&(He?t.texStorage2D(3553,1,be,H.width,H.height):t.texImage2D(3553,0,be,H.width,H.height,0,de,Ae,null));else if(M.isDataTexture)if(Be.length>0&&ge){He&&Ge&&t.texStorage2D(3553,F,be,Be[0].width,Be[0].height);for(let w=0,N=Be.length;w<N;w++)_e=Be[w],He?t.texSubImage2D(3553,w,0,0,_e.width,_e.height,de,Ae,_e.data):t.texImage2D(3553,w,be,_e.width,_e.height,0,de,Ae,_e.data);M.generateMipmaps=!1}else He?(Ge&&t.texStorage2D(3553,F,be,H.width,H.height),t.texSubImage2D(3553,0,0,0,H.width,H.height,de,Ae,H.data)):t.texImage2D(3553,0,be,H.width,H.height,0,de,Ae,H.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){He&&Ge&&t.texStorage3D(35866,F,be,Be[0].width,Be[0].height,H.depth);for(let w=0,N=Be.length;w<N;w++)_e=Be[w],M.format!==Wt?de!==null?He?t.compressedTexSubImage3D(35866,w,0,0,0,_e.width,_e.height,H.depth,de,_e.data,0,0):t.compressedTexImage3D(35866,w,be,_e.width,_e.height,H.depth,0,_e.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):He?t.texSubImage3D(35866,w,0,0,0,_e.width,_e.height,H.depth,de,Ae,_e.data):t.texImage3D(35866,w,be,_e.width,_e.height,H.depth,0,de,Ae,_e.data)}else{He&&Ge&&t.texStorage2D(3553,F,be,Be[0].width,Be[0].height);for(let w=0,N=Be.length;w<N;w++)_e=Be[w],M.format!==Wt?de!==null?He?t.compressedTexSubImage2D(3553,w,0,0,_e.width,_e.height,de,_e.data):t.compressedTexImage2D(3553,w,be,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):He?t.texSubImage2D(3553,w,0,0,_e.width,_e.height,de,Ae,_e.data):t.texImage2D(3553,w,be,_e.width,_e.height,0,de,Ae,_e.data)}else if(M.isDataArrayTexture)He?(Ge&&t.texStorage3D(35866,F,be,H.width,H.height,H.depth),t.texSubImage3D(35866,0,0,0,0,H.width,H.height,H.depth,de,Ae,H.data)):t.texImage3D(35866,0,be,H.width,H.height,H.depth,0,de,Ae,H.data);else if(M.isData3DTexture)He?(Ge&&t.texStorage3D(32879,F,be,H.width,H.height,H.depth),t.texSubImage3D(32879,0,0,0,0,H.width,H.height,H.depth,de,Ae,H.data)):t.texImage3D(32879,0,be,H.width,H.height,H.depth,0,de,Ae,H.data);else if(M.isFramebufferTexture){if(Ge)if(He)t.texStorage2D(3553,F,be,H.width,H.height);else{let w=H.width,N=H.height;for(let K=0;K<F;K++)t.texImage2D(3553,K,be,w,N,0,de,Ae,null),w>>=1,N>>=1}}else if(Be.length>0&&ge){He&&Ge&&t.texStorage2D(3553,F,be,Be[0].width,Be[0].height);for(let w=0,N=Be.length;w<N;w++)_e=Be[w],He?t.texSubImage2D(3553,w,0,0,de,Ae,_e):t.texImage2D(3553,w,be,de,Ae,_e);M.generateMipmaps=!1}else He?(Ge&&t.texStorage2D(3553,F,be,H.width,H.height),t.texSubImage2D(3553,0,0,0,de,Ae,H)):t.texImage2D(3553,0,be,de,Ae,H);C(M,ge)&&I(re),xe.__version=pe.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function oe(E,M,Z){if(M.image.length!==6)return;let re=le(E,M),ae=M.source;t.bindTexture(34067,E.__webglTexture,33984+Z);let pe=n.get(ae);if(ae.version!==pe.__version||re===!0){t.activeTexture(33984+Z),r.pixelStorei(37440,M.flipY),r.pixelStorei(37441,M.premultiplyAlpha),r.pixelStorei(3317,M.unpackAlignment),r.pixelStorei(37443,0);let xe=M.isCompressedTexture||M.image[0].isCompressedTexture,R=M.image[0]&&M.image[0].isDataTexture,H=[];for(let w=0;w<6;w++)!xe&&!R?H[w]=y(M.image[w],!1,!0,l):H[w]=R?M.image[w].image:M.image[w],H[w]=lt(M,H[w]);let ge=H[0],de=A(ge)||o,Ae=s.convert(M.format,M.encoding),be=s.convert(M.type),_e=v(M.internalFormat,Ae,be,M.encoding),Be=o&&M.isVideoTexture!==!0,He=pe.__version===void 0||re===!0,Ge=T(M,ge,de);ue(34067,M,de);let F;if(xe){Be&&He&&t.texStorage2D(34067,Ge,_e,ge.width,ge.height);for(let w=0;w<6;w++){F=H[w].mipmaps;for(let N=0;N<F.length;N++){let K=F[N];M.format!==Wt?Ae!==null?Be?t.compressedTexSubImage2D(34069+w,N,0,0,K.width,K.height,Ae,K.data):t.compressedTexImage2D(34069+w,N,_e,K.width,K.height,0,K.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?t.texSubImage2D(34069+w,N,0,0,K.width,K.height,Ae,be,K.data):t.texImage2D(34069+w,N,_e,K.width,K.height,0,Ae,be,K.data)}}}else{F=M.mipmaps,Be&&He&&(F.length>0&&Ge++,t.texStorage2D(34067,Ge,_e,H[0].width,H[0].height));for(let w=0;w<6;w++)if(R){Be?t.texSubImage2D(34069+w,0,0,0,H[w].width,H[w].height,Ae,be,H[w].data):t.texImage2D(34069+w,0,_e,H[w].width,H[w].height,0,Ae,be,H[w].data);for(let N=0;N<F.length;N++){let ie=F[N].image[w].image;Be?t.texSubImage2D(34069+w,N+1,0,0,ie.width,ie.height,Ae,be,ie.data):t.texImage2D(34069+w,N+1,_e,ie.width,ie.height,0,Ae,be,ie.data)}}else{Be?t.texSubImage2D(34069+w,0,0,0,Ae,be,H[w]):t.texImage2D(34069+w,0,_e,Ae,be,H[w]);for(let N=0;N<F.length;N++){let K=F[N];Be?t.texSubImage2D(34069+w,N+1,0,0,Ae,be,K.image[w]):t.texImage2D(34069+w,N+1,_e,Ae,be,K.image[w])}}}C(M,de)&&I(34067),pe.__version=ae.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function me(E,M,Z,re,ae){let pe=s.convert(Z.format,Z.encoding),xe=s.convert(Z.type),R=v(Z.internalFormat,pe,xe,Z.encoding);n.get(M).__hasExternalTextures||(ae===32879||ae===35866?t.texImage3D(ae,0,R,M.width,M.height,M.depth,0,pe,xe,null):t.texImage2D(ae,0,R,M.width,M.height,0,pe,xe,null)),t.bindFramebuffer(36160,E),qe(M)?d.framebufferTexture2DMultisampleEXT(36160,re,ae,n.get(Z).__webglTexture,0,Oe(M)):(ae===3553||ae>=34069&&ae<=34074)&&r.framebufferTexture2D(36160,re,ae,n.get(Z).__webglTexture,0),t.bindFramebuffer(36160,null)}function Me(E,M,Z){if(r.bindRenderbuffer(36161,E),M.depthBuffer&&!M.stencilBuffer){let re=33189;if(Z||qe(M)){let ae=M.depthTexture;ae&&ae.isDepthTexture&&(ae.type===In?re=36012:ae.type===$n&&(re=33190));let pe=Oe(M);qe(M)?d.renderbufferStorageMultisampleEXT(36161,pe,re,M.width,M.height):r.renderbufferStorageMultisample(36161,pe,re,M.width,M.height)}else r.renderbufferStorage(36161,re,M.width,M.height);r.framebufferRenderbuffer(36160,36096,36161,E)}else if(M.depthBuffer&&M.stencilBuffer){let re=Oe(M);Z&&qe(M)===!1?r.renderbufferStorageMultisample(36161,re,35056,M.width,M.height):qe(M)?d.renderbufferStorageMultisampleEXT(36161,re,35056,M.width,M.height):r.renderbufferStorage(36161,34041,M.width,M.height),r.framebufferRenderbuffer(36160,33306,36161,E)}else{let re=M.isWebGLMultipleRenderTargets===!0?M.texture:[M.texture];for(let ae=0;ae<re.length;ae++){let pe=re[ae],xe=s.convert(pe.format,pe.encoding),R=s.convert(pe.type),H=v(pe.internalFormat,xe,R,pe.encoding),ge=Oe(M);Z&&qe(M)===!1?r.renderbufferStorageMultisample(36161,ge,H,M.width,M.height):qe(M)?d.renderbufferStorageMultisampleEXT(36161,ge,H,M.width,M.height):r.renderbufferStorage(36161,H,M.width,M.height)}}r.bindRenderbuffer(36161,null)}function J(E,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(36160,E),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(M.depthTexture).__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),te(M.depthTexture,0);let re=n.get(M.depthTexture).__webglTexture,ae=Oe(M);if(M.depthTexture.format===ei)qe(M)?d.framebufferTexture2DMultisampleEXT(36160,36096,3553,re,0,ae):r.framebufferTexture2D(36160,36096,3553,re,0);else if(M.depthTexture.format===Ni)qe(M)?d.framebufferTexture2DMultisampleEXT(36160,33306,3553,re,0,ae):r.framebufferTexture2D(36160,33306,3553,re,0);else throw new Error("Unknown depthTexture format")}function ce(E){let M=n.get(E),Z=E.isWebGLCubeRenderTarget===!0;if(E.depthTexture&&!M.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");J(M.__webglFramebuffer,E)}else if(Z){M.__webglDepthbuffer=[];for(let re=0;re<6;re++)t.bindFramebuffer(36160,M.__webglFramebuffer[re]),M.__webglDepthbuffer[re]=r.createRenderbuffer(),Me(M.__webglDepthbuffer[re],E,!1)}else t.bindFramebuffer(36160,M.__webglFramebuffer),M.__webglDepthbuffer=r.createRenderbuffer(),Me(M.__webglDepthbuffer,E,!1);t.bindFramebuffer(36160,null)}function Re(E,M,Z){let re=n.get(E);M!==void 0&&me(re.__webglFramebuffer,E,E.texture,36064,3553),Z!==void 0&&ce(E)}function Ne(E){let M=E.texture,Z=n.get(E),re=n.get(M);E.addEventListener("dispose",ee),E.isWebGLMultipleRenderTargets!==!0&&(re.__webglTexture===void 0&&(re.__webglTexture=r.createTexture()),re.__version=M.version,a.memory.textures++);let ae=E.isWebGLCubeRenderTarget===!0,pe=E.isWebGLMultipleRenderTargets===!0,xe=A(E)||o;if(ae){Z.__webglFramebuffer=[];for(let R=0;R<6;R++)Z.__webglFramebuffer[R]=r.createFramebuffer()}else{if(Z.__webglFramebuffer=r.createFramebuffer(),pe)if(i.drawBuffers){let R=E.texture;for(let H=0,ge=R.length;H<ge;H++){let de=n.get(R[H]);de.__webglTexture===void 0&&(de.__webglTexture=r.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&E.samples>0&&qe(E)===!1){let R=pe?M:[M];Z.__webglMultisampledFramebuffer=r.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(36160,Z.__webglMultisampledFramebuffer);for(let H=0;H<R.length;H++){let ge=R[H];Z.__webglColorRenderbuffer[H]=r.createRenderbuffer(),r.bindRenderbuffer(36161,Z.__webglColorRenderbuffer[H]);let de=s.convert(ge.format,ge.encoding),Ae=s.convert(ge.type),be=v(ge.internalFormat,de,Ae,ge.encoding,E.isXRRenderTarget===!0),_e=Oe(E);r.renderbufferStorageMultisample(36161,_e,be,E.width,E.height),r.framebufferRenderbuffer(36160,36064+H,36161,Z.__webglColorRenderbuffer[H])}r.bindRenderbuffer(36161,null),E.depthBuffer&&(Z.__webglDepthRenderbuffer=r.createRenderbuffer(),Me(Z.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(36160,null)}}if(ae){t.bindTexture(34067,re.__webglTexture),ue(34067,M,xe);for(let R=0;R<6;R++)me(Z.__webglFramebuffer[R],E,M,36064,34069+R);C(M,xe)&&I(34067),t.unbindTexture()}else if(pe){let R=E.texture;for(let H=0,ge=R.length;H<ge;H++){let de=R[H],Ae=n.get(de);t.bindTexture(3553,Ae.__webglTexture),ue(3553,de,xe),me(Z.__webglFramebuffer,E,de,36064+H,3553),C(de,xe)&&I(3553)}t.unbindTexture()}else{let R=3553;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(o?R=E.isWebGL3DRenderTarget?32879:35866:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(R,re.__webglTexture),ue(R,M,xe),me(Z.__webglFramebuffer,E,M,36064,R),C(M,xe)&&I(R),t.unbindTexture()}E.depthBuffer&&ce(E)}function ke(E){let M=A(E)||o,Z=E.isWebGLMultipleRenderTargets===!0?E.texture:[E.texture];for(let re=0,ae=Z.length;re<ae;re++){let pe=Z[re];if(C(pe,M)){let xe=E.isWebGLCubeRenderTarget?34067:3553,R=n.get(pe).__webglTexture;t.bindTexture(xe,R),I(xe),t.unbindTexture()}}}function Te(E){if(o&&E.samples>0&&qe(E)===!1){let M=E.isWebGLMultipleRenderTargets?E.texture:[E.texture],Z=E.width,re=E.height,ae=16384,pe=[],xe=E.stencilBuffer?33306:36096,R=n.get(E),H=E.isWebGLMultipleRenderTargets===!0;if(H)for(let ge=0;ge<M.length;ge++)t.bindFramebuffer(36160,R.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(36160,36064+ge,36161,null),t.bindFramebuffer(36160,R.__webglFramebuffer),r.framebufferTexture2D(36009,36064+ge,3553,null,0);t.bindFramebuffer(36008,R.__webglMultisampledFramebuffer),t.bindFramebuffer(36009,R.__webglFramebuffer);for(let ge=0;ge<M.length;ge++){pe.push(36064+ge),E.depthBuffer&&pe.push(xe);let de=R.__ignoreDepthValues!==void 0?R.__ignoreDepthValues:!1;if(de===!1&&(E.depthBuffer&&(ae|=256),E.stencilBuffer&&(ae|=1024)),H&&r.framebufferRenderbuffer(36008,36064,36161,R.__webglColorRenderbuffer[ge]),de===!0&&(r.invalidateFramebuffer(36008,[xe]),r.invalidateFramebuffer(36009,[xe])),H){let Ae=n.get(M[ge]).__webglTexture;r.framebufferTexture2D(36009,36064,3553,Ae,0)}r.blitFramebuffer(0,0,Z,re,0,0,Z,re,ae,9728),m&&r.invalidateFramebuffer(36008,pe)}if(t.bindFramebuffer(36008,null),t.bindFramebuffer(36009,null),H)for(let ge=0;ge<M.length;ge++){t.bindFramebuffer(36160,R.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(36160,36064+ge,36161,R.__webglColorRenderbuffer[ge]);let de=n.get(M[ge]).__webglTexture;t.bindFramebuffer(36160,R.__webglFramebuffer),r.framebufferTexture2D(36009,36064+ge,3553,de,0)}t.bindFramebuffer(36009,R.__webglMultisampledFramebuffer)}}function Oe(E){return Math.min(h,E.samples)}function qe(E){let M=n.get(E);return o&&E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function xt(E){let M=a.render.frame;g.get(E)!==M&&(g.set(E,M),E.update())}function lt(E,M){let Z=E.encoding,re=E.format,ae=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||E.format===Co||Z!==si&&(Z===Ve?o===!1?e.has("EXT_sRGB")===!0&&re===Wt?(E.format=Co,E.minFilter=it,E.generateMipmaps=!1):M=ar.sRGBToLinear(M):(re!==Wt||ae!==ni)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture encoding:",Z)),M}this.allocateTextureUnit=V,this.resetTextureUnits=Q,this.setTexture2D=te,this.setTexture2DArray=ne,this.setTexture3D=P,this.setTextureCube=q,this.rebindTextures=Re,this.setupRenderTarget=Ne,this.updateRenderTargetMipmap=ke,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=ce,this.setupFrameBufferTexture=me,this.useMultisampledRTT=qe}function Eg(r,e,t){let n=t.isWebGL2;function i(s,a=null){let o;if(s===ni)return 5121;if(s===lh)return 32819;if(s===uh)return 32820;if(s===oh)return 5120;if(s===ah)return 5122;if(s===Ll)return 5123;if(s===ch)return 5124;if(s===$n)return 5125;if(s===In)return 5126;if(s===ps)return n?5131:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(s===hh)return 6406;if(s===Wt)return 6408;if(s===dh)return 6409;if(s===fh)return 6410;if(s===ei)return 6402;if(s===Ni)return 34041;if(s===Co)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(s===ph)return 6403;if(s===mh)return 36244;if(s===gh)return 33319;if(s===xh)return 33320;if(s===yh)return 36249;if(s===Yr||s===Xr||s===jr||s===Kr)if(a===Ve)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(s===Yr)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Xr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===jr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Kr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(s===Yr)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Xr)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===jr)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Kr)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===nc||s===ic||s===sc||s===rc)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(s===nc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===ic)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===sc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===rc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===vh)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(s===oc||s===ac)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(s===oc)return a===Ve?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(s===ac)return a===Ve?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===cc||s===lc||s===uc||s===hc||s===dc||s===fc||s===pc||s===mc||s===gc||s===xc||s===yc||s===vc||s===_c||s===Ac)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(s===cc)return a===Ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===lc)return a===Ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===uc)return a===Ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===hc)return a===Ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===dc)return a===Ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===fc)return a===Ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===pc)return a===Ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===mc)return a===Ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===gc)return a===Ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===xc)return a===Ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===yc)return a===Ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===vc)return a===Ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===_c)return a===Ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Ac)return a===Ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Zr)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(s===Zr)return a===Ve?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT}else return null;if(s===_h||s===bc||s===Mc||s===wc)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(s===Zr)return o.COMPRESSED_RED_RGTC1_EXT;if(s===bc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Mc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===wc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Ci?n?34042:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):r[s]!==void 0?r[s]:null}return{convert:i}}function Rg(r,e){function t(p,f){f.color.getRGB(p.fogColor.value,Ul(r)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function n(p,f,x,_,y){f.isMeshBasicMaterial||f.isMeshLambertMaterial?i(p,f):f.isMeshToonMaterial?(i(p,f),u(p,f)):f.isMeshPhongMaterial?(i(p,f),l(p,f)):f.isMeshStandardMaterial?(i(p,f),h(p,f),f.isMeshPhysicalMaterial&&d(p,f,y)):f.isMeshMatcapMaterial?(i(p,f),m(p,f)):f.isMeshDepthMaterial?i(p,f):f.isMeshDistanceMaterial?(i(p,f),g(p,f)):f.isMeshNormalMaterial?i(p,f):f.isLineBasicMaterial?(s(p,f),f.isLineDashedMaterial&&a(p,f)):f.isPointsMaterial?o(p,f,x,_):f.isSpriteMaterial?c(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function i(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map),f.alphaMap&&(p.alphaMap.value=f.alphaMap),f.bumpMap&&(p.bumpMap.value=f.bumpMap,p.bumpScale.value=f.bumpScale,f.side===Ut&&(p.bumpScale.value*=-1)),f.displacementMap&&(p.displacementMap.value=f.displacementMap,p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap),f.normalMap&&(p.normalMap.value=f.normalMap,p.normalScale.value.copy(f.normalScale),f.side===Ut&&p.normalScale.value.negate()),f.specularMap&&(p.specularMap.value=f.specularMap),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let x=e.get(f).envMap;if(x&&(p.envMap.value=x,p.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap){p.lightMap.value=f.lightMap;let A=r.useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=f.lightMapIntensity*A}f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity);let _;f.map?_=f.map:f.specularMap?_=f.specularMap:f.displacementMap?_=f.displacementMap:f.normalMap?_=f.normalMap:f.bumpMap?_=f.bumpMap:f.roughnessMap?_=f.roughnessMap:f.metalnessMap?_=f.metalnessMap:f.alphaMap?_=f.alphaMap:f.emissiveMap?_=f.emissiveMap:f.clearcoatMap?_=f.clearcoatMap:f.clearcoatNormalMap?_=f.clearcoatNormalMap:f.clearcoatRoughnessMap?_=f.clearcoatRoughnessMap:f.iridescenceMap?_=f.iridescenceMap:f.iridescenceThicknessMap?_=f.iridescenceThicknessMap:f.specularIntensityMap?_=f.specularIntensityMap:f.specularColorMap?_=f.specularColorMap:f.transmissionMap?_=f.transmissionMap:f.thicknessMap?_=f.thicknessMap:f.sheenColorMap?_=f.sheenColorMap:f.sheenRoughnessMap&&(_=f.sheenRoughnessMap),_!==void 0&&(_.isWebGLRenderTarget&&(_=_.texture),_.matrixAutoUpdate===!0&&_.updateMatrix(),p.uvTransform.value.copy(_.matrix));let y;f.aoMap?y=f.aoMap:f.lightMap&&(y=f.lightMap),y!==void 0&&(y.isWebGLRenderTarget&&(y=y.texture),y.matrixAutoUpdate===!0&&y.updateMatrix(),p.uv2Transform.value.copy(y.matrix))}function s(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity}function a(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function o(p,f,x,_){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*x,p.scale.value=_*.5,f.map&&(p.map.value=f.map),f.alphaMap&&(p.alphaMap.value=f.alphaMap),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let y;f.map?y=f.map:f.alphaMap&&(y=f.alphaMap),y!==void 0&&(y.matrixAutoUpdate===!0&&y.updateMatrix(),p.uvTransform.value.copy(y.matrix))}function c(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map),f.alphaMap&&(p.alphaMap.value=f.alphaMap),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let x;f.map?x=f.map:f.alphaMap&&(x=f.alphaMap),x!==void 0&&(x.matrixAutoUpdate===!0&&x.updateMatrix(),p.uvTransform.value.copy(x.matrix))}function l(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function u(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function h(p,f){p.roughness.value=f.roughness,p.metalness.value=f.metalness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap),f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap),e.get(f).envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function d(p,f,x){p.ior.value=f.ior,f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap)),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap),f.clearcoatNormalMap&&(p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),p.clearcoatNormalMap.value=f.clearcoatNormalMap,f.side===Ut&&p.clearcoatNormalScale.value.negate())),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap)),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap)}function m(p,f){f.matcap&&(p.matcap.value=f.matcap)}function g(p,f){p.referencePosition.value.copy(f.referencePosition),p.nearDistance.value=f.nearDistance,p.farDistance.value=f.farDistance}return{refreshFogUniforms:t,refreshMaterialUniforms:n}}function Cg(r,e,t,n){let i={},s={},a=[],o=t.isWebGL2?r.getParameter(35375):0;function c(_,y){let A=y.program;n.uniformBlockBinding(_,A)}function l(_,y){let A=i[_.id];A===void 0&&(g(_),A=u(_),i[_.id]=A,_.addEventListener("dispose",f));let b=y.program;n.updateUBOMapping(_,b);let C=e.render.frame;s[_.id]!==C&&(d(_),s[_.id]=C)}function u(_){let y=h();_.__bindingPointIndex=y;let A=r.createBuffer(),b=_.__size,C=_.usage;return r.bindBuffer(35345,A),r.bufferData(35345,b,C),r.bindBuffer(35345,null),r.bindBufferBase(35345,y,A),A}function h(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let y=i[_.id],A=_.uniforms,b=_.__cache;r.bindBuffer(35345,y);for(let C=0,I=A.length;C<I;C++){let v=A[C];if(m(v,C,b)===!0){let T=v.__offset,U=Array.isArray(v.value)?v.value:[v.value],j=0;for(let ee=0;ee<U.length;ee++){let z=U[ee],O=p(z);typeof z=="number"?(v.__data[0]=z,r.bufferSubData(35345,T+j,v.__data)):z.isMatrix3?(v.__data[0]=z.elements[0],v.__data[1]=z.elements[1],v.__data[2]=z.elements[2],v.__data[3]=z.elements[0],v.__data[4]=z.elements[3],v.__data[5]=z.elements[4],v.__data[6]=z.elements[5],v.__data[7]=z.elements[0],v.__data[8]=z.elements[6],v.__data[9]=z.elements[7],v.__data[10]=z.elements[8],v.__data[11]=z.elements[0]):(z.toArray(v.__data,j),j+=O.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(35345,T,v.__data)}}r.bindBuffer(35345,null)}function m(_,y,A){let b=_.value;if(A[y]===void 0){if(typeof b=="number")A[y]=b;else{let C=Array.isArray(b)?b:[b],I=[];for(let v=0;v<C.length;v++)I.push(C[v].clone());A[y]=I}return!0}else if(typeof b=="number"){if(A[y]!==b)return A[y]=b,!0}else{let C=Array.isArray(A[y])?A[y]:[A[y]],I=Array.isArray(b)?b:[b];for(let v=0;v<C.length;v++){let T=C[v];if(T.equals(I[v])===!1)return T.copy(I[v]),!0}}return!1}function g(_){let y=_.uniforms,A=0,b=16,C=0;for(let I=0,v=y.length;I<v;I++){let T=y[I],U={boundary:0,storage:0},j=Array.isArray(T.value)?T.value:[T.value];for(let ee=0,z=j.length;ee<z;ee++){let O=j[ee],L=p(O);U.boundary+=L.boundary,U.storage+=L.storage}if(T.__data=new Float32Array(U.storage/Float32Array.BYTES_PER_ELEMENT),T.__offset=A,I>0){C=A%b;let ee=b-C;C!==0&&ee-U.boundary<0&&(A+=b-C,T.__offset=A)}A+=U.storage}return C=A%b,C>0&&(A+=b-C),_.__size=A,_.__cache={},this}function p(_){let y={boundary:0,storage:0};return typeof _=="number"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function f(_){let y=_.target;y.removeEventListener("dispose",f);let A=a.indexOf(y.__bindingPointIndex);a.splice(A,1),r.deleteBuffer(i[y.id]),delete i[y.id],delete s[y.id]}function x(){for(let _ in i)r.deleteBuffer(i[_]);a=[],i={},s={}}return{bind:c,update:l,dispose:x}}function Lg(){let r=xs("canvas");return r.style.display="block",r}function En(r={}){this.isWebGLRenderer=!0;let e=r.canvas!==void 0?r.canvas:Lg(),t=r.context!==void 0?r.context:null,n=r.depth!==void 0?r.depth:!0,i=r.stencil!==void 0?r.stencil:!0,s=r.antialias!==void 0?r.antialias:!1,a=r.premultipliedAlpha!==void 0?r.premultipliedAlpha:!0,o=r.preserveDrawingBuffer!==void 0?r.preserveDrawingBuffer:!1,c=r.powerPreference!==void 0?r.powerPreference:"default",l=r.failIfMajorPerformanceCaveat!==void 0?r.failIfMajorPerformanceCaveat:!1,u;t!==null?u=t.getContextAttributes().alpha:u=r.alpha!==void 0?r.alpha:!1;let h=null,d=null,m=[],g=[];this.domElement=e,this.debug={checkShaderErrors:!0},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.outputEncoding=si,this.useLegacyLights=!0,this.toneMapping=Sn,this.toneMappingExposure=1;let p=this,f=!1,x=0,_=0,y=null,A=-1,b=null,C=new Qe,I=new Qe,v=null,T=e.width,U=e.height,j=1,ee=null,z=null,O=new Qe(0,0,T,U),L=new Qe(0,0,T,U),k=!1,Q=new vs,V=!1,X=!1,te=null,ne=new De,P=new D,q={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function se(){return y===null?j:1}let B=t;function ue(S,Y){for(let $=0;$<S.length;$++){let G=S[$],W=e.getContext(G,Y);if(W!==null)return W}return null}try{let S={alpha:!0,depth:n,stencil:i,antialias:s,premultipliedAlpha:a,preserveDrawingBuffer:o,powerPreference:c,failIfMajorPerformanceCaveat:l};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r150"),e.addEventListener("webglcontextlost",Ae,!1),e.addEventListener("webglcontextrestored",be,!1),e.addEventListener("webglcontextcreationerror",_e,!1),B===null){let Y=["webgl2","webgl","experimental-webgl"];if(p.isWebGL1Renderer===!0&&Y.shift(),B=ue(Y,S),B===null)throw ue(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}B.getShaderPrecisionFormat===void 0&&(B.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let le,he,oe,me,Me,J,ce,Re,Ne,ke,Te,Oe,qe,xt,lt,E,M,Z,re,ae,pe,xe,R,H;function ge(){le=new Qp(B),he=new qp(B,le,r),le.init(he),xe=new Eg(B,le,he),oe=new wg(B,le,he),me=new em,Me=new dg,J=new Sg(B,le,oe,Me,he,xe,me),ce=new Xp(p),Re=new Zp(p),Ne=new cd(B,he),R=new Gp(B,le,Ne,he),ke=new Jp(B,Ne,me,R),Te=new sm(B,ke,Ne,me),re=new im(B,he,J),E=new Yp(Me),Oe=new hg(p,ce,Re,le,he,R,E),qe=new Rg(p,Me),xt=new pg,lt=new _g(le,he),Z=new Hp(p,ce,Re,oe,Te,u,a),M=new Mg(p,Te,he),H=new Cg(B,me,he,oe),ae=new Wp(B,le,me,he),pe=new $p(B,le,me,he),me.programs=Oe.programs,p.capabilities=he,p.extensions=le,p.properties=Me,p.renderLists=xt,p.shadowMap=M,p.state=oe,p.info=me}ge();let de=new Wo(p,B);this.xr=de,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let S=le.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=le.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(S){S!==void 0&&(j=S,this.setSize(T,U,!1))},this.getSize=function(S){return S.set(T,U)},this.setSize=function(S,Y,$=!0){if(de.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}T=S,U=Y,e.width=Math.floor(S*j),e.height=Math.floor(Y*j),$===!0&&(e.style.width=S+"px",e.style.height=Y+"px"),this.setViewport(0,0,S,Y)},this.getDrawingBufferSize=function(S){return S.set(T*j,U*j).floor()},this.setDrawingBufferSize=function(S,Y,$){T=S,U=Y,j=$,e.width=Math.floor(S*$),e.height=Math.floor(Y*$),this.setViewport(0,0,S,Y)},this.getCurrentViewport=function(S){return S.copy(C)},this.getViewport=function(S){return S.copy(O)},this.setViewport=function(S,Y,$,G){S.isVector4?O.set(S.x,S.y,S.z,S.w):O.set(S,Y,$,G),oe.viewport(C.copy(O).multiplyScalar(j).floor())},this.getScissor=function(S){return S.copy(L)},this.setScissor=function(S,Y,$,G){S.isVector4?L.set(S.x,S.y,S.z,S.w):L.set(S,Y,$,G),oe.scissor(I.copy(L).multiplyScalar(j).floor())},this.getScissorTest=function(){return k},this.setScissorTest=function(S){oe.setScissorTest(k=S)},this.setOpaqueSort=function(S){ee=S},this.setTransparentSort=function(S){z=S},this.getClearColor=function(S){return S.copy(Z.getClearColor())},this.setClearColor=function(){Z.setClearColor.apply(Z,arguments)},this.getClearAlpha=function(){return Z.getClearAlpha()},this.setClearAlpha=function(){Z.setClearAlpha.apply(Z,arguments)},this.clear=function(S=!0,Y=!0,$=!0){let G=0;S&&(G|=16384),Y&&(G|=256),$&&(G|=1024),B.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Ae,!1),e.removeEventListener("webglcontextrestored",be,!1),e.removeEventListener("webglcontextcreationerror",_e,!1),xt.dispose(),lt.dispose(),Me.dispose(),ce.dispose(),Re.dispose(),Te.dispose(),R.dispose(),H.dispose(),Oe.dispose(),de.dispose(),de.removeEventListener("sessionstart",N),de.removeEventListener("sessionend",K),te&&(te.dispose(),te=null),ie.stop()};function Ae(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),f=!0}function be(){console.log("THREE.WebGLRenderer: Context Restored."),f=!1;let S=me.autoReset,Y=M.enabled,$=M.autoUpdate,G=M.needsUpdate,W=M.type;ge(),me.autoReset=S,M.enabled=Y,M.autoUpdate=$,M.needsUpdate=G,M.type=W}function _e(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Be(S){let Y=S.target;Y.removeEventListener("dispose",Be),He(Y)}function He(S){Ge(S),Me.remove(S)}function Ge(S){let Y=Me.get(S).programs;Y!==void 0&&(Y.forEach(function($){Oe.releaseProgram($)}),S.isShaderMaterial&&Oe.releaseShaderCache(S))}this.renderBufferDirect=function(S,Y,$,G,W,ye){Y===null&&(Y=q);let Ce=W.isMesh&&W.matrixWorld.determinant()<0,Fe=gn(S,Y,$,G,W);oe.setMaterial(G,Ce);let Ie=$.index,We=1;G.wireframe===!0&&(Ie=ke.getWireframeAttribute($),We=2);let ze=$.drawRange,Pe=$.attributes.position,Ke=ze.start*We,pt=(ze.start+ze.count)*We;ye!==null&&(Ke=Math.max(Ke,ye.start*We),pt=Math.min(pt,(ye.start+ye.count)*We)),Ie!==null?(Ke=Math.max(Ke,0),pt=Math.min(pt,Ie.count)):Pe!=null&&(Ke=Math.max(Ke,0),pt=Math.min(pt,Pe.count));let Kt=pt-Ke;if(Kt<0||Kt===1/0)return;R.setup(W,G,Fe,$,Ie);let qn,dt=ae;if(Ie!==null&&(qn=Ne.get(Ie),dt=pe,dt.setIndex(qn)),W.isMesh)G.wireframe===!0?(oe.setLineWidth(G.wireframeLinewidth*se()),dt.setMode(1)):dt.setMode(4);else if(W.isLine){let Ye=G.linewidth;Ye===void 0&&(Ye=1),oe.setLineWidth(Ye*se()),W.isLineSegments?dt.setMode(1):W.isLineLoop?dt.setMode(2):dt.setMode(3)}else W.isPoints?dt.setMode(0):W.isSprite&&dt.setMode(4);if(W.isInstancedMesh)dt.renderInstances(Ke,Kt,W.count);else if($.isInstancedBufferGeometry){let Ye=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Hr=Math.min($.instanceCount,Ye);dt.renderInstances(Ke,Kt,Hr)}else dt.render(Ke,Kt)},this.compile=function(S,Y){function $(G,W,ye){G.transparent===!0&&G.side===Tt&&G.forceSinglePass===!1?(G.side=Ut,G.needsUpdate=!0,at(G,W,ye),G.side=ln,G.needsUpdate=!0,at(G,W,ye),G.side=Tt):at(G,W,ye)}d=lt.get(S),d.init(),g.push(d),S.traverseVisible(function(G){G.isLight&&G.layers.test(Y.layers)&&(d.pushLight(G),G.castShadow&&d.pushShadow(G))}),d.setupLights(p.useLegacyLights),S.traverse(function(G){let W=G.material;if(W)if(Array.isArray(W))for(let ye=0;ye<W.length;ye++){let Ce=W[ye];$(Ce,S,G)}else $(W,S,G)}),g.pop(),d=null};let F=null;function w(S){F&&F(S)}function N(){ie.stop()}function K(){ie.start()}let ie=new Bl;ie.setAnimationLoop(w),typeof self<"u"&&ie.setContext(self),this.setAnimationLoop=function(S){F=S,de.setAnimationLoop(S),S===null?ie.stop():ie.start()},de.addEventListener("sessionstart",N),de.addEventListener("sessionend",K),this.render=function(S,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(f===!0)return;S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(de.cameraAutoUpdate===!0&&de.updateCamera(Y),Y=de.getCamera()),S.isScene===!0&&S.onBeforeRender(p,S,Y,y),d=lt.get(S,g.length),d.init(),g.push(d),ne.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Q.setFromProjectionMatrix(ne),X=this.localClippingEnabled,V=E.init(this.clippingPlanes,X),h=xt.get(S,m.length),h.init(),m.push(h),ve(S,Y,0,p.sortObjects),h.finish(),p.sortObjects===!0&&h.sort(ee,z),V===!0&&E.beginShadows();let $=d.state.shadowsArray;if(M.render($,S,Y),V===!0&&E.endShadows(),this.info.autoReset===!0&&this.info.reset(),Z.render(h,S),d.setupLights(p.useLegacyLights),Y.isArrayCamera){let G=Y.cameras;for(let W=0,ye=G.length;W<ye;W++){let Ce=G[W];Ee(h,S,Ce,Ce.viewport)}}else Ee(h,S,Y);y!==null&&(J.updateMultisampleRenderTarget(y),J.updateRenderTargetMipmap(y)),S.isScene===!0&&S.onAfterRender(p,S,Y),R.resetDefaultState(),A=-1,b=null,g.pop(),g.length>0?d=g[g.length-1]:d=null,m.pop(),m.length>0?h=m[m.length-1]:h=null};function ve(S,Y,$,G){if(S.visible===!1)return;if(S.layers.test(Y.layers)){if(S.isGroup)$=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(Y);else if(S.isLight)d.pushLight(S),S.castShadow&&d.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||Q.intersectsSprite(S)){G&&P.setFromMatrixPosition(S.matrixWorld).applyMatrix4(ne);let Ce=Te.update(S),Fe=S.material;Fe.visible&&h.push(S,Ce,Fe,$,P.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(S.isSkinnedMesh&&S.skeleton.frame!==me.render.frame&&(S.skeleton.update(),S.skeleton.frame=me.render.frame),!S.frustumCulled||Q.intersectsObject(S))){G&&P.setFromMatrixPosition(S.matrixWorld).applyMatrix4(ne);let Ce=Te.update(S),Fe=S.material;if(Array.isArray(Fe)){let Ie=Ce.groups;for(let We=0,ze=Ie.length;We<ze;We++){let Pe=Ie[We],Ke=Fe[Pe.materialIndex];Ke&&Ke.visible&&h.push(S,Ce,Ke,$,P.z,Pe)}}else Fe.visible&&h.push(S,Ce,Fe,$,P.z,null)}}let ye=S.children;for(let Ce=0,Fe=ye.length;Ce<Fe;Ce++)ve(ye[Ce],Y,$,G)}function Ee(S,Y,$,G){let W=S.opaque,ye=S.transmissive,Ce=S.transparent;d.setupLightsView($),V===!0&&E.setGlobalState(p.clippingPlanes,$),ye.length>0&&Le(W,Y,$),G&&oe.viewport(C.copy(G)),W.length>0&&$e(W,Y,$),ye.length>0&&$e(ye,Y,$),Ce.length>0&&$e(Ce,Y,$),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function Le(S,Y,$){let G=he.isWebGL2;te===null&&(te=new Bt(1024,1024,{generateMipmaps:!0,type:le.has("EXT_color_buffer_half_float")?ps:ni,minFilter:un,samples:G&&s===!0?4:0}));let W=p.getRenderTarget();p.setRenderTarget(te),p.clear();let ye=p.toneMapping;p.toneMapping=Sn,$e(S,Y,$),p.toneMapping=ye,J.updateMultisampleRenderTarget(te),J.updateRenderTargetMipmap(te),p.setRenderTarget(W)}function $e(S,Y,$){let G=Y.isScene===!0?Y.overrideMaterial:null;for(let W=0,ye=S.length;W<ye;W++){let Ce=S[W],Fe=Ce.object,Ie=Ce.geometry,We=G===null?Ce.material:G,ze=Ce.group;Fe.layers.test($.layers)&&je(Fe,Y,$,Ie,We,ze)}}function je(S,Y,$,G,W,ye){S.onBeforeRender(p,Y,$,G,W,ye),S.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),W.onBeforeRender(p,Y,$,G,S,ye),W.transparent===!0&&W.side===Tt&&W.forceSinglePass===!1?(W.side=Ut,W.needsUpdate=!0,p.renderBufferDirect($,Y,G,W,S,ye),W.side=ln,W.needsUpdate=!0,p.renderBufferDirect($,Y,G,W,S,ye),W.side=Tt):p.renderBufferDirect($,Y,G,W,S,ye),S.onAfterRender(p,Y,$,G,W,ye)}function at(S,Y,$){Y.isScene!==!0&&(Y=q);let G=Me.get(S),W=d.state.lights,ye=d.state.shadowsArray,Ce=W.state.version,Fe=Oe.getParameters(S,W.state,ye,Y,$),Ie=Oe.getProgramCacheKey(Fe),We=G.programs;G.environment=S.isMeshStandardMaterial?Y.environment:null,G.fog=Y.fog,G.envMap=(S.isMeshStandardMaterial?Re:ce).get(S.envMap||G.environment),We===void 0&&(S.addEventListener("dispose",Be),We=new Map,G.programs=We);let ze=We.get(Ie);if(ze!==void 0){if(G.currentProgram===ze&&G.lightsStateVersion===Ce)return ht(S,Fe),ze}else Fe.uniforms=Oe.getUniforms(S),S.onBuild($,Fe,p),S.onBeforeCompile(Fe,p),ze=Oe.acquireProgram(Fe,Ie),We.set(Ie,ze),G.uniforms=Fe.uniforms;let Pe=G.uniforms;(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Pe.clippingPlanes=E.uniform),ht(S,Fe),G.needsLights=Ns(S),G.lightsStateVersion=Ce,G.needsLights&&(Pe.ambientLightColor.value=W.state.ambient,Pe.lightProbe.value=W.state.probe,Pe.directionalLights.value=W.state.directional,Pe.directionalLightShadows.value=W.state.directionalShadow,Pe.spotLights.value=W.state.spot,Pe.spotLightShadows.value=W.state.spotShadow,Pe.rectAreaLights.value=W.state.rectArea,Pe.ltc_1.value=W.state.rectAreaLTC1,Pe.ltc_2.value=W.state.rectAreaLTC2,Pe.pointLights.value=W.state.point,Pe.pointLightShadows.value=W.state.pointShadow,Pe.hemisphereLights.value=W.state.hemi,Pe.directionalShadowMap.value=W.state.directionalShadowMap,Pe.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Pe.spotShadowMap.value=W.state.spotShadowMap,Pe.spotLightMatrix.value=W.state.spotLightMatrix,Pe.spotLightMap.value=W.state.spotLightMap,Pe.pointShadowMap.value=W.state.pointShadowMap,Pe.pointShadowMatrix.value=W.state.pointShadowMatrix);let Ke=ze.getUniforms(),pt=Pi.seqWithValue(Ke.seq,Pe);return G.currentProgram=ze,G.uniformsList=pt,ze}function ht(S,Y){let $=Me.get(S);$.outputEncoding=Y.outputEncoding,$.instancing=Y.instancing,$.skinning=Y.skinning,$.morphTargets=Y.morphTargets,$.morphNormals=Y.morphNormals,$.morphColors=Y.morphColors,$.morphTargetsCount=Y.morphTargetsCount,$.numClippingPlanes=Y.numClippingPlanes,$.numIntersection=Y.numClipIntersection,$.vertexAlphas=Y.vertexAlphas,$.vertexTangents=Y.vertexTangents,$.toneMapping=Y.toneMapping}function gn(S,Y,$,G,W){Y.isScene!==!0&&(Y=q),J.resetTextureUnits();let ye=Y.fog,Ce=G.isMeshStandardMaterial?Y.environment:null,Fe=y===null?p.outputEncoding:y.isXRRenderTarget===!0?y.texture.encoding:si,Ie=(G.isMeshStandardMaterial?Re:ce).get(G.envMap||Ce),We=G.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,ze=!!G.normalMap&&!!$.attributes.tangent,Pe=!!$.morphAttributes.position,Ke=!!$.morphAttributes.normal,pt=!!$.morphAttributes.color,Kt=G.toneMapped?p.toneMapping:Sn,qn=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,dt=qn!==void 0?qn.length:0,Ye=Me.get(G),Hr=d.state.lights;if(V===!0&&(X===!0||S!==b)){let kt=S===b&&G.id===A;E.setState(G,S,kt)}let yt=!1;G.version===Ye.__version?(Ye.needsLights&&Ye.lightsStateVersion!==Hr.state.version||Ye.outputEncoding!==Fe||W.isInstancedMesh&&Ye.instancing===!1||!W.isInstancedMesh&&Ye.instancing===!0||W.isSkinnedMesh&&Ye.skinning===!1||!W.isSkinnedMesh&&Ye.skinning===!0||Ye.envMap!==Ie||G.fog===!0&&Ye.fog!==ye||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==E.numPlanes||Ye.numIntersection!==E.numIntersection)||Ye.vertexAlphas!==We||Ye.vertexTangents!==ze||Ye.morphTargets!==Pe||Ye.morphNormals!==Ke||Ye.morphColors!==pt||Ye.toneMapping!==Kt||he.isWebGL2===!0&&Ye.morphTargetsCount!==dt)&&(yt=!0):(yt=!0,Ye.__version=G.version);let Yn=Ye.currentProgram;yt===!0&&(Yn=at(G,Y,W));let ja=!1,Zi=!1,Gr=!1,Dt=Yn.getUniforms(),Xn=Ye.uniforms;if(oe.useProgram(Yn.program)&&(ja=!0,Zi=!0,Gr=!0),G.id!==A&&(A=G.id,Zi=!0),ja||b!==S){if(Dt.setValue(B,"projectionMatrix",S.projectionMatrix),he.logarithmicDepthBuffer&&Dt.setValue(B,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),b!==S&&(b=S,Zi=!0,Gr=!0),G.isShaderMaterial||G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshStandardMaterial||G.envMap){let kt=Dt.map.cameraPosition;kt!==void 0&&kt.setValue(B,P.setFromMatrixPosition(S.matrixWorld))}(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Dt.setValue(B,"isOrthographic",S.isOrthographicCamera===!0),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial||G.isShadowMaterial||W.isSkinnedMesh)&&Dt.setValue(B,"viewMatrix",S.matrixWorldInverse)}if(W.isSkinnedMesh){Dt.setOptional(B,W,"bindMatrix"),Dt.setOptional(B,W,"bindMatrixInverse");let kt=W.skeleton;kt&&(he.floatVertexTextures?(kt.boneTexture===null&&kt.computeBoneTexture(),Dt.setValue(B,"boneTexture",kt.boneTexture,J),Dt.setValue(B,"boneTextureSize",kt.boneTextureSize)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}let Wr=$.morphAttributes;if((Wr.position!==void 0||Wr.normal!==void 0||Wr.color!==void 0&&he.isWebGL2===!0)&&re.update(W,$,Yn),(Zi||Ye.receiveShadow!==W.receiveShadow)&&(Ye.receiveShadow=W.receiveShadow,Dt.setValue(B,"receiveShadow",W.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(Xn.envMap.value=Ie,Xn.flipEnvMap.value=Ie.isCubeTexture&&Ie.isRenderTargetTexture===!1?-1:1),Zi&&(Dt.setValue(B,"toneMappingExposure",p.toneMappingExposure),Ye.needsLights&&Wn(Xn,Gr),ye&&G.fog===!0&&qe.refreshFogUniforms(Xn,ye),qe.refreshMaterialUniforms(Xn,G,j,U,te),Pi.upload(B,Ye.uniformsList,Xn,J)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Pi.upload(B,Ye.uniformsList,Xn,J),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Dt.setValue(B,"center",W.center),Dt.setValue(B,"modelViewMatrix",W.modelViewMatrix),Dt.setValue(B,"normalMatrix",W.normalMatrix),Dt.setValue(B,"modelMatrix",W.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let kt=G.uniformsGroups;for(let qr=0,Pu=kt.length;qr<Pu;qr++)if(he.isWebGL2){let Ka=kt[qr];H.update(Ka,Yn),H.bind(Ka,Yn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Yn}function Wn(S,Y){S.ambientLightColor.needsUpdate=Y,S.lightProbe.needsUpdate=Y,S.directionalLights.needsUpdate=Y,S.directionalLightShadows.needsUpdate=Y,S.pointLights.needsUpdate=Y,S.pointLightShadows.needsUpdate=Y,S.spotLights.needsUpdate=Y,S.spotLightShadows.needsUpdate=Y,S.rectAreaLights.needsUpdate=Y,S.hemisphereLights.needsUpdate=Y}function Ns(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return x},this.getActiveMipmapLevel=function(){return _},this.getRenderTarget=function(){return y},this.setRenderTargetTextures=function(S,Y,$){Me.get(S.texture).__webglTexture=Y,Me.get(S.depthTexture).__webglTexture=$;let G=Me.get(S);G.__hasExternalTextures=!0,G.__hasExternalTextures&&(G.__autoAllocateDepthBuffer=$===void 0,G.__autoAllocateDepthBuffer||le.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(S,Y){let $=Me.get(S);$.__webglFramebuffer=Y,$.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(S,Y=0,$=0){y=S,x=Y,_=$;let G=!0,W=null,ye=!1,Ce=!1;if(S){let Ie=Me.get(S);Ie.__useDefaultFramebuffer!==void 0?(oe.bindFramebuffer(36160,null),G=!1):Ie.__webglFramebuffer===void 0?J.setupRenderTarget(S):Ie.__hasExternalTextures&&J.rebindTextures(S,Me.get(S.texture).__webglTexture,Me.get(S.depthTexture).__webglTexture);let We=S.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(Ce=!0);let ze=Me.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(W=ze[Y],ye=!0):he.isWebGL2&&S.samples>0&&J.useMultisampledRTT(S)===!1?W=Me.get(S).__webglMultisampledFramebuffer:W=ze,C.copy(S.viewport),I.copy(S.scissor),v=S.scissorTest}else C.copy(O).multiplyScalar(j).floor(),I.copy(L).multiplyScalar(j).floor(),v=k;if(oe.bindFramebuffer(36160,W)&&he.drawBuffers&&G&&oe.drawBuffers(S,W),oe.viewport(C),oe.scissor(I),oe.setScissorTest(v),ye){let Ie=Me.get(S.texture);B.framebufferTexture2D(36160,36064,34069+Y,Ie.__webglTexture,$)}else if(Ce){let Ie=Me.get(S.texture),We=Y||0;B.framebufferTextureLayer(36160,36064,Ie.__webglTexture,$||0,We)}A=-1},this.readRenderTargetPixels=function(S,Y,$,G,W,ye,Ce){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=Me.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ce!==void 0&&(Fe=Fe[Ce]),Fe){oe.bindFramebuffer(36160,Fe);try{let Ie=S.texture,We=Ie.format,ze=Ie.type;if(We!==Wt&&xe.convert(We)!==B.getParameter(35739)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Pe=ze===ps&&(le.has("EXT_color_buffer_half_float")||he.isWebGL2&&le.has("EXT_color_buffer_float"));if(ze!==ni&&xe.convert(ze)!==B.getParameter(35738)&&!(ze===In&&(he.isWebGL2||le.has("OES_texture_float")||le.has("WEBGL_color_buffer_float")))&&!Pe){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=S.width-G&&$>=0&&$<=S.height-W&&B.readPixels(Y,$,G,W,xe.convert(We),xe.convert(ze),ye)}finally{let Ie=y!==null?Me.get(y).__webglFramebuffer:null;oe.bindFramebuffer(36160,Ie)}}},this.copyFramebufferToTexture=function(S,Y,$=0){let G=Math.pow(2,-$),W=Math.floor(Y.image.width*G),ye=Math.floor(Y.image.height*G);J.setTexture2D(Y,0),B.copyTexSubImage2D(3553,$,0,0,S.x,S.y,W,ye),oe.unbindTexture()},this.copyTextureToTexture=function(S,Y,$,G=0){let W=Y.image.width,ye=Y.image.height,Ce=xe.convert($.format),Fe=xe.convert($.type);J.setTexture2D($,0),B.pixelStorei(37440,$.flipY),B.pixelStorei(37441,$.premultiplyAlpha),B.pixelStorei(3317,$.unpackAlignment),Y.isDataTexture?B.texSubImage2D(3553,G,S.x,S.y,W,ye,Ce,Fe,Y.image.data):Y.isCompressedTexture?B.compressedTexSubImage2D(3553,G,S.x,S.y,Y.mipmaps[0].width,Y.mipmaps[0].height,Ce,Y.mipmaps[0].data):B.texSubImage2D(3553,G,S.x,S.y,Ce,Fe,Y.image),G===0&&$.generateMipmaps&&B.generateMipmap(3553),oe.unbindTexture()},this.copyTextureToTexture3D=function(S,Y,$,G,W=0){if(p.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let ye=S.max.x-S.min.x+1,Ce=S.max.y-S.min.y+1,Fe=S.max.z-S.min.z+1,Ie=xe.convert(G.format),We=xe.convert(G.type),ze;if(G.isData3DTexture)J.setTexture3D(G,0),ze=32879;else if(G.isDataArrayTexture)J.setTexture2DArray(G,0),ze=35866;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}B.pixelStorei(37440,G.flipY),B.pixelStorei(37441,G.premultiplyAlpha),B.pixelStorei(3317,G.unpackAlignment);let Pe=B.getParameter(3314),Ke=B.getParameter(32878),pt=B.getParameter(3316),Kt=B.getParameter(3315),qn=B.getParameter(32877),dt=$.isCompressedTexture?$.mipmaps[0]:$.image;B.pixelStorei(3314,dt.width),B.pixelStorei(32878,dt.height),B.pixelStorei(3316,S.min.x),B.pixelStorei(3315,S.min.y),B.pixelStorei(32877,S.min.z),$.isDataTexture||$.isData3DTexture?B.texSubImage3D(ze,W,Y.x,Y.y,Y.z,ye,Ce,Fe,Ie,We,dt.data):$.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),B.compressedTexSubImage3D(ze,W,Y.x,Y.y,Y.z,ye,Ce,Fe,Ie,dt.data)):B.texSubImage3D(ze,W,Y.x,Y.y,Y.z,ye,Ce,Fe,Ie,We,dt),B.pixelStorei(3314,Pe),B.pixelStorei(32878,Ke),B.pixelStorei(3316,pt),B.pixelStorei(3315,Kt),B.pixelStorei(32877,qn),W===0&&G.generateMipmaps&&B.generateMipmap(ze),oe.unbindTexture()},this.initTexture=function(S){S.isCubeTexture?J.setTextureCube(S,0):S.isData3DTexture?J.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?J.setTexture2DArray(S,0):J.setTexture2D(S,0),oe.unbindTexture()},this.resetState=function(){x=0,_=0,y=null,oe.reset(),R.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}function Al(r,e,t,n,i,s,a){let o=Yo.distanceSqToPoint(r);if(o<t){let c=new D;Yo.closestPointToPoint(r,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,object:a})}}function Pn(r,e,t){return Gl(r)?new r.constructor(r.subarray(e,t!==void 0?t:r.length)):r.slice(e,t)}function sr(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Gl(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Ng(r){function e(i,s){return r[i]-r[s]}let t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function bl(r,e,t){let n=r.length,i=new r.constructor(n);for(let s=0,a=0;a!==n;++s){let o=t[s]*e;for(let c=0;c!==e;++c)i[a++]=r[o+c]}return i}function Wl(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push.apply(t,a)),s=r[i++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=r[i++];while(s!==void 0)}function Fg(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Bn;case"vector":case"vector2":case"vector3":case"vector4":return zn;case"color":return Sr;case"quaternion":return mn;case"bool":case"boolean":return Un;case"string":return kn}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function Og(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Fg(r.type);if(r.times===void 0){let t=[],n=[];Wl(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}var li,ui,Du,Qa,Nu,El,sa,os,ln,Ut,Tt,Nn,Ri,rr,Ja,$a,Fu,Ei,Ou,Uu,ec,tc,Bu,ku,zu,Vu,Tl,Rl,Hu,Gu,Wu,qu,Yu,Xu,ju,Ku,So,Zu,Qu,Ju,$u,ra,eh,th,Sn,nh,ih,sh,oa,rh,Cl,Ii,Di,Eo,To,Cr,ti,Ht,fs,nt,or,cs,it,aa,un,ni,oh,ah,Ll,ch,$n,In,ps,lh,uh,Ci,hh,Wt,dh,fh,ei,Ni,ph,mh,gh,xh,yh,Yr,Xr,jr,Kr,nc,ic,sc,rc,vh,oc,ac,cc,lc,uc,hc,dc,fc,pc,mc,gc,xc,yc,vc,_c,Ac,Zr,_h,bc,Mc,wc,Fi,ii,Qr,Sc,Ec,Tc,Ah,Pl,Lr,Rs,si,Ve,bh,Mh,Pr,wh,an,ms,Il,Jr,Sh,Ro,Rc,Co,hn,wt,Cc,ls,gs,It,we,Ot,$r,Ct,D,eo,Lc,kh,zh,Dn,Gh,Wh,_t,fi,ar,cr,qh,ut,Qe,Bt,lr,Po,en,xn,jn,io,pi,mi,gi,Tn,Rn,Kn,Qi,Os,Us,Zn,Yh,Ji,ro,tn,yn,oo,Bs,Cn,ao,ks,co,ys,De,xi,Zt,Xh,jh,Ln,zs,zt,Pc,Ic,Oi,ur,Kh,Dc,yi,vn,Vs,$i,Zh,Qh,Nc,Fc,Oc,Jh,Uc,ot,Qt,_n,lo,An,vi,_i,Bc,uo,ho,fo,hs,$h,Lt,Ol,Jt,Hs,Se,St,At,ft,Gs,rt,hr,dr,Rt,ed,Gt,mo,Ai,Vt,es,vt,bt,kc,on,Ws,zc,ts,ns,is,go,qs,Ys,Xs,js,xo,Ks,tt,ri,id,sd,rd,Pt,oi,ct,bi,Mi,Io,fr,Do,yo,od,ad,Mn,wi,Qs,vs,dn,ld,ud,hd,dd,fd,pd,md,gd,xd,yd,vd,_d,Ad,bd,Md,wd,Sd,Ed,Td,Rd,Cd,Ld,Pd,Id,Dd,Nd,Fd,Od,Ud,Bd,kd,zd,Vd,Hd,Gd,Wd,qd,Yd,Xd,jd,Kd,Zd,Qd,Jd,$d,ef,tf,nf,sf,rf,of,af,cf,lf,uf,hf,df,ff,pf,mf,gf,xf,yf,vf,_f,Af,bf,Mf,wf,Sf,Ef,Tf,Rf,Cf,Lf,Pf,If,Df,Nf,Ff,Of,Uf,Bf,kf,zf,Vf,Hf,Gf,Wf,qf,Yf,Xf,jf,Kf,Zf,Qf,Jf,$f,ep,tp,np,ip,sp,rp,op,ap,cp,lp,up,hp,dp,fp,pp,mp,gp,xp,yp,vp,_p,Ap,bp,Mp,wp,Sp,Ep,Tp,Rp,Cp,Lp,Pp,Ip,Dp,Np,Fp,Op,Up,Bp,kp,zp,Vp,Ue,fe,cn,Js,fn,Ti,Vc,Jn,vo,Hc,_o,Qn,Si,Gc,Bi,kl,zl,Vl,Hl,Xc,jc,Kc,Zc,Qc,No,Fo,Oo,Ao,Pi,Ym,eg,ng,ug,Bo,ko,xg,zo,Vo,Ag,bg,Ho,qt,Tg,ds,Go,Wo,qo,pr,Yt,_s,Nt,As,cl,ll,ul,Pg,hl,mr,bs,ai,dl,Ig,gr,Ms,fl,pl,er,Dg,ss,xr,ws,ml,gl,xl,bo,tr,ki,yl,vl,yr,vr,Ss,_l,Yo,nr,ir,zi,_r,Ar,br,Fn,pn,Mr,wr,On,Xo,jo,Ko,Xt,Un,Sr,Bn,Zo,mn,kn,zn,Er,Vi,Qo,Ug,Vn,bn,Jo,Es,$o,Hi,Gi,Wi,Mo,Ml,wl,Ts,ea,Tr,Sl,rs,wo,ta,qi,na,nn,Yi,Rr,ua,Bg,ha,kg,zg,Vg,Hg,Gg,Wg,qg,ia,et,F0,ci,hi=Fs(()=>{li={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ui={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Du=0,Qa=1,Nu=2,El=1,sa=2,os=3,ln=0,Ut=1,Tt=2,Nn=0,Ri=1,rr=2,Ja=3,$a=4,Fu=5,Ei=100,Ou=101,Uu=102,ec=103,tc=104,Bu=200,ku=201,zu=202,Vu=203,Tl=204,Rl=205,Hu=206,Gu=207,Wu=208,qu=209,Yu=210,Xu=0,ju=1,Ku=2,So=3,Zu=4,Qu=5,Ju=6,$u=7,ra=0,eh=1,th=2,Sn=0,nh=1,ih=2,sh=3,oa=4,rh=5,Cl=300,Ii=301,Di=302,Eo=303,To=304,Cr=306,ti=1e3,Ht=1001,fs=1002,nt=1003,or=1004,cs=1005,it=1006,aa=1007,un=1008,ni=1009,oh=1010,ah=1011,Ll=1012,ch=1013,$n=1014,In=1015,ps=1016,lh=1017,uh=1018,Ci=1020,hh=1021,Wt=1023,dh=1024,fh=1025,ei=1026,Ni=1027,ph=1028,mh=1029,gh=1030,xh=1031,yh=1033,Yr=33776,Xr=33777,jr=33778,Kr=33779,nc=35840,ic=35841,sc=35842,rc=35843,vh=36196,oc=37492,ac=37496,cc=37808,lc=37809,uc=37810,hc=37811,dc=37812,fc=37813,pc=37814,mc=37815,gc=37816,xc=37817,yc=37818,vc=37819,_c=37820,Ac=37821,Zr=36492,_h=36283,bc=36284,Mc=36285,wc=36286,Fi=2300,ii=2301,Qr=2302,Sc=2400,Ec=2401,Tc=2402,Ah=2500,Pl=0,Lr=1,Rs=2,si=3e3,Ve=3001,bh=3200,Mh=3201,Pr=0,wh=1,an="srgb",ms="srgb-linear",Il="display-p3",Jr=7680,Sh=519,Ro=35044,Rc="300 es",Co=1035,hn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,e);e.target=null}}},wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Cc=1234567,ls=Math.PI/180,gs=180/Math.PI;It={DEG2RAD:ls,RAD2DEG:gs,generateUUID:$t,clamp:Et,euclideanModulo:ca,mapLinear:Eh,inverseLerp:Th,lerp:us,damp:Rh,pingpong:Ch,smoothstep:Lh,smootherstep:Ph,randInt:Ih,randFloat:Dh,randFloatSpread:Nh,seededRandom:Fh,degToRad:Oh,radToDeg:Uh,isPowerOfTwo:Lo,ceilPowerOfTwo:Dl,floorPowerOfTwo:Nl,setQuaternionFromProperEuler:Bh,normalize:Ze,denormalize:wn},we=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ot=class r{constructor(){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1]}set(e,t,n,i,s,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=i,u[2]=o,u[3]=t,u[4]=s,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],m=n[5],g=n[8],p=i[0],f=i[3],x=i[6],_=i[1],y=i[4],A=i[7],b=i[2],C=i[5],I=i[8];return s[0]=a*p+o*_+c*b,s[3]=a*f+o*y+c*C,s[6]=a*x+o*A+c*I,s[1]=l*p+u*_+h*b,s[4]=l*f+u*y+h*C,s[7]=l*x+u*A+h*I,s[2]=d*p+m*_+g*b,s[5]=d*f+m*y+g*C,s[8]=d*x+m*A+g*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*s*u+n*o*c+i*s*l-i*a*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=u*a-o*l,d=o*c-u*s,m=l*s-a*c,g=t*h+n*d+i*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let p=1/g;return e[0]=h*p,e[1]=(i*l-u*n)*p,e[2]=(o*n-i*a)*p,e[3]=d*p,e[4]=(u*t-i*c)*p,e[5]=(i*s-o*t)*p,e[6]=m*p,e[7]=(n*c-l*t)*p,e[8]=(a*t-n*s)*p,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-i*l,i*c,-i*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply($r.makeScale(e,t)),this}rotate(e){return this.premultiply($r.makeRotation(-e)),this}translate(e,t){return this.premultiply($r.makeTranslation(e,t)),this}makeTranslation(e,t){return this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},$r=new Ot;Ct=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let c=n[i+0],l=n[i+1],u=n[i+2],h=n[i+3],d=s[a+0],m=s[a+1],g=s[a+2],p=s[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=d,e[t+1]=m,e[t+2]=g,e[t+3]=p;return}if(h!==p||c!==d||l!==m||u!==g){let f=1-o,x=c*d+l*m+u*g+h*p,_=x>=0?1:-1,y=1-x*x;if(y>Number.EPSILON){let b=Math.sqrt(y),C=Math.atan2(b,x*_);f=Math.sin(f*C)/b,o=Math.sin(o*C)/b}let A=o*_;if(c=c*f+d*A,l=l*f+m*A,u=u*f+g*A,h=h*f+p*A,f===1-o){let b=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=b,l*=b,u*=b,h*=b}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,s,a){let o=n[i],c=n[i+1],l=n[i+2],u=n[i+3],h=s[a],d=s[a+1],m=s[a+2],g=s[a+3];return e[t]=o*g+u*h+c*m-l*d,e[t+1]=c*g+u*d+l*h-o*m,e[t+2]=l*g+u*m+o*d-c*h,e[t+3]=u*g-o*h-c*d-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t){let n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(i/2),h=o(s/2),d=c(n/2),m=c(i/2),g=c(s/2);switch(a){case"XYZ":this._x=d*u*h+l*m*g,this._y=l*m*h-d*u*g,this._z=l*u*g+d*m*h,this._w=l*u*h-d*m*g;break;case"YXZ":this._x=d*u*h+l*m*g,this._y=l*m*h-d*u*g,this._z=l*u*g-d*m*h,this._w=l*u*h+d*m*g;break;case"ZXY":this._x=d*u*h-l*m*g,this._y=l*m*h+d*u*g,this._z=l*u*g+d*m*h,this._w=l*u*h-d*m*g;break;case"ZYX":this._x=d*u*h-l*m*g,this._y=l*m*h+d*u*g,this._z=l*u*g-d*m*h,this._w=l*u*h+d*m*g;break;case"YZX":this._x=d*u*h+l*m*g,this._y=l*m*h+d*u*g,this._z=l*u*g-d*m*h,this._w=l*u*h-d*m*g;break;case"XZY":this._x=d*u*h-l*m*g,this._y=l*m*h-d*u*g,this._z=l*u*g+d*m*h,this._w=l*u*h+d*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t!==!1&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=n+o+h;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(u-c)*m,this._y=(s-l)*m,this._z=(a-i)*m}else if(n>o&&n>h){let m=2*Math.sqrt(1+n-o-h);this._w=(u-c)/m,this._x=.25*m,this._y=(i+a)/m,this._z=(s+l)/m}else if(o>h){let m=2*Math.sqrt(1+o-n-h);this._w=(s-l)/m,this._x=(i+a)/m,this._y=.25*m,this._z=(c+u)/m}else{let m=2*Math.sqrt(1+h-n-o);this._w=(a-i)/m,this._x=(s+l)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+i*l-s*c,this._y=i*u+a*c+s*o-n*l,this._z=s*u+a*l+n*c-i*o,this._w=a*u-n*o-i*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;let c=1-o*o;if(c<=Number.EPSILON){let m=1-t;return this._w=m*a+t*this._w,this._x=m*n+t*this._x,this._y=m*i+t*this._y,this._z=m*s+t*this._z,this.normalize(),this._onChangeCallback(),this}let l=Math.sqrt(c),u=Math.atan2(l,o),h=Math.sin((1-t)*u)/l,d=Math.sin(t*u)/l;return this._w=a*h+this._w*d,this._x=n*h+this._x*d,this._y=i*h+this._y*d,this._z=s*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),i=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(t*Math.cos(i),n*Math.sin(s),n*Math.cos(s),t*Math.sin(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Lc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Lc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=c*t+a*i-o*n,u=c*n+o*t-s*i,h=c*i+s*n-a*t,d=-s*t-a*n-o*i;return this.x=l*c+d*-s+u*-o-h*-a,this.y=u*c+d*-a+h*-s-l*-o,this.z=h*c+d*-o+l*-a-u*-s,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=i*c-s*o,this.y=s*a-n*c,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return eo.copy(this).projectOnVector(e),this.sub(eo)}reflect(e){return this.sub(eo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},eo=new D,Lc=new Ct;kh=new Ot().fromArray([.8224621,.0331941,.0170827,.177538,.9668058,.0723974,-1e-7,1e-7,.9105199]),zh=new Ot().fromArray([1.2249401,-.0420569,-.0196376,-.2249404,1.0420571,-.0786361,1e-7,0,1.0982735]),Dn=new D;Gh={[ms]:r=>r,[an]:r=>r.convertSRGBToLinear(),[Il]:Vh},Wh={[ms]:r=>r,[an]:r=>r.convertLinearToSRGB(),[Il]:Hh},_t={enabled:!1,get legacyMode(){return console.warn("THREE.ColorManagement: .legacyMode=false renamed to .enabled=true in r150."),!this.enabled},set legacyMode(r){console.warn("THREE.ColorManagement: .legacyMode=false renamed to .enabled=true in r150."),this.enabled=!r},get workingColorSpace(){return ms},set workingColorSpace(r){console.warn("THREE.ColorManagement: .workingColorSpace is readonly.")},convert:function(r,e,t){if(this.enabled===!1||e===t||!e||!t)return r;let n=Gh[e],i=Wh[t];if(n===void 0||i===void 0)throw new Error(`Unsupported color space conversion, "${e}" to "${t}".`);return i(n(r))},fromWorkingColorSpace:function(r,e){return this.convert(r,this.workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this.workingColorSpace)}},ar=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{fi===void 0&&(fi=xs("canvas")),fi.width=e.width,fi.height=e.height;let n=fi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=fi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=xs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=Li(s[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Li(t[n]/255)*255):t[n]=Li(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},cr=class{constructor(e=null){this.isSource=!0,this.uuid=$t(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(no(i[a].image)):s.push(no(i[a]))}else s=no(i);n.url=s}return t||(e.images[this.uuid]=n),n}};qh=0,ut=class r extends hn{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=Ht,i=Ht,s=it,a=un,o=Wt,c=ni,l=r.DEFAULT_ANISOTROPY,u=si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qh++}),this.uuid=$t(),this.name="",this.source=new cr(e),this.mipmaps=[],this.mapping=t,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new we(0,0),this.repeat=new we(1,1),this.center=new we(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.encoding=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.encoding=e.encoding,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.5,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,encoding:this.encoding,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Cl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ti:e.x=e.x-Math.floor(e.x);break;case Ht:e.x=e.x<0?0:1;break;case fs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ti:e.y=e.y-Math.floor(e.y);break;case Ht:e.y=e.y<0?0:1;break;case fs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}};ut.DEFAULT_IMAGE=null;ut.DEFAULT_MAPPING=Cl;ut.DEFAULT_ANISOTROPY=1;Qe=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],m=c[5],g=c[9],p=c[2],f=c[6],x=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-p)<.01&&Math.abs(g-f)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+p)<.1&&Math.abs(g+f)<.1&&Math.abs(l+m+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,A=(m+1)/2,b=(x+1)/2,C=(u+d)/4,I=(h+p)/4,v=(g+f)/4;return y>A&&y>b?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=C/n,s=I/n):A>b?A<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(A),n=C/i,s=v/i):b<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(b),n=I/s,i=v/s),this.set(n,i,s,t),this}let _=Math.sqrt((f-g)*(f-g)+(h-p)*(h-p)+(d-u)*(d-u));return Math.abs(_)<.001&&(_=1),this.x=(f-g)/_,this.y=(h-p)/_,this.z=(d-u)/_,this.w=Math.acos((l+m+x-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this.w=this.w<0?Math.ceil(this.w):Math.floor(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Bt=class extends hn{constructor(e=1,t=1,n={}){super(),this.isWebGLRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Qe(0,0,e,t),this.scissorTest=!1,this.viewport=new Qe(0,0,e,t);let i={width:e,height:t,depth:1};this.texture=new ut(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.encoding),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.internalFormat=n.internalFormat!==void 0?n.internalFormat:null,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:it,this.depthBuffer=n.depthBuffer!==void 0?n.depthBuffer:!0,this.stencilBuffer=n.stencilBuffer!==void 0?n.stencilBuffer:!1,this.depthTexture=n.depthTexture!==void 0?n.depthTexture:null,this.samples=n.samples!==void 0?n.samples:0}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new cr(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},lr=class extends ut{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=nt,this.minFilter=nt,this.wrapR=Ht,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Po=class extends ut{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=nt,this.minFilter=nt,this.wrapR=Ht,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},en=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){let t=1/0,n=1/0,i=1/0,s=-1/0,a=-1/0,o=-1/0;for(let c=0,l=e.length;c<l;c+=3){let u=e[c],h=e[c+1],d=e[c+2];u<t&&(t=u),h<n&&(n=h),d<i&&(i=d),u>s&&(s=u),h>a&&(a=h),d>o&&(o=d)}return this.min.set(t,n,i),this.max.set(s,a,o),this}setFromBufferAttribute(e){let t=1/0,n=1/0,i=1/0,s=-1/0,a=-1/0,o=-1/0;for(let c=0,l=e.count;c<l;c++){let u=e.getX(c),h=e.getY(c),d=e.getZ(c);u<t&&(t=u),h<n&&(n=h),d<i&&(i=d),u>s&&(s=u),h>a&&(a=h),d>o&&(o=d)}return this.min.set(t,n,i),this.max.set(s,a,o),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0)if(t&&n.attributes!=null&&n.attributes.position!==void 0){let s=n.attributes.position;for(let a=0,o=s.count;a<o;a++)jn.fromBufferAttribute(s,a).applyMatrix4(e.matrixWorld),this.expandByPoint(jn)}else n.boundingBox===null&&n.computeBoundingBox(),io.copy(n.boundingBox),io.applyMatrix4(e.matrixWorld),this.union(io);let i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,jn),jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Qi),Os.subVectors(this.max,Qi),pi.subVectors(e.a,Qi),mi.subVectors(e.b,Qi),gi.subVectors(e.c,Qi),Tn.subVectors(mi,pi),Rn.subVectors(gi,mi),Kn.subVectors(pi,gi);let t=[0,-Tn.z,Tn.y,0,-Rn.z,Rn.y,0,-Kn.z,Kn.y,Tn.z,0,-Tn.x,Rn.z,0,-Rn.x,Kn.z,0,-Kn.x,-Tn.y,Tn.x,0,-Rn.y,Rn.x,0,-Kn.y,Kn.x,0];return!so(t,pi,mi,gi,Os)||(t=[1,0,0,0,1,0,0,0,1],!so(t,pi,mi,gi,Os))?!1:(Us.crossVectors(Tn,Rn),t=[Us.x,Us.y,Us.z],so(t,pi,mi,gi,Os))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},xn=[new D,new D,new D,new D,new D,new D,new D,new D],jn=new D,io=new en,pi=new D,mi=new D,gi=new D,Tn=new D,Rn=new D,Kn=new D,Qi=new D,Os=new D,Us=new D,Zn=new D;Yh=new en,Ji=new D,ro=new D,tn=class{constructor(e=new D,t=-1){this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Yh.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ji.subVectors(e,this.center);let t=Ji.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Ji,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ro.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ji.copy(e.center).add(ro)),this.expandByPoint(Ji.copy(e.center).sub(ro))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},yn=new D,oo=new D,Bs=new D,Cn=new D,ao=new D,ks=new D,co=new D,ys=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,yn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=yn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(yn.copy(this.origin).addScaledVector(this.direction,t),yn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){oo.copy(e).add(t).multiplyScalar(.5),Bs.copy(t).sub(e).normalize(),Cn.copy(this.origin).sub(oo);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Bs),o=Cn.dot(this.direction),c=-Cn.dot(Bs),l=Cn.lengthSq(),u=Math.abs(1-a*a),h,d,m,g;if(u>0)if(h=a*c-o,d=a*o-c,g=s*u,h>=0)if(d>=-g)if(d<=g){let p=1/u;h*=p,d*=p,m=h*(h+a*d+2*o)+d*(a*h+d+2*c)+l}else d=s,h=Math.max(0,-(a*d+o)),m=-h*h+d*(d+2*c)+l;else d=-s,h=Math.max(0,-(a*d+o)),m=-h*h+d*(d+2*c)+l;else d<=-g?(h=Math.max(0,-(-a*s+o)),d=h>0?-s:Math.min(Math.max(-s,-c),s),m=-h*h+d*(d+2*c)+l):d<=g?(h=0,d=Math.min(Math.max(-s,-c),s),m=d*(d+2*c)+l):(h=Math.max(0,-(a*s+o)),d=h>0?s:Math.min(Math.max(-s,-c),s),m=-h*h+d*(d+2*c)+l);else d=a>0?-s:s,h=Math.max(0,-(a*d+o)),m=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(oo).addScaledVector(Bs,d),m}intersectSphere(e,t){yn.subVectors(e.center,this.origin);let n=yn.dot(this.direction),i=yn.dot(yn)-n*n,s=e.radius*e.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),u>=0?(s=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),h>=0?(o=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,yn)!==null}intersectTriangle(e,t,n,i,s){ao.subVectors(t,e),ks.subVectors(n,e),co.crossVectors(ao,ks);let a=this.direction.dot(co),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Cn.subVectors(this.origin,e);let c=o*this.direction.dot(ks.crossVectors(Cn,ks));if(c<0)return null;let l=o*this.direction.dot(ao.cross(Cn));if(l<0||c+l>a)return null;let u=-o*Cn.dot(co);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},De=class r{constructor(){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]}set(e,t,n,i,s,a,o,c,l,u,h,d,m,g,p,f){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=i,x[1]=s,x[5]=a,x[9]=o,x[13]=c,x[2]=l,x[6]=u,x[10]=h,x[14]=d,x[3]=m,x[7]=g,x[11]=p,x[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/xi.setFromMatrixColumn(e,0).length(),s=1/xi.setFromMatrixColumn(e,1).length(),a=1/xi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let d=a*u,m=a*h,g=o*u,p=o*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=m+g*l,t[5]=d-p*l,t[9]=-o*c,t[2]=p-d*l,t[6]=g+m*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*u,m=c*h,g=l*u,p=l*h;t[0]=d+p*o,t[4]=g*o-m,t[8]=a*l,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=m*o-g,t[6]=p+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*u,m=c*h,g=l*u,p=l*h;t[0]=d-p*o,t[4]=-a*h,t[8]=g+m*o,t[1]=m+g*o,t[5]=a*u,t[9]=p-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*u,m=a*h,g=o*u,p=o*h;t[0]=c*u,t[4]=g*l-m,t[8]=d*l+p,t[1]=c*h,t[5]=p*l+d,t[9]=m*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,m=a*l,g=o*c,p=o*l;t[0]=c*u,t[4]=p-d*h,t[8]=g*h+m,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=m*h+g,t[10]=d-p*h}else if(e.order==="XZY"){let d=a*c,m=a*l,g=o*c,p=o*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+p,t[5]=a*u,t[9]=m*h-g,t[2]=g*h-m,t[6]=o*u,t[10]=p*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Xh,e,jh)}lookAt(e,t,n){let i=this.elements;return zt.subVectors(e,t),zt.lengthSq()===0&&(zt.z=1),zt.normalize(),Ln.crossVectors(n,zt),Ln.lengthSq()===0&&(Math.abs(n.z)===1?zt.x+=1e-4:zt.z+=1e-4,zt.normalize(),Ln.crossVectors(n,zt)),Ln.normalize(),zs.crossVectors(zt,Ln),i[0]=Ln.x,i[4]=zs.x,i[8]=zt.x,i[1]=Ln.y,i[5]=zs.y,i[9]=zt.y,i[2]=Ln.z,i[6]=zs.z,i[10]=zt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],m=n[13],g=n[2],p=n[6],f=n[10],x=n[14],_=n[3],y=n[7],A=n[11],b=n[15],C=i[0],I=i[4],v=i[8],T=i[12],U=i[1],j=i[5],ee=i[9],z=i[13],O=i[2],L=i[6],k=i[10],Q=i[14],V=i[3],X=i[7],te=i[11],ne=i[15];return s[0]=a*C+o*U+c*O+l*V,s[4]=a*I+o*j+c*L+l*X,s[8]=a*v+o*ee+c*k+l*te,s[12]=a*T+o*z+c*Q+l*ne,s[1]=u*C+h*U+d*O+m*V,s[5]=u*I+h*j+d*L+m*X,s[9]=u*v+h*ee+d*k+m*te,s[13]=u*T+h*z+d*Q+m*ne,s[2]=g*C+p*U+f*O+x*V,s[6]=g*I+p*j+f*L+x*X,s[10]=g*v+p*ee+f*k+x*te,s[14]=g*T+p*z+f*Q+x*ne,s[3]=_*C+y*U+A*O+b*V,s[7]=_*I+y*j+A*L+b*X,s[11]=_*v+y*ee+A*k+b*te,s[15]=_*T+y*z+A*Q+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],m=e[14],g=e[3],p=e[7],f=e[11],x=e[15];return g*(+s*c*h-i*l*h-s*o*d+n*l*d+i*o*m-n*c*m)+p*(+t*c*m-t*l*d+s*a*d-i*a*m+i*l*u-s*c*u)+f*(+t*l*h-t*o*m-s*a*h+n*a*m+s*o*u-n*l*u)+x*(-i*o*u-t*c*h+t*o*d+i*a*h-n*a*d+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],m=e[11],g=e[12],p=e[13],f=e[14],x=e[15],_=h*f*l-p*d*l+p*c*m-o*f*m-h*c*x+o*d*x,y=g*d*l-u*f*l-g*c*m+a*f*m+u*c*x-a*d*x,A=u*p*l-g*h*l+g*o*m-a*p*m-u*o*x+a*h*x,b=g*h*c-u*p*c-g*o*d+a*p*d+u*o*f-a*h*f,C=t*_+n*y+i*A+s*b;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/C;return e[0]=_*I,e[1]=(p*d*s-h*f*s-p*i*m+n*f*m+h*i*x-n*d*x)*I,e[2]=(o*f*s-p*c*s+p*i*l-n*f*l-o*i*x+n*c*x)*I,e[3]=(h*c*s-o*d*s-h*i*l+n*d*l+o*i*m-n*c*m)*I,e[4]=y*I,e[5]=(u*f*s-g*d*s+g*i*m-t*f*m-u*i*x+t*d*x)*I,e[6]=(g*c*s-a*f*s-g*i*l+t*f*l+a*i*x-t*c*x)*I,e[7]=(a*d*s-u*c*s+u*i*l-t*d*l-a*i*m+t*c*m)*I,e[8]=A*I,e[9]=(g*h*s-u*p*s-g*n*m+t*p*m+u*n*x-t*h*x)*I,e[10]=(a*p*s-g*o*s+g*n*l-t*p*l-a*n*x+t*o*x)*I,e[11]=(u*o*s-a*h*s-u*n*l+t*h*l+a*n*m-t*o*m)*I,e[12]=b*I,e[13]=(u*p*i-g*h*i+g*n*d-t*p*d-u*n*f+t*h*f)*I,e[14]=(g*o*i-a*p*i-g*n*c+t*p*c+a*n*f-t*o*f)*I,e[15]=(a*h*i-u*o*i+u*n*c-t*h*c-a*n*d+t*o*d)*I,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,c=e.z,l=s*a,u=s*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,u*o+n,u*c-i*a,0,l*c-i*o,u*c+i*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,u=a+a,h=o+o,d=s*l,m=s*u,g=s*h,p=a*u,f=a*h,x=o*h,_=c*l,y=c*u,A=c*h,b=n.x,C=n.y,I=n.z;return i[0]=(1-(p+x))*b,i[1]=(m+A)*b,i[2]=(g-y)*b,i[3]=0,i[4]=(m-A)*C,i[5]=(1-(d+x))*C,i[6]=(f+_)*C,i[7]=0,i[8]=(g+y)*I,i[9]=(f-_)*I,i[10]=(1-(d+p))*I,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=xi.set(i[0],i[1],i[2]).length(),a=xi.set(i[4],i[5],i[6]).length(),o=xi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],Zt.copy(this);let l=1/s,u=1/a,h=1/o;return Zt.elements[0]*=l,Zt.elements[1]*=l,Zt.elements[2]*=l,Zt.elements[4]*=u,Zt.elements[5]*=u,Zt.elements[6]*=u,Zt.elements[8]*=h,Zt.elements[9]*=h,Zt.elements[10]*=h,t.setFromRotationMatrix(Zt),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,a){let o=this.elements,c=2*s/(t-e),l=2*s/(n-i),u=(t+e)/(t-e),h=(n+i)/(n-i),d=-(a+s)/(a-s),m=-2*a*s/(a-s);return o[0]=c,o[4]=0,o[8]=u,o[12]=0,o[1]=0,o[5]=l,o[9]=h,o[13]=0,o[2]=0,o[6]=0,o[10]=d,o[14]=m,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(e,t,n,i,s,a){let o=this.elements,c=1/(t-e),l=1/(n-i),u=1/(a-s),h=(t+e)*c,d=(n+i)*l,m=(a+s)*u;return o[0]=2*c,o[4]=0,o[8]=0,o[12]=-h,o[1]=0,o[5]=2*l,o[9]=0,o[13]=-d,o[2]=0,o[6]=0,o[10]=-2*u,o[14]=-m,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},xi=new D,Zt=new De,Xh=new D(0,0,0),jh=new D(1,1,1),Ln=new D,zs=new D,zt=new D,Pc=new De,Ic=new Ct,Oi=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],a=i[4],o=i[8],c=i[1],l=i[5],u=i[9],h=i[2],d=i[6],m=i[10];switch(t){case"XYZ":this._y=Math.asin(Et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Et(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Et(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Et(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Pc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Pc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ic.setFromEuler(this),this.setFromQuaternion(Ic,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Oi.DEFAULT_ORDER="XYZ";ur=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Kh=0,Dc=new D,yi=new Ct,vn=new De,Vs=new D,$i=new D,Zh=new D,Qh=new Ct,Nc=new D(1,0,0),Fc=new D(0,1,0),Oc=new D(0,0,1),Jh={type:"added"},Uc={type:"removed"},ot=class r extends hn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kh++}),this.uuid=$t(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new D,t=new Oi,n=new Ct,i=new D(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new De},normalMatrix:{value:new Ot}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.layers=new ur,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return yi.setFromAxisAngle(e,t),this.quaternion.multiply(yi),this}rotateOnWorldAxis(e,t){return yi.setFromAxisAngle(e,t),this.quaternion.premultiply(yi),this}rotateX(e){return this.rotateOnAxis(Nc,e)}rotateY(e){return this.rotateOnAxis(Fc,e)}rotateZ(e){return this.rotateOnAxis(Oc,e)}translateOnAxis(e,t){return Dc.copy(e).applyQuaternion(this.quaternion),this.position.add(Dc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Nc,e)}translateY(e){return this.translateOnAxis(Fc,e)}translateZ(e){return this.translateOnAxis(Oc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Vs.copy(e):Vs.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),$i.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vn.lookAt($i,Vs,this.up):vn.lookAt(Vs,$i,this.up),this.quaternion.setFromRotationMatrix(vn),i&&(vn.extractRotation(i.matrixWorld),yi.setFromRotationMatrix(vn),this.quaternion.premultiply(yi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Jh)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Uc)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){for(let e=0;e<this.children.length;e++){let t=this.children[e];t.parent=null,t.dispatchEvent(Uc)}return this.children.length=0,this}attach(e){return this.updateWorldMatrix(!0,!1),vn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vn.multiply(e.parent.matrixWorld)),e.applyMatrix4(vn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t){let n=[];this[e]===t&&n.push(this);for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectsByProperty(e,t);a.length>0&&(n=n.concat(a))}return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($i,e,Zh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($i,Qh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++){let s=t[n];(s.matrixWorldAutoUpdate===!0||e===!0)&&s.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let i=this.children;for(let s=0,a=i.length;s<a;s++){let o=i[s];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.5,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];s(e.shapes,h)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),m=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};ot.DEFAULT_UP=new D(0,1,0);ot.DEFAULT_MATRIX_AUTO_UPDATE=!0;ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Qt=new D,_n=new D,lo=new D,An=new D,vi=new D,_i=new D,Bc=new D,uo=new D,ho=new D,fo=new D,hs=class r{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Qt.subVectors(e,t),i.cross(Qt);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Qt.subVectors(i,t),_n.subVectors(n,t),lo.subVectors(e,t);let a=Qt.dot(Qt),o=Qt.dot(_n),c=Qt.dot(lo),l=_n.dot(_n),u=_n.dot(lo),h=a*l-o*o;if(h===0)return s.set(-2,-1,-1);let d=1/h,m=(l*c-o*u)*d,g=(a*u-o*c)*d;return s.set(1-m-g,g,m)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,An),An.x>=0&&An.y>=0&&An.x+An.y<=1}static getUV(e,t,n,i,s,a,o,c){return this.getBarycoord(e,t,n,i,An),c.set(0,0),c.addScaledVector(s,An.x),c.addScaledVector(a,An.y),c.addScaledVector(o,An.z),c}static isFrontFacing(e,t,n,i){return Qt.subVectors(n,t),_n.subVectors(e,t),Qt.cross(_n).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qt.subVectors(this.c,this.b),_n.subVectors(this.a,this.b),Qt.cross(_n).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,i,s){return r.getUV(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,a,o;vi.subVectors(i,n),_i.subVectors(s,n),uo.subVectors(e,n);let c=vi.dot(uo),l=_i.dot(uo);if(c<=0&&l<=0)return t.copy(n);ho.subVectors(e,i);let u=vi.dot(ho),h=_i.dot(ho);if(u>=0&&h<=u)return t.copy(i);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(n).addScaledVector(vi,a);fo.subVectors(e,s);let m=vi.dot(fo),g=_i.dot(fo);if(g>=0&&m<=g)return t.copy(s);let p=m*l-c*g;if(p<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(_i,o);let f=u*g-m*h;if(f<=0&&h-u>=0&&m-g>=0)return Bc.subVectors(s,i),o=(h-u)/(h-u+(m-g)),t.copy(i).addScaledVector(Bc,o);let x=1/(f+p+d);return a=p*x,o=d*x,t.copy(n).addScaledVector(vi,a).addScaledVector(_i,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},$h=0,Lt=class extends hn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$h++}),this.uuid=$t(),this.name="",this.type="Material",this.blending=Ri,this.side=ln,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.blendSrc=Tl,this.blendDst=Rl,this.blendEquation=Ei,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.depthFunc=So,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Jr,this.stencilZFail=Jr,this.stencilZPass=Jr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn("THREE.Material: '"+t+"' parameter is undefined.");continue}let i=this[t];if(i===void 0){console.warn("THREE."+this.type+": '"+t+"' is not a property of this material.");continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.5,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ri&&(n.blending=this.blending),this.side!==ln&&(n.side=this.side),this.vertexColors&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=this.transparent),n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.stencilWrite=this.stencilWrite,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaToCoverage===!0&&(n.alphaToCoverage=this.alphaToCoverage),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=this.premultipliedAlpha),this.forceSinglePass===!0&&(n.forceSinglePass=this.forceSinglePass),this.wireframe===!0&&(n.wireframe=this.wireframe),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=this.flatShading),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(t){let s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ol={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jt={h:0,s:0,l:0},Hs={h:0,s:0,l:0};Se=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,t===void 0&&n===void 0?this.set(e):this.setRGB(e,t,n)}set(e){return e&&e.isColor?this.copy(e):typeof e=="number"?this.setHex(e):typeof e=="string"&&this.setStyle(e),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=an){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_t.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=_t.workingColorSpace){return this.r=e,this.g=t,this.b=n,_t.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=_t.workingColorSpace){if(e=ca(e,1),t=Et(t,0,1),n=Et(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=po(a,s,e+1/3),this.g=po(a,s,e),this.b=po(a,s,e-1/3)}return _t.toWorkingColorSpace(this,i),this}setStyle(e,t=an){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return this.r=Math.min(255,parseInt(s[1],10))/255,this.g=Math.min(255,parseInt(s[2],10))/255,this.b=Math.min(255,parseInt(s[3],10))/255,_t.toWorkingColorSpace(this,t),n(s[4]),this;if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return this.r=Math.min(100,parseInt(s[1],10))/100,this.g=Math.min(100,parseInt(s[2],10))/100,this.b=Math.min(100,parseInt(s[3],10))/100,_t.toWorkingColorSpace(this,t),n(s[4]),this;break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o)){let c=parseFloat(s[1])/360,l=parseFloat(s[2])/100,u=parseFloat(s[3])/100;return n(s[4]),this.setHSL(c,l,u,t)}break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],a=s.length;if(a===3)return this.r=parseInt(s.charAt(0)+s.charAt(0),16)/255,this.g=parseInt(s.charAt(1)+s.charAt(1),16)/255,this.b=parseInt(s.charAt(2)+s.charAt(2),16)/255,_t.toWorkingColorSpace(this,t),this;if(a===6)return this.r=parseInt(s.charAt(0)+s.charAt(1),16)/255,this.g=parseInt(s.charAt(2)+s.charAt(3),16)/255,this.b=parseInt(s.charAt(4)+s.charAt(5),16)/255,_t.toWorkingColorSpace(this,t),this;console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=an){let n=Ol[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Li(e.r),this.g=Li(e.g),this.b=Li(e.b),this}copyLinearToSRGB(e){return this.r=to(e.r),this.g=to(e.g),this.b=to(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=an){return _t.fromWorkingColorSpace(St.copy(this),e),Et(St.r*255,0,255)<<16^Et(St.g*255,0,255)<<8^Et(St.b*255,0,255)<<0}getHexString(e=an){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_t.workingColorSpace){_t.fromWorkingColorSpace(St.copy(this),t);let n=St.r,i=St.g,s=St.b,a=Math.max(n,i,s),o=Math.min(n,i,s),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case n:c=(i-s)/h+(i<s?6:0);break;case i:c=(s-n)/h+2;break;case s:c=(n-i)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=_t.workingColorSpace){return _t.fromWorkingColorSpace(St.copy(this),t),e.r=St.r,e.g=St.g,e.b=St.b,e}getStyle(e=an){_t.fromWorkingColorSpace(St.copy(this),e);let t=St.r,n=St.g,i=St.b;return e!==an?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${t*255|0},${n*255|0},${i*255|0})`}offsetHSL(e,t,n){return this.getHSL(Jt),Jt.h+=e,Jt.s+=t,Jt.l+=n,this.setHSL(Jt.h,Jt.s,Jt.l),this}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Jt),e.getHSL(Hs);let n=us(Jt.h,Hs.h,t),i=us(Jt.s,Hs.s,t),s=us(Jt.l,Hs.l,t);return this.setHSL(n,i,s),this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},St=new Se;Se.NAMES=Ol;At=class extends Lt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=ra,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ft=new D,Gs=new we,rt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ro,this.updateRange={offset:0,count:-1},this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Gs.fromBufferAttribute(this,t),Gs.applyMatrix3(e),this.setXY(t,Gs.x,Gs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.applyMatrix3(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.applyMatrix4(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.applyNormalMatrix(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.transformDirection(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=wn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ze(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=wn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ze(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=wn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ze(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=wn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ze(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ze(t,this.array),n=Ze(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Ze(t,this.array),n=Ze(n,this.array),i=Ze(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=Ze(t,this.array),n=Ze(n,this.array),i=Ze(i,this.array),s=Ze(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ro&&(e.usage=this.usage),(this.updateRange.offset!==0||this.updateRange.count!==-1)&&(e.updateRange=this.updateRange),e}copyColorsArray(){console.error("THREE.BufferAttribute: copyColorsArray() was removed in r144.")}copyVector2sArray(){console.error("THREE.BufferAttribute: copyVector2sArray() was removed in r144.")}copyVector3sArray(){console.error("THREE.BufferAttribute: copyVector3sArray() was removed in r144.")}copyVector4sArray(){console.error("THREE.BufferAttribute: copyVector4sArray() was removed in r144.")}},hr=class extends rt{constructor(e,t,n){super(new Uint16Array(e),t,n)}},dr=class extends rt{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Rt=class extends rt{constructor(e,t,n){super(new Float32Array(e),t,n)}},ed=0,Gt=new De,mo=new ot,Ai=new D,Vt=new en,es=new en,vt=new D,bt=class r extends hn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=$t(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Fl(e)?dr:hr)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ot().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Gt.makeRotationFromQuaternion(e),this.applyMatrix4(Gt),this}rotateX(e){return Gt.makeRotationX(e),this.applyMatrix4(Gt),this}rotateY(e){return Gt.makeRotationY(e),this.applyMatrix4(Gt),this}rotateZ(e){return Gt.makeRotationZ(e),this.applyMatrix4(Gt),this}translate(e,t,n){return Gt.makeTranslation(e,t,n),this.applyMatrix4(Gt),this}scale(e,t,n){return Gt.makeScale(e,t,n),this.applyMatrix4(Gt),this}lookAt(e){return mo.lookAt(e),mo.updateMatrix(),this.applyMatrix4(mo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ai).negate(),this.translate(Ai.x,Ai.y,Ai.z),this}setFromPoints(e){let t=[];for(let n=0,i=e.length;n<i;n++){let s=e[n];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new Rt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new en);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];Vt.setFromBufferAttribute(s),this.morphTargetsRelative?(vt.addVectors(this.boundingBox.min,Vt.min),this.boundingBox.expandByPoint(vt),vt.addVectors(this.boundingBox.max,Vt.max),this.boundingBox.expandByPoint(vt)):(this.boundingBox.expandByPoint(Vt.min),this.boundingBox.expandByPoint(Vt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(Vt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];es.setFromBufferAttribute(o),this.morphTargetsRelative?(vt.addVectors(Vt.min,es.min),Vt.expandByPoint(vt),vt.addVectors(Vt.max,es.max),Vt.expandByPoint(vt)):(Vt.expandByPoint(es.min),Vt.expandByPoint(es.max))}Vt.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)vt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(vt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)vt.fromBufferAttribute(o,l),c&&(Ai.fromBufferAttribute(e,l),vt.add(Ai)),i=Math.max(i,n.distanceToSquared(vt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.array,i=t.position.array,s=t.normal.array,a=t.uv.array,o=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new rt(new Float32Array(4*o),4));let c=this.getAttribute("tangent").array,l=[],u=[];for(let U=0;U<o;U++)l[U]=new D,u[U]=new D;let h=new D,d=new D,m=new D,g=new we,p=new we,f=new we,x=new D,_=new D;function y(U,j,ee){h.fromArray(i,U*3),d.fromArray(i,j*3),m.fromArray(i,ee*3),g.fromArray(a,U*2),p.fromArray(a,j*2),f.fromArray(a,ee*2),d.sub(h),m.sub(h),p.sub(g),f.sub(g);let z=1/(p.x*f.y-f.x*p.y);isFinite(z)&&(x.copy(d).multiplyScalar(f.y).addScaledVector(m,-p.y).multiplyScalar(z),_.copy(m).multiplyScalar(p.x).addScaledVector(d,-f.x).multiplyScalar(z),l[U].add(x),l[j].add(x),l[ee].add(x),u[U].add(_),u[j].add(_),u[ee].add(_))}let A=this.groups;A.length===0&&(A=[{start:0,count:n.length}]);for(let U=0,j=A.length;U<j;++U){let ee=A[U],z=ee.start,O=ee.count;for(let L=z,k=z+O;L<k;L+=3)y(n[L+0],n[L+1],n[L+2])}let b=new D,C=new D,I=new D,v=new D;function T(U){I.fromArray(s,U*3),v.copy(I);let j=l[U];b.copy(j),b.sub(I.multiplyScalar(I.dot(j))).normalize(),C.crossVectors(v,j);let z=C.dot(u[U])<0?-1:1;c[U*4]=b.x,c[U*4+1]=b.y,c[U*4+2]=b.z,c[U*4+3]=z}for(let U=0,j=A.length;U<j;++U){let ee=A[U],z=ee.start,O=ee.count;for(let L=z,k=z+O;L<k;L+=3)T(n[L+0]),T(n[L+1]),T(n[L+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new rt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let i=new D,s=new D,a=new D,o=new D,c=new D,l=new D,u=new D,h=new D;if(e)for(let d=0,m=e.count;d<m;d+=3){let g=e.getX(d+0),p=e.getX(d+1),f=e.getX(d+2);i.fromBufferAttribute(t,g),s.fromBufferAttribute(t,p),a.fromBufferAttribute(t,f),u.subVectors(a,s),h.subVectors(i,s),u.cross(h),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,p),l.fromBufferAttribute(n,f),o.add(u),c.add(u),l.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(p,c.x,c.y,c.z),n.setXYZ(f,l.x,l.y,l.z)}else for(let d=0,m=t.count;d<m;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,s),h.subVectors(i,s),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}merge(){return console.error("THREE.BufferGeometry.merge() has been removed. Use THREE.BufferGeometryUtils.mergeBufferGeometries() instead."),this}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)vt.fromBufferAttribute(e,t),vt.normalize(),e.setXYZ(t,vt.x,vt.y,vt.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,h=o.normalized,d=new l.constructor(c.length*u),m=0,g=0;for(let p=0,f=c.length;p<f;p++){o.isInterleavedBufferAttribute?m=c[p]*o.data.stride+o.offset:m=c[p]*u;for(let x=0;x<u;x++)d[g++]=l[m++]}return new rt(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let o in i){let c=i[o],l=e(c,n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let u=0,h=l.length;u<h;u++){let d=l[u],m=e(d,n);c.push(m)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.5,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let m=l[h];u.push(m.toJSON(e.data))}u.length>0&&(i[c]=u,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let l in i){let u=i[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],h=s[l];for(let d=0,m=h.length;d<m;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},kc=new De,on=new ys,Ws=new tn,zc=new D,ts=new D,ns=new D,is=new D,go=new D,qs=new D,Ys=new we,Xs=new we,js=new we,xo=new D,Ks=new D,tt=class extends ot{constructor(e=new bt,t=new At){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){qs.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=o[c],h=s[c];u!==0&&(go.fromBufferAttribute(h,e),a?qs.addScaledVector(go,u):qs.addScaledVector(go.sub(t),u))}t.add(qs)}return this.isSkinnedMesh&&this.boneTransform(e,t),t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0||(n.boundingSphere===null&&n.computeBoundingSphere(),Ws.copy(n.boundingSphere),Ws.applyMatrix4(s),on.copy(e.ray).recast(e.near),Ws.containsPoint(on.origin)===!1&&(on.intersectSphere(Ws,zc)===null||on.origin.distanceToSquared(zc)>(e.far-e.near)**2))||(kc.copy(s).invert(),on.copy(e.ray).applyMatrix4(kc),n.boundingBox!==null&&on.intersectsBox(n.boundingBox)===!1))return;let a,o=n.index,c=n.attributes.position,l=n.attributes.uv,u=n.attributes.uv2,h=n.groups,d=n.drawRange;if(o!==null)if(Array.isArray(i))for(let m=0,g=h.length;m<g;m++){let p=h[m],f=i[p.materialIndex],x=Math.max(p.start,d.start),_=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let y=x,A=_;y<A;y+=3){let b=o.getX(y),C=o.getX(y+1),I=o.getX(y+2);a=Zs(this,f,e,on,l,u,b,C,I),a&&(a.faceIndex=Math.floor(y/3),a.face.materialIndex=p.materialIndex,t.push(a))}}else{let m=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let p=m,f=g;p<f;p+=3){let x=o.getX(p),_=o.getX(p+1),y=o.getX(p+2);a=Zs(this,i,e,on,l,u,x,_,y),a&&(a.faceIndex=Math.floor(p/3),t.push(a))}}else if(c!==void 0)if(Array.isArray(i))for(let m=0,g=h.length;m<g;m++){let p=h[m],f=i[p.materialIndex],x=Math.max(p.start,d.start),_=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let y=x,A=_;y<A;y+=3){let b=y,C=y+1,I=y+2;a=Zs(this,f,e,on,l,u,b,C,I),a&&(a.faceIndex=Math.floor(y/3),a.face.materialIndex=p.materialIndex,t.push(a))}}else{let m=Math.max(0,d.start),g=Math.min(c.count,d.start+d.count);for(let p=m,f=g;p<f;p+=3){let x=p,_=p+1,y=p+2;a=Zs(this,i,e,on,l,u,x,_,y),a&&(a.faceIndex=Math.floor(p/3),t.push(a))}}}};ri=class r extends bt{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],u=[],h=[],d=0,m=0;g("z","y","x",-1,-1,n,t,e,a,s,0),g("z","y","x",1,-1,n,t,-e,a,s,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,s,4),g("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new Rt(l,3)),this.setAttribute("normal",new Rt(u,3)),this.setAttribute("uv",new Rt(h,2));function g(p,f,x,_,y,A,b,C,I,v,T){let U=A/I,j=b/v,ee=A/2,z=b/2,O=C/2,L=I+1,k=v+1,Q=0,V=0,X=new D;for(let te=0;te<k;te++){let ne=te*j-z;for(let P=0;P<L;P++){let q=P*U-ee;X[p]=q*_,X[f]=ne*y,X[x]=O,l.push(X.x,X.y,X.z),X[p]=0,X[f]=0,X[x]=C>0?1:-1,u.push(X.x,X.y,X.z),h.push(P/I),h.push(1-te/v),Q+=1}}for(let te=0;te<v;te++)for(let ne=0;ne<I;ne++){let P=d+ne+L*te,q=d+ne+L*(te+1),se=d+(ne+1)+L*(te+1),B=d+(ne+1)+L*te;c.push(P,q,B),c.push(q,se,B),V+=6}o.addGroup(m,V,T),m+=V,d+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};id={clone:Ui,merge:Ft},sd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pt=class extends Lt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sd,this.fragmentShader=rd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv2:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ui(e.uniforms),this.uniformsGroups=nd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},oi=class extends ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(-t[8],-t[9],-t[10]).normalize()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ct=class extends oi{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=gs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ls*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return gs*2*Math.atan(Math.tan(ls*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ls*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*i/c,t-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},bi=-90,Mi=1,Io=class extends ot{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n;let i=new ct(bi,Mi,e,t);i.layers=this.layers,i.up.set(0,1,0),i.lookAt(1,0,0),this.add(i);let s=new ct(bi,Mi,e,t);s.layers=this.layers,s.up.set(0,1,0),s.lookAt(-1,0,0),this.add(s);let a=new ct(bi,Mi,e,t);a.layers=this.layers,a.up.set(0,0,-1),a.lookAt(0,1,0),this.add(a);let o=new ct(bi,Mi,e,t);o.layers=this.layers,o.up.set(0,0,1),o.lookAt(0,-1,0),this.add(o);let c=new ct(bi,Mi,e,t);c.layers=this.layers,c.up.set(0,1,0),c.lookAt(0,0,1),this.add(c);let l=new ct(bi,Mi,e,t);l.layers=this.layers,l.up.set(0,1,0),l.lookAt(0,0,-1),this.add(l)}update(e,t){this.parent===null&&this.updateMatrixWorld();let n=this.renderTarget,[i,s,a,o,c,l]=this.children,u=e.getRenderTarget(),h=e.toneMapping,d=e.xr.enabled;e.toneMapping=Sn,e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0),e.render(t,i),e.setRenderTarget(n,1),e.render(t,s),e.setRenderTarget(n,2),e.render(t,a),e.setRenderTarget(n,3),e.render(t,o),e.setRenderTarget(n,4),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5),e.render(t,l),e.setRenderTarget(u),e.toneMapping=h,e.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},fr=class extends ut{constructor(e,t,n,i,s,a,o,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:Ii,super(e,t,n,i,s,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Do=class extends Bt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new fr(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.encoding),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:it}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.encoding=t.encoding,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ri(5,5,5),s=new Pt({name:"CubemapFromEquirect",uniforms:Ui(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ut,blending:Nn});s.uniforms.tEquirect.value=t;let a=new tt(i,s),o=t.minFilter;return t.minFilter===un&&(t.minFilter=it),new Io(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}},yo=new D,od=new D,ad=new Ot,Mn=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=yo.subVectors(n,t).cross(od.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(yo),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ad.getNormalMatrix(e),i=this.coplanarPoint(yo).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},wi=new tn,Qs=new D,vs=class{constructor(e=new Mn,t=new Mn,n=new Mn,i=new Mn,s=new Mn,a=new Mn){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e){let t=this.planes,n=e.elements,i=n[0],s=n[1],a=n[2],o=n[3],c=n[4],l=n[5],u=n[6],h=n[7],d=n[8],m=n[9],g=n[10],p=n[11],f=n[12],x=n[13],_=n[14],y=n[15];return t[0].setComponents(o-i,h-c,p-d,y-f).normalize(),t[1].setComponents(o+i,h+c,p+d,y+f).normalize(),t[2].setComponents(o+s,h+l,p+m,y+x).normalize(),t[3].setComponents(o-s,h-l,p-m,y-x).normalize(),t[4].setComponents(o-a,h-u,p-g,y-_).normalize(),t[5].setComponents(o+a,h+u,p+g,y+_).normalize(),this}intersectsObject(e){let t=e.geometry;return t.boundingSphere===null&&t.computeBoundingSphere(),wi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld),this.intersectsSphere(wi)}intersectsSprite(e){return wi.center.set(0,0,0),wi.radius=.7071067811865476,wi.applyMatrix4(e.matrixWorld),this.intersectsSphere(wi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Qs.x=i.normal.x>0?e.max.x:e.min.x,Qs.y=i.normal.y>0?e.max.y:e.min.y,Qs.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Qs)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};dn=class r extends bt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,a=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,u=c+1,h=e/o,d=t/c,m=[],g=[],p=[],f=[];for(let x=0;x<u;x++){let _=x*d-a;for(let y=0;y<l;y++){let A=y*h-s;g.push(A,-_,0),p.push(0,0,1),f.push(y/o),f.push(1-x/c)}}for(let x=0;x<c;x++)for(let _=0;_<o;_++){let y=_+l*x,A=_+l*(x+1),b=_+1+l*(x+1),C=_+1+l*x;m.push(y,A,C),m.push(A,b,C)}this.setIndex(m),this.setAttribute("position",new Rt(g,3)),this.setAttribute("normal",new Rt(p,3)),this.setAttribute("uv",new Rt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},ld=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vUv ).g;
#endif`,ud=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hd=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,dd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fd=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vUv2 ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometry.normal, geometry.viewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,pd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,md="vec3 transformed = vec3( position );",gd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xd=`vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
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
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 f0, const in float f90, const in float roughness ) {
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
#ifdef USE_IRIDESCENCE
	vec3 BRDF_GGX_Iridescence( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 f0, const in float f90, const in float iridescence, const in vec3 iridescenceFresnel, const in float roughness ) {
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = mix( F_Schlick( f0, f90, dotVH ), iridescenceFresnel, iridescence );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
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
float G_BlinnPhong_Implicit( ) {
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
#endif`,yd=`#ifdef USE_IRIDESCENCE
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
		float R21 = R12;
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
#endif`,vd=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vUv );
		vec2 dSTdy = dFdy( vUv );
		float Hll = bumpScale * texture2D( bumpMap, vUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = dFdx( surf_pos.xyz );
		vec3 vSigmaY = dFdy( surf_pos.xyz );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,_d=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,Ad=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Md=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Sd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ed=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Td=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Rd=`#define PI 3.141592653589793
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
struct GeometricContext {
	vec3 position;
	vec3 normal;
	vec3 viewDir;
#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal;
#endif
};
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}`,Cd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
	#define cubeUV_v0 0.339
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_v1 0.276
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_v4 0.046
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_v5 0.016
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_v6 0.0038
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
#endif`,Ld=`vec3 transformedNormal = objectNormal;
#ifdef USE_INSTANCING
	mat3 m = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( m[ 0 ], m[ 0 ] ), dot( m[ 1 ], m[ 1 ] ), dot( m[ 2 ], m[ 2 ] ) );
	transformedNormal = m * transformedNormal;
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	vec3 transformedTangent = ( modelViewMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Pd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Id=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vUv ).x * displacementScale + displacementBias );
#endif`,Dd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Nd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Od=`vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ud=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,Bd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,kd=`#ifdef USE_ENVMAP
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
#endif`,zd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vd=`#ifdef USE_ENVMAP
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
#endif`,Hd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yd=`#ifdef USE_GRADIENTMAP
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
}`,Xd=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vUv2 );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,jd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Kd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zd=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in GeometricContext geometry, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometry.normal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in GeometricContext geometry, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qd=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
uniform vec3 lightProbe[ 9 ];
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, const in GeometricContext geometry, out IncidentLight light ) {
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
	void getPointLightInfo( const in PointLight pointLight, const in GeometricContext geometry, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometry.position;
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
	void getSpotLightInfo( const in SpotLight spotLight, const in GeometricContext geometry, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometry.position;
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
#endif`,Jd=`#if defined( USE_ENVMAP )
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#if defined( ENVMAP_TYPE_CUBE_UV )
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#if defined( ENVMAP_TYPE_CUBE_UV )
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
#endif`,$d=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ef=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in GeometricContext geometry, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometry.normal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in GeometricContext geometry, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,nf=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in GeometricContext geometry, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometry.normal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometry.viewDir, geometry.normal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in GeometricContext geometry, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( geometryNormal ) ), abs( dFdy( geometryNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULARINTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vUv ).a;
		#endif
		#ifdef USE_SPECULARCOLORMAP
			specularColorFactor *= texture2D( specularColorMap, vUv ).rgb;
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
		material.clearcoat *= texture2D( clearcoatMap, vUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEENCOLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEENROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vUv ).a;
	#endif
#endif`,rf=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
};
vec3 clearcoatSpecular = vec3( 0.0 );
vec3 sheenSpecular = vec3( 0.0 );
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
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometry.normal;
		vec3 viewDir = geometry.viewDir;
		vec3 position = geometry.position;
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
void RE_Direct_Physical( const in IncidentLight directLight, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometry.normal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometry.clearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecular += ccIrradiance * BRDF_GGX( directLight.direction, geometry.viewDir, geometry.clearcoatNormal, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecular += irradiance * BRDF_Sheen( directLight.direction, geometry.viewDir, geometry.normal, material.sheenColor, material.sheenRoughness );
	#endif
	#ifdef USE_IRIDESCENCE
		reflectedLight.directSpecular += irradiance * BRDF_GGX_Iridescence( directLight.direction, geometry.viewDir, geometry.normal, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness );
	#else
		reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometry.viewDir, geometry.normal, material.specularColor, material.specularF90, material.roughness );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecular += clearcoatRadiance * EnvironmentBRDF( geometry.clearcoatNormal, geometry.viewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecular += irradiance * material.sheenColor * IBLSheenBRDF( geometry.normal, geometry.viewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometry.normal, geometry.viewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometry.normal, geometry.viewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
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
}`,of=`
GeometricContext geometry;
geometry.position = - vViewPosition;
geometry.normal = normal;
geometry.viewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
#ifdef USE_CLEARCOAT
	geometry.clearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometry.viewDir ) );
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
		getPointLightInfo( pointLight, geometry, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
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
		getSpotLightInfo( spotLight, geometry, directLight );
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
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
		getDirectionalLightInfo( directionalLight, geometry, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometry, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	irradiance += getLightProbeIrradiance( lightProbe, geometry.normal );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometry.normal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,af=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vUv2 );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometry.normal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	radiance += getIBLRadiance( geometry.viewDir, geometry.normal, material.roughness );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometry.viewDir, geometry.clearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,cf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometry, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometry, material, reflectedLight );
#endif`,lf=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,uf=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hf=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,df=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,ff=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,gf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	uniform mat3 uvTransform;
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vf=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_f=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,Af=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,bf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,Mf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	#ifdef USE_TANGENT
		vec3 tangent = normalize( vTangent );
		vec3 bitangent = normalize( vBitangent );
		#ifdef DOUBLE_SIDED
			tangent = tangent * faceDirection;
			bitangent = bitangent * faceDirection;
		#endif
		#if defined( TANGENTSPACE_NORMALMAP ) || defined( USE_CLEARCOAT_NORMALMAP )
			mat3 vTBN = mat3( tangent, bitangent, normal );
		#endif
	#endif
#endif
vec3 geometryNormal = normal;`,wf=`#ifdef OBJECTSPACE_NORMALMAP
	normal = texture2D( normalMap, vUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( TANGENTSPACE_NORMALMAP )
	vec3 mapN = texture2D( normalMap, vUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	#ifdef USE_TANGENT
		normal = normalize( vTBN * mapN );
	#else
		normal = perturbNormal2Arb( - vViewPosition, normal, mapN, faceDirection );
	#endif
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Sf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ef=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Rf=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef OBJECTSPACE_NORMALMAP
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( TANGENTSPACE_NORMALMAP ) || defined ( USE_CLEARCOAT_NORMALMAP ) )
	vec3 perturbNormal2Arb( vec3 eye_pos, vec3 surf_norm, vec3 mapN, float faceDirection ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( vUv.st );
		vec2 st1 = dFdy( vUv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : faceDirection * inversesqrt( det );
		return normalize( T * ( mapN.x * scale ) + B * ( mapN.y * scale ) + N * mapN.z );
	}
#endif`,Cf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = geometryNormal;
#endif`,Lf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	#ifdef USE_TANGENT
		clearcoatNormal = normalize( vTBN * clearcoatMapN );
	#else
		clearcoatNormal = perturbNormal2Arb( - vViewPosition, clearcoatNormal, clearcoatMapN, faceDirection );
	#endif
#endif`,Pf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif`,If=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Df=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha + 0.1;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Nf=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float linearClipZ, const in float near, const in float far ) {
	return linearClipZ * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float invClipZ, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * invClipZ - far );
}`,Ff=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Of=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Uf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,Hf=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Gf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wf=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,qf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yf=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	uniform int boneTextureSize;
	mat4 getBoneMatrix( const in float i ) {
		float j = i * 4.0;
		float x = mod( j, float( boneTextureSize ) );
		float y = floor( j / float( boneTextureSize ) );
		float dx = 1.0 / float( boneTextureSize );
		float dy = 1.0 / float( boneTextureSize );
		y = dy * ( y + 0.5 );
		vec4 v1 = texture2D( boneTexture, vec2( dx * ( x + 0.5 ), y ) );
		vec4 v2 = texture2D( boneTexture, vec2( dx * ( x + 1.5 ), y ) );
		vec4 v3 = texture2D( boneTexture, vec2( dx * ( x + 2.5 ), y ) );
		vec4 v4 = texture2D( boneTexture, vec2( dx * ( x + 3.5 ), y ) );
		mat4 bone = mat4( v1, v2, v3, v4 );
		return bone;
	}
#endif`,Xf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jf=`#ifdef USE_SKINNING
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
#endif`,Kf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jf=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return toneMappingExposure * color;
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$f=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmission = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmission.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmission.rgb, material.transmission );
#endif`,ep=`#ifdef USE_TRANSMISSION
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
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, vec2 fullSize, float lod ) {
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
		
		vec2 lodFudge = pow( 1.95, lod ) / fullSize;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec2 fullSize = vec2( textureSize( sampler, 0 ) );
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), fullSize, floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), fullSize, ceil( lod ) );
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
	vec3 applyVolumeAttenuation( const in vec3 radiance, const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return radiance;
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance * radiance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 attenuatedColor = applyVolumeAttenuation( transmittedLight.rgb, length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		return vec4( ( 1.0 - F ) * attenuatedColor * diffuseColor, transmittedLight.a );
	}
#endif`,tp=`#if ( defined( USE_UV ) && ! defined( UVS_VERTEX_ONLY ) )
	varying vec2 vUv;
#endif`,np=`#ifdef USE_UV
	#ifdef UVS_VERTEX_ONLY
		vec2 vUv;
	#else
		varying vec2 vUv;
	#endif
	uniform mat3 uvTransform;
#endif`,ip=`#ifdef USE_UV
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
#endif`,sp=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	varying vec2 vUv2;
#endif`,rp=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	attribute vec2 uv2;
	varying vec2 vUv2;
	uniform mat3 uv2Transform;
#endif`,op=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	vUv2 = ( uv2Transform * vec3( uv2, 1 ) ).xy;
#endif`,ap=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,cp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lp=`uniform sampler2D t2D;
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
	#include <encodings_fragment>
}`,up=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,dp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,pp=`#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <skinbase_vertex>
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
}`,mp=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,gp=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <skinbase_vertex>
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
}`,xp=`#define DISTANCE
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
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,yp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,_p=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ap=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,bp=`#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <uv2_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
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
}`,Mp=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vUv2 );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wp=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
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
	#include <uv2_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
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
}`,Sp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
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
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ep=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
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
	#include <morphcolor_vertex>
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
}`,Tp=`#define MATCAP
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
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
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
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Rp=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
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
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Cp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Lp=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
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
	#include <uv2_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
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
}`,Pp=`#define PHONG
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
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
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
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ip=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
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
	#include <uv2_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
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
}`,Dp=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULARINTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
	#ifdef USE_SPECULARCOLORMAP
		uniform sampler2D specularColorMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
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
	#ifdef USE_SHEENCOLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEENROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <bsdfs>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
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
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecular;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometry.clearcoatNormal, geometry.viewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + clearcoatSpecular * material.clearcoat;
	#endif
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Np=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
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
	#include <uv2_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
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
}`,Fp=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Op=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <color_vertex>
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
}`,Up=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Bp=`#include <common>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <beginnormal_vertex>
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
}`,kp=`uniform vec3 color;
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
	#include <encodings_fragment>
	#include <fog_fragment>
}`,zp=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,Vp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
}`,Ue={alphamap_fragment:ld,alphamap_pars_fragment:ud,alphatest_fragment:hd,alphatest_pars_fragment:dd,aomap_fragment:fd,aomap_pars_fragment:pd,begin_vertex:md,beginnormal_vertex:gd,bsdfs:xd,iridescence_fragment:yd,bumpmap_pars_fragment:vd,clipping_planes_fragment:_d,clipping_planes_pars_fragment:Ad,clipping_planes_pars_vertex:bd,clipping_planes_vertex:Md,color_fragment:wd,color_pars_fragment:Sd,color_pars_vertex:Ed,color_vertex:Td,common:Rd,cube_uv_reflection_fragment:Cd,defaultnormal_vertex:Ld,displacementmap_pars_vertex:Pd,displacementmap_vertex:Id,emissivemap_fragment:Dd,emissivemap_pars_fragment:Nd,encodings_fragment:Fd,encodings_pars_fragment:Od,envmap_fragment:Ud,envmap_common_pars_fragment:Bd,envmap_pars_fragment:kd,envmap_pars_vertex:zd,envmap_physical_pars_fragment:Jd,envmap_vertex:Vd,fog_vertex:Hd,fog_pars_vertex:Gd,fog_fragment:Wd,fog_pars_fragment:qd,gradientmap_pars_fragment:Yd,lightmap_fragment:Xd,lightmap_pars_fragment:jd,lights_lambert_fragment:Kd,lights_lambert_pars_fragment:Zd,lights_pars_begin:Qd,lights_toon_fragment:$d,lights_toon_pars_fragment:ef,lights_phong_fragment:tf,lights_phong_pars_fragment:nf,lights_physical_fragment:sf,lights_physical_pars_fragment:rf,lights_fragment_begin:of,lights_fragment_maps:af,lights_fragment_end:cf,logdepthbuf_fragment:lf,logdepthbuf_pars_fragment:uf,logdepthbuf_pars_vertex:hf,logdepthbuf_vertex:df,map_fragment:ff,map_pars_fragment:pf,map_particle_fragment:mf,map_particle_pars_fragment:gf,metalnessmap_fragment:xf,metalnessmap_pars_fragment:yf,morphcolor_vertex:vf,morphnormal_vertex:_f,morphtarget_pars_vertex:Af,morphtarget_vertex:bf,normal_fragment_begin:Mf,normal_fragment_maps:wf,normal_pars_fragment:Sf,normal_pars_vertex:Ef,normal_vertex:Tf,normalmap_pars_fragment:Rf,clearcoat_normal_fragment_begin:Cf,clearcoat_normal_fragment_maps:Lf,clearcoat_pars_fragment:Pf,iridescence_pars_fragment:If,output_fragment:Df,packing:Nf,premultiplied_alpha_fragment:Ff,project_vertex:Of,dithering_fragment:Uf,dithering_pars_fragment:Bf,roughnessmap_fragment:kf,roughnessmap_pars_fragment:zf,shadowmap_pars_fragment:Vf,shadowmap_pars_vertex:Hf,shadowmap_vertex:Gf,shadowmask_pars_fragment:Wf,skinbase_vertex:qf,skinning_pars_vertex:Yf,skinning_vertex:Xf,skinnormal_vertex:jf,specularmap_fragment:Kf,specularmap_pars_fragment:Zf,tonemapping_fragment:Qf,tonemapping_pars_fragment:Jf,transmission_fragment:$f,transmission_pars_fragment:ep,uv_pars_fragment:tp,uv_pars_vertex:np,uv_vertex:ip,uv2_pars_fragment:sp,uv2_pars_vertex:rp,uv2_vertex:op,worldpos_vertex:ap,background_vert:cp,background_frag:lp,backgroundCube_vert:up,backgroundCube_frag:hp,cube_vert:dp,cube_frag:fp,depth_vert:pp,depth_frag:mp,distanceRGBA_vert:gp,distanceRGBA_frag:xp,equirect_vert:yp,equirect_frag:vp,linedashed_vert:_p,linedashed_frag:Ap,meshbasic_vert:bp,meshbasic_frag:Mp,meshlambert_vert:wp,meshlambert_frag:Sp,meshmatcap_vert:Ep,meshmatcap_frag:Tp,meshnormal_vert:Rp,meshnormal_frag:Cp,meshphong_vert:Lp,meshphong_frag:Pp,meshphysical_vert:Ip,meshphysical_frag:Dp,meshtoon_vert:Np,meshtoon_frag:Fp,points_vert:Op,points_frag:Up,shadow_vert:Bp,shadow_frag:kp,sprite_vert:zp,sprite_frag:Vp},fe={common:{diffuse:{value:new Se(16777215)},opacity:{value:1},map:{value:null},uvTransform:{value:new Ot},uv2Transform:{value:new Ot},alphaMap:{value:null},alphaTest:{value:0}},specularmap:{specularMap:{value:null}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1}},emissivemap:{emissiveMap:{value:null}},bumpmap:{bumpMap:{value:null},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalScale:{value:new we(1,1)}},displacementmap:{displacementMap:{value:null},displacementScale:{value:1},displacementBias:{value:0}},roughnessmap:{roughnessMap:{value:null}},metalnessmap:{metalnessMap:{value:null}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new Se(16777215)},opacity:{value:1},center:{value:new we(.5,.5)},rotation:{value:0},map:{value:null},alphaMap:{value:null},alphaTest:{value:0},uvTransform:{value:new Ot}}},cn={basic:{uniforms:Ft([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:Ue.meshbasic_vert,fragmentShader:Ue.meshbasic_frag},lambert:{uniforms:Ft([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Se(0)}}]),vertexShader:Ue.meshlambert_vert,fragmentShader:Ue.meshlambert_frag},phong:{uniforms:Ft([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Se(0)},specular:{value:new Se(1118481)},shininess:{value:30}}]),vertexShader:Ue.meshphong_vert,fragmentShader:Ue.meshphong_frag},standard:{uniforms:Ft([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new Se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ue.meshphysical_vert,fragmentShader:Ue.meshphysical_frag},toon:{uniforms:Ft([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new Se(0)}}]),vertexShader:Ue.meshtoon_vert,fragmentShader:Ue.meshtoon_frag},matcap:{uniforms:Ft([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:Ue.meshmatcap_vert,fragmentShader:Ue.meshmatcap_frag},points:{uniforms:Ft([fe.points,fe.fog]),vertexShader:Ue.points_vert,fragmentShader:Ue.points_frag},dashed:{uniforms:Ft([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ue.linedashed_vert,fragmentShader:Ue.linedashed_frag},depth:{uniforms:Ft([fe.common,fe.displacementmap]),vertexShader:Ue.depth_vert,fragmentShader:Ue.depth_frag},normal:{uniforms:Ft([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:Ue.meshnormal_vert,fragmentShader:Ue.meshnormal_frag},sprite:{uniforms:Ft([fe.sprite,fe.fog]),vertexShader:Ue.sprite_vert,fragmentShader:Ue.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ue.background_vert,fragmentShader:Ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Ue.backgroundCube_vert,fragmentShader:Ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ue.cube_vert,fragmentShader:Ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ue.equirect_vert,fragmentShader:Ue.equirect_frag},distanceRGBA:{uniforms:Ft([fe.common,fe.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ue.distanceRGBA_vert,fragmentShader:Ue.distanceRGBA_frag},shadow:{uniforms:Ft([fe.lights,fe.fog,{color:{value:new Se(0)},opacity:{value:1}}]),vertexShader:Ue.shadow_vert,fragmentShader:Ue.shadow_frag}};cn.physical={uniforms:Ft([cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatNormalScale:{value:new we(1,1)},clearcoatNormalMap:{value:null},iridescence:{value:0},iridescenceMap:{value:null},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},sheen:{value:0},sheenColor:{value:new Se(0)},sheenColorMap:{value:null},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},transmission:{value:0},transmissionMap:{value:null},transmissionSamplerSize:{value:new we},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},attenuationDistance:{value:0},attenuationColor:{value:new Se(0)},specularIntensity:{value:1},specularIntensityMap:{value:null},specularColor:{value:new Se(1,1,1)},specularColorMap:{value:null}}]),vertexShader:Ue.meshphysical_vert,fragmentShader:Ue.meshphysical_frag};Js={r:0,b:0,g:0};fn=class extends oi{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,a=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ti=4,Vc=[.125,.215,.35,.446,.526,.582],Jn=20,vo=new fn,Hc=new Se,_o=null,Qn=(1+Math.sqrt(5))/2,Si=1/Qn,Gc=[new D(1,1,1),new D(-1,1,1),new D(1,1,-1),new D(-1,1,-1),new D(0,Qn,Si),new D(0,Qn,-Si),new D(Si,0,Qn),new D(-Si,0,Qn),new D(Qn,Si,0),new D(-Qn,Si,0)],Bi=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){_o=this._renderer.getRenderTarget(),this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,i,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(_o),e.scissorTest=!1,$s(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ii||e.mapping===Di?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),_o=this._renderer.getRenderTarget();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:it,minFilter:it,generateMipmaps:!1,type:ps,format:Wt,encoding:si,depthBuffer:!1},i=Wc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wc(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=jp(s)),this._blurMaterial=Kp(s,e,t)}return i}_compileMaterial(e){let t=new tt(this._lodPlanes[0],e);this._renderer.compile(t,vo)}_sceneToCubeUV(e,t,n,i){let o=new ct(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(Hc),u.toneMapping=Sn,u.autoClear=!1;let m=new At({name:"PMREM.Background",side:Ut,depthWrite:!1,depthTest:!1}),g=new tt(new ri,m),p=!1,f=e.background;f?f.isColor&&(m.color.copy(f),e.background=null,p=!0):(m.color.copy(Hc),p=!0);for(let x=0;x<6;x++){let _=x%3;_===0?(o.up.set(0,c[x],0),o.lookAt(l[x],0,0)):_===1?(o.up.set(0,0,c[x]),o.lookAt(0,l[x],0)):(o.up.set(0,c[x],0),o.lookAt(0,0,l[x]));let y=this._cubeSize;$s(i,_*y,x>2?y:0,y,y),u.setRenderTarget(i),p&&u.render(g,o),u.render(e,o)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=h,e.background=f}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Ii||e.mapping===Di;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qc());let s=i?this._cubemapMaterial:this._equirectMaterial,a=new tt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let c=this._cubeSize;$s(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,vo)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let s=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),a=Gc[(i-1)%Gc.length];this._blur(e,i-1,i,s,a)}t.autoClear=n}_blur(e,t,n,i,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",s),this._halfBlur(a,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new tt(this._lodPlanes[i],l),d=l.uniforms,m=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*Jn-1),p=s/g,f=isFinite(s)?1+Math.floor(u*p):Jn;f>Jn&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${Jn}`);let x=[],_=0;for(let I=0;I<Jn;++I){let v=I/p,T=Math.exp(-v*v/2);x.push(T),I===0?_+=T:I<f&&(_+=2*T)}for(let I=0;I<x.length;I++)x[I]=x[I]/_;d.envMap.value=e.texture,d.samples.value=f,d.weights.value=x,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-n;let A=this._sizeLods[i],b=3*A*(i>y-Ti?i-y+Ti:0),C=4*(this._cubeSize-A);$s(t,b,C,3*A,2*A),c.setRenderTarget(t),c.render(h,vo)}};kl=new ut,zl=new lr,Vl=new Po,Hl=new fr,Xc=[],jc=[],Kc=new Float32Array(16),Zc=new Float32Array(9),Qc=new Float32Array(4);No=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.setValue=wm(t.type)}},Fo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.size=t.size,this.setValue=Wm(t.type)}},Oo=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let o=i[s];o.setValue(e,t[o.id],n)}}},Ao=/(\w+)(\])?(\[|\.)?/g;Pi=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,35718);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i),a=e.getUniformLocation(t,s.name);qm(s,a,this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let a=e[i];a.id in t&&n.push(a)}return n}};Ym=0;eg=/^[ \t]*#include +<([\w\d./]+)>/gm;ng=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;ug=0,Bo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ko(e),t.set(e,n)),n}},ko=class{constructor(e){this.id=ug++,this.code=e,this.usedTimes=0}};xg=0;zo=class extends Lt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Vo=class extends Lt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.referencePosition=new D,this.nearDistance=1,this.farDistance=1e3,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.referencePosition.copy(e.referencePosition),this.nearDistance=e.nearDistance,this.farDistance=e.farDistance,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Ag=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bg=`uniform sampler2D shadow_pass;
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
}`;Ho=class extends ct{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},qt=class extends ot{constructor(){super(),this.isGroup=!0,this.type="Group"}},Tg={type:"move"},ds=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let p of e.hand.values()){let f=t.getJointPose(p,n),x=this._getHandJoint(l,p);f!==null&&(x.matrix.fromArray(f.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.jointRadius=f.radius),x.visible=f!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),m=.02,g=.005;l.inputState.pinching&&d>m+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=m-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Tg)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new qt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Go=class extends ut{constructor(e,t,n,i,s,a,o,c,l,u){if(u=u!==void 0?u:ei,u!==ei&&u!==Ni)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===ei&&(n=$n),n===void 0&&u===Ni&&(n=Ci),super(null,i,s,a,o,c,u,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:nt,this.minFilter=c!==void 0?c:nt,this.flipY=!1,this.generateMipmaps=!1}},Wo=class extends hn{constructor(e,t){super();let n=this,i=null,s=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,d=null,m=null,g=null,p=t.getContextAttributes(),f=null,x=null,_=[],y=[],A=new Set,b=new Map,C=new ct;C.layers.enable(1),C.viewport=new Qe;let I=new ct;I.layers.enable(2),I.viewport=new Qe;let v=[C,I],T=new Ho;T.layers.enable(1),T.layers.enable(2);let U=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(P){let q=_[P];return q===void 0&&(q=new ds,_[P]=q),q.getTargetRaySpace()},this.getControllerGrip=function(P){let q=_[P];return q===void 0&&(q=new ds,_[P]=q),q.getGripSpace()},this.getHand=function(P){let q=_[P];return q===void 0&&(q=new ds,_[P]=q),q.getHandSpace()};function ee(P){let q=y.indexOf(P.inputSource);if(q===-1)return;let se=_[q];se!==void 0&&se.dispatchEvent({type:P.type,data:P.inputSource})}function z(){i.removeEventListener("select",ee),i.removeEventListener("selectstart",ee),i.removeEventListener("selectend",ee),i.removeEventListener("squeeze",ee),i.removeEventListener("squeezestart",ee),i.removeEventListener("squeezeend",ee),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",O);for(let P=0;P<_.length;P++){let q=y[P];q!==null&&(y[P]=null,_[P].disconnect(q))}U=null,j=null,e.setRenderTarget(f),m=null,d=null,h=null,i=null,x=null,ne.stop(),n.isPresenting=!1,n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(P){s=P,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(P){o=P,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(P){l=P},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(P){if(i=P,i!==null){if(f=e.getRenderTarget(),i.addEventListener("select",ee),i.addEventListener("selectstart",ee),i.addEventListener("selectend",ee),i.addEventListener("squeeze",ee),i.addEventListener("squeezestart",ee),i.addEventListener("squeezeend",ee),i.addEventListener("end",z),i.addEventListener("inputsourceschange",O),p.xrCompatible!==!0&&await t.makeXRCompatible(),i.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let q={antialias:i.renderState.layers===void 0?p.antialias:!0,alpha:p.alpha,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(i,t,q),i.updateRenderState({baseLayer:m}),x=new Bt(m.framebufferWidth,m.framebufferHeight,{format:Wt,type:ni,encoding:e.outputEncoding,stencilBuffer:p.stencil})}else{let q=null,se=null,B=null;p.depth&&(B=p.stencil?35056:33190,q=p.stencil?Ni:ei,se=p.stencil?Ci:$n);let ue={colorFormat:32856,depthFormat:B,scaleFactor:s};h=new XRWebGLBinding(i,t),d=h.createProjectionLayer(ue),i.updateRenderState({layers:[d]}),x=new Bt(d.textureWidth,d.textureHeight,{format:Wt,type:ni,depthTexture:new Go(d.textureWidth,d.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:p.stencil,encoding:e.outputEncoding,samples:p.antialias?4:0});let le=e.properties.get(x);le.__ignoreDepthValues=d.ignoreDepthValues}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),ne.setContext(i),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}};function O(P){for(let q=0;q<P.removed.length;q++){let se=P.removed[q],B=y.indexOf(se);B>=0&&(y[B]=null,_[B].disconnect(se))}for(let q=0;q<P.added.length;q++){let se=P.added[q],B=y.indexOf(se);if(B===-1){for(let le=0;le<_.length;le++)if(le>=y.length){y.push(se),B=le;break}else if(y[le]===null){y[le]=se,B=le;break}if(B===-1)break}let ue=_[B];ue&&ue.connect(se)}}let L=new D,k=new D;function Q(P,q,se){L.setFromMatrixPosition(q.matrixWorld),k.setFromMatrixPosition(se.matrixWorld);let B=L.distanceTo(k),ue=q.projectionMatrix.elements,le=se.projectionMatrix.elements,he=ue[14]/(ue[10]-1),oe=ue[14]/(ue[10]+1),me=(ue[9]+1)/ue[5],Me=(ue[9]-1)/ue[5],J=(ue[8]-1)/ue[0],ce=(le[8]+1)/le[0],Re=he*J,Ne=he*ce,ke=B/(-J+ce),Te=ke*-J;q.matrixWorld.decompose(P.position,P.quaternion,P.scale),P.translateX(Te),P.translateZ(ke),P.matrixWorld.compose(P.position,P.quaternion,P.scale),P.matrixWorldInverse.copy(P.matrixWorld).invert();let Oe=he+ke,qe=oe+ke,xt=Re-Te,lt=Ne+(B-Te),E=me*oe/qe*Oe,M=Me*oe/qe*Oe;P.projectionMatrix.makePerspective(xt,lt,E,M,Oe,qe)}function V(P,q){q===null?P.matrixWorld.copy(P.matrix):P.matrixWorld.multiplyMatrices(q.matrixWorld,P.matrix),P.matrixWorldInverse.copy(P.matrixWorld).invert()}this.updateCamera=function(P){if(i===null)return;T.near=I.near=C.near=P.near,T.far=I.far=C.far=P.far,(U!==T.near||j!==T.far)&&(i.updateRenderState({depthNear:T.near,depthFar:T.far}),U=T.near,j=T.far);let q=P.parent,se=T.cameras;V(T,q);for(let ue=0;ue<se.length;ue++)V(se[ue],q);T.matrixWorld.decompose(T.position,T.quaternion,T.scale),P.matrix.copy(T.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale);let B=P.children;for(let ue=0,le=B.length;ue<le;ue++)B[ue].updateMatrixWorld(!0);se.length===2?Q(T,C,I):T.projectionMatrix.copy(C.projectionMatrix)},this.getCamera=function(){return T},this.getFoveation=function(){if(!(d===null&&m===null))return c},this.setFoveation=function(P){c=P,d!==null&&(d.fixedFoveation=P),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=P)},this.getPlanes=function(){return A};let X=null;function te(P,q){if(u=q.getViewerPose(l||a),g=q,u!==null){let se=u.views;m!==null&&(e.setRenderTargetFramebuffer(x,m.framebuffer),e.setRenderTarget(x));let B=!1;se.length!==T.cameras.length&&(T.cameras.length=0,B=!0);for(let ue=0;ue<se.length;ue++){let le=se[ue],he=null;if(m!==null)he=m.getViewport(le);else{let me=h.getViewSubImage(d,le);he=me.viewport,ue===0&&(e.setRenderTargetTextures(x,me.colorTexture,d.ignoreDepthValues?void 0:me.depthStencilTexture),e.setRenderTarget(x))}let oe=v[ue];oe===void 0&&(oe=new ct,oe.layers.enable(ue),oe.viewport=new Qe,v[ue]=oe),oe.matrix.fromArray(le.transform.matrix),oe.projectionMatrix.fromArray(le.projectionMatrix),oe.viewport.set(he.x,he.y,he.width,he.height),ue===0&&T.matrix.copy(oe.matrix),B===!0&&T.cameras.push(oe)}}for(let se=0;se<_.length;se++){let B=y[se],ue=_[se];B!==null&&ue!==void 0&&ue.update(B,q,l||a)}if(X&&X(P,q),q.detectedPlanes){n.dispatchEvent({type:"planesdetected",data:q.detectedPlanes});let se=null;for(let B of A)q.detectedPlanes.has(B)||(se===null&&(se=[]),se.push(B));if(se!==null)for(let B of se)A.delete(B),b.delete(B),n.dispatchEvent({type:"planeremoved",data:B});for(let B of q.detectedPlanes)if(!A.has(B))A.add(B),b.set(B,q.lastChangedTime),n.dispatchEvent({type:"planeadded",data:B});else{let ue=b.get(B);B.lastChangedTime>ue&&(b.set(B,B.lastChangedTime),n.dispatchEvent({type:"planechanged",data:B}))}}g=null}let ne=new Bl;ne.setAnimationLoop(te),this.setAnimationLoop=function(P){X=P},this.dispose=function(){}}};Object.defineProperties(En.prototype,{physicallyCorrectLights:{get:function(){return console.warn("THREE.WebGLRenderer: the property .physicallyCorrectLights has been removed. Set renderer.useLegacyLights instead."),!this.useLegacyLights},set:function(r){console.warn("THREE.WebGLRenderer: the property .physicallyCorrectLights has been removed. Set renderer.useLegacyLights instead."),this.useLegacyLights=!r}}});qo=class extends En{};qo.prototype.isWebGL1Renderer=!0;pr=class r{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Se(e),this.near=t,this.far=n}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",color:this.color.getHex(),near:this.near,far:this.far}}},Yt=class extends ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}get autoUpdate(){return console.warn("THREE.Scene: autoUpdate was renamed to matrixWorldAutoUpdate in r144."),this.matrixWorldAutoUpdate}set autoUpdate(e){console.warn("THREE.Scene: autoUpdate was renamed to matrixWorldAutoUpdate in r144."),this.matrixWorldAutoUpdate=e}},_s=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ro,this.updateRange={offset:0,count:-1},this.version=0,this.uuid=$t()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$t()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$t()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Nt=new D,As=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}setX(e,t){return this.normalized&&(t=Ze(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ze(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ze(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ze(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=wn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=wn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=wn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=wn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ze(t,this.array),n=Ze(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ze(t,this.array),n=Ze(n,this.array),i=Ze(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ze(t,this.array),n=Ze(n,this.array),i=Ze(i,this.array),s=Ze(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new rt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},cl=new D,ll=new Qe,ul=new Qe,Pg=new D,hl=new De,mr=class extends tt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new De,this.bindMatrixInverse=new De}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Qe,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode==="attached"?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode==="detached"?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}boneTransform(e,t){let n=this.skeleton,i=this.geometry;ll.fromBufferAttribute(i.attributes.skinIndex,e),ul.fromBufferAttribute(i.attributes.skinWeight,e),cl.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let a=ul.getComponent(s);if(a!==0){let o=ll.getComponent(s);hl.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Pg.copy(cl).applyMatrix4(hl),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},bs=class extends ot{constructor(){super(),this.isBone=!0,this.type="Bone"}},ai=class extends ut{constructor(e=null,t=1,n=1,i,s,a,o,c,l=nt,u=nt,h,d){super(null,a,o,c,l,u,i,s,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},dl=new De,Ig=new De,gr=class r{constructor(e=[],t=[]){this.uuid=$t(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.boneTextureSize=0,this.frame=-1,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new De)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new De;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:Ig;dl.multiplyMatrices(o,t[s]),dl.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Dl(e),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ai(t,e,e,Wt,In);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this.boneTextureSize=e,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],a=t[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new bs),this.bones.push(a),this.boneInverses.push(new De().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.5,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},Ms=class extends rt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},fl=new De,pl=new De,er=[],Dg=new De,ss=new tt,xr=class extends tt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ms(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.frustumCulled=!1;for(let i=0;i<n;i++)this.setMatrixAt(i,Dg)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let n=this.matrixWorld,i=this.count;if(ss.geometry=this.geometry,ss.material=this.material,ss.material!==void 0)for(let s=0;s<i;s++){this.getMatrixAt(s,fl),pl.multiplyMatrices(n,fl),ss.matrixWorld=pl,ss.raycast(e,er);for(let a=0,o=er.length;a<o;a++){let c=er[a];c.instanceId=s,c.object=this,t.push(c)}er.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ms(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}},ws=class extends Lt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Se(16777215),this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ml=new D,gl=new D,xl=new De,bo=new ys,tr=new tn,ki=class extends ot{constructor(e=new bt,t=new ws){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)ml.fromBufferAttribute(t,i-1),gl.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=ml.distanceTo(gl);e.setAttribute("lineDistance",new Rt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),tr.copy(n.boundingSphere),tr.applyMatrix4(i),tr.radius+=s,e.ray.intersectsSphere(tr)===!1)return;xl.copy(i).invert(),bo.copy(e.ray).applyMatrix4(xl);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=new D,u=new D,h=new D,d=new D,m=this.isLineSegments?2:1,g=n.index,f=n.attributes.position;if(g!==null){let x=Math.max(0,a.start),_=Math.min(g.count,a.start+a.count);for(let y=x,A=_-1;y<A;y+=m){let b=g.getX(y),C=g.getX(y+1);if(l.fromBufferAttribute(f,b),u.fromBufferAttribute(f,C),bo.distanceSqToSegment(l,u,d,h)>c)continue;d.applyMatrix4(this.matrixWorld);let v=e.ray.origin.distanceTo(d);v<e.near||v>e.far||t.push({distance:v,point:h.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}else{let x=Math.max(0,a.start),_=Math.min(f.count,a.start+a.count);for(let y=x,A=_-1;y<A;y+=m){if(l.fromBufferAttribute(f,y),u.fromBufferAttribute(f,y+1),bo.distanceSqToSegment(l,u,d,h)>c)continue;d.applyMatrix4(this.matrixWorld);let C=e.ray.origin.distanceTo(d);C<e.near||C>e.far||t.push({distance:C,point:h.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}},yl=new D,vl=new D,yr=class extends ki{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)yl.fromBufferAttribute(t,i),vl.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+yl.distanceTo(vl);e.setAttribute("lineDistance",new Rt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},vr=class extends ki{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ss=class extends Lt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Se(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},_l=new De,Yo=new ys,nr=new tn,ir=new D,zi=class extends ot{constructor(e=new bt,t=new Ss){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),nr.copy(n.boundingSphere),nr.applyMatrix4(i),nr.radius+=s,e.ray.intersectsSphere(nr)===!1)return;_l.copy(i).invert(),Yo.copy(e.ray).applyMatrix4(_l);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,h=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),m=Math.min(l.count,a.start+a.count);for(let g=d,p=m;g<p;g++){let f=l.getX(g);ir.fromBufferAttribute(h,f),Al(ir,f,c,i,e,t,this)}}else{let d=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let g=d,p=m;g<p;g++)ir.fromBufferAttribute(h,g),Al(ir,g,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};_r=class extends ut{constructor(e,t,n,i,s,a,o,c,l){super(e,t,n,i,s,a,o,c,l),this.isVideoTexture=!0,this.minFilter=a!==void 0?a:it,this.magFilter=s!==void 0?s:it,this.generateMipmaps=!1;let u=this;function h(){u.needsUpdate=!0,e.requestVideoFrameCallback(h)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(h)}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}},Ar=class extends ut{constructor(e,t,n,i,s,a,o,c,l){super(e,t,n,i,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},br=class extends Lt{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Se(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}},Fn=class extends Lt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pr,this.normalScale=new we(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},pn=class extends Fn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new we(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Et(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Se(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Se(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Se(1,1,1),this.specularColorMap=null,this._sheen=0,this._clearcoat=0,this._iridescence=0,this._transmission=0,this.setValues(e)}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Mr=class extends Lt{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Se(16777215),this.specular=new Se(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pr,this.normalScale=new we(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=ra,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},wr=class extends Lt{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Se(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pr,this.normalScale=new we(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.flatShading=e.flatShading,this.fog=e.fog,this}};On=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Xo=class extends On{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sc,endingEnd:Sc}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,a=e+1,o=i[s],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ec:s=e,o=2*t-n;break;case Tc:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ec:a=e,c=2*n-t;break;case Tc:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,m=this._weightNext,g=(n-t)/(i-t),p=g*g,f=p*g,x=-d*f+2*d*p-d*g,_=(1+d)*f+(-1.5-2*d)*p+(-.5+d)*g+1,y=(-1-m)*f+(1.5+m)*p+.5*g,A=m*f-m*p;for(let b=0;b!==o;++b)s[b]=x*a[u+b]+_*a[l+b]+y*a[c+b]+A*a[h+b];return s}},jo=class extends On{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(n-t)/(i-t),h=1-u;for(let d=0;d!==o;++d)s[d]=a[l+d]*h+a[c+d]*u;return s}},Ko=class extends On{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Xt=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=sr(t,this.TimeBufferType),this.values=sr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:sr(e.times,Array),values:sr(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ko(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new jo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Xo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Fi:t=this.InterpolantFactoryMethodDiscrete;break;case ii:t=this.InterpolantFactoryMethodLinear;break;case Qr:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fi;case this.InterpolantFactoryMethodLinear:return ii;case this.InterpolantFactoryMethodSmooth:return Qr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=Pn(n,s,a),this.values=Pn(this.values,s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(i!==void 0&&Gl(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=Pn(this.times),t=Pn(this.values),n=this.getValueSize(),i=this.getInterpolation()===Qr,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(i)c=!0;else{let h=o*n,d=h-n,m=h+n;for(let g=0;g!==n;++g){let p=t[h+g];if(p!==t[d+g]||p!==t[m+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*n,d=a*n;for(let m=0;m!==n;++m)t[d+m]=t[h+m]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=Pn(e,0,a),this.values=Pn(t,0,a*n)):(this.times=e,this.values=t),this}clone(){let e=Pn(this.times,0),t=Pn(this.values,0),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Xt.prototype.TimeBufferType=Float32Array;Xt.prototype.ValueBufferType=Float32Array;Xt.prototype.DefaultInterpolation=ii;Un=class extends Xt{};Un.prototype.ValueTypeName="bool";Un.prototype.ValueBufferType=Array;Un.prototype.DefaultInterpolation=Fi;Un.prototype.InterpolantFactoryMethodLinear=void 0;Un.prototype.InterpolantFactoryMethodSmooth=void 0;Sr=class extends Xt{};Sr.prototype.ValueTypeName="color";Bn=class extends Xt{};Bn.prototype.ValueTypeName="number";Zo=class extends On{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t),l=e*o;for(let u=l+o;l!==u;l+=4)Ct.slerpFlat(s,0,a,l-o,a,l,c);return s}},mn=class extends Xt{InterpolantFactoryMethodLinear(e){return new Zo(this.times,this.values,this.getValueSize(),e)}};mn.prototype.ValueTypeName="quaternion";mn.prototype.DefaultInterpolation=ii;mn.prototype.InterpolantFactoryMethodSmooth=void 0;kn=class extends Xt{};kn.prototype.ValueTypeName="string";kn.prototype.ValueBufferType=Array;kn.prototype.DefaultInterpolation=Fi;kn.prototype.InterpolantFactoryMethodLinear=void 0;kn.prototype.InterpolantFactoryMethodSmooth=void 0;zn=class extends Xt{};zn.prototype.ValueTypeName="vector";Er=class{constructor(e,t=-1,n,i=Ah){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=$t(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Og(n[a]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,a=n.length;s!==a;++s)t.push(Xt.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,a=[];for(let o=0;o<s;o++){let c=[],l=[];c.push((o+s-1)%s,o,(o+1)%s),l.push(0,1,0);let u=Ng(c);c=bl(c,1,u),l=bl(l,1,u),!i&&c[0]===0&&(c.push(s),l.push(l[0])),a.push(new Bn(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],u=l.name.match(s);if(u&&u.length>1){let h=u[1],d=i[h];d||(i[h]=d=[]),d.push(l)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,d,m,g,p){if(m.length!==0){let f=[],x=[];Wl(m,f,x,g),f.length!==0&&p.push(new h(d,f,x))}},i=[],s=e.name||"default",a=e.fps||30,o=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let d=l[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let m={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let p=0;p<d[g].morphTargets.length;p++)m[d[g].morphTargets[p]]=-1;for(let p in m){let f=[],x=[];for(let _=0;_!==d[g].morphTargets.length;++_){let y=d[g];f.push(y.time),x.push(y.morphTarget===p?1:0)}i.push(new Bn(".morphTargetInfluence["+p+"]",f,x))}c=m.length*a}else{let m=".bones["+t[h].name+"]";n(zn,m+".position",d,"pos",i),n(mn,m+".quaternion",d,"rot",i),n(zn,m+".scale",d,"scl",i)}}return i.length===0?null:new this(s,c,i,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};Vi={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},Qo=class{constructor(e,t,n){let i=this,s=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){o++,s===!1&&i.onStart!==void 0&&i.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,i.onProgress!==void 0&&i.onProgress(u,a,o),a===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let m=l[h],g=l[h+1];if(m.global&&(m.lastIndex=0),m.test(u))return g}return null}}},Ug=new Qo,Vn=class{constructor(e){this.manager=e!==void 0?e:Ug,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}},bn={},Jo=class extends Error{constructor(e,t){super(e),this.response=t}},Es=class extends Vn{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Vi.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(bn[e]!==void 0){bn[e].push({onLoad:t,onProgress:n,onError:i});return}bn[e]=[],bn[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=bn[e],h=l.body.getReader(),d=l.headers.get("Content-Length")||l.headers.get("X-File-Size"),m=d?parseInt(d):0,g=m!==0,p=0,f=new ReadableStream({start(x){_();function _(){h.read().then(({done:y,value:A})=>{if(y)x.close();else{p+=A.byteLength;let b=new ProgressEvent("progress",{lengthComputable:g,loaded:p,total:m});for(let C=0,I=u.length;C<I;C++){let v=u[C];v.onProgress&&v.onProgress(b)}x.enqueue(A),_()}})}}});return new Response(f)}else throw new Jo(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return l.json();default:if(o===void 0)return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),d=h&&h[1]?h[1].toLowerCase():void 0,m=new TextDecoder(d);return l.arrayBuffer().then(g=>m.decode(g))}}}).then(l=>{Vi.add(e,l);let u=bn[e];delete bn[e];for(let h=0,d=u.length;h<d;h++){let m=u[h];m.onLoad&&m.onLoad(l)}}).catch(l=>{let u=bn[e];if(u===void 0)throw this.manager.itemError(e),l;delete bn[e];for(let h=0,d=u.length;h<d;h++){let m=u[h];m.onError&&m.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}},$o=class extends Vn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Vi.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a;let o=xs("img");function c(){u(),Vi.add(e,this),t&&t(this),s.manager.itemEnd(e)}function l(h){u(),i&&i(h),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}},Hi=class extends Vn{constructor(e){super(e)}load(e,t,n,i){let s=new ut,a=new $o(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}},Gi=class extends ot{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Se(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Wi=class extends Gi{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ot.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Se(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Mo=new De,Ml=new D,wl=new D,Ts=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new we(512,512),this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vs,this._frameExtents=new we(1,1),this._viewportCount=1,this._viewports=[new Qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Ml.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ml),wl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wl),t.updateMatrixWorld(),Mo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Mo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ea=class extends Ts{constructor(){super(new ct(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=gs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Tr=class extends Gi{constructor(e,t,n=0,i=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ot.DEFAULT_UP),this.updateMatrix(),this.target=new ot,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new ea}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Sl=new De,rs=new D,wo=new D,ta=class extends Ts{constructor(){super(new ct(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new we(4,2),this._viewportCount=6,this._viewports=[new Qe(2,1,1,1),new Qe(0,1,1,1),new Qe(3,1,1,1),new Qe(1,1,1,1),new Qe(3,0,1,1),new Qe(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),rs.setFromMatrixPosition(e.matrixWorld),n.position.copy(rs),wo.copy(n.position),wo.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(wo),n.updateMatrixWorld(),i.makeTranslation(-rs.x,-rs.y,-rs.z),Sl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sl)}},qi=class extends Gi{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new ta}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},na=class extends Ts{constructor(){super(new fn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},nn=class extends Gi{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ot.DEFAULT_UP),this.updateMatrix(),this.target=new ot,this.shadow=new na}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Yi=class{static decodeText(e){if(typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Rr=class extends Vn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Vi.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a;let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){Vi.add(e,c),t&&t(c),s.manager.itemEnd(e)}).catch(function(c){i&&i(c),s.manager.itemError(e),s.manager.itemEnd(e)}),s.manager.itemStart(e)}},ua="\\[\\]\\.:\\/",Bg=new RegExp("["+ua+"]","g"),ha="[^"+ua+"]",kg="[^"+ua.replace("\\.","")+"]",zg=/((?:WC+[\/:])*)/.source.replace("WC",ha),Vg=/(WCOD+)?/.source.replace("WCOD",kg),Hg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ha),Gg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ha),Wg=new RegExp("^"+zg+Vg+Hg+Gg+"$"),qg=["material","materials","bones","map"],ia=class{constructor(e,t,n){let i=n||et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},et=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Bg,"")}static parseTrackName(e){let t=Wg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);qg.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.error("THREE.PropertyBinding: Trying to update node for track: "+this.path+" but it wasn't found.");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[i];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};et.Composite=ia;et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};et.prototype.GetterByBindingType=[et.prototype._getValue_direct,et.prototype._getValue_array,et.prototype._getValue_arrayElement,et.prototype._getValue_toArray];et.prototype.SetterByBindingTypeAndVersioning=[[et.prototype._setValue_direct,et.prototype._setValue_direct_setNeedsUpdate,et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[et.prototype._setValue_array,et.prototype._setValue_array_setNeedsUpdate,et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[et.prototype._setValue_arrayElement,et.prototype._setValue_arrayElement_setNeedsUpdate,et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[et.prototype._setValue_fromArray,et.prototype._setValue_fromArray_setNeedsUpdate,et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];F0=new Float32Array(1),ci=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Et(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"150"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="150")});function pa(r,e){if(e===Pl)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===Rs||e===Lr){let t=r.getIndex();if(t===null){let a=[],o=r.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);r.setIndex(a),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=t.count-2,i=[];if(e===Rs)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}var Xl=Fs(()=>{hi()});var eu={};Za(eu,{GLTFLoader:()=>xa});function Yg(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}function Kg(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new Fn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ln})),r.DefaultMaterial}function Ls(r,e,t){for(let n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Gn(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Zg(r,e,t){let n=!1,i=!1,s=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let a=[],o=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):r.attributes.position;a.push(d)}if(i){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):r.attributes.normal;o.push(d)}if(s){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):r.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],d=l[2];return n&&(r.morphAttributes.position=u),i&&(r.morphAttributes.normal=h),s&&(r.morphAttributes.color=d),r.morphTargetsRelative=!0,r})}function Qg(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Jg(r){let e=r.extensions&&r.extensions[Xe.KHR_DRACO_MESH_COMPRESSION],t;return e?t="draco:"+e.bufferView+":"+e.indices+":"+Ql(e.attributes):t=r.indices+":"+Ql(r.attributes)+":"+r.mode,t}function Ql(r){let e="",t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function ka(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function $g(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}function t0(r,e,t){let n=e.attributes,i=new en;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(i.set(new D(c[0],c[1],c[2]),new D(l[0],l[1],l[2])),o.normalized){let u=ka(ji[o.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new D,c=new D;for(let l=0,u=s.length;l<u;l++){let h=s[l];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],m=d.min,g=d.max;if(m!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(m[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(m[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(m[2]),Math.abs(g[2]))),d.normalized){let p=ka(ji[d.componentType]);c.multiplyScalar(p)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}r.boundingBox=i;let a=new tn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=a}function Jl(r,e,t){let n=e.attributes,i=[];function s(a,o){return t.getDependency("accessor",a).then(function(c){r.setAttribute(o,c)})}for(let a in n){let o=Ba[a]||a.toLowerCase();o in r.attributes||i.push(s(n[a],o))}if(e.indices!==void 0&&!r.index){let a=t.getDependency("accessor",e.indices).then(function(o){r.setIndex(o)});i.push(a)}return Gn(r,e),t0(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Zg(r,e.targets,t):r})}var xa,Xe,ya,va,_a,Aa,ba,Ma,wa,Sa,Ea,Ta,Ra,Ca,La,Pa,Ia,$l,Cs,jl,Da,Na,Fa,Oa,Nr,Xg,Ua,jt,ji,Kl,Zl,ma,Ba,Hn,jg,ga,e0,za,tu=Fs(()=>{hi();Xl();xa=class extends Vn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Aa(t)}),this.register(function(t){return new Ra(t)}),this.register(function(t){return new Ca(t)}),this.register(function(t){return new La(t)}),this.register(function(t){return new Ma(t)}),this.register(function(t){return new wa(t)}),this.register(function(t){return new Sa(t)}),this.register(function(t){return new Ea(t)}),this.register(function(t){return new _a(t)}),this.register(function(t){return new Ta(t)}),this.register(function(t){return new ba(t)}),this.register(function(t){return new ya(t)}),this.register(function(t){return new Pa(t)}),this.register(function(t){return new Ia(t)})}load(e,t,n,i){let s=this,a;this.resourcePath!==""?a=this.resourcePath:this.path!==""?a=this.path:a=Yi.extractUrlBase(e),this.manager.itemStart(e);let o=function(l){i?i(l):console.error(l),s.manager.itemError(e),s.manager.itemEnd(e)},c=new Es(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{s.parse(l,a,function(u){t(u),s.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s,a={},o={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===$l){try{a[Xe.KHR_BINARY_GLTF]=new Da(e)}catch(h){i&&i(h);return}s=JSON.parse(a[Xe.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new za(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);o[h.name]=h,a[h.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){let h=s.extensionsUsed[u],d=s.extensionsRequired||[];switch(h){case Xe.KHR_MATERIALS_UNLIT:a[h]=new va;break;case Xe.KHR_DRACO_MESH_COMPRESSION:a[h]=new Na(s,this.dracoLoader);break;case Xe.KHR_TEXTURE_TRANSFORM:a[h]=new Fa;break;case Xe.KHR_MESH_QUANTIZATION:a[h]=new Oa;break;default:d.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}};Xe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},ya=class{constructor(e){this.parser=e,this.name=Xe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],l,u=new Se(16777215);c.color!==void 0&&u.fromArray(c.color);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new nn(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new qi(u),l.distance=h;break;case"spot":l=new Tr(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Gn(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},va=class{constructor(){this.name=Xe.KHR_MATERIALS_UNLIT}getMaterialType(){return At}extendParams(e,t,n){let i=[];e.color=new Se(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let a=s.baseColorFactor;e.color.fromArray(a),e.opacity=a[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,Ve))}return Promise.all(i)}},_a=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},Aa=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new we(o,o)}return Promise.all(s)}},ba=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(s)}},Ma=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new Se(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=i.extensions[this.name];return a.sheenColorFactor!==void 0&&t.sheenColor.fromArray(a.sheenColorFactor),a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Ve)),a.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(s)}},wa=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(s)}},Sa=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Se(o[0],o[1],o[2]),Promise.all(s)}},Ea=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},Ta=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new Se(o[0],o[1],o[2]),a.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Ve)),Promise.all(s)}},Ra=class{constructor(e){this.parser=e,this.name=Xe.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}},Ca=class{constructor(e){this.parser=e,this.name=Xe.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},La=class{constructor(e){this.parser=e,this.name=Xe.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Pa=class{constructor(e){this.name=Xe.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let c=i.byteOffset||0,l=i.byteLength||0,u=i.count,h=i.byteStride,d=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,d,i.mode,i.filter).then(function(m){return m.buffer}):a.ready.then(function(){let m=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(m),u,h,d,i.mode,i.filter),m})})}else return null}},Ia=class{constructor(e){this.name=Xe.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==jt.TRIANGLES&&l.mode!==jt.TRIANGLE_STRIP&&l.mode!==jt.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(u=>(c[l]=u,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],d=l[0].count,m=[];for(let g of h){let p=new De,f=new D,x=new Ct,_=new D(1,1,1),y=new xr(g.geometry,g.material,d);for(let A=0;A<d;A++)c.TRANSLATION&&f.fromBufferAttribute(c.TRANSLATION,A),c.ROTATION&&x.fromBufferAttribute(c.ROTATION,A),c.SCALE&&_.fromBufferAttribute(c.SCALE,A),y.setMatrixAt(A,p.compose(f,x,_));for(let A in c)A!=="TRANSLATION"&&A!=="ROTATION"&&A!=="SCALE"&&g.geometry.setAttribute(A,c[A]);ot.prototype.copy.call(y,g),y.frustumCulled=!1,this.parser.assignFinalMaterial(y),m.push(y)}return u.isGroup?(u.clear(),u.add(...m),u):m[0]}))}},$l="glTF",Cs=12,jl={JSON:1313821514,BIN:5130562},Da=class{constructor(e){this.name=Xe.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Cs),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==$l)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Cs,s=new DataView(e,Cs),a=0;for(;a<i;){let o=s.getUint32(a,!0);a+=4;let c=s.getUint32(a,!0);if(a+=4,c===jl.JSON){let l=new Uint8Array(e,Cs+a,o);this.content=n.decode(l)}else if(c===jl.BIN){let l=Cs+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Na=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Xe.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let u in a){let h=Ba[u]||u.toLowerCase();o[h]=a[u]}for(let u in e.attributes){let h=Ba[u]||u.toLowerCase();if(a[u]!==void 0){let d=n.accessors[e.attributes[u]],m=ji[d.componentType];l[h]=m.name,c[h]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(u){return new Promise(function(h){i.decodeDracoFile(u,function(d){for(let m in d.attributes){let g=d.attributes[m],p=c[m];p!==void 0&&(g.normalized=p)}h(d)},o,l)})})}},Fa=class{constructor(){this.name=Xe.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return t.texCoord!==void 0&&console.warn('THREE.GLTFLoader: Custom UV sets in "'+this.name+'" extension not yet supported.'),t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Oa=class{constructor(){this.name=Xe.KHR_MESH_QUANTIZATION}},Nr=class extends On{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[s+a];return t}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,u=i-t,h=(n-t)/u,d=h*h,m=d*h,g=e*l,p=g-l,f=-2*m+3*d,x=m-d,_=1-f,y=x-d+h;for(let A=0;A!==o;A++){let b=a[p+A+o],C=a[p+A+c]*u,I=a[g+A+o],v=a[g+A]*u;s[A]=_*b+y*C+f*I+x*v}return s}},Xg=new Ct,Ua=class extends Nr{interpolate_(e,t,n,i){let s=super.interpolate_(e,t,n,i);return Xg.fromArray(s).normalize().toArray(s),s}},jt={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ji={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Kl={9728:nt,9729:it,9984:or,9985:aa,9986:cs,9987:un},Zl={33071:Ht,33648:fs,10497:ti},ma={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ba={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv2",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Hn={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},jg={CUBICSPLINE:void 0,LINEAR:ii,STEP:Fi},ga={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};e0=new De,za=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Yg,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=!1,s=-1;typeof navigator<"u"&&(n=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,i=navigator.userAgent.indexOf("Firefox")>-1,s=i?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap>"u"||n||i&&s<98?this.textureLoader=new Hi(this.options.manager):this.textureLoader=new Rr(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Es(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};Ls(s,o,i),Gn(o,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){let a=t[i].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),s=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,u]of a.children.entries())s(u,o.children[l])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Xe.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,a){n.load(Yi.resolveURL(t.uri,i.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=ma[i.type],o=ji[i.componentType],c=i.normalized===!0,l=new o(i.count*a);return Promise.resolve(new rt(l,a,c))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(a){let o=a[0],c=ma[i.type],l=ji[i.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,d=i.byteOffset||0,m=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,p,f;if(m&&m!==h){let x=Math.floor(d/m),_="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+x+":"+i.count,y=t.cache.get(_);y||(p=new l(o,x*m,i.count*m/u),y=new _s(p,m/u),t.cache.add(_,y)),f=new As(y,c,d%m/u,g)}else o===null?p=new l(i.count*c):p=new l(o,d,i.count*c),f=new rt(p,c,g);if(i.sparse!==void 0){let x=ma.SCALAR,_=ji[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,A=i.sparse.values.byteOffset||0,b=new _(a[1],y,i.sparse.count*x),C=new l(a[2],A,i.sparse.count*c);o!==null&&(f=new rt(f.array.slice(),f.itemSize,f.normalized));for(let I=0,v=b.length;I<v;I++){let T=b[I];if(f.setX(T,C[I*c]),c>=2&&f.setY(T,C[I*c+1]),c>=3&&f.setZ(T,C[I*c+2]),c>=4&&f.setW(T,C[I*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return f})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,a=t.images[s],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,n){let i=this,s=this.json,a=s.textures[e],o=s.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"";let d=(s.samplers||{})[a.sampler]||{};return u.magFilter=Kl[d.magFilter]||it,u.minFilter=Kl[d.minFilter]||un,u.wrapS=Zl[d.wrapS]||ti,u.wrapT=Zl[d.wrapT]||ti,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let a=i.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(h){l=!0;let d=new Blob([h],{type:a.mimeType});return c=o.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(h){return new Promise(function(d,m){let g=d;t.isImageBitmapLoader===!0&&(g=function(p){let f=new ut(p);f.needsUpdate=!0,d(f)}),t.load(Yi.resolveURL(h,s.path),g,void 0,m)})}).then(function(h){return l===!0&&o.revokeObjectURL(c),h.userData.mimeType=a.mimeType||$g(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord!=0&&!(t==="aoMap"&&n.texCoord==1)&&console.warn("THREE.GLTFLoader: Custom UV set "+n.texCoord+" for texture "+t+" not yet supported."),s.extensions[Xe.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Xe.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=s.associations.get(a);a=s.extensions[Xe.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,c)}}return i!==void 0&&(a.encoding=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Ss,Lt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new ws,Lt.prototype.copy.call(c,n),c.color.copy(n.color),this.cache.add(o,c)),n=c}if(i||s||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),s&&(c.vertexColors=!0),a&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}n.aoMap&&t.attributes.uv2===void 0&&t.attributes.uv!==void 0&&t.setAttribute("uv2",t.attributes.uv),e.material=n}getMaterialType(){return Fn}loadMaterial(e){let t=this,n=this.json,i=this.extensions,s=n.materials[e],a,o={},c=s.extensions||{},l=[];if(c[Xe.KHR_MATERIALS_UNLIT]){let h=i[Xe.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),l.push(h.extendParams(o,s,t))}else{let h=s.pbrMetallicRoughness||{};if(o.color=new Se(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;o.color.fromArray(d),o.opacity=d[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",h.baseColorTexture,Ve)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=Tt);let u=s.alphaMode||ga.OPAQUE;if(u===ga.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===ga.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==At&&(l.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new we(1,1),s.normalTexture.scale!==void 0)){let h=s.normalTexture.scale;o.normalScale.set(h,h)}return s.occlusionTexture!==void 0&&a!==At&&(l.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==At&&(o.emissive=new Se().fromArray(s.emissiveFactor)),s.emissiveTexture!==void 0&&a!==At&&l.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,Ve)),Promise.all(l).then(function(){let h=new a(o);return s.name&&(h.name=s.name),Gn(h,s),t.associations.set(h,{materials:e}),s.extensions&&Ls(i,h,s),h})}createUniqueName(e){let t=et.sanitizeNodeName(e||""),n=t;for(let i=1;this.nodeNamesUsed[n];++i)n=t+"_"+i;return this.nodeNamesUsed[n]=!0,n}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function s(o){return n[Xe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Jl(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],u=Jg(l),h=i[u];if(h)a.push(h.promise);else{let d;l.extensions&&l.extensions[Xe.KHR_DRACO_MESH_COMPRESSION]?d=s(l):d=Jl(new bt,l,t),i[u]={primitive:l,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,s=n.meshes[e],a=s.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let u=a[c].material===void 0?Kg(this.cache):this.getDependency("material",a[c].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let m=0,g=u.length;m<g;m++){let p=u[m],f=a[m],x,_=l[m];if(f.mode===jt.TRIANGLES||f.mode===jt.TRIANGLE_STRIP||f.mode===jt.TRIANGLE_FAN||f.mode===void 0)x=s.isSkinnedMesh===!0?new mr(p,_):new tt(p,_),x.isSkinnedMesh===!0&&x.normalizeSkinWeights(),f.mode===jt.TRIANGLE_STRIP?x.geometry=pa(x.geometry,Lr):f.mode===jt.TRIANGLE_FAN&&(x.geometry=pa(x.geometry,Rs));else if(f.mode===jt.LINES)x=new yr(p,_);else if(f.mode===jt.LINE_STRIP)x=new ki(p,_);else if(f.mode===jt.LINE_LOOP)x=new vr(p,_);else if(f.mode===jt.POINTS)x=new zi(p,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+f.mode);Object.keys(x.geometry.morphAttributes).length>0&&Qg(x,s),x.name=t.createUniqueName(s.name||"mesh_"+e),Gn(x,s),f.extensions&&Ls(i,x,f),t.assignFinalMaterial(x),h.push(x)}for(let m=0,g=h.length;m<g;m++)t.associations.set(h[m],{meshes:e,primitives:m});if(h.length===1)return h[0];let d=new qt;t.associations.set(d,{meshes:e});for(let m=0,g=h.length;m<g;m++)d.add(h[m]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new ct(It.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new fn(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Gn(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),a=i,o=[],c=[];for(let l=0,u=a.length;l<u;l++){let h=a[l];if(h){o.push(h);let d=new De;s!==null&&d.fromArray(s.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new gr(o,c)})}loadAnimation(e){let n=this.json.animations[e],i=[],s=[],a=[],o=[],c=[];for(let l=0,u=n.channels.length;l<u;l++){let h=n.channels[l],d=n.samplers[h.sampler],m=h.target,g=m.node,p=n.parameters!==void 0?n.parameters[d.input]:d.input,f=n.parameters!==void 0?n.parameters[d.output]:d.output;i.push(this.getDependency("node",g)),s.push(this.getDependency("accessor",p)),a.push(this.getDependency("accessor",f)),o.push(d),c.push(m)}return Promise.all([Promise.all(i),Promise.all(s),Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],d=l[2],m=l[3],g=l[4],p=[];for(let x=0,_=u.length;x<_;x++){let y=u[x],A=h[x],b=d[x],C=m[x],I=g[x];if(y===void 0)continue;y.updateMatrix();let v;switch(Hn[I.path]){case Hn.weights:v=Bn;break;case Hn.rotation:v=mn;break;case Hn.position:case Hn.scale:default:v=zn;break}let T=y.name?y.name:y.uuid,U=C.interpolation!==void 0?jg[C.interpolation]:ii,j=[];Hn[I.path]===Hn.weights?y.traverse(function(z){z.morphTargetInfluences&&j.push(z.name?z.name:z.uuid)}):j.push(T);let ee=b.array;if(b.normalized){let z=ka(ee.constructor),O=new Float32Array(ee.length);for(let L=0,k=ee.length;L<k;L++)O[L]=ee[L]*z;ee=O}for(let z=0,O=j.length;z<O;z++){let L=new v(j[z]+"."+Hn[I.path],A.array,ee,U);C.interpolation==="CUBICSPLINE"&&(L.createInterpolant=function(Q){let V=this instanceof mn?Ua:Nr;return new V(this.times,this.values,this.getValueSize()/3,Q)},L.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0),p.push(L)}}let f=n.name?n.name:"animation_"+e;return new Er(f,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let a=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=i.weights.length;c<l;c++)o.morphTargetInfluences[c]=i.weights[c]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),a=[],o=i.children||[];for(let l=0,u=o.length;l<u;l++)a.push(n.getDependency("node",o[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(a),c]).then(function(l){let u=l[0],h=l[1],d=l[2];d!==null&&u.traverse(function(m){m.isSkinnedMesh&&m.bind(d,e0)});for(let m=0,g=h.length;m<g;m++)u.add(h[m]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],a=s.name?i.createUniqueName(s.name):"",o=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),s.camera!==void 0&&o.push(i.getDependency("camera",s.camera).then(function(l){return i._getNodeRef(i.cameraCache,s.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let u;if(s.isBone===!0?u=new bs:l.length>1?u=new qt:l.length===1?u=l[0]:u=new ot,u!==l[0])for(let h=0,d=l.length;h<d;h++)u.add(l[h]);if(s.name&&(u.userData.name=s.name,u.name=a),Gn(u,s),s.extensions&&Ls(n,u,s),s.matrix!==void 0){let h=new De;h.fromArray(s.matrix),u.applyMatrix4(h)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);return i.associations.has(u)||i.associations.set(u,{}),i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,s=new qt;n.name&&(s.name=i.createUniqueName(n.name)),Gn(s,n),n.extensions&&Ls(t,s,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(i.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let u=0,h=c.length;u<h;u++)s.add(c[u]);let l=u=>{let h=new Map;for(let[d,m]of i.associations)(d instanceof Lt||d instanceof ut)&&h.set(d,m);return u.traverse(d=>{let m=i.associations.get(d);m!=null&&h.set(d,m)}),h};return i.associations=l(s),s})}}});var nu={};Za(nu,{default:()=>n0});var n0,iu=Fs(()=>{n0="data:image/jpeg;base64,/9j//gAQTGF2YzYyLjExLjEwMAD/2wBDAAgEBAQEBAUFBQUFBQYGBgYGBgYGBgYGBgYHBwcICAgHBwcGBgcHCAgICAkJCQgICAgJCQoKCgwMCwsODg4RERT/xACVAAADAQEBAQEAAAAAAAAAAAADAgEABAUGBwEBAQEBAQEAAAAAAAAAAAAAAAECAwQFEAADAAMAAQEGAgYKAgEFAQAAAQISAxEEBQYhMRNhUUEicYGhB5EU0VKxwUIjcmIyopKC4RWywlNDJBEBAQEBAAEDAwQCAgMBAQAAAAERAgMEEiExQVFhcZGBIkKxMlIToQVD/8AAEQgCAAIAAwESAAISAAMSAP/aAAwDAQACEQMRAD8A/OCEFFIAFIAFIAFIAFIAFIAFIAFIAFIAFIAFIAFIAFIAFIAFIAFIAFIAFLq1bd1qNUVsp/CYl03+hIJbn3BD2/S/YH1/1HGr1LxNb48tz5XPpK6+/R8K59eo45/X9hqeLq/o8Q++9L/dd6XoxrzNm3y6Xxn/AIa3/wCq9/7To8/Xqer9Phl0nh5n1+XwUa9m2sdcVb+0S6f8Efrvp/s96b4EpeN4mnVz4NQsv/J+/wDaei/DyXvrr61zdpzJ9I/NPB9kPaH1DnyvB2RL+F7fyT+33/sP1qPE+h6evN4+fu8uuU46v2dn594P7qvP2cfl+Xr1feNcu3+qvh+w/Rp8X6Hfr1U+0cNc54b966PkPD/db6HpX+c/I8l/7qxX/Th9nPjL7HS+p7v4jkzPFz+7TwfF9jPQfFS+X6f4758HcK3/ABrrPoZ8f6G75e796wk45n2V5un0vx9K5r064X2mEv7j1V45r3VDBwT4aX4HorR9BqA4V4v0O9aCoK4l4q+x3rSVAca8b6Hb8n6FAcf8t9Dt+SEBxfy30O35JUBwvxvodvySoDz34q+x3vSUB5z8T6He9CAg82vDT/A9F6PoNQHkbvTNG1cvVFr7VKZ6j8c1Oqhg+c8r2O9C8rvzPT/H9/xcwpf8Z959C/HNTy9z/asJ7Ob9or4rzP3X+hbu/J+f4z/23kv+/T7KvGOs9T3P1cmb4uf2afm3m/uq8yOvxPMjZ9p2Ti//ACT5+w/RK8X6Honqp948+ud8N+1dH5H53sX7ReB134dbJX+LU85/uZ+r34n0PVz5vHfvn7vNrjfH1Ps7PxXZq26ax2Ret/a5cv8Aakfrvneg+n+cmvI8XTt7+NQu/wAfiezZfo8k76n0tcHe8y/Z+QH3/qf7sfSPIyrxa2eJX4JPPWv/AFfv/aet5+fU9z6/Lg63xc39HwB7vqn7vvXfT+1qifL1r8db5fPrL/u6ehz59Rx19fhyavi6n6vCG3aN/j3hu1Xqpf4bly/4M6JLL9LrJlhSFAUgAUgAUgAUgAUgAUgAUgAUgAUgAUgAUgAUgAUgAUgAUgAUgAUgAYgAUgAUgAUgAUgAUgAUgAUgAUgAUgAUgAUgAUgAUgAU6PTvSvP9V3LV4mi9r772l+Sf018EE6754m24E5vX0c59r6F+7TRrx2+pX8+vj8mPdrX6X8X/AGFcPJ6m3/r8f8jpz4fy+T9O9I9R9V2KPE8fZt+9Jchfpp+5H6x4Ppfj+JrnXo1RqhfCYlJfsO3XfPH1ryXq36/LnOb19I75I+P9G/dg6x2ep7/r8nT/AGO/6D7zV430O3fqv/Gf3XDXPnw/l1eZ6X7N+memQp8XxdWv/dinT+rb9/T29ej6GuvJ119bawzOZPpGnNr8X6HdGkuoYAa/G+h2TqKgAx4/0OqdZdQAZ0nQoKiLgU6Q6kqIoa1BlJUANawqkoBFrCcABMAnAATAcAEwHABcBgoFwGIYBcBgYBcBgYBMBwATAcAB4BOAAJ6wnAaAL1hXIAAeoNiEBzVpDuSoDlrQdDgqA4r8c6q1lQHBfjfQ7K1FQHmbPF+h3XpKmg8H1L2f9P8AUYceV42ran+LlZfx+J7F6DfPfXP0rKXmX6xX596z+7CHls9N3vW//wBW33z+ql7z7rZ4y+x249Vf9pv7OOufXh/Do/HPUvRfU/Sbc+X496/f7q52H+il7j9Y8z07T5EVG3VGyX7nNSmn/E9fPk57+leWWx57zefrHox+On3Hrv7tvE8jLb6fX8rs97+W/fqf6Pxn9XuPY4cep6n/AG+Z/wDXndOvDL9Ph8OdPqfo3qPpG16/L0Vr+187FfVV8Duzx5Oe58VzXrm8/WOYhoQUgAUgAUgAUgAUgAUgAUgAUgAUgAUgAUgAUgAUgAYgAUgAUgAUgAUgAUgAUgAUgAUgAUgAUgAU7fRfZ/1H1zdh42vkJ/n217on9f4v6IM+Ty8eOfP8C88dd/Rx69ezdc69cVsunxTKbb/Uj9J9nPZD0/0WJqIW3e1+bfa/N/6/1Uatk+ryeTzdeS/p+EduPHOf3/L572d/d1v8nDf6p3VHxXjz/wA3/rf4foR9/p8fn4HXyepz44/l59Y48O/PX8OuOT030jxPA0zq8bTGqF+Ernfq/u/qz1NWk111ertuskkn0ULV4/DsjUNEUPXo+h0xARFLGrgaZKiKWdYVIuogkyOkVBWUjFEVkioCFZIqACowAVGACk6AFMAGMVAYxUVFIXTVRSF1NDVIXUBSF1A1SDTVTVIE1UYxUVGMVAYwAYgAYwARkACNFYAK0VgFhHIzAihVA7QRFArWFaKiDlvUHqSoK4tmhfY6agqIrztvjnZeouiK8Xz/AEvx/M1Vq36p2xS980unp7NJqdWXZWdSyX6q/O/aL93N68t/pT6ve349P/7H/cz7rd4/Tv4/U/bv+XDXLvw/+P8ADpj8a36N3jba1borXcvjmlxo/S/aD2V9P9Z1tbtajbz8m6Vy5f8Aevoz2yyzZ8vL4/L1478X+nnsx364nX1fmR6Hrvs16j6Fta3Q71N/k3Svyv8AT9n+k9bHj8vPknx9fw4L3x1y88hsQUgAUgEVSABSABSABSABSABSABSABSABDABjABjABjABjABjABjABjABjLrfF7wAx9V7I+xL2uPO9Rj3e6tXjtf9r/uQcPP6j/Xj+6Onj8X36/hyey/sX5Hq9R5HlqtPi96l8L2/o+y+p+g+N40xKSlJL3JJcSNeb1E4+Ofm/wDDzanj8V6+b9HYP030zx/C0xp8fVOqJXFMrh6OnSXrq9XbWdSST6KmnQdWvWVkE16g8SVAaICSioDTI6RQGSKgAqRUAFRkAFRgAYnSoCm6UBekAim6L0CLhkToEXDdF6BA3SdABui9ABuk6ADdF6ADdF6ADC9ABhegA3RcgAbovQAvSdAC9F6AF6ToAXovQAvSdAGL0UAqkAisboAZk6EBDABGboAK0UAEaKwAHUjtAAC4CVIAcmzUHuAA8/do+h07NZUFeP5/p+nydVat2udkUmnNLqPQ3aumpbPmM6zZqvzX2o9iN3pzvyfAmtvj/Gta996/qvvP9h975Pjqurh6fD6mdfHXxfy8+uPk8WfPP0dn5B8D672t9ilXzPN9Pjlrr2aF8K+7n6/Q9zz+D1Gf49/T7V5nXy+L78/w+QLSctqk017mn8UegchDABjABjABjABjABjABjABjABDABjABjABjABjABjABjABUm3xfE+o9jPZTNx6h5sfXRqpf96X9iDz+p9R/pz/AHR08Xi/2v8AQvsb7H44ef58dv3Vp00v+P2ql9/sj6/x9POD1HqN/wAeL+9efV8Xi/2v8Op/H0c4dWnXzhUTFPp1cDa4KgG1wEhAA0SNIIB5RkBFMjIAGRkVEFMUBUyAAxAAbpOgA3RQAbpOgA3RegA3SAA3RSoBidKgKTpUBem6VDBekKhgvSFRFXpCh8i9IA+RekAfIvSAPkXpAiKvSdKgN0nSoCk6VAUnSoC9F6VAXpOgBei9ACk6AF6KDQUgAYnQAzIAGMAEZmEArMwKEpFoCKFcjUgA59kBLQAcW7UH2SVAeZ5Gj4nVu1lQwfEe2HsgvKV+b4UKdyXdmtLi2r7r/d/afVeRp+J39P6j2/49fT/hx1y8vi35n1dX5HU1FOaTTT40/imfWe2Xsotivz/Djmxe/brlf81/WS+/3PfHn9N6jP8ADq/H2v4eV18vi3/KfV8kY9A5DGADGADGADGADGADGACGADGADGADG6AGN0AMdvoXo+71nzo0yua1ytt/hM/0v8Ax5vLPFxv3+w14+L31n2+7v9j/AGbfqm9eX5E//wCbXXuT/wD60v8A8V+J9r6b4OrxNGvTqlREJKUjHqfP7J7Z9b/8ebrq9W2r4fH7rt+jvJkyOjxdClJJcSSSS/BHTo1k1CRRdOsLqkuoAuuRoQ0ASEWQAeTSBA6MgAdERQDoVMAHJ0AG6L0CKbpCoimIVNQXpOlAMToAXpAAbovQAbpAAbovQAbpAAYgAUnQAbpAApgA3TABekADdMAGMAGIAFIAG6RgBekADdIAF6ToAbpOgBek6AG6QAL0gAYnQApOkAxeilQXF6ToEViNgBmK2AGZGACszIASjUAA7RaAoBska0VAce/WF2yVAeZ5OlNP3HTv1l1EsV+fe2fs3/JbK87xp/yrf+bCXuh/1l9GfY+f4mvfrvXslVNJqk/xTPV6bz+7/Dr6/avPLZdjh5vHn+U/t2s1+Wnoe0Xot+jea4Sb032tVfT+r+lHvc/B5Z5eP1n1eVry8ezr9Ps88x0GRjABjdADGADGACGADEACmADEAB9eu92ydcJ1V0plL4ts+h9hvRfmbH6hun3T+XSn9/xr+gWyTb9nn9Z5f/5z+yTXX0/j/wBr/T3fZf0SPSfCiOJ7b5W2vvX2/Qvget42vhy8/lvl737fSOdrfi49nOff7tj+Pr4G0yEJFF1SE1oACQiyVEUSTICB5ImVAETImUA6ZEwAdMiYEU6YqZUQOmKmU0D9F6AD9F6ADdJ0AGF6ADdJ0aIpukLqIpuilRAxAoGIAFMAFMRQUwAUwAZFADF4AEKAEKAELwAFK0AEZgAhmAEMRQQwAbpAAxCKCkCA3SF1BV6L0CKovQAvSdAC9FbAC9F6AFbF6DQVsVsIGM2RsAqNkbACNkbABaI2AC0agAFaLQBXNtkfYgiK4fI1ht0FRFfP+0Po+r1Tw9mml+b3vXX4zX4Hp+Tr+J18Xkvj7ln9ucY749/NjT8s8jRt8XfenasbinLR9J7ceidX/wBQ0z75/LuS/FfhX6j6HNnUln0rz+k8uX2X+nksvNyu3qPH/tP7fMGPSOIxAApgAxgAhAApAApAA6fTPB2epebq8aP8dfmf9Wfxf8D6L2I9K+T478zZP593ujq+EL+kz5e54+L08/rPL7uvZPpPr+68c+/qR29PxnPuv3/4fQem+Jr8XRr061yYlSl+g6fGg499Xq2361mukmTIsdWiR9MgAfUhtYQBYNJUASSSUAREQAOiJgQOmRMqAdMiZQDpipgA6YvQAfovQAfovQIp+i9LqIp+i9KiB+i9KmgfopQD9FTAByIAKZARTIiKIKioAKZABUVABUVBQYqQAbgyQBC8H4BUJiPwCoHwdoCoQrQFCtFZFAjK0QArMwAjMxQEZGAEMQFZsjADdFbACti9AC9FbCaC9F6VAxei9LqCr0VsCKvRegBeitgEVsVsCjNkbACNkYQEZGAVKI2VALRKABLNQAA2obYgA4t8hN0/EqA8rzvHjdrvXa7Npy190zo8mO9Nc2y7PskSzfgfm3rPp1+meft0P/j3LW/vL+B9J7Z+lfzXh/zET/maPzfVx+K/vPd4fJPJxL/Lz+k8vs7z7dPN5OPZ1Z/Dr5+Pdzv3j5Eh6xwFIAFIAGIAFIAHT6X4Veoedp8dfCq/M/tK+LPb9iPT+Rs8y177/Jr/ANK+LX6X/YZ8vf8A6+L1/Dh67yfM4n2+avj59/Un8uvpuPi9fn6PpfB0Rp1xErkzKlL6JBvHn4Hn6u3aldZMV1aJH0oVBXRrLrAA0EgACySQJVEREVEBEyJlAOmRMAHTFTAinTJ0CKZMnSoim6RMogZMnQAbpOgA/RegAyZOgA/RUwAdMVMQRTpkTKiB0RMoBkZAAyMgRCmRkUAyKkAFSKgoKkWUARUhgA3CpBQQbhMXQKNwmKBeFaIoEaGZAA2itAVCMrIqhGZkAKzUACszIUhCszAoVsjADMjYQGbFbAKvRWwA3SdAC9FbADdJ0AM2ToAbpGwgM2TpUFbpOgRWYrYEVmyMAIyNgArMwgEpkpgIpLJYAB2F2ABx75+I+5FRCvN8zUrmpa6mmmF8ifialxEqvzz1rwH6d6hu085Hctf+l/0fA9z219P+b40+VM/m0vlf6H/Qe/weT/2eOX+q4ei8nt79t+//AC8vl59ndjr6njed/D5gh6hwFIAGIAD6tdbtsa5XaulK/Wz0fZPw/wCY9SWxr8umcvh/ifw/gTqznm38OXre/b4s+/RJtk/Lp6fne9/D6v0nxJ8TxdOmfhEpfpf4v9bOnxp+B5fJ37+71fvWK78c+3mRXXoQ2lClFdOousIA8EgqQBYZJZQBZZJYAElipgARMiYEDpkRQDpkTABkyJgA3SJgRTdJ0CKZMnQIGTF6VAOL0qAdMnSgGTImADpipgARCpgARERUQOiJlAOjIQKU8mQVA6MgAZFRQDSWQIGRl8SwgKioANwoAQoAKysAEZWRQJRqIARlYpVCUaiAEZmACM1EosIVkoAI2RhARsVsCjNitgBmydADNi9AC9FbCArYvSoC9J0qAzI2AG6RsCjNk6AGZGwAjZGwAjZGwgJTFpgUSmRsAEtkpgAOzWAANqLsCA496+I25GkiK8z1Dx536dmql1XLl/rDeTPxNcdXmyz7JGepsxX555WivF8jbpr4xbn+j9h6fth4XyfNjyJXu2rj/wBU/wDwfR469/M6/McfReTeLz+Hk6nttn4b9TznU6/LyCHccxi6oe3ZGufjVKV+thOr7ebfxAk2yPqPZDxPk+B81r826sv1L3I9H07StGjVqS4oiZ/gjyet793lz/x+HHvr3dW/m16PTc5xv5b5mSR6Hjr4DaCVGoOrUXUAB9ZoAA0klgAWWLLKALLFTAAqYqYAETFTAAiZEwIp0xelRA6YvSoB+iplAP0iYAMmToAN0XoAP0VMAH6KmBA6ZEVAOmKmUARMVAARMiYAEkksqRASSSygCSRMqIUSWSWUARElliAJJEyiB0RMsQDonSgG6L0AGbF6AFYvQlBmRgBKYtMARGRsVFC0yUwAWiNhKELQtMCiUxaYSgjZKYFEbFbADNitgBmyNhAborYAXorYFF6K2BFVsnQA3SNgBmydADdFbACtithAZsVsArNitgBmxWwAlMWmAEpi0wAWiUyAB7CWwA59xdoAce9F3lgDwParw/5n07Y0u1rea/V8f2HoebqnZruK96qWn+s7ek79nln6/Dlzcsrn6jn3eO/p8t9TY+CH8rS/H8jbqfuwul+33fsPpJx17+OevzHjXqe3qz9XT7PeP/Meqafd1R23+r4ftO32P0fn37n/ALYX9rOfq+/b4b+vw5//AKHX/Xn+2vBz7vJP0+W/S8/9r/T6bxkXx18Dy1K7wjs0l0hBXTqZNYAdECywIDSxZZRQaWKmBARMiZUASWKmVAFTFTKAImKmADpipgARMVMCKdMVMCB+i9KgH6L0qAdMXpQD9FTAB0xUwAdMVMACJipgRRExUyogImKmUAWWLLAAssWWVEBZYssoAssWWVEUWWIqKIDJiKioAqoRUVEURUIqKIomQmQEXD9EyAimdCdBqKroV0ETFVsR0VAamJVABqYrYQVKYjoANTFbCAlMWqAKlMVsAM2K2EBGRsArNitgBWxWwAvRWwAvRegBei9CAvRelQFbFbAC9FbAKzYrYAZsjYAZsVsAJTFbADNithALTJTABaYtMAEslsABbCbGEUc+420oiuLyEXf+JYkSj472o8f5PqdWlxbZVfpf4nb7Y6O6tO78Zpy/0P8A+T3ei793hz8XHP0Hf+XXP5jzep5zyb+W/Vc/4yj+y2n5fp8P+vVWdPpOtafE0Qvwif6THrevd57+nw5+br3eTq/q16aZ45+vy345nEn6PU0E0GErUHZqJqADp1sWGEB0SxYZQBpYssACyxZZURRUxUyiAiYqZUARMVMKAiYqYQBExUygCJipgA/RegA/RegA6YvQIp+i9Ain6KmBFOmKmVEURMRMogImKmABExUwAImKmVEURUKmVEBVQiZQBpoRUBFGVA1RUQGVA1RQBlQioqIoqoGqKiKMqB5FTUMEyB5FQBMgeRQMEyBOgmhh3QN2VBTOhHRURVdCOgAroG6CArYjoArVQjoAM2K2AGbFbCCs2K2AGbFbACtiNgBWxWwgL0VsAL0VsAqti9Aiq2L0AK2K2AFbFbADNitgBXQjYAZsVsAM2K2EBmxWwAlMWmA+ypTFphAJbJbAAdsW2AAdpNoAc2824sQHje0mn53pu9fjKV/+L6dPnx83Tth/4ppfxR29J17fNz/H8seO51L+K5+eb4+mupss/RvFXJlfbiN45LdqVYR3aCaSFWK69TF1sgDphiwwAPLFllRAaWJLKANLFTAAqYqYEBExUyoAiYqZQBExUwAImKmADpiplAOmL0ACKhEwAJ0RUABOiJgAToiYAEyFTAB0xUwAImImBFETFVFRFETETKICqhFQAFTEVAAVUIqKiAyoGqKgCqhFRRFFVA1QEUZUCzGiKNmCyKiAuYPIuoAmQPIqAJmCzKgCOgWZdQU7oG6AimdA3QEUzoR0AFdCNhBVbEdABXQjoAK2I2AFbFbCArYjZUFVsVsAK2L0AL0RsAG6I2ADdEdAAzoRsAK2K2EBWxWygK2K2EBmxWyoDNitgBmxWwAzYlMIDUxaYBUpiUwAWmLTCAW2LbAKFsYuxgADcTcypAcnkfiTebiRmrSeP+BNDFKQjt0v4C6WZKpHXrYuuggOiGLDKgDwxJooA8sSWWIijSxZoogKmKqAAqYiYEUVMRMCAqYiZUFETFTKIoiYiYEBExExoAnRcioB+i9KaB+idIoCdE6ABMhOgATonQAKmIqAAiYioACKhEwAKqEVFRFFVA1RURcFVCKiogKqBqigDKgaoAC5A1QEUXIHkVEUTMHmVEUXMHkVEUTMHkURT5A8gIomQPMIindA8ioindA8gGBnQN0ADOhHQAM6BuggpmxHRURVdCOgAZsRsAGbEyACtidABnQnQAZsToAN0TpFA3ROkXQN0RsIBmxOjQDNiNgBWxWwArYjYAVsRsICtiNgBmxKoCjUxKYAamJVCoKlMSmAC2xbYQA9jF2MqCg7WLtZRCubeyb2ahEpQ9DF0slWkSO3UxNVGRqDr1sTWyCjphiRQEV0TQk0BAaaEmigDpiTQEUaaETKiKKmIqKIDJiKgAImKmABExEwAKmImVAETETKAJ0ToEUToqYAP0XoEU/ROgRROidAgJ0RMqAJkJkUATomQAEVCZAATIRUABVQNUDQFVCZAARUJkABMhMgIoioTIqIomQPIqIouQLIqaii5A8ipqKJkDyKiKfIHkVEUR0DyKiKfIHkVEU7oHkBMU7oR0ADOgeQAO6BugAZ0JkADOhMgAbITIAG6I6CAbomRUAzoTpUA3ROgA3Reg0F6I2ADdEdBKKZsRsqIGdCOgArYjoAK2K2AVWwboCKtMR0AFdCNhBWpiVQASqEpgBKYtUEFLdCXQALsYlsABbWJtZSIUDcxdzNQiUoWmgemhVqQd2qhNVGKtWEdeuhNdGVqjpihIogo6JoHNAAeaEmgIo80DmiogOqBqigDJiKgAMqEVARRVQiZUQFVA0ygCqhFQAETFVAARUJ0ACdE6VAEyE6VNATITpUATITpUATITpQD9EyAIJ0ToBRMhMgICZCdAAioTIACZA8ioAuQPIqAJkJkVNATITIoAmQPIACZA8gALkCyAAmQPIACZA8gAJkDyAB8hMgAbITIAHyB5BAPkJkVANkJkADOhOgA2QmQAM2J0AG6J0J8AfIH0oqHyE6EFXIXpUENkJ0qKGdCdKgK2K2AFbEbABnQjoAK6EbCAZ0I2VAV0I6GgrOhKoANVCVQQGqhKoANVCVQFEqhKoAJdCXQAJsoTZQWFQPZQmyhFhUoO6hNtFixKUHTQPTQq1IR3aqB6qM0rUSOzXQPXRla0jqigcUZKo6ZoSKAoPNCTQAGmhJoADKhJoCKMqEVAQFTEVFQBlQiooAqYNUABVQioCKImKmVEURUJ0qICZCJlAE6JkABOiZAATomQAE6J0ACdE6AD9F6VAPkJ0ACZCdKiKJkJkBA+QnSooJkJ0qIomQPIogJkJkABMgeQAEyB9AAmQPIAomQPICAmQPoAEyB5AA+QmQQD5A8iiofIRsIKbITpUA+QnSoBshMioBshOlQDdFbABuidAim6JkBFN0R0ADdEyABshHQANkJ0AGbEdBAVsVsqArYjoApmwboAGdCOgAzYjoICuhHQAaqEqgKNVCVQAaqEqgAlUJdAAt0JdAKhNlCbKKsED20D2UIsKlC20D20WLEpQdNgtN/AtjXUSJK7tVA9VnOrWoR266Ba6MVa1EdkUCijNWtI6ooHFGVUdE0DmiCo6JoHNAUHVCTQAGVA1QAGVCTQAFVCKgIoqoRUBAVUImVAFVCKioAioRUUARMRUABeg1QAE6KqGiKdMVMqIp1QvSogfITpU0BOidKAJkJ0AHyEyAAnRMgAfonQAJ0ToAP0ToAEyEyAB8hMgAfITIAHyFyHwIpshMh8CKfIToD5D5CdAB8hMgIpuidAB+iZAA3RHQAPkJkADZCZAA+QnQAbonQAbITIIBmxelQFdC9KgL0XIAq9EdARTNiOgAZ0J0AGdCOggK6EdFQFdCOgAZ0DdAFV0I6ACugdUAFqhKoANVA6oANVA6oAjXQO6Cgl0CuwohdlA9lCLBKTZQLZZYsKlD20D22WRZEqVzeLsy1w/ojn9O2d0T9Pca8kzqz9XT1POeW/r8pzdk/Znw3eI9PVYLVZwrVjpKkduuwWuznY1WiOzXYOLMVbGokdUWDizJVHTNA4si4qOiaBzRlVHRNA5ogoPNA5oADqgaoADKhFQAFVCKgAKqEVAAVUDVARRUxFQEURUIqAii9EVFRARUIqKgCZCZFAEyEyAAioHkABOiZAATomQAE6JkAD9EyAinTF6XUTFP0TICKfovS6iKfITpUQPkJ0qAfITpUFPkL0qIGyFyKgpuidKiKfonSogfITpUA3ROl1BT5CdAim6LkBFN0TICKbomQEU/RMgIpuiZAA7YPoAPkD6AD5CZAAzYjoIBug3QAM2I6AKZsR0BFM6BugIpnQjoAK6EdABXQjoICuhKoKDVQOqAC1QOqAI1UDqgoNVA7oAiXYO7LFBLsFdiLIgXZYLZYkakSlJssFssSLIlSk3bMZp/ZM5/P24+Psf3XP4muZtkb8HO+Tn+U6uRny3OK5PTdnFU/XoDw7w3L6+46er5+ea36jnfH+zHgvxYz4rnf7vX1WB12eWrY7xI7tdgddmLFsbiR3a7A67MWLY0kdkWBizNWxqVHXFgosytjSOqaBTZhao6ZoFNkVUdE0DmzKqOiaBTRBUHVCKgKgyoGqAoMqBqgAKqEVAAVUIqCAIqEVFAEyEVAAXIGqAAqoGqAAuQNUBFFVA8gIomQmRURRMhMiogfouRUA/RMioAmQnSoB8hMioB8hcioB8hMioB8hMigCZA8gAfITIACZA+gA+QmQAPkJ0IB8hMioBshMioB8hOlQD5CZFQDdEyKgGyFyABshMgAbITIAHdA8gCnyB5ART5A3QEU+QNsAGyEdAAzoR0ADOhHQAV0I6ABnQN0QAzoG6CgZ0CdAE01UCqgKi1QOrCgtUCqgCLVArsLgNdgrsRqQRrsFssRZBC7LBbLEiyCUuywWyyyLIVKXZYLZZZFiVLXN6ns/y5n7s5/P2Zbkv6qOvpef8AK38R09NznG/msee/45+rPmu9fsDNY0n9mKb6myxWJcso9LVs6kwHi7Owvp7jydTK35+c7v6/LvKz47vLv12B12cbGrHTUduuwOuzFi2NJHbrsDrsxYtjUR2RYGLM1bGkdcWCizOLY0jpmwU2ZXGkdM2CmzNiqOmbBTZlVR0TQKbMrio6FQJWRVB1QNUQVBlQNWBUGVA1QFBlQNUABVQioACKhMgAJkIqAAmQioACZCZBAEyEyKgCZA8igCZCZAATITIACZA+gATIToDATIHkBMUTITICKfITICKfITICKJkDyAiiZA8gIp8hMgIp8hMgIp8hMgIpshMgIp8hMgAfIHkAD5CZAA2QmQAPkJkADZCOggGyEyKAbITIAGyEdAAzoR0RQM6EdEUDOgboAGdA3QAM6BugCGdA3QFQzoE7C4BqsFVEUDVYKrCiatWCqwuCLVgqsLi6i1YK7CyFqNdgbsYsgjbLA7LEjUEqbLA7LEiyFSpssDdlkWQtSpsvgDyduOuv4Fkb8PPu7iVnyXOa5dl57Kr7sU78T28yforn1d6tRiAAXxr5fPuDl8aZz9RzvO/huzZY14r84zLld+uwWu+pHlsa6mXHeVJddeuwUWYsWtRHZFgYsxY1Y1KjsiwMbDFi2NRJXZFgI2GLGrGkdk2BizGLY0jqmwM7DNXGkdU2CmzNiqjomwU2ZxcaR0KwU2RcVHQqBKzK40joVAlZFVB1YJWZVQdUCVkUB1QJUQxUGVA1YFQVUDVAVBsgSoCgqoTMACqgeQAEyEyIoCdBqiKAuQPIigJkJkRQEyB5AATITIAHyEyAAmQPIACdB5AATomQAPkJkAD9B5AATIH0AH6JkAD5CZDUA+QPIKB8hMiKB8geRAD5A3QAPkDyCgfITIAGyB5EUD5A3QAO6BugCHdAnYFQR0CdgA7sE7Cgd2CdkUNO6BOwuCaZ2CdkXFQzsFVhRDVYKrIsioarBVYxcEWrA1YkXFQ12Buxi4Jq3YC7EjULUW9gG9gkWQ1GuwOyxI1IJamywV2JFkEtS7BXYkakKloXlbOtT+sFdZU2dfT8/F6b5nt5kY8t+kZt26xCiDEACkAA2i/dz7AorGjj5+cu/l08nPu5sb8d+MZ5uV1xQOaPPVrqjqiwUWZxbGokdUWBizNi41KjsiwMWYsasa1HXFgI2GMasa1HZGwBGwxYuNazrsmwE7DNi2NajrmwE2ZxbGk11TYGbMrijpVgZszjWKjpVgVZnFxU10KwSszi40g6sErIuKg6sErMrjWoOrBKyYuKgysErIuKmjqgSsyuKgysErIqg2QJWRQGyB5kVUFzBZkVUGzBZkFQbMFmBUFyB5AVBcgWQFQXIHmBUEyB5AVBcgWQFQXIFmBU0XIFkBQXIFkAQTIHkBUEyB5gVBMgWYFQTIHkBUEzBZAVBMwWYFQTMFmBUEdAnYUBHYJ2RQEdgnZFAR0CdkUQ7oE7C4qCOwTsmLiod2CdkUDuwTsYoh3YJ2RcVDuwLsYuAd2BqyYuCHqwNWJFxUPVgK2DFwQ9WAvYJFwQ17AF7BIsi6ya9gC7GNSKmmuwN2SRrDUa7A3YkWQqLdgqsSLgjXYKqEiiF3XyefcHsrKjfh53rfw6ePn28/unkuRju7UIaEFIAGIAFIAFIABdd+4HL4zj5ec6/d17593LfF2M83K6JoSaPOtjoaPNg5oziqjpmwU0ZxrGkdM2CmzFjVjWprqnYBmzGNKjqnYBmzGNY1qOudgCdhjGsa1HXOwBOwxY1Y0y6p2AJ2GMaxqVNdS2AJ2GMaxpnXUrALYZxcaR0qwK2GcaxU10KwK2GcXGtR0KwK2GcaxUdCsCthnFxU10KwKsi41qaOrAqzOLioOrBZkXFQZWCVkVdTRlYJWZxrGtTRswWZlrF1BswWZlVQbMDmTFVBswWZMVUGzA5kVUGzBZkVUFzBZkVU0XMHmQxUEzBZhcVNFzBZkVU0XMFmRVQXMDmRVQXMFmRVQXMDmTFVBcwWZFVBMwWZFxU0R2Cdkxo1BHYJ2RcVNEdgnZMXFQR2BdkxcVBHYJ2MXDQR2BewmLggjsC9hMaxUEdgXsJi4upoj2AXsJjWCaI9gB7CYuKmiPYAewmNYupolbAFbCY1gglbAFbCY1hqaetgCthJGsVNNewDVkkawQ17ANWSRrDUW7BVZMaxUWrBVRJGpBGqwdUTFEaqEqgoJsv3A6rrNeLj3dOnj59vKd3Ix1drENCCkADGACGADGACkADGAB4r8BE+HPy8ZddLNmNcX7Mz4HmhJo87XXPtuOqS7BpoGqMKoPNA5omKqOiaBTRnFUdE2DmjOKqOibBKjNitajomwU2ZxrFR0zsAzZjGsaR0rYAVmcXFR0rYBVmcaxrUdK2AFZnFxdR0rYAWwzjWNamulbAK2GMaxdTXStgBbDONYqa6FsArYYxrGtZ10LYAWwzjWNJrpWwAthnFxU10fMALYZaxdTXRmBWwy1jWpo+YH5hnFxdTR8wOZMXF1B1YH5hnGsXUGzA5mcaxUHzA5mcaxUGzA5mcXFTR8wOZMXFQbMDmTFxUGzA5kxcVBswOZMVU0XMFmTFxUFzA5kxrFTRswOZnGsVBcwPzDONYuoLmBdkxcXUFzA/MIuLqC5gXsIuLrOiuwD2EaxdTRnYB7CYuKmivYAewmNYqaK9gB7DONYus6K9gF7CYuLqCPYAewmNYqCvYAdkxrF1NFewA9hnGsEEewC7JjWLqCPYAdkxcNQStgGrJjWLqGqwVWTGsENVgqsmKuotWDqhiiLVA6oKDVQOqGKItUDqgAroSqC8zbgluJdCN9NeLjbv4dOZ7Zid3IxbtYxQGMAGMAGMAEMAGMAGMAGMAGMAFmuEM+Tj3T9Wl5uVBUxJo4Onk4+8/t0Z56+wqoRM5K0DTQNURVTR1QNUZXF0GVA1RnFVB1QNURVB1QNUZVUGVg1RFVBlYNUZxcaQZWDVExVQZWDVGcXF0GVglZMXFQdWCVmcXFQdWBVkxcXU0dbASszjWNamjrYBVmcXFQdbAKsmLio6FsAKzONYqOj5gDMzi41rOuhbAGZMXGtTXQtgDMzjWLqOj5gD5hnGsXUH+YAzM41io6PmAMzOLi6g/zAGZMXF1B/mAPmExcVNH+YA+YTFxUH+YA+YTFxdTR/mAPmExcXUG+YA+YTGsVB/mAPmGcaxUG+YAzM41i6gz2AMyYuLqaM9gDMmLhqaN8wC7JjWLqCvYAdkxcVBXsAuyYqoK7AuyY0upoj2AXZMXDU0R2CdExrFQ7sE7M41iod2DdExcNDOwboYuCGdg3RMXFQzsG6ChpnYJ0RRDOgboKaK6BuhgItUI6CqiugboKIroRsigroSqDfj4+9GeuvslV0hrx8ZGk6uoxgAxgAxgAxgAxgAhgAxgAxgAxgAxgAxgApAAaaFOfk4z5n0dGuetZEVCpnBvvjP2dGeboioRMwrQKqEVGVXUGVA1RFVBlQNUZVQdUCVEVUHVA1RnFVNGVA1RFa1NGVA1RnFVBVQNURVNGVA1RFNBVQNUTDFQVUDVEVUFVA8iYqpouQPIzjWKaLkDyMtYAuQPIyuLqC5gsiYuLqC5g8iYuKguYPIzjWKgmYPIzjWKguYLIyuKguYLIi4qC5gsiLipouYLImLioLmCyIuKguYLImLioLmCyJi4qCZgsiY1ioJmDyM41ioJmCyJiqgmQPIirqHzB5ExcDTugeQxRNO6B5ExVQ7oHkRVQ+QPIiqh8gboKBnQN0RRNO6BOiLiod0DdBV1DOgboiiK6BugqoZ0DdEUDOgboLgiuhHRMVUV0I2FBWxGyNccXr9hm3FdCjjjbv2dZMOusZYwAYwAYwAUgAYwAYwAUgAQwAYwAYwAYwAYwAYwAYwAYwAYwAMmKc++M+Z9HRqdayfoqZxb78f3jaTr8nVC9MDSCKhFRFVBVQNUQUGVA1RFVBlYNWRVQZUDVmcVQZUDVkVUGVAlZMMVBlQNUTFxTRcgaoimgqoGqIqoLkDVExcVBcgeRnFVBcgeRFVNFyB5EVTRMgeRFDRcgeRFNBMgeRlQEyB5ExTQTITIigfITIigfITIimh8geRFwBMgeRMXDQTIHkMXAEyB5EXAPkDyIoCZAsiKGiZA8iKIfIHkTFVD5A3RFVDugboLi6h8gboiqh3QN0TFA7oE7GLgh3QN0RVQzoG7IoGdA3YXBDOgbomKqGdA3QAM6EdBcEV0L0CorYvQ3x49+aJelbFJxx7v2dC9YyxhPgBjABjABjABjABjABjABjABjABDABjABjABjABjABjABjABjABjABjABjABUyGeuJ00s6xDdFOVln1dLJfq3usfQ3SdOTfXFn0bSdGyFMKoIqB9IKgqoHkRcVBlQNURVQZWCVExV0GVglRlVQdWCVkVUGVAlZMVU0ZUCVmcaxTRsgWZlVTRswSsiqg2QLMiqguQPMmKqC5AsyLioLkDzJi4qCZA8zOLioJkDzJi4qCZA8yYuKgmQPMi4qCZA8iYqpomQPMmLioJkDyIuKgmQLMYuKgmQPMmLiofIHmRVQTIFmRVQTIFmRVQR2CdkxrBBMgWZMVUEdgnZFVDuwTsiqgjsE6GKaHdAnRFEO6B5ExVQzoToFQzoUKC9J0jXPFol6bpOknNrpJItY1ekJz48+rS3rUYwAYwAUgAYwAYwAYwAYwAYwAYwAYwAYwAQwAYwAYwAYwAYwAYwAYwAYwAYwAYwAYwAYwAYwAYwAXpCXjnpVlsRSHO8WOjUsrK9J05Ol4lbZ91huk6c1vFjSTqLkQyqhlQpFA+QnSKAioTpFARWDyIuKguYPIyuKguYPIiqguYLImKqDZgsiYqoLmDyIq6guYLIi41rIuYLImLjWoLmCyM40uoLmCzM41i6guYLIzjWLqC5gsiYq6guYLImLi6guYLImLioJkDyJimoJmCyJiqgmYPIiqh8weRMVUO7B5ExVQ7oH0KqHdCdIqobITpFAzoUiguRCKC9J0LOLRL1GJ0jpOJP1Vm9WqQxObXRbZGVIScSKttqMYAMYAMYAMYAMYAMYAMYAMYAMYAMYAMYAMYAMYAMYAIYAMYAMYAMYAMYAMYAMYAMYAMYAMYAMYAMYAMYAMYAMYAMYAMYAMYAL0hLJVNsFyIZvj/DSzpDe5inO82fZ0a1k3Bes5OmStM7TEzObd8cbZ9ymzlmGr460z7oplx/iZX22fZpNjF4RV1ELwiqjdLwiqiF4RVROl4RV1E6XhMVdROm4TFXUbpuMi4uprdNxkVdRjcZFXUbpuEVUbpuEVUQuJFVELwiqiG9y/Ei+2/hU2J7zZSRqeOqz7o3CZmW//XGmfcvBcmYdJzJ9mmNpvcKYnNv2dGtxlekMzx/lpb0jdMScyfZTaMYAMYAMYAMYAMYAMYAMYAMYAMYAMYAMYAMYAMYAMYAMYAMYAMYAMYAP/9k="});hi();hi();var ql={type:"change"},fa={type:"start"},Yl={type:"end"},Dr=class extends hn{constructor(e,t){super(),this.object=e,this.domElement=t,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:li.ROTATE,MIDDLE:li.DOLLY,RIGHT:li.PAN},this.touches={ONE:ui.ROTATE,TWO:ui.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return o.phi},this.getAzimuthalAngle=function(){return o.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(R){R.addEventListener("keydown",lt),this._domElementKeyEvents=R},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",lt),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(ql),n.update(),s=i.NONE},this.update=(function(){let R=new D,H=new Ct().setFromUnitVectors(e.up,new D(0,1,0)),ge=H.clone().invert(),de=new D,Ae=new Ct,be=2*Math.PI;return function(){let Be=n.object.position;R.copy(Be).sub(n.target),R.applyQuaternion(H),o.setFromVector3(R),n.autoRotate&&s===i.NONE&&T(I()),n.enableDamping?(o.theta+=c.theta*n.dampingFactor,o.phi+=c.phi*n.dampingFactor):(o.theta+=c.theta,o.phi+=c.phi);let He=n.minAzimuthAngle,Ge=n.maxAzimuthAngle;return isFinite(He)&&isFinite(Ge)&&(He<-Math.PI?He+=be:He>Math.PI&&(He-=be),Ge<-Math.PI?Ge+=be:Ge>Math.PI&&(Ge-=be),He<=Ge?o.theta=Math.max(He,Math.min(Ge,o.theta)):o.theta=o.theta>(He+Ge)/2?Math.max(He,o.theta):Math.min(Ge,o.theta)),o.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,o.phi)),o.makeSafe(),o.radius*=l,o.radius=Math.max(n.minDistance,Math.min(n.maxDistance,o.radius)),n.enableDamping===!0?n.target.addScaledVector(u,n.dampingFactor):n.target.add(u),R.setFromSpherical(o),R.applyQuaternion(ge),Be.copy(n.target).add(R),n.object.lookAt(n.target),n.enableDamping===!0?(c.theta*=1-n.dampingFactor,c.phi*=1-n.dampingFactor,u.multiplyScalar(1-n.dampingFactor)):(c.set(0,0,0),u.set(0,0,0)),l=1,h||de.distanceToSquared(n.object.position)>a||8*(1-Ae.dot(n.object.quaternion))>a?(n.dispatchEvent(ql),de.copy(n.object.position),Ae.copy(n.object.quaternion),h=!1,!0):!1}})(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",Z),n.domElement.removeEventListener("pointerdown",Re),n.domElement.removeEventListener("pointercancel",Te),n.domElement.removeEventListener("wheel",xt),n.domElement.removeEventListener("pointermove",Ne),n.domElement.removeEventListener("pointerup",ke),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",lt),n._domElementKeyEvents=null)};let n=this,i={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},s=i.NONE,a=1e-6,o=new ci,c=new ci,l=1,u=new D,h=!1,d=new we,m=new we,g=new we,p=new we,f=new we,x=new we,_=new we,y=new we,A=new we,b=[],C={};function I(){return 2*Math.PI/60/60*n.autoRotateSpeed}function v(){return Math.pow(.95,n.zoomSpeed)}function T(R){c.theta-=R}function U(R){c.phi-=R}let j=(function(){let R=new D;return function(ge,de){R.setFromMatrixColumn(de,0),R.multiplyScalar(-ge),u.add(R)}})(),ee=(function(){let R=new D;return function(ge,de){n.screenSpacePanning===!0?R.setFromMatrixColumn(de,1):(R.setFromMatrixColumn(de,0),R.crossVectors(n.object.up,R)),R.multiplyScalar(ge),u.add(R)}})(),z=(function(){let R=new D;return function(ge,de){let Ae=n.domElement;if(n.object.isPerspectiveCamera){let be=n.object.position;R.copy(be).sub(n.target);let _e=R.length();_e*=Math.tan(n.object.fov/2*Math.PI/180),j(2*ge*_e/Ae.clientHeight,n.object.matrix),ee(2*de*_e/Ae.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?(j(ge*(n.object.right-n.object.left)/n.object.zoom/Ae.clientWidth,n.object.matrix),ee(de*(n.object.top-n.object.bottom)/n.object.zoom/Ae.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}})();function O(R){n.object.isPerspectiveCamera?l/=R:n.object.isOrthographicCamera?(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom*R)),n.object.updateProjectionMatrix(),h=!0):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function L(R){n.object.isPerspectiveCamera?l*=R:n.object.isOrthographicCamera?(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/R)),n.object.updateProjectionMatrix(),h=!0):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function k(R){d.set(R.clientX,R.clientY)}function Q(R){_.set(R.clientX,R.clientY)}function V(R){p.set(R.clientX,R.clientY)}function X(R){m.set(R.clientX,R.clientY),g.subVectors(m,d).multiplyScalar(n.rotateSpeed);let H=n.domElement;T(2*Math.PI*g.x/H.clientHeight),U(2*Math.PI*g.y/H.clientHeight),d.copy(m),n.update()}function te(R){y.set(R.clientX,R.clientY),A.subVectors(y,_),A.y>0?O(v()):A.y<0&&L(v()),_.copy(y),n.update()}function ne(R){f.set(R.clientX,R.clientY),x.subVectors(f,p).multiplyScalar(n.panSpeed),z(x.x,x.y),p.copy(f),n.update()}function P(R){R.deltaY<0?L(v()):R.deltaY>0&&O(v()),n.update()}function q(R){let H=!1;switch(R.code){case n.keys.UP:R.ctrlKey||R.metaKey||R.shiftKey?U(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):z(0,n.keyPanSpeed),H=!0;break;case n.keys.BOTTOM:R.ctrlKey||R.metaKey||R.shiftKey?U(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):z(0,-n.keyPanSpeed),H=!0;break;case n.keys.LEFT:R.ctrlKey||R.metaKey||R.shiftKey?T(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):z(n.keyPanSpeed,0),H=!0;break;case n.keys.RIGHT:R.ctrlKey||R.metaKey||R.shiftKey?T(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):z(-n.keyPanSpeed,0),H=!0;break}H&&(R.preventDefault(),n.update())}function se(){if(b.length===1)d.set(b[0].pageX,b[0].pageY);else{let R=.5*(b[0].pageX+b[1].pageX),H=.5*(b[0].pageY+b[1].pageY);d.set(R,H)}}function B(){if(b.length===1)p.set(b[0].pageX,b[0].pageY);else{let R=.5*(b[0].pageX+b[1].pageX),H=.5*(b[0].pageY+b[1].pageY);p.set(R,H)}}function ue(){let R=b[0].pageX-b[1].pageX,H=b[0].pageY-b[1].pageY,ge=Math.sqrt(R*R+H*H);_.set(0,ge)}function le(){n.enableZoom&&ue(),n.enablePan&&B()}function he(){n.enableZoom&&ue(),n.enableRotate&&se()}function oe(R){if(b.length==1)m.set(R.pageX,R.pageY);else{let ge=xe(R),de=.5*(R.pageX+ge.x),Ae=.5*(R.pageY+ge.y);m.set(de,Ae)}g.subVectors(m,d).multiplyScalar(n.rotateSpeed);let H=n.domElement;T(2*Math.PI*g.x/H.clientHeight),U(2*Math.PI*g.y/H.clientHeight),d.copy(m)}function me(R){if(b.length===1)f.set(R.pageX,R.pageY);else{let H=xe(R),ge=.5*(R.pageX+H.x),de=.5*(R.pageY+H.y);f.set(ge,de)}x.subVectors(f,p).multiplyScalar(n.panSpeed),z(x.x,x.y),p.copy(f)}function Me(R){let H=xe(R),ge=R.pageX-H.x,de=R.pageY-H.y,Ae=Math.sqrt(ge*ge+de*de);y.set(0,Ae),A.set(0,Math.pow(y.y/_.y,n.zoomSpeed)),O(A.y),_.copy(y)}function J(R){n.enableZoom&&Me(R),n.enablePan&&me(R)}function ce(R){n.enableZoom&&Me(R),n.enableRotate&&oe(R)}function Re(R){n.enabled!==!1&&(b.length===0&&(n.domElement.setPointerCapture(R.pointerId),n.domElement.addEventListener("pointermove",Ne),n.domElement.addEventListener("pointerup",ke)),re(R),R.pointerType==="touch"?E(R):Oe(R))}function Ne(R){n.enabled!==!1&&(R.pointerType==="touch"?M(R):qe(R))}function ke(R){ae(R),b.length===0&&(n.domElement.releasePointerCapture(R.pointerId),n.domElement.removeEventListener("pointermove",Ne),n.domElement.removeEventListener("pointerup",ke)),n.dispatchEvent(Yl),s=i.NONE}function Te(R){ae(R)}function Oe(R){let H;switch(R.button){case 0:H=n.mouseButtons.LEFT;break;case 1:H=n.mouseButtons.MIDDLE;break;case 2:H=n.mouseButtons.RIGHT;break;default:H=-1}switch(H){case li.DOLLY:if(n.enableZoom===!1)return;Q(R),s=i.DOLLY;break;case li.ROTATE:if(R.ctrlKey||R.metaKey||R.shiftKey){if(n.enablePan===!1)return;V(R),s=i.PAN}else{if(n.enableRotate===!1)return;k(R),s=i.ROTATE}break;case li.PAN:if(R.ctrlKey||R.metaKey||R.shiftKey){if(n.enableRotate===!1)return;k(R),s=i.ROTATE}else{if(n.enablePan===!1)return;V(R),s=i.PAN}break;default:s=i.NONE}s!==i.NONE&&n.dispatchEvent(fa)}function qe(R){switch(s){case i.ROTATE:if(n.enableRotate===!1)return;X(R);break;case i.DOLLY:if(n.enableZoom===!1)return;te(R);break;case i.PAN:if(n.enablePan===!1)return;ne(R);break}}function xt(R){n.enabled===!1||n.enableZoom===!1||s!==i.NONE||(R.preventDefault(),n.dispatchEvent(fa),P(R),n.dispatchEvent(Yl))}function lt(R){n.enabled===!1||n.enablePan===!1||q(R)}function E(R){switch(pe(R),b.length){case 1:switch(n.touches.ONE){case ui.ROTATE:if(n.enableRotate===!1)return;se(),s=i.TOUCH_ROTATE;break;case ui.PAN:if(n.enablePan===!1)return;B(),s=i.TOUCH_PAN;break;default:s=i.NONE}break;case 2:switch(n.touches.TWO){case ui.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;le(),s=i.TOUCH_DOLLY_PAN;break;case ui.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;he(),s=i.TOUCH_DOLLY_ROTATE;break;default:s=i.NONE}break;default:s=i.NONE}s!==i.NONE&&n.dispatchEvent(fa)}function M(R){switch(pe(R),s){case i.TOUCH_ROTATE:if(n.enableRotate===!1)return;oe(R),n.update();break;case i.TOUCH_PAN:if(n.enablePan===!1)return;me(R),n.update();break;case i.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;J(R),n.update();break;case i.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;ce(R),n.update();break;default:s=i.NONE}}function Z(R){n.enabled!==!1&&R.preventDefault()}function re(R){b.push(R)}function ae(R){delete C[R.pointerId];for(let H=0;H<b.length;H++)if(b[H].pointerId==R.pointerId){b.splice(H,1);return}}function pe(R){let H=C[R.pointerId];H===void 0&&(H=new we,C[R.pointerId]=H),H.set(R.pageX,R.pageY)}function xe(R){let H=R.pointerId===b[0].pointerId?b[1]:b[0];return C[H.pointerId]}n.domElement.addEventListener("contextmenu",Z),n.domElement.addEventListener("pointerdown",Re),n.domElement.addEventListener("pointercancel",Te),n.domElement.addEventListener("wheel",xt,{passive:!1}),this.update()}};var Fr=new Map,sn;function i0(r){if(!Fr.has(r)){let e=new Promise((t,n)=>{let i=document.createElement("script");i.src=r.replace(/\.glb$/,"-pack.js"),i.onload=()=>{i.remove();let s=window.KAKEE_VIEWPORT_ASSETS?.[r];if(s){delete window.KAKEE_VIEWPORT_ASSETS[r];try{let a=atob(s),o=new Uint8Array(a.length);for(let c=0;c<o.length;c++)o[c]=a.charCodeAt(c);t(o.buffer)}catch(a){n(a)}}else n(new Error("Local model data is missing"))},i.onerror=()=>{i.remove(),n(new Error("Could not load local model data"))},document.head.append(i)}).catch(t=>{throw Fr.delete(r),t});Fr.set(r,e)}return Fr.get(r)}function su(r,e){let t=new Uint8Array(r),n=e.split("/").pop().replace(/\.glb$/,""),i=2166136261;for(let a of"kakee:"+n)i=Math.imul(i^a.charCodeAt(0),16777619)>>>0;let s=i||1;for(let a=0;a<t.length;a++)(a&3)===0&&(s^=s<<13,s>>>=0,s^=s>>>17,s^=s<<5,s>>>=0),t[a]^=s>>>(a&3)*8&255;return t.buffer}async function s0(r,e){if(location.protocol==="file:")return su(await i0(r),r);let t=await fetch(r.replace(/\.glb$/,".kmd"),{signal:e});if(!t.ok)throw new Error(`HTTP ${t.status}`);return su(await t.arrayBuffer(),r)}function ou(r){let e=new Set;r?.traverse(t=>{t.geometry&&e.add(t.geometry);let n=Array.isArray(t.material)?t.material:[t.material];for(let i of n)if(i){for(let s of Object.values(i))s?.isTexture&&e.add(s);e.add(i)}}),e.forEach(t=>t.dispose())}function Or(){if(!sn)return;let r=sn;sn=void 0,r.abort.abort(),r.observer?.disconnect(),r.controls?.dispose(),r.sourceMaterials?.forEach((e,t)=>{t.material=e}),r.clay?.dispose(),r.wire?.dispose(),r.environment?.dispose(),r.matcap?.dispose(),r.matcapTexture?.dispose(),r.floor?.geometry.dispose(),r.floor?.material.dispose(),ou(r.content),r.renderer?.dispose(),r.renderer?.domElement.remove()}function r0(r){let e=new Yt,t=new ri(1,1,1),n=new tt(t,new At({color:3817032,side:Ut}));n.scale.set(14,8,14),e.add(n);for(let[a,o,c,l,u,h,d]of[[0,3.8,0,6,.1,6,3.6],[-6.8,1,0,.1,4,6,2],[6.8,1.5,-2,.1,3,4,1.5],[0,1,6.8,5,3,.1,1.1]]){let m=new tt(t,new At({color:new Se(1,1,1).multiplyScalar(d)}));m.position.set(a,o,c),m.scale.set(l,u,h),e.add(m)}let i=new Bi(r),s=i.fromScene(e,.035);return i.dispose(),t.dispose(),s}async function o0(r){let{GLTFLoader:e}=await Promise.resolve().then(()=>(tu(),eu));return new Promise((t,n)=>{new e().parse(r,"",i=>t(i.scene),n)})}var au={"nomad-clay":()=>Promise.resolve().then(()=>(iu(),nu))},ru={"nomad-clay":{gain:1.55,contrast:1.9,saturation:.8,rim:16767400,rimPower:2.8,rimFrom:[.65,-.6],background:328965}};async function a0(r){let{default:e}=await au[r](),t=await new Hi().loadAsync(e);return t.encoding=Ve,t}async function cu({src:r,poster:e,title:t,matcap:n}){Or();let i=document.querySelector("#viewportStage"),s=document.querySelector("#viewportStatus"),a=document.querySelector("#viewportPoster"),o=document.querySelector("#viewportReset"),c=[...document.querySelectorAll("[data-viewport-mode]")],l={abort:new AbortController};sn=l;let{signal:u}=l.abort;for(let d of c)d.disabled=!0,d.hidden=!1,d.setAttribute("aria-pressed",String(d.dataset.viewportMode==="clay"));o.disabled=!0,a.src=e,a.alt=t+" \uC791\uD488 \uC774\uBBF8\uC9C0",a.hidden=!1,s.textContent="3D \uB370\uC774\uD130\uB97C \uBD88\uB7EC\uC624\uB294 \uC911\u2026";try{let V=function(){let P=It.degToRad(z.fov/2),q=Math.min(P,Math.atan(Math.tan(P)*z.aspect));z.position.copy(L).multiplyScalar(y*1.08/Math.sin(q)),O.target.set(0,0,0),O.update(),k()},te=function(P){g.forEach((se,B)=>{B.material={texture:se,wire:l.wire,matcap:l.matcap}[P]||l.clay}),U.visible=P==="texture"||P==="clay";let q=P==="texture";b.intensity=q?.12:.55,C.intensity=q?3.6:2.4,C.color.set(q?16767408:16774118),C.position.set(...q?[-5,3.4,3]:[-3.5,6,4.5]),I.intensity=q?2.4:1.1,v.intensity=q?.12:.35,U.material.opacity=q?.6:.38,j.toneMappingExposure=q?.92:1.05,g.forEach(se=>{for(let B of[se].flat())B&&"envMapIntensity"in B&&(B.envMapIntensity=.35)}),j.setClearColor(P==="matcap"?ru[n]?.background??1119002:q?460811:1119002);for(let se of c)se.setAttribute("aria-pressed",String(se.dataset.viewportMode===P));s.textContent={matcap:"Nomad Sculpt\uC5D0\uC11C \uC791\uC5C5\uD560 \uB54C\uC758 \uD074\uB808\uC774 \uB9E4\uD2B8\uCEA1 \uADF8\uB300\uB85C \uBCF4\uC5EC\uC90D\uB2C8\uB2E4.",texture:"Substance Painter\uC5D0\uC11C \uC791\uC5C5\uD55C \uD14D\uC2A4\uCC98\uB97C \uC785\uD78C \uBAA8\uB378\uC785\uB2C8\uB2E4.",wire:"\uC6F9\uC6A9 \uBAA8\uB378\uC758 \uC0BC\uAC01\uD615 \uBA54\uC2DC\uB97C \uD45C\uC2DC\uD569\uB2C8\uB2E4.",clay:"\uBB34\uAD11 \uC7AC\uC9C8\uB85C \uBAA8\uB378\uC758 \uD615\uD0DC\uB97C \uBCF4\uC5EC\uC90D\uB2C8\uB2E4."}[P],k()},d=await s0(r,u);if(sn!==l)return;let m=await o0(d);if(sn!==l){ou(m);return}l.content=m;let g=new Map,p=!1;if(m.traverse(P=>{P.isMesh&&(g.set(P,P.material),[P.material].flat().some(q=>q?.map)&&(p=!0))}),!g.size)throw new Error("No meshes in model");if(l.sourceMaterials=g,l.clay=new Fn({color:11910088,roughness:.86}),n&&au[n]){if(l.matcapTexture=await a0(n),sn!==l)return;l.matcap=new wr({matcap:l.matcapTexture,toneMapped:!1});let P=ru[n]||{};l.matcap.onBeforeCompile=q=>{q.uniforms.uGain={value:P.gain??1},q.uniforms.uContrast={value:P.contrast??1},q.uniforms.uRim={value:new Se(P.rim??0)},q.uniforms.uRimPower={value:P.rimPower??3},q.uniforms.uSaturation={value:P.saturation??1},q.uniforms.uRimFrom={value:new we(...P.rimFrom??[-.55,.85]).normalize()},q.fragmentShader=q.fragmentShader.replace("#include <common>",`#include <common>
uniform float uGain, uContrast, uRimPower, uSaturation;
uniform vec3 uRim;
uniform vec2 uRimFrom;`).replace("vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;",`
            vec3 outgoingLight = pow(diffuseColor.rgb * matcapColor.rgb, vec3(uContrast)) * uGain;
            outgoingLight = mix(vec3(dot(outgoingLight, vec3(.299, .587, .114))), outgoingLight, uSaturation);
            float rim = pow(1. - clamp(abs(dot(normal, viewDir)), 0., 1.), uRimPower);
            vec2 rimSide = normalize(normal.xy + 1e-4);
            outgoingLight += uRim * rim * (.15 + .85 * smoothstep(-.2, .9, dot(rimSide, uRimFrom)));`)}}l.wire=new At({color:10147803,wireframe:!0});let f=new en().setFromObject(m),x=f.getBoundingSphere(new tn);if(!Number.isFinite(x.radius)||x.radius<=0)throw new Error("Invalid model bounds");let _=new qt;_.add(m),m.position.sub(x.center);let y=2.4;_.scale.setScalar(y/x.radius);let A=new Yt;A.add(_),m.traverse(P=>{if(P.isMesh){P.castShadow=P.receiveShadow=!0;for(let q of[P.material].flat())q?.transparent&&(q.depthWrite=!0)}});let b=new Wi(14674687,2762288,.55);A.add(b);let C=new nn(16774118,2.4);C.position.set(-3.5,6,4.5),C.castShadow=!0,C.shadow.mapSize.set(2048,2048),C.shadow.bias=-4e-4,C.shadow.normalBias=.02,C.shadow.radius=4,Object.assign(C.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:.5,far:20});let I=new nn(12571391,1.1);I.position.set(4.5,2.5,-4);let v=new nn(15133183,.35);v.position.set(4,1,5),A.add(C,I,v);let T=(f.min.y-x.center.y)*(y/x.radius)-.002,U=new tt(new dn(30,30),new br({opacity:.38}));U.rotation.x=-Math.PI/2,U.position.y=T,U.receiveShadow=!0,A.add(U),l.floor=U;let j=new En({antialias:!0,alpha:!1});l.renderer=j,j.setPixelRatio(Math.min(devicePixelRatio||1,1.5)),j.setClearColor(1119002),j.outputEncoding=Ve,j.toneMapping=oa,j.toneMappingExposure=1.05,j.shadowMap.enabled=!0,j.shadowMap.type=sa,l.environment=r0(j),A.environment=l.environment.texture;let ee=j.domElement;ee.setAttribute("aria-label","3D \uBDF0\uD3EC\uD2B8. \uBC29\uD5A5\uD0A4\uB85C \uB3CC\uB9AC\uACE0, \uB354\uD558\uAE30\uC640 \uBE7C\uAE30\uB85C \uD655\uB300 \uB610\uB294 \uCD95\uC18C\uD569\uB2C8\uB2E4."),ee.setAttribute("role","region"),ee.tabIndex=0,i.append(ee);let z=new ct(40,1,.01,100),O=new Dr(z,ee);l.controls=O,O.minDistance=.45,O.maxDistance=45;let L=new D(.25,.17,1).normalize(),k=()=>{sn===l&&j.render(A,z)},Q=()=>{if(sn!==l)return;let P=Math.max(1,i.clientWidth),q=Math.max(1,i.clientHeight);j.setSize(P,q,!1),z.aspect=P/q,z.updateProjectionMatrix()};O.addEventListener("change",k);let X=!1;O.addEventListener("start",()=>{X=!0}),l.observer=new ResizeObserver(()=>{Q(),X?k():V()}),l.observer.observe(i),o.addEventListener("click",V,{signal:u});for(let P of c)P.addEventListener("click",()=>te(P.dataset.viewportMode),{signal:u});ee.addEventListener("keydown",P=>{let q=new ci().setFromVector3(z.position.clone().sub(O.target));switch(P.key){case"ArrowLeft":q.theta-=.16;break;case"ArrowRight":q.theta+=.16;break;case"ArrowUp":q.phi-=.12;break;case"ArrowDown":q.phi+=.12;break;case"+":case"=":q.radius*=.9;break;case"-":q.radius/=.9;break;default:return}P.preventDefault(),q.makeSafe(),q.radius=It.clamp(q.radius,O.minDistance,O.maxDistance),z.position.setFromSpherical(q).add(O.target),O.update(),k()},{signal:u}),ee.addEventListener("webglcontextlost",h,{signal:u}),Q(),V();for(let P of c)P.dataset.viewportMode==="texture"&&(P.hidden=!p),P.dataset.viewportMode==="matcap"&&(P.hidden=!l.matcap);let ne=document.querySelector(".viewport-heading span");ne&&(ne.textContent=c.filter(P=>!P.hidden).map(P=>P.textContent).join(" \xB7 ")),te(l.matcap?"matcap":p?"texture":"clay"),a.hidden=!0,o.disabled=!1;for(let P of c)P.disabled=!1}catch(d){if(sn!==l||d.name==="AbortError")return;h(),console.warn("Project viewport unavailable:",d)}function h(){if(sn===l){Or(),a.hidden=!1,o.disabled=!0;for(let d of c)d.disabled=!0;s.textContent="3D \uD654\uBA74\uC744 \uC5F4 \uC218 \uC5C6\uC5B4 \uC791\uD488 \uC774\uBBF8\uC9C0\uB97C \uD45C\uC2DC\uD569\uB2C8\uB2E4."}}}var Is={foodtruck:{eyebrow:"PROP / MAYA \u2192 UNREAL ENGINE 5",title:"NEO TOKYO: FOOD TRUCK",copy:"\uC0AC\uC774\uBC84\uD391\uD06C \uCEE8\uC149\uC758 \uD478\uB4DC\uD2B8\uB7ED\uC785\uB2C8\uB2E4. ArtStation Neo Tokyo \uCC4C\uB9B0\uC9C0\uC758 \uCEE8\uC149\uC544\uD2B8\uB97C \uC8FC \uB808\uD37C\uB7F0\uC2A4\uB85C \uC0BC\uC544, \uAC04\uB2E8\uD55C \uD578\uB4DC \uB4DC\uB85C\uC789\uC774\uB358 \uCEE8\uC149\uC744 \uAE30\uACC4\uC801\uC73C\uB85C \uAC1C\uC5F0\uC131 \uC788\uB294 \uAD6C\uC870\uB85C \uBC1C\uC804\uC2DC\uD0A4\uB294 \uB370 \uC9D1\uC911\uD588\uC2B5\uB2C8\uB2E4. \uBB38\uC5B4 \uD06C\uB9AC\uCC98\uB294 ZBrush\uB85C \uB514\uD14C\uC77C\uC744 \uB354\uD574 \uD558\uC774-\uB85C\uC6B0 \uD3F4\uB9AC \uBCA0\uC774\uD0B9 \uC6CC\uD06C\uD50C\uB85C\uC6B0\uB85C \uC791\uC5C5\uD588\uACE0, \uB370\uCE7C\uACFC Photoshop\xB7Substance Painter \uD578\uB4DC \uD398\uC778\uD305\uC73C\uB85C \uCEE8\uC149\uC544\uD2B8\uC758 \uB290\uB08C\uC744 \uC0B4\uB838\uC2B5\uB2C8\uB2E4. \uC644\uC131\uD55C \uC5D0\uC14B\uC740 Unreal Engine 5\uB85C \uC62E\uACA8 \uC2DC\uB124\uB9C8\uD2F1 \uC601\uC0C1\uC73C\uB85C\uB3C4 \uB9CC\uB4E4\uC5C8\uC2B5\uB2C8\uB2E4.",tools:["MAYA","ZBRUSH","SUBSTANCE PAINTER","V-RAY","UNREAL ENGINE 5"],specs:[["ROLE","Prop Artist"],["DURATION","76.5h \xB7 3 weeks"],["POLY COUNT","~220k tris (scene)"],["TEXTURES","2K / 4K PBR"]],videosFirst:!0,videos:[{src:"media/works/food-truck.mp4",poster:"media/works/food-truck-poster.jpg",label:"360\xB0 RENDER \xB7 00:11"},{src:"media/works/food-truck-ue5.mp4?v=20261201",poster:"media/works/food-truck-ue5-poster.jpg?v=20261201",label:"UNREAL ENGINE 5 \xB7 CINEMATIC \xB7 00:11"}],stills:[{src:"media/works/food-truck-final.jpg",label:"FINAL RENDER",alt:"\uC218\uC871\uAD00\uACFC \uBB38\uC5B4 \uC694\uB9AC\uC0AC\uAC00 \uC788\uB294 \uD478\uB4DC\uD2B8\uB7ED\uC758 \uCD5C\uC885 \uB80C\uB354"},{src:"media/works/food-truck-back.jpg",label:"BACK",alt:"\uBD89\uC740 \uCC28\uCCB4\uC640 \uB4B7\uBB38 \uACC4\uB2E8\uC774 \uBCF4\uC774\uB294 \uD478\uB4DC\uD2B8\uB7ED \uB4B7\uBA74 \uB80C\uB354"},{src:"media/works/food-truck-front.jpg",label:"FRONT",alt:"\uD574\uD30C\uB9AC \uC218\uC871\uAD00\uC774 \uC788\uB294 \uD478\uB4DC\uD2B8\uB7ED \uC55E\uBA74 \uB80C\uB354"},{src:"media/works/food-truck-clay.jpg",label:"CLAY RENDER",alt:"\uD478\uB4DC\uD2B8\uB7ED\uC758 \uD074\uB808\uC774 \uB80C\uB354"},{src:"media/works/food-truck-wire.jpg",label:"WIREFRAME",alt:"\uD478\uB4DC\uD2B8\uB7ED\uC758 \uC640\uC774\uC5B4\uD504\uB808\uC784 \uB80C\uB354"}],source:"https://www.instagram.com/kakeekukeko/reel/DP39RLCE8cB/"},classroom:{eyebrow:"3D / ENVIRONMENT & PROPS",title:"CLASSROOM",copy:"\uC5EC\uB7EC \uCEE8\uC149\uC744 \uC11E\uC5B4, \uC0C1\uC0C1\uD55C \uBB34\uC18D\uC801\uC778 \uAD50\uC2E4\uC744 \uC0C8\uB85C \uCC3D\uC791\uD558\uB294 \uB370 \uC9D1\uC911\uD55C \uD504\uB85C\uC81D\uD2B8\uC785\uB2C8\uB2E4. \uBC18\uBCF5\uB418\uB294 \uC758\uC790\uC640 \uCC45\uC0C1\uC740 \uD14D\uC2A4\uCC98 \uBAA8\uB4C8\uB85C \uBCC0\uC8FC\uB97C \uC8FC\uC5C8\uACE0, \uACE0\uC591\uC774 \uB3D9\uC0C1\uC740 ZBrush\uB85C \uC870\uAC01\uD588\uC2B5\uB2C8\uB2E4.",tools:["MAYA","ZBRUSH","SUBSTANCE PAINTER","PHOTOSHOP","V-RAY"],specs:[["ROLE","Environment Artist"],["DURATION","30h \xB7 1 week"],["POLY COUNT","~735k tris (scene)"],["TEXTURES","2K / 4K PBR"]],highlights:["\uC5EC\uB7EC \uCEE8\uC149\uC744 \uC11E\uC5B4 \uC0C8\uB85C\uC6B4 \uC52C \uCC3D\uC791","\uD14D\uC2A4\uCC98 \uBAA8\uB4C8\uB85C \uBC18\uBCF5 \uC18C\uD488\uC5D0 \uBCC0\uC8FC"],wide:!0,stills:[{src:"media/works/classroom-blue.jpg",label:"BLUE LIGHTING",alt:"\uCC28\uAC00\uC6B4 \uD478\uB978\uBE5B\uC774 \uD559\uAD50 \uCC45\uC0C1 \uC0AC\uC774\uB85C \uB4DC\uB294 \uAD50\uC2E4 \uB80C\uB354"}]},keychain:{eyebrow:"3D / HARD SURFACE PROP",title:"FRUTIGER AERO: KEYCHAIN",copy:"\uD3F4\uB354\uD3F0\uACFC \uC791\uC740 \uD0A4\uB9C1\uC744 \uBAA8\uB378\uB9C1\uD558\uACE0, \uC5B4\uB450\uC6B4 \uC2A4\uD29C\uB514\uC624\uC640 \uBE5B\uC774 \uBC88\uC9C0\uB294 \uBC30\uACBD\uC5D0\uC11C \uAC01\uAC01 \uB80C\uB354\uD588\uC2B5\uB2C8\uB2E4.",tools:["MAYA","PROP MODELING","LIGHTING"],viewport:{src:"assets/keychain.glb",poster:"media/works/keychain-alt.jpg"},stills:[{src:"media/works/keychain-alt.jpg",label:"FRUTIGER AERO",alt:"\uAD6C\uB984 \uD558\uB298\uACFC \uBE44\uB217\uBC29\uC6B8 \uBC30\uACBD\uC5D0 \uB5A0 \uC788\uB294 \uD3F4\uB354\uD3F0\uACFC \uD0A4\uB9C1"},{src:"media/works/keychain.jpg",label:"STUDIO RENDER",alt:"\uD478\uB978\uBE5B\uC744 \uBC1B\uB294 \uD3F4\uB354\uD3F0\uACFC \uD0A4\uB9C1"},{src:"media/works/keychain-motion.jpg",label:"MOTION BACKDROP",alt:"\uD750\uB9BF\uD55C \uB179\uC0C9 \uBC30\uACBD \uC55E\uC5D0 \uB5A0 \uC788\uB294 \uD3F4\uB354\uD3F0\uACFC \uD0A4\uB9C1"},{src:"media/works/keychain-wire.jpg",label:"ORIGINAL WIREFRAME",alt:"\uD3F4\uB354\uD3F0\uACFC \uD0A4\uB9C1\uC758 \uC640\uC774\uC5B4\uD504\uB808\uC784 \uB80C\uB354"}]},"game-controller":{eyebrow:"3D / ENVIRONMENT & PROPS",title:"VHS: GAME BOY",copy:"\uD734\uB300\uC6A9 \uAC8C\uC784\uAE30\uC640 \uAC8C\uC784 \uD329, \uC2A4\uCF00\uC774\uD2B8\uBCF4\uB4DC, \uB531\uC9C0\uB85C \uAFB8\uBBFC \uACF5\uAC04\uC785\uB2C8\uB2E4. \uC6D0\uBCF8 \uC870\uBA85 \uB80C\uB354\uC640 VHS \uD6A8\uACFC\uB97C \uB354\uD55C \uBC84\uC804\uC744 \uD568\uAED8 \uBCFC \uC218 \uC788\uC2B5\uB2C8\uB2E4.",tools:["MAYA","ENVIRONMENT","PROP MODELING"],viewport:{src:"assets/game-controller.glb",poster:"media/works/game-controller.jpg"},stills:[{src:"media/works/game-controller.jpg",label:"ORIGINAL RENDER",alt:"\uB530\uB73B\uD55C \uC870\uBA85 \uC544\uB798 \uAC8C\uC784\uAE30\uC640 \uC18C\uD488\uC774 \uB193\uC778 \uACF5\uAC04"},{src:"media/works/game-controller-vhs.jpg",label:"VHS COMPOSITE",alt:"VHS \uD6A8\uACFC\uB97C \uC801\uC6A9\uD55C \uAC8C\uC784\uAE30\uC640 \uBC29\uC758 \uB80C\uB354"},{src:"media/works/game-controller-study.jpg",label:"TEXTURE & CLAY",alt:"\uAC8C\uC784\uAE30 \uC7A5\uBA74\uC758 \uD14D\uC2A4\uCC98\uC640 \uD074\uB808\uC774 \uBE44\uAD50"},{src:"media/works/game-controller-wire.jpg",label:"WIREFRAME",alt:"\uAC8C\uC784\uAE30\uC640 \uC18C\uD488\uC774 \uB193\uC778 \uBC29\uC758 \uC640\uC774\uC5B4\uD504\uB808\uC784 \uB80C\uB354"}]},jonglu:{eyebrow:"3D / ARCHITECTURAL MODELING",title:"JONGLU",copy:"\uAE30\uC640\uC9C0\uBD95, \uACC4\uB2E8\uACFC \uB09C\uAC04, \uB0B4\uBD80\uC5D0 \uAC78\uB9B0 \uC885\uC744 \uBAA8\uB378\uB9C1\uD558\uACE0 Substance Painter\uB85C \uD14D\uC2A4\uCC98\uB9C1\uD55C \uC885\uB8E8\uC785\uB2C8\uB2E4. 3D \uBDF0\uC5B4\uC5D0\uC11C \uC9C0\uBD95\uACFC \uAD6C\uC870\uB97C \uB458\uB7EC\uBCFC \uC218 \uC788\uC2B5\uB2C8\uB2E4.",tools:["MAYA","SUBSTANCE PAINTER","ARCHITECTURAL MODELING"],viewport:{src:"assets/jonglu.glb",poster:"media/works/jonglu-textured.jpg"},stills:[{src:"media/works/jonglu-textured.jpg",label:"TEXTURED RENDER",alt:"\uAE30\uC640\uC9C0\uBD95\uACFC \uB098\uBB34 \uAE30\uB465, \uB09C\uAC04\uC5D0 \uD14D\uC2A4\uCC98\uB97C \uC785\uD78C \uC885\uB8E8 \uB80C\uB354"},{src:"media/works/jonglu.jpg",label:"CLAY PREVIEW",alt:"\uAE30\uC640\uC9C0\uBD95\uACFC \uB09C\uAC04\uC774 \uBCF4\uC774\uB294 \uC885\uB8E8\uC758 \uD074\uB808\uC774 \uB80C\uB354"}]},nyarlathotep:{eyebrow:"SCULPTURAL STUDY / NOMAD SCULPT \xB7 IPAD",title:"NYARLATHOTEP",copy:"\uBD88\uC548\uACFC \uACF5\uD3EC, \uC774\uC720 \uC5C6\uC774 \uBC00\uB824\uC624\uB294 \uBD88\uC548\uC815\uD55C \uAC10\uAC01\uC744 H. P. Lovecraft\uC758 \uC6B0\uC8FC\uC801 \uACF5\uD3EC\uC5D0\uC11C \uCD9C\uBC1C\uD574 \uC870\uD615\uC73C\uB85C \uD574\uC11D\uD588\uC2B5\uB2C8\uB2E4. Nomad Sculpt\uC640 iPad\uB85C \uB9CC\uB4E0 \uC785\uCCB4 \uC2A4\uD130\uB514\uC785\uB2C8\uB2E4.",tools:["NOMAD SCULPT","IPAD","3D SCULPTURE"],viewport:{src:"assets/nyarlathotep.glb",poster:"media/nyarlathotep.jpg",matcap:"nomad-clay"},stills:[{src:"media/nyarlathotep.jpg",label:"SCULPTURE",alt:"\uC5B4\uB450\uC6B4 \uBC30\uACBD\uC5D0 \uACE0\uB9AC\uD615 \uC2E4\uB8E8\uC5E3\uC744 \uB450\uB978 Nyarlathotep \uC870\uD615"}],source:"https://www.instagram.com/kakeekukeko/reel/DGa-LGnzRxI/"},heavener:{eyebrow:"AUDIOVISUAL / FIREFLY \xD7 TOUCHDESIGNER",title:"HEAVENER",copy:"\uCC98\uC74C\uC73C\uB85C \uC0DD\uC131\uD615 \uB3C4\uAD6C\uB97C \uD65C\uC6A9\uD574 \uBCF8 \uC791\uC5C5\uC785\uB2C8\uB2E4. \uC88B\uC544\uD558\uB294 \uBC34\uB4DC\uC758 \uC74C\uC545\uC744 \uB4E4\uC5C8\uC744 \uB54C \uB5A0\uC624\uB978 \uC2EC\uC0C1\uC744 \uC774\uBBF8\uC9C0\uC640 \uC601\uC0C1\uC73C\uB85C \uC7AC\uD604\uD558\uACE0, TouchDesigner\uC5D0 \uC5F0\uACB0\uD574 \uC74C\uC545\uC5D0 \uB9DE\uCD98 \uC791\uC740 \uC774\uD399\uD2B8\uB97C \uC2E4\uD5D8\uD588\uC2B5\uB2C8\uB2E4. Project credit: @invent_animate.",tools:["ADOBE FIREFLY","TOUCHDESIGNER","AUDIOVISUAL","CREDIT: @INVENT_ANIMATE"],videos:[{src:"media/works/heavener.mp4",poster:"media/works/heavener-poster.jpg",label:"HEAVENER \xB7 00:28"},{src:"media/works/heavener-td.mp4",poster:"media/works/heavener-td-poster.jpg",label:"HEAVENER / TD \xB7 00:33"}],source:"https://www.instagram.com/kakeekukeko/reel/DKKcuMfTkjZ/"},revenant:{eyebrow:"AUDIOVISUAL / BLENDER \xD7 TOUCHDESIGNER",title:"REVENANT",copy:"Loathe\uC758 \uC2E0\uACE1\uC744 \uCC98\uC74C \uB4E4\uC5C8\uC744 \uB54C \uBA38\uB9BF\uC18D\uC5D0 \uB5A0\uC624\uB978 \uC774\uBBF8\uC9C0\uB97C \uADF8\uB300\uB85C \uC624\uB514\uC624\uBE44\uC8FC\uC5BC \uC791\uC5C5\uC73C\uB85C \uB9CC\uB4E4\uC5C8\uC2B5\uB2C8\uB2E4. \uC7A5\uBA74\uC740 Blender\uC5D0\uC11C \uB9CC\uB4E4\uACE0 \uB77C\uC774\uD305\uC744 \uD328\uC2A4\uBCC4\uB85C \uBD84\uB9AC \uB80C\uB354\uD55C \uB4A4, TouchDesigner\uB85C \uAC00\uC838\uC640 \uC74C\uC545\uC5D0 \uBC18\uC751\uD558\uB3C4\uB85D \uC5EE\uC5C8\uC2B5\uB2C8\uB2E4. TouchDesigner\uB97C \uBC30\uC6B0\uBA74\uC11C \uC9C4\uD589\uD574 \uC2DC\uD589\uCC29\uC624\uAC00 \uB9CE\uC558\uB358 \uC791\uC5C5\uC785\uB2C8\uB2E4.",tools:["BLENDER","LIGHTING PASSES","TOUCHDESIGNER","AUDIOVISUAL"],videos:[{src:"media/works/revenant.mp4",poster:"media/works/revenant-poster.jpg",label:"REVENANT \xB7 01:35"}],source:"https://www.instagram.com/kakeekukeko/reel/DdMRA8YJYF5/"},ritual:{eyebrow:"AUDIOVISUAL / UNREAL ENGINE \xB7 2025",title:"RITUAL OF DATA",copy:"\uC885\uBB18\uC758 \uAD6C\uC870\uB97C \uBC14\uD0D5\uC73C\uB85C, \uD55C\uAD6D \uC804\uD1B5\uC758 \uC624\uBC29\uC0C9(\uBC31\xB7\uD751\xB7\uC801\xB7\uCCAD\xB7\uD669)\uC744 \uBE5B\uC758 \uC21C\uD658\uC73C\uB85C \uD480\uC5B4\uB0B8 \uC601\uC0C1\uC785\uB2C8\uB2E4. \uC5B8\uB9AC\uC5BC \uC5D4\uC9C4\uC5D0\uC11C \uC0DD\uC131\uD55C \uC218\uB9CE\uC740 \uD30C\uD2F0\uD074\uC774 \uB3D9\uC591\uC801\uC778 \uC804\uC790\uC74C\uC545\uC5D0 \uBC18\uC751\uD558\uBA70 \uC81C\uB840\uC758 \uD638\uD761\uCC98\uB7FC \uC774\uC5B4\uC9C0\uACE0, \uC624\uBC29\uC0C9\uC774 \uC0DD\uACA8\uB098\uACE0 \uC0AC\uB77C\uC9C0\uBA70 \uC11C\uB85C \uBD80\uB52A\uD788\uB294 \uC7A5\uBA74\uC73C\uB85C \uC74C\uC591\uC624\uD589\uC758 \uC21C\uD658\uC744 \uD45C\uD604\uD588\uC2B5\uB2C8\uB2E4. \uC804\uD1B5\uC801\uC778 \uACF5\uAC04\uC131\uACFC \uB514\uC9C0\uD138 \uD45C\uD604\uC774 \uB9CC\uB098, \uB370\uC774\uD130\uAC00 \uD558\uB098\uC758 \uC758\uC2DD\uCC98\uB7FC \uBC18\uBCF5\uB418\uACE0 \uAC31\uC2E0\uB418\uB294 \uC21C\uAC04\uC744 \uADF8\uB9AC\uB824\uB294 \uC2DC\uB3C4\uC5D0\uC11C \uCD9C\uBC1C\uD588\uC2B5\uB2C8\uB2E4.",tools:["UNREAL ENGINE","PARTICLES","AUDIOVISUAL"],specs:[["YEAR","2025"],["FORMAT","Single-channel video"],["DETAILS","Color \xB7 Stereo sound \xB7 Game engine"],["RUNTIME","01:50"]],highlights:["ACC \uC804\uBB38\uC778 \uC5ED\uB7C9 \uAC15\uD654 \uACFC\uC815 \u2013 \uC5B8\uB9AC\uC5BC \uC5D4\uC9C4 VFX \uC6CC\uD06C\uC20D \u300C\uC2E4\uC2DC\uAC04\uC73C\uB85C \uADF8\uB9AC\uB294 \uBB3C\xB7\uBD88\xB7\uBE5B\xB7\uD30C\uAD34\uC758 \uC2DC\uAC01\uC608\uC220\u300D(2025.7.17\u201327, 8\uC77C)\uC5D0\uC11C \uC81C\uC791"],wide:!0,videos:[{src:"media/works/ritual.mp4",poster:"media/works/ritual-poster.jpg",label:"RITUAL OF DATA \xB7 01:50"}]},station:{eyebrow:"ENVIRONMENT / ENVIRONMENT STUDY",title:"SHINJUKU, AFTER HOURS",copy:"\uC77C\uBCF8 \uC9C0\uD558\uCCA0\uC5ED \uC0AC\uC9C4\uC744 \uB808\uD37C\uB7F0\uC2A4\uB85C \uC0BC\uC544, \uC0AC\uC9C4\uACFC \uCD5C\uB300\uD55C \uBE44\uC2B7\uD55C \uC2E4\uC0AC\uD48D \uD14D\uC2A4\uCC98\uB97C \uBAA9\uD45C\uB85C \uC791\uC5C5\uD588\uC2B5\uB2C8\uB2E4. \uBC18\uBCF5\uB418\uB294 \uC694\uC18C\uAC00 \uB9CE\uC740 \uC9C0\uD558\uCCA0 \uC52C\uC758 \uD2B9\uC131\uC0C1 \uD544\uC694\uD55C \uBD80\uBD84\uC5D0\uB9CC \uBCC0\uC8FC\uB97C \uC8FC\uACE0, \uBAA8\uB4C8 \uC791\uC5C5\uC73C\uB85C \uC52C \uD06C\uAE30\uB97C \uCD5C\uC801\uD654\uD558\uB294 \uB370 \uC9D1\uC911\uD588\uC2B5\uB2C8\uB2E4.",tools:["MAYA","SUBSTANCE PAINTER","PHOTOSHOP","V-RAY"],specs:[["ROLE","Environment Artist"],["DURATION","33h \xB7 1 week"],["POLY COUNT","~245k tris (scene)"],["TEXTURES","2K / 4K PBR"]],highlights:["\uBAA8\uB4C8 \uBC30\uCE58\uB85C \uC52C \uD06C\uAE30 \uCD5C\uC18C\uD654","\uB77C\uC774\uD305\uACFC \uD14D\uC2A4\uCC98\uC758 \uC0C9\uAC10 \uC870\uC808\uB85C \uD2B9\uC720\uC758 \uBD84\uC704\uAE30 \uAD6C\uD604"],wide:!0,stills:[{src:"media/works/shinjuku-final.jpg",label:"FINAL \xB7 RETOUCHED",alt:"\uC816\uC740 \uBC14\uB2E5\uACFC \uB179\uC0C9 \uBE5B\uC774 \uB0A8\uC740 \uC2E0\uC8FC\uCFE0 \uC5ED \uD50C\uB7AB\uD3FC\uC758 \uCD5C\uC885 \uB80C\uB354"},{src:"media/works/shinjuku-render.jpg",label:"RENDER \xB7 BEFORE RETOUCH",alt:"\uB9AC\uD130\uCE58 \uC804 \uC2E0\uC8FC\uCFE0 \uC5ED \uD50C\uB7AB\uD3FC \uB80C\uB354"},{src:"media/works/shinjuku-wire.jpg",label:"WIREFRAME",alt:"\uC2E0\uC8FC\uCFE0 \uC5ED \uD50C\uB7AB\uD3FC \uC7A5\uBA74\uC758 \uC640\uC774\uC5B4\uD504\uB808\uC784 \uB80C\uB354"}],source:"https://www.instagram.com/kakeekukeko/p/DFmNmKnTHeH/"},lantern:{eyebrow:"OBJECT / HARD SURFACE PROP",title:"FIELD LAMP",copy:"Barou \uC0AC\uC758 \uB79C\uD134 \uC0AC\uC9C4 \uB808\uD37C\uB7F0\uC2A4\uB97C \uBAA8\uC544 \uB9CC\uB4E0 \uD504\uB86D \uC5D0\uC14B\uC785\uB2C8\uB2E4. UDIM \uC791\uC5C5\uC73C\uB85C \uADFC\uC811 \uC0F7\uC5D0\uC11C\uB3C4 \uACE0\uD574\uC0C1\uB3C4\uB97C \uC720\uC9C0\uD558\uB294 \uAC83\uC744 \uBAA9\uD45C\uB85C \uD588\uACE0, \uBD80\uD488\uC774 \uB9CE\uC740 \uC791\uC5C5\uC774\uB77C \uC11C\uBE0C\uB514\uBE44\uC804\uC744 \uC904 \uBB3C\uCCB4\uC640 \uC8FC\uC9C0 \uC54A\uC744 \uBB3C\uCCB4\uB97C \uB098\uB220 \uC544\uC6C3\uB77C\uC774\uB108\uB97C \uC815\uB9AC\uD558\uACE0 Color ID\uB85C \uC791\uC5C5\uD588\uC2B5\uB2C8\uB2E4.",tools:["MAYA","SUBSTANCE PAINTER","V-RAY"],specs:[["ROLE","Prop Artist"],["DURATION","37h \xB7 1 week"],["POLY COUNT","~186k tris (scene)"],["TEXTURES","2K / 4K PBR"]],highlights:["Color ID\uB85C \uBE44\uC2B7\uD55C \uD14D\uC2A4\uCC98\uC758 \uBD80\uD488 \uAD00\uB9AC","UDIM \uC6CC\uD06C\uD50C\uB85C\uC6B0\uB85C \uADFC\uC811 \uC0F7\uC5D0\uC11C\uB3C4 \uACE0\uD574\uC0C1\uB3C4 \uC720\uC9C0"],viewport:{src:"assets/lantern.glb",poster:"media/lantern-study.jpg"},stills:[{src:"media/works/lantern-desert.jpg",label:"SCENE \xB7 RED ROCK",alt:"\uBD89\uC740 \uBC14\uC704\uC640 \uD480 \uC0AC\uC774\uC5D0 \uB193\uC778 \uB79C\uD134 \uB80C\uB354"},{src:"media/works/lantern-wire-scene.jpg",label:"WIREFRAME \xB7 SCENE",alt:"\uBC14\uC704 \uC9C0\uD615 \uC704 \uB79C\uD134 \uC7A5\uBA74\uC758 \uC640\uC774\uC5B4\uD504\uB808\uC784 \uB80C\uB354"},{src:"media/works/lantern-detail.jpg",label:"DETAIL",alt:"\uB79C\uD134 \uC0C1\uB2E8\uC758 \uACC4\uAE30\uD310\uACFC \uC804\uAD6C\uB97C \uAC00\uAE4C\uC774 \uBCF8 \uB80C\uB354"},{src:"media/works/lantern-front.jpg",label:"FRONT \xB7 ORTHOGRAPHIC",alt:"\uC815\uBA74\uC5D0\uC11C \uC9C1\uAD50 \uD22C\uC601\uC73C\uB85C \uBCF8 \uB79C\uD134 \uB80C\uB354"},{src:"media/works/lantern-studio.jpg",label:"STUDIO",alt:"\uAC80\uC740 \uBC30\uACBD\uC758 \uB79C\uD134 \uB80C\uB354"},{src:"media/works/lantern-studio-2.jpg",label:"STUDIO \xB7 ALTERNATE",alt:"\uAC80\uC740 \uBC30\uACBD\uC5D0\uC11C \uB2E4\uB978 \uAC01\uB3C4\uB85C \uBCF8 \uB79C\uD134 \uB80C\uB354"},{src:"media/works/lantern-wire.jpg",label:"WIREFRAME",alt:"\uB79C\uD134\uC758 \uC640\uC774\uC5B4\uD504\uB808\uC784 \uB80C\uB354"}],source:"https://www.instagram.com/kakeekukeko/p/DF7SB5CzDtb/"}};new URLSearchParams(location.search).has("private")||document.querySelectorAll(".work-card[data-private]").forEach(r=>r.remove());var rn=document.querySelector("#projectDialog"),fu=document.querySelector("#contactDialog"),c0=document.querySelector("#projectEyebrow"),l0=document.querySelector("#projectTitle"),u0=document.querySelector("#projectCopy"),h0=document.querySelector("#projectTools"),lu=document.querySelector("#projectSource"),d0=document.querySelector("#projectSpecs"),f0=document.querySelector("#projectHighlights"),Va=document.querySelector("#projectMedia"),p0=document.querySelector("#projectFiles"),pu=document.querySelector("#projectViewport"),kr=document.querySelector("#projectNav"),Ur=document.querySelector("#projectShare");function mu(){Or(),pu.hidden=!0,Va.querySelectorAll("video").forEach(r=>{r.pause(),r.removeAttribute("src"),r.load()}),Va.replaceChildren()}var Ha=null,Ds=!1;function zr(r){let e=new URL(location.href);return r?e.searchParams.set("work",r):e.searchParams.delete("work"),e}function m0(){return[...document.querySelectorAll(".work-card[data-project]:not([hidden])")].map(r=>r.dataset.project)}rn?.addEventListener("close",()=>{mu(),Ha=null,Ds&&new URLSearchParams(location.search).has("work")?(Ds=!1,history.back()):(Ds=!1,history.replaceState(null,"",zr(null)))});window.addEventListener("popstate",()=>{let r=new URLSearchParams(location.search).get("work");r&&Is[r]?Ki(r,null,{history:"none"}):rn?.open&&(Ds=!1,rn.close())});kr?.querySelectorAll("[data-project-step]").forEach(r=>{r.addEventListener("click",()=>{r.dataset.target&&Ki(r.dataset.target,null,{history:"replace"})})});Ur?.addEventListener("click",async()=>{let r=zr(Ha);r.hash="";try{await navigator.clipboard.writeText(r.href),Ur.textContent="\uBCF5\uC0AC\uB428 \u2713"}catch{Ur.textContent=r.href}setTimeout(()=>{Ur.textContent="\uC774 \uC791\uD488 \uB9C1\uD06C \uBCF5\uC0AC"},1800)});function gu(r){!r||r.open||r.showModal()}function xu(r){r?.open&&r.close()}document.querySelectorAll("[data-open-contact]").forEach(r=>{r.addEventListener("click",()=>gu(fu))});document.querySelectorAll("[data-close-dialog]").forEach(r=>{r.addEventListener("click",()=>xu(r.closest("dialog")))});[rn,fu].forEach(r=>{r?.addEventListener("click",e=>{e.target===r&&xu(r)})});var st;function g0(r,e){if(!st){st=document.createElement("dialog"),st.className="image-lightbox",st.setAttribute("aria-label","\uB80C\uB354 \uC774\uBBF8\uC9C0 \uC804\uCCB4 \uD654\uBA74"),st.innerHTML=`
      <div class="lightbox-stage"><img alt=""></div>
      <div class="lightbox-bar">
        <span class="lightbox-label"></span>
        <span class="lightbox-hint">\uC774\uBBF8\uC9C0 \uD074\uB9AD: \uC6D0\uBCF8 \uD06C\uAE30 \xB7 \u2190 \u2192 \uC774\uB3D9 \xB7 Esc \uB2EB\uAE30</span>
        <button type="button" class="lightbox-close" aria-label="\uC804\uCCB4 \uD654\uBA74 \uB2EB\uAE30">\xD7</button>
      </div>
      <button type="button" class="lightbox-step" data-step="-1" aria-label="\uC774\uC804 \uC774\uBBF8\uC9C0">\u2190</button>
      <button type="button" class="lightbox-step" data-step="1" aria-label="\uB2E4\uC74C \uC774\uBBF8\uC9C0">\u2192</button>`,document.body.append(st);let s=st.querySelector(".lightbox-stage"),a=s.querySelector("img");a.addEventListener("click",o=>{let c=a.getBoundingClientRect(),l=(o.clientX-c.left)/c.width,u=(o.clientY-c.top)/c.height;st.classList.toggle("is-actual")&&s.scrollTo(l*a.naturalWidth-s.clientWidth/2,u*a.naturalHeight-s.clientHeight/2)}),st.querySelector(".lightbox-close").addEventListener("click",()=>st.close()),st.querySelectorAll(".lightbox-step").forEach(o=>{o.addEventListener("click",()=>st.step(Number(o.dataset.step)))}),st.addEventListener("keydown",o=>{let c={ArrowLeft:-1,ArrowRight:1}[o.key];c&&(o.preventDefault(),st.step(c))}),st.addEventListener("click",o=>{o.target===st&&st.close()})}let t=st.querySelector("img"),n=e,i=()=>{let s=r[n];st.classList.remove("is-actual"),t.src=s.src,t.alt=s.alt,st.querySelector(".lightbox-label").textContent=`${s.label}${r.length>1?`  ${n+1} / ${r.length}`:""}`};st.step=s=>{n=(n+s+r.length)%r.length,i()},st.classList.toggle("is-single",r.length<2),i(),st.open||st.showModal()}function x0(r){let e=document.createElement("div");e.className="media-carousel",e.setAttribute("role","region"),e.setAttribute("aria-roledescription","\uCE90\uB7EC\uC140"),e.setAttribute("aria-label","\uC791\uD488 \uC774\uBBF8\uC9C0\uC640 \uC601\uC0C1"),e.tabIndex=0;let t=document.createElement("div");t.className="media-track",r.forEach((g,p)=>{g.classList.add("media-slide"),g.setAttribute("aria-label",`${p+1} / ${r.length}`),t.append(g)});let n=document.createElement("div");n.className="media-bar";let i=document.createElement("span");i.className="media-label";let s=document.createElement("div");s.className="media-thumbs";let a=g=>{let p=document.createElement("button");return p.type="button",p.className="media-step",p.dataset.step=g,p.setAttribute("aria-label",g<0?"\uC774\uC804 \uC774\uBBF8\uC9C0":"\uB2E4\uC74C \uC774\uBBF8\uC9C0"),p.textContent=g<0?"\u2190":"\u2192",p},o=a(-1),c=a(1),l=r.map((g,p)=>{let f=document.createElement("button");f.type="button",f.setAttribute("aria-label",`${p+1}\uBC88\uC9F8 \uBCF4\uAE30: ${g.querySelector("figcaption").textContent}`);let x=g.querySelector("img")?.src||g.querySelector("video")?.poster;return x?f.append(Object.assign(document.createElement("img"),{src:x,alt:"",loading:"lazy"})):f.textContent=p+1,g.querySelector("video")&&f.classList.add("is-film"),f.addEventListener("click",()=>h(p)),s.append(f),f});n.append(o,i,c),e.append(t,n),r.length>1?e.append(s):e.classList.add("is-single");let u=0;function h(g,p=!0){u=Math.max(0,Math.min(r.length-1,g));let f=r[u].offsetLeft;t.scrollTo({left:f,behavior:p?"smooth":"auto"}),setTimeout(()=>{Math.abs(t.scrollLeft-f)>2&&(t.scrollLeft=f)},700),d()}function d(){i.textContent=`${String(u+1).padStart(2,"0")} / ${String(r.length).padStart(2,"0")}  ${r[u].querySelector("figcaption").textContent}`,o.disabled=u===0,c.disabled=u===r.length-1,l.forEach((g,p)=>g.setAttribute("aria-current",String(p===u))),r.forEach((g,p)=>{let f=g.querySelector("video");f&&p!==u&&!f.paused&&f.pause()})}o.addEventListener("click",()=>h(u-1)),c.addEventListener("click",()=>h(u+1)),e.addEventListener("keydown",g=>{let p={ArrowLeft:-1,ArrowRight:1}[g.key];!p||g.target.closest("video")||(g.preventDefault(),h(u+p))});let m;return t.addEventListener("scroll",()=>{clearTimeout(m),m=setTimeout(()=>{let g=r.reduce((p,f,x)=>Math.abs(f.offsetLeft-t.scrollLeft)<Math.abs(r[p].offsetLeft-t.scrollLeft)?x:p,0);g!==u&&(u=g,d())},90)},{passive:!0}),d(),e}function y0(r,e){if(!e||matchMedia("(prefers-reduced-motion: reduce)").matches||!r.animate)return;let t=e.getBoundingClientRect(),n=r.getBoundingClientRect();if(!t.width||!n.width)return;let i="cubic-bezier(.2,.8,.2,1)";r.animate([{clipPath:`inset(${t.top-n.top}px ${n.right-t.right}px ${n.bottom-t.bottom}px ${t.left-n.left}px round 10px)`},{clipPath:"inset(0 0 0 0 round 0px)"}],{duration:620,easing:i}),[...r.querySelector(".dialog-frame").children].filter(s=>!s.hidden).forEach((s,a)=>{s.animate([{transform:"translateY(18px)",opacity:0},{transform:"none",opacity:1}],{duration:520,delay:160+a*45,easing:i,fill:"backwards"})})}function Ki(r,e,{history:t="push"}={}){let n=Is[r];if(!n||!rn)return;let i=rn.open;if(i&&mu(),Ha=r,t==="push"&&!i?(history.pushState({work:r},"",zr(r)),Ds=!0):t!=="none"&&history.replaceState(history.state,"",zr(r)),kr){let c=m0(),l=c.includes(r)?c:Object.keys(Is),u=l.indexOf(r);kr.hidden=l.length<2,kr.querySelectorAll("[data-project-step]").forEach(h=>{let d=l[(u+Number(h.dataset.projectStep)+l.length)%l.length];h.dataset.target=d,h.querySelector("b").textContent=Is[d].title})}c0.textContent=n.eyebrow,l0.textContent=n.title,u0.textContent=n.copy,h0.replaceChildren(...n.tools.map(c=>{let l=document.createElement("span");return l.textContent=c,l})),p0.replaceChildren(...(n.files||[]).map(c=>{let l=document.createElement("div"),u=document.createElement("a");if(u.href=c.href,u.download="",u.textContent=`${c.label} \u2193`,l.append(u),c.note){let h=document.createElement("p");h.textContent=c.note,l.append(h)}return l}));let s=(n.stills||[]).map((c,l,u)=>{let h=document.createElement("figure"),d=document.createElement("figcaption");d.textContent=c.label;let m=document.createElement("button");m.type="button",m.className="still-open",m.setAttribute("aria-label",`${c.label} \uC804\uCCB4 \uD654\uBA74\uC73C\uB85C \uBCF4\uAE30`);let g=document.createElement("img");return g.src=c.src,g.alt=c.alt,g.loading="lazy",m.append(g,Object.assign(document.createElement("span"),{className:"still-hint",textContent:"\uC804\uCCB4 \uD654\uBA74 \u2197"})),m.addEventListener("click",()=>g0(u,l)),h.append(d,m),h});rn.classList.toggle("is-wide",!!n.wide),d0.replaceChildren(...(n.specs||[]).map(([c,l])=>{let u=document.createElement("div");return u.append(Object.assign(document.createElement("dt"),{textContent:c}),Object.assign(document.createElement("dd"),{textContent:l})),u})),f0.replaceChildren(...(n.highlights||[]).map(c=>Object.assign(document.createElement("li"),{textContent:c})));let a=(n.videos||[]).map(c=>{let l=document.createElement("figure"),u=document.createElement("figcaption");u.textContent=c.label;let h=document.createElement("video");h.controls=!0,h.playsInline=!0,h.preload="none",h.src=c.src,c.poster&&(h.poster=c.poster),h.setAttribute("aria-label",c.label);let d=document.createElement("a");return d.href=c.src,d.textContent="\uC601\uC0C1 \uD30C\uC77C \uC5F4\uAE30",h.append(d),l.append(u,h),l}),o=n.videosFirst?[...a,...s]:[...s,...a];Va.replaceChildren(...o.length?[x0(o)]:[]),lu.hidden=!n.source,n.source&&(lu.href=n.source),pu.hidden=!n.viewport,gu(rn),i&&(rn.scrollTop=0),y0(rn,e),n.viewport&&cu({...n.viewport,title:n.title})}document.querySelectorAll(".work-card__button[data-project], .work-card[data-project] .work-card__button").forEach(r=>{r.addEventListener("click",()=>Ki(r.closest(".work-card").dataset.project,r))});document.querySelectorAll(".work-card[data-project]").forEach((r,e)=>{let t=r.querySelector(".work-card__overlay");if(!t)return;let n=t.querySelector(".work-card__number");n||t.append(n=Object.assign(document.createElement("span"),{className:"work-card__number"})),n.textContent=String(e+1).padStart(2,"0")});var Ps=[...document.querySelectorAll(".work-category-link[data-filter]")];if(Ps.length){let i=function(){let s=Ps.find(o=>o.hash===window.location.hash)||Ps[0],a=n.get(s);Ps.forEach(o=>{o===s?o.setAttribute("aria-current","true"):o.removeAttribute("aria-current")}),r.forEach(o=>{o.hidden=!a.has(o)}),e.textContent=s.dataset.categoryTitle,t.textContent=`${String(a.size).padStart(2,"0")} PROJECTS`},r=[...document.querySelectorAll(".work-card[data-categories]")],e=document.querySelector("#work-title"),t=document.querySelector(".work-count"),n=new Map;Ps.forEach(s=>{let a=s.dataset.filter,o=r.filter(c=>a==="all"||c.dataset.categories.split(/\s+/).includes(a));n.set(s,new Set(o)),s.querySelector(".work-category-count").textContent=String(o.length).padStart(2,"0")}),window.addEventListener("hashchange",i),i()}var Br=new URLSearchParams(location.search).get("work");if(Br&&Is[Br]&&rn){let r=document.querySelector(`.work-card[data-project="${CSS.escape(Br)}"]`),e=()=>{r?.scrollIntoView({block:"center",behavior:"instant"}),Ki(Br,null,{history:"none"})};document.readyState==="complete"?e():window.addEventListener("load",e,{once:!0})}var uu=[...document.querySelectorAll("video[data-preview]")];if(uu.length&&!matchMedia("(prefers-reduced-motion: reduce)").matches){let r=new IntersectionObserver(e=>{e.forEach(({target:t,isIntersecting:n})=>{n?t.play().then(()=>t.classList.add("is-playing")).catch(()=>{}):t.pause()})},{threshold:.35});uu.forEach(e=>r.observe(e))}var hu=document.querySelector(".selected");hu&&new IntersectionObserver(([r])=>{document.body.classList.toggle("is-past-hero",r.isIntersecting||r.boundingClientRect.top<0)},{rootMargin:"0px 0px -100% 0px"}).observe(hu);var v0=document.querySelector("#copyEmail"),du=document.querySelector("#copyFeedback");v0?.addEventListener("click",async()=>{try{if(navigator.clipboard?.writeText)await navigator.clipboard.writeText("sfinert@gmail.com");else{let r=document.createElement("textarea");r.value="sfinert@gmail.com",r.style.position="fixed",r.style.opacity="0",document.body.append(r),r.select(),document.execCommand("copy"),r.remove()}du.textContent="COPIED \u2014 sfinert@gmail.com"}catch{du.textContent="PLEASE EMAIL sfinert@gmail.com"}});var yu=new IntersectionObserver(r=>{r.forEach(e=>{e.isIntersecting&&(e.target.classList.add("is-visible"),yu.unobserve(e.target))})},{threshold:.08});document.querySelectorAll(".work-card").forEach(r=>yu.observe(r));var vu=new IntersectionObserver(r=>{r.forEach(e=>{e.isIntersecting&&(e.target.classList.add("is-in"),vu.unobserve(e.target))})},{threshold:.25});document.querySelectorAll("[data-reveal]").forEach(r=>vu.observe(r));hi();var _u=document.querySelector(".hero");_u&&_0(_u);function _0(r){let e=r.querySelector(".hero__stage"),t=r.querySelector(".hero__frame"),n=r.querySelector("#heroField"),i=r.querySelector("#heroVideo"),s=r.querySelector("#heroCloud"),a=r.querySelector(".hero__play"),o=r.querySelector(".hero__sound"),c=matchMedia("(prefers-reduced-motion: reduce)"),l=e.getBoundingClientRect().bottom>0,u=!0,h,d=0,m,g=!1,p=!i.dataset.src,f=!1,x=[],_=()=>p&&i.readyState>=2&&(c.matches||!!m||f),y=()=>{_()&&x.splice(0).forEach(v=>v())};i.addEventListener("loadeddata",y),i.volume=.22;function A(){let v=i.paused?"\uC7AC\uC0DD":"\uC77C\uC2DC\uC815\uC9C0",T=i.muted?"\uC18C\uB9AC \uCF1C\uAE30":"\uC18C\uB9AC \uB044\uAE30";r.toggleAttribute("data-playing",!i.paused),r.toggleAttribute("data-audible",!i.muted),a.title=v,a.setAttribute("aria-label",v),o.title=T,o.setAttribute("aria-label",T)}function b(v=!0){if(!p)return;let T=++d;if(!l||!u||document.hidden||r.stageDriver?.active===!1||!(h??!c.matches)){i.paused||i.pause(),A();return}i.play().catch(U=>{T===d&&(v&&U.name==="NotAllowedError"&&!i.muted?(i.muted=!0,A(),i.play().catch(A)):A())})}a.addEventListener("click",()=>{h=i.paused,b(!1)}),o.addEventListener("click",()=>{i.muted=!i.muted,i.muted||(h=!0,b(!1)),A()});for(let v of["play","pause","volumechange"])i.addEventListener(v,A);document.addEventListener("visibilitychange",()=>{b(),m?.requestDraw()}),window.addEventListener("pagehide",()=>{u=!1,b()}),window.addEventListener("pageshow",v=>{v.persisted&&(u=!0,b(),m?.requestDraw())}),new IntersectionObserver(([v])=>{l=v.intersectionRatio>=.12,b(),m?.requestDraw()},{threshold:.12}).observe(e);function C(){if(p){if(c.matches){n.hidden=!0,s&&(s.hidden=!0),r.removeAttribute("data-scene"),y();return}if(m)n.hidden=!1,s&&(s.hidden=!1),m.requestDraw();else if(window.REVENANT_CORRIDOR){try{m=S0(window.REVENANT_CORRIDOR,{hero:r,stage:e,frame:t,canvas:n,cloudCanvas:s,video:i,isVisible:()=>l&&u&&!c.matches&&r.stageDriver?.active!==!1}),n.hidden=!1,s&&(s.hidden=!1),m.requestDraw()}catch(v){console.warn("Revenant 3D scene unavailable:",v),f=!0}y()}else if(!g){g=!0;let v=document.createElement("script");v.src="assets/revenant-corridor-data.js",v.fetchPriority="low",v.addEventListener("load",C,{once:!0}),v.addEventListener("error",()=>{f=!0,y()},{once:!0}),document.head.append(v)}}}let I=s?r:t;I.addEventListener("pointermove",v=>m?.move(v),{passive:!0}),I.addEventListener("pointerdown",v=>m?.move(v),{passive:!0});for(let v of["pointerleave","pointercancel","pointerup"])I.addEventListener(v,()=>m?.release(),{passive:!0});c.addEventListener("change",()=>{b(),C()}),r.heroApi={sync(){b(),m?.requestDraw()},ready:_,whenReady:()=>_()?Promise.resolve():new Promise(v=>x.push(v)),wake(){p||(p=!0,i.src=i.dataset.src,i.removeAttribute("data-src"),b(),C())}},A(),b(),C()}function A0({subject:r,corridor:e}){let t=r.points.slice(),n=[],i=617,s=()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296);for(let u=0;u<t.length;u+=3)n.push(1,.25+s()*.75,s());let a=e.floorBounds[0][1];for(let u=0;u<r.points.length;u+=12){let[h,d,m]=r.points.slice(u,u+3);t.push(h,a*2-d,m),n.push(2,.3+s()*.7,s())}let{min:o,max:c}=e.walkBounds;for(let u=0;u<2650;u++){let h=u%2?o[0]:c[0],d=u%3?It.lerp(h,r.center[0],s()**2*.6):It.lerp(o[0],c[0],s()),m=It.lerp(o[1]+.08,c[1]-.09,s()),g=It.lerp(o[2],c[2],s());t.push(d,m,g),n.push(0,.22+s()*.78,s())}let l=new bt;return l.setAttribute("position",new Rt(t,3)),l.setAttribute("aState",new Rt(n,3)),l}var Je=256,Mt=144;function Ga(r,e){let t=new Float32Array(r.length),n=new Float32Array(r.length);for(let i=0;i<Mt;i++)for(let s=0;s<Je;s++){let a=0;for(let o=Math.max(0,s-e);o<=Math.min(Je-1,s+e);o++)a=Math.max(a,r[i*Je+o]);t[i*Je+s]=a}for(let i=0;i<Mt;i++)for(let s=0;s<Je;s++){let a=0;for(let o=Math.max(0,i-e);o<=Math.min(Mt-1,i+e);o++)a=Math.max(a,t[o*Je+s]);n[i*Je+s]=a}return n}function Au(r,e){let t=e*2+1,n=new Float32Array(r.length),i=new Float32Array(r.length);for(let s=0;s<Mt;s++)for(let a=0;a<Je;a++){let o=0;for(let c=-e;c<=e;c++)o+=r[s*Je+Math.min(Je-1,Math.max(0,a+c))];n[s*Je+a]=o/t}for(let s=0;s<Mt;s++)for(let a=0;a<Je;a++){let o=0;for(let c=-e;c<=e;c++)o+=n[Math.min(Mt-1,Math.max(0,s+c))*Je+a];i[s*Je+a]=o/t}return i}function b0(r,e){let t=[{width:Je,height:Mt,color:r,weight:e}];for(;t.at(-1).width>1||t.at(-1).height>1;){let n=t.at(-1),i=Math.ceil(n.width/2),s=Math.ceil(n.height/2),a={width:i,height:s,color:new Float32Array(i*s*3),weight:new Float32Array(i*s)};for(let o=0;o<s;o++)for(let c=0;c<i;c++){let l=0,u=0,h=0,d=0;for(let g=0;g<2;g++)for(let p=0;p<2;p++){let f=c*2+p,x=o*2+g;if(f>=n.width||x>=n.height)continue;let _=x*n.width+f,y=n.weight[_];l+=y,u+=n.color[_*3]*y,h+=n.color[_*3+1]*y,d+=n.color[_*3+2]*y}let m=o*i+c;a.weight[m]=Math.min(1,l),l>0&&(a.color[m*3]=u/l,a.color[m*3+1]=h/l,a.color[m*3+2]=d/l)}t.push(a)}for(let n=t.length-2;n>=0;n--){let i=t[n],s=t[n+1];for(let a=0;a<i.height;a++)for(let o=0;o<i.width;o++){let c=a*i.width+o,l=i.weight[c];if(l>=1)continue;let u=Math.min(s.width-1,Math.max(0,(o+.5)/2-.5)),h=Math.min(s.height-1,Math.max(0,(a+.5)/2-.5)),d=Math.floor(u),m=Math.floor(h),g=Math.min(s.width-1,d+1),p=Math.min(s.height-1,m+1),f=u-d,x=h-m;for(let _=0;_<3;_++){let y=(b,C)=>s.color[(C*s.width+b)*3+_],A=(y(d,m)*(1-f)+y(g,m)*f)*(1-x)+(y(d,p)*(1-f)+y(g,p)*f)*x;i.color[c*3+_]=i.color[c*3+_]*l+A*(1-l)}i.weight[c]=1}}return r}function M0(r,e,t){let n=Je*Mt,i=new Float32Array(n),s=new Float32Array(n),a=new D;for(let A=0;A<r.length;A+=3)for(let[b,C]of[[i,r[A+1]],[s,e*2-r[A+1]]]){a.set(r[A],C,r[A+2]).applyMatrix4(t);let I=Math.floor((a.x*.5+.5)*Je),v=Math.floor((a.y*.5+.5)*Mt);I>=0&&I<Je&&v>=0&&v<Mt&&(b[v*Je+I]=1)}let o=Ga(s,6),c=Ga(i,4).map((A,b)=>Math.max(A,o[b])),l=Au(Au(c,2),2),h=Ga(c,9).map(A=>A>0?0:1),d=new Uint8Array(n*4);l.forEach((A,b)=>{d[b*4]=Math.round(Math.min(1,A*1.5)*255)});let m=new ai(d,Je,Mt);m.magFilter=m.minFilter=it,m.needsUpdate=!0;let g=new Uint8Array(n*4),p=new ai(g,Je,Mt);p.magFilter=p.minFilter=it;let f=document.createElement("canvas");f.width=Je,f.height=Mt;let x=f.getContext("2d",{willReadFrequently:!0}),_=new Float32Array(n*3);function y(A){x.drawImage(A,0,0,Je,Mt);let b=x.getImageData(0,0,Je,Mt).data;for(let I=0;I<Mt;I++){let v=Mt-1-I;for(let T=0;T<Je;T++){let U=(I*Je+T)*4,j=v*Je+T;_[j*3]=b[U],_[j*3+1]=b[U+1],_[j*3+2]=b[U+2]}}let C=b0(_,h.slice());for(let I=0;I<n;I++)g[I*4]=C[I*3],g[I*4+1]=C[I*3+1],g[I*4+2]=C[I*3+2],g[I*4+3]=255;p.needsUpdate=!0}return{mask:m,fill:p,refresh:y}}function w0(r,e,t,n,i,s){let a=[],o=new ct(e.verticalFov,e.aspect,.3,60);o.position.copy(t),o.quaternion.copy(n),o.updateMatrixWorld(),o.updateProjectionMatrix();let c=new Bt(1280,720,{stencilBuffer:!1,minFilter:nt,magFilter:nt}),l=new ai(new Uint8Array(4),1,1);l.needsUpdate=!0;let u={uProjTex:{value:l},uProjDepth:{value:c.texture},uProjMatrix:{value:new De().multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse)},uProjPos:{value:o.position.clone()},uProjFar:{value:o.far},uProjMix:{value:0},uProjMask:{value:l},uProjFill:{value:l}},h=M0(i.points,s,u.uProjMatrix.value),d,m=-1;function g(_,y){let A=_.onBeforeCompile;_.customProgramCacheKey=()=>"video-projection-"+y,_.onBeforeCompile=(b,C)=>{A.call(_,b,C),Object.assign(b.uniforms,u),b.vertexShader=b.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vProjWorld;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vProjWorld = (modelMatrix * vec4(transformed, 1.)).xyz;`),b.fragmentShader=b.fragmentShader.replace("#include <common>",`#include <common>
          varying vec3 vProjWorld;
          uniform sampler2D uProjTex, uProjDepth, uProjMask, uProjFill;
          uniform mat4 uProjMatrix;
          uniform vec3 uProjPos;
          uniform float uProjFar, uProjMix;`).replace("#include <output_fragment>",`
          vec4 projClip = uProjMatrix * vec4(vProjWorld, 1.);
          vec3 projNdc = projClip.xyz / max(projClip.w, 1e-4);
          vec2 projUv = projNdc.xy * .5 + .5;
          vec2 projEdge = smoothstep(vec2(0.), vec2(.006), projUv) * smoothstep(vec2(0.), vec2(.006), 1. - projUv);
          float projFragDepth = distance(vProjWorld, uProjPos);
          vec2 projPacked = texture2D(uProjDepth, projUv).rg;
          float projSceneDepth = (projPacked.r + projPacked.g / 255.) * uProjFar;
          float projVisible = 1. - smoothstep(.03, .12, projFragDepth - projSceneDepth - projFragDepth * .006);
          vec3 projNormal = normalize(cross(dFdx(vProjWorld), dFdy(vProjWorld)));
          float projFacing = smoothstep(.05, .2, abs(dot(projNormal, normalize(uProjPos - vProjWorld))));
          float projWeight = uProjMix * step(0., projClip.w) * projEdge.x * projEdge.y * projVisible * projFacing;
          vec3 projSource = mix(texture2D(uProjTex, projUv).rgb, texture2D(uProjFill, projUv).rgb, texture2D(uProjMask, projUv).r);          vec3 projLinear = pow(projSource, vec3(2.2));
          outgoingLight = mix(outgoingLight, projLinear, projWeight);
          #include <output_fragment>`).replace("#include <fog_fragment>",`#include <fog_fragment>
          gl_FragColor.rgb = mix(gl_FragColor.rgb, linearToOutputTexel(vec4(projLinear, 1.)).rgb, projWeight);`)},_.needsUpdate=!0}function p(_,y){a.forEach(g);let A=new Pt({side:Tt,uniforms:{uProjPos:u.uProjPos,uProjFar:u.uProjFar},vertexShader:`
        varying vec3 vWorld;
        void main() {
          vec4 world = modelMatrix * vec4(position, 1.);
          vWorld = world.xyz;
          gl_Position = projectionMatrix * viewMatrix * world;
        }`,fragmentShader:`
        uniform vec3 uProjPos;
        uniform float uProjFar;
        varying vec3 vWorld;
        void main() {
          float d = clamp(distance(vWorld, uProjPos) / uProjFar, 0., 1.) * 255.;
          gl_FragColor = vec4(floor(d) / 255., fract(d), 0., 1.);
        }`}),b=y.background;y.background=null,y.overrideMaterial=A,_.setRenderTarget(c),_.setClearColor(16777215,1),_.clear(),_.render(y,o),_.setRenderTarget(null),y.overrideMaterial=null,y.background=b,A.dispose()}function f(){if(d!==void 0||r.readyState<2)return d;try{let _=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});_.drawImage(r,0,0,1,1),_.getImageData(0,0,1,1),d=!0}catch{d=!1}if(d){let _=new _r(r);_.minFilter=it,_.generateMipmaps=!1,u.uProjTex.value=_}return d}function x(_,y){let A=f();u.uProjMix.value+=((A?1:0)-u.uProjMix.value)*_,!(!A||!y||r.currentTime===m)&&(m=r.currentTime,h.refresh(r),u.uProjMask.value=h.mask,u.uProjFill.value=h.fill)}return{materials:a,attach:p,update:x}}function S0(r,{hero:e,stage:t,frame:n,canvas:i,cloudCanvas:s,video:a,isVisible:o}){_t.enabled=!0;let c=new En({canvas:i,alpha:!0,antialias:!0,powerPreference:"high-performance"});c.outputEncoding=Ve,c.setPixelRatio(Math.min(devicePixelRatio||1,1.4)),c.autoClear=!1;let l=s&&new En({canvas:s,alpha:!1,antialias:!1,powerPreference:"high-performance"});l?.setPixelRatio(c.getPixelRatio()),l?.setClearColor(0,1);let{camera:u,subject:h}=r,d=new ct(u.verticalFov,u.aspect,.075,80),m=new D(...u.position),g=new Ct(...u.quaternion).normalize(),p=new D(0,0,-1).applyQuaternion(g),f=new we,x=new we,_=new Yt;_.background=new Se(2634564),_.fog=new pr(3754589,14,41);let y={floor:{color:3160647,shininess:34,specular:2504265},wall:{color:6648190,shininess:26,specular:2700357},door:{color:2634822,shininess:35,specular:2634823},detail:{color:5069674,shininess:32},fixture:{color:10204349,emissive:9218239,emissiveIntensity:.48},mirror:{color:7901605,emissive:6522780,emissiveIntensity:.57}},A=w0(a,u,m,g,h,r.corridor.floorBounds[0][1]),b=m.z-1;for(let{kind:J,positions:ce}of r.meshes){let Re=[];for(let Te=0;Te<ce.length;Te+=9)if(!(ce[Te+2]>b&&ce[Te+5]>b&&ce[Te+8]>b))for(let Oe=0;Oe<9;Oe++)Re.push(ce[Te+Oe]);let Ne=new bt;Ne.setAttribute("position",new Rt(Re,3)),Ne.computeVertexNormals();let ke=new Mr({...y[J],side:Tt});A.materials.push(ke),J==="floor"&&(ke.onBeforeCompile=Te=>{Te.vertexShader=Te.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vFloorPosition;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vFloorPosition = position.xz;`),Te.fragmentShader=Te.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vFloorPosition;`).replace("#include <output_fragment>",`
            vec2 floorLight = (vFloorPosition - vec2(-1.0, -19.0)) * vec2(.45, .09);
            float reflection = exp(-dot(floorLight, floorLight));
            outgoingLight += reflection * vec3(.065, .095, .14);
            #include <output_fragment>
          `)}),_.add(new tt(Ne,ke))}let C=new At({color:3226441});C.onBeforeCompile=J=>{J.vertexShader=J.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vPanelPosition;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vPanelPosition = position.xz;`),J.fragmentShader=J.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vPanelPosition;`).replace("#include <color_fragment>",`
        #include <color_fragment>
        vec2 panels = (vPanelPosition - vec2(-2.2263, .4825)) / vec2(1.18, .6024);
        vec2 dist = .5 - abs(fract(panels) - .5);
        vec2 edge = smoothstep(vec2(.003), vec2(.017) + fwidth(panels), dist);
        float pattern = fract(sin(dot(floor(panels), vec2(31.72, 73.15))) * 4313.72);
        diffuseColor.rgb *= (.9 + .15 * pattern) * mix(.39, 1.0, edge.x * edge.y);
      `)};let I=new dn(12.25,31.6);I.rotateX(Math.PI/2).translate(-1,3.53,-10.95),_.add(new tt(I,C)),A.materials.push(C),A.attach(c,_),_.add(new Wi(13886964,5530229,.77));let v=new nn(14742015,.61);v.position.set(-1.2,7,3),_.add(v);let T=new nn(12829423,.3);T.position.set(3,1,-18),_.add(T);let U=new qi(12706029,.66,24);U.position.set(h.center[0],2.55,-22),_.add(U);let j=new Yt,ee={uTime:{value:0},uPointer:{value:f},uPointerStrength:{value:0},uWholeScene:{value:0},uAspect:{value:1},uPixelRatio:{value:c.getPixelRatio()},uAudio:{value:new D},uSubject:{value:new D(...h.center)}},z=new Pt({uniforms:ee,transparent:!0,depthTest:!1,depthWrite:!1,blending:rr,vertexShader:`
      attribute vec3 aState;
      uniform float uTime, uPointerStrength, uWholeScene, uAspect, uPixelRatio;
      uniform vec2 uPointer;
      uniform vec3 uAudio, uSubject;
      varying vec3 vColor;
      varying float vIntensity;
      void main() {
        float subject = step(.5, aState.x);
        float reflection = step(1.5, aState.x);
        float weight = aState.y;
        float seed = aState.z;
        float phase = uTime * (.4 + seed * .36) + position.z * .27 + seed * 6.28;
        vec3 p = position;
        p.xy += vec2(cos(phase), sin(phase * .81)) * mix(.075, .015, subject);
        p += (p - uSubject) * uAudio.x * .035 * subject;
        vec4 viewPoint = modelViewMatrix * vec4(p, 1.);
        vec4 projected = projectionMatrix * viewPoint;
        vec2 delta = projected.xy / max(projected.w, .01) - uPointer;
        vec2 screenDelta = delta * vec2(uAspect, 1.);
        float proximity = (1. - smoothstep(.012, .32, length(screenDelta))) * uPointerStrength * (1. - reflection);
        projected.xy += projected.w * delta * proximity * (.55 + .55 * subject);
        gl_Position = projected;

        float depth = -viewPoint.z;
        float edge = smoothstep(.35, 1.9, depth) * (1. - smoothstep(18., 33., depth));
        float flicker = .7 + .3 * sin(phase + seed * 16.);
        float pitch = step(.89, seed) * uAudio.z;
        vec3 violet = vec3(.69, .46, .98);
        vec3 teal = vec3(.35, .89, .92);
        float tint = .52 + .46 * sin(position.x * 1.05 + position.y * .78 + uTime * .24);
        vColor = mix(violet, teal, smoothstep(.07, .92, tint + (seed - .5) * .42 + .07 * uAudio.y));
        vColor = mix(vColor, vec3(.88, .95, 1.), proximity * .28 + pitch * .23);
        float presence = mix(.014 + .17 * uWholeScene, .12 + .58 * uWholeScene, subject);
        float reflectance = uWholeScene * .37 * (1. - smoothstep(.2, 2.7, abs(position.y)));
        vIntensity = mix(1., reflectance, reflection) * edge * weight * (.6 + .25 * flicker) *
          (presence + proximity * mix(.16, .7, subject) + pitch * (.15 + .4 * uWholeScene));
        gl_PointSize = uPixelRatio * clamp((4. + 11. * weight) / max(depth, 1.) +
          proximity * 1.4 + pitch * .75, .85, 3.4);
      }`,fragmentShader:`
      varying vec3 vColor;
      varying float vIntensity;
      void main() {
        float radius = length(gl_PointCoord - vec2(.5)) * 2.;
        float core = 1. - smoothstep(.07, .62, radius);
        float halo = (1. - smoothstep(.2, 1., radius)) * .24;
        gl_FragColor = vec4(vColor, min(.88, (core + halo) * vIntensity));
      }`}),O=new zi(A0(r),z);O.frustumCulled=!1,j.add(O);let L=new Bt(1,1,{stencilBuffer:!1}),k=new Yt,Q=new fn(-1,1,1,-1,0,2);Q.position.z=1;let V=new At({map:L.texture,transparent:!0,depthTest:!1,depthWrite:!1});k.add(new tt(new dn(2,2),V));let X=0,te=0,ne,P=0,q=0,se=1,B=1,ue=new D;function le(J){if(P=0,i.hidden||!o()||document.hidden){q=0;return}let ce=q?Math.min(.05,(J-q)/1e3):1/60;q=J;let Re=1-Math.exp(-ce*8),Ne=e.stageDriver,ke=Ne?It.clamp(Ne.progress,0,1):It.clamp(-e.getBoundingClientRect().top/B,0,1);ne??(ne=ke),ne+=(ke-ne)*Re;let Te=It.smoothstep(ne,.075,.32),Oe=It.smoothstep(ne,.072,1);e.toggleAttribute("data-entered",ke>.06),e.toggleAttribute("data-scene",Te>.98),f.lerp(x,Re),X+=(te-X)*Re,ee.uTime.value+=ce,ee.uPointerStrength.value=X,ee.uWholeScene.value=Te,A.update(Re,Te>0);let qe=!a.paused&&window.REVENANT_HERO?.bands[Math.floor(a.currentTime*30)];qe?ee.uAudio.value.lerp(ue.set(qe[0],qe[1],qe[2]).multiplyScalar(1/255),Re):ee.uAudio.value.multiplyScalar(1-Re),d.position.copy(m).addScaledVector(p,Oe*(d.aspect<.84?3.5:5.2)+(Ne?.push||0)),d.position.x+=f.x*X*Te*.17,d.position.y+=f.y*X*Te*.085,d.quaternion.copy(g),d.rotateY(-f.x*X*Te*.035),d.rotateX(f.y*X*Te*.022),c.setRenderTarget(null),c.setClearColor(0,0),c.clear(),Te>=.999?c.render(_,d):Te>0&&(c.setRenderTarget(L),c.render(_,d),c.setRenderTarget(null),V.opacity=Te,c.render(k,Q)),(l||c).render(j,d),he()}function he(){!P&&!i.hidden&&o()&&!document.hidden&&(P=requestAnimationFrame(le))}function oe(){let J=t.clientWidth;se=Math.max(1,t.clientHeight),B=Math.max(1,e.offsetHeight-se),c.setSize(J,se,!1),l?.setSize(J,se,!1);let ce=c.getDrawingBufferSize(new we);L.setSize(ce.x,ce.y),d.aspect=J/se;let Re=It.degToRad(u.verticalFov/2),Ne=Math.max(1,d.aspect/u.aspect);d.fov=2*It.radToDeg(Math.atan(Math.tan(Re)/Ne)),d.updateProjectionMatrix(),ee.uAspect.value=d.aspect,he()}function me(J){if(i.hidden)return;let ce=n.getBoundingClientRect();x.set((J.clientX-ce.left)/ce.width*2-1,1-(J.clientY-ce.top)/ce.height*2),!te&&X<.01&&f.copy(x),te=1,he()}i.addEventListener("webglcontextlost",()=>{i.hidden=!0,s&&(s.hidden=!0),e.removeAttribute("data-scene")},{once:!0});let Me=new ResizeObserver(oe);return Me.observe(t),Me.observe(e),oe(),{move:me,release(){te=0},requestDraw:he}}hi();var bu="media/stage/station-space-plate-4k.jpg",E0=4,Mu="shinjuku",wu=document.querySelector('.backdrops [data-work="station"]'),Su=document.querySelector("#stage"),qa=matchMedia("(prefers-reduced-motion: reduce)"),T0=matchMedia("(pointer: coarse)"),R0=location.protocol==="file:",Eu=()=>{wu&&Su?.stepHooks&&!R0&&!qa.matches&&!T0.matches&&innerWidth>=760&&C0(wu,Su)};document.readyState==="loading"?addEventListener("DOMContentLoaded",Eu,{once:!0}):setTimeout(Eu);function C0(r,e){let t=document.createElement("canvas");t.className="backdrop backdrop--space",t.setAttribute("aria-hidden","true"),r.after(t);let n=document.createElement("p");n.className="space-cue",n.setAttribute("aria-hidden","true"),n.innerHTML="<i></i><span>Scroll \xB7 \uACF5\uAC04\uC73C\uB85C \uB4E4\uC5B4\uAC00\uAE30</span>",e.append(n);let i,s=!1,a=!1,o=!1;function c(){if(i||s||a)return;if(window.STATION_SPACE)return l();s=!0;let x=document.createElement("script");x.src="assets/station-space-data.js",x.fetchPriority="low",x.addEventListener("load",l,{once:!0}),x.addEventListener("error",()=>{a=!0},{once:!0}),document.head.append(x)}function l(){if(s=!1,i||a||!window.STATION_SPACE)return;let x=new Image;x.decoding="async",x.addEventListener("load",()=>{try{i=L0(window.STATION_SPACE,t,x)}catch(A){a=!0,console.warn("Station space unavailable:",A);return}f(!0)},{once:!0});let _=document.createElement("canvas").getContext("webgl"),y=_&&_.getParameter(_.MAX_TEXTURE_SIZE)>=4320;if(_?.getExtension("WEBGL_lose_context")?.loseContext(),x.src=r.currentSrc||r.src||r.dataset.src,y&&bu){let A=()=>{let b=new Image;b.decoding="async",b.addEventListener("load",()=>i?.upgrade(b),{once:!0}),b.src=bu};"requestIdleCallback"in window?requestIdleCallback(A,{timeout:6e3}):setTimeout(A,3e3)}}let u={[Mu]:0,about:1,contact:.6},h=x=>r.classList.contains("is-on")?x===Mu?0:e.dataset.hero==="shinjuku"&&x in u?u[x]:null:null,d=0,m=e.dataset.cut;function g(){t.classList.add("is-on")}function p(){t.classList.add("is-cut"),t.classList.remove("is-on"),t.offsetWidth,t.classList.remove("is-cut"),i.reset(),i.setRunning(!1),d=0}function f(x){r.getAttribute("src")&&c();let _=e.dataset.cut,y=m;m=_;let A=h(_);if(n.classList.toggle("is-on",!!i&&A===0),!i)return;if(A===null){r.classList.contains("is-on")?i.setRunning(!1):p();return}let b=x===!0||y!==_&&h(y)!==null;A!==d?(d=A,A>0?(g(),i.setRunning(!document.hidden),b?i.to(A,2300):i.set(A)):b?i.to(0,1600,()=>{d===0&&p()}):p()):A>0&&(g(),i.setRunning(!document.hidden))}new MutationObserver(()=>f()).observe(r,{attributes:!0,attributeFilter:["class","src"]}),new MutationObserver(()=>f()).observe(e,{attributes:!0,attributeFilter:["data-cut","data-hero"]}),document.addEventListener("visibilitychange",()=>f()),qa.addEventListener("change",()=>{qa.matches&&(i&&p(),t.remove(),n.remove(),a=!0,i=null)}),f()}function Wa(r,e){let t=atob(r),n=new Uint8Array(t.length);for(let i=0;i<t.length;i++)n[i]=t.charCodeAt(i);return new e(n.buffer)}function Tu(r){return new De().set(...r)}function L0(r,e,t){let n=new En({canvas:e,antialias:!1,alpha:!1,powerPreference:"high-performance"});n.setPixelRatio(Math.min(devicePixelRatio||1,1.5)),n.setClearColor(725524,1);let i=r.camera.width/r.camera.height,s=Tu(r.camera.world),a=Tu(r.camera.projection),o=s.clone().invert(),c=new oi;c.matrixAutoUpdate=!1,c.matrix.copy(s),c.updateMatrixWorld(!0),c.projectionMatrix.copy(a),c.projectionMatrixInverse.copy(a).invert();let l=new oi;l.matrixAutoUpdate=!1;let u=new Yt,{min:h,max:d}=r.bounds,m=d.map((J,ce)=>J-h[ce]),g=150,p=new D().setFromMatrixPosition(s),f=new ut(t);f.minFilter=it,f.generateMipmaps=!1;let x=document.createElement("canvas");x.width=512,x.height=Math.round(512*t.naturalHeight/t.naturalWidth),x.getContext("2d").drawImage(t,0,0,x.width,x.height);let _=new Ar(x);_.minFilter=un,_.generateMipmaps=!0,_.needsUpdate=!0,f.needsUpdate=!0;let y=new Bt(1440,956,{stencilBuffer:!1,minFilter:nt,magFilter:nt}),A={uPlate:{value:f},uSmear:{value:_},uDepth:{value:y.texture},uProj:{value:new De().multiplyMatrices(a,o)},uProjPos:{value:p},uFar:{value:g},uFog:{value:new Se(725524)}},b=new Pt({uniforms:A,side:Tt,vertexShader:`
      attribute vec3 color;
      varying vec3 vWorld;
      varying vec3 vColor;
      void main() {
        vec4 world = modelMatrix * vec4(position, 1.);
        vWorld = world.xyz;
        vColor = color;
        gl_Position = projectionMatrix * viewMatrix * world;
      }`,fragmentShader:`
      uniform sampler2D uPlate, uDepth, uSmear;
      uniform mat4 uProj;
      uniform vec3 uProjPos, uFog;
      uniform float uFar;
      varying vec3 vWorld;
      varying vec3 vColor;
      void main() {
        vec4 clip = uProj * vec4(vWorld, 1.);
        vec2 uv = clip.xy / max(clip.w, 1e-4) * .5 + .5;
        vec2 edge = smoothstep(vec2(0.), vec2(.004), uv) * smoothstep(vec2(0.), vec2(.004), 1. - uv);
        float fragDepth = distance(vWorld, uProjPos);
        vec2 packed = texture2D(uDepth, uv).rg;
        float sceneDepth = (packed.r + packed.g / 255.) * uFar;
        float visible = 1. - smoothstep(.02, .09, fragDepth - sceneDepth - fragDepth * .004);
        float weight = step(0., clip.w) * edge.x * edge.y * visible;
        float fog = smoothstep(6., 45., fragDepth);
        // Gaps the still cannot cover: a blurred smear of the same image (same texture feel), toned by the vertex colour.
        vec3 smear = texture2D(uSmear, clamp(uv, 0., 1.), 1.5).rgb;
        vec3 fallback = mix(mix(vColor * .82, smear * .85, .7), uFog, fog * .4);
        gl_FragColor = vec4(mix(fallback, texture2D(uPlate, uv).rgb, weight), 1.);
      }`});for(let J of r.chunks){let ce=Wa(J.v,Int16Array),Re=new Float32Array(ce.length);for(let Te=0;Te<ce.length;Te++){let Oe=Te%3;Re[Te]=h[Oe]+(ce[Te]+32768)/65535*m[Oe]}let Ne=new bt;Ne.setAttribute("position",new rt(Re,3)),Ne.setAttribute("color",new rt(Wa(J.c,Uint8Array),3,!0)),Ne.setIndex(new rt(Wa(J.i,Uint16Array),1));let ke=new tt(Ne,b);ke.frustumCulled=!1,u.add(ke)}let C=new Pt({side:Tt,uniforms:{uProjPos:A.uProjPos,uFar:A.uFar},vertexShader:`
      varying vec3 vWorld;
      void main() {
        vec4 world = modelMatrix * vec4(position, 1.);
        vWorld = world.xyz;
        gl_Position = projectionMatrix * viewMatrix * world;
      }`,fragmentShader:`
      uniform vec3 uProjPos;
      uniform float uFar;
      varying vec3 vWorld;
      void main() {
        float d = clamp(distance(vWorld, uProjPos) / uFar, 0., 1.) * 255.;
        gl_FragColor = vec4(floor(d) / 255., fract(d), 0., 1.);
      }`});u.overrideMaterial=C,n.setRenderTarget(y),n.setClearColor(16777215,1),n.clear(),n.render(u,c),n.setRenderTarget(null),n.setClearColor(725524,1),u.overrideMaterial=null,C.dispose();let I=new Yt,v=new fn(-1,1,1,-1,0,1),T=new we(1,1);I.add(new tt(new dn(2,2),new Pt({uniforms:{uPlate:A.uPlate,uScale:{value:T}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vNdc; void main() { vNdc = position.xy; gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:"uniform sampler2D uPlate; uniform vec2 uScale; varying vec2 vNdc; void main() { gl_FragColor = vec4(texture2D(uPlate, vNdc / uScale * .5 + .5).rgb, 1.); }"}))),n.autoClear=!1;function U(){n.clear(),n.render(I,v),n.clearDepth(),n.render(u,l)}let j=new we(.14,.07),ee=new we(.011,.007),z=new we,O=new we,L=0,k=null,Q=!1,V=0,X=0,te=0,ne=0,P=J=>J<.5?4*J*J*J:1-Math.pow(-2*J+2,3)/2;addEventListener("pointermove",J=>{O.set(J.clientX/innerWidth*2-1,J.clientY/innerHeight*2-1)},{passive:!0});let q=new De,se=new Oi,B=new D,ue=new De;function le(){let J=e.clientWidth,ce=e.clientHeight;if(!J||!ce||J===te&&ce===ne)return;te=J,ne=ce,n.setSize(J,ce,!1);let Re=J/ce,Ne=Re>i?1:i/Re,ke=Re>i?Re/i:1;ue.makeScale(Ne,ke,1),T.set(Ne,ke),l.projectionMatrix.multiplyMatrices(ue,a),l.projectionMatrixInverse.copy(l.projectionMatrix).invert()}function he(){let J=L*(1-.35*L);B.set(z.x*j.x*J,-z.y*j.y*J,-E0*L),se.set(z.y*ee.y*J,-z.x*ee.x*J,0),q.makeRotationFromEuler(se).setPosition(B),l.matrix.multiplyMatrices(s,q),l.matrixWorldNeedsUpdate=!0}function oe(J){if(k){let ce=Math.min(1,(J-k.start)/k.duration);if(L=k.from+(k.to-k.from)*P(ce),ce>=1){let Re=k.done;k=null,Re?.()}}}function me(J){if(V=0,!Q){X=0;return}let ce=X?Math.min(.05,(J-X)/1e3):1/60;X=J,z.lerp(O,1-Math.exp(-ce*3)),oe(J),le(),he(),U(),Q&&(V=requestAnimationFrame(me))}function Me(J=0,ce=0,Re=0){z.set(J,ce),O.set(J,ce),k=null,L=Re,le(),he(),U()}return window.__stationSpace={renderPose:Me,depth:()=>L},le(),he(),U(),{ready:()=>!0,upgrade(J){let ce=new ut(J);ce.minFilter=it,ce.generateMipmaps=!1,ce.needsUpdate=!0,A.uPlate.value=ce},to(J,ce,Re){k={from:L,to:J,start:performance.now(),duration:ce,done:Re}},reset(){k=null,L=0},set(J){k=null,L=J},setRunning(J){J!==Q&&(Q=J,J&&!V&&(V=requestAnimationFrame(me)))}}}var Ru=document.querySelector(".works-reel");Ru&&P0(Ru);function P0(r){let e=r.querySelector(".reel-stage"),t=r.querySelector(".reel-world"),[n,i]=r.querySelectorAll(".reel-line"),s=r.querySelector(".reel-caption"),a=r.querySelector(".reel-status"),o=r.querySelector(".reel-label"),c=document.querySelector("#projectDialog"),l=matchMedia("(prefers-reduced-motion: reduce)"),u=new Set(["revenant","ritual","heavener"]),h=[...document.querySelectorAll(".work-card[data-project]")].map((L,k)=>({key:L.dataset.project,title:L.querySelector("h3")?.textContent.trim()||L.dataset.project,kind:L.querySelector(".eyebrow")?.textContent.trim()||"",poster:L.querySelector("img")?.getAttribute("src"),number:String(k+1).padStart(2,"0")})),d=String(h.length).padStart(2,"0");s.querySelector("span").textContent=` \u2014 ${d} WORKS`;let m=h.map(L=>{let k=document.createElement("button");k.type="button",k.className="reel-card",k.setAttribute("aria-label",`${L.title} \uC0C1\uC138 \uBCF4\uAE30`);let Q=document.createElement("span");Q.className="reel-card__media";let V=document.createElement("img");V.src=L.poster,V.alt="",V.decoding="async",V.draggable=!1,Q.append(V);let X;u.has(L.key)&&(X=document.createElement("video"),X.src=`media/previews/${L.key}.mp4`,X.muted=!0,X.loop=!0,X.playsInline=!0,X.preload="metadata",X.setAttribute("aria-hidden","true"),X.addEventListener("playing",()=>X.classList.add("is-playing")),Q.append(X));let te=document.createElement("span");return te.className="reel-card__meta",te.innerHTML=`<b>${L.number}</b>`,te.append(L.title),k.append(Q,te),k.addEventListener("click",()=>{Ki(L.key,k),c?.open&&c.addEventListener("close",()=>k.focus({preventScroll:!0}),{once:!0})}),k.addEventListener("pointerenter",()=>ee(L)),k.addEventListener("pointerleave",z),t.append(k),{button:k,video:X,work:L}}),g,p=0,f=0,x=0,_=!1,y="";function A(){let L=e.clientWidth,k=e.clientHeight,Q=L/k<.9,V=Math.max(700,k*1.15),X=Q?Math.min(L*.62,420):Math.min(L*.3,520),te=X*10/16;e.style.perspective=`${V}px`,r.style.setProperty("--card-w",`${X}px`),r.style.setProperty("--card-h",`${te}px`);let ne=-.85*Math.PI,P=1.3*Math.PI,q=V*(Q?.9:.78),se=V*(Q?3.6:6.5),B=Q?.62:.47,ue=[],le=[0],he=900;for(let M=0;M<=he;M++){let Z=M/he,re=ne+(P-ne)*Z,ae=q+(se-q)*((1-Math.cos(re))/2)**.8,pe=-Math.sin(re)*L*B,xe=k*(.34-.7*Z),R=[pe*ae/V,xe*ae/V,V-ae];if(M){let H=ue[M-1];le.push(le[M-1]+Math.hypot(R[0]-H[0],R[1]-H[1],R[2]-H[2]))}ue.push(R)}let oe=Q?3:5,me=Math.ceil(h.length/oe),Me=L*(Q?.92:.8),J=Me*.018,ce=(Me-J*(oe-1))/oe,Re=ce*10/16,Ne=J*1.25+26,ke=k-(Q?210:230),Te=Math.min(1,ke/(me*Re+(me-1)*Ne));ce*=Te,Re*=Te,J*=Te,Ne=J*1.25+26;let Oe=me*Re+(me-1)*Ne,qe=h.map((M,Z)=>{let re=Math.floor(Z/oe),ae=Math.min(oe,h.length-re*oe),pe=Z%oe;return[-(ae*ce+(ae-1)*J)/2+ce/2+pe*(ce+J),-Oe/2+Re/2+re*(Re+Ne)+k*.015,0]}),xt=X*1.07,lt=X*3,E=le[he];g={P:V,cardW:X,rail:ue,lengths:le,length:E,grid:qe,gridScale:ce/X,step:xt,landSpan:lt,travel:E+(h.length-1)*xt+lt},I(!0)}function b(L){let{rail:k,lengths:Q}=g,V=0,X=Q.length-1;for(;X-V>1;){let oe=V+X>>1;Q[oe]<L?V=oe:X=oe}let te=(L-Q[V])/Math.max(1e-6,Q[X]-Q[V]),ne=k[V].map((oe,me)=>oe+(k[X][me]-oe)*te),P=k[Math.max(0,V-2)],q=k[Math.min(k.length-1,X+2)],se=Vr(q.map((oe,me)=>oe-P[me])),B=[0,1,0],ue=Vr(B.map((oe,me)=>oe-se[me]*Xa(B,se))),le=Cu(se,ue),he=[-ne[0],-ne[1],g.P-ne[2]];return Xa(le,he)<0&&(se=se.map(oe=>-oe),le=le.map(oe=>-oe)),{position:ne,tangent:se,up:ue,normal:le,scale:1}}function C(L,k,Q){let V=Vr(L.tangent.map((ne,P)=>ne+(k.tangent[P]-ne)*Q)),X=L.up.map((ne,P)=>ne+(k.up[P]-ne)*Q);X=Vr(X.map((ne,P)=>ne-V[P]*Xa(X,V)));let te=L.position.map((ne,P)=>ne+(k.position[P]-ne)*Q);return te[2]+=Math.sin(Math.PI*Q)*g.P*.12,{position:te,tangent:V,up:X,normal:Cu(V,X),scale:L.scale+(k.scale-L.scale)*Q}}function I(L){if(!g)return;let k=f,Q=g.travel*di((k-.03)/.85),V;m.forEach(({button:P,work:q},se)=>{let B=Q-se*g.step,ue,le=1;if(B<=g.length)ue=b(Math.max(0,B)),le=Ya(di(B/(g.cardW*1.6))),B>0&&(!V||ue.position[2]>V.z)&&(V={z:ue.position[2],work:q});else{let ce={position:g.grid[se],tangent:[1,0,0],up:[0,1,0],normal:[0,0,1],scale:g.gridScale};ue=C(b(g.length),ce,I0(di((B-g.length)/g.landSpan)))}let{tangent:he,up:oe,normal:me,position:Me,scale:J}=ue;P.style.transform=`matrix3d(${he[0]*J},${he[1]*J},${he[2]*J},0,${oe[0]*J},${oe[1]*J},${oe[2]*J},0,${me[0]*J},${me[1]*J},${me[2]*J},0,${Me[0]},${Me[1]},${Me[2]},1)`,P.style.opacity=le.toFixed(3),P.style.visibility=le<.01?"hidden":""});let X=di(k/.62);n.style.transform=`translate3d(${-48+X*118}vw,0,0)`,i.style.transform=`translate3d(${48-X*118}vw,0,0)`;let te=1-Ya(di((k-.6)/.14));n.style.opacity=i.style.opacity=te.toFixed(3),s.style.opacity=(1-Ya(di((k-.5)/.1))).toFixed(3),r.toggleAttribute("data-landed",k>.9);let ne=k>.9?`${d} WORKS \u2014 \uCE74\uB4DC\uB97C \uB20C\uB7EC \uC790\uC138\uD788 \uBCF4\uAE30`:V?`${V.work.number} / ${d} \u2014 ${V.work.title}`:k>.3?`${d} WORKS`:"SCROLL TO PLAY";(L||ne!==y)&&(a.textContent=y=ne)}function v(){let L=r.getBoundingClientRect(),k=Math.max(1,r.offsetHeight-e.offsetHeight);p=l.matches?1:di(-L.top/k)}function T(){x=0,v();let L=p-f;f=Math.abs(L)<4e-4?p:f+L*.1,I(),_&&f!==p&&(x=requestAnimationFrame(T))}function U(){!x&&_&&(x=requestAnimationFrame(T))}function j(){let L=_&&!l.matches&&!document.hidden&&!c?.open;for(let{video:k}of m)k&&(L?k.play().catch(()=>{}):k.paused||k.pause())}function ee(L){r.hasAttribute("data-landed")&&(o.innerHTML=`<b>${L.number}</b>`,o.append(L.title,Object.assign(document.createElement("small"),{textContent:L.kind})),o.hidden=!1)}function z(){o.hidden=!0}e.addEventListener("pointermove",L=>{let k=e.getBoundingClientRect();o.style.translate=`${L.clientX-k.left+16}px ${L.clientY-k.top+18}px`},{passive:!0}),new IntersectionObserver(([L])=>{_=L.isIntersecting,j(),U()}).observe(r),addEventListener("scroll",U,{passive:!0}),new ResizeObserver(()=>{A(),U()}).observe(e),document.addEventListener("visibilitychange",j),c&&new MutationObserver(j).observe(c,{attributes:!0,attributeFilter:["open"]});function O(){r.classList.toggle("is-static",l.matches),v(),f=p,A(),j()}l.addEventListener("change",O),O(),r.classList.add("is-ready")}function di(r){return Math.min(1,Math.max(0,r))}function Ya(r){return r*r*(3-2*r)}function I0(r){return 1-(1-r)**3}function Xa(r,e){return r[0]*e[0]+r[1]*e[1]+r[2]*e[2]}function Cu(r,e){return[r[1]*e[2]-r[2]*e[1],r[2]*e[0]-r[0]*e[2],r[0]*e[1]-r[1]*e[0]]}function Vr(r){let e=Math.hypot(r[0],r[1],r[2])||1;return[r[0]/e,r[1]/e,r[2]/e]}var Lu=document.querySelector("#stage");Lu&&D0(Lu);function D0(r){let e=matchMedia("(prefers-reduced-motion: reduce)"),t="cubic-bezier(.25,1,.5,1)",n="cubic-bezier(.33,1,.68,1)",i="cubic-bezier(.32,0,.67,0)",s="cubic-bezier(.65,0,.35,1)",a=1200,o=1700,c=6500,l=["circle(0% at 50% 48%)","circle(76% at 50% 48%)"],u=[...r.querySelectorAll(".cut")],h={revenant:r.querySelector('[data-cut="film"]'),shinjuku:r.querySelector('[data-cut="shinjuku"]')},d=new URLSearchParams(location.search).get("hero"),m=d in h?d:location.hash==="#shinjuku"?"shinjuku":Math.random()<.5?"revenant":"shinjuku",g=()=>h[m==="revenant"?"shinjuku":"revenant"];h.shinjuku&&(u.splice(u.indexOf(g()),1),u.splice(u.indexOf(h[m]),1),u.unshift(h[m]),g().hidden=!0);let p=u.map(w=>w.dataset.cut),f={film:0,about:1,contact:.72},x=["about","contact"],_=w=>m==="shinjuku"&&(p[w]==="shinjuku"||x.includes(p[w])),y=w=>_(w)?"shinjuku":p[w],A=w=>_(w)||!(p[w]in f),b=r.stageDriver={progress:0,push:0,active:!0},C=r.stepHooks=[],I=w=>C.some(N=>N(w)),v=r.querySelector(".backdrops"),T=r.querySelector(".light"),U=r.querySelector(".word"),j=[...U.querySelectorAll("i")],ee=[...r.querySelectorAll(".rail > button")],z=r.querySelector(".rail__count b"),O=r.querySelector("#heroVideo"),L=0,k=!0,Q=0;function V(){k=!1,Q=performance.now()}let X=new Set,te=new Set;function ne(w,N,K){e.matches||!w||X.add(w.animate(N,{fill:"both",...K}))}function P(){X.forEach(w=>w.cancel()),X.clear(),te.forEach(clearTimeout),te.clear()}function q(w,N){let K=setTimeout(()=>{te.delete(K),w()},e.matches?0:N);te.add(K)}let se=new Map;function B(w,N,{delay:K=0,duration:ie=1200,ease:ve=Ee=>1-(1-Ee)**3}={}){let Ee={};if(se.set(w,Ee),e.matches){b[w]=N;return}let Le=performance.now()+K,$e,je=at=>{if(se.get(w)===Ee){if(at>=Le){$e??($e=b[w]);let ht=Math.min(1,(at-Le)/ie);if(b[w]=$e+(N-$e)*ve(ht),ht===1)return}requestAnimationFrame(je)}};requestAnimationFrame(je)}function ue(w,N){let K=[],ie=innerHeight;for(let ve=0;ve<=54;ve++){let Ee=ve/54*1.8,Le=ve===54?0:Ee<.47?1-1.506*Ee:.293*Math.exp(-(Ee-.47)/.232),$e=N?(1-Le)*-w*ie:Le*w*ie;K.push({transform:`translateY(${$e.toFixed(1)}px)`,offset:ve/54})}return K}function le(w,N,K){w.querySelectorAll("[data-g]").forEach(ie=>{ne(ie,ue(N,!1),{duration:a,delay:K+Number(ie.dataset.g),easing:"linear"})}),w.querySelectorAll("[data-in]").forEach((ie,ve)=>{let Ee=K+160+ve*70;if(ie.dataset.in==="fade")ne(ie,[{opacity:0},{opacity:1}],{duration:420,delay:Ee+120,easing:"linear"});else{let Le=ie.dataset.in==="down"?-104:104;ne(ie.firstElementChild,[{transform:`translateY(${Le}%)`},{transform:"none"}],{duration:900,delay:Ee,easing:n})}})}function he(w,N){w.querySelectorAll("[data-g]").forEach(K=>{ne(K,ue(N,!0),{duration:a,delay:Number(K.dataset.g)*.4,easing:"linear"})}),w.querySelectorAll("[data-in]").forEach((K,ie)=>{if(K.dataset.in==="fade")ne(K,[{opacity:1},{opacity:0}],{duration:160,easing:"linear"});else{let ve=K.dataset.in==="down"?-104:104;ne(K.firstElementChild,[{transform:"none"},{transform:`translateY(${ve}%)`}],{duration:280,delay:ie*20,easing:i})}})}function oe(w,N){let K=`translateY(${Math.ceil(U.getBoundingClientRect().height)+8}px)`;j.forEach((ie,ve)=>{w?ne(ie,[{transform:K},{transform:"none"}],{duration:950,delay:N+ve*75,easing:t}):ne(ie,[{transform:"none"},{transform:K}],{duration:450,delay:N+ve*65,easing:i})})}function me(w,N,K){K&&w.classList.add("is-cut"),w.classList.toggle("is-on",N),K&&(w.offsetWidth,w.classList.remove("is-cut"))}let Me=new Map;r.querySelectorAll(".cut--reel").forEach(w=>{let N=[...w.querySelectorAll(".card")],K=W=>w.querySelector(`[data-f="${W}"]`),ie={eyebrow:K("eyebrow"),title:K("title"),desc:K("desc"),meta:K("meta")},ve=w.querySelector(".reel__open"),Ee=W=>v.querySelector(`[data-work="${W.dataset.work}"]`),Le=0,$e=!1,je=!1,at=!1,ht=0,gn=0,Wn;function Ns(W){W.dataset.src&&(W.dataset.work==="station"?(W.classList.add("is-loading"),W.src=W.dataset.src,(W.decode?W.decode():Promise.resolve()).catch(()=>{}).then(()=>W.classList.remove("is-loading"))):W.src=W.dataset.src,W.removeAttribute("data-src"))}function S(W){Ns(W),!(W.tagName!=="VIDEO"||e.matches)&&(W.currentTime=0,W.play().catch(()=>{}))}function Y(){clearTimeout(ht),Wn?.cancel(),!(!$e||je||at||e.matches||document.hidden)&&(Wn=N[Le].querySelector(".card__bar").animate([{transform:"scaleX(0)"},{transform:"scaleX(1)"}],{duration:c,easing:"linear"}),ht=setTimeout(()=>G((Le+1)%N.length),c))}function $(W){ie.eyebrow.textContent=W.dataset.eyebrow,ie.title.textContent=W.querySelector("strong").textContent,ie.desc.textContent=W.dataset.desc,ie.meta.textContent=W.dataset.meta,ve.href=W.href}function G(W,{swap:ye=!0,cut:Ce=!1}={}){let Fe=N[Le],Ie=N[W],We=Ee(Ie),ze=W!==Le;if(Le=W,N.forEach(Pe=>{Pe.classList.toggle("is-on",Pe===Ie),Pe===Ie?Pe.setAttribute("aria-current","true"):Pe.removeAttribute("aria-current")}),N.forEach(Pe=>{let Ke=Ee(Pe);Pe!==Ie&&(Ke.classList.remove("is-on"),Ke.tagName==="VIDEO"&&!Ke.paused&&setTimeout(()=>{Ke.classList.contains("is-on")||Ke.pause()},900))}),me(We,!0,Ce),S(We),ze&&ye&&!e.matches){let Pe=[ie.eyebrow,ie.desc,ie.meta,ve],Ke=Pe.map(pt=>pt.animate([{opacity:1,transform:"none"},{opacity:0,transform:"translateY(-6px)"}],{duration:170,easing:"ease-in",fill:"forwards"}));Ke.push(ie.title.animate([{transform:"none"},{transform:"translateY(-104%)"}],{duration:200,easing:i,fill:"forwards"})),clearTimeout(gn),gn=setTimeout(()=>{Ke.forEach(pt=>pt.cancel()),$(N[Le]),Pe.forEach((pt,Kt)=>pt.animate([{opacity:0,transform:"translateY(10px)"},{opacity:1,transform:"none"}],{duration:480,delay:60+Kt*45,easing:n,fill:"backwards"})),ie.title.animate([{transform:"translateY(104%)"},{transform:"none"}],{duration:620,easing:n,fill:"backwards"})},200)}else(Fe!==Ie||!ye)&&$(Ie);Y()}N.forEach((W,ye)=>{W.addEventListener("pointerenter",Ce=>{Ce.pointerType!=="mouse"||!$e||(je=!0,ye!==Le?G(ye):Y())}),W.addEventListener("pointerleave",Ce=>{Ce.pointerType==="mouse"&&(je=!1,Y())}),W.addEventListener("focus",()=>{$e&&ye!==Le&&G(ye)})}),document.addEventListener("visibilitychange",Y),Me.set(w.dataset.cut,{preload(){N.forEach(W=>{let ye=Ee(W);ye.tagName==="IMG"&&Ns(ye)})},layer:()=>Ee(N[Le]),hold(W){at=W,Y()},start(W){$e=!0,je=!1,at=!1,G(0,{swap:!1,...W})},stop(){$e=!1,clearTimeout(ht),Wn?.cancel(),N.forEach(W=>{let ye=Ee(W);ye.classList.remove("is-on"),ye.tagName==="VIDEO"&&ye.pause()})}})});let J=w=>Me.get(y(w));r.holdReel=w=>J(L)?.hold(w);let ce=[...r.querySelectorAll(".hero-switch [data-hero]")],[Re,Ne]=[U.parentElement,U.nextElementSibling];function ke(){r.dataset.hero=m,m==="shinjuku"?r.querySelector(".shade--contact").after(U):Re.insertBefore(U,Ne),ce.forEach(w=>w.setAttribute("aria-pressed",String(w.dataset.hero===m))),ee[0].dataset.go=p[0]}let Te=6e3,Oe=!1;function qe(w){if(w==="revenant")return F(),r.heroApi?.whenReady?.()??Promise.resolve();Me.get("shinjuku").preload();let N=v.querySelector('[data-work="station"]');return N.decode?N.decode().catch(()=>{}):Promise.resolve()}function xt(w){if(w===m||!(w in h)||k||L!==0||r.classList.contains("space-inside"))return;k=!0;let N=ce.find(ve=>ve.dataset.hero===w);N?.setAttribute("aria-busy","true");let K=!1,ie=qe(w).then(()=>{K=!0});Promise.race([ie,new Promise(ve=>setTimeout(ve,Te))]).then(()=>{if(!K&&w==="shinjuku"){V(),ie.then(()=>{N?.removeAttribute("aria-busy"),m!==w&&!k&&L===0&&(k=!0,lt(w))});return}N?.removeAttribute("aria-busy"),w==="revenant"&&!K&&(Oe=!0,r.classList.add("corridor-pending"),ie.then(()=>{Oe=!1,r.classList.remove("corridor-pending")})),lt(w)})}function lt(w){let N=u[0],K=h[w];P(),m=w,u.push(N),p.push(p[0]),u[0]=K,p[0]=K.dataset.cut,K.hidden=!1,N.classList.replace("is-active","is-leaving"),N.inert=!0,K.classList.add("is-active"),K.inert=!1,Z(0),ke(),e.matches?ae(0):(he(N,1),M(u.length-1,0,1),le(K,1,A(0)?620:520)),q(()=>{u.pop(),p.pop(),N.classList.remove("is-leaving"),N.hidden=!0,V()},e.matches?0:o)}ce.forEach(w=>{w.addEventListener("click",()=>xt(w.dataset.hero));for(let N of["pointerenter","focus"])w.addEventListener(N,()=>{Me.forEach(K=>K.preload()),w.dataset.hero==="revenant"&&F()},{once:!0})});function E(w){b.active=w,r.heroApi?.sync()}function M(w,N,K){let ie=A(w),ve=A(N);if(r.classList.toggle("is-media",ve),!(_(w)&&_(N)))if(!ie&&!ve)B("progress",f[p[N]],{delay:K>0?150:60,duration:1500}),B("push",0,{duration:600});else if(!ie&&ve){B("progress",1,{duration:700}),B("push",2.6,{delay:80,duration:1150,ease:Le=>Le*Le*Le});let Ee=_(N);T.classList.toggle("light--dim",Ee),ne(T,[{opacity:0},{opacity:Ee?.5:.92,offset:.5},{opacity:0}],{delay:260,duration:Ee?1500:1250,easing:"linear"}),ne(v,[{clipPath:l[0]},{clipPath:l[1]}],{delay:560,duration:900,easing:t}),q(()=>J(N).start({cut:!0}),520),q(()=>E(!1),1500)}else if(ie&&!ve){E(!0),b.progress=f[p[N]],b.push=2.2,B("push",0,{delay:250,duration:1350});let Ee=_(w);T.classList.toggle("light--dim",Ee),ne(T,[{opacity:0},{opacity:Ee?.45:.8,offset:.55},{opacity:0}],{delay:60,duration:Ee?1500:1100,easing:"linear"}),ne(v,[{clipPath:l[1]},{clipPath:l[0]}],{delay:120,duration:760,easing:s}),q(()=>J(w).stop(),900)}else{let Ee=J(N),Le=J(w),$e=Le.layer();Le.stop(),me($e,!0,!0),Ee.start({cut:!0});let je=Ee.layer(),at=_(N)?v.querySelector(".backdrop--space"):null,ht=at?[je,at]:[je];ht.forEach((gn,Wn)=>{gn.style.zIndex=2+Wn,ne(gn,[{clipPath:K>0?"inset(100% 0 0 0)":"inset(0 0 100% 0)"},{clipPath:"inset(0 0 0 0)"}],{delay:140,duration:1100,easing:s})}),q(()=>{me($e,!1,!0),ht.forEach(gn=>{gn.style.zIndex=""})},1300)}p[N]==="about"&&oe(!0,ie?700:620),p[w]==="about"&&oe(!1,0)}function Z(w){r.dataset.cut=p[w],z.textContent=String(w+1).padStart(2,"0"),ee.forEach(N=>{N.dataset.go===p[w]?N.setAttribute("aria-current","true"):N.removeAttribute("aria-current")});try{let N=new URL(location.href);N.hash=w?u[w].id:"",history.replaceState(history.state,"",N)}catch{}}function re(w){if(k||w===L||w<0||w>=u.length||Oe&&!A(w))return;let N=L,K=w>N?1:-1,ie=u[N],ve=u[w];if(k=!0,L=w,P(),u.forEach(Le=>Le.classList.remove("is-leaving")),ie.classList.replace("is-active","is-leaving"),ie.inert=!0,ve.classList.add("is-active"),ve.inert=!1,Z(w),e.matches){ae(w),ie.classList.remove("is-leaving"),V();return}he(ie,K),M(N,w,K);let Ee=_(N)&&_(w)&&K>0;le(ve,K,Ee?650:A(w)&&!A(N)?620:A(N)&&!A(w)?520:300),q(()=>ie.classList.remove("is-leaving"),1300),q(V,o),(p[w]==="about"||A(w))&&Me.forEach(Le=>Le.preload())}function ae(w){let N=A(w);r.classList.toggle("is-media",N),b.progress=N?1:f[p[w]],b.push=0,Me.forEach((K,ie)=>ie!==y(w)&&K.stop()),J(w)?.start({cut:!0}),E(!N),N&&Me.forEach(K=>K.preload())}let pe=50,xe=0,R=0,H=0,ge=0,de=0,Ae=!1,be=!1;addEventListener("wheel",w=>{if(document.querySelector("dialog[open]"))return;w.preventDefault();let N=w.timeStamp||performance.now(),K=Math.abs(w.deltaX)>Math.abs(w.deltaY),ie=w.deltaMode===1?32:w.deltaMode===2?innerHeight:1,ve=(K?w.deltaX:w.deltaY)*ie,Ee=Math.abs(ve);if(N-R>200?(xe=0,ge=0,be=!1):be&&(de=Math.max(de,Ee),Ee<de*.6&&(Ae=!0),ge=Ae&&Ee>H+.5?ge+1:0,ge>=3&&(xe=0,ge=0,be=!1)),R=N,H=Ee,k||N<Q||be||(ve*xe<0&&(xe=0),xe+=ve,Math.abs(xe)<pe))return;let Le=xe>0?1:-1;xe=0,de=Ee,Ae=!1,be=!0,I(Le)||re(L+Le)},{passive:!1});let _e=null;addEventListener("touchstart",w=>{_e=document.querySelector("dialog[open]")?null:w.touches[0].clientY},{passive:!0}),addEventListener("touchmove",w=>{_e!==null&&w.cancelable&&w.preventDefault()},{passive:!1}),addEventListener("touchend",w=>{if(_e===null)return;let N=_e-w.changedTouches[0].clientY;_e=null,Math.abs(N)>30&&re(L+(N>0?1:-1))}),addEventListener("keydown",w=>{if(document.querySelector("dialog[open]")||w.altKey||w.ctrlKey||w.metaKey)return;let K={ArrowDown:1,PageDown:1,ArrowRight:1,ArrowUp:-1,PageUp:-1,ArrowLeft:-1," ":w.target.closest?.("a, button, input, textarea, video")?0:w.shiftKey?-1:1}[w.key];if(w.key==="Home")re(0);else if(w.key==="End")re(u.length-1);else if(K)(k||!I(K))&&re(L+K);else return;w.preventDefault()}),r.addEventListener("click",w=>{let N=w.target.closest("[data-go]");N&&(w.detail&&N.blur(),re(p.indexOf(N.dataset.go)))});let Be=()=>u.findIndex(w=>w.id===location.hash.slice(1));addEventListener("hashchange",()=>{let w=Be();w>=0&&re(w)}),document.querySelector(".brand")?.addEventListener("click",w=>{w.preventDefault(),re(0)});function He(){r.classList.remove("pre");let w=u[0];ne(O,[{transform:"scale(1.3)"},{transform:"none"}],{duration:1350,easing:t}),document.querySelectorAll(".top-nav > *").forEach((ie,ve)=>{ne(ie,[{opacity:0,transform:"translateY(-110%)"},{opacity:1,transform:"none"}],{duration:300,delay:100+ve*100,easing:n})}),ne(r.querySelector(".rail"),[{opacity:0,transform:"translateX(-10px)"},{opacity:1,transform:"none"}],{duration:400,delay:600,easing:n});let[N,K]=w.querySelectorAll(".film__col .mi");ne(N,[{transform:"translateY(-104%)"},{transform:"none"}],{duration:700,delay:330,easing:n}),ne(K,[{transform:"translateY(-104%)"},{transform:"none"}],{duration:950,delay:390,easing:n}),ne(w.querySelector(".film__body .mi"),[{transform:"translateY(104%)"},{transform:"none"}],{duration:900,delay:450,easing:n}),ne(w.querySelector(".film__now"),[{opacity:0},{opacity:1}],{duration:260,delay:570,easing:"linear"}),ne(w.querySelector(".film__cue"),[{opacity:0},{opacity:1}],{duration:400,delay:1200,easing:"linear"}),w.querySelectorAll(".cap .mi").forEach((ie,ve)=>{ne(ie,[{transform:"translateY(104%)"},{transform:"none"}],{duration:220,delay:[730,870,970,1e3][ve],easing:n})}),q(V,1450),q(()=>Me.forEach(ie=>ie.preload()),4e3)}let Ge=Math.max(0,Be());ke();let F=()=>r.heroApi?.wake?.();if(m==="revenant"||p.some((w,N)=>!A(N))?F():setTimeout(()=>{"requestIdleCallback"in window?requestIdleCallback(F,{timeout:4e3}):F()},5e3),Ge||e.matches||m!=="revenant")u.forEach((w,N)=>{w.classList.toggle("is-active",N===Ge),w.inert=N!==Ge}),L=Ge,Z(Ge),ae(Ge),r.classList.remove("pre"),V();else{let w=!1,N=()=>{w||(w=!0,requestAnimationFrame(()=>requestAnimationFrame(He)))};Promise.all([document.fonts.ready,O.readyState>=2?0:new Promise(K=>O.addEventListener("loadeddata",K,{once:!0}))]).then(N),setTimeout(N,2500)}}})();
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
