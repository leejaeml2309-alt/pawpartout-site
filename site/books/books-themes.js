/* Pawpartout /books/ — thematic filter tabs.
   Progressive enhancement: without JS every non-pending shelf is visible in static HTML.
   Themes: all | travel | k9 | fiction | everyday | health | nutrition | sport
   A theme tab is shown only if at least one shelf of that theme contains cards, so the
   4 pending slots (everyday, health, nutrition, sport) stay hidden until populated.

   HOW TO POPULATE A PENDING SLOT (Everyday Life / Health / Nutrition / Sports & Activities):
   1. In /books/index.html find  <!-- SLOT <theme>: ... -->  inside
        <div class="pp-theme" data-theme-shelf="<theme>" data-theme-slot="pending" hidden>
   2. Paste >= 3 verified cards before that comment, each following the existing
      "Other recommended reads" card markup (typographic spine, no invented cover):

     <article class="pp-card" data-theme="health" id="SLUG" data-pp-card>
      <div class="pp-card-face">
       <div class="pp-spine" aria-hidden="true">
        <p class="pp-spine-year">YEAR · PUBLISHER</p>
        <span class="pp-spine-mark">X</span>
       </div>
       <h3 class="pp-card-title">TITLE</h3>
       <p class="pp-card-by">AUTHOR</p>
       <p class="pp-card-tag">SHORT TAG</p>
       <button type="button" class="pp-card-cta" aria-haspopup="dialog" aria-controls="pp-catalog-modal">View details</button>
      </div>
      <div class="pp-card-detail" hidden>
       <div class="pp-detail pp-detail--rec">
        <p class="pp-detail-eyebrow">YEAR · PUBLISHER</p>
        <h2 class="pp-detail-title">TITLE</h2>
        <p class="pp-detail-by">AUTHOR</p>
        <div class="pp-detail-copy"><p>FACTUAL DESCRIPTION</p></div>
        <p class="pp-detail-note">Not published by PetPolicyCheck, Future PAW or Future Noctis.</p>
        <p class="pp-detail-buy">
         <a class="pp-buy" href="https://www.amazon.com/dp/ASIN?tag=pawpartout-20" rel="sponsored noopener" target="_blank">View on Amazon</a>
        </p>
        <p class="pp-detail-aff">As an Amazon Associate I earn from qualifying purchases. <a href="/affiliate-disclosure/">How that works</a>.</p>
       </div>
      </div>
     </article>

   3. Nothing else to change: this script removes "hidden" from any pending slot that
      contains cards and shows its tab. (Removing the hidden attribute by hand is fine too.)
*/
(function () {
  'use strict';
  function qsa(root, sel) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function init() {
    var bar = document.querySelector('[data-theme-filters]');
    if (!bar) return;
    var shelves = qsa(document, '[data-theme-shelf]');
    var buttons = qsa(bar, '[data-theme-filter]');
    var status = bar.querySelector('[data-theme-status]');
    var sections = qsa(document, '#published, #recommended');

    function cardsIn(shelf) { return shelf.querySelectorAll('[data-pp-card]').length; }

    // Reveal pending slots once they contain verified books.
    shelves.forEach(function (sh) {
      if (sh.getAttribute('data-theme-slot') === 'pending' && cardsIn(sh) > 0) {
        sh.removeAttribute('hidden');
        sh.removeAttribute('data-theme-slot');
      }
    });

    var counts = {};
    shelves.forEach(function (sh) {
      var t = sh.getAttribute('data-theme-shelf');
      if (sh.hasAttribute('hidden') && cardsIn(sh) === 0) return;
      counts[t] = (counts[t] || 0) + cardsIn(sh);
    });

    buttons.forEach(function (b) {
      var t = b.getAttribute('data-theme-filter');
      var li = b.parentNode;
      if (t !== 'all' && !counts[t]) li.hidden = true;
    });

    function label(t) {
      for (var i = 0; i < buttons.length; i++) if (buttons[i].getAttribute('data-theme-filter') === t) return buttons[i].textContent.trim();
      return t;
    }

    function apply(t, updateHash) {
      if (t !== 'all' && !counts[t]) t = 'all';
      shelves.forEach(function (sh) {
        var st = sh.getAttribute('data-theme-shelf');
        var empty = cardsIn(sh) === 0;
        var show = !empty && (t === 'all' || st === t);
        if (show) sh.removeAttribute('hidden'); else sh.setAttribute('hidden', '');
      });
      sections.forEach(function (sec) {
        var any = qsa(sec, '[data-theme-shelf]').some(function (sh) { return !sh.hasAttribute('hidden'); });
        if (any) sec.removeAttribute('hidden'); else sec.setAttribute('hidden', '');
      });
      buttons.forEach(function (b) {
        var on = b.getAttribute('data-theme-filter') === t;
        b.classList.toggle('is-on', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      if (status) {
        var total = t === 'all' ? Object.keys(counts).reduce(function (a, k) { return a + counts[k]; }, 0) : counts[t];
        status.textContent = (t === 'all' ? 'All themes' : label(t)) + ' · ' + total + (total === 1 ? ' book' : ' books');
      }
      if (updateHash && window.history && history.replaceState) {
        history.replaceState(null, '', t === 'all' ? location.pathname + location.search : '#theme-' + t);
      }
    }

    buttons.forEach(function (b) {
      b.addEventListener('click', function () { apply(b.getAttribute('data-theme-filter'), true); });
    });

    bar.removeAttribute('hidden');
    var h = (location.hash || '').replace(/^#theme-/, '');
    apply(h && h !== location.hash ? h : 'all', false);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
