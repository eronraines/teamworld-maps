// Winter terminal shoots at reachable, reconstructed branch ends. Metres throughout.
window.buildWinterBuds=function(T,group,D,U){
  const positions=[],colors=[],indices=[],height=[],roots=[];
  const down=new T.Vector3(0,1,0);
  function solid(a,b,sections,tone,t){
    const d=b.clone().sub(a),axis=d.clone().normalize(),side=new T.Vector3().crossVectors(axis,Math.abs(axis.y)>.92?new T.Vector3(1,0,0):down).normalize(),across=new T.Vector3().crossVectors(axis,side);
    const start=positions.length/3;
    for(const [fraction,radius] of sections){for(let j=0;j<5;j++){const ang=j/5*Math.PI*2;
      const v=a.clone().addScaledVector(d,fraction).addScaledVector(side,radius*Math.cos(ang)).addScaledVector(across,radius*Math.sin(ang));
      positions.push(v.x,v.y,v.z);height.push(v.y-t.y);roots.push(t.x,t.z);const gain=.86+.14*fraction;colors.push(...tone.map(c=>c*gain));}}
    for(let k=1;k<sections.length;k++)for(let j=0;j<5;j++){const i=start+(k-1)*5+j,n=start+(k-1)*5+(j+1)%5;indices.push(i,n,i+5,n,n+5,i+5);}
  }
  for(const t of D.hdr.trees){
    const name=t.sp,beech=name==='American beech',poplar=name==='tulip poplar',yellow=name==='bitternut hickory',oak=name.includes('oak'),opposite=/maple|ash|buckeye|dogwood|boxelder/.test(name);
    if(!beech&&!poplar&&!yellow&&!oak&&!opposite)continue;
    const length=beech?.021:poplar?.014:yellow?.012:name.includes('buckeye')?.018:.0065;
    const radius=beech?.0019:poplar?.0048:yellow?.0028:name.includes('buckeye')?.005:.0022;
    const tone=yellow?[.58,.38,.046]:beech?[.29,.124,.052]:[.18,.086,.048];
    for(let g=t.l0;g<t.l1;g+=3){const h=D.lpos[3*g+1]*.01;if(h<.4||h>4.8)continue;
      const a=new T.Vector3(t.x+D.lpos[3*g]*.01,t.y+h,t.z+D.lpos[3*g+2]*.01),dir=new T.Vector3(D.ldir[3*g],D.ldir[3*g+1],D.ldir[3*g+2]).normalize();
      const b=a.clone().addScaledVector(dir,.085);solid(a,b,[[0,.0022],[1,.0014]],[.118,.075,.046],t);
      function bud(base,direction){solid(base,base.clone().addScaledVector(direction,length),[[0,radius*.6],[.35,radius],[.77,radius*(poplar?.82:.55)],[1,.0001]],tone,t);}
      bud(b,dir);
      const side=new T.Vector3(-dir.z,0,dir.x).normalize();
      for(let j=0;j<(oak?3:2);j++){const s=j%2===0?-1:1,base=a.clone().lerp(b,oak?.83:.36+(opposite?0:j*.27));bud(base,dir.clone().addScaledVector(side,s*.83).normalize());}
    }
  }
  if(!indices.length)return;
  const gm=new T.BufferGeometry();for(const [key,values,size] of [['position',positions,3],['color',colors,3],['hag',height,1],['rootXZ',roots,2]])gm.setAttribute(key,new T.Float32BufferAttribute(values,size));gm.setIndex(indices);gm.computeVertexNormals();
  const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.82});
  mat.onBeforeCompile=s=>{Object.assign(s.uniforms,{clock:U.time,windNow:U.wind,gustNow:U.gust});
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float hag;attribute vec2 rootXZ;uniform float clock,gustNow;uniform vec3 windNow;')
      .replace('#include <begin_vertex>',`#include <begin_vertex>
      float speed=length(windNow.xz),phase=dot(rootXZ,vec2(.033,.057))+clock*(.76+.022*min(speed,16.));
      transformed.xz+=windNow.xz/max(.01,speed)*min(speed,22.)*(.52+.28*sin(phase)+.20*gustNow*sin(phase*1.84))*(.000018*hag*hag+.004*sin(phase*2.+dot(position.xz,vec2(.22,.17))));`);};
  const mesh=new T.Mesh(gm,mat);mesh.name='Understory winter buds';mesh.receiveShadow=true;group.add(mesh);
};
