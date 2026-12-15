/*
 * Lays the edits made in the CMS "Visual Site Editor" over the site's own content.
 *
 * The pages keep their built-in text and images. Each edit names an original
 * (text, image, video or link) and its replacement, and is applied to the DOM
 * after React renders it. If the CMS cannot be reached, the last known edits are
 * used; with none, the site simply shows its built-in content.
 */
const CMS_URL = (import.meta.env.VITE_CMS_URL || '').replace(/\/$/, '');
const API_KEY = import.meta.env.VITE_CMS_API_KEY || '';
export const ADMIN_ORIGIN = import.meta.env.VITE_CMS_ADMIN_ORIGIN || '';

export const EDITOR_FRAME_NAME = 'cdrt-cms-editor';
const CACHE_KEY = 'cdrt-cms-edits';
const SKIP = 'script,style,noscript,title,textarea,select,svg';
const SCOPE = 'section,header,footer,nav,main,article';

export const isEditor = Boolean(
  ADMIN_ORIGIN && window.parent !== window && window.name === EDITOR_FRAME_NAME
);

export const currentPage = () =>
  window.location.pathname === '/' ? '/index.html' : decodeURI(window.location.pathname);

let edits = new Map(); // "page\nkey" -> value
let observer = null;
const states = new WeakMap(); // text node or element -> { original, applied }
const linkStates = new WeakMap(); // same, for <a href>
const styled = new Map(); // element -> its own inline values of the properties we set
export const info = new WeakMap(); // text node or img/video -> { base, n }
export const linkInfo = new WeakMap();
export let counts = new Map(); // base -> how many times it occurs on the page

const mediaUrl = (url) => (url.startsWith('/uploads/') ? CMS_URL + url : url);

/* The original value of a node; a value we did not write is a new original from React. */
function track(map, node, current) {
  let state = map.get(node);
  if (!state) {
    state = { original: current, applied: current };
    map.set(node, state);
  } else if (current !== state.applied) {
    state.original = current;
    state.applied = current;
  }
  return state;
}

export const originalOf = (node) => states.get(node)?.original ?? '';
export const originalLink = (a) => linkStates.get(a)?.original ?? '';

function findEdit(page, base, n) {
  return (
    edits.get(`${page}\n${base}#${n}`) ??
    edits.get(`${page}\n${base}#*`) ??
    edits.get(`*\n${base}#${n}`) ??
    edits.get(`*\n${base}#*`)
  );
}

function styleProps(value) {
  const props = {};
  if (value.color) {
    props.color = value.color;
    props['-webkit-text-fill-color'] = value.color;
  }
  // the vw cap keeps large headings inside a phone screen
  if (value.fontSize) props['font-size'] = `min(${value.fontSize}px, 11vw)`;
  if (value.bold !== undefined) props['font-weight'] = value.bold ? '700' : '400';
  if (value.italic !== undefined) props['font-style'] = value.italic ? 'italic' : 'normal';
  if (value.align) props['text-align'] = value.align;
  return props;
}

function applyStyles(wanted) {
  for (const [el, previous] of styled) {
    const props = wanted.get(el) || {};
    for (const name of Object.keys(previous)) {
      if (name in props) continue;
      const [value, priority] = previous[name];
      if (value) el.style.setProperty(name, value, priority);
      else el.style.removeProperty(name);
      delete previous[name];
    }
    if (!el.isConnected || !Object.keys(previous).length) styled.delete(el);
  }
  for (const [el, props] of wanted) {
    const previous = styled.get(el) || {};
    for (const [name, value] of Object.entries(props)) {
      if (!(name in previous)) {
        previous[name] = [el.style.getPropertyValue(name), el.style.getPropertyPriority(name)];
      }
      el.style.setProperty(name, value, 'important');
    }
    if (Object.keys(previous).length) styled.set(el, previous);
  }
}

function scopeName(el, cache) {
  const scope = el.closest(SCOPE);
  if (!scope) return 'body';
  let name = cache.get(scope);
  if (!name) {
    name = scope.tagName.toLowerCase() + (scope.classList[0] ? `.${scope.classList[0]}` : '');
    cache.set(scope, name);
  }
  return name;
}

function applyEdits() {
  const page = currentPage();
  const scopes = new Map();
  const wantedStyles = new Map();
  counts = new Map();

  const locate = (map, node, base) => {
    const n = counts.get(base) || 0;
    counts.set(base, n + 1);
    map.set(node, { base, n });
    return findEdit(page, base, n);
  };

  const visitText = (node) => {
    if (!states.has(node) && !node.nodeValue.trim()) return;
    const parent = node.parentElement;
    const state = track(states, node, node.nodeValue);
    const core = state.original.trim();
    if (!core) return;
    const base = `text|${scopeName(parent, scopes)}|${parent.tagName.toLowerCase()}|${core}`;
    const value = locate(info, node, base);
    const start = state.original.indexOf(core);
    const next =
      value?.text === undefined
        ? state.original
        : state.original.slice(0, start) + value.text + state.original.slice(start + core.length);
    if (next !== state.applied) {
      node.nodeValue = next;
      state.applied = next;
    }
    if (value) wantedStyles.set(parent, { ...wantedStyles.get(parent), ...styleProps(value) });
  };

  const visitImage = (img) => {
    const state = track(states, img, img.getAttribute('src') || '');
    if (!state.original) return;
    const value = locate(info, img, `image|${scopeName(img, scopes)}|${state.original}`);
    const next = value?.src ? mediaUrl(value.src) : state.original;
    if (next !== state.applied) {
      img.setAttribute('src', next);
      state.applied = next;
    }
    if (value?.alt !== undefined) {
      if (state.alt === undefined) state.alt = img.getAttribute('alt') || '';
      img.setAttribute('alt', value.alt);
    } else if (state.alt !== undefined) {
      img.setAttribute('alt', state.alt);
      state.alt = undefined;
    }
  };

  const visitVideo = (video) => {
    const holder = video.querySelector('source') || video;
    const state = track(states, video, holder.getAttribute('src') || '');
    if (!state.original) return;
    const value = locate(info, video, `video|${scopeName(video, scopes)}|${state.original}`);
    const next = value?.src ? mediaUrl(value.src) : state.original;
    if (next !== state.applied) {
      const playing = video.autoplay || !video.paused;
      holder.setAttribute('src', next);
      state.applied = next;
      video.load();
      if (playing) video.play().catch(() => {});
    }
  };

  const visitLink = (a) => {
    if (!a.hasAttribute('href')) return;
    const state = track(linkStates, a, a.getAttribute('href'));
    const value = locate(linkInfo, a, `link|${scopeName(a, scopes)}|${state.original}`);
    const next = value?.href ?? state.original;
    if (next !== state.applied) {
      a.setAttribute('href', next);
      state.applied = next;
    }
  };

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
    acceptNode: (node) =>
      node.nodeType === Node.ELEMENT_NODE && node.matches(SKIP)
        ? NodeFilter.FILTER_REJECT
        : NodeFilter.FILTER_ACCEPT,
  });
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (node.nodeType === Node.TEXT_NODE) visitText(node);
    else if (node.tagName === 'IMG') visitImage(node);
    else if (node.tagName === 'VIDEO') visitVideo(node);
    else if (node.tagName === 'A') visitLink(node);
  }
  applyStyles(wantedStyles);
  observer?.takeRecords(); // ignore the changes made just now
}

export function setEdits(list) {
  edits = new Map(list.map((edit) => [`${edit.page}\n${edit.key}`, edit.value]));
  // visitors of a site without edits pay nothing
  if (!observer && (isEditor || edits.size)) {
    observer = new MutationObserver(applyEdits);
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ['src', 'href'],
    });
  }
  if (observer) applyEdits();
}

/* Router links navigate to their built-in target, so follow an edited href ourselves. */
function followEditedLink(event) {
  if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const a = event.target.closest?.('a[href]');
  const state = a && linkStates.get(a);
  if (!state || state.applied === state.original || (a.target && a.target !== '_self')) return;
  event.preventDefault();
  event.stopPropagation();
  window.location.assign(a.href);
}

export function startSiteContent() {
  if (isEditor) {
    import('./siteEditor.js').then(({ startEditor }) => startEditor());
    return;
  }
  if (!CMS_URL || !API_KEY) return;
  window.addEventListener('click', followEditedLink, true);

  try {
    const cached = JSON.parse(localStorage.getItem(CACHE_KEY));
    if (Array.isArray(cached)) setEdits(cached);
  } catch {
    /* no usable cache */
  }

  fetch(`${CMS_URL}/api/public/page-edits`, { headers: { 'x-api-key': API_KEY } })
    .then((res) => (res.ok ? res.json() : Promise.reject(new Error(`CMS replied ${res.status}`))))
    .then(({ data }) => {
      setEdits(data);
      try {
        localStorage.setItem(CACHE_KEY, JSON.stringify(data));
      } catch {
        /* storage unavailable */
      }
    })
    .catch((error) => console.warn('CMS content not loaded:', error.message));
}
