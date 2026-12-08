import { useEffect, useRef, type RefObject } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Pages opened from a header menu on a part of the page (/uz/videos#soha-dermatologiya):
 * after every such click (location.key changes even when the same link is clicked again)
 * scroll that part into view. A hash the page sets itself (its own filter) is marked with
 * `markOwnHashChange()` first and does not scroll.
 */
export function useMenuHashScroll(target: RefObject<HTMLElement | null> | (() => HTMLElement | null)) {
  const location = useLocation();
  const ownChangeRef = useRef(false);
  const targetRef = useRef(target);
  targetRef.current = target;

  useEffect(() => {
    if (ownChangeRef.current) {
      ownChangeRef.current = false;
      return;
    }
    if (!location.hash) return;
    // After the header menu closes and the page has rendered (and filtered) its content.
    const timer = window.setTimeout(() => {
      const current = targetRef.current;
      const element = typeof current === 'function' ? current() : current.current;
      element?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 120);
    return () => window.clearTimeout(timer);
  }, [location.hash, location.key]);

  return {
    markOwnHashChange: () => {
      ownChangeRef.current = true;
    },
  };
}
