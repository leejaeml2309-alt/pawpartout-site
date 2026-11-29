/* Equalise Paw Shop cards to the tallest natural height, multi-column only. */
(function(){
  var grid, cards, raf, resizeTimer;
  function columns(){
    if(!grid) return 1;
    var t=getComputedStyle(grid).gridTemplateColumns;
    if(!t || t==='none') return 1;
    return t.split(' ').filter(function(s){ return s && s!=='0px'; }).length;
  }
  function clearHeights(){
    cards.forEach(function(c){ c.style.minHeight=''; });
  }
  function equalize(){
    if(!cards || !cards.length) return;
    clearHeights();
    if(columns()<2) return;
    void grid.offsetHeight;
    var max=0;
    cards.forEach(function(c){
      var h=c.getBoundingClientRect().height;
      if(h>max) max=h;
    });
    if(max<=0) return;
    var val=max+'px';
    cards.forEach(function(c){ c.style.minHeight=val; });
  }
  function schedule(){
    cancelAnimationFrame(raf);
    raf=requestAnimationFrame(function(){ requestAnimationFrame(equalize); });
  }
  function onResize(){
    clearTimeout(resizeTimer);
    resizeTimer=setTimeout(schedule, 80);
  }
  function init(){
    grid=document.querySelector('.pp-grid');
    if(!grid) return;
    cards=Array.prototype.slice.call(grid.querySelectorAll(':scope > .pp-card'));
    if(!cards.length) return;
    schedule();
    window.addEventListener('resize', onResize);
    if(document.fonts && document.fonts.ready) document.fonts.ready.then(schedule);
    cards.forEach(function(c){
      c.querySelectorAll('img').forEach(function(img){
        if(!img.complete) img.addEventListener('load', schedule);
      });
    });
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
