/* 4W – Christmas decorations (goes with christmas.css). Shows from 25 November to 25 December; newyear.js takes over on the 26th. */
(function(){
  var now=new Date(), m=now.getUTCMonth(), d=now.getUTCDate();
  var season=(m===10&&d>=25)||(m===11&&d<=25);
  if(!season) return;
  document.documentElement.classList.add('x4w');

  function ready(fn){document.readyState!=='loading'?fn():document.addEventListener('DOMContentLoaded',fn)}
  ready(function(){
    var nav=document.querySelector('nav');
    if(nav&&!nav.querySelector('.xg')){var g=document.createElement('div');g.className='xg';g.setAttribute('aria-hidden','true');nav.appendChild(g)}

    var gb=document.querySelector('.gbtn');
    if(gb&&!gb.querySelector('small')){gb.insertAdjacentHTML('beforeend','<small>Festive season</small>')}

    var hero=document.querySelector('header.hero');
    if(!hero) return;
    var navH=nav?nav.getBoundingClientRect().height:70;
    var deco=document.createElement('div');deco.setAttribute('aria-hidden','true');
    deco.innerHTML='<div class="xb b1"><i></i></div><div class="xb b2"><i></i></div><div class="xb b3"><i></i></div>'+
      '<p class="xmsg">Season’s Greetings<small>Christmas &amp; New Year at 4W</small></p>';
    while(deco.firstChild){var el=deco.firstChild;if(el.nodeType===1){el.setAttribute('aria-hidden','true');if(el.classList.contains('xb'))el.style.top=(navH+10)+'px'}hero.appendChild(el)}

    // light snowfall, only on the hero, paused when it is off screen or the tab is hidden
    if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var c=document.createElement('canvas');c.className='xsnow';c.setAttribute('aria-hidden','true');hero.appendChild(c);
    var x=c.getContext('2d'),W,H,dpr=Math.min(window.devicePixelRatio||1,1.5),flakes=[],run=true,vis=true,raf=0,last=0;
    function size(){W=hero.clientWidth;H=hero.clientHeight;c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);
      var n=W<700?28:60;flakes=[];for(var i=0;i<n;i++)flakes.push(mk(true))}
    function mk(any){return{x:Math.random()*W,y:any?Math.random()*H:-6,r:Math.random()*2.2+.8,s:Math.random()*.5+.35,w:Math.random()*Math.PI*2,a:Math.random()*.5+.45}}
    function draw(t){
      raf=0;if(!run||!vis)return;
      var dt=last?Math.min((t-last)/16.7,3):1;last=t;
      x.clearRect(0,0,W,H);
      for(var i=0;i<flakes.length;i++){var f=flakes[i];
        f.y+=f.s*dt;f.w+=.012*dt;f.x+=Math.sin(f.w)*.35*dt;
        if(f.y>H+6){flakes[i]=mk(false);continue}
        x.globalAlpha=f.a;x.fillStyle=f.r>2.4?'#ffe9b8':'#ffffff';x.beginPath();x.arc(f.x,f.y,f.r,0,6.283);x.fill()}
      raf=requestAnimationFrame(draw)}
    function go(){if(!raf&&run&&vis){last=0;raf=requestAnimationFrame(draw)}}
    size();go();
    var rt;window.addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(size,200)});
    document.addEventListener('visibilitychange',function(){run=!document.hidden;go()});
    if('IntersectionObserver'in window){new IntersectionObserver(function(e){vis=e[0].isIntersecting;go()}).observe(hero)}
  });
})();
