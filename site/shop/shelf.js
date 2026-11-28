/* Expose clamped shop-card copy on hover so no text is lost. */
(function(){
  document.querySelectorAll('.pp-name, .pp-brandn, .pp-text, .pp-tip, .pp-caution').forEach(function(el){
    var t=(el.innerText||'').trim();
    if(t && !el.getAttribute('title')) el.setAttribute('title', t);
  });
})();
