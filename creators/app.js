/* Builds the cards from creators.js. You shouldn't need to edit this file. */
(() => {
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const slug = s => String(s || '').toLowerCase().replace(/[^a-z0-9_]/g, '');
  const people = window.CREATORS || [];
  const total = Math.max(window.TOTAL_SLOTS || 0, people.length);
  const slots = Array.from({length: total}, (_, i) => people[i] || null);
  const num = i => String(i + 1).padStart(3, '0') + '/' + String(total).padStart(3, '0');
  const stat = (label, value) => value ? `<div><dt>${label}</dt><dd>${esc(value)}</dd></div>` : '';
  // Which groups a creator is in. A filled-in line on their card = they're in it.
  const GROUPS = [['police', 'Police'], ['ems', 'EMS'], ['mc', 'MC'], ['gang', 'Gang']];
  const groupsOf = c => { const g = GROUPS.filter(([k]) => c[k]).map(([, n]) => n); return g.length ? g : ['Civilian']; };
  const flip = (text, label) => `<button type="button" class="flip" aria-label="${esc(label)}">${text}</button>`;

  function cardHTML(c, i) {
    const top = right => `<div class="topline"><span>CCV2 · ${num(i)}</span><span${c && c.gold ? ' class="rarity"' : ''}>${right}</span></div>`;
    if (!c) return `<article class="card open" data-tags="|Open slots|"><div class="inner">
      <div class="face front">${top('Open')}
        <div class="portrait"><span class="mono">?</span></div>
        <div class="nameplate"><h3 class="handle" style="margin:0">Slot open</h3><div class="char">This card is waiting for a creator</div></div>
        <div class="foot"><span class="role">Unclaimed</span>${flip('Flip', 'Flip open slot ' + (i + 1))}</div>
      </div>
      <div class="face back">${top('Open')}
        <h3>This could be you</h3>
        <p class="bio">Make content in Cloud City V2 RP? Join the creator program and this spot can have your name on it.</p>
        <div class="backfoot"><div class="links"><a href="#join">How to join</a></div>${flip('Flip back', 'Flip open slot ' + (i + 1) + ' back')}</div>
      </div></div></article>`;
    const tier = c.gold ? '★ Gold' : 'Creator';
    const letters = esc(slug(c.handle).slice(0, 2).toUpperCase() || '?');
    const art = c.characterImage ? `<img src="${esc(c.characterImage)}" alt="${esc(c.character)}">`
      : `<span class="mono">${esc(slug(c.character || c.handle).slice(0, 2).toUpperCase() || '?')}</span><span class="stripe"></span>`;
    const face = c.creatorImage ? `<img src="${esc(c.creatorImage)}" alt="${esc(c.handle)}">` : `<span>${letters}</span>`;
    const links = (c.links || []).map(([label, url]) => `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(label)}</a>`).join('');
    const groups = groupsOf(c);
    const also = (c.alsoPlays || []).map(([name, job]) => job ? `${name} (${job})` : name).join(', ');
    const who = c.character || c.handle;
    return `<article class="card${c.gold ? ' rare' : ''}" id="${esc(slug(c.handle))}" data-tags="|${esc([...groups, c.platform].join('|'))}|"><div class="inner">
      <div class="face front">${top(tier)}
        <div class="portrait">${art}</div>
        <div class="nameplate"><h3 class="handle" style="margin:0">${esc(who)}</h3><div class="char">${esc(c.job)}</div></div>
        <div class="foot"><span class="tags">${groups.map(g => `<span class="role g-${g}">${g}</span>`).join('')}</span>${flip('Meet the creator', 'Flip ' + who + "'s card to meet the creator")}</div>
      </div>
      <div class="face back">${top(tier)}
        <div class="who"><div class="avatar">${face}</div><div><h3>${esc(c.handle)}</h3><div class="char">${c.character ? 'plays ' + esc(c.character) : ''}</div></div></div>
        ${c.bio ? `<p class="bio">${esc(c.bio)}</p>` : ''}
        <dl class="stats">${stat('Job', c.job)}${stat('Police', c.police)}${stat('EMS', c.ems)}${stat('MC', c.mc)}${stat('Gang', c.gang)}${stat('Hangout', c.hangout)}${stat('Also plays', also)}${stat('Live', c.schedule)}</dl>
        <div class="backfoot"><div class="links">${links}</div>${flip('Flip back', 'Flip ' + who + "'s card back")}</div>
      </div></div></article>`;
  }

  const grid = $('grid');
  grid.innerHTML = slots.map(cardHTML).join('');
  $('discord').href = window.DISCORD;

  // The hidden side can't be clicked or tabbed into
  function setFlip(card, on) {
    card.classList.toggle('flipped', on);
    card.querySelector('.front').inert = on;
    card.querySelector('.back').inert = !on;
  }
  grid.querySelectorAll('.card').forEach(c => setFlip(c, false));
  grid.addEventListener('click', e => {
    const card = e.target.closest('.card');
    if (!card || e.target.closest('a')) return;
    const on = !card.classList.contains('flipped');
    const byButton = e.target.closest('.flip');
    setFlip(card, on);
    if (byButton) card.querySelector(on ? '.back .flip' : '.front .flip').focus({preventScroll: true});
  });
  grid.addEventListener('pointermove', e => {
    const card = e.target.closest('.card'); if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty('--hx', (e.clientX - r.left) / r.width * 100 + '%');
    card.style.setProperty('--hy', (e.clientY - r.top) / r.height * 100 + '%');
  });

  const names = ['All', ...['Police', 'EMS', 'MC', 'Gang', 'Civilian'].filter(g => people.some(c => groupsOf(c).includes(g))),
    ...new Set(people.map(c => c.platform).filter(Boolean))];
  if (people.length < total) names.push('Open slots');
  $('filters').innerHTML = names.map(p => `<button type="button" class="chip">${esc(p)}</button>`).join('');
  function show(name) {
    let n = 0;
    $('filters').querySelectorAll('.chip').forEach(b => b.setAttribute('aria-pressed', b.textContent === name));
    grid.querySelectorAll('.card').forEach(c => {
      c.hidden = !(name === 'All' || c.dataset.tags.includes('|' + name + '|'));
      if (!c.hidden) n++;
    });
    $('count').textContent = `Showing ${n} of ${total} cards`;
  }
  $('filters').addEventListener('click', e => { const b = e.target.closest('.chip'); if (b) show(b.textContent); });
  show('All');
  $('filled').textContent = `${people.length} of ${total} slots claimed`;

  // .../creators/#theirhandle opens the page on that creator's card
  function openFromLink() {
    const card = document.getElementById(slug(decodeURIComponent(location.hash.slice(1))));
    if (card && card.classList.contains('card')) { show('All'); setFlip(card, true); card.scrollIntoView({block: 'center'}); }
  }
  addEventListener('hashchange', openFromLink);
  openFromLink();
})();
