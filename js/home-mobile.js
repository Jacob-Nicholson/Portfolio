/* Home page on phones: place the "How Might We…" headline + year/description
   as one group, centred in the space between the bottom of the project card
   (which snaps 56px from the top) and the "View Case Study" pill fixed at the
   bottom of the screen. (The project dots stand beside the card, so they
   don't take any of that space.) Uses the screen's real current height, so
   it holds with mobile toolbars. */
(function () {
  var mq = window.matchMedia('(max-width: 768px)');
  var touch = window.matchMedia('(hover: none), (pointer: coarse)');   // same test as the pill's CSS
  var wrap = document.querySelector('.text-wrap-lock');
  var hmw = document.querySelector('.HMW');
  var heading = document.querySelector('.HMW .pontano-sans-custom');
  var meta = document.querySelector('.case-meta');
  var desc = document.querySelector('.case-description');
  var card = document.querySelector('.case-study');
  var pill = document.querySelector('.sub-row > a .view-pill');
  var grid = document.querySelector('.right-col-grid');
  if (!wrap || !hmw || !card) return;

  var SNAP_TOP = 56;          // matches the cards' scroll-margin-top in style.css
  var BOTTOM_FALLBACK = 72;   // pill's 36px bottom offset + its 36px height

  function lineHeight(el) {
    var cs = getComputedStyle(el);
    var lh = parseFloat(cs.lineHeight);
    return isNaN(lh) ? parseFloat(cs.fontSize) * 1.2 : lh;
  }

  function lifted(el) {
    return el ? parseFloat(el.style.getPropertyValue('--end-lift')) || 0 : 0;
  }

  // Top of the bottom pill. home-end.js lifts it with the page at the very
  // end; measure as if it weren't lifted. With a mouse the pill follows the
  // cursor instead, so use the spot it would have.
  function bottomTop() {
    if (pill && touch.matches) {
      return pill.getBoundingClientRect().top + lifted(grid);
    }
    return window.innerHeight - BOTTOM_FALLBACK;
  }

  function place() {
    if (!mq.matches) { wrap.style.transform = ''; return; }
    wrap.style.transform = 'none';
    var cardBottom = SNAP_TOP + card.offsetHeight;
    var nowTop = hmw.getClientRects()[0].top;
    nowTop += lifted(document.querySelector('.left-col'));
    // Always size for a typical group (two headline lines, gap, two
    // description lines) so "How Might We" sits in one fixed spot, on load
    // and for every project.
    var group = 2 * lineHeight(heading) + parseFloat(getComputedStyle(meta).marginTop) + 2 * lineHeight(desc);
    var wantTop = (cardBottom + bottomTop()) / 2 - group / 2;
    wantTop = Math.max(wantTop, cardBottom + 16);   // never closer than 16px to the card
    wrap.style.transform = 'translateY(' + Math.round(wantTop - nowTop) + 'px)';
  }

  var t;
  function soon() { clearTimeout(t); t = setTimeout(place, 60); }
  window.addEventListener('resize', soon);
  if (window.visualViewport) window.visualViewport.addEventListener('resize', soon);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(place);
  window.addEventListener('load', place);

  place();
})();
