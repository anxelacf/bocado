{
'use strict';
/* ============ utilidades ============ */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').trim();
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; };
const fmtDate = s => { if (!s) return ''; const [y,m,d] = s.split('-').map(Number); return new Date(y, m-1, d).toLocaleDateString('es-ES', {day:'numeric', month:'short', year:'numeric'}); };
const eur = n => (n === '' || n == null || isNaN(n)) ? '' : Number(n).toLocaleString('es-ES', {style:'currency', currency:'EUR'});
const igHandle = s => { s = String(s || '').trim(); const m = s.match(/instagram\.com\/([A-Za-z0-9._]+)/); if (m) return m[1]; return s.replace(/^@/, '').replace(/[^A-Za-z0-9._]/g, ''); };
const ico = {
  heart: '<svg viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.2 3 4.5 6.6 4.5c2 0 3.4 1.1 4.4 2.5 1-1.4 2.4-2.5 4.4-2.5 3.6 0 5.7 3.7 4.2 7.2C19.5 16.4 12 21 12 21z"/></svg>',
  star: '<svg viewBox="0 0 24 24"><path d="m12 2.8 2.8 6 6.5.7-4.9 4.4 1.4 6.4L12 17l-5.8 3.3 1.4-6.4-4.9-4.4 6.5-.7z"/></svg>',
  x: '<svg viewBox="0 0 24 24"><path d="M6.4 5 12 10.6 17.6 5 19 6.4 13.4 12l5.6 5.6-1.4 1.4-5.6-5.6L6.4 19 5 17.6 10.6 12 5 6.4z"/></svg>',
  edit: '<svg viewBox="0 0 24 24"><path d="M4 17.2V20h2.8l8.3-8.3-2.8-2.8zM19.7 7.3a1 1 0 0 0 0-1.4l-1.6-1.6a1 1 0 0 0-1.4 0l-1.3 1.3 2.8 2.8z"/></svg>',
  g: '<svg viewBox="0 0 24 24"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>',
  ig: '<svg viewBox="0 0 24 24"><path d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm5.3-3.3a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"/></svg>',
  web: '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm6.9 6h-3a15 15 0 0 0-1.4-3.9A8 8 0 0 1 18.9 8zM12 4c.8 1.1 1.5 2.5 1.9 4h-3.8c.4-1.5 1.1-2.9 1.9-4zM4.3 14a8 8 0 0 1 0-4h3.4a16 16 0 0 0 0 4zm.8 2h3a15 15 0 0 0 1.4 3.9A8 8 0 0 1 5.1 16zm3-8h-3a8 8 0 0 1 4.4-3.9A15 15 0 0 0 8.1 8zM12 20c-.8-1.1-1.5-2.5-1.9-4h3.8c-.4 1.5-1.1 2.9-1.9 4zm2.3-6H9.7a14 14 0 0 1 0-4h4.6a14 14 0 0 1 0 4zm.3 5.9a15 15 0 0 0 1.4-3.9h3a8 8 0 0 1-4.4 3.9zM16.3 14a16 16 0 0 0 0-4h3.4a8 8 0 0 1 0 4z"/></svg>',
  phone: '<svg viewBox="0 0 24 24"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z"/></svg>',
  search: '<svg viewBox="0 0 24 24"><path d="M10.5 4a6.5 6.5 0 1 0 4 11.6l4.4 4.4 1.4-1.4-4.4-4.4A6.5 6.5 0 0 0 10.5 4zm0 2a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9z"/></svg>',
  people: '<svg viewBox="0 0 24 24"><path d="M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm7 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM9 13c-3.3 0-7 1.7-7 4v2h14v-2c0-2.3-3.7-4-7-4zm7 0c-.5 0-1 0-1.5.1 1.5 1 2.5 2.3 2.5 3.9v2h5v-2c0-2.3-3.1-4-6-4z"/></svg>',
  list: '<svg viewBox="0 0 24 24"><path d="M4 6h2v2H4zm4 0h12v2H8zm-4 5h2v2H4zm4 0h12v2H8zm-4 5h2v2H4zm4 0h12v2H8z"/></svg>',
  key: '<svg viewBox="0 0 24 24"><path d="M7 14a2 2 0 1 1 0-4 2 2 0 0 1 0 4zm5.6-4A6 6 0 1 0 12.6 14H17v3h3v-3h2v-4z"/></svg>',
  save: '<svg viewBox="0 0 24 24"><path d="M5 20h14v-2H5zm7-3 6-6-1.4-1.4-3.6 3.6V3h-2v10.2L7.4 9.6 6 11z"/></svg>',
  phoneapp: '<svg viewBox="0 0 24 24"><path d="M7 1h10a2 2 0 0 1 2 2v18a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2zm0 4v14h10V5z"/></svg>',
};
const PIN = (c, fav, big) => `<div class="pin${big ? ' big' : ''}"><svg viewBox="0 0 36 44"><path d="M18 1C8.6 1 1.5 8 1.5 17 1.5 29 18 43 18 43s16.5-14 16.5-26C34.5 8 27.4 1 18 1z" fill="${c}" stroke="#fff" stroke-width="2"/><path d="M12.5 10v7.5a2.5 2.5 0 0 0 2 2.4V29h2v-9.1a2.5 2.5 0 0 0 2-2.4V10h-1.5v6.5h-1V10h-1.5v6.5h-1V10zm11 0c-1.7 0-3 2.2-3 5.5v4.5h2V29h2V10z" fill="#fff"/></svg>${fav ? '<i>' + ico.heart + '</i>' : ''}</div>`;
const COL = { quiero: '#ffb400', ido: '#e8442e' };

/* ============ datos ============ */
const TIPOS = ['Tapas', 'Española', 'Gallega', 'Marisco', 'Carne / brasa', 'Italiana', 'Pizza', 'Hamburguesas', 'Japonesa', 'Asiática', 'Mexicana', 'Peruana', 'India', 'Vegetariana', 'Brunch', 'Cafetería', 'Dulces', 'Cócteles'];
const MOMENTOS = ['Desayuno', 'Brunch', 'Comida', 'Merienda', 'Cena', 'Copas'];
const EXTRAS = ['Terraza', 'Opciones veganas', 'Sin gluten', 'Hay que reservar', 'Para grupos', 'Pet friendly', 'Vistas', 'Menú del día'];
const LSK = 'bocado.v1';
let S = { places: [], lists: ['Para una cita', 'Con amigos', 'Brunch de domingo'], settings: { gkey: '', view: null } };
try { const raw = localStorage.getItem(LSK); if (raw) S = Object.assign(S, JSON.parse(raw)); } catch (e) {}
const save = () => { try { localStorage.setItem(LSK, JSON.stringify(S)); } catch (e) { toast('No se pudo guardar: almacenamiento lleno'); } };
try { navigator.storage?.persist?.(); } catch (e) {}

/* imágenes en IndexedDB */
let dbp;
const idb = () => dbp ||= new Promise((res, rej) => { const r = indexedDB.open('bocado', 1); r.onupgradeneeded = () => r.result.createObjectStore('img'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
const tx = async (mode, fn) => { const db = await idb(); return new Promise((res, rej) => { const t = db.transaction('img', mode); const st = t.objectStore('img'); const out = fn(st); t.oncomplete = () => res(out?.result); t.onerror = () => rej(t.error); }); };
const putImg = (id, blob) => tx('readwrite', st => st.put(blob, id));
const getImg = id => tx('readonly', st => st.get(id));
const delImg = id => tx('readwrite', st => st.delete(id));
const urlCache = new Map();
async function imgURL(id) { if (urlCache.has(id)) return urlCache.get(id); const b = await getImg(id).catch(() => null); if (!b) return ''; const u = URL.createObjectURL(b); urlCache.set(id, u); return u; }
async function hydrate(root = document) { for (const el of $$('[data-img]', root)) { const u = await imgURL(el.dataset.img); if (u) el.style.backgroundImage = `url("${u}")`; } }
function compress(file, max = 1600, q = .82) {
  return new Promise((res, rej) => {
    const img = new Image(); const u = URL.createObjectURL(file);
    img.onload = () => { let { width: w, height: h } = img; const k = Math.min(1, max / Math.max(w, h)); w = Math.round(w * k); h = Math.round(h * k);
      const c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').drawImage(img, 0, 0, w, h); URL.revokeObjectURL(u);
      c.toBlob(b => b ? res(b) : rej(), 'image/jpeg', q); };
    img.onerror = () => { URL.revokeObjectURL(u); rej(new Error('img')); }; img.src = u;
  });
}
async function storeFiles(files, max) { const ids = []; for (const f of files) { try { const b = await compress(f, max); const id = 'i' + uid(); await putImg(id, b); ids.push(id); } catch (e) { toast('No se pudo leer una imagen'); } } return ids; }
const allImgs = p => [...p.photos, ...p.recs.flatMap(r => r.shots), ...p.visits.flatMap(v => v.tickets)];

function fixPlace(p) {
  return Object.assign({ id: uid(), name: '', address: '', lat: null, lng: null, barrio: '', city: '', tipos: [], momentos: [], estado: 'quiero', fav: false, rating: 0, precio: 0, extras: [], listas: [], ig: '', web: '', phone: '', gmaps: '', g: null, photos: [], recs: [], comments: [], visits: [], created: Date.now() }, p);
}
S.places = S.places.map(fixPlace);
const byId = id => S.places.find(p => p.id === id);
const gmapsLink = p => p.g?.uri || p.gmaps || ('https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent([p.name, p.address].filter(Boolean).join(', ')) + (p.g?.placeId ? '&query_place_id=' + p.g.placeId : ''));
const igSearch = p => 'https://www.google.com/search?q=' + encodeURIComponent(`${p.name} ${p.city || p.barrio || ''} instagram`);

/* ============ filtros ============ */
const F = { q: '', estado: '', fav: false, barrio: new Set(), tipo: new Set(), momento: new Set(), precio: new Set(), extras: new Set(), lista: new Set(), rec: new Set(), open: false };
const any = (set, arr) => !set.size || arr.some(x => set.has(x));
function isOpenNow(periods) {
  if (!periods?.length) return null;
  const d = new Date(), now = d.getDay() * 1440 + d.getHours() * 60 + d.getMinutes();
  for (const p of periods) { if (!p.close) return true; const o = p.open.day * 1440 + p.open.hour * 60 + p.open.minute; let c = p.close.day * 1440 + p.close.hour * 60 + p.close.minute; if (c < o) c += 7 * 1440;
    if ((now >= o && now < c) || (now + 7 * 1440 >= o && now + 7 * 1440 < c)) return true; }
  return false;
}
function filtered() {
  const q = norm(F.q);
  return S.places.filter(p => {
    if (F.estado && p.estado !== F.estado) return false;
    if (F.fav && !p.fav) return false;
    if (F.barrio.size && !F.barrio.has(p.barrio)) return false;
    if (!any(F.tipo, p.tipos) || !any(F.momento, p.momentos) || !any(F.lista, p.listas) || !any(F.rec, p.recs.map(r => r.name))) return false;
    if (F.precio.size && !F.precio.has(p.precio)) return false;
    if (F.extras.size && ![...F.extras].every(x => p.extras.includes(x))) return false;
    if (F.open && isOpenNow(p.g?.periods) !== true) return false;
    if (q && !norm([p.name, p.address, p.barrio, p.tipos.join(' '), p.recs.map(r => r.name + ' ' + r.ig).join(' '), p.comments.map(c => c.text).join(' '), p.visits.map(v => v.items).join(' ')].join(' ')).includes(q)) return false;
    return true;
  }).sort((a, b) => (b.fav - a.fav) || (b.created - a.created));
}
const nFilters = () => F.barrio.size + F.tipo.size + F.momento.size + F.precio.size + F.extras.size + F.lista.size + F.rec.size + (F.open ? 1 : 0);
const uniq = arr => [...new Set(arr.filter(Boolean))].sort((a, b) => a.localeCompare(b, 'es'));
const allTipos = () => uniq([...TIPOS, ...S.places.flatMap(p => p.tipos)]);

/* ============ render panel ============ */
function renderQuick() {
  const c = s => S.places.filter(s).length;
  $('#quick').innerHTML = [
    `<button class="chip${!F.estado && !F.fav ? ' on' : ''}" data-q="">Todos · ${S.places.length}</button>`,
    `<button class="chip q${F.estado === 'quiero' ? ' on' : ''}" data-q="quiero"><span class="dot" style="background:${COL.quiero}"></span>Quiero ir · ${c(p => p.estado === 'quiero')}</button>`,
    `<button class="chip d${F.estado === 'ido' ? ' on' : ''}" data-q="ido"><span class="dot" style="background:${COL.ido}"></span>He ido · ${c(p => p.estado === 'ido')}</button>`,
    `<button class="chip${F.fav ? ' on' : ''}" data-q="fav">${ico.heart.replace('<svg', '<svg class="heart"')}Favoritos · ${c(p => p.fav)}</button>`,
    ...S.lists.map(l => `<button class="chip${F.lista.has(l) && F.lista.size === 1 ? ' on' : ''}" data-ql="${esc(l)}">${esc(l)}</button>`)
  ].join('');
}
function chipGroup(title, key, values, label = v => v) {
  if (!values.length) return '';
  return `<div class="fgroup"><h4>${title}</h4><div class="chips">${values.map(v => `<button class="chip${F[key].has(v) ? ' on' : ''}" data-f="${key}" data-v="${esc(v)}">${esc(label(v))}</button>`).join('')}</div></div>`;
}
function renderFilters() {
  const el = $('#filters');
  const used = k => uniq(S.places.flatMap(p => [].concat(p[k])));
  el.innerHTML = [
    `<div class="fgroup"><div class="chips"><button class="chip${F.open ? ' on' : ''}" data-open>Abierto ahora</button></div></div>`,
    chipGroup('Barrio', 'barrio', used('barrio')),
    chipGroup('Tipo de comida', 'tipo', used('tipos')),
    chipGroup('Momento', 'momento', MOMENTOS.filter(m => S.places.some(p => p.momentos.includes(m)))),
    chipGroup('Precio', 'precio', [1, 2, 3, 4].filter(n => S.places.some(p => p.precio === n)), n => '€'.repeat(n)),
    chipGroup('Extras', 'extras', used('extras')),
    chipGroup('Listas', 'lista', S.lists),
    chipGroup('Recomendado por', 'rec', uniq(S.places.flatMap(p => p.recs.map(r => r.name)))),
    nFilters() ? '<button class="fclear" data-clear>Quitar filtros</button>' : '',
    S.places.length ? '' : '<p class="muted">Los filtros aparecerán cuando añadas sitios con etiquetas.</p>'
  ].join('');
  const n = nFilters(); $('#fcount').hidden = !n; $('#fcount').textContent = n;
}
let selId = null;
function renderList() {
  const items = filtered();
  $('#count').textContent = S.places.length ? `${items.length} de ${S.places.length} sitios` : 'Tu mapa de sitios para comer';
  if (!S.places.length) {
    $('#list').innerHTML = `<div class="empty"><svg viewBox="0 0 120 120"><circle cx="60" cy="64" r="44" fill="var(--bg2)"/><circle cx="60" cy="64" r="30" fill="var(--bg)" stroke="var(--line)" stroke-width="3"/><path d="M60 14c-11 0-19 8-19 18.5C41 46 60 63 60 63s19-17 19-30.5C79 22 71 14 60 14z" fill="#e8442e"/><circle cx="60" cy="32" r="8" fill="#fff"/><rect x="20" y="52" width="4" height="34" rx="2" fill="var(--mute)"/><rect x="96" y="52" width="4" height="34" rx="2" fill="var(--mute)"/></svg><h3>Tu mapa está en blanco</h3><p>Pulsa <b>+</b> para guardar el primer sitio: búscalo por nombre o tócalo en el mapa.</p></div>`;
    return;
  }
  if (!items.length) { $('#list').innerHTML = `<div class="empty"><h3>Nada con estos filtros</h3><p>Prueba a quitar alguno.</p></div>`; return; }
  $('#list').innerHTML = items.map(p => `<button class="card${p.id === selId ? ' sel' : ''}" data-id="${p.id}">
    <div class="thumb" ${p.photos[0] ? `data-img="${p.photos[0]}"` : ''}>${p.photos[0] ? '' : esc(p.name.slice(0, 1).toUpperCase())}</div>
    <div class="info"><h3><span>${esc(p.name)}</span>${p.fav ? ico.heart.replace('<svg', '<svg class="heart"') : ''}</h3>
    <div class="meta">${esc([p.barrio, p.precio ? '€'.repeat(p.precio) : '', p.rating ? '★ ' + p.rating : (p.g?.rating ? 'Google ' + p.g.rating : '')].filter(Boolean).join(' · ') || p.address)}</div>
    <div class="tags"><span class="tag ${p.estado === 'ido' ? 'd' : 'q'}">${p.estado === 'ido' ? 'He ido' : 'Quiero ir'}</span>${p.tipos.slice(0, 2).map(t => `<span class="tag">${esc(t)}</span>`).join('')}${p.momentos.slice(0, 2).map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div></div></button>`).join('');
  hydrate($('#list'));
}
function renderAll() { renderQuick(); if (!$('#filters').hidden) renderFilters(); else { const n = nFilters(); $('#fcount').hidden = !n; $('#fcount').textContent = n; } renderList(); M.setMarkers(filtered()); }

/* ============ mapa: Leaflet (OpenStreetMap) o Google Maps ============ */
const M = {
  kind: 'leaflet', map: null, layer: null, markers: new Map(), pickCb: null, last: [],
  async init() {
    const v = S.settings.view || { lat: 40.4168, lng: -3.7038, z: 6 };
    if (S.settings.gkey) { try { await this.initGoogle(v); return; } catch (e) { console.warn(e); toast('No se pudo cargar Google Maps. Revisa la clave en Ajustes.'); } }
    this.kind = 'leaflet';
    const map = this.map = L.map('map', { zoomControl: false, attributionControl: true }).setView([v.lat, v.lng], v.z);
    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', { maxZoom: 20, maxNativeZoom: 19, attribution: 'Tiles &copy; Esri &mdash; Esri, HERE, Garmin, &copy; OpenStreetMap' }).addTo(map);
    this.layer = L.markerClusterGroup({ showCoverageOnHover: false, maxClusterRadius: 44 }).addTo(map);
    map.on('click', e => this.pickCb?.(e.latlng.lat, e.latlng.lng));
    map.on('moveend', () => { const c = map.getCenter(); S.settings.view = { lat: c.lat, lng: c.lng, z: map.getZoom() }; save(); });
  },
  loadGoogleScript() {
    return new Promise((res, rej) => {
      if (window.google?.maps?.importLibrary) return res();
      window.__gmok = res; const s = document.createElement('script');
      s.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(S.settings.gkey)}&v=weekly&language=es&region=ES&loading=async&callback=__gmok`;
      s.onerror = rej; document.head.append(s); setTimeout(() => rej(new Error('timeout')), 15000);
    });
  },
  async initGoogle(v) {
    await this.loadGoogleScript();
    const { Map } = await google.maps.importLibrary('maps');
    const { AdvancedMarkerElement } = await google.maps.importLibrary('marker');
    this.AME = AdvancedMarkerElement;
    this.kind = 'google';
    this.map = new Map($('#map'), { center: { lat: v.lat, lng: v.lng }, zoom: v.z, mapId: 'DEMO_MAP_ID', disableDefaultUI: true, gestureHandling: 'greedy', clickableIcons: true });
    this.map.addListener('click', e => {
      if (this.pickCb && e.latLng) { e.stop?.(); this.pickCb(e.latLng.lat(), e.latLng.lng(), e.placeId); return; }
      if (e.placeId) { e.stop?.(); previewG(e.placeId); }
    });
    this.map.addListener('idle', () => { const c = this.map.getCenter(); S.settings.view = { lat: c.lat(), lng: c.lng(), z: this.map.getZoom() }; save(); GC.moved(); });
    GC.show();
  },
  el(p) { const d = document.createElement('div'); d.innerHTML = PIN(COL[p.estado] || COL.quiero, p.fav, p.id === selId); return d.firstChild; },
  setMarkers(items) {
    this.last = items;
    if (!this.map) return;
    if (this.kind === 'leaflet') {
      this.layer.clearLayers();
      for (const p of items) { if (p.lat == null) continue;
        const m = L.marker([p.lat, p.lng], { icon: L.divIcon({ html: PIN(COL[p.estado] || COL.quiero, p.fav, p.id === selId), className: '', iconSize: [36, 44], iconAnchor: [18, 43] }), title: p.name, zIndexOffset: p.id === selId ? 1000 : 0 });
        m.on('click', () => openDetail(p.id)); this.layer.addLayer(m); }
    } else {
      for (const m of this.markers.values()) m.map = null; this.markers.clear();
      for (const p of items) { if (p.lat == null) continue;
        const m = new this.AME({ map: this.map, position: { lat: p.lat, lng: p.lng }, content: this.el(p), title: p.name, zIndex: p.id === selId ? 999 : 1, gmpClickable: true });
        m.addListener('click', () => openDetail(p.id)); this.markers.set(p.id, m); }
    }
  },
  center() { if (!this.map) return null; if (this.kind === 'leaflet') { const c = this.map.getCenter(); return { lat: c.lat, lng: c.lng }; } const c = this.map.getCenter(); return { lat: c.lat(), lng: c.lng() }; },
  bounds() { if (this.kind !== 'leaflet') return null; const b = this.map.getBounds(); return [b.getWest(), b.getNorth(), b.getEast(), b.getSouth()]; },
  fly(p, z = 16) { if (!this.map || p.lat == null) return; if (this.kind === 'leaflet') this.map.flyTo([p.lat, p.lng], Math.max(z, this.map.getZoom()), { duration: .8 }); else { this.map.panTo({ lat: p.lat, lng: p.lng }); if (this.map.getZoom() < z) this.map.setZoom(z); } },
  fit(items) { const pts = items.filter(p => p.lat != null); if (!pts.length) return toast('Aún no hay sitios en el mapa');
    if (pts.length === 1) return this.fly(pts[0], 15);
    if (this.kind === 'leaflet') this.map.fitBounds(pts.map(p => [p.lat, p.lng]), { padding: [50, 50] });
    else { const b = new google.maps.LatLngBounds(); pts.forEach(p => b.extend({ lat: p.lat, lng: p.lng })); this.map.fitBounds(b, 60); } },
  invalidate() { if (this.kind === 'leaflet') this.map?.invalidateSize(); },
};

/* ============ etiquetas de Google (Restaurantes, Bares…) ============ */
const GCATS = [
  ['restaurant', 'Restaurantes', '🍽️'], ['bar,pub,wine_bar', 'Bares', '🍸'], ['cafe,coffee_shop', 'Cafeterías', '☕'], ['breakfast_restaurant,brunch_restaurant', 'Desayunos y brunch', '🥞'],
  ['spanish_restaurant', 'Española', '🥘'], ['pizza_restaurant', 'Pizza', '🍕'], ['sushi_restaurant', 'Sushi', '🍣'], ['hamburger_restaurant', 'Hamburguesas', '🍔'],
  ['italian_restaurant', 'Italiana', '🍝'], ['mexican_restaurant', 'Mexicana', '🌮'], ['asian_restaurant', 'Asiática', '🥢'], ['vegetarian_restaurant', 'Vegetariana', '🥗'],
  ['bakery', 'Panaderías', '🥐'], ['ice_cream_shop', 'Helados', '🍦'], ['dessert_shop', 'Postres', '🍰'], ['meal_takeaway', 'Para llevar', '🥡'],
];
const GC = {
  active: null, marks: [], searchedAt: null, busy: false,
  show() { const w = $('#gcats'); w.hidden = false; this.render(); },
  render() { $('#gcats').innerHTML = GCATS.map(([t, n, e]) => `<button class="gcat${this.active === t ? ' on' : ''}" data-gcat="${t}"><span aria-hidden="true">${e}</span>${n}</button>`).join(''); },
  clear() { for (const m of this.marks) m.map = null; this.marks = []; $('#gzone').hidden = true; },
  moved() { if (!this.active || !this.searchedAt || this.busy) return; const c = M.map.getCenter(); const d = Math.hypot(c.lat() - this.searchedAt.lat, c.lng() - this.searchedAt.lng);
    if (d > 0.004 || M.map.getZoom() !== this.searchedAt.z) $('#gzone').hidden = false; },
  async toggle(t) { if (this.active === t) { this.active = null; this.clear(); this.render(); return; } this.active = t; this.render(); await this.search(); },
  async search() {
    const t = this.active; if (!t || M.kind !== 'google') return; this.busy = true; $('#gzone').hidden = true;
    try {
      const { Place, SearchNearbyRankPreference } = await google.maps.importLibrary('places');
      const c = M.map.getCenter(), b = M.map.getBounds();
      let radius = 1500; if (b) { const ne = b.getNorthEast(); const dy = (ne.lat() - c.lat()) * 111320, dx = (ne.lng() - c.lng()) * 111320 * Math.cos(c.lat() * Math.PI / 180); radius = Math.min(50000, Math.max(300, Math.hypot(dx, dy))); }
      const { places } = await Place.searchNearby({ fields: ['id', 'displayName', 'location', 'rating', 'userRatingCount'], locationRestriction: { center: c, radius }, includedPrimaryTypes: t.split(','), maxResultCount: 20, rankPreference: SearchNearbyRankPreference.POPULARITY, language: 'es', region: 'es' });
      if (this.active !== t) return;
      this.clear(); this.searchedAt = { lat: c.lat(), lng: c.lng(), z: M.map.getZoom() };
      const emoji = (GCATS.find(x => x[0] === t) || [])[2] || '📍';
      const mine = new Set(S.places.map(p => p.g?.placeId).filter(Boolean));
      for (const p of places || []) { if (!p.location || mine.has(p.id)) continue;
        const d = document.createElement('div'); d.className = 'gpin';
        d.innerHTML = `<span class="ge">${emoji}</span>${p.rating ? `<b>${String(p.rating).replace('.', ',')}</b>` : ''}<span class="gn">${esc(p.displayName || '')}</span>`;
        const m = new M.AME({ map: M.map, position: p.location, content: d, title: p.displayName || '', zIndex: 0, gmpClickable: true });
        m.addListener('click', () => previewG(p.id)); this.marks.push(m); }
      if (!this.marks.length) toast('No hay sitios de ese tipo en esta zona');
    } catch (e) { console.warn(e); toast('No se pudo buscar en Google. ¿Está activada «Places API (New)»?'); this.active = null; this.render(); }
    finally { this.busy = false; }
  },
};
$('#gcats').addEventListener('click', e => { const b = e.target.closest('[data-gcat]'); if (b) GC.toggle(b.dataset.gcat); });
$('#gzone').onclick = () => GC.search();

/* ============ geocodificación ============ */
async function osmSearch(q) {
  const c = M.center(); let vb = '';
  const b = M.bounds(); if (b) vb = `&viewbox=${b.join(',')}`;
  const r = await fetch(`https://nominatim.openstreetmap.org/search?format=jsonv2&addressdetails=1&limit=8&accept-language=es${vb}&q=${encodeURIComponent(q)}`);
  const js = await r.json();
  return js.map(x => ({ name: x.name || x.display_name.split(',')[0], address: x.display_name, lat: +x.lat, lng: +x.lon, barrio: barrioOf(x.address), city: cityOf(x.address) }));
}
async function osmReverse(lat, lng) {
  try { const r = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&addressdetails=1&zoom=18&accept-language=es&lat=${lat}&lon=${lng}`); const x = await r.json();
    return { address: x.display_name || '', barrio: barrioOf(x.address), city: cityOf(x.address), name: x.name || '' }; } catch (e) { return {}; }
}
const barrioOf = a => a ? (a.neighbourhood || a.quarter || a.suburb || a.city_district || a.village || a.town || '') : '';
const cityOf = a => a ? (a.city || a.town || a.village || a.municipality || '') : '';
const GFIELDS_BASIC = ['id', 'displayName', 'formattedAddress', 'location'];
const GFIELDS_FULL = ['id', 'displayName', 'formattedAddress', 'location', 'addressComponents', 'rating', 'userRatingCount', 'googleMapsURI', 'websiteURI', 'nationalPhoneNumber', 'regularOpeningHours', 'priceLevel', 'photos', 'primaryTypeDisplayName'];
const gReady = () => M.kind === 'google' && window.google?.maps;
async function gSearch(q) {
  const { Place } = await google.maps.importLibrary('places');
  const c = M.center();
  const { places } = await Place.searchByText({ textQuery: q, fields: GFIELDS_BASIC, maxResultCount: 8, language: 'es', locationBias: c ? { center: c, radius: 30000 } : undefined });
  return places.map(p => ({ gid: p.id, name: p.displayName, address: p.formattedAddress, lat: p.location.lat(), lng: p.location.lng() }));
}
const PRICE = { INEXPENSIVE: 1, MODERATE: 2, EXPENSIVE: 3, VERY_EXPENSIVE: 4 };
async function gDetails(id) {
  const { Place } = await google.maps.importLibrary('places');
  const p = new Place({ id, requestedLanguage: 'es' });
  await p.fetchFields({ fields: GFIELDS_FULL });
  const comp = t => p.addressComponents?.find(c => c.types.includes(t))?.longText || '';
  const hours = p.regularOpeningHours;
  return {
    name: p.displayName, address: p.formattedAddress, lat: p.location.lat(), lng: p.location.lng(), web: p.websiteURI || '', phone: p.nationalPhoneNumber || '',
    barrio: comp('neighborhood') || comp('sublocality_level_1') || comp('sublocality') || '', city: comp('locality'),
    precio: PRICE[p.priceLevel] || 0, type: p.primaryTypeDisplayName || '',
    g: { placeId: p.id, rating: p.rating ?? null, count: p.userRatingCount ?? 0, uri: p.googleMapsURI || '', hours: hours?.weekdayDescriptions || [],
      periods: (hours?.periods || []).map(x => ({ open: x.open && { day: x.open.day, hour: x.open.hour, minute: x.open.minute }, close: x.close && { day: x.close.day, hour: x.close.hour, minute: x.close.minute } })), updated: Date.now() },
    photoUris: (p.photos || []).slice(0, 6).map(ph => ph.getURI({ maxWidth: 900 })),
  };
}
function parseGmapsUrl(u) {
  const out = {}; let m;
  if ((m = u.match(/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/)) || (m = u.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/)) || (m = u.match(/[?&](?:q|query|ll)=(-?\d+\.\d+),\s*(-?\d+\.\d+)/))) { out.lat = +m[1]; out.lng = +m[2]; }
  if ((m = u.match(/\/place\/([^/@]+)/))) out.name = decodeURIComponent(m[1].replace(/\+/g, ' '));
  return out;
}

/* ============ hojas y diálogos ============ */
const sheet = $('#sheet'), dlg = $('#dlg');
function openSheet(html) { $('#sheetBody').innerHTML = html; sheet.hidden = false; $('.sheet-card', sheet).scrollTop = 0; hydrate(sheet); }
function closeSheet() { sheet.hidden = true; $('#sheetBody').innerHTML = ''; if (selId) { selId = null; renderList(); M.setMarkers(M.last); } }
function openDlg(html) { $('#dlgBody').innerHTML = html; dlg.hidden = false; hydrate(dlg); }
function closeDlg() { dlg.hidden = true; $('#dlgBody').innerHTML = ''; }
function ask(text, okLabel = 'Borrar') { return new Promise(res => { openDlg(`<div class="pad"><h3 style="font-size:20px;margin-bottom:8px">${esc(text)}</h3><p class="muted">No se puede deshacer.</p><div class="actions"><button class="btn ghost" data-a="no">Cancelar</button><button class="btn pri" data-a="yes">${esc(okLabel)}</button></div></div>`);
  $('#dlgBody').onclick = e => { const a = e.target.closest('[data-a]')?.dataset.a; if (a) { $('#dlgBody').onclick = null; closeDlg(); res(a === 'yes'); } }; }); }
let tt; function toast(t) { const el = $('#toast'); el.textContent = t; el.hidden = false; clearTimeout(tt); tt = setTimeout(() => el.hidden = true, 3200); }
sheet.addEventListener('click', e => { if (e.target.closest('[data-close]') && !e.target.closest('#vform,#rform')) closeSheet(); });
dlg.addEventListener('click', e => { if (e.target.closest('[data-close]')) closeDlg(); });
document.addEventListener('keydown', e => { if (e.key !== 'Escape') return; if (!$('#viewer').hidden) $('#viewer').hidden = true; else if (!dlg.hidden) closeDlg(); else if (!sheet.hidden) closeSheet(); });
document.addEventListener('click', async e => { const ph = e.target.closest('[data-view]'); if (!ph || e.target.closest('.rm')) return; const u = ph.dataset.src || await imgURL(ph.dataset.view); if (u) { $('#viewerImg').src = u; $('#viewer').hidden = false; } });
$('#viewer').addEventListener('click', () => $('#viewer').hidden = true);

/* ============ ficha del sitio ============ */
const gal = (ids, kind, sm) => `<div class="gal${sm ? ' sm' : ''}">${ids.map(id => `<button class="ph" data-img="${id}" data-view="${id}" aria-label="Ver foto"><span class="rm" data-rm="${kind}" data-img-id="${id}" role="button" aria-label="Quitar">✕</span></button>`).join('')}<label class="addph">${ico.save.replace('viewBox', 'style="transform:rotate(180deg)" viewBox')}<br>Añadir<input type="file" accept="image/*" multiple data-up="${kind}"></label></div>`;
const starsHtml = (n, attr = 'data-rate') => `<div class="stars">${[1, 2, 3, 4, 5].map(i => `<button class="${i <= n ? 'on' : ''}" ${attr}="${i}" aria-label="${i} estrellas">${ico.star}</button>`).join('')}</div>`;
let gPhotoCache = new Map();
function openDetail(id) {
  const p = byId(id); if (!p) return;
  selId = id; renderList(); M.setMarkers(M.last); M.fly(p);
  const open = isOpenNow(p.g?.periods);
  const ig = igHandle(p.ig);
  const spent = p.visits.reduce((s, v) => s + (+v.total || 0), 0);
  openSheet(`<div data-pid="${p.id}">
  <div class="hero${p.photos[0] || gPhotoCache.get(id) ? '' : ' noimg'}" ${p.photos[0] ? `data-img="${p.photos[0]}"` : gPhotoCache.get(id) ? `style="background-image:url('${esc(gPhotoCache.get(id))}')"` : ''}>
    <button class="icon-btn ed" data-act="edit" aria-label="Editar">${ico.edit}</button><button class="icon-btn x" data-close aria-label="Cerrar">${ico.x}</button></div>
  <div class="pad dh"><h2>${esc(p.name)}</h2>
    <div class="meta">${esc([p.barrio, p.city].filter(Boolean).join(', '))}${p.address ? ' · ' + esc(p.address) : ''}</div>
    <div class="tags" style="margin-top:10px">${[...p.tipos, ...p.momentos].map(t => `<span class="tag">${esc(t)}</span>`).join('')}${p.precio ? `<span class="tag">${'€'.repeat(p.precio)}</span>` : ''}${p.extras.map(t => `<span class="tag">${esc(t)}</span>`).join('')}${p.listas.map(t => `<span class="tag q">${esc(t)}</span>`).join('')}</div>
  </div>
  <div class="pad" style="padding-top:0;display:grid;gap:14px">
    <div class="row"><div class="seg" style="flex:1"><button class="${p.estado === 'quiero' ? 'on q' : ''}" data-estado="quiero">Quiero ir</button><button class="${p.estado === 'ido' ? 'on d' : ''}" data-estado="ido">He ido</button></div>
      <button class="favbtn${p.fav ? ' on' : ''}" data-act="fav" aria-label="Favorito">${ico.heart}</button></div>
    <div class="row" style="justify-content:space-between"><span class="muted">Mi valoración</span>${starsHtml(p.rating)}</div>
    <div class="links">
      <a class="lnk g" href="${esc(gmapsLink(p))}" target="_blank" rel="noopener">${ico.g}<span>Google Maps<small>Ver ficha y cómo llegar</small></span></a>
      ${ig ? `<a class="lnk ig" href="https://instagram.com/${esc(ig)}" target="_blank" rel="noopener">${ico.ig}<span>Instagram<small>@${esc(ig)}</small></span></a>` : `<a class="lnk ig" href="${esc(igSearch(p))}" target="_blank" rel="noopener">${ico.ig}<span>Buscar Instagram<small>Luego pega el @ en Editar</small></span></a>`}
      ${p.web ? `<a class="lnk" href="${esc(p.web)}" target="_blank" rel="noopener">${ico.web}<span>Web<small>${esc(p.web.replace(/^https?:\/\/(www\.)?/, '').slice(0, 24))}</small></span></a>` : ''}
      ${p.phone ? `<a class="lnk" href="tel:${esc(p.phone.replace(/\s/g, ''))}">${ico.phone}<span>Llamar<small>${esc(p.phone)}</small></span></a>` : ''}
    </div>
    ${p.g ? `<div class="item"><div class="ginfo">${p.g.rating ? `<span class="gr">★ ${String(p.g.rating).replace('.', ',')}</span><span class="muted">${p.g.count} reseñas en Google</span>` : ''}${open === true ? '<span class="open">Abierto ahora</span>' : open === false ? '<span class="closed">Cerrado ahora</span>' : ''}</div>
      ${p.g.hours?.length ? `<details><summary>Horario</summary><ul>${p.g.hours.map(h => `<li>${esc(h)}</li>`).join('')}</ul></details>` : ''}
      ${gReady() ? `<button class="mini" data-act="grefresh">Actualizar datos de Google</button>` : ''}</div>` : gReady() ? `<button class="btn ghost" data-act="glink">${ico.g} Vincular con Google Maps</button>` : ''}
  </div>
  <div class="sec"><div class="sec-h"><h3>Mis fotos</h3></div>${gal(p.photos, 'photos')}</div>
  <div class="sec"><div class="sec-h"><h3>Visitas y tickets</h3><button class="add-s" data-act="visit">+ Visita</button></div>
    ${p.visits.length ? `<p class="muted" style="margin:-4px 0 10px">${p.visits.length} ${p.visits.length === 1 ? 'visita' : 'visitas'}${spent ? ' · ' + eur(spent) + ' en total' : ''}</p>` : '<p class="muted">Guarda cada visita con la foto del ticket para recordar los precios de ese día.</p>'}
    ${[...p.visits].sort((a, b) => b.date.localeCompare(a.date)).map(v => `<div class="item"><div class="item-h"><div><b>${esc(fmtDate(v.date))}</b>${v.people ? `<span class="muted"> · ${esc(v.people)} pers.</span>` : ''}${v.repeat === true ? '<span class="tag d" style="margin-left:6px">Repetiría</span>' : v.repeat === false ? '<span class="tag" style="margin-left:6px">No repetiría</span>' : ''}</div><div class="row" style="gap:2px">${v.total ? `<span class="price">${esc(eur(v.total))}</span>` : ''}<button class="mini" data-act="visit" data-vid="${v.id}">Editar</button></div></div>
      ${v.items ? `<p>${esc(v.items)}</p>` : ''}${v.people && v.total ? `<p class="muted">${esc(eur(v.total / v.people))} por persona</p>` : ''}${v.tickets.length ? `<div class="gal sm">${v.tickets.map(t => `<button class="ph" data-img="${t}" data-view="${t}" aria-label="Ver ticket"></button>`).join('')}</div>` : ''}</div>`).join('')}
  </div>
  <div class="sec"><div class="sec-h"><h3>Recomendado por</h3><button class="add-s" data-act="rec">+ Añadir</button></div>
    ${p.recs.length ? '' : '<p class="muted">Guarda aquí las capturas del influencer o amiga que te lo recomendó.</p>'}
    ${p.recs.map(r => `<div class="item"><div class="item-h"><div><b>${esc(r.name || '@' + igHandle(r.ig))}</b>${r.ig ? ` <a href="https://instagram.com/${esc(igHandle(r.ig))}" target="_blank" rel="noopener" class="muted" style="color:#d6249f">@${esc(igHandle(r.ig))}</a>` : ''}</div><button class="mini" data-act="rec" data-rid="${r.id}">Editar</button></div>${r.note ? `<p>${esc(r.note)}</p>` : ''}${r.shots.length ? `<div class="gal sm">${r.shots.map(t => `<button class="ph" data-img="${t}" data-view="${t}" aria-label="Ver captura"></button>`).join('')}</div>` : ''}</div>`).join('')}
  </div>
  <div class="sec"><div class="sec-h"><h3>Comentarios</h3></div>
    ${p.comments.map(c => `<div class="item"><div class="item-h"><span class="muted">${esc(fmtDate(c.date))}</span><button class="mini" data-delc="${c.id}">Borrar</button></div><p>${esc(c.text)}</p></div>`).join('')}
    <div class="cbox"><textarea class="inp" id="newc" rows="2" placeholder="Qué pedir, con quién ir, notas…"></textarea><button class="btn dark" data-act="comment">Guardar</button></div>
  </div>
  <div class="sec" style="padding-bottom:calc(24px + var(--sab))"><button class="btn danger" data-act="del">Borrar este sitio</button></div></div>`);
  if (p.g?.placeId && gReady() && !p.photos[0] && !gPhotoCache.has(id)) gDetails(p.g.placeId).then(d => { if (d.photoUris[0]) { gPhotoCache.set(id, d.photoUris[0]); const h = $('.hero', sheet); if (h && $('[data-pid]', sheet)?.dataset.pid === id) { h.classList.remove('noimg'); h.style.backgroundImage = `url("${d.photoUris[0]}")`; } } }).catch(() => {});
}
const curP = () => byId($('[data-pid]', sheet)?.dataset.pid);
$('#sheetBody').addEventListener('click', async e => {
  const p = curP(); const t = e.target.closest('button,[data-rm]'); if (!t) return;
  if (t.dataset.rm && p) { e.stopPropagation(); if (!await ask('¿Quitar esta foto?', 'Quitar')) return; const k = t.dataset.imgId; p.photos = p.photos.filter(x => x !== k); delImg(k); save(); openDetail(p.id); renderList(); return; }
  if (!p) return;
  if (t.dataset.estado) { p.estado = t.dataset.estado; save(); renderAll(); openDetail(p.id); return; }
  if (t.dataset.rate) { const n = +t.dataset.rate; p.rating = p.rating === n ? 0 : n; save(); renderList(); openDetail(p.id); return; }
  if (t.dataset.delc) { p.comments = p.comments.filter(c => c.id !== t.dataset.delc); save(); openDetail(p.id); return; }
  const a = t.dataset.act;
  if (a === 'fav') { p.fav = !p.fav; save(); renderAll(); openDetail(p.id); }
  else if (a === 'edit') openForm(p.id);
  else if (a === 'comment') { const v = $('#newc').value.trim(); if (!v) return; p.comments.push({ id: uid(), text: v, date: today() }); save(); openDetail(p.id); }
  else if (a === 'visit') openVisit(p, t.dataset.vid);
  else if (a === 'rec') openRec(p, t.dataset.rid);
  else if (a === 'del') { if (await ask(`¿Borrar «${p.name}»?`)) { allImgs(p).forEach(delImg); S.places = S.places.filter(x => x !== p); save(); closeSheet(); renderAll(); toast('Sitio borrado'); } }
  else if (a === 'grefresh' || a === 'glink') {
    try { let gid = p.g?.placeId; if (!gid) { const r = await gSearch(`${p.name} ${p.address}`); if (!r[0]) return toast('No lo encuentro en Google'); gid = r[0].gid; }
      const d = await gDetails(gid); applyG(p, d, a === 'glink'); save(); renderAll(); openDetail(p.id); toast('Datos de Google actualizados'); } catch (err) { toast('Error con Google: ' + (err.message || err)); }
  }
});
$('#sheetBody').addEventListener('change', async e => {
  const inp = e.target.closest('[data-up]'); if (!inp) return; const p = curP(); if (!p || !inp.files.length) return;
  toast('Guardando fotos…'); const ids = await storeFiles([...inp.files]); p.photos.push(...ids); save(); renderList(); openDetail(p.id);
});
function applyG(p, d, fillEmpty = true) {
  p.g = d.g; if (!p.lat || fillEmpty) { p.lat = d.lat; p.lng = d.lng; }
  for (const k of ['address', 'web', 'phone', 'barrio', 'city']) if (d[k] && (!p[k] || k === 'phone' || k === 'web')) p[k] = d[k];
  if (!p.precio && d.precio) p.precio = d.precio;
  if (!p.ig && /instagram\.com\//.test(d.web)) p.ig = igHandle(d.web);
  if (d.photoUris?.[0]) gPhotoCache.set(p.id, d.photoUris[0]);
}

/* ============ vista previa de un sitio de Google ============ */
async function previewG(placeId) {
  const mine = S.places.find(p => p.g?.placeId === placeId); if (mine) return openDetail(mine.id);
  openDlg('<div class="pad"><p class="muted">Cargando datos de Google…</p></div>');
  let d; try { d = await gDetails(placeId); } catch (e) { closeDlg(); return toast('No se pudieron cargar los datos de Google'); }
  const open = isOpenNow(d.g.periods);
  openDlg(`<div>${d.photoUris[0] ? `<div class="hero" style="background-image:url('${esc(d.photoUris[0])}');height:180px"></div>` : ''}
    <div class="pad" style="display:grid;gap:10px"><div class="row" style="justify-content:space-between;flex-wrap:nowrap"><h2 style="font-size:24px">${esc(d.name)}</h2><button class="icon-btn" data-close aria-label="Cerrar">${ico.x}</button></div>
    <div class="ginfo">${d.g.rating ? `<span class="gr">★ ${String(d.g.rating).replace('.', ',')}</span><span class="muted">${d.g.count} reseñas</span>` : ''}${d.type ? `<span class="tag">${esc(d.type)}</span>` : ''}${d.precio ? `<span class="tag">${'€'.repeat(d.precio)}</span>` : ''}${open === true ? '<span class="open">Abierto ahora</span>' : open === false ? '<span class="closed">Cerrado ahora</span>' : ''}</div>
    <p class="muted" style="margin:0">${esc(d.address)}</p>
    ${d.g.hours.length ? `<details><summary>Horario</summary><ul>${d.g.hours.map(h => `<li>${esc(h)}</li>`).join('')}</ul></details>` : ''}
    ${d.photoUris.length > 1 ? `<div class="gal sm">${d.photoUris.slice(1).map(u => `<button class="ph" style="background-image:url('${esc(u)}')" data-view="g" data-src="${esc(u)}" aria-label="Ver foto"></button>`).join('')}</div>` : ''}
    <div class="actions"><a class="btn ghost" style="display:grid;place-items:center;text-decoration:none" href="${esc(d.g.uri)}" target="_blank" rel="noopener">Ver en Google Maps</a><button class="btn pri" id="gsave">Guardar en Bocado</button></div></div></div>`);
  $('#gsave').onclick = () => { closeDlg(); const pre = { name: d.name }; applyG(pre, d, true); openForm(null, pre); };
}

/* ============ visitas / tickets ============ */
function openVisit(p, vid) {
  const v = vid ? p.visits.find(x => x.id === vid) : { id: uid(), date: today(), total: '', people: 2, items: '', repeat: null, tickets: [] };
  const draft = { ...v, tickets: [...v.tickets] };
  const draw = () => {
    openDlg(`<form class="pad form" id="vform"><h2>${vid ? 'Editar visita' : 'Nueva visita'}</h2>
      <div class="two"><div class="fl"><label for="vd">Fecha</label><input class="inp" type="date" id="vd" value="${esc(draft.date)}" required></div>
      <div class="fl"><label for="vt">Total pagado (€)</label><input class="inp" type="number" step="0.01" min="0" inputmode="decimal" id="vt" value="${esc(draft.total)}"></div></div>
      <div class="fl"><label for="vp">Personas</label><input class="inp" type="number" min="1" id="vp" value="${esc(draft.people)}"></div>
      <div class="fl"><label for="vi">Qué pedimos y precios</label><textarea class="inp" id="vi" placeholder="Croquetas 9 €, pulpo 18 €…">${esc(draft.items)}</textarea></div>
      <div class="fl"><span class="lbl">¿Repetirías?</span><div class="seg"><button type="button" class="${draft.repeat === true ? 'on d' : ''}" data-rep="1">Sí</button><button type="button" class="${draft.repeat === false ? 'on' : ''}" data-rep="0">No</button></div></div>
      <div class="fl"><span class="lbl">Fotos del ticket</span>${gal(draft.tickets, 'tickets', true)}</div>
      <div class="actions">${vid ? '<button type="button" class="btn danger" data-vdel>Borrar</button>' : ''}<button type="button" class="btn ghost" data-close>Cancelar</button><button class="btn pri">Guardar</button></div></form>`);
    const f = $('#vform'); const sync = () => { draft.date = $('#vd').value; draft.total = $('#vt').value; draft.people = $('#vp').value; draft.items = $('#vi').value; };
    f.onclick = async e => { const t = e.target.closest('[data-rep],[data-rm],[data-vdel],[data-close]'); if (!t) return;
      if (t.dataset.close !== undefined) return closeDlg();
      sync(); if (t.dataset.rep) { const val = t.dataset.rep === '1'; draft.repeat = draft.repeat === val ? null : val; draw(); }
      else if (t.dataset.rm) { e.stopPropagation(); draft.tickets = draft.tickets.filter(x => x !== t.dataset.imgId); draw(); }
      else if (t.dataset.vdel !== undefined) { closeDlg(); if (await ask('¿Borrar esta visita?')) { v.tickets.forEach(delImg); p.visits = p.visits.filter(x => x.id !== v.id); save(); openDetail(p.id); } else openVisit(p, vid); } };
    f.onchange = async e => { const inp = e.target.closest('[data-up]'); if (!inp) return; sync(); toast('Guardando ticket…'); draft.tickets.push(...await storeFiles([...inp.files], 2200)); draw(); };
    f.onsubmit = e => { e.preventDefault(); sync(); v.tickets.filter(x => !draft.tickets.includes(x)).forEach(delImg);
      Object.assign(v, draft, { total: draft.total === '' ? '' : +draft.total, people: +draft.people || '' });
      if (!vid) p.visits.push(v); if (p.estado !== 'ido') p.estado = 'ido'; save(); closeDlg(); renderAll(); openDetail(p.id); };
  };
  draw();
}
/* ============ recomendado por ============ */
function openRec(p, rid) {
  const r = rid ? p.recs.find(x => x.id === rid) : { id: uid(), name: '', ig: '', note: '', shots: [] };
  const draft = { ...r, shots: [...r.shots] };
  const names = uniq(S.places.flatMap(x => x.recs.map(y => y.name)));
  const draw = () => {
    openDlg(`<form class="pad form" id="rform"><h2>Recomendado por</h2>
      <div class="fl"><label for="rn">Nombre</label><input class="inp" id="rn" list="recnames" value="${esc(draft.name)}" placeholder="Ej. Comer en Madrid, mi prima Lucía…"><datalist id="recnames">${names.map(n => `<option value="${esc(n)}">`).join('')}</datalist></div>
      <div class="fl"><label for="ri">Su Instagram</label><input class="inp" id="ri" value="${esc(draft.ig)}" placeholder="@usuario o enlace al perfil" autocapitalize="off"></div>
      <div class="fl"><label for="rno">Qué dijo</label><textarea class="inp" id="rno" placeholder="Lo que recomienda pedir…">${esc(draft.note)}</textarea></div>
      <div class="fl"><span class="lbl">Capturas de pantalla</span>${gal(draft.shots, 'shots', true)}</div>
      <div class="actions">${rid ? '<button type="button" class="btn danger" data-rdel>Borrar</button>' : ''}<button type="button" class="btn ghost" data-close>Cancelar</button><button class="btn pri">Guardar</button></div></form>`);
    const f = $('#rform'); const sync = () => { draft.name = $('#rn').value.trim(); draft.ig = igHandle($('#ri').value); draft.note = $('#rno').value; };
    $('#rn').onchange = () => { const known = S.places.flatMap(x => x.recs).find(y => y.name === $('#rn').value && y.ig); if (known && !$('#ri').value) $('#ri').value = '@' + known.ig; };
    f.onclick = async e => { const t = e.target.closest('[data-rm],[data-rdel],[data-close]'); if (!t) return;
      if (t.dataset.close !== undefined) return closeDlg(); sync();
      if (t.dataset.rm) { e.stopPropagation(); draft.shots = draft.shots.filter(x => x !== t.dataset.imgId); draw(); }
      else if (t.dataset.rdel !== undefined) { closeDlg(); if (await ask('¿Borrar esta recomendación?')) { r.shots.forEach(delImg); p.recs = p.recs.filter(x => x.id !== r.id); save(); renderAll(); openDetail(p.id); } else openRec(p, rid); } };
    f.onchange = async e => { const inp = e.target.closest('[data-up]'); if (!inp) return; sync(); toast('Guardando capturas…'); draft.shots.push(...await storeFiles([...inp.files], 1800)); draw(); };
    f.onsubmit = e => { e.preventDefault(); sync(); if (!draft.name && !draft.ig) return toast('Pon al menos un nombre o un Instagram');
      if (!draft.name) draft.name = '@' + draft.ig; r.shots.filter(x => !draft.shots.includes(x)).forEach(delImg); Object.assign(r, draft); if (!rid) p.recs.push(r); save(); closeDlg(); renderAll(); openDetail(p.id); };
  };
  draw();
}

/* ============ alta / edición ============ */
let D = null; // borrador del formulario
function openForm(id, preset) {
  const base = id ? byId(id) : fixPlace(preset || {});
  D = JSON.parse(JSON.stringify(base)); D._new = !id; D._gphoto = null; D._results = null;
  drawForm();
}
function tagPick(key, values, custom) {
  return `<div class="chips">${values.map(v => `<button type="button" class="chip${D[key].includes(v) ? ' on' : ''}" data-tg="${key}" data-v="${esc(v)}">${esc(v)}</button>`).join('')}</div>${custom ? `<div class="addchip"><input class="inp" data-newtag="${key}" placeholder="${custom}"><button type="button" class="btn" data-addtag="${key}" style="min-height:40px">Añadir</button></div>` : ''}`;
}
function drawForm() {
  const g = gReady();
  const locOk = D.lat != null;
  openSheet(`<form class="pad form" id="pform">
    <div class="row" style="justify-content:space-between"><h2>${D._new ? 'Nuevo sitio' : 'Editar sitio'}</h2><button type="button" class="icon-btn" data-close aria-label="Cerrar">${ico.x}</button></div>
    ${D._new ? `<div class="fl"><label for="fs">Busca el local ${g ? 'en Google Maps' : 'por nombre o dirección'}</label>
      <div class="row" style="flex-wrap:nowrap"><input class="inp" id="fs" placeholder="Ej. Casa Dani Madrid" enterkeyhint="search"><button type="button" class="btn dark" data-act="search" aria-label="Buscar">${ico.search}</button></div>
      <div class="results" id="fres">${D._results ? (D._results.length ? D._results.map((r, i) => `<button type="button" class="res" data-ri="${i}"><b>${esc(r.name)}</b><span>${esc(r.address)}</span></button>`).join('') : '<p class="muted">Sin resultados. Prueba con nombre + ciudad, o márcalo en el mapa.</p>') : ''}</div></div>` : ''}
    <div class="locbox${locOk ? ' ok' : ''}">${ico.g}<span style="flex:1">${locOk ? 'Ubicación guardada' + (D.g?.placeId ? ' y vinculada a Google Maps' : '') : 'Sin ubicación todavía'}</span><button type="button" class="btn" style="min-height:38px;padding:0 12px;background:var(--bg)" data-act="pick">${locOk ? 'Mover' : 'Marcar en el mapa'}</button></div>
    <div class="fl"><label for="fn">Nombre</label><input class="inp" id="fn" value="${esc(D.name)}" required></div>
    <div class="fl"><label for="fa">Dirección</label><input class="inp" id="fa" value="${esc(D.address)}"></div>
    <div class="two"><div class="fl"><label for="fb">Barrio</label><input class="inp" id="fb" list="barrios" value="${esc(D.barrio)}"><datalist id="barrios">${uniq(S.places.map(p => p.barrio)).map(b => `<option value="${esc(b)}">`).join('')}</datalist></div>
    <div class="fl"><label for="fc">Ciudad</label><input class="inp" id="fc" value="${esc(D.city)}"></div></div>
    <div class="fl"><span class="lbl">Estado</span><div class="row"><div class="seg" style="flex:1"><button type="button" class="${D.estado === 'quiero' ? 'on q' : ''}" data-st="quiero">Quiero ir</button><button type="button" class="${D.estado === 'ido' ? 'on d' : ''}" data-st="ido">He ido</button></div><button type="button" class="favbtn${D.fav ? ' on' : ''}" data-act="fav" aria-label="Favorito">${ico.heart}</button></div></div>
    <div class="two"><div class="fl"><span class="lbl">Mi valoración</span>${starsHtml(D.rating, 'data-frate')}</div>
    <div class="fl"><span class="lbl">Precio</span><div class="seg">${[1, 2, 3, 4].map(n => `<button type="button" class="${D.precio === n ? 'on' : ''}" data-pr="${n}">${'€'.repeat(n)}</button>`).join('')}</div></div></div>
    <div class="fl"><span class="lbl">Momento</span>${tagPick('momentos', MOMENTOS)}</div>
    <div class="fl"><span class="lbl">Tipo de comida</span>${tagPick('tipos', uniq([...allTipos(), ...D.tipos]), 'Otro tipo…')}</div>
    <div class="fl"><span class="lbl">Extras</span>${tagPick('extras', uniq([...EXTRAS, ...S.places.flatMap(p => p.extras), ...D.extras]), 'Otro extra…')}</div>
    <div class="fl"><span class="lbl">Listas</span>${tagPick('listas', uniq([...S.lists, ...D.listas]), 'Nueva lista…')}</div>
    <div class="fl"><label for="fi">Instagram del local</label><input class="inp" id="fi" value="${esc(D.ig ? '@' + igHandle(D.ig) : '')}" placeholder="@local o enlace" autocapitalize="off">
      ${D.name ? `<p class="muted" style="margin:6px 0 0"><a href="${esc(igSearch(D))}" target="_blank" rel="noopener" style="color:var(--tom)">Buscar su Instagram en Google</a> y pega aquí el @.</p>` : ''}</div>
    <div class="fl"><label for="fg">Enlace de Google Maps (opcional)</label><input class="inp" id="fg" value="${esc(D.gmaps)}" placeholder="Pega el enlace de compartir de Google Maps"></div>
    <div class="two"><div class="fl"><label for="fw">Web</label><input class="inp" id="fw" value="${esc(D.web)}" inputmode="url"></div><div class="fl"><label for="fp">Teléfono</label><input class="inp" id="fp" value="${esc(D.phone)}" inputmode="tel"></div></div>
    ${D._new ? `<div class="fl"><span class="lbl">Fotos</span>${gal(D.photos, 'photos')}</div>` : ''}
    <div class="actions"><button type="button" class="btn ghost" data-close>Cancelar</button><button class="btn pri">${D._new ? 'Guardar sitio' : 'Guardar cambios'}</button></div>
  </form>`);
  const f = $('#pform');
  $('#fs')?.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); doSearch(); } });
  $('#fg').addEventListener('change', () => { const r = parseGmapsUrl($('#fg').value); syncForm(); if (r.lat != null) { D.lat = r.lat; D.lng = r.lng; if (!D.name && r.name) D.name = r.name; fillReverse(); drawForm(); toast('Ubicación sacada del enlace'); } else if ($('#fg').value) toast('Ese enlace no trae coordenadas; marca el sitio en el mapa'); });
  f.onsubmit = e => { e.preventDefault(); submitForm(); };
}
function syncForm() {
  if (!$('#pform')) return;
  const v = id => $('#' + id)?.value ?? '';
  Object.assign(D, { name: v('fn').trim(), address: v('fa').trim(), barrio: v('fb').trim(), city: v('fc').trim(), ig: igHandle(v('fi')), gmaps: v('fg').trim(), web: v('fw').trim(), phone: v('fp').trim() });
  if (D.web && !/^https?:/.test(D.web)) D.web = 'https://' + D.web;
}
async function doSearch() {
  syncForm(); const q = $('#fs').value.trim(); if (!q) return;
  $('#fres').innerHTML = '<p class="muted">Buscando…</p>';
  try { D._results = gReady() ? await gSearch(q) : await osmSearch(q); } catch (e) { D._results = []; toast('No se pudo buscar ahora. ¿Hay conexión?'); }
  const keep = q; drawForm(); $('#fs').value = keep;
}
async function fillReverse() { if (D.address && D.barrio) return; const r = await osmReverse(D.lat, D.lng); syncForm(); for (const k of ['address', 'barrio', 'city']) if (!D[k] && r[k]) D[k] = r[k]; if ($('#pform')) { $('#fa').value = D.address; $('#fb').value = D.barrio; $('#fc').value = D.city; } }
$('#sheetBody').addEventListener('click', async e => {
  if (!$('#pform')) return; const t = e.target.closest('button,[data-rm]'); if (!t) return;
  if (t.dataset.rm) { e.stopPropagation(); syncForm(); const k = t.dataset.imgId; D.photos = D.photos.filter(x => x !== k); delImg(k); drawForm(); return; }
  if (t.dataset.ri) { syncForm(); const r = D._results[+t.dataset.ri]; D._results = null;
    if (r.gid) { try { const d = await gDetails(r.gid); Object.assign(D, { name: d.name }); applyG(D, d, true); if (d.type && !D.tipos.length) {} } catch (err) { toast('Error con Google: ' + err.message); } }
    else { Object.assign(D, { name: D.name || r.name, address: r.address, lat: r.lat, lng: r.lng, barrio: r.barrio || D.barrio, city: r.city || D.city }); if (r.name) D.name = r.name; }
    M.fly(D, 16); drawForm(); return; }
  syncForm();
  if (t.dataset.st) { D.estado = t.dataset.st; drawForm(); }
  else if (t.dataset.frate) { const n = +t.dataset.frate; D.rating = D.rating === n ? 0 : n; drawForm(); }
  else if (t.dataset.pr) { const n = +t.dataset.pr; D.precio = D.precio === n ? 0 : n; drawForm(); }
  else if (t.dataset.tg) { const k = t.dataset.tg, v = t.dataset.v; D[k] = D[k].includes(v) ? D[k].filter(x => x !== v) : [...D[k], v]; drawForm(); }
  else if (t.dataset.addtag) { const k = t.dataset.addtag; const v = $(`[data-newtag="${k}"]`).value.trim(); if (v) { if (!D[k].includes(v)) D[k].push(v); if (k === 'listas' && !S.lists.includes(v)) { S.lists.push(v); save(); } drawForm(); } }
  else if (t.dataset.act === 'fav') { D.fav = !D.fav; drawForm(); }
  else if (t.dataset.act === 'search') doSearch();
  else if (t.dataset.act === 'pick') startPick();
});
$('#sheetBody').addEventListener('change', async e => {
  if (!$('#pform')) return; const inp = e.target.closest('[data-up]'); if (!inp) return; syncForm(); toast('Guardando fotos…'); D.photos.push(...await storeFiles([...inp.files])); drawForm();
});
$('#sheetBody').addEventListener('keydown', e => { const k = e.target.dataset?.newtag; if (k && e.key === 'Enter') { e.preventDefault(); $(`[data-addtag="${k}"]`).click(); } });
function startPick() {
  syncForm(); sheet.hidden = true; $('#pickHint').hidden = false; document.body.classList.add('pmini'); $('#panel').classList.add('mini');
  M.pickCb = async (lat, lng, placeId) => {
    endPick(); D.lat = lat; D.lng = lng;
    if (placeId && gReady()) { try { const d = await gDetails(placeId); if (!D.name) D.name = d.name; applyG(D, d, true); } catch (e) {} }
    sheet.hidden = false; drawForm(); fillReverse(); toast('Ubicación marcada');
  };
}
function endPick() { M.pickCb = null; $('#pickHint').hidden = true; document.body.classList.remove('pmini'); $('#panel').classList.remove('mini'); }
$('#pickCancel').onclick = () => { endPick(); sheet.hidden = false; };
function submitForm() {
  syncForm(); if (!D.name) return toast('Ponle un nombre');
  const { _new, _gphoto, _results, ...data } = D;
  if (_new) S.places.push(fixPlace(data)); else Object.assign(byId(D.id), data);
  for (const l of data.listas) if (!S.lists.includes(l)) S.lists.push(l);
  save(); D = null; renderAll(); openDetail(data.id); if (data.lat == null) toast('Guardado sin ubicación: edítalo para marcarlo en el mapa');
}

/* ============ ¿Dónde como hoy? ============ */
function roulette() {
  const pool = filtered().filter(p => p.lat != null);
  if (!pool.length) return toast(S.places.length ? 'Ningún sitio cumple los filtros' : 'Añade sitios primero');
  const hint = nFilters() || F.estado || F.fav ? 'Entre los sitios que cumplen tus filtros' : 'Entre todos tus sitios. Usa los filtros para afinar (p. ej. Cena + Quiero ir)';
  openDlg(`<div class="roulette"><h3 style="font-size:22px">¿Dónde como hoy?</h3><p class="muted">${esc(hint)}</p><div class="big" id="rbig"></div><p class="muted" id="rmeta"></p><div class="actions" style="justify-content:center"><button class="btn ghost" id="ragain">Otra vez</button><button class="btn pri" id="rgo" disabled>Ver ficha</button></div></div>`);
  let pick; const spin = () => { $('#rgo').disabled = true; let n = 0; const steps = matchMedia('(prefers-reduced-motion:reduce)').matches ? 1 : 14;
    const tick = () => { pick = pool[Math.floor(Math.random() * pool.length)]; $('#rbig').textContent = pick.name; $('#rmeta').textContent = [pick.barrio, ...pick.tipos.slice(0, 2)].filter(Boolean).join(' · ');
      if (++n < steps) setTimeout(tick, 40 + n * 12); else $('#rgo').disabled = false; }; tick(); };
  spin(); $('#ragain').onclick = spin; $('#rgo').onclick = () => { closeDlg(); openDetail(pick.id); };
}

/* ============ menú, ajustes, copia ============ */
function openMenu() {
  openDlg(`<div class="pad"><h3 style="font-size:22px;margin-bottom:10px">Bocado</h3><div class="menu">
    <button data-m="recs">${ico.people} Ranking de recomendadores</button>
    <button data-m="lists">${ico.list} Mis listas</button>
    <button data-m="google">${ico.key} Conectar Google Maps ${S.settings.gkey ? '<span class="tag d">activo</span>' : ''}</button>
    <button data-m="install">${ico.phoneapp} Instalar como app</button>
    <button data-m="export">${ico.save} Hacer copia de seguridad</button>
    <button data-m="import">${ico.save.replace('viewBox', 'style="transform:rotate(180deg)" viewBox')} Restaurar copia</button></div>
    <p class="muted" style="margin-top:12px">Tus datos y fotos se guardan solo en este dispositivo. Haz copias de vez en cuando para pasarlas a otro móvil u ordenador.</p></div>`);
  $('#dlgBody').onclick = e => { const m = e.target.closest('[data-m]')?.dataset.m; if (!m) return; $('#dlgBody').onclick = null;
    ({ recs: openRanking, lists: openLists, google: openGoogle, install: openInstall, export: doExport, import: () => { closeDlg(); $('#importFile').click(); } })[m](); };
}
function openRanking() {
  const map = new Map();
  for (const p of S.places) for (const r of p.recs) { const k = norm(r.name || r.ig); if (!map.has(k)) map.set(k, { name: r.name, ig: r.ig, places: [] }); const o = map.get(k); if (!o.ig && r.ig) o.ig = r.ig; o.places.push(p); }
  const rows = [...map.values()].map(o => { const rated = o.places.filter(p => p.estado === 'ido' && p.rating); return { ...o, avg: rated.length ? rated.reduce((s, p) => s + p.rating, 0) / rated.length : null, tried: rated.length }; })
    .sort((a, b) => (b.avg ?? -1) - (a.avg ?? -1) || b.places.length - a.places.length);
  openDlg(`<div class="pad"><div class="row" style="justify-content:space-between"><h3 style="font-size:22px">Quién acierta más</h3><button class="icon-btn" data-close aria-label="Cerrar">${ico.x}</button></div>
    <p class="muted">Media de tus valoraciones en los sitios que te recomendaron y ya has probado.</p>
    ${rows.length ? rows.map(o => `<div class="rank"><div class="av">${esc((o.name || '?').replace('@', '').slice(0, 1).toUpperCase())}</div><div class="grow"><b>${esc(o.name)}</b><div class="muted">${o.places.length} ${o.places.length === 1 ? 'sitio' : 'sitios'}${o.tried ? ` · ${o.tried} probados` : ''}</div>${o.ig ? `<a href="https://instagram.com/${esc(igHandle(o.ig))}" target="_blank" rel="noopener">@${esc(igHandle(o.ig))}</a>` : ''}</div><div class="price">${o.avg ? '★ ' + o.avg.toFixed(1).replace('.', ',') : '–'}</div></div>`).join('') : '<p class="muted">Aún no hay recomendaciones guardadas.</p>'}</div>`);
}
function openLists() {
  const draw = () => openDlg(`<div class="pad form"><div class="row" style="justify-content:space-between"><h2>Mis listas</h2><button class="icon-btn" data-close aria-label="Cerrar">${ico.x}</button></div>
    ${S.lists.map((l, i) => `<div class="rank"><div class="grow"><b>${esc(l)}</b><div class="muted">${S.places.filter(p => p.listas.includes(l)).length} sitios</div></div><button class="mini" data-show="${i}">Ver en el mapa</button><button class="mini" data-ldel="${i}">Borrar</button></div>`).join('')}
    <div class="addchip"><input class="inp" id="nl" placeholder="Nueva lista, p. ej. Brunch de domingo"><button class="btn" id="nladd" style="min-height:40px">Crear</button></div></div>`);
  draw();
  $('#dlgBody').onclick = async e => { const t = e.target;
    if (t.id === 'nladd') { const v = $('#nl').value.trim(); if (v && !S.lists.includes(v)) { S.lists.push(v); save(); renderAll(); } draw(); }
    else if (t.dataset.show) { const l = S.lists[+t.dataset.show]; F.lista = new Set([l]); $('#dlgBody').onclick = null; closeDlg(); renderAll(); M.fit(filtered()); }
    else if (t.dataset.ldel) { const l = S.lists[+t.dataset.ldel]; S.lists = S.lists.filter(x => x !== l); S.places.forEach(p => p.listas = p.listas.filter(x => x !== l)); F.lista.delete(l); save(); renderAll(); draw(); } };
}
function openGoogle() {
  openDlg(`<form class="pad form" id="gform"><div class="row" style="justify-content:space-between"><h2>Conectar Google Maps</h2><button type="button" class="icon-btn" data-close aria-label="Cerrar">${ico.x}</button></div>
    <p class="muted" style="margin:0">Con tu clave de Google, el mapa base pasa a ser Google Maps y al añadir un sitio se traen su valoración, horario, web, teléfono, fotos y el enlace a su ficha. Sin clave, la app usa OpenStreetMap.</p>
    <div class="fl"><label for="gk">Clave de API de Google Maps</label><input class="inp" id="gk" value="${esc(S.settings.gkey)}" placeholder="AIza…" autocapitalize="off" autocomplete="off" spellcheck="false"></div>
    <div class="note">Pasos: en <a href="https://console.cloud.google.com/google/maps-apis/start" target="_blank" rel="noopener">Google Cloud</a> crea un proyecto, activa <b>Maps JavaScript API</b> y <b>Places API (New)</b>, crea una clave y restríngela a esta web (referentes HTTP) y a esas dos APIs. Google da un uso gratuito mensual que de sobra cubre un uso personal.</div>
    <div class="actions">${S.settings.gkey ? '<button type="button" class="btn danger" id="gdel">Quitar clave</button>' : ''}<button class="btn pri">Guardar y recargar</button></div></form>`);
  $('#gdel')?.addEventListener('click', () => { S.settings.gkey = ''; save(); location.reload(); });
  $('#gform').onsubmit = e => { e.preventDefault(); S.settings.gkey = $('#gk').value.trim(); save(); location.reload(); };
}
let installEvt = null; addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; });
function openInstall() {
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
  const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  openDlg(`<div class="pad form"><div class="row" style="justify-content:space-between"><h2>Instalar Bocado</h2><button class="icon-btn" data-close aria-label="Cerrar">${ico.x}</button></div>
    ${standalone ? '<p>Ya la estás usando como app.</p>' : installEvt ? '<button class="btn pri" id="doinst">Instalar ahora</button>' : ''}
    <div class="note"><b>iPhone (Safari):</b> botón Compartir → «Añadir a pantalla de inicio».<br><b>Android (Chrome):</b> menú ⋮ → «Instalar aplicación».<br><b>Ordenador (Chrome o Edge):</b> icono de instalar en la barra de direcciones.</div>
    ${ios ? '<p class="muted">En iPhone hay que abrirla en Safari para poder instalarla.</p>' : ''}</div>`);
  $('#doinst')?.addEventListener('click', async () => { installEvt.prompt(); await installEvt.userChoice; installEvt = null; closeDlg(); });
}
const blobToData = b => new Promise(r => { const fr = new FileReader(); fr.onload = () => r(fr.result); fr.readAsDataURL(b); });
async function doExport() {
  closeDlg(); toast('Preparando copia…');
  const imgs = {}; for (const p of S.places) for (const id of allImgs(p)) { const b = await getImg(id).catch(() => null); if (b) imgs[id] = await blobToData(b); }
  const blob = new Blob([JSON.stringify({ app: 'bocado', v: 1, date: new Date().toISOString(), data: S, imgs })], { type: 'application/json' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `bocado-copia-${today()}.json`; document.body.append(a); a.click(); a.remove();
  toast('Copia descargada');
}
$('#importFile').addEventListener('change', async e => {
  const f = e.target.files[0]; if (!f) return; e.target.value = '';
  try { const js = JSON.parse(await f.text()); if (js.app !== 'bocado') throw 0;
    if (S.places.length && !await ask('¿Restaurar la copia? Se añadirán los sitios que no tengas ya.', 'Restaurar')) return;
    for (const [id, d] of Object.entries(js.imgs || {})) await putImg(id, await (await fetch(d)).blob());
    const have = new Set(S.places.map(p => p.id)); let n = 0;
    for (const p of js.data.places || []) if (!have.has(p.id)) { S.places.push(fixPlace(p)); n++; }
    S.lists = uniq([...S.lists, ...(js.data.lists || [])]); if (!S.settings.gkey && js.data.settings?.gkey) S.settings.gkey = js.data.settings.gkey;
    save(); renderAll(); M.fit(S.places); toast(`${n} sitios restaurados`);
  } catch (err) { toast('Ese archivo no es una copia de Bocado'); }
});

/* ============ eventos del panel ============ */
$('#q').addEventListener('input', e => { F.q = e.target.value; renderList(); M.setMarkers(filtered()); });
$('#filterBtn').onclick = () => { const f = $('#filters'); f.hidden = !f.hidden; $('#filterBtn').setAttribute('aria-expanded', !f.hidden); if (!f.hidden) { renderFilters(); setPanel('full'); } };
$('#quick').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.ql) { const l = b.dataset.ql; F.lista = F.lista.has(l) && F.lista.size === 1 ? new Set() : new Set([l]); }
  else if (b.dataset.q === 'fav') F.fav = !F.fav; else if (b.dataset.q) F.estado = F.estado === b.dataset.q ? '' : b.dataset.q; else { F.estado = ''; F.fav = false; F.lista.clear(); }
  renderAll(); });
$('#filters').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.clear !== undefined) { for (const k of ['barrio', 'tipo', 'momento', 'precio', 'extras', 'lista', 'rec']) F[k].clear(); F.open = false; }
  else if (b.dataset.open !== undefined) { F.open = !F.open; if (F.open && !S.places.some(p => p.g?.periods?.length)) toast('Solo funciona con sitios vinculados a Google Maps'); }
  else { const k = b.dataset.f; let v = b.dataset.v; if (k === 'precio') v = +v; F[k].has(v) ? F[k].delete(v) : F[k].add(v); }
  renderFilters(); renderQuick(); renderList(); M.setMarkers(filtered()); });
$('#list').addEventListener('click', e => { const c = e.target.closest('.card'); if (c) openDetail(c.dataset.id); });
$('#addBtn').onclick = () => openForm();
$('#randomBtn').onclick = roulette;
$('#menuBtn').onclick = openMenu;
$('#fitBtn').onclick = () => M.fit(filtered());
$('#locBtn').onclick = () => { if (!navigator.geolocation) return toast('Tu navegador no da la ubicación');
  navigator.geolocation.getCurrentPosition(pos => M.fly({ lat: pos.coords.latitude, lng: pos.coords.longitude }, 15), () => toast('No tengo permiso para tu ubicación'), { enableHighAccuracy: true, timeout: 10000 }); };
/* hoja inferior en móvil */
function setPanel(s) { const p = $('#panel'); p.classList.toggle('full', s === 'full'); p.classList.toggle('mini', s === 'mini'); document.body.classList.toggle('pfull', s === 'full'); document.body.classList.toggle('pmini', s === 'mini'); setTimeout(() => M.invalidate(), 300); }
const pstate = () => $('#panel').classList.contains('full') ? 'full' : $('#panel').classList.contains('mini') ? 'mini' : 'mid';
const togglePanel = () => { document.activeElement?.blur?.(); setPanel({ mini: 'mid', mid: 'full', full: 'mid' }[pstate()]); };
$('#grab').onclick = togglePanel;
$('#mapBtn').onclick = () => { document.activeElement?.blur?.(); setPanel('mid'); };
let y0 = null;
for (const el of [$('#grab'), $('.top')]) {
  el.addEventListener('touchstart', e => { y0 = e.touches[0].clientY; }, { passive: true });
  el.addEventListener('touchend', e => { if (y0 == null) return; const dy = e.changedTouches[0].clientY - y0; y0 = null; if (Math.abs(dy) < 25) return;
    e.preventDefault(); document.activeElement?.blur?.(); const s = pstate(); setPanel(dy < 0 ? (s === 'mini' ? 'mid' : 'full') : (s === 'full' ? 'mid' : 'mini')); });
}
$('#q').addEventListener('focus', () => { if (innerWidth <= 760) setPanel('full'); });

/* ============ arranque ============ */
(async () => {
  await M.init();
  renderAll();
  if (S.places.length && !S.settings.view) M.fit(S.places);
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
})();
}
