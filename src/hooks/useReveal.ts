import { useEffect } from 'react';

/**
 * Adds .is-visible to any element with the .reveal class when it scrolls
 * into view. Observes elements present at mount and any added later
 * (e.g. filtered portfolio cards) via a MutationObserver fallback.
 */
export function useReveal() {
  useEffect(() => {
    const seen = new WeakSet<Element>();

    const reveal = (el: Element) => {
      if (seen.has(el) || !('IntersectionObserver' in window)) {
        el.classList.add('is-visible');
        if (!('IntersectionObserver' in window)) seen.add(el);
        return;
      }
      seen.add(el);
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const node = entry.target as HTMLElement;
              const delay = node.dataset.delay ? parseInt(node.dataset.delay, 10) : 0;
              window.setTimeout(() => node.classList.add('is-visible'), delay);
              io.unobserve(node);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
      );
      io.observe(el);
    };

    const scan = () => {
      document.querySelectorAll<HTMLElement>('.reveal:not(.is-visible)').forEach((el) => {
        if (!seen.has(el)) reveal(el);
      });
    };

    scan();

    const mo = new MutationObserver(() => scan());
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      mo.disconnect();
    };
  }, []);
}
