(()=>{var _u=Object.create;var Vo=Object.defineProperty;var Iu=Object.getOwnPropertyDescriptor;var Mu=Object.getOwnPropertyNames;var Pu=Object.getPrototypeOf,bu=Object.prototype.hasOwnProperty;var Nu=(t,e)=>()=>{try{return e||t((e={exports:{}}).exports,e),e.exports}catch(r){throw e=0,r}};var Ou=(t,e,r,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let n of Mu(e))!bu.call(t,n)&&n!==r&&Vo(t,n,{get:()=>e[n],enumerable:!(i=Iu(e,n))||i.enumerable});return t};var z=(t,e,r)=>(r=t!=null?_u(Pu(t)):{},Ou(e||!t||!t.__esModule?Vo(r,"default",{value:t,enumerable:!0}):r,t));var H=Nu((rp,Yo)=>{Yo.exports=window.THREE});var ai=z(H());var U=z(H());var Oe=z(H(),1),pt=z(H(),1),mr=z(H(),1),ir=z(H(),1),Jo=z(H(),1),ec=z(H(),1),Bt=z(H(),1),si=z(H(),1),Yn=z(H(),1),Qn=z(H(),1),tc=z(H(),1),Ht=z(H(),1),ss=z(H(),1),os=z(H(),1),Xn=z(H(),1),Zn=z(H(),1),nr=z(H(),1),Kn=z(H(),1),jn=z(H(),1),qn=z(H(),1),Rh=z(H(),1),rc=z(H(),1),_h=z(H(),1),ic=z(H(),1),oi=z(H(),1),Jn=z(H(),1),Ki=z(H(),1),$n=z(H(),1),nc=z(H(),1),ac=z(H(),1),Ph=z(H(),1),ji=z(H(),1),qi=z(H(),1),pr=z(H(),1),cs=z(H(),1),oc=z(H(),1),cc=z(H(),1),lc=z(H(),1),us=z(H(),1),zr=z(H(),1),ar=z(H(),1),Ji=z(H(),1),$i=z(H(),1),ea=z(H(),1),en=z(H(),1),hs=z(H(),1),hc=z(H(),1),dc=z(H(),1),ds=z(H(),1),Kr=z(H(),1),Gt=z(H(),1),fc=z(H(),1),Tt=z(H(),1),bt=z(H(),1),Qt=z(H(),1),ci=z(H(),1),jr=z(H(),1),ta=z(H(),1),tn=z(H(),1),pc=z(H(),1),ra=z(H(),1),fs=z(H(),1),qt=z(H(),1),Zi=z(H(),1),fr=z(H(),1),Yh=z(H(),1),ms=z(H(),1),ia=z(H(),1),vc=z(H(),1),rn=z(H(),1),nn=z(H(),1),ct=z(H(),1),na=z(H(),1),aa=z(H(),1),an=z(H(),1),li=z(H(),1),yr=z(H(),1),ps=z(H(),1),sa=z(H(),1),jh=z(H(),1);var Uu=(()=>{let t=new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),e=new Float32Array([0,0,2,0,0,2]),r=new pt.BufferGeometry;return r.setAttribute("position",new pt.BufferAttribute(t,3)),r.setAttribute("uv",new pt.BufferAttribute(e,2)),r})(),Ft=class ns{static get fullscreenGeometry(){return Uu}constructor(e="Pass",r=new pt.Scene,i=new pt.OrthographicCamera){this.name=e,this.renderer=null,this.scene=r,this.camera=i,this.screen=null,this.rtt=!0,this.needsSwap=!0,this.needsDepthBlit=!1,this.needsDepthTexture=!1,this.enabled=!0}get renderToScreen(){return!this.rtt}set renderToScreen(e){if(this.rtt===e){let r=this.fullscreenMaterial;r!==null&&(r.needsUpdate=!0),this.rtt=!e}}set mainScene(e){}set mainCamera(e){}setRenderer(e){this.renderer=e}isEnabled(){return this.enabled}setEnabled(e){this.enabled=e}get fullscreenMaterial(){return this.screen!==null?this.screen.material:null}set fullscreenMaterial(e){let r=this.screen;r!==null?r.material=e:(r=new pt.Mesh(ns.fullscreenGeometry,e),r.frustumCulled=!1,this.scene===null&&(this.scene=new pt.Scene),this.scene.add(r),this.screen=r)}getFullscreenMaterial(){return this.fullscreenMaterial}setFullscreenMaterial(e){this.fullscreenMaterial=e}getDepthTexture(){return null}setDepthTexture(e,r=pt.BasicDepthPacking){}render(e,r,i,n,a){throw new Error("Render method not implemented!")}setSize(e,r){}initialize(e,r,i){}dispose(){for(let e of Object.keys(this)){let r=this[e];(r instanceof pt.WebGLRenderTarget||r instanceof pt.Material||r instanceof pt.Texture||r instanceof ns)&&this[e].dispose()}this.fullscreenMaterial!==null&&this.fullscreenMaterial.dispose()}},Lu=class extends Ft{constructor(){super("ClearMaskPass",null,null),this.needsSwap=!1}render(t,e,r,i,n){let a=t.state.buffers.stencil;a.setLocked(!1),a.setTest(!1)}},Bu=`#ifdef COLOR_WRITE
#include <common>
#include <dithering_pars_fragment>
#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
#endif
#ifdef DEPTH_WRITE
#include <packing>
#ifdef GL_FRAGMENT_PRECISION_HIGH
uniform highp sampler2D depthBuffer;
#else
uniform mediump sampler2D depthBuffer;
#endif
float readDepth(const in vec2 uv){
#if DEPTH_PACKING == 3201
return unpackRGBAToDepth(texture2D(depthBuffer,uv));
#else
return texture2D(depthBuffer,uv).r;
#endif
}
#endif
#ifdef USE_WEIGHTS
uniform vec4 channelWeights;
#endif
uniform float opacity;varying vec2 vUv;void main(){
#ifdef COLOR_WRITE
vec4 texel=texture2D(inputBuffer,vUv);
#ifdef USE_WEIGHTS
texel*=channelWeights;
#endif
gl_FragColor=opacity*texel;
#ifdef COLOR_SPACE_CONVERSION
#include <colorspace_fragment>
#endif
#include <dithering_fragment>
#else
gl_FragColor=vec4(0.0);
#endif
#ifdef DEPTH_WRITE
gl_FragDepth=readDepth(vUv);
#endif
}`,as="varying vec2 vUv;void main(){vUv=position.xy*0.5+0.5;gl_Position=vec4(position.xy,1.0,1.0);}",Fu=class extends ir.ShaderMaterial{constructor(){super({name:"CopyMaterial",defines:{COLOR_SPACE_CONVERSION:"1",DEPTH_PACKING:"0",COLOR_WRITE:"1"},uniforms:{inputBuffer:new ir.Uniform(null),depthBuffer:new ir.Uniform(null),channelWeights:new ir.Uniform(null),opacity:new ir.Uniform(1)},blending:ir.NoBlending,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:Bu,vertexShader:as}),this.depthFunc=ir.AlwaysDepth}get inputBuffer(){return this.uniforms.inputBuffer.value}set inputBuffer(t){let e=t!==null;this.colorWrite!==e&&(e?this.defines.COLOR_WRITE=!0:delete this.defines.COLOR_WRITE,this.colorWrite=e,this.needsUpdate=!0),this.uniforms.inputBuffer.value=t}get depthBuffer(){return this.uniforms.depthBuffer.value}set depthBuffer(t){let e=t!==null;this.depthWrite!==e&&(e?this.defines.DEPTH_WRITE=!0:delete this.defines.DEPTH_WRITE,this.depthTest=e,this.depthWrite=e,this.needsUpdate=!0),this.uniforms.depthBuffer.value=t}set depthPacking(t){this.defines.DEPTH_PACKING=t.toFixed(0),this.needsUpdate=!0}get colorSpaceConversion(){return this.defines.COLOR_SPACE_CONVERSION!==void 0}set colorSpaceConversion(t){this.colorSpaceConversion!==t&&(t?this.defines.COLOR_SPACE_CONVERSION=!0:delete this.defines.COLOR_SPACE_CONVERSION,this.needsUpdate=!0)}get channelWeights(){return this.uniforms.channelWeights.value}set channelWeights(t){t!==null?(this.defines.USE_WEIGHTS="1",this.uniforms.channelWeights.value=t):delete this.defines.USE_WEIGHTS,this.needsUpdate=!0}setInputBuffer(t){this.uniforms.inputBuffer.value=t}getOpacity(t){return this.uniforms.opacity.value}setOpacity(t){this.uniforms.opacity.value=t}},qo=class extends Ft{constructor(t,e=!0){super("CopyPass"),this.fullscreenMaterial=new Fu,this.needsSwap=!1,this.renderTarget=t,t===void 0&&(this.renderTarget=new mr.WebGLRenderTarget(1,1,{minFilter:mr.LinearFilter,magFilter:mr.LinearFilter,stencilBuffer:!1,depthBuffer:!1}),this.renderTarget.texture.name="CopyPass.Target"),this.autoResize=e}get resize(){return this.autoResize}set resize(t){this.autoResize=t}get texture(){return this.renderTarget.texture}getTexture(){return this.renderTarget.texture}setAutoResizeEnabled(t){this.autoResize=t}render(t,e,r,i,n){this.fullscreenMaterial.inputBuffer=e.texture,t.setRenderTarget(this.renderToScreen?null:this.renderTarget),t.render(this.scene,this.camera)}setSize(t,e){this.autoResize&&this.renderTarget.setSize(t,e)}initialize(t,e,r){r!==void 0&&(this.renderTarget.texture.type=r,r!==mr.UnsignedByteType?this.fullscreenMaterial.defines.FRAMEBUFFER_PRECISION_HIGH="1":t!==null&&t.outputColorSpace===mr.SRGBColorSpace&&(this.renderTarget.texture.colorSpace=mr.SRGBColorSpace))}},Qo=new Jo.Color,Vn=class extends Ft{constructor(t=!0,e=!0,r=!1){super("ClearPass",null,null),this.needsSwap=!1,this.color=t,this.depth=e,this.stencil=r,this.overrideClearColor=null,this.overrideClearAlpha=-1}setClearFlags(t,e,r){this.color=t,this.depth=e,this.stencil=r}getOverrideClearColor(){return this.overrideClearColor}setOverrideClearColor(t){this.overrideClearColor=t}getOverrideClearAlpha(){return this.overrideClearAlpha}setOverrideClearAlpha(t){this.overrideClearAlpha=t}render(t,e,r,i,n){let a=this.overrideClearColor,s=this.overrideClearAlpha,c=t.getClearAlpha(),u=a!==null,m=s>=0;u?(t.getClearColor(Qo),t.setClearColor(a,m?s:c)):m&&t.setClearAlpha(s),t.setRenderTarget(this.renderToScreen?null:e),t.clear(this.color,this.depth,this.stencil),u?t.setClearColor(Qo,c):m&&t.setClearAlpha(c)}},Hu=class extends Ft{constructor(t,e){super("MaskPass",t,e),this.needsSwap=!1,this.clearPass=new Vn(!1,!1,!0),this.inverse=!1}set mainScene(t){this.scene=t}set mainCamera(t){this.camera=t}get inverted(){return this.inverse}set inverted(t){this.inverse=t}get clear(){return this.clearPass.enabled}set clear(t){this.clearPass.enabled=t}getClearPass(){return this.clearPass}isInverted(){return this.inverted}setInverted(t){this.inverted=t}render(t,e,r,i,n){let a=t.getContext(),s=t.state.buffers,c=this.scene,u=this.camera,m=this.clearPass,d=this.inverted?0:1,p=1-d;s.color.setMask(!1),s.depth.setMask(!1),s.color.setLocked(!0),s.depth.setLocked(!0),s.stencil.setTest(!0),s.stencil.setOp(a.REPLACE,a.REPLACE,a.REPLACE),s.stencil.setFunc(a.ALWAYS,d,4294967295),s.stencil.setClear(p),s.stencil.setLocked(!0),this.clearPass.enabled&&(this.renderToScreen?m.render(t,null):(m.render(t,e),m.render(t,r))),this.renderToScreen?(t.setRenderTarget(null),t.render(c,u)):(t.setRenderTarget(e),t.render(c,u),t.setRenderTarget(r),t.render(c,u)),s.color.setLocked(!1),s.depth.setLocked(!1),s.stencil.setLocked(!1),s.stencil.setFunc(a.EQUAL,1,4294967295),s.stencil.setOp(a.KEEP,a.KEEP,a.KEEP),s.stencil.setLocked(!0)}};function Gu(t,e){let r=t.getContext();if(e<=0||typeof r.renderbufferStorageMultisample!="function")return 0;let i=r.getParameter(r.MAX_SAMPLES),n=Math.min(e,i);if(n<=0)return 0;let a=r.getParameter(r.RENDERBUFFER_BINDING),s=r.createRenderbuffer();try{return r.bindRenderbuffer(r.RENDERBUFFER,s),r.renderbufferStorageMultisample(r.RENDERBUFFER,n,r.RGBA8,1,1),n}catch{return 0}finally{r.bindRenderbuffer(r.RENDERBUFFER,a),r.deleteRenderbuffer(s)}}var ts=1/1e3,zu=1e3,ku=class{constructor(){this.startTime=performance.now(),this.previousTime=0,this.currentTime=0,this._delta=0,this._elapsed=0,this._fixedDelta=1e3/60,this.timescale=1,this.useFixedDelta=!1,this._autoReset=!1}get autoReset(){return this._autoReset}set autoReset(t){typeof document<"u"&&document.hidden!==void 0&&(t?document.addEventListener("visibilitychange",this):document.removeEventListener("visibilitychange",this),this._autoReset=t)}get delta(){return this._delta*ts}get fixedDelta(){return this._fixedDelta*ts}set fixedDelta(t){this._fixedDelta=t*zu}get elapsed(){return this._elapsed*ts}update(t){this.useFixedDelta?this._delta=this.fixedDelta:(this.previousTime=this.currentTime,this.currentTime=(t!==void 0?t:performance.now())-this.startTime,this._delta=this.currentTime-this.previousTime),this._delta*=this.timescale,this._elapsed+=this._delta}reset(){this._delta=0,this._elapsed=0,this.currentTime=performance.now()-this.startTime}getDelta(){return this.delta}getElapsed(){return this.elapsed}handleEvent(t){document.hidden||(this.currentTime=performance.now()-this.startTime)}dispose(){this.autoReset=!1}},$o=class{constructor(t=null,{depthBuffer:e=!0,stencilBuffer:r=!1,multisampling:i=0,frameBufferType:n=Oe.UnsignedByteType}={}){this.renderer=null,this.inputBuffer=this.createBuffer(e,r,n,i),this.outputBuffer=this.inputBuffer.clone(),this.copyPass=new qo,this.depthRenderTarget=null,this.passes=[],this.timer=new ku,this.autoRenderToScreen=!0,this.setRenderer(t)}get stableDepthTexture(){return this.depthRenderTarget===null?null:this.depthRenderTarget.depthTexture}get multisampling(){return this.inputBuffer.samples}set multisampling(t){let e=this.renderer===null?t:Gu(this.renderer,t);this.multisampling!==e&&(this.inputBuffer.samples=e,this.outputBuffer.samples=e,this.inputBuffer.dispose(),this.outputBuffer.dispose())}getTimer(){return this.timer}getRenderer(){return this.renderer}setRenderer(t){if(this.renderer=t,t!==null){let e=t.getSize(new Oe.Vector2),r=t.getContext().getContextAttributes().alpha,i=this.inputBuffer.texture.type;i===Oe.UnsignedByteType&&t.outputColorSpace===Oe.SRGBColorSpace&&(this.inputBuffer.texture.colorSpace=Oe.SRGBColorSpace,this.outputBuffer.texture.colorSpace=Oe.SRGBColorSpace,this.inputBuffer.dispose(),this.outputBuffer.dispose());let n=this.multisampling;this.multisampling=n,t.autoClear=!1,this.setSize(e.width,e.height);for(let a of this.passes)a.initialize(t,r,i)}}replaceRenderer(t,e=!0){let r=this.renderer,i=r.domElement.parentNode;return this.setRenderer(t),e&&i!==null&&(i.removeChild(r.domElement),i.appendChild(t.domElement)),r}createDepthTexture(){let t=new Oe.DepthTexture;t.name="EffectComposer.InputDepth",this.inputBuffer.stencilBuffer?(t.format=Oe.DepthStencilFormat,t.type=Oe.UnsignedInt248Type):t.type=Oe.FloatType;let e=new Oe.DepthTexture;e.format=t.format,e.type=t.type,e.name="EffectComposer.OutputDepth";let r=new Oe.DepthTexture;r.format=t.format,r.type=t.type,r.name="EffectComposer.StableDepth",this.inputBuffer.depthTexture=t,this.outputBuffer.depthTexture=e,this.inputBuffer.dispose(),this.outputBuffer.dispose();let{width:i,height:n}=this.inputBuffer;this.depthRenderTarget=new Oe.WebGLRenderTarget(i,n,{depthBuffer:!0,stencilBuffer:this.inputBuffer.stencilBuffer,depthTexture:r})}blitDepthBuffer(t){let e=this.renderer,r=this.depthRenderTarget,i=e.properties,n=e.getContext();e.setRenderTarget(r);let a=i.get(t).__webglFramebuffer,s=i.get(r).__webglFramebuffer,c=t.stencilBuffer?n.DEPTH_BUFFER_BIT|n.STENCIL_BUFFER_BIT:n.DEPTH_BUFFER_BIT;n.bindFramebuffer(n.READ_FRAMEBUFFER,a),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,s),n.blitFramebuffer(0,0,t.width,t.height,0,0,r.width,r.height,c,n.NEAREST),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),e.setRenderTarget(null)}deleteDepthTexture(){let t=this.stableDepthTexture;for(let e of this.passes)e.getDepthTexture()===t&&e.setDepthTexture(null);this.depthRenderTarget!==null&&(this.depthRenderTarget.dispose(),this.depthRenderTarget=null),this.inputBuffer.depthTexture!==null&&(this.inputBuffer.depthTexture.dispose(),this.inputBuffer.depthTexture=null),this.outputBuffer.depthTexture!==null&&(this.outputBuffer.depthTexture.dispose(),this.outputBuffer.depthTexture=null)}createBuffer(t,e,r,i){let n=this.renderer,a=n===null?new Oe.Vector2:n.getDrawingBufferSize(new Oe.Vector2),s=new Oe.WebGLRenderTarget(a.width,a.height,{minFilter:Oe.LinearFilter,magFilter:Oe.LinearFilter,samples:i,stencilBuffer:e,depthBuffer:t,type:r});return r===Oe.UnsignedByteType&&n!==null&&n.outputColorSpace===Oe.SRGBColorSpace&&(s.texture.colorSpace=Oe.SRGBColorSpace),s.texture.name="EffectComposer.Buffer",s.texture.generateMipmaps=!1,s}setMainScene(t){for(let e of this.passes)e.mainScene=t}setMainCamera(t){for(let e of this.passes)e.mainCamera=t}addPass(t,e){let r=this.passes,i=this.renderer,n=i.getDrawingBufferSize(new Oe.Vector2),a=i.getContext().getContextAttributes().alpha,s=this.inputBuffer.texture.type;if(t.renderer=i,t.setSize(n.width,n.height),t.initialize(i,a,s),this.autoRenderToScreen&&(r.length>0&&(r[r.length-1].renderToScreen=!1),t.renderToScreen&&(this.autoRenderToScreen=!1)),e!==void 0?r.splice(e,0,t):r.push(t),this.autoRenderToScreen&&(r[r.length-1].renderToScreen=!0),t.needsDepthTexture||this.depthRenderTarget!==null)if(this.depthRenderTarget===null){this.createDepthTexture();for(let c of r)c.setDepthTexture(this.stableDepthTexture)}else t.setDepthTexture(this.stableDepthTexture)}removePass(t){let e=this.passes,r=e.indexOf(t);if(r!==-1&&e.splice(r,1).length>0){let a=this.stableDepthTexture;if(a!==null){let s=(u,m)=>u||m.needsDepthTexture;e.reduce(s,!1)||(t.getDepthTexture()===a&&t.setDepthTexture(null),this.deleteDepthTexture())}this.autoRenderToScreen&&r===e.length&&(t.renderToScreen=!1,e.length>0&&(e[e.length-1].renderToScreen=!0))}}removeAllPasses(){let t=this.passes;this.deleteDepthTexture(),t.length>0&&(this.autoRenderToScreen&&(t[t.length-1].renderToScreen=!1),this.passes=[])}render(t){let e=this.renderer,r=this.copyPass,i=this.inputBuffer,n=this.outputBuffer,a,s=!1;t===void 0&&(this.timer.update(),t=this.timer.getDelta());for(let c of this.passes)if(c.enabled){if(c.render(e,i,n,t,s),c.needsDepthBlit&&this.depthRenderTarget!==null&&this.blitDepthBuffer(i),c.needsSwap){if(s){r.renderToScreen=c.renderToScreen;let u=e.getContext(),m=e.state.buffers.stencil;m.setFunc(u.NOTEQUAL,1,4294967295),r.render(e,i,n,t,s),m.setFunc(u.EQUAL,1,4294967295)}a=i,i=n,n=a}c instanceof Hu?s=!0:c instanceof Lu&&(s=!1)}}setSize(t,e,r){let i=this.renderer,n=i.getSize(new Oe.Vector2);(t===void 0||e===void 0)&&(t=n.width,e=n.height),(n.width!==t||n.height!==e)&&i.setSize(t,e,r);let a=i.getDrawingBufferSize(new Oe.Vector2);this.inputBuffer.setSize(a.width,a.height),this.outputBuffer.setSize(a.width,a.height),this.depthRenderTarget!==null&&this.depthRenderTarget.setSize(a.width,a.height);for(let s of this.passes)s.setSize(a.width,a.height)}reset(){this.dispose(),this.autoRenderToScreen=!0}dispose(){for(let t of this.passes)t.dispose();this.deleteDepthTexture(),this.inputBuffer.dispose(),this.outputBuffer.dispose(),this.copyPass.dispose(),this.timer.dispose(),this.passes=[],Ft.fullscreenGeometry.dispose()}},Nt={NONE:0,DEPTH:1,CONVOLUTION:2},Le={FRAGMENT_HEAD:"FRAGMENT_HEAD",FRAGMENT_MAIN_UV:"FRAGMENT_MAIN_UV",FRAGMENT_MAIN_IMAGE:"FRAGMENT_MAIN_IMAGE",VERTEX_HEAD:"VERTEX_HEAD",VERTEX_MAIN_SUPPORT:"VERTEX_MAIN_SUPPORT"},Wu=class{constructor(){this.shaderParts=new Map([[Le.FRAGMENT_HEAD,null],[Le.FRAGMENT_MAIN_UV,null],[Le.FRAGMENT_MAIN_IMAGE,null],[Le.VERTEX_HEAD,null],[Le.VERTEX_MAIN_SUPPORT,null]]),this.defines=new Map,this.uniforms=new Map,this.blendModes=new Map,this.extensions=new Set,this.attributes=Nt.NONE,this.varyings=new Set,this.uvTransformation=!1,this.readDepth=!1,this.colorSpace=ec.LinearSRGBColorSpace}};var rs=!1,Xo=class{constructor(t=null){this.originalMaterials=new Map,this.material=null,this.materials=null,this.materialsBackSide=null,this.materialsDoubleSide=null,this.materialsFlatShaded=null,this.materialsFlatShadedBackSide=null,this.materialsFlatShadedDoubleSide=null,this.setMaterial(t),this.meshCount=0,this.replaceMaterial=e=>{if(e.isMesh){let r;if(e.material.flatShading)switch(e.material.side){case Bt.DoubleSide:r=this.materialsFlatShadedDoubleSide;break;case Bt.BackSide:r=this.materialsFlatShadedBackSide;break;default:r=this.materialsFlatShaded;break}else switch(e.material.side){case Bt.DoubleSide:r=this.materialsDoubleSide;break;case Bt.BackSide:r=this.materialsBackSide;break;default:r=this.materials;break}this.originalMaterials.set(e,e.material),e.isSkinnedMesh?e.material=r[2]:e.isInstancedMesh?e.material=r[1]:e.material=r[0],++this.meshCount}}}cloneMaterial(t){if(!(t instanceof Bt.ShaderMaterial))return t.clone();let e=t.uniforms,r=new Map;for(let n in e){let a=e[n].value;a.isRenderTargetTexture&&(e[n].value=null,r.set(n,a))}let i=t.clone();for(let n of r)e[n[0]].value=n[1],i.uniforms[n[0]].value=n[1];return i}setMaterial(t){if(this.disposeMaterials(),this.material=t,t!==null){let e=this.materials=[this.cloneMaterial(t),this.cloneMaterial(t),this.cloneMaterial(t)];for(let r of e)r.uniforms=Object.assign({},t.uniforms),r.side=Bt.FrontSide;e[2].skinning=!0,this.materialsBackSide=e.map(r=>{let i=this.cloneMaterial(r);return i.uniforms=Object.assign({},t.uniforms),i.side=Bt.BackSide,i}),this.materialsDoubleSide=e.map(r=>{let i=this.cloneMaterial(r);return i.uniforms=Object.assign({},t.uniforms),i.side=Bt.DoubleSide,i}),this.materialsFlatShaded=e.map(r=>{let i=this.cloneMaterial(r);return i.uniforms=Object.assign({},t.uniforms),i.flatShading=!0,i}),this.materialsFlatShadedBackSide=e.map(r=>{let i=this.cloneMaterial(r);return i.uniforms=Object.assign({},t.uniforms),i.flatShading=!0,i.side=Bt.BackSide,i}),this.materialsFlatShadedDoubleSide=e.map(r=>{let i=this.cloneMaterial(r);return i.uniforms=Object.assign({},t.uniforms),i.flatShading=!0,i.side=Bt.DoubleSide,i})}}render(t,e,r){let i=t.shadowMap.enabled;if(t.shadowMap.enabled=!1,rs){let n=this.originalMaterials;this.meshCount=0,e.traverse(this.replaceMaterial),t.render(e,r);for(let a of n)a[0].material=a[1];this.meshCount!==n.size&&n.clear()}else{let n=e.overrideMaterial;e.overrideMaterial=this.material,t.render(e,r),e.overrideMaterial=n}t.shadowMap.enabled=i}disposeMaterials(){if(this.material!==null){let t=this.materials.concat(this.materialsBackSide).concat(this.materialsDoubleSide).concat(this.materialsFlatShaded).concat(this.materialsFlatShadedBackSide).concat(this.materialsFlatShadedDoubleSide);for(let e of t)e.dispose()}}dispose(){this.originalMaterials.clear(),this.disposeMaterials()}static get workaroundEnabled(){return rs}static set workaroundEnabled(t){rs=t}};var Gr=-1,Xr=class extends si.EventDispatcher{constructor(t=null,e=Gr,r=Gr,i=1){super(),t!==null&&this.addEventListener("change",()=>t.setSize(this.baseSize.width,this.baseSize.height)),this.baseSize=new si.Vector2(1,1),this.preferredSize=new si.Vector2(e,r),this.target=this.preferredSize,this.s=i,this.effectiveSize=new si.Vector2,this.addEventListener("change",()=>this.updateEffectiveSize()),this.updateEffectiveSize()}updateEffectiveSize(){let t=this.baseSize,e=this.preferredSize,r=this.effectiveSize,i=this.scale;e.width!==Gr?r.width=e.width:e.height!==Gr?r.width=Math.round(e.height*(t.width/Math.max(t.height,1))):r.width=Math.round(t.width*i),e.height!==Gr?r.height=e.height:e.width!==Gr?r.height=Math.round(e.width/Math.max(t.width/Math.max(t.height,1),1)):r.height=Math.round(t.height*i)}get width(){return this.effectiveSize.width}set width(t){this.preferredWidth=t}get height(){return this.effectiveSize.height}set height(t){this.preferredHeight=t}getWidth(){return this.width}getHeight(){return this.height}get scale(){return this.s}set scale(t){this.s!==t&&(this.s=t,this.preferredSize.setScalar(Gr),this.dispatchEvent({type:"change"}))}getScale(){return this.scale}setScale(t){this.scale=t}get baseWidth(){return this.baseSize.width}set baseWidth(t){this.baseSize.width!==t&&(this.baseSize.width=t,this.dispatchEvent({type:"change"}))}getBaseWidth(){return this.baseWidth}setBaseWidth(t){this.baseWidth=t}get baseHeight(){return this.baseSize.height}set baseHeight(t){this.baseSize.height!==t&&(this.baseSize.height=t,this.dispatchEvent({type:"change"}))}getBaseHeight(){return this.baseHeight}setBaseHeight(t){this.baseHeight=t}setBaseSize(t,e){(this.baseSize.width!==t||this.baseSize.height!==e)&&(this.baseSize.set(t,e),this.dispatchEvent({type:"change"}))}get preferredWidth(){return this.preferredSize.width}set preferredWidth(t){this.preferredSize.width!==t&&(this.preferredSize.width=t,this.dispatchEvent({type:"change"}))}getPreferredWidth(){return this.preferredWidth}setPreferredWidth(t){this.preferredWidth=t}get preferredHeight(){return this.preferredSize.height}set preferredHeight(t){this.preferredSize.height!==t&&(this.preferredSize.height=t,this.dispatchEvent({type:"change"}))}getPreferredHeight(){return this.preferredHeight}setPreferredHeight(t){this.preferredHeight=t}setPreferredSize(t,e){(this.preferredSize.width!==t||this.preferredSize.height!==e)&&(this.preferredSize.set(t,e),this.dispatchEvent({type:"change"}))}copy(t){this.s=t.scale,this.baseSize.set(t.baseWidth,t.baseHeight),this.preferredSize.set(t.preferredWidth,t.preferredHeight),this.dispatchEvent({type:"change"})}static get AUTO_SIZE(){return Gr}};var Se={SKIP:9,SET:30,ADD:0,ALPHA:1,AVERAGE:2,COLOR:3,COLOR_BURN:4,COLOR_DODGE:5,DARKEN:6,DIFFERENCE:7,DIVIDE:8,DST:9,EXCLUSION:10,HARD_LIGHT:11,HARD_MIX:12,HUE:13,INVERT:14,INVERT_RGB:15,LIGHTEN:16,LINEAR_BURN:17,LINEAR_DODGE:18,LINEAR_LIGHT:19,LUMINOSITY:20,MULTIPLY:21,NEGATION:22,NORMAL:23,OVERLAY:24,PIN_LIGHT:25,REFLECT:26,SATURATION:27,SCREEN:28,SOFT_LIGHT:29,SRC:30,SUBTRACT:31,VIVID_LIGHT:32},Vu="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb+src.rgb;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Yu="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){return mix(dst,src,src.a*opacity);}",Qu="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=(dst.rgb+src.rgb)*0.5;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Xu="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(b.xy,a.z));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Zu="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=dst.rgb,b=src.rgb;vec3 c=mix(step(0.0,b)*(1.0-min(vec3(1.0),(1.0-a)/max(b,1e-9))),vec3(1.0),step(1.0,a));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Ku="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=dst.rgb,b=src.rgb;vec3 c=step(0.0,a)*mix(min(vec3(1.0),a/max(1.0-b,1e-9)),vec3(1.0),step(1.0,b));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",ju="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=min(dst.rgb,src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",qu="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=abs(dst.rgb-src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Ju="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb/max(src.rgb,1e-9);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",$u="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb+src.rgb-2.0*dst.rgb*src.rgb;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",eh="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=min(dst.rgb,1.0);vec3 b=min(src.rgb,1.0);vec3 c=mix(2.0*a*b,1.0-2.0*(1.0-a)*(1.0-b),step(0.5,b));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",th="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=step(1.0,dst.rgb+src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",rh="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(b.x,a.yz));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",ih="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(1.0-src.rgb,0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",nh="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=src.rgb*max(1.0-dst.rgb,0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",ah="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(dst.rgb,src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",sh="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=clamp(src.rgb+dst.rgb-1.0,0.0,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",oh="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=min(dst.rgb+src.rgb,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",ch="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=clamp(2.0*src.rgb+dst.rgb-1.0,0.0,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",lh="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(a.xy,b.z));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",uh="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb*src.rgb;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",hh="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(1.0-abs(1.0-dst.rgb-src.rgb),0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",dh="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){return mix(dst,src,opacity);}",fh="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=2.0*src.rgb*dst.rgb;vec3 b=1.0-2.0*(1.0-src.rgb)*(1.0-dst.rgb);vec3 c=mix(a,b,step(0.5,dst.rgb));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",mh="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 src2=2.0*src.rgb;vec3 c=mix(mix(src2,dst.rgb,step(0.5*dst.rgb,src.rgb)),max(src2-1.0,vec3(0.0)),step(dst.rgb,src2-1.0));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",ph="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=min(dst.rgb*dst.rgb/max(1.0-src.rgb,1e-9),1.0);vec3 c=mix(a,src.rgb,step(1.0,src.rgb));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",gh="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(a.x,b.y,a.z));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",vh="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb+src.rgb-min(dst.rgb*src.rgb,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Ah="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 src2=2.0*src.rgb;vec3 d=dst.rgb+(src2-1.0);vec3 w=step(0.5,src.rgb);vec3 a=dst.rgb-(1.0-src2)*dst.rgb*(1.0-dst.rgb);vec3 b=mix(d*(sqrt(dst.rgb)-dst.rgb),d*dst.rgb*((16.0*dst.rgb-12.0)*dst.rgb+3.0),w*(1.0-step(0.25,dst.rgb)));vec3 c=mix(a,b,w);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Th="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){return src;}",Sh="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(dst.rgb-src.rgb,0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Eh="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=mix(max(1.0-min((1.0-dst.rgb)/(2.0*src.rgb),1.0),0.0),min(dst.rgb/(2.0*(1.0-src.rgb)),1.0),step(0.5,src.rgb));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",xh=new Map([[Se.ADD,Vu],[Se.ALPHA,Yu],[Se.AVERAGE,Qu],[Se.COLOR,Xu],[Se.COLOR_BURN,Zu],[Se.COLOR_DODGE,Ku],[Se.DARKEN,ju],[Se.DIFFERENCE,qu],[Se.DIVIDE,Ju],[Se.DST,null],[Se.EXCLUSION,$u],[Se.HARD_LIGHT,eh],[Se.HARD_MIX,th],[Se.HUE,rh],[Se.INVERT,ih],[Se.INVERT_RGB,nh],[Se.LIGHTEN,ah],[Se.LINEAR_BURN,sh],[Se.LINEAR_DODGE,oh],[Se.LINEAR_LIGHT,ch],[Se.LUMINOSITY,lh],[Se.MULTIPLY,uh],[Se.NEGATION,hh],[Se.NORMAL,dh],[Se.OVERLAY,fh],[Se.PIN_LIGHT,mh],[Se.REFLECT,ph],[Se.SATURATION,gh],[Se.SCREEN,vh],[Se.SOFT_LIGHT,Ah],[Se.SRC,Th],[Se.SUBTRACT,Sh],[Se.VIVID_LIGHT,Eh]]),wh=class extends Yn.EventDispatcher{constructor(t,e=1){super(),this._blendFunction=t,this.opacity=new Yn.Uniform(e)}getOpacity(){return this.opacity.value}setOpacity(t){this.opacity.value=t}get blendFunction(){return this._blendFunction}set blendFunction(t){this._blendFunction=t,this.dispatchEvent({type:"change"})}getBlendFunction(){return this.blendFunction}setBlendFunction(t){this.blendFunction=t}getShaderCode(){return xh.get(this.blendFunction)}};var wr=class extends Ht.EventDispatcher{constructor(t,e,{attributes:r=Nt.NONE,blendFunction:i=Se.NORMAL,defines:n=new Map,uniforms:a=new Map,extensions:s=null,vertexShader:c=null}={}){super(),this.name=t,this.renderer=null,this.attributes=r,this.fragmentShader=e,this.vertexShader=c,this.defines=n,this.uniforms=a,this.extensions=s,this.blendMode=new wh(i),this.blendMode.addEventListener("change",u=>this.setChanged()),this._inputColorSpace=Ht.LinearSRGBColorSpace,this._outputColorSpace=Ht.NoColorSpace}get inputColorSpace(){return this._inputColorSpace}set inputColorSpace(t){this._inputColorSpace=t,this.setChanged()}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t,this.setChanged()}set mainScene(t){}set mainCamera(t){}getName(){return this.name}setRenderer(t){this.renderer=t}getDefines(){return this.defines}getUniforms(){return this.uniforms}getExtensions(){return this.extensions}getBlendMode(){return this.blendMode}getAttributes(){return this.attributes}setAttributes(t){this.attributes=t,this.setChanged()}getFragmentShader(){return this.fragmentShader}setFragmentShader(t){this.fragmentShader=t,this.setChanged()}getVertexShader(){return this.vertexShader}setVertexShader(t){this.vertexShader=t,this.setChanged()}setChanged(){this.dispatchEvent({type:"change"})}setDepthTexture(t,e=Ht.BasicDepthPacking){}update(t,e,r){}setSize(t,e){}initialize(t,e,r){}dispose(){for(let t of Object.keys(this)){let e=this[t];(e instanceof Ht.WebGLRenderTarget||e instanceof Ht.Material||e instanceof Ht.Texture||e instanceof Ft)&&this[t].dispose()}}};var ip=[new Float32Array([0,0]),new Float32Array([0,1,1]),new Float32Array([0,1,1,2]),new Float32Array([0,1,2,2,3]),new Float32Array([0,1,2,3,4,4,5]),new Float32Array([0,1,2,3,4,5,7,8,9,10])];var yh=`#include <common>
#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
#ifdef RANGE
uniform vec2 range;
#elif defined(THRESHOLD)
uniform float threshold;uniform float smoothing;
#endif
varying vec2 vUv;void main(){vec4 texel=texture2D(inputBuffer,vUv);float l=luminance(texel.rgb);float mask=1.0;
#ifdef RANGE
float low=step(range.x,l);float high=step(l,range.y);mask=low*high;
#elif defined(THRESHOLD)
mask=smoothstep(threshold,threshold+smoothing,l);
#endif
#ifdef COLOR
gl_FragColor=texel*mask;
#else
gl_FragColor=vec4(l*mask);
#endif
}`,Ch=class extends nr.ShaderMaterial{constructor(t=!1,e=null){super({name:"LuminanceMaterial",defines:{THREE_REVISION:nr.REVISION.replace(/\D+/g,"")},uniforms:{inputBuffer:new nr.Uniform(null),threshold:new nr.Uniform(0),smoothing:new nr.Uniform(1),range:new nr.Uniform(null)},blending:nr.NoBlending,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:yh,vertexShader:as}),this.colorOutput=t,this.luminanceRange=e}set inputBuffer(t){this.uniforms.inputBuffer.value=t}setInputBuffer(t){this.uniforms.inputBuffer.value=t}get threshold(){return this.uniforms.threshold.value}set threshold(t){this.smoothing>0||t>0?this.defines.THRESHOLD="1":delete this.defines.THRESHOLD,this.uniforms.threshold.value=t}getThreshold(){return this.threshold}setThreshold(t){this.threshold=t}get smoothing(){return this.uniforms.smoothing.value}set smoothing(t){this.threshold>0||t>0?this.defines.THRESHOLD="1":delete this.defines.THRESHOLD,this.uniforms.smoothing.value=t}getSmoothingFactor(){return this.smoothing}setSmoothingFactor(t){this.smoothing=t}get useThreshold(){return this.threshold>0||this.smoothing>0}set useThreshold(t){}get colorOutput(){return this.defines.COLOR!==void 0}set colorOutput(t){t?this.defines.COLOR="1":delete this.defines.COLOR,this.needsUpdate=!0}isColorOutputEnabled(t){return this.colorOutput}setColorOutputEnabled(t){this.colorOutput=t}get useRange(){return this.luminanceRange!==null}set useRange(t){this.luminanceRange=null}get luminanceRange(){return this.uniforms.range.value}set luminanceRange(t){t!==null?this.defines.RANGE="1":delete this.defines.RANGE,this.uniforms.range.value=t,this.needsUpdate=!0}getLuminanceRange(){return this.luminanceRange}setLuminanceRange(t){this.luminanceRange=t}},Dh=class extends Ft{constructor({renderTarget:t,luminanceRange:e,colorOutput:r,resolutionScale:i=1,width:n=Xr.AUTO_SIZE,height:a=Xr.AUTO_SIZE,resolutionX:s=n,resolutionY:c=a}={}){super("LuminancePass"),this.fullscreenMaterial=new Ch(r,e),this.needsSwap=!1,this.renderTarget=t,this.renderTarget===void 0&&(this.renderTarget=new Zn.WebGLRenderTarget(1,1,{depthBuffer:!1}),this.renderTarget.texture.name="LuminancePass.Target");let u=this.resolution=new Xr(this,s,c,i);u.addEventListener("change",m=>this.setSize(u.baseWidth,u.baseHeight))}get texture(){return this.renderTarget.texture}getTexture(){return this.renderTarget.texture}getResolution(){return this.resolution}render(t,e,r,i,n){let a=this.fullscreenMaterial;a.inputBuffer=e.texture,t.setRenderTarget(this.renderToScreen?null:this.renderTarget),t.render(this.scene,this.camera)}setSize(t,e){let r=this.resolution;r.setBaseSize(t,e),this.renderTarget.setSize(r.width,r.height)}initialize(t,e,r){r!==void 0&&r!==Zn.UnsignedByteType&&(this.renderTarget.texture.type=r,this.fullscreenMaterial.defines.FRAMEBUFFER_PRECISION_HIGH="1")}};var Zr=class extends Ft{constructor(t,e="inputBuffer"){super("ShaderPass"),this.fullscreenMaterial=t,this.input=e}setInput(t){this.input=t}render(t,e,r,i,n){let a=this.fullscreenMaterial.uniforms;e!==null&&a!==void 0&&a[this.input]!==void 0&&(a[this.input].value=e.texture),t.setRenderTarget(this.renderToScreen?null:r),t.render(this.scene,this.camera)}initialize(t,e,r){r!==void 0&&r!==nc.UnsignedByteType&&(this.fullscreenMaterial.defines.FRAMEBUFFER_PRECISION_HIGH="1")}};var Ih=`#define QUALITY(q) ((q) < 5 ? 1.0 : ((q) > 5 ? ((q) < 10 ? 2.0 : ((q) < 11 ? 4.0 : 8.0)) : 1.5))
#define ONE_OVER_TWELVE 0.08333333333333333
varying vec2 vUvDown;varying vec2 vUvUp;varying vec2 vUvLeft;varying vec2 vUvRight;varying vec2 vUvDownLeft;varying vec2 vUvUpRight;varying vec2 vUvUpLeft;varying vec2 vUvDownRight;vec4 fxaa(const in vec4 inputColor,const in vec2 uv){float lumaCenter=luminance(inputColor.rgb);float lumaDown=luminance(texture2D(inputBuffer,vUvDown).rgb);float lumaUp=luminance(texture2D(inputBuffer,vUvUp).rgb);float lumaLeft=luminance(texture2D(inputBuffer,vUvLeft).rgb);float lumaRight=luminance(texture2D(inputBuffer,vUvRight).rgb);float lumaMin=min(lumaCenter,min(min(lumaDown,lumaUp),min(lumaLeft,lumaRight)));float lumaMax=max(lumaCenter,max(max(lumaDown,lumaUp),max(lumaLeft,lumaRight)));float lumaRange=lumaMax-lumaMin;if(lumaRange<max(EDGE_THRESHOLD_MIN,lumaMax*EDGE_THRESHOLD_MAX)){return inputColor;}float lumaDownLeft=luminance(texture2D(inputBuffer,vUvDownLeft).rgb);float lumaUpRight=luminance(texture2D(inputBuffer,vUvUpRight).rgb);float lumaUpLeft=luminance(texture2D(inputBuffer,vUvUpLeft).rgb);float lumaDownRight=luminance(texture2D(inputBuffer,vUvDownRight).rgb);float lumaDownUp=lumaDown+lumaUp;float lumaLeftRight=lumaLeft+lumaRight;float lumaLeftCorners=lumaDownLeft+lumaUpLeft;float lumaDownCorners=lumaDownLeft+lumaDownRight;float lumaRightCorners=lumaDownRight+lumaUpRight;float lumaUpCorners=lumaUpRight+lumaUpLeft;float edgeHorizontal=(abs(-2.0*lumaLeft+lumaLeftCorners)+abs(-2.0*lumaCenter+lumaDownUp)*2.0+abs(-2.0*lumaRight+lumaRightCorners));float edgeVertical=(abs(-2.0*lumaUp+lumaUpCorners)+abs(-2.0*lumaCenter+lumaLeftRight)*2.0+abs(-2.0*lumaDown+lumaDownCorners));bool isHorizontal=(edgeHorizontal>=edgeVertical);float stepLength=isHorizontal?texelSize.y:texelSize.x;float luma1=isHorizontal?lumaDown:lumaLeft;float luma2=isHorizontal?lumaUp:lumaRight;float gradient1=abs(luma1-lumaCenter);float gradient2=abs(luma2-lumaCenter);bool is1Steepest=gradient1>=gradient2;float gradientScaled=0.25*max(gradient1,gradient2);float lumaLocalAverage=0.0;if(is1Steepest){stepLength=-stepLength;lumaLocalAverage=0.5*(luma1+lumaCenter);}else{lumaLocalAverage=0.5*(luma2+lumaCenter);}vec2 currentUv=uv;if(isHorizontal){currentUv.y+=stepLength*0.5;}else{currentUv.x+=stepLength*0.5;}vec2 offset=isHorizontal?vec2(texelSize.x,0.0):vec2(0.0,texelSize.y);vec2 uv1=currentUv-offset*QUALITY(0);vec2 uv2=currentUv+offset*QUALITY(0);float lumaEnd1=luminance(texture2D(inputBuffer,uv1).rgb);float lumaEnd2=luminance(texture2D(inputBuffer,uv2).rgb);lumaEnd1-=lumaLocalAverage;lumaEnd2-=lumaLocalAverage;bool reached1=abs(lumaEnd1)>=gradientScaled;bool reached2=abs(lumaEnd2)>=gradientScaled;bool reachedBoth=reached1&&reached2;if(!reached1){uv1-=offset*QUALITY(1);}if(!reached2){uv2+=offset*QUALITY(1);}if(!reachedBoth){for(int i=2;i<SAMPLES;++i){if(!reached1){lumaEnd1=luminance(texture2D(inputBuffer,uv1).rgb);lumaEnd1=lumaEnd1-lumaLocalAverage;}if(!reached2){lumaEnd2=luminance(texture2D(inputBuffer,uv2).rgb);lumaEnd2=lumaEnd2-lumaLocalAverage;}reached1=abs(lumaEnd1)>=gradientScaled;reached2=abs(lumaEnd2)>=gradientScaled;reachedBoth=reached1&&reached2;if(!reached1){uv1-=offset*QUALITY(i);}if(!reached2){uv2+=offset*QUALITY(i);}if(reachedBoth){break;}}}float distance1=isHorizontal?(uv.x-uv1.x):(uv.y-uv1.y);float distance2=isHorizontal?(uv2.x-uv.x):(uv2.y-uv.y);bool isDirection1=distance1<distance2;float distanceFinal=min(distance1,distance2);float edgeThickness=(distance1+distance2);bool isLumaCenterSmaller=lumaCenter<lumaLocalAverage;bool correctVariation1=(lumaEnd1<0.0)!=isLumaCenterSmaller;bool correctVariation2=(lumaEnd2<0.0)!=isLumaCenterSmaller;bool correctVariation=isDirection1?correctVariation1:correctVariation2;float pixelOffset=-distanceFinal/edgeThickness+0.5;float finalOffset=correctVariation?pixelOffset:0.0;float lumaAverage=ONE_OVER_TWELVE*(2.0*(lumaDownUp+lumaLeftRight)+lumaLeftCorners+lumaRightCorners);float subPixelOffset1=clamp(abs(lumaAverage-lumaCenter)/lumaRange,0.0,1.0);float subPixelOffset2=(-2.0*subPixelOffset1+3.0)*subPixelOffset1*subPixelOffset1;float subPixelOffsetFinal=subPixelOffset2*subPixelOffset2*SUBPIXEL_QUALITY;finalOffset=max(finalOffset,subPixelOffsetFinal);vec2 finalUv=uv;if(isHorizontal){finalUv.y+=finalOffset*stepLength;}else{finalUv.x+=finalOffset*stepLength;}return texture2D(inputBuffer,finalUv);}void mainImage(const in vec4 inputColor,const in vec2 uv,out vec4 outputColor){outputColor=fxaa(inputColor,uv);}`,Mh="varying vec2 vUvDown;varying vec2 vUvUp;varying vec2 vUvLeft;varying vec2 vUvRight;varying vec2 vUvDownLeft;varying vec2 vUvUpRight;varying vec2 vUvUpLeft;varying vec2 vUvDownRight;void mainSupport(const in vec2 uv){vUvDown=uv+vec2(0.0,-1.0)*texelSize;vUvUp=uv+vec2(0.0,1.0)*texelSize;vUvRight=uv+vec2(1.0,0.0)*texelSize;vUvLeft=uv+vec2(-1.0,0.0)*texelSize;vUvDownLeft=uv+vec2(-1.0,-1.0)*texelSize;vUvUpRight=uv+vec2(1.0,1.0)*texelSize;vUvUpLeft=uv+vec2(-1.0,1.0)*texelSize;vUvDownRight=uv+vec2(1.0,-1.0)*texelSize;}",sc=class extends wr{constructor({blendFunction:t=Se.SRC}={}){super("FXAAEffect",Ih,{vertexShader:Mh,blendFunction:t,defines:new Map([["EDGE_THRESHOLD_MIN","0.0312"],["EDGE_THRESHOLD_MAX","0.125"],["SUBPIXEL_QUALITY","0.75"],["SAMPLES","12"]])})}get minEdgeThreshold(){return Number(this.defines.get("EDGE_THRESHOLD_MIN"))}set minEdgeThreshold(t){this.defines.set("EDGE_THRESHOLD_MIN",t.toFixed(12)),this.setChanged()}get maxEdgeThreshold(){return Number(this.defines.get("EDGE_THRESHOLD_MAX"))}set maxEdgeThreshold(t){this.defines.set("EDGE_THRESHOLD_MAX",t.toFixed(12)),this.setChanged()}get subpixelQuality(){return Number(this.defines.get("SUBPIXEL_QUALITY"))}set subpixelQuality(t){this.defines.set("SUBPIXEL_QUALITY",t.toFixed(12)),this.setChanged()}get samples(){return Number(this.defines.get("SAMPLES"))}set samples(t){this.defines.set("SAMPLES",t.toFixed(0)),this.setChanged()}};var ls=class extends Ft{constructor(t,e,r=null){super("RenderPass",t,e),this.needsSwap=!1,this.needsDepthBlit=!0,this.clearPass=new Vn,this.overrideMaterialManager=r===null?null:new Xo(r),this.ignoreBackground=!1,this.skipShadowMapUpdate=!1,this.selection=null}set mainScene(t){this.scene=t}set mainCamera(t){this.camera=t}get renderToScreen(){return super.renderToScreen}set renderToScreen(t){super.renderToScreen=t,this.clearPass.renderToScreen=t}get overrideMaterial(){let t=this.overrideMaterialManager;return t!==null?t.material:null}set overrideMaterial(t){let e=this.overrideMaterialManager;t!==null?e!==null?e.setMaterial(t):this.overrideMaterialManager=new Xo(t):e!==null&&(e.dispose(),this.overrideMaterialManager=null)}getOverrideMaterial(){return this.overrideMaterial}setOverrideMaterial(t){this.overrideMaterial=t}get clear(){return this.clearPass.enabled}set clear(t){this.clearPass.enabled=t}getSelection(){return this.selection}setSelection(t){this.selection=t}isBackgroundDisabled(){return this.ignoreBackground}setBackgroundDisabled(t){this.ignoreBackground=t}isShadowMapDisabled(){return this.skipShadowMapUpdate}setShadowMapDisabled(t){this.skipShadowMapUpdate=t}getClearPass(){return this.clearPass}render(t,e,r,i,n){let a=this.scene,s=this.camera,c=this.selection,u=s.layers.mask,m=a.background,d=t.shadowMap.autoUpdate,p=this.renderToScreen?null:e;c!==null&&s.layers.set(c.getLayer()),this.skipShadowMapUpdate&&(t.shadowMap.autoUpdate=!1),(this.ignoreBackground||this.clearPass.overrideClearColor!==null)&&(a.background=null),this.clearPass.enabled&&this.clearPass.render(t,e),t.setRenderTarget(p),this.overrideMaterialManager!==null?this.overrideMaterialManager.render(t,a,s):t.render(a,s),s.layers.mask=u,a.background=m,t.shadowMap.autoUpdate=d}};var uc={DEPTH:0,LUMA:1,COLOR:2},bh={DISABLED:0,DEPTH:1,CUSTOM:2},Xi={LOW:0,MEDIUM:1,HIGH:2,ULTRA:3},Pt={LINEAR:0,REINHARD:1,REINHARD2:2,REINHARD2_ADAPTIVE:3,UNCHARTED2:4,OPTIMIZED_CINEON:5,CINEON:5,ACES_FILMIC:6,AGX:7,NEUTRAL:8};var np=Math.PI*.5;var Nh=`varying vec2 vUv;varying vec2 vUv0;varying vec2 vUv1;
#if EDGE_DETECTION_MODE != 0
varying vec2 vUv2;varying vec2 vUv3;varying vec2 vUv4;varying vec2 vUv5;
#endif
#if EDGE_DETECTION_MODE == 1
#include <common>
#endif
#if EDGE_DETECTION_MODE == 0 || PREDICATION_MODE == 1
#ifdef GL_FRAGMENT_PRECISION_HIGH
uniform highp sampler2D depthBuffer;
#else
uniform mediump sampler2D depthBuffer;
#endif
float readDepth(const in vec2 uv){
#if DEPTH_PACKING == 3201
return unpackRGBAToDepth(texture2D(depthBuffer,uv));
#else
return texture2D(depthBuffer,uv).r;
#endif
}vec3 gatherNeighbors(){float p=readDepth(vUv);float pLeft=readDepth(vUv0);float pTop=readDepth(vUv1);return vec3(p,pLeft,pTop);}
#elif PREDICATION_MODE == 2
uniform sampler2D predicationBuffer;vec3 gatherNeighbors(){float p=texture2D(predicationBuffer,vUv).r;float pLeft=texture2D(predicationBuffer,vUv0).r;float pTop=texture2D(predicationBuffer,vUv1).r;return vec3(p,pLeft,pTop);}
#endif
#if PREDICATION_MODE != 0
vec2 calculatePredicatedThreshold(){vec3 neighbours=gatherNeighbors();vec2 delta=abs(neighbours.xx-neighbours.yz);vec2 edges=step(PREDICATION_THRESHOLD,delta);return PREDICATION_SCALE*EDGE_THRESHOLD*(1.0-PREDICATION_STRENGTH*edges);}
#endif
#if EDGE_DETECTION_MODE != 0
uniform sampler2D inputBuffer;
#endif
void main(){
#if EDGE_DETECTION_MODE == 0
const vec2 threshold=vec2(DEPTH_THRESHOLD);
#elif PREDICATION_MODE != 0
vec2 threshold=calculatePredicatedThreshold();
#else
const vec2 threshold=vec2(EDGE_THRESHOLD);
#endif
#if EDGE_DETECTION_MODE == 0
vec3 neighbors=gatherNeighbors();vec2 delta=abs(neighbors.xx-vec2(neighbors.y,neighbors.z));vec2 edges=step(threshold,delta);if(dot(edges,vec2(1.0))==0.0){discard;}gl_FragColor=vec4(edges,0.0,1.0);
#elif EDGE_DETECTION_MODE == 1
float l=luminance(texture2D(inputBuffer,vUv).rgb);float lLeft=luminance(texture2D(inputBuffer,vUv0).rgb);float lTop=luminance(texture2D(inputBuffer,vUv1).rgb);vec4 delta;delta.xy=abs(l-vec2(lLeft,lTop));vec2 edges=step(threshold,delta.xy);if(dot(edges,vec2(1.0))==0.0){discard;}float lRight=luminance(texture2D(inputBuffer,vUv2).rgb);float lBottom=luminance(texture2D(inputBuffer,vUv3).rgb);delta.zw=abs(l-vec2(lRight,lBottom));vec2 maxDelta=max(delta.xy,delta.zw);float lLeftLeft=luminance(texture2D(inputBuffer,vUv4).rgb);float lTopTop=luminance(texture2D(inputBuffer,vUv5).rgb);delta.zw=abs(vec2(lLeft,lTop)-vec2(lLeftLeft,lTopTop));maxDelta=max(maxDelta.xy,delta.zw);float finalDelta=max(maxDelta.x,maxDelta.y);edges.xy*=step(finalDelta,LOCAL_CONTRAST_ADAPTATION_FACTOR*delta.xy);gl_FragColor=vec4(edges,0.0,1.0);
#elif EDGE_DETECTION_MODE == 2
vec4 delta;vec3 c=texture2D(inputBuffer,vUv).rgb;vec3 cLeft=texture2D(inputBuffer,vUv0).rgb;vec3 t=abs(c-cLeft);delta.x=max(max(t.r,t.g),t.b);vec3 cTop=texture2D(inputBuffer,vUv1).rgb;t=abs(c-cTop);delta.y=max(max(t.r,t.g),t.b);vec2 edges=step(threshold,delta.xy);if(dot(edges,vec2(1.0))==0.0){discard;}vec3 cRight=texture2D(inputBuffer,vUv2).rgb;t=abs(c-cRight);delta.z=max(max(t.r,t.g),t.b);vec3 cBottom=texture2D(inputBuffer,vUv3).rgb;t=abs(c-cBottom);delta.w=max(max(t.r,t.g),t.b);vec2 maxDelta=max(delta.xy,delta.zw);vec3 cLeftLeft=texture2D(inputBuffer,vUv4).rgb;t=abs(c-cLeftLeft);delta.z=max(max(t.r,t.g),t.b);vec3 cTopTop=texture2D(inputBuffer,vUv5).rgb;t=abs(c-cTopTop);delta.w=max(max(t.r,t.g),t.b);maxDelta=max(maxDelta.xy,delta.zw);float finalDelta=max(maxDelta.x,maxDelta.y);edges*=step(finalDelta,LOCAL_CONTRAST_ADAPTATION_FACTOR*delta.xy);gl_FragColor=vec4(edges,0.0,1.0);
#endif
}`,Oh=`uniform vec2 texelSize;varying vec2 vUv;varying vec2 vUv0;varying vec2 vUv1;
#if EDGE_DETECTION_MODE != 0
varying vec2 vUv2;varying vec2 vUv3;varying vec2 vUv4;varying vec2 vUv5;
#endif
void main(){vUv=position.xy*0.5+0.5;vUv0=vUv+texelSize*vec2(-1.0,0.0);vUv1=vUv+texelSize*vec2(0.0,-1.0);
#if EDGE_DETECTION_MODE != 0
vUv2=vUv+texelSize*vec2(1.0,0.0);vUv3=vUv+texelSize*vec2(0.0,1.0);vUv4=vUv+texelSize*vec2(-2.0,0.0);vUv5=vUv+texelSize*vec2(0.0,-2.0);
#endif
gl_Position=vec4(position.xy,1.0,1.0);}`,Uh=class extends bt.ShaderMaterial{constructor(t=new bt.Vector2,e=uc.COLOR){super({name:"EdgeDetectionMaterial",defines:{THREE_REVISION:bt.REVISION.replace(/\D+/g,""),LOCAL_CONTRAST_ADAPTATION_FACTOR:"2.0",EDGE_THRESHOLD:"0.1",DEPTH_THRESHOLD:"0.01",PREDICATION_MODE:"0",PREDICATION_THRESHOLD:"0.01",PREDICATION_SCALE:"2.0",PREDICATION_STRENGTH:"1.0",DEPTH_PACKING:"0"},uniforms:{inputBuffer:new bt.Uniform(null),depthBuffer:new bt.Uniform(null),predicationBuffer:new bt.Uniform(null),texelSize:new bt.Uniform(t)},blending:bt.NoBlending,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:Nh,vertexShader:Oh}),this.edgeDetectionMode=e}set depthBuffer(t){this.uniforms.depthBuffer.value=t}set depthPacking(t){this.defines.DEPTH_PACKING=t.toFixed(0),this.needsUpdate=!0}setDepthBuffer(t,e=bt.BasicDepthPacking){this.depthBuffer=t,this.depthPacking=e}get edgeDetectionMode(){return Number(this.defines.EDGE_DETECTION_MODE)}set edgeDetectionMode(t){this.defines.EDGE_DETECTION_MODE=t.toFixed(0),this.needsUpdate=!0}getEdgeDetectionMode(){return this.edgeDetectionMode}setEdgeDetectionMode(t){this.edgeDetectionMode=t}get localContrastAdaptationFactor(){return Number(this.defines.LOCAL_CONTRAST_ADAPTATION_FACTOR)}set localContrastAdaptationFactor(t){this.defines.LOCAL_CONTRAST_ADAPTATION_FACTOR=t.toFixed("6"),this.needsUpdate=!0}getLocalContrastAdaptationFactor(){return this.localContrastAdaptationFactor}setLocalContrastAdaptationFactor(t){this.localContrastAdaptationFactor=t}get edgeDetectionThreshold(){return Number(this.defines.EDGE_THRESHOLD)}set edgeDetectionThreshold(t){this.defines.EDGE_THRESHOLD=t.toFixed("6"),this.defines.DEPTH_THRESHOLD=(t*.1).toFixed("6"),this.needsUpdate=!0}getEdgeDetectionThreshold(){return this.edgeDetectionThreshold}setEdgeDetectionThreshold(t){this.edgeDetectionThreshold=t}get predicationMode(){return Number(this.defines.PREDICATION_MODE)}set predicationMode(t){this.defines.PREDICATION_MODE=t.toFixed(0),this.needsUpdate=!0}getPredicationMode(){return this.predicationMode}setPredicationMode(t){this.predicationMode=t}set predicationBuffer(t){this.uniforms.predicationBuffer.value=t}setPredicationBuffer(t){this.uniforms.predicationBuffer.value=t}get predicationThreshold(){return Number(this.defines.PREDICATION_THRESHOLD)}set predicationThreshold(t){this.defines.PREDICATION_THRESHOLD=t.toFixed("6"),this.needsUpdate=!0}getPredicationThreshold(){return this.predicationThreshold}setPredicationThreshold(t){this.predicationThreshold=t}get predicationScale(){return Number(this.defines.PREDICATION_SCALE)}set predicationScale(t){this.defines.PREDICATION_SCALE=t.toFixed("6"),this.needsUpdate=!0}getPredicationScale(){return this.predicationScale}setPredicationScale(t){this.predicationScale=t}get predicationStrength(){return Number(this.defines.PREDICATION_STRENGTH)}set predicationStrength(t){this.defines.PREDICATION_STRENGTH=t.toFixed("6"),this.needsUpdate=!0}getPredicationStrength(){return this.predicationStrength}setPredicationStrength(t){this.predicationStrength=t}setSize(t,e){this.uniforms.texelSize.value.set(1/t,1/e)}},Lh=`#define sampleLevelZeroOffset(t, coord, offset) texture2D(t, coord + offset * texelSize)
#if __VERSION__ < 300
#define round(v) floor(v + 0.5)
#endif
#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
uniform lowp sampler2D areaTexture;uniform lowp sampler2D searchTexture;uniform vec2 texelSize;uniform vec2 resolution;varying vec2 vUv;varying vec4 vOffset[3];varying vec2 vPixCoord;void movec(const in bvec2 c,inout vec2 variable,const in vec2 value){if(c.x){variable.x=value.x;}if(c.y){variable.y=value.y;}}void movec(const in bvec4 c,inout vec4 variable,const in vec4 value){movec(c.xy,variable.xy,value.xy);movec(c.zw,variable.zw,value.zw);}vec2 decodeDiagBilinearAccess(in vec2 e){e.r=e.r*abs(5.0*e.r-5.0*0.75);return round(e);}vec4 decodeDiagBilinearAccess(in vec4 e){e.rb=e.rb*abs(5.0*e.rb-5.0*0.75);return round(e);}vec2 searchDiag1(const in vec2 texCoord,const in vec2 dir,out vec2 e){vec4 coord=vec4(texCoord,-1.0,1.0);vec3 t=vec3(texelSize,1.0);for(int i=0;i<MAX_SEARCH_STEPS_INT;++i){if(!(coord.z<float(MAX_SEARCH_STEPS_DIAG_INT-1)&&coord.w>0.9)){break;}coord.xyz=t*vec3(dir,1.0)+coord.xyz;e=texture2D(inputBuffer,coord.xy).rg;coord.w=dot(e,vec2(0.5));}return coord.zw;}vec2 searchDiag2(const in vec2 texCoord,const in vec2 dir,out vec2 e){vec4 coord=vec4(texCoord,-1.0,1.0);coord.x+=0.25*texelSize.x;vec3 t=vec3(texelSize,1.0);for(int i=0;i<MAX_SEARCH_STEPS_INT;++i){if(!(coord.z<float(MAX_SEARCH_STEPS_DIAG_INT-1)&&coord.w>0.9)){break;}coord.xyz=t*vec3(dir,1.0)+coord.xyz;e=texture2D(inputBuffer,coord.xy).rg;e=decodeDiagBilinearAccess(e);coord.w=dot(e,vec2(0.5));}return coord.zw;}vec2 areaDiag(const in vec2 dist,const in vec2 e,const in float offset){vec2 texCoord=vec2(AREATEX_MAX_DISTANCE_DIAG,AREATEX_MAX_DISTANCE_DIAG)*e+dist;texCoord=AREATEX_PIXEL_SIZE*texCoord+0.5*AREATEX_PIXEL_SIZE;texCoord.x+=0.5;texCoord.y+=AREATEX_SUBTEX_SIZE*offset;return texture2D(areaTexture,texCoord).rg;}vec2 calculateDiagWeights(const in vec2 texCoord,const in vec2 e,const in vec4 subsampleIndices){vec2 weights=vec2(0.0);vec4 d;vec2 end;if(e.r>0.0){d.xz=searchDiag1(texCoord,vec2(-1.0,1.0),end);d.x+=float(end.y>0.9);}else{d.xz=vec2(0.0);}d.yw=searchDiag1(texCoord,vec2(1.0,-1.0),end);if(d.x+d.y>2.0){vec4 coords=vec4(-d.x+0.25,d.x,d.y,-d.y-0.25)*texelSize.xyxy+texCoord.xyxy;vec4 c;c.xy=sampleLevelZeroOffset(inputBuffer,coords.xy,vec2(-1,0)).rg;c.zw=sampleLevelZeroOffset(inputBuffer,coords.zw,vec2(1,0)).rg;c.yxwz=decodeDiagBilinearAccess(c.xyzw);vec2 cc=vec2(2.0)*c.xz+c.yw;movec(bvec2(step(0.9,d.zw)),cc,vec2(0.0));weights+=areaDiag(d.xy,cc,subsampleIndices.z);}d.xz=searchDiag2(texCoord,vec2(-1.0,-1.0),end);if(sampleLevelZeroOffset(inputBuffer,texCoord,vec2(1,0)).r>0.0){d.yw=searchDiag2(texCoord,vec2(1.0),end);d.y+=float(end.y>0.9);}else{d.yw=vec2(0.0);}if(d.x+d.y>2.0){vec4 coords=vec4(-d.x,-d.x,d.y,d.y)*texelSize.xyxy+texCoord.xyxy;vec4 c;c.x=sampleLevelZeroOffset(inputBuffer,coords.xy,vec2(-1,0)).g;c.y=sampleLevelZeroOffset(inputBuffer,coords.xy,vec2(0,-1)).r;c.zw=sampleLevelZeroOffset(inputBuffer,coords.zw,vec2(1,0)).gr;vec2 cc=vec2(2.0)*c.xz+c.yw;movec(bvec2(step(0.9,d.zw)),cc,vec2(0.0));weights+=areaDiag(d.xy,cc,subsampleIndices.w).gr;}return weights;}float searchLength(const in vec2 e,const in float offset){vec2 scale=SEARCHTEX_SIZE*vec2(0.5,-1.0);vec2 bias=SEARCHTEX_SIZE*vec2(offset,1.0);scale+=vec2(-1.0,1.0);bias+=vec2(0.5,-0.5);scale*=1.0/SEARCHTEX_PACKED_SIZE;bias*=1.0/SEARCHTEX_PACKED_SIZE;return texture2D(searchTexture,scale*e+bias).r;}float searchXLeft(in vec2 texCoord,const in float end){vec2 e=vec2(0.0,1.0);for(int i=0;i<MAX_SEARCH_STEPS_INT;++i){if(!(texCoord.x>end&&e.g>0.8281&&e.r==0.0)){break;}e=texture2D(inputBuffer,texCoord).rg;texCoord=vec2(-2.0,0.0)*texelSize+texCoord;}float offset=-(255.0/127.0)*searchLength(e,0.0)+3.25;return texelSize.x*offset+texCoord.x;}float searchXRight(vec2 texCoord,const in float end){vec2 e=vec2(0.0,1.0);for(int i=0;i<MAX_SEARCH_STEPS_INT;++i){if(!(texCoord.x<end&&e.g>0.8281&&e.r==0.0)){break;}e=texture2D(inputBuffer,texCoord).rg;texCoord=vec2(2.0,0.0)*texelSize.xy+texCoord;}float offset=-(255.0/127.0)*searchLength(e,0.5)+3.25;return-texelSize.x*offset+texCoord.x;}float searchYUp(vec2 texCoord,const in float end){vec2 e=vec2(1.0,0.0);for(int i=0;i<MAX_SEARCH_STEPS_INT;++i){if(!(texCoord.y>end&&e.r>0.8281&&e.g==0.0)){break;}e=texture2D(inputBuffer,texCoord).rg;texCoord=-vec2(0.0,2.0)*texelSize.xy+texCoord;}float offset=-(255.0/127.0)*searchLength(e.gr,0.0)+3.25;return texelSize.y*offset+texCoord.y;}float searchYDown(vec2 texCoord,const in float end){vec2 e=vec2(1.0,0.0);for(int i=0;i<MAX_SEARCH_STEPS_INT;i++){if(!(texCoord.y<end&&e.r>0.8281&&e.g==0.0)){break;}e=texture2D(inputBuffer,texCoord).rg;texCoord=vec2(0.0,2.0)*texelSize.xy+texCoord;}float offset=-(255.0/127.0)*searchLength(e.gr,0.5)+3.25;return-texelSize.y*offset+texCoord.y;}vec2 area(const in vec2 dist,const in float e1,const in float e2,const in float offset){vec2 texCoord=vec2(AREATEX_MAX_DISTANCE)*round(4.0*vec2(e1,e2))+dist;texCoord=AREATEX_PIXEL_SIZE*texCoord+0.5*AREATEX_PIXEL_SIZE;texCoord.y=AREATEX_SUBTEX_SIZE*offset+texCoord.y;return texture2D(areaTexture,texCoord).rg;}void detectHorizontalCornerPattern(inout vec2 weights,const in vec4 texCoord,const in vec2 d){
#if !defined(DISABLE_CORNER_DETECTION)
vec2 leftRight=step(d.xy,d.yx);vec2 rounding=(1.0-CORNER_ROUNDING_NORM)*leftRight;rounding/=leftRight.x+leftRight.y;vec2 factor=vec2(1.0);factor.x-=rounding.x*sampleLevelZeroOffset(inputBuffer,texCoord.xy,vec2(0,1)).r;factor.x-=rounding.y*sampleLevelZeroOffset(inputBuffer,texCoord.zw,vec2(1,1)).r;factor.y-=rounding.x*sampleLevelZeroOffset(inputBuffer,texCoord.xy,vec2(0,-2)).r;factor.y-=rounding.y*sampleLevelZeroOffset(inputBuffer,texCoord.zw,vec2(1,-2)).r;weights*=clamp(factor,0.0,1.0);
#endif
}void detectVerticalCornerPattern(inout vec2 weights,const in vec4 texCoord,const in vec2 d){
#if !defined(DISABLE_CORNER_DETECTION)
vec2 leftRight=step(d.xy,d.yx);vec2 rounding=(1.0-CORNER_ROUNDING_NORM)*leftRight;rounding/=leftRight.x+leftRight.y;vec2 factor=vec2(1.0);factor.x-=rounding.x*sampleLevelZeroOffset(inputBuffer,texCoord.xy,vec2(1,0)).g;factor.x-=rounding.y*sampleLevelZeroOffset(inputBuffer,texCoord.zw,vec2(1,1)).g;factor.y-=rounding.x*sampleLevelZeroOffset(inputBuffer,texCoord.xy,vec2(-2,0)).g;factor.y-=rounding.y*sampleLevelZeroOffset(inputBuffer,texCoord.zw,vec2(-2,1)).g;weights*=clamp(factor,0.0,1.0);
#endif
}void main(){vec4 weights=vec4(0.0);vec4 subsampleIndices=vec4(0.0);vec2 e=texture2D(inputBuffer,vUv).rg;if(e.g>0.0){
#if !defined(DISABLE_DIAG_DETECTION)
weights.rg=calculateDiagWeights(vUv,e,subsampleIndices);if(weights.r==-weights.g){
#endif
vec2 d;vec3 coords;coords.x=searchXLeft(vOffset[0].xy,vOffset[2].x);coords.y=vOffset[1].y;d.x=coords.x;float e1=texture2D(inputBuffer,coords.xy).r;coords.z=searchXRight(vOffset[0].zw,vOffset[2].y);d.y=coords.z;d=round(resolution.xx*d+-vPixCoord.xx);vec2 sqrtD=sqrt(abs(d));float e2=sampleLevelZeroOffset(inputBuffer,coords.zy,vec2(1,0)).r;weights.rg=area(sqrtD,e1,e2,subsampleIndices.y);coords.y=vUv.y;detectHorizontalCornerPattern(weights.rg,coords.xyzy,d);
#if !defined(DISABLE_DIAG_DETECTION)
}else{e.r=0.0;}
#endif
}if(e.r>0.0){vec2 d;vec3 coords;coords.y=searchYUp(vOffset[1].xy,vOffset[2].z);coords.x=vOffset[0].x;d.x=coords.y;float e1=texture2D(inputBuffer,coords.xy).g;coords.z=searchYDown(vOffset[1].zw,vOffset[2].w);d.y=coords.z;d=round(resolution.yy*d-vPixCoord.yy);vec2 sqrtD=sqrt(abs(d));float e2=sampleLevelZeroOffset(inputBuffer,coords.xz,vec2(0,1)).g;weights.ba=area(sqrtD,e1,e2,subsampleIndices.x);coords.x=vUv.x;detectVerticalCornerPattern(weights.ba,coords.xyxz,d);}gl_FragColor=weights;}`,Bh="uniform vec2 texelSize;uniform vec2 resolution;varying vec2 vUv;varying vec4 vOffset[3];varying vec2 vPixCoord;void main(){vUv=position.xy*0.5+0.5;vPixCoord=vUv*resolution;vOffset[0]=vUv.xyxy+texelSize.xyxy*vec4(-0.25,-0.125,1.25,-0.125);vOffset[1]=vUv.xyxy+texelSize.xyxy*vec4(-0.125,-0.25,-0.125,1.25);vOffset[2]=vec4(vOffset[0].xz,vOffset[1].yw)+vec4(-2.0,2.0,-2.0,2.0)*texelSize.xxyy*MAX_SEARCH_STEPS_FLOAT;gl_Position=vec4(position.xy,1.0,1.0);}",Fh=class extends Qt.ShaderMaterial{constructor(t=new Qt.Vector2,e=new Qt.Vector2){super({name:"SMAAWeightsMaterial",defines:{MAX_SEARCH_STEPS_INT:"16",MAX_SEARCH_STEPS_FLOAT:"16.0",MAX_SEARCH_STEPS_DIAG_INT:"8",MAX_SEARCH_STEPS_DIAG_FLOAT:"8.0",CORNER_ROUNDING:"25",CORNER_ROUNDING_NORM:"0.25",AREATEX_MAX_DISTANCE:"16.0",AREATEX_MAX_DISTANCE_DIAG:"20.0",AREATEX_PIXEL_SIZE:"(1.0 / vec2(160.0, 560.0))",AREATEX_SUBTEX_SIZE:"(1.0 / 7.0)",SEARCHTEX_SIZE:"vec2(66.0, 33.0)",SEARCHTEX_PACKED_SIZE:"vec2(64.0, 16.0)"},uniforms:{inputBuffer:new Qt.Uniform(null),searchTexture:new Qt.Uniform(null),areaTexture:new Qt.Uniform(null),resolution:new Qt.Uniform(e),texelSize:new Qt.Uniform(t)},blending:Qt.NoBlending,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:Lh,vertexShader:Bh})}set inputBuffer(t){this.uniforms.inputBuffer.value=t}setInputBuffer(t){this.uniforms.inputBuffer.value=t}get searchTexture(){return this.uniforms.searchTexture.value}set searchTexture(t){this.uniforms.searchTexture.value=t}get areaTexture(){return this.uniforms.areaTexture.value}set areaTexture(t){this.uniforms.areaTexture.value=t}setLookupTextures(t,e){this.searchTexture=t,this.areaTexture=e}get orthogonalSearchSteps(){return Number(this.defines.MAX_SEARCH_STEPS_INT)}set orthogonalSearchSteps(t){let e=Math.min(Math.max(t,0),112);this.defines.MAX_SEARCH_STEPS_INT=e.toFixed("0"),this.defines.MAX_SEARCH_STEPS_FLOAT=e.toFixed("1"),this.needsUpdate=!0}setOrthogonalSearchSteps(t){this.orthogonalSearchSteps=t}get diagonalSearchSteps(){return Number(this.defines.MAX_SEARCH_STEPS_DIAG_INT)}set diagonalSearchSteps(t){let e=Math.min(Math.max(t,0),20);this.defines.MAX_SEARCH_STEPS_DIAG_INT=e.toFixed("0"),this.defines.MAX_SEARCH_STEPS_DIAG_FLOAT=e.toFixed("1"),this.needsUpdate=!0}setDiagonalSearchSteps(t){this.diagonalSearchSteps=t}get diagonalDetection(){return this.defines.DISABLE_DIAG_DETECTION===void 0}set diagonalDetection(t){t?delete this.defines.DISABLE_DIAG_DETECTION:this.defines.DISABLE_DIAG_DETECTION="1",this.needsUpdate=!0}isDiagonalDetectionEnabled(){return this.diagonalDetection}setDiagonalDetectionEnabled(t){this.diagonalDetection=t}get cornerRounding(){return Number(this.defines.CORNER_ROUNDING)}set cornerRounding(t){let e=Math.min(Math.max(t,0),100);this.defines.CORNER_ROUNDING=e.toFixed("4"),this.defines.CORNER_ROUNDING_NORM=(e/100).toFixed("4"),this.needsUpdate=!0}setCornerRounding(t){this.cornerRounding=t}get cornerDetection(){return this.defines.DISABLE_CORNER_DETECTION===void 0}set cornerDetection(t){t?delete this.defines.DISABLE_CORNER_DETECTION:this.defines.DISABLE_CORNER_DETECTION="1",this.needsUpdate=!0}isCornerRoundingEnabled(){return this.cornerDetection}setCornerRoundingEnabled(t){this.cornerDetection=t}setSize(t,e){let r=this.uniforms;r.texelSize.value.set(1/t,1/e),r.resolution.value.set(t,e)}},Zo="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAAAQCAYAAACm53kpAAAAeElEQVRYR+2XSwqAMAxEJ168ePEqwRSKhIIiuHjJqiU0gWE+1CQdApcVAMUAuARaMGCX1MIL/Ow13++9lW2s3mW9MWvsnWc/2fvGygwPAN4E8QzAA4CXAB6AHjG4JTHYI1ey3pcx6FHnEfhLDOIBKAmUBK6/ANUDTlROXAHd9EC1AAAAAElFTkSuQmCC",Ko="data:image/png;base64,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",Hh="uniform sampler2D weightMap;varying vec2 vOffset0;varying vec2 vOffset1;void movec(const in bvec2 c,inout vec2 variable,const in vec2 value){if(c.x){variable.x=value.x;}if(c.y){variable.y=value.y;}}void movec(const in bvec4 c,inout vec4 variable,const in vec4 value){movec(c.xy,variable.xy,value.xy);movec(c.zw,variable.zw,value.zw);}void mainImage(const in vec4 inputColor,const in vec2 uv,out vec4 outputColor){vec4 a;a.x=texture2D(weightMap,vOffset0).a;a.y=texture2D(weightMap,vOffset1).g;a.wz=texture2D(weightMap,uv).rb;vec4 color=inputColor;if(dot(a,vec4(1.0))>=1e-5){bool h=max(a.x,a.z)>max(a.y,a.w);vec4 blendingOffset=vec4(0.0,a.y,0.0,a.w);vec2 blendingWeight=a.yw;movec(bvec4(h),blendingOffset,vec4(a.x,0.0,a.z,0.0));movec(bvec2(h),blendingWeight,a.xz);blendingWeight/=dot(blendingWeight,vec2(1.0));vec4 blendingCoord=blendingOffset*vec4(texelSize,-texelSize)+uv.xyxy;color=blendingWeight.x*texture2D(inputBuffer,blendingCoord.xy);color+=blendingWeight.y*texture2D(inputBuffer,blendingCoord.zw);}outputColor=color;}",Gh="varying vec2 vOffset0;varying vec2 vOffset1;void mainSupport(const in vec2 uv){vOffset0=uv+texelSize*vec2(1.0,0.0);vOffset1=uv+texelSize*vec2(0.0,1.0);}",mc=class extends wr{constructor({blendFunction:t=Se.SRC,preset:e=Xi.MEDIUM,edgeDetectionMode:r=uc.COLOR,predicationMode:i=bh.DISABLED}={}){super("SMAAEffect",Hh,{vertexShader:Gh,blendFunction:t,attributes:Nt.CONVOLUTION|Nt.DEPTH,uniforms:new Map([["weightMap",new Tt.Uniform(null)]])});let n,a;arguments.length>1&&(n=arguments[0],a=arguments[1],arguments.length>2&&(e=arguments[2]),arguments.length>3&&(r=arguments[3])),this.renderTargetEdges=new Tt.WebGLRenderTarget(1,1,{depthBuffer:!1}),this.renderTargetEdges.texture.name="SMAA.Edges",this.renderTargetWeights=this.renderTargetEdges.clone(),this.renderTargetWeights.texture.name="SMAA.Weights",this.uniforms.get("weightMap").value=this.renderTargetWeights.texture,this.clearPass=new Vn(!0,!1,!1),this.clearPass.overrideClearColor=new Tt.Color(0),this.clearPass.overrideClearAlpha=1,this.edgeDetectionPass=new Zr(new Uh),this.edgeDetectionMaterial.edgeDetectionMode=r,this.edgeDetectionMaterial.predicationMode=i,this.weightsPass=new Zr(new Fh);let s=new Tt.LoadingManager;s.onLoad=()=>{let c=new Tt.Texture(n);c.name="SMAA.Search",c.magFilter=Tt.NearestFilter,c.minFilter=Tt.NearestFilter,c.generateMipmaps=!1,c.needsUpdate=!0,c.flipY=!0,this.weightsMaterial.searchTexture=c;let u=new Tt.Texture(a);u.name="SMAA.Area",u.magFilter=Tt.LinearFilter,u.minFilter=Tt.LinearFilter,u.generateMipmaps=!1,u.needsUpdate=!0,u.flipY=!1,this.weightsMaterial.areaTexture=u,this.dispatchEvent({type:"load"})},s.itemStart("search"),s.itemStart("area"),n!==void 0&&a!==void 0?(s.itemEnd("search"),s.itemEnd("area")):typeof Image<"u"&&(n=new Image,a=new Image,n.addEventListener("load",()=>s.itemEnd("search")),a.addEventListener("load",()=>s.itemEnd("area")),n.src=Zo,a.src=Ko),this.applyPreset(e)}get edgesTexture(){return this.renderTargetEdges.texture}getEdgesTexture(){return this.edgesTexture}get weightsTexture(){return this.renderTargetWeights.texture}getWeightsTexture(){return this.weightsTexture}get edgeDetectionMaterial(){return this.edgeDetectionPass.fullscreenMaterial}get colorEdgesMaterial(){return this.edgeDetectionMaterial}getEdgeDetectionMaterial(){return this.edgeDetectionMaterial}get weightsMaterial(){return this.weightsPass.fullscreenMaterial}getWeightsMaterial(){return this.weightsMaterial}setEdgeDetectionThreshold(t){this.edgeDetectionMaterial.edgeDetectionThreshold=t}setOrthogonalSearchSteps(t){this.weightsMaterial.orthogonalSearchSteps=t}applyPreset(t){let e=this.edgeDetectionMaterial,r=this.weightsMaterial;switch(t){case Xi.LOW:e.edgeDetectionThreshold=.15,r.orthogonalSearchSteps=4,r.diagonalDetection=!1,r.cornerDetection=!1;break;case Xi.MEDIUM:e.edgeDetectionThreshold=.1,r.orthogonalSearchSteps=8,r.diagonalDetection=!1,r.cornerDetection=!1;break;case Xi.HIGH:e.edgeDetectionThreshold=.1,r.orthogonalSearchSteps=16,r.diagonalSearchSteps=8,r.cornerRounding=25,r.diagonalDetection=!0,r.cornerDetection=!0;break;case Xi.ULTRA:e.edgeDetectionThreshold=.05,r.orthogonalSearchSteps=32,r.diagonalSearchSteps=16,r.cornerRounding=25,r.diagonalDetection=!0,r.cornerDetection=!0;break}}setDepthTexture(t,e=Tt.BasicDepthPacking){this.edgeDetectionMaterial.depthBuffer=t,this.edgeDetectionMaterial.depthPacking=e}update(t,e,r){this.clearPass.render(t,this.renderTargetEdges),this.edgeDetectionPass.render(t,e,this.renderTargetEdges),this.weightsPass.render(t,this.renderTargetEdges,this.renderTargetWeights)}setSize(t,e){this.edgeDetectionMaterial.setSize(t,e),this.weightsMaterial.setSize(t,e),this.renderTargetEdges.setSize(t,e),this.renderTargetWeights.setSize(t,e)}dispose(){let{searchTexture:t,areaTexture:e}=this.weightsMaterial;t!==null&&e!==null&&(t.dispose(),e.dispose()),super.dispose()}static get searchImageDataURL(){return Zo}static get areaImageDataURL(){return Ko}};var zh=`#include <packing>
#define packFloatToRGBA(v) packDepthToRGBA(v)
#define unpackRGBAToFloat(v) unpackRGBAToDepth(v)
uniform lowp sampler2D luminanceBuffer0;uniform lowp sampler2D luminanceBuffer1;uniform float minLuminance;uniform float deltaTime;uniform float tau;varying vec2 vUv;void main(){float l0=unpackRGBAToFloat(texture2D(luminanceBuffer0,vUv));
#if __VERSION__ < 300
float l1=texture2DLodEXT(luminanceBuffer1,vUv,MIP_LEVEL_1X1).r;
#else
float l1=textureLod(luminanceBuffer1,vUv,MIP_LEVEL_1X1).r;
#endif
l0=max(minLuminance,l0);l1=max(minLuminance,l1);float adaptedLum=l0+(l1-l0)*(1.0-exp(-deltaTime*tau));gl_FragColor=(adaptedLum==1.0)?vec4(1.0):packFloatToRGBA(adaptedLum);}`,kh=class extends fr.ShaderMaterial{constructor(){super({name:"AdaptiveLuminanceMaterial",defines:{MIP_LEVEL_1X1:"0.0"},uniforms:{luminanceBuffer0:new fr.Uniform(null),luminanceBuffer1:new fr.Uniform(null),minLuminance:new fr.Uniform(.01),deltaTime:new fr.Uniform(0),tau:new fr.Uniform(1)},extensions:{shaderTextureLOD:!0},blending:fr.NoBlending,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:zh,vertexShader:as})}set luminanceBuffer0(t){this.uniforms.luminanceBuffer0.value=t}setLuminanceBuffer0(t){this.uniforms.luminanceBuffer0.value=t}set luminanceBuffer1(t){this.uniforms.luminanceBuffer1.value=t}setLuminanceBuffer1(t){this.uniforms.luminanceBuffer1.value=t}set mipLevel1x1(t){this.defines.MIP_LEVEL_1X1=t.toFixed(1),this.needsUpdate=!0}setMipLevel1x1(t){this.mipLevel1x1=t}set deltaTime(t){this.uniforms.deltaTime.value=t}setDeltaTime(t){this.uniforms.deltaTime.value=t}get minLuminance(){return this.uniforms.minLuminance.value}set minLuminance(t){this.uniforms.minLuminance.value=t}getMinLuminance(){return this.uniforms.minLuminance.value}setMinLuminance(t){this.uniforms.minLuminance.value=t}get adaptationRate(){return this.uniforms.tau.value}set adaptationRate(t){this.uniforms.tau.value=t}getAdaptationRate(){return this.uniforms.tau.value}setAdaptationRate(t){this.uniforms.tau.value=t}},Wh=class extends Ft{constructor(t,{minLuminance:e=.01,adaptationRate:r=1}={}){super("AdaptiveLuminancePass"),this.fullscreenMaterial=new kh,this.needsSwap=!1,this.renderTargetPrevious=new Zi.WebGLRenderTarget(1,1,{minFilter:Zi.NearestFilter,magFilter:Zi.NearestFilter,depthBuffer:!1}),this.renderTargetPrevious.texture.name="Luminance.Previous";let i=this.fullscreenMaterial;i.luminanceBuffer0=this.renderTargetPrevious.texture,i.luminanceBuffer1=t,i.minLuminance=e,i.adaptationRate=r,this.renderTargetAdapted=this.renderTargetPrevious.clone(),this.renderTargetAdapted.texture.name="Luminance.Adapted",this.copyPass=new qo(this.renderTargetPrevious,!1)}get texture(){return this.renderTargetAdapted.texture}getTexture(){return this.renderTargetAdapted.texture}set mipLevel1x1(t){this.fullscreenMaterial.mipLevel1x1=t}get adaptationRate(){return this.fullscreenMaterial.adaptationRate}set adaptationRate(t){this.fullscreenMaterial.adaptationRate=t}render(t,e,r,i,n){this.fullscreenMaterial.deltaTime=i,t.setRenderTarget(this.renderToScreen?null:this.renderTargetAdapted),t.render(this.scene,this.camera),this.copyPass.render(t,this.renderTargetAdapted)}},Vh=`#include <tonemapping_pars_fragment>
uniform float whitePoint;
#if TONE_MAPPING_MODE == 2 || TONE_MAPPING_MODE == 3
uniform float middleGrey;
#if TONE_MAPPING_MODE == 3
uniform lowp sampler2D luminanceBuffer;
#else
uniform float averageLuminance;
#endif
vec3 Reinhard2ToneMapping(vec3 color){color*=toneMappingExposure;float l=luminance(color);
#if TONE_MAPPING_MODE == 3
float lumAvg=unpackRGBAToFloat(texture2D(luminanceBuffer,vec2(0.5)));
#else
float lumAvg=averageLuminance;
#endif
float lumScaled=(l*middleGrey)/max(lumAvg,1e-6);float lumCompressed=lumScaled*(1.0+lumScaled/(whitePoint*whitePoint));lumCompressed/=(1.0+lumScaled);return clamp(lumCompressed*color,0.0,1.0);}
#elif TONE_MAPPING_MODE == 4
#define A 0.15
#define B 0.50
#define C 0.10
#define D 0.20
#define E 0.02
#define F 0.30
vec3 Uncharted2Helper(const in vec3 x){return((x*(A*x+C*B)+D*E)/(x*(A*x+B)+D*F))-E/F;}vec3 Uncharted2ToneMapping(vec3 color){color*=toneMappingExposure;return clamp(Uncharted2Helper(color)/Uncharted2Helper(vec3(whitePoint)),0.0,1.0);}
#endif
void mainImage(const in vec4 inputColor,const in vec2 uv,out vec4 outputColor){
#if TONE_MAPPING_MODE == 2 || TONE_MAPPING_MODE == 3
outputColor=vec4(Reinhard2ToneMapping(inputColor.rgb),inputColor.a);
#elif TONE_MAPPING_MODE == 4
outputColor=vec4(Uncharted2ToneMapping(inputColor.rgb),inputColor.a);
#else
outputColor=vec4(toneMapping(inputColor.rgb),inputColor.a);
#endif
}`,gc=class extends wr{constructor({blendFunction:t=Se.SRC,adaptive:e=!1,mode:r=e?Pt.REINHARD2_ADAPTIVE:Pt.AGX,resolution:i=256,maxLuminance:n=4,whitePoint:a=n,middleGrey:s=.6,minLuminance:c=.01,averageLuminance:u=1,adaptationRate:m=1}={}){super("ToneMappingEffect",Vh,{blendFunction:t,uniforms:new Map([["luminanceBuffer",new qt.Uniform(null)],["maxLuminance",new qt.Uniform(n)],["whitePoint",new qt.Uniform(a)],["middleGrey",new qt.Uniform(s)],["averageLuminance",new qt.Uniform(u)]])}),this.renderTargetLuminance=new qt.WebGLRenderTarget(1,1,{minFilter:qt.LinearMipmapLinearFilter,depthBuffer:!1}),this.renderTargetLuminance.texture.generateMipmaps=!0,this.renderTargetLuminance.texture.name="Luminance",this.luminancePass=new Dh({renderTarget:this.renderTargetLuminance}),this.adaptiveLuminancePass=new Wh(this.luminancePass.texture,{minLuminance:c,adaptationRate:m}),this.uniforms.get("luminanceBuffer").value=this.adaptiveLuminancePass.texture,this.resolution=i,this.mode=r}get mode(){return Number(this.defines.get("TONE_MAPPING_MODE"))}set mode(t){if(this.mode===t)return;let r=qt.REVISION.replace(/\D+/g,"")>=168?"CineonToneMapping(texel)":"OptimizedCineonToneMapping(texel)";switch(this.defines.clear(),this.defines.set("TONE_MAPPING_MODE",t.toFixed(0)),t){case Pt.LINEAR:this.defines.set("toneMapping(texel)","LinearToneMapping(texel)");break;case Pt.REINHARD:this.defines.set("toneMapping(texel)","ReinhardToneMapping(texel)");break;case Pt.CINEON:case Pt.OPTIMIZED_CINEON:this.defines.set("toneMapping(texel)",r);break;case Pt.ACES_FILMIC:this.defines.set("toneMapping(texel)","ACESFilmicToneMapping(texel)");break;case Pt.AGX:this.defines.set("toneMapping(texel)","AgXToneMapping(texel)");break;case Pt.NEUTRAL:this.defines.set("toneMapping(texel)","NeutralToneMapping(texel)");break;default:this.defines.set("toneMapping(texel)","texel");break}this.adaptiveLuminancePass.enabled=t===Pt.REINHARD2_ADAPTIVE,this.setChanged()}getMode(){return this.mode}setMode(t){this.mode=t}get whitePoint(){return this.uniforms.get("whitePoint").value}set whitePoint(t){this.uniforms.get("whitePoint").value=t}get middleGrey(){return this.uniforms.get("middleGrey").value}set middleGrey(t){this.uniforms.get("middleGrey").value=t}get averageLuminance(){return this.uniforms.get("averageLuminance").value}set averageLuminance(t){this.uniforms.get("averageLuminance").value=t}get adaptiveLuminanceMaterial(){return this.adaptiveLuminancePass.fullscreenMaterial}getAdaptiveLuminanceMaterial(){return this.adaptiveLuminanceMaterial}get resolution(){return this.luminancePass.resolution.width}set resolution(t){let e=Math.max(0,Math.ceil(Math.log2(t))),r=Math.pow(2,e);this.luminancePass.resolution.setPreferredSize(r,r),this.adaptiveLuminanceMaterial.mipLevel1x1=e}getResolution(){return this.resolution}setResolution(t){this.resolution=t}get adaptive(){return this.mode===Pt.REINHARD2_ADAPTIVE}set adaptive(t){this.mode=t?Pt.REINHARD2_ADAPTIVE:Pt.REINHARD2}get adaptationRate(){return this.adaptiveLuminanceMaterial.adaptationRate}set adaptationRate(t){this.adaptiveLuminanceMaterial.adaptationRate=t}get distinction(){return console.warn(this.name,"distinction was removed."),1}set distinction(t){console.warn(this.name,"distinction was removed.")}update(t,e,r){this.adaptiveLuminancePass.enabled&&(this.luminancePass.render(t,e),this.adaptiveLuminancePass.render(t,null,null,r))}initialize(t,e,r){this.adaptiveLuminancePass.initialize(t,e,r)}};var Qh=`#include <common>
#include <packing>
#include <dithering_pars_fragment>
#define packFloatToRGBA(v) packDepthToRGBA(v)
#define unpackRGBAToFloat(v) unpackRGBAToDepth(v)
#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
#if DEPTH_PACKING == 3201
uniform lowp sampler2D depthBuffer;
#elif defined(GL_FRAGMENT_PRECISION_HIGH)
uniform highp sampler2D depthBuffer;
#else
uniform mediump sampler2D depthBuffer;
#endif
uniform vec2 resolution;uniform vec2 texelSize;uniform float cameraNear;uniform float cameraFar;uniform float aspect;uniform float time;varying vec2 vUv;vec4 sRGBToLinear(const in vec4 value){return vec4(mix(pow(value.rgb*0.9478672986+vec3(0.0521327014),vec3(2.4)),value.rgb*0.0773993808,vec3(lessThanEqual(value.rgb,vec3(0.04045)))),value.a);}float readDepth(const in vec2 uv){
#if DEPTH_PACKING == 3201
float depth=unpackRGBAToDepth(texture2D(depthBuffer,uv));
#else
float depth=texture2D(depthBuffer,uv).r;
#endif
#if defined(USE_LOGARITHMIC_DEPTH_BUFFER) || defined(LOG_DEPTH)
float d=pow(2.0,depth*log2(cameraFar+1.0))-1.0;float a=cameraFar/(cameraFar-cameraNear);float b=cameraFar*cameraNear/(cameraNear-cameraFar);depth=a+b/d;
#elif defined(USE_REVERSED_DEPTH_BUFFER)
depth=1.0-depth;
#endif
return depth;}float getViewZ(const in float depth){
#ifdef PERSPECTIVE_CAMERA
return perspectiveDepthToViewZ(depth,cameraNear,cameraFar);
#else
return orthographicDepthToViewZ(depth,cameraNear,cameraFar);
#endif
}vec3 RGBToHCV(const in vec3 RGB){vec4 P=mix(vec4(RGB.bg,-1.0,2.0/3.0),vec4(RGB.gb,0.0,-1.0/3.0),step(RGB.b,RGB.g));vec4 Q=mix(vec4(P.xyw,RGB.r),vec4(RGB.r,P.yzx),step(P.x,RGB.r));float C=Q.x-min(Q.w,Q.y);float H=abs((Q.w-Q.y)/(6.0*C+EPSILON)+Q.z);return vec3(H,C,Q.x);}vec3 RGBToHSL(const in vec3 RGB){vec3 HCV=RGBToHCV(RGB);float L=HCV.z-HCV.y*0.5;float S=HCV.y/(1.0-abs(L*2.0-1.0)+EPSILON);return vec3(HCV.x,S,L);}vec3 HueToRGB(const in float H){float R=abs(H*6.0-3.0)-1.0;float G=2.0-abs(H*6.0-2.0);float B=2.0-abs(H*6.0-4.0);return clamp(vec3(R,G,B),0.0,1.0);}vec3 HSLToRGB(const in vec3 HSL){vec3 RGB=HueToRGB(HSL.x);float C=(1.0-abs(2.0*HSL.z-1.0))*HSL.y;return(RGB-0.5)*C+HSL.z;}FRAGMENT_HEAD void main(){FRAGMENT_MAIN_UV vec4 color0=texture2D(inputBuffer,UV);vec4 color1=vec4(0.0);FRAGMENT_MAIN_IMAGE color0.a=clamp(color0.a,0.0,1.0);gl_FragColor=color0;
#ifdef ENCODE_OUTPUT
#include <colorspace_fragment>
#endif
#include <dithering_fragment>
}`,Xh="uniform vec2 resolution;uniform vec2 texelSize;uniform float cameraNear;uniform float cameraFar;uniform float aspect;uniform float time;varying vec2 vUv;VERTEX_HEAD void main(){vUv=position.xy*0.5+0.5;VERTEX_MAIN_SUPPORT gl_Position=vec4(position.xy,1.0,1.0);}",Zh=class extends ct.ShaderMaterial{constructor(t,e,r,i,n=!1){super({name:"EffectMaterial",defines:{THREE_REVISION:ct.REVISION.replace(/\D+/g,""),DEPTH_PACKING:"0",ENCODE_OUTPUT:"1"},uniforms:{inputBuffer:new ct.Uniform(null),depthBuffer:new ct.Uniform(null),resolution:new ct.Uniform(new ct.Vector2),texelSize:new ct.Uniform(new ct.Vector2),cameraNear:new ct.Uniform(.3),cameraFar:new ct.Uniform(1e3),aspect:new ct.Uniform(1),time:new ct.Uniform(0)},blending:ct.NoBlending,toneMapped:!1,depthWrite:!1,depthTest:!1,dithering:n}),t&&this.setShaderParts(t),e&&this.setDefines(e),r&&this.setUniforms(r),this.copyCameraSettings(i)}set inputBuffer(t){this.uniforms.inputBuffer.value=t}setInputBuffer(t){this.uniforms.inputBuffer.value=t}get depthBuffer(){return this.uniforms.depthBuffer.value}set depthBuffer(t){this.uniforms.depthBuffer.value=t}get depthPacking(){return Number(this.defines.DEPTH_PACKING)}set depthPacking(t){this.defines.DEPTH_PACKING=t.toFixed(0),this.needsUpdate=!0}setDepthBuffer(t,e=ct.BasicDepthPacking){this.depthBuffer=t,this.depthPacking=e}setShaderData(t){this.setShaderParts(t.shaderParts),this.setDefines(t.defines),this.setUniforms(t.uniforms),this.setExtensions(t.extensions)}setShaderParts(t){return this.fragmentShader=Qh.replace(Le.FRAGMENT_HEAD,t.get(Le.FRAGMENT_HEAD)||"").replace(Le.FRAGMENT_MAIN_UV,t.get(Le.FRAGMENT_MAIN_UV)||"").replace(Le.FRAGMENT_MAIN_IMAGE,t.get(Le.FRAGMENT_MAIN_IMAGE)||""),this.vertexShader=Xh.replace(Le.VERTEX_HEAD,t.get(Le.VERTEX_HEAD)||"").replace(Le.VERTEX_MAIN_SUPPORT,t.get(Le.VERTEX_MAIN_SUPPORT)||""),this.needsUpdate=!0,this}setDefines(t){for(let e of t.entries())this.defines[e[0]]=e[1];return this.needsUpdate=!0,this}setUniforms(t){for(let e of t.entries())this.uniforms[e[0]]=e[1];return this}setExtensions(t){this.extensions={};for(let e of t)this.extensions[e]=!0;return this}get encodeOutput(){return this.defines.ENCODE_OUTPUT!==void 0}set encodeOutput(t){this.encodeOutput!==t&&(t?this.defines.ENCODE_OUTPUT="1":delete this.defines.ENCODE_OUTPUT,this.needsUpdate=!0)}isOutputEncodingEnabled(t){return this.encodeOutput}setOutputEncodingEnabled(t){this.encodeOutput=t}get time(){return this.uniforms.time.value}set time(t){this.uniforms.time.value=t}setDeltaTime(t){this.uniforms.time.value+=t}adoptCameraSettings(t){this.copyCameraSettings(t)}copyCameraSettings(t){t&&(this.uniforms.cameraNear.value=t.near,this.uniforms.cameraFar.value=t.far,t instanceof ct.PerspectiveCamera?this.defines.PERSPECTIVE_CAMERA="1":delete this.defines.PERSPECTIVE_CAMERA,this.needsUpdate=!0)}setSize(t,e){let r=this.uniforms;r.resolution.value.set(t,e),r.texelSize.value.set(1/t,1/e),r.aspect.value=t/e}static get Section(){return Le}};var ap=Number(an.REVISION.replace(/\D+/g,"")),Qr=255/256,sp=new Float32Array([Qr/256**3,Qr/256**2,Qr/256,Qr]),op=new Float32Array([Qr,Qr/256,Qr/256**2,1/256**3]);function jo(t,e,r){for(let i of e){let n="$1"+t+i.charAt(0).toUpperCase()+i.slice(1),a=new RegExp("([^\\.])(\\b"+i+"\\b)","g");for(let s of r.entries())s[1]!==null&&r.set(s[0],s[1].replace(a,n))}}function Kh(t,e,r){let i=e.getFragmentShader(),n=e.getVertexShader(),a=i!==void 0&&/mainImage/.test(i),s=i!==void 0&&/mainUv/.test(i);if(r.attributes|=e.getAttributes(),i===void 0)throw new Error(`Missing fragment shader (${e.name})`);if(s&&(r.attributes&Nt.CONVOLUTION)!==0)throw new Error(`Effects that transform UVs are incompatible with convolution effects (${e.name})`);if(!a&&!s)throw new Error(`Could not find mainImage or mainUv function (${e.name})`);{let c=/\w+\s+(\w+)\([\w\s,]*\)\s*{/g,u=r.shaderParts,m=u.get(Le.FRAGMENT_HEAD)||"",d=u.get(Le.FRAGMENT_MAIN_UV)||"",p=u.get(Le.FRAGMENT_MAIN_IMAGE)||"",R=u.get(Le.VERTEX_HEAD)||"",L=u.get(Le.VERTEX_MAIN_SUPPORT)||"",Q=new Set,w=new Set;if(s&&(d+=`	${t}MainUv(UV);
`,r.uvTransformation=!0),n!==null&&/mainSupport/.test(n)){let E=/mainSupport *\([\w\s]*?uv\s*?\)/.test(n);L+=`	${t}MainSupport(`,L+=E?`vUv);
`:`);
`;for(let b of n.matchAll(/(?:varying\s+\w+\s+([\S\s]*?);)/g))for(let Y of b[1].split(/\s*,\s*/))r.varyings.add(Y),Q.add(Y),w.add(Y);for(let b of n.matchAll(c))w.add(b[1])}for(let E of i.matchAll(c))w.add(E[1]);for(let E of e.defines.keys())w.add(E.replace(/\([\w\s,]*\)/g,""));for(let E of e.uniforms.keys())w.add(E);w.delete("while"),w.delete("for"),w.delete("if"),e.uniforms.forEach((E,b)=>r.uniforms.set(t+b.charAt(0).toUpperCase()+b.slice(1),E)),e.defines.forEach((E,b)=>r.defines.set(t+b.charAt(0).toUpperCase()+b.slice(1),E));let N=new Map([["fragment",i],["vertex",n]]);jo(t,w,r.defines),jo(t,w,N),i=N.get("fragment"),n=N.get("vertex");let P=e.blendMode;if(r.blendModes.set(P.blendFunction,P),a){e.inputColorSpace!==null&&e.inputColorSpace!==r.colorSpace&&(p+=e.inputColorSpace===yr.SRGBColorSpace?`color0 = sRGBTransferOETF(color0);
	`:`color0 = sRGBToLinear(color0);
	`),e.outputColorSpace!==yr.NoColorSpace?r.colorSpace=e.outputColorSpace:e.inputColorSpace!==null&&(r.colorSpace=e.inputColorSpace);let E=/MainImage *\([\w\s,]*?depth[\w\s,]*?\)/;p+=`${t}MainImage(color0, UV, `,(r.attributes&Nt.DEPTH)!==0&&E.test(i)&&(p+="depth, ",r.readDepth=!0),p+=`color1);
	`;let b=t+"BlendOpacity";r.uniforms.set(b,P.opacity),p+=`color0 = blend${P.blendFunction}(color0, color1, ${b});

	`,m+=`uniform float ${b};

`}if(m+=i+`
`,n!==null&&(R+=n+`
`),u.set(Le.FRAGMENT_HEAD,m),u.set(Le.FRAGMENT_MAIN_UV,d),u.set(Le.FRAGMENT_MAIN_IMAGE,p),u.set(Le.VERTEX_HEAD,R),u.set(Le.VERTEX_MAIN_SUPPORT,L),e.extensions!==null)for(let E of e.extensions)r.extensions.add(E)}}var ui=class extends Ft{constructor(t,...e){super("EffectPass"),this.fullscreenMaterial=new Zh(null,null,null,t),this.listener=r=>this.handleEvent(r),this.effects=[],this.setEffects(e),this.skipRendering=!1,this.minTime=1,this.maxTime=Number.POSITIVE_INFINITY,this.timeScale=1}set mainScene(t){for(let e of this.effects)e.mainScene=t}set mainCamera(t){this.fullscreenMaterial.copyCameraSettings(t);for(let e of this.effects)e.mainCamera=t}get encodeOutput(){return this.fullscreenMaterial.encodeOutput}set encodeOutput(t){this.fullscreenMaterial.encodeOutput=t}get dithering(){return this.fullscreenMaterial.dithering}set dithering(t){let e=this.fullscreenMaterial;e.dithering=t,e.needsUpdate=!0}setEffects(t){for(let e of this.effects)e.removeEventListener("change",this.listener);this.effects=t.sort((e,r)=>r.attributes-e.attributes);for(let e of this.effects)e.addEventListener("change",this.listener)}updateMaterial(){let t=new Wu,e=0;for(let s of this.effects)if(s.blendMode.blendFunction===Se.DST)t.attributes|=s.getAttributes()&Nt.DEPTH;else{if((t.attributes&s.getAttributes()&Nt.CONVOLUTION)!==0)throw new Error(`Convolution effects cannot be merged (${s.name})`);Kh("e"+e++,s,t)}let r=t.shaderParts.get(Le.FRAGMENT_HEAD),i=t.shaderParts.get(Le.FRAGMENT_MAIN_IMAGE),n=t.shaderParts.get(Le.FRAGMENT_MAIN_UV),a=/\bblend\b/g;for(let s of t.blendModes.values())r+=s.getShaderCode().replace(a,`blend${s.blendFunction}`)+`
`;(t.attributes&Nt.DEPTH)!==0?(t.readDepth&&(i=`float depth = readDepth(UV);

	`+i),this.needsDepthTexture=this.getDepthTexture()===null):this.needsDepthTexture=!1,t.colorSpace===yr.SRGBColorSpace&&(i+=`color0 = sRGBToLinear(color0);
	`),t.uvTransformation?(n=`vec2 transformedUv = vUv;
`+n,t.defines.set("UV","transformedUv")):t.defines.set("UV","vUv"),t.shaderParts.set(Le.FRAGMENT_HEAD,r),t.shaderParts.set(Le.FRAGMENT_MAIN_IMAGE,i),t.shaderParts.set(Le.FRAGMENT_MAIN_UV,n);for(let[s,c]of t.shaderParts)c!==null&&t.shaderParts.set(s,c.trim().replace(/^#/,`
#`));this.skipRendering=e===0,this.needsSwap=!this.skipRendering,this.fullscreenMaterial.setShaderData(t)}recompile(){this.updateMaterial()}getDepthTexture(){return this.fullscreenMaterial.depthBuffer}setDepthTexture(t,e=yr.BasicDepthPacking){this.fullscreenMaterial.depthBuffer=t,this.fullscreenMaterial.depthPacking=e;for(let r of this.effects)r.setDepthTexture(t,e)}render(t,e,r,i,n){for(let a of this.effects)a.update(t,e,i);if(!this.skipRendering||this.renderToScreen){let a=this.fullscreenMaterial;a.inputBuffer=e.texture,a.time+=i*this.timeScale,t.setRenderTarget(this.renderToScreen?null:r),t.render(this.scene,this.camera)}}setSize(t,e){this.fullscreenMaterial.setSize(t,e);for(let r of this.effects)r.setSize(t,e)}initialize(t,e,r){this.renderer=t;for(let i of this.effects)i.initialize(t,e,r);this.updateMaterial(),r!==void 0&&r!==yr.UnsignedByteType&&(this.fullscreenMaterial.defines.FRAMEBUFFER_PRECISION_HIGH="1")}dispose(){super.dispose();for(let t of this.effects)t.removeEventListener("change",this.listener),t.dispose()}handleEvent(t){t.type==="change"&&this.recompile()}};var cp=[new Float32Array(3),new Float32Array(3)],lp=[new Float32Array(3),new Float32Array(3),new Float32Array(3),new Float32Array(3)],up=[[new Float32Array([0,0,0]),new Float32Array([1,0,0]),new Float32Array([1,1,0]),new Float32Array([1,1,1])],[new Float32Array([0,0,0]),new Float32Array([1,0,0]),new Float32Array([1,0,1]),new Float32Array([1,1,1])],[new Float32Array([0,0,0]),new Float32Array([0,0,1]),new Float32Array([1,0,1]),new Float32Array([1,1,1])],[new Float32Array([0,0,0]),new Float32Array([0,1,0]),new Float32Array([1,1,0]),new Float32Array([1,1,1])],[new Float32Array([0,0,0]),new Float32Array([0,1,0]),new Float32Array([0,1,1]),new Float32Array([1,1,1])],[new Float32Array([0,0,0]),new Float32Array([0,0,1]),new Float32Array([0,1,1]),new Float32Array([1,1,1])]];var hp=[new Float32Array(2),new Float32Array(2)];var dp=new Float32Array([0,-.25,.25,-.125,.125,-.375,.375]),fp=[new Float32Array([0,0]),new Float32Array([.25,-.25]),new Float32Array([-.25,.25]),new Float32Array([.125,-.125]),new Float32Array([-.125,.125])],mp=[new Uint8Array([0,0]),new Uint8Array([3,0]),new Uint8Array([0,3]),new Uint8Array([3,3]),new Uint8Array([1,0]),new Uint8Array([4,0]),new Uint8Array([1,3]),new Uint8Array([4,3]),new Uint8Array([0,1]),new Uint8Array([3,1]),new Uint8Array([0,4]),new Uint8Array([3,4]),new Uint8Array([1,1]),new Uint8Array([4,1]),new Uint8Array([1,4]),new Uint8Array([4,4])],pp=[new Uint8Array([0,0]),new Uint8Array([1,0]),new Uint8Array([0,2]),new Uint8Array([1,2]),new Uint8Array([2,0]),new Uint8Array([3,0]),new Uint8Array([2,2]),new Uint8Array([3,2]),new Uint8Array([0,1]),new Uint8Array([1,1]),new Uint8Array([0,3]),new Uint8Array([1,3]),new Uint8Array([2,1]),new Uint8Array([3,1]),new Uint8Array([2,3]),new Uint8Array([3,3])];var gp=new Map([[It(0,0,0,0),new Float32Array([0,0,0,0])],[It(0,0,0,1),new Float32Array([0,0,0,1])],[It(0,0,1,0),new Float32Array([0,0,1,0])],[It(0,0,1,1),new Float32Array([0,0,1,1])],[It(0,1,0,0),new Float32Array([0,1,0,0])],[It(0,1,0,1),new Float32Array([0,1,0,1])],[It(0,1,1,0),new Float32Array([0,1,1,0])],[It(0,1,1,1),new Float32Array([0,1,1,1])],[It(1,0,0,0),new Float32Array([1,0,0,0])],[It(1,0,0,1),new Float32Array([1,0,0,1])],[It(1,0,1,0),new Float32Array([1,0,1,0])],[It(1,0,1,1),new Float32Array([1,0,1,1])],[It(1,1,0,0),new Float32Array([1,1,0,0])],[It(1,1,0,1),new Float32Array([1,1,0,1])],[It(1,1,1,0),new Float32Array([1,1,1,0])],[It(1,1,1,1),new Float32Array([1,1,1,1])]]);function is(t,e,r){return t+(e-t)*r}function It(t,e,r,i){let n=is(t,e,.75),a=is(r,i,1-.25);return is(n,a,1-.125)}var A=z(H(),1);var te=z(H(),1);var qh=!0,gs="Invariant failed";function kr(t,e){if(!t){if(qh)throw new Error(gs);var r=typeof e=="function"?e():e,i=r?"".concat(gs,": ").concat(r):gs;throw new Error(i)}}var ht=z(H(),1);var Ac=128,Tc=128,Sc=64,Jh="9627216cc50057994c98a2118f3c4a23765d43b9",$h=`https://media.githubusercontent.com/media/takram-design-engineering/three-geospatial/${Jh}/packages/core/assets/stbn.bin`;var sn=class extends ht.Loader{load(e,r,i,n){let a=new ht.Data3DTexture,s=new ht.FileLoader(this.manager);return s.setPath(this.path),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.setResponseType("arraybuffer"),s.load(e,c=>{kr(c instanceof ArrayBuffer),a.image.data=new Uint8Array(c),a.image.width=Ac,a.image.height=Tc,a.image.depth=Sc,a.type=ht.UnsignedByteType,a.format=ht.RedFormat,a.minFilter=ht.NearestFilter,a.magFilter=ht.NearestFilter,a.wrapS=ht.RepeatWrapping,a.wrapT=ht.RepeatWrapping,a.wrapR=ht.RepeatWrapping,a.needsUpdate=!0,r?.(a)},i,n),a}};var tt=z(H(),1);var ed=new tt.Vector3;function xc(t,e,r=new tt.Vector3,i){let{x:n,y:a,z:s}=t,c=e.x,u=e.y,m=e.z,d=n*n*c,p=a*a*u,R=s*s*m,L=d+p+R,Q=Math.sqrt(1/L);if(!Number.isFinite(Q))return;let w=ed.copy(t).multiplyScalar(Q);if(L<(i?.centerTolerance??.1))return r.copy(w);let N=w.multiply(e).multiplyScalar(2),P=(1-Q)*t.length()/(N.length()/2),E=0,b,Y,ee,ae;do{P-=E,b=1/(1+P*c),Y=1/(1+P*u),ee=1/(1+P*m);let fe=b*b,ne=Y*Y,ve=ee*ee,Ye=fe*b,ye=ne*Y,Be=ve*ee;ae=d*fe+p*ne+R*ve-1,E=ae/((d*Ye*c+p*ye*u+R*Be*m)*-2)}while(Math.abs(ae)>1e-12);return r.set(n*b,a*Y,s*ee)}var hi=new tt.Vector3,vs=new tt.Vector3,As=new tt.Vector3,Ts=class{constructor(e,r,i){this.radii=new tt.Vector3(e,r,i)}get minimumRadius(){return Math.min(this.radii.x,this.radii.y,this.radii.z)}get maximumRadius(){return Math.max(this.radii.x,this.radii.y,this.radii.z)}get flattening(){return 1-this.minimumRadius/this.maximumRadius}get eccentricity(){return Math.sqrt(this.eccentricitySquared)}get eccentricitySquared(){let e=this.maximumRadius**2,r=this.minimumRadius**2;return(e-r)/e}reciprocalRadii(e=new tt.Vector3){let{x:r,y:i,z:n}=this.radii;return e.set(1/r,1/i,1/n)}reciprocalRadiiSquared(e=new tt.Vector3){let{x:r,y:i,z:n}=this.radii;return e.set(1/r**2,1/i**2,1/n**2)}projectOnSurface(e,r=new tt.Vector3,i){return xc(e,this.reciprocalRadiiSquared(),r,i)}getSurfaceNormal(e,r=new tt.Vector3){return r.multiplyVectors(this.reciprocalRadiiSquared(hi),e).normalize()}getEastNorthUpVectors(e,r=new tt.Vector3,i=new tt.Vector3,n=new tt.Vector3){this.getSurfaceNormal(e,n),r.set(-e.y,e.x,0).normalize(),i.crossVectors(n,r).normalize()}getEastNorthUpFrame(e,r=new tt.Matrix4){let i=hi,n=vs,a=As;return this.getEastNorthUpVectors(e,i,n,a),r.makeBasis(i,n,a).setPosition(e)}getNorthUpEastFrame(e,r=new tt.Matrix4){let i=hi,n=vs,a=As;return this.getEastNorthUpVectors(e,i,n,a),r.makeBasis(n,a,i).setPosition(e)}getIntersection(e,r=new tt.Vector3){let i=this.reciprocalRadii(hi),n=vs.copy(i).multiply(e.origin),a=As.copy(i).multiply(e.direction),s=n.lengthSq(),c=a.lengthSq(),u=n.dot(a),m=u**2-c*(s-1);if(s===1)return r.copy(e.origin);if(s>1){if(u>=0||m<0)return;let d=Math.sqrt(m),p=(-u-d)/c,R=(-u+d)/c;return e.at(Math.min(p,R),r)}if(s<1){let d=u**2-c*(s-1),p=Math.sqrt(d),R=(-u+p)/c;return e.at(R,r)}if(u<0)return e.at(-u/c,r)}getOsculatingSphereCenter(e,r,i=new tt.Vector3){kr(this.radii.x===this.radii.y);let n=this.radii.x**2,a=this.radii.z**2,s=hi.set(e.x/n,e.y/n,e.z/a).normalize();return i.copy(s.multiplyScalar(-r).add(e))}getNormalAtHorizon(e,r,i=new tt.Vector3){kr(this.radii.x===this.radii.y);let n=this.radii.x**2,a=this.radii.z**2,s=e,c=r,u=(s.x*c.x+s.y*c.y)/n+s.z*c.z/a;u/=(s.x**2+s.y**2)/n+s.z**2/a;let m=hi.copy(c).multiplyScalar(-u).add(e);return i.set(m.x/n,m.y/n,m.z/a).normalize()}};Ts.WGS84=new Ts(6378137,6378137,6356752314245179e-9);var sr=Ts;var oa=new tt.Vector3,Ec=new tt.Vector3,on=class Ss{constructor(e=0,r=0,i=0){this.longitude=e,this.latitude=r,this.height=i}set(e,r,i){return this.longitude=e,this.latitude=r,i!=null&&(this.height=i),this}clone(){return new Ss(this.longitude,this.latitude,this.height)}copy(e){return this.longitude=e.longitude,this.latitude=e.latitude,this.height=e.height,this}equals(e){return e.longitude===this.longitude&&e.latitude===this.latitude&&e.height===this.height}setLongitude(e){return this.longitude=e,this}setLatitude(e){return this.latitude=e,this}setHeight(e){return this.height=e,this}normalize(){return this.longitude<Ss.MIN_LONGITUDE&&(this.longitude+=Math.PI*2),this}setFromECEF(e,r){let i=(r?.ellipsoid??sr.WGS84).reciprocalRadiiSquared(oa),n=xc(e,i,Ec,r);if(n==null)throw new Error(`Could not project position to ellipsoid surface: ${e.toArray()}`);let a=oa.multiplyVectors(n,i).normalize();this.longitude=Math.atan2(a.y,a.x),this.latitude=Math.asin(a.z);let s=oa.subVectors(e,n);return this.height=Math.sign(s.dot(e))*s.length(),this}toECEF(e=new tt.Vector3,r){let i=r?.ellipsoid??sr.WGS84,n=oa.multiplyVectors(i.radii,i.radii),a=Math.cos(this.latitude),s=Ec.set(a*Math.cos(this.longitude),a*Math.sin(this.longitude),Math.sin(this.latitude)).normalize();return e.multiplyVectors(n,s),e.divideScalar(Math.sqrt(s.dot(e))).add(s.multiplyScalar(this.height))}fromArray(e,r=0){return this.longitude=e[r],this.latitude=e[r+1],this.height=e[r+2],this}toArray(e=[],r=0){return e[r]=this.longitude,e[r+1]=this.latitude,e[r+2]=this.height,e}*[Symbol.iterator](){yield this.longitude,yield this.latitude,yield this.height}};on.MIN_LONGITUDE=-Math.PI,on.MAX_LONGITUDE=Math.PI,on.MIN_LATITUDE=-Math.PI/2,on.MAX_LATITUDE=Math.PI/2;var Jt=on;var Te=z(H(),1);var $t=Uint8Array,di=Uint16Array,td=Int32Array,wc=new $t([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),yc=new $t([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),rd=new $t([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Cc=function(t,e){for(var r=new di(31),i=0;i<31;++i)r[i]=e+=1<<t[i-1];for(var n=new td(r[30]),i=1;i<30;++i)for(var a=r[i];a<r[i+1];++a)n[a]=a-r[i]<<5|i;return{b:r,r:n}},Dc=Cc(wc,2),Rc=Dc.b,id=Dc.r;Rc[28]=258,id[258]=28;var _c=Cc(yc,0),nd=_c.b,Kp=_c.r,ws=new di(32768);for(Fe=0;Fe<32768;++Fe)Cr=(Fe&43690)>>1|(Fe&21845)<<1,Cr=(Cr&52428)>>2|(Cr&13107)<<2,Cr=(Cr&61680)>>4|(Cr&3855)<<4,ws[Fe]=((Cr&65280)>>8|(Cr&255)<<8)>>1;var Cr,Fe,cn=(function(t,e,r){for(var i=t.length,n=0,a=new di(e);n<i;++n)t[n]&&++a[t[n]-1];var s=new di(e);for(n=1;n<e;++n)s[n]=s[n-1]+a[n-1]<<1;var c;if(r){c=new di(1<<e);var u=15-e;for(n=0;n<i;++n)if(t[n])for(var m=n<<4|t[n],d=e-t[n],p=s[t[n]-1]++<<d,R=p|(1<<d)-1;p<=R;++p)c[ws[p]>>u]=m}else for(c=new di(i),n=0;n<i;++n)t[n]&&(c[n]=ws[s[t[n]-1]++]>>15-t[n]);return c}),ln=new $t(288);for(Fe=0;Fe<144;++Fe)ln[Fe]=8;var Fe;for(Fe=144;Fe<256;++Fe)ln[Fe]=9;var Fe;for(Fe=256;Fe<280;++Fe)ln[Fe]=7;var Fe;for(Fe=280;Fe<288;++Fe)ln[Fe]=8;var Fe,Ic=new $t(32);for(Fe=0;Fe<32;++Fe)Ic[Fe]=5;var Fe;var ad=cn(ln,9,1);var sd=cn(Ic,5,1),Es=function(t){for(var e=t[0],r=1;r<t.length;++r)t[r]>e&&(e=t[r]);return e},or=function(t,e,r){var i=e/8|0;return(t[i]|t[i+1]<<8)>>(e&7)&r},xs=function(t,e){var r=e/8|0;return(t[r]|t[r+1]<<8|t[r+2]<<16)>>(e&7)},od=function(t){return(t+7)/8|0},cd=function(t,e,r){return(e==null||e<0)&&(e=0),(r==null||r>t.length)&&(r=t.length),new $t(t.subarray(e,r))};var ld=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],cr=function(t,e,r){var i=new Error(e||ld[t]);if(i.code=t,Error.captureStackTrace&&Error.captureStackTrace(i,cr),!r)throw i;return i},ud=function(t,e,r,i){var n=t.length,a=i?i.length:0;if(!n||e.f&&!e.l)return r||new $t(0);var s=!r,c=s||e.i!=2,u=e.i;s&&(r=new $t(n*3));var m=function(I){var C=r.length;if(I>C){var W=new $t(Math.max(C*2,I));W.set(r),r=W}},d=e.f||0,p=e.p||0,R=e.b||0,L=e.l,Q=e.d,w=e.m,N=e.n,P=n*8;do{if(!L){d=or(t,p,1);var E=or(t,p+1,3);if(p+=3,E)if(E==1)L=ad,Q=sd,w=9,N=5;else if(E==2){var ae=or(t,p,31)+257,fe=or(t,p+10,15)+4,ne=ae+or(t,p+5,31)+1;p+=14;for(var ve=new $t(ne),Ye=new $t(19),ye=0;ye<fe;++ye)Ye[rd[ye]]=or(t,p+ye*3,7);p+=fe*3;for(var Be=Es(Ye),_t=(1<<Be)-1,be=cn(Ye,Be,1),ye=0;ye<ne;){var lt=be[or(t,p,_t)];p+=lt&15;var b=lt>>4;if(b<16)ve[ye++]=b;else{var se=0,ke=0;for(b==16?(ke=3+or(t,p,3),p+=2,se=ve[ye-1]):b==17?(ke=3+or(t,p,7),p+=3):b==18&&(ke=11+or(t,p,127),p+=7);ke--;)ve[ye++]=se}}var Qe=ve.subarray(0,ae),me=ve.subarray(ae);w=Es(Qe),N=Es(me),L=cn(Qe,w,1),Q=cn(me,N,1)}else cr(1);else{var b=od(p)+4,Y=t[b-4]|t[b-3]<<8,ee=b+Y;if(ee>n){u&&cr(0);break}c&&m(R+Y),r.set(t.subarray(b,ee),R),e.b=R+=Y,e.p=p=ee*8,e.f=d;continue}if(p>P){u&&cr(0);break}}c&&m(R+131072);for(var ge=(1<<w)-1,dt=(1<<N)-1,Ke=p;;Ke=p){var se=L[xs(t,p)&ge],rt=se>>4;if(p+=se&15,p>P){u&&cr(0);break}if(se||cr(2),rt<256)r[R++]=rt;else if(rt==256){Ke=p,L=null;break}else{var vt=rt-254;if(rt>264){var ye=rt-257,St=wc[ye];vt=or(t,p,(1<<St)-1)+Rc[ye],p+=St}var we=Q[xs(t,p)&dt],ft=we>>4;we||cr(3),p+=we&15;var me=nd[ft];if(ft>3){var St=yc[ft];me+=xs(t,p)&(1<<St)-1,p+=St}if(p>P){u&&cr(0);break}c&&m(R+131072);var Et=R+vt;if(R<me){var g=a-me,it=Math.min(me,Et);for(g+R<0&&cr(3);R<it;++R)r[R]=i[g+R]}for(;R<Et;++R)r[R]=r[R-me]}}e.l=L,e.p=Ke,e.b=R,e.f=d,L&&(d=1,e.m=w,e.d=Q,e.n=N)}while(!d);return R!=r.length&&s?cd(r,0,R):r.subarray(0,R)};var hd=new $t(0);var dd=function(t,e){return((t[0]&15)!=8||t[0]>>4>7||(t[0]<<8|t[1])%31)&&cr(6,"invalid zlib data"),(t[1]>>5&1)==+!e&&cr(6,"invalid zlib data: "+(t[1]&32?"need":"unexpected")+" dictionary"),(t[1]>>3&4)+2};function un(t,e){return ud(t.subarray(dd(t,e&&e.dictionary),-4),{i:2},e&&e.out,e&&e.dictionary)}var fd=typeof TextDecoder<"u"&&new TextDecoder,md=0;try{fd.decode(hd,{stream:!0}),md=1}catch{}var hn=class extends Te.DataTextureLoader{constructor(e){super(e),this.type=Te.HalfFloatType,this.outputFormat=Te.RGBAFormat}parse(e){let ve=Math.pow(2.7182818,2.2);function Ye(o,l){let h=0;for(let x=0;x<65536;++x)(x==0||o[x>>3]&1<<(x&7))&&(l[h++]=x);let T=h-1;for(;h<65536;)l[h++]=0;return T}function ye(o){for(let l=0;l<16384;l++)o[l]={},o[l].len=0,o[l].lit=0,o[l].p=null}let Be={l:0,c:0,lc:0};function _t(o,l,h,T,x){for(;h<o;)l=l<<8|Hr(T,x),h+=8;h-=o,Be.l=l>>h&(1<<o)-1,Be.c=l,Be.lc=h}let be=new Array(59);function lt(o){for(let h=0;h<=58;++h)be[h]=0;for(let h=0;h<65537;++h)be[o[h]]+=1;let l=0;for(let h=58;h>0;--h){let T=l+be[h]>>1;be[h]=l,l=T}for(let h=0;h<65537;++h){let T=o[h];T>0&&(o[h]=T|be[T]++<<6)}}function se(o,l,h,T,x,y){let v=l,B=0,_=0;for(;T<=x;T++){if(v.value-l.value>h)return!1;_t(6,B,_,o,v);let D=Be.l;if(B=Be.c,_=Be.lc,y[T]=D,D==63){if(v.value-l.value>h)throw new Error("Something wrong with hufUnpackEncTable");_t(8,B,_,o,v);let M=Be.l+6;if(B=Be.c,_=Be.lc,T+M>x+1)throw new Error("Something wrong with hufUnpackEncTable");for(;M--;)y[T++]=0;T--}else if(D>=59){let M=D-59+2;if(T+M>x+1)throw new Error("Something wrong with hufUnpackEncTable");for(;M--;)y[T++]=0;T--}}lt(y)}function ke(o){return o&63}function Qe(o){return o>>6}function me(o,l,h,T){for(;l<=h;l++){let x=Qe(o[l]),y=ke(o[l]);if(x>>y)throw new Error("Invalid table entry");if(y>14){let v=T[x>>y-14];if(v.len)throw new Error("Invalid table entry");if(v.lit++,v.p){let B=v.p;v.p=new Array(v.lit);for(let _=0;_<v.lit-1;++_)v.p[_]=B[_]}else v.p=new Array(1);v.p[v.lit-1]=l}else if(y){let v=0;for(let B=1<<14-y;B>0;B--){let _=T[(x<<14-y)+v];if(_.len||_.p)throw new Error("Invalid table entry");_.len=y,_.lit=l,v++}}}return!0}let ge={c:0,lc:0};function dt(o,l,h,T){o=o<<8|Hr(h,T),l+=8,ge.c=o,ge.lc=l}let Ke={c:0,lc:0};function rt(o,l,h,T,x,y,v,B,_){if(o==l){T<8&&(dt(h,T,x,y),h=ge.c,T=ge.lc),T-=8;let D=h>>T;if(D=new Uint8Array([D])[0],B.value+D>_)return!1;let M=v[B.value-1];for(;D-- >0;)v[B.value++]=M}else if(B.value<_)v[B.value++]=o;else return!1;Ke.c=h,Ke.lc=T}function vt(o){return o&65535}function St(o){let l=vt(o);return l>32767?l-65536:l}let we={a:0,b:0};function ft(o,l){let h=St(o),x=St(l),y=h+(x&1)+(x>>1),v=y,B=y-x;we.a=v,we.b=B}function Et(o,l){let h=vt(o),T=vt(l),x=h-(T>>1)&65535,y=T+x-32768&65535;we.a=y,we.b=x}function g(o,l,h,T,x,y,v){let B=v<16384,_=h>x?x:h,D=1,M,X;for(;D<=_;)D<<=1;for(D>>=1,M=D,D>>=1;D>=1;){X=0;let S=X+y*(x-M),V=y*D,j=y*M,F=T*D,q=T*M,K,Re,We,ot;for(;X<=S;X+=j){let Xe=X,Ae=X+T*(h-M);for(;Xe<=Ae;Xe+=q){let at=Xe+F,xt=Xe+V,et=xt+F;B?(ft(o[Xe+l],o[xt+l]),K=we.a,We=we.b,ft(o[at+l],o[et+l]),Re=we.a,ot=we.b,ft(K,Re),o[Xe+l]=we.a,o[at+l]=we.b,ft(We,ot),o[xt+l]=we.a,o[et+l]=we.b):(Et(o[Xe+l],o[xt+l]),K=we.a,We=we.b,Et(o[at+l],o[et+l]),Re=we.a,ot=we.b,Et(K,Re),o[Xe+l]=we.a,o[at+l]=we.b,Et(We,ot),o[xt+l]=we.a,o[et+l]=we.b)}if(h&D){let at=Xe+V;B?ft(o[Xe+l],o[at+l]):Et(o[Xe+l],o[at+l]),K=we.a,o[at+l]=we.b,o[Xe+l]=K}}if(x&D){let Xe=X,Ae=X+T*(h-M);for(;Xe<=Ae;Xe+=q){let at=Xe+F;B?ft(o[Xe+l],o[at+l]):Et(o[Xe+l],o[at+l]),K=we.a,o[at+l]=we.b,o[Xe+l]=K}}M=D,D>>=1}return X}function it(o,l,h,T,x,y,v,B,_){let D=0,M=0,X=v,S=Math.trunc(T.value+(x+7)/8);for(;T.value<S;)for(dt(D,M,h,T),D=ge.c,M=ge.lc;M>=14;){let j=D>>M-14&16383,F=l[j];if(F.len)M-=F.len,rt(F.lit,y,D,M,h,T,B,_,X),D=Ke.c,M=Ke.lc;else{if(!F.p)throw new Error("hufDecode issues");let q;for(q=0;q<F.lit;q++){let K=ke(o[F.p[q]]);for(;M<K&&T.value<S;)dt(D,M,h,T),D=ge.c,M=ge.lc;if(M>=K&&Qe(o[F.p[q]])==(D>>M-K&(1<<K)-1)){M-=K,rt(F.p[q],y,D,M,h,T,B,_,X),D=Ke.c,M=Ke.lc;break}}if(q==F.lit)throw new Error("hufDecode issues")}}let V=8-x&7;for(D>>=V,M-=V;M>0;){let j=l[D<<14-M&16383];if(j.len)M-=j.len,rt(j.lit,y,D,M,h,T,B,_,X),D=Ke.c,M=Ke.lc;else throw new Error("hufDecode issues")}return!0}function I(o,l,h,T,x,y){let v={value:0},B=h.value,_=At(l,h),D=At(l,h);h.value+=4;let M=At(l,h);if(h.value+=4,_<0||_>=65537||D<0||D>=65537)throw new Error("Something wrong with HUF_ENCSIZE");let X=new Array(65537),S=new Array(16384);ye(S);let V=T-(h.value-B);if(se(o,h,V,_,D,X),M>8*(T-(h.value-B)))throw new Error("Something wrong with hufUncompress");me(X,_,D,S),it(X,S,o,h,M,D,y,x,v)}function C(o,l,h){for(let T=0;T<h;++T)l[T]=o[l[T]]}function W(o){for(let l=1;l<o.length;l++){let h=o[l-1]+o[l]-128;o[l]=h}}function Z(o,l){let h=0,T=Math.floor((o.length+1)/2),x=0,y=o.length-1;for(;!(x>y||(l[x++]=o[h++],x>y));)l[x++]=o[T++]}function re(o){let l=o.byteLength,h=new Array,T=0,x=new DataView(o);for(;l>0;){let y=x.getInt8(T++);if(y<0){let v=-y;l-=v+1;for(let B=0;B<v;B++)h.push(x.getUint8(T++))}else{let v=y;l-=2;let B=x.getUint8(T++);for(let _=0;_<v+1;_++)h.push(B)}}return h}function ue(o,l,h,T,x,y){let v=new DataView(y.buffer),B=h[o.idx[0]].width,_=h[o.idx[0]].height,D=3,M=Math.floor(B/8),X=Math.ceil(B/8),S=Math.ceil(_/8),V=B-(X-1)*8,j=_-(S-1)*8,F={value:0},q=new Array(D),K=new Array(D),Re=new Array(D),We=new Array(D),ot=new Array(D);for(let Ae=0;Ae<D;++Ae)ot[Ae]=l[o.idx[Ae]],q[Ae]=Ae<1?0:q[Ae-1]+X*S,K[Ae]=new Float32Array(64),Re[Ae]=new Uint16Array(64),We[Ae]=new Uint16Array(X*64);for(let Ae=0;Ae<S;++Ae){let at=8;Ae==S-1&&(at=j);let xt=8;for(let Ne=0;Ne<X;++Ne){Ne==X-1&&(xt=V);for(let qe=0;qe<D;++qe)Re[qe].fill(0),Re[qe][0]=x[q[qe]++],oe(F,T,Re[qe]),Ue(Re[qe],K[qe]),je(K[qe]);D==3&&Mt(K);for(let qe=0;qe<D;++qe)Ce(K[qe],We[qe],Ne*64)}let et=0;for(let Ne=0;Ne<D;++Ne){let qe=h[o.idx[Ne]].type;for(let xr=8*Ae;xr<8*Ae+at;++xr){et=ot[Ne][xr];for(let Qi=0;Qi<M;++Qi){let dr=Qi*64+(xr&7)*8;v.setUint16(et+0*qe,We[Ne][dr+0],!0),v.setUint16(et+2*qe,We[Ne][dr+1],!0),v.setUint16(et+4*qe,We[Ne][dr+2],!0),v.setUint16(et+6*qe,We[Ne][dr+3],!0),v.setUint16(et+8*qe,We[Ne][dr+4],!0),v.setUint16(et+10*qe,We[Ne][dr+5],!0),v.setUint16(et+12*qe,We[Ne][dr+6],!0),v.setUint16(et+14*qe,We[Ne][dr+7],!0),et+=16*qe}}if(M!=X)for(let xr=8*Ae;xr<8*Ae+at;++xr){let Qi=ot[Ne][xr]+8*M*2*qe,dr=M*64+(xr&7)*8;for(let Wn=0;Wn<xt;++Wn)v.setUint16(Qi+Wn*2*qe,We[Ne][dr+Wn],!0)}}}let Xe=new Uint16Array(B);v=new DataView(y.buffer);for(let Ae=0;Ae<D;++Ae){h[o.idx[Ae]].decoded=!0;let at=h[o.idx[Ae]].type;if(h[Ae].type==2)for(let xt=0;xt<_;++xt){let et=ot[Ae][xt];for(let Ne=0;Ne<B;++Ne)Xe[Ne]=v.getUint16(et+Ne*2*at,!0);for(let Ne=0;Ne<B;++Ne)v.setFloat32(et+Ne*2*at,$(Xe[Ne]),!0)}}}function Ie(o,l,h,T,x,y){let v=new DataView(y.buffer),B=h[o],_=B.width,D=B.height,M=Math.ceil(_/8),X=Math.ceil(D/8),S=Math.floor(_/8),V=_-(M-1)*8,j=D-(X-1)*8,F={value:0},q=0,K=new Float32Array(64),Re=new Uint16Array(64),We=new Uint16Array(M*64);for(let ot=0;ot<X;++ot){let Xe=8;ot==X-1&&(Xe=j);for(let Ae=0;Ae<M;++Ae)Re.fill(0),Re[0]=x[q++],oe(F,T,Re),Ue(Re,K),je(K),Ce(K,We,Ae*64);for(let Ae=8*ot;Ae<8*ot+Xe;++Ae){let at=l[o][Ae];for(let xt=0;xt<S;++xt){let et=xt*64+(Ae&7)*8;for(let Ne=0;Ne<8;++Ne)v.setUint16(at+Ne*2*B.type,We[et+Ne],!0);at+=16*B.type}if(M!=S){let xt=S*64+(Ae&7)*8;for(let et=0;et<V;++et)v.setUint16(at+et*2*B.type,We[xt+et],!0)}}}B.decoded=!0}function oe(o,l,h){let T,x=1;for(;x<64;)T=l[o.value],T==65280?x=64:T>>8==255?x+=T&255:(h[x]=T,x++),o.value++}function Ue(o,l){l[0]=$(o[0]),l[1]=$(o[1]),l[2]=$(o[5]),l[3]=$(o[6]),l[4]=$(o[14]),l[5]=$(o[15]),l[6]=$(o[27]),l[7]=$(o[28]),l[8]=$(o[2]),l[9]=$(o[4]),l[10]=$(o[7]),l[11]=$(o[13]),l[12]=$(o[16]),l[13]=$(o[26]),l[14]=$(o[29]),l[15]=$(o[42]),l[16]=$(o[3]),l[17]=$(o[8]),l[18]=$(o[12]),l[19]=$(o[17]),l[20]=$(o[25]),l[21]=$(o[30]),l[22]=$(o[41]),l[23]=$(o[43]),l[24]=$(o[9]),l[25]=$(o[11]),l[26]=$(o[18]),l[27]=$(o[24]),l[28]=$(o[31]),l[29]=$(o[40]),l[30]=$(o[44]),l[31]=$(o[53]),l[32]=$(o[10]),l[33]=$(o[19]),l[34]=$(o[23]),l[35]=$(o[32]),l[36]=$(o[39]),l[37]=$(o[45]),l[38]=$(o[52]),l[39]=$(o[54]),l[40]=$(o[20]),l[41]=$(o[22]),l[42]=$(o[33]),l[43]=$(o[38]),l[44]=$(o[46]),l[45]=$(o[51]),l[46]=$(o[55]),l[47]=$(o[60]),l[48]=$(o[21]),l[49]=$(o[34]),l[50]=$(o[37]),l[51]=$(o[47]),l[52]=$(o[50]),l[53]=$(o[56]),l[54]=$(o[59]),l[55]=$(o[61]),l[56]=$(o[35]),l[57]=$(o[36]),l[58]=$(o[48]),l[59]=$(o[49]),l[60]=$(o[57]),l[61]=$(o[58]),l[62]=$(o[62]),l[63]=$(o[63])}function je(o){let l=.5*Math.cos(.7853975),h=.5*Math.cos(3.14159/16),T=.5*Math.cos(3.14159/8),x=.5*Math.cos(3*3.14159/16),y=.5*Math.cos(5*3.14159/16),v=.5*Math.cos(3*3.14159/8),B=.5*Math.cos(7*3.14159/16),_=new Array(4),D=new Array(4),M=new Array(4),X=new Array(4);for(let S=0;S<8;++S){let V=S*8;_[0]=T*o[V+2],_[1]=v*o[V+2],_[2]=T*o[V+6],_[3]=v*o[V+6],D[0]=h*o[V+1]+x*o[V+3]+y*o[V+5]+B*o[V+7],D[1]=x*o[V+1]-B*o[V+3]-h*o[V+5]-y*o[V+7],D[2]=y*o[V+1]-h*o[V+3]+B*o[V+5]+x*o[V+7],D[3]=B*o[V+1]-y*o[V+3]+x*o[V+5]-h*o[V+7],M[0]=l*(o[V+0]+o[V+4]),M[3]=l*(o[V+0]-o[V+4]),M[1]=_[0]+_[3],M[2]=_[1]-_[2],X[0]=M[0]+M[1],X[1]=M[3]+M[2],X[2]=M[3]-M[2],X[3]=M[0]-M[1],o[V+0]=X[0]+D[0],o[V+1]=X[1]+D[1],o[V+2]=X[2]+D[2],o[V+3]=X[3]+D[3],o[V+4]=X[3]-D[3],o[V+5]=X[2]-D[2],o[V+6]=X[1]-D[1],o[V+7]=X[0]-D[0]}for(let S=0;S<8;++S)_[0]=T*o[16+S],_[1]=v*o[16+S],_[2]=T*o[48+S],_[3]=v*o[48+S],D[0]=h*o[8+S]+x*o[24+S]+y*o[40+S]+B*o[56+S],D[1]=x*o[8+S]-B*o[24+S]-h*o[40+S]-y*o[56+S],D[2]=y*o[8+S]-h*o[24+S]+B*o[40+S]+x*o[56+S],D[3]=B*o[8+S]-y*o[24+S]+x*o[40+S]-h*o[56+S],M[0]=l*(o[S]+o[32+S]),M[3]=l*(o[S]-o[32+S]),M[1]=_[0]+_[3],M[2]=_[1]-_[2],X[0]=M[0]+M[1],X[1]=M[3]+M[2],X[2]=M[3]-M[2],X[3]=M[0]-M[1],o[0+S]=X[0]+D[0],o[8+S]=X[1]+D[1],o[16+S]=X[2]+D[2],o[24+S]=X[3]+D[3],o[32+S]=X[3]-D[3],o[40+S]=X[2]-D[2],o[48+S]=X[1]-D[1],o[56+S]=X[0]-D[0]}function Mt(o){for(let l=0;l<64;++l){let h=o[0][l],T=o[1][l],x=o[2][l];o[0][l]=h+1.5747*x,o[1][l]=h-.1873*T-.4682*x,o[2][l]=h+1.8556*T}}function Ce(o,l,h){for(let T=0;T<64;++T)l[h+T]=Te.DataUtils.toHalfFloat(mt(o[T]))}function mt(o){return o<=1?Math.sign(o)*Math.pow(Math.abs(o),2.2):Math.sign(o)*Math.pow(ve,Math.abs(o)-1)}function He(o){return new DataView(o.array.buffer,o.offset.value,o.size)}function Ut(o){let l=o.viewer.buffer.slice(o.offset.value,o.offset.value+o.size),h=new Uint8Array(re(l)),T=new Uint8Array(h.length);return W(h),Z(h,T),new DataView(T.buffer)}function Sr(o){let l=o.array.slice(o.offset.value,o.offset.value+o.size),h=un(l),T=new Uint8Array(h.length);return W(h),Z(h,T),new DataView(T.buffer)}function Er(o){let l=o.viewer,h={value:o.offset.value},T=new Uint16Array(o.columns*o.lines*(o.inputChannels.length*o.type)),x=new Uint8Array(8192),y=0,v=new Array(o.inputChannels.length);for(let j=0,F=o.inputChannels.length;j<F;j++)v[j]={},v[j].start=y,v[j].end=v[j].start,v[j].nx=o.columns,v[j].ny=o.lines,v[j].size=o.type,y+=v[j].nx*v[j].ny*v[j].size;let B=Yt(l,h),_=Yt(l,h);if(_>=8192)throw new Error("Something is wrong with PIZ_COMPRESSION BITMAP_SIZE");if(B<=_)for(let j=0;j<_-B+1;j++)x[j+B]=Lt(l,h);let D=new Uint16Array(65536),M=Ye(x,D),X=At(l,h);I(o.array,l,h,X,T,y);for(let j=0;j<o.inputChannels.length;++j){let F=v[j];for(let q=0;q<v[j].size;++q)g(T,F.start+q,F.nx,F.size,F.ny,F.nx*F.size,M)}C(D,T,y);let S=0,V=new Uint8Array(T.buffer.byteLength);for(let j=0;j<o.lines;j++)for(let F=0;F<o.inputChannels.length;F++){let q=v[F],K=q.nx*q.size,Re=new Uint8Array(T.buffer,q.end*2,K*2);V.set(Re,S),S+=K*2,q.end+=K}return new DataView(V.buffer)}function Kt(o){let l=o.array.slice(o.offset.value,o.offset.value+o.size),h=un(l),T=o.inputChannels.length*o.lines*o.columns*o.totalBytes,x=new ArrayBuffer(T),y=new DataView(x),v=0,B=0,_=new Array(4);for(let D=0;D<o.lines;D++)for(let M=0;M<o.inputChannels.length;M++){let X=0;switch(o.inputChannels[M].pixelType){case 1:_[0]=v,_[1]=_[0]+o.columns,v=_[1]+o.columns;for(let V=0;V<o.columns;++V){let j=h[_[0]++]<<8|h[_[1]++];X+=j,y.setUint16(B,X,!0),B+=2}break;case 2:_[0]=v,_[1]=_[0]+o.columns,_[2]=_[1]+o.columns,v=_[2]+o.columns;for(let V=0;V<o.columns;++V){let j=h[_[0]++]<<24|h[_[1]++]<<16|h[_[2]++]<<8;X+=j,y.setUint32(B,X,!0),B+=4}break}}return y}function tr(o){let l=o.viewer,h={value:o.offset.value},T=new Uint8Array(o.columns*o.lines*(o.inputChannels.length*o.type*2)),x={version:st(l,h),unknownUncompressedSize:st(l,h),unknownCompressedSize:st(l,h),acCompressedSize:st(l,h),dcCompressedSize:st(l,h),rleCompressedSize:st(l,h),rleUncompressedSize:st(l,h),rleRawSize:st(l,h),totalAcUncompressedCount:st(l,h),totalDcUncompressedCount:st(l,h),acCompression:st(l,h)};if(x.version<2)throw new Error("EXRLoader.parse: "+Pe.compression+" version "+x.version+" is unsupported");let y=new Array,v=Yt(l,h)-2;for(;v>0;){let F=rr(l.buffer,h),q=Lt(l,h),K=q>>2&3,Re=(q>>4)-1,We=new Int8Array([Re])[0],ot=Lt(l,h);y.push({name:F,index:We,type:ot,compression:K}),v-=F.length+3}let B=Pe.channels,_=new Array(o.inputChannels.length);for(let F=0;F<o.inputChannels.length;++F){let q=_[F]={},K=B[F];q.name=K.name,q.compression=0,q.decoded=!1,q.type=K.pixelType,q.pLinear=K.pLinear,q.width=o.columns,q.height=o.lines}let D={idx:new Array(3)};for(let F=0;F<o.inputChannels.length;++F){let q=_[F];for(let K=0;K<y.length;++K){let Re=y[K];q.name==Re.name&&(q.compression=Re.compression,Re.index>=0&&(D.idx[Re.index]=F),q.offset=F)}}let M,X,S;if(x.acCompressedSize>0)switch(x.acCompression){case 0:M=new Uint16Array(x.totalAcUncompressedCount),I(o.array,l,h,x.acCompressedSize,M,x.totalAcUncompressedCount);break;case 1:let F=o.array.slice(h.value,h.value+x.totalAcUncompressedCount),q=un(F);M=new Uint16Array(q.buffer),h.value+=x.totalAcUncompressedCount;break}if(x.dcCompressedSize>0){let F={array:o.array,offset:h,size:x.dcCompressedSize};X=new Uint16Array(Sr(F).buffer),h.value+=x.dcCompressedSize}if(x.rleRawSize>0){let F=o.array.slice(h.value,h.value+x.rleCompressedSize),q=un(F);S=re(q.buffer),h.value+=x.rleCompressedSize}let V=0,j=new Array(_.length);for(let F=0;F<j.length;++F)j[F]=new Array;for(let F=0;F<o.lines;++F)for(let q=0;q<_.length;++q)j[q].push(V),V+=_[q].width*o.type*2;D.idx[0]!==void 0&&_[D.idx[0]]&&ue(D,j,_,M,X,T);for(let F=0;F<_.length;++F){let q=_[F];if(!q.decoded)switch(q.compression){case 2:let K=0,Re=0;for(let We=0;We<o.lines;++We){let ot=j[F][K];for(let Xe=0;Xe<q.width;++Xe){for(let Ae=0;Ae<2*q.type;++Ae)T[ot++]=S[Re+Ae*q.width*q.height];Re++}K++}break;case 1:Ie(F,j,_,M,X,T);break;default:throw new Error("EXRLoader.parse: unsupported channel compression")}}return new DataView(T.buffer)}function rr(o,l){let h=new Uint8Array(o),T=0;for(;h[l.value+T]!=0;)T+=1;let x=new TextDecoder().decode(h.slice(l.value,l.value+T));return l.value=l.value+T+1,x}function jt(o,l,h){let T=new TextDecoder().decode(new Uint8Array(o).slice(l.value,l.value+h));return l.value=l.value+h,T}function Vi(o,l){let h=$e(o,l),T=At(o,l);return[h,T]}function Yi(o,l){let h=At(o,l),T=At(o,l);return[h,T]}function $e(o,l){let h=o.getInt32(l.value,!0);return l.value=l.value+4,h}function At(o,l){let h=o.getUint32(l.value,!0);return l.value=l.value+4,h}function Hr(o,l){let h=o[l.value];return l.value=l.value+1,h}function Lt(o,l){let h=o.getUint8(l.value);return l.value=l.value+1,h}let st=function(o,l){let h;return"getBigInt64"in DataView.prototype?h=Number(o.getBigInt64(l.value,!0)):h=o.getUint32(l.value+4,!0)+Number(o.getUint32(l.value,!0)<<32),l.value+=8,h};function ut(o,l){let h=o.getFloat32(l.value,!0);return l.value+=4,h}function Bn(o,l){return Te.DataUtils.toHalfFloat(ut(o,l))}function $(o){let l=(o&31744)>>10,h=o&1023;return(o>>15?-1:1)*(l?l===31?h?NaN:1/0:Math.pow(2,l-15)*(1+h/1024):6103515625e-14*(h/1024))}function Yt(o,l){let h=o.getUint16(l.value,!0);return l.value+=2,h}function Fn(o,l){return $(Yt(o,l))}function Hn(o,l,h,T){let x=h.value,y=[];for(;h.value<x+T-1;){let v=rr(l,h),B=$e(o,h),_=Lt(o,h);h.value+=3;let D=$e(o,h),M=$e(o,h);y.push({name:v,pixelType:B,pLinear:_,xSampling:D,ySampling:M})}return h.value+=1,y}function Ka(o,l){let h=ut(o,l),T=ut(o,l),x=ut(o,l),y=ut(o,l),v=ut(o,l),B=ut(o,l),_=ut(o,l),D=ut(o,l);return{redX:h,redY:T,greenX:x,greenY:y,blueX:v,blueY:B,whiteX:_,whiteY:D}}function ja(o,l){let h=["NO_COMPRESSION","RLE_COMPRESSION","ZIPS_COMPRESSION","ZIP_COMPRESSION","PIZ_COMPRESSION","PXR24_COMPRESSION","B44_COMPRESSION","B44A_COMPRESSION","DWAA_COMPRESSION","DWAB_COMPRESSION"],T=Lt(o,l);return h[T]}function qa(o,l){let h=$e(o,l),T=$e(o,l),x=$e(o,l),y=$e(o,l);return{xMin:h,yMin:T,xMax:x,yMax:y}}function Ja(o,l){let h=["INCREASING_Y","DECREASING_Y","RANDOM_Y"],T=Lt(o,l);return h[T]}function Gn(o,l){let h=["ENVMAP_LATLONG","ENVMAP_CUBE"],T=Lt(o,l);return h[T]}function zn(o,l){let h=["ONE_LEVEL","MIPMAP_LEVELS","RIPMAP_LEVELS"],T=["ROUND_DOWN","ROUND_UP"],x=At(o,l),y=At(o,l),v=Lt(o,l);return{xSize:x,ySize:y,levelMode:h[v&15],roundingMode:T[v>>4]}}function kn(o,l){let h=ut(o,l),T=ut(o,l);return[h,T]}function $a(o,l){let h=ut(o,l),T=ut(o,l),x=ut(o,l);return[h,T,x]}function es(o,l,h,T,x){if(T==="string"||T==="stringvector"||T==="iccProfile")return jt(l,h,x);if(T==="chlist")return Hn(o,l,h,x);if(T==="chromaticities")return Ka(o,h);if(T==="compression")return ja(o,h);if(T==="box2i")return qa(o,h);if(T==="envmap")return Gn(o,h);if(T==="tiledesc")return zn(o,h);if(T==="lineOrder")return Ja(o,h);if(T==="float")return ut(o,h);if(T==="v2f")return kn(o,h);if(T==="v3f")return $a(o,h);if(T==="int")return $e(o,h);if(T==="rational")return Vi(o,h);if(T==="timecode")return Yi(o,h);if(T==="preview")return h.value+=x,"skipped";h.value+=x}function O(o,l){let h=Math.log2(o);return l=="ROUND_DOWN"?Math.floor(h):Math.ceil(h)}function G(o,l,h){let T=0;switch(o.levelMode){case"ONE_LEVEL":T=1;break;case"MIPMAP_LEVELS":T=O(Math.max(l,h),o.roundingMode)+1;break;case"RIPMAP_LEVELS":throw new Error("THREE.EXRLoader: RIPMAP_LEVELS tiles currently unsupported.")}return T}function k(o,l,h,T){let x=new Array(o);for(let y=0;y<o;y++){let v=1<<y,B=l/v|0;T=="ROUND_UP"&&B*v<l&&(B+=1);let _=Math.max(B,1);x[y]=(_+h-1)/h|0}return x}function J(){let o=this,l=o.offset,h={value:0};for(let T=0;T<o.tileCount;T++){let x=$e(o.viewer,l),y=$e(o.viewer,l);l.value+=8,o.size=At(o.viewer,l);let v=x*o.blockWidth,B=y*o.blockHeight;o.columns=v+o.blockWidth>o.width?o.width-v:o.blockWidth,o.lines=B+o.blockHeight>o.height?o.height-B:o.blockHeight;let _=o.columns*o.totalBytes,M=o.size<o.lines*_?o.uncompress(o):He(o);l.value+=o.size;for(let X=0;X<o.lines;X++){let S=X*o.columns*o.totalBytes;for(let V=0;V<o.inputChannels.length;V++){let j=Pe.channels[V].name,F=o.channelByteOffsets[j]*o.columns,q=o.decodeChannels[j];if(q===void 0)continue;h.value=S+F;let K=(o.height-(1+B+X))*o.outLineWidth;for(let Re=0;Re<o.columns;Re++){let We=K+(Re+v)*o.outputChannels+q;o.byteArray[We]=o.getter(M,h)}}}}}function pe(){let o=this,l=o.offset,h={value:0};for(let T=0;T<o.height/o.blockHeight;T++){let x=$e(o.viewer,l)-Pe.dataWindow.yMin;o.size=At(o.viewer,l),o.lines=x+o.blockHeight>o.height?o.height-x:o.blockHeight;let y=o.columns*o.totalBytes,B=o.size<o.lines*y?o.uncompress(o):He(o);l.value+=o.size;for(let _=0;_<o.blockHeight;_++){let D=T*o.blockHeight,M=_+o.scanOrder(D);if(M>=o.height)continue;let X=_*y,S=(o.height-1-M)*o.outLineWidth;for(let V=0;V<o.inputChannels.length;V++){let j=Pe.channels[V].name,F=o.channelByteOffsets[j]*o.columns,q=o.decodeChannels[j];if(q!==void 0){h.value=X+F;for(let K=0;K<o.columns;K++){let Re=S+K*o.outputChannels+q;o.byteArray[Re]=o.getter(B,h)}}}}}}function ie(o,l,h){let T={};if(o.getUint32(0,!0)!=20000630)throw new Error("THREE.EXRLoader: Provided file doesn't appear to be in OpenEXR format.");T.version=o.getUint8(4);let x=o.getUint8(5);T.spec={singleTile:!!(x&2),longName:!!(x&4),deepFormat:!!(x&8),multiPart:!!(x&16)},h.value=8;let y=!0;for(;y;){let v=rr(l,h);if(v==="")y=!1;else{let B=rr(l,h),_=At(o,h),D=es(o,l,h,B,_);D===void 0?console.warn(`THREE.EXRLoader: Skipped unknown header attribute type '${B}'.`):T[v]=D}}if((x&-7)!=0)throw console.error("THREE.EXRHeader:",T),new Error("THREE.EXRLoader: Provided file is currently unsupported.");return T}function le(o,l,h,T,x,y){let v={size:0,viewer:l,array:h,offset:T,width:o.dataWindow.xMax-o.dataWindow.xMin+1,height:o.dataWindow.yMax-o.dataWindow.yMin+1,inputChannels:o.channels,channelByteOffsets:{},shouldExpand:!1,scanOrder:null,totalBytes:null,columns:null,lines:null,type:null,uncompress:null,getter:null,format:null,colorSpace:Te.LinearSRGBColorSpace};switch(o.compression){case"NO_COMPRESSION":v.blockHeight=1,v.uncompress=He;break;case"RLE_COMPRESSION":v.blockHeight=1,v.uncompress=Ut;break;case"ZIPS_COMPRESSION":v.blockHeight=1,v.uncompress=Sr;break;case"ZIP_COMPRESSION":v.blockHeight=16,v.uncompress=Sr;break;case"PIZ_COMPRESSION":v.blockHeight=32,v.uncompress=Er;break;case"PXR24_COMPRESSION":v.blockHeight=16,v.uncompress=Kt;break;case"DWAA_COMPRESSION":v.blockHeight=32,v.uncompress=tr;break;case"DWAB_COMPRESSION":v.blockHeight=256,v.uncompress=tr;break;default:throw new Error("EXRLoader.parse: "+o.compression+" is unsupported")}let B={};for(let S of o.channels)switch(S.name){case"Y":case"R":case"G":case"B":case"A":B[S.name]=!0,v.type=S.pixelType}let _=!1,D=!1;if(B.R&&B.G&&B.B)v.outputChannels=4;else if(B.Y)v.outputChannels=1;else throw new Error("EXRLoader.parse: file contains unsupported data channels.");switch(v.outputChannels){case 4:y==Te.RGBAFormat?(_=!B.A,v.format=Te.RGBAFormat,v.colorSpace=Te.LinearSRGBColorSpace,v.outputChannels=4,v.decodeChannels={R:0,G:1,B:2,A:3}):y==Te.RGFormat?(v.format=Te.RGFormat,v.colorSpace=Te.LinearSRGBColorSpace,v.outputChannels=2,v.decodeChannels={R:0,G:1}):y==Te.RedFormat?(v.format=Te.RedFormat,v.colorSpace=Te.LinearSRGBColorSpace,v.outputChannels=1,v.decodeChannels={R:0}):D=!0;break;case 1:y==Te.RGBAFormat?(_=!0,v.format=Te.RGBAFormat,v.colorSpace=Te.LinearSRGBColorSpace,v.outputChannels=4,v.shouldExpand=!0,v.decodeChannels={Y:0}):y==Te.RGFormat?(v.format=Te.RGFormat,v.colorSpace=Te.LinearSRGBColorSpace,v.outputChannels=2,v.shouldExpand=!0,v.decodeChannels={Y:0}):y==Te.RedFormat?(v.format=Te.RedFormat,v.colorSpace=Te.LinearSRGBColorSpace,v.outputChannels=1,v.decodeChannels={Y:0}):D=!0;break;default:D=!0}if(D)throw new Error("EXRLoader.parse: invalid output format for specified file.");if(v.type==1)switch(x){case Te.FloatType:v.getter=Fn;break;case Te.HalfFloatType:v.getter=Yt;break}else if(v.type==2)switch(x){case Te.FloatType:v.getter=ut;break;case Te.HalfFloatType:v.getter=Bn}else throw new Error("EXRLoader.parse: unsupported pixelType "+v.type+" for "+o.compression+".");v.columns=v.width;let M=v.width*v.height*v.outputChannels;switch(x){case Te.FloatType:v.byteArray=new Float32Array(M),_&&v.byteArray.fill(1,0,M);break;case Te.HalfFloatType:v.byteArray=new Uint16Array(M),_&&v.byteArray.fill(15360,0,M);break;default:console.error("THREE.EXRLoader: unsupported type: ",x);break}let X=0;for(let S of o.channels)v.decodeChannels[S.name]!==void 0&&(v.channelByteOffsets[S.name]=X),X+=S.pixelType*2;if(v.totalBytes=X,v.outLineWidth=v.width*v.outputChannels,o.lineOrder==="INCREASING_Y"?v.scanOrder=S=>S:v.scanOrder=S=>v.height-1-S,o.spec.singleTile){v.blockHeight=o.tiles.ySize,v.blockWidth=o.tiles.xSize;let S=G(o.tiles,v.width,v.height),V=k(S,v.width,o.tiles.xSize,o.tiles.roundingMode),j=k(S,v.height,o.tiles.ySize,o.tiles.roundingMode);v.tileCount=V[0]*j[0];for(let F=0;F<S;F++)for(let q=0;q<j[F];q++)for(let K=0;K<V[F];K++)st(l,T);v.decode=J.bind(v)}else{v.blockWidth=v.width;let S=Math.ceil(v.height/v.blockHeight);for(let V=0;V<S;V++)st(l,T);v.decode=pe.bind(v)}return v}let he={value:0},De=new DataView(e),Me=new Uint8Array(e),Pe=ie(De,e,he),ce=le(Pe,De,Me,he,this.type,this.outputFormat);if(ce.decode(),ce.shouldExpand){let o=ce.byteArray;if(this.outputFormat==Te.RGBAFormat)for(let l=0;l<o.length;l+=4)o[l+2]=o[l+1]=o[l];else if(this.outputFormat==Te.RGFormat)for(let l=0;l<o.length;l+=2)o[l+1]=o[l]}return{header:Pe,width:ce.width,height:ce.height,data:ce.byteArray,format:ce.format,colorSpace:ce.colorSpace,type:this.type}}setDataType(e){return this.type=e,this}setOutputFormat(e){return this.outputFormat=e,this}load(e,r,i,n){function a(s,c){s.colorSpace=c.colorSpace,s.minFilter=Te.LinearFilter,s.magFilter=Te.LinearFilter,s.generateMipmaps=!1,s.flipY=!1,r&&r(s,c)}return super.load(e,a,i,n)}};var _s=class extends te.Loader{load(e,r,i,n){let a=new te.FileLoader(this.manager);a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(this.withCredentials),a.load(e,s=>{kr(s instanceof ArrayBuffer);try{r(s)}catch(c){n!=null?n(c):console.error(c),this.manager.itemError(e)}},i,n)}};function Zc(t){return t instanceof te.WebGLRenderer?t.getContext().getExtension("OES_texture_float_linear")!=null:t.backend.hasFeature?.("float32-filterable")??!1}var gd="This is not an object",vd="This is not a Float16Array object",Mc="This constructor is not a subclass of Float16Array",Kc="The constructor property value is not an object",Ad="Species constructor didn't return TypedArray object",Td="Derived constructor created TypedArray object which was too small length",pn="Attempting to access detached ArrayBuffer",Is="Cannot convert undefined or null to object",Ms="Cannot mix BigInt and other types, use explicit conversions",Pc="@@iterator property is not callable",bc="Reduce of empty array with no initial value",Sd="The comparison function must be either a function or undefined",ys="Offset is out of bounds";function Je(t){return(e,...r)=>zt(t,e,r)}function Ai(t,e){return Je(mi(t,e).get)}var{apply:zt,construct:fn,defineProperty:Ed,get:Cs,getOwnPropertyDescriptor:mi,getPrototypeOf:An,has:Ps,ownKeys:jc,set:Nc,setPrototypeOf:qc}=Reflect,xd=Proxy,{EPSILON:wd,MAX_SAFE_INTEGER:Oc,isFinite:Jc,isNaN:pi}=Number,{iterator:vr,species:yd,toStringTag:Bs,for:Cd}=Symbol,gi=Object,{create:Aa,defineProperty:Tn,freeze:Dd,is:Uc}=gi,bs=gi.prototype,Rd=bs.__lookupGetter__?Je(bs.__lookupGetter__):(t,e)=>{if(t==null)throw nt(Is);let r=gi(t);do{let i=mi(r,e);if(i!==void 0)return Rr(i,"get")?i.get:void 0}while((r=An(r))!==null)},Rr=gi.hasOwn||Je(bs.hasOwnProperty),$c=Array,el=$c.isArray,Ta=$c.prototype,_d=Je(Ta.join),Id=Je(Ta.push),Md=Je(Ta.toLocaleString),Fs=Ta[vr],Pd=Je(Fs),{abs:bd,trunc:tl}=Math,Sa=ArrayBuffer,Nd=Sa.isView,rl=Sa.prototype,Od=Je(rl.slice),Ud=Ai(rl,"byteLength"),Ns=typeof SharedArrayBuffer<"u"?SharedArrayBuffer:null,Ld=Ns&&Ai(Ns.prototype,"byteLength"),Hs=An(Uint8Array),Bd=Hs.from,yt=Hs.prototype,Fd=yt[vr],Hd=Je(yt.keys),Gd=Je(yt.values),zd=Je(yt.entries),kd=Je(yt.set),Lc=Je(yt.reverse),Wd=Je(yt.fill),Vd=Je(yt.copyWithin),Bc=Je(yt.sort),dn=Je(yt.slice),Yd=Je(yt.subarray),wt=Ai(yt,"buffer"),qr=Ai(yt,"byteOffset"),ze=Ai(yt,"length"),il=Ai(yt,Bs),Qd=Uint8Array,Xt=Uint16Array,Fc=(...t)=>zt(Bd,Xt,t),Gs=Uint32Array,Xd=Float32Array,Jr=An([][vr]()),Ea=Je(Jr.next),Zd=Je((function*(){})().next),Kd=An(Jr),jd=DataView.prototype,qd=Je(jd.getUint16),nt=TypeError,Ds=RangeError,nl=WeakSet,al=nl.prototype,Jd=Je(al.add),$d=Je(al.has),xa=WeakMap,zs=xa.prototype,da=Je(zs.get),ef=Je(zs.has),ks=Je(zs.set),sl=new xa,tf=Aa(null,{next:{value:function(){let t=da(sl,this);return Ea(t)}},[vr]:{value:function(){return this}}});function mn(t){if(t[vr]===Fs&&Jr.next===Ea)return t;let e=Aa(tf);return ks(sl,e,Pd(t)),e}var ol=new xa,cl=Aa(Kd,{next:{value:function(){let t=da(ol,this);return Zd(t)},writable:!0,configurable:!0}});for(let t of jc(Jr))t!=="next"&&Tn(cl,t,mi(Jr,t));function Hc(t){let e=Aa(cl);return ks(ol,e,t),e}function fa(t){return t!==null&&typeof t=="object"||typeof t=="function"}function Gc(t){return t!==null&&typeof t=="object"}function ma(t){return il(t)!==void 0}function Os(t){let e=il(t);return e==="BigInt64Array"||e==="BigUint64Array"}function rf(t){try{return el(t)?!1:(Ud(t),!0)}catch{return!1}}function ll(t){if(Ns===null)return!1;try{return Ld(t),!0}catch{return!1}}function nf(t){return rf(t)||ll(t)}function zc(t){return el(t)?t[vr]===Fs&&Jr.next===Ea:!1}function af(t){return ma(t)?t[vr]===Fd&&Jr.next===Ea:!1}function ca(t){if(typeof t!="string")return!1;let e=+t;return t!==e+""||!Jc(e)?!1:e===tl(e)}var pa=Cd("__Float16Array__");function sf(t){if(!Gc(t))return!1;let e=An(t);if(!Gc(e))return!1;let r=e.constructor;if(r===void 0)return!1;if(!fa(r))throw nt(Kc);return Ps(r,pa)}var Us=1/wd;function of(t){return t+Us-Us}var ul=6103515625e-14,cf=65504,hl=.0009765625,kc=hl*ul,lf=hl*Us;function uf(t){let e=+t;if(!Jc(e)||e===0)return e;let r=e>0?1:-1,i=bd(e);if(i<ul)return r*of(i/kc)*kc;let n=(1+lf)*i,a=n-(n-i);return a>cf||pi(a)?r*(1/0):r*a}var dl=new Sa(4),fl=new Xd(dl),ml=new Gs(dl),lr=new Xt(512),ur=new Qd(512);for(let t=0;t<256;++t){let e=t-127;e<-24?(lr[t]=0,lr[t|256]=32768,ur[t]=24,ur[t|256]=24):e<-14?(lr[t]=1024>>-e-14,lr[t|256]=1024>>-e-14|32768,ur[t]=-e-1,ur[t|256]=-e-1):e<=15?(lr[t]=e+15<<10,lr[t|256]=e+15<<10|32768,ur[t]=13,ur[t|256]=13):e<128?(lr[t]=31744,lr[t|256]=64512,ur[t]=24,ur[t|256]=24):(lr[t]=31744,lr[t|256]=64512,ur[t]=13,ur[t|256]=13)}function gr(t){fl[0]=uf(t);let e=ml[0],r=e>>23&511;return lr[r]+((e&8388607)>>ur[r])}var Ws=new Gs(2048);for(let t=1;t<1024;++t){let e=t<<13,r=0;for(;(e&8388608)===0;)e<<=1,r-=8388608;e&=-8388609,r+=947912704,Ws[t]=e|r}for(let t=1024;t<2048;++t)Ws[t]=939524096+(t-1024<<13);var Ti=new Gs(64);for(let t=1;t<31;++t)Ti[t]=t<<23;Ti[31]=1199570944;Ti[32]=2147483648;for(let t=33;t<63;++t)Ti[t]=2147483648+(t-32<<23);Ti[63]=3347054592;var pl=new Xt(64);for(let t=1;t<64;++t)t!==32&&(pl[t]=1024);function Ve(t){let e=t>>10;return ml[0]=Ws[pl[e]+(t&1023)]+Ti[e],fl[0]}function Dr(t){let e=+t;return pi(e)||e===0?0:tl(e)}function Rs(t){let e=Dr(t);return e<0?0:e<Oc?e:Oc}function la(t,e){if(!fa(t))throw nt(gd);let r=t.constructor;if(r===void 0)return e;if(!fa(r))throw nt(Kc);return r[yd]??e}function gn(t){if(ll(t))return!1;try{return Od(t,0,0),!1}catch{}return!0}function Wc(t,e){let r=pi(t),i=pi(e);if(r&&i)return 0;if(r)return 1;if(i||t<e)return-1;if(t>e)return 1;if(t===0&&e===0){let n=Uc(t,0),a=Uc(e,0);if(!n&&a)return-1;if(n&&!a)return 1}return 0}var Vs=2,ga=new xa;function fi(t){return ef(ga,t)||!Nd(t)&&sf(t)}function Ge(t){if(!fi(t))throw nt(vd)}function ua(t,e){let r=fi(t),i=ma(t);if(!r&&!i)throw nt(Ad);if(typeof e=="number"){let n;if(r){let a=xe(t);n=ze(a)}else n=ze(t);if(n<e)throw nt(Td)}if(Os(t))throw nt(Ms)}function xe(t){let e=da(ga,t);if(e!==void 0){let n=wt(e);if(gn(n))throw nt(pn);return e}let r=t.buffer;if(gn(r))throw nt(pn);let i=fn(kt,[r,t.byteOffset,t.length],t.constructor);return da(ga,i)}function Vc(t){let e=ze(t),r=[];for(let i=0;i<e;++i)r[i]=Ve(t[i]);return r}var gl=new nl;for(let t of jc(yt)){if(t===Bs)continue;let e=mi(yt,t);Rr(e,"get")&&typeof e.get=="function"&&Jd(gl,e.get)}var hf=Dd({get(t,e,r){return ca(e)&&Rr(t,e)?Ve(Cs(t,e)):$d(gl,Rd(t,e))?Cs(t,e):Cs(t,e,r)},set(t,e,r,i){return ca(e)&&Rr(t,e)?Nc(t,e,gr(r)):Nc(t,e,r,i)},getOwnPropertyDescriptor(t,e){if(ca(e)&&Rr(t,e)){let r=mi(t,e);return r.value=Ve(r.value),r}return mi(t,e)},defineProperty(t,e,r){return ca(e)&&Rr(t,e)&&Rr(r,"value")&&(r.value=gr(r.value)),Ed(t,e,r)}}),kt=class t{constructor(e,r,i){let n;if(fi(e))n=fn(Xt,[xe(e)],new.target);else if(fa(e)&&!nf(e)){let s,c;if(ma(e)){s=e,c=ze(e);let u=wt(e);if(gn(u))throw nt(pn);if(Os(e))throw nt(Ms);let m=new Sa(c*Vs);n=fn(Xt,[m],new.target)}else{let u=e[vr];if(u!=null&&typeof u!="function")throw nt(Pc);u!=null?zc(e)?(s=e,c=e.length):(s=[...e],c=s.length):(s=e,c=Rs(s.length)),n=fn(Xt,[c],new.target)}for(let u=0;u<c;++u)n[u]=gr(s[u])}else n=fn(Xt,arguments,new.target);let a=new xd(n,hf);return ks(ga,a,n),a}static from(e,...r){let i=this;if(!Ps(i,pa))throw nt(Mc);if(i===t){if(fi(e)&&r.length===0){let d=xe(e),p=new Xt(wt(d),qr(d),ze(d));return new t(wt(dn(p)))}if(r.length===0)return new t(wt(Fc(e,gr)));let u=r[0],m=r[1];return new t(wt(Fc(e,function(d,...p){return gr(zt(u,this,[d,...mn(p)]))},m)))}let n,a,s=e[vr];if(s!=null&&typeof s!="function")throw nt(Pc);if(s!=null)zc(e)?(n=e,a=e.length):af(e)?(n=e,a=ze(e)):(n=[...e],a=n.length);else{if(e==null)throw nt(Is);n=gi(e),a=Rs(n.length)}let c=new i(a);if(r.length===0)for(let u=0;u<a;++u)c[u]=n[u];else{let u=r[0],m=r[1];for(let d=0;d<a;++d)c[d]=zt(u,m,[n[d],d])}return c}static of(...e){let r=this;if(!Ps(r,pa))throw nt(Mc);let i=e.length;if(r===t){let a=new t(i),s=xe(a);for(let c=0;c<i;++c)s[c]=gr(e[c]);return a}let n=new r(i);for(let a=0;a<i;++a)n[a]=e[a];return n}keys(){Ge(this);let e=xe(this);return Hd(e)}values(){Ge(this);let e=xe(this);return Hc((function*(){for(let r of Gd(e))yield Ve(r)})())}entries(){Ge(this);let e=xe(this);return Hc((function*(){for(let[r,i]of zd(e))yield[r,Ve(i)]})())}at(e){Ge(this);let r=xe(this),i=ze(r),n=Dr(e),a=n>=0?n:i+n;if(!(a<0||a>=i))return Ve(r[a])}with(e,r){Ge(this);let i=xe(this),n=ze(i),a=Dr(e),s=a>=0?a:n+a,c=+r;if(s<0||s>=n)throw Ds(ys);let u=new Xt(wt(i),qr(i),ze(i)),m=new t(wt(dn(u))),d=xe(m);return d[s]=gr(c),m}map(e,...r){Ge(this);let i=xe(this),n=ze(i),a=r[0],s=la(i,t);if(s===t){let u=new t(n),m=xe(u);for(let d=0;d<n;++d){let p=Ve(i[d]);m[d]=gr(zt(e,a,[p,d,this]))}return u}let c=new s(n);ua(c,n);for(let u=0;u<n;++u){let m=Ve(i[u]);c[u]=zt(e,a,[m,u,this])}return c}filter(e,...r){Ge(this);let i=xe(this),n=ze(i),a=r[0],s=[];for(let m=0;m<n;++m){let d=Ve(i[m]);zt(e,a,[d,m,this])&&Id(s,d)}let c=la(i,t),u=new c(s);return ua(u),u}reduce(e,...r){Ge(this);let i=xe(this),n=ze(i);if(n===0&&r.length===0)throw nt(bc);let a,s;r.length===0?(a=Ve(i[0]),s=1):(a=r[0],s=0);for(let c=s;c<n;++c)a=e(a,Ve(i[c]),c,this);return a}reduceRight(e,...r){Ge(this);let i=xe(this),n=ze(i);if(n===0&&r.length===0)throw nt(bc);let a,s;r.length===0?(a=Ve(i[n-1]),s=n-2):(a=r[0],s=n-1);for(let c=s;c>=0;--c)a=e(a,Ve(i[c]),c,this);return a}forEach(e,...r){Ge(this);let i=xe(this),n=ze(i),a=r[0];for(let s=0;s<n;++s)zt(e,a,[Ve(i[s]),s,this])}find(e,...r){Ge(this);let i=xe(this),n=ze(i),a=r[0];for(let s=0;s<n;++s){let c=Ve(i[s]);if(zt(e,a,[c,s,this]))return c}}findIndex(e,...r){Ge(this);let i=xe(this),n=ze(i),a=r[0];for(let s=0;s<n;++s){let c=Ve(i[s]);if(zt(e,a,[c,s,this]))return s}return-1}findLast(e,...r){Ge(this);let i=xe(this),n=ze(i),a=r[0];for(let s=n-1;s>=0;--s){let c=Ve(i[s]);if(zt(e,a,[c,s,this]))return c}}findLastIndex(e,...r){Ge(this);let i=xe(this),n=ze(i),a=r[0];for(let s=n-1;s>=0;--s){let c=Ve(i[s]);if(zt(e,a,[c,s,this]))return s}return-1}every(e,...r){Ge(this);let i=xe(this),n=ze(i),a=r[0];for(let s=0;s<n;++s)if(!zt(e,a,[Ve(i[s]),s,this]))return!1;return!0}some(e,...r){Ge(this);let i=xe(this),n=ze(i),a=r[0];for(let s=0;s<n;++s)if(zt(e,a,[Ve(i[s]),s,this]))return!0;return!1}set(e,...r){Ge(this);let i=xe(this),n=Dr(r[0]);if(n<0)throw Ds(ys);if(e==null)throw nt(Is);if(Os(e))throw nt(Ms);if(fi(e))return kd(xe(this),xe(e),n);if(ma(e)){let u=wt(e);if(gn(u))throw nt(pn)}let a=ze(i),s=gi(e),c=Rs(s.length);if(n===1/0||c+n>a)throw Ds(ys);for(let u=0;u<c;++u)i[u+n]=gr(s[u])}reverse(){Ge(this);let e=xe(this);return Lc(e),this}toReversed(){Ge(this);let e=xe(this),r=new Xt(wt(e),qr(e),ze(e)),i=new t(wt(dn(r))),n=xe(i);return Lc(n),i}fill(e,...r){Ge(this);let i=xe(this);return Wd(i,gr(e),...mn(r)),this}copyWithin(e,r,...i){Ge(this);let n=xe(this);return Vd(n,e,r,...mn(i)),this}sort(e){Ge(this);let r=xe(this),i=e!==void 0?e:Wc;return Bc(r,(n,a)=>i(Ve(n),Ve(a))),this}toSorted(e){Ge(this);let r=xe(this);if(e!==void 0&&typeof e!="function")throw new nt(Sd);let i=e!==void 0?e:Wc,n=new Xt(wt(r),qr(r),ze(r)),a=new t(wt(dn(n))),s=xe(a);return Bc(s,(c,u)=>i(Ve(c),Ve(u))),a}slice(e,r){Ge(this);let i=xe(this),n=la(i,t);if(n===t){let Q=new Xt(wt(i),qr(i),ze(i));return new t(wt(dn(Q,e,r)))}let a=ze(i),s=Dr(e),c=r===void 0?a:Dr(r),u;s===-1/0?u=0:s<0?u=a+s>0?a+s:0:u=a<s?a:s;let m;c===-1/0?m=0:c<0?m=a+c>0?a+c:0:m=a<c?a:c;let d=m-u>0?m-u:0,p=new n(d);if(ua(p,d),d===0)return p;let R=wt(i);if(gn(R))throw nt(pn);let L=0;for(;u<m;)p[L]=Ve(i[u]),++u,++L;return p}subarray(e,r){Ge(this);let i=xe(this),n=la(i,t),a=new Xt(wt(i),qr(i),ze(i)),s=Yd(a,e,r),c=new n(wt(s),qr(s),ze(s));return ua(c),c}indexOf(e,...r){Ge(this);let i=xe(this),n=ze(i),a=Dr(r[0]);if(a===1/0)return-1;a<0&&(a+=n,a<0&&(a=0));for(let s=a;s<n;++s)if(Rr(i,s)&&Ve(i[s])===e)return s;return-1}lastIndexOf(e,...r){Ge(this);let i=xe(this),n=ze(i),a=r.length>=1?Dr(r[0]):n-1;if(a===-1/0)return-1;a>=0?a=a<n-1?a:n-1:a+=n;for(let s=a;s>=0;--s)if(Rr(i,s)&&Ve(i[s])===e)return s;return-1}includes(e,...r){Ge(this);let i=xe(this),n=ze(i),a=Dr(r[0]);if(a===1/0)return!1;a<0&&(a+=n,a<0&&(a=0));let s=pi(e);for(let c=a;c<n;++c){let u=Ve(i[c]);if(s&&pi(u)||u===e)return!0}return!1}join(e){Ge(this);let r=xe(this),i=Vc(r);return _d(i,e)}toLocaleString(...e){Ge(this);let r=xe(this),i=Vc(r);return Md(i,...mn(e))}get[Bs](){if(fi(this))return"Float16Array"}};Tn(kt,"BYTES_PER_ELEMENT",{value:Vs});Tn(kt,pa,{});qc(kt,Hs);var va=kt.prototype;Tn(va,"BYTES_PER_ELEMENT",{value:Vs});Tn(va,vr,{value:va.values,writable:!0,configurable:!0});qc(va,yt);function df(t,e,...r){return Ve(qd(t,e,...mn(r)))}function Ys(t){return t instanceof Int8Array||t instanceof Uint8Array||t instanceof Uint8ClampedArray||t instanceof Int16Array||t instanceof Uint16Array||t instanceof Int32Array||t instanceof Uint32Array||t instanceof kt||t instanceof Float32Array||t instanceof Float64Array}var Ls=class extends te.Loader{constructor(e,r){super(r),this.parser=e}load(e,r,i,n){let a=new _s(this.manager);a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(this.withCredentials),a.load(e,s=>{try{r(this.parser(s))}catch(c){n!=null?n(c):console.error(c),this.manager.itemError(e)}},i,n)}};function ff(t){let e=t instanceof Int8Array?te.ByteType:t instanceof Uint8Array?te.UnsignedByteType:t instanceof Uint8ClampedArray?te.UnsignedByteType:t instanceof Int16Array?te.ShortType:t instanceof Uint16Array?te.UnsignedShortType:t instanceof Int32Array?te.IntType:t instanceof Uint32Array?te.UnsignedIntType:t instanceof kt?te.HalfFloatType:t instanceof Float32Array?te.FloatType:t instanceof Float64Array?te.FloatType:null;return kr(e!=null),e}var Ar=class extends te.Loader{constructor(e,r,i={},n){super(n),this.textureClass=e,this.parser=r,this.options={format:te.RGBAFormat,minFilter:te.LinearFilter,magFilter:te.LinearFilter,...i}}load(e,r,i,n){let a=new this.textureClass,s=new Ls(this.parser,this.manager);return s.setRequestHeader(this.requestHeader),s.setPath(this.path),s.setWithCredentials(this.withCredentials),s.load(e,c=>{a.image.data=c instanceof kt?new Uint16Array(c.buffer):c;let{width:u,height:m,depth:d,...p}=this.options;u!=null&&(a.image.width=u),m!=null&&(a.image.height=m),"depth"in a.image&&d!=null&&(a.image.depth=d),a.type=ff(c),Object.assign(a,p),a.needsUpdate=!0,r?.(a)},i,n),a}},$r=te.MathUtils.clamp,n1=te.MathUtils.euclideanModulo,a1=te.MathUtils.inverseLerp,Qs=te.MathUtils.lerp,Si=te.MathUtils.degToRad,s1=te.MathUtils.radToDeg,o1=te.MathUtils.isPowerOfTwo,c1=te.MathUtils.ceilPowerOfTwo,l1=te.MathUtils.floorPowerOfTwo,u1=te.MathUtils.normalize;function vl(t,e,r,i=0,n=1){return te.MathUtils.mapLinear(t,e,r,i,n)}function Al(t){return Math.min(Math.max(t,0),1)}function _e(t){return(e,r)=>{e instanceof te.Material?Object.defineProperty(e,r,{enumerable:!0,get(){return this.defines?.[t]!=null},set(i){i!==this[r]&&(i?(this.defines??(this.defines={}),this.defines[t]="1"):delete this.defines?.[t],this.needsUpdate=!0)}}):Object.defineProperty(e,r,{enumerable:!0,get(){return this.defines.has(t)},set(i){i!==this[r]&&(i?this.defines.set(t,"1"):this.defines.delete(t),this.setChanged())}})}}function Yc(t){return typeof t=="number"?Math.floor(t):typeof t=="string"?parseInt(t,10):typeof t=="boolean"?+t:0}function _r(t,{min:e=Number.MIN_SAFE_INTEGER,max:r=Number.MAX_SAFE_INTEGER}={}){return(i,n)=>{i instanceof te.Material?Object.defineProperty(i,n,{enumerable:!0,get(){let a=this.defines?.[t];return a!=null?Yc(a):0},set(a){let s=this[n];a!==s&&(this.defines??(this.defines={}),this.defines[t]=$r(a,e,r).toFixed(0),this.needsUpdate=!0)}}):Object.defineProperty(i,n,{enumerable:!0,get(){let a=this.defines.get(t);return a!=null?Yc(a):0},set(a){let s=this[n];a!==s&&(this.defines.set(t,$r(a,e,r).toFixed(0)),this.setChanged())}})}}function Qc(t){return typeof t=="number"?t:typeof t=="string"?parseFloat(t):typeof t=="boolean"?+t:0}function wa(t,{min:e=-1/0,max:r=1/0,precision:i=7}={}){return(n,a)=>{n instanceof te.Material?Object.defineProperty(n,a,{enumerable:!0,get(){let s=this.defines?.[t];return s!=null?Qc(s):0},set(s){let c=this[a];s!==c&&(this.defines??(this.defines={}),this.defines[t]=$r(s,e,r).toFixed(i),this.needsUpdate=!0)}}):Object.defineProperty(n,a,{enumerable:!0,get(){let s=this.defines.get(t);return s!=null?Qc(s):0},set(s){let c=this[a];s!==c&&(this.defines.set(t,$r(s,e,r).toFixed(i)),this.setChanged())}})}}function Xs(t,{validate:e}={}){return(r,i)=>{r instanceof te.Material?Object.defineProperty(r,i,{enumerable:!0,get(){return this.defines?.[t]},set(n){if(n!==this[i]){if(e?.(n)===!1){console.error(`Expression validation failed: ${n}`);return}this.defines??(this.defines={}),this.defines[t]=n,this.needsUpdate=!0}}}):Object.defineProperty(r,i,{enumerable:!0,get(){return this.defines.get(t)},set(n){if(n!==this[i]){if(e?.(n)===!1){console.error(`Expression validation failed: ${n}`);return}this.defines.set(t,n),this.setChanged()}}})}}function Zs(t,...e){let r={};for(let i=0;i<e.length;i+=2){let n=e[i],a=e[i+1];for(let s of a)r[s]={enumerable:!0,get:()=>n[s],set:c=>{n[s]=c}}}return Object.defineProperties(t,r),t}function Ks(t,e,r){let i={};for(let n of r)i[n]={enumerable:!0,get:()=>e.uniforms[n].value,set:a=>{e.uniforms[n].value=a}};return Object.defineProperties(t,i),t}var vi=class extends te.Loader{constructor(e={},r){super(r),this.options=e}load(e,r,i,n){let{width:a,height:s,depth:c}=this.options,u=new te.Data3DTexture(null,a,s,c),m=new hn(this.manager);return m.setRequestHeader(this.requestHeader),m.setPath(this.path),m.setWithCredentials(this.withCredentials),m.load(e,d=>{let{image:p}=d;u.image={data:p.data,width:a??p.width,height:s??p.height,depth:c??Math.sqrt(p.height)},u.type=d.type,u.format=d.format,u.colorSpace=d.colorSpace,u.needsUpdate=!0;try{r?.(u)}catch(R){n!=null?n(R):console.error(R),this.manager.itemError(e)}},i,n),u}},vn=class extends te.Loader{constructor(e={},r){super(r),this.options=e}load(e,r,i,n){let{width:a,height:s}=this.options,c=new te.DataTexture(null,a,s),u=new hn(this.manager);return u.setRequestHeader(this.requestHeader),u.setPath(this.path),u.setWithCredentials(this.withCredentials),u.load(e,m=>{let{image:d}=m;c.image={data:d.data,width:a??d.width,height:s??d.height},c.type=m.type,c.format=m.format,c.colorSpace=m.colorSpace,c.needsUpdate=!0;try{r?.(c)}catch(p){n!=null?n(p):console.error(p),this.manager.itemError(e)}},i,n),c}};var Xc=class Tl{constructor(e=0,r=0,i=0,n=0){this.west=e,this.south=r,this.east=i,this.north=n}get width(){let e=this.east;return e<this.west&&(e+=Math.PI*2),e-this.west}get height(){return this.north-this.south}set(e,r,i,n){return this.west=e,this.south=r,this.east=i,this.north=n,this}clone(){return new Tl(this.west,this.south,this.east,this.north)}copy(e){return this.west=e.west,this.south=e.south,this.east=e.east,this.north=e.north,this}equals(e){return e.west===this.west&&e.south===this.south&&e.east===this.east&&e.north===this.north}at(e,r,i=new Jt){return i.set(this.west+(this.east-this.west)*e,this.north+(this.south-this.north)*r)}fromArray(e,r=0){return this.west=e[r],this.south=e[r+1],this.east=e[r+2],this.north=e[r+3],this}toArray(e=[],r=0){return e[r]=this.west,e[r+1]=this.south,e[r+2]=this.east,e[r+3]=this.north,e}*[Symbol.iterator](){yield this.west,yield this.south,yield this.east,yield this.north}};Xc.MAX=new Xc(Jt.MIN_LONGITUDE,Jt.MIN_LATITUDE,Jt.MAX_LONGITUDE,Jt.MAX_LATITUDE);var mf=/^[ \t]*#include +"([\w\d./]+)"/gm;function er(t,e){return t.replace(mf,(r,i)=>{let n=i.split("/").reduce((a,s)=>typeof a!="string"&&a!=null?a[s]:void 0,e);if(typeof n!="string")throw new Error(`Could not find include for ${i}.`);return er(n,e)})}var ha;function pf(){if(ha!=null)return ha;let t=new Uint32Array([268435456]);return ha=new Uint8Array(t.buffer,t.byteOffset,t.byteLength)[0]===0,ha}function gf(t,e,r,i=!0){if(i===pf())return new e(t);let n=Object.assign(new DataView(t),{getFloat16(s,c){return df(this,s,c)}}),a=new e(n.byteLength/e.BYTES_PER_ELEMENT);for(let s=0,c=0;s<a.length;++s,c+=e.BYTES_PER_ELEMENT)a[s]=n[r](c,i);return a}var Sl=t=>new Uint8Array(t);var Ei=(t,e)=>gf(t,kt,"getFloat16",e);var vf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*(?:i\s*\+\+|\+\+\s*i)\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Af(t,e,r,i){let n="";for(let a=parseInt(e,10);a<parseInt(r,10);++a)n+=i.replace(/\[\s*i\s*\]/g,`[${a}]`).replace(/UNROLLED_LOOP_INDEX/g,`${a}`);return n}function ei(t){return t.replace(vf,Af)}var Tf=`// Reference: https://github.com/mrdoob/three.js/blob/r171/examples/jsm/csm/CSMShader.js

#ifndef SHADOW_CASCADE_COUNT
#error "SHADOW_CASCADE_COUNT macro must be defined."
#endif // SHADOW_CASCADE_COUNT

int getCascadeIndex(
  const mat4 viewMatrix,
  const vec3 worldPosition,
  const vec2 intervals[SHADOW_CASCADE_COUNT],
  const float near,
  const float far
) {
  vec4 viewPosition = viewMatrix * vec4(worldPosition, 1.0);
  float depth = viewZToOrthographicDepth(viewPosition.z, near, far);
  vec2 interval;
  #pragma unroll_loop_start
  for (int i = 0; i < 4; ++i) {
    #if UNROLLED_LOOP_INDEX < SHADOW_CASCADE_COUNT
    interval = intervals[i];
    if (depth >= interval.x && depth < interval.y) {
      return UNROLLED_LOOP_INDEX;
    }
    #endif // UNROLLED_LOOP_INDEX < SHADOW_CASCADE_COUNT
  }
  #pragma unroll_loop_end
  return SHADOW_CASCADE_COUNT - 1;
}

int getFadedCascadeIndex(
  const mat4 viewMatrix,
  const vec3 worldPosition,
  const vec2 intervals[SHADOW_CASCADE_COUNT],
  const float near,
  const float far,
  const float jitter
) {
  vec4 viewPosition = viewMatrix * vec4(worldPosition, 1.0);
  float depth = viewZToOrthographicDepth(viewPosition.z, near, far);

  vec2 interval;
  float intervalCenter;
  float closestEdge;
  float margin;
  int nextIndex = -1;
  int prevIndex = -1;
  float alpha;

  #pragma unroll_loop_start
  for (int i = 0; i < 4; ++i) {
    #if UNROLLED_LOOP_INDEX < SHADOW_CASCADE_COUNT
    interval = intervals[i];
    intervalCenter = (interval.x + interval.y) * 0.5;
    closestEdge = depth < intervalCenter ? interval.x : interval.y;
    margin = closestEdge * closestEdge * 0.5;
    interval += margin * vec2(-0.5, 0.5);

    #if UNROLLED_LOOP_INDEX < SHADOW_CASCADE_COUNT - 1
    if (depth >= interval.x && depth < interval.y) {
      prevIndex = nextIndex;
      nextIndex = UNROLLED_LOOP_INDEX;
      alpha = saturate(min(depth - interval.x, interval.y - depth) / margin);
    }
    #else // UNROLLED_LOOP_INDEX < SHADOW_CASCADE_COUNT - 1
    // Don't fade out the last cascade.
    if (depth >= interval.x) {
      prevIndex = nextIndex;
      nextIndex = UNROLLED_LOOP_INDEX;
      alpha = saturate((depth - interval.x) / margin);
    }
    #endif // UNROLLED_LOOP_INDEX < SHADOW_CASCADE_COUNT - 1
    #endif // UNROLLED_LOOP_INDEX < SHADOW_CASCADE_COUNT
  }
  #pragma unroll_loop_end

  return jitter <= alpha
    ? nextIndex
    : prevIndex;
}
`,Sf=`// cSpell:words logdepthbuf

#ifdef DEPTH_PACKING
float readDepthValue(const sampler2D depthBuffer, const vec2 uv) {
  #if DEPTH_PACKING == 3201
  return unpackRGBAToDepth(texture(depthBuffer, uv));
  #else // DEPTH_PACKING == 3201
  return texture(depthBuffer, uv).r;
  #endif // DEPTH_PACKING == 3201
}
#endif // DEPTH_PACKING

float reverseLogDepth(const float depth, const float near, const float far) {
  #if defined(USE_LOGDEPTHBUF) || defined(USE_LOGARITHMIC_DEPTH_BUFFER)
  float d = pow(2.0, depth * log2(far + 1.0)) - 1.0;
  float a = far / (far - near);
  float b = far * near / (near - far);
  return a + b / d;
  #else // defined(USE_LOGARITHMIC_DEPTH_BUFFER) || defined(USE_LOGARITHMIC_DEPTH_BUFFER)
  return depth;
  #endif // defined(USE_LOGARITHMIC_DEPTH_BUFFER) || defined(USE_LOGARITHMIC_DEPTH_BUFFER)
}

float linearizeDepth(const float depth, const float near, const float far) {
  float ndc = depth * 2.0 - 1.0;
  return 2.0 * near * far / (far + near - ndc * (far - near));
}
`,Ef=`float checker(const vec2 uv, const vec2 repeats) {
  vec2 c = floor(repeats * uv);
  float result = mod(c.x + c.y, 2.0);
  return sign(result);
}

float checker(const vec2 uv, const float repeats) {
  return checker(uv, vec2(repeats));
}
`,xf=`// Reference: https://advances.realtimerendering.com/s2014/index.html#_NEXT_GENERATION_POST

float interleavedGradientNoise(const vec2 coord) {
  const vec3 magic = vec3(0.06711056, 0.00583715, 52.9829189);
  return fract(magic.z * fract(dot(coord, magic.xy)));
}
`,wf=`#if !defined(saturate)
#define saturate(a) clamp(a, 0.0, 1.0)
#endif // !defined(saturate)

float remap(const float x, const float min1, const float max1, const float min2, const float max2) {
  return min2 + (x - min1) / (max1 - min1) * (max2 - min2);
}

vec2 remap(const vec2 x, const vec2 min1, const vec2 max1, const vec2 min2, const vec2 max2) {
  return min2 + (x - min1) / (max1 - min1) * (max2 - min2);
}

vec3 remap(const vec3 x, const vec3 min1, const vec3 max1, const vec3 min2, const vec3 max2) {
  return min2 + (x - min1) / (max1 - min1) * (max2 - min2);
}

vec4 remap(const vec4 x, const vec4 min1, const vec4 max1, const vec4 min2, const vec4 max2) {
  return min2 + (x - min1) / (max1 - min1) * (max2 - min2);
}

float remapClamped(
  const float x,
  const float min1,
  const float max1,
  const float min2,
  const float max2
) {
  return clamp(min2 + (x - min1) / (max1 - min1) * (max2 - min2), min2, max2);
}

vec2 remapClamped(
  const vec2 x,
  const vec2 min1,
  const vec2 max1,
  const vec2 min2,
  const vec2 max2
) {
  return clamp(min2 + (x - min1) / (max1 - min1) * (max2 - min2), min2, max2);
}

vec3 remapClamped(
  const vec3 x,
  const vec3 min1,
  const vec3 max1,
  const vec3 min2,
  const vec3 max2
) {
  return clamp(min2 + (x - min1) / (max1 - min1) * (max2 - min2), min2, max2);
}

vec4 remapClamped(
  const vec4 x,
  const vec4 min1,
  const vec4 max1,
  const vec4 min2,
  const vec4 max2
) {
  return clamp(min2 + (x - min1) / (max1 - min1) * (max2 - min2), min2, max2);
}

// Implicitly remap to 0 and 1
float remap(const float x, const float min1, const float max1) {
  return (x - min1) / (max1 - min1);
}

vec2 remap(const vec2 x, const vec2 min1, const vec2 max1) {
  return (x - min1) / (max1 - min1);
}

vec3 remap(const vec3 x, const vec3 min1, const vec3 max1) {
  return (x - min1) / (max1 - min1);
}

vec4 remap(const vec4 x, const vec4 min1, const vec4 max1) {
  return (x - min1) / (max1 - min1);
}

float remapClamped(const float x, const float min1, const float max1) {
  return saturate((x - min1) / (max1 - min1));
}

vec2 remapClamped(const vec2 x, const vec2 min1, const vec2 max1) {
  return saturate((x - min1) / (max1 - min1));
}

vec3 remapClamped(const vec3 x, const vec3 min1, const vec3 max1) {
  return saturate((x - min1) / (max1 - min1));
}

vec4 remapClamped(const vec4 x, const vec4 min1, const vec4 max1) {
  return saturate((x - min1) / (max1 - min1));
}
`,yf=`// Reference: https://jcgt.org/published/0003/02/01/paper.pdf

vec2 signNotZero(vec2 v) {
  return vec2(v.x >= 0.0 ? 1.0 : -1.0, v.y >= 0.0 ? 1.0 : -1.0);
}

vec2 packNormalToVec2(vec3 v) {
  vec2 p = v.xy * (1.0 / (abs(v.x) + abs(v.y) + abs(v.z)));
  return v.z <= 0.0
    ? (1.0 - abs(p.yx)) * signNotZero(p)
    : p;
}

vec3 unpackVec2ToNormal(vec2 e) {
  vec3 v = vec3(e.xy, 1.0 - abs(e.x) - abs(e.y));
  if (v.z < 0.0) {
    v.xy = (1.0 - abs(v.yx)) * signNotZero(v.xy);
  }
  return normalize(v);
}
`,Cf=`float raySphereFirstIntersection(
  const vec3 origin,
  const vec3 direction,
  const vec3 center,
  const float radius
) {
  vec3 a = origin - center;
  float b = 2.0 * dot(direction, a);
  float c = dot(a, a) - radius * radius;
  float discriminant = b * b - 4.0 * c;
  return discriminant < 0.0
    ? -1.0
    : (-b - sqrt(discriminant)) * 0.5;
}

float raySphereFirstIntersection(const vec3 origin, const vec3 direction, const float radius) {
  return raySphereFirstIntersection(origin, direction, vec3(0.0), radius);
}

vec4 raySphereFirstIntersection(
  const vec3 origin,
  const vec3 direction,
  const vec3 center,
  const vec4 radius
) {
  vec3 a = origin - center;
  float b = 2.0 * dot(direction, a);
  vec4 c = dot(a, a) - radius * radius;
  vec4 discriminant = b * b - 4.0 * c;
  vec4 mask = step(discriminant, vec4(0.0));
  return mix((-b - sqrt(max(vec4(0.0), discriminant))) * 0.5, vec4(-1.0), mask);
}

vec4 raySphereFirstIntersection(const vec3 origin, const vec3 direction, const vec4 radius) {
  return raySphereFirstIntersection(origin, direction, vec3(0.0), radius);
}

float raySphereSecondIntersection(
  const vec3 origin,
  const vec3 direction,
  const vec3 center,
  const float radius
) {
  vec3 a = origin - center;
  float b = 2.0 * dot(direction, a);
  float c = dot(a, a) - radius * radius;
  float discriminant = b * b - 4.0 * c;
  return discriminant < 0.0
    ? -1.0
    : (-b + sqrt(discriminant)) * 0.5;
}

float raySphereSecondIntersection(const vec3 origin, const vec3 direction, const float radius) {
  return raySphereSecondIntersection(origin, direction, vec3(0.0), radius);
}

vec4 raySphereSecondIntersection(
  const vec3 origin,
  const vec3 direction,
  const vec3 center,
  const vec4 radius
) {
  vec3 a = origin - center;
  float b = 2.0 * dot(direction, a);
  vec4 c = dot(a, a) - radius * radius;
  vec4 discriminant = b * b - 4.0 * c;
  vec4 mask = step(discriminant, vec4(0.0));
  return mix((-b + sqrt(max(vec4(0.0), discriminant))) * 0.5, vec4(-1.0), mask);
}

vec4 raySphereSecondIntersection(const vec3 origin, const vec3 direction, const vec4 radius) {
  return raySphereSecondIntersection(origin, direction, vec3(0.0), radius);
}

void raySphereIntersections(
  const vec3 origin,
  const vec3 direction,
  const vec3 center,
  const float radius,
  out float intersection1,
  out float intersection2
) {
  vec3 a = origin - center;
  float b = 2.0 * dot(direction, a);
  float c = dot(a, a) - radius * radius;
  float discriminant = b * b - 4.0 * c;
  if (discriminant < 0.0) {
    intersection1 = -1.0;
    intersection2 = -1.0;
    return;
  } else {
    float Q = sqrt(discriminant);
    intersection1 = (-b - Q) * 0.5;
    intersection2 = (-b + Q) * 0.5;
  }
}

void raySphereIntersections(
  const vec3 origin,
  const vec3 direction,
  const float radius,
  out float intersection1,
  out float intersection2
) {
  raySphereIntersections(origin, direction, vec3(0.0), radius, intersection1, intersection2);
}

void raySphereIntersections(
  const vec3 origin,
  const vec3 direction,
  const vec3 center,
  const vec4 radius,
  out vec4 intersection1,
  out vec4 intersection2
) {
  vec3 a = origin - center;
  float b = 2.0 * dot(direction, a);
  vec4 c = dot(a, a) - radius * radius;
  vec4 discriminant = b * b - 4.0 * c;
  vec4 mask = step(discriminant, vec4(0.0));
  vec4 Q = sqrt(max(vec4(0.0), discriminant));
  intersection1 = mix((-b - Q) * 0.5, vec4(-1.0), mask);
  intersection2 = mix((-b + Q) * 0.5, vec4(-1.0), mask);
}

void raySphereIntersections(
  const vec3 origin,
  const vec3 direction,
  const vec4 radius,
  out vec4 intersection1,
  out vec4 intersection2
) {
  raySphereIntersections(origin, direction, vec3(0.0), radius, intersection1, intersection2);
}
`,Df=`vec3 screenToView(
  const vec2 uv,
  const float depth,
  const float viewZ,
  const mat4 projectionMatrix,
  const mat4 inverseProjectionMatrix
) {
  vec4 clip = vec4(vec3(uv, depth) * 2.0 - 1.0, 1.0);
  float clipW = projectionMatrix[2][3] * viewZ + projectionMatrix[3][3];
  clip *= clipW;
  return (inverseProjectionMatrix * clip).xyz;
}
`,Rf=`// A fifth-order polynomial approximation of Turbo color map.
// See: https://observablehq.com/@mbostock/turbo
// prettier-ignore
vec3 turbo(const float x) {
  float r = 0.1357 + x * (4.5974 - x * (42.3277 - x * (130.5887 - x * (150.5666 - x * 58.1375))));
  float g = 0.0914 + x * (2.1856 + x * (4.8052 - x * (14.0195 - x * (4.2109 + x * 2.7747))));
  float b = 0.1067 + x * (12.5925 - x * (60.1097 - x * (109.0745 - x * (88.5066 - x * 26.8183))));
  return vec3(r, g, b);
}
`,_f=`// Reference: https://www.gamedev.net/tutorials/programming/graphics/contact-hardening-soft-shadows-made-fast-r4906/

vec2 vogelDisk(const int index, const int sampleCount, const float phi) {
  const float goldenAngle = 2.39996322972865332;
  float r = sqrt(float(index) + 0.5) / sqrt(float(sampleCount));
  float theta = float(index) * goldenAngle + phi;
  return r * vec2(cos(theta), sin(theta));
}
`,ya=Tf,Ca=Sf,El=Ef,Da=xf,xi=wf,xl=yf,wi=Cf,wl=Df,js=Rf,Ra=_f;var qs=z(H(),1),yl="eac103980f20c0956f2d3215833e73514be08462",If=`https://media.githubusercontent.com/media/takram-design-engineering/three-geospatial/${yl}/packages/atmosphere/assets`,Mf=`https://media.githubusercontent.com/media/takram-design-engineering/three-geospatial/${yl}/packages/atmosphere/assets/stars.bin`,yi=64,Ci=16,Sn=32,En=128,xn=32,wn=8,Js=wn*xn,$s=En,eo=Sn,Di=256,Ri=64,_i=1/1e3;var Pf=new qs.Vector3;function ti(t,e,r,i){let n=r.projectOnSurface(t,Pf);return n!=null?r.getOsculatingSphereCenter(n,e,i).negate():i.setScalar(0)}var bf=typeof window<"u"&&window.requestIdleCallback!=null?window.requestIdleCallback:function(t,e={}){let r=e.timeout??1,i=performance.now();return setTimeout(()=>{t({get didTimeout(){return e.timeout!=null?!1:performance.now()-i-1>r},timeRemaining(){return Math.max(0,1+(performance.now()-i))}})},1)};var Ii=`// Based on: https://github.com/ebruneton/precomputed_atmospheric_scattering/blob/master/atmosphere/functions.glsl

/**
 * Copyright (c) 2017 Eric Bruneton
 * All rights reserved.
 *
 * Redistribution and use in source and binary forms, with or without
 * modification, are permitted provided that the following conditions
 * are met:
 * 1. Redistributions of source code must retain the above copyright
 *    notice, this list of conditions and the following disclaimer.
 * 2. Redistributions in binary form must reproduce the above copyright
 *    notice, this list of conditions and the following disclaimer in the
 *    documentation and/or other materials provided with the distribution.
 * 3. Neither the name of the copyright holders nor the names of its
 *    contributors may be used to endorse or promote products derived from
 *    this software without specific prior written permission.
 *
 * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
 * AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
 * IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
 * ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER OR CONTRIBUTORS BE
 * LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR
 * CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
 * SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS
 * INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN
 * CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
 * ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF
 * THE POSSIBILITY OF SUCH DAMAGE.
 *
 * Precomputed Atmospheric Scattering
 * Copyright (c) 2008 INRIA
 * All rights reserved.
 *
 * Redistribution and use in source and binary forms, with or without
 * modification, are permitted provided that the following conditions
 * are met:
 * 1. Redistributions of source code must retain the above copyright
 *    notice, this list of conditions and the following disclaimer.
 * 2. Redistributions in binary form must reproduce the above copyright
 *    notice, this list of conditions and the following disclaimer in the
 *    documentation and/or other materials provided with the distribution.
 * 3. Neither the name of the copyright holders nor the names of its
 *    contributors may be used to endorse or promote products derived from
 *    this software without specific prior written permission.
 *
 * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
 * AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
 * IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
 * ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER OR CONTRIBUTORS BE
 * LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR
 * CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
 * SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS
 * INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN
 * CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
 * ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF
 * THE POSSIBILITY OF SUCH DAMAGE.
 */

Number ClampCosine(const Number mu) {
  return clamp(mu, Number(-1.0), Number(1.0));
}

Length ClampDistance(const Length d) {
  return max(d, 0.0 * m);
}

Length ClampRadius(const AtmosphereParameters atmosphere, const Length r) {
  return clamp(r, atmosphere.bottom_radius, atmosphere.top_radius);
}

Length SafeSqrt(const Area a) {
  return sqrt(max(a, 0.0 * m2));
}

Length DistanceToTopAtmosphereBoundary(const AtmosphereParameters atmosphere,
    const Length r, const Number mu) {
  assert(r <= atmosphere.top_radius);
  assert(mu >= -1.0 && mu <= 1.0);
  Area discriminant = r * r * (mu * mu - 1.0) +
      atmosphere.top_radius * atmosphere.top_radius;
  return ClampDistance(-r * mu + SafeSqrt(discriminant));
}

Length DistanceToBottomAtmosphereBoundary(const AtmosphereParameters atmosphere,
    const Length r, const Number mu) {
  assert(r >= atmosphere.bottom_radius);
  assert(mu >= -1.0 && mu <= 1.0);
  Area discriminant = r * r * (mu * mu - 1.0) +
      atmosphere.bottom_radius * atmosphere.bottom_radius;
  return ClampDistance(-r * mu - SafeSqrt(discriminant));
}

bool RayIntersectsGround(const AtmosphereParameters atmosphere,
    const Length r, const Number mu) {
  assert(r >= atmosphere.bottom_radius);
  assert(mu >= -1.0 && mu <= 1.0);
  return mu < 0.0 && r * r * (mu * mu - 1.0) +
      atmosphere.bottom_radius * atmosphere.bottom_radius >= 0.0 * m2;
}

Number GetTextureCoordFromUnitRange(const Number x, const int texture_size) {
  return 0.5 / Number(texture_size) + x * (1.0 - 1.0 / Number(texture_size));
}

vec2 GetTransmittanceTextureUvFromRMu(const AtmosphereParameters atmosphere,
    const Length r, const Number mu) {
  assert(r >= atmosphere.bottom_radius && r <= atmosphere.top_radius);
  assert(mu >= -1.0 && mu <= 1.0);
  // Distance to top atmosphere boundary for a horizontal ray at ground level.
  Length H = sqrt(atmosphere.top_radius * atmosphere.top_radius -
      atmosphere.bottom_radius * atmosphere.bottom_radius);
  // Distance to the horizon.
  Length rho =
      SafeSqrt(r * r - atmosphere.bottom_radius * atmosphere.bottom_radius);
  // Distance to the top atmosphere boundary for the ray (r,mu), and its minimum
  // and maximum values over all mu - obtained for (r,1) and (r,mu_horizon).
  Length d = DistanceToTopAtmosphereBoundary(atmosphere, r, mu);
  Length d_min = atmosphere.top_radius - r;
  Length d_max = rho + H;
  Number x_mu = (d - d_min) / (d_max - d_min);
  Number x_r = rho / H;
  return vec2(GetTextureCoordFromUnitRange(x_mu, TRANSMITTANCE_TEXTURE_WIDTH),
              GetTextureCoordFromUnitRange(x_r, TRANSMITTANCE_TEXTURE_HEIGHT));
}

DimensionlessSpectrum GetTransmittanceToTopAtmosphereBoundary(
    const AtmosphereParameters atmosphere,
    const TransmittanceTexture transmittance_texture,
    const Length r, const Number mu) {
  assert(r >= atmosphere.bottom_radius && r <= atmosphere.top_radius);
  vec2 uv = GetTransmittanceTextureUvFromRMu(atmosphere, r, mu);
  // @shotamatsuda: Added for the precomputation stage in half-float precision.
  #ifdef TRANSMITTANCE_PRECISION_LOG
  // Manually interpolate the transmittance instead of the optical depth.
  const vec2 size = vec2(TRANSMITTANCE_TEXTURE_WIDTH, TRANSMITTANCE_TEXTURE_HEIGHT);
  const vec3 texel_size = vec3(1.0 / size, 0.0);
  vec2 coord = (uv * size) - 0.5;
  vec2 i = (floor(coord) + 0.5) * texel_size.xy;
  vec2 f = fract(coord);
  vec4 t1 = exp(-texture(transmittance_texture, i));
  vec4 t2 = exp(-texture(transmittance_texture, i + texel_size.xz));
  vec4 t3 = exp(-texture(transmittance_texture, i + texel_size.zy));
  vec4 t4 = exp(-texture(transmittance_texture, i + texel_size.xy));
  return DimensionlessSpectrum(mix(mix(t1, t2, f.x), mix(t3, t4, f.x), f.y));
  #else // TRANSMITTANCE_PRECISION_LOG
  return DimensionlessSpectrum(texture(transmittance_texture, uv));
  #endif // TRANSMITTANCE_PRECISION_LOG
}

DimensionlessSpectrum GetTransmittance(
    const AtmosphereParameters atmosphere,
    const TransmittanceTexture transmittance_texture,
    const Length r, const Number mu, const Length d,
    const bool ray_r_mu_intersects_ground) {
  assert(r >= atmosphere.bottom_radius && r <= atmosphere.top_radius);
  assert(mu >= -1.0 && mu <= 1.0);
  assert(d >= 0.0 * m);

  Length r_d = ClampRadius(atmosphere, sqrt(d * d + 2.0 * r * mu * d + r * r));
  Number mu_d = ClampCosine((r * mu + d) / r_d);

  if (ray_r_mu_intersects_ground) {
    return min(
        GetTransmittanceToTopAtmosphereBoundary(
            atmosphere, transmittance_texture, r_d, -mu_d) /
        GetTransmittanceToTopAtmosphereBoundary(
            atmosphere, transmittance_texture, r, -mu),
        DimensionlessSpectrum(1.0));
  } else {
    return min(
        GetTransmittanceToTopAtmosphereBoundary(
            atmosphere, transmittance_texture, r, mu) /
        GetTransmittanceToTopAtmosphereBoundary(
            atmosphere, transmittance_texture, r_d, mu_d),
        DimensionlessSpectrum(1.0));
  }
}

DimensionlessSpectrum GetTransmittanceToSun(
    const AtmosphereParameters atmosphere,
    const TransmittanceTexture transmittance_texture,
    const Length r, const Number mu_s) {
  Number sin_theta_h = atmosphere.bottom_radius / r;
  Number cos_theta_h = -sqrt(max(1.0 - sin_theta_h * sin_theta_h, 0.0));
  return GetTransmittanceToTopAtmosphereBoundary(
          atmosphere, transmittance_texture, r, mu_s) *
      smoothstep(-sin_theta_h * atmosphere.sun_angular_radius / rad,
                 sin_theta_h * atmosphere.sun_angular_radius / rad,
                 mu_s - cos_theta_h);
}

InverseSolidAngle RayleighPhaseFunction(const Number nu) {
  InverseSolidAngle k = 3.0 / (16.0 * PI * sr);
  return k * (1.0 + nu * nu);
}

InverseSolidAngle MiePhaseFunction(const Number g, const Number nu) {
  InverseSolidAngle k = 3.0 / (8.0 * PI * sr) * (1.0 - g * g) / (2.0 + g * g);
  return k * (1.0 + nu * nu) / pow(1.0 + g * g - 2.0 * g * nu, 1.5);
}

vec4 GetScatteringTextureUvwzFromRMuMuSNu(const AtmosphereParameters atmosphere,
    const Length r, const Number mu, const Number mu_s, const Number nu,
    const bool ray_r_mu_intersects_ground) {
  assert(r >= atmosphere.bottom_radius && r <= atmosphere.top_radius);
  assert(mu >= -1.0 && mu <= 1.0);
  assert(mu_s >= -1.0 && mu_s <= 1.0);
  assert(nu >= -1.0 && nu <= 1.0);

  // Distance to top atmosphere boundary for a horizontal ray at ground level.
  Length H = sqrt(atmosphere.top_radius * atmosphere.top_radius -
      atmosphere.bottom_radius * atmosphere.bottom_radius);
  // Distance to the horizon.
  Length rho =
      SafeSqrt(r * r - atmosphere.bottom_radius * atmosphere.bottom_radius);
  Number u_r = GetTextureCoordFromUnitRange(rho / H, SCATTERING_TEXTURE_R_SIZE);

  // Discriminant of the quadratic equation for the intersections of the ray
  // (r,mu) with the ground (see RayIntersectsGround).
  Length r_mu = r * mu;
  Area discriminant =
      r_mu * r_mu - r * r + atmosphere.bottom_radius * atmosphere.bottom_radius;
  Number u_mu;
  if (ray_r_mu_intersects_ground) {
    // Distance to the ground for the ray (r,mu), and its minimum and maximum
    // values over all mu - obtained for (r,-1) and (r,mu_horizon).
    Length d = -r_mu - SafeSqrt(discriminant);
    Length d_min = r - atmosphere.bottom_radius;
    Length d_max = rho;
    u_mu = 0.5 - 0.5 * GetTextureCoordFromUnitRange(d_max == d_min ? 0.0 :
        (d - d_min) / (d_max - d_min), SCATTERING_TEXTURE_MU_SIZE / 2);
  } else {
    // Distance to the top atmosphere boundary for the ray (r,mu), and its
    // minimum and maximum values over all mu - obtained for (r,1) and
    // (r,mu_horizon).
    Length d = -r_mu + SafeSqrt(discriminant + H * H);
    Length d_min = atmosphere.top_radius - r;
    Length d_max = rho + H;
    u_mu = 0.5 + 0.5 * GetTextureCoordFromUnitRange(
        (d - d_min) / (d_max - d_min), SCATTERING_TEXTURE_MU_SIZE / 2);
  }

  Length d = DistanceToTopAtmosphereBoundary(
      atmosphere, atmosphere.bottom_radius, mu_s);
  Length d_min = atmosphere.top_radius - atmosphere.bottom_radius;
  Length d_max = H;
  Number a = (d - d_min) / (d_max - d_min);
  Length D = DistanceToTopAtmosphereBoundary(
      atmosphere, atmosphere.bottom_radius, atmosphere.mu_s_min);
  Number A = (D - d_min) / (d_max - d_min);
  // An ad-hoc function equal to 0 for mu_s = mu_s_min (because then d = D and
  // thus a = A), equal to 1 for mu_s = 1 (because then d = d_min and thus
  // a = 0), and with a large slope around mu_s = 0, to get more texture
  // samples near the horizon.
  Number u_mu_s = GetTextureCoordFromUnitRange(
      max(1.0 - a / A, 0.0) / (1.0 + a), SCATTERING_TEXTURE_MU_S_SIZE);

  Number u_nu = (nu + 1.0) / 2.0;
  return vec4(u_nu, u_mu_s, u_mu, u_r);
}

vec2 GetIrradianceTextureUvFromRMuS(const AtmosphereParameters atmosphere,
    const Length r, const Number mu_s) {
  assert(r >= atmosphere.bottom_radius && r <= atmosphere.top_radius);
  assert(mu_s >= -1.0 && mu_s <= 1.0);
  Number x_r = (r - atmosphere.bottom_radius) /
      (atmosphere.top_radius - atmosphere.bottom_radius);
  Number x_mu_s = mu_s * 0.5 + 0.5;
  return vec2(GetTextureCoordFromUnitRange(x_mu_s, IRRADIANCE_TEXTURE_WIDTH),
              GetTextureCoordFromUnitRange(x_r, IRRADIANCE_TEXTURE_HEIGHT));
}

IrradianceSpectrum GetIrradiance(
    const AtmosphereParameters atmosphere,
    const IrradianceTexture irradiance_texture,
    const Length r, const Number mu_s) {
  vec2 uv = GetIrradianceTextureUvFromRMuS(atmosphere, r, mu_s);
  return IrradianceSpectrum(texture(irradiance_texture, uv));
}
`,Mi=`// Based on: https://github.com/ebruneton/precomputed_atmospheric_scattering/blob/master/atmosphere/definitions.glsl

/**
 * Copyright (c) 2017 Eric Bruneton
 * All rights reserved.
 *
 * Redistribution and use in source and binary forms, with or without
 * modification, are permitted provided that the following conditions
 * are met:
 * 1. Redistributions of source code must retain the above copyright
 *    notice, this list of conditions and the following disclaimer.
 * 2. Redistributions in binary form must reproduce the above copyright
 *    notice, this list of conditions and the following disclaimer in the
 *    documentation and/or other materials provided with the distribution.
 * 3. Neither the name of the copyright holders nor the names of its
 *    contributors may be used to endorse or promote products derived from
 *    this software without specific prior written permission.
 *
 * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
 * AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
 * IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
 * ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER OR CONTRIBUTORS BE
 * LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR
 * CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
 * SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS
 * INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN
 * CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
 * ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF
 * THE POSSIBILITY OF SUCH DAMAGE.
 */

#define assert(x)

#define Length float
#define Wavelength float
#define Angle float
#define SolidAngle float
#define Power float
#define LuminousPower float

#define Number float
#define InverseLength float
#define Area float
#define Volume float
#define NumberDensity float
#define Irradiance float
#define Radiance float
#define SpectralPower float
#define SpectralIrradiance float
#define SpectralRadiance float
#define SpectralRadianceDensity float
#define ScatteringCoefficient float
#define InverseSolidAngle float
#define LuminousIntensity float
#define Luminance float
#define Illuminance float

// A generic function from Wavelength to some other type.
#define AbstractSpectrum vec3
// A function from Wavelength to Number.
#define DimensionlessSpectrum vec3
// A function from Wavelength to SpectralPower.
#define PowerSpectrum vec3
// A function from Wavelength to SpectralIrradiance.
#define IrradianceSpectrum vec3
// A function from Wavelength to SpectralRadiance.
#define RadianceSpectrum vec3
// A function from Wavelength to SpectralRadianceDensity.
#define RadianceDensitySpectrum vec3
// A function from Wavelength to ScatteringCoefficient.
#define ScatteringSpectrum vec3

// A position in 3D (3 length values).
#define Position vec3
// A unit direction vector in 3D (3 unit-less values).
#define Direction vec3
// A vector of 3 luminance values.
#define Luminance3 vec3
// A vector of 3 illuminance values.
#define Illuminance3 vec3

#define TransmittanceTexture sampler2D
#define AbstractScatteringTexture sampler3D
#define ReducedScatteringTexture sampler3D
#define ScatteringTexture sampler3D
#define ScatteringDensityTexture sampler3D
#define IrradianceTexture sampler2D

const Length m = 1.0;
const Wavelength nm = 1.0;
const Angle rad = 1.0;
const SolidAngle sr = 1.0;
const Power watt = 1.0;
const LuminousPower lm = 1.0;

#if !defined(PI)
const float PI = 3.14159265358979323846;
#endif // !defined(PI)

const Length km = 1000.0 * m;
const Area m2 = m * m;
const Volume m3 = m * m * m;
const Angle pi = PI * rad;
const Angle deg = pi / 180.0;
const Irradiance watt_per_square_meter = watt / m2;
const Radiance watt_per_square_meter_per_sr = watt / (m2 * sr);
const SpectralIrradiance watt_per_square_meter_per_nm = watt / (m2 * nm);
const SpectralRadiance watt_per_square_meter_per_sr_per_nm = watt / (m2 * sr * nm);
const SpectralRadianceDensity watt_per_cubic_meter_per_sr_per_nm = watt / (m3 * sr * nm);
const LuminousIntensity cd = lm / sr;
const LuminousIntensity kcd = 1000.0 * cd;
const Luminance cd_per_square_meter = cd / m2;
const Luminance kcd_per_square_meter = kcd / m2;

struct DensityProfileLayer {
  Length width;
  Number exp_term;
  InverseLength exp_scale;
  InverseLength linear_term;
  Number constant_term;
};

struct DensityProfile {
  DensityProfileLayer layers[2];
};

// See AtmosphereParameter.ts for further details.
struct AtmosphereParameters {
  IrradianceSpectrum solar_irradiance;
  Angle sun_angular_radius;
  Length bottom_radius;
  Length top_radius;
  DensityProfile rayleigh_density;
  ScatteringSpectrum rayleigh_scattering;
  DensityProfile mie_density;
  ScatteringSpectrum mie_scattering;
  ScatteringSpectrum mie_extinction;
  Number mie_phase_function_g;
  DensityProfile absorption_density;
  ScatteringSpectrum absorption_extinction;
  DimensionlessSpectrum ground_albedo;
  Number mu_s_min;
};
`,Pi=`// Based on: https://github.com/ebruneton/precomputed_atmospheric_scattering/blob/master/atmosphere/functions.glsl

/**
 * Copyright (c) 2017 Eric Bruneton
 * All rights reserved.
 *
 * Redistribution and use in source and binary forms, with or without
 * modification, are permitted provided that the following conditions
 * are met:
 * 1. Redistributions of source code must retain the above copyright
 *    notice, this list of conditions and the following disclaimer.
 * 2. Redistributions in binary form must reproduce the above copyright
 *    notice, this list of conditions and the following disclaimer in the
 *    documentation and/or other materials provided with the distribution.
 * 3. Neither the name of the copyright holders nor the names of its
 *    contributors may be used to endorse or promote products derived from
 *    this software without specific prior written permission.
 *
 * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
 * AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
 * IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
 * ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER OR CONTRIBUTORS BE
 * LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR
 * CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
 * SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS
 * INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN
 * CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
 * ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF
 * THE POSSIBILITY OF SUCH DAMAGE.
 *
 * Precomputed Atmospheric Scattering
 * Copyright (c) 2008 INRIA
 * All rights reserved.
 *
 * Redistribution and use in source and binary forms, with or without
 * modification, are permitted provided that the following conditions
 * are met:
 * 1. Redistributions of source code must retain the above copyright
 *    notice, this list of conditions and the following disclaimer.
 * 2. Redistributions in binary form must reproduce the above copyright
 *    notice, this list of conditions and the following disclaimer in the
 *    documentation and/or other materials provided with the distribution.
 * 3. Neither the name of the copyright holders nor the names of its
 *    contributors may be used to endorse or promote products derived from
 *    this software without specific prior written permission.
 *
 * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
 * AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
 * IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
 * ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER OR CONTRIBUTORS BE
 * LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR
 * CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
 * SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS
 * INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN
 * CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
 * ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF
 * THE POSSIBILITY OF SUCH DAMAGE.
 */

#ifdef COMBINED_SCATTERING_TEXTURES
vec3 GetExtrapolatedSingleMieScattering(
    const AtmosphereParameters atmosphere, const vec4 scattering) {
  // Algebraically this can never be negative, but rounding errors can produce
  // that effect for sufficiently short view rays.
  // @shotamatsuda: Avoid division by infinitesimal values.
  // See https://github.com/takram-design-engineering/three-geospatial/issues/47
  if (scattering.r < 1e-5) {
    return vec3(0.0);
  }
  return scattering.rgb * scattering.a / scattering.r *
	    (atmosphere.rayleigh_scattering.r / atmosphere.mie_scattering.r) *
	    (atmosphere.mie_scattering / atmosphere.rayleigh_scattering);
}
#endif // COMBINED_SCATTERING_TEXTURES

IrradianceSpectrum GetCombinedScattering(
    const AtmosphereParameters atmosphere,
    const ReducedScatteringTexture scattering_texture,
    const ReducedScatteringTexture single_mie_scattering_texture,
    const Length r, const Number mu, const Number mu_s, const Number nu,
    const bool ray_r_mu_intersects_ground,
    out IrradianceSpectrum single_mie_scattering) {
  vec4 uvwz = GetScatteringTextureUvwzFromRMuMuSNu(
      atmosphere, r, mu, mu_s, nu, ray_r_mu_intersects_ground);
  Number tex_coord_x = uvwz.x * Number(SCATTERING_TEXTURE_NU_SIZE - 1);
  Number tex_x = floor(tex_coord_x);
  Number lerp = tex_coord_x - tex_x;
  vec3 uvw0 = vec3((tex_x + uvwz.y) / Number(SCATTERING_TEXTURE_NU_SIZE),
      uvwz.z, uvwz.w);
  vec3 uvw1 = vec3((tex_x + 1.0 + uvwz.y) / Number(SCATTERING_TEXTURE_NU_SIZE),
      uvwz.z, uvwz.w);
#ifdef COMBINED_SCATTERING_TEXTURES
  vec4 combined_scattering =
      texture(scattering_texture, uvw0) * (1.0 - lerp) +
      texture(scattering_texture, uvw1) * lerp;
  IrradianceSpectrum scattering = IrradianceSpectrum(combined_scattering);
  single_mie_scattering =
      GetExtrapolatedSingleMieScattering(atmosphere, combined_scattering);
#else // COMBINED_SCATTERING_TEXTURES
  IrradianceSpectrum scattering = IrradianceSpectrum(
      texture(scattering_texture, uvw0) * (1.0 - lerp) +
      texture(scattering_texture, uvw1) * lerp);
  single_mie_scattering = IrradianceSpectrum(
      texture(single_mie_scattering_texture, uvw0) * (1.0 - lerp) +
      texture(single_mie_scattering_texture, uvw1) * lerp);
#endif // COMBINED_SCATTERING_TEXTURES
  return scattering;
}

// @shotamatsuda: Added for reading higher-order scattering texture.
#ifdef HAS_HIGHER_ORDER_SCATTERING_TEXTURE
IrradianceSpectrum GetScattering(
    const AtmosphereParameters atmosphere,
    const ReducedScatteringTexture scattering_texture,
    const Length r, const Number mu, const Number mu_s, const Number nu,
    const bool ray_r_mu_intersects_ground) {
  vec4 uvwz = GetScatteringTextureUvwzFromRMuMuSNu(
      atmosphere, r, mu, mu_s, nu, ray_r_mu_intersects_ground);
  Number tex_coord_x = uvwz.x * Number(SCATTERING_TEXTURE_NU_SIZE - 1);
  Number tex_x = floor(tex_coord_x);
  Number lerp = tex_coord_x - tex_x;
  vec3 uvw0 = vec3((tex_x + uvwz.y) / Number(SCATTERING_TEXTURE_NU_SIZE),
      uvwz.z, uvwz.w);
  vec3 uvw1 = vec3((tex_x + 1.0 + uvwz.y) / Number(SCATTERING_TEXTURE_NU_SIZE),
      uvwz.z, uvwz.w);
  IrradianceSpectrum scattering = IrradianceSpectrum(
      texture(scattering_texture, uvw0) * (1.0 - lerp) +
      texture(scattering_texture, uvw1) * lerp);
  return scattering;
}
#endif // HAS_HIGHER_ORDER_SCATTERING_TEXTURE

RadianceSpectrum GetSkyRadiance(
    const AtmosphereParameters atmosphere,
    const TransmittanceTexture transmittance_texture,
    const ReducedScatteringTexture scattering_texture,
    const ReducedScatteringTexture single_mie_scattering_texture,
    Position camera, const Direction view_ray, const Length shadow_length,
    const Direction sun_direction,
    out DimensionlessSpectrum transmittance) {
  // Compute the distance to the top atmosphere boundary along the view ray,
  // assuming the viewer is in space (or NaN if the view ray does not intersect
  // the atmosphere).
  Length r = length(camera);
  Length rmu = dot(camera, view_ray);
  // @shotamatsuda: Use SafeSqrt instead.
  // See: https://github.com/takram-design-engineering/three-geospatial/pull/26
  Length distance_to_top_atmosphere_boundary = -rmu -
      SafeSqrt(rmu * rmu - r * r +
          atmosphere.top_radius * atmosphere.top_radius);
  // If the viewer is in space and the view ray intersects the atmosphere, move
  // the viewer to the top atmosphere boundary (along the view ray):
  if (distance_to_top_atmosphere_boundary > 0.0 * m) {
    camera = camera + view_ray * distance_to_top_atmosphere_boundary;
    r = atmosphere.top_radius;
    rmu += distance_to_top_atmosphere_boundary;
  } else if (r > atmosphere.top_radius) {
    // If the view ray does not intersect the atmosphere, simply return 0.
    transmittance = DimensionlessSpectrum(1.0);
    return RadianceSpectrum(0.0 * watt_per_square_meter_per_sr_per_nm);
  }
  // Compute the r, mu, mu_s and nu parameters needed for the texture lookups.
  Number mu = rmu / r;
  Number mu_s = dot(camera, sun_direction) / r;
  Number nu = dot(view_ray, sun_direction);

  // @shotamatsuda: For rendering points below the bottom atmosphere.
  #ifdef GROUND
  bool ray_r_mu_intersects_ground = RayIntersectsGround(atmosphere, r, mu);
  #else // GROUND
  bool ray_r_mu_intersects_ground = false;
  #endif // GROUND

  transmittance = ray_r_mu_intersects_ground ? DimensionlessSpectrum(0.0) :
      GetTransmittanceToTopAtmosphereBoundary(
          atmosphere, transmittance_texture, r, mu);
  IrradianceSpectrum single_mie_scattering;
  IrradianceSpectrum scattering;
  if (shadow_length == 0.0 * m) {
    scattering = GetCombinedScattering(
        atmosphere, scattering_texture, single_mie_scattering_texture,
        r, mu, mu_s, nu, ray_r_mu_intersects_ground,
        single_mie_scattering);
  } else {
    // Case of light shafts (shadow_length is the total length noted l in our
    // paper): we omit the scattering between the camera and the point at
    // distance l, by implementing Eq. (18) of the paper (shadow_transmittance
    // is the T(x,x_s) term, scattering is the S|x_s=x+lv term).
    Length d = shadow_length;
    Length r_p =
        ClampRadius(atmosphere, sqrt(d * d + 2.0 * r * mu * d + r * r));
    Number mu_p = (r * mu + d) / r_p;
    Number mu_s_p = (r * mu_s + d * nu) / r_p;

    scattering = GetCombinedScattering(
        atmosphere, scattering_texture, single_mie_scattering_texture,
        r_p, mu_p, mu_s_p, nu, ray_r_mu_intersects_ground,
        single_mie_scattering);
    DimensionlessSpectrum shadow_transmittance =
        GetTransmittance(atmosphere, transmittance_texture,
            r, mu, shadow_length, ray_r_mu_intersects_ground);
    // @shotamatsuda: Occlude only single Rayleigh scattering by the shadow.
#ifdef HAS_HIGHER_ORDER_SCATTERING_TEXTURE
    IrradianceSpectrum higher_order_scattering = GetScattering(
        atmosphere, higher_order_scattering_texture,
        r_p, mu_p, mu_s_p, nu, ray_r_mu_intersects_ground);
    IrradianceSpectrum single_scattering = scattering - higher_order_scattering;
    scattering = single_scattering * shadow_transmittance + higher_order_scattering;
#else // HAS_HIGHER_ORDER_SCATTERING_TEXTURE
    scattering = scattering * shadow_transmittance;
#endif // HAS_HIGHER_ORDER_SCATTERING_TEXTURE
    single_mie_scattering = single_mie_scattering * shadow_transmittance;
  }
  return scattering * RayleighPhaseFunction(nu) + single_mie_scattering *
      MiePhaseFunction(atmosphere.mie_phase_function_g, nu);
}

// @shotamatsuda: Returns the point on the ray closest to the origin.
vec3 ClosestPointOnRay(const Position camera, const Position point) {
  Position ray = point - camera;
  Number t = clamp(-dot(camera, ray) / dot(ray, ray), 0.0, 1.0);
  return camera + t * ray;
}

vec2 RaySphereIntersections(
    const Position camera, const Direction direction, const Length radius) {
  float b = 2.0 * dot(direction, camera);
  float c = dot(camera, camera) - radius * radius;
  float discriminant = b * b - 4.0 * c;
  float Q = sqrt(discriminant);
  return vec2(-b - Q, -b + Q) * 0.5;
}

// @shotamatsuda: Clip the view ray at the bottom atmosphere boundary.
bool ClipAtBottomAtmosphere(
    const AtmosphereParameters atmosphere,
    const Direction view_ray, inout Position camera, inout Position point) {
  const Length eps = 0.0;
  Length bottom_radius = atmosphere.bottom_radius + eps;
  Length r_camera = length(camera);
  Length r_point = length(point);
  bool camera_below = r_camera < bottom_radius;
  bool point_below = r_point < bottom_radius;

  vec2 t = RaySphereIntersections(camera, view_ray, bottom_radius);
  Position intersection = camera + view_ray * (camera_below ? t.y : t.x);
  camera = camera_below ? intersection : camera;
  point = point_below ? intersection : point;

  return camera_below && point_below;
}

RadianceSpectrum GetSkyRadianceToPoint(
    const AtmosphereParameters atmosphere,
    const TransmittanceTexture transmittance_texture,
    const ReducedScatteringTexture scattering_texture,
    const ReducedScatteringTexture single_mie_scattering_texture,
    Position camera, Position point, const Length shadow_length,
    const Direction sun_direction, out DimensionlessSpectrum transmittance) {
  // @shotamatsuda: Avoid artifacts when the ray does not intersect the top
  // atmosphere boundary.
  if (length(ClosestPointOnRay(camera, point)) > atmosphere.top_radius) {
    transmittance = vec3(1.0);
    return vec3(0.0);
  }

  Direction view_ray = normalize(point - camera);
  if (ClipAtBottomAtmosphere(atmosphere, view_ray, camera, point)) {
    transmittance = vec3(1.0);
    return vec3(0.0);
  }

  // Compute the distance to the top atmosphere boundary along the view ray,
  // assuming the viewer is in space (or NaN if the view ray does not intersect
  // the atmosphere).
  Length r = length(camera);
  Length rmu = dot(camera, view_ray);
  // @shotamatsuda: Use SafeSqrt instead.
  // See: https://github.com/takram-design-engineering/three-geospatial/pull/26
  Length distance_to_top_atmosphere_boundary = -rmu -
      SafeSqrt(rmu * rmu - r * r +
          atmosphere.top_radius * atmosphere.top_radius);
  // If the viewer is in space and the view ray intersects the atmosphere, move
  // the viewer to the top atmosphere boundary (along the view ray):
  if (distance_to_top_atmosphere_boundary > 0.0 * m) {
    camera = camera + view_ray * distance_to_top_atmosphere_boundary;
    r = atmosphere.top_radius;
    rmu += distance_to_top_atmosphere_boundary;
  }

  // Compute the r, mu, mu_s and nu parameters for the first texture lookup.
  Number mu = rmu / r;
  Number mu_s = dot(camera, sun_direction) / r;
  Number nu = dot(view_ray, sun_direction);
  Length d = length(point - camera);
  bool ray_r_mu_intersects_ground = RayIntersectsGround(atmosphere, r, mu);

  // @shotamatsuda: Hack to avoid rendering artifacts near the horizon, due to
  // finite atmosphere texture resolution and finite floating point precision.
  // See: https://github.com/ebruneton/precomputed_atmospheric_scattering/pull/32
  if (!ray_r_mu_intersects_ground) {
    Number mu_horizon = -SafeSqrt(1.0 -
        (atmosphere.bottom_radius * atmosphere.bottom_radius) / (r * r));
    const Number eps = 0.004;
    mu = max(mu, mu_horizon + eps);
  }

  transmittance = GetTransmittance(atmosphere, transmittance_texture,
      r, mu, d, ray_r_mu_intersects_ground);

  IrradianceSpectrum single_mie_scattering;
  IrradianceSpectrum scattering = GetCombinedScattering(
      atmosphere, scattering_texture, single_mie_scattering_texture,
      r, mu, mu_s, nu, ray_r_mu_intersects_ground,
      single_mie_scattering);

  // Compute the r, mu, mu_s and nu parameters for the second texture lookup.
  // If shadow_length is not 0 (case of light shafts), we want to ignore the
  // scattering along the last shadow_length meters of the view ray, which we
  // do by subtracting shadow_length from d (this way scattering_p is equal to
  // the S|x_s=x_0-lv term in Eq. (17) of our paper).
  d = max(d - shadow_length, 0.0 * m);
  Length r_p = ClampRadius(atmosphere, sqrt(d * d + 2.0 * r * mu * d + r * r));
  Number mu_p = (r * mu + d) / r_p;
  Number mu_s_p = (r * mu_s + d * nu) / r_p;

  IrradianceSpectrum single_mie_scattering_p;
  IrradianceSpectrum scattering_p = GetCombinedScattering(
      atmosphere, scattering_texture, single_mie_scattering_texture,
      r_p, mu_p, mu_s_p, nu, ray_r_mu_intersects_ground,
      single_mie_scattering_p);

  // Combine the lookup results to get the scattering between camera and point.
  DimensionlessSpectrum shadow_transmittance = transmittance;
  if (shadow_length > 0.0 * m) {
    // This is the T(x,x_s) term in Eq. (17) of our paper, for light shafts.
    shadow_transmittance = GetTransmittance(atmosphere, transmittance_texture,
        r, mu, d, ray_r_mu_intersects_ground);
  }
  // @shotamatsuda: Occlude only single Rayleigh scattering by the shadow.
#ifdef HAS_HIGHER_ORDER_SCATTERING_TEXTURE
  IrradianceSpectrum higher_order_scattering = GetScattering(
      atmosphere, higher_order_scattering_texture,
      r, mu, mu_s, nu, ray_r_mu_intersects_ground);
  IrradianceSpectrum single_scattering = scattering - higher_order_scattering;
  IrradianceSpectrum higher_order_scattering_p = GetScattering(
      atmosphere, higher_order_scattering_texture,
      r_p, mu_p, mu_s_p, nu, ray_r_mu_intersects_ground);
  IrradianceSpectrum single_scattering_p =
      scattering_p - higher_order_scattering_p;
  scattering =
      single_scattering - shadow_transmittance * single_scattering_p +
      higher_order_scattering - transmittance * higher_order_scattering_p;
#else // HAS_HIGHER_ORDER_SCATTERING_TEXTURE
  scattering = scattering - shadow_transmittance * scattering_p;
#endif // HAS_HIGHER_ORDER_SCATTERING_TEXTURE

  single_mie_scattering =
      single_mie_scattering - shadow_transmittance * single_mie_scattering_p;
#ifdef COMBINED_SCATTERING_TEXTURES
  single_mie_scattering = GetExtrapolatedSingleMieScattering(
      atmosphere, vec4(scattering, single_mie_scattering.r));
#endif // COMBINED_SCATTERING_TEXTURES

  // Hack to avoid rendering artifacts when the sun is below the horizon.
  single_mie_scattering = single_mie_scattering *
      smoothstep(Number(0.0), Number(0.01), mu_s);

  return scattering * RayleighPhaseFunction(nu) + single_mie_scattering *
      MiePhaseFunction(atmosphere.mie_phase_function_g, nu);
}

IrradianceSpectrum GetSunAndSkyIrradiance(
    const AtmosphereParameters atmosphere,
    const TransmittanceTexture transmittance_texture,
    const IrradianceTexture irradiance_texture,
    const Position point, const Direction normal, const Direction sun_direction,
    out IrradianceSpectrum sky_irradiance) {
  Length r = length(point);
  Number mu_s = dot(point, sun_direction) / r;

  // Indirect irradiance (approximated if the surface is not horizontal).
  sky_irradiance = GetIrradiance(atmosphere, irradiance_texture, r, mu_s) *
      (1.0 + dot(normal, point) / r) * 0.5;

  // Direct irradiance.
  return atmosphere.solar_irradiance *
      GetTransmittanceToSun(
          atmosphere, transmittance_texture, r, mu_s) *
      max(dot(normal, sun_direction), 0.0);
}

// @shotamatsuda: Added for the clouds.
IrradianceSpectrum GetSunAndSkyScalarIrradiance(
    const AtmosphereParameters atmosphere,
    const TransmittanceTexture transmittance_texture,
    const IrradianceTexture irradiance_texture,
    const Position point, const Direction sun_direction,
    out IrradianceSpectrum sky_irradiance) {
  Length r = length(point);
  Number mu_s = dot(point, sun_direction) / r;

  // Indirect irradiance. Integral over sphere yields 2\u03C0.
  sky_irradiance = GetIrradiance(atmosphere, irradiance_texture, r, mu_s) *
      2.0 * PI;

  // Direct irradiance. Omit the cosine term.
  return atmosphere.solar_irradiance *
      GetTransmittanceToSun(atmosphere, transmittance_texture, r, mu_s);
}

Luminance3 GetSolarLuminance() {
  return ATMOSPHERE.solar_irradiance /
      (PI * ATMOSPHERE.sun_angular_radius * ATMOSPHERE.sun_angular_radius) *
      SUN_SPECTRAL_RADIANCE_TO_LUMINANCE;
}

Luminance3 GetSkyLuminance(
    const Position camera, Direction view_ray, const Length shadow_length,
    const Direction sun_direction, out DimensionlessSpectrum transmittance) {
  return GetSkyRadiance(ATMOSPHERE, transmittance_texture,
      scattering_texture, single_mie_scattering_texture,
      camera, view_ray, shadow_length, sun_direction,
      transmittance) * SKY_SPECTRAL_RADIANCE_TO_LUMINANCE;
}

Luminance3 GetSkyLuminanceToPoint(
    const Position camera, const Position point, const Length shadow_length,
    const Direction sun_direction, out DimensionlessSpectrum transmittance) {
  return GetSkyRadianceToPoint(ATMOSPHERE, transmittance_texture,
      scattering_texture, single_mie_scattering_texture,
      camera, point, shadow_length, sun_direction, transmittance) *
      SKY_SPECTRAL_RADIANCE_TO_LUMINANCE;
}

Illuminance3 GetSunAndSkyIlluminance(
    const Position p, const Direction normal, const Direction sun_direction,
    out IrradianceSpectrum sky_irradiance) {
  IrradianceSpectrum sun_irradiance = GetSunAndSkyIrradiance(
      ATMOSPHERE, transmittance_texture, irradiance_texture, p, normal,
      sun_direction, sky_irradiance);
  sky_irradiance *= SKY_SPECTRAL_RADIANCE_TO_LUMINANCE;
  return sun_irradiance * SUN_SPECTRAL_RADIANCE_TO_LUMINANCE;
}

// @shotamatsuda: Added for the clouds.
Illuminance3 GetSunAndSkyScalarIlluminance(
    const Position p, const Direction sun_direction,
    out IrradianceSpectrum sky_irradiance) {
  IrradianceSpectrum sun_irradiance = GetSunAndSkyScalarIrradiance(
      ATMOSPHERE, transmittance_texture, irradiance_texture, p,
      sun_direction, sky_irradiance);
  sky_irradiance *= SKY_SPECTRAL_RADIANCE_TO_LUMINANCE;
  return sun_irradiance * SUN_SPECTRAL_RADIANCE_TO_LUMINANCE;
}

#define GetSolarRadiance GetSolarLuminance
#define GetSkyRadiance GetSkyLuminance
#define GetSkyRadianceToPoint GetSkyLuminanceToPoint
#define GetSunAndSkyIrradiance GetSunAndSkyIlluminance
#define GetSunAndSkyScalarIrradiance GetSunAndSkyScalarIlluminance
`;var Uf=new A.Vector3(.2126,.7152,.0722),Lf=["solarIrradiance","sunAngularRadius","bottomRadius","topRadius","rayleighDensity","rayleighScattering","mieDensity","mieScattering","mieExtinction","miePhaseFunctionG","absorptionDensity","absorptionExtinction","groundAlbedo","muSMin","skyRadianceToLuminance","sunRadianceToLuminance"];function Bf(t,e){if(e!=null)for(let r of Lf){let i=e[r];i!=null&&(t[r]instanceof A.Vector3?t[r].copy(i):t[r]=i)}}var Pr=class{constructor(e,r,i,n,a){this.width=e,this.expTerm=r,this.expScale=i,this.linearTerm=n,this.constantTerm=a}toUniform(){return new A.Uniform({width:this.width,exp_term:this.expTerm,exp_scale:this.expScale,linear_term:this.linearTerm,constant_term:this.constantTerm})}},ao=class{constructor(e){this.solarIrradiance=new A.Vector3(1.474,1.8504,1.91198),this.sunAngularRadius=.004675,this.bottomRadius=636e4,this.topRadius=642e4,this.rayleighDensity=[new Pr(0,0,0,0,0),new Pr(0,1,-.125,0,0)],this.rayleighScattering=new A.Vector3(.005802,.013558,.0331),this.mieDensity=[new Pr(0,0,0,0,0),new Pr(0,1,-.833333,0,0)],this.mieScattering=new A.Vector3(.003996,.003996,.003996),this.mieExtinction=new A.Vector3(.00444,.00444,.00444),this.miePhaseFunctionG=.8,this.absorptionDensity=[new Pr(25,0,0,1/15,-2/3),new Pr(0,0,0,-1/15,8/3)],this.absorptionExtinction=new A.Vector3(65e-5,.001881,85e-6),this.groundAlbedo=new A.Color().setScalar(.1),this.muSMin=Math.cos(Si(120)),this.sunRadianceToLuminance=new A.Vector3(98242.786222,69954.398112,66475.012354),this.skyRadianceToLuminance=new A.Vector3(114974.916437,71305.954816,65310.548555),this.sunRadianceToRelativeLuminance=new A.Vector3,this.skyRadianceToRelativeLuminance=new A.Vector3,Bf(this,e);let r=Uf.dot(this.sunRadianceToLuminance);this.sunRadianceToRelativeLuminance.copy(this.sunRadianceToLuminance).divideScalar(r),this.skyRadianceToRelativeLuminance.copy(this.skyRadianceToLuminance).divideScalar(r)}toUniform(){return new A.Uniform({solar_irradiance:this.solarIrradiance,sun_angular_radius:this.sunAngularRadius,bottom_radius:this.bottomRadius*_i,top_radius:this.topRadius*_i,rayleigh_density:{layers:this.rayleighDensity.map(e=>e.toUniform().value)},rayleigh_scattering:this.rayleighScattering,mie_density:{layers:this.mieDensity.map(e=>e.toUniform().value)},mie_scattering:this.mieScattering,mie_extinction:this.mieExtinction,mie_phase_function_g:this.miePhaseFunctionG,absorption_density:{layers:this.absorptionDensity.map(e=>e.toUniform().value)},absorption_extinction:this.absorptionExtinction,ground_albedo:this.groundAlbedo,mu_s_min:this.muSMin})}};ao.DEFAULT=new ao;var Ur=ao,Ff=`precision highp sampler2DArray;

#include "core/depth"
#include "core/math"
#include "core/packing"
#include "core/transform"
#ifdef HAS_SHADOW
#include "core/raySphereIntersection"
#include "core/cascadedShadowMaps"
#include "core/interleavedGradientNoise"
#include "core/vogelDisk"
#endif // HAS_SHADOW

#include "bruneton/definitions"

uniform AtmosphereParameters ATMOSPHERE;
uniform vec3 SUN_SPECTRAL_RADIANCE_TO_LUMINANCE;
uniform vec3 SKY_SPECTRAL_RADIANCE_TO_LUMINANCE;

uniform sampler2D transmittance_texture;
uniform sampler3D scattering_texture;
uniform sampler2D irradiance_texture;
uniform sampler3D single_mie_scattering_texture;
uniform sampler3D higher_order_scattering_texture;

#include "bruneton/common"
#include "bruneton/runtime"

uniform sampler2D normalBuffer;

uniform mat4 projectionMatrix;
uniform mat4 viewMatrix;
uniform mat4 inverseProjectionMatrix;
uniform mat4 inverseViewMatrix;
uniform float bottomRadius;
uniform mat4 worldToECEFMatrix;
uniform float geometricErrorCorrectionAmount;
uniform vec3 sunDirection;
uniform float cosSunAngularRadius;
uniform vec3 moonDirection;
uniform float moonAngularRadius;
uniform float lunarRadianceScale;
uniform float albedoScale;

#include "sky"

#ifdef HAS_LIGHTING_MASK
uniform sampler2D lightingMaskBuffer;
#endif // HAS_LIGHTING_MASK

// prettier-ignore
#define LIGHTING_MASK_CHANNEL_ LIGHTING_MASK_CHANNEL

#ifdef HAS_OVERLAY
uniform sampler2D overlayBuffer;
#endif // HAS_OVERLAY

#ifdef HAS_SHADOW
uniform sampler2DArray shadowBuffer;
uniform vec2 shadowIntervals[SHADOW_CASCADE_COUNT];
uniform mat4 shadowMatrices[SHADOW_CASCADE_COUNT];
uniform mat4 inverseShadowMatrices[SHADOW_CASCADE_COUNT];
uniform float shadowFar;
uniform float shadowTopHeight;
uniform float shadowRadius;
uniform sampler3D stbnTexture;
uniform int frame;
#endif // HAS_SHADOW

#ifdef HAS_SHADOW_LENGTH
uniform sampler2D shadowLengthBuffer;
#endif // HAS_SHADOW_LENGTH

varying vec3 vCameraPosition;
varying vec3 vRayDirection;
varying vec3 vGeometryAltitudeCorrection;
varying vec3 vEllipsoidRadiiSquared;

vec3 readNormal(const vec2 uv, out bool degenerate) {
  vec3 normal = texture(normalBuffer, uv).xyz;
  degenerate = normal == vec3(0.0);
  #ifdef OCT_ENCODED_NORMAL
  return unpackVec2ToNormal(normal.xy);
  #else // OCT_ENCODED_NORMAL
  return 2.0 * normal - 1.0;
  #endif // OCT_ENCODED_NORMAL
}

void correctGeometricError(inout vec3 positionECEF, inout vec3 normalECEF) {
  // TODO: The error is pronounced at the edge of the ellipsoid due to the
  // large difference between the sphere position and the unprojected position
  // at the current fragment. Calculating the sphere position from the fragment
  // UV may resolve this.

  // Correct way is slerp, but this will be small-angle interpolation anyways.
  vec3 sphereNormal = normalize(positionECEF / vEllipsoidRadiiSquared);
  vec3 spherePosition = ATMOSPHERE.bottom_radius * sphereNormal;
  normalECEF = mix(normalECEF, sphereNormal, geometricErrorCorrectionAmount);
  positionECEF = mix(positionECEF, spherePosition, geometricErrorCorrectionAmount);
}

#if defined(SUN_LIGHT) || defined(SKY_LIGHT)

vec3 getSunSkyIrradiance(
  const vec3 positionECEF,
  const vec3 normal,
  const vec3 inputColor,
  const float sunTransmittance
) {
  // Assume lambertian BRDF. If both SUN_LIGHT and SKY_LIGHT are not defined,
  // regard the inputColor as radiance at the texel.
  vec3 diffuse = inputColor * albedoScale * RECIPROCAL_PI;
  vec3 skyIrradiance;
  vec3 sunIrradiance = GetSunAndSkyIrradiance(positionECEF, normal, sunDirection, skyIrradiance);

  #ifdef HAS_SHADOW
  sunIrradiance *= sunTransmittance;
  #endif // HAS_SHADOW

  #if defined(SUN_LIGHT) && defined(SKY_LIGHT)
  return diffuse * (sunIrradiance + skyIrradiance);
  #elif defined(SUN_LIGHT)
  return diffuse * sunIrradiance;
  #elif defined(SKY_LIGHT)
  return diffuse * skyIrradiance;
  #endif // defined(SUN_LIGHT) && defined(SKY_LIGHT)
}

#endif // defined(SUN_LIGHT) || defined(SKY_LIGHT)

#if defined(TRANSMITTANCE) || defined(INSCATTER)

void applyTransmittanceInscatter(const vec3 positionECEF, float shadowLength, inout vec3 radiance) {
  vec3 transmittance;
  vec3 inscatter = GetSkyRadianceToPoint(
    vCameraPosition,
    positionECEF,
    shadowLength,
    sunDirection,
    transmittance
  );
  #ifdef TRANSMITTANCE
  radiance = radiance * transmittance;
  #endif // TRANSMITTANCE
  #ifdef INSCATTER
  radiance = radiance + inscatter;
  #endif // INSCATTER
}

#endif // defined(TRANSMITTANCE) || defined(INSCATTER)

#ifdef HAS_SHADOW

float getSTBN() {
  ivec3 size = textureSize(stbnTexture, 0);
  vec3 scale = 1.0 / vec3(size);
  return texture(stbnTexture, vec3(gl_FragCoord.xy, float(frame % size.z)) * scale).r;
}

vec2 getShadowUv(const vec3 worldPosition, const int cascadeIndex) {
  vec4 clip = shadowMatrices[cascadeIndex] * vec4(worldPosition, 1.0);
  clip /= clip.w;
  return clip.xy * 0.5 + 0.5;
}

float getDistanceToShadowTop(const vec3 positionECEF) {
  // Distance to the top of the shadows along the sun direction, which matches
  // the ray origin of BSM.
  return raySphereSecondIntersection(
    positionECEF / METER_TO_LENGTH_UNIT, // TODO: Make units consistent
    sunDirection,
    vec3(0.0),
    bottomRadius + shadowTopHeight
  );
}

float readShadowOpticalDepth(const vec2 uv, const float distanceToTop, const int cascadeIndex) {
  // r: frontDepth, g: meanExtinction, b: maxOpticalDepth, a: maxOpticalDepthTail
  vec4 shadow = texture(shadowBuffer, vec3(uv, float(cascadeIndex)));
  // Omit adding maxOpticalDepthTail to avoid pronounced aliasing. Ground
  // shadow will be attenuated by inscatter anyways.
  return min(shadow.b, shadow.g * max(0.0, distanceToTop - shadow.r));
}

float sampleShadowOpticalDepthPCF(
  const vec3 worldPosition,
  const float distanceToTop,
  const float radius,
  const int cascadeIndex
) {
  vec2 uv = getShadowUv(worldPosition, cascadeIndex);
  if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) {
    return 0.0;
  }

  vec2 texelSize = vec2(1.0) / vec2(textureSize(shadowBuffer, 0).xy);
  float sum = 0.0;
  vec2 offset;
  #pragma unroll_loop_start
  for (int i = 0; i < 16; ++i) {
    #if UNROLLED_LOOP_INDEX < SHADOW_SAMPLE_COUNT
    offset = vogelDisk(
      UNROLLED_LOOP_INDEX,
      SHADOW_SAMPLE_COUNT,
      interleavedGradientNoise(gl_FragCoord.xy) * PI2
    );
    sum += readShadowOpticalDepth(uv + offset * radius * texelSize, distanceToTop, cascadeIndex);
    #endif // UNROLLED_LOOP_INDEX < SHADOW_SAMPLE_COUNT
  }
  #pragma unroll_loop_end
  return sum / float(SHADOW_SAMPLE_COUNT);
}

float sampleShadowOpticalDepth(
  const vec3 worldPosition,
  const vec3 positionECEF,
  const float radius,
  const float jitter
) {
  float distanceToTop = getDistanceToShadowTop(positionECEF);
  if (distanceToTop <= 0.0) {
    return 0.0;
  }
  int cascadeIndex = getFadedCascadeIndex(
    viewMatrix,
    worldPosition,
    shadowIntervals,
    cameraNear,
    shadowFar,
    jitter
  );
  return cascadeIndex >= 0
    ? sampleShadowOpticalDepthPCF(worldPosition, distanceToTop, radius, cascadeIndex)
    : 0.0;
}

float getShadowRadius(const vec3 worldPosition) {
  vec4 clip = shadowMatrices[0] * vec4(worldPosition, 1.0);
  clip /= clip.w;

  // Offset by 1px in each direction in shadow's clip coordinates.
  vec2 shadowSize = vec2(textureSize(shadowBuffer, 0));
  vec3 offset = vec3(2.0 / shadowSize, 0.0);
  vec4 clipX = clip + offset.xzzz;
  vec4 clipY = clip + offset.zyzz;

  // Convert back to world space.
  vec4 worldX = inverseShadowMatrices[0] * clipX;
  vec4 worldY = inverseShadowMatrices[0] * clipY;

  // Project into the main camera's clip space.
  mat4 viewProjectionMatrix = projectionMatrix * viewMatrix;
  vec4 projected = viewProjectionMatrix * vec4(worldPosition, 1.0);
  vec4 projectedX = viewProjectionMatrix * worldX;
  vec4 projectedY = viewProjectionMatrix * worldY;
  projected /= projected.w;
  projectedX /= projectedX.w;
  projectedY /= projectedY.w;

  // Take the mean of pixel sizes.
  vec2 center = (projected.xy * 0.5 + 0.5) * resolution;
  vec2 offsetX = (projectedX.xy * 0.5 + 0.5) * resolution;
  vec2 offsetY = (projectedY.xy * 0.5 + 0.5) * resolution;
  float size = max(length(offsetX - center), length(offsetY - center));

  return remapClamped(size, 10.0, 50.0, 0.0, shadowRadius);
}

#endif // HAS_SHADOW

void mainImage(const vec4 inputColor, const vec2 uv, out vec4 outputColor) {
  #if defined(HAS_LIGHTING_MASK) && defined(DEBUG_SHOW_LIGHTING_MASK)
  outputColor.rgb = vec3(texture(lightingMaskBuffer, uv).LIGHTING_MASK_CHANNEL_);
  outputColor.a = 1.0;
  return;
  #endif // defined(HAS_LIGHTING_MASK) && defined(DEBUG_SHOW_LIGHTING_MASK)

  float shadowLength = 0.0;
  #ifdef HAS_SHADOW_LENGTH
  shadowLength = texture(shadowLengthBuffer, uv).r;
  #endif // HAS_SHADOW_LENGTH

  #ifdef HAS_OVERLAY
  vec4 overlay = texture(overlayBuffer, uv);
  if (overlay.a == 1.0) {
    outputColor = overlay;
    return;
  }
  #endif // HAS_OVERLAY

  vec3 rayDirection = normalize(vRayDirection);
  vec3 dRDdx = dFdx(rayDirection);
  vec3 dRDdy = dFdy(rayDirection);
  float fragmentAngle = length(dRDdx + dRDdy) / length(rayDirection);

  float depth = readDepthValue(depthBuffer, uv);
  if (depth >= 1.0 - 1e-8) {
    #ifdef SKY
    outputColor.rgb = getSkyRadiance(
      vCameraPosition,
      rayDirection,
      shadowLength,
      sunDirection,
      moonDirection,
      moonAngularRadius,
      lunarRadianceScale,
      fragmentAngle
    );
    outputColor.a = 1.0;
    #else // SKY
    outputColor = inputColor;
    #endif // SKY

    #ifdef HAS_OVERLAY
    outputColor.rgb = outputColor.rgb * (1.0 - overlay.a) + overlay.rgb;
    #endif // HAS_OVERLAY
    return;
  }
  depth = reverseLogDepth(depth, cameraNear, cameraFar);

  // Reconstruct position and normal in world space.
  vec3 viewPosition = screenToView(
    uv,
    depth,
    getViewZ(depth),
    projectionMatrix,
    inverseProjectionMatrix
  );
  vec3 worldPosition = (inverseViewMatrix * vec4(viewPosition, 1.0)).xyz;
  vec3 positionECEF = (worldToECEFMatrix * vec4(worldPosition, 1.0)).xyz;
  positionECEF = positionECEF * METER_TO_LENGTH_UNIT + vGeometryAltitudeCorrection;

  vec3 viewNormal;
  bool degenerateNormal = false;
  #ifdef RECONSTRUCT_NORMAL
  vec3 dVPdx = dFdx(viewPosition);
  vec3 dVPdy = dFdy(viewPosition);
  viewNormal = normalize(cross(dVPdx, dVPdy));
  #elif defined(HAS_NORMALS)
  viewNormal = readNormal(uv, degenerateNormal);
  #endif // defined(HAS_NORMALS)

  #if defined(RECONSTRUCT_NORMAL) || defined(HAS_NORMALS)
  vec3 worldNormal = (inverseViewMatrix * vec4(viewNormal, 0.0)).xyz;
  vec3 normalECEF = (worldToECEFMatrix * vec4(worldNormal, 0.0)).xyz;
  #else // defined(RECONSTRUCT_NORMAL) || defined(HAS_NORMALS)
  vec3 normalECEF = normalize(positionECEF);
  #endif // defined(RECONSTRUCT_NORMAL) || defined(HAS_NORMALS)

  #ifdef CORRECT_GEOMETRIC_ERROR
  correctGeometricError(positionECEF, normalECEF);
  #endif // CORRECT_GEOMETRIC_ERROR

  #ifdef HAS_SHADOW
  float stbn = getSTBN();
  float radius = getShadowRadius(worldPosition);
  float opticalDepth = sampleShadowOpticalDepth(worldPosition, positionECEF, radius, stbn);
  float sunTransmittance = exp(-opticalDepth);
  #else // HAS_SHADOW
  float sunTransmittance = 1.0;
  #endif // HAS_SHADOW

  vec3 radiance;
  #if defined(SUN_LIGHT) || defined(SKY_LIGHT)
  // WORKAROUND: When both post-process lighting and sky options are enabled,
  // stars have degenerate normals. We use this to disable irradiance, which is
  // irrelevant for them.
  if (!degenerateNormal) {
    radiance = getSunSkyIrradiance(positionECEF, normalECEF, inputColor.rgb, sunTransmittance);
  } else {
    radiance = inputColor.rgb;
  }
  #ifdef HAS_LIGHTING_MASK
  float lightingMask = texture(lightingMaskBuffer, uv).LIGHTING_MASK_CHANNEL_;
  radiance = mix(inputColor.rgb, radiance, lightingMask);
  #endif // HAS_LIGHTING_MASK
  #else // defined(SUN_LIGHT) || defined(SKY_LIGHT)
  radiance = inputColor.rgb;
  #endif // defined(SUN_LIGHT) || defined(SKY_LIGHT)

  #if defined(TRANSMITTANCE) || defined(INSCATTER)
  applyTransmittanceInscatter(positionECEF, shadowLength, radiance);
  #endif // defined(TRANSMITTANCE) || defined(INSCATTER)

  outputColor = vec4(radiance, inputColor.a);

  #ifdef HAS_OVERLAY
  outputColor.rgb = outputColor.rgb * (1.0 - overlay.a) + overlay.rgb;
  #endif // HAS_OVERLAY
}
`,Hf=`uniform mat4 inverseViewMatrix;
uniform mat4 inverseProjectionMatrix;
uniform vec3 cameraPosition;
uniform mat4 worldToECEFMatrix;
uniform vec3 altitudeCorrection;
uniform float geometricErrorCorrectionAmount;
uniform vec3 ellipsoidRadii;

varying vec3 vCameraPosition;
varying vec3 vRayDirection;
varying vec3 vGeometryAltitudeCorrection;
varying vec3 vEllipsoidRadiiSquared;

void getCameraRay(out vec3 origin, out vec3 direction) {
  bool isPerspective = inverseProjectionMatrix[2][3] != 0.0; // 4th entry in the 3rd column

  if (isPerspective) {
    // Calculate the camera ray for a perspective camera.
    vec4 viewPosition = inverseProjectionMatrix * vec4(position, 1.0);
    vec4 worldDirection = inverseViewMatrix * vec4(viewPosition.xyz, 0.0);
    origin = cameraPosition;
    direction = worldDirection.xyz;
  } else {
    // Unprojected points to calculate direction.
    vec4 nearPoint = inverseProjectionMatrix * vec4(position.xy, -1.0, 1.0);
    vec4 farPoint = inverseProjectionMatrix * vec4(position.xy, -0.9, 1.0);
    nearPoint /= nearPoint.w;
    farPoint /= farPoint.w;

    // Calculate world values.
    vec4 worldDirection = inverseViewMatrix * vec4(farPoint.xyz - nearPoint.xyz, 0.0);
    vec4 worldOrigin = inverseViewMatrix * nearPoint;

    // Outputs
    direction = worldDirection.xyz;
    origin = worldOrigin.xyz;
  }
}

void mainSupport() {
  vec3 direction, origin;
  getCameraRay(origin, direction);

  vec3 cameraPositionECEF = (worldToECEFMatrix * vec4(origin, 1.0)).xyz;
  vCameraPosition = (cameraPositionECEF + altitudeCorrection) * METER_TO_LENGTH_UNIT;
  vRayDirection = (worldToECEFMatrix * vec4(direction, 0.0)).xyz;

  vGeometryAltitudeCorrection = altitudeCorrection * METER_TO_LENGTH_UNIT;
  // Gradually turn off the altitude correction on geometries as the geometric
  // error correction takes effect, because that on the ideal sphere will be
  // over corrected.
  // See: https://github.com/takram-design-engineering/three-geospatial/pull/23#issuecomment-2542914656
  #ifdef CORRECT_GEOMETRIC_ERROR
  vGeometryAltitudeCorrection *= 1.0 - geometricErrorCorrectionAmount;
  #endif // CORRECT_GEOMETRIC_ERROR

  vec3 radii = ellipsoidRadii * METER_TO_LENGTH_UNIT;
  vEllipsoidRadiiSquared = radii * radii;
}
`,Ll=`vec3 getLunarRadiance(const float moonAngularRadius) {
  // Not a physical number but the order of 10^-6 relative to the sun may fit.
  vec3 radiance =
    ATMOSPHERE.solar_irradiance *
    0.000002 /
    (PI * moonAngularRadius * moonAngularRadius) *
    SUN_SPECTRAL_RADIANCE_TO_LUMINANCE;
  return radiance;
}

float intersectSphere(const vec3 ray, const vec3 point, const float radius) {
  vec3 P = -point;
  float PoR = dot(P, ray);
  float D = dot(P, P) - radius * radius;
  return -PoR - sqrt(PoR * PoR - D);
}

float orenNayarDiffuse(const vec3 L, const vec3 V, const vec3 N) {
  float NoL = dot(N, L);
  float NoV = dot(N, V);
  float s = dot(L, V) - NoL * NoV;
  float t = mix(1.0, max(NoL, NoV), step(0.0, s));
  return max(0.0, NoL) * (0.62406015 + 0.41284404 * s / t);
}

vec3 getSkyRadiance(
  const vec3 cameraPosition,
  const vec3 rayDirection,
  const float shadowLength,
  const vec3 sunDirection,
  const vec3 moonDirection,
  const float moonAngularRadius,
  const float lunarRadianceScale,
  const float fragmentAngle
) {
  vec3 transmittance;
  vec3 radiance = GetSkyRadiance(
    cameraPosition,
    rayDirection,
    shadowLength,
    sunDirection,
    transmittance
  );

  // Rendering celestial objects without perspective doesn't make sense.
  #ifdef PERSPECTIVE_CAMERA

  #ifdef SUN
  float viewDotSun = dot(rayDirection, sunDirection);
  if (viewDotSun > cosSunAngularRadius) {
    float angle = acos(clamp(viewDotSun, -1.0, 1.0));
    float antialias = smoothstep(
      ATMOSPHERE.sun_angular_radius,
      ATMOSPHERE.sun_angular_radius - fragmentAngle,
      angle
    );
    radiance += transmittance * GetSolarRadiance() * antialias;
  }
  #endif // SUN

  #ifdef MOON
  float intersection = intersectSphere(rayDirection, moonDirection, moonAngularRadius);
  if (intersection > 0.0) {
    vec3 normal = normalize(moonDirection - rayDirection * intersection);
    float diffuse = orenNayarDiffuse(-sunDirection, rayDirection, normal);
    float viewDotMoon = dot(rayDirection, moonDirection);
    float angle = acos(clamp(viewDotMoon, -1.0, 1.0));
    float antialias = smoothstep(moonAngularRadius, moonAngularRadius - fragmentAngle, angle);
    radiance +=
      transmittance *
      getLunarRadiance(moonAngularRadius) *
      lunarRadianceScale *
      diffuse *
      antialias;
  }
  #endif // MOON

  #endif // PERSPECTIVE_CAMERA

  return radiance;
}
`,Gf=Object.defineProperty,Ot=(t,e,r,i)=>{for(var n=void 0,a=t.length-1,s;a>=0;a--)(s=t[a])&&(n=s(e,r,n)||n);return n&&Gf(e,r,n),n},zf=new A.Vector3,kf=new A.Vector3,Wf=new Jt,Bl={blendFunction:Se.NORMAL,octEncodedNormal:!1,reconstructNormal:!1,ellipsoid:sr.WGS84,correctAltitude:!0,correctGeometricError:!0,sunLight:!1,skyLight:!1,transmittance:!0,inscatter:!0,albedoScale:1,sky:!1,sun:!0,moon:!0,moonAngularRadius:.0045,lunarRadianceScale:1,ground:!0},gt=class extends wr{constructor(e=new A.Camera,r,i=Ur.DEFAULT){let{blendFunction:n,normalBuffer:a=null,octEncodedNormal:s,reconstructNormal:c,irradianceTexture:u=null,scatteringTexture:m=null,transmittanceTexture:d=null,singleMieScatteringTexture:p=null,higherOrderScatteringTexture:R=null,ellipsoid:L,correctAltitude:Q,correctGeometricError:w,sunDirection:N,sunLight:P,skyLight:E,transmittance:b,inscatter:Y,albedoScale:ee,sky:ae,sun:fe,moon:ne,moonDirection:ve,moonAngularRadius:Ye,lunarRadianceScale:ye,ground:Be}={...Bl,...r};super("AerialPerspectiveEffect",ei(er(Ff,{core:{depth:Ca,packing:xl,math:xi,transform:wl,raySphereIntersection:wi,cascadedShadowMaps:ya,interleavedGradientNoise:Da,vogelDisk:Ra},bruneton:{common:Ii,definitions:Mi,runtime:Pi},sky:Ll})),{blendFunction:n,vertexShader:Hf,attributes:Nt.DEPTH,uniforms:new Map(Object.entries({normalBuffer:new A.Uniform(a),projectionMatrix:new A.Uniform(new A.Matrix4),viewMatrix:new A.Uniform(new A.Matrix4),inverseProjectionMatrix:new A.Uniform(new A.Matrix4),inverseViewMatrix:new A.Uniform(new A.Matrix4),cameraPosition:new A.Uniform(new A.Vector3),bottomRadius:new A.Uniform(i.bottomRadius),ellipsoidRadii:new A.Uniform(new A.Vector3),worldToECEFMatrix:new A.Uniform(new A.Matrix4),altitudeCorrection:new A.Uniform(new A.Vector3),geometricErrorCorrectionAmount:new A.Uniform(0),sunDirection:new A.Uniform(N?.clone()??new A.Vector3),cosSunAngularRadius:new A.Uniform(i.sunAngularRadius),albedoScale:new A.Uniform(ee),moonDirection:new A.Uniform(ve?.clone()??new A.Vector3),moonAngularRadius:new A.Uniform(Ye),lunarRadianceScale:new A.Uniform(ye),overlayBuffer:new A.Uniform(null),shadowBuffer:new A.Uniform(null),shadowMapSize:new A.Uniform(new A.Vector2),shadowIntervals:new A.Uniform([]),shadowMatrices:new A.Uniform([]),inverseShadowMatrices:new A.Uniform([]),shadowFar:new A.Uniform(0),shadowTopHeight:new A.Uniform(0),shadowRadius:new A.Uniform(3),stbnTexture:new A.Uniform(null),frame:new A.Uniform(0),shadowLengthBuffer:new A.Uniform(null),lightingMaskBuffer:new A.Uniform(null),ATMOSPHERE:i.toUniform(),SUN_SPECTRAL_RADIANCE_TO_LUMINANCE:new A.Uniform(i.sunRadianceToRelativeLuminance),SKY_SPECTRAL_RADIANCE_TO_LUMINANCE:new A.Uniform(i.skyRadianceToRelativeLuminance),irradiance_texture:new A.Uniform(u),scattering_texture:new A.Uniform(m),transmittance_texture:new A.Uniform(d),single_mie_scattering_texture:new A.Uniform(null),higher_order_scattering_texture:new A.Uniform(null)})),defines:new Map([["TRANSMITTANCE_TEXTURE_WIDTH",Di.toFixed(0)],["TRANSMITTANCE_TEXTURE_HEIGHT",Ri.toFixed(0)],["SCATTERING_TEXTURE_R_SIZE",Sn.toFixed(0)],["SCATTERING_TEXTURE_MU_SIZE",En.toFixed(0)],["SCATTERING_TEXTURE_MU_S_SIZE",xn.toFixed(0)],["SCATTERING_TEXTURE_NU_SIZE",wn.toFixed(0)],["IRRADIANCE_TEXTURE_WIDTH",yi.toFixed(0)],["IRRADIANCE_TEXTURE_HEIGHT",Ci.toFixed(0)],["METER_TO_LENGTH_UNIT",_i.toFixed(7)]])}),this.camera=e,this.atmosphere=i,this.overlay=null,this.shadow=null,this.shadowLength=null,this.lightingMask=null,this.hasNormals=!1,this.combinedScatteringTextures=!1,this.hasHigherOrderScatteringTexture=!1,this.shadowSampleCount=8,this.octEncodedNormal=s,this.reconstructNormal=c,this.singleMieScatteringTexture=p,this.higherOrderScatteringTexture=R,this.ellipsoid=L,this.correctAltitude=Q,this.correctGeometricError=w,this.sunLight=P,this.skyLight=E,this.transmittance=b,this.inscatter=Y,this.sky=ae,this.sun=fe,this.moon=ne,this.ground=Be}get mainCamera(){return this.camera}set mainCamera(e){this.camera=e}copyCameraSettings(e){let{projectionMatrix:r,matrixWorldInverse:i,projectionMatrixInverse:n,matrixWorld:a}=e,s=this.uniforms;s.get("projectionMatrix").value.copy(r),s.get("viewMatrix").value.copy(i),s.get("inverseProjectionMatrix").value.copy(n),s.get("inverseViewMatrix").value.copy(a);let c=e.getWorldPosition(s.get("cameraPosition").value),u=s.get("worldToECEFMatrix").value,m=zf.copy(c).applyMatrix4(u);try{let p=Wf.setFromECEF(m).height,R=kf.set(0,this.ellipsoid.maximumRadius,-Math.max(0,p)).applyMatrix4(r);s.get("geometricErrorCorrectionAmount").value=Al(vl(R.y,41.5,13.8,0,1))}catch{return}let d=s.get("altitudeCorrection");this.correctAltitude?ti(m,this.atmosphere.bottomRadius,this.ellipsoid,d.value):d.value.setScalar(0)}updateOverlay(){let e=!1,{uniforms:r,defines:i,overlay:n}=this,a=i.has("HAS_OVERLAY"),s=n!=null;return s!==a&&(s?i.set("HAS_OVERLAY","1"):(i.delete("HAS_OVERLAY"),r.get("overlayBuffer").value=null),e=!0),s&&(r.get("overlayBuffer").value=n.map),e}updateShadow(){let e=!1,{uniforms:r,defines:i,shadow:n}=this,a=i.has("HAS_SHADOW"),s=n!=null;if(s!==a&&(s?i.set("HAS_SHADOW","1"):(i.delete("HAS_SHADOW"),r.get("shadowBuffer").value=null),e=!0),s){let c=i.get("SHADOW_CASCADE_COUNT"),u=`${n.cascadeCount}`;c!==u&&(i.set("SHADOW_CASCADE_COUNT",n.cascadeCount.toFixed(0)),e=!0),r.get("shadowBuffer").value=n.map,r.get("shadowMapSize").value=n.mapSize,r.get("shadowIntervals").value=n.intervals,r.get("shadowMatrices").value=n.matrices,r.get("inverseShadowMatrices").value=n.inverseMatrices,r.get("shadowFar").value=n.far,r.get("shadowTopHeight").value=n.topHeight}return e}updateShadowLength(){let e=!1,{uniforms:r,defines:i,shadowLength:n}=this,a=i.has("HAS_SHADOW_LENGTH"),s=n!=null;return s!==a&&(s?i.set("HAS_SHADOW_LENGTH","1"):(i.delete("HAS_SHADOW_LENGTH"),r.get("shadowLengthBuffer").value=null),e=!0),s&&(r.get("shadowLengthBuffer").value=n.map),e}updateLightingMask(){let e=!1,{uniforms:r,defines:i,lightingMask:n}=this,a=i.has("HAS_LIGHTING_MASK"),s=n!=null;if(s!==a&&(s?i.set("HAS_LIGHTING_MASK","1"):(i.delete("HAS_LIGHTING_MASK"),r.get("lightingMaskBuffer").value=null),e=!0),s){r.get("lightingMaskBuffer").value=n.map;let c=i.get("LIGHTING_MASK_CHANNEL"),u=n.channel;u!==c&&(/^[rgba]$/.test(u)?(i.set("LIGHTING_MASK_CHANNEL",u),e=!0):console.error(`Expression validation failed: ${u}`))}return e}update(e,r,i){this.copyCameraSettings(this.camera);let n=!1;n||(n=this.updateOverlay()),n||(n=this.updateShadow()),n||(n=this.updateShadowLength()),n||(n=this.updateLightingMask()),n&&this.setChanged(),++this.uniforms.get("frame").value}get normalBuffer(){return this.uniforms.get("normalBuffer").value}set normalBuffer(e){this.uniforms.get("normalBuffer").value=e,this.hasNormals=e!=null}get irradianceTexture(){return this.uniforms.get("irradiance_texture").value}set irradianceTexture(e){this.uniforms.get("irradiance_texture").value=e}get scatteringTexture(){return this.uniforms.get("scattering_texture").value}set scatteringTexture(e){this.uniforms.get("scattering_texture").value=e}get transmittanceTexture(){return this.uniforms.get("transmittance_texture").value}set transmittanceTexture(e){this.uniforms.get("transmittance_texture").value=e}get singleMieScatteringTexture(){return this.uniforms.get("single_mie_scattering_texture").value}set singleMieScatteringTexture(e){this.uniforms.get("single_mie_scattering_texture").value=e,this.combinedScatteringTextures=e==null}get higherOrderScatteringTexture(){return this.uniforms.get("higher_order_scattering_texture").value}set higherOrderScatteringTexture(e){this.uniforms.get("higher_order_scattering_texture").value=e,this.hasHigherOrderScatteringTexture=e!=null}get ellipsoid(){return this._ellipsoid}set ellipsoid(e){this._ellipsoid=e,this.uniforms.get("ellipsoidRadii").value.copy(e.radii)}get worldToECEFMatrix(){return this.uniforms.get("worldToECEFMatrix").value}get sunDirection(){return this.uniforms.get("sunDirection").value}get sunAngularRadius(){return this.uniforms.get("ATMOSPHERE").value.sun_angular_radius}set sunAngularRadius(e){this.uniforms.get("ATMOSPHERE").value.sun_angular_radius=e,this.uniforms.get("cosSunAngularRadius").value=Math.cos(e)}get albedoScale(){return this.uniforms.get("albedoScale").value}set albedoScale(e){this.uniforms.get("albedoScale").value=e}get moonDirection(){return this.uniforms.get("moonDirection").value}get moonAngularRadius(){return this.uniforms.get("moonAngularRadius").value}set moonAngularRadius(e){this.uniforms.get("moonAngularRadius").value=e}get lunarRadianceScale(){return this.uniforms.get("lunarRadianceScale").value}set lunarRadianceScale(e){this.uniforms.get("lunarRadianceScale").value=e}get stbnTexture(){return this.uniforms.get("stbnTexture").value}set stbnTexture(e){this.uniforms.get("stbnTexture").value=e}get shadowRadius(){return this.uniforms.get("shadowRadius").value}set shadowRadius(e){this.uniforms.get("shadowRadius").value=e}};Ot([_e("OCT_ENCODED_NORMAL")],gt.prototype,"octEncodedNormal");Ot([_e("RECONSTRUCT_NORMAL")],gt.prototype,"reconstructNormal");Ot([_e("HAS_NORMALS")],gt.prototype,"hasNormals");Ot([_e("COMBINED_SCATTERING_TEXTURES")],gt.prototype,"combinedScatteringTextures");Ot([_e("HAS_HIGHER_ORDER_SCATTERING_TEXTURE")],gt.prototype,"hasHigherOrderScatteringTexture");Ot([_e("CORRECT_GEOMETRIC_ERROR")],gt.prototype,"correctGeometricError");Ot([_e("SUN_LIGHT")],gt.prototype,"sunLight");Ot([_e("SKY_LIGHT")],gt.prototype,"skyLight");Ot([_e("TRANSMITTANCE")],gt.prototype,"transmittance");Ot([_e("INSCATTER")],gt.prototype,"inscatter");Ot([_e("SKY")],gt.prototype,"sky");Ot([_e("SUN")],gt.prototype,"sun");Ot([_e("MOON")],gt.prototype,"moon");Ot([_e("GROUND")],gt.prototype,"ground");Ot([_r("SHADOW_SAMPLE_COUNT",{min:1,max:16})],gt.prototype,"shadowSampleCount");var Vf=Object.defineProperty,Fl=(t,e,r,i)=>{for(var n=void 0,a=t.length-1,s;a>=0;a--)(s=t[a])&&(n=s(e,r,n)||n);return n&&Vf(e,r,n),n},Yf=new A.Vector3;function Qf(t,e){let r="",i="";for(let n=1;n<e;++n)r+=`layout(location = ${n}) out float renderTarget${n};
`,i+=`renderTarget${n} = 0.0;
`;return t.replace("#include <mrt_layout>",r).replace("#include <mrt_output>",i)}var Ha={ellipsoid:sr.WGS84,correctAltitude:!0,renderTargetCount:1},br=class extends A.RawShaderMaterial{constructor(e,r=Ur.DEFAULT){let{irradianceTexture:i=null,scatteringTexture:n=null,transmittanceTexture:a=null,singleMieScatteringTexture:s=null,higherOrderScatteringTexture:c=null,ellipsoid:u,correctAltitude:m,sunDirection:d,sunAngularRadius:p,renderTargetCount:R,...L}={...Ha,...e};super({toneMapped:!1,depthWrite:!1,depthTest:!1,...L,uniforms:{cameraPosition:new A.Uniform(new A.Vector3),worldToECEFMatrix:new A.Uniform(new A.Matrix4),altitudeCorrection:new A.Uniform(new A.Vector3),sunDirection:new A.Uniform(d?.clone()??new A.Vector3),cosSunAngularRadius:new A.Uniform(r.sunAngularRadius),ATMOSPHERE:r.toUniform(),SUN_SPECTRAL_RADIANCE_TO_LUMINANCE:new A.Uniform(r.sunRadianceToRelativeLuminance),SKY_SPECTRAL_RADIANCE_TO_LUMINANCE:new A.Uniform(r.skyRadianceToRelativeLuminance),irradiance_texture:new A.Uniform(i),scattering_texture:new A.Uniform(n),transmittance_texture:new A.Uniform(a),single_mie_scattering_texture:new A.Uniform(null),higher_order_scattering_texture:new A.Uniform(null),...L.uniforms},defines:{PI:`${Math.PI}`,TRANSMITTANCE_TEXTURE_WIDTH:Di.toFixed(0),TRANSMITTANCE_TEXTURE_HEIGHT:Ri.toFixed(0),SCATTERING_TEXTURE_R_SIZE:Sn.toFixed(0),SCATTERING_TEXTURE_MU_SIZE:En.toFixed(0),SCATTERING_TEXTURE_MU_S_SIZE:xn.toFixed(0),SCATTERING_TEXTURE_NU_SIZE:wn.toFixed(0),IRRADIANCE_TEXTURE_WIDTH:yi.toFixed(0),IRRADIANCE_TEXTURE_HEIGHT:Ci.toFixed(0),METER_TO_LENGTH_UNIT:_i.toFixed(7),...L.defines}}),this.atmosphere=r,this.combinedScatteringTextures=!1,this.hasHigherOrderScatteringTexture=!1,this.singleMieScatteringTexture=s,this.higherOrderScatteringTexture=c,this.ellipsoid=u,this.correctAltitude=m,p!=null&&(this.sunAngularRadius=p),this.renderTargetCount=R}copyCameraSettings(e){let r=this.uniforms,i=e.getWorldPosition(r.cameraPosition.value),n=Yf.copy(i).applyMatrix4(r.worldToECEFMatrix.value),a=r.altitudeCorrection.value;this.correctAltitude?ti(n,this.atmosphere.bottomRadius,this.ellipsoid,a):a.setScalar(0)}onBeforeCompile(e,r){e.fragmentShader=Qf(e.fragmentShader,this.renderTargetCount)}onBeforeRender(e,r,i,n,a,s){this.copyCameraSettings(i)}get irradianceTexture(){return this.uniforms.irradiance_texture.value}set irradianceTexture(e){this.uniforms.irradiance_texture.value=e}get scatteringTexture(){return this.uniforms.scattering_texture.value}set scatteringTexture(e){this.uniforms.scattering_texture.value=e}get transmittanceTexture(){return this.uniforms.transmittance_texture.value}set transmittanceTexture(e){this.uniforms.transmittance_texture.value=e}get singleMieScatteringTexture(){return this.uniforms.single_mie_scattering_texture.value}set singleMieScatteringTexture(e){this.uniforms.single_mie_scattering_texture.value=e,this.combinedScatteringTextures=e==null}get higherOrderScatteringTexture(){return this.uniforms.higher_order_scattering_texture.value}set higherOrderScatteringTexture(e){this.uniforms.higher_order_scattering_texture.value=e,this.hasHigherOrderScatteringTexture=e!=null}get worldToECEFMatrix(){return this.uniforms.worldToECEFMatrix.value}get sunDirection(){return this.uniforms.sunDirection.value}get sunAngularRadius(){return this.uniforms.ATMOSPHERE.value.sun_angular_radius}set sunAngularRadius(e){this.uniforms.ATMOSPHERE.value.sun_angular_radius=e,this.uniforms.cosSunAngularRadius.value=Math.cos(e)}get renderTargetCount(){return this._renderTargetCount}set renderTargetCount(e){e!==this.renderTargetCount&&(this._renderTargetCount=e,this.needsUpdate=!0)}};Fl([_e("COMBINED_SCATTERING_TEXTURES")],br.prototype,"combinedScatteringTextures");Fl([_e("HAS_HIGHER_ORDER_SCATTERING_TEXTURE")],br.prototype,"hasHigherOrderScatteringTexture");var Xf=173.1446326846693,Hl=14959787069098932e-8,ii=.017453292519943295;var Zf=365.24217,Cl=new Date("2000-01-01T12:00:00Z"),Ir=2*Math.PI,Wr=3600*(180/Math.PI),Oi=484813681109536e-20,Kf=10800*60,jf=2*Kf,qf=6378.1366,Jf=qf/Hl,$f=81.30056,xo=.0002959122082855911,so=2825345909524226e-22,oo=8459715185680659e-23,co=1292024916781969e-23,lo=1524358900784276e-23;function Na(t){if(!Number.isFinite(t))throw console.trace(),`Value is not a finite number: ${t}`;return t}function bi(t){return t-Math.floor(t)}var Ze;(function(t){t.Sun="Sun",t.Moon="Moon",t.Mercury="Mercury",t.Venus="Venus",t.Earth="Earth",t.Mars="Mars",t.Jupiter="Jupiter",t.Saturn="Saturn",t.Uranus="Uranus",t.Neptune="Neptune",t.Pluto="Pluto",t.SSB="SSB",t.EMB="EMB",t.Star1="Star1",t.Star2="Star2",t.Star3="Star3",t.Star4="Star4",t.Star5="Star5",t.Star6="Star6",t.Star7="Star7",t.Star8="Star8"})(Ze||(Ze={}));var e0=[Ze.Star1,Ze.Star2,Ze.Star3,Ze.Star4,Ze.Star5,Ze.Star6,Ze.Star7,Ze.Star8],t0=[{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0}];function r0(t){let e=e0.indexOf(t);return e>=0?t0[e]:null}function Gl(t){let e=r0(t);return e&&e.dist>0?e:null}var Nr;(function(t){t[t.From2000=0]="From2000",t[t.Into2000=1]="Into2000"})(Nr||(Nr={}));var Ui={Mercury:[[[[4.40250710144,0,0],[.40989414977,1.48302034195,26087.9031415742],[.050462942,4.47785489551,52175.8062831484],[.00855346844,1.16520322459,78263.70942472259],[.00165590362,4.11969163423,104351.61256629678],[.00034561897,.77930768443,130439.51570787099],[7583476e-11,3.71348404924,156527.41884944518]],[[26087.90313685529,0,0],[.01131199811,6.21874197797,26087.9031415742],[.00292242298,3.04449355541,52175.8062831484],[.00075775081,6.08568821653,78263.70942472259],[.00019676525,2.80965111777,104351.61256629678]]],[[[.11737528961,1.98357498767,26087.9031415742],[.02388076996,5.03738959686,52175.8062831484],[.01222839532,3.14159265359,0],[.0054325181,1.79644363964,78263.70942472259],[.0012977877,4.83232503958,104351.61256629678],[.00031866927,1.58088495658,130439.51570787099],[7963301e-11,4.60972126127,156527.41884944518]],[[.00274646065,3.95008450011,26087.9031415742],[.00099737713,3.14159265359,0]]],[[[.39528271651,0,0],[.07834131818,6.19233722598,26087.9031415742],[.00795525558,2.95989690104,52175.8062831484],[.00121281764,6.01064153797,78263.70942472259],[.00021921969,2.77820093972,104351.61256629678],[4354065e-11,5.82894543774,130439.51570787099]],[[.0021734774,4.65617158665,26087.9031415742],[.00044141826,1.42385544001,52175.8062831484]]]],Venus:[[[[3.17614666774,0,0],[.01353968419,5.59313319619,10213.285546211],[.00089891645,5.30650047764,20426.571092422],[5477194e-11,4.41630661466,7860.4193924392],[3455741e-11,2.6996444782,11790.6290886588],[2372061e-11,2.99377542079,3930.2096962196],[1317168e-11,5.18668228402,26.2983197998],[1664146e-11,4.25018630147,1577.3435424478],[1438387e-11,4.15745084182,9683.5945811164],[1200521e-11,6.15357116043,30639.856638633]],[[10213.28554621638,0,0],[.00095617813,2.4640651111,10213.285546211],[7787201e-11,.6247848222,20426.571092422]]],[[[.05923638472,.26702775812,10213.285546211],[.00040107978,1.14737178112,20426.571092422],[.00032814918,3.14159265359,0]],[[.00287821243,1.88964962838,10213.285546211]]],[[[.72334820891,0,0],[.00489824182,4.02151831717,10213.285546211],[1658058e-11,4.90206728031,20426.571092422],[1378043e-11,1.12846591367,11790.6290886588],[1632096e-11,2.84548795207,7860.4193924392],[498395e-11,2.58682193892,9683.5945811164],[221985e-11,2.01346696541,19367.1891622328],[237454e-11,2.55136053886,15720.8387848784]],[[.00034551041,.89198706276,10213.285546211]]]],Earth:[[[[1.75347045673,0,0],[.03341656453,4.66925680415,6283.0758499914],[.00034894275,4.62610242189,12566.1516999828],[3417572e-11,2.82886579754,3.523118349],[3497056e-11,2.74411783405,5753.3848848968],[3135899e-11,3.62767041756,77713.7714681205],[2676218e-11,4.41808345438,7860.4193924392],[2342691e-11,6.13516214446,3930.2096962196],[1273165e-11,2.03709657878,529.6909650946],[1324294e-11,.74246341673,11506.7697697936],[901854e-11,2.04505446477,26.2983197998],[1199167e-11,1.10962946234,1577.3435424478],[857223e-11,3.50849152283,398.1490034082],[779786e-11,1.17882681962,5223.6939198022],[99025e-10,5.23268072088,5884.9268465832],[753141e-11,2.53339052847,5507.5532386674],[505267e-11,4.58292599973,18849.2275499742],[492392e-11,4.20505711826,775.522611324],[356672e-11,2.91954114478,.0673103028],[284125e-11,1.89869240932,796.2980068164],[242879e-11,.34481445893,5486.777843175],[317087e-11,5.84901948512,11790.6290886588],[271112e-11,.31486255375,10977.078804699],[206217e-11,4.80646631478,2544.3144198834],[205478e-11,1.86953770281,5573.1428014331],[202318e-11,2.45767790232,6069.7767545534],[126225e-11,1.08295459501,20.7753954924],[155516e-11,.83306084617,213.299095438]],[[6283.0758499914,0,0],[.00206058863,2.67823455808,6283.0758499914],[4303419e-11,2.63512233481,12566.1516999828]],[[8721859e-11,1.07253635559,6283.0758499914]]],[[],[[.00227777722,3.4137662053,6283.0758499914],[3805678e-11,3.37063423795,12566.1516999828]]],[[[1.00013988784,0,0],[.01670699632,3.09846350258,6283.0758499914],[.00013956024,3.05524609456,12566.1516999828],[308372e-10,5.19846674381,77713.7714681205],[1628463e-11,1.17387558054,5753.3848848968],[1575572e-11,2.84685214877,7860.4193924392],[924799e-11,5.45292236722,11506.7697697936],[542439e-11,4.56409151453,3930.2096962196],[47211e-10,3.66100022149,5884.9268465832],[85831e-11,1.27079125277,161000.6857376741],[57056e-11,2.01374292245,83996.84731811189],[55736e-11,5.2415979917,71430.69561812909],[174844e-11,3.01193636733,18849.2275499742],[243181e-11,4.2734953079,11790.6290886588]],[[.00103018607,1.10748968172,6283.0758499914],[1721238e-11,1.06442300386,12566.1516999828]],[[4359385e-11,5.78455133808,6283.0758499914]]]],Mars:[[[[6.20347711581,0,0],[.18656368093,5.0503710027,3340.6124266998],[.01108216816,5.40099836344,6681.2248533996],[.00091798406,5.75478744667,10021.8372800994],[.00027744987,5.97049513147,3.523118349],[.00010610235,2.93958560338,2281.2304965106],[.00012315897,.84956094002,2810.9214616052],[8926784e-11,4.15697846427,.0172536522],[8715691e-11,6.11005153139,13362.4497067992],[6797556e-11,.36462229657,398.1490034082],[7774872e-11,3.33968761376,5621.8429232104],[3575078e-11,1.6618650571,2544.3144198834],[4161108e-11,.22814971327,2942.4634232916],[3075252e-11,.85696614132,191.4482661116],[2628117e-11,.64806124465,3337.0893083508],[2937546e-11,6.07893711402,.0673103028],[2389414e-11,5.03896442664,796.2980068164],[2579844e-11,.02996736156,3344.1355450488],[1528141e-11,1.14979301996,6151.533888305],[1798806e-11,.65634057445,529.6909650946],[1264357e-11,3.62275122593,5092.1519581158],[1286228e-11,3.06796065034,2146.1654164752],[1546404e-11,2.91579701718,1751.539531416],[1024902e-11,3.69334099279,8962.4553499102],[891566e-11,.18293837498,16703.062133499],[858759e-11,2.4009381194,2914.0142358238],[832715e-11,2.46418619474,3340.5951730476],[83272e-10,4.49495782139,3340.629680352],[712902e-11,3.66335473479,1059.3819301892],[748723e-11,3.82248614017,155.4203994342],[723861e-11,.67497311481,3738.761430108],[635548e-11,2.92182225127,8432.7643848156],[655162e-11,.48864064125,3127.3133312618],[550474e-11,3.81001042328,.9803210682],[55275e-10,4.47479317037,1748.016413067],[425966e-11,.55364317304,6283.0758499914],[415131e-11,.49662285038,213.299095438],[472167e-11,3.62547124025,1194.4470102246],[306551e-11,.38052848348,6684.7479717486],[312141e-11,.99853944405,6677.7017350506],[293198e-11,4.22131299634,20.7753954924],[302375e-11,4.48618007156,3532.0606928114],[274027e-11,.54222167059,3340.545116397],[281079e-11,5.88163521788,1349.8674096588],[231183e-11,1.28242156993,3870.3033917944],[283602e-11,5.7688543494,3149.1641605882],[236117e-11,5.75503217933,3333.498879699],[274033e-11,.13372524985,3340.6797370026],[299395e-11,2.78323740866,6254.6266625236]],[[3340.61242700512,0,0],[.01457554523,3.60433733236,3340.6124266998],[.00168414711,3.92318567804,6681.2248533996],[.00020622975,4.26108844583,10021.8372800994],[3452392e-11,4.7321039319,3.523118349],[2586332e-11,4.60670058555,13362.4497067992],[841535e-11,4.45864030426,2281.2304965106]],[[.00058152577,2.04961712429,3340.6124266998],[.00013459579,2.45738706163,6681.2248533996]]],[[[.03197134986,3.76832042431,3340.6124266998],[.00298033234,4.10616996305,6681.2248533996],[.00289104742,0,0],[.00031365539,4.4465105309,10021.8372800994],[34841e-9,4.7881254926,13362.4497067992]],[[.00217310991,6.04472194776,3340.6124266998],[.00020976948,3.14159265359,0],[.00012834709,1.60810667915,6681.2248533996]]],[[[1.53033488271,0,0],[.1418495316,3.47971283528,3340.6124266998],[.00660776362,3.81783443019,6681.2248533996],[.00046179117,4.15595316782,10021.8372800994],[8109733e-11,5.55958416318,2810.9214616052],[7485318e-11,1.77239078402,5621.8429232104],[5523191e-11,1.3643630377,2281.2304965106],[382516e-10,4.49407183687,13362.4497067992],[2306537e-11,.09081579001,2544.3144198834],[1999396e-11,5.36059617709,3337.0893083508],[2484394e-11,4.9254563992,2942.4634232916],[1960195e-11,4.74249437639,3344.1355450488],[1167119e-11,2.11260868341,5092.1519581158],[1102816e-11,5.00908403998,398.1490034082],[899066e-11,4.40791133207,529.6909650946],[992252e-11,5.83861961952,6151.533888305],[807354e-11,2.10217065501,1059.3819301892],[797915e-11,3.44839203899,796.2980068164],[740975e-11,1.49906336885,2146.1654164752]],[[.01107433345,2.03250524857,3340.6124266998],[.00103175887,2.37071847807,6681.2248533996],[128772e-9,0,0],[.0001081588,2.70888095665,10021.8372800994]],[[.00044242249,.47930604954,3340.6124266998],[8138042e-11,.86998389204,6681.2248533996]]]],Jupiter:[[[[.59954691494,0,0],[.09695898719,5.06191793158,529.6909650946],[.00573610142,1.44406205629,7.1135470008],[.00306389205,5.41734730184,1059.3819301892],[.00097178296,4.14264726552,632.7837393132],[.00072903078,3.64042916389,522.5774180938],[.00064263975,3.41145165351,103.0927742186],[.00039806064,2.29376740788,419.4846438752],[.00038857767,1.27231755835,316.3918696566],[.00027964629,1.7845459182,536.8045120954],[.0001358973,5.7748104079,1589.0728952838],[8246349e-11,3.5822792584,206.1855484372],[8768704e-11,3.63000308199,949.1756089698],[7368042e-11,5.0810119427,735.8765135318],[626315e-10,.02497628807,213.299095438],[6114062e-11,4.51319998626,1162.4747044078],[4905396e-11,1.32084470588,110.2063212194],[5305285e-11,1.30671216791,14.2270940016],[5305441e-11,4.18625634012,1052.2683831884],[4647248e-11,4.69958103684,3.9321532631],[3045023e-11,4.31676431084,426.598190876],[2609999e-11,1.56667394063,846.0828347512],[2028191e-11,1.06376530715,3.1813937377],[1764763e-11,2.14148655117,1066.49547719],[1722972e-11,3.88036268267,1265.5674786264],[1920945e-11,.97168196472,639.897286314],[1633223e-11,3.58201833555,515.463871093],[1431999e-11,4.29685556046,625.6701923124],[973272e-11,4.09764549134,95.9792272178]],[[529.69096508814,0,0],[.00489503243,4.2208293947,529.6909650946],[.00228917222,6.02646855621,7.1135470008],[.00030099479,4.54540782858,1059.3819301892],[.0002072092,5.45943156902,522.5774180938],[.00012103653,.16994816098,536.8045120954],[6067987e-11,4.42422292017,103.0927742186],[5433968e-11,3.98480737746,419.4846438752],[4237744e-11,5.89008707199,14.2270940016]],[[.00047233601,4.32148536482,7.1135470008],[.00030649436,2.929777887,529.6909650946],[.00014837605,3.14159265359,0]]],[[[.02268615702,3.55852606721,529.6909650946],[.00109971634,3.90809347197,1059.3819301892],[.00110090358,0,0],[8101428e-11,3.60509572885,522.5774180938],[6043996e-11,4.25883108339,1589.0728952838],[6437782e-11,.30627119215,536.8045120954]],[[.00078203446,1.52377859742,529.6909650946]]],[[[5.20887429326,0,0],[.25209327119,3.49108639871,529.6909650946],[.00610599976,3.84115365948,1059.3819301892],[.00282029458,2.57419881293,632.7837393132],[.00187647346,2.07590383214,522.5774180938],[.00086792905,.71001145545,419.4846438752],[.00072062974,.21465724607,536.8045120954],[.00065517248,5.9799588479,316.3918696566],[.00029134542,1.67759379655,103.0927742186],[.00030135335,2.16132003734,949.1756089698],[.00023453271,3.54023522184,735.8765135318],[.00022283743,4.19362594399,1589.0728952838],[.00023947298,.2745803748,7.1135470008],[.00013032614,2.96042965363,1162.4747044078],[970336e-10,1.90669633585,206.1855484372],[.00012749023,2.71550286592,1052.2683831884],[7057931e-11,2.18184839926,1265.5674786264],[6137703e-11,6.26418240033,846.0828347512],[2616976e-11,2.00994012876,1581.959348283]],[[.0127180152,2.64937512894,529.6909650946],[.00061661816,3.00076460387,1059.3819301892],[.00053443713,3.89717383175,522.5774180938],[.00031185171,4.88276958012,536.8045120954],[.00041390269,0,0]]]],Saturn:[[[[.87401354025,0,0],[.11107659762,3.96205090159,213.299095438],[.01414150957,4.58581516874,7.1135470008],[.00398379389,.52112032699,206.1855484372],[.00350769243,3.30329907896,426.598190876],[.00206816305,.24658372002,103.0927742186],[792713e-9,3.84007056878,220.4126424388],[.00023990355,4.66976924553,110.2063212194],[.00016573588,.43719228296,419.4846438752],[.00014906995,5.76903183869,316.3918696566],[.0001582029,.93809155235,632.7837393132],[.00014609559,1.56518472,3.9321532631],[.00013160301,4.44891291899,14.2270940016],[.00015053543,2.71669915667,639.897286314],[.00013005299,5.98119023644,11.0457002639],[.00010725067,3.12939523827,202.2533951741],[5863206e-11,.23656938524,529.6909650946],[5227757e-11,4.20783365759,3.1813937377],[6126317e-11,1.76328667907,277.0349937414],[5019687e-11,3.17787728405,433.7117378768],[459255e-10,.61977744975,199.0720014364],[4005867e-11,2.24479718502,63.7358983034],[2953796e-11,.98280366998,95.9792272178],[387367e-10,3.22283226966,138.5174968707],[2461186e-11,2.03163875071,735.8765135318],[3269484e-11,.77492638211,949.1756089698],[1758145e-11,3.2658010994,522.5774180938],[1640172e-11,5.5050445305,846.0828347512],[1391327e-11,4.02333150505,323.5054166574],[1580648e-11,4.37265307169,309.2783226558],[1123498e-11,2.83726798446,415.5524906121],[1017275e-11,3.71700135395,227.5261894396],[848642e-11,3.1915017083,209.3669421749]],[[213.2990952169,0,0],[.01297370862,1.82834923978,213.299095438],[.00564345393,2.88499717272,7.1135470008],[.00093734369,1.06311793502,426.598190876],[.00107674962,2.27769131009,206.1855484372],[.00040244455,2.04108104671,220.4126424388],[.00019941774,1.2795439047,103.0927742186],[.00010511678,2.7488034213,14.2270940016],[6416106e-11,.38238295041,639.897286314],[4848994e-11,2.43037610229,419.4846438752],[4056892e-11,2.92133209468,110.2063212194],[3768635e-11,3.6496533078,3.9321532631]],[[.0011644133,1.17988132879,7.1135470008],[.00091841837,.0732519584,213.299095438],[.00036661728,0,0],[.00015274496,4.06493179167,206.1855484372]]],[[[.04330678039,3.60284428399,213.299095438],[.00240348302,2.85238489373,426.598190876],[.00084745939,0,0],[.00030863357,3.48441504555,220.4126424388],[.00034116062,.57297307557,206.1855484372],[.0001473407,2.11846596715,639.897286314],[9916667e-11,5.79003188904,419.4846438752],[6993564e-11,4.7360468972,7.1135470008],[4807588e-11,5.43305312061,316.3918696566]],[[.00198927992,4.93901017903,213.299095438],[.00036947916,3.14159265359,0],[.00017966989,.5197943111,426.598190876]]],[[[9.55758135486,0,0],[.52921382865,2.39226219573,213.299095438],[.01873679867,5.2354960466,206.1855484372],[.01464663929,1.64763042902,426.598190876],[.00821891141,5.93520042303,316.3918696566],[.00547506923,5.0153261898,103.0927742186],[.0037168465,2.27114821115,220.4126424388],[.00361778765,3.13904301847,7.1135470008],[.00140617506,5.70406606781,632.7837393132],[.00108974848,3.29313390175,110.2063212194],[.00069006962,5.94099540992,419.4846438752],[.00061053367,.94037691801,639.897286314],[.00048913294,1.55733638681,202.2533951741],[.00034143772,.19519102597,277.0349937414],[.00032401773,5.47084567016,949.1756089698],[.00020936596,.46349251129,735.8765135318],[9796004e-11,5.20477537945,1265.5674786264],[.00011993338,5.98050967385,846.0828347512],[208393e-9,1.52102476129,433.7117378768],[.00015298404,3.0594381494,529.6909650946],[6465823e-11,.17732249942,1052.2683831884],[.00011380257,1.7310542704,522.5774180938],[3419618e-11,4.94550542171,1581.959348283]],[[.0618298134,.2584351148,213.299095438],[.00506577242,.71114625261,206.1855484372],[.00341394029,5.79635741658,426.598190876],[.00188491195,.47215589652,220.4126424388],[.00186261486,3.14159265359,0],[.00143891146,1.40744822888,7.1135470008]],[[.00436902572,4.78671677509,213.299095438]]]],Uranus:[[[[5.48129294297,0,0],[.09260408234,.89106421507,74.7815985673],[.01504247898,3.6271926092,1.4844727083],[.00365981674,1.89962179044,73.297125859],[.00272328168,3.35823706307,149.5631971346],[.00070328461,5.39254450063,63.7358983034],[.00068892678,6.09292483287,76.2660712756],[.00061998615,2.26952066061,2.9689454166],[.00061950719,2.85098872691,11.0457002639],[.0002646877,3.14152083966,71.8126531507],[.00025710476,6.11379840493,454.9093665273],[.0002107885,4.36059339067,148.0787244263],[.00017818647,1.74436930289,36.6485629295],[.00014613507,4.73732166022,3.9321532631],[.00011162509,5.8268179635,224.3447957019],[.0001099791,.48865004018,138.5174968707],[9527478e-11,2.95516862826,35.1640902212],[7545601e-11,5.236265824,109.9456887885],[4220241e-11,3.23328220918,70.8494453042],[40519e-9,2.277550173,151.0476698429],[3354596e-11,1.0654900738,4.4534181249],[2926718e-11,4.62903718891,9.5612275556],[349034e-10,5.48306144511,146.594251718],[3144069e-11,4.75199570434,77.7505439839],[2922333e-11,5.35235361027,85.8272988312],[2272788e-11,4.36600400036,70.3281804424],[2051219e-11,1.51773566586,.1118745846],[2148602e-11,.60745949945,38.1330356378],[1991643e-11,4.92437588682,277.0349937414],[1376226e-11,2.04283539351,65.2203710117],[1666902e-11,3.62744066769,380.12776796],[1284107e-11,3.11347961505,202.2533951741],[1150429e-11,.93343589092,3.1813937377],[1533221e-11,2.58594681212,52.6901980395],[1281604e-11,.54271272721,222.8603229936],[1372139e-11,4.19641530878,111.4301614968],[1221029e-11,.1990065003,108.4612160802],[946181e-11,1.19253165736,127.4717966068],[1150989e-11,4.17898916639,33.6796175129]],[[74.7815986091,0,0],[.00154332863,5.24158770553,74.7815985673],[.00024456474,1.71260334156,1.4844727083],[9258442e-11,.4282973235,11.0457002639],[8265977e-11,1.50218091379,63.7358983034],[915016e-10,1.41213765216,149.5631971346]]],[[[.01346277648,2.61877810547,74.7815985673],[623414e-9,5.08111189648,149.5631971346],[.00061601196,3.14159265359,0],[9963722e-11,1.61603805646,76.2660712756],[992616e-10,.57630380333,73.297125859]],[[.00034101978,.01321929936,74.7815985673]]],[[[19.21264847206,0,0],[.88784984413,5.60377527014,74.7815985673],[.03440836062,.32836099706,73.297125859],[.0205565386,1.7829515933,149.5631971346],[.0064932241,4.52247285911,76.2660712756],[.00602247865,3.86003823674,63.7358983034],[.00496404167,1.40139935333,454.9093665273],[.00338525369,1.58002770318,138.5174968707],[.00243509114,1.57086606044,71.8126531507],[.00190522303,1.99809394714,1.4844727083],[.00161858838,2.79137786799,148.0787244263],[.00143706183,1.38368544947,11.0457002639],[.00093192405,.17437220467,36.6485629295],[.00071424548,4.24509236074,224.3447957019],[.00089806014,3.66105364565,109.9456887885],[.00039009723,1.66971401684,70.8494453042],[.00046677296,1.39976401694,35.1640902212],[.00039025624,3.36234773834,277.0349937414],[.00036755274,3.88649278513,146.594251718],[.00030348723,.70100838798,151.0476698429],[.00029156413,3.180563367,77.7505439839],[.00022637073,.72518687029,529.6909650946],[.00011959076,1.7504339214,984.6003316219],[.00025620756,5.25656086672,380.12776796]],[[.01479896629,3.67205697578,74.7815985673]]]],Neptune:[[[[5.31188633046,0,0],[.0179847553,2.9010127389,38.1330356378],[.01019727652,.48580922867,1.4844727083],[.00124531845,4.83008090676,36.6485629295],[.00042064466,5.41054993053,2.9689454166],[.00037714584,6.09221808686,35.1640902212],[.00033784738,1.24488874087,76.2660712756],[.00016482741,7727998e-11,491.5579294568],[9198584e-11,4.93747051954,39.6175083461],[899425e-10,.27462171806,175.1660598002]],[[38.13303563957,0,0],[.00016604172,4.86323329249,1.4844727083],[.00015744045,2.27887427527,38.1330356378]]],[[[.03088622933,1.44104372644,38.1330356378],[.00027780087,5.91271884599,76.2660712756],[.00027623609,0,0],[.00015355489,2.52123799551,36.6485629295],[.00015448133,3.50877079215,39.6175083461]]],[[[30.07013205828,0,0],[.27062259632,1.32999459377,38.1330356378],[.01691764014,3.25186135653,36.6485629295],[.00807830553,5.18592878704,1.4844727083],[.0053776051,4.52113935896,35.1640902212],[.00495725141,1.5710564165,491.5579294568],[.00274571975,1.84552258866,175.1660598002],[.0001201232,1.92059384991,1021.2488945514],[.00121801746,5.79754470298,76.2660712756],[.00100896068,.3770272493,73.297125859],[.00135134092,3.37220609835,39.6175083461],[7571796e-11,1.07149207335,388.4651552382]]]]};function i0(t){var e,r,i,n,a,s,c;let u=2e3+(t-14)/Zf;return u<-500?(e=(u-1820)/100,-20+32*e*e):u<500?(e=u/100,r=e*e,i=e*r,n=r*r,a=r*i,s=i*i,10583.6-1014.41*e+33.78311*r-5.952053*i-.1798452*n+.022174192*a+.0090316521*s):u<1600?(e=(u-1e3)/100,r=e*e,i=e*r,n=r*r,a=r*i,s=i*i,1574.2-556.01*e+71.23472*r+.319781*i-.8503463*n-.005050998*a+.0083572073*s):u<1700?(e=u-1600,r=e*e,i=e*r,120-.9808*e-.01532*r+i/7129):u<1800?(e=u-1700,r=e*e,i=e*r,n=r*r,8.83+.1603*e-.0059285*r+13336e-8*i-n/1174e3):u<1860?(e=u-1800,r=e*e,i=e*r,n=r*r,a=r*i,s=i*i,c=i*n,13.72-.332447*e+.0068612*r+.0041116*i-37436e-8*n+121272e-10*a-1699e-10*s+875e-12*c):u<1900?(e=u-1860,r=e*e,i=e*r,n=r*r,a=r*i,7.62+.5737*e-.251754*r+.01680668*i-.0004473624*n+a/233174):u<1920?(e=u-1900,r=e*e,i=e*r,n=r*r,-2.79+1.494119*e-.0598939*r+.0061966*i-197e-6*n):u<1941?(e=u-1920,r=e*e,i=e*r,21.2+.84493*e-.0761*r+.0020936*i):u<1961?(e=u-1950,r=e*e,i=e*r,29.07+.407*e-r/233+i/2547):u<1986?(e=u-1975,r=e*e,i=e*r,45.45+1.067*e-r/260-i/718):u<2005?(e=u-2e3,r=e*e,i=e*r,n=r*r,a=r*i,63.86+.3345*e-.060374*r+.0017275*i+651814e-9*n+2373599e-11*a):u<2050?(e=u-2e3,62.92+.32217*e+.005589*e*e):u<2150?(e=(u-1820)/100,-20+32*e*e-.5628*(2150-u)):(e=(u-1820)/100,-20+32*e*e)}var n0=i0;function Dl(t){return t+n0(t)/86400}var Fi=class t{constructor(e){if(e instanceof t){this.date=e.date,this.ut=e.ut,this.tt=e.tt;return}let r=1e3*3600*24;if(e instanceof Date&&Number.isFinite(e.getTime())){this.date=e,this.ut=(e.getTime()-Cl.getTime())/r,this.tt=Dl(this.ut);return}if(Number.isFinite(e)){this.date=new Date(Cl.getTime()+e*r),this.ut=e,this.tt=Dl(this.ut);return}throw"Argument must be a Date object, an AstroTime object, or a numeric UTC Julian date."}static FromTerrestrialTime(e){let r=new t(e);for(;;){let i=e-r.tt;if(Math.abs(i)<1e-12)return r;r=r.AddDays(i)}}toString(){return this.date.toISOString()}AddDays(e){return new t(this.ut+e)}};function ni(t){return t instanceof Fi?t:new Fi(t)}function a0(t){function e(R){return R%jf*Oi}let r=t.tt/36525,i=e(128710479305e-5+r*1295965810481e-4),n=e(335779.526232+r*17395272628478e-4),a=e(107226070369e-5+r*1602961601209e-3),s=e(450160.398036-r*69628905431e-4),c=Math.sin(s),u=Math.cos(s),m=(-172064161-174666*r)*c+33386*u,d=(92052331+9086*r)*u+15377*c,p=2*(n-a+s);return c=Math.sin(p),u=Math.cos(p),m+=(-13170906-1675*r)*c-13696*u,d+=(5730336-3015*r)*u-4587*c,p=2*(n+s),c=Math.sin(p),u=Math.cos(p),m+=(-2276413-234*r)*c+2796*u,d+=(978459-485*r)*u+1374*c,p=2*s,c=Math.sin(p),u=Math.cos(p),m+=(2074554+207*r)*c-698*u,d+=(-897492+470*r)*u-291*c,c=Math.sin(i),u=Math.cos(i),m+=(1475877-3633*r)*c+11817*u,d+=(73871-184*r)*u-1924*c,{dpsi:-135e-6+m*1e-7,deps:388e-6+d*1e-7}}function zl(t){var e=t.tt/36525,r=((((-434e-10*e-576e-9)*e+.0020034)*e-1831e-7)*e-46.836769)*e+84381.406;return r/3600}var _a;function kl(t){if(!_a||Math.abs(_a.tt-t.tt)>1e-6){let e=a0(t),r=zl(t),i=r+e.deps/3600;_a={tt:t.tt,dpsi:e.dpsi,deps:e.deps,ee:e.dpsi*Math.cos(r*ii)/15,mobl:r,tobl:i}}return _a}function s0(t,e){let r=t*ii,i=Math.cos(r),n=Math.sin(r);return[e[0],e[1]*i-e[2]*n,e[1]*n+e[2]*i]}function o0(t,e){return s0(zl(t),e)}function c0(t){let e=t.tt/36525;function r(C,W){let Z=[],re;for(re=0;re<=W-C;++re)Z.push(0);return{min:C,array:Z}}function i(C,W,Z,re){let ue=[];for(let Ie=0;Ie<=W-C;++Ie)ue.push(r(Z,re));return{min:C,array:ue}}function n(C,W,Z){let re=C.array[W-C.min];return re.array[Z-re.min]}function a(C,W,Z,re){let ue=C.array[W-C.min];ue.array[Z-ue.min]=re}let s,c,u,m,d,p,R,L,Q,w,N,P,E,b,Y,ee,ae,fe,ne,ve,Ye,ye,Be,_t=i(-6,6,1,4),be=i(-6,6,1,4);function lt(C,W){return n(_t,C,W)}function se(C,W){return n(be,C,W)}function ke(C,W,Z){return a(_t,C,W,Z)}function Qe(C,W,Z){return a(be,C,W,Z)}function me(C,W,Z,re,ue){ue(C*Z-W*re,W*Z+C*re)}function ge(C){return Math.sin(Ir*C)}R=e*e,Q=0,Be=0,N=0,P=3422.7;var dt=ge(.19833+.05611*e),Ke=ge(.27869+.04508*e),rt=ge(.16827-.36903*e),vt=ge(.34734-5.37261*e),St=ge(.10498-5.37899*e),we=ge(.42681-.41855*e),ft=ge(.14943-5.37511*e);for(fe=.84*dt+.31*Ke+14.27*rt+7.26*vt+.28*St+.24*we,ne=2.94*dt+.31*Ke+14.27*rt+9.34*vt+1.12*St+.83*we,ve=-6.4*dt-1.89*we,Ye=.21*dt+.31*Ke+14.27*rt-88.7*vt-15.3*St+.24*we-1.86*ft,ye=fe-ve,L=-3332e-9*ge(.59734-5.37261*e)-539e-9*ge(.35498-5.37899*e)-64e-9*ge(.39943-5.37511*e),E=Ir*bi(.60643382+1336.85522467*e-313e-8*R)+fe/Wr,b=Ir*bi(.37489701+1325.55240982*e+2565e-8*R)+ne/Wr,Y=Ir*bi(.99312619+99.99735956*e-44e-8*R)+ve/Wr,ee=Ir*bi(.25909118+1342.2278298*e-892e-8*R)+Ye/Wr,ae=Ir*bi(.82736186+1236.85308708*e-397e-8*R)+ye/Wr,d=1;d<=4;++d){switch(d){case 1:u=b,c=4,m=1.000002208;break;case 2:u=Y,c=3,m=.997504612-.002495388*e;break;case 3:u=ee,c=4,m=1.000002708+139.978*L;break;case 4:u=ae,c=6,m=1;break;default:throw`Internal error: I = ${d}`}for(ke(0,d,1),ke(1,d,Math.cos(u)*m),Qe(0,d,0),Qe(1,d,Math.sin(u)*m),p=2;p<=c;++p)me(lt(p-1,d),se(p-1,d),lt(1,d),se(1,d),(C,W)=>(ke(p,d,C),Qe(p,d,W)));for(p=1;p<=c;++p)ke(-p,d,lt(p,d)),Qe(-p,d,-se(p,d))}function Et(C,W,Z,re){for(var ue={x:1,y:0},Ie=[0,C,W,Z,re],oe=1;oe<=4;++oe)Ie[oe]!==0&&me(ue.x,ue.y,lt(Ie[oe],oe),se(Ie[oe],oe),(Ue,je)=>(ue.x=Ue,ue.y=je));return ue}function g(C,W,Z,re,ue,Ie,oe,Ue){var je=Et(ue,Ie,oe,Ue);Q+=C*je.y,Be+=W*je.y,N+=Z*je.x,P+=re*je.x}g(13.902,14.06,-.001,.2607,0,0,0,4),g(.403,-4.01,.394,.0023,0,0,0,3),g(2369.912,2373.36,.601,28.2333,0,0,0,2),g(-125.154,-112.79,-.725,-.9781,0,0,0,1),g(1.979,6.98,-.445,.0433,1,0,0,4),g(191.953,192.72,.029,3.0861,1,0,0,2),g(-8.466,-13.51,.455,-.1093,1,0,0,1),g(22639.5,22609.07,.079,186.5398,1,0,0,0),g(18.609,3.59,-.094,.0118,1,0,0,-1),g(-4586.465,-4578.13,-.077,34.3117,1,0,0,-2),g(3.215,5.44,.192,-.0386,1,0,0,-3),g(-38.428,-38.64,.001,.6008,1,0,0,-4),g(-.393,-1.43,-.092,.0086,1,0,0,-6),g(-.289,-1.59,.123,-.0053,0,1,0,4),g(-24.42,-25.1,.04,-.3,0,1,0,2),g(18.023,17.93,.007,.1494,0,1,0,1),g(-668.146,-126.98,-1.302,-.3997,0,1,0,0),g(.56,.32,-.001,-.0037,0,1,0,-1),g(-165.145,-165.06,.054,1.9178,0,1,0,-2),g(-1.877,-6.46,-.416,.0339,0,1,0,-4),g(.213,1.02,-.074,.0054,2,0,0,4),g(14.387,14.78,-.017,.2833,2,0,0,2),g(-.586,-1.2,.054,-.01,2,0,0,1),g(769.016,767.96,.107,10.1657,2,0,0,0),g(1.75,2.01,-.018,.0155,2,0,0,-1),g(-211.656,-152.53,5.679,-.3039,2,0,0,-2),g(1.225,.91,-.03,-.0088,2,0,0,-3),g(-30.773,-34.07,-.308,.3722,2,0,0,-4),g(-.57,-1.4,-.074,.0109,2,0,0,-6),g(-2.921,-11.75,.787,-.0484,1,1,0,2),g(1.267,1.52,-.022,.0164,1,1,0,1),g(-109.673,-115.18,.461,-.949,1,1,0,0),g(-205.962,-182.36,2.056,1.4437,1,1,0,-2),g(.233,.36,.012,-.0025,1,1,0,-3),g(-4.391,-9.66,-.471,.0673,1,1,0,-4),g(.283,1.53,-.111,.006,1,-1,0,4),g(14.577,31.7,-1.54,.2302,1,-1,0,2),g(147.687,138.76,.679,1.1528,1,-1,0,0),g(-1.089,.55,.021,0,1,-1,0,-1),g(28.475,23.59,-.443,-.2257,1,-1,0,-2),g(-.276,-.38,-.006,-.0036,1,-1,0,-3),g(.636,2.27,.146,-.0102,1,-1,0,-4),g(-.189,-1.68,.131,-.0028,0,2,0,2),g(-7.486,-.66,-.037,-.0086,0,2,0,0),g(-8.096,-16.35,-.74,.0918,0,2,0,-2),g(-5.741,-.04,0,-9e-4,0,0,2,2),g(.255,0,0,0,0,0,2,1),g(-411.608,-.2,0,-.0124,0,0,2,0),g(.584,.84,0,.0071,0,0,2,-1),g(-55.173,-52.14,0,-.1052,0,0,2,-2),g(.254,.25,0,-.0017,0,0,2,-3),g(.025,-1.67,0,.0031,0,0,2,-4),g(1.06,2.96,-.166,.0243,3,0,0,2),g(36.124,50.64,-1.3,.6215,3,0,0,0),g(-13.193,-16.4,.258,-.1187,3,0,0,-2),g(-1.187,-.74,.042,.0074,3,0,0,-4),g(-.293,-.31,-.002,.0046,3,0,0,-6),g(-.29,-1.45,.116,-.0051,2,1,0,2),g(-7.649,-10.56,.259,-.1038,2,1,0,0),g(-8.627,-7.59,.078,-.0192,2,1,0,-2),g(-2.74,-2.54,.022,.0324,2,1,0,-4),g(1.181,3.32,-.212,.0213,2,-1,0,2),g(9.703,11.67,-.151,.1268,2,-1,0,0),g(-.352,-.37,.001,-.0028,2,-1,0,-1),g(-2.494,-1.17,-.003,-.0017,2,-1,0,-2),g(.36,.2,-.012,-.0043,2,-1,0,-4),g(-1.167,-1.25,.008,-.0106,1,2,0,0),g(-7.412,-6.12,.117,.0484,1,2,0,-2),g(-.311,-.65,-.032,.0044,1,2,0,-4),g(.757,1.82,-.105,.0112,1,-2,0,2),g(2.58,2.32,.027,.0196,1,-2,0,0),g(2.533,2.4,-.014,-.0212,1,-2,0,-2),g(-.344,-.57,-.025,.0036,0,3,0,-2),g(-.992,-.02,0,0,1,0,2,2),g(-45.099,-.02,0,-.001,1,0,2,0),g(-.179,-9.52,0,-.0833,1,0,2,-2),g(-.301,-.33,0,.0014,1,0,2,-4),g(-6.382,-3.37,0,-.0481,1,0,-2,2),g(39.528,85.13,0,-.7136,1,0,-2,0),g(9.366,.71,0,-.0112,1,0,-2,-2),g(.202,.02,0,0,1,0,-2,-4),g(.415,.1,0,.0013,0,1,2,0),g(-2.152,-2.26,0,-.0066,0,1,2,-2),g(-1.44,-1.3,0,.0014,0,1,-2,2),g(.384,-.04,0,0,0,1,-2,-2),g(1.938,3.6,-.145,.0401,4,0,0,0),g(-.952,-1.58,.052,-.013,4,0,0,-2),g(-.551,-.94,.032,-.0097,3,1,0,0),g(-.482,-.57,.005,-.0045,3,1,0,-2),g(.681,.96,-.026,.0115,3,-1,0,0),g(-.297,-.27,.002,-9e-4,2,2,0,-2),g(.254,.21,-.003,0,2,-2,0,-2),g(-.25,-.22,.004,.0014,1,3,0,-2),g(-3.996,0,0,4e-4,2,0,2,0),g(.557,-.75,0,-.009,2,0,2,-2),g(-.459,-.38,0,-.0053,2,0,-2,2),g(-1.298,.74,0,4e-4,2,0,-2,0),g(.538,1.14,0,-.0141,2,0,-2,-2),g(.263,.02,0,0,1,1,2,0),g(.426,.07,0,-6e-4,1,1,-2,-2),g(-.304,.03,0,3e-4,1,-1,2,0),g(-.372,-.19,0,-.0027,1,-1,-2,2),g(.418,0,0,0,0,0,4,0),g(-.33,-.04,0,0,3,0,2,0);function it(C,W,Z,re,ue){return C*Et(W,Z,re,ue).y}w=0,w+=it(-526.069,0,0,1,-2),w+=it(-3.352,0,0,1,-4),w+=it(44.297,1,0,1,-2),w+=it(-6,1,0,1,-4),w+=it(20.599,-1,0,1,0),w+=it(-30.598,-1,0,1,-2),w+=it(-24.649,-2,0,1,0),w+=it(-2,-2,0,1,-2),w+=it(-22.571,0,1,1,-2),w+=it(10.985,0,-1,1,-2),Q+=.82*ge(.7736-62.5512*e)+.31*ge(.0466-125.1025*e)+.35*ge(.5785-25.1042*e)+.66*ge(.4591+1335.8075*e)+.64*ge(.313-91.568*e)+1.14*ge(.148+1331.2898*e)+.21*ge(.5918+1056.5859*e)+.44*ge(.5784+1322.8595*e)+.24*ge(.2275-5.7374*e)+.28*ge(.2965+2.6929*e)+.33*ge(.3132+6.3368*e),s=ee+Be/Wr;let I=(1.000002708+139.978*L)*(18518.511+1.189+N)*Math.sin(s)-6.24*Math.sin(3*s)+w;return{geo_eclip_lon:Ir*bi((E+Q/Wr)/Ir),geo_eclip_lat:Math.PI/(180*3600)*I,distance_au:Wr*Jf/(.999953253*P)}}function l0(t,e){return[t.rot[0][0]*e[0]+t.rot[1][0]*e[1]+t.rot[2][0]*e[2],t.rot[0][1]*e[0]+t.rot[1][1]*e[1]+t.rot[2][1]*e[2],t.rot[0][2]*e[0]+t.rot[1][2]*e[1]+t.rot[2][2]*e[2]]}function u0(t,e,r){let i=Wl(e,r);return l0(i,t)}function Wl(t,e){let r=t.tt/36525,i=84381.406,n=((((-951e-10*r+132851e-9)*r-.00114045)*r-1.0790069)*r+5038.481507)*r,a=((((3337e-10*r-467e-9)*r-.00772503)*r+.0512623)*r-.025754)*r+i,s=((((-56e-9*r+170663e-9)*r-.00121197)*r-2.3814292)*r+10.556403)*r;i*=Oi,n*=Oi,a*=Oi,s*=Oi;let c=Math.sin(i),u=Math.cos(i),m=Math.sin(-n),d=Math.cos(-n),p=Math.sin(-a),R=Math.cos(-a),L=Math.sin(s),Q=Math.cos(s),w=Q*d-m*L*R,N=Q*m*u+L*R*d*u-c*L*p,P=Q*m*c+L*R*d*c+u*L*p,E=-L*d-m*Q*R,b=-L*m*u+Q*R*d*u-c*Q*p,Y=-L*m*c+Q*R*d*c+u*Q*p,ee=m*p,ae=-p*d*u-c*R,fe=-p*d*c+R*u;if(e===Nr.Into2000)return new Vr([[w,N,P],[E,b,Y],[ee,ae,fe]]);if(e===Nr.From2000)return new Vr([[w,E,ee],[N,b,ae],[P,Y,fe]]);throw"Invalid precess direction"}function h0(t){let e=.779057273264+.00273781191135448*t.ut,r=t.ut%1,i=360*((e+r)%1);return i<0&&(i+=360),i}var Ia;function d0(t){if(!Ia||Ia.tt!==t.tt){let e=t.tt/36525,r=15*kl(t).ee,i=h0(t),n=((r+.014506+((((-368e-10*e-29956e-9)*e-44e-8)*e+1.3915817)*e+4612.156534)*e)/3600+i)%360/15;n<0&&(n+=24),Ia={tt:t.tt,st:n}}return Ia.st}function f0(t){let e=ni(t);return d0(e)}function m0(t,e){let r=kl(t),i=r.mobl*ii,n=r.tobl*ii,a=r.dpsi*Oi,s=Math.cos(i),c=Math.sin(i),u=Math.cos(n),m=Math.sin(n),d=Math.cos(a),p=Math.sin(a),R=d,L=-p*s,Q=-p*c,w=p*u,N=d*s*u+c*m,P=d*c*u-s*m,E=p*m,b=d*s*m-c*u,Y=d*c*m+s*u;if(e===Nr.From2000)return new Vr([[R,w,E],[L,N,b],[Q,P,Y]]);if(e===Nr.Into2000)return new Vr([[R,L,Q],[w,N,P],[E,b,Y]]);throw"Invalid precess direction"}var Zt=class{constructor(e,r,i,n){this.x=e,this.y=r,this.z=i,this.t=n}Length(){return Math.hypot(this.x,this.y,this.z)}},uo=class{constructor(e,r,i,n,a,s,c){this.x=e,this.y=r,this.z=i,this.vx=n,this.vy=a,this.vz=s,this.t=c}},ho=class{constructor(e,r,i){this.lat=Na(e),this.lon=Na(r),this.dist=Na(i)}};var Vr=class{constructor(e){this.rot=e}};function fo(t){let e=ni(t),r=c0(e),i=r.distance_au*Math.cos(r.geo_eclip_lat),n=[i*Math.cos(r.geo_eclip_lon),i*Math.sin(r.geo_eclip_lon),r.distance_au*Math.sin(r.geo_eclip_lat)],a=o0(e,n),s=u0(a,e,Nr.Into2000);return new Zt(s[0],s[1],s[2],e)}function Bi(t,e,r){let i=1,n=0;for(let a of t){let s=0;for(let[u,m,d]of a)s+=u*Math.cos(m+e*d);let c=i*s;r&&(c%=Ir),n+=c,i*=e}return n}function to(t,e){let r=1,i=0,n=0,a=0;for(let s of t){let c=0,u=0;for(let[m,d,p]of s){let R=d+e*p;c+=m*p*Math.sin(R),a>0&&(u+=m*Math.cos(R))}n+=a*i*u-r*c,i=r,r*=e,++a}return n}var Cn=365250,mo=0,po=1,go=2;function vo(t){return new Or(t[0]+44036e-11*t[1]-190919e-12*t[2],-479966e-12*t[0]+.917482137087*t[1]-.397776982902*t[2],.397776982902*t[1]+.917482137087*t[2])}function Vl(t,e,r){let i=r*Math.cos(e),n=Math.cos(t),a=Math.sin(t);return[i*n,i*a,r*Math.sin(e)]}function Oa(t,e){let r=e.tt/Cn,i=Bi(t[mo],r,!0),n=Bi(t[po],r,!1),a=Bi(t[go],r,!1),s=Vl(i,n,a);return vo(s).ToAstroVector(e)}function p0(t,e){let r=e/Cn,i=Bi(t[mo],r,!0),n=Bi(t[po],r,!1),a=Bi(t[go],r,!1),s=to(t[mo],r),c=to(t[po],r),u=to(t[go],r),m=Math.cos(i),d=Math.sin(i),p=Math.cos(n),R=Math.sin(n),L=+(u*p*m)-a*R*m*c-a*p*d*s,Q=+(u*p*d)-a*R*d*c+a*p*m*s,w=+(u*R)+a*p*c,N=Vl(i,n,a),P=[L/Cn,Q/Cn,w/Cn],E=vo(N),b=vo(P);return new Hi(e,E,b)}function Ma(t,e,r,i){let n=i/(i+xo),a=Oa(Ui[r],e);t.x+=n*a.x,t.y+=n*a.y,t.z+=n*a.z}function g0(t){let e=new Zt(0,0,0,t);return Ma(e,t,Ze.Jupiter,so),Ma(e,t,Ze.Saturn,oo),Ma(e,t,Ze.Uranus,co),Ma(e,t,Ze.Neptune,lo),e}var Ao=51,v0=29200,Li=146,Mr=201,ri=[[-73e4,[-26.118207232108,-14.376168177825,3.384402515299],[.0016339372163656,-.0027861699588508,-.0013585880229445]],[-700800,[41.974905202127,-.448502952929,-12.770351505989],[.00073458569351457,.0022785014891658,.00048619778602049]],[-671600,[14.706930780744,44.269110540027,9.353698474772],[-.00210001479998,.00022295915939915,.00070143443551414]],[-642400,[-29.441003929957,-6.43016153057,6.858481011305],[.00084495803960544,-.0030783914758711,-.0012106305981192]],[-613200,[39.444396946234,-6.557989760571,-13.913760296463],[.0011480029005873,.0022400006880665,.00035168075922288]],[-584e3,[20.2303809507,43.266966657189,7.382966091923],[-.0019754081700585,.00053457141292226,.00075929169129793]],[-554800,[-30.65832536462,2.093818874552,9.880531138071],[61010603013347e-18,-.0031326500935382,-.00099346125151067]],[-525600,[35.737703251673,-12.587706024764,-14.677847247563],[.0015802939375649,.0021347678412429,.00019074436384343]],[-496400,[25.466295188546,41.367478338417,5.216476873382],[-.0018054401046468,.0008328308359951,.00080260156912107]],[-467200,[-29.847174904071,10.636426313081,12.297904180106],[-.00063257063052907,-.0029969577578221,-.00074476074151596]],[-438e3,[30.774692107687,-18.236637015304,-14.945535879896],[.0020113162005465,.0019353827024189,-20937793168297e-19]],[-408800,[30.243153324028,38.656267888503,2.938501750218],[-.0016052508674468,.0011183495337525,.00083333973416824]],[-379600,[-27.288984772533,18.643162147874,14.023633623329],[-.0011856388898191,-.0027170609282181,-.00049015526126399]],[-350400,[24.519605196774,-23.245756064727,-14.626862367368],[.0024322321483154,.0016062008146048,-.00023369181613312]],[-321200,[34.505274805875,35.125338586954,.557361475637],[-.0013824391637782,.0013833397561817,.00084823598806262]],[-292e3,[-23.275363915119,25.818514298769,15.055381588598],[-.0016062295460975,-.0023395961498533,-.00024377362639479]],[-262800,[17.050384798092,-27.180376290126,-13.608963321694],[.0028175521080578,.0011358749093955,-.00049548725258825]],[-233600,[38.093671910285,30.880588383337,-1.843688067413],[-.0011317697153459,.0016128814698472,.00084177586176055]],[-204400,[-18.197852930878,31.932869934309,15.438294826279],[-.0019117272501813,-.0019146495909842,-19657304369835e-18]],[-175200,[8.528924039997,-29.618422200048,-11.805400994258],[.0031034370787005,.0005139363329243,-.00077293066202546]],[-146e3,[40.94685725864,25.904973592021,-4.256336240499],[-.00083652705194051,.0018129497136404,.0008156422827306]],[-116800,[-12.326958895325,36.881883446292,15.217158258711],[-.0021166103705038,-.001481442003599,.00017401209844705]],[-87600,[-.633258375909,-30.018759794709,-9.17193287495],[.0032016994581737,-.00025279858672148,-.0010411088271861]],[-58400,[42.936048423883,20.344685584452,-6.588027007912],[-.00050525450073192,.0019910074335507,.00077440196540269]],[-29200,[-5.975910552974,40.61180995846,14.470131723673],[-.0022184202156107,-.0010562361130164,.00033652250216211]],[0,[-9.875369580774,-27.978926224737,-5.753711824704],[.0030287533248818,-.0011276087003636,-.0012651326732361]],[29200,[43.958831986165,14.214147973292,-8.808306227163],[-.00014717608981871,.0021404187242141,.00071486567806614]],[58400,[.67813676352,43.094461639362,13.243238780721],[-.0022358226110718,-.00063233636090933,.00047664798895648]],[87600,[-18.282602096834,-23.30503958666,-1.766620508028],[.0025567245263557,-.0019902940754171,-.0013943491701082]],[116800,[43.873338744526,7.700705617215,-10.814273666425],[.00023174803055677,.0022402163127924,.00062988756452032]],[146e3,[7.392949027906,44.382678951534,11.629500214854],[-.002193281545383,-.00021751799585364,.00059556516201114]],[175200,[-24.981690229261,-16.204012851426,2.466457544298],[.001819398914958,-.0026765419531201,-.0013848283502247]],[204400,[42.530187039511,.845935508021,-12.554907527683],[.00065059779150669,.0022725657282262,.00051133743202822]],[233600,[13.999526486822,44.462363044894,9.669418486465],[-.0021079296569252,.00017533423831993,.00069128485798076]],[262800,[-29.184024803031,-7.371243995762,6.493275957928],[.00093581363109681,-.0030610357109184,-.0012364201089345]],[292e3,[39.831980671753,-6.078405766765,-13.909815358656],[.0011117769689167,.0022362097830152,.00036230548231153]],[321200,[20.294955108476,43.417190420251,7.450091985932],[-.0019742157451535,.00053102050468554,.00075938408813008]],[350400,[-30.66999230216,2.318743558955,9.973480913858],[45605107450676e-18,-.0031308219926928,-.00099066533301924]],[379600,[35.626122155983,-12.897647509224,-14.777586508444],[.0016015684949743,.0021171931182284,.00018002516202204]],[408800,[26.133186148561,41.232139187599,5.00640132622],[-.0017857704419579,.00086046232702817,.00080614690298954]],[438e3,[-29.57674022923,11.863535943587,12.631323039872],[-.00072292830060955,-.0029587820140709,-.000708242964503]],[467200,[29.910805787391,-19.159019294,-15.013363865194],[.0020871080437997,.0018848372554514,-38528655083926e-18]],[496400,[31.375957451819,38.050372720763,2.433138343754],[-.0015546055556611,.0011699815465629,.00083565439266001]],[525600,[-26.360071336928,20.662505904952,14.414696258958],[-.0013142373118349,-.0026236647854842,-.00042542017598193]],[554800,[22.599441488648,-24.508879898306,-14.484045731468],[.0025454108304806,.0014917058755191,-.00030243665086079]],[584e3,[35.877864013014,33.894226366071,-.224524636277],[-.0012941245730845,.0014560427668319,.00084762160640137]],[613200,[-21.538149762417,28.204068269761,15.321973799534],[-.001731211740901,-.0021939631314577,-.0001631691327518]],[642400,[13.971521374415,-28.339941764789,-13.083792871886],[.0029334630526035,.00091860931752944,-.00059939422488627]],[671600,[39.526942044143,28.93989736011,-2.872799527539],[-.0010068481658095,.001702113288809,.00083578230511981]],[700800,[-15.576200701394,34.399412961275,15.466033737854],[-.0020098814612884,-.0017191109825989,70414782780416e-18]],[73e4,[4.24325283709,-30.118201690825,-10.707441231349],[.0031725847067411,.0001609846120227,-.00090672150593868]]],Or=class t{constructor(e,r,i){this.x=e,this.y=r,this.z=i}clone(){return new t(this.x,this.y,this.z)}ToAstroVector(e){return new Zt(this.x,this.y,this.z,e)}static zero(){return new t(0,0,0)}quadrature(){return this.x*this.x+this.y*this.y+this.z*this.z}add(e){return new t(this.x+e.x,this.y+e.y,this.z+e.z)}sub(e){return new t(this.x-e.x,this.y-e.y,this.z-e.z)}incr(e){this.x+=e.x,this.y+=e.y,this.z+=e.z}decr(e){this.x-=e.x,this.y-=e.y,this.z-=e.z}mul(e){return new t(e*this.x,e*this.y,e*this.z)}div(e){return new t(this.x/e,this.y/e,this.z/e)}mean(e){return new t((this.x+e.x)/2,(this.y+e.y)/2,(this.z+e.z)/2)}neg(){return new t(-this.x,-this.y,-this.z)}},Hi=class t{constructor(e,r,i){this.tt=e,this.r=r,this.v=i}clone(){return new t(this.tt,this.r,this.v)}sub(e){return new t(this.tt,this.r.sub(e.r),this.v.sub(e.v))}};function A0(t){let[e,[r,i,n],[a,s,c]]=t;return new Hi(e,new Or(r,i,n),new Or(a,s,c))}function Pa(t,e,r,i){let n=i/(i+xo),a=p0(Ui[r],e);return t.r.incr(a.r.mul(n)),t.v.incr(a.v.mul(n)),a}function yn(t,e,r){let i=r.sub(t),n=i.quadrature();return i.mul(e/(n*Math.sqrt(n)))}var Rn=class{constructor(e){let r=new Hi(e,new Or(0,0,0),new Or(0,0,0));this.Jupiter=Pa(r,e,Ze.Jupiter,so),this.Saturn=Pa(r,e,Ze.Saturn,oo),this.Uranus=Pa(r,e,Ze.Uranus,co),this.Neptune=Pa(r,e,Ze.Neptune,lo),this.Jupiter.r.decr(r.r),this.Jupiter.v.decr(r.v),this.Saturn.r.decr(r.r),this.Saturn.v.decr(r.v),this.Uranus.r.decr(r.r),this.Uranus.v.decr(r.v),this.Neptune.r.decr(r.r),this.Neptune.v.decr(r.v),this.Sun=new Hi(e,r.r.mul(-1),r.v.mul(-1))}Acceleration(e){let r=yn(e,xo,this.Sun.r);return r.incr(yn(e,so,this.Jupiter.r)),r.incr(yn(e,oo,this.Saturn.r)),r.incr(yn(e,co,this.Uranus.r)),r.incr(yn(e,lo,this.Neptune.r)),r}},Ua=class t{constructor(e,r,i,n){this.tt=e,this.r=r,this.v=i,this.a=n}clone(){return new t(this.tt,this.r.clone(),this.v.clone(),this.a.clone())}},La=class{constructor(e,r){this.bary=e,this.grav=r}};function Ba(t,e,r,i){return new Or(e.x+t*(r.x+t*i.x/2),e.y+t*(r.y+t*i.y/2),e.z+t*(r.z+t*i.z/2))}function Rl(t,e,r){return new Or(e.x+t*r.x,e.y+t*r.y,e.z+t*r.z)}function To(t,e){let r=t-e.tt,i=new Rn(t),n=Ba(r,e.r,e.v,e.a),a=i.Acceleration(n).mean(e.a),s=Ba(r,e.r,e.v,a),c=e.v.add(a.mul(r)),u=i.Acceleration(s),m=new Ua(t,s,c,u);return new La(i,m)}var T0=[];function Yl(t,e){let r=Math.floor(t);return r<0?0:r>=e?e-1:r}function So(t){let e=A0(t),r=new Rn(e.tt),i=e.r.add(r.Sun.r),n=e.v.add(r.Sun.v),a=r.Acceleration(i),s=new Ua(e.tt,i,n,a);return new La(r,s)}function S0(t,e){let r=ri[0][0];if(e<r||e>ri[Ao-1][0])return null;let i=Yl((e-r)/v0,Ao-1);if(!t[i]){let a=t[i]=[];a[0]=So(ri[i]).grav,a[Mr-1]=So(ri[i+1]).grav;let s,c=a[0].tt;for(s=1;s<Mr-1;++s)a[s]=To(c+=Li,a[s-1]).grav;c=a[Mr-1].tt;var n=[];for(n[Mr-1]=a[Mr-1],s=Mr-2;s>0;--s)n[s]=To(c-=Li,n[s+1]).grav;for(s=Mr-2;s>0;--s){let u=s/(Mr-1);a[s].r=a[s].r.mul(1-u).add(n[s].r.mul(u)),a[s].v=a[s].v.mul(1-u).add(n[s].v.mul(u)),a[s].a=a[s].a.mul(1-u).add(n[s].a.mul(u))}}return t[i]}function _l(t,e,r){let i=So(t),n=Math.ceil((e-i.grav.tt)/r);for(let a=0;a<n;++a)i=To(a+1===n?e:i.grav.tt+r,i.grav);return i}function E0(t,e){let r,i,n,a=S0(T0,t.tt);if(a){let s=Yl((t.tt-a[0].tt)/Li,Mr-1),c=a[s],u=a[s+1],m=c.a.mean(u.a),d=Ba(t.tt-c.tt,c.r,c.v,m),p=Rl(t.tt-c.tt,c.v,m),R=Ba(t.tt-u.tt,u.r,u.v,m),L=Rl(t.tt-u.tt,u.v,m),Q=(t.tt-c.tt)/Li;r=d.mul(1-Q).add(R.mul(Q)),i=p.mul(1-Q).add(L.mul(Q))}else{let s;t.tt<ri[0][0]?s=_l(ri[0],t.tt,-Li):s=_l(ri[Ao-1],t.tt,+Li),r=s.grav.r,i=s.grav.v,n=s.bary}return n||(n=new Rn(t.tt)),r=r.sub(n.Sun.r),i=i.sub(n.Sun.v),new uo(r.x,r.y,r.z,i.x,i.y,i.z,t)}function Dn(t,e){var r=ni(e);if(t in Ui)return Oa(Ui[t],r);if(t===Ze.Pluto){let s=E0(r);return new Zt(s.x,s.y,s.z,r)}if(t===Ze.Sun)return new Zt(0,0,0,r);if(t===Ze.Moon){var i=Oa(Ui.Earth,r),n=fo(r);return new Zt(i.x+n.x,i.y+n.y,i.z+n.z,r)}if(t===Ze.EMB){let s=Oa(Ui.Earth,r),c=fo(r),u=1+$f;return new Zt(s.x+c.x/u,s.y+c.y/u,s.z+c.z/u,r)}if(t===Ze.SSB)return g0(r);let a=Gl(t);if(a){let s=new ho(a.dec,15*a.ra,a.dist);return R0(s,r)}throw`HelioVector: Unknown body "${t}"`}function x0(t,e){let r=e,i=0;for(let n=0;n<10;++n){let a=t(r),s=a.Length()/Xf;if(s>1)throw"Object is too distant for light-travel solver.";let c=e.AddDays(-s);if(i=Math.abs(c.tt-r.tt),i<1e-9)return a;r=c}throw`Light-travel time solver did not converge: dt = ${i}`}var Eo=class{constructor(e,r,i,n){this.observerBody=e,this.targetBody=r,this.aberration=i,this.observerPos=n}Position(e){this.aberration&&(this.observerPos=Dn(this.observerBody,e));let r=Dn(this.targetBody,e);return new Zt(r.x-this.observerPos.x,r.y-this.observerPos.y,r.z-this.observerPos.z,e)}};function w0(t,e,r,i){let n=ni(t);if(Gl(r)){let c=Dn(r,n),u=Dn(e,n);return new Zt(c.x-u.x,c.y-u.y,c.z-u.z,n)}let a;a=Dn(e,n);let s=new Eo(e,r,i,a);return x0(c=>s.Position(c),n)}function y0(t,e,r){let i=ni(e);switch(t){case Ze.Earth:return new Zt(0,0,0,i);case Ze.Moon:return fo(i);default:let n=w0(i,Ze.Earth,t,r);return n.t=i,n}}var Il;(function(t){t[t.Pericenter=0]="Pericenter",t[t.Apocenter=1]="Apocenter"})(Il||(Il={}));function C0(t,e){return new Vr([[e.rot[0][0]*t.rot[0][0]+e.rot[1][0]*t.rot[0][1]+e.rot[2][0]*t.rot[0][2],e.rot[0][1]*t.rot[0][0]+e.rot[1][1]*t.rot[0][1]+e.rot[2][1]*t.rot[0][2],e.rot[0][2]*t.rot[0][0]+e.rot[1][2]*t.rot[0][1]+e.rot[2][2]*t.rot[0][2]],[e.rot[0][0]*t.rot[1][0]+e.rot[1][0]*t.rot[1][1]+e.rot[2][0]*t.rot[1][2],e.rot[0][1]*t.rot[1][0]+e.rot[1][1]*t.rot[1][1]+e.rot[2][1]*t.rot[1][2],e.rot[0][2]*t.rot[1][0]+e.rot[1][2]*t.rot[1][1]+e.rot[2][2]*t.rot[1][2]],[e.rot[0][0]*t.rot[2][0]+e.rot[1][0]*t.rot[2][1]+e.rot[2][0]*t.rot[2][2],e.rot[0][1]*t.rot[2][0]+e.rot[1][1]*t.rot[2][1]+e.rot[2][1]*t.rot[2][2],e.rot[0][2]*t.rot[2][0]+e.rot[1][2]*t.rot[2][1]+e.rot[2][2]*t.rot[2][2]]])}function D0(t,e,r){let i=Na(r)*ii,n=Math.cos(i),a=Math.sin(i),s=(e+1)%3,c=(e+2)%3,u=e,m=[[0,0,0],[0,0,0],[0,0,0]];return m[s][s]=n*t.rot[s][s]-a*t.rot[s][c],m[s][c]=a*t.rot[s][s]+n*t.rot[s][c],m[s][u]=t.rot[s][u],m[c][s]=n*t.rot[c][s]-a*t.rot[c][c],m[c][c]=a*t.rot[c][s]+n*t.rot[c][c],m[c][u]=t.rot[c][u],m[u][s]=n*t.rot[u][s]-a*t.rot[u][c],m[u][c]=a*t.rot[u][s]+n*t.rot[u][c],m[u][u]=t.rot[u][u],new Vr(m)}function R0(t,e){e=ni(e);let r=t.lat*ii,i=t.lon*ii,n=t.dist*Math.cos(r);return new Zt(n*Math.cos(i),n*Math.sin(i),t.dist*Math.sin(r),e)}function _0(t){t=ni(t);let e=Wl(t,Nr.From2000),r=m0(t,Nr.From2000);return C0(e,r)}var Ml;(function(t){t.Penumbral="penumbral",t.Partial="partial",t.Annular="annular",t.Total="total"})(Ml||(Ml={}));var Pl;(function(t){t[t.Invalid=0]="Invalid",t[t.Ascending=1]="Ascending",t[t.Descending=-1]="Descending"})(Pl||(Pl={}));var I0=.001/Hl,M0=new A.Vector3;var Ql=new A.Matrix4,P0=new A.Matrix4;function Ga(t){return t instanceof Fi?t:new Fi(t instanceof Date?t:new Date(t))}function Xl(t,e=new A.Vector3){let{x:r,y:i,z:n}=t;return e.set(r,i,n)}function Zl(t,e=new A.Matrix4){let[r,i,n]=t.rot;return e.set(r[0],i[0],n[0],0,r[1],i[1],n[1],0,r[2],i[2],n[2],0,0,0,0,1)}function za(t,e=new A.Matrix4){let r=Ga(t),i=D0(_0(r),2,-15*f0(r));return Zl(i,e)}function Kl(t,e,r,i,n){let a=y0(t,e,!1);if(Xl(a,r),i!=null){let s=za(e,P0).transpose();r.sub(M0.copy(i).applyMatrix4(s).multiplyScalar(I0))}return r.normalize()}function wo(t,e=new A.Vector3,r){let i=Ga(t);return Kl(Ze.Sun,i,e,r).applyMatrix4(za(i,Ql))}function yo(t,e=new A.Vector3,r){let i=Ga(t);return Kl(Ze.Moon,i,e,r).applyMatrix4(za(i,Ql))}function jl(t){return Math.sqrt(Math.max(t,0))}function b0(t){return Math.max(t,0)}function N0(t,e,r){let{bottomRadius:i}=t;return r<0&&e**2*(r**2-1)+i**2>=0}function O0(t,e,r){let{topRadius:i}=t,n=e**2*(r**2-1)+i**2;return b0(-e*r+jl(n))}function Fa(t,e){return .5/e+t*(1-1/e)}var U0=new A.Vector3,bl=new A.Vector3,L0=new A.Vector3,Nl=new WeakMap;function B0(t){t.image;let e=Ys(t.image.data)?t.image.data:Ys(t.userData.imageData)?t.userData.imageData:void 0;if(t.type===A.HalfFloatType&&e instanceof Uint16Array){let r=Nl.get(e.buffer);r==null?(e=new kt(e.buffer),Nl.set(e.buffer,e)):e=r}return e}function ba(t,e,r){let i=e*4;return r.set(t[i],t[i+1],t[i+2])}function ql(t,e,r){let i=B0(t);if(i==null)return r.setScalar(0);t.image;let{width:n,height:a}=t.image,s=$r(e.x,0,1)*(n-1),c=$r(e.y,0,1)*(a-1),u=Math.floor(s),m=Math.floor(c),d=s-u,p=c-m,R=d,L=p,Q=u%n,w=(Q+1)%n,N=m%a,P=(N+1)%a,E=ba(i,N*n+Q,U0),b=ba(i,N*n+w,bl),Y=E.lerp(b,R),ee=ba(i,P*n+Q,bl),ae=ba(i,P*n+w,L0),fe=ee.lerp(ae,R);return r.copy(Y.lerp(fe,L))}function F0(t,e,r,i){let{topRadius:n,bottomRadius:a}=t,s=Math.sqrt(n**2-a**2),c=jl(e**2-a**2),u=O0(t,e,r),m=n-e,d=c+s,p=(u-m)/(d-m),R=c/s;return i.set(Fa(p,Di),Fa(R,Ri))}var H0=new A.Vector3,ro=new A.Vector3,G0=new A.Vector2;function Jl(t,e,r,i=new A.Color,{ellipsoid:n=sr.WGS84,correctAltitude:a=!0}={},s=Ur.DEFAULT){let c=H0.copy(e);if(a){let Q=n.projectOnSurface(e,ro);Q!=null&&c.sub(n.getOsculatingSphereCenter(Q,s.bottomRadius,ro))}let u=ro,m=c.length(),d=c.dot(r),{topRadius:p}=s,R=-d-Math.sqrt(d**2-m**2+p**2);if(R>0&&(m=p,d+=R),m>p)u.set(1,1,1);else{let Q=d/m;if(N0(s,m,Q))u.setScalar(0);else{let w=F0(s,m,Q,G0);ql(t,w,u)}}let L=u.multiply(s.solarIrradiance).multiply(s.sunRadianceToRelativeLuminance);return i.setFromVector3(L)}function z0(t){var e=[];if(t.length===0)return"";if(typeof t[0]!="string")throw new TypeError("Url must be a string. Received "+t[0]);if(t[0].match(/^[^/:]+:\/*$/)&&t.length>1){var r=t.shift();t[0]=r+t[0]}t[0].match(/^file:\/\/\//)?t[0]=t[0].replace(/^([^/:]+):\/*/,"$1:///"):t[0]=t[0].replace(/^([^/:]+):\/*/,"$1://");for(var i=0;i<t.length;i++){var n=t[i];if(typeof n!="string")throw new TypeError("Url must be a string. Received "+n);n!==""&&(i>0&&(n=n.replace(/^[\/]+/,"")),i<t.length-1?n=n.replace(/[\/]+$/,""):n=n.replace(/[\/]+$/,"/"),e.push(n))}var a=e.join("/");a=a.replace(/\/(\?|&|#[^!])/g,"$1");var s=a.split("?");return a=s.shift()+(s.length>0?"?":"")+s.join("&"),a}function k0(){var t;return typeof arguments[0]=="object"?t=arguments[0]:t=[].slice.call(arguments),z0(t)}var Ol={width:Di,height:Ri},Ni={width:Js,height:$s,depth:eo},Ul={width:yi,height:Ci},_n=class extends A.Loader{constructor({format:e="exr",type:r=A.HalfFloatType,combinedScattering:i=!0,higherOrderScattering:n=!0}={},a){super(a),this.format=e,this.type=r,this.combinedScattering=i,this.higherOrderScattering=n}setType(e){return this.type=Zc(e)?A.FloatType:A.HalfFloatType,this}load(e,r,i,n){let a={},s=({key:c,loader:u,path:m})=>(u.setRequestHeader(this.requestHeader),u.setPath(this.path),u.setWithCredentials(this.withCredentials),u.load(k0(e,m),d=>{d.type=this.type,this.type===A.FloatType&&(d.image,d.image.data!=null&&(d.image.data=new Float32Array(new kt(d.image.data?.buffer)))),d.minFilter=A.LinearFilter,d.magFilter=A.LinearFilter,a[`${c}Texture`]=d,a.irradianceTexture!=null&&a.scatteringTexture!=null&&a.transmittanceTexture!=null&&(this.combinedScattering||a.singleMieScatteringTexture!=null)&&(!this.higherOrderScattering||a.higherOrderScatteringTexture!=null)&&r?.(a)},i,n));return this.format==="exr"?{transmittanceTexture:s({key:"transmittance",loader:new vn(Ol,this.manager),path:"transmittance.exr"}),scatteringTexture:s({key:"scattering",loader:new vi(Ni,this.manager),path:"scattering.exr"}),irradianceTexture:s({key:"irradiance",loader:new vn(Ul,this.manager),path:"irradiance.exr"}),singleMieScatteringTexture:this.combinedScattering?void 0:s({key:"singleMieScattering",loader:new vi(Ni,this.manager),path:"single_mie_scattering.exr"}),higherOrderScatteringTexture:this.higherOrderScattering?s({key:"higherOrderScattering",loader:new vi(Ni,this.manager),path:"higher_order_scattering.exr"}):void 0}:{transmittanceTexture:s({key:"transmittance",loader:new Ar(A.DataTexture,Ei,Ol,this.manager),path:"transmittance.bin"}),scatteringTexture:s({key:"scattering",loader:new Ar(A.Data3DTexture,Ei,Ni,this.manager),path:"scattering.bin"}),irradianceTexture:s({key:"irradiance",loader:new Ar(A.DataTexture,Ei,Ul,this.manager),path:"irradiance.bin"}),singleMieScatteringTexture:this.combinedScattering?void 0:s({key:"singleMieScattering",loader:new Ar(A.Data3DTexture,Ei,Ni,this.manager),path:"single_mie_scattering.bin"}),higherOrderScatteringTexture:this.higherOrderScattering?s({key:"higherOrderScattering",loader:new Ar(A.Data3DTexture,Ei,Ni,this.manager),path:"higher_order_scattering.bin"}):void 0}}};function W0({topRadius:t,bottomRadius:e},r,i,n){let a=(r-e)/(t-e),s=i*.5+.5;return n.set(Fa(s,yi),Fa(a,Ci))}var V0=1/Math.sqrt(Math.PI),io=Math.sqrt(3)/(2*Math.sqrt(Math.PI)),Y0=new A.Vector3,no=new A.Vector3,Q0=new A.Vector2,X0=new A.Matrix3,$l={ellipsoid:sr.WGS84,correctAltitude:!0},In=class extends A.LightProbe{constructor(e,r=Ur.DEFAULT){super(),this.atmosphere=r,this.worldToECEFMatrix=new A.Matrix4;let{irradianceTexture:i=null,ellipsoid:n,correctAltitude:a,sunDirection:s}={...$l,...e};this.irradianceTexture=i,this.ellipsoid=n,this.correctAltitude=a,this.sunDirection=s?.clone()??new A.Vector3}update(){if(this.irradianceTexture==null)return;let e=this.worldToECEFMatrix,r=X0.setFromMatrix4(e).transpose(),i=this.getWorldPosition(Y0).applyMatrix4(e);if(this.correctAltitude){let d=this.ellipsoid.projectOnSurface(i,no);d!=null&&i.add(ti(d,this.atmosphere.bottomRadius,this.ellipsoid,no))}let n=i.length(),a=i.dot(this.sunDirection)/n,s=W0(this.atmosphere,n,a,Q0),c=ql(this.irradianceTexture,s,no);c.multiply(this.atmosphere.skyRadianceToRelativeLuminance);let u=this.ellipsoid.getSurfaceNormal(i).applyMatrix3(r),m=this.sh.coefficients;m[0].copy(c).multiplyScalar(V0),m[1].copy(c).multiplyScalar(io*u.y),m[2].copy(c).multiplyScalar(io*u.z),m[3].copy(c).multiplyScalar(io*u.x)}},Z0=`precision highp float;
precision highp sampler3D;

#define RECIPROCAL_PI 0.3183098861837907

#include "core/raySphereIntersection"

#include "bruneton/definitions"

uniform AtmosphereParameters ATMOSPHERE;
uniform vec3 SUN_SPECTRAL_RADIANCE_TO_LUMINANCE;
uniform vec3 SKY_SPECTRAL_RADIANCE_TO_LUMINANCE;

uniform sampler2D transmittance_texture;
uniform sampler3D scattering_texture;
uniform sampler2D irradiance_texture;
uniform sampler3D single_mie_scattering_texture;
uniform sampler3D higher_order_scattering_texture;

#include "bruneton/common"
#include "bruneton/runtime"

uniform vec3 sunDirection;
uniform float cosSunAngularRadius;
uniform vec3 moonDirection;
uniform float moonAngularRadius;
uniform float lunarRadianceScale;
uniform vec3 groundAlbedo;

#include "sky"

#ifdef HAS_SHADOW_LENGTH
uniform sampler2D shadowLengthBuffer;
#endif // HAS_SHADOW_LENGTH

in vec2 vUv;
in vec3 vCameraPosition;
in vec3 vRayDirection;

layout(location = 0) out vec4 outputColor;

#include <mrt_layout>

void main() {
  float shadowLength = 0.0;
  #ifdef HAS_SHADOW_LENGTH
  shadowLength = texture(shadowLengthBuffer, vUv).r;
  #endif // HAS_SHADOW_LENGTH

  vec3 cameraPosition = vCameraPosition;
  vec3 rayDirection = normalize(vRayDirection);
  vec3 dRDdx = dFdx(rayDirection);
  vec3 dRDdy = dFdy(rayDirection);
  float fragmentAngle = length(dRDdx + dRDdy) / length(rayDirection);

  #ifdef GROUND_ALBEDO

  float r = length(cameraPosition);
  float mu = dot(cameraPosition, rayDirection) / r;
  bool intersectsGround = RayIntersectsGround(ATMOSPHERE, r, mu);
  if (intersectsGround) {
    float distanceToGround = raySphereFirstIntersection(
      cameraPosition,
      rayDirection,
      ATMOSPHERE.bottom_radius
    );
    vec3 groundPosition = rayDirection * distanceToGround + cameraPosition;
    vec3 surfaceNormal = normalize(groundPosition);
    vec3 skyIrradiance;
    vec3 sunIrradiance = GetSunAndSkyIrradiance(
      cameraPosition,
      surfaceNormal,
      sunDirection,
      skyIrradiance
    );
    vec3 transmittance;
    vec3 inscatter = GetSkyRadianceToPoint(
      cameraPosition,
      ATMOSPHERE.bottom_radius * surfaceNormal,
      shadowLength,
      sunDirection,
      transmittance
    );
    vec3 radiance = groundAlbedo * RECIPROCAL_PI * (sunIrradiance + skyIrradiance);
    outputColor.rgb = radiance * transmittance + inscatter;
  } else {
    outputColor.rgb = getSkyRadiance(
      cameraPosition,
      rayDirection,
      shadowLength,
      sunDirection,
      moonDirection,
      moonAngularRadius,
      lunarRadianceScale,
      fragmentAngle
    );
  }

  #else // GROUND_ALBEDO

  outputColor.rgb = getSkyRadiance(
    cameraPosition,
    rayDirection,
    shadowLength,
    sunDirection,
    moonDirection,
    moonAngularRadius,
    lunarRadianceScale,
    fragmentAngle
  );

  #endif // GROUND_ALBEDO

  outputColor.a = 1.0;

  #include <mrt_output>
}
`,K0=`precision highp float;
precision highp sampler3D;

uniform mat4 inverseProjectionMatrix;
uniform mat4 inverseViewMatrix;
uniform vec3 cameraPosition;
uniform mat4 worldToECEFMatrix;
uniform vec3 altitudeCorrection;

layout(location = 0) in vec3 position;

out vec2 vUv;
out vec3 vCameraPosition;
out vec3 vRayDirection;

void getCameraRay(out vec3 origin, out vec3 direction) {
  bool isPerspective = inverseProjectionMatrix[2][3] != 0.0; // 4th entry in the 3rd column

  if (isPerspective) {
    // Calculate the camera ray for a perspective camera.
    vec4 viewPosition = inverseProjectionMatrix * vec4(position, 1.0);
    vec4 worldDirection = inverseViewMatrix * vec4(viewPosition.xyz, 0.0);
    origin = cameraPosition;
    direction = worldDirection.xyz;
  } else {
    // Unprojected points to calculate direction.
    vec4 nearPoint = inverseProjectionMatrix * vec4(position.xy, -1.0, 1.0);
    vec4 farPoint = inverseProjectionMatrix * vec4(position.xy, -0.9, 1.0);
    nearPoint /= nearPoint.w;
    farPoint /= farPoint.w;

    // Calculate world values
    vec4 worldDirection = inverseViewMatrix * vec4(farPoint.xyz - nearPoint.xyz, 0.0);
    vec4 worldOrigin = inverseViewMatrix * nearPoint;

    // Outputs
    direction = worldDirection.xyz;
    origin = worldOrigin.xyz;
  }
}

void main() {
  vUv = position.xy * 0.5 + 0.5;

  vec3 direction, origin;
  getCameraRay(origin, direction);

  vec3 cameraPositionECEF = (worldToECEFMatrix * vec4(origin, 1.0)).xyz;
  vCameraPosition = (cameraPositionECEF + altitudeCorrection) * METER_TO_LENGTH_UNIT;
  vRayDirection = (worldToECEFMatrix * vec4(direction, 0.0)).xyz;

  gl_Position = vec4(position.xy, 1.0, 1.0);
}
`,j0=Object.defineProperty,Co=(t,e,r,i)=>{for(var n=void 0,a=t.length-1,s;a>=0;a--)(s=t[a])&&(n=s(e,r,n)||n);return n&&j0(e,r,n),n},eu={...Ha,sun:!0,moon:!0,moonAngularRadius:.0045,lunarRadianceScale:1,ground:!0,groundAlbedo:new A.Color(0)},Tr=class extends br{constructor(e){let{sun:r,moon:i,moonDirection:n,moonAngularRadius:a,lunarRadianceScale:s,ground:c,groundAlbedo:u,...m}={...eu,...e};super({name:"SkyMaterial",glslVersion:A.GLSL3,vertexShader:K0,fragmentShader:er(Z0,{core:{raySphereIntersection:wi},bruneton:{common:Ii,definitions:Mi,runtime:Pi},sky:Ll}),...m,uniforms:{inverseProjectionMatrix:new A.Uniform(new A.Matrix4),inverseViewMatrix:new A.Uniform(new A.Matrix4),moonDirection:new A.Uniform(n?.clone()??new A.Vector3),moonAngularRadius:new A.Uniform(a),lunarRadianceScale:new A.Uniform(s),groundAlbedo:new A.Uniform(u.clone()),shadowLengthBuffer:new A.Uniform(null),...m.uniforms},defines:{PERSPECTIVE_CAMERA:"1"},depthWrite:!1,depthTest:!0}),this.shadowLength=null,this.sun=r,this.moon=i,this.ground=c}onBeforeRender(e,r,i,n,a,s){super.onBeforeRender(e,r,i,n,a,s);let{uniforms:c,defines:u}=this;c.inverseProjectionMatrix.value.copy(i.projectionMatrixInverse),c.inverseViewMatrix.value.copy(i.matrixWorld);let m=u.PERSPECTIVE_CAMERA!=null,d=i.isPerspectiveCamera===!0;d!==m&&(d?u.PERSPECTIVE_CAMERA="1":delete u.PERSPECTIVE_CAMERA,this.needsUpdate=!0);let p=this.groundAlbedo,R=u.GROUND_ALBEDO!=null,L=p.r!==0||p.g!==0||p.b!==0;L!==R&&(L?this.defines.GROUND_ALBEDO="1":delete this.defines.GROUND_ALBEDO,this.needsUpdate=!0);let Q=this.shadowLength,w=u.HAS_SHADOW_LENGTH!=null,N=Q!=null;N!==w&&(N?u.HAS_SHADOW_LENGTH="1":(delete u.HAS_SHADOW_LENGTH,c.shadowLengthBuffer.value=null),this.needsUpdate=!0),N&&(c.shadowLengthBuffer.value=Q.map)}get moonDirection(){return this.uniforms.moonDirection.value}get moonAngularRadius(){return this.uniforms.moonAngularRadius.value}set moonAngularRadius(e){this.uniforms.moonAngularRadius.value=e}get lunarRadianceScale(){return this.uniforms.lunarRadianceScale.value}set lunarRadianceScale(e){this.uniforms.lunarRadianceScale.value=e}get groundAlbedo(){return this.uniforms.groundAlbedo.value}};Co([_e("SUN")],Tr.prototype,"sun");Co([_e("MOON")],Tr.prototype,"moon");Co([_e("GROUND")],Tr.prototype,"ground");var q0=`precision highp float;
precision highp sampler3D;

#include "bruneton/definitions"

uniform AtmosphereParameters ATMOSPHERE;
uniform vec3 SUN_SPECTRAL_RADIANCE_TO_LUMINANCE;
uniform vec3 SKY_SPECTRAL_RADIANCE_TO_LUMINANCE;

uniform sampler2D transmittance_texture;
uniform sampler3D scattering_texture;
uniform sampler2D irradiance_texture;
uniform sampler3D single_mie_scattering_texture;
uniform sampler3D higher_order_scattering_texture;

#include "bruneton/common"
#include "bruneton/runtime"

uniform vec3 sunDirection;

in vec3 vCameraPosition;
in vec3 vRayDirection;

layout(location = 0) out vec4 outputColor;

#include <mrt_layout>

in vec3 vColor;

void main() {
  #if !defined(PERSPECTIVE_CAMERA)
  outputColor = vec4(0.0);
  discard; // Rendering celestial objects without perspective doesn't make sense.
  #endif // !defined(PERSPECTIVE_CAMERA)

  #ifdef BACKGROUND
  vec3 rayDirection = normalize(vRayDirection);
  float r = length(vCameraPosition);
  float mu = dot(vCameraPosition, rayDirection) / r;

  if (RayIntersectsGround(ATMOSPHERE, r, mu)) {
    discard;
  }

  vec3 transmittance;
  vec3 radiance = GetSkyRadiance(
    vCameraPosition,
    normalize(vRayDirection),
    0.0, // Shadow length
    sunDirection,
    transmittance
  );
  radiance += transmittance * vColor;
  outputColor = vec4(radiance, 1.0);
  #else // BACKGROUND
  outputColor = vec4(vColor, 1.0);
  #endif // BACKGROUND

  #include <mrt_output>
}
`,J0=`precision highp float;
precision highp sampler3D;

#define saturate(x) clamp(x, 0.0, 1.0)

uniform mat4 projectionMatrix;
uniform mat4 modelViewMatrix;
uniform mat4 viewMatrix;
uniform mat4 matrixWorld;
uniform vec3 cameraPosition;
uniform float cameraFar;
uniform mat4 worldToECEFMatrix;
uniform vec3 altitudeCorrection;
uniform float pointSize;
uniform vec2 magnitudeRange;
uniform float intensity;

layout(location = 0) in vec3 position;
layout(location = 1) in float magnitude;
layout(location = 2) in vec3 color;

out vec3 vCameraPosition;
out vec3 vRayDirection;
out vec3 vEllipsoidCenter;
out vec3 vColor;

void main() {
  // Magnitude is stored between 0 to 1 within the given range.
  float m = mix(magnitudeRange.x, magnitudeRange.y, magnitude);
  vec3 v = pow(vec3(10.0), -vec3(magnitudeRange, m) / 2.5);
  vColor = vec3(intensity * color);
  vColor *= saturate((v.z - v.y) / (v.x - v.y));

  #ifdef BACKGROUND
  vec3 worldDirection = normalize(matrixWorld * vec4(position, 1.0)).xyz;
  vec3 cameraPositionECEF = (worldToECEFMatrix * vec4(cameraPosition, 1.0)).xyz;
  vCameraPosition = (cameraPositionECEF + altitudeCorrection) * METER_TO_LENGTH_UNIT;
  vRayDirection = (worldToECEFMatrix * vec4(worldDirection, 0.0)).xyz;
  gl_Position =
    projectionMatrix * viewMatrix * vec4(cameraPosition + worldDirection * cameraFar, 1.0);
  #else // BACKGROUND
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  #endif // BACKGROUND

  gl_PointSize = pointSize;
}
`,$0=Object.defineProperty,tu=(t,e,r,i)=>{for(var n=void 0,a=t.length-1,s;a>=0;a--)(s=t[a])&&(n=s(e,r,n)||n);return n&&$0(e,r,n),n},ru={...Ha,pointSize:1,intensity:1,background:!0,ground:!0},Mn=class extends br{constructor(e){let{pointSize:r,intensity:i,background:n,ground:a,...s}={...ru,...e};super({name:"StarsMaterial",glslVersion:A.GLSL3,vertexShader:J0,fragmentShader:er(q0,{bruneton:{common:Ii,definitions:Mi,runtime:Pi}}),...s,uniforms:{projectionMatrix:new A.Uniform(new A.Matrix4),modelViewMatrix:new A.Uniform(new A.Matrix4),viewMatrix:new A.Uniform(new A.Matrix4),matrixWorld:new A.Uniform(new A.Matrix4),cameraFar:new A.Uniform(0),pointSize:new A.Uniform(0),magnitudeRange:new A.Uniform(new A.Vector2(-2,8)),intensity:new A.Uniform(i),...s.uniforms},defines:{PERSPECTIVE_CAMERA:"1"},depthWrite:!0,depthTest:!0}),this.pointSize=r,this.background=n,this.ground=a}onBeforeRender(e,r,i,n,a,s){super.onBeforeRender(e,r,i,n,a,s);let c=this.uniforms;c.projectionMatrix.value.copy(i.projectionMatrix),c.modelViewMatrix.value.copy(i.modelViewMatrix),c.viewMatrix.value.copy(i.matrixWorldInverse),c.matrixWorld.value.copy(a.matrixWorld),c.cameraFar.value=i.far,c.pointSize.value=this.pointSize*e.getPixelRatio();let u=i.isPerspectiveCamera===!0;this.defines.PERSPECTIVE_CAMERA!=null!==u&&(u?this.defines.PERSPECTIVE_CAMERA="1":delete this.defines.PERSPECTIVE_CAMERA,this.needsUpdate=!0)}get magnitudeRange(){return this.uniforms.magnitudeRange.value}get intensity(){return this.uniforms.intensity.value}set intensity(e){this.uniforms.intensity.value=e}};tu([_e("BACKGROUND")],Mn.prototype,"background");tu([_e("GROUND")],Mn.prototype,"ground");var em=new A.Vector3,tm=new A.Matrix3,iu={ellipsoid:sr.WGS84,correctAltitude:!0,distance:1},Pn=class extends A.DirectionalLight{constructor(e,r=Ur.DEFAULT){super(),this.atmosphere=r,this.worldToECEFMatrix=new A.Matrix4;let{irradianceTexture:i=null,ellipsoid:n,correctAltitude:a,sunDirection:s,distance:c}={...iu,...e};this.transmittanceTexture=i,this.ellipsoid=n,this.correctAltitude=a,this.sunDirection=s?.clone()??new A.Vector3,this.distance=c}update(){let e=this.worldToECEFMatrix,r=tm.setFromMatrix4(e).transpose();if(this.position.copy(this.sunDirection).applyMatrix3(r).normalize().multiplyScalar(this.distance).add(this.target.position),this.transmittanceTexture==null)return;let i=this.target.getWorldPosition(em).applyMatrix4(e);Jl(this.transmittanceTexture,i,this.sunDirection,this.color,{ellipsoid:this.ellipsoid,correctAltitude:this.correctAltitude},this.atmosphere)}};var f=z(H(),1);var Do=Pi,Ro=Ii,_o=Mi;var On=class t{constructor(e=0,r=0,i=0,n=0){this.expTerm=e,this.exponent=r,this.linearTerm=i,this.constantTerm=n}set(e=0,r=0,i=0,n=0){return this.expTerm=e,this.exponent=r,this.linearTerm=i,this.constantTerm=n,this}clone(){return new t(this.expTerm,this.exponent,this.linearTerm,this.constantTerm)}copy(e){return this.expTerm=e.expTerm,this.exponent=e.exponent,this.linearTerm=e.linearTerm,this.constantTerm=e.constantTerm,this}},rm=["channel","altitude","height","densityScale","shapeAmount","shapeDetailAmount","weatherExponent","shapeAlteringBias","coverageFilterWidth","shadow","densityProfile"];function im(t,e){if(e!=null)for(let r of rm){let i=e[r];i!=null&&(t[r]instanceof On?t[r].copy(i):t[r]=i)}}var bo=class lu{constructor(e){this.channel="r",this.altitude=0,this.height=0,this.densityScale=.2,this.shapeAmount=1,this.shapeDetailAmount=1,this.weatherExponent=1,this.shapeAlteringBias=.35,this.coverageFilterWidth=.6,this.densityProfile=new On(0,0,.75,.25),this.shadow=!1,this.set(e)}set(e){return im(this,e),this}clone(){return new lu(this)}copy(e){return this.channel=e.channel,this.altitude=e.altitude,this.height=e.height,this.densityScale=e.densityScale,this.shapeAmount=e.shapeAmount,this.shapeDetailAmount=e.shapeDetailAmount,this.weatherExponent=e.weatherExponent,this.shapeAlteringBias=e.shapeAlteringBias,this.coverageFilterWidth=e.coverageFilterWidth,this.densityProfile.copy(e.densityProfile),this.shadow=e.shadow,this}};bo.DEFAULT=new bo;var Br=bo,Gi=Array.from({length:8},()=>({value:0,flag:0})),bn=Array.from({length:3},()=>({min:0,max:0}));function nm(t,e){return t.value!==e.value?t.value-e.value:t.flag-e.flag}var No=class uu extends Array{constructor(e){super(new Br(e?.[0]),new Br(e?.[1]),new Br(e?.[2]),new Br(e?.[3]))}set(e){return this[0].set(e?.[0]),this[1].set(e?.[1]),this[2].set(e?.[2]),this[3].set(e?.[3]),this}reset(){return this[0].copy(Br.DEFAULT),this[1].copy(Br.DEFAULT),this[2].copy(Br.DEFAULT),this[3].copy(Br.DEFAULT),this}clone(){return new uu(this)}copy(e){return this[0].copy(e[0]),this[1].copy(e[1]),this[2].copy(e[2]),this[3].copy(e[3]),this}get localWeatherChannels(){return this[0].channel+this[1].channel+this[2].channel+this[3].channel}packValues(e,r){return r.set(this[0][e],this[1][e],this[2][e],this[3][e])}packSums(e,r,i){return i.set(this[0][e]+this[0][r],this[1][e]+this[1][r],this[2][e]+this[2][r],this[3][e]+this[3][r])}packDensityProfiles(e,r){return r.set(this[0].densityProfile[e],this[1].densityProfile[e],this[2].densityProfile[e],this[3].densityProfile[e])}packIntervalHeights(e,r){for(let s=0;s<4;++s){let c=this[s],u=Gi[s];u.value=c.altitude,u.flag=0,u=Gi[s+4],u.value=c.altitude+c.height,u.flag=1}Gi.sort(nm);let i=0,n=0;for(let s=0;s<Gi.length;++s){let{value:c,flag:u}=Gi[s];if(n===0&&s>0){let m=bn[i++];m.min=Gi[s-1].value,m.max=c}n+=u===0?1:-1}for(;i<3;++i){let s=bn[i];s.min=0,s.max=0}let a=bn[0];e.x=a.min,r.x=a.max,a=bn[1],e.y=a.min,r.y=a.max,a=bn[2],e.z=a.min,r.z=a.max}};No.DEFAULT=new No([{channel:"r",altitude:750,height:650,densityScale:.2,shapeAmount:1,shapeDetailAmount:1,weatherExponent:1,shapeAlteringBias:.35,coverageFilterWidth:.6,shadow:!0},{channel:"g",altitude:1e3,height:1200,densityScale:.2,shapeAmount:1,shapeDetailAmount:1,weatherExponent:1,shapeAlteringBias:.35,coverageFilterWidth:.6,shadow:!0},{channel:"b",altitude:7500,height:500,densityScale:.003,shapeAmount:.4,shapeDetailAmount:0,weatherExponent:1,shapeAlteringBias:.35,coverageFilterWidth:.5},{channel:"a"}]);var hu=No,am=!0,nu="Invariant failed";function Yr(t,e){if(!t){if(am)throw new Error(nu);var r=nu;throw new Error(r)}}var ka=class t{constructor(e,r){this.near=[new f.Vector3,new f.Vector3,new f.Vector3,new f.Vector3],this.far=[new f.Vector3,new f.Vector3,new f.Vector3,new f.Vector3],e!=null&&r!=null&&this.setFromCamera(e,r)}clone(){return new t().copy(this)}copy(e){for(let r=0;r<4;++r)this.near[r].copy(e.near[r]),this.far[r].copy(e.far[r]);return this}setFromCamera(e,r){let i=e.isOrthographicCamera===!0,n=e.projectionMatrixInverse;this.near[0].set(1,1,-1),this.near[1].set(1,-1,-1),this.near[2].set(-1,-1,-1),this.near[3].set(-1,1,-1);for(let a=0;a<4;++a)this.near[a].applyMatrix4(n);this.far[0].set(1,1,1),this.far[1].set(1,-1,1),this.far[2].set(-1,-1,1),this.far[3].set(-1,1,1);for(let a=0;a<4;++a){let s=this.far[a];s.applyMatrix4(n);let c=Math.abs(s.z);i?s.z*=Math.min(r/c,1):s.multiplyScalar(Math.min(r/c,1))}return this}split(e,r=[]){for(let i=0;i<e.length;++i){let n=r[i]??(r[i]=new t);if(i===0)for(let a=0;a<4;++a)n.near[a].copy(this.near[a]);else for(let a=0;a<4;++a)n.near[a].lerpVectors(this.near[a],this.far[a],e[i-1]);if(i===e.length-1)for(let a=0;a<4;++a)n.far[a].copy(this.far[a]);else for(let a=0;a<4;++a)n.far[a].lerpVectors(this.near[a],this.far[a],e[i])}return r.length=e.length,r}applyMatrix4(e){for(let r=0;r<4;++r)this.near[r].applyMatrix4(e),this.far[r].applyMatrix4(e);return this}},sm={uniform:(t,e,r,i,n=[])=>{for(let a=0;a<t;++a)n[a]=(e+(r-e)*(a+1)/t)/r;return n.length=t,n},logarithmic:(t,e,r,i,n=[])=>{for(let a=0;a<t;++a)n[a]=e*(r/e)**((a+1)/t)/r;return n.length=t,n},practical:(t,e,r,i=.5,n=[])=>{for(let a=0;a<t;++a){let s=(e+(r-e)*(a+1)/t)/r,c=e*(r/e)**((a+1)/t)/r;n[a]=Qs(s,c,i)}return n.length=t,n}};function om(t,e,r,i,n,a=[]){return sm[t](e,r,i,n,a)}var au=new f.Vector3,su=new f.Vector3,cm=new f.Matrix4,ou=new f.Matrix4,lm=new ka,um=new f.Box3,hm={maxFar:null,farScale:1,splitMode:"practical",splitLambda:.5,margin:0,fade:!0},Oo=class{constructor(e){this.cascades=[],this.mapSize=new f.Vector2,this.cameraFrustum=new ka,this.frusta=[],this.splits=[],this._far=0;let{cascadeCount:r,mapSize:i,maxFar:n,farScale:a,splitMode:s,splitLambda:c,margin:u,fade:m}={...hm,...e};this.cascadeCount=r,this.mapSize.copy(i),this.maxFar=n,this.farScale=a,this.splitMode=s,this.splitLambda=c,this.margin=u,this.fade=m}get cascadeCount(){return this.cascades.length}set cascadeCount(e){var r;if(e!==this.cascadeCount){for(let i=0;i<e;++i)(r=this.cascades)[i]??(r[i]={interval:new f.Vector2,matrix:new f.Matrix4,inverseMatrix:new f.Matrix4,projectionMatrix:new f.Matrix4,inverseProjectionMatrix:new f.Matrix4,viewMatrix:new f.Matrix4,inverseViewMatrix:new f.Matrix4});this.cascades.length=e}}get far(){return this._far}updateIntervals(e){let r=this.cascadeCount,i=this.splits,n=this.far;om(this.splitMode,r,e.near,n,this.splitLambda,i),this.cameraFrustum.setFromCamera(e,n),this.cameraFrustum.split(i,this.frusta);let a=this.cascades;for(let s=0;s<r;++s)a[s].interval.set(i[s-1]??0,i[s]??0)}getFrustumRadius(e,r){let i=r.near,n=r.far,a=Math.max(n[0].distanceTo(n[2]),n[0].distanceTo(i[2]));if(this.fade){let s=e.near,c=this.far,u=n[0].z/(c-s);a+=.25*u**2*(c-s)}return a*.5}updateMatrices(e,r,i=1){let n=cm.lookAt(au.setScalar(0),su.copy(r).multiplyScalar(-1),f.Object3D.DEFAULT_UP),a=ou.multiplyMatrices(ou.copy(n).invert(),e.matrixWorld),s=this.frusta,c=this.cascades;Yr(s.length===c.length);let u=this.margin,m=this.mapSize;for(let d=0;d<s.length;++d){let p=s[d],R=c[d],L=this.getFrustumRadius(e,s[d]),Q=-L,w=L,N=L,P=-L;R.projectionMatrix.makeOrthographic(Q,w,N,P,-this.margin,L*2+this.margin);let{near:E,far:b}=lm.copy(p).applyMatrix4(a),Y=um.makeEmpty();for(let ve=0;ve<4;ve++)Y.expandByPoint(E[ve]),Y.expandByPoint(b[ve]);let ee=Y.getCenter(au);ee.z=Y.max.z+u;let ae=(w-Q)/m.width,fe=(N-P)/m.height;ee.x=Math.round(ee.x/ae)*ae,ee.y=Math.round(ee.y/fe)*fe,ee.applyMatrix4(n);let ne=su.copy(r).multiplyScalar(i).add(ee);R.inverseViewMatrix.lookAt(ee,ne,f.Object3D.DEFAULT_UP).setPosition(ne)}}update(e,r,i){this._far=this.maxFar!=null?Math.min(this.maxFar,e.far*this.farScale):e.far*this.farScale,this.updateIntervals(e),this.updateMatrices(e,r,i);let n=this.cascades,a=this.cascadeCount;for(let s=0;s<a;++s){let{matrix:c,inverseMatrix:u,projectionMatrix:m,inverseProjectionMatrix:d,viewMatrix:p,inverseViewMatrix:R}=n[s];d.copy(m).invert(),p.copy(R).invert(),c.copy(m).multiply(p),u.copy(R).multiply(d)}}},cu=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],du=cu.reduce((t,e,r)=>{let i=new f.Vector2;for(let n=0;n<16;++n)if(cu[n]===r){i.set((n%4+.5)/4,(Math.floor(n/4)+.5)/4);break}return[...t,i]},[]),dm={resolutionScale:1,lightShafts:!0,shapeDetail:!0,turbulence:!0,haze:!0,clouds:{multiScatteringOctaves:8,accurateSunSkyLight:!0,accuratePhaseFunction:!1,maxIterationCount:500,minStepSize:50,maxStepSize:1e3,maxRayDistance:2e5,perspectiveStepScale:1.01,minDensity:1e-5,minExtinction:1e-5,minTransmittance:.01,maxIterationCountToGround:3,maxIterationCountToSun:2,minSecondaryStepSize:100,secondaryStepScale:2,maxShadowLengthIterationCount:500,minShadowLengthStepSize:50,maxShadowLengthRayDistance:2e5},shadow:{cascadeCount:3,mapSize:new f.Vector2(512,512),maxIterationCount:50,minStepSize:100,maxStepSize:1e3,minDensity:1e-5,minExtinction:1e-5,minTransmittance:1e-4}},de=dm,fm={low:{...de,lightShafts:!1,shapeDetail:!1,turbulence:!1,clouds:{...de.clouds,accurateSunSkyLight:!1,maxIterationCount:200,minStepSize:100,maxRayDistance:1e5,minDensity:1e-4,minExtinction:1e-4,minTransmittance:.1,maxIterationCountToGround:0,maxIterationCountToSun:1},shadow:{...de.shadow,maxIterationCount:25,minDensity:1e-4,minExtinction:1e-4,minTransmittance:.01,cascadeCount:2,mapSize:new f.Vector2(256,256)}},medium:{...de,lightShafts:!1,turbulence:!1,clouds:{...de.clouds,minDensity:1e-4,minExtinction:1e-4,accurateSunSkyLight:!1,maxIterationCountToSun:2,maxIterationCountToGround:1},shadow:{...de.shadow,minDensity:1e-4,minExtinction:1e-4,mapSize:new f.Vector2(256,256)}},high:de,ultra:{...de,clouds:{...de.clouds,minStepSize:10},shadow:{...de.shadow,mapSize:new f.Vector2(1024,1024)}}},mm=`precision highp float;
precision highp sampler3D;
precision highp sampler2DArray;

#include <common>
#include <packing>

#include "core/depth"
#include "core/math"
#include "core/turbo"
#include "core/generators"
#include "core/raySphereIntersection"
#include "core/cascadedShadowMaps"
#include "core/interleavedGradientNoise"
#include "core/vogelDisk"

#include "atmosphere/bruneton/definitions"

uniform AtmosphereParameters ATMOSPHERE;
uniform vec3 SUN_SPECTRAL_RADIANCE_TO_LUMINANCE;
uniform vec3 SKY_SPECTRAL_RADIANCE_TO_LUMINANCE;

uniform sampler2D transmittance_texture;
uniform sampler3D scattering_texture;
uniform sampler2D irradiance_texture;
uniform sampler3D single_mie_scattering_texture;
uniform sampler3D higher_order_scattering_texture;

#include "atmosphere/bruneton/common"
#include "atmosphere/bruneton/runtime"

#include "types"
#include "parameters"
#include "clouds"

#if !defined(RECIPROCAL_PI4)
#define RECIPROCAL_PI4 0.07957747154594767
#endif // !defined(RECIPROCAL_PI4)

uniform sampler2D depthBuffer;
uniform mat4 viewMatrix;
uniform mat4 reprojectionMatrix;
uniform mat4 viewReprojectionMatrix;
uniform float cameraNear;
uniform float cameraFar;
uniform float cameraHeight;
uniform vec2 temporalJitter;
uniform vec2 targetUvScale;
uniform float mipLevelScale;

// Scattering
const vec2 scatterAnisotropy = vec2(SCATTER_ANISOTROPY_1, SCATTER_ANISOTROPY_2);
const float scatterAnisotropyMix = SCATTER_ANISOTROPY_MIX;
uniform float skyLightScale;
uniform float groundBounceScale;
uniform float powderScale;
uniform float powderExponent;

// Primary raymarch
uniform int maxIterationCount;
uniform float minStepSize;
uniform float maxStepSize;
uniform float maxRayDistance;
uniform float perspectiveStepScale;

// Secondary raymarch
uniform int maxIterationCountToSun;
uniform int maxIterationCountToGround;
uniform float minSecondaryStepSize;
uniform float secondaryStepScale;

// Beer shadow map
uniform sampler2DArray shadowBuffer;
uniform vec2 shadowTexelSize;
uniform vec2 shadowIntervals[SHADOW_CASCADE_COUNT];
uniform mat4 shadowMatrices[SHADOW_CASCADE_COUNT];
uniform float shadowFar;
uniform float maxShadowFilterRadius;

// Shadow length
#ifdef SHADOW_LENGTH
uniform int maxShadowLengthIterationCount;
uniform float minShadowLengthStepSize;
uniform float maxShadowLengthRayDistance;
#endif // SHADOW_LENGTH

in vec2 vUv;
in vec3 vCameraPosition;
in vec3 vCameraDirection; // Direction to the center of screen
in vec3 vRayDirection; // Direction to the texel
in vec3 vViewPosition;
in GroundIrradiance vGroundIrradiance;
in CloudsIrradiance vCloudsIrradiance;

layout(location = 0) out vec4 outputColor;
layout(location = 1) out vec3 outputDepthVelocity;
#ifdef SHADOW_LENGTH
layout(location = 2) out float outputShadowLength;
#endif // SHADOW_LENGTH

float getViewZ(const float depth) {
  #ifdef PERSPECTIVE_CAMERA
  return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
  #else // PERSPECTIVE_CAMERA
  return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
  #endif // PERSPECTIVE_CAMERA
}

vec3 ecefToWorld(const vec3 positionECEF) {
  return (ecefToWorldMatrix * vec4(positionECEF - altitudeCorrection, 1.0)).xyz;
}

vec2 getShadowUv(const vec3 worldPosition, const int cascadeIndex) {
  vec4 clip = shadowMatrices[cascadeIndex] * vec4(worldPosition, 1.0);
  clip /= clip.w;
  return clip.xy * 0.5 + 0.5;
}

float getDistanceToShadowTop(const vec3 rayPosition) {
  // Distance to the top of the shadows along the sun direction, which matches
  // the ray origin of BSM.
  return raySphereSecondIntersection(
    rayPosition,
    sunDirection,
    vec3(0.0),
    bottomRadius + shadowTopHeight
  );
}

#ifdef DEBUG_SHOW_CASCADES

const vec3 cascadeColors[4] = vec3[4](
  vec3(1.0, 0.0, 0.0),
  vec3(0.0, 1.0, 0.0),
  vec3(0.0, 0.0, 1.0),
  vec3(1.0, 1.0, 0.0)
);

vec3 getCascadeColor(const vec3 rayPosition) {
  vec3 worldPosition = ecefToWorld(rayPosition);
  int cascadeIndex = getCascadeIndex(
    viewMatrix,
    worldPosition,
    shadowIntervals,
    cameraNear,
    shadowFar
  );
  vec2 uv = getShadowUv(worldPosition, cascadeIndex);
  if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) {
    return vec3(1.0);
  }
  return cascadeColors[cascadeIndex];
}

vec3 getFadedCascadeColor(const vec3 rayPosition, const float jitter) {
  vec3 worldPosition = ecefToWorld(rayPosition);
  int cascadeIndex = getFadedCascadeIndex(
    viewMatrix,
    worldPosition,
    shadowIntervals,
    cameraNear,
    shadowFar,
    jitter
  );
  return cascadeIndex >= 0
    ? cascadeColors[cascadeIndex]
    : vec3(1.0);
}

#endif // DEBUG_SHOW_CASCADES

float readShadowOpticalDepth(
  const vec2 uv,
  const float distanceToTop,
  const float distanceOffset,
  const int cascadeIndex
) {
  // r: frontDepth, g: meanExtinction, b: maxOpticalDepth, a: maxOpticalDepthTail
  // Also see the discussion here: https://x.com/shotamatsuda/status/1885322308908442106
  vec4 shadow = texture(shadowBuffer, vec3(uv, float(cascadeIndex)));
  float distanceToFront = max(0.0, distanceToTop - distanceOffset - shadow.r);
  return min(shadow.b + shadow.a, shadow.g * distanceToFront);
}

float sampleShadowOpticalDepthPCF(
  const vec3 worldPosition,
  const float distanceToTop,
  const float distanceOffset,
  const float radius,
  const int cascadeIndex
) {
  vec2 uv = getShadowUv(worldPosition, cascadeIndex);
  if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) {
    return 0.0;
  }
  if (radius < 0.1) {
    return readShadowOpticalDepth(uv, distanceToTop, distanceOffset, cascadeIndex);
  }
  float sum = 0.0;
  vec2 offset;
  #pragma unroll_loop_start
  for (int i = 0; i < 16; ++i) {
    #if UNROLLED_LOOP_INDEX < SHADOW_SAMPLE_COUNT
    offset = vogelDisk(
      UNROLLED_LOOP_INDEX,
      SHADOW_SAMPLE_COUNT,
      interleavedGradientNoise(gl_FragCoord.xy + temporalJitter * resolution) * PI2
    );
    sum += readShadowOpticalDepth(
      uv + offset * radius * shadowTexelSize,
      distanceToTop,
      distanceOffset,
      cascadeIndex
    );
    #endif // UNROLLED_LOOP_INDEX < SHADOW_SAMPLE_COUNT
  }
  #pragma unroll_loop_end
  return sum / float(SHADOW_SAMPLE_COUNT);
}

float sampleShadowOpticalDepth(
  const vec3 rayPosition,
  const float distanceOffset,
  const float radius,
  const float jitter
) {
  float distanceToTop = getDistanceToShadowTop(rayPosition);
  if (distanceToTop <= 0.0) {
    return 0.0;
  }
  vec3 worldPosition = ecefToWorld(rayPosition);
  int cascadeIndex = getFadedCascadeIndex(
    viewMatrix,
    worldPosition,
    shadowIntervals,
    cameraNear,
    shadowFar,
    jitter
  );
  return cascadeIndex >= 0
    ? sampleShadowOpticalDepthPCF(
      worldPosition,
      distanceToTop,
      distanceOffset,
      radius,
      cascadeIndex
    )
    : 0.0;
}

#ifdef DEBUG_SHOW_SHADOW_MAP
vec4 getCascadedShadowMaps(vec2 uv) {
  vec4 coord = vec4(vUv, vUv - 0.5) * 2.0;
  vec4 shadow = vec4(0.0);
  if (uv.y > 0.5) {
    if (uv.x < 0.5) {
      shadow = texture(shadowBuffer, vec3(coord.xw, 0.0));
    } else {
      #if SHADOW_CASCADE_COUNT > 1
      shadow = texture(shadowBuffer, vec3(coord.zw, 1.0));
      #endif // SHADOW_CASCADE_COUNT > 1
    }
  } else {
    if (uv.x < 0.5) {
      #if SHADOW_CASCADE_COUNT > 2
      shadow = texture(shadowBuffer, vec3(coord.xy, 2.0));
      #endif // SHADOW_CASCADE_COUNT > 2
    } else {
      #if SHADOW_CASCADE_COUNT > 3
      shadow = texture(shadowBuffer, vec3(coord.zy, 3.0));
      #endif // SHADOW_CASCADE_COUNT > 3
    }
  }

  #if !defined(DEBUG_SHOW_SHADOW_MAP_TYPE)
  #define DEBUG_SHOW_SHADOW_MAP_TYPE 0
  #endif // !defined(DEBUG_SHOW_SHADOW_MAP_TYPE

  const float frontDepthScale = 1e-5;
  const float meanExtinctionScale = 10.0;
  const float maxOpticalDepthScale = 0.01;
  vec3 color;
  #if DEBUG_SHOW_SHADOW_MAP_TYPE == 1
  color = vec3(shadow.r * frontDepthScale);
  #elif DEBUG_SHOW_SHADOW_MAP_TYPE == 2
  color = vec3(shadow.g * meanExtinctionScale);
  #elif DEBUG_SHOW_SHADOW_MAP_TYPE == 3
  color = vec3((shadow.b + shadow.a) * maxOpticalDepthScale);
  #else // DEBUG_SHOW_SHADOW_MAP_TYPE
  color =
    (shadow.rgb + vec3(0.0, 0.0, shadow.a)) *
    vec3(frontDepthScale, meanExtinctionScale, maxOpticalDepthScale);
  #endif // DEBUG_SHOW_SHADOW_MAP_TYPE
  return vec4(color, 1.0);
}
#endif // DEBUG_SHOW_SHADOW_MAP

vec2 henyeyGreenstein(const vec2 g, const float cosTheta) {
  vec2 g2 = g * g;
  // prettier-ignore
  return RECIPROCAL_PI4 *
    ((1.0 - g2) / max(vec2(1e-7), pow(1.0 + g2 - 2.0 * g * cosTheta, vec2(1.5))));
}

#ifdef ACCURATE_PHASE_FUNCTION

float draine(float u, float g, float a) {
  float g2 = g * g;
  // prettier-ignore
  return (1.0 - g2) *
    (1.0 + a * u * u) /
    (4.0 * (1.0 + a * (1.0 + 2.0 * g2) / 3.0) * PI * pow(1.0 + g2 - 2.0 * g * u, 1.5));
}

// Numerically-fitted large particles (d=10) phase function It won't be
// plausible without a more precise multiple scattering.
// Reference: https://research.nvidia.com/labs/rtr/approximate-mie/
float phaseFunction(const float cosTheta, const float attenuation) {
  const float gHG = 0.988176691700256; // exp(-0.0990567/(d-1.67154))
  const float gD = 0.5556712547839497; // exp(-2.20679/(d+3.91029) - 0.428934)
  const float alpha = 21.995520856274638; // exp(3.62489 - 8.29288/(d+5.52825))
  const float weight = 0.4819554318404214; // exp(-0.599085/(d-0.641583)-0.665888)
  return mix(
    henyeyGreenstein(vec2(gHG) * attenuation, cosTheta).x,
    draine(cosTheta, gD * attenuation, alpha),
    weight
  );
}

#else // ACCURATE_PHASE_FUNCTION

float phaseFunction(const float cosTheta, const float attenuation) {
  const vec2 g = scatterAnisotropy;
  const vec2 weights = vec2(1.0 - scatterAnisotropyMix, scatterAnisotropyMix);
  // A similar approximation is described in the Frostbite's paper, where phase
  // angle is attenuated instead of anisotropy.
  return dot(henyeyGreenstein(g * attenuation, cosTheta), weights);
}

#endif // ACCURATE_PHASE_FUNCTION

float phaseFunction(const float cosTheta) {
  return phaseFunction(cosTheta, 1.0);
}

float marchOpticalDepth(
  const vec3 rayOrigin,
  const vec3 rayDirection,
  const int maxIterationCount,
  const float mipLevel,
  const float jitter,
  out float rayDistance
) {
  int iterationCount = int(
    max(0.0, remap(mipLevel, 0.0, 1.0, float(maxIterationCount + 1), 1.0) - jitter)
  );
  if (iterationCount == 0) {
    // Fudge factor to approximate the mean optical depth.
    // TODO: Remove it.
    return 0.5;
  }
  float stepSize = minSecondaryStepSize / float(iterationCount);
  float nextDistance = stepSize * jitter;
  float opticalDepth = 0.0;
  for (int i = 0; i < iterationCount; ++i) {
    rayDistance = nextDistance;
    vec3 position = rayDistance * rayDirection + rayOrigin;
    vec2 uv = getGlobeUv(position);
    float height = length(position) - bottomRadius;
    WeatherSample weather = sampleWeather(uv, height, mipLevel);
    MediaSample media = sampleMedia(weather, position, uv, mipLevel, jitter);
    opticalDepth += media.extinction * stepSize;
    nextDistance += stepSize;
    stepSize *= secondaryStepScale;
  }
  return opticalDepth;
}

float marchOpticalDepth(
  const vec3 rayOrigin,
  const vec3 rayDirection,
  const int maxIterationCount,
  const float mipLevel,
  const float jitter
) {
  float rayDistance;
  return marchOpticalDepth(
    rayOrigin,
    rayDirection,
    maxIterationCount,
    mipLevel,
    jitter,
    rayDistance
  );
}

float approximateMultipleScattering(const float opticalDepth, const float cosTheta) {
  // Multiple scattering approximation
  // See: https://fpsunflower.github.io/ckulla/data/oz_volumes.pdf
  // a: attenuation, b: contribution, c: phase attenuation
  vec3 coeffs = vec3(1.0); // [a, b, c]
  const vec3 attenuation = vec3(0.5, 0.5, 0.5); // Should satisfy a <= b
  float scattering = 0.0;
  float beerLambert;
  #pragma unroll_loop_start
  for (int i = 0; i < 12; ++i) {
    #if UNROLLED_LOOP_INDEX < MULTI_SCATTERING_OCTAVES
    beerLambert = exp(-opticalDepth * coeffs.y);
    scattering += coeffs.x * beerLambert * phaseFunction(cosTheta, coeffs.z);
    coeffs *= attenuation;
    #endif // UNROLLED_LOOP_INDEX < MULTI_SCATTERING_OCTAVES
  }
  #pragma unroll_loop_end
  return scattering;
}

// TODO: Construct spherical harmonics of degree 2 using 2 sample points
// positioned near the horizon occlusion points on the sun direction plane.
vec3 getGroundSunSkyIrradiance(
  const vec3 position,
  const vec3 surfaceNormal,
  const float height,
  out vec3 skyIrradiance
) {
  #ifdef ACCURATE_SUN_SKY_LIGHT
  return GetSunAndSkyIrradiance(
    (position - surfaceNormal * height) * METER_TO_LENGTH_UNIT,
    surfaceNormal,
    sunDirection,
    skyIrradiance
  );
  #else // ACCURATE_SUN_SKY_LIGHT
  skyIrradiance = vGroundIrradiance.sky;
  return vGroundIrradiance.sun;
  #endif // ACCURATE_SUN_SKY_LIGHT
}

vec3 getCloudsSunSkyIrradiance(const vec3 position, const float height, out vec3 skyIrradiance) {
  #ifdef ACCURATE_SUN_SKY_LIGHT
  return GetSunAndSkyScalarIrradiance(position * METER_TO_LENGTH_UNIT, sunDirection, skyIrradiance);
  #else // ACCURATE_SUN_SKY_LIGHT
  float alpha = remapClamped(height, minHeight, maxHeight);
  skyIrradiance = mix(vCloudsIrradiance.minSky, vCloudsIrradiance.maxSky, alpha);
  return mix(vCloudsIrradiance.minSun, vCloudsIrradiance.maxSun, alpha);
  #endif // ACCURATE_SUN_SKY_LIGHT
}

#ifdef GROUND_BOUNCE
vec3 approximateRadianceFromGround(
  const vec3 position,
  const vec3 surfaceNormal,
  const float height,
  const float mipLevel,
  const float jitter
) {
  float opticalDepthToGround = marchOpticalDepth(
    position,
    -surfaceNormal,
    maxIterationCountToGround,
    mipLevel,
    jitter
  );
  vec3 skyIrradiance;
  vec3 sunIrradiance = getGroundSunSkyIrradiance(position, surfaceNormal, height, skyIrradiance);
  const float groundAlbedo = 0.3;
  vec3 groundIrradiance = skyIrradiance + (1.0 - coverage) * sunIrradiance;
  vec3 bouncedRadiance = groundAlbedo * RECIPROCAL_PI * groundIrradiance;
  return bouncedRadiance * exp(-opticalDepthToGround);
}
#endif // GROUND_BOUNCE

vec4 marchClouds(
  const vec3 rayOrigin,
  const vec3 rayDirection,
  const vec2 rayNearFar,
  const float cosTheta,
  const float jitter,
  const float rayStartTexelsPerPixel,
  out float frontDepth,
  out ivec3 sampleCount
) {
  vec3 radianceIntegral = vec3(0.0);
  float transmittanceIntegral = 1.0;
  float weightedDistanceSum = 0.0;
  float transmittanceSum = 0.0;

  float maxRayDistance = rayNearFar.y - rayNearFar.x;
  float stepSize = minStepSize + (perspectiveStepScale - 1.0) * rayNearFar.x;
  // I don't understand why spatial aliasing remains unless doubling the jitter.
  float rayDistance = stepSize * jitter * 2.0;

  for (int i = 0; i < maxIterationCount; ++i) {
    if (rayDistance > maxRayDistance) {
      break; // Termination
    }

    vec3 position = rayDistance * rayDirection + rayOrigin;
    float height = length(position) - bottomRadius;
    float mipLevel = log2(max(1.0, rayStartTexelsPerPixel + rayDistance * 1e-5));

    #if !defined(DEBUG_MARCH_INTERVALS)
    if (insideLayerIntervals(height)) {
      stepSize *= perspectiveStepScale;
      rayDistance += mix(stepSize, maxStepSize, min(1.0, mipLevel));
      continue;
    }
    #endif // !defined(DEBUG_MARCH_INTERVALS)

    // Sample rough weather.
    vec2 uv = getGlobeUv(position);
    WeatherSample weather = sampleWeather(uv, height, mipLevel);

    #ifdef DEBUG_SHOW_SAMPLE_COUNT
    ++sampleCount.x;
    #endif // DEBUG_SHOW_SAMPLE_COUNT

    if (!any(greaterThan(weather.density, vec4(minDensity)))) {
      // Step longer in empty space.
      // TODO: This produces banding artifacts.
      // Possible improvement: Binary search refinement
      stepSize *= perspectiveStepScale;
      rayDistance += mix(stepSize, maxStepSize, min(1.0, mipLevel));
      continue;
    }

    // Sample detailed participating media.
    MediaSample media = sampleMedia(weather, position, uv, mipLevel, jitter, sampleCount);

    if (media.extinction > minExtinction) {
      vec3 skyIrradiance;
      vec3 sunIrradiance = getCloudsSunSkyIrradiance(position, height, skyIrradiance);
      vec3 surfaceNormal = normalize(position);

      // March optical depth to the sun for finer details, which BSM lacks.
      float sunRayDistance = 0.0;
      float opticalDepth = marchOpticalDepth(
        position,
        sunDirection,
        maxIterationCountToSun,
        mipLevel,
        jitter,
        sunRayDistance
      );

      if (height < shadowTopHeight) {
        // Obtain the optical depth from BSM at the ray position.
        opticalDepth += sampleShadowOpticalDepth(
          position,
          // Take account of only positions further than the marched ray
          // distance.
          sunRayDistance,
          // Apply PCF only when the sun is close to the horizon.
          maxShadowFilterRadius * remapClamped(dot(sunDirection, surfaceNormal), 0.1, 0.0),
          jitter
        );
      }

      vec3 radiance = sunIrradiance * approximateMultipleScattering(opticalDepth, cosTheta);

      #ifdef GROUND_BOUNCE
      // Fudge factor for the irradiance from ground.
      if (height < shadowTopHeight && mipLevel < 0.5) {
        vec3 groundRadiance = approximateRadianceFromGround(
          position,
          surfaceNormal,
          height,
          mipLevel,
          jitter
        );
        radiance += groundRadiance * RECIPROCAL_PI4 * groundBounceScale;
      }
      #endif // GROUND_BOUNCE

      // Crude approximation of sky gradient. Better than none in the shadows.
      float skyGradient = dot(weather.heightFraction * 0.5 + 0.5, media.weight);
      radiance += skyIrradiance * RECIPROCAL_PI4 * skyGradient * skyLightScale;

      // Finally multiply by scattering.
      radiance *= media.scattering;

      #ifdef POWDER
      radiance *= 1.0 - powderScale * exp(-media.extinction * powderExponent);
      #endif // POWDER

      #ifdef DEBUG_SHOW_CASCADES
      if (height < shadowTopHeight) {
        radiance = 1e-3 * getFadedCascadeColor(position, jitter);
      }
      #endif // DEBUG_SHOW_CASCADES

      // Energy-conserving analytical integration of scattered light
      // See 5.6.3 in https://media.contentapi.ea.com/content/dam/eacom/frostbite/files/s2016-pbs-frostbite-sky-clouds-new.pdf
      float transmittance = exp(-media.extinction * stepSize);
      float clampedExtinction = max(media.extinction, 1e-7);
      vec3 scatteringIntegral = (radiance - radiance * transmittance) / clampedExtinction;
      radianceIntegral += transmittanceIntegral * scatteringIntegral;
      transmittanceIntegral *= transmittance;

      // Aerial perspective affecting clouds
      // See 5.9.1 in https://media.contentapi.ea.com/content/dam/eacom/frostbite/files/s2016-pbs-frostbite-sky-clouds-new.pdf
      weightedDistanceSum += rayDistance * transmittanceIntegral;
      transmittanceSum += transmittanceIntegral;
    }

    if (transmittanceIntegral <= minTransmittance) {
      break; // Early termination
    }

    // Take a shorter step because we've already hit the clouds.
    stepSize *= perspectiveStepScale;
    rayDistance += stepSize;
  }

  // The final product of 5.9.1 and we'll evaluate this in aerial perspective.
  frontDepth = transmittanceSum > 0.0 ? weightedDistanceSum / transmittanceSum : -1.0;

  return vec4(radianceIntegral, remapClamped(transmittanceIntegral, 1.0, minTransmittance));
}

#ifdef SHADOW_LENGTH

float marchShadowLength(
  const vec3 rayOrigin,
  const vec3 rayDirection,
  const vec2 rayNearFar,
  const float jitter
) {
  float shadowLength = 0.0;
  float maxRayDistance = rayNearFar.y - rayNearFar.x;
  float stepSize = minShadowLengthStepSize;
  float rayDistance = stepSize * jitter;
  const float attenuationFactor = 1.0 - 5e-4;
  float attenuation = 1.0;

  // TODO: This march is closed, and sample resolution can be much lower.
  // Refining the termination by binary search will make it much more efficient.
  for (int i = 0; i < maxShadowLengthIterationCount; ++i) {
    if (rayDistance > maxRayDistance) {
      break; // Termination
    }
    vec3 position = rayDistance * rayDirection + rayOrigin;
    float opticalDepth = sampleShadowOpticalDepth(position, 0.0, 0.0, jitter);
    shadowLength += (1.0 - exp(-opticalDepth)) * stepSize * attenuation;
    stepSize *= perspectiveStepScale;
    rayDistance += stepSize;
  }
  return shadowLength;
}

#endif // SHADOW_LENGTH

#ifdef HAZE

vec4 approximateHaze(
  const vec3 rayOrigin,
  const vec3 rayDirection,
  const float maxRayDistance,
  const float cosTheta,
  const float shadowLength
) {
  float modulation = remapClamped(coverage, 0.2, 0.4);
  if (cameraHeight * modulation < 0.0) {
    return vec4(0.0);
  }
  float density = modulation * hazeDensityScale * exp(-cameraHeight * hazeExponent);
  if (density < 1e-7) {
    return vec4(0.0); // Prevent artifact in views from space
  }

  // Blend two normals by the difference in angle so that normal near the
  // ground becomes that of the origin, and in the sky that of the horizon.
  vec3 normalAtOrigin = normalize(rayOrigin);
  vec3 normalAtHorizon = (rayOrigin - dot(rayOrigin, rayDirection) * rayDirection) / bottomRadius;
  float alpha = remapClamped(dot(normalAtOrigin, normalAtHorizon), 0.9, 1.0);
  vec3 normal = mix(normalAtOrigin, normalAtHorizon, alpha);

  // Analytical optical depth where density exponentially decreases with height.
  // Based on: https://iquilezles.org/articles/fog/
  float angle = max(dot(normal, rayDirection), 1e-5);
  float exponent = angle * hazeExponent;
  float linearTerm = density / hazeExponent / angle;

  // Derive the optical depths separately for with and without shadow length.
  float expTerm = 1.0 - exp(-maxRayDistance * exponent);
  float shadowExpTerm = 1.0 - exp(-min(maxRayDistance, shadowLength) * exponent);
  float opticalDepth = expTerm * linearTerm;
  float shadowOpticalDepth = max((expTerm - shadowExpTerm) * linearTerm, 0.0);
  float transmittance = saturate(1.0 - exp(-opticalDepth));
  float shadowTransmittance = saturate(1.0 - exp(-shadowOpticalDepth));

  vec3 skyIrradiance = vGroundIrradiance.sky;
  vec3 sunIrradiance = vGroundIrradiance.sun;
  vec3 inscatter = sunIrradiance * phaseFunction(cosTheta) * shadowTransmittance;
  inscatter += skyIrradiance * RECIPROCAL_PI4 * skyLightScale * transmittance;
  inscatter *= hazeScatteringCoefficient / (hazeAbsorptionCoefficient + hazeScatteringCoefficient);
  return vec4(inscatter, transmittance);
}

#endif // HAZE

void applyAerialPerspective(
  const vec3 cameraPosition,
  const vec3 frontPosition,
  const float shadowLength,
  inout vec4 color
) {
  vec3 transmittance;
  vec3 inscatter = GetSkyRadianceToPoint(
    cameraPosition * METER_TO_LENGTH_UNIT,
    frontPosition * METER_TO_LENGTH_UNIT,
    shadowLength * METER_TO_LENGTH_UNIT,
    sunDirection,
    transmittance
  );
  color.rgb = color.rgb * transmittance + inscatter * color.a;
}

bool rayIntersectsGround(const vec3 cameraPosition, const vec3 rayDirection) {
  float r = length(cameraPosition);
  float mu = dot(cameraPosition, rayDirection) / r;
  return mu < 0.0 && r * r * (mu * mu - 1.0) + bottomRadius * bottomRadius >= 0.0;
}

struct IntersectionResult {
  bool ground;
  vec4 first;
  vec4 second;
};

IntersectionResult getIntersections(const vec3 cameraPosition, const vec3 rayDirection) {
  IntersectionResult intersections;
  intersections.ground = rayIntersectsGround(cameraPosition, rayDirection);
  raySphereIntersections(
    cameraPosition,
    rayDirection,
    bottomRadius + vec4(0.0, minHeight, maxHeight, shadowTopHeight),
    intersections.first,
    intersections.second
  );
  return intersections;
}

vec2 getRayNearFar(const IntersectionResult intersections) {
  vec2 nearFar;
  if (cameraHeight < minHeight) {
    // View below the clouds
    if (intersections.ground) {
      nearFar = vec2(-1.0); // No clouds to the ground
    } else {
      nearFar = vec2(intersections.second.y, intersections.second.z);
      nearFar.y = min(nearFar.y, maxRayDistance);
    }
  } else if (cameraHeight < maxHeight) {
    // View inside the total cloud layer
    if (intersections.ground) {
      nearFar = vec2(cameraNear, intersections.first.y);
    } else {
      nearFar = vec2(cameraNear, intersections.second.z);
    }
  } else {
    // View above the clouds
    nearFar = vec2(intersections.first.z, intersections.second.z);
    if (intersections.ground) {
      // Clamp the ray at the min height.
      nearFar.y = intersections.first.y;
    }
  }
  return nearFar;
}

#ifdef SHADOW_LENGTH
vec2 getShadowRayNearFar(const IntersectionResult intersections) {
  vec2 nearFar;
  if (cameraHeight < shadowTopHeight) {
    if (intersections.ground) {
      nearFar = vec2(cameraNear, intersections.first.x);
    } else {
      nearFar = vec2(cameraNear, intersections.second.w);
    }
  } else {
    nearFar = vec2(intersections.first.w, intersections.second.w);
    if (intersections.ground) {
      // Clamp the ray at the ground.
      nearFar.y = intersections.first.x;
    }
  }
  nearFar.y = min(nearFar.y, maxShadowLengthRayDistance);
  return nearFar;
}
#endif // SHADOW_LENGTH

#ifdef HAZE
vec2 getHazeRayNearFar(const IntersectionResult intersections) {
  vec2 nearFar;
  if (cameraHeight < maxHeight) {
    if (intersections.ground) {
      nearFar = vec2(cameraNear, intersections.first.x);
    } else {
      nearFar = vec2(cameraNear, intersections.second.z);
    }
  } else {
    nearFar = vec2(cameraNear, intersections.second.z);
    if (intersections.ground) {
      // Clamp the ray at the ground.
      nearFar.y = intersections.first.x;
    }
  }
  return nearFar;
}
#endif // HAZE

float getRayDistanceToScene(const vec3 rayDirection, out float viewZ) {
  float depth = readDepthValue(depthBuffer, vUv * targetUvScale + temporalJitter);
  if (depth < 1.0 - 1e-7) {
    depth = reverseLogDepth(depth, cameraNear, cameraFar);
    viewZ = getViewZ(depth);
    return -viewZ / dot(rayDirection, vCameraDirection);
  }
  viewZ = 0.0;
  return 0.0;
}

void main() {
  #ifdef DEBUG_SHOW_SHADOW_MAP
  outputColor = getCascadedShadowMaps(vUv);
  outputDepthVelocity = vec3(0.0);
  #ifdef SHADOW_LENGTH
  outputShadowLength = 0.0;
  #endif // SHADOW_LENGTH
  return;
  #endif // DEBUG_SHOW_SHADOW_MAP

  vec3 cameraPosition = vCameraPosition + altitudeCorrection;
  vec3 rayDirection = normalize(vRayDirection);
  float cosTheta = dot(sunDirection, rayDirection);

  IntersectionResult intersections = getIntersections(cameraPosition, rayDirection);
  vec2 rayNearFar = getRayNearFar(intersections);
  #ifdef SHADOW_LENGTH
  vec2 shadowRayNearFar = getShadowRayNearFar(intersections);
  #endif // SHADOW_LENGTH
  #ifdef HAZE
  vec2 hazeRayNearFar = getHazeRayNearFar(intersections);
  #endif // HAZE

  float sceneViewZ;
  float rayDistanceToScene = getRayDistanceToScene(rayDirection, sceneViewZ);
  if (rayDistanceToScene > 0.0) {
    rayNearFar.y = min(rayNearFar.y, rayDistanceToScene);
    #ifdef SHADOW_LENGTH
    shadowRayNearFar.y = min(shadowRayNearFar.y, rayDistanceToScene);
    #endif // SHADOW_LENGTH
    #ifdef HAZE
    hazeRayNearFar.y = min(hazeRayNearFar.y, rayDistanceToScene);
    #endif // HAZE
  }

  bool intersectsGround = any(lessThan(rayNearFar, vec2(0.0)));
  bool intersectsScene = rayNearFar.y < rayNearFar.x;

  float stbn = getSTBN();

  vec4 color = vec4(0.0);
  float frontDepth = rayNearFar.y;
  vec3 depthVelocity = vec3(0.0);
  float shadowLength = 0.0;
  bool hitClouds = false;

  if (!intersectsGround && !intersectsScene) {
    vec3 rayOrigin = rayNearFar.x * rayDirection + cameraPosition;

    vec2 globeUv = getGlobeUv(rayOrigin);
    #ifdef DEBUG_SHOW_UV
    outputColor = vec4(vec3(checker(globeUv, localWeatherRepeat + localWeatherOffset)), 1.0);
    outputDepthVelocity = vec3(0.0);
    #ifdef SHADOW_LENGTH
    outputShadowLength = 0.0;
    #endif // SHADOW_LENGTH
    return;
    #endif // DEBUG_SHOW_UV

    float mipLevel = getMipLevel(globeUv * localWeatherRepeat) * mipLevelScale;
    mipLevel = mix(0.0, mipLevel, min(1.0, 0.2 * cameraHeight / maxHeight));

    float marchedFrontDepth;
    ivec3 sampleCount = ivec3(0);
    color = marchClouds(
      rayOrigin,
      rayDirection,
      rayNearFar,
      cosTheta,
      stbn,
      pow(2.0, mipLevel),
      marchedFrontDepth,
      sampleCount
    );

    #ifdef DEBUG_SHOW_SAMPLE_COUNT
    outputColor = vec4(vec3(sampleCount) / vec3(500.0, 5.0, 5.0), 1.0);
    outputDepthVelocity = vec3(0.0);
    #ifdef SHADOW_LENGTH
    outputShadowLength = 0.0;
    #endif // SHADOW_LENGTH
    return;
    #endif // DEBUG_SHOW_SAMPLE_COUNT

    // Front depth will be -1.0 when no samples are accumulated.
    hitClouds = marchedFrontDepth >= 0.0;
    if (hitClouds) {
      frontDepth = rayNearFar.x + marchedFrontDepth;

      #ifdef SHADOW_LENGTH
      // Clamp the shadow length ray at the clouds.
      shadowRayNearFar.y = mix(
        shadowRayNearFar.y,
        min(frontDepth, shadowRayNearFar.y),
        color.a // Interpolate by the alpha for smoother edges.
      );

      // Shadow length must be computed before applying aerial perspective.
      if (all(greaterThanEqual(shadowRayNearFar, vec2(0.0)))) {
        shadowLength = marchShadowLength(
          shadowRayNearFar.x * rayDirection + cameraPosition,
          rayDirection,
          shadowRayNearFar,
          stbn
        );
      }
      #endif // SHADOW_LENGTH

      #ifdef HAZE
      // Clamp the haze ray at the clouds.
      hazeRayNearFar.y = mix(
        hazeRayNearFar.y,
        min(frontDepth, hazeRayNearFar.y),
        color.a // Interpolate by the alpha for smoother edges.
      );
      #endif // HAZE

      // Apply aerial perspective.
      vec3 frontPosition = cameraPosition + frontDepth * rayDirection;
      applyAerialPerspective(cameraPosition, frontPosition, shadowLength, color);

      // Velocity for temporal resolution.
      vec3 frontPositionWorld = ecefToWorld(frontPosition);
      vec4 prevClip = reprojectionMatrix * vec4(frontPositionWorld, 1.0);
      prevClip /= prevClip.w;
      vec2 prevUv = prevClip.xy * 0.5 + 0.5;
      vec2 velocity = vUv - prevUv;
      depthVelocity = vec3(frontDepth, velocity);
    }
  }

  if (!hitClouds) {
    #ifdef SHADOW_LENGTH
    if (all(greaterThanEqual(shadowRayNearFar, vec2(0.0)))) {
      shadowLength = marchShadowLength(
        shadowRayNearFar.x * rayDirection + cameraPosition,
        rayDirection,
        shadowRayNearFar,
        stbn
      );
    }
    #endif // SHADOW_LENGTH

    // Velocity for temporal resolution. Here reproject in the view space for
    // greatly reducing the precision errors.
    frontDepth = sceneViewZ < 0.0 ? -sceneViewZ : cameraFar;
    vec3 frontView = vViewPosition * frontDepth;
    vec4 prevClip = viewReprojectionMatrix * vec4(frontView, 1.0);
    prevClip /= prevClip.w;
    vec2 prevUv = prevClip.xy * 0.5 + 0.5;
    vec2 velocity = vUv - prevUv;
    depthVelocity = vec3(frontDepth, velocity);
  }

  #ifdef DEBUG_SHOW_FRONT_DEPTH
  outputColor = vec4(turbo(frontDepth / maxRayDistance), 1.0);
  outputDepthVelocity = vec3(0.0);
  #ifdef SHADOW_LENGTH
  outputShadowLength = 0.0;
  #endif // SHADOW_LENGTH
  return;
  #endif // DEBUG_SHOW_FRONT_DEPTH

  #ifdef HAZE
  vec4 haze = approximateHaze(
    cameraNear * rayDirection + cameraPosition,
    rayDirection,
    hazeRayNearFar.y - hazeRayNearFar.x,
    cosTheta,
    shadowLength
  );
  color.rgb = mix(color.rgb, haze.rgb, haze.a);
  color.a = color.a * (1.0 - haze.a) + haze.a;
  #endif // HAZE

  outputColor = color;
  outputDepthVelocity = depthVelocity;
  #ifdef SHADOW_LENGTH
  outputShadowLength = shadowLength * METER_TO_LENGTH_UNIT;
  #endif // SHADOW_LENGTH
}
`,fu=`float getSTBN() {
  ivec3 size = textureSize(stbnTexture, 0);
  vec3 scale = 1.0 / vec3(size);
  return texture(stbnTexture, vec3(gl_FragCoord.xy, float(frame % size.z)) * scale).r;
}

// Straightforward spherical mapping
vec2 getSphericalUv(const vec3 position) {
  vec2 st = normalize(position.yx);
  float phi = atan(st.x, st.y);
  float theta = asin(normalize(position).z);
  return vec2(phi * RECIPROCAL_PI2 + 0.5, theta * RECIPROCAL_PI + 0.5);
}

vec2 getCubeSphereUv(const vec3 position) {
  // Cube-sphere relaxation by: http://mathproofs.blogspot.com/2005/07/mapping-cube-to-sphere.html
  // TODO: Tile and fix seams.
  // Possible improvements:
  // https://iquilezles.org/articles/texturerepetition/
  // https://gamedev.stackexchange.com/questions/184388/fragment-shader-map-dot-texture-repeatedly-over-the-sphere
  // https://github.com/mmikk/hextile-demo

  vec3 n = normalize(position);
  vec3 f = abs(n);
  vec3 c = n / max(f.x, max(f.y, f.z));
  vec2 m;
  if (all(greaterThan(f.yy, f.xz))) {
    m = c.y > 0.0 ? vec2(-n.x, n.z) : n.xz;
  } else if (all(greaterThan(f.xx, f.yz))) {
    m = c.x > 0.0 ? n.yz : vec2(-n.y, n.z);
  } else {
    m = c.z > 0.0 ? n.xy : vec2(n.x, -n.y);
  }

  vec2 m2 = m * m;
  float q = dot(m2.xy, vec2(-2.0, 2.0)) - 3.0;
  float q2 = q * q;
  vec2 uv;
  uv.x = sqrt(1.5 + m2.x - m2.y - 0.5 * sqrt(-24.0 * m2.x + q2)) * (m.x > 0.0 ? 1.0 : -1.0);
  uv.y = sqrt(6.0 / (3.0 - uv.x * uv.x)) * m.y;
  return uv * 0.5 + 0.5;
}

vec2 getGlobeUv(const vec3 position) {
  return getCubeSphereUv(position);
}

float getMipLevel(const vec2 uv) {
  const float mipLevelScale = 0.1;
  vec2 coord = uv * resolution;
  vec2 ddx = dFdx(coord);
  vec2 ddy = dFdy(coord);
  float deltaMaxSqr = max(dot(ddx, ddx), dot(ddy, ddy)) * mipLevelScale;
  return max(0.0, 0.5 * log2(max(1.0, deltaMaxSqr)));
}

bool insideLayerIntervals(const float height) {
  bvec3 gt = greaterThan(vec3(height), minIntervalHeights);
  bvec3 lt = lessThan(vec3(height), maxIntervalHeights);
  return any(bvec3(gt.x && lt.x, gt.y && lt.y, gt.z && lt.z));
}

struct WeatherSample {
  vec4 heightFraction; // Normalized height of each layer
  vec4 density;
};

vec4 shapeAlteringFunction(const vec4 heightFraction, const vec4 bias) {
  // Apply a semi-circle transform to round the clouds towards the top.
  vec4 biased = pow(heightFraction, bias);
  vec4 x = clamp(biased * 2.0 - 1.0, -1.0, 1.0);
  return 1.0 - x * x;
}

WeatherSample sampleWeather(const vec2 uv, const float height, const float mipLevel) {
  WeatherSample weather;
  weather.heightFraction = remapClamped(vec4(height), minLayerHeights, maxLayerHeights);

  vec4 localWeather = pow(
    textureLod(
      localWeatherTexture,
      uv * localWeatherRepeat + localWeatherOffset,
      mipLevel
    ).LOCAL_WEATHER_CHANNELS,
    weatherExponents
  );
  #ifdef SHADOW
  localWeather *= shadowLayerMask;
  #endif // SHADOW

  vec4 heightScale = shapeAlteringFunction(weather.heightFraction, shapeAlteringBiases);

  // Modulation to control weather by coverage parameter.
  // Reference: https://github.com/Prograda/Skybolt/blob/master/Assets/Core/Shaders/Clouds.h#L63
  vec4 factor = 1.0 - coverage * heightScale;
  weather.density = remapClamped(
    mix(localWeather, vec4(1.0), coverageFilterWidths),
    factor,
    factor + coverageFilterWidths
  );

  return weather;
}

vec4 getLayerDensity(const vec4 heightFraction) {
  // prettier-ignore
  return densityProfile.expTerms * exp(densityProfile.exponents * heightFraction) +
    densityProfile.linearTerms * heightFraction +
    densityProfile.constantTerms;
}

struct MediaSample {
  float density;
  vec4 weight;
  float scattering;
  float extinction;
};

MediaSample sampleMedia(
  const WeatherSample weather,
  const vec3 position,
  const vec2 uv,
  const float mipLevel,
  const float jitter,
  out ivec3 sampleCount
) {
  vec4 density = weather.density;

  // TODO: Define in physical length.
  vec3 surfaceNormal = normalize(position);
  float localWeatherSpeed = length(localWeatherOffset);
  vec3 evolution = -surfaceNormal * localWeatherSpeed * 2e4;

  vec3 turbulence = vec3(0.0);
  #ifdef TURBULENCE
  vec2 turbulenceUv = uv * localWeatherRepeat * turbulenceRepeat;
  turbulence =
    turbulenceDisplacement *
    (texture(turbulenceTexture, turbulenceUv).rgb * 2.0 - 1.0) *
    dot(density, remapClamped(weather.heightFraction, vec4(0.3), vec4(0.0)));
  #endif // TURBULENCE

  vec3 shapePosition = (position + evolution + turbulence) * shapeRepeat + shapeOffset;
  float shape = texture(shapeTexture, shapePosition).r;
  density = remapClamped(density, vec4(1.0 - shape) * shapeAmounts, vec4(1.0));

  #ifdef DEBUG_SHOW_SAMPLE_COUNT
  ++sampleCount.y;
  #endif // DEBUG_SHOW_SAMPLE_COUNT

  #ifdef SHAPE_DETAIL
  if (mipLevel * 0.5 + (jitter - 0.5) * 0.5 < 0.5) {
    vec3 detailPosition = (position + turbulence) * shapeDetailRepeat + shapeDetailOffset;
    float detail = texture(shapeDetailTexture, detailPosition).r;
    // Fluffy at the top and whippy at the bottom.
    vec4 modifier = mix(
      vec4(pow(detail, 6.0)),
      vec4(1.0 - detail),
      remapClamped(weather.heightFraction, vec4(0.2), vec4(0.4))
    );
    modifier = mix(vec4(0.0), modifier, shapeDetailAmounts);
    density = remapClamped(density * 2.0, vec4(modifier * 0.5), vec4(1.0));

    #ifdef DEBUG_SHOW_SAMPLE_COUNT
    ++sampleCount.z;
    #endif // DEBUG_SHOW_SAMPLE_COUNT
  }
  #endif // SHAPE_DETAIL

  // Apply the density profiles.
  density = saturate(density * densityScales * getLayerDensity(weather.heightFraction));

  MediaSample media;
  float densitySum = density.x + density.y + density.z + density.w;
  media.weight = density / densitySum;
  media.scattering = densitySum * scatteringCoefficient;
  media.extinction = densitySum * absorptionCoefficient + media.scattering;
  return media;
}

MediaSample sampleMedia(
  const WeatherSample weather,
  const vec3 position,
  const vec2 uv,
  const float mipLevel,
  const float jitter
) {
  ivec3 sampleCount;
  return sampleMedia(weather, position, uv, mipLevel, jitter, sampleCount);
}
`,pm=`precision highp float;
precision highp sampler3D;

#include "atmosphere/bruneton/definitions"

uniform AtmosphereParameters ATMOSPHERE;
uniform vec3 SUN_SPECTRAL_RADIANCE_TO_LUMINANCE;
uniform vec3 SKY_SPECTRAL_RADIANCE_TO_LUMINANCE;

uniform sampler2D transmittance_texture;
uniform sampler3D scattering_texture;
uniform sampler2D irradiance_texture;
uniform sampler3D single_mie_scattering_texture;
uniform sampler3D higher_order_scattering_texture;

#include "atmosphere/bruneton/common"
#include "atmosphere/bruneton/runtime"

#include "types"

uniform mat4 inverseProjectionMatrix;
uniform mat4 inverseViewMatrix;
uniform vec3 cameraPosition;
uniform mat4 worldToECEFMatrix;
uniform vec3 altitudeCorrection;

// Atmosphere
uniform float bottomRadius;
uniform vec3 sunDirection;

// Cloud layers
uniform float minHeight;
uniform float maxHeight;

layout(location = 0) in vec3 position;

out vec2 vUv;
out vec3 vCameraPosition;
out vec3 vCameraDirection; // Direction to the center of screen
out vec3 vRayDirection; // Direction to the texel
out vec3 vViewPosition;

out GroundIrradiance vGroundIrradiance;
out CloudsIrradiance vCloudsIrradiance;

void sampleSunSkyIrradiance(const vec3 positionECEF) {
  vGroundIrradiance.sun = GetSunAndSkyScalarIrradiance(
    positionECEF * METER_TO_LENGTH_UNIT,
    sunDirection,
    vGroundIrradiance.sky
  );

  vec3 surfaceNormal = normalize(positionECEF);
  vec2 radii = (bottomRadius + vec2(minHeight, maxHeight)) * METER_TO_LENGTH_UNIT;
  vCloudsIrradiance.minSun = GetSunAndSkyScalarIrradiance(
    surfaceNormal * radii.x,
    sunDirection,
    vCloudsIrradiance.minSky
  );
  vCloudsIrradiance.maxSun = GetSunAndSkyScalarIrradiance(
    surfaceNormal * radii.y,
    sunDirection,
    vCloudsIrradiance.maxSky
  );
}

void main() {
  vUv = position.xy * 0.5 + 0.5;

  vec3 viewPosition = (inverseProjectionMatrix * vec4(position, 1.0)).xyz;
  vec3 worldDirection = (inverseViewMatrix * vec4(viewPosition.xyz, 0.0)).xyz;
  vec3 cameraDirection = normalize((inverseViewMatrix * vec4(0.0, 0.0, -1.0, 0.0)).xyz);
  vCameraPosition = (worldToECEFMatrix * vec4(cameraPosition, 1.0)).xyz;
  vCameraDirection = (worldToECEFMatrix * vec4(cameraDirection, 0.0)).xyz;
  vRayDirection = (worldToECEFMatrix * vec4(worldDirection, 0.0)).xyz;
  vViewPosition = viewPosition;

  sampleSunSkyIrradiance(vCameraPosition + altitudeCorrection);

  gl_Position = vec4(position.xy, 1.0, 1.0);
}
`,mu=`uniform vec2 resolution;
uniform int frame;
uniform sampler3D stbnTexture;

// Atmosphere
uniform float bottomRadius;
uniform mat4 worldToECEFMatrix;
uniform mat4 ecefToWorldMatrix;
uniform vec3 altitudeCorrection;
uniform vec3 sunDirection;

// Participating medium
uniform float scatteringCoefficient;
uniform float absorptionCoefficient;

// Primary raymarch
uniform float minDensity;
uniform float minExtinction;
uniform float minTransmittance;

// Shape and weather
uniform sampler2D localWeatherTexture;
uniform vec2 localWeatherRepeat;
uniform vec2 localWeatherOffset;
uniform float coverage;
uniform sampler3D shapeTexture;
uniform vec3 shapeRepeat;
uniform vec3 shapeOffset;

#ifdef SHAPE_DETAIL
uniform sampler3D shapeDetailTexture;
uniform vec3 shapeDetailRepeat;
uniform vec3 shapeDetailOffset;
#endif // SHAPE_DETAIL

#ifdef TURBULENCE
uniform sampler2D turbulenceTexture;
uniform vec2 turbulenceRepeat;
uniform float turbulenceDisplacement;
#endif // TURBULENCE

// Haze
#ifdef HAZE
uniform float hazeDensityScale;
uniform float hazeExponent;
uniform float hazeScatteringCoefficient;
uniform float hazeAbsorptionCoefficient;
#endif // HAZE

// Cloud layers
uniform vec4 minLayerHeights;
uniform vec4 maxLayerHeights;
uniform vec3 minIntervalHeights;
uniform vec3 maxIntervalHeights;
uniform vec4 densityScales;
uniform vec4 shapeAmounts;
uniform vec4 shapeDetailAmounts;
uniform vec4 weatherExponents;
uniform vec4 shapeAlteringBiases;
uniform vec4 coverageFilterWidths;
uniform float minHeight;
uniform float maxHeight;
uniform float shadowTopHeight;
uniform float shadowBottomHeight;
uniform vec4 shadowLayerMask;
uniform CloudDensityProfile densityProfile;
`,Uo=`struct GroundIrradiance {
  vec3 sun;
  vec3 sky;
};

struct CloudsIrradiance {
  vec3 minSun;
  vec3 minSky;
  vec3 maxSun;
  vec3 maxSky;
};

struct CloudDensityProfile {
  vec4 expTerms;
  vec4 exponents;
  vec4 linearTerms;
  vec4 constantTerms;
};
`,gm=Object.defineProperty,Wt=(t,e,r,i)=>{for(var n=void 0,a=t.length-1,s;a>=0;a--)(s=t[a])&&(n=s(e,r,n)||n);return n&&gm(e,r,n),n},vm=new f.Vector3,Am=new Jt,Rt=class extends br{constructor({parameterUniforms:e,layerUniforms:r,atmosphereUniforms:i},n=Ur.DEFAULT){super({name:"CloudsMaterial",glslVersion:f.GLSL3,vertexShader:er(pm,{atmosphere:{bruneton:{common:Ro,definitions:_o,runtime:Do}},types:Uo}),fragmentShader:ei(er(mm,{core:{depth:Ca,math:xi,turbo:js,generators:El,raySphereIntersection:wi,cascadedShadowMaps:ya,interleavedGradientNoise:Da,vogelDisk:Ra},atmosphere:{bruneton:{common:Ro,definitions:_o,runtime:Do}},types:Uo,parameters:mu,clouds:fu})),uniforms:{...e,...r,...i,depthBuffer:new f.Uniform(null),viewMatrix:new f.Uniform(new f.Matrix4),inverseProjectionMatrix:new f.Uniform(new f.Matrix4),inverseViewMatrix:new f.Uniform(new f.Matrix4),reprojectionMatrix:new f.Uniform(new f.Matrix4),viewReprojectionMatrix:new f.Uniform(new f.Matrix4),resolution:new f.Uniform(new f.Vector2),cameraNear:new f.Uniform(0),cameraFar:new f.Uniform(0),cameraHeight:new f.Uniform(0),frame:new f.Uniform(0),temporalJitter:new f.Uniform(new f.Vector2),targetUvScale:new f.Uniform(new f.Vector2),mipLevelScale:new f.Uniform(1),stbnTexture:new f.Uniform(null),skyLightScale:new f.Uniform(1),groundBounceScale:new f.Uniform(1),powderScale:new f.Uniform(.8),powderExponent:new f.Uniform(150),maxIterationCount:new f.Uniform(de.clouds.maxIterationCount),minStepSize:new f.Uniform(de.clouds.minStepSize),maxStepSize:new f.Uniform(de.clouds.maxStepSize),maxRayDistance:new f.Uniform(de.clouds.maxRayDistance),perspectiveStepScale:new f.Uniform(de.clouds.perspectiveStepScale),minDensity:new f.Uniform(de.clouds.minDensity),minExtinction:new f.Uniform(de.clouds.minExtinction),minTransmittance:new f.Uniform(de.clouds.minTransmittance),maxIterationCountToSun:new f.Uniform(de.clouds.maxIterationCountToSun),maxIterationCountToGround:new f.Uniform(de.clouds.maxIterationCountToGround),minSecondaryStepSize:new f.Uniform(de.clouds.minSecondaryStepSize),secondaryStepScale:new f.Uniform(de.clouds.secondaryStepScale),shadowBuffer:new f.Uniform(null),shadowTexelSize:new f.Uniform(new f.Vector2),shadowIntervals:new f.Uniform(Array.from({length:4},()=>new f.Vector2)),shadowMatrices:new f.Uniform(Array.from({length:4},()=>new f.Matrix4)),shadowFar:new f.Uniform(0),maxShadowFilterRadius:new f.Uniform(6),shadowLayerMask:new f.Uniform(new f.Vector4().setScalar(1)),maxShadowLengthIterationCount:new f.Uniform(de.clouds.maxShadowLengthIterationCount),minShadowLengthStepSize:new f.Uniform(de.clouds.minShadowLengthStepSize),maxShadowLengthRayDistance:new f.Uniform(de.clouds.maxShadowLengthRayDistance),hazeDensityScale:new f.Uniform(3e-5),hazeExponent:new f.Uniform(.001),hazeScatteringCoefficient:new f.Uniform(.9),hazeAbsorptionCoefficient:new f.Uniform(.5)}},n),this.temporalUpscale=!0,this.depthPacking=0,this.localWeatherChannels="rgba",this.shapeDetail=de.shapeDetail,this.turbulence=de.turbulence,this.shadowLength=de.lightShafts,this.haze=de.haze,this.multiScatteringOctaves=de.clouds.multiScatteringOctaves,this.accurateSunSkyLight=de.clouds.accurateSunSkyLight,this.accuratePhaseFunction=de.clouds.accuratePhaseFunction,this.shadowCascadeCount=de.shadow.cascadeCount,this.shadowSampleCount=8,this.scatterAnisotropy1=.7,this.scatterAnisotropy2=-.2,this.scatterAnisotropyMix=.5}onBeforeRender(e,r,i,n,a,s){let c=this.defines.USE_LOGARITHMIC_DEPTH_BUFFER!=null,u=e.capabilities.logarithmicDepthBuffer;u!==c&&(u?this.defines.USE_LOGARITHMIC_DEPTH_BUFFER="1":delete this.defines.USE_LOGARITHMIC_DEPTH_BUFFER);let m=this.defines.POWDER!=null,d=this.uniforms.powderScale.value>0;d!==m&&(d?this.defines.POWDER="1":delete this.defines.POWDER,this.needsUpdate=!0);let p=this.defines.GROUND_BOUNCE!=null;(this.uniforms.groundBounceScale.value>0&&this.uniforms.maxIterationCountToGround.value>0)!==p&&(d?this.defines.GROUND_BOUNCE="1":delete this.defines.GROUND_BOUNCE,this.needsUpdate=!0)}copyCameraSettings(e){e.isPerspectiveCamera===!0?this.defines.PERSPECTIVE_CAMERA!=="1"&&(this.defines.PERSPECTIVE_CAMERA="1",this.needsUpdate=!0):this.defines.PERSPECTIVE_CAMERA!=null&&(delete this.defines.PERSPECTIVE_CAMERA,this.needsUpdate=!0);let r=this.uniforms;r.viewMatrix.value.copy(e.matrixWorldInverse),r.inverseViewMatrix.value.copy(e.matrixWorld);let i=this.previousProjectionMatrix??e.projectionMatrix,n=this.previousViewMatrix??e.matrixWorldInverse,a=r.inverseProjectionMatrix.value,s=r.inverseViewMatrix.value,c=r.reprojectionMatrix.value,u=r.viewReprojectionMatrix.value;if(this.temporalUpscale){let p=r.frame.value%16,R=r.resolution.value,L=du[p],Q=(L.x-.5)/R.x*4,w=(L.y-.5)/R.y*4;r.temporalJitter.value.set(Q,w),r.mipLevelScale.value=.25,a.copy(e.projectionMatrix),a.elements[8]+=Q*2,a.elements[9]+=w*2,a.invert(),c.copy(i),c.elements[8]+=Q*2,c.elements[9]+=w*2,c.multiply(n),u.copy(c).multiply(s)}else r.temporalJitter.value.setScalar(0),r.mipLevelScale.value=1,a.copy(e.projectionMatrixInverse),c.copy(i).multiply(n),u.copy(c).multiply(s);r.cameraNear.value=e.near,r.cameraFar.value=e.far;let m=e.getWorldPosition(r.cameraPosition.value),d=vm.copy(m).applyMatrix4(r.worldToECEFMatrix.value);try{r.cameraHeight.value=Am.setFromECEF(d).height}catch{}}copyReprojectionMatrix(e){this.previousProjectionMatrix??(this.previousProjectionMatrix=new f.Matrix4),this.previousViewMatrix??(this.previousViewMatrix=new f.Matrix4),this.previousProjectionMatrix.copy(e.projectionMatrix),this.previousViewMatrix.copy(e.matrixWorldInverse)}setSize(e,r,i,n){this.uniforms.resolution.value.set(e,r),i!=null&&n!=null?this.uniforms.targetUvScale.value.set(e/i,r/n):this.uniforms.targetUvScale.value.setScalar(1),this.previousProjectionMatrix=void 0,this.previousViewMatrix=void 0}setShadowSize(e,r){this.uniforms.shadowTexelSize.value.set(1/e,1/r)}get depthBuffer(){return this.uniforms.depthBuffer.value}set depthBuffer(e){this.uniforms.depthBuffer.value=e}};Wt([_r("DEPTH_PACKING")],Rt.prototype,"depthPacking");Wt([Xs("LOCAL_WEATHER_CHANNELS",{validate:t=>/^[rgba]{4}$/.test(t)})],Rt.prototype,"localWeatherChannels");Wt([_e("SHAPE_DETAIL")],Rt.prototype,"shapeDetail");Wt([_e("TURBULENCE")],Rt.prototype,"turbulence");Wt([_e("SHADOW_LENGTH")],Rt.prototype,"shadowLength");Wt([_e("HAZE")],Rt.prototype,"haze");Wt([_r("MULTI_SCATTERING_OCTAVES",{min:1,max:12})],Rt.prototype,"multiScatteringOctaves");Wt([_e("ACCURATE_SUN_SKY_LIGHT")],Rt.prototype,"accurateSunSkyLight");Wt([_e("ACCURATE_PHASE_FUNCTION")],Rt.prototype,"accuratePhaseFunction");Wt([_r("SHADOW_CASCADE_COUNT",{min:1,max:4})],Rt.prototype,"shadowCascadeCount");Wt([_r("SHADOW_SAMPLE_COUNT",{min:1,max:16})],Rt.prototype,"shadowSampleCount");Wt([wa("SCATTER_ANISOTROPY_1")],Rt.prototype,"scatterAnisotropy1");Wt([wa("SCATTER_ANISOTROPY_2")],Rt.prototype,"scatterAnisotropy2");Wt([wa("SCATTER_ANISOTROPY_MIX")],Rt.prototype,"scatterAnisotropyMix");var Tm=`// Taken from https://gist.github.com/TheRealMJP/c83b8c0f46b63f3a88a5986f4fa982b1
// TODO: Use 5-taps version: https://www.shadertoy.com/view/MtVGWz
// Or even 4 taps (requires preprocessing in the input buffer):
// https://www.shadertoy.com/view/4tyGDD

/**
 * MIT License
 *
 * Copyright (c) 2019 MJP
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */

vec4 textureCatmullRom(sampler2D tex, vec2 uv) {
  vec2 texSize = vec2(textureSize(tex, 0));

  // We're going to sample a a 4x4 grid of texels surrounding the target UV
  // coordinate. We'll do this by rounding down the sample location to get the
  // exact center of our "starting" texel. The starting texel will be at
  // location [1, 1] in the grid, where [0, 0] is the top left corner.
  vec2 samplePos = uv * texSize;
  vec2 texPos1 = floor(samplePos - 0.5) + 0.5;

  // Compute the fractional offset from our starting texel to our original
  // sample location, which we'll feed into the Catmull-Rom spline function to
  // get our filter weights.
  vec2 f = samplePos - texPos1;

  // Compute the Catmull-Rom weights using the fractional offset that we
  // calculated earlier. These equations are pre-expanded based on our knowledge
  // of where the texels will be located, which lets us avoid having to evaluate
  // a piece-wise function.
  vec2 w0 = f * (-0.5 + f * (1.0 - 0.5 * f));
  vec2 w1 = 1.0 + f * f * (-2.5 + 1.5 * f);
  vec2 w2 = f * (0.5 + f * (2.0 - 1.5 * f));
  vec2 w3 = f * f * (-0.5 + 0.5 * f);

  // Work out weighting factors and sampling offsets that will let us use
  // bilinear filtering to simultaneously evaluate the middle 2 samples from the
  // 4x4 grid.
  vec2 w12 = w1 + w2;
  vec2 offset12 = w2 / (w1 + w2);

  // Compute the final UV coordinates we'll use for sampling the texture
  vec2 texPos0 = texPos1 - 1.0;
  vec2 texPos3 = texPos1 + 2.0;
  vec2 texPos12 = texPos1 + offset12;

  texPos0 /= texSize;
  texPos3 /= texSize;
  texPos12 /= texSize;

  vec4 result = vec4(0.0);
  result += texture(tex, vec2(texPos0.x, texPos0.y)) * w0.x * w0.y;
  result += texture(tex, vec2(texPos12.x, texPos0.y)) * w12.x * w0.y;
  result += texture(tex, vec2(texPos3.x, texPos0.y)) * w3.x * w0.y;

  result += texture(tex, vec2(texPos0.x, texPos12.y)) * w0.x * w12.y;
  result += texture(tex, vec2(texPos12.x, texPos12.y)) * w12.x * w12.y;
  result += texture(tex, vec2(texPos3.x, texPos12.y)) * w3.x * w12.y;

  result += texture(tex, vec2(texPos0.x, texPos3.y)) * w0.x * w3.y;
  result += texture(tex, vec2(texPos12.x, texPos3.y)) * w12.x * w3.y;
  result += texture(tex, vec2(texPos3.x, texPos3.y)) * w3.x * w3.y;

  return result;
}

vec4 textureCatmullRom(sampler2DArray tex, vec3 uv) {
  vec2 texSize = vec2(textureSize(tex, 0));
  vec2 samplePos = uv.xy * texSize;
  vec2 texPos1 = floor(samplePos - 0.5) + 0.5;
  vec2 f = samplePos - texPos1;
  vec2 w0 = f * (-0.5 + f * (1.0 - 0.5 * f));
  vec2 w1 = 1.0 + f * f * (-2.5 + 1.5 * f);
  vec2 w2 = f * (0.5 + f * (2.0 - 1.5 * f));
  vec2 w3 = f * f * (-0.5 + 0.5 * f);
  vec2 w12 = w1 + w2;
  vec2 offset12 = w2 / (w1 + w2);
  vec2 texPos0 = texPos1 - 1.0;
  vec2 texPos3 = texPos1 + 2.0;
  vec2 texPos12 = texPos1 + offset12;
  texPos0 /= texSize;
  texPos3 /= texSize;
  texPos12 /= texSize;
  vec4 result = vec4(0.0);
  result += texture(tex, vec3(texPos0.x, texPos0.y, uv.z)) * w0.x * w0.y;
  result += texture(tex, vec3(texPos12.x, texPos0.y, uv.z)) * w12.x * w0.y;
  result += texture(tex, vec3(texPos3.x, texPos0.y, uv.z)) * w3.x * w0.y;
  result += texture(tex, vec3(texPos0.x, texPos12.y, uv.z)) * w0.x * w12.y;
  result += texture(tex, vec3(texPos12.x, texPos12.y, uv.z)) * w12.x * w12.y;
  result += texture(tex, vec3(texPos3.x, texPos12.y, uv.z)) * w3.x * w12.y;
  result += texture(tex, vec3(texPos0.x, texPos3.y, uv.z)) * w0.x * w3.y;
  result += texture(tex, vec3(texPos12.x, texPos3.y, uv.z)) * w12.x * w3.y;
  result += texture(tex, vec3(texPos3.x, texPos3.y, uv.z)) * w3.x * w3.y;
  return result;
}
`,Sm=`precision highp float;
precision highp sampler2DArray;

#include "core/turbo"
#include "catmullRomSampling"
#include "varianceClipping"

uniform sampler2D colorBuffer;
uniform sampler2D depthVelocityBuffer;
uniform sampler2D colorHistoryBuffer;

#ifdef SHADOW_LENGTH
uniform sampler2D shadowLengthBuffer;
uniform sampler2D shadowLengthHistoryBuffer;
#endif // SHADOW_LENGTH

uniform vec2 texelSize;
uniform int frame;
uniform float varianceGamma;
uniform float temporalAlpha;
uniform vec2 jitterOffset;

in vec2 vUv;

layout(location = 0) out vec4 outputColor;
#ifdef SHADOW_LENGTH
layout(location = 1) out float outputShadowLength;
#endif // SHADOW_LENGTH

const ivec2 neighborOffsets[9] = ivec2[9](
  ivec2(-1, -1),
  ivec2(-1, 0),
  ivec2(-1, 1),
  ivec2(0, -1),
  ivec2(0, 0),
  ivec2(0, 1),
  ivec2(1, -1),
  ivec2(1, 0),
  ivec2(1, 1)
);

const ivec4[4] bayerIndices = ivec4[4](
  ivec4(0, 12, 3, 15),
  ivec4(8, 4, 11, 7),
  ivec4(2, 14, 1, 13),
  ivec4(10, 6, 9, 5)
);

vec4 getClosestFragment(const ivec2 coord) {
  vec4 result = vec4(1e7, 0.0, 0.0, 0.0);
  vec4 neighbor;
  #pragma unroll_loop_start
  for (int i = 0; i < 9; ++i) {
    neighbor = texelFetchOffset(depthVelocityBuffer, coord, 0, neighborOffsets[i]);
    if (neighbor.r < result.r) {
      result = neighbor;
    }
  }
  #pragma unroll_loop_end
  return result;
}

void temporalUpscale(
  const ivec2 coord,
  const ivec2 lowResCoord,
  const bool currentFrame,
  out vec4 outputColor,
  out float outputShadowLength
) {
  vec4 currentColor = texelFetch(colorBuffer, lowResCoord, 0);
  #ifdef SHADOW_LENGTH
  vec4 currentShadowLength = vec4(texelFetch(shadowLengthBuffer, lowResCoord, 0).rgb, 1.0);
  #endif // SHADOW_LENGTH

  if (currentFrame) {
    // Use the texel just rendered without any accumulation.
    outputColor = currentColor;
    #ifdef SHADOW_LENGTH
    outputShadowLength = currentShadowLength.r;
    #endif // SHADOW_LENGTH
    return;
  }

  vec4 depthVelocity = getClosestFragment(lowResCoord);
  vec2 velocity = depthVelocity.gb;
  vec2 prevUv = vUv - velocity;
  if (prevUv.x < 0.0 || prevUv.x > 1.0 || prevUv.y < 0.0 || prevUv.y > 1.0) {
    outputColor = currentColor;
    #ifdef SHADOW_LENGTH
    outputShadowLength = currentShadowLength.r;
    #endif // SHADOW_LENGTH
    return; // Rejection
  }

  // Variance clipping with a large variance gamma seems to work fine for
  // upsampling. This increases ghosting, of course, but it's hard to notice on
  // clouds.
  // vec4 historyColor = textureCatmullRom(colorHistoryBuffer, prevUv);
  vec4 historyColor = texture(colorHistoryBuffer, prevUv);
  vec4 clippedColor = varianceClipping(colorBuffer, vUv, currentColor, historyColor, varianceGamma);
  outputColor = clippedColor;

  #ifdef SHADOW_LENGTH
  // Sampling the shadow length history using scene depth doesn't make much
  // sense, but it's too hard to derive it properly. At least this approach
  // resolves the edges of scene objects.
  // vec4 historyShadowLength = vec4(textureCatmullRom(shadowLengthHistoryBuffer, prevUv).rgb, 1.0);
  vec4 historyShadowLength = vec4(texture(shadowLengthHistoryBuffer, prevUv).rgb, 1.0);
  vec4 clippedShadowLength = varianceClipping(
    shadowLengthBuffer,
    vUv,
    currentShadowLength,
    historyShadowLength,
    varianceGamma
  );
  outputShadowLength = clippedShadowLength.r;
  #endif // SHADOW_LENGTH
}

void temporalAntialiasing(const ivec2 coord, out vec4 outputColor, out float outputShadowLength) {
  vec4 currentColor = texelFetch(colorBuffer, coord, 0);
  #ifdef SHADOW_LENGTH
  vec4 currentShadowLength = vec4(texelFetch(shadowLengthBuffer, coord, 0).rgb, 1.0);
  #endif // SHADOW_LENGTH

  vec4 depthVelocity = getClosestFragment(coord);
  vec2 velocity = depthVelocity.gb;

  vec2 prevUv = vUv - velocity;
  if (prevUv.x < 0.0 || prevUv.x > 1.0 || prevUv.y < 0.0 || prevUv.y > 1.0) {
    outputColor = currentColor;
    #ifdef SHADOW_LENGTH
    outputShadowLength = currentShadowLength.r;
    #endif // SHADOW_LENGTH
    return; // Rejection
  }

  vec4 historyColor = texture(colorHistoryBuffer, prevUv);
  vec4 clippedColor = varianceClipping(colorBuffer, coord, currentColor, historyColor);
  outputColor = mix(clippedColor, currentColor, temporalAlpha);

  #ifdef SHADOW_LENGTH
  vec4 historyShadowLength = vec4(texture(shadowLengthHistoryBuffer, prevUv).rgb, 1.0);
  vec4 clippedShadowLength = varianceClipping(
    shadowLengthBuffer,
    coord,
    currentShadowLength,
    historyShadowLength
  );
  outputShadowLength = mix(clippedShadowLength.r, currentShadowLength.r, temporalAlpha);
  #endif // SHADOW_LENGTH
}

void main() {
  ivec2 coord = ivec2(gl_FragCoord.xy);

  #if !defined(SHADOW_LENGTH)
  float outputShadowLength;
  #endif // !defined(SHADOW_LENGTH)

  #ifdef TEMPORAL_UPSCALE
  ivec2 lowResCoord = coord / 4;
  int bayerValue = bayerIndices[coord.x % 4][coord.y % 4];
  bool currentFrame = bayerValue == frame % 16;
  temporalUpscale(coord, lowResCoord, currentFrame, outputColor, outputShadowLength);
  #else // TEMPORAL_UPSCALE
  temporalAntialiasing(coord, outputColor, outputShadowLength);
  #endif // TEMPORAL_UPSCALE

  #if defined(SHADOW_LENGTH) && defined(DEBUG_SHOW_SHADOW_LENGTH)
  outputColor = vec4(turbo(outputShadowLength * 0.05), 1.0);
  #endif // defined(SHADOW_LENGTH) && defined(DEBUG_SHOW_SHADOW_LENGTH)

  #ifdef DEBUG_SHOW_VELOCITY
  outputColor.rgb = outputColor.rgb + vec3(abs(texture(depthVelocityBuffer, vUv).gb) * 10.0, 0.0);
  #endif // DEBUG_SHOW_VELOCITY
}
`,Em=`precision highp float;

layout(location = 0) in vec3 position;

out vec2 vUv;

void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 1.0, 1.0);
}
`,pu=`#ifdef VARIANCE_9_SAMPLES
#define VARIANCE_OFFSET_COUNT 8
const ivec2 varianceOffsets[8] = ivec2[8](
  ivec2(-1, -1),
  ivec2(-1, 1),
  ivec2(1, -1),
  ivec2(1, 1),
  ivec2(1, 0),
  ivec2(0, -1),
  ivec2(0, 1),
  ivec2(-1, 0)
);
#else // VARIANCE_9_SAMPLES
#define VARIANCE_OFFSET_COUNT 4
const ivec2 varianceOffsets[4] = ivec2[4](ivec2(1, 0), ivec2(0, -1), ivec2(0, 1), ivec2(-1, 0));
#endif // VARIANCE_9_SAMPLES

// Reference: https://github.com/playdeadgames/temporal
vec4 clipAABB(const vec4 current, const vec4 history, const vec4 minColor, const vec4 maxColor) {
  vec3 pClip = 0.5 * (maxColor.rgb + minColor.rgb);
  vec3 eClip = 0.5 * (maxColor.rgb - minColor.rgb) + 1e-7;
  vec4 vClip = history - vec4(pClip, current.a);
  vec3 vUnit = vClip.xyz / eClip;
  vec3 aUnit = abs(vUnit);
  float maUnit = max(aUnit.x, max(aUnit.y, aUnit.z));
  if (maUnit > 1.0) {
    return vec4(pClip, current.a) + vClip / maUnit;
  }
  return history;
}

#ifdef VARIANCE_SAMPLER_ARRAY
#define VARIANCE_SAMPLER sampler2DArray
#define VARIANCE_SAMPLER_COORD ivec3
#else // VARIANCE_SAMPLER_ARRAY
#define VARIANCE_SAMPLER sampler2D
#define VARIANCE_SAMPLER_COORD ivec2
#endif // VARIANCE_SAMPLER_ARRAY

// Variance clipping
// Reference: https://developer.download.nvidia.com/gameworks/events/GDC2016/msalvi_temporal_supersampling.pdf
vec4 varianceClipping(
  const VARIANCE_SAMPLER inputBuffer,
  const VARIANCE_SAMPLER_COORD coord,
  const vec4 current,
  const vec4 history,
  const float gamma
) {
  vec4 moment1 = current;
  vec4 moment2 = current * current;
  vec4 neighbor;
  #pragma unroll_loop_start
  for (int i = 0; i < 8; ++i) {
    #if UNROLLED_LOOP_INDEX < VARIANCE_OFFSET_COUNT
    neighbor = texelFetchOffset(inputBuffer, coord, 0, varianceOffsets[i]);
    moment1 += neighbor;
    moment2 += neighbor * neighbor;
    #endif // UNROLLED_LOOP_INDEX < VARIANCE_OFFSET_COUNT
  }
  #pragma unroll_loop_end

  const float N = float(VARIANCE_OFFSET_COUNT + 1);
  vec4 mean = moment1 / N;
  vec4 varianceGamma = sqrt(max(moment2 / N - mean * mean, 0.0)) * gamma;
  vec4 minColor = mean - varianceGamma;
  vec4 maxColor = mean + varianceGamma;
  return clipAABB(clamp(mean, minColor, maxColor), history, minColor, maxColor);
}

vec4 varianceClipping(
  const VARIANCE_SAMPLER inputBuffer,
  const VARIANCE_SAMPLER_COORD coord,
  const vec4 current,
  const vec4 history
) {
  return varianceClipping(inputBuffer, coord, current, history, 1.0);
}

vec4 varianceClipping(
  const sampler2D inputBuffer,
  const vec2 coord,
  const vec4 current,
  const vec4 history,
  const float gamma
) {
  vec4 moment1 = current;
  vec4 moment2 = current * current;
  vec4 neighbor;
  #pragma unroll_loop_start
  for (int i = 0; i < 8; ++i) {
    #if UNROLLED_LOOP_INDEX < VARIANCE_OFFSET_COUNT
    neighbor = textureOffset(inputBuffer, coord, varianceOffsets[i]);
    moment1 += neighbor;
    moment2 += neighbor * neighbor;
    #endif // UNROLLED_LOOP_INDEX < VARIANCE_OFFSET_COUNT
  }
  #pragma unroll_loop_end

  const float N = float(VARIANCE_OFFSET_COUNT + 1);
  vec4 mean = moment1 / N;
  vec4 varianceGamma = sqrt(max(moment2 / N - mean * mean, 0.0)) * gamma;
  vec4 minColor = mean - varianceGamma;
  vec4 maxColor = mean + varianceGamma;
  return clipAABB(clamp(mean, minColor, maxColor), history, minColor, maxColor);
}

vec4 varianceClipping(
  const sampler2D inputBuffer,
  const vec2 coord,
  const vec4 current,
  const vec4 history
) {
  return varianceClipping(inputBuffer, coord, current, history, 1.0);
}
`,xm=Object.defineProperty,gu=(t,e,r,i)=>{for(var n=void 0,a=t.length-1,s;a>=0;a--)(s=t[a])&&(n=s(e,r,n)||n);return n&&xm(e,r,n),n},Un=class extends f.RawShaderMaterial{constructor({colorBuffer:e=null,depthVelocityBuffer:r=null,shadowLengthBuffer:i=null,colorHistoryBuffer:n=null,shadowLengthHistoryBuffer:a=null}={}){super({name:"CloudsResolveMaterial",glslVersion:f.GLSL3,vertexShader:Em,fragmentShader:ei(er(Sm,{core:{turbo:js},catmullRomSampling:Tm,varianceClipping:pu})),uniforms:{colorBuffer:new f.Uniform(e),depthVelocityBuffer:new f.Uniform(r),shadowLengthBuffer:new f.Uniform(i),colorHistoryBuffer:new f.Uniform(n),shadowLengthHistoryBuffer:new f.Uniform(a),texelSize:new f.Uniform(new f.Vector2),frame:new f.Uniform(0),jitterOffset:new f.Uniform(new f.Vector2),varianceGamma:new f.Uniform(2),temporalAlpha:new f.Uniform(.1)}}),this.temporalUpscale=!0,this.shadowLength=!0}setSize(e,r){this.uniforms.texelSize.value.set(1/e,1/r)}onBeforeRender(e,r,i,n,a,s){let c=this.uniforms.frame.value%16,u=du[c],m=(u.x-.5)*4,d=(u.y-.5)*4;this.uniforms.jitterOffset.value.set(m,d)}};gu([_e("TEMPORAL_UPSCALE")],Un.prototype,"temporalUpscale");gu([_e("SHADOW_LENGTH")],Un.prototype,"shadowLength");var Wa=class extends Ft{constructor(e,r){super(e),this._mainCamera=new f.Camera;let{shadow:i}=r;this.shadow=i}get mainCamera(){return this._mainCamera}set mainCamera(e){this._mainCamera=e}};function Io(t,{depthVelocity:e,shadowLength:r}){let i=new f.WebGLRenderTarget(1,1,{depthBuffer:!1,type:f.HalfFloatType});i.texture.minFilter=f.LinearFilter,i.texture.magFilter=f.LinearFilter,i.texture.name=t;let n;e&&(n=i.texture.clone(),n.isRenderTargetTexture=!0,i.depthVelocity=n,i.textures.push(n));let a;return r&&(a=i.texture.clone(),a.isRenderTargetTexture=!0,a.format=f.RedFormat,i.shadowLength=a,i.textures.push(a)),Object.assign(i,{depthVelocity:n??null,shadowLength:a??null})}var Lo=class extends Wa{constructor({parameterUniforms:e,layerUniforms:r,atmosphereUniforms:i,...n},a){super("CloudsPass",n),this.atmosphere=a,this.width=0,this.height=0,this.currentMaterial=new Rt({parameterUniforms:e,layerUniforms:r,atmosphereUniforms:i},a),this.currentPass=new Zr(this.currentMaterial),this.resolveMaterial=new Un,this.resolvePass=new Zr(this.resolveMaterial),this.initRenderTargets({depthVelocity:!0,shadowLength:de.lightShafts})}copyCameraSettings(e){this.currentMaterial.copyCameraSettings(e)}initialize(e,r,i){this.currentPass.initialize(e,r,i),this.resolvePass.initialize(e,r,i)}initRenderTargets(e){this.currentRenderTarget?.dispose(),this.resolveRenderTarget?.dispose(),this.historyRenderTarget?.dispose();let r=Io("Clouds",e),i=Io("Clouds.A",{...e,depthVelocity:!1}),n=Io("Clouds.B",{...e,depthVelocity:!1});this.currentRenderTarget=r,this.resolveRenderTarget=i,this.historyRenderTarget=n;let a=this.resolveMaterial.uniforms;a.colorBuffer.value=r.texture,a.depthVelocityBuffer.value=r.depthVelocity,a.shadowLengthBuffer.value=r.shadowLength,a.colorHistoryBuffer.value=n.texture,a.shadowLengthHistoryBuffer.value=n.shadowLength}copyShadow(){let e=this.shadow,r=this.currentMaterial.uniforms;for(let i=0;i<e.cascadeCount;++i){let n=e.cascades[i];r.shadowIntervals.value[i].copy(n.interval),r.shadowMatrices.value[i].copy(n.matrix)}r.shadowFar.value=e.far}copyReprojection(){this.currentMaterial.copyReprojectionMatrix(this.mainCamera)}swapBuffers(){let e=this.historyRenderTarget,r=this.resolveRenderTarget;this.resolveRenderTarget=e,this.historyRenderTarget=r;let i=this.resolveMaterial.uniforms;i.colorHistoryBuffer.value=r.texture,i.shadowLengthHistoryBuffer.value=r.shadowLength}update(e,r,i){this.currentMaterial.uniforms.frame.value=r,this.resolveMaterial.uniforms.frame.value=r,this.copyCameraSettings(this.mainCamera),this.copyShadow(),this.currentPass.render(e,null,this.currentRenderTarget),this.resolvePass.render(e,null,this.resolveRenderTarget),this.copyReprojection(),this.swapBuffers()}setSize(e,r){if(this.width=e,this.height=r,this.temporalUpscale){let i=Math.ceil(e/4),n=Math.ceil(r/4);this.currentRenderTarget.setSize(i,n),this.currentMaterial.setSize(i*4,n*4,e,r)}else this.currentRenderTarget.setSize(e,r),this.currentMaterial.setSize(e,r);this.resolveRenderTarget.setSize(e,r),this.resolveMaterial.setSize(e,r),this.historyRenderTarget.setSize(e,r)}setShadowSize(e,r,i){this.currentMaterial.shadowCascadeCount=i,this.currentMaterial.setShadowSize(e,r)}setDepthTexture(e,r){this.currentMaterial.depthBuffer=e,this.currentMaterial.depthPacking=r??0}get outputBuffer(){return this.historyRenderTarget.texture}get shadowBuffer(){return this.currentMaterial.uniforms.shadowBuffer.value}set shadowBuffer(e){this.currentMaterial.uniforms.shadowBuffer.value=e}get shadowLengthBuffer(){return this.historyRenderTarget.shadowLength}get temporalUpscale(){return this.currentMaterial.temporalUpscale}set temporalUpscale(e){e!==this.temporalUpscale&&(this.currentMaterial.temporalUpscale=e,this.resolveMaterial.temporalUpscale=e,this.setSize(this.width,this.height))}get lightShafts(){return this.currentMaterial.shadowLength}set lightShafts(e){e!==this.lightShafts&&(this.currentMaterial.shadowLength=e,this.resolveMaterial.shadowLength=e,this.initRenderTargets({depthVelocity:!0,shadowLength:e}),this.setSize(this.width,this.height))}};function wm(t,e){let r=t.properties.get(e.texture).__webglTexture,i=t.getContext();Yr(i instanceof WebGL2RenderingContext),t.setRenderTarget(e);let n=[];if(r!=null)for(let a=0;a<e.depth;++a)i.framebufferTextureLayer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+a,r,0,a),n.push(i.COLOR_ATTACHMENT0+a);i.drawBuffers(n)}var Va=class extends Zr{render(e,r,i,n,a){let s=this.fullscreenMaterial.uniforms;r!==null&&s?.[this.input]!=null&&(s[this.input].value=r.texture),wm(e,i),e.render(this.scene,this.camera)}},ym=`precision highp float;
precision highp sampler3D;

#include <common>

#include "core/math"
#include "core/raySphereIntersection"
#include "types"
#include "parameters"
#include "structuredSampling"
#include "clouds"

uniform mat4 inverseShadowMatrices[CASCADE_COUNT];
uniform mat4 reprojectionMatrices[CASCADE_COUNT];

// Primary raymarch
uniform int maxIterationCount;
uniform float minStepSize;
uniform float maxStepSize;
uniform float opticalDepthTailScale;

in vec2 vUv;

layout(location = 0) out vec4 outputColor[CASCADE_COUNT];

// Redundant notation for prettier.
#if CASCADE_COUNT == 1
layout(location = 1) out vec3 outputDepthVelocity[CASCADE_COUNT];
#elif CASCADE_COUNT == 2
layout(location = 2) out vec3 outputDepthVelocity[CASCADE_COUNT];
#elif CASCADE_COUNT == 3
layout(location = 3) out vec3 outputDepthVelocity[CASCADE_COUNT];
#elif CASCADE_COUNT == 4
layout(location = 4) out vec3 outputDepthVelocity[CASCADE_COUNT];
#endif // CASCADE_COUNT

vec4 marchClouds(
  const vec3 rayOrigin,
  const vec3 rayDirection,
  const float maxRayDistance,
  const float jitter,
  const float mipLevel
) {
  // Setup structured volume sampling (SVS).
  // While SVS introduces spatial aliasing, it is indeed temporally stable,
  // which is important for lower-resolution shadow maps where a flickering
  // single pixel can be highly noticeable.
  vec3 normal = getStructureNormal(rayDirection, jitter);
  float rayDistance;
  float stepSize;
  intersectStructuredPlanes(
    normal,
    rayOrigin,
    rayDirection,
    clamp(maxRayDistance / float(maxIterationCount), minStepSize, maxStepSize),
    rayDistance,
    stepSize
  );

  #ifdef TEMPORAL_JITTER
  rayDistance -= stepSize * jitter;
  #endif // TEMPORAL_JITTER

  float extinctionSum = 0.0;
  float maxOpticalDepth = 0.0;
  float maxOpticalDepthTail = 0.0;
  float transmittanceIntegral = 1.0;
  float weightedDistanceSum = 0.0;
  float transmittanceSum = 0.0;

  int sampleCount = 0;
  for (int i = 0; i < maxIterationCount; ++i) {
    if (rayDistance > maxRayDistance) {
      break; // Termination
    }

    vec3 position = rayDistance * rayDirection + rayOrigin;
    float height = length(position) - bottomRadius;

    #if !defined(DEBUG_MARCH_INTERVALS)
    if (insideLayerIntervals(height)) {
      rayDistance += stepSize;
      continue;
    }
    #endif // !defined(DEBUG_MARCH_INTERVALS)

    // Sample rough weather.
    vec2 uv = getGlobeUv(position);
    WeatherSample weather = sampleWeather(uv, height, mipLevel);

    if (any(greaterThan(weather.density, vec4(minDensity)))) {
      // Sample detailed participating media.
      // Note this assumes an homogeneous medium.
      MediaSample media = sampleMedia(weather, position, uv, mipLevel, jitter);
      if (media.extinction > minExtinction) {
        extinctionSum += media.extinction;
        maxOpticalDepth += media.extinction * stepSize;
        transmittanceIntegral *= exp(-media.extinction * stepSize);
        weightedDistanceSum += rayDistance * transmittanceIntegral;
        transmittanceSum += transmittanceIntegral;
        ++sampleCount;
      }
    }

    if (transmittanceIntegral <= minTransmittance) {
      // A large amount of optical depth accumulates in the tail, beyond the
      // point of minimum transmittance. The expected optical depth seems to
      // decrease exponentially with the number of samples taken before reaching
      // the minimum transmittance.
      // See the discussion here: https://x.com/shotamatsuda/status/1886259549931520437
      maxOpticalDepthTail = min(
        opticalDepthTailScale * stepSize * exp(float(1 - sampleCount)),
        stepSize * 0.5 // Excessive optical depth only introduces aliasing.
      );
      break; // Early termination
    }
    rayDistance += stepSize;
  }

  if (sampleCount == 0) {
    return vec4(maxRayDistance, 0.0, 0.0, 0.0);
  }
  float frontDepth = min(weightedDistanceSum / transmittanceSum, maxRayDistance);
  float meanExtinction = extinctionSum / float(sampleCount);
  return vec4(frontDepth, meanExtinction, maxOpticalDepth, maxOpticalDepthTail);
}

void getRayNearFar(
  const vec3 sunPosition,
  const vec3 rayDirection,
  out float rayNear,
  out float rayFar
) {
  vec4 firstIntersections = raySphereFirstIntersection(
    sunPosition,
    rayDirection,
    vec3(0.0),
    bottomRadius + vec4(shadowTopHeight, shadowBottomHeight, 0.0, 0.0)
  );
  rayNear = max(0.0, firstIntersections.x);
  rayFar = firstIntersections.y;
  if (rayFar < 0.0) {
    rayFar = 1e6;
  }
}

void cascade(
  const int cascadeIndex,
  const float mipLevel,
  out vec4 outputColor,
  out vec3 outputDepthVelocity
) {
  vec2 clip = vUv * 2.0 - 1.0;
  vec4 point = inverseShadowMatrices[cascadeIndex] * vec4(clip.xy, -1.0, 1.0);
  point /= point.w;
  vec3 sunPosition = (worldToECEFMatrix * vec4(point.xyz, 1.0)).xyz + altitudeCorrection;

  vec3 rayDirection = normalize(-sunDirection);
  float rayNear;
  float rayFar;
  getRayNearFar(sunPosition, rayDirection, rayNear, rayFar);

  vec3 rayOrigin = rayNear * rayDirection + sunPosition;
  float stbn = getSTBN();
  vec4 color = marchClouds(rayOrigin, rayDirection, rayFar - rayNear, stbn, mipLevel);
  outputColor = color;

  // Velocity for temporal resolution.
  #ifdef TEMPORAL_PASS
  vec3 frontPosition = color.x * rayDirection + rayOrigin;
  vec3 frontPositionWorld = (ecefToWorldMatrix * vec4(frontPosition - altitudeCorrection, 1.0)).xyz;
  vec4 prevClip = reprojectionMatrices[cascadeIndex] * vec4(frontPositionWorld, 1.0);
  prevClip /= prevClip.w;
  vec2 prevUv = prevClip.xy * 0.5 + 0.5;
  vec2 velocity = (vUv - prevUv) * resolution;
  outputDepthVelocity = vec3(color.x, velocity);
  #else // TEMPORAL_PASS
  outputDepthVelocity = vec3(0.0);
  #endif // TEMPORAL_PASS
}

// TODO: Calculate from the main camera frustum perhaps?
const float mipLevels[4] = float[4](0.0, 0.5, 1.0, 2.0);

void main() {
  #pragma unroll_loop_start
  for (int i = 0; i < 4; ++i) {
    #if UNROLLED_LOOP_INDEX < CASCADE_COUNT
    cascade(UNROLLED_LOOP_INDEX, mipLevels[i], outputColor[i], outputDepthVelocity[i]);
    #endif // UNROLLED_LOOP_INDEX < CASCADE_COUNT
  }
  #pragma unroll_loop_end
}
`,Cm=`precision highp float;

layout(location = 0) in vec3 position;

out vec2 vUv;

void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 1.0, 1.0);
}
`,Dm=`// Implements Structured Volume Sampling in fragment shader:
// https://github.com/huwb/volsample
// Implementation reference:
// https://www.shadertoy.com/view/ttVfDc

void getIcosahedralVertices(const vec3 direction, out vec3 v1, out vec3 v2, out vec3 v3) {
  // Normalization scalers to fit dodecahedron to unit sphere.
  const float a = 0.85065080835204; // phi / sqrt(2 + phi)
  const float b = 0.5257311121191336; // 1 / sqrt(2 + phi)

  // Derive the vertices of icosahedron where triangle intersects the direction.
  // See: https://www.ppsloan.org/publications/AmbientDice.pdf
  const float kT = 0.6180339887498948; // 1 / phi
  const float kT2 = 0.38196601125010515; // 1 / phi^2
  vec3 absD = abs(direction);
  float selector1 = dot(absD, vec3(1.0, kT2, -kT));
  float selector2 = dot(absD, vec3(-kT, 1.0, kT2));
  float selector3 = dot(absD, vec3(kT2, -kT, 1.0));
  v1 = selector1 > 0.0 ? vec3(a, b, 0.0) : vec3(-b, 0.0, a);
  v2 = selector2 > 0.0 ? vec3(0.0, a, b) : vec3(a, -b, 0.0);
  v3 = selector3 > 0.0 ? vec3(b, 0.0, a) : vec3(0.0, a, -b);
  vec3 octantSign = sign(direction);
  v1 *= octantSign;
  v2 *= octantSign;
  v3 *= octantSign;
}

void swapIfBigger(inout vec4 a, inout vec4 b) {
  if (a.w > b.w) {
    vec4 t = a;
    a = b;
    b = t;
  }
}

void sortVertices(inout vec3 a, inout vec3 b, inout vec3 c) {
  const vec3 base = vec3(0.5, 0.5, 1.0);
  vec4 aw = vec4(a, dot(a, base));
  vec4 bw = vec4(b, dot(b, base));
  vec4 cw = vec4(c, dot(c, base));
  swapIfBigger(aw, bw);
  swapIfBigger(bw, cw);
  swapIfBigger(aw, bw);
  a = aw.xyz;
  b = bw.xyz;
  c = cw.xyz;
}

vec3 getPentagonalWeights(const vec3 direction, const vec3 v1, const vec3 v2, const vec3 v3) {
  float d1 = dot(v1, direction);
  float d2 = dot(v2, direction);
  float d3 = dot(v3, direction);
  vec3 w = exp(vec3(d1, d2, d3) * 40.0);
  return w / (w.x + w.y + w.z);
}

vec3 getStructureNormal(
  const vec3 direction,
  const float jitter,
  out vec3 a,
  out vec3 b,
  out vec3 c,
  out vec3 weights
) {
  getIcosahedralVertices(direction, a, b, c);
  sortVertices(a, b, c);
  weights = getPentagonalWeights(direction, a, b, c);
  return jitter < weights.x
    ? a
    : jitter < weights.x + weights.y
      ? b
      : c;
}

vec3 getStructureNormal(const vec3 direction, const float jitter) {
  vec3 a, b, c, weights;
  return getStructureNormal(direction, jitter, a, b, c, weights);
}

// Reference: https://github.com/huwb/volsample/blob/master/src/unity/Assets/Shaders/RayMarchCore.cginc
void intersectStructuredPlanes(
  const vec3 normal,
  const vec3 rayOrigin,
  const vec3 rayDirection,
  const float samplePeriod,
  out float stepOffset,
  out float stepSize
) {
  float NoD = dot(rayDirection, normal);
  stepSize = samplePeriod / abs(NoD);

  // Skips leftover bit to get from rayOrigin to first strata plane.
  stepOffset = -mod(dot(rayOrigin, normal), samplePeriod) / NoD;

  // mod() gives different results depending on if the arg is negative or
  // positive. This line makes it consistent, and ensures the first sample is in
  // front of the viewer.
  if (stepOffset < 0.0) {
    stepOffset += stepSize;
  }
}
`,Rm=Object.defineProperty,ki=(t,e,r,i)=>{for(var n=void 0,a=t.length-1,s;a>=0;a--)(s=t[a])&&(n=s(e,r,n)||n);return n&&Rm(e,r,n),n},Fr=class extends f.RawShaderMaterial{constructor({parameterUniforms:e,layerUniforms:r,atmosphereUniforms:i}){super({name:"ShadowMaterial",glslVersion:f.GLSL3,vertexShader:Cm,fragmentShader:ei(er(ym,{core:{math:xi,raySphereIntersection:wi},types:Uo,parameters:mu,structuredSampling:Dm,clouds:fu})),uniforms:{...e,...r,...i,inverseShadowMatrices:new f.Uniform(Array.from({length:4},()=>new f.Matrix4)),reprojectionMatrices:new f.Uniform(Array.from({length:4},()=>new f.Matrix4)),resolution:new f.Uniform(new f.Vector2),frame:new f.Uniform(0),stbnTexture:new f.Uniform(null),maxIterationCount:new f.Uniform(de.shadow.maxIterationCount),minStepSize:new f.Uniform(de.shadow.minStepSize),maxStepSize:new f.Uniform(de.shadow.maxStepSize),minDensity:new f.Uniform(de.shadow.minDensity),minExtinction:new f.Uniform(de.shadow.minExtinction),minTransmittance:new f.Uniform(de.shadow.minTransmittance),opticalDepthTailScale:new f.Uniform(2)},defines:{SHADOW:"1",TEMPORAL_PASS:"1",TEMPORAL_JITTER:"1"}}),this.localWeatherChannels="rgba",this.cascadeCount=de.shadow.cascadeCount,this.temporalPass=!0,this.temporalJitter=!0,this.shapeDetail=de.shapeDetail,this.turbulence=de.turbulence,this.cascadeCount=de.shadow.cascadeCount}setSize(e,r){this.uniforms.resolution.value.set(e,r)}};ki([Xs("LOCAL_WEATHER_CHANNELS",{validate:t=>/^[rgba]{4}$/.test(t)})],Fr.prototype,"localWeatherChannels");ki([_r("CASCADE_COUNT",{min:1,max:4})],Fr.prototype,"cascadeCount");ki([_e("TEMPORAL_PASS")],Fr.prototype,"temporalPass");ki([_e("TEMPORAL_JITTER")],Fr.prototype,"temporalJitter");ki([_e("SHAPE_DETAIL")],Fr.prototype,"shapeDetail");ki([_e("TURBULENCE")],Fr.prototype,"turbulence");var _m=`precision highp float;
precision highp sampler2DArray;

#define VARIANCE_9_SAMPLES 1
#define VARIANCE_SAMPLER_ARRAY 1

#include "varianceClipping"

uniform sampler2DArray inputBuffer;
uniform sampler2DArray historyBuffer;

uniform vec2 texelSize;
uniform float varianceGamma;
uniform float temporalAlpha;

in vec2 vUv;

layout(location = 0) out vec4 outputColor[CASCADE_COUNT];

const ivec2 neighborOffsets[9] = ivec2[9](
  ivec2(-1, -1),
  ivec2(-1, 0),
  ivec2(-1, 1),
  ivec2(0, -1),
  ivec2(0, 0),
  ivec2(0, 1),
  ivec2(1, -1),
  ivec2(1, 0),
  ivec2(1, 1)
);

vec4 getClosestFragment(const ivec3 coord) {
  vec4 result = vec4(1e7, 0.0, 0.0, 0.0);
  vec4 neighbor;
  #pragma unroll_loop_start
  for (int i = 0; i < 9; ++i) {
    neighbor = texelFetchOffset(
      inputBuffer,
      coord + ivec3(0, 0, CASCADE_COUNT),
      0,
      neighborOffsets[i]
    );
    if (neighbor.r < result.r) {
      result = neighbor;
    }
  }
  #pragma unroll_loop_end
  return result;
}

void cascade(const int cascadeIndex, out vec4 outputColor) {
  ivec3 coord = ivec3(gl_FragCoord.xy, cascadeIndex);
  vec4 current = texelFetch(inputBuffer, coord, 0);

  vec4 depthVelocity = getClosestFragment(coord);
  vec2 velocity = depthVelocity.gb * texelSize;
  vec2 prevUv = vUv - velocity;
  if (prevUv.x < 0.0 || prevUv.x > 1.0 || prevUv.y < 0.0 || prevUv.y > 1.0) {
    outputColor = current;
    return; // Rejection
  }

  vec4 history = texture(historyBuffer, vec3(prevUv, float(cascadeIndex)));
  vec4 clippedHistory = varianceClipping(inputBuffer, coord, current, history, varianceGamma);
  outputColor = mix(clippedHistory, current, temporalAlpha);
}

void main() {
  #pragma unroll_loop_start
  for (int i = 0; i < 4; ++i) {
    #if UNROLLED_LOOP_INDEX < CASCADE_COUNT
    cascade(UNROLLED_LOOP_INDEX, outputColor[i]);
    #endif // UNROLLED_LOOP_INDEX < CASCADE_COUNT
  }
  #pragma unroll_loop_end
}
`,Im=`precision highp float;

layout(location = 0) in vec3 position;

out vec2 vUv;

void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 1.0, 1.0);
}
`,Mm=Object.defineProperty,Pm=(t,e,r,i)=>{for(var n=void 0,a=t.length-1,s;a>=0;a--)(s=t[a])&&(n=s(e,r,n)||n);return n&&Mm(e,r,n),n},Ya=class extends f.RawShaderMaterial{constructor({inputBuffer:e=null,historyBuffer:r=null}={}){super({name:"ShadowResolveMaterial",glslVersion:f.GLSL3,vertexShader:Im,fragmentShader:ei(er(_m,{varianceClipping:pu})),uniforms:{inputBuffer:new f.Uniform(e),historyBuffer:new f.Uniform(r),texelSize:new f.Uniform(new f.Vector2),varianceGamma:new f.Uniform(1),temporalAlpha:new f.Uniform(.01)},defines:{}}),this.cascadeCount=de.shadow.cascadeCount}setSize(e,r){this.uniforms.texelSize.value.set(1/e,1/r)}};Pm([_r("CASCADE_COUNT",{min:1,max:4})],Ya.prototype,"cascadeCount");function Mo(t){let e=new f.WebGLArrayRenderTarget(1,1,1,{depthBuffer:!1});return e.texture.type=f.HalfFloatType,e.texture.minFilter=f.LinearFilter,e.texture.magFilter=f.LinearFilter,e.texture.name=t,e}var Bo=class extends Wa{constructor({parameterUniforms:e,layerUniforms:r,atmosphereUniforms:i,...n}){super("ShadowPass",n),this.width=0,this.height=0,this.currentMaterial=new Fr({parameterUniforms:e,layerUniforms:r,atmosphereUniforms:i}),this.currentPass=new Va(this.currentMaterial),this.resolveMaterial=new Ya,this.resolvePass=new Va(this.resolveMaterial),this.initRenderTargets()}initialize(e,r,i){this.currentPass.initialize(e,r,i),this.resolvePass.initialize(e,r,i)}initRenderTargets(){this.currentRenderTarget?.dispose(),this.resolveRenderTarget?.dispose(),this.historyRenderTarget?.dispose();let e=Mo("Shadow"),r=this.temporalPass?Mo("Shadow.A"):null,i=this.temporalPass?Mo("Shadow.B"):null;this.currentRenderTarget=e,this.resolveRenderTarget=r,this.historyRenderTarget=i;let n=this.resolveMaterial.uniforms;n.inputBuffer.value=e.texture,n.historyBuffer.value=i?.texture??null}copyShadow(){let e=this.shadow,r=this.currentMaterial.uniforms;for(let i=0;i<e.cascadeCount;++i){let n=e.cascades[i];r.inverseShadowMatrices.value[i].copy(n.inverseMatrix)}}copyReprojection(){let e=this.shadow,r=this.currentMaterial.uniforms;for(let i=0;i<e.cascadeCount;++i){let n=e.cascades[i];r.reprojectionMatrices.value[i].copy(n.matrix)}}swapBuffers(){Yr(this.historyRenderTarget!=null),Yr(this.resolveRenderTarget!=null);let e=this.historyRenderTarget,r=this.resolveRenderTarget;this.resolveRenderTarget=e,this.historyRenderTarget=r,this.resolveMaterial.uniforms.historyBuffer.value=r.texture}update(e,r,i){this.currentMaterial.uniforms.frame.value=r,this.copyShadow(),this.currentPass.render(e,null,this.currentRenderTarget),this.temporalPass&&(Yr(this.resolveRenderTarget!=null),this.resolvePass.render(e,null,this.resolveRenderTarget),this.copyReprojection(),this.swapBuffers())}setSize(e,r,i=this.shadow.cascadeCount){this.width=e,this.height=r,this.currentMaterial.cascadeCount=i,this.resolveMaterial.cascadeCount=i,this.currentMaterial.setSize(e,r),this.resolveMaterial.setSize(e,r),this.currentRenderTarget.setSize(e,r,this.temporalPass?i*2:i),this.resolveRenderTarget?.setSize(e,r,i),this.historyRenderTarget?.setSize(e,r,i)}get outputBuffer(){return this.temporalPass?(Yr(this.historyRenderTarget!=null),this.historyRenderTarget.texture):this.currentRenderTarget.texture}get temporalPass(){return this.currentMaterial.temporalPass}set temporalPass(e){e!==this.temporalPass&&(this.currentMaterial.temporalPass=e,this.initRenderTargets(),this.setSize(this.width,this.height))}};function bm(t){return{scatteringCoefficient:new f.Uniform(1),absorptionCoefficient:new f.Uniform(0),coverage:new f.Uniform(.3),localWeatherTexture:new f.Uniform(t.localWeatherTexture),localWeatherRepeat:new f.Uniform(t.localWeatherRepeat),localWeatherOffset:new f.Uniform(t.localWeatherOffset),shapeTexture:new f.Uniform(t.shapeTexture),shapeRepeat:new f.Uniform(t.shapeRepeat),shapeOffset:new f.Uniform(t.shapeOffset),shapeDetailTexture:new f.Uniform(t.shapeDetailTexture),shapeDetailRepeat:new f.Uniform(t.shapeDetailRepeat),shapeDetailOffset:new f.Uniform(t.shapeDetailOffset),turbulenceTexture:new f.Uniform(t.turbulenceTexture),turbulenceRepeat:new f.Uniform(t.turbulenceRepeat),turbulenceDisplacement:new f.Uniform(350)}}function Nm(){return{minLayerHeights:new f.Uniform(new f.Vector4),maxLayerHeights:new f.Uniform(new f.Vector4),minIntervalHeights:new f.Uniform(new f.Vector3),maxIntervalHeights:new f.Uniform(new f.Vector3),densityScales:new f.Uniform(new f.Vector4),shapeAmounts:new f.Uniform(new f.Vector4),shapeDetailAmounts:new f.Uniform(new f.Vector4),weatherExponents:new f.Uniform(new f.Vector4),shapeAlteringBiases:new f.Uniform(new f.Vector4),coverageFilterWidths:new f.Uniform(new f.Vector4),minHeight:new f.Uniform(0),maxHeight:new f.Uniform(0),shadowTopHeight:new f.Uniform(0),shadowBottomHeight:new f.Uniform(0),shadowLayerMask:new f.Uniform(new f.Vector4),densityProfile:new f.Uniform({expTerms:new f.Vector4,exponents:new f.Vector4,linearTerms:new f.Vector4,constantTerms:new f.Vector4})}}var Po=[0,0,0,0];function Om(t,e){e.packValues("altitude",t.minLayerHeights.value),e.packSums("altitude","height",t.maxLayerHeights.value),e.packIntervalHeights(t.minIntervalHeights.value,t.maxIntervalHeights.value),e.packValues("densityScale",t.densityScales.value),e.packValues("shapeAmount",t.shapeAmounts.value),e.packValues("shapeDetailAmount",t.shapeDetailAmounts.value),e.packValues("weatherExponent",t.weatherExponents.value),e.packValues("shapeAlteringBias",t.shapeAlteringBiases.value),e.packValues("coverageFilterWidth",t.coverageFilterWidths.value);let r=t.densityProfile.value;e.packDensityProfiles("expTerm",r.expTerms),e.packDensityProfiles("exponent",r.exponents),e.packDensityProfiles("linearTerm",r.linearTerms),e.packDensityProfiles("constantTerm",r.constantTerms);let i=1/0,n=0,a=1/0,s=0;Po.fill(0);for(let c=0;c<e.length;++c){let{altitude:u,height:m,shadow:d}=e[c],p=u+m;m>0&&(u<i&&(i=u),d&&u<a&&(a=u),p>n&&(n=p),d&&p>s&&(s=p)),Po[c]=d?1:0}i!==1/0?(t.minHeight.value=i,t.maxHeight.value=n):(Yr(n===0),t.minHeight.value=0),a!==1/0?(t.shadowBottomHeight.value=a,t.shadowTopHeight.value=s):(Yr(s===0),t.shadowBottomHeight.value=0),t.shadowLayerMask.value.fromArray(Po)}function Um(t,e){return{bottomRadius:new f.Uniform(t.bottomRadius),topRadius:new f.Uniform(t.topRadius),worldToECEFMatrix:new f.Uniform(e.worldToECEFMatrix),ecefToWorldMatrix:new f.Uniform(e.ecefToWorldMatrix),altitudeCorrection:new f.Uniform(e.altitudeCorrection),sunDirection:new f.Uniform(e.sunDirection)}}var Lm=`uniform sampler2D cloudsBuffer;

void mainImage(const vec4 inputColor, const vec2 uv, out vec4 outputColor) {
  #ifdef SKIP_RENDERING
  outputColor = inputColor;
  #else // SKIP_RENDERING
  vec4 clouds = texture(cloudsBuffer, uv);
  outputColor.rgb = inputColor.rgb * (1.0 - clouds.a) + clouds.rgb;
  outputColor.a = inputColor.a * (1.0 - clouds.a) + clouds.a;
  #endif // SKIP_RENDERING
}
`,Bm=Object.defineProperty,Fm=(t,e,r,i)=>{for(var n=void 0,a=t.length-1,s;a>=0;a--)(s=t[a])&&(n=s(e,r,n)||n);return n&&Bm(e,r,n),n},Nn=new f.Vector3,Hm=new f.Vector2,Gm=new f.Matrix3,zm=["maxIterationCount","minStepSize","maxStepSize","maxRayDistance","perspectiveStepScale","minDensity","minExtinction","minTransmittance","maxIterationCountToSun","maxIterationCountToGround","minSecondaryStepSize","secondaryStepScale","maxShadowFilterRadius","maxShadowLengthIterationCount","minShadowLengthStepSize","maxShadowLengthRayDistance","hazeDensityScale","hazeExponent","hazeScatteringCoefficient","hazeAbsorptionCoefficient"],km=["multiScatteringOctaves","accurateSunSkyLight","accuratePhaseFunction"],Wm=["maxIterationCount","minStepSize","maxStepSize","minDensity","minExtinction","minTransmittance","opticalDepthTailScale"],Vm=["temporalJitter"],Ym=["temporalPass"],Qm=["cascadeCount","mapSize","maxFar","farScale","splitMode","splitLambda"],Lr={type:"change"},vu={resolutionScale:de.resolutionScale,width:Xr.AUTO_SIZE,height:Xr.AUTO_SIZE},zi=class extends wr{constructor(e=new f.Camera,r,i=Ur.DEFAULT){super("CloudsEffect",Lm,{attributes:Nt.DEPTH,uniforms:new Map([["cloudsBuffer",new f.Uniform(null)]])}),this.camera=e,this.atmosphere=i,this.cloudLayers=hu.DEFAULT.clone(),this.correctAltitude=!0,this.localWeatherRepeat=new f.Vector2().setScalar(100),this.localWeatherOffset=new f.Vector2,this.shapeRepeat=new f.Vector3().setScalar(3e-4),this.shapeOffset=new f.Vector3,this.shapeDetailRepeat=new f.Vector3().setScalar(.006),this.shapeDetailOffset=new f.Vector3,this.turbulenceRepeat=new f.Vector2().setScalar(20),this.worldToECEFMatrix=new f.Matrix4,this.ecefToWorldMatrix=new f.Matrix4,this.altitudeCorrection=new f.Vector3,this.sunDirection=new f.Vector3,this.localWeatherVelocity=new f.Vector2,this.shapeVelocity=new f.Vector3,this.shapeDetailVelocity=new f.Vector3,this._atmosphereOverlay=null,this._atmosphereShadow=null,this._atmosphereShadowLength=null,this.events=new f.EventDispatcher,this.frame=0,this.shadowCascadeCount=0,this.shadowMapSize=new f.Vector2,this.onResolutionChange=()=>{this.setSize(this.resolution.baseWidth,this.resolution.baseHeight)},this.skipRendering=!0;let{resolutionScale:n,width:a,height:s,resolutionX:c=a,resolutionY:u=s}={...vu,...r};this.shadowMaps=new Oo({cascadeCount:de.shadow.cascadeCount,mapSize:de.shadow.mapSize,splitLambda:.6}),this.parameterUniforms=bm({localWeatherTexture:this.proceduralLocalWeather?.texture??null,localWeatherRepeat:this.localWeatherRepeat,localWeatherOffset:this.localWeatherOffset,shapeTexture:this.proceduralShape?.texture??null,shapeRepeat:this.shapeRepeat,shapeOffset:this.shapeOffset,shapeDetailTexture:this.proceduralShapeDetail?.texture??null,shapeDetailRepeat:this.shapeDetailRepeat,shapeDetailOffset:this.shapeDetailOffset,turbulenceTexture:this.proceduralTurbulence?.texture??null,turbulenceRepeat:this.turbulenceRepeat}),this.layerUniforms=Nm(),this.atmosphereUniforms=Um(i,{worldToECEFMatrix:this.worldToECEFMatrix,ecefToWorldMatrix:this.ecefToWorldMatrix,altitudeCorrection:this.altitudeCorrection,sunDirection:this.sunDirection});let m={shadow:this.shadowMaps,parameterUniforms:this.parameterUniforms,layerUniforms:this.layerUniforms,atmosphereUniforms:this.atmosphereUniforms};this.shadowPass=new Bo(m),this.shadowPass.mainCamera=e,this.cloudsPass=new Lo(m,i),this.cloudsPass.mainCamera=e,this.clouds=Zs(Ks({},this.cloudsPass.currentMaterial,zm),this.cloudsPass.currentMaterial,km),this.shadow=Zs(Ks({},this.shadowPass.currentMaterial,Wm),this.shadowPass.currentMaterial,Vm,this.shadowPass,Ym,this.shadowMaps,Qm),this.resolution=new Xr(this,c,u,n),this.resolution.addEventListener("change",this.onResolutionChange)}get mainCamera(){return this.camera}set mainCamera(e){this.camera=e,this.shadowPass.mainCamera=e,this.cloudsPass.mainCamera=e}initialize(e,r,i){this.shadowPass.initialize(e,r,i),this.cloudsPass.initialize(e,r,i)}updateSharedUniforms(e){Om(this.layerUniforms,this.cloudLayers);let{parameterUniforms:r}=this;r.localWeatherOffset.value.add(Hm.copy(this.localWeatherVelocity).multiplyScalar(e)),r.shapeOffset.value.add(Nn.copy(this.shapeVelocity).multiplyScalar(e)),r.shapeDetailOffset.value.add(Nn.copy(this.shapeDetailVelocity).multiplyScalar(e));let i=this.worldToECEFMatrix;this.ecefToWorldMatrix.copy(i).invert();let n=this.camera.getWorldPosition(Nn).applyMatrix4(this.worldToECEFMatrix),a=this.altitudeCorrection;this.correctAltitude?ti(n,this.atmosphere.bottomRadius,this.ellipsoid,a):a.setScalar(0);let s=this.ellipsoid.getSurfaceNormal(n,Nn),c=this.sunDirection.dot(s),u=Qs(1e6,1e3,c),m=Gm.setFromMatrix4(i).transpose();this.shadowMaps.update(this.camera,Nn.copy(this.sunDirection).applyMatrix3(m),u)}updateWeatherTextureChannels(){let e=this.cloudLayers.localWeatherChannels;this.cloudsPass.currentMaterial.localWeatherChannels=e,this.shadowPass.currentMaterial.localWeatherChannels=e}updateAtmosphereComposition(){let{shadowMaps:e,shadowPass:r,cloudsPass:i}=this,n=r.currentMaterial.uniforms,a=i.currentMaterial.uniforms,s=this._atmosphereOverlay,c=Object.assign(this._atmosphereOverlay??{},{map:i.outputBuffer});s!==c&&(this._atmosphereOverlay=c,Lr.target=this,Lr.property="atmosphereOverlay",this.events.dispatchEvent(Lr));let u=this._atmosphereShadow,m=Object.assign(this._atmosphereShadow??{},{map:r.outputBuffer,mapSize:e.mapSize,cascadeCount:e.cascadeCount,intervals:a.shadowIntervals.value,matrices:a.shadowMatrices.value,inverseMatrices:n.inverseShadowMatrices.value,far:e.far,topHeight:a.shadowTopHeight.value});u!==m&&(this._atmosphereShadow=m,Lr.target=this,Lr.property="atmosphereShadow",this.events.dispatchEvent(Lr));let d=this._atmosphereShadowLength,p=i.shadowLengthBuffer!=null?Object.assign(this._atmosphereShadowLength??{},{map:i.shadowLengthBuffer}):null;d!==p&&(this._atmosphereShadowLength=p,Lr.target=this,Lr.property="atmosphereShadowLength",this.events.dispatchEvent(Lr))}update(e,r,i=0){let{shadowMaps:n,shadowPass:a,cloudsPass:s}=this;if(n.cascadeCount!==this.shadowCascadeCount||!n.mapSize.equals(this.shadowMapSize)){let{width:c,height:u}=n.mapSize,m=n.cascadeCount;this.shadowMapSize.set(c,u),this.shadowCascadeCount=m,a.setSize(c,u,m),s.setShadowSize(c,u,m)}this.proceduralLocalWeather?.render(e,i),this.proceduralShape?.render(e,i),this.proceduralShapeDetail?.render(e,i),this.proceduralTurbulence?.render(e,i),++this.frame,this.updateSharedUniforms(i),this.updateWeatherTextureChannels(),a.update(e,this.frame,i),s.shadowBuffer=a.outputBuffer,s.update(e,this.frame,i),this.updateAtmosphereComposition(),this.uniforms.get("cloudsBuffer").value=this.cloudsPass.outputBuffer}setSize(e,r){let{resolution:i}=this;i.setBaseSize(e,r);let{width:n,height:a}=i;this.cloudsPass.setSize(n,a)}setDepthTexture(e,r){this.shadowPass.setDepthTexture(e,r),this.cloudsPass.setDepthTexture(e,r)}set qualityPreset(e){let{clouds:r,shadow:i,...n}=fm[e];Object.assign(this,n),Object.assign(this.clouds,r),Object.assign(this.shadow,i)}get localWeatherTexture(){return this.proceduralLocalWeather??this.parameterUniforms.localWeatherTexture.value}set localWeatherTexture(e){e instanceof f.Texture||e==null?(this.proceduralLocalWeather=void 0,this.parameterUniforms.localWeatherTexture.value=e):(this.proceduralLocalWeather=e,this.parameterUniforms.localWeatherTexture.value=e.texture)}get shapeTexture(){return this.proceduralShape??this.parameterUniforms.shapeTexture.value}set shapeTexture(e){e instanceof f.Data3DTexture||e==null?(this.proceduralShape=void 0,this.parameterUniforms.shapeTexture.value=e):(this.proceduralShape=e,this.parameterUniforms.shapeTexture.value=e.texture)}get shapeDetailTexture(){return this.proceduralShapeDetail??this.parameterUniforms.shapeDetailTexture.value}set shapeDetailTexture(e){e instanceof f.Data3DTexture||e==null?(this.proceduralShapeDetail=void 0,this.parameterUniforms.shapeDetailTexture.value=e):(this.proceduralShapeDetail=e,this.parameterUniforms.shapeDetailTexture.value=e.texture)}get turbulenceTexture(){return this.proceduralTurbulence??this.parameterUniforms.turbulenceTexture.value}set turbulenceTexture(e){e instanceof f.Texture||e==null?(this.proceduralTurbulence=void 0,this.parameterUniforms.turbulenceTexture.value=e):(this.proceduralTurbulence=e,this.parameterUniforms.turbulenceTexture.value=e.texture)}get stbnTexture(){return this.cloudsPass.currentMaterial.uniforms.stbnTexture.value}set stbnTexture(e){this.cloudsPass.currentMaterial.uniforms.stbnTexture.value=e,this.shadowPass.currentMaterial.uniforms.stbnTexture.value=e}get resolutionScale(){return this.resolution.scale}set resolutionScale(e){this.resolution.scale=e}get temporalUpscale(){return this.cloudsPass.temporalUpscale}set temporalUpscale(e){this.cloudsPass.temporalUpscale=e}get lightShafts(){return this.cloudsPass.lightShafts}set lightShafts(e){this.cloudsPass.lightShafts=e}get shapeDetail(){return this.cloudsPass.currentMaterial.shapeDetail}set shapeDetail(e){this.cloudsPass.currentMaterial.shapeDetail=e,this.shadowPass.currentMaterial.shapeDetail=e}get turbulence(){return this.cloudsPass.currentMaterial.turbulence}set turbulence(e){this.cloudsPass.currentMaterial.turbulence=e,this.shadowPass.currentMaterial.turbulence=e}get haze(){return this.cloudsPass.currentMaterial.haze}set haze(e){this.cloudsPass.currentMaterial.haze=e}get scatteringCoefficient(){return this.parameterUniforms.scatteringCoefficient.value}set scatteringCoefficient(e){this.parameterUniforms.scatteringCoefficient.value=e}get absorptionCoefficient(){return this.parameterUniforms.absorptionCoefficient.value}set absorptionCoefficient(e){this.parameterUniforms.absorptionCoefficient.value=e}get coverage(){return this.parameterUniforms.coverage.value}set coverage(e){this.parameterUniforms.coverage.value=e}get turbulenceDisplacement(){return this.parameterUniforms.turbulenceDisplacement.value}set turbulenceDisplacement(e){this.parameterUniforms.turbulenceDisplacement.value=e}get scatterAnisotropy1(){return this.cloudsPass.currentMaterial.scatterAnisotropy1}set scatterAnisotropy1(e){this.cloudsPass.currentMaterial.scatterAnisotropy1=e}get scatterAnisotropy2(){return this.cloudsPass.currentMaterial.scatterAnisotropy2}set scatterAnisotropy2(e){this.cloudsPass.currentMaterial.scatterAnisotropy2=e}get scatterAnisotropyMix(){return this.cloudsPass.currentMaterial.scatterAnisotropyMix}set scatterAnisotropyMix(e){this.cloudsPass.currentMaterial.scatterAnisotropyMix=e}get skyLightScale(){return this.cloudsPass.currentMaterial.uniforms.skyLightScale.value}set skyLightScale(e){this.cloudsPass.currentMaterial.uniforms.skyLightScale.value=e}get groundBounceScale(){return this.cloudsPass.currentMaterial.uniforms.groundBounceScale.value}set groundBounceScale(e){this.cloudsPass.currentMaterial.uniforms.groundBounceScale.value=e}get powderScale(){return this.cloudsPass.currentMaterial.uniforms.powderScale.value}set powderScale(e){this.cloudsPass.currentMaterial.uniforms.powderScale.value=e}get powderExponent(){return this.cloudsPass.currentMaterial.uniforms.powderExponent.value}set powderExponent(e){this.cloudsPass.currentMaterial.uniforms.powderExponent.value=e}get atmosphereOverlay(){return this._atmosphereOverlay}get atmosphereShadow(){return this._atmosphereShadow}get atmosphereShadowLength(){return this._atmosphereShadowLength}get irradianceTexture(){return this.cloudsPass.currentMaterial.irradianceTexture}set irradianceTexture(e){this.cloudsPass.currentMaterial.irradianceTexture=e}get scatteringTexture(){return this.cloudsPass.currentMaterial.scatteringTexture}set scatteringTexture(e){this.cloudsPass.currentMaterial.scatteringTexture=e}get transmittanceTexture(){return this.cloudsPass.currentMaterial.transmittanceTexture}set transmittanceTexture(e){this.cloudsPass.currentMaterial.transmittanceTexture=e}get singleMieScatteringTexture(){return this.cloudsPass.currentMaterial.singleMieScatteringTexture}set singleMieScatteringTexture(e){this.cloudsPass.currentMaterial.singleMieScatteringTexture=e}get higherOrderScatteringTexture(){return this.cloudsPass.currentMaterial.higherOrderScatteringTexture}set higherOrderScatteringTexture(e){this.cloudsPass.currentMaterial.higherOrderScatteringTexture=e}get ellipsoid(){return this.cloudsPass.currentMaterial.ellipsoid}set ellipsoid(e){this.cloudsPass.currentMaterial.ellipsoid=e}get sunAngularRadius(){return this.cloudsPass.currentMaterial.sunAngularRadius}set sunAngularRadius(e){this.cloudsPass.currentMaterial.sunAngularRadius=e}};Fm([_e("SKIP_RENDERING")],zi.prototype,"skipRendering");var Fo=128,Ho=32,Qa="45a1c6c1bb9fd38b3680fd120795ff4c32df68ff",Xm=`https://media.githubusercontent.com/media/takram-design-engineering/three-geospatial/${Qa}/packages/clouds/assets/local_weather.png`,Zm=`https://media.githubusercontent.com/media/takram-design-engineering/three-geospatial/${Qa}/packages/clouds/assets/shape.bin`,Km=`https://media.githubusercontent.com/media/takram-design-engineering/three-geospatial/${Qa}/packages/clouds/assets/shape_detail.bin`,jm=`https://media.githubusercontent.com/media/takram-design-engineering/three-geospatial/${Qa}/packages/clouds/assets/turbulence.png`;var Vt=z(H(),1);var Au=[1e3,975,950,925,900,850,800,700,600,500,400,300,250,200],Tu={CLR:0,SKC:0,NCD:0,NSC:0,FEW:.19,SCT:.44,BKN:.75,OVC:1,VV:1},Xa=(t,e,r)=>Math.max(e,Math.min(r,t)),Wi=(t,e,r)=>{let i=Xa((r-t)/(e-t),0,1);return i*i*(3-2*i)},hr=(t,e)=>{let r=Math.sin(t*127.1+e*311.7)*43758.5453;return r-Math.floor(r)};function Go(t,e){let r=Math.floor(t),i=Math.floor(e),n=t-r,a=e-i,s=n*n*(3-2*n),c=a*a*(3-2*a),u=hr(r,i),m=hr(r+1,i),d=hr(r,i+1),p=hr(r+1,i+1);return u+(m-u)*s+(d-u)*c+(u-m-d+p)*s*c}var Ln=(t,e)=>Go(t,e)*.55+Go(t*2.1+5,e*2.1+3)*.3+Go(t*4.3+1,e*4.3+7)*.15;function Su(t,e,r){let i={sat:"not read yet",model:"not read yet",sounding:"not read yet",placement:"estimated",layers:[],satTime:null},n=null,a=null,s=null,c=null;async function u(){if(n)return n;if(!r)throw new Error("no colour table in the map folder");let P=await(await fetch(r)).text(),E=new Map;for(let b of P.matchAll(/rgb="(\d+),(\d+),(\d+)"[^>]*?value="[(\[]([-\d.]+|-INF),([-\d.+]+|\+INF)[\])]"/g)){let Y=b[4]==="-INF"?-110:+b[4],ee=/INF/.test(b[5])?60:+b[5];E.set(+b[1]<<16|+b[2]<<8|+b[3],(Y+ee)/2)}if(E.size<50)throw new Error("colour table unreadable");return n=E}async function m(){let P=await u(),E=96,b=.8,Y=.65,ee=`https://gibs.earthdata.nasa.gov/wms/epsg4326/best/wms.cgi?SERVICE=WMS&REQUEST=GetMap&VERSION=1.1.1&LAYERS=GOES-East_ABI_Band13_Clean_Infrared&SRS=EPSG:4326&BBOX=${e-b},${t-Y},${e+b},${t+Y}&WIDTH=${E}&HEIGHT=${E}&FORMAT=image/png`,ae=await new Promise((be,lt)=>{let se=new Image;se.crossOrigin="anonymous",se.onload=()=>be(se),se.onerror=()=>lt(new Error("GIBS image not reachable")),se.src=window.__wxReplay&&window.__wxReplay.gibs||ee}),fe=document.createElement("canvas");fe.width=fe.height=E;let ne=fe.getContext("2d",{willReadFrequently:!0});ne.drawImage(ae,0,0);let ve=ne.getImageData(0,0,E,E).data,Ye=new Float32Array(E*E),ye=0;for(let be=0;be<E*E;be++){let lt=ve[be*4]<<16|ve[be*4+1]<<8|ve[be*4+2],se=P.get(lt);if(se===void 0&&ve[be*4]===ve[be*4+1]&&ve[be*4+1]===ve[be*4+2]){let ke=1e9;for(let[Qe,me]of P){let ge=Qe>>16&255,dt=Qe>>8&255,Ke=Qe&255;if(ge!==dt||dt!==Ke)continue;let rt=Math.abs(ge-ve[be*4]);rt<ke&&(ke=rt,se=me)}}Ye[be]=se===void 0||ve[be*4+3]<10?NaN:se,isNaN(Ye[be])||ye++}if(ye<E*E*.5)throw new Error("satellite picture mostly empty");let Be=111.32*Math.cos(t*Math.PI/180)*b,_t=110.57*Y;return{N:E,bt:Ye,kmx:Be,kmz:_t,at:Date.now()}}async function d(){let P=[];for(let ne of Au)P.push(`temperature_${ne}hPa`,`relative_humidity_${ne}hPa`,`geopotential_height_${ne}hPa`,`wind_speed_${ne}hPa`,`wind_direction_${ne}hPa`);let E=`https://api.open-meteo.com/v1/forecast?latitude=${t.toFixed(4)}&longitude=${e.toFixed(4)}&hourly=${P.join(",")},cape,boundary_layer_height,lifted_index&wind_speed_unit=ms&forecast_days=2&timezone=GMT`,b=await(await fetch(E)).json(),Y=b.hourly,ee=Date.now(),ae=0,fe=1e15;return Y.time.forEach((ne,ve)=>{let Ye=Math.abs(Date.parse(ne+"Z")-ee);Ye<fe&&(fe=Ye,ae=ve)}),{lev:Au.map(ne=>({p:ne,T:Y[`temperature_${ne}hPa`][ae],rh:Y[`relative_humidity_${ne}hPa`][ae],z:Y[`geopotential_height_${ne}hPa`][ae],ws:Y[`wind_speed_${ne}hPa`][ae],wd:Y[`wind_direction_${ne}hPa`][ae]})).filter(ne=>ne.T!=null&&ne.z!=null),cape:Y.cape&&Y.cape[ae]||0,blh:Y.boundary_layer_height?Y.boundary_layer_height[ae]:null,li:Y.lifted_index?Y.lifted_index[ae]:null,time:Y.time[ae]}}async function p(){let P=new Date(Date.now()-72e5),E=P.getUTCHours()>=12?12:0,b=`${P.getUTCFullYear()}${String(P.getUTCMonth()+1).padStart(2,"0")}${String(P.getUTCDate()).padStart(2,"0")}${String(E).padStart(2,"0")}00`,Y=await(await fetch(`https://mesonet.agron.iastate.edu/json/raob.py?ts=${b}&station=KLZK`)).json(),ee=Y.profiles&&Y.profiles[0];if(!ee||!ee.profile.length)throw new Error("no sounding");let ae=[],fe=null;for(let ne of ee.profile){if(ne.tmpc==null||ne.dwpc==null||ne.hght==null)continue;let ve=ne.tmpc-ne.dwpc<=2;ve&&!fe&&(fe={base:ne.hght}),!ve&&fe&&(fe.top=ne.hght,ae.push(fe),fe=null)}return{valid:ee.valid,moist:ae}}function R(P,E){if(!s)return null;let b=s.lev;for(let Y=0;Y<b.length-1;Y++){let ee=b[Y],ae=b[Y+1];if(!(ae.z<E)&&(ee.T-P)*(ae.T-P)<=0){let fe=(ee.T-P)/(ee.T-ae.T||1e-6);return ee.z+(ae.z-ee.z)*fe}}return P<b[b.length-1].T?b[b.length-1].z:null}let L=P=>{if(!s)return null;let E=s.lev;for(let b=0;b<E.length-1;b++)if(P>=E[b].z&&P<=E[b+1].z){let Y=(P-E[b].z)/(E[b+1].z-E[b].z);return E[b].T+(E[b+1].T-E[b].T)*Y}return null},Q=P=>{if(!s)return null;let E=null,b=1e9;for(let Y of s.lev){let ee=Math.abs(Y.z-P);ee<b&&Y.ws!=null&&(b=ee,E=Y)}return E};async function w(){let[P,E,b]=await Promise.allSettled([m(),d(),p()]);if(P.status==="fulfilled"?(a=P.value,i.sat="GOES-East band 13 (NASA GIBS), read "+new Date(a.at).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"})):i.sat="not reachable ("+(P.reason&&P.reason.message)+")"+(a?"; using the last image":""),E.status==="fulfilled"){s=E.value,i.model="Open-Meteo pressure levels, "+s.time+"Z";let Y=s.lev[0]?s.lev[0].z-90:0;i.windProfile=s.lev.filter(ee=>ee.ws!=null).map(ee=>({h:Math.max(0,ee.z-80),ws:ee.ws,wd:ee.wd}))}else i.model="not reachable"+(s?"; using the last profile":"");b.status==="fulfilled"?(c=b.value,i.sounding="KLZK "+c.valid+": moist layers "+(c.moist.map(Y=>Math.round(Y.base)+"-"+Math.round(Y.top)+" m").join(", ")||"none")):i.sounding="not reachable"}function N(P,E,b,Y){let ee=P.t??10,ae=P.td??5,fe=Y+Math.max(150,125*(ee-ae)),ne=(P.layers||[]).filter(I=>I.base!=null&&Tu[I.amount]>0).map(I=>({base:I.base+Y,amt:Tu[I.amount],code:I.amount,src:"KMEM"})),ve=P.ok?!!P.ok.kmem&&(P.layers||[]).length>0:ne.length>0;if(!ne.length&&!ve&&s){let I=s.lev,C=null;for(let W of I){let Z=W.rh>=90;Z&&!C&&(C={base:Math.max(W.z,fe),src:"model"}),!Z&&C&&(C.top=W.z,ne.push(C),C=null)}C&&(C.top=I[I.length-1].z,ne.push(C)),ne.forEach(W=>{W.amt=((W.base<2e3?P.cloudLow:W.base<6e3?P.cloudMid:P.cloudHigh)||0)/100}),ne=ne.filter(W=>W.amt>=.1)}let Ye=null,ye=null,Be=null;if(a){let I=Array.from(a.bt).filter(C=>!isNaN(C)).sort((C,W)=>C-W);Ye=I[Math.floor(I.length*.92)],Ye=Math.max(Ye,ee-6),ye=new Float32Array(a.N*a.N),Be=new Float32Array(a.N*a.N);for(let C=0;C<ye.length;C++){let W=a.bt[C];if(isNaN(W)){ye[C]=0;continue}ye[C]=Wi(Ye-6,Ye-12,W),Be[C]=ye[C]>.2?R(W,fe)??fe+1e3:0}}let _t=(I,C,W)=>{if(!a)return null;let Z=(C/a.kmx*.5+.5)*a.N-.5,re=(.5-W/a.kmz*.5)*a.N-.5;if(Z<0||re<0||Z>a.N-1||re>a.N-1)return null;let ue=Math.floor(Z),Ie=Math.floor(re),oe=Z-ue,Ue=re-Ie,je=a.N;return(I[Ie*je+ue]*(1-oe)+I[Ie*je+ue+1]*oe)*(1-Ue)+(I[(Ie+1)*je+ue]*(1-oe)+I[(Ie+1)*je+ue+1]*oe)*Ue},be=ve&&(P.layers||[]).length>0&&(P.layers||[]).every(I=>/CLR|SKC|NSC|NCD/.test(I.amount)),lt=(P.cloudHigh??0)>=50&&(P.cloudMid??0)<20&&(P.cloudLow??0)<20,se=I=>I>=6500||lt?2:be?1:I<2500?0:1,ke=null,Qe=null;if(a){let I=[],C=0,W=0;for(let Z=0;Z<a.N;Z++)for(let re=0;re<a.N;re++){let ue=((re+.5)/a.N-.5)*2*a.kmx,Ie=(.5-(Z+.5)/a.N)*2*a.kmz;if(ue*ue+Ie*Ie>225)continue;C++;let oe=ye[Z*a.N+re];W+=oe,oe>.5&&I.push(Be[Z*a.N+re])}Qe=W/Math.max(1,C),I.length&&(I.sort((Z,re)=>Z-re),ke=I[Math.floor(I.length/2)])}let me=[{name:"low",lo:0,hi:2e3},{name:"middle",lo:2e3,hi:6e3},{name:"high",lo:6e3,hi:2e4}];for(let I of me){let C=ne.filter(W=>W.base>=I.lo+(I.lo?0:-1e4)&&W.base<I.hi);I.amt=C.length?Math.max(...C.map(W=>W.amt)):0,I.base=C.length?Math.min(...C.map(W=>W.base)):null,I.src=C.length?C[0].src:null}if(a){for(let C of me)C.satShare=0;let I=0;for(let C=0;C<a.N;C++)for(let W=0;W<a.N;W++){let Z=((W+.5)/a.N-.5)*2*a.kmx,re=(.5-(C+.5)/a.N)*2*a.kmz;if(Z*Z+re*re>900)continue;I++;let ue=C*a.N+W;if(ye[ue]<.5)continue;let Ie=Be[ue],oe=a.bt[ue];Ie>=6500&&!(oe<-25)||me[se(Ie)].satShare++}for(let C of me)C.satShare/=Math.max(1,I);if(!me[2].amt&&me[2].satShare>.08){me[2].amt=Math.min(1,me[2].satShare*2);let C=s?s.lev.find(W=>W.z>=6e3&&W.rh>=50):null;me[2].base=C?C.z:Math.max(6e3,(ke||8e3)-1500),me[2].src="satellite"}!me[1].amt&&me[1].satShare>.08&&!ne.length&&(!ve||(ke||0)>3800)&&(me[1].amt=Math.min(1,me[1].satShare*2),me[1].base=be?Math.max(3e3,Y+3700):3e3,me[1].src="satellite")}let ge=s?s.cape:0;me.forEach((I,C)=>{if(!I.amt){I.kind="none";return}I.base==null&&(I.base=C===0?fe:C===1?3500:8e3);let W=me.slice(C+1).find(oe=>oe.amt&&oe.base),Z=null;if(C===0&&s&&s.blh&&(Z=Y+s.blh),ke&&(!W||ke<W.base)&&(Z=Math.max(Z||0,ke)),c){let oe=c.moist.find(Ue=>Ue.base<=I.base+400&&Ue.top>I.base);oe&&!Z&&(Z=oe.top)}(!Z||Z<I.base+150)&&(Z=I.base+(C===0?800:C===1?900:600)),W&&(Z=Math.min(Z,W.base-100)),I.top=Z,I.depth=Math.max(150,Z-I.base);let re=L(I.base),ue=L(I.top),Ie=re!=null&&ue!=null?(re-ue)/(I.depth/1e3):6.5;I.lapse=Ie,C===0?I.amt>=.75&&(Ie<6||ge<50)&&I.depth<1500?I.kind=I.base-Y<500?"stratus":"stratocumulus":I.depth>6e3&&ge>300?I.kind="cumulonimbus":I.depth>2500?I.kind="cumulus congestus":I.depth>900?I.kind="cumulus mediocris":I.kind=I.amt>=.75?"stratocumulus":"cumulus humilis":C===1?I.kind=I.amt>=.75&&I.depth<2e3?"altostratus":"altocumulus":I.kind=I.amt>=.75?"cirrostratus":"cirrus"});let dt=new Uint8Array(E*E*4),Ke=Q((me[0].base||1e3)+300),rt=Q(me[2].base||9e3),vt=I=>{let C=((I?I.wd:225)+180)*Math.PI/180;return[Math.sin(C),Math.cos(C)]},[St,we]=vt(Ke),[ft,Et]=vt(rt),g=(I,C,W)=>{let Z=I.kind,re=Math.max(.3,((I.top||1500)-Y)/1e3);if(Z==="stratus"||Z==="altostratus"||Z==="cirrostratus")return .75+.25*Ln(C/6,W/6);if(Z==="stratocumulus"){let Ce=Xa(2.5*I.depth/1e3,1,5),mt=(C*St+W*we)/(Ce*1.6),He=(-C*we+W*St)/Ce,Ut=Math.floor(mt),Sr=Math.floor(He),Er=0;for(let Kt=-1;Kt<=1;Kt++)for(let tr=-1;tr<=1;tr++){let rr=Ut+Kt,jt=Sr+tr,Vi=rr+.15+.7*hr(rr+3,jt),Yi=jt+.15+.7*hr(jt+5,rr+1),$e=.45+.3*hr(rr+13,jt+2),At=Math.hypot(mt-Vi,He-Yi);Er=Math.max(Er,1-Wi($e*.4,$e,At))}return .8*Er+.35*(Ln(mt*2.3,He*2.3)-.5)}if(Z==="cirrus"){let Ce=C*ft+W*Et,mt=-C*Et+W*ft;return Ln(Ce/8,mt/2)*.9+.35*(Ln(Ce/2.5+9,mt/2.5)-.5)}let ue=Z==="cumulonimbus"?12:Z==="altocumulus"?1.2:Xa(1.5*re,.8,6),Ie=C/ue,oe=W/ue,Ue=Math.floor(Ie),je=Math.floor(oe),Mt=0;for(let Ce=-1;Ce<=1;Ce++)for(let mt=-1;mt<=1;mt++){let He=Ue+Ce,Ut=je+mt,Sr=He+.2+.6*hr(He,Ut),Er=Ut+.2+.6*hr(Ut+7,He+3),Kt=.25+.3*hr(He+11,Ut+5),tr=Math.hypot(Ie-Sr,oe-Er);Mt=Math.max(Mt,1-Wi(Kt*.35,Kt,tr)+.25*(hr(He+1,Ut+9)-.5))}return Mt+.2*(Ln(Ie*3,oe*3)-.5)};for(let I=0;I<3;I++){let C=me[I];if(!C.amt)continue;let W=new Float32Array(E*E),Z=[];for(let oe=0;oe<E;oe++)for(let Ue=0;Ue<E;Ue++){let[je,Mt]=b(Ue,oe),Ce=g(C,je,Mt);if(a&&C.src!=="KMEM"){let mt=_t(ye,je,Mt),He=_t(Be,je,Mt);if(mt!==null){let Ut=se(He);Ce*=mt*(Ut===I?1:.15)}}else if(a){let mt=_t(ye,je,Mt);mt!==null&&(Qe===null||Qe>.05)&&(Ce*=.35+.65*mt)}W[oe*E+Ue]=Ce,je*je+Mt*Mt<225&&Z.push(Ce)}Z.sort((oe,Ue)=>oe-Ue);let re=C.src==="KMEM"||!a?C.amt:Math.min(1,C.amt),ue=Z.length?Z[Math.floor(Xa(1-re,0,.999)*Z.length)]:.5,Ie=C.kind.includes("stratus")?.25:.08;if(re>=.97){for(let oe=0;oe<E*E;oe++)dt[oe*4+I]=Math.round(255*(.9+.1*Wi(ue,ue+4*Ie,W[oe])));continue}for(let oe=0;oe<E*E;oe++){let Ue=W[oe];dt[oe*4+I]=Math.round(255*(Ue<ue?.25*Wi(ue-Ie,ue,Ue):.25+.75*Wi(ue,ue+2*Ie,Ue)))}}i.placement=a?"satellite":"airport",i.layers=me.filter(I=>I.amt).map(I=>({kind:I.kind,cover:Math.round(I.amt*100)/100,baseFt:Math.round((I.base-Y)*3.281),topFt:Math.round((I.top-Y)*3.281),from:I.src}));let it=me.find(I=>I.amt>0);return i.steerAt=it?Math.round(it.base+it.depth/2):3e3,{cls:me,out:dt,steer:Q(it?it.base+it.depth/2:3e3)}}return{refresh:w,build:N,status:()=>i,hasSat:()=>!!a}}var Ct=z(H());var qm=`
uniform mat4 uInvProj, uCamWorld; uniform float uNight, uGlow, uCover, uStars, uSidereal, uLat, uExp; uniform vec3 uGlowCol, uCity;
float h31(vec3 p) { p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
void mainImage(const in vec4 inputColor, const in vec2 uv, const in float depth, out vec4 outputColor) {
  outputColor = inputColor; if (uNight <= 0.0) return;
  // night vision: in dim light the eye sees little colour and things look bluish-grey (rods); lamp-lit places keep their colour
  float L = dot(inputColor.rgb, vec3(0.2126, 0.7152, 0.0722)), scot = 1.0 - smoothstep(0.08, 0.6, L * uExp);
  outputColor.rgb = mix(inputColor.rgb, L * vec3(0.86, 0.93, 1.1), 0.6 * uNight * scot);
  if (depth < 0.99999) return;
  vec4 v = uInvProj * vec4(uv * 2.0 - 1.0, 1.0, 1.0); vec3 d = normalize((uCamWorld * vec4(normalize(v.xyz / v.w), 0.0)).xyz);
  float el = d.y; vec2 hz = normalize(d.xz + 1e-5);
  // sky glow: a broad dome, a bright band toward the horizon, more toward the city centre; under cloud nearly even and brighter
  float clear = (exp(-max(el, 0.0) * 3.2) * 0.75 + 0.25) * (1.0 + 0.7 * max(0.0, dot(hz, uCity.xz)));
  float cloudy = 0.85 + 0.3 * exp(-max(el, 0.0) * 2.0);
  vec3 glow = uGlowCol * uGlow * mix(clear, cloudy * 2.2, uCover);
  // stars: fixed on the sky, which turns about the celestial pole (latitude uLat, sidereal angle uSidereal)
  float cl = cos(uLat), sl = sin(uLat); vec3 e = vec3(d.x, d.y * sl - d.z * cl, d.y * cl + d.z * sl);   // tilt so the pole is +z (east, north-ish, pole)
  float ca = cos(uSidereal), sa = sin(uSidereal); e = vec3(e.x * ca - e.y * sa, e.x * sa + e.y * ca, e.z);
  vec3 c = e * 260.0, ci = floor(c); float st = 0.0;
  for (int k = 0; k < 2; k++) { vec3 cc = ci + float(k) * 0.5; float r = h31(cc); if (r > 0.9984) { vec3 sp = (floor(cc) + 0.5 + 0.35 * (vec3(h31(cc + 1.7), h31(cc + 3.1), h31(cc + 5.3)) - 0.5)) / 260.0;
    float a = length(normalize(sp) - e) * 260.0; st += smoothstep(0.55, 0.0, a) * pow((r - 0.9984) / 0.0016, 3.0); } }
  st *= smoothstep(-0.02, 0.12, el) * (1.0 - uCover) * uStars;
  outputColor.rgb += uNight * (glow + vec3(0.9, 0.93, 1.0) * st);
}`;function Eu(t){let e={uInvProj:new Ct.Uniform(new Ct.Matrix4),uCamWorld:new Ct.Uniform(new Ct.Matrix4),uNight:new Ct.Uniform(0),uGlow:new Ct.Uniform(0),uCover:new Ct.Uniform(0),uStars:new Ct.Uniform(0),uSidereal:new Ct.Uniform(0),uExp:new Ct.Uniform(1),uLat:new Ct.Uniform(35.15*Math.PI/180),uGlowCol:new Ct.Uniform(new Ct.Vector3(1,.72,.48)),uCity:new Ct.Uniform(new Ct.Vector3(-.92,0,.38).normalize())},r=new wr("NightSky",qm,{attributes:Nt.DEPTH,blendFunction:Se.NORMAL,uniforms:new Map(Object.entries(e))});function i(n,a,s,c){t.updateMatrixWorld(),e.uInvProj.value.copy(t.projectionMatrixInverse),e.uCamWorld.value.copy(t.matrixWorld),e.uNight.value=n,e.uCover.value=s,e.uExp.value=a,e.uGlow.value=.03/Math.max(1,a),e.uStars.value=.7/Math.max(1,a);let u=c.getTime()/864e5+24405875e-1,m=(280.46061837+360.98564736629*(u-2451545))*Math.PI/180,d=m-89.99*Math.PI/180;e.uSidereal.value=d%(2*Math.PI)}return{effect:r,update:i,U:e}}function xu(t){let{renderer:e,scene:r,camera:i,D:n}=t,a=t.Q,s=n.man.centre.lat,c=n.man.centre.lon,u=Si(20),m=new U.Matrix4().makeRotationZ(u),d=new Jt(Si(c)+u,Si(s),0).toECEF(),p=sr.WGS84.getEastNorthUpFrame(d),R=new U.Matrix4().set(1,0,0,0,0,0,-1,0,0,1,0,0,0,0,0,1),L=new U.Matrix4().multiplyMatrices(p,R),Q=new U.Matrix3().setFromMatrix4(L).transpose(),w=t.quality,N={},P=new gt(i,{sky:!0,sunLight:!1,skyLight:!1,transmittance:!0,inscatter:!0,moon:!0});P.worldToECEFMatrix.copy(L);let E=new zi(i);E.worldToECEFMatrix.copy(L),E.qualityPreset=w.clouds&&w.clouds!=="off"?w.clouds:"low",E.shadow.maxFar=2e4,E.resolutionScale=Math.min(1,Math.max(.25,+(t.Q.get("cloudres")||.6))),E.events.addEventListener("change",O=>{O.property==="atmosphereOverlay"&&(P.overlay=E.atmosphereOverlay),O.property==="atmosphereShadow"&&(P.shadow=E.atmosphereShadow),O.property==="atmosphereShadowLength"&&(P.shadowLength=E.atmosphereShadowLength)});let b=.3,Y=+(t.Q.get("cloudfw")||.4);E.coverage=b;let ee=Math.max(1,+(t.Q.get("cloudnear")||1));N.ck=ee,ee>1&&(E.shapeRepeat.multiplyScalar(ee),E.shapeDetailRepeat.multiplyScalar(ee));let ae=new $o(e,{frameBufferType:U.HalfFloatType,multisampling:0});ae.addPass(new ls(r,i));let fe=new ui(i,E,P),ne=new ui(i,P);ae.addPass(fe),ae.addPass(ne);let ve=new gc({mode:Pt.AGX}),Ye=Eu(i),ye=new ui(i,Ye.effect);ae.addPass(ye);let Be=t.Q.get("aa")||"fxaa",_t=new ui(i,...Be==="smaa"?[ve,new mc]:[ve]),be=Be==="fxaa"?new ui(i,new sc):null;ae.addPass(_t),be&&ae.addPass(be),N.noPost=!1;let lt=w.clouds!=="off",se=new Pn({distance:300});se.worldToECEFMatrix.copy(L),se.castShadow=!0,se.shadow.mapSize.set(w.shadow,w.shadow);let ke=se.shadow.camera;ke.left=ke.bottom=-w.shadowR,ke.right=ke.top=w.shadowR,ke.near=1,ke.far=700,se.shadow.bias=-3e-5,se.shadow.normalBias=.03;let Qe=new In;Qe.worldToECEFMatrix.copy(L),Qe.position.set(0,80,0);let me=new U.DirectionalLight(12109567,0),ge=new U.HemisphereLight(5925520,1841688,0),dt=new U.HemisphereLight(0,11049080,0);r.add(se,se.target,Qe,me,me.target,ge,dt);let Ke=t.base+"assets/",rt=(O,G)=>new Promise((k,J)=>O.load(G,k,void 0,J)),vt=(O,G)=>(O.minFilter=G?U.LinearMipMapLinearFilter:U.LinearFilter,O.magFilter=U.LinearFilter,O.wrapS=O.wrapT=U.RepeatWrapping,O.isData3DTexture&&(O.wrapR=U.RepeatWrapping),O.colorSpace=U.NoColorSpace,O.needsUpdate=!0,O),St=O=>new Ar(U.Data3DTexture,Sl,{width:O,height:O,depth:O}),we=null,ft=!1,Et=(async()=>{let O=await new Promise((pe,ie)=>new _n({format:"binary"}).setType(e).load(Ke+"atmosphere",pe,void 0,ie));Object.assign(P,O),Object.assign(E,O),se.transmittanceTexture=O.transmittanceTexture,Qe.irradianceTexture=O.irradianceTexture,g.tex=O,we=await new Promise((pe,ie)=>{let le=new Image;le.onload=()=>pe(le),le.onerror=ie,le.src=Ke+"clouds/local_weather.png"});let G=await rt(St(Fo),Ke+"clouds/shape.bin");G.format=U.RedFormat,E.shapeTexture=vt(G);let k=await rt(St(Ho),Ke+"clouds/shape_detail.bin");k.format=U.RedFormat,E.shapeDetailTexture=vt(k),E.turbulenceTexture=vt(await rt(new U.TextureLoader,Ke+"clouds/turbulence.png"),!0);let J=await rt(new sn,Ke+"core/stbn.bin");P.stbnTexture=J,E.stbnTexture=J,Vi(O),ft=!0})();t.ready.push(Et);let g={aerial:P,clouds:E,composer:ae,sun:se,skyLight:Qe,moonLight:me,night:ge,toECEF:L,cover:[-1,-1,-1],sunLocal:new U.Vector3(0,1,0),moonLocal:new U.Vector3,exposure:10,day:1};function it(O,G,k,J){let pe=Float32Array.from(O),ie=new Float32Array(O.length);for(let le=0;le<3;le++){for(let he=0;he<k;he++)for(let De=0;De<G;De++){let Me=0;for(let Pe=-J;Pe<=J;Pe++)Me+=pe[he*G+(De+Pe+G)%G];ie[he*G+De]=Me/(2*J+1)}for(let he=0;he<k;he++)for(let De=0;De<G;De++){let Me=0;for(let Pe=-J;Pe<=J;Pe++)Me+=ie[(he+Pe+k)%k*G+De];pe[he*G+De]=Me/(2*J+1)}}return pe}function I(O){let G=document.createElement("canvas"),k=256;G.width=k,G.height=k;let J=G.getContext("2d",{willReadFrequently:!0});J.drawImage(we,0,0,k,k);let pe=J.getImageData(0,0,k,k).data,ie=k*k,le=new Uint8Array(ie*4),he=(1-b-Y+.25*Y)/(1-Y);for(let Me=0;Me<4;Me++){let Pe=O[Me],ce=new Float32Array(ie);for(let y=0;y<ie;y++)ce[y]=pe[y*4+Me];let o=it(ce,k,k,6),l=new Float32Array(ie),h=new Uint32Array(ie);for(let y=0;y<ie;y++)l[y]=ce[y]+o[y]/256,h[y]=y;h.sort((y,v)=>l[y]-l[v]);let T=new Float32Array(ie);for(let y=0;y<ie;y++){let v=(y+.5)/ie;T[h[y]]=Math.min(Math.max(Pe<=0?0:he+4*(v-(1-Pe)),0),1)}let x=it(T,k,k,1);for(let y=0;y<ie;y++)le[y*4+Me]=Math.round(255*x[y])}let De=new U.DataTexture(le,k,k,U.RGBAFormat,U.UnsignedByteType);return De.generateMipmaps=!0,vt(De,!0)}let C=Su(s,c,t.satColormap||null);g.cd=C;function W(O){let G=O.clone().normalize(),k=new U.Vector3(Math.abs(G.x),Math.abs(G.y),Math.abs(G.z)),J;k.y>k.x&&k.y>k.z?J=G.y>0?[-G.x,G.z]:[G.x,G.z]:k.x>k.y&&k.x>k.z?J=G.x>0?[G.y,G.z]:[-G.y,G.z]:J=G.z>0?[G.x,G.y]:[G.x,-G.y];let pe=[J[0]*J[0],J[1]*J[1]],ie=-2*pe[0]+2*pe[1]-3,le=ie*ie,he=Math.sqrt(Math.max(0,1.5+pe[0]-pe[1]-.5*Math.sqrt(Math.max(0,-24*pe[0]+le))))*(J[0]>0?1:-1),De=Math.sqrt(6/(3-he*he))*J[1];return[he*.5+.5,De*.5+.5]}let Z=80,re=384,ue=new U.Vector3(0,Z,0).applyMatrix4(L),Ie=new U.Vector3(1e3,Z,0).applyMatrix4(L),oe=new U.Vector3(0,Z,-1e3).applyMatrix4(L),Ue=W(ue),je=W(Ie),Mt=W(oe),Ce=[[je[0]-Ue[0],Mt[0]-Ue[0]],[je[1]-Ue[1],Mt[1]-Ue[1]]],mt=150,He=1/(mt*Math.hypot(Ce[0][0],Ce[1][0]));E.localWeatherRepeat.setScalar(He*N.ck);let Ut=(Ce[0][0]*Ce[1][1]-Ce[0][1]*Ce[1][0])*He*He,Sr=(O,G)=>{let k=(O+.5)/re-.5,J=(G+.5)/re-.5;return[(Ce[1][1]*He*k-Ce[0][1]*He*J)/Ut,(-Ce[1][0]*He*k+Ce[0][0]*He*J)/Ut]},Er=null,Kt=!1,tr=0;async function rr(O,G){if(Er=O,Kt)return;Kt=!0;try{(G||Date.now()-tr>9*6e4)&&(t.Q&&t.Q.get&&t.Q.get("mock")||await C.refresh(),tr=Date.now());let ie=C.build(O,re,Sr,Z),le=ie.cls,he=new U.DataTexture(ie.out,re,re,U.RGBAFormat,U.UnsignedByteType);he.generateMipmaps=!0,vt(he,!0);let De=E.localWeatherTexture;E.localWeatherTexture=he,De&&De.dispose&&De!==he&&De.dispose(),E.localWeatherOffset.set(.5-Ue[0]*He*N.ck+(N.parU||0),.5-Ue[1]*He*N.ck+(N.parV||0));let Me={stratus:[.15,.15,1,1],stratocumulus:[.17,.2,1,1],"cumulus humilis":[.2,.4,1,1],"cumulus mediocris":[.2,.38,1,1],"cumulus congestus":[.22,.35,1,1],cumulonimbus:[.25,.3,1,1],altocumulus:[.15,.35,1,1],altostratus:[.25,.2,.8,.6],cirrus:[.004,.35,.55,1],cirrostratus:[.003,.3,.4,.6],none:[0,.35,1,1]},Pe=le.map((ce,o)=>{let l=Me[ce.kind]||Me.none;return{channel:"rgb"[o],altitude:ce.amt?Math.max(100,ce.base):[1500,3500,7500][o],height:ce.amt?Math.min(9e3,ce.depth):100,densityScale:ce.amt?l[0]:0,shapeAmount:ce.amt>=.97?Math.min(l[2],.5):l[2],shapeDetailAmount:l[3],weatherExponent:1,shapeAlteringBias:l[1],coverageFilterWidth:ce.amt>=.97?.25:Y,shadow:o<2}});if(Pe.push({channel:"a",altitude:0,height:0}),E.cloudLayers.set(N.ck>1?Pe.map(ce=>Object.assign({},ce,ce.height?{altitude:Z+(ce.altitude-Z)/N.ck,height:ce.height/N.ck}:{})):Pe),ie.steer&&ie.steer.ws!=null){let ce=(ie.steer.wd+180)*Math.PI/180,o=Math.sin(ce)*ie.steer.ws/1e3,l=Math.cos(ce)*ie.steer.ws/1e3;E.localWeatherVelocity.set(-(Ce[0][0]*o+Ce[0][1]*l)*He*N.ck,-(Ce[1][0]*o+Ce[1][1]*l)*He*N.ck)}g.cover=le.map(ce=>ce.amt||0),g.anyCloud=le.some(ce=>ce.amt>0),g.cloudTex=ie.out,g.cloudLayers=le.map((ce,o)=>({amt:ce.amt||0,kind:ce.kind,alt:Pe[o].altitude,h:Pe[o].height}))}catch(ie){console.warn("clouds",ie)}finally{Kt=!1}let k=Math.max(200,O.vis||16e3),J=k>=15e3?1e-6:Math.max(3.912/k-3.912/15e3,1e-6),pe=Math.min(Math.max((b-.2)/.2,0),1);E.clouds.hazeDensityScale=J/((E.clouds.hazeScatteringCoefficient+E.clouds.hazeAbsorptionCoefficient)*pe),g.haze=J}let jt=null;function Vi(O){let G=new Tr({...O});G.uniforms.worldToECEFMatrix&&G.uniforms.worldToECEFMatrix.value.copy(L),G.worldToECEFMatrix&&G.worldToECEFMatrix.copy(L);let k=new U.Mesh(new U.PlaneGeometry(2,2),G);k.frustumCulled=!1;let J=new U.Scene;J.add(k);let pe=new U.PerspectiveCamera(90,16,1,1e6),ie=new U.WebGLRenderTarget(64,1,{type:U.FloatType,format:U.RGBAFormat}),le=new Float32Array(256),he=new U.DataTexture(new Float32Array(256),64,1,U.RGBAFormat,U.FloatType);he.magFilter=he.minFilter=U.LinearFilter,he.wrapS=U.RepeatWrapping,he.needsUpdate=!0,g.horizonTex=he,jt={m:G,sc2:J,cam:pe,rt:ie,data:le,dt:he,first:!0}}function Yi(){if(!jt)return;let{m:O,sc2:G,cam:k,rt:J,data:pe,dt:ie}=jt;O.sunDirection.copy(g.sunECEF),O.moonDirection&&O.moonDirection.copy(g.moonECEF);let le=e.getRenderTarget(),he=new U.Vector4;e.getViewport(he),e.setRenderTarget(J);for(let Me=0;Me<4;Me++){let Pe=Me*Math.PI/2;k.position.set(0,82,0),k.up.set(0,1,0);let ce=-Math.PI+(Me+.5)*Math.PI/2;k.lookAt(Math.cos(ce)*100,82+100*Math.tan(.03),Math.sin(ce)*100),k.updateMatrixWorld(),k.updateProjectionMatrix(),J.viewport.set(Me*16,0,16,1),J.scissor.set(Me*16,0,16,1),J.scissorTest=!0,e.setRenderTarget(J),e.render(G,k)}J.scissorTest=!1;let De=()=>{let Me=ie.image.data;for(let Pe=0;Pe<4;Pe++)for(let ce=0;ce<16;ce++){let o=(Pe*16+ce)*4;for(let l=0;l<4;l++)Me[o+l]=pe[o+l]}ie.needsUpdate=!0};e.readRenderTargetPixelsAsync&&!jt.first?e.readRenderTargetPixelsAsync(J,0,0,64,1,pe).then(De).catch(()=>{}):(e.readRenderTargetPixels(J,0,0,64,1,pe),De(),jt.first=!1),e.setRenderTarget(le)}let $e=9e3,At=new U.BufferGeometry,Hr=new Float32Array($e*6),Lt=new Float32Array($e);for(let O=0;O<$e;O++){let G=(Math.random()-.5)*60,k=Math.random()*30,J=(Math.random()-.5)*60;Hr.set([G,k,J,G,k-.35,J],O*6),Lt[O]=Math.random()}At.setAttribute("position",new U.BufferAttribute(Hr,3));let st=new U.LineSegments(At,new U.LineBasicMaterial({color:8425632,transparent:!0,opacity:.35,depthWrite:!1}));st.frustumCulled=!1,st.visible=!1,r.add(st);let ut=new U.BufferGeometry,Bn=new Float32Array($e*3);for(let O=0;O<$e;O++)Bn.set([Hr[O*6],Hr[O*6+1],Hr[O*6+2]],O*3);ut.setAttribute("position",new U.BufferAttribute(Bn,3));let $=(()=>{let O=document.createElement("canvas");O.width=O.height=32;let G=O.getContext("2d"),k=G.createRadialGradient(16,16,0,16,16,16);return k.addColorStop(0,"rgba(255,255,255,1)"),k.addColorStop(.5,"rgba(255,255,255,0.6)"),k.addColorStop(1,"rgba(255,255,255,0)"),G.fillStyle=k,G.fillRect(0,0,32,32),new U.CanvasTexture(O)})(),Yt=new U.Points(ut,new U.PointsMaterial({size:.045,map:$,transparent:!0,depthWrite:!1,color:16777215}));Yt.frustumCulled=!1,Yt.visible=!1,r.add(Yt),g.rainRate=0;let Fn={stratus:.06,stratocumulus:.12,"cumulus humilis":.15,"cumulus mediocris":.1,"cumulus congestus":.05,cumulonimbus:.02,altocumulus:.35,altostratus:.25,cirrus:.8,cirrostratus:.65,none:1},Hn=new U.Vector3;function Ka(O,G){let k=g.cloudTex;if(!k)return 0;let J=W(G),pe=E.localWeatherOffset,ie=J[0]*He+pe.x,le=J[1]*He+pe.y;ie=(ie-Math.floor(ie))*re-.5,le=(le-Math.floor(le))*re-.5;let he=Math.floor(ie),De=Math.floor(le),Me=ie-he,Pe=le-De,ce=(o,l)=>k[((l%re+re)%re*re+(o%re+re)%re)*4+O]/255;return(ce(he,De)*(1-Me)+ce(he+1,De)*Me)*(1-Pe)+(ce(he,De+1)*(1-Me)+ce(he+1,De+1)*Me)*Pe}function ja(O){let G=g.cloudLayers;if(!G||!g.cloudTex)return 1;let k=g.keyLocal||g.sunLocal,J=Math.max(.03,k.y),pe=1;for(let ie=0;ie<3;ie++){let le=G[ie];if(!le||!le.amt)continue;let he=Math.min(6e4,Math.max(0,le.alt+.35*le.h-O.y)/J);Hn.copy(O).addScaledVector(k,he).applyMatrix4(L);let De=U.MathUtils.smoothstep(Ka(ie,Hn),.2,.7);pe*=1-De*(1-(Fn[le.kind]??.3))}return pe}function qa(O){let G=O.vis||16e3;if(G>=8e3)return 1;let k=3.912/Math.max(50,G),J=(O.layers||[]).find(ie=>ie.amount==="VV"||ie.amount==="OVC"),pe=Math.min(200,J&&J.base!=null?Math.max(30,J.base):120);return Math.exp(-k*pe/Math.max(.05,g.sunLocal.y))}function Ja(){let O=g.cloudLayers;if(!O)return 0;let G=0;for(let k of O)k&&k.amt&&(G=Math.max(G,Math.pow(k.amt,1.5)*(1-(Fn[k.kind]??.3))));return Math.min(1,G)}let Gn=0,zn=0;function kn(O){let G=window.RL,k=G&&G.D;if(!k||!k.canopyAt)return 0;if((Gn-=1)>0)return zn;Gn=20;let J=0,pe=0;for(let le=0;le<8;le++)for(let he of[0,6,12])he===0&&le||(J++,k.canopyAt(O.x+Math.cos(le*.785)*he,O.z+Math.sin(le*.785)*he)>6&&pe++);let ie=G.leafOn!=null?G.leafOn:1;return zn=pe/J*(.55+.45*ie)}let $a=new U.Vector3;g.update=(O,G,k,J)=>{if(N.ck>1&&k){let S=N.ck,V=k.x/1e3,j=-k.z/1e3,F=He*(1-S),q=(Ce[0][0]*V+Ce[0][1]*j)*F,K=(Ce[1][0]*V+Ce[1][1]*j)*F;E.localWeatherOffset.x+=q-(N.parU||0),E.localWeatherOffset.y+=K-(N.parV||0),N.parU=q,N.parV=K;let Re=new U.Vector3(k.x,k.y,k.z).applyMatrix4(L),We=N.pe||new U.Vector3,ot=Re.clone().sub(We);N.pe=Re,E.shapeOffset.add(ot.clone().multiply(E.shapeRepeat).multiplyScalar((1-S)/S)),E.shapeDetailOffset.add(ot.clone().multiply(E.shapeDetailRepeat).multiplyScalar((1-S)/S))}if(!ft)return;let pe=wo(O,new U.Vector3).applyMatrix4(m),ie=yo(O,new U.Vector3).applyMatrix4(m);g.sunECEF=pe,g.moonECEF=ie,P.sunDirection.copy(pe),E.sunDirection.copy(pe),P.moonDirection.copy(ie),se.sunDirection.copy(pe),Qe.sunDirection.copy(pe),g.sunLocal.copy(pe).applyMatrix3(Q).normalize(),g.moonLocal.copy(ie).applyMatrix3(Q).normalize();let le=Math.asin(g.sunLocal.y)*180/Math.PI;g.sunEl=le,g.day=U.MathUtils.smoothstep(le,-6,4);let he=g.moonLocal.y,De=.5*(1-pe.dot(ie)),Me=le<-4&&he>.02;if(g.moonUp=he,g.moonPhase=De,g.night=1-U.MathUtils.smoothstep(le,-10,-1),g.lampsOn=1-U.MathUtils.smoothstep(le,-4,.5),se.sunDirection.copy(Me?ie:pe),g.keyLocal=Me?g.moonLocal:g.sunLocal,se.target.position.copy(k),se.target.updateMatrixWorld(),se.distance=400,se.update(),Qe.update(),Me){let S=.022*Math.pow(De,1.3)*U.MathUtils.smoothstep(he,.02,.25)*U.MathUtils.smoothstep(-le,4,10);se.color.setRGB(.78*S,.85*S,1*S)}se.castShadow=le>-1||Me;let Pe=Math.max(...g.cover.map(S=>Math.max(0,S)),0),ce=ja(k)*qa(G),o=Math.min(1,J*1.5);g.Tsun=g.Tsun==null?ce:g.Tsun+(ce-g.Tsun)*o,se.color.multiplyScalar(g.Tsun),G.precip>.2&&se.color.multiplyScalar(.6);let l=g.overcast=Ja(),h=Qe.sh.coefficients,T=h[0].x*.2126+h[0].y*.7152+h[0].z*.0722;for(let S=0;S<4;S++){let V=h[S],j=V.x*.2126+V.y*.7152+V.z*.0722;V.lerp($a.set(j,j,j),.85*l)}g.shade=g.shade==null?kn(k):g.shade+(kn(k)-g.shade)*Math.min(1,J*.7),Qe.intensity=(1+.7*l*Math.max(0,g.sunLocal.y))*(1-.45*g.shade),me.intensity=0,ge.color.setRGB(.95,.78,.6),ge.groundColor.setRGB(.12,.1,.08),ge.intensity=g.night*.006*(1+1.3*Math.min(1,l+.5*Pe))*(1-.35*(g.shade||0));{let S=se.color;dt.intensity=Math.max(0,g.sunLocal.y)*(S.r+S.g+S.b)/3*se.intensity*.35}let x=6.5*Math.pow(10,(1-U.MathUtils.smoothstep(le,-14,2))*1.35)*(1+.25*(g.shade||0))*(1+.35*(1-(g.Tsun??1))*(g.day||0));g.expSet||(g.exposure=x,g.expSet=!0),g.exposure+=(x-g.exposure)*Math.min(1,J*.8),e.toneMappingExposure=g.exposure,Ye.update(g.night,g.exposure,Math.min(1,Math.max(l,Pe*.9)),O),g.rainRate=G.precip||0;let y=G.present||"",v=G.snow||/SN|SG|PL/.test(y)?"snow":/DZ/.test(y)||g.rainRate>.05&&g.rainRate<.3&&!/RA/.test(y)?"drizzle":"rain";g.precipKind=g.rainRate>.05?v:"none";let B=G.ws||0,_=(G.wd||0)*Math.PI/180,D=-Math.sin(_)*B,M=Math.cos(_)*B,X=Math.min($e,Math.round($e*Math.min(1,v==="drizzle"?.6+g.rainRate:g.rainRate/6)));if(st.visible=g.rainRate>.05&&v!=="snow",Yt.visible=g.rainRate>.05&&v==="snow",st.visible){st.position.copy(k);let S=At.attributes.position.array,V=v==="drizzle"?3:8,j=v==="drizzle"?.07:.35,F=V*J;for(let q=0;q<$e;q++){let K=q*6;if(q>=X){S[K+1]=-999,S[K+4]=-999;continue}S[K]+=D*J,S[K+2]+=M*J,S[K+1]-=F,S[K+1]<-2&&(S[K]=(Math.random()-.5)*60,S[K+2]=(Math.random()-.5)*60,S[K+1]=26+Math.random()*4),S[K]>30&&(S[K]-=60),S[K]<-30&&(S[K]+=60),S[K+2]>30&&(S[K+2]-=60),S[K+2]<-30&&(S[K+2]+=60),S[K+3]=S[K]-D/V*j,S[K+4]=S[K+1]+j,S[K+5]=S[K+2]-M/V*j}At.attributes.position.needsUpdate=!0,st.material.opacity=v==="drizzle"?.12:.2,st.material.color.setScalar(.07*Math.max(.15,g.day))}if(Yt.visible){Yt.position.copy(k);let S=ut.attributes.position.array,V=performance.now()/1e3;for(let j=0;j<$e;j++){let F=j*3;if(j>=X){S[F+1]=-999;continue}let q=Math.sin(V*(.8+Lt[j])+Lt[j]*40)*.35;S[F]+=(D+q)*J,S[F+2]+=(M+Math.cos(V*.9+Lt[j]*17)*.3)*J,S[F+1]-=(.8+.5*Lt[j])*J,S[F+1]<-2&&(S[F]=(Math.random()-.5)*60,S[F+2]=(Math.random()-.5)*60,S[F+1]=26+Math.random()*4),S[F]>30&&(S[F]-=60),S[F]<-30&&(S[F]+=60),S[F+2]>30&&(S[F+2]-=60),S[F+2]<-30&&(S[F+2]+=60)}ut.attributes.position.needsUpdate=!0,Yt.material.color.setScalar(.16*Math.max(.12,g.day))}g.hzT=(g.hzT||0)-J,g.hzT<=0&&(g.hzT=20,Yi())},g.setWeather=O=>{if(!ft){Et.then(()=>g.setWeather(O));return}rr(O,!1)},g.cloudStatus=()=>C.status(),g.setQuality=O=>{lt=O.clouds!=="off",lt&&(E.qualityPreset=t.Q.get("cloudq")||O.clouds,N.ck>1&&(E.clouds.minStepSize/=N.ck,E.clouds.maxRayDistance/=N.ck)),fe.enabled=lt,ne.enabled=!lt,se.shadow.mapSize.set(O.shadow,O.shadow),se.shadow.map&&(se.shadow.map.dispose(),se.shadow.map=null)},g.setQuality(w);let es=t.Q.get("nightpass")==="1";return g.render=O=>{let G=!!N.noPost;if(be&&(be.enabled=!G,_t.renderToScreen=G),G){fe.enabled=ne.enabled=ye.enabled=!1,ae.render(O);return}fe.enabled=lt&&(g.anyCloud!==!1||(g.haze||0)>2e-5),ne.enabled=!fe.enabled,ye.enabled=es||(g.night||0)>.001||(g.lampsOn||0)>.001,ae.render(O)},g.setNoPost=O=>{N.noPost=!!O},g.resize=(O,G)=>ae.setSize(O,G),g.ready=()=>ft,g}var wu="rl_wx_last",zo={clear:{t:8.3,td:-1.1,ws:3.1,wd:220,gust:5.5,slp:1021.3,vis:16093,layers:[{amount:"FEW",base:1500}],cloud:10,cloudLow:10,cloudMid:0,cloudHigh:20,precip:0,code:1,text:"Mostly Clear"},cloudy:{t:12.2,td:7.8,ws:4.6,wd:180,gust:8.2,slp:1012.4,vis:16093,layers:[{amount:"BKN",base:1200},{amount:"OVC",base:3e3}],cloud:90,cloudLow:70,cloudMid:90,cloudHigh:40,precip:0,code:3,text:"Overcast"},rain:{t:10.6,td:9.4,ws:5.7,wd:200,gust:10.3,slp:1006.8,vis:6437,layers:[{amount:"OVC",base:600}],cloud:100,cloudLow:100,cloudMid:100,cloudHigh:60,precip:2.6,code:63,text:"Rain",present:"RA"},fair:{t:16,td:6,ws:3.6,wd:210,gust:6,slp:1017,vis:16093,layers:[{amount:"SCT",base:1500}],cloud:45,cloudLow:40,cloudMid:0,cloudHigh:45,precip:0,code:2,text:"Partly Cloudy"},fog:{t:5,td:4.6,ws:.5,wd:90,gust:0,slp:1019,vis:400,layers:[{amount:"VV",base:60}],cloud:100,cloudLow:100,cloudMid:0,cloudHigh:0,precip:0,code:45,text:"Fog",present:"FG"}};function yu(t,e,r,i){let n=Object.assign({t:10,td:4,ws:2,wd:200,gust:3,slp:1015,p:1005,vis:16e3,layers:[],cloud:20,cloudLow:10,cloudMid:10,cloudHigh:10,precip:0,snow:!1,code:1,text:"",src:"none",at:0,obsTime:null,ok:{kmem:!1,om:!1}},JSON.parse(localStorage.getItem(wu)||"null")||{});n.src=n.at?"saved":"none";let a=m=>m==null?null:m/3.6;async function s(){let m=await fetch("https://api.weather.gov/stations/KMEM/observations/latest",{headers:{Accept:"application/geo+json"}});if(!m.ok)throw new Error("KMEM "+m.status);let d=(await m.json()).properties,p=N=>N&&N.value!=null?N.value:null,R=N=>Date.now()-Date.parse(N&&N.timestamp);if(!(R(d)<90*6e4)&&!r.get("wxreplay"))try{let P=((await(await fetch("https://api.weather.gov/stations/KMEM/observations?limit=5",{headers:{Accept:"application/geo+json"}})).json()).features||[]).map(E=>E.properties).filter(E=>R(E)<90*6e4).sort((E,b)=>R(E)-R(b))[0];P&&(d=P)}catch{}if(!(R(d)<90*6e4)&&!r.get("wxreplay"))throw new Error("KMEM report too old");let L=d.timestamp;if(!(d.cloudLayers||[]).length&&!String(d.rawMessage||"").trim()){L=null;try{let P=((await(await fetch("https://api.weather.gov/stations/KMEM/observations?limit=5",{headers:{Accept:"application/geo+json"}})).json()).features||[]).map(E=>E.properties).filter(E=>(E.cloudLayers||[]).length&&R(E)<90*6e4).sort((E,b)=>R(E)-R(b))[0];P&&(d=Object.assign({},d,{cloudLayers:P.cloudLayers,textDescription:d.textDescription||P.textDescription,presentWeather:(d.presentWeather||[]).length?d.presentWeather:P.presentWeather}),L=P.timestamp)}catch{}}let Q=String(d.rawMessage||"").split(/\s+RMK\b/)[0];!(d.cloudLayers||[]).length&&Q&&(d.cloudLayers=Array.from(Q.matchAll(/\b(FEW|SCT|BKN|OVC|VV)(\d{3})(?:CB|TCU)?\b/g),N=>({amount:N[1],base:{value:+N[2]*30.48}})).concat(/\b(CLR|SKC)\b/.test(Q)?[{amount:"CLR",base:{value:null}}]:[])),!(d.presentWeather||[]).length&&Q&&(d.presentWeather=Q.split(/\s+/).filter(N=>/^[-+]?(VC)?(MI|PR|BC|DR|BL|SH|TS|FZ)?(DZ|RA|SN|SG|IC|PL|GR|GS|UP|BR|FG|FU|HZ)+$/.test(N)).map(N=>({rawString:N}))),!(d.presentWeather||[]).length&&/fog/i.test(d.textDescription||"")?d.presentWeather=[{rawString:"FG"}]:!(d.presentWeather||[]).length&&/mist|haze/i.test(d.textDescription||"")&&(d.presentWeather=[{rawString:/haze/i.test(d.textDescription)?"HZ":"BR"}]);let w={obsTime:d.timestamp,text:d.textDescription||"",skyTime:L};return p(d.temperature)!=null&&(w.t=p(d.temperature)),p(d.dewpoint)!=null&&(w.td=p(d.dewpoint)),p(d.windSpeed)!=null&&(w.ws=a(p(d.windSpeed))),p(d.windDirection)!=null&&(w.wd=p(d.windDirection)),w.gust=p(d.windGust)!=null?a(p(d.windGust)):w.ws??null,p(d.seaLevelPressure)!=null?w.slp=p(d.seaLevelPressure)/100:p(d.barometricPressure)!=null&&(w.slp=p(d.barometricPressure)/100),p(d.visibility)!=null&&(w.vis=p(d.visibility)),w.layers=(d.cloudLayers||[]).map(N=>({amount:N.amount,base:N.base&&N.base.value!=null?N.base.value:null})),w.present=(d.presentWeather||[]).map(N=>N.rawString||"").join(" "),w.kmemRaw={t:w.t,td:w.td,ws:w.ws,wd:w.wd,slp:w.slp,time:d.timestamp},w}async function c(){let m=`https://api.open-meteo.com/v1/forecast?latitude=${t.toFixed(4)}&longitude=${e.toFixed(4)}&current=temperature_2m,dew_point_2m,precipitation,rain,snowfall,weather_code,cloud_cover,cloud_cover_low,cloud_cover_mid,cloud_cover_high,pressure_msl,surface_pressure,wind_speed_10m,wind_direction_10m,wind_gusts_10m,visibility,shortwave_radiation&wind_speed_unit=ms&timezone=America%2FChicago`,d=await fetch(m);if(!d.ok)throw new Error("OM "+d.status);let p=(await d.json()).current;return{omT:p.temperature_2m,omTd:p.dew_point_2m,precip:p.precipitation||0,snow:(p.snowfall||0)>0,code:p.weather_code,cloud:p.cloud_cover,cloudLow:p.cloud_cover_low,cloudMid:p.cloud_cover_mid,cloudHigh:p.cloud_cover_high,omSlp:p.pressure_msl,p:p.surface_pressure,omWs:p.wind_speed_10m,omWd:p.wind_direction_10m,omGust:p.wind_gusts_10m,omVis:p.visibility,sw:p.shortwave_radiation,omTime:p.time?p.time+":00-06:00":null}}async function u(){let m=r.get("mock");if(m&&zo[m])return Object.assign(n,zo[m],{src:"test state: "+m,at:Date.now(),ok:{kmem:!1,om:!1},p:zo[m].slp-9.6}),i(n),n;let[d,p]=await Promise.allSettled([s(),c()]),R=w=>w.status==="fulfilled",L={};if(p.status==="fulfilled"){let w=p.value;Object.assign(L,{precip:w.precip,snow:w.snow,code:w.code,cloud:w.cloud,cloudLow:w.cloudLow,cloudMid:w.cloudMid,cloudHigh:w.cloudHigh,p:w.p,sw:w.sw}),Object.assign(L,{t:w.omT,td:w.omTd,ws:w.omWs,wd:w.omWd,gust:w.omGust,slp:w.omSlp,vis:w.omVis,omTime:w.omTime}),d.status!=="fulfilled"&&Object.assign(L,{obsTime:null,skyTime:null,kmemRaw:null,layers:[],text:"",present:""})}if(d.status==="fulfilled"){let w=d.value;for(let N of["t","td","ws","wd","gust","slp","vis","obsTime","text","present","kmemRaw"])w[N]!=null&&(L[N]=w[N]);L.layers=w.layers,L.skyTime=w.skyTime??null,/RA|DZ|SN|SH|TS|PL|SG/.test(w.present||"")&&!(L.precip>0)&&(L.precip=/\+(RA|SN)|TS/.test(w.present)?4:/-(RA|SN)|DZ/.test(w.present)?.5:1.5),/SN|SG|PL/.test(w.present||"")?L.snow=!0:/RA|DZ/.test(w.present||"")&&(L.snow=!1),!/RA|DZ|SN|SH|TS|PL|SG|UP/.test(w.present||"")&&R(p)&&(L.precip=0)}let Q={kmem:d.status==="fulfilled",om:p.status==="fulfilled"};if(Q.kmem||Q.om){Object.assign(n,L,{ok:Q,at:Date.now(),src:Q.kmem&&Q.om?"KMEM + Open-Meteo":Q.kmem?"KMEM":"Open-Meteo"}),(n.p==null||!isFinite(n.p))&&(n.p=n.slp-9.6);let w={};for(let N in n)N!=="ok"&&(w[N]=n[N]);localStorage.setItem(wu,JSON.stringify(w))}else n.ok=Q,n.src=n.at?"saved (services not reachable)":"none",n.err=[d.reason&&d.reason.message,p.reason&&p.reason.message].join(" / ");return i(n),n}return{WX:n,refresh:u,start(){u(),setInterval(u,10*6e4),document.addEventListener("visibilitychange",()=>{!document.hidden&&Date.now()-n.at>10*6e4&&u()})}}}var Za=t=>t==null?null:t*1.8+32,Ee=null,ko=null,Wo=null,Cu=[],Du=[],Dt=window.Sky={};Dt.init=async t=>{let e=t.query&&t.query.get&&t.query.get("wxreplay");e&&await ep((t.base||"")+e);let r={THREE:ai,renderer:t.renderer,scene:t.scene,camera:t.camera,D:{man:{centre:{lat:t.lat,lon:t.lon}}},Q:t.query||new URLSearchParams,base:t.base||"",satColormap:t.satColormap||(t.base||"")+"data/sat_colormap.xml",quality:t.quality,ready:[]};Ee=xu(r),ko=yu(t.lat,t.lon,r.Q,i=>{Ee.setWeather(i);let n=Dt.getWeather();for(let a of Cu)try{a(n)}catch(s){console.warn(s)}}),Wo=ko.WX,ko.start(),await Promise.all(r.ready)};Dt.update=(t,e,r)=>{Ee.update(e,Wo,r,t);for(let i of Du)i.sunDirection.copy(Ee.sunECEF||i.sunDirection),i.moonDirection&&Ee.moonECEF&&i.moonDirection.copy(Ee.moonECEF)};Dt.render=t=>Ee.render(t);Dt.resize=(t,e)=>Ee.resize(t,e);Dt._setNoPost=t=>Ee&&Ee.setNoPost(t);Dt._composer=()=>Ee&&Ee.composer;Dt.setQuality=t=>Ee.setQuality(t);Dt.ready=()=>!!(Ee&&Ee.ready());Dt.onWeather=t=>Cu.push(t);Dt.getHorizonTexture=()=>Ee&&Ee.horizonTex||null;Dt.makeBackdrop=()=>{if(!Ee||!Ee.tex)return null;let t=new Tr({...Ee.tex});t.uniforms.worldToECEFMatrix.value.copy(Ee.toECEF),t.depthWrite=!1,t.depthTest=!1,Du.push(t);let e=new ai.Mesh(new ai.PlaneGeometry(2,2),t);return e.frustumCulled=!1,e.renderOrder=-1e3,e};var Jm={FEW:.19,SCT:.44,BKN:.75,OVC:1,VV:1,CLR:0,SKC:0},Ru=()=>{let t=Dt.getCloudInfo?Dt.getCloudInfo():null;return t&&t.layers?t.layers.filter(e=>(e.cover??1)>=.1).map(e=>({kind:e.kind,baseFt:e.baseFt,cover:e.cover})):[]},$m=t=>{let e=t.text||"",r=Ru().filter(i=>(i.baseFt??0)>=12e3);return r.length&&/^(clear|fair|sunny|mostly clear)$/i.test(e.trim())?"Clear below 12,000 ft; high cloud above ("+r[0].kind+")":e};Dt.getWeather=()=>{let t=Wo||{},e=t.kmemRaw,r=(t.layers||[]).filter(s=>s.amount).map(s=>({amount:s.amount,baseFt:s.base!=null?Math.round(s.base*3.281):null})),i=r.length?Math.max(...r.map(s=>Jm[s.amount]??0),(t.cloudHigh??0)/100*.5):(t.cloud??0)/100,n=t.present||"",a=/TS/.test(n)||[95,96,99].includes(t.code)?"thunder":/SN/.test(n)||t.snow?"snow":/DZ/.test(n)||[51,53,55].includes(t.code)?"drizzle":t.precip>0||/RA/.test(n)?"rain":"none";return{tempF:Za(t.t),dewF:Za(t.td),windKt:(t.ws??0)*1.944,windDir:t.wd??0,gustKt:(t.gust??t.ws??0)*1.944,pressMb:t.slp??null,stationPressMb:t.p??(t.slp!=null?t.slp-9.2:null),cloudLayers:r,cloudCover:Math.min(1,i),visibilityMi:(t.vis??16093)/1609.34,precip:(t.precip||0)/25.4,precipType:a,text:$m(t),drawnClouds:Ru(),source:t.src||"none",obsTime:t.obsTime||null,omTime:t.omTime||null,readAt:t.at||null,skyTime:t.skyTime||null,airport:e?{tempF:Za(e.t),dewF:Za(e.td),windKt:e.ws!=null?e.ws*1.944:null,windDir:e.wd,pressMb:e.slp,time:e.time}:null}};Dt.getSun=()=>{let t=Ee.skyLight.sh.coefficients[0];return{dir:Ee.sunLocal,elevationDeg:Ee.sunEl??0,day:Ee.day??1,sunColor:Ee.sun.color,skyColor:new ai.Color(t.x*.886,t.y*.886,t.z*.886),moonDir:Ee.moonLocal}};Dt.getLight=()=>Ee?{sunThrough:Ee.Tsun??1,overcast:Ee.overcast??0,woodsShade:Ee.shade??0,precip:Ee.precipKind||"none",haze:Ee.haze??0,sunEl:Ee.sunEl,night:Ee.night??0,lampsOn:Ee.lampsOn??0,moonUp:Ee.moonUp??0,moonPhase:Ee.moonPhase??0,exposure:Ee.exposure}:null;Dt.getCloudInfo=()=>Ee&&Ee.cloudStatus?Ee.cloudStatus():null;async function ep(t){let e=await(await fetch(t)).json(),r=window.fetch.bind(window),i=n=>new Response(JSON.stringify(n),{status:200,headers:{"Content-Type":"application/json"}});window.__wxReplay={gibs:e.gibs_png,note:e.note},window.fetch=(n,a)=>{let s=String(n);return s.includes("api.weather.gov")?Promise.resolve(i(e.kmem)):s.includes("api.open-meteo.com")?Promise.resolve(i(s.includes("hourly=")?e.om_levels:e.om_current)):s.includes("mesonet.agron.iastate.edu")?Promise.resolve(i(e.raob)):r(n,a)}}})();
/*! For license information please see sky.js.LEGAL.txt */
