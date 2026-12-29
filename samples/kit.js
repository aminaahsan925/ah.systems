/* Shared by every sample: tiny element builder, shared state, customer/owner layout. */
const K = (() => {
  const h = (t, a = {}, ...c) => {
    const [tag, ...cls] = t.split('.'); const e = document.createElement(tag || 'div'); if (cls.length) e.className = cls.join(' ');
    for (const [k, v] of Object.entries(a || {})) {
      if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
      else if (k === 'html') e.innerHTML = v; else if (k === 'value') e.value = v;
      else if (typeof v === 'boolean' && !k.startsWith('aria')) { if (v) e.setAttribute(k, ''); }
      else if (v != null) e.setAttribute(k, v);
    }
    e.append(...c.flat(9).filter(x => x != null && x !== false)); return e;
  };
  const state = (key, init) => {
    let s; try { s = JSON.parse(sessionStorage.getItem('ah-' + key)); } catch {}
    s = s || structuredClone(init); const subs = [];
    return { get s() { return s; }, sub(f) { subs.push(f); f(); }, up(f) { f(s); try { sessionStorage.setItem('ah-' + key, JSON.stringify(s)); } catch {} subs.forEach(x => x()); } };
  };
  const rs = n => 'Rs ' + Math.round(n).toLocaleString('en-PK');
  const day = (o = 0, f = { weekday: 'short', day: 'numeric', month: 'short' }) => { const d = new Date(); d.setDate(d.getDate() + o); return d.toLocaleDateString('en-GB', f); };
  const t = m => { const H = Math.floor(m / 60), M = m % 60; return ((H + 11) % 12 + 1) + ':' + String(M).padStart(2, '0') + (H < 12 ? ' am' : ' pm'); };
  // redraw a panel without losing the focused field or the scroll position
  const draw = (root, kids) => {
    const a = document.activeElement, id = root.contains(a) && a.id, sel = id && a.selectionStart, y = root.scrollTop;
    root.replaceChildren(...[kids].flat(9).filter(Boolean)); root.scrollTop = y;
    if (id) { const n = document.getElementById(id); if (n) { n.focus({ preventScroll: true }); try { n.setSelectionRange(sel, sel); } catch {} } }
  };
  const mount = (cust = 'Customer', own = 'Owner') => {
    const c = h('section.cust', { 'aria-label': cust + ' side' }), o = h('section.own', { 'aria-label': own + ' side' });
    const b = [h('button', { onclick: () => set('c') }, cust), h('button', { onclick: () => set('o') }, own)];
    const set = v => { document.body.dataset.v = v; b.forEach((x, i) => x.setAttribute('aria-pressed', String((i ? 'o' : 'c') === v))); scrollTo(0, 0); };
    document.body.append(h('div.strip', {}, h('div', {}, h('b', {}, 'Sample system'), h('span', {}, '  Invented shop and invented data. Nothing you type is sent anywhere.')), h('div.swap', {}, b)), h('main.split', {}, c, o));
    set(new URLSearchParams(location.search).get('view') === 'owner' ? 'o' : 'c'); return { c, o, set };
  };
  const opts = (list, cur, pick, dis = () => false, label = x => x) => h('div.opts', {}, list.map(x => h('button.opt', { 'aria-pressed': String(x === cur), disabled: !!dis(x), onclick: () => pick(x) }, label(x))));
  const tabs = (list, cur, pick) => h('div.tabs', {}, list.map(x => h('button', { 'aria-pressed': String(x === cur), onclick: () => pick(x) }, x)));
  return { h, state, rs, day, t, draw, mount, opts, tabs };
})();
