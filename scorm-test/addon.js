// scorm-test/addon.js — version 3 (same as 2, new label)
(function(){
  var C=window.CORE; if(!C)return;
  C.setVersion('version 3');
  var s=C.addonState; if(typeof s.stars!=='number') s.stars=0;
  C.box.innerHTML='';
  var p=document.createElement('p'); var b=document.createElement('button');
  b.type='button'; b.textContent='Earn a star';
  function show(){ p.textContent='Version 3: stars saved for user '+C.learnerNumber()+': '+s.stars; }
  b.addEventListener('click',function(){ s.stars++; C.save(); show(); });
  show(); C.box.appendChild(p); C.box.appendChild(b);
})();
