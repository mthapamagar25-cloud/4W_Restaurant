/* 4W – menus, booking and page behaviour */
/* photos of the restaurant (images/inside, each with a -sm copy for phones); the à la carte menu keeps the original grill photo */
const IN=n=>'images/inside/'+n+'.jpg',SM=n=>'images/inside/'+n+'-sm.jpg';
const IMG={fl:IN('dining-room'),fi:IN('autumn-lounge'),sm:IN('statue-lounge'),gr:IN('cocktail-bar'),ac:'images/grill-flame.jpg'};
const XMIMG='images/christmas-tree.jpg';
const PIC={xm:XMIMG,xe:XMIMG,st:SM('dining-arches'),sf:SM('red-lounge'),lu:SM('dining-room'),sr:SM('autumn-lounge'),ds:SM('royal-booth'),kd:SM('mermaid-table')};
const GAL=[['dining-room','The dining room'],['autumn-lounge','The autumn lounge'],['mermaid-table','Tables set for dinner'],['statue-lounge','The velvet lounge'],['cocktail-bar','The cocktail bar'],['dining-arches','Arches and wine wall'],['royal-booth','The royal booth'],['red-lounge','The red room']];
/* ===== BOOKING SYSTEM: paste the web-app URL between the quotes ===== */
const BOOKING_API='https://script.google.com/macros/s/AKfycbw5jSb4ZF1IFs9sSvEpdBhjyHKLEB6f-qnhulknNOsbyUZn3HlvBtv0JlPOl1HKCI9F/exec';
const M={
xe:{"n": "Christmas Eve Menu", "a": 38, "b": 45, "kid": 20, "u": "Festive dining at 4W. Come together, share the joy and make Christmas memories.", "s": {"Starters": [["Chestnut Velouté", "", "Silky chestnut soup, crème fraîche and toasted chestnuts.", ""], ["King Scallops", "", "Cauliflower purée and brown butter.", ""], ["Crispy Short Rib Croquettes", "", "Smoked garlic aioli and pickled shallot.", ""], ["Halloumi with Prunes", "", "Prune and clementine reduction, toasted seeds.", ""], ["Roasted Butternut Squash", "", "Whipped feta, cherry tomatoes, pistachio dukkah and herb oil.", ""]], "Main Courses": [["Traditional Roast Turkey", "", "Pigs in blankets, roast potatoes, seasonal vegetables, stuffing and gravy.", ""], ["Slow-Braised Beef Short Ribs", "", "Creamy mashed potatoes and red wine jus.", ""], ["Dry-Aged Sirloin 300g", "", "Triple-cooked chips and peppercorn sauce.", ""], ["Butterflied Sea Bass", "", "Spinach and lemon-caper butter.", ""], ["Ravioli al Tartufo", "", "Wild mushroom and ricotta ravioli, truffle cream and Parmesan.", ""]], "Desserts": [["Traditional Christmas Pudding", "", "Warm brandy sauce.", ""], ["Vanilla Cheesecake", "", "Mixed berry compote.", ""], ["Brownie", "", "Mixed forest berries.", ""]]}, "x": "Please inform our team of any allergies or dietary requirements. A discretionary 10% service charge will be added to your bill."},
xm:{"n": "Christmas Menu", "f": 95.99, "per": "person", "c": 3, "u": "Festive dining at 4W. Come together, share the joy and make Christmas memories.", "s": {"Starters": [["Chestnut Velouté", "", "Silky chestnut soup, crème fraîche and toasted chestnuts.", ""], ["King Scallops", "", "Cauliflower purée and brown butter.", ""], ["Crispy Short Rib Croquettes", "", "Smoked garlic aioli and pickled shallot.", ""], ["Halloumi with Prunes", "", "Prune and clementine reduction, toasted seeds.", ""], ["Roasted Butternut Squash", "", "Whipped feta, cherry tomatoes, pistachio dukkah and herb oil.", ""]], "Main Courses": [["Traditional Roast Turkey", "", "Pigs in blankets, roast potatoes, seasonal vegetables, stuffing and gravy.", ""], ["Slow-Braised Beef Short Ribs", "", "Creamy mashed potatoes and red wine jus.", ""], ["Dry-Aged Sirloin 300g", "", "Triple-cooked chips and peppercorn sauce.", ""], ["Butterflied Sea Bass", "", "Spinach and lemon-caper butter.", ""], ["Ravioli al Tartufo", "", "Wild mushroom and ricotta ravioli, truffle cream and Parmesan.", ""]], "Desserts": [["Traditional Christmas Pudding", "", "Warm brandy sauce.", ""], ["Vanilla Cheesecake", "", "Mixed berry compote.", ""], ["Brownie", "", "Mixed forest berries.", ""]]}, "x": "Please inform our team of any allergies or dietary requirements. A discretionary 10% service charge will be added to your bill."},
ac:{"n": "À la Carte", "s": {"To Begin": [["Halloumi with Prunes", "", "Prune & clementine reduction, toasted seeds.", "£10.70"], ["Roasted Butternut Squash (V)", "", "Whipped feta, roasted cherry tomatoes, pistachio dukkah, herb oil and fresh dill.", "£11.20"], ["Bread Basket with Butter", "", "", "£5.95"], ["Bone Marrow", "", "Caramelised onion.", "£12.00"], ["Crispy Short Rib Croquettes", "", "Slow-braised beef, smoked garlic aioli and pickled shallot.", "£13.95"], ["Mussels Marinière", "", "White wine, garlic, shallot, parsley and toasted bread.", "£15.50"], ["Cheese Croquettes", "", "Tomato marmalade.", "£9.50"], ["Crispy Fried Calamari", "", "Basil and garlic aioli.", "£11.95"]], "Seafood": [["Lobster Thermidor (half / whole)", "", "Oven-gratinated lobster, mustard cream and Parmesan.", "£36 / £69.95"], ["Jumbo Tiger Prawns Flambé", "", "Shell-on prawns, brandy, chilli, garlic, parsley and fish bisque.", "£14.95"], ["Grilled Octopus", "", "Fava purée, lemon jelly and caramelised onion.", "£12.95"], ["Grilled Salmon", "", "Broccoli, carrots and spinach.", "£21.95"], ["Butterflied Sea Bass", "", "Crisp skin, spinach and lemon-caper butter.", "£24.00"], ["King Scallops", "", "Cauliflower purée and brown butter.", "£15.95"]], "The Butcher’s Selection · Chargrilled to order. Choose your garnish from the sides.": [["Dry-Aged Sirloin 300g", "", "", "£30.00"], ["Ribeye 350g", "", "", "£38.00"], ["Fillet 300g", "", "", "£47.00"], ["Chateaubriand 500g (for two)", "", "", "£65.00"], ["T-Bone Steak 900g (for two)", "", "", "£58.00"], ["Tomahawk 1kg (for two)", "", "", "£92.00"], ["Surf & Turf", "", "300g fillet and 300g lobster.", "£64.95"], ["Add 300g lobster (shell-on)", "", "", "£29.95"]], "From the Kitchen": [["Rack of Lamb", "", "Buttery mash, spinach and red wine jus.", "£35.00"], ["Confit Duck Leg", "", "Cauliflower purée, spinach, crispy cheese croquette and duck jus.", "£25.95"], ["Slow-Braised Beef Short Ribs", "", "Creamy mashed potatoes and red wine jus.", "£26.00"]], "Pasta & Risotto": [["Ravioli al Tartufo", "", "Wild mushroom and ricotta ravioli, truffle cream and Parmesan.", "£20.00"], ["Seafood Linguine", "", "Scallops, tiger prawns, calamari and mussels in a white wine and shellfish bisque.", "£24.00"], ["Seafood Risotto", "", "Scallops, tiger prawns, calamari and mussels in a white wine and shellfish bisque.", "£24.00"]], "Salads": [["Caesar Salad", "", "Baby gem, Parmesan, sourdough croutons and Caesar dressing.", "£9.90"], ["Mozzarella Salad", "", "Cherry tomatoes, pistachios and balsamic dressing.", "£9.95"], ["Greek Salad (VG*)", "", "Tomatoes, cucumbers, onions, olives, green peppers, olive oil rusk and whipped feta.", "£9.90"]], "Sides": [["Triple-Cooked Chips", "", "", "£6.95"], ["Mash with Gravy", "", "", "£6.95"], ["Creamed Spinach", "", "", "£6.95"], ["Broccoli", "", "Pistachios and balsamic dressing.", "£6.95"]], "Steak Sauces": [["Béarnaise", "", "", "£4.50"], ["Peppercorn", "", "", "£4.50"], ["Red Wine Jus", "", "", "£4.50"]], "Kids’ Menu": [["Kids’ Steak", "", "Served with triple-cooked chips.", "£12.95"], ["Crispy Chicken Goujons", "", "Served with triple-cooked chips.", "£8.95"], ["Kids’ Pasta", "", "Creamy white sauce or tomato sauce.", "£7.95"], ["Mac & Cheese (side)", "", "", "£8.85"]]}, "x": "Please advise our team of allergies or dietary requirements before ordering. We cannot guarantee an allergen-free kitchen. Steak weights are approximate, before cooking. A discretionary 10% service charge will be added to your bill.", "u": "Dry-aged steaks · Exceptional seafood"},
st:{"n": "The Butcher’s Selection", "s": {"The Butcher’s Selection · Chargrilled to order. Choose your garnish from the sides.": [["Dry-Aged Sirloin 300g", "", "", "£30.00"], ["Ribeye 350g", "", "", "£38.00"], ["Fillet 300g", "", "", "£47.00"], ["Chateaubriand 500g (for two)", "", "", "£65.00"], ["T-Bone Steak 900g (for two)", "", "", "£58.00"], ["Tomahawk 1kg (for two)", "", "", "£92.00"]], "Surf & Turf": [["Surf & Turf", "", "300g fillet and 300g lobster.", "£64.95"], ["Add 300g lobster (shell-on)", "", "", "£29.95"]], "Sides": [["Triple-Cooked Chips", "", "", "£6.95"], ["Mash with Gravy", "", "", "£6.95"], ["Creamed Spinach", "", "", "£6.95"], ["Broccoli", "", "Pistachios and balsamic dressing.", "£6.95"]], "Steak Sauces": [["Béarnaise", "", "", "£4.50"], ["Peppercorn", "", "", "£4.50"], ["Red Wine Jus", "", "", "£4.50"]]}, "x": "Please advise our team of allergies or dietary requirements before ordering. We cannot guarantee an allergen-free kitchen. Steak weights are approximate, before cooking. A discretionary 10% service charge will be added to your bill.", "u": "Chargrilled to order. Choose your garnish from the sides."},
sf:{"n": "Seafood", "s": {"Seafood": [["Lobster Thermidor (half / whole)", "", "Oven-gratinated lobster, mustard cream and Parmesan.", "£36 / £69.95"], ["Jumbo Tiger Prawns Flambé", "", "Shell-on prawns, brandy, chilli, garlic, parsley and fish bisque.", "£14.95"], ["Grilled Octopus", "", "Fava purée, lemon jelly and caramelised onion.", "£12.95"], ["Grilled Salmon", "", "Broccoli, carrots and spinach.", "£21.95"], ["Butterflied Sea Bass", "", "Crisp skin, spinach and lemon-caper butter.", "£24.00"], ["King Scallops", "", "Cauliflower purée and brown butter.", "£15.95"]], "From the Kitchen": [["Rack of Lamb", "", "Buttery mash, spinach and red wine jus.", "£35.00"], ["Confit Duck Leg", "", "Cauliflower purée, spinach, crispy cheese croquette and duck jus.", "£25.95"], ["Slow-Braised Beef Short Ribs", "", "Creamy mashed potatoes and red wine jus.", "£26.00"]], "Pasta & Risotto": [["Ravioli al Tartufo", "", "Wild mushroom and ricotta ravioli, truffle cream and Parmesan.", "£20.00"], ["Seafood Linguine", "", "Scallops, tiger prawns, calamari and mussels in a white wine and shellfish bisque.", "£24.00"], ["Seafood Risotto", "", "Scallops, tiger prawns, calamari and mussels in a white wine and shellfish bisque.", "£24.00"]]}, "x": "Please advise our team of allergies or dietary requirements before ordering. We cannot guarantee an allergen-free kitchen. Steak weights are approximate, before cooking. A discretionary 10% service charge will be added to your bill.", "u": "Lobster thermidor, tiger prawns flambé, grilled octopus, salmon, sea bass and king scallops."},
ds:{"n": "Dessert, Coffee & Tea", "s": {"Desserts": [["Pistachio Crème Brûlée", "", "Caramelised pistachio custard.", "£7.95"], ["Lemon Cheesecake", "", "Lemon curd, buttery biscuit base, forest berries.", "£7.95"], ["Warm Apple Crumble", "", "Cinnamon apples, vanilla ice cream.", "£7.95"], ["Chocolate Mousse", "", "Silky chocolate mousse with forest berries.", "£7.95"]], "Ice Cream & Sorbet · £3.00 per scoop": [["Vanilla Ice Cream", "", "", "£3.00"], ["Chocolate Ice Cream", "", "", "£3.00"], ["Strawberry Ice Cream", "", "", "£3.00"], ["Pistachio Ice Cream", "", "", "£3.00"], ["Vegan Ice Cream", "", "", "£3.00"], ["Lemon Sorbet", "", "", "£3.00"]], "Coffee": [["Espresso", "", "", "£2.20"], ["Double Espresso", "", "", "£3.20"], ["Americano", "", "", "£3.00"], ["Cappuccino", "", "", "£3.50"], ["Flat White", "", "", "£3.50"], ["Latte", "", "", "£3.50"], ["Mocha", "", "", "£3.75"]], "Tea": [["English Breakfast", "", "", ""], ["Earl Grey", "", "", ""], ["Peppermint", "", "", ""]]}, "x": "Please advise our team of allergies or dietary requirements before ordering."},
lu:{"n": "Lunch Set Menu", "a": 24.95, "b": 29.95, "u": "Monday to Sunday · 12:00 – 17:00", "s": {"Starters": [["Cheese Croquettes", "", "Tomato marmalade.", ""], ["Crispy Fried Calamari", "", "Basil and garlic aioli.", ""], ["Mussels Marinière", "", "White wine, garlic, shallots, parsley and toasted bread.", ""], ["Greek Salad", "", "Tomatoes, cucumber, olives, peppers, onions and whipped feta.", ""], ["Bone Marrow", "", "Caramelised onions and toasted sourdough.", ""]], "Main Courses": [["Dry-Aged Sirloin Steak 200g", "", "Triple-cooked chips and peppercorn sauce.", "+£8 supplement"], ["Grilled Salmon", "", "Broccoli, carrots and spinach.", ""], ["Butterflied Sea Bass", "", "Spinach and lemon-caper butter.", ""], ["Ravioli al Tartufo", "", "Wild mushroom and ricotta ravioli, truffle cream and Parmesan.", ""], ["Confit Duck Leg", "", "Cauliflower purée, spinach and duck jus.", ""], ["Seafood Linguine", "", "Mixed seafood, white wine and shellfish bisque.", ""]], "Desserts": [["Crème Brûlée", "", "", ""], ["Cheesecake", "", "", ""], ["Chocolate Mousse", "", "", ""]]}, "x": "Please advise our team of any allergies or dietary requirements. We cannot guarantee an allergen-free kitchen. Steak weight is approximate, before cooking. A discretionary 10% service charge will be added to your bill."},
sr:{"n": "Sunday Roast Set Menu", "a": 26.95, "b": 31.95, "u": "Available every Sunday", "s": {"Starters": [["Halloumi with Prunes", "", "", ""], ["Roasted Butternut Squash", "", "", ""], ["Crispy Short Rib Croquettes", "", "", ""], ["Mussels Marinière", "", "", ""], ["Cheese Croquettes", "", "", ""], ["Crispy Fried Calamari", "", "", ""]], "Sunday Roasts · Yorkshire pudding, roast potatoes, seasonal vegetables and homemade gravy": [["Roast Sirloin of Beef", "", "", "£21.95"], ["Roast Chicken", "", "", "£19.95"], ["Roast Lamb", "", "", "£21.95"]], "Extra Sides · Not included in the set menu price": [["Cauliflower Cheese", "", "", "£7.95"], ["Mac & Cheese", "", "", "£7.95"]], "Desserts": [["Cheesecake", "", "", ""], ["Crème Brûlée", "", "", ""], ["Chocolate Mousse", "", "", ""]]}, "x": "Please inform our team of any food allergies or intolerances before ordering. We cannot guarantee an allergen-free kitchen. A discretionary 12% service charge will be added to your bill."},
kd:{"n": "Kids’ Menu", "s": {"Kids’ Menu": [["Kids’ Steak", "", "Served with triple-cooked chips.", "£12.95"], ["Crispy Chicken Goujons", "", "Served with triple-cooked chips.", "£8.95"], ["Kids’ Pasta", "", "Creamy white sauce or tomato sauce.", "£7.95"], ["Mac & Cheese (side)", "", "", "£8.85"]]}, "x": "Please advise our team of allergies or dietary requirements before ordering."},
};
const $=i=>document.getElementById(i),tabs=$('tabs'),menu=$('menu');
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const gbp=n=>'£'+Number(n).toFixed(2);
/* main menus, compiled: each group lists every dish with its price */
const G=[
 {k:'xe',n:'Christmas Eve menu',m:['xe'],i:XMIMG,t:'Festive dining on Christmas Eve: two courses £38, three courses £45, children £20.'},
 {k:'xm',n:'Christmas menu',m:['xm'],i:XMIMG,t:'Festive dining: three courses for £95.99 per person, from chestnut velouté to roast turkey and Christmas pudding.'},
 {k:'ac',n:'À la carte',m:['ac'],i:IMG.ac,t:'Starters, seafood, steaks, kitchen dishes, pasta, salads, sides, sauces and kids’ dishes. Every dish is priced.'},
 {k:'st',n:'Steaks',m:['st'],i:PIC.st,t:'Six cuts chargrilled to order, surf & turf, sides and sauces.'},
 {k:'sf',n:'Seafood',m:['sf'],i:PIC.sf,t:'Lobster thermidor, tiger prawns flambé, grilled octopus, salmon, sea bass and king scallops.'},
 {k:'lu',n:'Lunch set menu',m:['lu'],t:'Monday to Sunday, 12:00 to 17:00. Two courses £24.95, three courses £29.95.'},
 {k:'sr',n:'Sunday roast',m:['sr'],t:'Every Sunday. Roast beef, chicken or lamb with all the trimmings. Two courses £26.95, three courses £31.95.'},
 {k:'ds',n:'Desserts & coffee',m:['ds'],t:'Pistachio crème brûlée, lemon cheesecake, apple crumble and chocolate mousse, with coffee and tea.'},
 {k:'kd',n:'Kids’ menu',m:['kd'],t:'Kids’ steak, crispy chicken goujons and kids’ pasta, plus mac & cheese on the side.'}
];
function price(k,m,sec,d){
 if(d[3])return `<em>${d[3]}</em>`;
 const sp=(sec.match(/£\d+(\.\d+)?/)||[])[0];
 if(sp)return `<em>${sp}</em>`;
 return '';
 return '';
}
function head(m){
 const pr=m.a?`<div class="price">2 courses ${gbp(m.a)}<span>3 courses ${gbp(m.b)}</span>${m.kid?`<span>Children ${gbp(m.kid)}</span>`:''}</div>`:m.f?`<div class="price">${gbp(m.f)}<span>per ${m.per||(m.kid?'adult':'head')}${m.c?' · '+m.c+' courses':''}</span>${m.kid?`<span>${gbp(m.kid)} per child</span>`:''}${m.dep?`<span class="dep">${gbp(m.dep)} deposit</span>`:''}</div>`:'';
 return `<header class="mh2"><h3>${esc(m.n)}</h3>${pr}${m.u?`<p>${esc(m.u)}</p>`:''}</header>`;
}
let FLT='',CUR='ac';
function body(k,m){
 const ok=x=>!FLT||x[1].includes(FLT),cs=Object.keys(m.s).filter(s=>m.s[s].some(ok));
 if(!cs.length)return '<p class="none">No dishes on this menu match the filter.</p>';
 return '<div class="acc">'+cs.map(s=>{const[a,b]=s.split(' · '),sig=/Butcher/.test(s),it=m.s[s].filter(ok);
  return `<div class="sec${sig?' sig':''}"><button type="button" class="sh" aria-expanded="false" onclick="tog(this)"><span class="st">${sig?'★ ':''}${esc(a)}${b?`<span>${esc(b)}</span>`:''}</span><span class="cnt">${it.length} dish${it.length>1?'es':''}</span><i class="chev" aria-hidden="true"></i></button><div class="sb"><div class="si"><div class="in">`+
   it.map((d,i)=>`<div class="dish" style="--i:${i}"><b><span class="nm">${esc(d[0])}${d[1]?`<small>${d[1]}</small>`:''}</span><i class="dots"></i>${price(k,m,s,d)}</b>${d[2]?`<p>${esc(d[2])}</p>`:''}</div>`).join('')+'</div></div></div></div>'}).join('')+
  '</div>'+(m.x?`<p class="note">${esc(m.x)}</p>`:'');
}
function tog(btn){const sec=btn.parentElement,open=!sec.classList.contains('open');
 sec.closest('.carte').querySelectorAll('.sec.open').forEach(o=>{if(o!==sec){o.classList.remove('open');o.firstElementChild.setAttribute('aria-expanded','false')}});
 sec.classList.toggle('open',open);btn.setAttribute('aria-expanded',open);
 if(open)setTimeout(()=>{const r=btn.getBoundingClientRect();if(r.top<70||r.top>innerHeight*.6)scrollTo({top:r.top+scrollY-84,behavior:'smooth'})},320);
}
function openMenu(k){$('mcards').hidden=true;$('mintro').hidden=true;$('mback').hidden=false;tabs.hidden=false;menu.hidden=false;show(k);
 setTimeout(()=>scrollTo({top:$('menus').getBoundingClientRect().top+scrollY-70,behavior:'smooth'}),30);}
function closeMenus(){$('mcards').hidden=false;$('mintro').hidden=false;$('mback').hidden=true;tabs.hidden=true;menu.hidden=true;
 scrollTo({top:$('menus').getBoundingClientRect().top+scrollY-70,behavior:'smooth'});}
function setF(f){FLT=f;show(CUR)}
function show(k){
 const g=G.find(x=>x.k===k)||G[0];CUR=g.k;
 [...tabs.children].forEach(b=>b.setAttribute('aria-selected',b.dataset.k==g.k));
 let h=`<div class="mhero${g.i?'':' n'}">${g.i?`<img src="${g.i}" alt="${g.n}">`:''}<div><h3>${g.n}</h3><p>${g.t}</p></div></div>`;
 if(g.m.length>1)h+='<div class="chips">'+g.m.map(id=>`<button type="button" onclick="document.getElementById('mn-${id}').scrollIntoView({behavior:'smooth'})">${esc(M[id].n)}</button>`).join('')+'</div>';
 h+=g.m.map(id=>`<article class="carte" id="mn-${id}">${head(M[id])}<p class="hint">Tap a section to see its dishes</p>${body(id,M[id])}</article>`).join('');
 menu.innerHTML=h;
 const xmas=g.k==='xm'||g.k==='xe';menu.classList.toggle('xmas-on',xmas);
 if(xmas)xmasDress(menu);
}
/* Christmas menu: lights garland, holly corners, snowfall and a greeting */
function xmasDress(root){
 const c=root.querySelector('.carte');if(!c)return;
 const holly='<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M30 34c-6-2-10-8-9-15 4 2 7 1 9-2 1 5 5 7 9 6-1 6-4 10-9 11z" fill="#2f6b3a"/><path d="M34 34c4-5 11-7 17-4-3 3-3 6-1 9-5 0-8 3-8 7-5-3-8-7-8-12z" fill="#24582f"/><circle cx="30" cy="37" r="4" fill="#c8202f"/><circle cx="37" cy="39" r="3.6" fill="#d52b3a"/><circle cx="33" cy="43" r="3.4" fill="#b51a28"/></svg>';
 c.insertAdjacentHTML('afterbegin','<div class="xlights" aria-hidden="true">'+Array.from({length:22},(_,i)=>`<i style="--d:${(i%5)*.35}s"></i>`).join('')+'</div><span class="xholly tl">'+holly+'</span><span class="xholly tr">'+holly+'</span><span class="xholly bl">'+holly+'</span><span class="xholly br">'+holly+'</span><div class="snow xsnow" aria-hidden="true"></div>');
 const h=c.querySelector('.mh2');if(h)h.insertAdjacentHTML('afterbegin','<p class="xgreet">✦ Merry Christmas from 4W ✦</p>');
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){let f='';for(let i=0;i<40;i++)f+=`<i class="${i%5?'':'g'}" style="--x:${(Math.random()*100).toFixed(1)}%;--s:${(2+Math.random()*3.5).toFixed(1)}px;--o:${(.35+Math.random()*.5).toFixed(2)};--t:${(9+Math.random()*9).toFixed(1)}s;--d:-${(Math.random()*16).toFixed(1)}s;--w:${(Math.random()*60-30).toFixed(0)}px"></i>`;c.querySelector('.xsnow').innerHTML=f}
}
tabs.innerHTML='';
G.forEach(g=>{const b=document.createElement('button');b.type='button';b.setAttribute('role','tab');b.dataset.k=g.k;b.textContent=g.n;b.onclick=()=>show(g.k);tabs.append(b)});
$('gal').innerHTML=GAL.map(([k,c],i)=>`<figure><img src="${SM(k)}" srcset="${SM(k)} 680w, ${IN(k)} 1280w" sizes="${i?'(max-width:860px) 78vw, 25vw':'(max-width:860px) 78vw, 50vw'}" data-full="${IN(k)}" alt="${c} at 4W" loading="lazy" decoding="async"><figcaption>${c}</figcaption></figure>`).join('');
tabs.hidden=true;menu.hidden=true;
$('mcards').innerHTML=G.map(g=>{const ps=g.m.map(id=>M[id]).filter(m=>m.a||m.f).map(m=>m.a||m.f);
 const nd=g.m.reduce((t,id)=>t+Object.values(M[id].s).reduce((a,x)=>a+x.length,0),0),ns=g.m.reduce((t,id)=>t+Object.keys(M[id].s).length,0);
 return `<button type="button" onclick="openMenu('${g.k}')">${g.i?`<img src="${g.i}" alt="" loading="lazy">`:''}<span class="mc"><b>${g.n}</b>${g.t}<em>${ps.length?'From '+gbp(Math.min(...ps)):'Priced per dish'}</em><span class="go">${ns} sections · ${nd} dishes <i>Open menu →</i></span></span></button>`}).join('');
/* ---------- Booking: talks to the 4W Google Sheets booking system (see setup guide) ---------- */
const DEMO=!/^https:\/\/script\.google(usercontent)?\.com\//.test(BOOKING_API);
const isoLocal=d=>new Date(d.getTime()-d.getTimezoneOffset()*6e4).toISOString().slice(0,10);
const today=isoLocal(new Date()),lastDay=isoLocal(new Date(Date.now()+180*864e5)),maxParty=20;
const TIMES=[];for(let m=12*60;m<=21*60+30;m+=30)TIMES.push(String(m/60|0).padStart(2,'0')+':'+String(m%60).padStart(2,'0'));
$('g').innerHTML=Array.from({length:maxParty},(_,i)=>`<option value="${i+1}">${i+1} guest${i?'s':''}</option>`).join('')+`<option value="${maxParty+1}">More than ${maxParty}</option>`;
$('g').value='2';$('d').min=today;$('d').max=lastDay;$('d').value=today;
const slotsEl=$('slots');let reqNo=0,sending=false;
const niceDate=d=>new Date(d+'T12:00:00').toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'});
const note=t=>{slotsEl.innerHTML='';const s=document.createElement('span');s.className='slotnote';s.textContent=t;slotsEl.append(s)};
async function api(params,body){const url=BOOKING_API+(params?'?'+new URLSearchParams(params):'');
 const res=await fetch(url,body?{method:'POST',body:JSON.stringify(body)}:{});if(!res.ok)throw new Error('HTTP '+res.status);return res.json()}
async function loadSlots(){const d=$('d').value,g=+$('g').value,prev=$('tm').value,my=++reqNo;
 $('slothead').textContent=d?`Arrival times · ${niceDate(d)} · ${g>maxParty?maxParty+'+':g} guest${g>1?'s':''}`:'Arrival times';
 $('tm').value='';$('avail').textContent='';paint();
 if(!d){note('Choose a date first.');return}
 if(g>maxParty){note(`For more than ${maxParty} guests, please contact us and we will plan it with you.`);return}
 let list;
 if(DEMO){const now=new Date(),nowM=now.getHours()*60+now.getMinutes();list=TIMES.filter(t=>d!==today||(+t.slice(0,2)*60+ +t.slice(3))>nowM+30)}
 else{slotsEl.classList.add('loading');$('avail').textContent='Checking availability…';
  try{const r=await api({action:'availability',date:d,guests:g});if(my!==reqNo)return;
   if(!r.ok)throw new Error(r.message||'error');
   if(r.closed){note(r.closed);$('avail').textContent='';return}
   if(r.large){note(r.large);$('avail').textContent='';return}
   list=r.slots}
  catch(e){if(my!==reqNo)return;note('We could not check live availability. Please try again in a moment, or contact us.');$('avail').textContent='';return}
  finally{if(my===reqNo)slotsEl.classList.remove('loading')}}
 slotsEl.innerHTML='';
 if(!list.length){note(d===today?'No more times today. Please choose another date.':`Sorry, we are fully booked for ${g} guest${g>1?'s':''} on this day. Please try another date.`);$('avail').textContent='';return}
 list.forEach(t=>{const b=document.createElement('button');b.type='button';b.className='slot';b.textContent=t;b.setAttribute('aria-pressed','false');
  b.onclick=()=>{$('tm').value=t;paint();if(matchMedia('(max-width:860px)').matches){const s=$('st3');s&&s.scrollIntoView({behavior:'smooth',block:'start'})}};slotsEl.append(b)});
 if(prev&&list.includes(prev))$('tm').value=prev;
 $('avail').textContent=DEMO?'Demo mode: the booking system is not connected yet.':`${list.length} arrival time${list.length>1?'s':''} available.`;
 paint()}
function paint(){const t=$('tm').value,g=+$('g').value;
 [...slotsEl.querySelectorAll('.slot')].forEach(b=>b.setAttribute('aria-pressed',String(b.textContent===t)));
 $('sum').innerHTML=t?`<b>${niceDate($('d').value)}</b> · arriving <b>${t}</b> · ${g} guest${g>1?'s':''}`:'Choose an arrival time.'}
function upd(){loadSlots()}
$('d').onchange=upd;$('g').onchange=loadSlots;loadSlots();
async function go(e){e.preventDefault();const m=$('msg'),btn=$('sbtn');m.textContent='';if(sending)return false;
 const g=+$('g').value;
 if(g>maxParty){m.textContent=`For more than ${maxParty} guests, please contact us to book.`;return false}
 if(!$('tm').value){m.textContent='Choose an arrival time.';$('slots').scrollIntoView({behavior:'smooth',block:'center'});return false}
 for(const i of['n','p','e'])if(!$(i).value.trim()){m.textContent='Please add your name, phone and email.';$(i).focus();return false}
 if($('p').value.replace(/\D/g,'').length<7){m.textContent='Enter a valid phone number.';$('p').focus();return false}
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test($('e').value.trim())){m.textContent='Enter a valid email address.';$('e').focus();return false}
 const data={action:'book',date:$('d').value,time:$('tm').value,guests:g,name:$('n').value.trim(),phone:$('p').value.trim(),email:$('e').value.trim(),notes:$('x').value.trim(),website:$('hp').value};
 let res;
 if(DEMO){res={ok:true,ref:'DEMO-'+Math.random().toString(36).slice(2,6).toUpperCase(),status:g>=9?'To confirm':'Confirmed',demo:true}}
 else{sending=true;btn.disabled=true;btn.textContent='Sending your booking…';
  try{res=await api(null,data)}catch(err){res={ok:false,message:'We could not reach our booking system. Please check your connection and try again.'}}
  sending=false;btn.disabled=false;btn.textContent='Book a table'}
 if(!res.ok){m.textContent=res.message||'Something went wrong. Please try again.';if(res.error==='taken'){loadSlots();$('slots').scrollIntoView({behavior:'smooth',block:'center'})}return false}
 const dd=new Date(data.date+'T12:00:00').toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
 const e2=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
 $('okh').textContent=res.status==='Confirmed'?'Thank you, your table is booked':'Thank you, your request is in';
 $('okp').textContent=res.demo?'Demo mode: the booking system is not connected yet, so this booking was not sent.':
  res.status==='Confirmed'?`A confirmation has been sent to ${data.email}.`:`We have sent the details to ${data.email}. As this is a larger group, our team will contact you to confirm your table.`;
 $('det').innerHTML=`<dt>Reference</dt><dd>${e2(res.ref)}</dd><dt>Status</dt><dd>${e2(res.status)}</dd><dt>When</dt><dd>${dd}, ${e2(data.time)}</dd><dt>Party</dt><dd>${g} guest${g>1?'s':''}</dd><dt>Name</dt><dd>${e2(data.name)}</dd>`;
 $('f').style.display='none';$('ok').style.display='block';$('ok').scrollIntoView({behavior:'smooth',block:'center'});return false}

/* 4W – enhancement layer. Load with <script src="enhance.js" defer>. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  document.documentElement.classList.add('js');
  const make = (tag, attrs = {}, html = '') => Object.assign(document.createElement(tag), attrs, { innerHTML: html });

  /* scroll progress, sticky-nav state, back-to-top, active nav link */
  const bar = make('div', { id: 'bv-progress' });
  const top = make('button', { id: 'bv-top', ariaLabel: 'Back to top' }, '&#8593;');
  document.body.append(bar, top);
  top.onclick = () => scrollTo({ top: 0 });
  const nav = $('nav');
  const links = $$('nav a[href^="#"]').filter(a => a.getAttribute('href').length > 1);
  const targets = links.map(a => $(a.getAttribute('href'))).filter(Boolean);
  let tick = false;
  const onScroll = () => {
    if (tick) return; tick = true;
    requestAnimationFrame(() => {
      const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
      nav && nav.classList.toggle('bv-scrolled', y > 40);
      top.classList.toggle('show', y > 700);
      let cur = null;
      targets.forEach(t => { if (t.getBoundingClientRect().top < innerHeight * 0.4) cur = t.id; });
      links.forEach(a => a.classList.toggle('bv-on', a.getAttribute('href') === '#' + cur));
      tick = false;
    });
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* smooth anchor scrolling, offset for the sticky nav */
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || a.getAttribute('href').length < 2) return;
    const t = $(a.getAttribute('href'));
    if (!t) return;
    e.preventDefault();
    const off = (nav ? nav.offsetHeight : 0) + 8;
    scrollTo({ top: t.getBoundingClientRect().top + scrollY - off });
    history.replaceState(null, '', a.getAttribute('href'));
  });

  /* scroll reveal with gentle stagger */
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('bv-in'); io.unobserve(e.target); }
  }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }) : null;
  const reveal = (sel, step = 0.07) => $$(sel).forEach((el, i) => {
    if (el.classList.contains('bv-rv')) return;
    el.classList.add('bv-rv'); el.style.setProperty('--d', (i % 6) * step + 's');
    io ? io.observe(el) : el.classList.add('bv-in');
  });
  reveal('.concept .facts > *'); reveal('.gal img', 0.09); reveal('.mcards > *');
  reveal('.panel'); reveal('.plan'); reveal('.band > *');

  /* failsafe: never leave content hidden if observers misbehave (e.g. in-app browsers) */
  setTimeout(() => $$('.bv-rv').forEach(el => el.classList.add('bv-in')), 2500);
  addEventListener('pageshow', () => $$('.bv-rv').forEach(el => el.classList.add('bv-in')));

  /* menu panel: fade in on every tab / filter change, re-reveal new dishes */
  const menu = $('#menu');
  if (menu) {
    let busy = false;
    new MutationObserver(() => {
      if (busy) return; busy = true;
      menu.classList.remove('bv-swap'); void menu.offsetWidth; menu.classList.add('bv-swap');
      setTimeout(() => { busy = false; }, 60);
    }).observe(menu, { childList: true });
  }

  /* gallery lightbox: tap to open, swipe or arrows to browse, Esc / tap outside to close */
  const imgs = $$('#gal img');
  if (imgs.length) {
    const lb = make('div', { id: 'bv-lb', role: 'dialog', ariaLabel: 'Photo viewer' },
      '<button id="bv-x" aria-label="Close">&times;</button><button id="bv-p" aria-label="Previous">&#8249;</button>' +
      '<img alt=""><button id="bv-n" aria-label="Next">&#8250;</button><div id="bv-c"></div>');
    document.body.append(lb);
    const pic = $('img', lb), count = $('#bv-c', lb);
    let i = 0;
    const show = n => {
      i = (n + imgs.length) % imgs.length;
      pic.src = imgs[i].dataset.full || imgs[i].currentSrc || imgs[i].src; pic.alt = imgs[i].alt || '';
      count.textContent = `${i + 1} / ${imgs.length}`;
    };
    const open = n => { show(n); lb.classList.add('open'); document.body.style.overflow = 'hidden'; };
    const close = () => { lb.classList.remove('open'); document.body.style.overflow = ''; };
    imgs.forEach((im, n) => im.addEventListener('click', () => open(n)));
    $('#bv-x', lb).onclick = close;
    $('#bv-p', lb).onclick = () => show(i - 1);
    $('#bv-n', lb).onclick = () => show(i + 1);
    lb.addEventListener('click', e => { if (e.target === lb) close(); });
    addEventListener('keydown', e => {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') show(i - 1);
      if (e.key === 'ArrowRight') show(i + 1);
    });
    let sx = 0;
    lb.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', e => {
      const dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 50) show(i + (dx < 0 ? 1 : -1));
    }, { passive: true });
  }

  /* hero: soft parallax on the glow (skipped for reduced motion) */
  const hero = $('.hero');
  if (hero && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    addEventListener('scroll', () => {
      if (scrollY < innerHeight) hero.style.backgroundPositionY = scrollY * 0.25 + 'px';
    }, { passive: true });
  }
})();

/* ---------- Phone helpers: menu drawer, bottom bar, booking layout, auto table pick ---------- */
(()=>{
 const $=i=>document.getElementById(i),mq=matchMedia('(max-width:860px)');
 const burger=$('burger'),mnav=$('mnav'),mbar=$('mbar');
 const setNav=o=>{if(!burger)return;burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Close menu':'Open menu');mnav.hidden=!o;document.body.classList.toggle('navopen',o);mbar&&mbar.classList.toggle('hide',o)};
 if(burger){burger.onclick=()=>setNav(burger.getAttribute('aria-expanded')!=='true');
  mnav.addEventListener('click',e=>{if(e.target.closest('a'))setNav(false)});
  addEventListener('keydown',e=>{if(e.key==='Escape')setNav(false)});}
 /* hide the bottom bar while typing, so it never sits on top of the keyboard */
 if(mbar){document.addEventListener('focusin',e=>{if(e.target.matches('input,select,textarea'))mbar.classList.add('hide')});
  document.addEventListener('focusout',()=>setTimeout(()=>{if(!document.activeElement||!document.activeElement.matches('input,select,textarea'))mbar.classList.remove('hide')},150));}
 /* bottom bar "Menus" opens the menu cards */
 if(mbar&&mbar.querySelector('a[href="#menus"]'))mbar.querySelector('a[href="#menus"]').addEventListener('click',()=>{if(typeof closeMenus==='function'&&$('mcards').hidden)closeMenus()});
 /* gallery hint on phones */
 const gal=$('gal');if(gal&&!$('galhint')){const h=document.createElement('p');h.id='galhint';h.className='gal-hint';h.textContent='Swipe to see more →';h.hidden=!mq.matches;gal.after(h)}
 /* booking: on phones put the arrival times between "when" and "your details" */
 const pw=$('planwrap'),home=pw&&pw.parentElement,st3=$('st3');
 const place=()=>{if(!pw||!st3)return;
  if(mq.matches){if(pw.parentElement!==st3.parentElement)st3.before(pw)}
  else if(pw.parentElement!==home)home.prepend(pw);
  const gh=$('galhint');if(gh)gh.hidden=!mq.matches};
 place();mq.addEventListener?mq.addEventListener('change',place):mq.addListener(place);
})();
/* ---------- booking pop-up while scrolling ---------- */
(()=>{
 const $=i=>document.getElementById(i);
 const go=(o={})=>{if(o.date){$('d').value=o.date}if(o.guests){$('g').value=String(Math.min(o.guests,maxParty+1))}upd();
  const t=$('book');scrollTo({top:t.getBoundingClientRect().top+scrollY-70,behavior:'smooth'})};
 window.bvBook=go;
 const pop=$('bkpop');if(!pop)return;
 let shut=false;try{shut=sessionStorage.getItem('w4pop')==='x'}catch(e){}
 const bd=$('bkd'),bg=$('bkg');
 bg.innerHTML=Array.from({length:12},(_,i)=>`<option value="${i+1}">${i+1} guest${i?'s':''}</option>`).join('')+'<option value="13">13+ guests</option>';bg.value='2';
 bd.min=$('d').min;bd.max=$('d').max;bd.value=$('d').value;
 const hide=(perm)=>{if(pop.hidden)return;pop.classList.add('out');setTimeout(()=>{pop.hidden=true;pop.classList.remove('out')},280);if(perm){shut=true;try{sessionStorage.setItem('w4pop','x')}catch(e){}}};
 $('bkx').onclick=()=>hide(true);
 $('bkgo').onclick=()=>{hide(true);go({date:bd.value,guests:+bg.value})};
 const book=$('book');let raf=0;
 const check=()=>{raf=0;if(shut)return;
  const r=book.getBoundingClientRect(),inBook=r.top<innerHeight&&r.bottom>0;
  const gal=$('gallery');const past=gal?gal.getBoundingClientRect().top<innerHeight*.5:scrollY>1200;
  if(document.body.classList.contains('mpage')){hide(false);return}
  const navOpen=document.body.classList.contains('navopen'),lb=document.querySelector('#bv-lb.open');
  const typing=document.activeElement&&document.activeElement.matches('input,select,textarea')&&!pop.contains(document.activeElement);
  if(past&&!inBook&&!navOpen&&!lb&&!typing){if(pop.hidden)pop.hidden=false}
  else if(!pop.contains(document.activeElement))hide(false)};
 addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(check)},{passive:true});
})();

/* the six cuts in the Butcher's Selection band */
document.getElementById('cuts').innerHTML=M.st.s[Object.keys(M.st.s)[0]].map(d=>{const m=d[0].match(/^(.*?)\s(\d+(?:g|kg))\s?(\(for two\))?$/);
 return `<div><b>${m?m[1]:d[0]}<em class="cutp">${d[3]}</em></b><span>${m?m[2]:''}${m&&m[3]?' · for two':''}</span></div>`}).join('');

/* ================= Slider, stacked menu panels, page wipe (2026 redesign) ================= */
(()=>{
 const $=i=>document.getElementById(i),RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
 /* --- hero slider: crossfade + slow zoom, dots, arrows, swipe, autoplay --- */
 const sl=[...document.querySelectorAll('#slides .sl')],dots=$('sdots');let cur=0,timer=0;
 sl.forEach((s,i)=>{s.querySelector('.sbg').style.backgroundImage=`url(${IMG[s.dataset.img]})`;
  const d=document.createElement('button');d.type='button';d.setAttribute('aria-label','Slide '+(i+1));d.onclick=()=>{show(i);restart()};dots.append(d)});
 function show(i){cur=(i+sl.length)%sl.length;sl.forEach((s,k)=>s.classList.toggle('on',k===cur));[...dots.children].forEach((d,k)=>d.setAttribute('aria-selected',k===cur))}
 const restart=()=>{clearInterval(timer);if(!RM)timer=setInterval(()=>show(cur+1),5500)};
 $('sprev').onclick=()=>{show(cur-1);restart()};$('snext').onclick=()=>{show(cur+1);restart()};
 let sx=0;const hero=$('top');hero.addEventListener('touchstart',e=>{sx=e.touches[0].clientX},{passive:true});
 hero.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>45){show(cur+(dx<0?1:-1));restart()}},{passive:true});
 show(0);restart();
 document.querySelectorAll('.pill[data-act]').forEach(b=>b.onclick=()=>{const a=b.dataset.act;
  if(a==='book')bvBook({});
  else if(a==='menus')scrollTo({top:$('mpanels').offsetTop-60,behavior:'smooth'});
  else if(a==='steak')openPage({k:'st'});
  else if(a==='sea')openPage({k:'sf'})});

 /* --- page wipe (olive fade like a page change) --- */
 const wipe=$('wipe');
 const wipeTo=fn=>{if(RM){fn();return}wipe.classList.add('on');setTimeout(()=>{fn();setTimeout(()=>wipe.classList.remove('on'),120)},420)};

 /* --- stacked full-width menu panels --- */
 const PANELS=[
  {k:'xe',t:'Christmas Eve Menu',s:'24 December · 2 courses £38 · 3 courses £45 · children £20',cls:'xp',pic:'xe',btn:'View Menu',green:1},
  {k:'xm',t:'Christmas Menu',s:'Festive dining · three courses £95.99 per person · roast turkey, beef short ribs and Christmas pudding',cls:'xp',pic:'xm',btn:'View Menu'},
  {k:'ac',t:'À la Carte',s:'Starters, seafood, steaks, pasta and salads — the full 4W menu.',img:'ac',btn:'View Menu',green:1},
  {k:'st',t:'The Butcher’s Selection',s:'Six cuts chargrilled to order · from £30.00',pic:'st',btn:'View Menu'},
  {k:'sf',t:'Seafood',s:'Lobster thermidor, tiger prawns flambé, grilled octopus, salmon, sea bass and king scallops.',pic:'sf',btn:'View Menu',green:1},
  {k:'lu',t:'Lunch Set Menu',s:'Monday to Sunday, 12:00 – 17:00 · 2 courses £24.95 · 3 courses £29.95',pic:'lu',btn:'View Menu'},
  {k:'sr',t:'Sunday Roast',s:'Every Sunday · roast beef, chicken or lamb · 2 courses £26.95 · 3 courses £31.95',pic:'sr',btn:'View Menu',green:1},
  {k:'ds',t:'Dessert, Coffee & Tea',s:'Pistachio crème brûlée, lemon cheesecake, apple crumble and chocolate mousse · £7.95',pic:'ds',btn:'View Menu',green:1},
  {k:'kd',t:'Kids’ Menu',s:'Kids’ steak, crispy chicken goujons or kids’ pasta · from £7.95',pic:'kd',btn:'View Menu'}];
 const wrap=$('mpanels');
 wrap.innerHTML='<div class="phead"><p class="sk">Our menus</p><h2>Something for every table</h2></div>'+PANELS.map((p,i)=>`<article class="pn ${p.cls||''}" data-i="${i}"><div class="pbg"${p.img||p.pic?` style="background-image:url(${p.pic?PIC[p.pic]:IMG[p.img]})"`:''}></div>${p.cls==='xp'?'<div class="snow"></div>':''}<div class="ptx">${p.cls==='xp'?'<span class="xribbon"><b>★</b>Festive season</span>':''}<h3>${p.t}</h3><p>${p.s}</p><button type="button" class="pill2${p.green?' g':''}">${p.btn}</button></div></article>`).join('');
 wrap.querySelectorAll('.xp .snow').forEach(xs=>{if(RM)return;let h='';for(let i=0;i<28;i++)h+=`<i class="${i%6?'':'g'}" style="--x:${(Math.random()*100).toFixed(1)}%;--s:${(2+Math.random()*3.5).toFixed(1)}px;--o:${(.4+Math.random()*.5).toFixed(2)};--t:${(8+Math.random()*8).toFixed(1)}s;--d:-${(Math.random()*14).toFixed(1)}s;--w:${(Math.random()*60-30).toFixed(0)}px"></i>`;xs.innerHTML=h});
 wrap.querySelectorAll('.pn').forEach(el=>el.querySelector('.pill2').onclick=()=>openPage(PANELS[+el.dataset.i]));

 /* menu opens as its own full page */
 const ms=$('menus');
 function openPage(p){wipeTo(()=>{document.body.classList.add('mpage');openMenu(p.k);scrollTo(0,0);
  if(p.focus)setTimeout(()=>{const a=$(p.focus);a&&scrollTo(0,a.getBoundingClientRect().top+scrollY-120)},60)})}
 window.bvOpenPage=openPage;
 const closePage=()=>wipeTo(()=>{document.body.classList.remove('mpage');closeMenus();scrollTo(0,wrap.offsetTop-60)});
 $('mback').onclick=closePage;
 document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a&&document.body.classList.contains('mpage')&&a.getAttribute('href')!=='#menus'){document.body.classList.remove('mpage');closeMenus()}},true);
 /* footer + drawer menu links open pages too */
 document.querySelectorAll('footer a[onclick*="openMenu"]').forEach(a=>{const k=(a.getAttribute('onclick').match(/'(\w+)'/)||[])[1];a.removeAttribute('onclick');a.onclick=e=>{e.preventDefault();openPage({k})}});
 const xm=$('xmenu');if(xm)xm.onclick=()=>openPage({k:'ss',focus:'mn-cd'});

 /* scroll reveal + parallax for panels */
 const io='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('in',e.isIntersecting)),{threshold:.25}):null;
 document.querySelectorAll('.pn,.concept,.phead,#gallery,.bk>div>h2,.band').forEach(el=>{el.classList.add('rv');io?io.observe(el):el.classList.add('in')});
 setTimeout(()=>document.querySelectorAll('.rv:not(.in)').forEach(el=>{const r=el.getBoundingClientRect();if(r.top<innerHeight)el.classList.add('in')}),1500);
 if(!RM){let raf=0;const par=()=>{raf=0;const H=innerHeight;wrap.querySelectorAll('.pn').forEach(el=>{const r=el.getBoundingClientRect();if(r.bottom<0||r.top>H)return;const k=(r.top+r.height/2-H/2)/H;el.firstElementChild.style.transform=`translate3d(0,${(k*-40).toFixed(1)}px,0) scale(1.12)`})};
  addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(par)},{passive:true});par()}

 /* gold bar: up-chevron scrolls to top */
 const up=$('gup');if(up)up.onclick=()=>scrollTo({top:0,behavior:'smooth'});
})();
