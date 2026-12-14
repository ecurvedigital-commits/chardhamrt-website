import { useCallback, useEffect, useRef, useState } from 'react';
import { useEscapeKey } from './useEscapeKey.js';

/*
 * Locks page scrolling while `active`, the way the original pages did:
 *   mode "overflow" -> body.style.overflow = "hidden"
 *   mode "class"    -> body gets the "modal-open" class (styled by the page CSS)
 * Several open modals share one lock, so closing one keeps the page locked
 * while another is still open.
 */
const locks = { overflow: 0, class: 0 };

function applyLock(mode) {
  if (mode === 'overflow') document.body.style.overflow = locks.overflow ? 'hidden' : '';
  else document.body.classList.toggle('modal-open', locks.class > 0);
}

export function useBodyLock(active, mode = 'overflow') {
  useEffect(() => {
    if (!active) return undefined;
    locks[mode] += 1;
    applyLock(mode);
    return () => {
      locks[mode] -= 1;
      applyLock(mode);
    };
  }, [active, mode]);
}

/*
 * Open/close state for a popup:
 * - remembers which element had focus and gives it back on close
 * - closes on Escape (pass escape: false to handle Escape yourself)
 * - locks page scrolling while open (see useBodyLock)
 */
export function useModal({ lock = 'overflow', restoreFocus = true, escape = true } = {}) {
  const [isOpen, setIsOpen] = useState(false);
  const previousFocus = useRef(null);

  const open = useCallback(() => {
    previousFocus.current = document.activeElement;
    setIsOpen(true);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
    if (restoreFocus && previousFocus.current && typeof previousFocus.current.focus === 'function') {
      previousFocus.current.focus();
    }
  }, [restoreFocus]);

  useEscapeKey(close, escape && isOpen);
  useBodyLock(isOpen, lock);

  return { isOpen, open, close };
}

/* Focuses `ref` a moment after the popup opens (after its CSS transition starts). */
export function useFocusOnOpen(ref, isOpen, delay) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const timer = setTimeout(() => ref.current && ref.current.focus(), delay);
    return () => clearTimeout(timer);
  }, [ref, isOpen, delay]);
}

/*
 * Finds the <option> to preselect for a package name: an option whose value or
 * label matches (case-insensitive unless `exact`). Returns its value, or `fallback`.
 */
export function matchOption(options, name, { exact = false, fallback = '' } = {}) {
  if (!name) return fallback;
  const norm = (s) => (exact ? String(s).trim() : String(s).trim().toLowerCase());
  const wanted = norm(name);
  const found = options.find((o) => norm(o.value) === wanted || norm(o.label) === wanted);
  return found ? found.value : fallback;
}

/* Turns a list of labels (or {value, label} objects) into option objects. */
export const toOptions = (labels) => labels.map((l) => (typeof l === 'string' ? { value: l, label: l } : l));
