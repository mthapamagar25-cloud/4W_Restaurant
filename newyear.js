/* 4W – New Year theme (goes with newyear.css). Shows from 26 December to 15 January, every year, then switches itself off.
   Loaded in <head> without defer so the midnight colours are there from the first paint. */
(function(){
  // The UK is on GMT in winter, so UTC dates are London dates whatever the visitor's own time zone is.
  var now=new Date(), m=now.getUTCMonth(), d=now.getUTCDate();
  var before=m===11&&d>=26, after=m===0&&d<=15;
  if(!before&&!after) return;
  var year=now.getUTCFullYear()+(before?1:0), midnight=Date.UTC(year,0,1);
  var root=document.documentElement;
  root.classList.add('ny4w');
  var still=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;

  // "interactive" comes just before the deferred scripts run, so script.js picks the new slide up like any other.
  document.addEventListener('readystatechange',function(){
    if(document.readyState==='interactive') build();
  });

  function build(){
    var hero=document.querySelector('header.hero'), slides=document.getElementById('slides');
    var small=document.createElement('small'), bar=document.querySelector('.gbtn');
    if(bar) bar.appendChild(small);
    if(!hero||!slides) return;

    slides.querySelectorAll('.sl.on').forEach(function(s){s.classList.remove('on')});
    slides.insertAdjacentHTML('afterbegin',
      '<div class="sl on ny-slide" data-img="ny"><div class="sbg"></div><div class="stx"><p class="sk">New Year at 4W</p>'+
      '<h1><span class="ny-top"></span> <b>'+year+'</b></h1><p class="sp"></p>'+
      '<button type="button" class="pill" data-act="book">Book a Table<i>→</i></button></div></div>');
    var top=slides.querySelector('.ny-top'), sub=slides.querySelector('.ny-slide .sp');

    function words(isNew){
      top.textContent=isNew?'Happy New Year':'Here’s to';
      sub.textContent=isNew?'Start the year with good food, good company and a table at 4W':'See the year out over chargrilled steaks, seafood and cocktails';
      small.textContent=isNew?'Happy New Year':'Here’s to '+year;
    }
    words(after);
    if(before) countdown(hero,function(){words(true)});
    fireworks(hero);
  }

  function countdown(hero,done){
    var box=document.createElement('div');box.className='ny-count';box.setAttribute('role','timer');box.setAttribute('aria-label','Countdown to '+year);
    box.innerHTML=['days','hours','minutes','seconds'].map(function(n){return '<div><b></b><span>'+n+'</span></div>'}).join('');
    hero.appendChild(box);
    var cells=box.querySelectorAll('b'), names=box.querySelectorAll('span'), timer=setInterval(tick,1000);
    tick();
    function tick(){
      var s=Math.ceil((midnight-Date.now())/1000);
      if(s<=0){clearInterval(timer);box.remove();done();return}
      [Math.floor(s/86400),Math.floor(s/3600)%24,Math.floor(s/60)%60,s%60].forEach(function(v,i){
        cells[i].textContent=i?String(v).padStart(2,'0'):v;
        names[i].textContent=['day','hour','minute','second'][i]+(v===1?'':'s');
      });
    }
  }

  // Slow champagne and copper fireworks, kept to the sides so they never cross the words.
  function fireworks(hero){
    var c=document.createElement('canvas');c.className='ny-sky';c.setAttribute('aria-hidden','true');hero.appendChild(c);
    var x=c.getContext('2d'); if(!x) return;
    var W,H,dpr=Math.min(window.devicePixelRatio||1,1.5),sparks=[],raf=0,last=0,wait=0,left=true,seen=true;
    var tones=['255,236,196','233,196,120','240,170,115'];
    function size(){W=hero.clientWidth;H=hero.clientHeight;c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0)}
    function burst(){
      var phone=W<700, side=Math.random()*(phone?.2:.1)+(phone?.1:.07);
      var bx=W*(left?side:1-side), by=H*(phone?.13+Math.random()*.07:.2+Math.random()*.3);
      var tone=tones[Math.floor(Math.random()*tones.length)], n=phone?44:76, speed=(phone?1.7:3.3)*(.8+Math.random()*.4);
      left=!left;
      for(var i=0;i<n;i++){
        var a=i/n*6.283+Math.random()*.06, v=speed*(i%3?1:.6)*(.92+Math.random()*.16);
        sparks.push({x:bx,y:by,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:1,fade:.007+Math.random()*.005,tone:tone});
      }
    }
    function step(dt){
      sparks=sparks.filter(function(p){
        var drag=Math.pow(.978,dt);
        p.vx*=drag;p.vy=p.vy*drag+.011*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.life-=p.fade*dt;
        return p.life>0;
      });
    }
    function paint(){
      x.clearRect(0,0,W,H);x.lineCap='round';
      sparks.forEach(function(p){
        x.strokeStyle='rgba('+p.tone+','+(p.life*.85).toFixed(3)+')';x.lineWidth=.7+p.life*1.1;
        x.beginPath();x.moveTo(p.x,p.y);x.lineTo(p.x-p.vx*9,p.y-p.vy*9);x.stroke();
        x.fillStyle='rgba(255,248,230,'+p.life.toFixed(3)+')';
        x.beginPath();x.arc(p.x,p.y,.5+p.life*.7,0,6.283);x.fill();
      });
    }
    function frame(t){
      raf=0;if(!seen||document.hidden) return;
      var dt=last?Math.min((t-last)/16.7,3):1;last=t;
      wait-=dt;if(wait<=0){burst();wait=80+Math.random()*70}
      step(dt);paint();raf=requestAnimationFrame(frame);
    }
    function go(){if(!raf&&seen&&!document.hidden){last=0;raf=requestAnimationFrame(frame)}}
    // One still picture for people who prefer less motion.
    function photo(){sparks=[];left=true;burst();burst();for(var i=0;i<45;i++)step(1);paint()}
    size();still?photo():go();
    var rt;window.addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(function(){size();if(still)photo()},200)});
    if(still) return;
    document.addEventListener('visibilitychange',go);
    if('IntersectionObserver' in window) new IntersectionObserver(function(e){seen=e[0].isIntersecting;go()}).observe(hero);
  }
})();
