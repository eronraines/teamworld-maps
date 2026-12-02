/* Local trail shoulder. Positions include low LiDAR returns and reconstructed
   clumps on wooded ground. The CC0 scan provides branching and leaf geometry. */
window.buildJunctionBrush=async function({scene,groundY,U,tex}){
  const T=THREE,loader=new T.GLTFLoader(),root='data/junction/';
  const url=n=>window.ASSET?.[root+n]||root+n;
  const [shrubs,fallen,buf,shoulder,trunk,logRecords,midstory,shrubTaxa]=await Promise.all([
    loader.loadAsync(url('searsia_lucida.glb')),loader.loadAsync(url('dry_branches_medium_01.glb')),
    fetch(url('brush.bin')).then(r=>{if(!r.ok)throw Error('Missing junction cover');return r.arrayBuffer();}),
    fetch(url('shoulder.bin')).then(r=>{if(!r.ok)throw Error('Missing trail shoulder');return r.arrayBuffer();}),
    loader.loadAsync(url('dead_tree_trunk_02.glb')),fetch(url('logs.bin')).then(r=>{if(!r.ok)throw Error('Missing woody debris survey');return r.arrayBuffer();}),
    fetch(url('midstory.bin')).then(r=>{if(!r.ok)throw Error('Missing subcanopy survey');return r.arrayBuffer();})
    ,fetch(url('shrub-taxa.bin')).then(r=>r.arrayBuffer())
  ]);
  const xyz=new Float32Array(buf),group=new T.Group();scene.add(group);
  const stamp=new T.Object3D(),scratch=new T.Color();
  // Folded, individually oriented leaf litter where the mapped pavement meets woodland.
  const edge=new Float32Array(shoulder),blade=new T.BufferGeometry();
  blade.setAttribute('position',new T.Float32BufferAttribute([0,0,-.55,-.22,.04,-.2,-.17,.015,.16,0,0,.5,.18,.05,.12,.21,.03,-.23,0,.075,-.04],3));
  blade.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]);blade.computeVertexNormals();
  const litter=new T.InstancedMesh(blade,new T.MeshStandardMaterial({roughness:.95,side:T.DoubleSide}),edge.length/2);
  const colors=[0x72523a,0x8f6843,0x493a2b,0xa27e56,0x66533e];
  for(let i=0;i<litter.count;i++){
    const x=ParkSurvey.grid.x0+edge[i*2],z=ParkSurvey.grid.z0+edge[i*2+1];
    stamp.position.set(x,groundY(x,z)+.018,z);stamp.rotation.set(0,i*2.39996,0);stamp.scale.setScalar(.083+.073*((i*73)%79)/79);stamp.updateMatrix();
    litter.setMatrixAt(i,stamp.matrix);litter.setColorAt(i,scratch.setHex(colors[i%colors.length]));
  }
  litter.receiveShadow=true;group.add(litter);
  const logs=new Float32Array(logRecords);
  trunk.scene.traverse(piece=>{
    if(!piece.isMesh||!logs.length)return;
    const mesh=new T.InstancedMesh(piece.geometry,piece.material,logs.length/5);
    for(let i=0;i<mesh.count;i++){
      const [gx,gz,length,angle,radius]=logs.subarray(i*5,i*5+5);
      const x=ParkSurvey.grid.x0+gx,z=ParkSurvey.grid.z0+gz,dx=Math.cos(angle)*length*.4,dz=-Math.sin(angle)*length*.4;
      const slope=Math.atan2(groundY(x+dx,z+dz)-groundY(x-dx,z-dz),length*.8);
      stamp.position.set(x,groundY(x,z)+radius*.32,z);stamp.rotation.set(0,angle,slope,'YXZ');stamp.scale.set(length/4.05,radius*1.45,radius*1.72);
      stamp.updateMatrix();mesh.setMatrixAt(i,stamp.matrix);
    }
    mesh.castShadow=mesh.receiveShadow=true;group.add(mesh);
  });
  buildJunctionMidstory(group,midstory,groundY,U,tex);
  const records=Array.from({length:xyz.length/6},(_,i)=>{
    const x=ParkSurvey.grid.x0+xyz[6*i],z=ParkSurvey.grid.z0+xyz[6*i+1],h=xyz[6*i+2];
    const frac=n=>n-Math.floor(n),rand=frac(Math.sin(x*2.14+z*.413)*41378.51);
    const patch=.5+.24*Math.sin(x*.16+Math.sin(z*.24))+.26*Math.cos(z*.21+x*.09);
    return {x,z,h,width:xyz[6*i+3],depth:xyz[6*i+4],angle:xyz[6*i+5],y:groundY(x,z)-.025,rand,patch,j:i};
  });
  const guess=new Uint8Array(shrubTaxa),profiles=Object.entries(ShootProfiles),byTile=new Map(profiles.map(([name,s])=>[s.tile,{...s,name}]));
  // These outer shoots are leaf-on growth around occupied leaf-off survey cells.
  const patches=[],shootIndices=[],shootUV=[],retain=[],hints=[];
  for(const r of records){const trait=byTile.get(guess[r.j]);if(!trait)continue;
    const evergreen=/holly|cherry laurel/.test(trait.name),semi=trait.name==='Chinese privet';
    for(let k=0;k<30;k++){const a=k*2.399963+r.angle,f=(k+.5)/30,spread=Math.sqrt(Math.max(.04,1-(2*f-1)**2)),cs=Math.cos(a),sn=Math.sin(a);
      const cx=r.x+cs*r.width*.49*spread,cy=r.y+r.h*(.21+.77*f),cz=r.z+sn*r.depth*.49*spread;
      const start=patches.length/3,span=trait.span,roll=.22*Math.sin(k*8.7+r.j);
      for(const [u,v] of [[0,0],[1,0],[1,1],[0,1]]){const side=(u-.5)*span,reach=v*span;
        patches.push(cx-sn*side+cs*reach*.86,cy+side*roll+reach*.44,cz+cs*side+sn*reach*.86);
        shootUV.push((trait.tile%8+.002+u*.996)/8,(7-Math.floor(trait.tile/8)+.002+v*.996)/8);retain.push(evergreen?-1:semi&&k%3===0?-1:(k+.5)/30);hints.push(v);}
      shootIndices.push(start,start+1,start+2,start,start+2,start+3);
    }
  }
  if(patches.length){
    const gm=new T.BufferGeometry();for(const [key,val,n] of [['position',patches,3],['uv',shootUV,2],['bud',retain,1],['tip',hints,1]])gm.setAttribute(key,new T.Float32BufferAttribute(val,n));
    gm.setIndex(shootIndices);gm.computeVertexNormals();const mat=new T.MeshStandardMaterial({map:tex('data/junction/terminal-shoots.webp'),alphaTest:.28,roughness:.82,side:T.DoubleSide});
    mat.onBeforeCompile=s=>{Object.assign(s.uniforms,{leafOut:U.leaf,windNow:U.wind,clock:U.time});
      s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float tip,bud;varying float age;uniform vec3 windNow;uniform float clock;').replace('#include <begin_vertex>','#include <begin_vertex>\nage=bud;transformed.xz+=windNow.xz*.003*tip*sin(clock*1.6+position.x*.39+position.z*.19);');
      s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying float age;uniform float leafOut;').replace('#include <alphatest_fragment>','#include <alphatest_fragment>\nif(age>leafOut)discard;');};
    const mesh=new T.Mesh(gm,mat);mesh.receiveShadow=true;group.add(mesh);
  }
  function variants(asset,limit){
    return asset.scene.children.map(v=>{
      const box=new T.Box3().setFromObject(v),height=Math.max(.05,box.max.y-box.min.y);
      const pieces=[];v.traverse(o=>{
        if(!o.isMesh)return;
        const mat=o.material.clone();mat.roughness=.9;
        if(mat.name.endsWith('_leaves'))mat.onBeforeCompile=shader=>{
          shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',
            '#include <map_fragment>\n#if defined(USE_COLOR) || defined(USE_INSTANCING_COLOR) || defined(USE_COLOR_ALPHA)\nif(vColor.r>vColor.g*1.6){float lightness=dot(diffuseColor.rgb,vec3(.28,.58,.14));diffuseColor.rgb=vec3(.8,.75,.66)*sqrt(lightness); }\n#endif\n');
        };
        const mesh=new T.InstancedMesh(o.geometry,mat,limit);mesh.count=0;mesh.frustumCulled=false;mesh.receiveShadow=true;group.add(mesh);
        pieces.push({mesh,leaves:mat.name.endsWith('_leaves')});
      });return {pieces,height,width:box.max.x-box.min.x,depth:box.max.z-box.min.z};
    });
  }
  const brush=variants(shrubs,records.length),wood=variants(fallen,records.length);
  const put=(t,v,size,dead)=>{
    stamp.rotation.set(0,t.rand*55,0);stamp.position.set(t.x,t.y,t.z);if(dead)stamp.scale.setScalar(size);
    else{stamp.rotation.y=t.angle;stamp.scale.set(t.width/Math.max(.10,v.width),size,t.depth/Math.max(.10,v.depth));}
    stamp.updateMatrix();
    for(const {mesh,leaves} of v.pieces){
      if(leaves && !dead && t.rand>(.13+.42*t.patch)+(1.-(.13+.42*t.patch))*U.leaf.value)continue;
      const k=mesh.count++;mesh.setMatrixAt(k,stamp.matrix);
      if(leaves){scratch.setHex(t.rand<.045+.15*t.patch?0xacc194:U.leaf.value<.35?0xad8253:0xb4af7a);}
      else scratch.setScalar(.56+.34*t.rand);
      mesh.setColorAt(k,scratch);
    }
  };
  let lastX=Infinity,lastZ=Infinity,season=-1;
  return (x,z)=>{
    if(Math.hypot(lastX-x,lastZ-z)<3 && Math.abs(season-U.leaf.value)<.03)return;
    lastX=x;lastZ=z;season=U.leaf.value;
    for(const v of [...brush,...wood])for(const p of v.pieces)p.mesh.count=0;
    for(const t of records){
      const dist=Math.hypot(x-t.x,z-t.z);if(dist>84 || (dist>42 && t.j%2!==0) || (dist>67 && t.j%4!==0))continue;
      if(t.rand<.055 && dist<34){put(t,wood[t.j%wood.length],.45+t.rand*13,true);continue;}
      const v=brush[dist<7?0:dist<19?1:2];put(t,v,t.h/v.height,false);
    }
    for(const v of [...brush,...wood])for(const {mesh} of v.pieces){mesh.instanceMatrix.needsUpdate=true;if(mesh.instanceColor)mesh.instanceColor.needsUpdate=true;}
  };
};

// Every segment connects neighboring occupied cells or observed endpoints in a cell.
// Seasonal leaves grow along the inferred terminal shoots.
function buildJunctionMidstory(group,buffer,groundY,U,tex){
  const T=THREE,values=new Float32Array(buffer),n=values.length/8;
  const a=new T.Vector3(),b=new T.Vector3(),axis=new T.Vector3(),side=new T.Vector3(),normal=new T.Vector3(),up=new T.Vector3(0,1,0);
  const p=[],colors=[],index=[],leafPos=[],leafUv=[],leafColor=[],leafIndex=[],retention=[];
  const gx=ParkSurvey.grid.x0,gz=ParkSurvey.grid.z0;
  const lift=(v,offset)=>v.set(gx+values[offset],groundY(gx+values[offset],gz+values[offset+2])+values[offset+1],gz+values[offset+2]);
  const point=new T.Vector3(),tangent=new T.Vector3(),lateral=new T.Vector3();
  let seed=172;const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  for(let i=0;i<n;i++){
    const o=i*8;lift(a,o);lift(b,o+3);axis.subVectors(b,a).normalize();
    side.crossVectors(axis,Math.abs(axis.y)<.97?up:new T.Vector3(1,0,0)).normalize();normal.crossVectors(axis,side);
    const start=p.length/3,shade=.13+.10*rand();
    for(let k=0;k<2;k++)for(let s=0;s<5;s++){
      const theta=2*Math.PI*s/5,r=values[o+6+k];
      point.copy(k?b:a).addScaledVector(side,Math.cos(theta)*r).addScaledVector(normal,Math.sin(theta)*r);
      p.push(point.x,point.y,point.z);colors.push(shade,shade*.84,shade*.65);
    }
    for(let s=0;s<5;s++){const j=start+s,l=start+(s+1)%5;index.push(j,j+5,l,l,j+5,l+5);}
    if(values[o+7]>.003)continue;
    const patch=Math.sin(a.x*.16+Math.sin(a.z*.24))*.23+Math.cos(a.z*.21+a.x*.09)*.23+.5;
    const evergreen=rand()<.04+.13*patch,brown=rand()<.12+.22*patch;
    // A return resolves an occupied part of a shrub, while the individual shoots
    // below its sampling interval are reconstructed around the measured axis.
    const shootCount=3+Math.floor(rand()*3),reach=Math.min(.62,a.distanceTo(b)*.7);
    const attach=new T.Vector3(),shoot=new T.Vector3(),tip=new T.Vector3(),fan=new T.Vector3();
    for(let branch=0;branch<shootCount;branch++){
      const theta=branch*2.39996+rand()*.65;
      attach.copy(a).lerp(b,(branch+.5)/shootCount);
      fan.copy(side).multiplyScalar(Math.cos(theta)).addScaledVector(normal,Math.sin(theta));
      shoot.copy(axis).multiplyScalar(.28+rand()*.28).add(fan).normalize();
      tip.copy(attach).addScaledVector(shoot,reach*(.72+rand()*.7));
      // These supporting petiole-bearing twigs taper down to the bud.
      const twigStart=p.length/3;
      for(let k=0;k<2;k++)for(let ring=0;ring<3;ring++){
        const phase=ring*Math.PI*2/3,r=k?.0013:.0045;
        point.copy(k?tip:attach).addScaledVector(side,Math.cos(phase)*r).addScaledVector(normal,Math.sin(phase)*r);
        p.push(point.x,point.y,point.z);colors.push(shade,shade*.81,shade*.62);
      }
      for(let k=0;k<3;k++){const j=twigStart+k,l=twigStart+(k+1)%3;index.push(j,j+3,l,l,j+3,l+3);}
      for(let j=0;j<10;j++){
        const base=leafPos.length/3;
        point.copy(attach).lerp(tip,(j+.5)/10);
        tangent.copy(shoot).multiplyScalar(.4).addScaledVector(side,(j%2?1:-1)*(.65+rand()*.5)).addScaledVector(normal,rand()-.5);
        tangent.y-=.14+rand()*.75;tangent.normalize();lateral.crossVectors(tangent,up).normalize();
        const len=.08+.09*rand(),width=len*(.20+.11*rand()),tile=Math.floor(rand()*4),bud=evergreen?-2:brown?-1:rand();
        for(const [along,across,u,v] of [[0,0,.5,0],[.54,-1,0,.55],[.54,1,1,.55],[1,0,.5,1]]){
          leafPos.push(point.x+tangent.x*len*along+lateral.x*width*across,point.y+tangent.y*len*along+Math.abs(across)*.012,point.z+tangent.z*len*along+lateral.z*width*across);
          leafUv.push((tile+.02+.96*u)/4,v);leafColor.push(.35+.12*patch,.49+.15*patch,.18+.12*patch);retention.push(bud);
        }
        leafIndex.push(base,base+2,base+1,base+1,base+2,base+3);
      }
    }
  }
  function geometry(pos,col,idx){
    const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('color',new T.Float32BufferAttribute(col,3));geo.setIndex(idx);geo.computeVertexNormals();geo.computeBoundingSphere();return geo;
  }
  const wood=new T.Mesh(geometry(p,colors,index),new T.MeshStandardMaterial({vertexColors:true,roughness:.94,side:T.DoubleSide}));wood.receiveShadow=true;group.add(wood);
  const leaves=geometry(leafPos,leafColor,leafIndex);leaves.setAttribute('uv',new T.Float32BufferAttribute(leafUv,2));leaves.setAttribute('retention',new T.Float32BufferAttribute(retention,1));
  const material=new T.MeshStandardMaterial({map:tex('park-leaf-detail'),alphaTest:.4,side:T.DoubleSide,vertexColors:true,roughness:.88});
  material.onBeforeCompile=s=>{
    s.uniforms.leafOut=U.leaf;s.uniforms.dormancy=U.dormant;
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float retention;varying float keepLeaf;').replace('#include <begin_vertex>','#include <begin_vertex>\nkeepLeaf=retention;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying float keepLeaf;uniform float leafOut,dormancy;').replace('#include <alphatest_fragment>','#include <alphatest_fragment>\nif(keepLeaf>leafOut)discard;if(keepLeaf> -1.5)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.51,.31,.13)*sqrt(diffuseColor.g),dormancy);');
  };
  const canopy=new T.Mesh(leaves,material);canopy.receiveShadow=true;group.add(canopy);
}
