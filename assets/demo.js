(function(){
  var tabs=[].slice.call(document.querySelectorAll('.tabs [role="tab"]'));
  var box=document.querySelector('.panels'), first=true,
      still=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function sel(i,focus){
    var h0=box.offsetHeight;
    tabs.forEach(function(t,k){
      var on=k===i, p=document.getElementById(t.getAttribute('aria-controls'));
      t.setAttribute('aria-selected',on?'true':'false'); t.tabIndex=on?0:-1;
      p.classList.toggle('on',on); p.setAttribute('aria-hidden',on?'false':'true');
      if(on&&focus)t.focus();
    });
    if(first||still){first=false;box.style.height='';return;}
    var h1=box.scrollHeight; if(h0===h1)return;
    box.style.height=h0+'px'; void box.offsetHeight; box.style.height=h1+'px';
    var done=function(e){if(e.target!==box)return;box.style.height='';box.removeEventListener('transitionend',done);};
    box.addEventListener('transitionend',done);
    setTimeout(function(){box.style.height='';},400);
  }
  tabs.forEach(function(t,i){
    t.addEventListener('click',function(){sel(i)});
    t.addEventListener('keydown',function(e){
      var n=null;
      if(e.key==='ArrowRight')n=(i+1)%tabs.length;
      if(e.key==='ArrowLeft')n=(i-1+tabs.length)%tabs.length;
      if(e.key==='Home')n=0; if(e.key==='End')n=tabs.length-1;
      if(n!==null){e.preventDefault();sel(n,true);}
    });
  });
  var start=0; tabs.forEach(function(t,k){if(t.getAttribute('aria-selected')==='true')start=k});
  var h=(location.hash||'').match(/^#demo-(\d)$/); if(h)start=+h[1];
  sel(start);

  var r=document.getElementById('replay');
  if(r){
    r.setAttribute('data-stepper','');
    var st=[].slice.call(r.querySelectorAll('.step')), pos=0,
        prev=r.querySelector('.step-prev'), next=r.querySelector('.step-next'), lab=r.querySelector('.step-pos');
    function draw(){
      st.forEach(function(s,k){s.classList.toggle('seen',k<=pos)});
      prev.disabled=pos===0; next.disabled=pos===st.length-1;
      lab.textContent=(pos+1)+' / '+st.length;
    }
    prev.addEventListener('click',function(){if(pos>0){pos--;draw();}});
    next.addEventListener('click',function(){if(pos<st.length-1){pos++;draw();}});
    if(/#replay-open/.test(location.hash)){r.open=true;var m=location.hash.match(/step(\d)/);if(m)pos=Math.min(+m[1]-1,st.length-1);}
    draw();
  }
})();
