/*
 * Point-and-click editing. Loaded only inside the CMS "Visual Site Editor" frame.
 * Reports what was clicked to the CMS and shows the drafts the CMS sends back.
 */
import { routes } from '../routes.js';
import {
  ADMIN_ORIGIN,
  counts,
  currentPage,
  info,
  linkInfo,
  originalLink,
  originalOf,
  setEdits,
} from './siteContent.js';

let editing = true;
let hovered = null;
let selected = null;
let lastPage = null;
let lastPopup = false;

const post = (message) => window.parent.postMessage({ source: 'cdrt-site', ...message }, ADMIN_ORIGIN);

function rectOf(node) {
  if (node.nodeType !== Node.TEXT_NODE) return node.getBoundingClientRect();
  const range = document.createRange();
  range.selectNodeContents(node);
  return range.getBoundingClientRect();
}

const contains = (r, x, y) => x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;

const isVisible = (el) => {
  const style = getComputedStyle(el);
  return style.visibility !== 'hidden' && Number(style.opacity) > 0.1;
};

/* The editable text, image or video at a point of the page. */
function pick(target, x, y) {
  if (!(target instanceof Element)) return null;
  if (target.matches('img,video') && info.has(target)) return target;

  const texts = [...target.childNodes].filter(
    (node) => node.nodeType === Node.TEXT_NODE && info.has(node) && node.nodeValue.trim()
  );
  const hit = texts.find((node) => {
    const range = document.createRange();
    range.selectNodeContents(node);
    return [...range.getClientRects()].some((r) => contains(r, x, y));
  });
  if (hit || texts.length) return hit || texts[0];

  // media lying under an overlay
  for (let el = target; el && el !== document.body; el = el.parentElement) {
    const media = [...el.querySelectorAll('img,video')].filter(
      (m) => info.has(m) && contains(m.getBoundingClientRect(), x, y) && isVisible(m)
    );
    if (media.length) return media[media.length - 1];
    if (el.matches('section,header,footer')) break;
  }
  return null;
}

function toHex(color) {
  const parts = color.match(/[\d.]+/g);
  if (!parts || !color.startsWith('rgb')) return '#000000';
  return `#${parts.slice(0, 3).map((p) => Math.round(p).toString(16).padStart(2, '0')).join('')}`;
}

function describe(node) {
  const isText = node.nodeType === Node.TEXT_NODE;
  const el = isText ? node.parentElement : node;
  const { base, n } = info.get(node);
  const item = {
    kind: isText ? 'text' : node.tagName === 'IMG' ? 'image' : 'video',
    tag: el.tagName.toLowerCase(),
    base,
    n,
    count: counts.get(base),
    original: originalOf(node).trim(),
    shared: Boolean(el.closest('header,footer')),
  };
  if (item.kind === 'image') item.alt = node.getAttribute('alt') || '';
  if (isText) {
    const style = getComputedStyle(el);
    item.style = {
      color: toHex(style.webkitTextFillColor || style.color),
      fontSize: Math.round(parseFloat(style.fontSize)),
      bold: Number(style.fontWeight) >= 600,
      italic: style.fontStyle === 'italic',
      align: { start: 'left', end: 'right' }[style.textAlign] || style.textAlign.replace('-webkit-', ''),
    };
  }
  const a = el.closest('a[href]');
  if (a && linkInfo.has(a)) {
    const link = linkInfo.get(a);
    item.link = { ...link, count: counts.get(link.base), original: originalLink(a) };
  }
  return item;
}

function makeOutline(border) {
  const box = document.createElement('div');
  box.style.cssText = `position:fixed;z-index:2147483647;pointer-events:none;display:none;box-sizing:border-box;border:${border};border-radius:4px`;
  document.documentElement.appendChild(box); // outside <body>, so it is never edited or observed
  return box;
}

function place(box, node) {
  const rect = node?.isConnected ? rectOf(node) : null;
  if (!rect || !rect.width) {
    box.style.display = 'none';
    return;
  }
  Object.assign(box.style, {
    display: 'block',
    left: `${rect.left - 4}px`,
    top: `${rect.top - 4}px`,
    width: `${rect.width + 8}px`,
    height: `${rect.height + 8}px`,
  });
}

export function startEditor() {
  const style = document.createElement('style');
  // the enquiry popup opens by itself and would cover the page; the CMS can show it
  style.textContent =
    'html:not(.cms-popup) #cdPopup{display:none!important} html.cms-popup #cdPopup{display:flex!important} html.cms-editing body *{cursor:pointer!important}';
  document.head.appendChild(style);
  document.documentElement.classList.add('cms-editing');

  const hoverBox = makeOutline('2px dashed #f97316');
  const selectedBox = makeOutline('3px solid #2563eb');

  const ready = () => {
    lastPage = currentPage();
    lastPopup = Boolean(document.getElementById('cdPopup'));
    hovered = null;
    selected = null;
    post({
      type: 'ready',
      page: lastPage,
      pages: routes.map(({ path, title }) => ({ path, title })),
      hasPopup: lastPopup,
    });
  };

  const tick = () => {
    place(hoverBox, editing && hovered !== selected ? hovered : null);
    place(selectedBox, editing ? selected : null);
    // wait for the lazily loaded page before reporting a navigation
    const loaded = document.getElementById('root').childElementCount > 0;
    const changed = currentPage() !== lastPage || Boolean(document.getElementById('cdPopup')) !== lastPopup;
    if (loaded && changed) ready();
    requestAnimationFrame(tick);
  };

  window.addEventListener('message', (event) => {
    if (event.origin !== ADMIN_ORIGIN || event.source !== window.parent || event.data?.source !== 'cdrt-cms') return;
    const { type } = event.data;
    if (type === 'edits') setEdits(event.data.edits);
    if (type === 'deselect') selected = null;
    if (type === 'popup') document.documentElement.classList.toggle('cms-popup', event.data.show);
    if (type === 'mode') {
      editing = event.data.editing;
      document.documentElement.classList.toggle('cms-editing', editing);
    }
  });

  document.addEventListener('mousemove', (event) => {
    hovered = editing ? pick(event.target, event.clientX, event.clientY) : null;
  });
  document.documentElement.addEventListener('mouseleave', () => {
    hovered = null;
  });

  // on window + capture, so it runs before any of the site's own handlers
  window.addEventListener(
    'click',
    (event) => {
      if (!editing) return;
      event.preventDefault();
      event.stopPropagation();
      selected = pick(event.target, event.clientX, event.clientY);
      post({ type: 'select', item: selected ? describe(selected) : null });
    },
    true
  );
  // never send a real enquiry from the editor
  window.addEventListener(
    'submit',
    (event) => {
      event.preventDefault();
      event.stopPropagation();
    },
    true
  );

  setEdits([]);
  requestAnimationFrame(tick);
}
