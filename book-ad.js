// Shows the ebook pop-up once the visitor has scrolled a little way down the page.
(function(){
  var pop=document.getElementById('bookpop');if(!pop)return;
  var KEY='bookpop-closed';
  try{if(sessionStorage.getItem(KEY))return;}catch(e){}
  function onScroll(){
    var max=document.documentElement.scrollHeight-innerHeight;
    if(max>0&&scrollY/max>=0.25){pop.classList.add('show');removeEventListener('scroll',onScroll);}
  }
  addEventListener('scroll',onScroll,{passive:true});
  document.getElementById('bookpop-x').addEventListener('click',function(){
    pop.classList.remove('show');
    try{sessionStorage.setItem(KEY,'1');}catch(e){}
  });
})();
