/* 4W – New Year theme (goes with newyear.css). Shows from 26 December to 15 January, every year, then switches itself off.
   Loaded in <head> without defer so the violet colours are there from the first paint. */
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

    // One composed screen instead of the everyday slides. It keeps the .sl/.sbg shape that script.js looks for.
    slides.innerHTML='<div class="sl on ny-slide" data-img="ny"><div class="sbg"></div>'+scenery()+
      '<div class="ny-stage"><div class="ny-title">'+
        '<h1><span class="ny-wel" data-t="Welcome '+year+' at 4W">Welcome '+year+' at 4W</span> <span class="ny-big" data-t="Ignite the New Year">Ignite the New Year</span></h1>'+
        '<p class="ny-sub"></p></div>'+
      '<div class="ny-count" role="timer" aria-label="Countdown to midnight on New Year’s Eve"><p>Countdown to midnight</p><div class="ny-clock"></div></div>'+
      '<div class="ny-cta"><a class="ny-gold" href="#book">Reserve Your Table</a><a class="ny-glass" href="#nye">View NYE Gala Menu</a></div>'+
      '<div class="ny-cards">'+
        card('nye','mermaid-table','<path d="M4 17h16M12 6a7 7 0 0 1 7 7v1H5v-1a7 7 0 0 1 7-7zM12 6V4M10 4h4M3 20h18"/>','5-Course NYE Tasting Menu','pink')+
        card('ck','cocktail-bar','<path d="M7 3h10l-1 7a4 4 0 0 1-8 0zM12 14v6M8.5 21h7M7.6 7h8.8"/>','Signature Cocktails & Champagne','gold')+
        card('nye','flower-lounge','<circle cx="11" cy="13" r="8"/><circle cx="11" cy="13" r="2.4"/><path d="M6.5 13A4.5 4.5 0 0 1 11 8.5M21 3v8l-4.5 3.5"/>','Midnight Live DJ & Countdown','blue')+
      '</div></div></div>';
    var extras=['sdots'].map(function(i){return document.getElementById(i)}).concat([hero.querySelector('.sarr'),hero.querySelector('.sdown')]);
    extras.forEach(function(e){if(e) e.hidden=true});

    menuLinks();
    if(before) evening(hero);
    phase(after);
    if(before) countdown(function(){phase(true)});
    sky(hero);

    // The floating booking bar would sit on top of the cards, so it waits until the opening screen has gone.
    if('IntersectionObserver' in window) new IntersectionObserver(function(e){root.classList.toggle('ny-top',e[0].isIntersecting)},{threshold:.35}).observe(hero);

    // Before midnight the page sells the night; afterwards everything about the night itself goes.
    function phase(isNew){
      root.classList.toggle('ny-after',isNew);
      slides.querySelector('.ny-sub').textContent=isNew?'Happy New Year from everyone at 4W. Come and start it with us.':'An Unforgettable Midnight Dining, Lounge & Steakhouse Experience.';
      small.textContent=isNew?'Happy New Year':'New Year at 4W';
      if(isNew){var g=slides.querySelector('.ny-glass');g.textContent='View Our Menus';g.setAttribute('href','#mpanels')}
    }
  }

  function card(to,img,icon,text,tone){
    return '<a class="ny-card '+tone+(to==='nye'?' ny-eve':'')+'" href="#'+(to==='nye'?'nye':'menus')+'"'+(to==='ck'?' data-menu="ck"':'')+'>'+
      '<img src="images/inside/'+img+'-sm.jpg" alt="" width="64" height="64"><svg viewBox="0 0 24 24" aria-hidden="true">'+icon+'</svg><b>'+text.replace('&','&amp;')+'</b></a>';
  }

  // Laser beams and metallic ribbons: plain shapes that CSS sways, so they cost very little to draw.
  function scenery(){
    var beams='';
    ['pink','blue','gold','blue','pink','gold','pink','blue'].forEach(function(t,i){beams+='<i class="'+t+' b'+(i+1)+'"></i>'});
    function ribbon(cls,path){return '<svg class="ny-ribbon '+cls+'" viewBox="0 0 300 120" aria-hidden="true"><path d="'+path+'" fill="none" stroke="url(#ny-rib)" stroke-width="7" stroke-linecap="round"/><path d="'+path+'" fill="none" stroke="#fff6d8" stroke-opacity=".7" stroke-width="1.2" transform="translate(0 -2)"/></svg>'}
    return '<div class="ny-lasers" aria-hidden="true">'+beams+'</div>'+
      '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><linearGradient id="ny-rib"><stop offset="0" stop-color="#7d4d14"/><stop offset=".18" stop-color="#ffe9ad"/><stop offset=".36" stop-color="#b57b2b"/><stop offset=".55" stop-color="#fff1c4"/><stop offset=".74" stop-color="#8f5a1b"/><stop offset=".9" stop-color="#f3cd7c"/><stop offset="1" stop-color="#7d4d14"/></linearGradient></svg>'+
      ribbon('r1','M6 60C40 6 62 6 78 50S120 112 146 60 190 8 214 54 262 108 294 52')+
      ribbon('r2','M6 40C46 100 74 96 92 54S134 10 160 56 206 110 230 66 270 24 294 62')+
      ribbon('r3','M8 70C36 20 66 22 84 64S132 104 152 58 200 16 224 60 268 96 292 46');
  }

  function menuLinks(){
    var L=[['#nye','NYE Menu',1],['#gallery','Lounge & Bar'],['#nye-dj','Live DJ',1],['#book','VIP Tables']];
    var logo=document.querySelector('nav a.logo'), phone=document.querySelector('.mnav-in');
    if(logo){
      logo.insertAdjacentHTML('beforeend','<span class="ny-word">4W <small>Restaurant</small></span>');
      logo.insertAdjacentHTML('afterend','<div class="ny-links">'+L.map(link).join('')+'</div>');
    }
    if(phone) phone.insertAdjacentHTML('afterbegin',L.map(link).join(''));
    function link(l){return '<a href="'+l[0]+'"'+(l[2]?' class="ny-eve"':'')+'>'+l[1].replace('&','&amp;')+'</a>'}
    document.addEventListener('click',function(e){
      var a=e.target.closest('[data-menu]');
      if(a&&window.bvOpenPage){e.preventDefault();window.bvOpenPage({k:a.dataset.menu})}
    });
  }

  // Details of the night, right under the opening screen.
  function evening(hero){
    hero.insertAdjacentHTML('afterend','<section class="nye ny-eve" id="nye"><p class="kick">Thursday 31 December</p><h2>New Year’s Eve at 4W</h2>'+
      '<div class="nye-grid">'+
      '<div class="pink"><h3>5-Course NYE Tasting Menu</h3><p>Five courses to see the year out. Call us for the full menu and price.</p><a href="tel:+447362061713">Call +44 7362 061713</a></div>'+
      '<div class="gold"><h3>Signature Cocktails &amp; Champagne</h3><p>4W signatures, spritzes and classics, mixed at our bar.</p><a href="#menus" data-menu="ck">See the cocktails</a></div>'+
      '<div class="blue" id="nye-dj"><h3>Midnight Live DJ &amp; Countdown</h3><p>A live DJ takes us up to midnight, then we count down to '+year+' together.</p><a href="#book">Reserve your table</a></div>'+
      '</div></section>');
  }

  function countdown(done){
    var clock=document.querySelector('.ny-clock'), timer=setInterval(tick,1000);
    clock.innerHTML='dhms'.split('').map(function(u){return '<span><b></b>'+u+'</span>'}).join('<i>:</i>');
    var cells=clock.querySelectorAll('b');
    tick();
    function tick(){
      var s=Math.ceil((midnight-Date.now())/1000);
      if(s<=0){clearInterval(timer);done();return}
      [Math.floor(s/86400),Math.floor(s/3600)%24,Math.floor(s/60)%60,s%60].forEach(function(v,i){cells[i].textContent=String(v).padStart(2,'0')});
    }
  }

  // Fireworks and falling gold confetti.
  function sky(hero){
    var c=document.createElement('canvas');c.className='ny-sky';c.setAttribute('aria-hidden','true');
    hero.querySelector('.ny-stage').insertAdjacentElement('beforebegin',c);
    var x=c.getContext('2d'); if(!x) return;
    var W,H,phone,dpr=Math.min(window.devicePixelRatio||1,1.5),sparks=[],bits=[],raf=0,last=0,wait=0,n=0,seen=true;
    var tones=['255,70,214','255,206,110','70,160,255'], golds=['#ffe7a6','#e0ab4a','#b87b28','#fff6dc'];
    function size(){
      W=hero.clientWidth;H=hero.clientHeight;phone=W<700;c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);
      bits=[];for(var i=0;i<(phone?34:80);i++) bits.push(bit(true));
    }
    function bit(any){return{x:Math.random()*W,y:any?Math.random()*H:-12,w:2+Math.random()*4,h:4+Math.random()*7,a:Math.random()*6.28,s:(Math.random()-.5)*.05,t:Math.random()*6.28,v:.35+Math.random()*.75,c:golds[Math.floor(Math.random()*4)]}}
    function burst(){
      // Upper corners, left and right in turn, clear of the headline.
      var left=n%2===0, side=phone?.08+Math.random()*.22:.06+Math.random()*.2;
      var bx=W*(left?side:1-side), by=phone?90+Math.random()*50:H*(.16+Math.random()*.2);
      var tone=tones[n%3], k=phone?80:150, speed=(phone?2.2:4.6)*(.8+Math.random()*.45);
      n++;
      for(var i=0;i<k;i++){
        var a=i/k*6.283*2+Math.random()*.08, v=speed*(i%4===0?.45:i%2?1:.75)*(.92+Math.random()*.16);
        sparks.push({x:bx,y:by,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:1,fade:.0065+Math.random()*.005,tone:tone});
      }
    }
    function step(dt){
      var drag=Math.pow(.976,dt);
      sparks=sparks.filter(function(p){
        p.vx*=drag;p.vy=p.vy*drag+.014*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.life-=p.fade*dt;
        return p.life>0;
      });
      bits.forEach(function(b,i){b.y+=b.v*dt;b.a+=b.s*dt;b.t+=.04*dt;b.x+=Math.sin(b.t*.5)*.4*dt;if(b.y>H+12) bits[i]=bit(false)});
    }
    function paint(){
      x.clearRect(0,0,W,H);
      bits.forEach(function(b){
        x.save();x.translate(b.x,b.y);x.rotate(b.a);x.scale(1,Math.cos(b.t));x.globalAlpha=.75;x.fillStyle=b.c;x.fillRect(-b.w/2,-b.h/2,b.w,b.h);x.restore();
      });
      x.globalCompositeOperation='lighter';x.lineCap='round';
      sparks.forEach(function(p){
        var tx=p.x-p.vx*10, ty=p.y-p.vy*10;
        x.strokeStyle='rgba('+p.tone+','+(p.life*.22).toFixed(3)+')';x.lineWidth=5;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(tx,ty);x.stroke();
        x.strokeStyle='rgba('+p.tone+','+(p.life*.95).toFixed(3)+')';x.lineWidth=.8+p.life;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(tx,ty);x.stroke();
        x.fillStyle='rgba(255,250,240,'+p.life.toFixed(3)+')';x.beginPath();x.arc(p.x,p.y,.6+p.life*.9,0,6.283);x.fill();
      });
      x.globalCompositeOperation='source-over';
    }
    function frame(t){
      raf=0;if(!seen||document.hidden) return;
      var dt=last?Math.min((t-last)/16.7,3):1;last=t;
      wait-=dt;if(wait<=0){burst();wait=42+Math.random()*45}
      step(dt);paint();raf=requestAnimationFrame(frame);
    }
    function go(){if(!raf&&seen&&!document.hidden){last=0;raf=requestAnimationFrame(frame)}}
    // One still picture for people who prefer less motion.
    function photo(){sparks=[];n=0;burst();burst();for(var i=0;i<40;i++)step(1);paint()}
    size();still?photo():go();
    var rt;window.addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(function(){if(W===hero.clientWidth&&H===hero.clientHeight)return;size();if(still)photo()},200)});
    if(still) return;
    document.addEventListener('visibilitychange',go);
    if('IntersectionObserver' in window) new IntersectionObserver(function(e){seen=e[0].isIntersecting;go()}).observe(hero);
  }
})();
