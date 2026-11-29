/* Analytics-only cookie notice (no ads, no ad cookies). Informational; remembers dismissal on this device.
   Same banner as ticketsntails.com. */
(function(){
  var K='pp-cookie-ok';
  function show(){
    try{ if(localStorage.getItem(K)==='1') return; }catch(e){}
    if(!document.body) return;
    if(document.querySelector('.pp-cookie')) return;
    if(!document.getElementById('pp-cookie-style')){
      var s=document.createElement('style');
      s.id='pp-cookie-style';
      /* z-index sits above any page stacking context (the home rosace sets
         main/.vfoot to z-index:1 and composites SVG filters + mix-blend-mode). */
      s.textContent='.pp-cookie{position:fixed;z-index:2147483000;left:12px;right:12px;bottom:12px;margin:0 auto;max-width:560px;box-sizing:border-box;display:flex;align-items:center;gap:14px;padding:12px 14px 12px 18px;background:#0a1430f2;border:1px solid rgba(212,175,99,.45);color:#d7dceb;font:400 .86rem/1.45 "Inter",system-ui,sans-serif;box-shadow:0 10px 30px #0008;pointer-events:auto}.pp-cookie p{margin:0;flex:1;min-width:0}.pp-cookie button{flex:none;min-height:40px;min-width:56px;padding:0 14px;border:1px solid #d4af63;background:transparent;color:#f3d98f;font:600 .8rem/1 "Inter",system-ui,sans-serif;letter-spacing:.12em;cursor:pointer}';
      (document.head||document.documentElement).appendChild(s);
    }
    var d=document.createElement('div');
    d.className='pp-cookie';
    d.setAttribute('role','region');
    d.setAttribute('aria-label','Cookie notice');
    d.innerHTML='<p>This site uses Google Analytics cookies to count visits. No ads.</p><button type="button">OK</button>';
    d.querySelector('button').addEventListener('click',function(){
      try{ localStorage.setItem(K,'1'); }catch(e){}
      d.remove();
    });
    document.body.appendChild(d);
  }
  if(document.readyState==='loading'){
    document.addEventListener('DOMContentLoaded', show);
  } else {
    show();
  }
})();
