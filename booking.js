/* 4W – full-screen "Make a reservation" booking window.
   Load AFTER script.js:  <script src="booking.js?v=1" defer></script>
   It reuses the booking form already in the page (same IDs, same booking system),
   and moves it into a step-by-step window that opens from every "Book a table" button. */
(() => {
  const $ = i => document.getElementById(i);
  const book = $('book'), form = $('f');
  if (!book || !form || $('rsv')) return;
 
  const HOURS = 'Sunday 12pm – midnight · Monday to Thursday 4pm – midnight · Friday and Saturday 4pm – 2am';
  const OCC = [
    { k: 'dinner', t: 'Table booking', s: 'Dinner at 4W. Steaks, seafood and the raw bar.', ic: '🍽' },
    { k: 'occasion', t: 'Special occasion', s: 'Birthday, anniversary or a night to remember. Tell us and we will make it special.', ic: '✦', note: 'Special occasion' },
    { k: 'group', t: 'Large group', s: 'Groups of 9 to 20. Our team confirms your table personally.', ic: '👥', min: 9 }
  ];
 
  /* ---------- build the window ---------- */
  const w = document.createElement('div');
  w.id = 'rsv'; w.className = 'rsv'; w.hidden = true;
  w.setAttribute('role', 'dialog'); w.setAttribute('aria-modal', 'true'); w.setAttribute('aria-labelledby', 'rsv-h');
  w.innerHTML = `
  <div class="rsv-top"><span class="logo"><img src="images/4w-logo-112.png?v=4" alt="4W" width="48" height="48" style="display:block"></span><button type="button" class="rsv-x" aria-label="Close booking">×</button></div>
  <div class="rsv-in">
    <h2 id="rsv-h"><span class="rsv-ic" aria-hidden="true">🍴</span>Make a reservation</h2>
    <ol class="rsv-steps" aria-label="Booking steps"><li data-n="1">Date &amp; guests</li><li data-n="2">Time</li><li data-n="3">Your details</li></ol>
    <section class="rsv-s" data-s="1">
      <div class="rsv-occ" role="radiogroup" aria-label="Type of booking">${OCC.map((o, i) =>
        `<button type="button" class="rsv-card" role="radio" aria-checked="${i ? 'false' : 'true'}" data-k="${o.k}"><span class="rsv-ci" aria-hidden="true">${o.ic}</span><b>${o.t}</b><span>${o.s}</span><em>${i ? 'Select' : 'Selected'}</em></button>`).join('')}</div>
      <div class="rsv-row" id="rsv-row"><button type="button" class="btn" id="rsv-find">Find a table</button></div>
    </section>
    <section class="rsv-s" data-s="2" hidden>
      <button type="button" class="rsv-back" data-go="1">← Change date or guests</button>
      <div id="rsv-slots"></div>
    </section>
    <section class="rsv-s" data-s="3" hidden>
      <button type="button" class="rsv-back" data-go="2">← Change time</button>
      <div id="rsv-form"></div>
    </section>
    <div class="rsv-info">
      <p><b>Opening hours</b>${HOURS}</p>
      <p><b>Find us</b>1a Selsdon Road, South Croydon, CR2 6PU</p>
      <p><b>Allergies</b>Please tell us about any allergies or dietary needs in your booking.</p>
    </div>
  </div>`;
  document.body.append(w);
 
  /* move the existing pieces of the booking form into the window */
  const when = $('d').closest('.two');          // date + guests
  $('rsv-row').prepend(when);
  const slotcard = book.querySelector('.slotcard');
  $('rsv-slots').append(slotcard);
  $('rsv-form').append(form, $('ok'));
 
  /* the old booking section on the page becomes a simple invitation */
  book.classList.add('bk-cta');
  const cta = document.createElement('button');
  cta.type = 'button'; cta.className = 'btn'; cta.textContent = 'Book a table';
  cta.onclick = () => open();
  const lead = book.querySelector('.lead');
  if (lead) { lead.textContent = 'Choose a date and party size, pick an arrival time and book your table in seconds.'; lead.after(cta); }
 
  /* ---------- steps ---------- */
  const phone = () => matchMedia('(max-width:760px)').matches;
  let step = 1;
  const show = n => {
    step = n;
    w.querySelectorAll('.rsv-s').forEach(s => s.hidden = +s.dataset.s !== n);
    w.querySelectorAll('.rsv-steps li').forEach(li => {
      const k = +li.dataset.n; li.classList.toggle('on', k === n); li.classList.toggle('done', k < n);
    });
    w.querySelector('.rsv-in').scrollTo({ top: 0, behavior: 'smooth' });
  };
  w.querySelectorAll('.rsv-back').forEach(b => b.onclick = () => show(+b.dataset.go));
  $('rsv-find').onclick = () => {
    if (!$('d').value) { $('d').focus(); return; }
    if (typeof loadSlots === 'function') loadSlots();
    show(2);
  };
  /* picking a time moves on to "your details" */
  $('slots').addEventListener('click', e => {
    if (e.target.closest('.slot')) setTimeout(() => { show(3); const n = $('n'); if (n && !phone()) n.focus({ preventScroll: true }); }, 180);
  });
 
  /* when the booking is made, tick every step */
  new MutationObserver(() => {
    if ($('ok').style.display === 'block') {
      w.querySelectorAll('.rsv-steps li').forEach(li => { li.classList.remove('on'); li.classList.add('done'); });
      w.querySelectorAll('.rsv-back').forEach(b => b.hidden = true);
    }
  }).observe($('ok'), { attributes: true, attributeFilter: ['style'] });
 
  /* ---------- type of booking ---------- */
  let occ = OCC[0];
  w.querySelectorAll('.rsv-card').forEach(c => c.onclick = () => {
    occ = OCC.find(o => o.k === c.dataset.k);
    w.querySelectorAll('.rsv-card').forEach(x => {
      const on = x === c; x.setAttribute('aria-checked', on); x.querySelector('em').textContent = on ? 'Selected' : 'Select';
    });
    if (occ.min && +$('g').value < occ.min) { $('g').value = String(occ.min); }
    $('g').dispatchEvent(new Event('change'));
  });
  /* add the type of booking to the notes when they book */
  $('sbtn').addEventListener('click', () => {
    const x = $('x');
    if (occ.note && !x.value.startsWith(occ.note)) x.value = occ.note + (x.value ? ': ' + x.value : '');
  });
 
  /* ---------- show "(after midnight)" for late times ---------- */
  const late = t => t && +t.slice(0, 2) < 6;
  if (typeof paint === 'function') {
    const base = paint;
    window.paint = function () {
      base();
      const t = $('tm').value;
      if (late(t)) { const b = $('sum').querySelectorAll('b')[1]; if (b) b.insertAdjacentText('afterend', ' (after midnight)'); }
    };
  }
 
  /* ---------- open / close ---------- */
  let lastFocus = null;
  function open(o = {}) {
    if (o.date) $('d').value = o.date;
    if (o.guests) $('g').value = String(Math.min(+o.guests, 21));
    if (o.date || o.guests) $('g').dispatchEvent(new Event('change'));
    lastFocus = document.activeElement;
    w.hidden = false;
    requestAnimationFrame(() => w.classList.add('in'));
    document.documentElement.classList.add('rsv-open');
    if ($('f').style.display !== 'none') show(o.date ? 2 : 1); else show(3);
    if (o.date && typeof loadSlots === 'function') loadSlots();
    if (!history.state || !history.state.rsv) try { history.pushState({ rsv: 1 }, '', '#book'); } catch (e) {}
    if (!phone()) setTimeout(() => { const f = w.querySelector('.rsv-s:not([hidden]) button, .rsv-s:not([hidden]) input'); f && f.focus({ preventScroll: true }); }, 50);
  }
  function close(fromHistory) {
    if (w.hidden) return;
    w.classList.remove('in');
    document.documentElement.classList.remove('rsv-open');
    setTimeout(() => { w.hidden = true; }, 250);
    if (!fromHistory && history.state && history.state.rsv) try { history.back(); } catch (e) {}
    lastFocus && lastFocus.focus && lastFocus.focus({ preventScroll: true });
  }
  w.querySelector('.rsv-x').onclick = () => close();
  addEventListener('keydown', e => { if (e.key === 'Escape' && !w.hidden) close(); });
  addEventListener('popstate', () => { if (!w.hidden) close(true); });
 
  /* every "Book a table" link and button opens the window */
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href="#book"]');
    if (a) { e.preventDefault(); open(); }
  }, true);
  window.bvBook = open;                                   // hero "Book a Table" buttons
  const bkgo = $('bkgo');                                 // the small pop-up while scrolling
  if (bkgo) bkgo.onclick = () => { const d = $('bkd').value, g = $('bkg').value; $('bkx').click(); open({ date: d, guests: g }); };
  if (location.hash === '#book') setTimeout(() => open(), 300);
  window.openBooking = open;
})();
 
