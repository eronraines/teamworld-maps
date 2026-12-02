window.ParkStand=(()=>{
function decode(buf){const dv=new DataView(buf);
  const hl = dv.getUint32(0, true); const hdr = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, hl)));
  let o = 4 + hl + ((4 - hl % 4) % 4); const N = hdr.nNodes, L = hdr.nLeaves;
  const take = (C, n) => { const a = new C(buf.slice(o, o + n * C.BYTES_PER_ELEMENT)); o += n * C.BYTES_PER_ELEMENT; return a; };
  const pos = take(Int16Array, N * 3), parent = take(Int32Array, N), rad = take(Uint16Array, N), flags = take(Uint8Array, N), light = take(Uint8Array, N);
  o += (4 - (N * 2) % 4) % 4;
  const lpos = take(Int16Array, L * 3), ldir = take(Int8Array, L * 3), llight = take(Uint8Array, L);
  const sun = take(Uint8Array, hdr.map.nx * hdr.map.nz), open = take(Uint8Array, hdr.map.nx * hdr.map.nz);
  return { hdr, pos, parent, rad, flags, light, lpos, ldir, llight, sun, open };
}
const {x0,z0}=ParkSurvey.grid;
let ready=false, group=null,leafState=null;const seasonal=[];
const covers=(x,z)=>Math.hypot(x-x0-1243,z-z0-1055)<85;
async function build({THREE:T,scene,colAdd,groundY,U,tex}){
  const file='data/junction-branches.bin',response=await fetch(window.ASSET?.[file]||file);
  if(!response.ok)throw Error('Old Forest growth data '+response.status);
  leafState=U.leaf; const D=decode(await response.arrayBuffer()),tiles=new Map(),mats=new Map();
  group=new T.Group();group.name='Old Forest – shared-light growth';group.position.set(x0,0,z0);
  const leafCheck=parkLeafObservations(D.hdr.trees);
  const shots='data/junction/canopy-shoots.bin', scan=await fetch(window.ASSET?.[shots]||shots);
  if(!scan.ok)throw Error('Canopy measurements '+scan.status);
  const sites=new Float32Array(await scan.arrayBuffer());
  for(let k=0;k<sites.length;k+=8){const tree=D.hdr.trees[sites[k]];(tree.returnShoots||=[]).push(sites.subarray(k,k+8));}
  await leafCheck;
  for(const t of D.hdr.trees){t.shoot=ShootProfiles[t.sp];
    if(t.shoot)t.atlas='data/junction/terminal-shoots.webp';
    t.y=groundY(x0+t.x,z0+t.z);t.tall=t.H;t.H=0;t.moss=[0,0];
    if(/beech/i.test(t.sp))t.form='beech';
    if(/holly|magnolia|cedar|pine|cherry laurel/i.test(t.sp))t.atlas+=':evergreen';
    else if(/oak/i.test(t.sp))t.atlas+=':oak';
    else if(/beech|hornbeam/i.test(t.sp))t.atlas+=':retained';
    if(t.leafObservation)t.atlas+=':obs'+t.leafObservation;
    const key=Math.floor(t.x/30)+','+Math.floor(t.z/30);
    if(!tiles.has(key))tiles.set(key,[]); tiles.get(key).push(t);
  }
  function add(parts,kind){
    for(const [key,v] of Object.entries(parts)){
      const tag=key.split('|')[0],id=kind==='dead'?'dead':kind+tag;
      if(!mats.has(id)){
        const look=GrownGeometry.LOOK[tag]||GrownGeometry.LOOK.hardwood;
        const atlas=tag.split(':')[0],bk=kind==='dead'?'ash':look.bark;
        const foliage=kind==='leaves';
        const mat=new T.MeshStandardMaterial(foliage?{map:tex(atlas),vertexColors:true,alphaTest:.42,side:T.DoubleSide,roughness:.82}:{map:tex(tag==='beech'?'data/junction/beech.jpg':bk==='oak'||bk==='ash'?'data/junction/bark-diff.jpg':'bk_'+bk,true,true),normalMap:tex(bk==='oak'||bk==='ash'?'data/junction/bark-nor_gl.jpg':'nb_'+bk,false,true),roughness:.96,color:kind==='dead'?0xa49a88:0xffffff});
        mat.onBeforeCompile=s=>{
          Object.assign(s.uniforms,{leafOut:U.leaf,dormant:U.dormant,windNow:U.wind,clock:U.time,gustNow:U.gust,wet:U.wet});
          s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform float wet,dormant;').replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,0.52,wet);');
          s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>
            attribute vec2 rootXZ;attribute float hag,flex;uniform float clock,gustNow;uniform vec3 windNow;
            vec2 branchMotion(vec3 p){float speed=length(windNow.xz);vec2 dir=windNow.xz/max(.01,speed);
             float phase=dot(rootXZ,vec2(.033,.057))+clock*(.76+.022*min(speed,16.));
             float force=min(speed,22.)*(.52+.28*sin(phase)+.20*gustNow*sin(phase*1.84));
             return dir*force*(.000018*pow(clamp(hag,0.,51.),2.)+.010*clamp(flex,0.,1.)*sin(phase*2.+dot(p.xz,vec2(.22,.17))));}`)
             .replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed.xz+=branchMotion(position);');
          if(foliage){
            const fraction=tag.includes(':obs40')?(tag.includes(':retained')?'.15':'0.'):tag.includes(':obs38')||tag.includes(':obs39')?'.72':tag.includes(':evergreen')?'1.0':tag.includes(':retained')?'max(.31,leafOut)':tag.includes(':oak')?'max(.055,leafOut)':'leafOut';
            s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float bud,tip;uniform float leafOut;varying float liveBud;').replace('#include <begin_vertex>','#include <begin_vertex>\nliveBud=step(bud,'+fraction+');transformed.y+=min(length(windNow.xz),16.)*.0024*tip*sin(clock*5.3+position.x*1.7+position.z*.94);');
            s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying float liveBud;').replace('#include <alphatest_fragment>','#include <alphatest_fragment>\nif(liveBud<.5)discard;'+(tag.includes(':obs39')?'diffuseColor.rgb*=vec3(1.65,.68,.28);':tag.includes(':evergreen')||tag.includes(':obs38')?'':'diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.26,.13,.055)*(.55+diffuseColor.g),dormant*.85);'));
          }
        }; mat.customProgramCacheKey=()=>id; mats.set(id,mat);
      }
      const gm=new T.BufferGeometry();for(const [name,arr,n] of [['position',v.p,3],['normal',v.n,3],['uv',v.uv,2],['rootXZ',v.c,2],['hag',v.h,1],['flex',v.s,1]])gm.setAttribute(name,new T.BufferAttribute(arr,n));
      if(kind==='leaves'){
        const bud=new Float32Array(v.t.length),tip=new Float32Array(v.t.length),cols=tag.startsWith('data/junction/terminal-shoots')?8:4;
        for(let i=0;i<bud.length;i++){const tile=v.t[i];tip[i]=v.uv[i*2+1];v.uv[i*2]=(tile%cols+.002+v.uv[i*2]*.996)/cols; v.uv[i*2+1]=(cols-1-Math.floor(tile/cols)+.002+v.uv[i*2+1]*.996)/cols;bud[i]=((Math.imul(i>>2,1664525)+1013904223)>>>0)%65521/65521;}
        gm.setAttribute('tip',new T.BufferAttribute(tip,1));gm.setAttribute('bud',new T.BufferAttribute(bud,1));gm.setAttribute('color',new T.BufferAttribute(v.col,3));
      }
      gm.setIndex(new T.BufferAttribute(v.i,1));gm.computeBoundingSphere();
      const obj=new T.Mesh(gm,mats.get(id));obj.name='Grown '+id;obj.castShadow=obj.receiveShadow=true;if(kind==='leaves'&& !tag.includes(':'))seasonal.push(obj);group.add(obj);
    }
  }
  for(const trees of tiles.values()){
    const meshes=GrownGeometry.patchGeometry(D,trees);
    add(meshes.bark,'bark');add(meshes.dead,'dead');add(meshes.leaves,'leaves');await new Promise(r=>setTimeout(r,0));
  }
  for(const t of D.hdr.trees){const x=x0+t.x,z=z0+t.z,r=t.dbh*.53;colAdd({c:1,prop:t.sp+' trunk',x,z,r,s:0},x-r,z-r,x+r,z+r);}
  buildWinterBuds(T,group,D,U);buildCloseLeaves(T,group,D,U);group.userData.treeCount=D.hdr.trees.length;scene.add(group);ready=true;
}
return {build,covers,active:()=>ready,frame:(x,z,shown)=>{if(group&&leafState)for(const m of seasonal){m.visible=leafState.value>.005;m.castShadow=leafState.value>.65;}if(group)group.visible=shown&&Math.hypot(x-x0-1243,z-z0-1055)<530;}};

})();
