// scorm-test/addon.js — version 2 (adds a reward button)
(function(){
  var C=window.CORE; if(!C)return;
  C.setVersion('version 2');
  var s=C.addonState; if(typeof s.stars!=='number') s.stars=0;
  C.box.innerHTML='';
  var p=document.createElement('p'); var b=document.createElement('button');
  b.type='button'; b.textContent='Earn a star';
  function show(){ p.textContent='Version 2: stars saved for user '+C.learnerNumber()+': '+s.stars; }
  b.addEventListener('click',function(){ s.stars++; C.save(); show(); });
  show(); C.box.appendChild(p); C.box.appendChild(b);
})();
