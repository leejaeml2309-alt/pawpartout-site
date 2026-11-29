/* Paw Shop compact catalog — accessible detail dialog.
   Compact cards show photo, name and CHECK PRICE ON AMAZON only.
   Description, tip, size and caution move into this dialog on click.
   No static prices are ever inserted. */
(function () {
  'use strict';

  var STATE = null;
  var DIALOG_ID = 'pp-shelf-modal';

  function qs(root, sel) { return (root || document).querySelector(sel); }
  function qsa(root, sel) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function productName(card) {
    var full = card && card.getAttribute && card.getAttribute('data-full-name');
    if (full && full.trim()) return full.replace(/\s+/g, ' ').trim();
    var btn = qs(card, '.pp-shelf-open');
    if (btn) {
      var fromBtn = btn.getAttribute('data-full-name');
      if (fromBtn && fromBtn.trim()) return fromBtn.replace(/\s+/g, ' ').trim();
    }
    var el = qs(card, '.pp-name, .cm-title');
    if (!el) return 'Product details';
    return (el.textContent || '').replace(/\s+/g, ' ').trim() || 'Product details';
  }

  function ensureDialog() {
    var existing = document.getElementById(DIALOG_ID);
    if (existing) return existing;
    var d = document.createElement('dialog');
    d.id = DIALOG_ID;
    d.className = 'pp-shelf-modal';
    d.setAttribute('aria-modal', 'true');
    d.innerHTML =
      '<div class="pp-shelf-modal-panel">' +
        '<button type="button" class="pp-shelf-modal-close" data-pp-shelf-close aria-label="Close details">&times;</button>' +
        '<div class="pp-shelf-modal-body" data-pp-shelf-body></div>' +
      '</div>';
    document.body.appendChild(d);
    return d;
  }

  function fillModal(body, card) {
    body.innerHTML = '';
    var name = productName(card);
    var titleId = 'pp-shelf-modal-title';
    var well = qs(card, '.pp-well, .cm-photo');
    var brand = qs(card, '.pp-brandn');
    var meta = qs(card, '.pp-meta');
    var text = qs(card, '.pp-text');
    var notes = qs(card, '.pp-notes');
    var size = qs(card, '.pp-size');
    var badges = qs(card, '.cm-badges');
    var why = qs(card, '.cm-why');
    var region = qs(card, '.cm-region');
    var sum = qs(card, '.cm-sum');
    var rule = qs(card, '.cm-rule');
    var credit = qs(card, '.cm-credit');
    var actions = qs(card, '.pp-actions, .cm-actions');

    var grid = document.createElement('div');
    grid.className = 'pp-shelf-modal-grid';

    if (well) {
      var photo = document.createElement('div');
      photo.className = well.classList.contains('cm-photo')
        ? 'pp-shelf-modal-photo pp-shelf-modal-photo--photo'
        : (well.classList.contains('pp-well--scene')
          ? 'pp-shelf-modal-photo pp-shelf-modal-photo--scene'
          : 'pp-shelf-modal-photo');
      photo.innerHTML = well.innerHTML;
      var photoImgs = photo.querySelectorAll('img');
      for (var i = 0; i < photoImgs.length; i++) {
        photoImgs[i].alt = photoImgs[i].alt || name;
        photoImgs[i].removeAttribute('width');
        photoImgs[i].removeAttribute('height');
      }
      var illus = photo.querySelectorAll('.pp-illus, .lin');
      for (var j = 0; j < illus.length; j++) {
        if (illus[j].parentNode) illus[j].parentNode.removeChild(illus[j]);
      }
      var photoCol = document.createElement('div');
      photoCol.className = 'pp-shelf-modal-photocol';
      photoCol.appendChild(photo);
      if (credit) {
        var cred = credit.cloneNode(true);
        photoCol.appendChild(cred);
      }
      grid.appendChild(photoCol);
    }

    var copy = document.createElement('div');
    copy.className = 'pp-shelf-modal-main';

    if (meta) {
      var kicker = document.createElement('p');
      kicker.className = 'pp-shelf-modal-kicker';
      var parts = qsa(meta, 'span').map(function (s) {
        return (s.textContent || '').replace(/\s+/g, ' ').trim();
      }).filter(Boolean);
      kicker.textContent = parts.length ? parts.join(' · ') : (meta.textContent || '').replace(/\s+/g, ' ').trim();
      copy.appendChild(kicker);
    }

    var h = document.createElement('h2');
    h.className = 'pp-shelf-modal-title';
    h.id = titleId;
    h.textContent = name;
    copy.appendChild(h);

    if (brand) {
      var b = document.createElement('p');
      b.className = 'pp-shelf-modal-brand';
      b.textContent = (brand.textContent || '').replace(/\s+/g, ' ').trim();
      copy.appendChild(b);
    }

    if (region) {
      var reg = document.createElement('p');
      reg.className = 'cm-region';
      reg.textContent = (region.textContent || '').replace(/\s+/g, ' ').trim();
      copy.appendChild(reg);
    }

    if (badges) {
      var badgeWrap = document.createElement('div');
      badgeWrap.className = 'pp-shelf-modal-badges';
      badgeWrap.innerHTML = badges.innerHTML;
      copy.appendChild(badgeWrap);
    }

    var actEl = null;
    if (actions) {
      actEl = document.createElement('div');
      actEl.className = 'pp-shelf-modal-actions';
      qsa(actions, 'a.pp-btn, a.cm-amazon, a.cm-maps, a.cm-rules').forEach(function (a) {
        var link = a.cloneNode(true);
        link.removeAttribute('id');
        actEl.appendChild(link);
      });
      copy.appendChild(actEl);
    }

    if (text) {
      var p = document.createElement('div');
      p.className = 'pp-shelf-modal-copy';
      var tp = document.createElement('p');
      tp.textContent = (text.textContent || '').replace(/\s+/g, ' ').trim();
      p.appendChild(tp);
      copy.appendChild(p);
    }

    if (why) {
      var w = document.createElement('p');
      w.className = 'cm-why';
      w.textContent = (why.textContent || '').replace(/\s+/g, ' ').trim();
      copy.appendChild(w);
    }

    if (sum) {
      var sm = document.createElement('p');
      sm.className = 'cm-sum';
      sm.textContent = (sum.textContent || '').replace(/\s+/g, ' ').trim();
      copy.appendChild(sm);
    }

    if (rule) {
      var ru = rule.cloneNode(true);
      copy.appendChild(ru);
    }

    if (notes) {
      qsa(notes, '.pp-tip, .pp-caution').forEach(function (node) {
        copy.appendChild(node.cloneNode(true));
      });
    }

    if (size) {
      var sz = size.cloneNode(true);
      sz.removeAttribute('hidden');
      sz.open = true;
      copy.appendChild(sz);
    }

    grid.appendChild(copy);
    body.appendChild(grid);
    return titleId;
  }

  function closeDialog(dialog) {
    if (dialog.open) dialog.close();
  }

  function unlock(dialog) {
    document.documentElement.classList.remove('pp-shelf-modal-open');
    var body = qs(dialog, '[data-pp-shelf-body]');
    if (body) body.innerHTML = '';
    var s = STATE;
    STATE = null;
    if (s && s.trigger && s.trigger.hasAttribute('aria-expanded')) {
      s.trigger.setAttribute('aria-expanded', 'false');
    }
    if (s && s.trigger && typeof s.trigger.focus === 'function') {
      try { s.trigger.focus(); } catch (err) {}
    }
  }

  function openFrom(card, trigger, dialog) {
    var body = qs(dialog, '[data-pp-shelf-body]');
    if (!body) return;
    if (dialog.open) dialog.close();
    var titleId = fillModal(body, card);
    dialog.setAttribute('aria-labelledby', titleId);
    STATE = { card: card, trigger: trigger || qs(card, '.pp-shelf-open') || card };
    if (STATE.trigger && STATE.trigger.hasAttribute('aria-expanded')) {
      STATE.trigger.setAttribute('aria-expanded', 'true');
    }
    var metals = ['metal-gold','metal-rose','metal-copper','metal-silver','metal-platinum'];
    metals.forEach(function (c) { dialog.classList.remove(c); });
    var host = card.closest(metals.map(function (c) { return '.' + c; }).join(','));
    if (host) {
      metals.forEach(function (c) { if (host.classList.contains(c)) dialog.classList.add(c); });
    }
    document.documentElement.classList.add('pp-shelf-modal-open');
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
    var closeBtn = qs(dialog, '[data-pp-shelf-close]');
    if (closeBtn) closeBtn.focus();
  }

  function enhanceCard(card) {
    if (card.getAttribute('data-pp-shelf-ready') === '1') return;
    card.setAttribute('data-pp-shelf-ready', '1');
    var nameEl = qs(card, '.pp-name, .cm-title');
    if (!nameEl) return;
    if (qs(nameEl, '.pp-shelf-open')) return;
    var label = productName(card);
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'pp-shelf-open';
    btn.setAttribute('aria-haspopup', 'dialog');
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', DIALOG_ID);
    btn.setAttribute('aria-label', 'View details: ' + label);
    if (card.getAttribute('data-full-name')) {
      btn.setAttribute('data-full-name', card.getAttribute('data-full-name'));
    }
    while (nameEl.firstChild) btn.appendChild(nameEl.firstChild);
    nameEl.appendChild(btn);
  }

  function init() {
    var cards = qsa(document, 'article.pp-card, .cm-gear article.cm-card, .cm-spots article.cm-card');
    if (!cards.length) return;
    cards.forEach(enhanceCard);
    var dialog = ensureDialog();
    if (dialog.getAttribute('data-pp-shelf-ready') === '1') return;
    dialog.setAttribute('data-pp-shelf-ready', '1');

    dialog.addEventListener('close', function () { unlock(dialog); });
    dialog.addEventListener('click', function (e) {
      if (e.target === dialog) closeDialog(dialog);
    });
    var closeBtn = qs(dialog, '[data-pp-shelf-close]');
    if (closeBtn) closeBtn.addEventListener('click', function () { closeDialog(dialog); });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && dialog.open) {
        e.preventDefault();
        closeDialog(dialog);
      }
    });

    document.addEventListener('click', function (e) {
      var card = e.target.closest && e.target.closest('article.pp-card, .cm-gear article.cm-card, .cm-spots article.cm-card');
      if (!card) return;
      if (e.target.closest('a, details, summary, .pp-btn, .cm-amazon, .cm-maps, .cm-rules, .cm-credit, .cm-pill, .cm-reset')) return;
      openFrom(card, e.target.closest('.pp-shelf-open') || qs(card, '.pp-shelf-open') || card, dialog);
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
