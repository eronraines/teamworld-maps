// A dated observation can constrain one nearby model tree. Missing observations
// leave the seasonal model in control. All coordinates in the request describe the park.
window.parkLeafObservations=async function(trees){
 const args=new URLSearchParams(location.search);
 if(['month','days','hour','weather'].some(k=>args.has(k)))return;
 const date=new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Chicago',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
 const query=new URLSearchParams({d1:date,d2:date,swlat:'35.141',swlng:'-89.989',nelat:'35.146',nelng:'-89.982',taxon_id:'47126',term_id:'36',photos:'true',quality_grade:'research',per_page:'100'});
 const ctl=new AbortController(),timer=setTimeout(()=>ctl.abort(),2800);
 try{
  const response=await fetch('https://api.inaturalist.org/v1/observations?'+query,{signal:ctl.signal,credentials:'omit'});if(!response.ok)return;
  const data=await response.json(),matches=new Map();
  for(const r of data.results||[]){
   if(r.observed_on!==date||r.obscured||r.captive||r.geoprivacy||!(r.positional_accuracy>0&&r.positional_accuracy<=3)||!r.geojson?.coordinates)continue;
   const [lon,lat]=r.geojson.coordinates,x=(lon+90.32)*91065.25337658597-ParkSurvey.grid.x0,z=(35.42-lat)*110570-ParkSurvey.grid.z0;
   const near=trees.filter(t=>Math.hypot(t.x-x,t.z-z)<=r.positional_accuracy+1);
   if(near.length!==1||near[0].pole||ShootProfiles[near[0].sp]?.latin!==r.taxon?.name)continue;
   const t=near[0],values=matches.get(t)||new Set();
   for(const a of r.annotations||[]){if(a.controlled_attribute_id===36&&[38,39,40].includes(a.controlled_value_id))values.add(a.controlled_value_id);}
   matches.set(t,values);
  }
  for(const [t,values] of matches){if(values.size===1)t.leafObservation=[...values][0];}
 }catch{}finally{clearTimeout(timer);}
};
