// Curved, petiole-attached leaf blades for the reachable part of the junction canopy.
window.buildCloseLeaves=function(T,group,D,U){
 const pos=[],col=[],tip=[],state=[],indices=[];
 function leaf(base,dir,length,width,shape,retention,light){
   const sideways=new T.Vector3(-dir.z,0,dir.x).normalize(),start=pos.length/3,segments=18;
   for(let j=0;j<=segments;j++){const s=j/segments;
     let w=Math.pow(Math.max(0,Math.sin(Math.PI*s)),.74)*width*.5;
     if(shape==='pawpaw')w*=.65+.65*s;
     if(shape==='lobed')w*=.67+.33*Math.cos(s*Math.PI*8);
     if(shape==='spiny')w*=.72+.28*Math.pow(.5+.5*Math.cos(s*Math.PI*10),5);
     if(shape==='tulip')w=width*.5*([.02,.32,.60,.56,.55,.52,.56,.74,.98,.87,.74,.72,.73,.78,.86,.92,.82,.66,.01][j]);
     for(const n of [-1,0,1]){
       const lengthFraction=shape==='tulip'&&s>.77?s-(1-Math.abs(n))*.18*(s-.77)/.23:s;
       const v=base.clone().addScaledVector(dir,length*lengthFraction).addScaledVector(sideways,n*w);
       v.y+=length*(.17*Math.sin(Math.PI*s)-.20*s*s)-Math.abs(n)*w*.22;
       pos.push(v.x,v.y,v.z);tip.push(s);state.push(retention);
       const gain=light*(n===0?1.13:n<0?.86:.97);col.push(.15*gain,.28*gain,.067*gain);
     }
     if(j){const k=start+j*3;indices.push(k-3,k-2,k,k,k-2,k+1,k-2,k-1,k+1,k+1,k-1,k+2);}
   }
 }
 for(const t of D.hdr.trees){
   if(!t.shoot)continue;
   const name=t.sp,shape=name==='pawpaw'?'pawpaw':name==='tulip poplar'?'tulip':name==='American holly'?'spiny':name==='white oak'?'lobed':'simple';
   if(!['pawpaw','tulip poplar','American holly','white oak','willow oak','American beech','black cherry','cherry laurel','bitternut hickory','mockernut hickory','white ash'].includes(name))continue;
   const compound=/hickory|ash/.test(name),opposite=name==='white ash';
   for(let i=t.l0;i<t.l1;i+=5){const h=D.lpos[3*i+1]*.01;if(h<.55||h>3.8)continue;
     const root=new T.Vector3(t.x+D.lpos[3*i]*.01,t.y+h,t.z+D.lpos[3*i+2]*.01),axis=new T.Vector3(D.ldir[i*3],D.ldir[i*3+1],D.ldir[i*3+2]).normalize(),side=new T.Vector3(-axis.z,0,axis.x).normalize();
     const keep=t.leafObservation===40?2:t.leafObservation===38?-2:t.leafObservation===39?-1:name==='American holly'||name==='cherry laurel'?-2:name==='American beech'&&i%3===0?-1:(i*7919%991)/991;
     for(let j=0;j<4;j++){
       const base=root.clone().addScaledVector(axis,(opposite?Math.floor(j/2)*2:j)*.030);
       const dir=axis.clone().multiplyScalar(.48).addScaledVector(side,j%2?1:-1).normalize();dir.y-=.19;dir.normalize();
       const length=t.shoot.length*(.85+.30*(i%13)/12),width=t.shoot.width;
       if(compound){for(let k=0;k<7;k++){
          const origin=base.clone().addScaledVector(dir,length*(.2+.22*Math.floor(k/2)));
          const orientation=dir.clone();if(k<6)orientation.addScaledVector(new T.Vector3(-dir.z,0,dir.x),k%2?.87:-.87).normalize();
          leaf(origin,orientation,length*.38,width*.27,'simple',keep,.74+D.llight[i]/510);
       }}else leaf(base,dir,length,width,shape,keep,.74+D.llight[i]/510);
     }
   }
 }
 if(!indices.length)return;
 const gm=new T.BufferGeometry();for(const [name,arr,size] of [['position',pos,3],['color',col,3],['tip',tip,1],['keep',state,1]])gm.setAttribute(name,new T.Float32BufferAttribute(arr,size));gm.setIndex(indices);gm.computeVertexNormals();
 const mat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.72});
 mat.onBeforeCompile=s=>{Object.assign(s.uniforms,{leafOut:U.leaf,clock:U.time,windNow:U.wind,dormancy:U.dormant});
 s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float tip,keep;varying float live;uniform vec3 windNow;uniform float clock;').replace('#include <begin_vertex>','#include <begin_vertex>\nlive=keep;float phase=clock*4.3+dot(position.xz,vec2(.27,.32));transformed.xz+=windNow.xz*.0018*tip*sin(phase);transformed.y+=min(16.,length(windNow.xz))*.0016*tip*tip*cos(phase*1.3);');
 s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying float live;uniform float leafOut,dormancy;').replace('#include <color_fragment>','#include <color_fragment>\nif(live>leafOut)discard;if(live> -1.5)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.28,.14,.055),dormancy);');};
 const m=new T.Mesh(gm,mat);m.receiveShadow=true;m.name='Leaf blades within reach';group.add(m);
};
