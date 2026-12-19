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
  clock: '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 2a8 8 0 1 1 0 16 8 8 0 0 1 0-16zm-1 3v6l5 3 1-1.7-4-2.4V7z"/></svg>',
  bm: '<svg viewBox="0 0 24 24"><path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1zm1 2v12.6l5-2.9 5 2.9V5z"/></svg>',
  bmOn: '<svg viewBox="0 0 24 24"><path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1z"/></svg>',
  share: '<svg viewBox="0 0 24 24"><path d="m12 2 4.2 4.2-1.4 1.4L13 5.8V15h-2V5.8L9.2 7.6 7.8 6.2zM5 10h4v2H6v8h12v-8h-3v-2h4a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V11a1 1 0 0 1 1-1z"/></svg>',
  dir: '<svg viewBox="0 0 24 24"><path d="M21.7 11.3 12.7 2.3a1 1 0 0 0-1.4 0l-9 9a1 1 0 0 0 0 1.4l9 9a1 1 0 0 0 1.4 0l9-9a1 1 0 0 0 0-1.4zM14 14.5V12h-4v3H8v-4a1 1 0 0 1 1-1h5V7.5l3.5 3.5z"/></svg>',
  cal: '<svg viewBox="0 0 24 24"><path d="M7 2h2v2h6V2h2v2h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2zM5 10v10h14V10zm2 2h4v4H7z"/></svg>',
  menu: '<svg viewBox="0 0 24 24"><path d="M5 2h11l3 3v15a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm2 6v2h10V8zm0 4v2h10v-2zm0 4v2h6v-2z"/></svg>',
  heart: '<svg viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>',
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
  back: '<svg viewBox="0 0 24 24"><path d="M20 11H7.8l5.6-5.6L12 4l-8 8 8 8 1.4-1.4L7.8 13H20z"/></svg>',
  plus: '<svg viewBox="0 0 24 24"><path d="M11 4h2v7h7v2h-7v7h-2v-7H4v-2h7z"/></svg>',
  cloud: '<svg viewBox="0 0 24 24"><path d="M19.4 10A7.5 7.5 0 0 0 5.2 8 6 6 0 0 0 6 20h13a5 5 0 0 0 .4-10z"/></svg>',
  phoneapp: '<svg viewBox="0 0 24 24"><path d="M7 1h10a2 2 0 0 1 2 2v18a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2zm0 4v14h10V5z"/></svg>',
};
const FORK = '<svg viewBox="0 0 24 24"><path d="M7 2v7.2A2.8 2.8 0 0 0 9 12v10h2V12a2.8 2.8 0 0 0 2-2.8V2h-1.6v7h-1.1V2H8.7v7H7.6V2zm11 0c-1.9 0-3.4 2.5-3.4 6.2v5H17V22h2V2z"/></svg>';
const PIN = (c, fav, big, icon) => `<div class="pin${big ? ' big' : ''}" style="--c:${c}"><span class="pb">${icon || FORK}</span>${fav ? '<i>' + ico.heart + '</i>' : ''}</div>`;
const COL = { quiero: '#7a2f3d', ido: '#b89b62', fav: '#c2415d' };
/* Favorito, Quiero ir y He ido son tres categorías separadas */
const estOf = p => p.fav ? 'fav' : p.estado === 'ido' ? 'ido' : 'quiero';
const colOf = p => COL[estOf(p)];
const estLabel = p => ({ fav: 'Favorito', ido: 'He ido', quiero: 'Quiero ir' })[estOf(p)];
const triedP = p => p.fav || p.estado === 'ido';

/* ============ datos ============ */
const TIPOS = ['Española', 'Gallega', 'Marisco', 'Carne', 'Brasa', 'Italiana', 'Pizza', 'Hamburguesas', 'Japonesa', 'Asiática', 'Mexicana', 'Peruana', 'India'];
const MOMENTOS = ['Desayuno', 'Brunch', 'Comer / cenar', 'Merienda'];
const PLANES = ['Amigos', 'Pareja', 'Ocasión especial', 'Con padres', 'Con niños', 'Trabajo'];
const EXTRAS = ['Terraza', 'Pet friendly', 'Sin gluten', 'Opciones veganas', 'Admite reservas', 'Para grupos', 'Vistas', 'Menú del día', 'Cena y copas', 'Vegetariano', 'Para ver deportes', 'Accesible', 'Parking gratis', 'Parking de pago', 'Aparcar en la calle', 'Aparcacoches'];
const CHECKS = [['Pet friendly', 'Pet friendly'], ['Sin gluten', 'Gluten free'], ['Opciones veganas', 'Vegano'], ['Admite reservas', 'Reservas'], ['Cena y copas', 'Cena y copas'], ['Vegetariano', 'Vegetariano'], ['Para ver deportes', 'Para ver deportes'], ['Accesible', 'Accesible en silla de ruedas']];
const PARKING = ['Parking gratis', 'Parking de pago', 'Aparcar en la calle', 'Aparcacoches'];
const LSK = 'bocado.v1'; // se mantiene el nombre interno para no perder los datos guardados
/* clave de Google Maps: la tuya de Ajustes o, si no hay, la que viene con la app */
const gKey = () => S.settings.gkey || window.MAPETITO_CLOUD?.gmapsKey || '';
let S = { places: [], lists: ['Para una cita', 'Con amigos', 'Brunch de domingo'], settings: { gkey: '', view: null } };
try { const raw = localStorage.getItem(LSK); if (raw) S = Object.assign(S, JSON.parse(raw)); } catch (e) {}
S.places.forEach(p => { const i = p.extras?.indexOf('Sobremesa'); if (i >= 0) p.extras[i] = 'Cena y copas'; }); // nombre antiguo
/* tipos de cocina antiguos (dic. 2026): «Carne / brasa» se separa; brunch y vegetariana pasan a momento y extra; el resto se quita */
S.places.forEach(p => { if (!p.tipos?.some(t => ['Carne / brasa', 'Tapas', 'Brunch', 'Cafetería', 'Dulces', 'Cócteles', 'Vegetariana'].includes(t))) return;
  const add = (k, v) => { p[k] = p[k] || []; if (!p[k].includes(v)) p[k].push(v); };
  if (p.tipos.includes('Carne / brasa')) { add('tipos', 'Carne'); add('tipos', 'Brasa'); }
  if (p.tipos.includes('Brunch')) add('momentos', 'Brunch');
  if (p.tipos.includes('Vegetariana')) add('extras', 'Vegetariano');
  p.tipos = p.tipos.filter(t => !['Carne / brasa', 'Tapas', 'Brunch', 'Cafetería', 'Dulces', 'Cócteles', 'Vegetariana'].includes(t)); });
const save = () => { const ch = track(); try { localStorage.setItem(LSK, JSON.stringify(S)); } catch (e) { toast('No se pudo guardar: almacenamiento lleno'); } if (ch) Cloud.queue(); };
try { navigator.storage?.persist?.(); } catch (e) {}

/* imágenes en IndexedDB */
let dbp;
const idb = () => dbp ||= new Promise((res, rej) => { const r = indexedDB.open('bocado', 1); r.onupgradeneeded = () => r.result.createObjectStore('img'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
const tx = async (mode, fn) => { const db = await idb(); return new Promise((res, rej) => { const t = db.transaction('img', mode); const st = t.objectStore('img'); const out = fn(st); t.oncomplete = () => res(out?.result); t.onerror = () => rej(t.error); }); };
const putImg = (id, blob) => tx('readwrite', st => st.put(blob, id));
const getImg = id => tx('readonly', st => st.get(id));
const delImg = id => { Cloud.remove(id); return tx('readwrite', st => st.delete(id)); };
/* si la foto no está en este dispositivo pero sí en la nube, la trae */
const getImgAny = async id => (await getImg(id).catch(() => null)) || (Cloud.on ? await Cloud.download(id).catch(() => null) : null);
const urlCache = new Map();
async function imgURL(id) { if (urlCache.has(id)) return urlCache.get(id); const b = await getImgAny(id); if (!b) return ''; const u = URL.createObjectURL(b); urlCache.set(id, u); return u; }
async function hydrate(root = document) { for (const el of $$('[data-img]', root)) { const u = await imgURL(el.dataset.img); if (u && !el.dataset.gok) el.style.backgroundImage = `url("${u}")`; } }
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

const MOM_OLD = { Comida: 'Comer / cenar', Cena: 'Comer / cenar' }, EXT_OLD = { 'Hay que reservar': 'Admite reservas' };
function fixPlace(p) {
  if (p.momentos?.some(m => MOM_OLD[m])) p.momentos = [...new Set(p.momentos.map(m => MOM_OLD[m] || m))];
  if (p.extras?.some(m => EXT_OLD[m])) p.extras = [...new Set(p.extras.map(m => EXT_OLD[m] || m))];
  if (p.fav && p.estado) p.estado = '';
  if (p.locales?.length > 1) p.locales = p.locales.slice(0, 1);
  return Object.assign({ id: uid(), name: '', address: '', lat: null, lng: null, barrio: '', city: '', locales: [], tipos: [], momentos: [], planes: [], estado: 'quiero', fav: false, rating: 0, precio: 0, extras: [], listas: [], ig: '', web: '', phone: '', gmaps: '', g: null, photos: [], recs: [], comments: [], visits: [], created: Date.now() }, p);
}
S.places = S.places.map(fixPlace);
/* app de iPhone: sin la barra de flechas / OK encima del teclado */
try { if (window.Capacitor?.getPlatform?.() === 'ios') window.Capacitor.Plugins.Keyboard?.setAccessoryBarVisible?.({ isVisible: false })?.catch?.(() => {}); } catch (e) {}
/* al escribir: mueve la pantalla para que el campo quede a la vista, encima del teclado */
const fieldIn = el => !!el && !!el.matches?.('textarea,input:not([type]),input[type=text],input[type=search],input[type=email],input[type=url],input[type=tel],input[type=number],input[type=password]') && !el.closest('.searchbox');
function showField(el) { if (!fieldIn(el) || document.activeElement !== el) return; try { el.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) { el.scrollIntoView(); } }
document.addEventListener('focusin', e => { const el = e.target; if (!fieldIn(el)) return; setTimeout(() => showField(el), 350); setTimeout(() => showField(el), 700); });
try { const K = window.Capacitor?.Plugins?.Keyboard;
  K?.addListener?.('keyboardWillShow', () => document.body.classList.add('kb'));
  K?.addListener?.('keyboardWillHide', () => document.body.classList.remove('kb'));
  K?.addListener?.('keyboardDidShow', () => setTimeout(() => showField(document.activeElement), 50)); } catch (e) {}
/* en el navegador: si el teclado ocupa media pantalla, también se esconde el menú de abajo */
window.visualViewport?.addEventListener('resize', () => { if (!window.Capacitor?.isNativePlatform?.()) document.body.classList.toggle('kb', innerHeight - visualViewport.height > 150); });
window.visualViewport?.addEventListener('resize', () => showField(document.activeElement));

/* ============ cuenta (Supabase) ============ */
/* Cada sitio lleva «mod» (última edición) y los borrados dejan una marca en S.del,
   así se pueden juntar los datos de varios dispositivos sin perder nada. */
S.del ||= {}; S.delLists ||= {}; S.listAdd ||= {}; S.profile ||= { name: '', avatar: '', mod: 0 };
const profStr = () => { const { mod, ...r } = S.profile; return JSON.stringify(r); };
let prevProf = profStr();
const pStr = p => { const { mod, ...r } = p; return JSON.stringify(r); };
let snap = new Map(S.places.map(p => [p.id, pStr(p)])), prevLists = [...S.lists];
function track() {
  const now = Date.now(), seen = new Set(); let ch = false;
  for (const p of S.places) { seen.add(p.id); const s = pStr(p); if (snap.get(p.id) !== s) { p.mod = now; snap.set(p.id, s); delete S.del[p.id]; ch = true; } }
  for (const id of [...snap.keys()]) if (!seen.has(id)) { S.del[id] = now; snap.delete(id); ch = true; }
  for (const l of S.lists) if (!prevLists.includes(l)) { S.listAdd[l] = now; ch = true; }
  for (const l of prevLists) if (!S.lists.includes(l)) { S.delLists[l] = now; ch = true; }
  prevLists = [...S.lists];
  if (profStr() !== prevProf) { S.profile.mod = now; prevProf = profStr(); ch = true; }
  return ch;
}
const pTime = p => p.mod || p.created || 0;
const maxMerge = (a = {}, b = {}) => { const o = { ...a }; for (const [k, v] of Object.entries(b)) o[k] = Math.max(v, o[k] || 0); return o; };
function mergeData(R) {
  if (!R) return false;
  const before = JSON.stringify([S.places, S.lists, S.profile]);
  if (R.profile && (R.profile.mod || 0) > (S.profile.mod || 0)) S.profile = { ...R.profile };
  S.del = maxMerge(S.del, R.del); S.delLists = maxMerge(S.delLists, R.delLists); S.listAdd = maxMerge(S.listAdd, R.listAdd);
  const m = new Map();
  for (const p of R.places || []) m.set(p.id, p);
  for (const p of S.places) { const o = m.get(p.id); if (!o || pTime(p) >= pTime(o)) m.set(p.id, p); }
  S.places = [...m.values()].filter(p => !(S.del[p.id] >= pTime(p))).map(fixPlace);
  S.lists = [...new Set([...S.lists, ...(R.lists || [])])].filter(l => !(S.delLists[l] > (S.listAdd[l] || 0)));
  if (!S.settings.gkey && R.settings?.gkey) S.settings.gkey = R.settings.gkey;
  snap = new Map(S.places.map(p => [p.id, pStr(p)])); prevLists = [...S.lists]; prevProf = profStr();
  try { localStorage.setItem(LSK, JSON.stringify(S)); } catch (e) {}
  return before !== JSON.stringify([S.places, S.lists, S.profile]);
}

const CFG = window.MAPETITO_CLOUD || {};
const Cloud = {
  sess: (() => { try { return JSON.parse(localStorage.getItem('mapetito.sess')); } catch (e) { return null; } })(),
  status: 'idle', last: +localStorage.getItem('mapetito.last') || 0, err: '', timer: null, busy: null, again: false, refreshing: null,
  get ready() { return !!(CFG.url && CFG.key); },
  get on() { return this.ready && !!this.sess; },
  base() { return CFG.url.replace(/\/+$/, ''); },
  setSess(j) {
    this.sess = j ? { at: j.access_token, rt: j.refresh_token, exp: Date.now() + (j.expires_in || 3600) * 1000, email: j.user?.email || this.sess?.email, uid: j.user?.id || this.sess?.uid } : null;
    j ? localStorage.setItem('mapetito.sess', JSON.stringify(this.sess)) : localStorage.removeItem('mapetito.sess');
    const meta = j?.user?.user_metadata; const nm = meta?.full_name || meta?.name;
    if (nm && !S.profile.name) { S.profile.name = nm; save(); }
  },
  async token() {
    if (!this.sess) return null;
    if (Date.now() < this.sess.exp - 60000) return this.sess.at;
    this.refreshing ||= fetch(this.base() + '/auth/v1/token?grant_type=refresh_token', { method: 'POST', headers: { apikey: CFG.key, 'Content-Type': 'application/json' }, body: JSON.stringify({ refresh_token: this.sess.rt }) })
      .then(async r => { if (r.ok) this.setSess(await r.json()); else if (r.status >= 400 && r.status < 500) { this.setSess(null); this.paint(); } })
      .finally(() => this.refreshing = null);
    await this.refreshing; return this.sess?.at || null;
  },
  async api(path, opt = {}, auth = true) {
    const headers = { apikey: CFG.key, ...(opt.headers || {}) };
    if (auth) { const t = await this.token(); if (!t) throw new Error('Tienes que volver a iniciar sesión'); headers.Authorization = 'Bearer ' + t; }
    const r = await fetch(this.base() + path, { ...opt, headers });
    if (!r.ok) { let m = ''; try { const j = await r.json(); m = j.msg || j.message || j.error_description || j.error || ''; } catch (e) {} const er = new Error(m || 'Error ' + r.status); er.status = r.status; throw er; }
    return r;
  },
  json: b => ({ method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(b) }),
  async signIn(email, password) { const r = await this.api('/auth/v1/token?grant_type=password', this.json({ email, password }), false); this.setSess(await r.json()); },
  async signUp(email, password, name) { const r = await this.api('/auth/v1/signup', this.json({ email, password, data: name ? { name } : {} }), false); const j = await r.json();
    if (!j.access_token) throw new Error('Revisa tu correo para confirmar la cuenta y luego entra'); this.setSess(j); },
  /* Google y Apple: se abre su página de acceso y vuelve a la app con un código (PKCE) */
  native: () => !!window.Capacitor?.isNativePlatform?.(),
  b64url: buf => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''),
  async oauth(provider, onDone) {
    const verifier = this.b64url(crypto.getRandomValues(new Uint8Array(32)));
    const challenge = this.b64url(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier)));
    localStorage.setItem('mapetito.pkce', verifier);
    const redirect = this.native() ? (CFG.appRedirect || 'mapetito://login') : location.origin + location.pathname;
    const url = `${this.base()}/auth/v1/authorize?provider=${provider}&redirect_to=${encodeURIComponent(redirect)}&code_challenge=${challenge}&code_challenge_method=s256`;
    this.onDone = onDone;
    const B = window.Capacitor?.Plugins?.Browser;
    if (this.native() && B) await B.open({ url, presentationStyle: 'popover' }); else location.href = url;
  },
  /* Apple en el iPhone: hoja nativa de Apple y Supabase valida el token (sin clave secreta) */
  async apple() {
    const P = window.Capacitor?.Plugins?.SignInWithApple;
    if (!this.native() || !P) throw new Error('Iniciar sesión con Apple solo está disponible en la app del iPhone');
    const raw = this.b64url(crypto.getRandomValues(new Uint8Array(24)));
    const hashed = [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(raw)))].map(b => b.toString(16).padStart(2, '0')).join('');
    let res;
    try { res = await P.authorize({ clientId: CFG.appleClientId || 'com.anxelacf.bocado', redirectURI: '', scopes: 'email name', state: '', nonce: hashed }); }
    catch (e) { if (/cancel|1001/i.test(String(e?.message || e?.code || e))) return false; throw e; }
    const r = await this.api('/auth/v1/token?grant_type=id_token', this.json({ provider: 'apple', id_token: res.response.identityToken, nonce: raw }), false);
    this.setSess(await r.json());
    const nm = [res.response.givenName, res.response.familyName].filter(Boolean).join(' ');
    if (nm && !S.profile.name) { S.profile.name = nm; save(); }
    this.paint(); return true;
  },
  async finishOAuth(url) {
    const u = new URL(url), code = u.searchParams.get('code'), err = u.searchParams.get('error_description') || new URLSearchParams(u.hash.slice(1)).get('error_description');
    if (!code && !err) return false;
    try { window.Capacitor?.Plugins?.Browser?.close?.(); } catch (e) {}
    if (err) { toast('No se pudo entrar: ' + err); return true; }
    const verifier = localStorage.getItem('mapetito.pkce'); localStorage.removeItem('mapetito.pkce');
    try { const r = await this.api('/auth/v1/token?grant_type=pkce', this.json({ auth_code: code, code_verifier: verifier }), false); this.setSess(await r.json()); this.paint();
      if (this.onDone) await this.onDone(); else { await this.sync(); renderAll(); if (!S.profile.name) askName(); else toast('Sesión iniciada'); } }
    catch (e) { toast('No se pudo entrar: ' + e.message); }
    return true;
  },
  /* borrar la cuenta: fotos, datos y usuario (lo exigen Apple y Google) */
  async deleteAccount() {
    const uid = this.sess.uid;
    for (let i = 0; i < 50; i++) {
      const r = await this.api('/storage/v1/object/list/fotos', this.json({ prefix: uid, limit: 1000, offset: 0 }));
      const items = (await r.json()).filter(o => o.name && o.id !== null);
      if (!items.length) break;
      await this.api('/storage/v1/object/fotos', { method: 'DELETE', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ prefixes: items.map(o => `${uid}/${o.name}`) }) });
    }
    await this.api('/rest/v1/rpc/borrar_mi_cuenta', this.json({}));
    localStorage.removeItem(this.upKey()); localStorage.removeItem('mapetito.last');
    this.setSess(null); this.status = 'idle'; this.paint();
  },
  logout() { const t = this.sess?.at; if (t) fetch(this.base() + '/auth/v1/logout', { method: 'POST', headers: { apikey: CFG.key, Authorization: 'Bearer ' + t } }).catch(() => {}); this.setSess(null); this.status = 'idle'; this.paint(); },
  /* fotos */
  path(id) { return `fotos/${this.sess.uid}/${id}.jpg`; },
  upKey() { return 'mapetito.up.' + this.sess.uid; },
  up() { try { return new Set(JSON.parse(localStorage.getItem(this.upKey()) || '[]')); } catch (e) { return new Set(); } },
  setUp(s) { localStorage.setItem(this.upKey(), JSON.stringify([...s])); },
  async download(id) { const r = await this.api('/storage/v1/object/authenticated/' + this.path(id)); const b = await r.blob(); await putImg(id, b); const s = this.up(); s.add(id); this.setUp(s); return b; },
  remove(id) { if (!this.on) return; const s = this.up(); s.delete(id); this.setUp(s); this.api('/storage/v1/object/fotos', { method: 'DELETE', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ prefixes: [`${this.sess.uid}/${id}.jpg`] }) }).catch(() => {}); },
  async uploadAll() {
    const s = this.up(), todo = [...S.places.flatMap(allImgs), S.profile.avatar].filter(id => id && !s.has(id)); let n = 0;
    for (const id of todo) {
      const b = await getImg(id).catch(() => null); if (!b) continue;
      await this.api('/storage/v1/object/' + this.path(id), { method: 'POST', headers: { 'Content-Type': b.type || 'image/jpeg', 'x-upsert': 'true' }, body: b });
      s.add(id); this.setUp(s);
    }
    this.note = '';
  },
  /* sincronizar: traer, juntar, subir fotos y guardar en la nube */
  queue(ms = 2500) { if (!this.on) return; clearTimeout(this.timer); this.timer = setTimeout(() => this.sync(), ms); },
  async sync() {
    if (!this.on) return;
    if (this.busy) { this.again = true; return this.busy; }
    this.status = 'sync'; this.paint();
    this.busy = (async () => {
      try {
        const r = await this.api(`/rest/v1/mapetito?select=data&user_id=eq.${this.sess.uid}`);
        const rows = await r.json();
        if (mergeData(rows[0]?.data)) { renderAll(); if (UI.view === 'place' && UI.pid && byId(UI.pid)) openDetail(UI.pid, UI.back); }
        await this.uploadAll();
        const data = { places: S.places, lists: S.lists, del: S.del, delLists: S.delLists, listAdd: S.listAdd, profile: S.profile, settings: { gkey: S.settings.gkey } };
        const js = JSON.stringify(data), pk = 'mapetito.pushed.' + this.sess.uid;
        if (js !== localStorage.getItem(pk) || !rows.length) {
        await this.api('/rest/v1/mapetito', { method: 'POST', headers: { 'Content-Type': 'application/json', Prefer: 'resolution=merge-duplicates,return=minimal' }, body: JSON.stringify({ user_id: this.sess.uid, data, updated_at: new Date().toISOString() }) });
        try { localStorage.setItem(pk, js); } catch (e) {} }
        this.status = 'ok'; this.err = ''; this.last = Date.now(); localStorage.setItem('mapetito.last', this.last);
        try { Friends.publish().catch(() => {}); } catch (e) {}
      } catch (e) { this.status = 'err'; this.note = ''; this.err = navigator.onLine === false ? 'Sin conexión: se guardará cuando vuelva' : e.message; }
    })();
    await this.busy; this.busy = null; this.paint();
    if (this.again) { this.again = false; this.queue(500); }
  },
  async paint() { const b = $('#acctBtn'); if (!b) return; b.dataset.st = this.on ? 'on' : 'off';
    const u = this.on && S.profile.avatar ? await imgURL(S.profile.avatar) : ''; b.classList.toggle('has-av', !!u); b.style.backgroundImage = u ? `url("${u}")` : ''; },
};
const byId = id => S.places.find(p => p.id === id);
const gmapsLink = p => p.g?.uri || p.gmaps || ('https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent([p.name, p.address].filter(Boolean).join(', ')) + (p.g?.placeId ? '&query_place_id=' + p.g.placeId : ''));
const igSearch = p => 'https://www.google.com/search?q=' + encodeURIComponent(`${p.name} ${p.city || p.barrio || ''} instagram`);

/* ============ sol en la terraza ============ */
/* Posición del sol (fórmulas astronómicas estándar) + sombras de los edificios de alrededor
   sacados de OpenStreetMap con su altura. Es una estimación: no cuenta nubes, toldos ni árboles. */
const RAD = Math.PI / 180;
function sunPos(t, lat, lng) {
  const d = t / 864e5 - 10957.5, e = RAD * 23.4397;
  const M = RAD * (357.5291 + 0.98560028 * d);
  const L = M + RAD * (1.9148 * Math.sin(M) + 0.02 * Math.sin(2 * M) + 0.0003 * Math.sin(3 * M)) + RAD * 102.9372 + Math.PI;
  const dec = Math.asin(Math.sin(e) * Math.sin(L)), ra = Math.atan2(Math.sin(L) * Math.cos(e), Math.cos(L));
  const H = RAD * (280.16 + 360.9856235 * d) + RAD * lng - ra, phi = RAD * lat;
  const alt = Math.asin(Math.sin(phi) * Math.sin(dec) + Math.cos(phi) * Math.cos(dec) * Math.cos(H));
  const az = Math.atan2(Math.sin(H), Math.cos(H) * Math.sin(phi) - Math.tan(dec) * Math.cos(phi));
  return { alt: alt / RAD, az: ((az / RAD) + 540) % 360 }; // az: desde el norte, en sentido horario
}
const bHeight = t => { const h = parseFloat(t.height); if (h > 0) return h; const l = parseFloat(t['building:levels']); return (l > 0 ? l : 4) * 3.2 + (parseFloat(t['roof:levels']) > 0 ? 2 : 0); };
function inPoly([x, y], pts) { let c = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [xi, yi] = pts[i], [xj, yj] = pts[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; } return c; }
/* ¿le da el sol a la terraza? blds = [{h, g:[[lat,lng],…]}] */
function sunAt(lat, lng, t, blds) {
  const s = sunPos(t, lat, lng); if (s.alt < 2) return { sun: false, night: true, alt: s.alt };
  const kx = 111320 * Math.cos(lat * RAD), ky = 110540;
  const polys = blds.map(b => ({ h: b.h, pts: b.g.map(([la, lo]) => [(lo - lng) * kx, (la - lat) * ky]) }));
  let P = [0, 0];
  /* si el pin cae dentro del edificio del local, la terraza está en la fachada más cercana, un poco fuera */
  const own = polys.find(b => inPoly(P, b.pts));
  if (own) { let best = null; for (let i = 0; i < own.pts.length; i++) { const A = own.pts[i], B = own.pts[(i + 1) % own.pts.length]; const vx = B[0] - A[0], vy = B[1] - A[1], L2 = vx * vx + vy * vy || 1; const u = Math.max(0, Math.min(1, -(A[0] * vx + A[1] * vy) / L2)); const q = [A[0] + u * vx, A[1] + u * vy], dd = Math.hypot(...q); if (!best || dd < best.d) best = { q, d: dd }; }
    const n = best.d || 1; P = [best.q[0] * (1 + 2.5 / n), best.q[1] * (1 + 2.5 / n)]; }
  const dx = Math.sin(s.az * RAD), dy = Math.cos(s.az * RAD), tan = Math.tan(s.alt * RAD), eye = 1.2;
  for (const b of polys) for (let i = 0; i < b.pts.length; i++) {
    const A = b.pts[i], B = b.pts[(i + 1) % b.pts.length]; const ex = B[0] - A[0], ey = B[1] - A[1];
    const den = dx * ey - dy * ex; if (Math.abs(den) < 1e-9) continue;
    const wx = A[0] - P[0], wy = A[1] - P[1];
    const d = (wx * ey - wy * ex) / den, u = (wx * dy - wy * dx) / den;
    if (d > 0.3 && u >= 0 && u <= 1 && b.h - eye > d * tan) return { sun: false, alt: s.alt };
  }
  return { sun: true, alt: s.alt };
}
const OVERPASS = 'https://overpass-api.de/api/interpreter';
const bldMem = new Map();
async function buildingsNear(lat, lng) {
  const k = 'bld:' + lat.toFixed(5) + ',' + lng.toFixed(5);
  if (bldMem.has(k)) return bldMem.get(k);
  const c = await tx('readonly', st => st.get(k)).catch(() => null);
  if (c && Date.now() - c.t < 90 * 864e5) { bldMem.set(k, c.b); return c.b; }
  const q = `[out:json][timeout:25];way[building](around:130,${lat},${lng});out tags geom;`;
  const r = await fetch(OVERPASS, { method: 'POST', body: new URLSearchParams({ data: q }) });
  if (!r.ok) throw new Error('overpass ' + r.status);
  const b = (await r.json()).elements.filter(x => x.geometry?.length > 2).map(x => ({ h: bHeight(x.tags || {}), g: x.geometry.map(n => [+n.lat.toFixed(6), +n.lon.toFixed(6)]) }));
  bldMem.set(k, b); tx('readwrite', st => st.put({ t: Date.now(), b }, k)).catch(() => {});
  return b;
}
const SUN = new Map(), sunBusy = new Set();
const sunTime = () => { const t = F.when || Date.now(); return Math.round(t / 9e5) * 9e5; }; // redondeado a 15 min
const sunKey = p => p.id + '|' + p.lat + ',' + p.lng + '|' + sunTime();
let sunJob = null;
function sunQueue() {
  if (sunJob) return;
  const todo = S.places.filter(p => p.lat != null && p.extras.includes('Terraza') && !SUN.has(sunKey(p)));
  if (!todo.length) return;
  sunJob = (async () => {
    for (const p of todo) { const k = sunKey(p); sunBusy.add(k);
      try { const s = sunPos(sunTime(), p.lat, p.lng); SUN.set(k, s.alt < 2 ? { sun: false, night: true } : sunAt(p.lat, p.lng, sunTime(), await buildingsNear(p.lat, p.lng))); }
      catch (e) { SUN.set(k, { err: true }); setTimeout(() => SUN.delete(k), 60000); }
      sunBusy.delete(k); }
  })().finally(() => { sunJob = null; renderAll(); sunQueue(); });
}

/* ============ filtros ============ */
const F = { q: '', estado: '', fav: false, zona: new Set(), local: new Set(), tipo: new Set(), momento: new Set(), plan: new Set(), precio: new Set(), rate: new Set(), extras: new Set(), lista: new Set(), terr: false, sol: false, when: null, open: false };
/* zona (distrito o barrio de Madrid, ver madrid.js) */
/* F.zona guarda claves «Distrito|» (todo el distrito) o «Distrito|Barrio» */
const zKey = (d, b = '') => d + '|' + b;
const zonaRings = zs => { if (!zs || !zs.size) return null; const out = []; for (const k of zs) { const [dn, bn] = k.split('|'); const d = MADRID.find(x => x.n === dn); if (!d) continue; out.push(...(bn ? d.b.find(x => x.n === bn)?.p || [] : d.p)); } return out.length ? out : null; };
const inRing = (lat, lng, r) => { let c = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) { const [yi, xi] = r[i], [yj, xj] = r[j]; if ((yi > lat) !== (yj > lat) && lng < (xj - xi) * (lat - yi) / (yj - yi) + xi) c = !c; } return c; };
const zonaName = zs => { const ns = [...zs].map(k => k.split('|')[1] || k.split('|')[0]); return ns.length <= 2 ? ns.join(', ') : `${ns.length} barrios`; };
function zonaChanged(fit = true) { const rings = zonaRings(F.zona); M.setZona(rings); if (rings && fit) M.fitRings(rings); }
function toggleZona(k) {
  const [dn, bn] = k.split('|');
  if (F.zona.has(k)) F.zona.delete(k);
  else if (!bn) { [...F.zona].forEach(x => x.startsWith(dn + '|') && F.zona.delete(x)); F.zona.add(k); }
  else { F.zona.delete(zKey(dn)); F.zona.add(k); }
  zonaChanged();
}
const ZUI = { q: '', open: new Set() };
const chk = (on, attrs, label, sub = '') => `<button class="zrow${on ? ' on' : ''}" ${attrs}><i></i><span>${label}${sub ? `<small>${sub}</small>` : ''}</span></button>`;
function zonaListHtml() {
  const q = norm(ZUI.q);
  if (q) {
    const hits = [];
    for (const d of MADRID) { if (norm(d.n).includes(q)) hits.push([norm(d.n).startsWith(q) ? 0 : 2, chk(F.zona.has(zKey(d.n)), `data-zk="${esc(zKey(d.n))}"`, `Todo ${esc(d.n)}`, 'Distrito')]);
      for (const b of d.b) if (norm(b.n).includes(q)) hits.push([norm(b.n).startsWith(q) ? 1 : 3, chk(F.zona.has(zKey(d.n, b.n)) || F.zona.has(zKey(d.n)), `data-zk="${esc(zKey(d.n, b.n))}"`, esc(b.n), esc(d.n))]); }
    return hits.length ? hits.sort((a, b) => a[0] - b[0]).slice(0, 30).map(h => h[1]).join('') : '<p class="sunnote">No encuentro ningún barrio con ese nombre.</p>';
  }
  return MADRID.map(d => { const all = F.zona.has(zKey(d.n)), n = d.b.filter(b => F.zona.has(zKey(d.n, b.n))).length, open = ZUI.open.has(d.n);
    return `<div class="zdist${open ? ' open' : ''}"><button class="zhead" data-zd="${esc(d.n)}"><span>${esc(d.n)}</span>${all ? '<b>Todo</b>' : n ? `<b>${n}</b>` : ''}<em>⌄</em></button>
      ${open ? `<div class="zsub">${chk(all, `data-zk="${esc(zKey(d.n))}"`, `Todo ${esc(d.n)}`)}${d.b.map(b => chk(all || F.zona.has(zKey(d.n, b.n)), `data-zk="${esc(zKey(d.n, b.n))}"`, esc(b.n))).join('')}</div>` : ''}</div>`; }).join('');
}
function renderZonaList() { const el = $('#zlist'); if (el) el.innerHTML = zonaListHtml(); const sel = $('#zsel'); if (sel) sel.innerHTML = zonaSelHtml(); }
const zonaSelHtml = () => [...F.zona].map(k => { const [d, b] = k.split('|'); return `<button class="chip on" data-zk="${esc(k)}">${esc(b || 'Todo ' + d)} ✕</button>`; }).join('');
const any = (set, arr) => !set.size || arr.some(x => set.has(x));
function isOpenNow(periods) {
  if (!periods?.length) return null;
  const d = new Date(), now = d.getDay() * 1440 + d.getHours() * 60 + d.getMinutes();
  for (const p of periods) { if (!p.close) return true; const o = p.open.day * 1440 + p.open.hour * 60 + p.open.minute; let c = p.close.day * 1440 + p.close.hour * 60 + p.close.minute; if (c < o) c += 7 * 1440;
    if ((now >= o && now < c) || (now + 7 * 1440 >= o && now + 7 * 1440 < c)) return true; }
  return false;
}
function filtered() {
  const q = norm(F.q), wantSun = F.terr && F.sol, zr = zonaRings(F.zona);
  if (wantSun) sunQueue();
  return S.places.filter(p => {
    if (zr && (p.lat == null || !zr.some(r => inRing(p.lat, p.lng, r)))) return false;
    if (F.estado && p.estado !== F.estado) return false;
    if (F.fav && !p.fav) return false;
    if (!any(F.local, p.locales || []) || !any(F.tipo, p.tipos) || !any(F.momento, p.momentos) || !any(F.plan, p.planes) || !any(F.lista, p.listas)) return false;
    if (F.precio.size && !F.precio.has(p.precio)) return false;
    if (F.rate.size && !F.rate.has(triedP(p) ? p.rating : 0)) return false;
    if (F.extras.size && ![...F.extras].every(x => p.extras.includes(x))) return false;
    if (F.terr && !p.extras.includes('Terraza')) return false;
    if (wantSun) { const r = SUN.get(sunKey(p)); if (!r || r.err || !r.sun) return false; }
    if (F.open && isOpenNow(p.g?.periods) !== true) return false;
    if (q && !norm([p.name, p.address, p.barrio, p.tipos.join(' '), p.recs.map(r => r.name + ' ' + r.ig).join(' '), p.comments.map(c => c.text).join(' '), p.visits.map(v => v.items).join(' ')].join(' ')).includes(q)) return false;
    return true;
  }).sort((a, b) => (b.fav - a.fav) || (b.created - a.created));
}
const nFilters = () => (F.zona.size ? 1 : 0) + F.local.size + F.tipo.size + F.momento.size + F.plan.size + F.precio.size + F.rate.size + F.extras.size + (F.terr ? 1 : 0) + (F.terr && F.sol ? 1 : 0);
const uniq = arr => [...new Set(arr.filter(Boolean))].sort((a, b) => a.localeCompare(b, 'es'));
const allTipos = () => uniq([...TIPOS, ...S.places.flatMap(p => p.tipos)]);

/* ============ lista de guardados (en la hoja inferior) ============ */
function renderQuick() {
  if (!$('#quick')) return;
  const c = s => S.places.filter(s).length;
  $('#quick').innerHTML = [
    ...(F.zona.size ? [`<button class="chip on zona" data-qz>${esc(zonaName(F.zona))} ✕</button>`] : []),
    `<button class="chip${F.fav ? ' on' : ''}" data-q="fav">${ico.heart.replace('<svg', '<svg class="heart"')}Favoritos · ${c(p => p.fav)}</button>`,
    `<button class="chip q${F.estado === 'quiero' ? ' on' : ''}" data-q="quiero"><span class="dot" style="background:${COL.quiero}"></span>Quiero ir · ${c(p => p.estado === 'quiero')}</button>`,
    `<button class="chip d${F.estado === 'ido' ? ' on' : ''}" data-q="ido"><span class="dot" style="background:${COL.ido}"></span>He ido · ${c(p => p.estado === 'ido')}</button>`,
    `<button class="chip${!F.estado && !F.fav ? ' on' : ''}" data-q="">Todos · ${S.places.length}</button>`,
    ...[...F.lista].map(l => `<button class="chip on" data-ql="${esc(l)}">${esc(l)} ✕</button>`)
  ].join('');
}
function chipGroup(title, key, values, label = v => v) {
  if (!values.length) return '';
  return `<div class="fgroup"><h4>${title}</h4><div class="chips">${values.map(v => `<button class="chip${F[key].has(v) ? ' on' : ''}" data-f="${key}" data-v="${esc(v)}">${esc(label(v))}</button>`).join('')}</div></div>`;
}
const localDT = t => { const d = new Date(t - new Date(t).getTimezoneOffset() * 6e4); return d.toISOString().slice(0, 16); };
function sunNote() {
  const ps = S.places.filter(p => p.extras.includes('Terraza'));
  if (!ps.length) return 'Aún no tienes sitios marcados con terraza.';
  const s = sunPos(sunTime(), ps.find(p => p.lat != null)?.lat ?? 40.4, ps.find(p => p.lat != null)?.lng ?? -3.7);
  if (s.alt < 2) return 'A esa hora el sol ya no está: todas las terrazas estarán a la sombra.';
  const busy = ps.filter(p => p.lat != null && !SUN.has(sunKey(p))).length, err = ps.filter(p => SUN.get(sunKey(p))?.err).length, noLoc = ps.filter(p => p.lat == null).length;
  return busy ? `Calculando el sol en ${busy} ${busy === 1 ? 'terraza' : 'terrazas'}…`
    : [err ? `No pude calcular ${err} (¿hay conexión?).` : '', noLoc ? `${noLoc} sin ubicación en el mapa.` : '', 'Es una estimación con la posición del sol y la altura de los edificios de alrededor; no cuenta nubes ni toldos.'].filter(Boolean).join(' ');
}
function renderFilters() {
  const n = nFilters(); if ($('#fcount')) { $('#fcount').hidden = !n; $('#fcount').textContent = n; }
  $('#openBtn')?.classList.toggle('on', F.open);
  const el = $('#filters'); if (!el) return;
  const used = k => uniq(S.places.flatMap(p => [].concat(p[k])));
  const tog = (k, l) => `<button class="check${F[k] ? ' on' : ''}" data-tog="${k}"><i></i>${l}</button>`;
  el.innerHTML = [
    `<div class="fgroup"><h4>Barrio</h4><div class="chips zchosen" id="zsel">${zonaSelHtml()}</div>
      <label class="zsearch">${ico.search}<input id="zq" type="search" placeholder="Busca un barrio o distrito" value="${esc(ZUI.q)}" autocomplete="off" enterkeyhint="search"></label>
      <div class="zlist" id="zlist">${zonaListHtml()}</div>
      <p class="sunnote">Elige uno o varios: se marcan en el mapa y solo verás los sitios que caen dentro.</p></div>`,
    `<div class="fgroup"><h4>Al aire libre</h4><div class="checks">${tog('terr', 'Terraza')}${F.terr ? tog('sol', '☀︎ Al sol') : ''}</div>
      ${F.terr && F.sol ? `<div class="sunbox"><label class="when"><span>A esta hora</span><input type="datetime-local" id="fwhen" value="${localDT(F.when || Date.now())}">${F.when ? '<button class="mini" data-now>Ahora</button>' : ''}</label><p class="sunnote">${sunNote()}</p></div>` : ''}</div>`,
    chipGroup('Tipo de local', 'local', LOCALES),
    chipGroup('Tipo de plan', 'plan', uniq([...PLANES, ...used('planes')]).sort((a, b) => (PLANES.indexOf(a) + 1 || 99) - (PLANES.indexOf(b) + 1 || 99))),
    chipGroup('Momento', 'momento', MOMENTOS),
    chipGroup('Mi valoración', 'rate', [5, 4, 3, 2, 1], n => '★'.repeat(n)),
    chipGroup('Precio', 'precio', [1, 2, 3, 4], n => '€'.repeat(n)),
    chipGroup('Tipo de cocina', 'tipo', allTipos()),
    `<div class="fgroup"><h4>Aparcamiento</h4><div class="checks">${PARKING.map(v => `<button class="check${F.extras.has(v) ? ' on' : ''}" data-f="extras" data-v="${esc(v)}"><i></i>${v}</button>`).join('')}</div></div>`,
    `<div class="fgroup"><h4>Más</h4><div class="checks">${CHECKS.map(([v, l]) => `<button class="check${F.extras.has(v) ? ' on' : ''}" data-f="extras" data-v="${esc(v)}"><i></i>${l}</button>`).join('')}</div></div>`
  ].join('');
  const k = filtered().length; $('#fapply').textContent = k ? `Ver ${k} ${k === 1 ? 'sitio' : 'sitios'}` : 'Ningún sitio';
  $('#fclear').disabled = !n;
}
function openFilters() {
  openSheet(`<div class="fsheet"><div class="fs-head"><h2>Filtros</h2><button class="icon-btn" data-close aria-label="Cerrar">${ico.x}</button></div><div id="filters" class="filters"></div>
    <div class="fs-foot"><button class="btn ghost" id="fclear">Quitar todo</button><button class="btn pri" id="fapply"></button></div></div>`);
  $('.sheet-card', sheet).classList.add('tall'); renderFilters();
}
let selId = null;
const savedSub = () => S.places.length ? `${filtered().length} de ${S.places.length} sitios` : 'Aún no has guardado ningún sitio';
function renderList() {
  if (!$('#list')) return;
  const items = filtered();
  const sub = $('.peek .meta', bsTop); if (sub && UI.view === 'saved') sub.textContent = savedSub();
  if (!S.places.length) {
    $('#list').innerHTML = `<div class="empty"><svg viewBox="0 0 120 120"><circle cx="60" cy="64" r="44" fill="var(--bg2)"/><circle cx="60" cy="64" r="30" fill="var(--bg)" stroke="var(--line)" stroke-width="3"/><path d="M60 14c-11 0-19 8-19 18.5C41 46 60 63 60 63s19-17 19-30.5C79 22 71 14 60 14z" fill="var(--tom)"/><circle cx="60" cy="32" r="8" fill="var(--bg)"/><rect x="20" y="52" width="4" height="34" rx="2" fill="var(--mute)"/><rect x="96" y="52" width="4" height="34" rx="2" fill="var(--mute)"/></svg><h3>Tu mapa está en blanco</h3><p>Busca un sitio en la barra de arriba, toca una etiqueta para ver los de la zona o mantén pulsado el mapa para marcar un punto.</p></div>`;
    return;
  }
  if (!items.length) { $('#list').innerHTML = `<div class="empty"><h3>Nada con estos filtros</h3><p>Prueba a quitar alguno.</p></div>`; return; }
  $('#list').innerHTML = items.map(p => `<button class="card${p.id === selId ? ' sel' : ''}" data-id="${p.id}">
    ${thumbHtml(p)}
    <div class="info"><h3><span>${esc(p.name)}</span>${p.fav ? ico.heart.replace('<svg', '<svg class="heart"') : ''}</h3>
    <div class="meta">${esc([p.barrio, p.precio ? '€'.repeat(p.precio) : '', p.rating ? '★ ' + p.rating : (p.g?.rating ? 'Google ' + p.g.rating : '')].filter(Boolean).join(' · ') || p.address)}</div>
    <div class="tags">${p.closed ? '<span class="tag x">Cerrado</span>' : ''}<span class="tag ${({ fav: 'f', ido: 'd', quiero: 'q' })[estOf(p)]}">${estLabel(p)}</span>${p.tipos.slice(0, 2).map(t => `<span class="tag">${esc(t)}</span>`).join('')}${p.momentos.slice(0, 2).map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div></div></button>`).join('');
  hydrate($('#list')); gThumbs($('#list'));
}
/* miniatura de la lista: tu foto o, si no hay, la inicial (las fotos de Google se cobran: ya no se piden) */
function thumbHtml(p) {
  const own = p.photos[0];
  return `<div class="thumb"${own ? ` data-img="${own}"` : ''}>${own ? '' : esc(p.name.slice(0, 1).toUpperCase())}</div>`;
}
/* fotos de Google: desactivadas (Google cobra cada foto). Se borra la caché antigua de miniaturas */
try { localStorage.removeItem('mapetito.gfotos'); } catch (e) {}
function gThumbs() {}
function renderAll() { if (UI.view === 'saved') { renderQuick(); renderList(); } renderFilters(); M.setMarkers(filtered()); }

/* ============ mapa: Apple Maps (MapKit JS) o, si no hay token, Leaflet (Esri / OpenStreetMap) ============ */
/* Google ya no pinta el mapa (cobraba cada carga): solo se usa para los datos de los locales */
const darkMQ = matchMedia('(prefers-color-scheme: dark)');
const ESRI = (path, o = {}) => L.tileLayer(`https://server.arcgisonline.com/ArcGIS/rest/services/${path}/MapServer/tile/{z}/{y}/{x}`, Object.assign({ maxZoom: 20, maxNativeZoom: 19, attribution: 'Tiles &copy; Esri &mdash; Esri, HERE, Garmin, &copy; OpenStreetMap' }, o));
const DARK_LABELS = () => ESRI('Canvas/World_Dark_Gray_Reference', { maxNativeZoom: 16 });
const LAYERS = [
  { k: 'std', label: 'Estándar', a: 'Standard', make: dark => dark ? [ESRI('Canvas/World_Dark_Gray_Base', { maxNativeZoom: 16 }), DARK_LABELS()] : [ESRI('World_Street_Map')] },
  { k: 'sat', label: 'Satélite', a: 'Hybrid', make: () => [ESRI('World_Imagery', { attribution: '&copy; Esri, Maxar, Earthstar Geographics' }), ESRI('Reference/World_Boundaries_and_Places', { maxNativeZoom: 18 })] },
  { k: 'relief', label: 'Relieve', make: dark => dark ? [ESRI('Elevation/World_Hillshade_Dark', { maxNativeZoom: 16 }), DARK_LABELS()] : [ESRI('World_Topo_Map')] },
];
/* Apple Maps no tiene relieve: ahí solo se ofrecen Estándar y Satélite */
const mapLayers = () => M.kind === 'apple' ? LAYERS.filter(l => l.a) : LAYERS;
/* token de Apple Maps (MapKit JS), de config.js */
const aToken = () => window.MAPETITO_CLOUD?.appleMapsToken || '';
const MK = () => window.mapkit;
const mkC = (lat, lng) => new mapkit.Coordinate(lat, lng);
const M = {
  kind: 'leaflet', map: null, layer: null, resLayer: null, tiles: [], markers: new Map(), resMarkers: [], pickCb: null, last: [], me: null, meAcc: null, tmp: null, gOk: false,
  async init() {
    const v = S.settings.view || { lat: 40.4168, lng: -3.7038, z: 6 };
    if (aToken()) { try { await this.initApple(v); return; } catch (e) { console.warn(e); toast('No se pudo cargar Apple Maps. Uso el mapa básico.'); } }
    this.kind = 'leaflet';
    const map = this.map = L.map('map', { zoomControl: false, attributionControl: false }).setView([v.lat, v.lng], v.z);
    L.control.attribution({ position: 'bottomleft', prefix: false }).addTo(map);
    this.applyLayer();
    darkMQ.addEventListener?.('change', () => this.applyLayer());
    this.layer = L.markerClusterGroup({ showCoverageOnHover: false, maxClusterRadius: 44 }).addTo(map);
    this.resLayer = L.layerGroup().addTo(map);
    map.on('click', e => mapTap(e.latlng.lat, e.latlng.lng));
    map.on('contextmenu', e => mapHold(e.latlng.lat, e.latlng.lng));
    map.on('dragstart', () => Loc.unfollow());
    map.on('moveend', () => { const c = map.getCenter(); S.settings.view = { lat: c.lat, lng: c.lng, z: map.getZoom() }; save(); mapMoved(); });
    this.loadGPlaces();
  },
  applyLayer() {
    const L0 = mapLayers().find(x => x.k === S.settings.layer) || LAYERS[0];
    $('#map').dataset.layer = L0.k;
    if (this.kind === 'apple') {
      if (!this.map) return;
      this.map.mapType = mapkit.Map.MapTypes[L0.a] || mapkit.Map.MapTypes.Standard;
      this.map.colorScheme = darkMQ.matches ? mapkit.Map.ColorSchemes.Dark : mapkit.Map.ColorSchemes.Light;
      return;
    }
    this.tiles.forEach(t => t.remove());
    this.tiles = L0.make(darkMQ.matches);
    this.tiles.forEach(t => t.addTo(this.map));
  },
  /* Google Places (fotos, horarios, reseñas, búsqueda): se carga la librería sin pintar ningún mapa de Google */
  loadGPlaces() {
    if (!gKey() || this.gOk) return;
    new Promise((res, rej) => {
      if (window.google?.maps?.importLibrary) return res();
      window.__gmok = res; const s = document.createElement('script');
      s.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(gKey())}&v=weekly&language=es&region=ES&loading=async&callback=__gmok`;
      s.onerror = rej; document.head.append(s); setTimeout(() => rej(new Error('timeout')), 15000);
    }).then(() => { this.gOk = true; gThumbs($('#list')); }).catch(e => console.warn('Google Places', e));
  },
  /* ---- Apple Maps ---- */
  loadApple() {
    return new Promise((res, rej) => {
      const ready = () => {
        let done = false; const fin = (ok, e) => { if (done) return; done = true; ok ? res() : rej(e); };
        mapkit.addEventListener('configuration-change', e => { if (e.status === 'Initialized' || e.status === 'Refreshed') fin(true); });
        mapkit.addEventListener('error', e => { console.warn('MapKit', e.status); fin(false, new Error('MapKit ' + e.status)); });
        mapkit.init({ authorizationCallback: done => done(aToken()), language: 'es' });
        setTimeout(() => fin(false, new Error('timeout')), 15000);
      };
      if (MK()?.Map) return ready();
      window.__mkok = ready; const s = document.createElement('script');
      s.src = 'https://cdn.apple-mapkit.com/mk/5.x.x/mapkit.core.js'; s.crossOrigin = 'anonymous'; s.async = true;
      s.dataset.callback = '__mkok'; s.dataset.libraries = 'map,annotations,overlays,services';
      s.onerror = rej; document.head.append(s); setTimeout(() => rej(new Error('timeout')), 15000);
    });
  },
  async initApple(v) {
    await this.loadApple();
    this.kind = 'apple';
    const FV = mapkit.FeatureVisibility;
    const map = this.map = new mapkit.Map($('#map'), {
      showsCompass: FV.Hidden, showsScale: FV.Hidden, showsZoomControl: false, showsMapTypeControl: false, showsUserLocationControl: false,
      showsPointsOfInterest: true, isRotationEnabled: false, isScrollEnabled: true, isZoomEnabled: true,
    });
    if (mapkit.MapFeatureType) map.selectableMapFeatures = [mapkit.MapFeatureType.PointOfInterest];
    map.region = this.regionFor(v.lat, v.lng, v.z);
    $('#map').dataset.kind = 'apple';
    this.applyLayer();
    darkMQ.addEventListener?.('change', () => this.applyLayer());
    /* grupos de chinchetas cuando están muy juntas */
    map.annotationForCluster = c => {
      if (c.clusteringIdentifier !== 'mine') return c;
      const a = new mapkit.Annotation(c.coordinate, () => this.el(`<div class="mkcl"><b>${c.memberAnnotations.length}</b></div>`), { anchorOffset: new DOMPoint(0, 20), calloutEnabled: false });
      a._members = c.memberAnnotations; return a;
    };
    map.addEventListener('select', e => this.onSelect(e));
    map.addEventListener('single-tap', e => { const t = Date.now(); setTimeout(() => { if (this._selAt && Math.abs(this._selAt - t) < 400) return; const c = this.pageToCoord(e); if (c) mapTap(c.lat, c.lng); }, 80); });
    map.addEventListener('long-press', e => { const c = this.pageToCoord(e); if (c) mapHold(c.lat, c.lng); });
    map.addEventListener('scroll-start', () => Loc.unfollow());
    map.addEventListener('region-change-end', () => { const c = this.center(); S.settings.view = { lat: c.lat, lng: c.lng, z: this.zoom() }; save(); mapMoved(); });
  },
  pageToCoord(e) { try { const c = this.map.convertPointOnPageToCoordinate(e.pointOnPage); return { lat: c.latitude, lng: c.longitude }; } catch (x) { return null; } },
  onSelect(e) {
    const a = e.annotation || e.mapFeatureAnnotation; if (!a) return;
    this._selAt = Date.now();
    setTimeout(() => { a.selected = false; }, 0);
    if (a._members) return this.fitBox(a._members.map(m => ({ lat: m.coordinate.latitude, lng: m.coordinate.longitude })), 30, 18);
    if (a._cb) return a._cb();
    /* un local del propio mapa de Apple (restaurante, bar…) */
    const lat = a.coordinate.latitude, lng = a.coordinate.longitude, name = a.title || '';
    if (this.pickCb) return this.pickCb(lat, lng);
    if (!name) return mapTap(lat, lng);
    poiTap(name, lat, lng);
  },
  /* zoom «tipo Google» (0-20) <-> región de MapKit */
  size() { const r = $('#map').getBoundingClientRect(); return { w: r.width || innerWidth, h: r.height || innerHeight }; },
  regionFor(lat, lng, z) {
    const { w, h } = this.size(), lngD = 360 * w / (256 * 2 ** z), latD = lngD * (h / w) * Math.cos(lat * Math.PI / 180);
    return new mapkit.CoordinateRegion(mkC(lat, lng), new mapkit.CoordinateSpan(latD, lngD));
  },
  latPerPx(lat, z) { return 360 / (256 * 2 ** z) * Math.cos(lat * Math.PI / 180); },
  /* encuadra unos puntos dejando libre la barra de arriba y la hoja de abajo */
  fitBox(pts, side, maxZ, top, bot) {
    if (top == null) top = $('#topbar').getBoundingClientRect().bottom + 20;
    if (bot == null) bot = areaH() - Math.min(bsY(UI.state), areaH()) + 30;
    const lats = pts.map(p => p.lat), lngs = pts.map(p => p.lng), n = Math.max(...lats), s = Math.min(...lats), e = Math.max(...lngs), w0 = Math.min(...lngs);
    const { w, h } = this.size(), cl = (n + s) / 2, cos = Math.cos(cl * Math.PI / 180);
    const W = Math.max(60, w - 2 * side), H = Math.max(60, h - top - bot);
    const zW = Math.log2(360 * W / 256 / Math.max(e - w0, 1e-6)), zH = Math.log2(360 * H / 256 / Math.max((n - s) / cos, 1e-6));
    const z = Math.min(zW, zH, maxZ);
    this.map.setRegionAnimated(this.regionFor(cl + (top - bot) / 2 * this.latPerPx(cl, z), (e + w0) / 2, z), true);
  },
  ann(lat, lng, html, h, o = {}) {
    return new mapkit.Annotation(mkC(lat, lng), () => this.el(html), Object.assign({ calloutEnabled: false, animates: false, anchorOffset: new DOMPoint(0, h) }, o));
  },
  /* ---- común ---- */
  el(html) { const d = document.createElement('div'); d.innerHTML = html; return d.firstChild; },
  setMarkers(items) {
    this.last = items;
    if (!this.map) return;
    const click = p => () => openDetail(p.id, backFor());
    if (this.kind === 'leaflet') {
      this.layer.clearLayers();
      for (const p of items) { if (p.lat == null) continue;
        const m = L.marker([p.lat, p.lng], { icon: L.divIcon({ html: PIN(colOf(p), p.fav, p.id === selId, locIco(p)), className: '', iconSize: [36, 44], iconAnchor: [18, 43] }), title: p.name, zIndexOffset: p.id === selId ? 1000 : 0 });
        m.on('click', click(p)); this.layer.addLayer(m); }
    } else {
      this.map.removeAnnotations([...this.markers.values()]); this.markers.clear();
      for (const p of items) { if (p.lat == null) continue;
        const a = this.ann(p.lat, p.lng, PIN(colOf(p), p.fav, p.id === selId, locIco(p)), 1, { title: p.name, clusteringIdentifier: p.id === selId ? null : 'mine', displayPriority: p.id === selId ? mapkit.Annotation.DisplayPriority.Required : mapkit.Annotation.DisplayPriority.High });
        a._cb = click(p); this.markers.set(p.id, a); }
      this.map.addAnnotations([...this.markers.values()]);
    }
  },
  /* resultados de una etiqueta (bares, cafeterías…) */
  setResults(items, cat) {
    if (!this.map) return;
    const html = (r, i) => `<div class="rpin${r.saved ? ' saved' : ''}" data-i="${i}">${cat ? cat.ico : ''}</div>`;
    if (this.kind === 'leaflet') { this.resLayer.clearLayers();
      items.forEach((r, i) => { const m = L.marker([r.lat, r.lng], { icon: L.divIcon({ html: html(r, i), className: '', iconSize: [28, 28], iconAnchor: [14, 14] }), title: r.name }); m.on('click', () => openResult(i)); this.resLayer.addLayer(m); });
    } else { this.map.removeAnnotations(this.resMarkers);
      this.resMarkers = items.map((r, i) => { const a = this.ann(r.lat, r.lng, html(r, i), 14, { title: r.name }); a._cb = () => openResult(i); return a; });
      this.map.addAnnotations(this.resMarkers);
    }
  },
  /* chincheta temporal para un sitio que aún no está guardado */
  setTemp(p) {
    if (!this.map) return; this.clearTemp(); if (!p || p.lat == null) return;
    const h = PIN('#8ab4ff', false, true);
    if (this.kind === 'leaflet') this.tmp = L.marker([p.lat, p.lng], { icon: L.divIcon({ html: h, className: '', iconSize: [36, 44], iconAnchor: [18, 43] }), zIndexOffset: 2000, interactive: false }).addTo(this.map);
    else { this.tmp = this.ann(p.lat, p.lng, h, 1, { enabled: false, displayPriority: mapkit.Annotation.DisplayPriority.Required }); this.map.addAnnotation(this.tmp); }
  },
  clearTemp() { if (!this.tmp) return; if (this.kind === 'leaflet') this.tmp.remove(); else this.map.removeAnnotation(this.tmp); this.tmp = null; },
  /* punto azul de «estás aquí» */
  setMe(pos) {
    if (!this.map) return;
    if (this.kind === 'leaflet') {
      if (!this.me) { this.meAcc = L.circle([pos.lat, pos.lng], { radius: pos.acc, stroke: false, fillColor: '#1a73e8', fillOpacity: .12, interactive: false }).addTo(this.map);
        this.me = L.marker([pos.lat, pos.lng], { icon: L.divIcon({ html: '<div class="me"></div>', className: '', iconSize: [22, 22], iconAnchor: [11, 11] }), interactive: false, zIndexOffset: 1500 }).addTo(this.map); }
      else { this.me.setLatLng([pos.lat, pos.lng]); this.meAcc.setLatLng([pos.lat, pos.lng]).setRadius(pos.acc); }
    } else {
      if (!this.me) { this.meAcc = new mapkit.CircleOverlay(mkC(pos.lat, pos.lng), pos.acc || 1, { enabled: false, style: new mapkit.Style({ lineWidth: 0, strokeOpacity: 0, fillColor: '#1a73e8', fillOpacity: .12 }) });
        this.map.addOverlay(this.meAcc);
        this.me = this.ann(pos.lat, pos.lng, '<div class="me"></div>', 11, { enabled: false, displayPriority: mapkit.Annotation.DisplayPriority.Required }); this.map.addAnnotation(this.me); }
      else { this.me.coordinate = mkC(pos.lat, pos.lng); this.meAcc.coordinate = mkC(pos.lat, pos.lng); this.meAcc.radius = pos.acc || 1; }
    }
  },
  zoom() { if (!this.map) return 0; if (this.kind === 'leaflet') return this.map.getZoom();
    const r = this.map.region; return Math.log2(360 * this.size().w / 256 / Math.max(r.span.longitudeDelta, 1e-9)); },
  center() { if (!this.map) return null; if (this.kind === 'leaflet') { const c = this.map.getCenter(); return { lat: c.lat, lng: c.lng }; } const c = this.map.center; return { lat: c.latitude, lng: c.longitude }; },
  /* [oeste, norte, este, sur] */
  bounds() { if (!this.map) return null;
    if (this.kind === 'leaflet') { const b = this.map.getBounds(); return b && [b.getWest(), b.getNorth(), b.getEast(), b.getSouth()]; }
    const b = this.map.region.toBoundingRegion(); return [b.westLongitude, b.northLatitude, b.eastLongitude, b.southLatitude]; },
  inView(p) { const b = this.bounds(); return b && p.lat != null && p.lng >= b[0] && p.lng <= b[2] && p.lat <= b[1] && p.lat >= b[3]; },
  /* desplaza el centro para que el punto quede en la parte visible (entre la barra de arriba y la hoja de abajo) */
  offsetY() { const top = $('#topbar').getBoundingClientRect().bottom; const bot = Math.min(bsY(UI.state), areaH()); return Math.round(areaH() / 2 - (top + bot) / 2); },
  fly(p, z = 16) {
    if (!this.map || p.lat == null) return; const zz = Math.max(z, this.zoom()), dy = this.offsetY();
    if (this.kind === 'leaflet') { const pt = this.map.project([p.lat, p.lng], zz).add([0, dy]); this.map.flyTo(this.map.unproject(pt, zz), zz, { duration: .8 }); }
    else this.map.setRegionAnimated(this.regionFor(p.lat - dy * this.latPerPx(p.lat, zz), p.lng, zz), true);
  },
  panTo(p) {
    if (!this.map) return;
    if (this.kind === 'leaflet') this.map.panTo([p.lat, p.lng]);
    else this.map.setCenterAnimated(mkC(p.lat, p.lng), true);
  },
  fit(items) { const pts = items.filter(p => p.lat != null); if (!pts.length) return toast('Aún no hay sitios en el mapa');
    if (pts.length === 1) return this.fly(pts[0], 15);
    const top = $('#topbar').getBoundingClientRect().bottom + 20, bot = areaH() - Math.min(bsY(UI.state), areaH()) + 30;
    if (this.kind === 'leaflet') this.map.fitBounds(pts.map(p => [p.lat, p.lng]), { paddingTopLeft: [30, top], paddingBottomRight: [30, bot], maxZoom: 17 });
    else this.fitBox(pts, 30, 17, top, bot); },
  invalidate() { if (this.kind === 'leaflet') this.map?.invalidateSize(); },
  setZona(rings) {
    if (this.zona) { this.kind === 'leaflet' ? this.zona.remove() : this.map.removeOverlay(this.zona); this.zona = null; }
    if (!rings || !this.map) return;
    const c = getComputedStyle(document.documentElement).getPropertyValue('--tom').trim() || '#6b2d36';
    if (this.kind === 'leaflet') this.zona = L.polygon(rings.map(r => [r]), { color: c, weight: 3, opacity: .9, fillColor: c, fillOpacity: .08, interactive: false }).addTo(this.map);
    else { this.zona = new mapkit.PolygonOverlay(rings.map(r => r.map(([lat, lng]) => mkC(lat, lng))), { enabled: false, style: new mapkit.Style({ strokeColor: c, lineWidth: 3, strokeOpacity: .9, fillColor: c, fillOpacity: .08 }) }); this.map.addOverlay(this.zona); }
  },
  fitRings(rings) {
    if (!this.map) return; const pts = rings.flat();
    const top = $('#topbar').getBoundingClientRect().bottom + 20, bot = areaH() - Math.min(bsY(UI.state), areaH()) + 30;
    if (this.kind === 'leaflet') this.map.fitBounds(pts, { paddingTopLeft: [24, top], paddingBottomRight: [24, bot], maxZoom: 16 });
    else this.fitBox(pts.map(([lat, lng]) => ({ lat, lng })), 24, 16, top, bot); },
};
/* ============ datos de Apple Maps (gratis): búsqueda, sitios de la zona y ficha de Apple ============ */
const aOk = () => M.kind === 'apple' && !!window.mapkit?.Search;
const A_PL = new Map(); // id de Apple -> Place (esta sesión)
const A_CAT = { Restaurant: 'Restaurante', Cafe: 'Cafetería', Bakery: 'Panadería', Nightlife: 'Bar', Brewery: 'Cervecería', Winery: 'Bodega', Distillery: 'Destilería', FoodMarket: 'Mercado', Store: 'Tienda', Hotel: 'Hotel' };
const aRegion = () => M.map.region;
function aRun(q, region) {
  return new Promise((ok, ko) => {
    const s = new mapkit.Search({ language: 'es', region, getsUserLocation: false });
    s.search(q, (e, d) => e ? ko(e) : ok(d?.places || []), { region });
  });
}
const aOne = p => { if (p.id) A_PL.set(p.id, p);
  return { source: 'apple', aid: p.id || '', name: p.name || '', address: p.formattedAddress || '', lat: p.coordinate.latitude, lng: p.coordinate.longitude,
    barrio: p.subLocality || p.dependentLocalities?.[0] || '', city: p.locality || '', web: (p.urls || [])[0] || '', phone: p.telephone || '', type: A_CAT[p.pointOfInterestCategory] || '', tipos: [] }; };
async function aSearch(q) { return (await aRun(q, aRegion())).filter(p => p.coordinate).slice(0, 10).map(aOne); }
async function aCat(c) {
  if (RF.terr) return osmCat(c); // las terrazas solo vienen en OpenStreetMap
  const b = M.bounds(), seen = new Set(), out = [];
  for (const q of [c.a || c.g.q]) for (const p of await aRun(q, aRegion())) {
    if (!p.coordinate || seen.has(p.id || p.name)) continue; seen.add(p.id || p.name);
    const r = aOne(p); if (r.lng < b[0] || r.lng > b[2] || r.lat > b[1] || r.lat < b[3]) continue;
    out.push(Object.assign(r, { id: 'a:' + (p.id || p.name + r.lat), type: r.type || c.one }));
  }
  return out;
}
/* el mismo sitio en Apple Maps a partir de nombre y coordenadas */
async function aFind(name, lat, lng) {
  const reg = new mapkit.CoordinateRegion(mkC(lat, lng), new mapkit.CoordinateSpan(0.01, 0.01));
  const rs = (await aRun(name, reg)).filter(p => p.coordinate).map(aOne).filter(r => near(r, { lat, lng }, 250));
  return rs.find(r => sameName(r.name, name)) || rs[0] || null;
}
/* buscar: Google si está, si no Apple, y si falla OpenStreetMap */
const dataSearch = q => aOk() ? aSearch(q).catch(e => { console.warn('Apple', e); return osmSearch(q); }) : osmSearch(q);
const dataCat = c => aOk() ? aCat(c).catch(e => { console.warn('Apple', e); return osmCat(c); }) : osmCat(c);
/* ficha de Apple Maps (horario, teléfono, web, fotos y valoraciones de Apple) dentro de la ficha */
async function aMount(aid, name, lat, lng, onId) {
  const el = $('#aDetail'); if (!el || !aOk() || !mapkit.PlaceDetail) return;
  try {
    let place = aid && A_PL.get(aid);
    if (!place && aid && mapkit.PlaceLookup) place = await new mapkit.PlaceLookup().getPlace(aid).catch(() => null);
    if (!place && name && lat != null) { const r = await aFind(name, lat, lng); if (r?.aid) { place = A_PL.get(r.aid); onId?.(r.aid); } }
    if (!place || $('#aDetail') !== el) return;
    el.hidden = false;
    new mapkit.PlaceDetail(el, place, { displaysMap: false, colorScheme: mapkit.PlaceDetail.ColorSchemes?.Adaptive || (darkMQ.matches ? 'dark' : 'light') });
  } catch (e) { console.warn('Ficha de Apple', e); }
}
async function previewA(r, back) {
  const mine = findSaved(r); if (mine) return openDetail(mine.id, back);
  showExt(Object.assign({ source: 'apple' }, r), back);
}
/* tocar un local del mapa de Apple: se busca ese mismo sitio en Google (búsqueda gratuita, solo el id) para enseñar su ficha */
async function poiTap(name, lat, lng) {
  if (aOk()) { try { const r = await aFind(name, lat, lng); if (r) return previewA(r, backFor()); } catch (e) { console.warn(e); } }
  if (gReady()) {
    try { const { Place } = await google.maps.importLibrary('places');
      const { places } = await Place.searchByText({ textQuery: name, fields: ['id'], maxResultCount: 1, language: 'es', locationBias: { center: { lat, lng }, radius: 150 } });
      if (places[0]?.id) return previewG(places[0].id, backFor());
    } catch (e) { console.warn(e); if (gDenied(e)) M.gDown = true; }
  }
  showExt({ source: 'pin', name, lat, lng, address: '' }, backFor());
  const r = await osmReverse(lat, lng); const a = $('#extAddr'); if (a && r.address) a.textContent = r.address;
}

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
const GFIELDS_FULL = ['id', 'displayName', 'formattedAddress', 'location', 'businessStatus', 'addressComponents', 'rating', 'userRatingCount', 'googleMapsURI', 'websiteURI', 'nationalPhoneNumber', 'regularOpeningHours', 'priceLevel', 'primaryTypeDisplayName'];
const gReady = () => M.gOk && !M.gDown && !!window.google?.maps;
/* si Google rechaza la clave (API desactivada, facturación…), se deja de usar en esta sesión y se busca en OpenStreetMap */
const gDenied = e => /PERMISSION_DENIED|REQUEST_DENIED|API_KEY|BILLING|OVER_QUERY|RESOURCE_EXHAUSTED/i.test(String(e?.message || e));
async function viaG(gf, osmf) {
  if (gReady()) { try { return await gf(); } catch (e) { if (!gDenied(e)) throw e; console.warn('Google rechaza la clave', e); M.gDown = true; toast('Google Maps no responde: busco en OpenStreetMap'); } }
  return osmf();
}
const gsMem = new Map(); // misma búsqueda en la misma zona: no se vuelve a pedir a Google
async function gSearch(q) {
  const c0 = M.center?.(), mk = norm(q) + '|' + (c0 ? c0.lat.toFixed(2) + ',' + c0.lng.toFixed(2) : '');
  if (gsMem.has(mk)) return gsMem.get(mk);
  const out = await gSearch0(q); gsMem.set(mk, out); if (gsMem.size > 60) gsMem.delete(gsMem.keys().next().value); return out;
}
async function gSearch0(q) {
  const { Place } = await google.maps.importLibrary('places');
  const c = M.center();
  const { places } = await Place.searchByText({ textQuery: q, fields: GFIELDS_BASIC, maxResultCount: 8, language: 'es', locationBias: c ? { center: c, radius: 30000 } : undefined });
  return places.map(p => ({ gid: p.id, name: p.displayName, address: p.formattedAddress, lat: p.location.lat(), lng: p.location.lng() }));
}
const PRICE = { INEXPENSIVE: 1, MODERATE: 2, EXPENSIVE: 3, VERY_EXPENSIVE: 4 };
const GFIELDS_MORE = ['hasOutdoorSeating', 'isReservable', 'allowsDogs', 'isGoodForGroups', 'servesBreakfast', 'servesBrunch', 'servesLunch', 'servesDinner', 'isGoodForChildren', 'reviews', 'googleMapsLinks'];
const gCache = new Map(); // placeId -> datos completos de Google (fotos, reseñas…) de esta sesión
/* también se guardan en el móvil unos días: así abrir una ficha no vuelve a pedir (y pagar) los datos a Google cada vez */
const GDET_KEY = 'mapetito.gdet', GDET_MS = 10 * 864e5, GDET_MAX = 250;
let GDET = {}; try { GDET = JSON.parse(localStorage.getItem(GDET_KEY) || '{}'); } catch (e) { GDET = {}; }
function gdetSave() {
  const ks = Object.keys(GDET); if (ks.length > GDET_MAX) ks.sort((a, b) => GDET[a].t - GDET[b].t).slice(0, ks.length - GDET_MAX).forEach(k => delete GDET[k]);
  try { localStorage.setItem(GDET_KEY, JSON.stringify(GDET)); } catch (e) { GDET = {}; try { localStorage.removeItem(GDET_KEY); } catch (e2) {} }
}
function gGet(id) { if (!id) return null; if (gCache.has(id)) return gCache.get(id); const x = GDET[id]; if (x && Date.now() - x.t < GDET_MS) { if (x.d) x.d.photoUris = []; gCache.set(id, x.d); return x.d; } return null; }
function gForget(id) { gCache.delete(id); if (GDET[id]) { delete GDET[id]; gdetSave(); } }
/* etiquetas de Mapetito a partir de los datos de Google */
const GFIELDS_MORE2 = ['servesVegetarianFood', 'isGoodForWatchingSports', 'accessibilityOptions', 'parkingOptions', 'types', 'primaryType'];
/* tipo de Google -> tipo de comida de Mapetito */
const GTIPO = { spanish_restaurant: 'Española', seafood_restaurant: 'Marisco', steak_house: 'Carne', barbecue_restaurant: 'Brasa', italian_restaurant: 'Italiana', pizza_restaurant: 'Pizza', hamburger_restaurant: 'Hamburguesas', japanese_restaurant: 'Japonesa', sushi_restaurant: 'Japonesa', ramen_restaurant: 'Japonesa', chinese_restaurant: 'Asiática', thai_restaurant: 'Asiática', vietnamese_restaurant: 'Asiática', korean_restaurant: 'Asiática', asian_restaurant: 'Asiática', indonesian_restaurant: 'Asiática', mexican_restaurant: 'Mexicana', peruvian_restaurant: 'Peruana', indian_restaurant: 'India' };
function gTipos(p) {
  const out = []; for (const t of [p.primaryType, ...(p.types || [])]) if (GTIPO[t] && !out.includes(GTIPO[t])) out.push(GTIPO[t]);
  if (!out.length) { const m = String(p.primaryTypeDisplayName || '').match(/^Restaurante (.+)$/i); if (m && !/^(familiar|de comida rápida|vegetariano|vegano|de tapas|de brunch|de desayunos)$/i.test(m[1])) out.push(m[1][0].toUpperCase() + m[1].slice(1)); }
  return out;
}
const GLOCAL = { restaurant: 'Restaurante', bar: 'Bar', pub: 'Bar', wine_bar: 'Bar de copas', cocktail_bar: 'Bar de copas', lounge_bar: 'Bar de copas', night_club: 'Discoteca', cafe: 'Cafetería', coffee_shop: 'Cafetería', tea_house: 'Cafetería', breakfast_restaurant: 'Desayunos', brunch_restaurant: 'Desayunos', bakery: 'Panadería', pastry_shop: 'Pastelería', confectionery: 'Pastelería', dessert_shop: 'Pastelería', ice_cream_shop: 'Heladería' };
function gLocales(p) { const ts = [p.primaryType, ...(p.types || [])], out = [];
  for (const t of ts) { const v = GLOCAL[t] || (/_restaurant$/.test(t || '') ? 'Restaurante' : ''); if (v && !out.includes(v)) out.push(v); }
  return out.slice(0, 1); }
function gTags(p) {
  const on = k => p[k] === true, ac = p.accessibilityOptions || {}, pk = p.parkingOptions || {}, o = (obj, ...ks) => ks.some(k => obj[k] === true);
  return {
    tipos: gTipos(p), locales: gLocales(p),
    extras: [on('hasOutdoorSeating') && 'Terraza', on('isReservable') && 'Admite reservas', on('allowsDogs') && 'Pet friendly', on('isGoodForGroups') && 'Para grupos',
      on('servesVegetarianFood') && 'Vegetariano', on('isGoodForWatchingSports') && 'Para ver deportes',
      o(ac, 'hasWheelchairAccessibleEntrance', 'wheelchairAccessibleEntrance', 'hasWheelchairAccessibleSeating', 'wheelchairAccessibleSeating') && 'Accesible',
      o(pk, 'hasFreeParkingLot', 'freeParkingLot', 'hasFreeGarageParking', 'freeGarageParking') && 'Parking gratis',
      o(pk, 'hasPaidParkingLot', 'paidParkingLot', 'hasPaidGarageParking', 'paidGarageParking') && 'Parking de pago',
      o(pk, 'hasFreeStreetParking', 'freeStreetParking', 'hasPaidStreetParking', 'paidStreetParking') && 'Aparcar en la calle',
      o(pk, 'hasValetParking', 'valetParking') && 'Aparcacoches'].filter(Boolean),
    momentos: [on('servesBreakfast') && 'Desayuno', on('servesBrunch') && 'Brunch', (on('servesLunch') || on('servesDinner')) && 'Comer / cenar'].filter(Boolean),
    planes: [on('isGoodForChildren') && 'Con niños'].filter(Boolean),
  };
}
async function gDetails(id) {
  const had = gGet(id); if (had) return had;
  const { Place } = await google.maps.importLibrary('places');
  const p = new Place({ id, requestedLanguage: 'es' });
  try { await p.fetchFields({ fields: [...GFIELDS_FULL, ...GFIELDS_MORE, ...GFIELDS_MORE2] }); }
  catch (e) { try { await p.fetchFields({ fields: [...GFIELDS_FULL, ...GFIELDS_MORE] }); } catch (e2) { await p.fetchFields({ fields: GFIELDS_FULL }); } }
  const comp = t => p.addressComponents?.find(c => c.types.includes(t))?.longText || '';
  const hours = p.regularOpeningHours;
  const d = {
    name: p.displayName, address: p.formattedAddress, lat: p.location.lat(), lng: p.location.lng(), web: p.websiteURI || '', phone: p.nationalPhoneNumber || '',
    barrio: comp('neighborhood') || comp('sublocality_level_1') || comp('sublocality') || '', city: comp('locality'),
    precio: PRICE[p.priceLevel] || 0, type: p.primaryTypeDisplayName || '',
    g: { placeId: p.id, rating: p.rating ?? null, count: p.userRatingCount ?? 0, uri: p.googleMapsURI || '', hours: hours?.weekdayDescriptions || [],
      periods: (hours?.periods || []).map(x => ({ open: x.open && { day: x.open.day, hour: x.open.hour, minute: x.open.minute }, close: x.close && { day: x.close.day, hour: x.close.hour, minute: x.close.minute } })), reservable: p.isReservable === true, updated: Date.now() },
    photoUris: [], // sin fotos de Google: se cobran
    tags: gTags(p), reservable: p.isReservable === true, closed: p.businessStatus === 'CLOSED_PERMANENTLY',
    reviews: (p.reviews || []).map(r => ({ a: r.authorAttribution?.displayName || '', ap: r.authorAttribution?.photoURI || '', r: r.rating || 0, t: r.text || '', d: r.publishTime ? +new Date(r.publishTime) : 0, rel: r.relativePublishTimeDescription || '' })),
    links: { reviews: p.googleMapsLinks?.reviewsURI || '', dir: p.googleMapsLinks?.directionsURI || '', photos: p.googleMapsLinks?.photosURI || '' },
  };
  gCache.set(id, d); GDET[id] = { t: Date.now(), d }; gdetSave(); return d;
}
function parseGmapsUrl(u) {
  const out = {}; let m;
  if ((m = u.match(/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/)) || (m = u.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/)) || (m = u.match(/[?&](?:q|query|ll)=(-?\d+\.\d+),\s*(-?\d+\.\d+)/))) { out.lat = +m[1]; out.lng = +m[2]; }
  if ((m = u.match(/\/place\/([^/@]+)/))) out.name = decodeURIComponent(m[1].replace(/\+/g, ' '));
  return out;
}

/* ============ etiquetas: buscar en la zona del mapa ============ */
const CICO = {
  rest: '<svg viewBox="0 0 24 24"><path d="M11 9H9V2H7v7H5V2H3v7c0 2.1 1.7 3.8 3.8 4V22h2.5v-9c2-.2 3.7-1.9 3.7-4V2h-2zm5-3v8h2.5v8H21V2c-2.8 0-5 2.2-5 4z"/></svg>',
  bar: '<svg viewBox="0 0 24 24"><path fill-rule="evenodd" d="M4 6h11v2h2a3 3 0 0 1 3 3v4a3 3 0 0 1-3 3h-2v1a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zm11 4v6h2a1 1 0 0 0 1-1v-4a1 1 0 0 0-1-1zM7 10v8h1.5v-8zm3.5 0v8H12v-8zM4 5V4a2.5 2.5 0 0 1 4-2 3 3 0 0 1 5.2.3A2.2 2.2 0 0 1 15 4.4V5z"/></svg>',
  copas: '<svg viewBox="0 0 24 24"><path d="M21 5V3H3v2l8 9v5H6v2h12v-2h-5v-5zM7.4 7 5.7 5h12.6l-1.8 2z"/></svg>',
  disco: '<svg viewBox="0 0 24 24"><path d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3z"/></svg>',
  cafe: '<svg viewBox="0 0 24 24"><path d="M20 3H4v10a4 4 0 0 0 4 4h6a4 4 0 0 0 4-4v-3h2a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zm0 5h-2V5h2zM4 19h16v2H4z"/></svg>',
  desayuno: '<svg viewBox="0 0 24 24"><path d="M12 3C8.5 3 5 8.6 5 13a7 7 0 0 0 14 0c0-4.4-3.5-10-7-10zm0 13.5a3 3 0 1 1 0-6 3 3 0 0 1 0 6z"/></svg>',
  pan: '<svg viewBox="0 0 24 24"><path d="M12 3C6.9 3 3 5.3 3 8.6c0 1.5.8 2.6 2 3.2V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-8.2c1.2-.6 2-1.7 2-3.2C21 5.3 17.1 3 12 3zm-3 9.5-1.4-1.4 3-3L12 9.5zm4 3-1.4-1.4 3-3L16 12.5z"/></svg>',
  dulce: '<svg viewBox="0 0 24 24"><path d="M12 6a2 2 0 0 0 1.7-3L12 0l-1.7 3A2 2 0 0 0 12 6zm6 3h-5V7h-2v2H6a3 3 0 0 0-3 3v1.5c0 1.1.9 2 2 2 .5 0 1-.2 1.4-.6l2.1-2.1 2.1 2.1c.8.7 2 .7 2.8 0l2.1-2.1 2.1 2.1c.4.4.9.6 1.4.6 1.1 0 2-.9 2-2V12a3 3 0 0 0-3-3zm-1.4 7-1.1-1.1-1 1.1c-1.4 1.3-3.6 1.3-5 0l-1-1.1-1.1 1.1c-.7.6-1.5 1-2.5 1-.7 0-1.4-.2-1.9-.6V21c0 .6.4 1 1 1h16c.6 0 1-.4 1-1v-4.6c-.5.4-1.2.6-1.9.6-1 0-1.8-.4-2.5-1z"/></svg>',
  helado: '<svg viewBox="0 0 24 24"><path d="m8.8 12.4 3.2 6.2 3.2-6.2-.3-.2c-.8.5-1.8.8-2.9.8s-2.1-.3-2.9-.8zM6.1 10.7A2.4 2.4 0 0 1 4 8.3c0-1.3 1-2.3 2.2-2.5C6.8 3.6 9.2 2 12 2s5.2 1.6 5.8 3.8c1.2.2 2.2 1.2 2.2 2.5 0 1.2-.9 2.2-2.1 2.4L12 22z"/></svg>',
};
const CATS = [
  { k: 'rest', label: 'Restaurantes', one: 'Restaurante', g: { q: 'restaurantes', t: 'restaurant' }, osm: ['nwr["amenity"~"^(restaurant|fast_food)$"]'] },
  { k: 'bar', label: 'Bares', one: 'Bar', g: { q: 'bares de tapas' }, osm: ['nwr["amenity"~"^(bar|pub|restaurant)$"]["cuisine"~"tapas"]', 'nwr["amenity"="bar"]'] },
  { k: 'copas', label: 'Copas', one: 'Bar de copas', g: { q: 'bares de copas y cócteles', t: 'bar' }, osm: ['nwr["amenity"~"^(bar|pub|biergarten)$"]'] },
  { k: 'disco', label: 'Discotecas', one: 'Discoteca', g: { q: 'discotecas', t: 'night_club' }, osm: ['nwr["amenity"="nightclub"]'] },
  { k: 'cafe', label: 'Cafeterías', one: 'Cafetería', g: { q: 'cafeterías', t: 'cafe' }, osm: ['nwr["amenity"="cafe"]'] },
  { k: 'desayuno', label: 'Desayunos', one: 'Desayunos', g: { q: 'desayunos y brunch' }, osm: ['nwr["cuisine"~"breakfast|brunch"]', 'nwr["amenity"="cafe"]["cuisine"~"coffee_shop|breakfast"]'] },
  { k: 'pan', label: 'Panaderías', one: 'Panadería', g: { q: 'panaderías', t: 'bakery' }, osm: ['nwr["shop"="bakery"]'] },
  { k: 'dulce', label: 'Pastelerías', one: 'Pastelería', g: { q: 'pastelerías' }, osm: ['nwr["shop"~"^(pastry|confectionery)$"]'] },
  { k: 'helado', label: 'Heladerías', one: 'Heladería', g: { q: 'heladerías', t: 'ice_cream_shop' }, osm: ['nwr["amenity"="ice_cream"]'] },
].map(c => Object.assign(c, { ico: CICO[c.k] }));
const LOCALES = CATS.map(c => c.one);
/* búsqueda sin etiqueta: todos los sitios de comer y beber de la zona (la usan los filtros del mapa) */
const CAT_ALL = { k: 'all', label: 'En esta zona', one: 'Sitio', g: { q: 'restaurantes bares cafeterías' }, osm: ['nwr["amenity"~"^(restaurant|bar|pub|cafe|fast_food|ice_cream|biergarten)$"]'], ico: CICO.rest };
const catOf = k => k === 'all' ? CAT_ALL : CATS.find(x => x.k === k);
const rfOn = () => Object.values(RF).some(Boolean);
const locIco = p => { const l = (p.locales || [])[0]; const c = l && CATS.find(x => x.one === l); return c && c.k !== 'rest' ? c.ico : ''; };
const CUIS = { spanish: 'Española', italian: 'Italiana', pizza: 'Pizza', burger: 'Hamburguesas', japanese: 'Japonesa', sushi: 'Japonesa', chinese: 'China', asian: 'Asiática', mexican: 'Mexicana', peruvian: 'Peruana', indian: 'India', seafood: 'Marisco', regional: 'Regional', kebab: 'Kebab', steak_house: 'Carne', barbecue: 'Brasa', mediterranean: 'Mediterránea' };
async function osmCat(c) {
  const [w, n, e, s] = M.bounds(); const bb = `${s},${w},${n},${e}`;
  const q = `[out:json][timeout:20];(${c.osm.map(x => `${x}["name"](${bb});`).join('')});out center 80;`;
  const r = await fetch('https://overpass-api.de/api/interpreter', { method: 'POST', body: new URLSearchParams({ data: q }) });
  if (!r.ok) throw new Error('overpass ' + r.status);
  const js = await r.json(); const seen = new Set();
  return js.elements.map(x => { const t = x.tags || {};
    const cu = String(t.cuisine || '').split(';').map(k => CUIS[k.trim()] || '').filter(Boolean);
    return { id: 'o:' + x.type + x.id, terr: t.outdoor_seating === 'yes', name: t.name, lat: x.lat ?? x.center?.lat, lng: x.lon ?? x.center?.lon, address: [[t['addr:street'], t['addr:housenumber']].filter(Boolean).join(' '), t['addr:city']].filter(Boolean).join(', '),
      type: [c.one, ...cu].slice(0, 2).join(' · '), tipos: cu, web: t.website || t['contact:website'] || '', phone: t.phone || t['contact:phone'] || '', hours: t.opening_hours || '', city: t['addr:city'] || '', ig: t['contact:instagram'] || '' };
  }).filter(x => x.lat != null && (!RF.terr || x.terr) && !seen.has(x.name + x.lat) && seen.add(x.name + x.lat));
}
/* filtros para los sitios de la zona que aún no tienes guardados */
const RF = { open: false, r45: false, terr: false, sol: false, res: false };
async function gCat(c) {
  const { Place } = await google.maps.importLibrary('places');
  const fields = ['id', 'displayName', 'formattedAddress', 'location', 'rating', 'userRatingCount', 'primaryTypeDisplayName', 'priceLevel'];
  /* terraza y reservas son datos más caros en Google: solo se piden con ese filtro puesto */
  if (RF.terr) fields.push('hasOutdoorSeating'); if (RF.res) fields.push('isReservable');
  const req = { textQuery: c.g.q + (RF.terr ? ' con terraza' : ''), locationRestriction: (b => ({ west: b[0], north: b[1], east: b[2], south: b[3] }))(M.bounds()), maxResultCount: 20, language: 'es', fields };
  if (c.g.t) req.includedType = c.g.t;
  if (RF.open) req.isOpenNow = true; if (RF.r45) req.minRating = 4.5;
  const { places } = await Place.searchByText(req);
  return places.map(p => ({ id: 'g:' + p.id, gid: p.id, name: p.displayName, address: p.formattedAddress, lat: p.location.lat(), lng: p.location.lng(), type: p.primaryTypeDisplayName || c.one, rating: p.rating ?? null, count: p.userRatingCount ?? 0, precio: PRICE[p.priceLevel] || 0,
    terr: RF.terr ? p.hasOutdoorSeating === true : null, res: RF.res ? p.isReservable === true : null }))
    .filter(r => (!RF.terr || r.terr) && (!RF.res || r.res) && (!RF.r45 || (r.rating || 0) >= 4.5));
}
const rfSun = r => { if (!RF.terr || !RF.sol) return true; const x = SUN.get(sunKey(r)); return x && !x.err && x.sun; };
let rsunJob = null;
function rsunQueue() {
  const items = UI.res?.items; if (rsunJob || !RF.terr || !RF.sol || !items) return;
  const todo = items.filter(r => r.lat != null && !SUN.has(sunKey(r))); if (!todo.length) return;
  rsunJob = (async () => { for (const r of todo) { const k = sunKey(r);
    try { const s = sunPos(sunTime(), r.lat, r.lng); SUN.set(k, s.alt < 2 ? { sun: false, night: true } : sunAt(r.lat, r.lng, sunTime(), await buildingsNear(r.lat, r.lng))); }
    catch (e) { SUN.set(k, { err: true }); setTimeout(() => SUN.delete(k), 60000); } } })()
    .finally(() => { rsunJob = null; renderRf(); if (UI.view === 'results') { M.setResults(UI.res.items.filter(rfSun), UI.res.cat); showResults(UI.state, true); } });
}
const near = (a, b, m = 60) => { const dy = (a.lat - b.lat) * 111320, dx = (a.lng - b.lng) * 111320 * Math.cos(a.lat * Math.PI / 180); return Math.hypot(dx, dy) < m; };
const findSaved = r => S.places.find(p => (r.gid && p.g?.placeId === r.gid) || (p.lat != null && norm(p.name) === norm(r.name) && near(p, r, 150)));
function renderCats() {
  $('#cats').innerHTML = CATS.map(c => `<button class="chip cat${UI.cat === c.k ? ' on' : ''}" data-cat="${c.k}">${c.ico}${c.label}</button>`).join(''); renderRf();
}
async function catSearch(k) {
  const c = catOf(k); if (!c || !M.map) return;
  if (M.zoom() < 12) return toast('Acerca un poco más el mapa para buscar en esa zona');
  UI.cat = k; renderCats(); $('#areaBtn').hidden = true; const seq = ++UI.catSeq;
  UI.res = { cat: c, items: null }; M.setResults([], c); setTab('explore'); showResults(UI.view === 'results' && UI.state !== 'hidden' ? UI.state : 'peek', UI.view === 'results');
  let items; try { items = await viaG(() => gCat(c), () => dataCat(c)); } catch (e) { console.warn(e); items = []; toast('No se pudo buscar ahora. ¿Hay conexión?'); }
  if (seq !== UI.catSeq) return;
  items.forEach(r => { r.saved = findSaved(r)?.id || null; });
  UI.res.items = items; UI.resCenter = M.center(); UI.resZoom = M.zoom();
  M.setResults(items.filter(rfSun), c); rsunQueue();
  if (UI.view === 'results') showResults(UI.state);
  /* encuadra los resultados en la parte del mapa que se ve */
  /* con filtros puestos el mapa se queda quieto: solo se marcan los sitios que cumplen */
  if (items.length > 1 && !rfOn()) { UI.fitting = true; M.fit(items); setTimeout(() => { UI.fitting = false; UI.resCenter = M.center(); UI.resZoom = M.zoom(); }, 900); }
}
function clearCat() { UI.cat = null; UI.res = null; UI.catSeq++; renderCats(); $('#areaBtn').hidden = true; M.setResults([]); }
function mapMoved() {
  if (!UI.cat || !UI.resCenter || !UI.res?.items || UI.fitting) return;
  const c = M.center(), b = M.bounds(); const moved = Math.abs(c.lat - UI.resCenter.lat) > (b[1] - b[3]) * .25 || Math.abs(c.lng - UI.resCenter.lng) > (b[2] - b[0]) * .25 || Math.abs(M.zoom() - UI.resZoom) >= 1;
  $('#areaBtn').hidden = !moved;
}
function openResult(i) {
  const r = UI.res?.items?.[i]; if (!r) return; const back = () => showResults(UI.state);
  if (r.saved && byId(r.saved)) return openDetail(r.saved, back);
  if (r.gid) return previewG(r.gid, back);
  showExt(Object.assign({ source: 'osm' }, r), back);
}

/* ============ hoja inferior ============ */
const bs = $('#bs'), bsTop = $('#bsTop'), bsBody = $('#bsBody');
const UI = { tab: 'explore', view: null, pid: null, back: null, state: 'hidden', ext: null, res: null, cat: null, catSeq: 0, filtersOpen: false, today: 'all', pick: null, sres: null };
const tabH = () => $('#tabbar').offsetHeight;
/* zona útil: hasta justo encima del menú flotante; la hoja llega hasta abajo del todo */
const areaH = () => innerHeight - tabH() - (innerHeight - $('#tabbar').getBoundingClientRect().bottom) - 8;
const satPx = () => $('#satProbe')?.offsetHeight || 0;
function peekH() { const h = $('.peek h2', bsTop); if (!h) return 76; return Math.round(h.getBoundingClientRect().bottom - bs.getBoundingClientRect().top + 16); }
function bsY(s) { const H = areaH(); return s === 'full' ? satPx() + 8 : s === 'half' ? Math.round(H * .48) : s === 'peek' ? H - peekH() : innerHeight + 40; }
function setY(y, anim = true) {
  bs.style.transition = anim ? '' : 'none'; bs.style.transform = `translateY(${y}px)`;
  document.documentElement.style.setProperty('--bs-top', Math.min(y, areaH()) + 'px');
  $('#locBtn').classList.toggle('away', y < areaH() * .3);
}
function bsSet(s) { UI.state = s; bs.dataset.state = s; setY(bsY(s)); if (s === 'hidden') document.activeElement?.closest?.('#bs') && document.activeElement.blur(); }
function layout() {
  const r = document.documentElement.style;
  r.setProperty('--tb', $('#topbar').getBoundingClientRect().bottom + 'px');
  bs.style.height = (innerHeight - bsY('full')) + 'px';
  setY(bsY(UI.state), false); M.invalidate();
}
function bsShow(top, body, state, keep) {
  const sc = bsBody.scrollTop; bsTop.innerHTML = top; bsBody.innerHTML = body; bsBody.scrollTop = keep ? sc : 0; hydrate(bs); lazyBg(bs);
  bsSet(state || (UI.state === 'hidden' || UI.state === 'peek' ? 'half' : UI.state));
}
function bsClose() {
  if (UI.back) { const b = UI.back; UI.back = null; return b(); }
  if (UI.view === 'results') clearCat();
  UI.view = null; UI.pid = null; UI.ext = null; M.clearTemp(); bsSet('hidden');
  if (selId) { selId = null; M.setMarkers(M.last); }
  setTab('explore');
}
const headRow = (title, sub, btns = '') => `<div class="bs-row"><div class="peek"><h2>${title}</h2>${sub ? `<div class="meta">${sub}</div>` : ''}</div>${btns}<button class="icon-btn" data-bs="close" aria-label="Cerrar">${ico.x}</button></div>`;
/* la vista que hay ahora en la hoja, para volver a ella con la flecha */
function backFor() { const v = UI.view; if (v === 'saved') return () => showSaved(UI.state); if (v === 'results') return () => showResults(UI.state); if (v === 'today') return () => showToday(true); if (v === 'place' || v === 'ext') return UI.back; return null; }
function leaveView() { if (UI.view !== 'ext') M.clearTemp(); if (UI.view === 'place' && selId) { selId = null; } }

/* arrastrar la hoja con el dedo */
let drag = null;
bs.addEventListener('touchstart', e => {
  if (e.touches.length !== 1) { drag = null; return; }
  const t = e.touches[0]; drag = { x0: t.clientX, y0: t.clientY, base: bsY(UI.state), inBody: bsBody.contains(e.target), decided: false, active: false, last: t.clientY, lt: performance.now(), v: 0 };
}, { passive: true });
bs.addEventListener('touchmove', e => {
  if (!drag) return; const t = e.touches[0], dx = t.clientX - drag.x0, dy = t.clientY - drag.y0;
  if (!drag.decided) { if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return; drag.decided = true;
    if (Math.abs(dx) > Math.abs(dy) && e.target.closest('.gal,.quick,.chips,.seg')) { drag = null; return; }
    drag.active = !drag.inBody || UI.state !== 'full' || (bsBody.scrollTop <= 0 && dy > 0);
    if (drag.active) document.body.classList.add('dragging'); }
  if (!drag.active) return;
  e.preventDefault();
  const now = performance.now(); drag.v = .8 * drag.v + .2 * ((t.clientY - drag.last) / Math.max(1, now - drag.lt)); drag.last = t.clientY; drag.lt = now;
  let y = drag.base + dy; const min = bsY('full'); if (y < min) y = min - (min - y) * .2;
  setY(y, false);
}, { passive: false });
bs.addEventListener('touchend', () => {
  const d = drag; drag = null; if (!d?.active) return; document.body.classList.remove('dragging');
  const cur = d.base + (d.last - d.y0), proj = cur + d.v * 220;
  const opts = ['full', 'half', 'peek']; let best = opts[0];
  for (const o of opts) if (Math.abs(bsY(o) - proj) < Math.abs(bsY(best) - proj)) best = o;
  if (d.v > 1.4 && UI.state === 'peek') best = 'peek';
  bsSet(best);
});
bs.addEventListener('touchcancel', () => { if (drag?.active) { document.body.classList.remove('dragging'); bsSet(UI.state); } drag = null; });
bs.addEventListener('wheel', e => { if (UI.state === 'half' && e.deltaY > 0) bsSet('full'); else if (UI.state === 'full' && e.deltaY < 0 && bsBody.scrollTop <= 0 && !bsBody.contains(e.target)) bsSet('half'); }, { passive: true });
$('.grab', bs).addEventListener('click', () => bsSet({ peek: 'half', half: 'full', full: 'half' }[UI.state] || 'half'));
bsTop.addEventListener('click', e => { const a = e.target.closest('[data-bs]')?.dataset.bs;
  if (a === 'close' || a === 'back') { leaveView(); bsClose(); }
  else if (a === 'add') openForm();
  else if (!a && UI.state === 'peek' && !e.target.closest('button')) bsSet('half'); });

/* pestañas */
function setTab(t) { UI.tab = t; $$('#tabbar [data-tab]').forEach(b => { b.classList.toggle('on', b.dataset.tab === t); b.setAttribute('aria-current', b.dataset.tab === t ? 'page' : 'false'); }); }
$('#tabbar').addEventListener('click', e => { const b = e.target.closest('[data-tab]'); if (!b) return; const t = b.dataset.tab; leaveView();
  if (t === 'explore') { setTab(t); UI.back = null; if (UI.res) showResults('peek'); else { UI.view = null; UI.pid = null; M.clearTemp(); bsSet('hidden'); if (selId) { selId = null; M.setMarkers(M.last); } } }
  else if (t === 'saved') { if (UI.tab === t && UI.view === 'saved') return bsSet(UI.state === 'full' ? 'half' : 'full'); setTab(t); showSaved('half'); }
  else { setTab(t); showToday(); } });

/* --- vista: Guardados --- */
function showSaved(state) {
  UI.view = 'saved'; UI.back = null; UI.pid = null; M.clearTemp(); if (selId) { selId = null; M.setMarkers(M.last); }
  bsShow(headRow('Guardados', savedSub()),
    `<div class="quick" id="quick"></div><div class="tools"><button class="chip open-now${F.open ? ' on' : ''}" id="openBtn"><span class="dot"></span>Abierto ahora</button><button class="chip filter-btn" id="filterBtn" aria-expanded="false"><svg viewBox="0 0 24 24"><path d="M3 5h18v2l-7 7v5l-4 2v-7L3 7z"/></svg><span>Filtros</span><b id="fcount" hidden></b></button></div><div id="list" class="list"></div>`, state);
  renderQuick(); renderFilters(); renderList();
}
bsBody.addEventListener('click', e => {
  if (UI.view === 'saved') {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.qz !== undefined) { F.zona.clear(); zonaChanged(false); return renderAll(); }
    if (b.dataset.q !== undefined || b.dataset.ql) {
      if (b.dataset.ql) F.lista.delete(b.dataset.ql);
      else if (b.dataset.q === 'fav') { F.fav = !F.fav; F.estado = ''; } else if (b.dataset.q) { F.estado = F.estado === b.dataset.q ? '' : b.dataset.q; F.fav = false; } else { F.estado = ''; F.fav = false; F.lista.clear(); }
      return renderAll();
    }
    if (b.id === 'openBtn') { F.open = !F.open; if (F.open && !S.places.some(p => p.g?.periods?.length)) toast('Solo funciona con sitios que tienen horario de Google'); return renderAll(); }
    if (b.id === 'filterBtn') return openFilters();
    if (b.classList.contains('card')) openDetail(b.dataset.id, () => showSaved(UI.state));
  } else if (UI.view === 'results') { const c = e.target.closest('[data-ri]'); if (c) openResult(+c.dataset.ri); }
});

/* --- vista: resultados de una etiqueta --- */
/* botón de filtros (encima del tipo de mapa): se aplican al buscar por etiqueta (Restaurantes, Bares…) */
const RF_OPTS = [['open', 'Abierto ahora', 1], ['terr', 'Terraza'], ['sol', '☀︎ Al sol'], ['r45', '★ 4,5 o más', 1], ['res', 'Admite reservas', 1]];
function renderRf() {
  const n = Object.values(RF).filter(Boolean).length, btn = $('#rfBtn');
  if (btn) { btn.classList.toggle('on', !!n); $('#rfN').hidden = !n; $('#rfN').textContent = n; }
  const el = $('#rfpanel'); if (!el || el.hidden) return; const g = gReady();
  const items = UI.res?.items || [], busy = RF.sol ? items.filter(r => r.lat != null && !SUN.has(sunKey(r))).length : 0;
  const s0 = RF.sol && sunPos(sunTime(), M.center?.().lat ?? 40.4, M.center?.().lng ?? -3.7);
  const solBox = RF.sol ? `<div class="sunbox"><label class="when"><span>A esta hora</span><input type="datetime-local" id="rfwhen" value="${localDT(F.when || Date.now())}">${F.when ? '<button type="button" class="mini" data-rfnow>Ahora</button>' : ''}</label>
    <p class="sunnote">${s0 && s0.alt < 2 ? 'A esa hora el sol ya no está: todas las terrazas estarán a la sombra.' : busy ? `Mirando el sol en ${busy} ${busy === 1 ? 'terraza' : 'terrazas'}…` : 'Calculado con la posición del sol y la altura de los edificios de alrededor; no cuenta nubes ni toldos.'}</p></div>` : '';
  el.innerHTML = `<h4>Filtrar sitios del mapa</h4><div class="rflist">${RF_OPTS.filter(o => (g || !o[2]) && (o[0] !== 'sol' || RF.terr)).map(([k, l]) => `<button type="button" class="check${k === 'sol' ? ' sub' : ''}${RF[k] ? ' on' : ''}" data-rf="${k}"><i></i>${l}</button>${k === 'sol' ? solBox : ''}`).join('')}</div>
    ${n ? '<button type="button" class="mini" data-rfclear>Quitar filtros</button>' : ''}`;
}
function closeRf() { $('#rfpanel').hidden = true; $('#rfBtn').setAttribute('aria-expanded', 'false'); }
$('#rfBtn').onclick = () => { const el = $('#rfpanel'); if (!el.hidden) return closeRf(); closeLayers(); el.hidden = false; $('#rfBtn').setAttribute('aria-expanded', 'true'); renderRf(); };
document.addEventListener('click', e => { if (!$('#rfpanel').hidden && !e.composedPath().some(n => n.id === 'rfpanel' || n.id === 'rfBtn')) closeRf(); });
function showResults(state, keep) {
  const R = UI.res; if (!R) return; UI.view = 'results'; UI.back = null; UI.pid = null; M.clearTemp();
  const all = R.items, it = all && all.filter(rfSun), busySun = RF.terr && RF.sol && all && all.some(r => r.lat != null && !SUN.has(sunKey(r)));
  const sub = it == null ? 'Buscando en esta zona…' : `${it.length} ${it.length === 1 ? 'sitio' : 'sitios'} en esta zona del mapa${busySun ? ' · mirando el sol…' : ''}`;
  bsShow(headRow(esc(R.cat.label), sub), (it == null ? '<p class="muted pad">Buscando…</p>' : it.length ? `<div class="list">${it.map(r => `<button class="card" data-ri="${all.indexOf(r)}">
    <div class="thumb rthumb">${R.cat.ico}</div>
    <div class="info"><h3><span>${esc(r.name)}</span>${r.saved ? '<span class="tag d">Guardado</span>' : ''}</h3>
    <div class="meta">${esc([r.type, r.rating ? '★ ' + String(r.rating).replace('.', ',') : '', r.precio ? '€'.repeat(r.precio) : ''].filter(Boolean).join(' · '))}</div>
    ${r.address ? `<div class="meta">${esc(r.address)}</div>` : ''}</div></button>`).join('')}</div>`
    : `<div class="empty"><h3>Nada por aquí</h3><p>${Object.values(RF).some(Boolean) ? 'Prueba a quitar algún filtro o mueve el mapa.' : 'Mueve el mapa o prueba otra etiqueta.'}</p></div>`), state, keep);
}
/* otra hora para el sol: se recalcula qué terrazas de la búsqueda quedan al sol */
function rfSunRedo() { renderRf(); renderAll(); if (UI.res?.items) { M.setResults(UI.res.items.filter(rfSun), UI.res.cat); if (UI.view === 'results') showResults(UI.state, true); rsunQueue(); } }
$('#rfpanel').addEventListener('change', e => { if (e.target.id === 'rfwhen' && e.target.value) { F.when = new Date(e.target.value).getTime(); rfSunRedo(); } });
$('#rfpanel').addEventListener('click', e => {
  if (e.target.closest('[data-rfnow]')) { F.when = null; return rfSunRedo(); }
  const b = e.target.closest('[data-rf],[data-rfclear]'); if (!b) return;
  const k = b.dataset.rf, terr0 = RF.terr;
  if (b.dataset.rfclear !== undefined) Object.keys(RF).forEach(x => RF[x] = false);
  else { RF[k] = !RF[k]; if (k === 'terr' && !RF.terr) RF.sol = false; if (k === 'sol' && RF.sol) RF.terr = true; }
  renderRf();
  /* sin etiqueta: se buscan todos los sitios de la zona del mapa que cumplen los filtros */
  if (!rfOn()) { if (UI.cat === 'all') { clearCat(); if (UI.view === 'results') { UI.view = null; bsSet('hidden'); } } return; }
  if (!UI.cat) return catSearch('all');
  if (k === 'sol' && RF.terr === terr0 && UI.res?.items) { M.setResults(UI.res.items.filter(rfSun), UI.res.cat); if (UI.view === 'results') showResults(UI.state, true); rsunQueue(); }
  else catSearch(UI.cat);
});

/* ============ ficha del local: botones, reservas, carta, reseñas y compartir ============ */
const native = () => !!window.Capacitor?.isNativePlatform?.();
const isAndroid = () => window.Capacitor?.getPlatform?.() === 'android';
function openURL(u) { if (!u) return; const B = window.Capacitor?.Plugins?.Browser; if (B && native()) B.open({ url: u, presentationStyle: 'popover' }); else window.open(u, '_blank', 'noopener'); }
/* lee la web del local (en la app de iPhone se puede; en el navegador lo suele bloquear la web) */
async function fetchText(u) {
  const H = window.Capacitor?.Plugins?.CapacitorHttp;
  if (H && native()) { const r = await H.get({ url: u, headers: { 'User-Agent': 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1', 'Accept-Language': 'es-ES,es;q=0.9' }, responseType: 'text' }); return typeof r.data === 'string' ? r.data : ''; }
  const r = await fetch(u); return r.ok ? r.text() : '';
}
const BOOK_RE = /covermanager\.com|thefork\.|eltenedor\.|opentable\.|resy\.com|sevenrooms\.com|exploretock\.com|bookatable\.|restoo\.|tablein\.|quandoo\.|resdiary\.com|meitre\.|mesa247|tableo\.|guestonline\.|zenchef\.|dish\.co|reservas\.|\/reservas?\b|\/booking\b|\/book\b/i;
const SITE_KEY = 'mapetito.webs4';
const siteMem = (() => { try { return JSON.parse(localStorage.getItem(SITE_KEY) || '{}'); } catch (e) { return {}; } })();
const sitePending = new Map();
/* busca en la web del local el enlace de reservas y el de la carta (se guarda una semana) */
const PROV_RE = /covermanager|thefork|eltenedor|opentable|resy\.com|sevenrooms|exploretock|bookatable|restoo|tablein|quandoo|resdiary|meitre|zenchef|tableo|guestonline/i;
/* lee una página de la web y apunta enlaces de reservas, carta y páginas internas que merezca la pena abrir */
function scanPage(html, base) {
  const doc = new DOMParser().parseFromString(html, 'text/html'), host = new URL(base).host;
  const abs = h => { try { return new URL(h, base).href.split('#')[0]; } catch (e) { return ''; } };
  const r = { book: '', bookTxt: '', menuPdf: '', menuTxt: '', imgs: [], pages: [], ig: '' };
  for (const im of doc.querySelectorAll('img')) { const src = im.getAttribute('data-src') || im.getAttribute('src') || ''; const u = abs(src); if (/^https?:/.test(u) && /carta|menu/i.test(src + ' ' + (im.alt || '')) && !/logo|icon/i.test(src) && r.imgs.length < 10 && !r.imgs.includes(u)) r.imgs.push(u); }
  for (const el of doc.querySelectorAll('iframe[src]')) { const u = abs(el.getAttribute('src')); if (PROV_RE.test(u)) r.book ||= u; else if (/\.pdf(\?|$)/i.test(u)) r.menuPdf ||= u; }
  for (const a of doc.querySelectorAll('a[href]')) {
    const u = abs(a.getAttribute('href')); if (!/^https?:/.test(u)) continue;
    const txt = norm([a.textContent, a.title, a.getAttribute('aria-label')].join(' ')).trim(), path = norm(decodeURIComponent(new URL(u).pathname));
    const pdf = /\.pdf(\?|$)/i.test(u), inner = new URL(u).host === host;
    if (!r.book && PROV_RE.test(u)) r.book = u;
    if (!r.ig) { const m = u.match(/^https?:\/\/(?:www\.)?instagram\.com\/([A-Za-z0-9._]{2,30})\/?(?:\?|$)/); if (m && !/^(p|reel|reels|explore|stories|accounts|tv|share|direct)$/i.test(m[1])) r.ig = m[1]; }
    const isBook = /reserv|book a table|book now|booking/.test(txt) || /reserv|booking/.test(path);
    const isMenu = /\bcarta\b|\bcartas\b|\bmenu\b|\bmenus\b|nuestra carta|la carta|food|bebidas|gastronomia|platos/.test(txt) || /carta|menu|gastronomia/.test(path);
    if (isBook && !r.bookTxt && BOOK_RE.test(u + ' /reservas')) r.bookTxt = u;
    if (isMenu) { if (pdf) r.menuPdf ||= u; else r.menuTxt ||= u; } else if (pdf && /carta|menu/i.test(u)) r.menuPdf ||= u;
    if (inner && !pdf && u !== base && (isBook || isMenu) && !r.pages.some(p => p.u === u) && r.pages.length < 6) r.pages.push({ u, kind: isMenu ? 'menu' : 'book' });
  }
  return r;
}
/* busca en la web del local (portada y páginas de carta y reservas de su menú) el enlace de reservas y la carta; se guarda una semana */
function siteInfo(web) {
  if (!web) return Promise.resolve({});
  const c = siteMem[web]; if (c && Date.now() - c.t < 7 * 864e5) return Promise.resolve(c);
  if (sitePending.has(web)) return sitePending.get(web);
  const pr = (async () => {
    let out = { t: Date.now(), book: '', menu: '', menuImgs: [] };
    try {
      const home = scanPage(await fetchText(web), web);
      let book = home.book, menuPdf = home.menuPdf, imgs = home.imgs;
      /* segundo nivel: abre hasta 4 páginas internas de carta o reservas */
      const todo = home.pages.filter(p => (p.kind === 'book' && !book) || (p.kind === 'menu' && !menuPdf)).slice(0, 4);
      const subs = await Promise.all(todo.map(p => fetchText(p.u).then(h => Object.assign(scanPage(h, p.u), { from: p })).catch(() => null)));
      let menuPage = '', bookPage = '';
      for (const sp of subs.filter(Boolean)) {
        book ||= sp.book; menuPdf ||= sp.menuPdf;
        if (sp.from.kind === 'menu') { menuPage ||= sp.from.u; if (!imgs.length) imgs = sp.imgs; }
        if (sp.from.kind === 'book') bookPage ||= sp.from.u;
      }
      out.book = book || home.bookTxt || bookPage;
      out.menu = menuPdf || menuPage || home.menuTxt;
      out.menuImgs = imgs; out.ig = home.ig || subs.find(x => x?.ig)?.ig || '';
    } catch (e) { out.err = 1; out.t = Date.now() - 6.9 * 864e5; }
    siteMem[web] = out; try { localStorage.setItem(SITE_KEY, JSON.stringify(siteMem)); } catch (e) {}
    sitePending.delete(web); return out;
  })();
  sitePending.set(web, pr); return pr;
}
/* lo que se muestra en la ficha: une lo guardado con lo que llega de Google */
function ctxNow() {
  if (UI.view === 'place') { const p = byId(UI.pid); if (!p) return null; const gd = p.g?.placeId ? gCache.get(p.g.placeId) : null;
    return { name: p.name, address: p.address, lat: p.lat, lng: p.lng, web: p.web, phone: p.phone, ig: p.ig, city: p.city, barrio: p.barrio, g: p.g, gd }; }
  if (UI.view === 'ext' && UI.ext) { const d = UI.ext; return Object.assign({}, d, { gd: d.gid ? gCache.get(d.gid) || d : null }); }
  return null;
}
const dirLink = c => c.gd?.links?.dir || (c.lat != null ? `https://www.google.com/maps/dir/?api=1&destination=${c.lat},${c.lng}` + (c.g?.placeId ? `&destination_place_id=${c.g.placeId}` : '') : '');
/* ruta en la app de Google Maps */
const gmApp = c => c.lat != null ? `comgooglemaps://?daddr=${c.lat},${c.lng}&q=${encodeURIComponent(c.name || '')}&directionsmode=transit` : '';
function actionsHtml(c) {
  const ig = igHandle(c.ig || ''), dl = dirLink(c);
  const reviews = c.gd?.reviews?.length || c.g?.rating;
  const canBook = c.gd?.reservable || c.g?.reservable || siteMem[c.web]?.book;
  return `<div class="links">
      ${dl ? `<a class="lnk" href="${esc(dl)}" target="_blank" rel="noopener" data-out data-app="${esc(gmApp(c))}">${ico.dir}<span>Cómo llegar</span></a>` : ''}
      ${c.web ? `<a class="lnk" href="${esc(c.web)}" target="_blank" rel="noopener" data-out>${ico.web}<span>Web</span></a>` : ''}
      ${c.phone ? `<a class="lnk" href="tel:${esc(c.phone.replace(/\s/g, ''))}">${ico.phone}<span>Llamar</span></a>` : ''}
      <a class="lnk ig" href="${esc(ig ? 'https://instagram.com/' + ig : igSearch(c))}" target="_blank" rel="noopener"${ig ? ` data-out data-app="instagram://user?username=${esc(ig)}" data-store="https://apps.apple.com/app/instagram/id389801252"` : ''}>${ico.ig}<span>Instagram</span></a>
    </div>
    <div class="pills" id="pills">${canBook ? `<button class="pill pri" data-pa="book">${ico.cal}Reservar</button>` : ''}<button class="pill" data-pa="menu">${ico.menu}Carta</button>${reviews ? `<button class="pill" data-pa="reviews">${ico.star}Reseñas</button>` : ''}</div>
    <div class="embed" id="embed"></div>`;
}
/* Instagram del local: si no lo tiene, lo busca en su web */
/* Instagram del local: primero en su web y, si no, buscando en internet una cuenta que se parezca a su nombre */
const IG_STORE = 'https://apps.apple.com/app/instagram/id389801252';
function igLike(handle, name) {
  const h = norm(handle).replace(/[^a-z0-9]/g, ''), words = norm(name).split(/[^a-z0-9]+/).filter(w => w.length >= 3 && !/^(bar|restaurante|the|los|las|del|cafe|madrid)$/.test(w));
  const compact = norm(name).replace(/[^a-z0-9]/g, '');
  return words.some(w => h.includes(w)) || (h.length >= 4 && compact.includes(h.replace(/(madrid|mad|oficial|bar|rest)$/,'')));
}
async function igFromSearch(name, city) {
  if (!native()) return '';
  try {
    const h = await fetchText('https://html.duckduckgo.com/html/?q=' + encodeURIComponent(`${name} ${city || 'Madrid'} instagram`));
    const urls = [...h.matchAll(/uddg=([^&"']+)/g)].map(m => { try { return decodeURIComponent(m[1]); } catch (e) { return ''; } }).concat([...h.matchAll(/https?:\/\/(?:www\.)?instagram\.com\/[A-Za-z0-9._]+/g)].map(m => m[0]));
    for (const u of urls) { const m = u.match(/^https?:\/\/(?:www\.)?instagram\.com\/([A-Za-z0-9._]{2,30})\/?(?:[?#]|$)/); if (m && !/^(p|reel|reels|explore|stories|accounts|tv|share|direct|popular)$/i.test(m[1]) && igLike(m[1], name)) return m[1]; }
  } catch (e) {}
  return '';
}
async function findIg(c) {
  if (c.web) { try { const info = await siteInfo(c.web); if (info.ig) return info.ig; } catch (e) {} }
  return igFromSearch(c.name, c.city || c.barrio);
}
function igLinkSet(a, h) { a.href = 'https://instagram.com/' + h; a.dataset.out = ''; a.dataset.app = 'instagram://user?username=' + h; a.dataset.store = IG_STORE; }
function fillIg(p) {
  if (!p || p.ig || (p.igTried && Date.now() - p.igTried < 7 * 864e5)) return;
  findIg(p).then(h => { if (p.ig) return; p.igTried = Date.now(); if (h) p.ig = h; save();
    const a = h && UI.view === 'place' && UI.pid === p.id && $('.lnk.ig', bs); if (a) igLinkSet(a, h); });
}
/* tocar Instagram en un sitio sin cuenta conocida: la busca y abre la app */
document.addEventListener('click', async e => {
  const a = e.target.closest('.lnk.ig'); if (!a || a.dataset.out !== undefined || !native()) return;
  e.preventDefault(); e.stopImmediatePropagation();
  const c = ctxNow(); if (!c) return openURL(a.href);
  toast('Buscando su Instagram…');
  const h = await findIg(c);
  if (!h) { toast('No encuentro su Instagram: te lo busco en Google'); return openURL(a.href); }
  const p = UI.view === 'place' ? byId(UI.pid) : null; if (p && !p.ig) { p.ig = h; save(); }
  igLinkSet(a, h); openOut(a.href, a.dataset.app, IG_STORE);
}, true);
/* después de pintar la ficha: mira en la web si hay reservas para enseñar el botón */
function checkBooking(web) {
  if (!web || siteMem[web]) return;
  siteInfo(web).then(info => { const pl = $('#pills', bs); if (!info.book || !pl || pl.querySelector('[data-pa="book"]')) return; const c = ctxNow(); if (!c || c.web !== web) return;
    pl.insertAdjacentHTML('afterbegin', `<button class="pill pri" data-pa="book">${ico.cal}Reservar</button>`); });
}
async function pillAction(kind) {
  const c = ctxNow(); if (!c) return;
  const gUri = c.g?.uri || (c.g?.placeId ? `https://www.google.com/maps/place/?q=place_id:${c.g.placeId}` : 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent([c.name, c.address].filter(Boolean).join(', ')));
  if (kind === 'reviews') return openReviews(c, gUri);
  const box = $('#embed', bs); if (!box) return;
  if (box.dataset.kind === kind) { box.innerHTML = ''; box.dataset.kind = ''; return; }
  box.dataset.kind = kind; box.innerHTML = '<p class="muted emb-load">Cargando…</p>'; if (UI.state !== 'full') bsSet('full'); setTimeout(() => box.scrollIntoView({ behavior: 'smooth', block: 'start' }), 350);
  const info = c.web ? await siteInfo(c.web) : {};
  if (box.dataset.kind !== kind) return;
  if (kind === 'book') {
    if (!info.book) { box.innerHTML = ''; box.dataset.kind = ''; toast('Este sitio reserva por Google: te lo abro ahí'); return openURL(gUri); }
    return embedURL(box, 'Reservar', info.book);
  }
  if (kind === 'menu') {
    if (info.menu) return embedURL(box, 'Carta', info.menu);
    if (info.menuImgs?.length) { box.innerHTML = embHead('Carta', c.web) + `<div class="gal emb-gal">${info.menuImgs.map(u => `<button class="ph" style="background-image:url('${esc(u)}')" data-view="g" data-src="${esc(u)}" aria-label="Ver carta"></button>`).join('')}</div>`; return; }
    box.innerHTML = ''; box.dataset.kind = ''; toast('No encuentro la carta en su web: te abro sus fotos en Google'); return openURL(c.gd?.links?.photos || gUri);
  }
}
const embHead = (t, u) => `<div class="emb-h"><h3>${t}</h3><a class="mini" href="${esc(u)}" target="_blank" rel="noopener">Abrir en grande</a><button type="button" class="mini" data-embclose>Cerrar</button></div>`;
/* mete la reserva o la carta dentro de la ficha; si la web no se deja meter, la abre dentro de la app */
async function embedURL(box, title, u) {
  let src = u, pdf = /\.pdf(\?|$)/i.test(u);
  const H = window.Capacitor?.Plugins?.CapacitorHttp;
  if (H && native()) {
    try {
      const r = await H.request({ url: u, method: 'GET', responseType: 'blob', headers: { 'User-Agent': 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1' } });
      const h = Object.fromEntries(Object.entries(r.headers || {}).map(([k, v]) => [k.toLowerCase(), String(v)]));
      pdf = pdf || /pdf/i.test(h['content-type'] || '');
      if (pdf && typeof r.data === 'string') { const bin = atob(r.data), arr = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i); src = URL.createObjectURL(new Blob([arr], { type: 'application/pdf' })); }
      else { const xfo = h['x-frame-options'] || '', fa = (h['content-security-policy'] || '').match(/frame-ancestors([^;]*)/i)?.[1] || '';
        if (/deny|sameorigin/i.test(xfo) || (fa && !/\*/.test(fa))) { box.innerHTML = ''; box.dataset.kind = ''; return openURL(u); } }
    } catch (e) {}
  }
  if (!$('#embed', bs) || box.dataset.kind === '') return;
  box.innerHTML = embHead(title, u) + `<iframe class="emb-frame${pdf ? ' pdf' : ''}" src="${esc(src)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allow="payment"></iframe>`;
}
bs.addEventListener('click', e => { if (!e.target.closest('[data-embclose]')) return; const box = $('#embed', bs); if (box) { box.innerHTML = ''; box.dataset.kind = ''; } });
const RV = { stars: 0 };
function openReviews(c, gUri) {
  RV.stars = 0; RV.c = c; RV.uri = c.gd?.links?.reviews || gUri;
  openSheet(`<div class="fsheet"><div class="fs-head"><h2>Reseñas</h2><button class="icon-btn" data-close aria-label="Cerrar">${ico.x}</button></div><div class="filters" id="rvBox"></div></div>`);
  $('.sheet-card', sheet).classList.add('tall'); renderReviews();
}
function renderReviews() {
  const c = RV.c, all = [...(c.gd?.reviews || [])].sort((a, b) => b.d - a.d), list = RV.stars ? all.filter(r => r.r === RV.stars) : all;
  const rating = c.gd?.g?.rating ?? c.g?.rating, count = c.gd?.g?.count ?? c.g?.count;
  $('#rvBox').innerHTML = `${rating ? `<div class="rv-sum"><b>${String(rating).replace('.', ',')}</b><span class="rv-st">${'★'.repeat(Math.round(rating))}</span><span class="muted">${count || ''} reseñas en Google</span></div>` : ''}
    <div class="chips rv-f"><button class="chip${!RV.stars ? ' on' : ''}" data-rvf="0">Más recientes</button>${[5, 4, 3, 2, 1].map(n => `<button class="chip${RV.stars === n ? ' on' : ''}" data-rvf="${n}">${n} ★</button>`).join('')}</div>
    ${list.length ? list.map(r => `<div class="rv"><div class="rv-h">${r.ap ? `<img src="${esc(r.ap)}" alt="" referrerpolicy="no-referrer">` : `<span class="rv-av">${esc((r.a || '?')[0])}</span>`}<div><b>${esc(r.a)}</b><div class="muted"><span class="rv-st">${'★'.repeat(r.r)}</span> · ${esc(r.rel || (r.d ? fmtDate(new Date(r.d).toISOString().slice(0, 10)) : ''))}</div></div></div>${r.t ? `<p>${esc(r.t)}</p>` : ''}</div>`).join('')
      : `<p class="muted pad">${all.length ? 'No hay reseñas con esas estrellas entre las que da Google.' : gReady() ? 'Google no ha devuelto reseñas de este sitio.' : 'Conecta Google Maps en Ajustes para ver las reseñas aquí.'}</p>`}
    <a class="btn ghost rv-more" href="${esc(RV.uri)}" target="_blank" rel="noopener">Ver todas en Google Maps</a>
    <p class="sunnote">Google solo deja a las apps enseñar sus 5 reseñas más relevantes; aquí las tienes de la más nueva a la más antigua. El resto están en Google Maps.</p>`;
}
$('#sheetBody').addEventListener('click', e => { const b = e.target.closest('[data-rvf]'); if (!b || !$('#rvBox')) return; RV.stars = +b.dataset.rvf; renderReviews(); });
bs.addEventListener('click', e => { const b = e.target.closest('[data-pa]'); if (b) pillAction(b.dataset.pa); });

/* compartir: enlace a Mapetito que abre el local */
const b64u = s => btoa(unescape(encodeURIComponent(s))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const unb64u = s => decodeURIComponent(escape(atob(s.replace(/-/g, '+').replace(/_/g, '/'))));
function shareLink(c) {
  const data = { n: c.name, a: c.address || '', lat: c.lat != null ? +(+c.lat).toFixed(6) : null, lng: c.lng != null ? +(+c.lng).toFixed(6) : null, gid: c.g?.placeId || c.gid || '' };
  return (CFG.shareUrl || location.origin + location.pathname) + '?sitio=' + b64u(JSON.stringify(data));
}
async function shareCtx() {
  const c = ctxNow(); if (!c) return; const url = shareLink(c), title = c.name;
  const text = `${c.name} en Mapetito`;
  try {
    const SP = window.Capacitor?.Plugins?.Share;
    if (SP && native()) return await SP.share({ title, text, url, dialogTitle: 'Compartir' });
    if (navigator.share) return await navigator.share({ title, text, url });
    await navigator.clipboard.writeText(url); toast('Enlace copiado');
  } catch (e) { if (e?.name !== 'AbortError' && !/cancel/i.test(e?.message || '')) { try { await navigator.clipboard.writeText(url); toast('Enlace copiado'); } catch (_) {} } }
}
/* abrir un enlace compartido */
function openShared(raw) {
  let d; try { d = JSON.parse(unb64u(raw)); } catch (e) { return; }
  const mine = (d.gid && S.places.find(p => p.g?.placeId === d.gid)) || findSaved({ name: d.n, lat: d.lat, lng: d.lng });
  setTab('explore');
  if (mine) return openDetail(mine.id);
  if (d.gid && gReady()) return previewG(d.gid);
  if (d.lat != null) showExt({ source: 'osm', name: d.n, address: d.a, lat: d.lat, lng: d.lng });
}
function sharedBanner(raw) {
  if (native() || !/iPhone|iPad|Android/i.test(navigator.userAgent)) return;
  const el = document.createElement('div'); el.className = 'appban';
  el.innerHTML = `<img src="icons/icon-192.png" alt=""><div><b>Mapetito</b><small>Ábrelo en la app</small></div><a class="btn pri" href="mapetito://sitio?d=${encodeURIComponent(raw)}">Abrir</a>${CFG.appStoreUrl ? `<a class="btn ghost" href="${esc(CFG.appStoreUrl)}">Descargar</a>` : ''}<button class="icon-btn" aria-label="Cerrar">${ico.x}</button>`;
  el.querySelector('button').onclick = () => el.remove(); document.body.append(el);
}

/* --- vista: sitio que aún no está guardado (Google, OpenStreetMap o punto marcado) --- */
function showExt(d, back) {
  const mine = d.gid ? S.places.find(p => p.g?.placeId === d.gid) : (d.source === 'osm' || d.source === 'apple') ? findSaved(d) : null;
  if (mine) return openDetail(mine.id, back);
  leaveView(); UI.view = 'ext'; UI.ext = d; UI.back = back || null; UI.pid = null;
  if (selId) { selId = null; M.setMarkers(M.last); }
  const open = isOpenNow(d.g?.periods);
  const tg = d.tags || {}, tagList = [...(tg.tipos || []), ...(tg.momentos || []), ...(tg.planes || []), ...(tg.extras || [])];
  const c = Object.assign({}, d, { gd: d.gid ? d : null });
  bsShow(headRow(esc(d.name), esc(d.type || (d.source === 'pin' ? 'Mantén pulsado el mapa para mover el punto' : '')), `<button class="icon-btn" data-ext="share" aria-label="Compartir">${ico.share}</button><button class="icon-btn" data-ext="save" aria-label="Guardar en Mapetito">${ico.bm}</button>`),
    `<div class="pad" style="display:grid;gap:12px;padding-top:4px">
    ${d.precio || tagList.length ? `<div class="tags">${d.precio ? `<span class="tag">${'€'.repeat(d.precio)}</span>` : ''}${tagList.map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div>` : ''}
    ${d.g?.rating || open != null ? `<div class="ginfo">${d.g?.rating ? `<span class="gr">★ ${String(d.g.rating).replace('.', ',')}</span><span class="muted">${d.g.count} reseñas</span>` : ''}${open === true ? '<span class="open">Abierto ahora</span>' : open === false ? '<span class="closed">Cerrado ahora</span>' : ''}</div>` : ''}
    <p class="muted" style="margin:0" id="extAddr">${esc(d.address || (d.source === 'pin' ? 'Buscando la dirección…' : ''))}</p>
    ${d.g?.hours?.length ? `<details><summary>Horario</summary><ul>${d.g.hours.map(h => `<li>${esc(h)}</li>`).join('')}</ul></details>` : d.hours ? `<p class="muted" style="margin:0">Horario: ${esc(d.hours)}</p>` : ''}
    ${actionsHtml(c)}
    ${d.photoUris?.length ? gGal(d.photoUris) : ''}
    ${aOk() && d.source !== 'pin' ? '<div id="aDetail" class="apd" hidden></div>' : ''}</div>`, 'half');
  checkBooking(d.web);
  M.setTemp(d); M.fly(d, 16);
  if (aOk() && d.source !== 'pin') aMount(d.aid, d.name, d.lat, d.lng, id => { d.aid = id; });
}
bs.addEventListener('click', e => {
  if (UI.view !== 'ext') return;
  if (e.target.closest('[data-ext="share"]')) return shareCtx();
  if (!e.target.closest('[data-ext="save"]')) return; const d = UI.ext;
  let pre;
  if (d.g) { pre = { name: d.name }; applyG(pre, d, true); if (d.tags) Object.assign(pre, { locales: d.tags.locales || [], gLoc: 1, tipos: d.tags.tipos, extras: d.tags.extras, momentos: d.tags.momentos, planes: d.tags.planes }); }
  else pre = { name: d.source === 'pin' ? '' : d.name, address: d.address || '', lat: d.lat, lng: d.lng, barrio: d.barrio || '', city: d.city || '', web: d.web || '', phone: d.phone || '', tipos: (d.tipos || []).filter(t => allTipos().includes(t)), ig: igHandle(d.ig || ''), aid: d.aid || '' };
  if (!pre.locales?.length && UI.res?.cat) pre.locales = [UI.res.cat.one];
  openForm(null, pre);
});
async function previewG(placeId, back) {
  const mine = S.places.find(p => p.g?.placeId === placeId); if (mine) return openDetail(mine.id, back);
  leaveView(); UI.view = 'ext'; UI.back = back || null; UI.ext = null;
  bsShow(headRow('Cargando…', 'Datos de Google'), '<p class="muted pad">Cargando datos de Google…</p>', 'half');
  let d; try { d = await gDetails(placeId); } catch (e) { if (gDenied(e)) M.gDown = true; bsClose(); return toast(gDenied(e) ? 'Google Maps no da datos ahora mismo (revisa la clave en Google Cloud)' : 'No se pudieron cargar los datos de Google'); }
  showExt(Object.assign(d, { gid: placeId, source: 'g' }), back);
}
/* tocar el mapa: pliega la hoja; mantener pulsado: marca un punto */
function mapTap(lat, lng) {
  if (M.pickCb) return M.pickCb(lat, lng);
  closeLayers();
  if (document.activeElement === $('#q')) return $('#q').blur();
  if (UI.view && (UI.state === 'half' || UI.state === 'full')) bsSet('peek');
}
async function mapHold(lat, lng) {
  if (M.pickCb) return;
  const d = { source: 'pin', name: 'Punto marcado', lat, lng, address: '' };
  showExt(d, backFor()); setTab('explore');
  const r = await osmReverse(lat, lng); if (UI.ext !== d) return;
  Object.assign(d, { address: r.address || '', barrio: r.barrio, city: r.city }); if (r.name) d.name = r.name;
  const a = $('#extAddr'); if (a) a.textContent = d.address || 'Sin dirección'; const h = $('.peek h2', bsTop); if (h) h.textContent = d.name;
}

/* --- vista: ¿Dónde como hoy? (un sitio al azar) --- */
const DICE = '<svg class="dice" viewBox="0 0 24 24"><path d="M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm2.5 3A1.5 1.5 0 1 0 7.5 9 1.5 1.5 0 0 0 7.5 6zm9 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM12 10.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM7.5 15a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm9 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z"/></svg>';
/* los filtros de Guardados que están puestos, en palabras */
function activeFilters() {
  const out = [];
  if (F.fav) out.push('Favoritos'); if (F.estado) out.push(F.estado === 'ido' ? 'He ido' : 'Quiero ir');
  if (F.zona.size) out.push('Barrio: ' + zonaName(F.zona));
  for (const k of ['local', 'tipo', 'momento', 'plan', 'extras', 'lista']) out.push(...F[k]);
  if (F.precio.size) out.push([...F.precio].map(n => '€'.repeat(n)).join('/'));
  if (F.rate.size) out.push([...F.rate].map(n => n + '★').join('/'));
  if (F.terr) out.push(F.sol ? 'Terraza al sol' : 'Terraza'); if (F.open) out.push('Abierto ahora');
  return out;
}
function todayPool() { return filtered().filter(p => p.lat != null && (UI.today !== 'area' || M.inView(p))); }
function showToday(keep) {
  UI.view = 'today'; UI.back = null; UI.pid = null; M.clearTemp();
  const act = activeFilters();
  const hint = act.length ? 'Uno al azar entre tus sitios con: ' + act.join(' · ') : 'Te elijo uno al azar entre tus sitios guardados';
  bsShow(headRow('¿Dónde como hoy?', esc(hint)), `<div class="roulette">
    <div class="seg" style="max-width:360px;margin:0 auto"><button class="${UI.today !== 'area' ? 'on' : ''}" data-scope="all">Todos mis sitios</button><button class="${UI.today === 'area' ? 'on' : ''}" data-scope="area">Solo en el mapa</button></div>
    ${act.length ? '<button class="mini rclear" data-rclear>Quitar filtros</button>' : ''}
    <div class="rdice" aria-hidden="true">${DICE}</div>
    <div class="big" id="rbig"></div><p class="muted" id="rmeta"></p>
    <p class="rhelp">¿No te convence? Pulsa «Otro al azar». Usa los filtros de Guardados para elegir solo entre terrazas, un barrio, un tipo de cocina…</p>
    <div class="ractions"><button class="btn ghost" id="ragain">${DICE}Otro al azar</button><button class="btn pri" id="rgo" disabled>Ver ficha</button></div></div>`, 'half');
  if (keep && UI.pick && byId(UI.pick)) { const p = byId(UI.pick); $('#rbig').textContent = p.name; $('#rmeta').textContent = [p.barrio, ...p.tipos.slice(0, 2)].filter(Boolean).join(' · '); $('#rgo').disabled = false; }
  else spin();
}
function spin() {
  const pool = todayPool(); UI.pick = null;
  if (!pool.length) { $('#rbig').textContent = ''; $('#rmeta').textContent = !S.places.length ? 'Añade sitios primero' : UI.today === 'area' ? 'No hay sitios guardados en la parte del mapa que ves' : 'Ningún sitio cumple los filtros'; $('#rgo').disabled = true; return; }
  $('#rgo').disabled = true; let n = 0; const steps = matchMedia('(prefers-reduced-motion:reduce)').matches ? 1 : 14;
  const tick = () => { if (UI.view !== 'today') return; const p = pool[Math.floor(Math.random() * pool.length)]; UI.pick = p.id; $('#rbig').textContent = p.name; $('#rmeta').textContent = [p.barrio, ...p.tipos.slice(0, 2)].filter(Boolean).join(' · ');
    if (++n < steps) setTimeout(tick, 40 + n * 12); else $('#rgo').disabled = false; };
  const dz = $('.rdice'); if (dz) { dz.classList.remove('roll'); void dz.offsetWidth; dz.classList.add('roll'); }
  tick();
}
bsBody.addEventListener('click', e => {
  if (UI.view !== 'today') return; const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.scope) { UI.today = b.dataset.scope; showToday(); }
  else if (b.dataset.rclear !== undefined) { for (const k of ['local', 'tipo', 'momento', 'plan', 'precio', 'rate', 'extras', 'lista']) F[k].clear(); F.terr = F.sol = false; F.estado = ''; F.fav = false; F.open = false; F.zona.clear(); zonaChanged(false); renderAll(); showToday(); }
  else if (b.id === 'ragain') spin();
  else if (b.id === 'rgo' && UI.pick) openDetail(UI.pick, () => showToday(true));
});

/* ============ barra de búsqueda ============ */
let sTimer = null, sSeq = 0;
const qEl = $('#q');
/* historial de búsquedas (en este dispositivo) */
const HK = 'mapetito.historial';
let HIST = []; try { HIST = JSON.parse(localStorage.getItem(HK) || '[]'); } catch (e) {}
const hKey = h => h.t === 'q' ? 'q:' + norm(h.q) : h.t === 'p' ? 'p:' + h.id : h.gid ? 'g:' + h.gid : 'o:' + norm(h.name) + h.lat;
function histAdd(h) { const k = hKey(h); HIST = [Object.assign(h, { at: Date.now() }), ...HIST.filter(x => hKey(x) !== k)].slice(0, 15); try { localStorage.setItem(HK, JSON.stringify(HIST)); } catch (e) {} }
function histHtml() {
  const items = HIST.filter(h => h.t !== 'p' || byId(h.id)).slice(0, 10);
  if (!items.length) return '';
  return `<div class="sg-hh"><h4>Recientes</h4><button class="mini" data-hclear>Borrar historial</button></div>` + items.map((h, i) => {
    const p = h.t === 'p' ? byId(h.id) : null, title = h.t === 'q' ? h.q : p ? p.name : h.name, sub = h.t === 'q' ? 'Búsqueda' : p ? (p.barrio || p.address || '') : (h.address || '');
    return `<div class="sg hrow"><button class="hgo" data-h="${HIST.indexOf(h)}">${p ? `<span class="sdot" style="background:${colOf(p)}"></span>` : ico.clock}<span><b>${esc(title)}</b><small>${esc(sub)}</small></span></button><button class="hx" data-hx="${HIST.indexOf(h)}" aria-label="Quitar">${ico.x}</button></div>`; }).join('');
}
function renderSugg(loading) {
  const q = qEl.value.trim(), box = $('#sugg'); $('#qClear').hidden = !q;
  if (document.activeElement !== qEl) { box.hidden = true; return; }
  if (!q) { const h = histHtml(); box.innerHTML = h; box.hidden = !h; return; }
  const nq = norm(q);
  const mine = S.places.filter(p => norm([p.name, p.address, p.barrio, p.tipos.join(' ')].join(' ')).includes(nq)).slice(0, 5);
  const ext = UI.sres;
  box.innerHTML = (mine.length ? `<h4>Mis sitios</h4>` + mine.map(p => `<button class="sg" data-sp="${p.id}"><span class="sdot" style="background:${colOf(p)}"></span><span><b>${esc(p.name)}</b><small>${esc(p.barrio || p.address || '')}</small></span></button>`).join('') : '')
    + `<h4>${gReady() ? 'En Google Maps' : aOk() ? 'En Apple Maps' : 'En el mapa'}</h4>`
    + (loading ? '<p class="muted sgp">Buscando…</p>' : ext ? (ext.length ? ext.map((r, i) => `<button class="sg" data-sr="${i}">${ico.g}<span><b>${esc(r.name)}</b><small>${esc(r.address || '')}</small></span></button>`).join('') : '<p class="muted sgp">Sin resultados. Prueba con nombre y ciudad.</p>')
      : `<button class="sg" data-sgo>${ico.search}<span><b>Buscar «${esc(q)}»</b><small>Cerca de la zona del mapa</small></span></button>`)
    + `<button class="sg" data-sadd>${ico.plus}<span><b>Añadir «${esc(q)}» a mano</b><small>Y márcalo tú en el mapa</small></span></button>`;
  box.hidden = false;
}
async function extSearch(auto) {
  const q = qEl.value.trim(); if (!q) return; if (auto !== true) histAdd({ t: 'q', q }); const seq = ++sSeq; clearTimeout(sTimer); renderSugg(true);
  let r = []; try { r = await viaG(() => gSearch(q), () => dataSearch(q)); } catch (e) { toast('No se pudo buscar ahora. ¿Hay conexión?'); }
  if (seq !== sSeq) return; UI.sres = r; renderSugg();
}
qEl.addEventListener('input', () => { UI.sres = null; sSeq++; renderSugg(); clearTimeout(sTimer); if (gReady() && qEl.value.trim().length > 3) sTimer = setTimeout(() => extSearch(true), 800); });
qEl.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); extSearch(); } else if (e.key === 'Escape') qEl.blur(); });
qEl.addEventListener('focus', () => { closeLayers(); if (UI.view && UI.state !== 'hidden') bsSet('peek'); renderSugg(); });
qEl.addEventListener('blur', () => setTimeout(renderSugg, 250));
/* volver a tocar el buscador ya abierto: el historial / las sugerencias siguen a la vista */
qEl.addEventListener('click', () => { if (document.activeElement !== qEl) qEl.focus(); renderSugg(); setTimeout(renderSugg, 300); });
$('#qClear').addEventListener('mousedown', e => e.preventDefault());
$('#acctBtn').addEventListener('mousedown', e => e.preventDefault());
/* en la app del iPhone, los enlaces externos se abren en una hoja de Safari */
/* abrir fuera de Mapetito: en su app (Google Maps, Instagram) o en el navegador */
async function openOut(url, appUrl, storeUrl) {
  const AL = window.Capacitor?.Plugins?.AppLauncher;
  if (AL && native() && isAndroid()) { try { return void await AL.openUrl({ url }); } catch (e) {} }
  if (AL && native()) {
    try { if (appUrl && (await AL.canOpenUrl({ url: appUrl })).value) return void await AL.openUrl({ url: appUrl }); } catch (e) {}
    if (appUrl && storeUrl) { try { return void await AL.openUrl({ url: storeUrl }); } catch (e) {} }
    try { return void await AL.openUrl({ url }); } catch (e) {}
  }
  window.open(url, '_blank', 'noopener');
}
document.addEventListener('click', e => { const a = e.target.closest('a[target="_blank"]'); if (!a) return;
  if (a.dataset.out !== undefined && native()) { e.preventDefault(); return void openOut(a.href, a.dataset.app || '', a.dataset.store || ''); }
  const B = window.Capacitor?.Plugins?.Browser;
  if (B && window.Capacitor?.isNativePlatform?.()) { e.preventDefault(); B.open({ url: a.href, presentationStyle: 'popover' }); } });
$('#acctBtn').onclick = () => { qEl.blur(); openAccount(); };
$('#qClear').onclick = () => { qEl.value = ''; UI.sres = null; renderSugg(); qEl.focus(); };
$('#sugg').addEventListener('mousedown', e => e.preventDefault());
$('#sugg').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.hclear !== undefined) { HIST = []; localStorage.removeItem(HK); return renderSugg(); }
  if (b.dataset.hx) { HIST.splice(+b.dataset.hx, 1); localStorage.setItem(HK, JSON.stringify(HIST)); return renderSugg(); }
  if (b.dataset.h) { const h = HIST[+b.dataset.h]; if (!h) return;
    if (h.t === 'q') { qEl.value = h.q; histAdd({ t: 'q', q: h.q }); UI.sres = null; renderSugg(); return extSearch(); }
    histAdd(Object.assign({}, h)); qEl.value = ''; $('#qClear').hidden = true; UI.sres = null; qEl.blur(); $('#sugg').hidden = true; setTab('explore');
    if (h.t === 'p') return openDetail(h.id, backFor());
    if (h.gid && gReady()) return previewG(h.gid, backFor());
    return showExt({ source: h.aid ? 'apple' : 'osm', aid: h.aid || '', type: '', name: h.name, address: h.address, lat: h.lat, lng: h.lng }, backFor()); }
  if (b.dataset.sgo !== undefined) return extSearch();
  const q = qEl.value.trim(); qEl.blur(); $('#sugg').hidden = true; setTab('explore');
  /* al abrir un sitio de la búsqueda, el buscador se vacía solo */
  if (b.dataset.sp || b.dataset.sr) { qEl.value = ''; $('#qClear').hidden = true; }
  if (b.dataset.sp) { histAdd({ t: 'p', id: b.dataset.sp }); openDetail(b.dataset.sp, backFor()); }
  else if (b.dataset.sr) { const r = UI.sres[+b.dataset.sr]; histAdd({ t: r.gid ? 'g' : 'o', gid: r.gid || '', aid: r.aid || '', name: r.name, address: r.address || '', lat: r.lat, lng: r.lng }); r.gid ? previewG(r.gid, backFor()) : r.aid ? previewA(r, backFor()) : showExt(Object.assign({ source: 'osm', type: '' }, r), backFor()); }
  else if (b.dataset.sadd !== undefined) openForm(null, { name: q });
});
$('#cats').addEventListener('click', e => { const b = e.target.closest('[data-cat]'); if (!b) return;
  if (UI.cat === b.dataset.cat) { if (rfOn()) return catSearch('all'); clearCat(); if (UI.view === 'results') { UI.view = null; bsSet('hidden'); } } else catSearch(b.dataset.cat); });
$('#areaBtn').onclick = () => UI.cat && catSearch(UI.cat);

/* ============ mi ubicación ============ */
const Loc = {
  pos: null, watch: null, follow: false, want: false,
  /* en la app de iPhone/Android se usa la ubicación nativa: así el permiso lo pide «Mapetito» y no «localhost» */
  native() { const G = window.Capacitor?.isNativePlatform?.() && window.Capacitor.Plugins?.Geolocation; return G || null; },
  onPos(p) {
    this.pos = { lat: p.coords.latitude, lng: p.coords.longitude, acc: p.coords.accuracy }; M.setMe(this.pos);
    if (this.want) { const quiet = this.want === 'quiet'; this.want = false; if (!quiet) this.go(); else if (!UI.view) M.fly(this.pos, 16); }
    else if (this.follow && (!this.panned || !near(this.panned, this.pos, 25))) { this.panned = this.pos; M.panTo(this.pos); }
  },
  onErr(denied) {
    if (this.want === true) toast(denied ? 'Activa el permiso de ubicación para Mapetito (Ajustes › Privacidad › Localización)' : 'No pude saber dónde estás');
    this.want = false; if (denied) this.stop();
  },
  stop() { const G = this.native(); if (this.watch == null) return;
    if (G) Promise.resolve(this.watch).then(id => id && G.clearWatch({ id }).catch(() => {})); else navigator.geolocation.clearWatch(this.watch);
    this.watch = null; },
  start(center, quiet) {
    const G = this.native();
    if (!G && !navigator.geolocation) { if (!quiet) toast('Tu navegador no da la ubicación'); return; }
    if (center) this.want = quiet ? 'quiet' : true;
    if (this.watch != null) { if (center && this.pos) { this.want = false; this.go(); } return; }
    const opts = { enableHighAccuracy: true, maximumAge: 15000, timeout: 20000 };
    if (G) {
      this.watch = (async () => {
        try { let st = await G.checkPermissions(); if (st.location !== 'granted' && st.location !== 'limited') st = await G.requestPermissions({ permissions: ['location'] });
          if (st.location === 'denied') { this.watch = null; this.onErr(true); return null; } } catch (e) {}
        return G.watchPosition(opts, (p, err) => { if (p) this.onPos(p); else if (err) this.onErr(/denied|permission/i.test(err.message || '')); });
      })();
      return;
    }
    this.watch = navigator.geolocation.watchPosition(p => this.onPos(p), err => this.onErr(err.code === 1), opts);
  },
  go() { this.follow = true; this.panned = this.pos; $('#locBtn').classList.add('on'); M.fly(this.pos, 16); },
  unfollow() { if (!this.follow) return; this.follow = false; $('#locBtn').classList.remove('on'); },
};
$('#locBtn').onclick = () => { if (Loc.pos) { Loc.watch == null ? Loc.start(true) : Loc.go(); } else Loc.start(true); };

/* ============ tipo de mapa ============ */
function renderLayers() {
  const cur = S.settings.layer || 'std';
  $('#layers').innerHTML = `<h4>Tipo de mapa</h4><div class="lopts">${mapLayers().map(l => `<button class="lopt${cur === l.k ? ' on' : ''}" data-layer="${l.k}"><span class="lthumb ${l.k}"></span>${l.label}</button>`).join('')}</div>`;
}
function closeLayers() { $('#layers').hidden = true; $('#layerBtn').setAttribute('aria-expanded', 'false'); }
$('#layerBtn').onclick = () => { const el = $('#layers'); if (!el.hidden) return closeLayers(); closeRf(); renderLayers(); el.hidden = false; $('#layerBtn').setAttribute('aria-expanded', 'true'); };
$('#layers').addEventListener('click', e => { const b = e.target.closest('[data-layer]'); if (!b) return; S.settings.layer = b.dataset.layer; save(); M.applyLayer(); renderLayers(); setTimeout(closeLayers, 200); });

/* ============ hojas y diálogos ============ */
const sheet = $('#sheet'), dlg = $('#dlg');
$('#sheetBody').addEventListener('click', e => {
  if (!$('#filters')) return; const b = e.target.closest('button'); if (!b) return;
  if (b.id === 'fapply') return closeSheet();
  if (b.id === 'fclear') { for (const k of ['local', 'tipo', 'momento', 'plan', 'precio', 'rate', 'extras']) F[k].clear(); F.terr = F.sol = false; F.when = null; F.zona.clear(); ZUI.q = ''; zonaChanged(false); }
  else if (b.dataset.zd) { const d = b.dataset.zd; ZUI.open.has(d) ? ZUI.open.delete(d) : ZUI.open.add(d); renderZonaList(); return; }
  else if (b.dataset.zk) { toggleZona(b.dataset.zk); renderZonaList(); renderQuick(); renderList(); M.setMarkers(filtered()); const n = nFilters(), k = filtered().length; $('#fcount').hidden = !n; $('#fcount').textContent = n; $('#fapply').textContent = k ? `Ver ${k} ${k === 1 ? 'sitio' : 'sitios'}` : 'Ningún sitio'; $('#fclear').disabled = !n; return; }
  else if (b.dataset.tog) { const k = b.dataset.tog; F[k] = !F[k]; if (!F.terr) F.sol = false; }
  else if (b.dataset.now !== undefined) F.when = null;
  else if (b.dataset.f) { const k = b.dataset.f; let v = b.dataset.v; if (k === 'precio' || k === 'rate') v = +v; F[k].has(v) ? F[k].delete(v) : F[k].add(v); }
  else return;
  renderAll();
});
$('#sheetBody').addEventListener('input', e => { if (e.target.id === 'zq') { ZUI.q = e.target.value; renderZonaList(); } });
$('#sheetBody').addEventListener('change', e => {
  if (e.target.id === 'fwhen' && e.target.value) { F.when = new Date(e.target.value).getTime(); renderAll(); }
});
function openSheet(html, keep) { const c = $('.sheet-card', sheet), y = c.scrollTop; $('#sheetBody').innerHTML = html; sheet.hidden = false; c.scrollTop = keep ? y : 0; hydrate(sheet); }
/* tirar de la hoja hacia abajo para cerrarla */
(() => { const card = $('.sheet-card', sheet); let y0 = null, dy = 0;
  card.addEventListener('touchstart', e => { const sc = e.target.closest('.filters,.fs-body') || card; y0 = sc.scrollTop <= 0 && card.scrollTop <= 0 && !e.target.closest('input,textarea,select') ? e.touches[0].clientY : null; dy = 0; }, { passive: true });
  card.addEventListener('touchmove', e => { if (y0 == null) return; dy = e.touches[0].clientY - y0; if (dy > 0) { card.style.transition = 'none'; card.style.transform = `translateY(${dy}px)`; } }, { passive: true });
  card.addEventListener('touchend', () => { if (y0 == null) return; card.style.transition = ''; if (dy > 110) { card.style.transform = ''; if (sheet.hidden) return; closeSheet(); } else card.style.transform = ''; y0 = null; });
})();
function closeSheet() { const wasF = !!$('#filters'); sheet.hidden = true; if (wasF && F.zona.size) setTimeout(() => { const r = zonaRings(F.zona); if (r) M.fitRings(r); }, 50); $('.sheet-card', sheet).classList.remove('tall'); $('#sheetBody').innerHTML = ''; }
function openDlg(html) { $('#dlgBody').innerHTML = html; dlg.hidden = false; hydrate(dlg); }
function closeDlg() { dlg.hidden = true; $('#dlgBody').innerHTML = ''; }
function ask(text, okLabel = 'Borrar') { return new Promise(res => { openDlg(`<div class="pad"><h3 style="font-size:20px;margin-bottom:8px">${esc(text)}</h3><p class="muted">No se puede deshacer.</p><div class="actions"><button class="btn ghost" data-a="no">Cancelar</button><button class="btn pri" data-a="yes">${esc(okLabel)}</button></div></div>`);
  $('#dlgBody').onclick = e => { const a = e.target.closest('[data-a]')?.dataset.a; if (a) { $('#dlgBody').onclick = null; closeDlg(); res(a === 'yes'); } }; }); }
/* Android: el botón o gesto «atrás» cierra lo que esté abierto; si no hay nada, deja la app en segundo plano */
try { window.Capacitor?.Plugins?.App?.addListener?.('backButton', () => {
  if (!dlg.hidden) { if (!dlg.dataset.locked) closeDlg(); return; }
  if (!sheet.hidden) return void closeSheet();
  const a = document.activeElement; if (a && a.matches?.('input,textarea')) return void a.blur();
  if (UI.view && UI.state !== 'hidden') return void bsClose();
  window.Capacitor.Plugins.App.minimizeApp?.();
}); } catch (e) {}
let tt; function toast(t) { const el = $('#toast'); el.textContent = t; el.hidden = false; clearTimeout(tt); tt = setTimeout(() => el.hidden = true, 3200); }
sheet.addEventListener('click', e => { if (e.target.closest('[data-close]') && !e.target.closest('#vform,#rform')) closeSheet(); });
dlg.addEventListener('click', e => { if (e.target.closest('[data-close]') && !dlg.dataset.locked) closeDlg(); });
document.addEventListener('keydown', e => { if (e.key !== 'Escape') return; if (!$('#viewer').hidden) $('#viewer').hidden = true; else if (!dlg.hidden) closeDlg(); else if (!sheet.hidden) closeSheet(); else if (!$('#layers').hidden) closeLayers(); else if (UI.view) { leaveView(); bsClose(); } });
/* visor de fotos: carrusel que se desliza a izquierda y derecha */
document.addEventListener('click', async e => {
  const ph = e.target.closest('[data-view]'); if (!ph || e.target.closest('.rm') || ph.closest('#viewer')) return;
  let group = ph.closest('.gal') ? [...ph.closest('.gal').querySelectorAll('[data-view]')] : [ph], i = group.indexOf(ph);
  if (ph.classList.contains('bs-hero') && ph.dataset.src) { const gg = $('.gph', bs); if (gg) { group = [...gg.querySelectorAll('[data-view]')]; i = Math.max(0, group.findIndex(x => x.dataset.src === ph.dataset.src)); } }
  const urls = await Promise.all(group.map(x => x.dataset.src || imgURL(x.dataset.view)));
  const tr = $('#vtrack'); tr.innerHTML = urls.map(u => `<div class="vslide">${u ? `<img src="${esc(u)}" alt="" referrerpolicy="no-referrer">` : ''}</div>`).join('');
  $('#viewer').hidden = false; tr.scrollLeft = i * tr.clientWidth; vCount();
});
function vCount() { const tr = $('#vtrack'), n = tr.children.length; $('#vcount').textContent = n > 1 ? `${Math.round(tr.scrollLeft / tr.clientWidth) + 1} / ${n}` : ''; }
$('#vtrack').addEventListener('scroll', vCount, { passive: true });
$('#viewer').addEventListener('click', e => { if (e.target.closest('img') && !e.target.closest('[data-vclose]')) return; $('#viewer').hidden = true; });

/* ============ ficha del sitio (en la hoja inferior) ============ */
const gal = (ids, kind, sm) => `<div class="gal${sm ? ' sm' : ''}">${ids.map(id => `<button class="ph" data-img="${id}" data-view="${id}" aria-label="Ver foto"><span class="rm" data-rm="${kind}" data-img-id="${id}" role="button" aria-label="Quitar">✕</span></button>`).join('')}<label class="addph">${ico.save.replace('viewBox', 'style="transform:rotate(180deg)" viewBox')}<br>Añadir<input type="file" accept="image/*" multiple data-up="${kind}"></label></div>`;
const starsHtml = (n, attr = 'data-rate') => `<div class="stars">${[1, 2, 3, 4, 5].map(i => `<button class="${i <= n ? 'on' : ''}" ${attr}="${i}" aria-label="${i} estrellas">${ico.star}</button>`).join('')}</div>`;
const gGal = uris => `<div class="gal gph">${uris.map(u => `<button class="ph" data-bg="${esc(u)}" data-view="g" data-src="${esc(u)}" aria-label="Ver foto"></button>`).join('')}</div>`;
/* cada foto de Google cuesta una petición: solo se descargan las que llegan a verse */
let bgIO = null;
function lazyBg(root) {
  const els = $$('[data-bg]', root); if (!els.length) return;
  const put = el => { el.style.backgroundImage = `url("${el.dataset.bg}")`; el.removeAttribute('data-bg'); };
  if (!('IntersectionObserver' in window)) return els.forEach(put);
  bgIO ||= new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { bgIO.unobserve(e.target); put(e.target); } }), { rootMargin: '60px' });
  els.forEach(el => bgIO.observe(el));
}
const nameDot = p => p.fav ? ico.heart.replace('<svg', '<svg class="nheart"') : `<span class="ndot" style="background:${colOf(p)}" title="${estLabel(p)}"></span>`;
function openDetail(id, back) {
  const p = byId(id); if (!p) return;
  const same = UI.view === 'place' && UI.pid === id;
  if (!same) { leaveView(); UI.back = back || null; M.clearTemp(); }
  UI.view = 'place'; UI.pid = id;
  if (selId !== id) { selId = id; M.setMarkers(M.last); }
  const open = isOpenNow(p.g?.periods);
  const ig = igHandle(p.ig);
  const spent = p.visits.reduce((s, v) => s + (+v.total || 0), 0);
  const gd = p.g?.placeId ? gGet(p.g.placeId) : null, gph = gd?.photoUris || [];
  const heroImg = p.photos[0] ? `data-img="${p.photos[0]}" data-view="${p.photos[0]}"` : gph[0] ? `style="background-image:url('${esc(gph[0])}')" data-view="g" data-src="${esc(gph[0])}"` : '';
  const c = { name: p.name, address: p.address, lat: p.lat, lng: p.lng, web: p.web, phone: p.phone, ig: p.ig, city: p.city, barrio: p.barrio, g: p.g, gd };
  bsShow(headRow(`${nameDot(p)}${esc(p.name)}`, `${esc([p.barrio, p.city].filter(Boolean).join(', '))}${p.address && (p.barrio || p.city) ? ' · ' : ''}${esc(p.address)}`, `<button class="icon-btn" data-act="share" aria-label="Compartir">${ico.share}</button><button class="icon-btn" data-act="edit" aria-label="Editar">${ico.edit}</button><button class="icon-btn on" data-act="unsave" aria-label="Guardado">${ico.bmOn}</button>`), `<div data-pid="${p.id}">${revBar(p.id)}
  <div class="pad dh" style="padding-top:2px;padding-bottom:12px">
    ${p.closed ? '<div class="closedbox">Según Google, este sitio ha <b>cerrado definitivamente</b>.</div>' : ''}
    <div class="tags"><span class="tag ${({ fav: 'f', ido: 'd', quiero: 'q' })[estOf(p)]}">${estLabel(p)}</span>${[...p.tipos, ...p.momentos, ...p.planes].map(t => `<span class="tag">${esc(t)}</span>`).join('')}${p.precio ? `<span class="tag">${'€'.repeat(p.precio)}</span>` : ''}${p.extras.map(t => `<span class="tag">${esc(t)}</span>`).join('')}${p.listas.map(t => `<span class="tag q">${esc(t)}</span>`).join('')}</div>
  </div>
  ${heroImg ? `<div class="hero bs-hero" ${heroImg}></div>` : ''}
  <div class="pad" style="display:grid;gap:14px">
    <div class="row"><div class="seg" style="flex:1"><button class="${p.estado === 'quiero' ? 'on q' : ''}" data-estado="quiero">Quiero ir</button><button class="${p.estado === 'ido' ? 'on d' : ''}" data-estado="ido">He ido</button></div>
      <button class="favbtn${p.fav ? ' on' : ''}" data-act="fav" aria-label="Favorito">${ico.heart}</button></div>
    <div class="row" style="justify-content:space-between"><span class="muted">Mi valoración</span>${starsHtml(p.rating)}</div>
    ${actionsHtml(c)}
    ${p.g ? `<div class="item"><div class="ginfo">${p.g.rating ? `<span class="gr">★ ${String(p.g.rating).replace('.', ',')}</span><span class="muted">${p.g.count} reseñas en Google</span>` : ''}${open === true ? '<span class="open">Abierto ahora</span>' : open === false ? '<span class="closed">Cerrado ahora</span>' : ''}</div>
      ${p.g.hours?.length ? `<details><summary>Horario</summary><ul>${p.g.hours.map(h => `<li>${esc(h)}</li>`).join('')}</ul></details>` : ''}</div>` : gReady() ? `<button class="btn ghost" data-act="glink">${ico.g} Vincular con Google Maps</button>` : ''}
    ${aOk() && p.lat != null ? '<div id="aDetail" class="apd" hidden></div>' : ''}
  </div>
  ${gph.length > (p.photos[0] ? 0 : 1) ? `<div class="sec"><div class="sec-h"><h3>Fotos de Google</h3></div>${gGal(gph)}</div>` : ''}
  <div class="sec"><div class="sec-h"><h3>Mis fotos</h3></div>${gal(p.photos, 'photos')}</div>
  <div class="sec"><div class="sec-h"><h3>Tickets</h3><button class="add-s" data-act="visit">+ Añadir</button></div>
    ${p.visits.length ? `<p class="muted" style="margin:-4px 0 10px">${p.visits.length} ${p.visits.length === 1 ? 'visita' : 'visitas'}${spent ? ' · ' + eur(spent) + ' en total' : ''}</p>` : '<p class="muted">Guarda cada visita con la foto del ticket para recordar los precios de ese día.</p>'}
    ${[...p.visits].sort((a, b) => b.date.localeCompare(a.date)).map(v => `<div class="item"><div class="item-h"><div><b>${esc(fmtDate(v.date))}</b>${v.people ? `<span class="muted"> · ${esc(v.people)} pers.</span>` : ''}${v.repeat === true ? '<span class="tag d" style="margin-left:6px">Repetiría</span>' : v.repeat === false ? '<span class="tag" style="margin-left:6px">No repetiría</span>' : ''}</div><div class="row" style="gap:2px">${v.total ? `<span class="price">${esc(eur(v.total))}</span>` : ''}<button class="mini" data-act="visit" data-vid="${v.id}">Editar</button></div></div>
      ${v.items ? `<p>${esc(v.items)}</p>` : ''}${v.people && v.total ? `<p class="muted">${esc(eur(v.total / v.people))} por persona</p>` : ''}${v.tickets.length ? `<div class="gal sm">${v.tickets.map(t => `<button class="ph" data-img="${t}" data-view="${t}" aria-label="Ver ticket"></button>`).join('')}</div>` : ''}</div>`).join('')}
  </div>
  <div class="sec"><div class="sec-h"><h3>Recomendado por</h3><button class="add-s" data-act="rec">+ Añadir</button></div>
    ${p.recs.length ? '' : '<p class="muted">Añade quién te lo recomendó (un influencer, una amiga…) y sus fotos o capturas. Así luego ves en tu perfil quién acierta más.</p>'}
    ${p.recs.map(r => `<div class="item"><div class="item-h"><div><b>${esc(r.name || '@' + igHandle(r.ig))}</b>${r.ig ? ` <a href="https://instagram.com/${esc(igHandle(r.ig))}" target="_blank" rel="noopener" class="muted" style="color:#d6249f">@${esc(igHandle(r.ig))}</a>` : ''}</div><button class="mini" data-act="rec" data-rid="${r.id}">Editar</button></div>${r.note ? `<p>${esc(r.note)}</p>` : ''}${r.shots.length ? `<div class="gal sm">${r.shots.map(t => `<button class="ph" data-img="${t}" data-view="${t}" aria-label="Ver captura"></button>`).join('')}</div>` : ''}</div>`).join('')}
  </div>
  <div class="sec"><div class="sec-h"><h3>Comentarios</h3></div>
    ${p.comments.map(c => `<div class="item"><div class="item-h"><span class="muted">${esc(fmtDate(c.date))}</span><button class="mini" data-delc="${c.id}">Borrar</button></div><p>${esc(c.text)}</p></div>`).join('')}
    <div class="cbox"><textarea class="inp" id="newc" rows="2" placeholder="Qué pedir, con quién ir, notas…"></textarea><button class="btn dark" data-act="comment">Guardar</button></div>
  </div>
  <div class="delwrap"><button class="btn danger" data-act="del">Borrar este sitio</button></div></div>`, same ? UI.state : 'half', same);
  if (!same) M.fly(p);
  checkBooking(p.web); fillIg(p); autoLink(p);
  if (aOk() && p.lat != null) aMount(p.aid, p.name, p.lat, p.lng, id => { const q = byId(p.id); if (q && !q.aid) { q.aid = id; save(); } });
  if (p.g?.placeId && gReady() && !gd) gDetails(p.g.placeId).then(d => { if (p.g && !p.g.updated) { applyG(p, d, false); save(); renderAll(); }
    if (d.closed !== !!p.closed) { p.closed = d.closed; save(); renderAll(); }
    if (p.g && d.reservable !== p.g.reservable) { p.g.reservable = d.reservable; save(); }
    if (!p.web && d.web) { p.web = d.web; if (!p.ig && /instagram\.com\//.test(d.web)) p.ig = igHandle(d.web); save(); fillIg(p); } if (p.gTagged !== 2 && d.tags) { for (const k of ['tipos', 'extras', 'momentos', 'planes']) p[k] = [...new Set([...(p[k] || []), ...(d.tags[k] || [])])]; p.gTagged = 2; save(); renderAll(); }
    if (!p.gLoc && d.tags) { if (!p.locales?.length) p.locales = d.tags.locales || []; p.gLoc = 1; save(); renderAll(); } if (UI.view === 'place' && UI.pid === id) openDetail(id); }).catch(() => {});
}
const curP = () => UI.view === 'place' ? byId(UI.pid) : null;
/* sitios que no tienen su ficha de Google (por ejemplo, algunos importados): se busca sola al abrirlos */
function autoLink(p) {
  if (p.g?.placeId || !gReady() || p.lat == null || p.gTry > Date.now() - 7 * 864e5) return;
  p.gTry = Date.now(); save(); const id = p.id;
  gExact(p.name, { lat: p.lat, lng: p.lng }).then(async r => {
    const q = byId(id); if (!r || !q || q.g?.placeId) return;
    const d = await gDetails(r.gid); applyG(q, d, true); q.closed = d.closed;
    if (d.tags) { for (const k of ['tipos', 'extras', 'momentos', 'planes']) q[k] = [...new Set([...(q[k] || []), ...(d.tags[k] || [])])]; if (!q.locales?.length) q.locales = d.tags.locales || []; q.gTagged = 2; q.gLoc = 1; }
    save(); renderAll(); if (UI.view === 'place' && UI.pid === id) openDetail(id);
  }).catch(() => {});
}
/* cada día se comprueban unos pocos sitios guardados: si Google dice que han cerrado para siempre, te avisa */
async function closedSweep() {
  if (!gReady() || document.hidden) return;
  const now = Date.now(), MONTH = 30 * 864e5;
  const todo = S.places.filter(p => p.g?.placeId && !p.closed && !(p.gChk > now - MONTH)).sort((a, b) => (a.gChk || 0) - (b.gChk || 0)).slice(0, 8);
  if (!todo.length) return; const shut = [];
  try { const { Place } = await google.maps.importLibrary('places');
    for (const p of todo) { try { const g = new Place({ id: p.g.placeId }); await g.fetchFields({ fields: ['businessStatus'] }); p.gChk = Date.now(); if (g.businessStatus === 'CLOSED_PERMANENTLY') { p.closed = true; shut.push(p); } } catch (e) { if (/NOT_FOUND|not found/i.test(e.message || '')) { p.gChk = Date.now(); } } await sleep(400); } }
  catch (e) { return; }
  save(); if (!shut.length) return; renderAll();
  if (!dlg.hidden) { toast(`${shut.length === 1 ? '1 sitio guardado ha' : shut.length + ' sitios guardados han'} cerrado definitivamente`); return; }
  openDlg(`<div class="pad"><h3 style="font-size:20px;margin-bottom:8px">${shut.length === 1 ? 'Un sitio guardado ha cerrado' : shut.length + ' sitios guardados han cerrado'}</h3>
    <p class="muted">Según Google Maps, ya no existen:</p><div class="menu closedlist">${shut.map(p => `<button data-cl="${p.id}"><span>${esc(p.name)}</span>${CHEV}</button>`).join('')}</div>
    <p class="muted" style="margin-top:8px">Los verás marcados como «Cerrado». Puedes borrarlos desde su ficha.</p><div class="actions"><button class="btn pri" data-close>Vale</button></div></div>`);
  $$('[data-cl]').forEach(b => b.onclick = () => { closeDlg(); setTab('explore'); openDetail(b.dataset.cl); });
}
/* revisar uno a uno los sitios recién importados */
function startReview(ids) { ids = ids.filter(byId); if (!ids.length) return; UI.rev = { ids, i: 0 }; setTab('explore'); openDetail(ids[0]); }
function revBar(id) {
  const R = UI.rev; if (!R) return ''; const i = R.ids.indexOf(id); if (i < 0) { UI.rev = null; return ''; } R.i = i;
  return `<div class="revbar"><button class="mini" data-rev="-1"${i ? '' : ' disabled'}>‹ Anterior</button><span>Revisando <b>${i + 1}</b> de ${R.ids.length}</span>${i < R.ids.length - 1 ? '<button class="mini pri" data-rev="1">Siguiente ›</button>' : '<button class="mini pri" data-rev="0">Terminar</button>'}</div>`;
}
/* quitar un sitio: la ficha se cierra al momento y el guardado y el repintado van justo después */
function dropPlace(p, msg) {
  const id = p.id; S.places = S.places.filter(x => x.id !== id); UI.back = null; selId = null; bsClose(); toast(msg);
  setTimeout(() => { renderAll(); save(); allImgs(p).forEach(id => delImg(id).catch(() => {})); }, 60);
}
bs.addEventListener('click', async e => {
  const p = curP(); const t = e.target.closest('button,[data-rm]'); if (!t || !p) return;
  if (t.dataset.rev !== undefined) { const R = UI.rev, d = +t.dataset.rev; if (!R) return;
    if (!d) { UI.rev = null; bsClose(); toast('Revisión terminada'); return; }
    const n = R.ids.filter(byId); R.ids = n; const k = Math.max(0, Math.min(n.length - 1, n.indexOf(p.id) + d)); if (n[k]) openDetail(n[k]); return; }
  if (t.dataset.rm) { e.stopPropagation(); if (!await ask('¿Quitar esta foto?', 'Quitar')) return; const q = byId(p.id); if (!q) return; const k = t.dataset.imgId; q.photos = q.photos.filter(x => x !== k); delImg(k); save(); openDetail(q.id); return; }
  if (t.dataset.estado) { p.estado = t.dataset.estado; p.fav = false; save(); renderAll(); openDetail(p.id); return; }
  if (t.dataset.rate) { const n = +t.dataset.rate; p.rating = p.rating === n ? 0 : n; save(); openDetail(p.id); return; }
  if (t.dataset.delc) { p.comments = p.comments.filter(c => c.id !== t.dataset.delc); save(); openDetail(p.id); return; }
  const a = t.dataset.act;
  if (a === 'fav') { p.fav = !p.fav; p.estado = p.fav ? '' : 'ido'; save(); renderAll(); openDetail(p.id); }
  else if (a === 'share') shareCtx();
  else if (a === 'unsave') { if (await ask(`¿Quitar «${p.name}» de tus guardados?`, 'Quitar')) dropPlace(p, 'Quitado de guardados'); }
  else if (a === 'edit') openForm(p.id);
  else if (a === 'comment') { const v = $('#newc').value.trim(); if (!v) return; p.comments.push({ id: uid(), text: v, date: today() }); save(); openDetail(p.id); }
  else if (a === 'visit') openVisit(p, t.dataset.vid);
  else if (a === 'rec') openRec(p, t.dataset.rid);
  else if (a === 'del') { if (await ask(`¿Borrar «${p.name}»?`)) dropPlace(p, 'Sitio borrado'); }
  else if (a === 'grefresh' || a === 'glink') { if (p.g?.placeId) gForget(p.g.placeId);
    try { let gid = p.g?.placeId; if (!gid) { const r = await gSearch(`${p.name} ${p.address}`); if (!r[0]) return toast('No lo encuentro en Google'); gid = r[0].gid; }
      const d = await gDetails(gid); applyG(p, d, a === 'glink'); save(); renderAll(); openDetail(p.id); toast('Datos de Google actualizados'); } catch (err) { toast('Error con Google: ' + (err.message || err)); }
  }
});
bs.addEventListener('change', async e => {
  const inp = e.target.closest('[data-up]'); if (!inp) return; const p = curP(); if (!p || !inp.files.length) return;
  toast('Guardando fotos…'); const ids = await storeFiles([...inp.files]); p.photos.push(...ids); save(); openDetail(p.id);
});
function applyG(p, d, fillEmpty = true) {
  p.g = d.g; if (!p.lat || fillEmpty) { p.lat = d.lat; p.lng = d.lng; }
  for (const k of ['address', 'web', 'phone', 'barrio', 'city']) if (d[k] && (!p[k] || k === 'phone' || k === 'web')) p[k] = d[k];
  if (!p.precio && d.precio) p.precio = d.precio;
  if (!p.ig && /instagram\.com\//.test(d.web)) p.ig = igHandle(d.web);
}

/* ============ visitas / tickets ============ */
function openVisit(p, vid) {
  const v = vid ? p.visits.find(x => x.id === vid) : { id: uid(), date: today(), total: '', people: 2, items: '', repeat: null, tickets: [] };
  const draft = { ...v, tickets: [...v.tickets] };
  const draw = () => {
    openDlg(`<form class="pad form" id="vform"><h2>${vid ? 'Editar ticket' : 'Nuevo ticket'}</h2>
      <div class="two"><div class="fl"><label for="vd">Fecha</label><input class="inp" type="date" id="vd" value="${esc(draft.date)}" required></div>
      <div class="fl"><label for="vt">Total pagado (€)</label><input class="inp" type="number" step="0.01" min="0" inputmode="decimal" id="vt" value="${esc(draft.total)}"></div></div>
      <div class="fl"><label for="vp">Personas</label><input class="inp" type="number" min="1" id="vp" value="${esc(draft.people)}"></div>
      <div class="fl"><span class="lbl">Fotos del ticket</span>${gal(draft.tickets, 'tickets', true)}</div>
      <div class="actions">${vid ? '<button type="button" class="btn danger" data-vdel>Borrar</button>' : ''}<button type="button" class="btn ghost" data-close>Cancelar</button><button class="btn pri">Guardar</button></div></form>`);
    const f = $('#vform'); const sync = () => { draft.date = $('#vd').value; draft.total = $('#vt').value; draft.people = $('#vp').value; };
    f.onclick = async e => { const t = e.target.closest('[data-rep],[data-rm],[data-vdel],[data-close]'); if (!t) return;
      if (t.dataset.close !== undefined) return closeDlg();
      sync(); if (t.dataset.rep) { const val = t.dataset.rep === '1'; draft.repeat = draft.repeat === val ? null : val; draw(); }
      else if (t.dataset.rm) { e.stopPropagation(); draft.tickets = draft.tickets.filter(x => x !== t.dataset.imgId); draw(); }
      else if (t.dataset.vdel !== undefined) { closeDlg(); if (await ask('¿Borrar este ticket?')) { v.tickets.forEach(delImg); const q = byId(p.id); if (q) { q.visits = q.visits.filter(x => x.id !== v.id); save(); openDetail(q.id); } } else openVisit(p, vid); } };
    f.onchange = async e => { const inp = e.target.closest('[data-up]'); if (!inp) return; sync(); toast('Guardando ticket…'); draft.tickets.push(...await storeFiles([...inp.files], 2200)); draw(); };
    f.onsubmit = e => { e.preventDefault(); sync(); v.tickets.filter(x => !draft.tickets.includes(x)).forEach(delImg);
      Object.assign(v, draft, { total: draft.total === '' ? '' : +draft.total, people: +draft.people || '' });
      if (!vid) p.visits.push(v); if (p.estado !== 'ido' && !p.fav) p.estado = 'ido'; save(); closeDlg(); renderAll(); openDetail(p.id); };
  };
  draw();
}
/* ============ recomendado por ============ */
function openRec(p, rid) {
  const r = rid ? p.recs.find(x => x.id === rid) : { id: uid(), name: '', ig: '', note: '', shots: [] };
  const draft = { ...r, shots: [...r.shots] };
  const people = []; for (const x of S.places) for (const y of x.recs) { if (!y.name) continue; const o = people.find(q => norm(q.name) === norm(y.name)); if (!o) people.push({ name: y.name, ig: y.ig || '', n: 1 }); else { o.n++; if (!o.ig && y.ig) o.ig = y.ig; } }
  people.sort((a, b) => b.n - a.n || a.name.localeCompare(b.name));
  const draw = () => {
    openDlg(`<form class="pad form" id="rform"><h2>Recomendado por</h2>
      <div class="fl"><label for="rn">Nombre</label><input class="inp" id="rn" value="${esc(draft.name)}" placeholder="Busca o escribe un nombre nuevo" autocomplete="off"><div class="sug" id="rnsug" hidden></div></div>
      <div class="fl"><label for="ri">Su Instagram</label><input class="inp" id="ri" value="${esc(draft.ig)}" placeholder="@usuario o enlace al perfil" autocapitalize="off"></div>
      <div class="fl"><label for="rno">Qué dijo</label><textarea class="inp" id="rno" placeholder="Lo que recomienda pedir…">${esc(draft.note)}</textarea></div>
      <div class="fl"><span class="lbl">Fotos y capturas</span>${gal(draft.shots, 'shots', true)}</div>
      <div class="actions">${rid ? '<button type="button" class="btn danger" data-rdel>Borrar</button>' : ''}<button type="button" class="btn ghost" data-close>Cancelar</button><button class="btn pri">Guardar</button></div></form>`);
    const f = $('#rform'); const sync = () => { draft.name = $('#rn').value.trim(); draft.ig = igHandle($('#ri').value); draft.note = $('#rno').value; };
    const sugDraw = () => { const q = norm($('#rn').value.trim()), list = people.filter(o => !q || norm(o.name).includes(q)), exact = people.some(o => norm(o.name) === q);
      $('#rnsug').innerHTML = list.map(o => `<button type="button" data-pick="${esc(o.name)}"><b>${esc(o.name)}</b>${o.ig ? `<span>@${esc(igHandle(o.ig))}</span>` : ''}<i>${o.n} ${o.n === 1 ? 'sitio' : 'sitios'}</i></button>`).join('')
        + (q && !exact ? `<button type="button" class="new" data-pick-new>+ Crear «${esc($('#rn').value.trim())}»</button>` : '')
        + (!list.length && !q ? '<p class="muted">Aún no tienes a nadie. Escribe su nombre para crearlo.</p>' : '');
      $('#rnsug').hidden = false; };
    $('#rn').onfocus = sugDraw; $('#rn').oninput = sugDraw;
    $('#rnsug').onclick = e => { const b = e.target.closest('button'); if (!b) return; e.preventDefault();
      if (b.dataset.pick) { $('#rn').value = b.dataset.pick; const o = people.find(q => q.name === b.dataset.pick); if (o?.ig && !$('#ri').value) $('#ri').value = '@' + igHandle(o.ig); }
      $('#rnsug').hidden = true; };
    $('#rn').onblur = () => setTimeout(() => { if ($('#rnsug')) $('#rnsug').hidden = true; }, 200);
    f.onclick = async e => { const t = e.target.closest('[data-rm],[data-rdel],[data-close]'); if (!t) return;
      if (t.dataset.close !== undefined) return closeDlg(); sync();
      if (t.dataset.rm) { e.stopPropagation(); draft.shots = draft.shots.filter(x => x !== t.dataset.imgId); draw(); }
      else if (t.dataset.rdel !== undefined) { closeDlg(); if (await ask('¿Borrar esta recomendación?')) { r.shots.forEach(delImg); const q = byId(p.id); if (q) { q.recs = q.recs.filter(x => x.id !== r.id); save(); renderAll(); openDetail(q.id); } } else openRec(p, rid); } };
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
const TAG_BASE = { locales: [], planes: PLANES, momentos: MOMENTOS, tipos: TIPOS, extras: EXTRAS, listas: [] };
function tagPick(key, values, custom) {
  const own = v => custom && !TAG_BASE[key].includes(v);
  return `<div class="chips">${values.map(v => `<button type="button" class="chip${D[key].includes(v) ? ' on' : ''}${own(v) ? ' own' : ''}" data-tg="${key}" data-v="${esc(v)}">${esc(v)}${own(v) ? `<span class="tgdel" data-tgdel="${key}" data-v="${esc(v)}" role="button" aria-label="Borrar ${esc(v)}">✕</span>` : ''}</button>`).join('')}</div>${custom ? `<div class="addchip"><input class="inp" data-newtag="${key}" placeholder="${custom}"><button type="button" class="btn" data-addtag="${key}" style="min-height:40px">Añadir</button></div>` : ''}`;
}
function drawForm() {
  const g = gReady();
  const locOk = D.lat != null, keep = !!$('#pform'), fixed = !!D.g?.placeId;
  openSheet(`<form class="pad form" id="pform">
    <div class="row" style="justify-content:space-between;flex-wrap:nowrap"><div style="min-width:0"><h2>${D._new ? 'Nuevo sitio' : 'Editar sitio'}</h2>${fixed ? `<p class="muted fsub">${esc(D.name)}${D.address ? ' · ' + esc(D.address) : ''}</p>` : ''}</div><button type="button" class="icon-btn" data-close aria-label="Cerrar">${ico.x}</button></div>
    ${D._new && !fixed ? `<div class="fl"><label for="fs">Busca el local ${g ? 'en Google Maps' : 'por nombre o dirección'}</label>
      <div class="row" style="flex-wrap:nowrap"><input class="inp" id="fs" placeholder="Ej. Casa Dani Madrid" enterkeyhint="search"><button type="button" class="btn dark" data-act="search" aria-label="Buscar">${ico.search}</button></div>
      <div class="results" id="fres">${D._results ? (D._results.length ? D._results.map((r, i) => `<button type="button" class="res" data-ri="${i}"><b>${esc(r.name)}</b><span>${esc(r.address)}</span></button>`).join('') : '<p class="muted">Sin resultados. Prueba con nombre + ciudad, o márcalo en el mapa.</p>') : ''}</div></div>` : ''}
    ${fixed ? '' : `<div class="locbox${locOk ? ' ok' : ''}">${ico.g}<span style="flex:1">${locOk ? 'Ubicación guardada' + (D.g?.placeId ? ' y vinculada a Google Maps' : '') : 'Sin ubicación todavía'}</span><button type="button" class="btn" style="min-height:38px;padding:0 12px;background:var(--bg)" data-act="pick">${locOk ? 'Mover' : 'Marcar en el mapa'}</button></div>
    <div class="fl"><label for="fn">Nombre</label><input class="inp" id="fn" value="${esc(D.name)}" required></div>
    <div class="fl"><label for="fa">Dirección</label><input class="inp" id="fa" value="${esc(D.address)}"></div>
    <div class="two"><div class="fl"><label for="fb">Barrio</label><input class="inp" id="fb" list="barrios" value="${esc(D.barrio)}"><datalist id="barrios">${uniq(S.places.map(p => p.barrio)).map(b => `<option value="${esc(b)}">`).join('')}</datalist></div>
    <div class="fl"><label for="fc">Ciudad</label><input class="inp" id="fc" value="${esc(D.city)}"></div></div>`}
    <div class="fl"><span class="lbl">Estado</span><div class="row"><div class="seg" style="flex:1"><button type="button" class="${D.estado === 'quiero' ? 'on q' : ''}" data-st="quiero">Quiero ir</button><button type="button" class="${D.estado === 'ido' ? 'on d' : ''}" data-st="ido">He ido</button></div><button type="button" class="favbtn${D.fav ? ' on' : ''}" data-act="fav" aria-label="Favorito">${ico.heart}</button></div></div>
    <div class="two"><div class="fl"><span class="lbl">Mi valoración</span>${starsHtml(D.rating, 'data-frate')}</div>
    <div class="fl"><span class="lbl">Precio</span><div class="seg">${[1, 2, 3, 4].map(n => `<button type="button" class="${D.precio === n ? 'on' : ''}" data-pr="${n}">${'€'.repeat(n)}</button>`).join('')}</div></div></div>
    <div class="fl"><span class="lbl">Tipo de local</span>${tagPick('locales', LOCALES)}</div>
    <div class="fl"><span class="lbl">Tipo de plan</span>${tagPick('planes', uniq([...PLANES, ...D.planes]), 'Otro plan…')}</div>
    <div class="fl"><span class="lbl">Momento</span>${tagPick('momentos', MOMENTOS)}</div>
    <div class="fl"><span class="lbl">Tipo de comida</span>${tagPick('tipos', uniq([...allTipos(), ...D.tipos]), 'Otro tipo…')}</div>
    <div class="fl"><span class="lbl">Extras</span>${tagPick('extras', uniq([...EXTRAS, ...S.places.flatMap(p => p.extras), ...D.extras]), 'Otro extra…')}</div>
    <div class="fl"><span class="lbl">Listas</span>${tagPick('listas', uniq([...S.lists, ...D.listas]), 'Nueva lista…')}</div>
    <div class="fl"><label for="fi">Instagram del local</label><input class="inp" id="fi" value="${esc(D.ig ? '@' + igHandle(D.ig) : '')}" placeholder="@local o enlace" autocapitalize="off">
      <p class="muted" style="margin:6px 0 0">Si no se ha encontrado el perfil automáticamente, puedes <a href="${esc(D.name ? igSearch(D) : 'https://www.instagram.com/')}" target="_blank" rel="noopener" style="color:var(--tom)">buscarlo en Instagram</a> y pegarlo aquí.</p></div>
    ${fixed ? '' : `<div class="two"><div class="fl"><label for="fw">Web</label><input class="inp" id="fw" value="${esc(D.web)}" inputmode="url"></div><div class="fl"><label for="fp">Teléfono</label><input class="inp" id="fp" value="${esc(D.phone)}" inputmode="tel"></div></div>`}
    <div class="actions"><button type="button" class="btn ghost" data-close>Cancelar</button><button class="btn pri">Guardar</button></div>
  </form>`, keep);
  const f = $('#pform');
  if (!keep) { syncForm(); D._o = formSnap(); }
  markDirty();
  $('#fs')?.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); doSearch(); } });
  $('#fg')?.addEventListener('change', () => { const r = parseGmapsUrl($('#fg').value); syncForm(); if (r.lat != null) { D.lat = r.lat; D.lng = r.lng; if (!D.name && r.name) D.name = r.name; fillReverse(); drawForm(); toast('Ubicación sacada del enlace'); } else if ($('#fg').value) toast('Ese enlace no trae coordenadas; marca el sitio en el mapa'); });
  f.onsubmit = e => { e.preventDefault(); submitForm(); };
}
/* botones Cancelar/Guardar flotantes en cuanto se cambia algo */
function formSnap() { return JSON.stringify(D, (k, v) => k[0] === '_' ? undefined : v); }
function markDirty() { const a = $('#pform .actions'); if (a) a.classList.toggle('float', formSnap() !== D._o); }
$('#sheetBody').addEventListener('input', e => { if ($('#pform') && !e.target.dataset.newtag && e.target.id !== 'fs') { syncForm(); markDirty(); } });
function syncForm() {
  if (!$('#pform')) return;
  const set = (id, k, f = x => x.trim()) => { const el = $('#' + id); if (el) D[k] = f(el.value); };
  set('fn', 'name'); set('fa', 'address'); set('fb', 'barrio'); set('fc', 'city'); set('fi', 'ig', igHandle); set('fw', 'web'); set('fp', 'phone');
  if (D.web && !/^https?:/.test(D.web)) D.web = 'https://' + D.web;
}
async function doSearch() {
  syncForm(); const q = $('#fs').value.trim(); if (!q) return;
  $('#fres').innerHTML = '<p class="muted">Buscando…</p>';
  try { D._results = await viaG(() => gSearch(q), () => dataSearch(q)); } catch (e) { D._results = []; toast('No se pudo buscar ahora. ¿Hay conexión?'); }
  const keep = q; drawForm(); $('#fs').value = keep;
}
async function fillReverse() { if (D.address && D.barrio) return; const r = await osmReverse(D.lat, D.lng); syncForm(); for (const k of ['address', 'barrio', 'city']) if (!D[k] && r[k]) D[k] = r[k]; if ($('#pform')) { $('#fa').value = D.address; $('#fb').value = D.barrio; $('#fc').value = D.city; } }
$('#sheetBody').addEventListener('click', async e => {
  if (!$('#pform')) return; const t = e.target.closest('[data-tgdel],button,[data-rm]'); if (!t) return;
  if (t.dataset.tgdel) { e.stopPropagation(); syncForm(); const k = t.dataset.tgdel, v = t.dataset.v, n = S.places.filter(x => (x[k] || []).includes(v)).length;
    const ok = await ask(`¿Borrar «${v}»?${n ? ` Se quitará de ${n} ${n === 1 ? 'sitio' : 'sitios'}.` : ''}`); if (!ok) return;
    for (const x of S.places) if (x[k]?.includes(v)) x[k] = x[k].filter(y => y !== v);
    D[k] = D[k].filter(y => y !== v); if (k === 'listas') S.lists = S.lists.filter(y => y !== v);
    save(); renderAll(); drawForm(); return; }
  if (t.dataset.rm) { e.stopPropagation(); syncForm(); const k = t.dataset.imgId; D.photos = D.photos.filter(x => x !== k); delImg(k); drawForm(); return; }
  if (t.dataset.ri) { syncForm(); const r = D._results[+t.dataset.ri]; D._results = null;
    if (r.gid) { try { const d = await gDetails(r.gid); Object.assign(D, { name: d.name }); applyG(D, d, true); if (d.type && !D.tipos.length) {} } catch (err) { toast('Error con Google: ' + err.message); } }
    else { Object.assign(D, { name: D.name || r.name, address: r.address, lat: r.lat, lng: r.lng, barrio: r.barrio || D.barrio, city: r.city || D.city }); if (r.name) D.name = r.name; }
    M.fly(D, 16); drawForm(); return; }
  syncForm();
  if (t.dataset.st) { D.estado = t.dataset.st; D.fav = false; drawForm(); }
  else if (t.dataset.frate) { const n = +t.dataset.frate; D.rating = D.rating === n ? 0 : n; drawForm(); }
  else if (t.dataset.pr) { const n = +t.dataset.pr; D.precio = D.precio === n ? 0 : n; drawForm(); }
  else if (t.dataset.tg) { const k = t.dataset.tg, v = t.dataset.v; D[k] = D[k].includes(v) ? D[k].filter(x => x !== v) : k === 'locales' ? [v] : [...D[k], v]; drawForm(); }
  else if (t.dataset.addtag) { const k = t.dataset.addtag; const v = $(`[data-newtag="${k}"]`).value.trim(); if (v) { if (!D[k].includes(v)) D[k].push(v); if (k === 'listas' && !S.lists.includes(v)) { S.lists.push(v); save(); } drawForm(); } }
  else if (t.dataset.act === 'fav') { D.fav = !D.fav; D.estado = D.fav ? '' : 'ido'; drawForm(); }
  else if (t.dataset.act === 'search') doSearch();
  else if (t.dataset.act === 'pick') startPick();
});
$('#sheetBody').addEventListener('change', async e => {
  if (!$('#pform')) return; const inp = e.target.closest('[data-up]'); if (!inp) return; syncForm(); toast('Guardando fotos…'); D.photos.push(...await storeFiles([...inp.files])); drawForm();
});
$('#sheetBody').addEventListener('keydown', e => { const k = e.target.dataset?.newtag; if (k && e.key === 'Enter') { e.preventDefault(); $(`[data-addtag="${k}"]`).click(); } });
function startPick() {
  syncForm(); sheet.hidden = true; $('#pickHint').hidden = false; document.body.classList.add('picking'); if (UI.state !== 'hidden') bsSet('peek');
  M.pickCb = async (lat, lng, placeId) => {
    endPick(); D.lat = lat; D.lng = lng;
    if (placeId && gReady()) { try { const d = await gDetails(placeId); if (!D.name) D.name = d.name; applyG(D, d, true); } catch (e) {} }
    sheet.hidden = false; drawForm(); fillReverse(); toast('Ubicación marcada');
  };
}
function endPick() { M.pickCb = null; $('#pickHint').hidden = true; document.body.classList.remove('picking'); }
$('#pickCancel').onclick = () => { endPick(); sheet.hidden = false; };
function submitForm() {
  syncForm(); if (!D.name) return toast('Ponle un nombre');
  const { _new, _gphoto, _results, ...data } = D;
  if (_new) S.places.push(fixPlace(data)); else Object.assign(byId(D.id), data);
  for (const l of data.listas) if (!S.lists.includes(l)) S.lists.push(l);
  save(); D = null; closeSheet(); renderAll(); openDetail(data.id); if (data.lat == null) toast('Guardado sin ubicación: edítalo para marcarlo en el mapa');
}

/* ============ menú, ajustes, copia ============ */
function openMenu() {
  openDlg(`<div class="pad"><h3 style="font-size:22px;margin-bottom:10px">Mapetito</h3><div class="menu">
    <button data-m="acct">${ico.cloud} ${Cloud.on ? 'Tu cuenta' : 'Iniciar sesión'}</button>
    <button data-m="recs">${ico.people} Ranking de recomendadores</button>
    <button data-m="lists">${ico.list} Mis listas</button>
    <button data-m="google">${ico.key} Conectar Google Maps ${S.settings.gkey ? '<span class="tag d">activo</span>' : ''}</button>
    <button data-m="install">${ico.phoneapp} Instalar como app</button>
    <button data-m="export">${ico.save} Hacer copia de seguridad</button>
    <button data-m="import">${ico.save.replace('viewBox', 'style="transform:rotate(180deg)" viewBox')} Restaurar copia</button></div>
    <p class="muted" style="margin-top:12px">${Cloud.on ? 'Tus datos y fotos se guardan en la nube y en este dispositivo.' : 'Tus datos y fotos se guardan solo en este dispositivo. Inicia sesión para tenerlos en todos tus dispositivos.'}</p></div>`);
  $('#dlgBody').onclick = e => { const m = e.target.closest('[data-m]')?.dataset.m; if (!m) return; $('#dlgBody').onclick = null;
    ({ acct: openAccount, recs: openRanking, lists: openLists, google: openGoogle, install: openInstall, export: doExport, import: () => { closeDlg(); $('#importFile').click(); } })[m](); };
}
function openRanking() {
  const map = new Map();
  for (const p of S.places) for (const r of p.recs) { const k = norm(r.name || r.ig); if (!map.has(k)) map.set(k, { name: r.name, ig: r.ig, places: [] }); const o = map.get(k); if (!o.ig && r.ig) o.ig = r.ig; o.places.push(p); }
  const rows = [...map.values()].map(o => { const rated = o.places.filter(p => triedP(p) && p.rating); return { ...o, avg: rated.length ? rated.reduce((s, p) => s + p.rating, 0) / rated.length : null, tried: rated.length }; })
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
    else if (t.dataset.show) { const l = S.lists[+t.dataset.show]; F.lista = new Set([l]); $('#dlgBody').onclick = null; closeDlg(); setTab('saved'); showSaved('peek'); renderAll(); setTimeout(() => M.fit(filtered()), 320); }
    else if (t.dataset.ldel) { const l = S.lists[+t.dataset.ldel]; S.lists = S.lists.filter(x => x !== l); S.places.forEach(p => p.listas = p.listas.filter(x => x !== l)); F.lista.delete(l); save(); renderAll(); draw(); } };
}
function openGoogle() {
  openDlg(`<form class="pad form" id="gform"><div class="row" style="justify-content:space-between"><h2>Conectar Google Maps</h2><button type="button" class="icon-btn" data-close aria-label="Cerrar">${ico.x}</button></div>
    <p class="muted" style="margin:0">Con tu clave de Google, al añadir un sitio se traen su valoración, horario, web, teléfono, fotos y el enlace a su ficha. El mapa de fondo es Apple Maps (o OpenStreetMap si Apple no carga), así que Google no cobra por ver el mapa.</p>
    <div class="fl"><label for="gk">Clave de API de Google Maps</label><input class="inp" id="gk" value="${esc(S.settings.gkey)}" placeholder="AIza…" autocapitalize="off" autocomplete="off" spellcheck="false"></div>
    <div class="note">Pasos: en <a href="https://console.cloud.google.com/google/maps-apis/start" target="_blank" rel="noopener">Google Cloud</a> crea un proyecto, activa <b>Maps JavaScript API</b> y <b>Places API (New)</b>, crea una clave y restríngela a esta web (referentes HTTP) y a esas dos APIs. Google da un uso gratuito mensual que de sobra cubre un uso personal.</div>
    <div class="actions">${S.settings.gkey ? '<button type="button" class="btn danger" id="gdel">Quitar clave</button>' : ''}<button class="btn pri">Guardar y recargar</button></div></form>`);
  $('#gdel')?.addEventListener('click', () => { S.settings.gkey = ''; save(); location.reload(); });
  $('#gform').onsubmit = e => { e.preventDefault(); S.settings.gkey = $('#gk').value.trim(); save(); location.reload(); };
}
/* ============ cuenta ============ */
/* ============ perfil ============ */
const CAM = '<svg viewBox="0 0 24 24"><path d="M9 3 7.2 5H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-3.2L15 3zm3 5a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"/></svg>';
const CHEV = '<svg viewBox="0 0 24 24" class="chev"><path d="m9.4 6 6 6-6 6L8 16.6l4.6-4.6L8 7.4z"/></svg>';
/* ============ importar sitios guardados de Google Maps (Google Takeout) ============ */
/* dentro de la M-30 ≈ la «almendra central» (7 distritos) más Argüelles y Ciudad Universitaria */
const M30_RINGS = (() => { const out = [], D = ['Centro', 'Arganzuela', 'Retiro', 'Salamanca', 'Chamartín', 'Tetuán', 'Chamberí'];
  for (const d of MADRID) { if (D.includes(d.n)) out.push(...d.p); else for (const b of d.b) if (b.n === 'Argüelles' || b.n === 'Ciudad Universitaria') out.push(...b.p); } return out; })();
const inM30 = (lat, lng) => lat != null && M30_RINGS.some(r => inRing(lat, lng, r));
/* lector de .zip mínimo (el navegador descomprime con DecompressionStream) */
async function unzip(file) {
  const buf = new Uint8Array(await file.arrayBuffer()), dv = new DataView(buf.buffer), out = [];
  let e = buf.length - 22; while (e >= 0 && dv.getUint32(e, true) !== 0x06054b50) e--;
  if (e < 0) throw new Error('No es un .zip válido');
  let n = dv.getUint16(e + 10, true), p = dv.getUint32(e + 16, true);
  const dec = new TextDecoder();
  for (let i = 0; i < n; i++) {
    if (dv.getUint32(p, true) !== 0x02014b50) break;
    const method = dv.getUint16(p + 10, true), csize = dv.getUint32(p + 20, true), nl = dv.getUint16(p + 28, true), xl = dv.getUint16(p + 30, true), cl = dv.getUint16(p + 32, true), lo = dv.getUint32(p + 42, true);
    const name = dec.decode(buf.subarray(p + 46, p + 46 + nl)); p += 46 + nl + xl + cl;
    if (!/\.(json|csv)$/i.test(name)) continue;
    const start = lo + 30 + dv.getUint16(lo + 26, true) + dv.getUint16(lo + 28, true), data = buf.subarray(start, start + csize);
    let bytes = data;
    if (method === 8) bytes = new Uint8Array(await new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer());
    else if (method !== 0) continue;
    out.push({ name, text: dec.decode(bytes) });
  }
  return out;
}
function parseCSV(t) {
  const rows = []; let row = [], f = '', q = false;
  for (let i = 0; i < t.length; i++) { const c = t[i];
    if (q) { if (c === '"') { if (t[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
    else if (c === '"') q = true; else if (c === ',') { row.push(f); f = ''; } else if (c === '\n' || c === '\r') { if (c === '\r' && t[i + 1] === '\n') i++; row.push(f); rows.push(row); row = []; f = ''; } else f += c; }
  if (f || row.length) { row.push(f); rows.push(row); }
  return rows.filter(r => r.some(Boolean));
}
/* el enlace de Google lleva el «ftid» 0x…:0x…; la primera parte es la celda S2 del sitio, o sea, dónde está (en cualquier país) */
function s2LatLng(hex) {
  let id = BigInt(hex);
  const face = Number(id >> 61n);
  if (face > 5) return null;
  // lookup tables
  const LOOKUP_BITS = 4, SWAP = 1, INVERT = 2;
  const posToIJ = [[0, 1, 3, 2], [0, 2, 3, 1], [3, 2, 0, 1], [3, 1, 0, 2]];
  const posToOr = [SWAP, 0, 0, INVERT | SWAP];
  const lookupIJ = new Array(1 << (2 * LOOKUP_BITS + 2));
  const init = (level, i, j, origOr, pos, or) => {
    if (level === LOOKUP_BITS) { lookupIJ[(pos << 2) + origOr] = (((i << LOOKUP_BITS) + j) << 2) + or; return; }
    level++; i <<= 1; j <<= 1; pos <<= 2;
    const r = posToIJ[or];
    for (let k = 0; k < 4; k++) init(level, i + (r[k] >> 1), j + (r[k] & 1), origOr, pos + k, or ^ posToOr[k]);
  };
  init(0, 0, 0, 0, 0, 0); init(0, 0, 0, SWAP, 0, SWAP); init(0, 0, 0, INVERT, 0, INVERT); init(0, 0, 0, SWAP | INVERT, 0, SWAP | INVERT);
  let i = 0, j = 0, bits = face & SWAP;
  for (let k = 7; k >= 0; k--) {
    const nbits = k === 7 ? 30 - 7 * LOOKUP_BITS : LOOKUP_BITS;
    bits += Number((id >> BigInt(k * 2 * LOOKUP_BITS + 1)) & BigInt((1 << (2 * nbits)) - 1)) << 2;
    bits = lookupIJ[bits];
    i += (bits >> (LOOKUP_BITS + 2)) << (k * LOOKUP_BITS);
    j += ((bits >> 2) & ((1 << LOOKUP_BITS) - 1)) << (k * LOOKUP_BITS);
    bits &= SWAP | INVERT;
  }
  const MAX = 1 << 30;
  const st = v => v / MAX;
  const uv = s => s >= 0.5 ? (1 / 3) * (4 * s * s - 1) : (1 / 3) * (1 - 4 * (1 - s) * (1 - s));
  const u = uv(st(i)), v = uv(st(j));
  const xyz = [[1, u, v], [-u, 1, v], [-u, -v, 1], [-1, -v, -u], [v, -1, -u], [v, u, -1]][face];
  const [x, y, z] = xyz;
  return { lat: Math.atan2(z, Math.hypot(x, y)) * 180 / Math.PI, lng: Math.atan2(y, x) * 180 / Math.PI };
}
const coordsFromFtid = u => { const m = String(u || '').match(/(?:1s|ftid=)(0x[0-9a-f]{6,16}):0x[0-9a-f]+/i); if (!m) return null; try { const c = s2LatLng(m[1]); return c && Math.abs(c.lat) <= 90 ? c : null; } catch (e) { return null; } };
const coordsFromUrl = u => { const m = String(u || '').match(/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/) || String(u || '').match(/@(-?\d+\.\d+),(-?\d+\.\d+)/) || String(u || '').match(/[?&]q=(-?\d+\.\d+),(-?\d+\.\d+)/); return m ? { lat: +m[1], lng: +m[2] } : coordsFromFtid(u); };
/* saca los sitios de los archivos de Takeout: «Sitios guardados.json» (destacados) y las listas .csv de «Guardado» */
function takeoutItems(files) {
  const items = [];
  for (const { name, text } of files) {
    const base = name.split('/').pop().replace(/\.(json|csv)$/i, '');
    if (/\.json$/i.test(name)) { let js; try { js = JSON.parse(text); } catch (e) { continue; }
      if (js?.type !== 'FeatureCollection') continue;
      for (const ft of js.features || []) { const pr = ft.properties || {}, loc = pr.location || pr.Location || {}, c = ft.geometry?.coordinates || [];
        const nm = loc.name || loc['Business Name'] || pr.Title || pr.name; if (!nm) continue;
        let lat = +c[1], lng = +c[0]; if (!lat && !lng) { const u = coordsFromUrl(pr.google_maps_url); lat = u?.lat ?? null; lng = u?.lng ?? null; }
        items.push({ name: nm, address: loc.address || loc.Address || '', lat: lat || null, lng: lng || null, url: pr.google_maps_url || '', note: pr.Comment || '', list: 'Destacados', star: true }); } }
    else { const rows = parseCSV(text); if (rows.length < 2) continue; const h = rows[0].map(x => norm(x));
      const ti = h.findIndex(x => /^(title|titulo|nombre)$/.test(x)), ui = h.findIndex(x => /^url$/.test(x)), ni = h.findIndex(x => /^(note|nota)$/.test(x)), ci = h.findIndex(x => /^(comment|comentario)$/.test(x));
      if (ti < 0 || ui < 0) continue;
      for (const r of rows.slice(1)) { const nm = (r[ti] || '').trim(); if (!nm) continue; const u = coordsFromUrl(r[ui]);
        items.push({ name: nm, address: '', lat: u?.lat ?? null, lng: u?.lng ?? null, url: r[ui] || '', note: [r[ni], r[ci]].filter(Boolean).join(' · '), list: base }); } }
  }
  const seen = new Set(); return items.filter(it => { const k = norm(it.name) + '|' + (it.url.match(/0x[0-9a-f]+:0x[0-9a-f]+|cid=\d+/i)?.[0] || ''); if (seen.has(k)) return false; seen.add(k); return true; });
}
const sleep = ms => new Promise(r => setTimeout(r, ms));
/* busca dónde está un sitio que viene sin coordenadas */
/* la ficha de Google Maps del enlace guardado dice dónde está de verdad el sitio */
async function pageCoords(url) {
  if (!url || !native()) return null;
  try { const H = window.Capacitor.Plugins.CapacitorHttp;
    const r = await H.get({ url, headers: { 'User-Agent': 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1', 'Accept-Language': 'es-ES,es;q=0.9', Cookie: 'CONSENT=YES+cb; SOCS=CAI' }, responseType: 'text' });
    const h = typeof r.data === 'string' ? r.data : '';
    const m = h.match(/center=(-?\d{1,3}\.\d+)%2C(-?\d{1,3}\.\d+)/) || h.match(/@(-?\d{1,3}\.\d{3,}),(-?\d{1,3}\.\d{3,}),\d/) || String(r.url || '').match(/@(-?\d{1,3}\.\d{3,}),(-?\d{1,3}\.\d{3,})/);
    if (m) return { lat: +m[1], lng: +m[2] };
  } catch (e) {}
  return null;
}
/* busca en Google el sitio exacto: cerca de sus coordenadas, o con el mismo nombre y sin dudas */
/* con el tipo de local ya incluido (mismo precio de búsqueda), así no hace falta pedir la ficha entera al importar */
const GFIELDS_FIND = [...GFIELDS_BASIC, 'businessStatus', 'types', 'primaryType', 'primaryTypeDisplayName'];
const gFound = p => ({ gid: p.id, name: p.displayName, address: p.formattedAddress, lat: p.location.lat(), lng: p.location.lng(), closed: p.businessStatus === 'CLOSED_PERMANENTLY', tags: { tipos: gTipos(p), locales: gLocales(p) } });
async function gExact(name, at) {
  const { Place } = await google.maps.importLibrary('places');
  const { places } = await Place.searchByText({ textQuery: name, fields: GFIELDS_FIND, maxResultCount: 5, language: 'es', locationBias: at ? { center: at, radius: 500 } : undefined });
  const rs = places.map(gFound);
  if (at) return rs.find(r => near(r, at, 300)) || null;
  const same = rs.filter(r => norm(r.name) === norm(name));
  return same.length === 1 ? same[0] : null;
}
/* enlace corto de Google Maps con el número del sitio (cid), que lleva a la ficha con sus coordenadas */
function cidUrl(u) { const m = String(u || '').match(/0x[0-9a-f]+:0x([0-9a-f]+)/i); try { return m ? 'https://maps.google.com/?cid=' + BigInt('0x' + m[1]).toString() : ''; } catch (e) { return ''; } }
/* mismo sitio aunque el nombre cambie un poco («Federal Café» / «Federal Café Madrid») */
/* mismo sitio aunque el nombre cambie un poco: «LA PAPA Madrid» / «La Papa | Brunch & Coffee» */
const CITYW = /\b(madrid|espana|spain|centro|restaurante|restaurant|cafe|cafeteria|bar)\b/g;
const nameKey = s => norm(s).replace(CITYW, ' ').replace(/[^a-z0-9]/g, '');
const sameName = (a, b) => { const x = nameKey(a), y = nameKey(b), x0 = norm(a).replace(/[^a-z0-9]/g, ''), y0 = norm(b).replace(/[^a-z0-9]/g, '');
  if (x0 && x0 === y0) return true; if (!x || !y) return false;
  return x === y || (Math.min(x.length, y.length) >= 4 && (x.includes(y) || y.includes(x) || x0.includes(y) || y0.includes(x))); };
const MAD_C = { lat: 40.4168, lng: -3.7038 };
async function gByName(name) {
  const { Place } = await google.maps.importLibrary('places');
  const { places } = await Place.searchByText({ textQuery: name, fields: GFIELDS_FIND, maxResultCount: 8, language: 'es' });
  const r = places.map(gFound).find(r => sameName(r.name, name));
  return r || null;
}
/* cada paso por separado: si uno falla (sin conexión, límite de Google) se prueba el siguiente, y se reintenta una vez */
const tryStep = async f => { for (let k = 0; k < 2; k++) { try { return await f(); } catch (e) { await sleep(900); } } return null; };
const asLoc = r => r && { lat: r.lat, lng: r.lng, gid: r.gid, address: r.address, closed: r.closed, tags: r.tags };
async function locate(it) {
  const pc = await tryStep(() => pageCoords(it.url)) || await tryStep(() => pageCoords(cidUrl(it.url)));
  if (pc) { if (gReady()) { const r = await tryStep(() => gExact(it.name, pc)); if (r) return asLoc(r); } return pc; }
  if (gReady()) return asLoc(await tryStep(() => gExact(it.name)) || await tryStep(() => gByName(it.name)));
  await sleep(1100); const r = await tryStep(() => osmSearch(it.name)); return r?.[0] ? { lat: r[0].lat, lng: r[0].lng, address: r[0].address, barrio: r[0].barrio, city: r[0].city } : null;
}
const IMP = { files: [], items: [], running: false, stop: false, done: false };
function openImport() {
  IMP.done = false;
  $('#dlgBody').onclick = null;
  openDlg(`<div class="pad form imp"><div class="row" style="justify-content:space-between"><h2>Importar de Google Maps</h2><button type="button" class="icon-btn" data-close aria-label="Cerrar">${ico.x}</button></div>
    <div id="impIntro"><ol class="imp-steps"><li>Entra en <a href="https://takeout.google.com/" target="_blank" rel="noopener">Google Takeout</a>, pulsa «Anular selección» y marca solo <b>Guardado</b> y <b>Maps (tus sitios)</b>.</li>
      <li>Crea la exportación y descarga el archivo .zip que te llega por correo.</li><li>Elige aquí ese .zip (o sus archivos .csv y .json).</li></ol>
    <label class="btn pri imp-pick">Elegir archivo<input type="file" id="impf" accept=".zip,.json,.csv,application/zip,application/json,text/csv" multiple hidden></label></div>
    <div id="impBox"></div></div>`);
  $('#impf').onchange = async e => {
    const fs = [...e.target.files]; if (!fs.length) return; $('#impBox').innerHTML = '<p class="muted">Leyendo…</p>';
    try { const all = []; for (const f of fs) { if (/\.zip$/i.test(f.name) || f.type.includes('zip')) all.push(...await unzip(f)); else all.push({ name: f.name, text: await f.text() }); }
      IMP.items = takeoutItems(all); IMP.sel = null; IMP.done = false; } catch (err) { $('#impBox').innerHTML = `<p class="muted">No he podido leer el archivo: ${esc(err.message || err)}</p>`; return; }
    if (IMP.items.length) $('#impIntro').hidden = true;
    renderImport();
  };
}
function renderImport() {
  const it = IMP.items, have = it.filter(x => S.places.some(p => norm(p.name) === norm(x.name) && (x.lat == null || p.lat == null || near(p, x, 150)))).length;
  if (!it.length) { $('#impBox').innerHTML = '<p class="muted">No encuentro sitios guardados en ese archivo. Asegúrate de exportar «Guardado» y «Maps (tus sitios)».</p>'; return; }
  const cnt = {}; for (const x of it) cnt[x.list] = (cnt[x.list] || 0) + 1;
  const lists = Object.keys(cnt); if (!IMP.sel) IMP.sel = new Set(lists);
  $('#impBox').innerHTML = `<div class="imp-sum"><b>${it.length}</b> sitios en ${lists.length} ${lists.length === 1 ? 'lista' : 'listas'}.${have ? ` ${have} ya los tienes y no se repiten.` : ''}</div>
    <div id="impSel"><div class="fl"><div class="imp-lh"><span class="lbl">Qué listas importar</span><button type="button" class="imp-all" id="impAll">${IMP.sel.size ? 'Quitar todas' : 'Marcar todas'}</button></div><div class="imp-lists">${lists.map(l => `<button type="button" class="check${IMP.sel.has(l) ? ' on' : ''}" data-il="${esc(l)}"><i></i><span>${esc(l)}</span><em>${cnt[l]}</em></button>`).join('')}</div></div>
    <div class="fl"><span class="lbl">Cuántos importar</span><div class="seg" id="impN"><button class="on" data-n="20">20</button><button data-n="50">50</button><button data-n="100">100</button><button data-n="0">Todos</button></div></div></div>
    <div id="impProg"></div>
    <button class="btn pri" id="impGo"${IMP.sel.size ? '' : ' disabled'}>Importar</button>`;
  $$('[data-il]').forEach(b => b.onclick = () => { const l = b.dataset.il; if (IMP.sel.has(l)) IMP.sel.delete(l); else IMP.sel.add(l); b.classList.toggle('on', IMP.sel.has(l)); $('#impGo').disabled = !IMP.sel.size; $('#impAll').textContent = IMP.sel.size ? 'Quitar todas' : 'Marcar todas'; });
  $('#impAll').onclick = () => { IMP.sel = IMP.sel.size ? new Set() : new Set(lists); $$('[data-il]').forEach(b => b.classList.toggle('on', IMP.sel.has(b.dataset.il))); $('#impGo').disabled = !IMP.sel.size; $('#impAll').textContent = IMP.sel.size ? 'Quitar todas' : 'Marcar todas'; };
  $('#impN').onclick = e => { const b = e.target.closest('[data-n]'); if (!b) return; $$('#impN button').forEach(x => x.classList.toggle('on', x === b)); };
  $('#impGo').onclick = () => runImport(+$('#impN .on').dataset.n || Infinity);
}
async function runImport(max) {
  if (IMP.running) { IMP.stop = true; return; }
  if (IMP.done) { closeDlg(); $('[data-tab=explore]')?.click(); return; }
  IMP.running = true; IMP.stop = false; const todo = IMP.items.filter(x => IMP.sel.has(x.list)); const go = $('#impGo'); go.textContent = 'Parar';
  $('#impSel').hidden = true; $('.imp-sum')?.setAttribute('hidden', '');
  const prog = $('#impProg'), BATCH = 5, miss = [], newIds = []; IMP.newIds = newIds; let added = 0, skipped = 0, notFound = 0, closed = 0, batch = 0, seen = 0, fin = false; const shut = [];
  const goal = isFinite(max) ? Math.min(max, todo.length) : todo.length;
  const row = (n, l) => `<div><b>${n}</b><span>${l}</span></div>`;
  const paint = () => { if (!prog.isConnected) return; const pc = fin ? 100 : Math.min(99, Math.round(Math.max(seen / (todo.length || 1), added / (goal || 1)) * 100));
    prog.innerHTML = `<h3 class="imp-h">${fin ? (IMP.stop ? 'Importación parada' : 'Completado') : 'Importando…'}</h3>
      <div class="imp-bar${fin ? ' done' : ''}"><i style="width:${pc}%"></i></div>
      <div class="imp-stats">${row(added, 'importados')}${row(seen, `revisados de ${todo.length}`)}${row(skipped, 'ya los tenías')}${row(notFound, 'sin encontrar')}${closed ? row(closed, 'ya no existen') : ''}</div>
      ${fin && shut.length ? `<details class="imp-miss"><summary>Ver los que ya no existen</summary><ul>${shut.map(m => `<li>${esc(m)}</li>`).join('')}</ul><p class="muted">Google dice que han cerrado definitivamente, así que no los importo.</p></details>` : ''}
      ${fin && miss.length ? `<details class="imp-miss"><summary>Ver los que no he encontrado</summary><ul>${miss.map(m => `<li>${esc(m)}</li>`).join('')}</ul><p class="muted">Puedes añadirlos a mano buscándolos en Mapetito.</p></details>` : ''}`; };
  paint();
  for (const it of todo) {
    if (IMP.stop || added >= max) break; seen++;
    if (S.places.some(p => (it.url && p.gmaps === it.url) || (norm(p.name) === norm(it.name) && (it.lat == null || p.lat == null || near(p, it, 150))))) { skipped++; paint(); continue; }
    let loc = it.lat != null ? { lat: it.lat, lng: it.lng } : await locate(it);
    if (!loc) { notFound++; miss.push(it.name); paint(); continue; }
    if (gReady() && !loc.gid) { const r = await tryStep(() => gExact(it.name, { lat: loc.lat, lng: loc.lng })); if (r) Object.assign(loc, { gid: r.gid, address: loc.address || r.address, closed: r.closed, tags: r.tags }); }
    if (loc.closed) { closed++; shut.push(it.name); paint(); continue; }
    if (findSaved({ name: it.name, lat: loc.lat, lng: loc.lng, gid: loc.gid })) { skipped++; paint(); continue; }
    const ln = norm(it.list), p = fixPlace({ name: it.name, address: loc.address || it.address, lat: loc.lat, lng: loc.lng, barrio: loc.barrio || '', city: loc.city || 'Madrid', gmaps: it.url, estado: it.star ? '' : 'quiero', fav: !!it.star || /favorit/.test(ln) });
    if (it.note) p.comments.push({ id: uid(), text: it.note, date: today() });
    if (!/quiero ir|want to go|favorit|destacad|starred/.test(ln) && it.list) { if (!S.lists.includes(it.list)) S.lists.push(it.list); p.listas = [it.list]; }
    /* el resto de datos de Google (horario, valoración, terraza…) se piden una sola vez, al abrir la ficha */
    if (loc.gid) { p.g = { placeId: loc.gid, rating: null, count: 0, uri: '', hours: [], periods: [], reservable: false, updated: 0 };
      if (loc.tags) { p.tipos = [...new Set([...p.tipos, ...loc.tags.tipos])]; if (!p.locales?.length) p.locales = loc.tags.locales; p.gLoc = 1; } }
    S.places.push(p); newIds.push(p.id); added++; batch++; paint();
    if (batch >= BATCH) { batch = 0; save(); renderAll(); await sleep(300); }
  }
  save(); renderAll(); IMP.running = false; fin = true; IMP.done = true; paint();
  if (go.isConnected) { go.textContent = 'Volver al mapa';
    if (newIds.length) { go.classList.replace('pri', 'ghost'); go.insertAdjacentHTML('beforebegin', `<button class="btn pri" id="impRev">Revisar las ${newIds.length === 1 ? 'ficha' : newIds.length + ' fichas'}</button><p class="muted imp-revp">Ve uno a uno los sitios nuevos para ponerles estrellas, fotos o tickets, o marcar los que ya conoces.</p>`);
      $('#impRev').onclick = () => { closeDlg(); startReview(newIds); }; } }
}

/* ============ amigos ============ */
/* lo que ven tus amigos: solo un resumen de tus sitios (sin notas, tickets, fotos ni visitas) */
const pubPlace = p => ({ n: p.name, a: p.address || '', b: p.barrio || '', c: p.city || '', lat: p.lat, lng: p.lng, g: p.g?.placeId || '', e: p.estado || '', f: !!p.fav, r: triedP(p) ? (p.rating || 0) : 0, t: (p.tipos || []).slice(0, 3), l: (p.locales || [])[0] || '', pr: p.precio || 0 });
const Friends = {
  rows: [], names: {}, me: null, code: '', missing: false,
  get uid() { return Cloud.sess?.uid; },
  async ensure() {
    if (this.code) return; const nombre = (S.profile.name || '').slice(0, 40);
    try { await Cloud.api('/rest/v1/perfiles', { method: 'POST', headers: { 'Content-Type': 'application/json', Prefer: 'resolution=merge-duplicates,return=minimal' }, body: JSON.stringify({ user_id: this.uid, nombre }) });
      const r = await Cloud.api(`/rest/v1/perfiles?select=codigo&user_id=eq.${this.uid}`); this.code = (await r.json())[0]?.codigo || ''; this.missing = false; }
    catch (e) { if (e.status === 404 || /relation|does not exist|schema cache/i.test(e.message)) this.missing = true; throw e; }
  },
  async publish() {
    if (!Cloud.on || this.missing) return;
    const datos = { v: 1, name: S.profile.name || '', places: S.places.filter(p => p.lat != null).map(pubPlace) };
    const js = JSON.stringify(datos), k = 'mapetito.pub.' + this.uid; if (localStorage.getItem(k) === js) return;
    await this.ensure();
    await Cloud.api('/rest/v1/perfil_publico', { method: 'POST', headers: { 'Content-Type': 'application/json', Prefer: 'resolution=merge-duplicates,return=minimal' }, body: JSON.stringify({ user_id: this.uid, datos, updated_at: new Date().toISOString() }) });
    try { localStorage.setItem(k, js); } catch (e) {}
  },
  async load() {
    await this.ensure();
    this.rows = await (await Cloud.api('/rest/v1/amistades?select=de,para,estado,creada&order=creada.desc')).json();
    const ids = [...new Set(this.rows.map(r => r.de === this.uid ? r.para : r.de))];
    if (ids.length) for (const x of await (await Cloud.api(`/rest/v1/perfiles?select=user_id,nombre&user_id=in.(${ids.join(',')})`)).json()) this.names[x.user_id] = x.nombre;
  },
  other(r) { return r.de === this.uid ? r.para : r.de; },
  name(id) { return this.names[id] || 'Sin nombre'; },
  friends() { return this.rows.filter(r => r.estado === 'aceptada'); },
  incoming() { return this.rows.filter(r => r.estado === 'pendiente' && r.para === this.uid); },
  outgoing() { return this.rows.filter(r => r.estado === 'pendiente' && r.de === this.uid); },
  async add(code) {
    const r = await Cloud.api('/rest/v1/rpc/buscar_codigo', Cloud.json({ c: code })); const who = (await r.json())[0];
    if (!who) throw new Error('No hay nadie con ese código');
    const row = this.rows.find(x => this.other(x) === who.user_id);
    if (row?.estado === 'aceptada') throw new Error(`${who.nombre || 'Esa persona'} ya es tu amiga`);
    if (row && row.para === this.uid) { await this.accept(who.user_id); return `Ahora ${who.nombre || 'esa persona'} y tú sois amigos`; }
    if (row) throw new Error('Ya le enviaste una solicitud');
    await Cloud.api('/rest/v1/amistades', { method: 'POST', headers: { 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: JSON.stringify({ de: this.uid, para: who.user_id }) });
    return `Solicitud enviada a ${who.nombre || 'esa persona'}`;
  },
  accept(id) { return Cloud.api(`/rest/v1/amistades?de=eq.${id}&para=eq.${this.uid}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: JSON.stringify({ estado: 'aceptada' }) }); },
  remove(id) { return Cloud.api(`/rest/v1/amistades?or=(and(de.eq.${this.uid},para.eq.${id}),and(de.eq.${id},para.eq.${this.uid}))`, { method: 'DELETE' }); },
  async profile(id) { const r = await Cloud.api(`/rest/v1/perfil_publico?select=datos,updated_at&user_id=eq.${id}`); return (await r.json())[0]?.datos || null; },
};
async function shareCode(code) {
  const text = `Añádeme como amiga/o en Mapetito con mi código: ${code}`;
  try { const SP = window.Capacitor?.Plugins?.Share; if (SP && native()) return await SP.share({ title: 'Mapetito', text, dialogTitle: 'Compartir' });
    if (navigator.share) return await navigator.share({ title: 'Mapetito', text }); await navigator.clipboard.writeText(code); toast('Código copiado'); }
  catch (e) { if (e?.name !== 'AbortError' && !/cancel/i.test(e?.message || '')) { try { await navigator.clipboard.writeText(code); toast('Código copiado'); } catch (_) {} } }
}
async function openFriends() {
  if (!Cloud.on) return toast('Inicia sesión para añadir amigos');
  openDlg(`<div class="pad form frd"><div class="row" style="justify-content:space-between"><h2>Amigos</h2><button type="button" class="icon-btn" data-close aria-label="Cerrar">${ico.x}</button></div><div id="frBox"><p class="muted">Cargando…</p></div></div>`);
  try { await Friends.load(); } catch (e) {
    if (!$('#frBox')) return;
    $('#frBox').innerHTML = Friends.missing ? '<p class="muted">Los amigos aún no están activados en la nube de Mapetito.</p>' : `<p class="muted">No se pudo cargar: ${esc(e.message)}</p>`; return; }
  paintFriends();
}
function paintFriends(msg = '') {
  const box = $('#frBox'); if (!box) return; const F2 = Friends, row = (id, btns, sub = '') => `<div class="frrow"><span class="frav">${esc((F2.name(id) || '?').charAt(0).toUpperCase())}</span><div class="frn"><b>${esc(F2.name(id))}</b>${sub ? `<small>${sub}</small>` : ''}</div>${btns}</div>`;
  const inc = F2.incoming(), out = F2.outgoing(), fr = F2.friends();
  box.innerHTML = `<div class="frcode"><span>Tu código</span><b>${esc(F2.code)}</b><button type="button" class="btn ghost" id="frShare">${ico.share}Compartir</button></div>
    <p class="muted">Pásale tu código a quien quieras. Cuando os aceptéis, cada uno podrá ver los sitios del otro (sin notas, tickets ni fotos).</p>
    <div class="fl"><span class="lbl">Añadir por código</span><div class="row" style="gap:8px"><input class="inp" id="frCode" placeholder="Ej.: 4F7K2Q" maxlength="6" autocomplete="off" autocapitalize="characters" style="text-transform:uppercase;flex:1"><button type="button" class="btn pri" id="frAdd">Añadir</button></div>${msg ? `<p class="frmsg">${esc(msg)}</p>` : ''}</div>
    ${inc.length ? `<h3 class="frh">Te quieren añadir</h3>${inc.map(r => row(r.de, `<button class="mini pri" data-fa="${r.de}">Aceptar</button><button class="mini" data-fx="${r.de}">No</button>`)).join('')}` : ''}
    <h3 class="frh">Tus amigos${fr.length ? ` · ${fr.length}` : ''}</h3>${fr.length ? fr.map(r => `<button type="button" class="frbtn" data-fv="${F2.other(r)}">${row(F2.other(r), CHEV)}</button>`).join('') : '<p class="muted">Todavía no tienes amigos en Mapetito.</p>'}
    ${out.length ? `<h3 class="frh">Esperando respuesta</h3>${out.map(r => row(r.para, `<button class="mini" data-fx="${r.para}">Cancelar</button>`, 'Solicitud enviada')).join('')}` : ''}`;
  $('#frShare').onclick = () => shareCode(F2.code);
  const add = async () => { const c = $('#frCode').value.trim(); if (c.length < 4) return; $('#frAdd').disabled = true;
    try { const m = await F2.add(c); await F2.load(); paintFriends(m); } catch (e) { paintFriends(e.message); } };
  $('#frAdd').onclick = add; $('#frCode').onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); add(); } };
  box.onclick = async e => { const b = e.target.closest('[data-fa],[data-fx],[data-fv]'); if (!b) return;
    if (b.dataset.fv) return openFriend(b.dataset.fv);
    const id = b.dataset.fa || b.dataset.fx;
    try { if (b.dataset.fa) await F2.accept(id); else await F2.remove(id); await F2.load(); paintFriends(b.dataset.fa ? `Ahora ${F2.name(id)} y tú sois amigos` : ''); } catch (err) { toast('No se pudo: ' + err.message); } };
}
async function openFriend(id) {
  const box = $('#frBox'); if (!box) return; box.innerHTML = '<p class="muted">Cargando…</p>';
  let d; try { d = await Friends.profile(id); } catch (e) { d = null; }
  const nm = Friends.name(id), ps = d?.places || [];
  const FV = { k: 'fav' }; const pick = () => ps.filter(x => FV.k === 'fav' ? x.f : FV.k === 'ido' ? x.e === 'ido' : FV.k === 'quiero' ? x.e === 'quiero' : true);
  const paint = () => { const list = pick();
    box.innerHTML = `<button type="button" class="mini frback" data-fb>‹ Amigos</button>
      <div class="frhead"><span class="frav big">${esc(nm.charAt(0).toUpperCase())}</span><div><h3>${esc(nm)}</h3><small class="muted">${ps.length} ${ps.length === 1 ? 'sitio' : 'sitios'}</small></div></div>
      <div class="pstats"><div><b>${ps.length}</b><span>Sitios</span></div><div><b>${ps.filter(x => x.e === 'ido').length}</b><span>Ha ido</span></div><div><b>${ps.filter(x => x.f).length}</b><span>Favoritos</span></div></div>
      <div class="seg frseg">${[['fav', 'Favoritos'], ['ido', 'Ha ido'], ['quiero', 'Quiere ir'], ['all', 'Todos']].map(([k, l]) => `<button type="button" class="${FV.k === k ? 'on' : ''}" data-fk="${k}">${l}</button>`).join('')}</div>
      <div class="frlist">${list.length ? list.slice(0, 300).map((x, i) => `<button type="button" class="frplace" data-fi="${ps.indexOf(x)}"><b>${esc(x.n)}${S.places.some(p => (x.g && p.g?.placeId === x.g) || (norm(p.name) === norm(x.n) && p.lat != null && near(p, x, 150))) ? ' <span class="tag d">Lo tienes</span>' : ''}</b><small>${esc([x.l, ...(x.t || []).slice(0, 2), x.b || x.c].filter(Boolean).join(' · '))}${x.r ? ` · ${'★'.repeat(x.r)}` : ''}</small></button>`).join('') : `<p class="muted">${d ? 'Nada en esta lista.' : `${esc(nm)} todavía no ha compartido sus sitios. Aparecerán cuando abra Mapetito con la versión nueva.`}</p>`}</div>
      <button type="button" class="linkdel" data-frm>Quitar de amigos</button>`; };
  paint();
  box.onclick = async e => { const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.fb !== undefined) return paintFriends();
    if (b.dataset.fk) { FV.k = b.dataset.fk; return paint(); }
    if (b.dataset.frm !== undefined) { try { await Friends.remove(id); await Friends.load(); } catch (err) { return toast('No se pudo: ' + err.message); } return paintFriends(`${nm} ya no está en tus amigos`); }
    if (b.dataset.fi) { const x = ps[+b.dataset.fi]; if (!x) return; closeDlg(); setTab('explore');
      if (x.g && gReady()) previewG(x.g, null); else showExt({ source: 'osm', name: x.n, lat: x.lat, lng: x.lng, address: x.a, barrio: x.b, city: x.c, type: x.l, tipos: x.t || [] }, null); }
  };
}

function openProfile() {
  const P = S.profile, n = S.places.length, ido = S.places.filter(p => p.estado === 'ido').length, fav = S.places.filter(p => p.fav).length;
  const ini = (P.name || Cloud.sess.email || '?').trim().charAt(0).toUpperCase();
  openDlg(`<div class="pad prof"><button type="button" class="icon-btn lx" data-close aria-label="Cerrar">${ico.x}</button>
    <button type="button" class="pav" id="pav" aria-label="Cambiar foto de perfil">${P.avatar ? `<span class="pimg" data-img="${esc(P.avatar)}"></span>` : `<span class="pini">${esc(ini)}</span>`}<i>${CAM}</i></button>
    <input class="pname" id="pname" value="${esc(P.name)}" placeholder="Tu nombre" maxlength="40" autocomplete="name" enterkeyhint="done" aria-label="Tu nombre">
    <div class="pmail">${esc(Cloud.sess.email || '')}</div>
    <div class="pstats"><div><b>${n}</b><span>${n === 1 ? 'Sitio' : 'Sitios'}</span></div><div><b>${ido}</b><span>He ido</span></div><div><b>${fav}</b><span>${fav === 1 ? 'Favorito' : 'Favoritos'}</span></div></div>
    <div class="menu pmenu">
      <button data-pm="lists">${ico.list}<span>Mis listas</span>${CHEV}</button>
      <button data-pm="recs">${ico.people}<span>Quién acierta más</span>${CHEV}</button>
      <button data-pm="friends">${ico.people}<span>Amigos</span><em class="pbadge" id="frBadge" hidden></em>${CHEV}</button>
      <button data-pm="import">${ico.g}<span>Importar sitios guardados en Google Maps</span>${CHEV}</button>
    </div>
    <button class="btn ghost pout" id="aout">Cerrar sesión</button>
    <button type="button" class="linkdel" id="adel">Borrar cuenta</button>
    ${LEGAL}
    <input type="file" id="pfile" accept="image/*" hidden></div>`);
  const nm = $('#pname');
  const saveName = () => { const v = nm.value.trim(); if (v !== S.profile.name) { S.profile.name = v; save(); } };
  nm.onchange = saveName; nm.onblur = saveName; nm.onkeydown = e => { if (e.key === 'Enter') nm.blur(); };
  $('#pav').onclick = () => $('#pfile').click();
  $('#pfile').onchange = async e => { const f = e.target.files[0]; if (!f) return;
    const [id] = await storeFiles([f], 480); if (!id) return;
    const old = S.profile.avatar; S.profile.avatar = id; save(); if (old) delImg(old);
    Cloud.paint(); openProfile(); };
  $('#dlgBody').onclick = e => { const m = e.target.closest('[data-pm]')?.dataset.pm; if (!m) return; $('#dlgBody').onclick = null;
    ({ lists: openLists, recs: openRanking, import: openImport, friends: openFriends })[m](); };
  Friends.load().then(() => { const b = $('#frBadge'), n = Friends.incoming().length; if (b && n) { b.hidden = false; b.textContent = n; } }).catch(() => {});
  $('#aout').onclick = async () => { closeDlg(); if (await ask('¿Cerrar sesión?', 'Cerrar sesión')) { Cloud.logout(); toast('Sesión cerrada'); } };
  $('#adel').onclick = async () => { closeDlg();
    if (!await ask('¿Borrar tu cuenta? Se eliminarán de la nube tus sitios, notas y fotos. Lo guardado en este móvil se queda.', 'Borrar cuenta')) return;
    toast('Borrando tu cuenta…');
    try { await Cloud.deleteAccount(); S.profile = { name: '', avatar: '', mod: 0 }; save(); Cloud.paint(); toast('Cuenta borrada'); } catch (e) { toast('No se pudo borrar: ' + e.message); } };
}
const GOOGLE_ICO = '<svg viewBox="0 0 24 24" width="20" height="20"><path fill="#4285F4" d="M22.6 12.3c0-.8-.1-1.5-.2-2.3H12v4.3h5.9a5 5 0 0 1-2.2 3.3v2.8h3.6c2.1-1.9 3.3-4.8 3.3-8.1z"/><path fill="#34A853" d="M12 23c3 0 5.5-1 7.3-2.7l-3.6-2.8c-1 .7-2.2 1.1-3.7 1.1-2.9 0-5.3-1.9-6.2-4.5H2.1v2.9A11 11 0 0 0 12 23z"/><path fill="#FBBC05" d="M5.8 14.1a6.6 6.6 0 0 1 0-4.2V7H2.1a11 11 0 0 0 0 10z"/><path fill="#EA4335" d="M12 5.4c1.6 0 3.1.6 4.2 1.6l3.2-3.2A11 11 0 0 0 2.1 7l3.7 2.9C6.7 7.3 9.1 5.4 12 5.4z"/></svg>';
const APPLE_ICO = '<svg viewBox="0 0 24 24" width="20" height="20"><path fill="currentColor" d="M16.4 12.6c0-2.6 2.1-3.8 2.2-3.9a4.8 4.8 0 0 0-3.8-2c-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9a5 5 0 0 0-4.2 2.6c-1.8 3.1-.5 7.7 1.3 10.2.8 1.2 1.8 2.6 3.1 2.5 1.3 0 1.7-.8 3.3-.8 1.5 0 1.9.8 3.3.8 1.4 0 2.2-1.2 3-2.5a10 10 0 0 0 1.4-2.8 4.3 4.3 0 0 1-2.3-4.1zM13.9 5c.7-.8 1.2-2 1-3.1-1 0-2.2.7-2.9 1.5-.6.7-1.2 1.9-1 3 1.1.1 2.2-.6 2.9-1.4z"/></svg>';
const LEGAL_URL = CFG.legalUrl || 'https://anxelacf.github.io/bocado/legal/';
const LEGAL = `<p class="legal"><a href="${LEGAL_URL}privacidad.html" target="_blank" rel="noopener">Privacidad</a> · <a href="${LEGAL_URL}terminos.html" target="_blank" rel="noopener">Condiciones de uso</a></p>`;
function openAccount(mode = 'login') {
  const head = t => `<div class="row" style="justify-content:space-between"><h2>${t}</h2><button type="button" class="icon-btn" data-close aria-label="Cerrar">${ico.x}</button></div>`;
  if (!Cloud.ready) return openDlg(`<div class="pad form">${head('Iniciar sesión')}<p class="muted" style="margin:0">Todavía no disponible.</p></div>`);
  if (Cloud.on) return openProfile();
  const email = localStorage.getItem('mapetito.email') || '';
  const prov = (CFG.providers || []).filter(p => p === 'google' || (p === 'apple' && !isAndroid()));
  const reg = mode === 'signup';
  openDlg(`<form class="pad form login" id="af"><button type="button" class="icon-btn lx" data-close aria-label="Cerrar">${ico.x}</button>
    <div class="lhead"><img src="icons/icon-192.png" alt=""><h2>${reg ? 'Crea tu cuenta' : 'Inicia sesión en Mapetito'}</h2></div>
    ${reg ? `<div class="fl"><label for="an">Nombre</label><input class="inp" id="an" placeholder="Tu nombre" autocomplete="name" maxlength="40" required></div>` : ''}
    <div class="fl"><label for="ae">Correo</label><input class="inp" id="ae" type="email" value="${esc(email)}" placeholder="tu@correo.com" autocomplete="username" autocapitalize="off" spellcheck="false"></div>
    <div class="fl"><label for="ap">Contraseña</label><input class="inp" id="ap" type="password" autocomplete="${reg ? 'new-password' : 'current-password'}"></div>
    <div class="stack">${reg ? '<button class="btn pri" id="ab">Crear cuenta</button><button type="button" class="btn ghost" id="anew">Ya tengo cuenta</button>'
      : '<button class="btn pri" id="ab">Entrar</button><button type="button" class="btn ghost" id="anew">Crear cuenta</button>'}</div>
    ${prov.length ? `<div class="or"><span>o</span></div><div class="stack">
      ${prov.includes('apple') ? `<button type="button" class="btn sso apple" data-sso="apple">${APPLE_ICO} Continuar con Apple</button>` : ''}
      ${prov.includes('google') ? `<button type="button" class="btn sso" data-sso="google">${GOOGLE_ICO} Continuar con Google</button>` : ''}</div>` : ''}
    <p class="legal">Al continuar aceptas las <a href="${LEGAL_URL}terminos.html" target="_blank" rel="noopener">Condiciones de uso</a> y la <a href="${LEGAL_URL}privacidad.html" target="_blank" rel="noopener">Política de privacidad</a>.</p>
  </form>`);
  if (reg) $('#an').focus();
  const done = async () => { closeDlg(); await Cloud.sync(); renderAll(); if (UI.view === 'saved') showSaved(UI.state); Cloud.paint();
    if (!S.profile.name) askName(); else toast('Sesión iniciada'); };
  const go = async () => {
    const nm = reg ? $('#an').value.trim() : '', em = $('#ae').value.trim().toLowerCase(), pw = $('#ap').value;
    if (reg && !nm) { $('#an').focus(); return toast('Escribe tu nombre'); }
    if (!em || !em.includes('@')) return toast('Escribe tu correo');
    if (pw.length < 6) return toast('La contraseña necesita al menos 6 caracteres');
    const b = $('#ab'), lbl = b.textContent; b.disabled = true; b.textContent = reg ? 'Creando…' : 'Entrando…';
    try { await (reg ? Cloud.signUp(em, pw, nm) : Cloud.signIn(em, pw)); localStorage.setItem('mapetito.email', em);
      if (reg) { S.profile.name = nm; save(); } await done(); }
    catch (err) { b.disabled = false; b.textContent = lbl; const m = err.message || '';
      toast(/invalid login|invalid_credentials/i.test(m) ? 'Correo o contraseña incorrectos'
        : /already registered|already exists/i.test(m) ? 'Ese correo ya tiene cuenta: pulsa «Ya tengo cuenta»'
        : /weak|password should/i.test(m) ? 'Elige una contraseña más larga o más difícil'
        : 'No se pudo entrar: ' + m); } };
  $('#af').onsubmit = e => { e.preventDefault(); go(); };
  $('#anew').onclick = () => openAccount(reg ? 'login' : 'signup');
  $$('[data-sso]', $('#af')).forEach(b => b.onclick = async () => {
    try { if (b.dataset.sso === 'apple') { if (await Cloud.apple()) await done(); } else await Cloud.oauth(b.dataset.sso, done); }
    catch (err) { toast(/solo está disponible/.test(err.message) ? err.message : 'No se pudo entrar: ' + (err.message || '')); } });
}
/* nombre obligatorio: si al entrar con Apple o Google no llega, se pide */
function askName() {
  dlg.dataset.locked = '1';
  openDlg(`<form class="pad form login" id="nf"><div class="lhead"><img src="icons/icon-192.png" alt=""><h2>¿Cómo te llamas?</h2></div>
    <div class="fl"><label for="nn">Nombre</label><input class="inp" id="nn" placeholder="Tu nombre" autocomplete="name" maxlength="40" required></div>
    <div class="stack"><button class="btn pri">Continuar</button></div></form>`);
  $('#nn').focus();
  $('#nf').onsubmit = e => { e.preventDefault(); const v = $('#nn').value.trim(); if (!v) return toast('Escribe tu nombre');
    S.profile.name = v; save(); delete dlg.dataset.locked; closeDlg(); toast('¡Bienvenida, ' + v + '!'); };
}
let installEvt = null; addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; });
function openInstall() {
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
  const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  openDlg(`<div class="pad form"><div class="row" style="justify-content:space-between"><h2>Instalar Mapetito</h2><button class="icon-btn" data-close aria-label="Cerrar">${ico.x}</button></div>
    ${standalone ? '<p>Ya la estás usando como app.</p>' : installEvt ? '<button class="btn pri" id="doinst">Instalar ahora</button>' : ''}
    <div class="note"><b>iPhone (Safari):</b> botón Compartir → «Añadir a pantalla de inicio».<br><b>Android (Chrome):</b> menú ⋮ → «Instalar aplicación».<br><b>Ordenador (Chrome o Edge):</b> icono de instalar en la barra de direcciones.</div>
    ${ios ? '<p class="muted">En iPhone hay que abrirla en Safari para poder instalarla.</p>' : ''}</div>`);
  $('#doinst')?.addEventListener('click', async () => { installEvt.prompt(); await installEvt.userChoice; installEvt = null; closeDlg(); });
}
const blobToData = b => new Promise(r => { const fr = new FileReader(); fr.onload = () => r(fr.result); fr.readAsDataURL(b); });
async function doExport() {
  closeDlg(); toast('Preparando copia…');
  const imgs = {}; for (const p of S.places) for (const id of allImgs(p)) { const b = await getImgAny(id); if (b) imgs[id] = await blobToData(b); }
  const blob = new Blob([JSON.stringify({ app: 'mapetito', v: 1, date: new Date().toISOString(), data: S, imgs })], { type: 'application/json' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `mapetito-copia-${today()}.json`; document.body.append(a); a.click(); a.remove();
  toast('Copia descargada');
}
$('#importFile').addEventListener('change', async e => {
  const f = e.target.files[0]; if (!f) return; e.target.value = '';
  try { const js = JSON.parse(await f.text()); if (js.app !== 'mapetito' && js.app !== 'bocado') throw 0;
    if (S.places.length && !await ask('¿Restaurar la copia? Se añadirán los sitios que no tengas ya.', 'Restaurar')) return;
    for (const [id, d] of Object.entries(js.imgs || {})) await putImg(id, await (await fetch(d)).blob());
    const have = new Set(S.places.map(p => p.id)); let n = 0;
    for (const p of js.data.places || []) if (!have.has(p.id)) { S.places.push(fixPlace(p)); n++; }
    S.lists = uniq([...S.lists, ...(js.data.lists || [])]); if (!S.settings.gkey && js.data.settings?.gkey) S.settings.gkey = js.data.settings.gkey;
    save(); renderAll(); M.fit(S.places); toast(`${n} sitios restaurados`);
  } catch (err) { toast('Ese archivo no es una copia de Mapetito'); }
});

/* ============ otros controles ============ */
addEventListener('resize', () => layout());
document.addEventListener('click', e => { if (!$('#layers').hidden && !e.target.closest('#layers,#layerBtn')) closeLayers(); });

/* ============ arranque ============ */
(async () => {
  const probe = document.createElement('div'); probe.id = 'satProbe'; document.body.append(probe);
  renderCats(); layout(); bsSet('hidden');
  await M.init();
  M.setMarkers(filtered());
  if (S.places.length && !S.settings.view) M.fit(S.places);
  Loc.start(true, true); setTimeout(() => closedSweep().catch(() => {}), 20000);
  Cloud.paint();
  window.Capacitor?.Plugins?.App?.addListener?.('appUrlOpen', e => { const m = e.url.match(/^mapetito:\/\/sitio\?d=([^&#]+)/) || e.url.match(/[?&]sitio=([^&#]+)/); if (m) return openShared(decodeURIComponent(m[1])); if (/^mapetito:/.test(e.url)) Cloud.finishOAuth(e.url); });
  const shared = new URLSearchParams(location.search).get('sitio');
  if (shared) { history.replaceState(null, '', location.pathname); setTimeout(() => { openShared(shared); sharedBanner(shared); }, gReady() ? 0 : 600); }
  if (Cloud.ready && /[?&]code=|error_description=/.test(location.search + location.hash)) { const u = location.href; history.replaceState(null, '', location.pathname); await Cloud.finishOAuth(u); }
  else if (Cloud.on) Cloud.sync().then(() => { if (Cloud.on && !S.profile.name) askName(); });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') Cloud.queue(300); });
  addEventListener('online', () => Cloud.queue(300));
  setInterval(() => { if (document.visibilityState === 'visible') Cloud.queue(0); }, 15000);
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
})();
}
