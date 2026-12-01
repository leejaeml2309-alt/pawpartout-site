(function(){
  var K='pp-lf-sheet-v1', ids=['lf-kind','lf-n','lf-breed','lf-sex','lf-col','lf-age','lf-wt','lf-chip','lf-marks','lf-seen','lf-c1','lf-c2'];
  var box=document.getElementById('lf-photo'), inp=document.getElementById('lf-photo-in');
  function save(){try{var d={};ids.forEach(function(i){d[i]=document.getElementById(i).value});localStorage.setItem(K,JSON.stringify(d))}catch(e){}}
  try{var d=JSON.parse(localStorage.getItem(K)||'{}');ids.forEach(function(i){if(d[i]!=null)document.getElementById(i).value=d[i]})}catch(e){}
  ids.forEach(function(i){document.getElementById(i).addEventListener('input',save);document.getElementById(i).addEventListener('change',save)});
  inp.addEventListener('change',function(){
    var f=inp.files&&inp.files[0]; if(!f) return;
    var r=new FileReader(); r.onload=function(){box.style.backgroundImage='url("'+r.result+'")';box.classList.add('has')}; r.readAsDataURL(f);
  });
  document.getElementById('lf-print').addEventListener('click',function(){window.print()});
  document.getElementById('lf-reset').addEventListener('click',function(){
    ids.forEach(function(i){var el=document.getElementById(i); el.value= el.tagName==='SELECT'? el.options[0].value : ''});
    box.style.backgroundImage='';box.classList.remove('has');inp.value='';try{localStorage.removeItem(K)}catch(e){}
  });
})();
