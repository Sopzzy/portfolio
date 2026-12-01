import { useEffect } from 'react';

/**
 * High-performance IntersectionObserver hook for scroll reveals
 * Automatically observes elements with the '.reveal' class and triggers '.is-visible'
 * Zero scroll listener overhead and unobserves elements once revealed.
 */
export function useScrollReveal(dependency) {
  useEffect(() => {
    const observeElements = () => {
      const elements = document.querySelectorAll('.reveal:not(.is-visible)');
      if (!elements.length) return;

      if (!('IntersectionObserver' in window)) {
        elements.forEach((el) => el.classList.add('is-visible'));
        return;
      }

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        {
          rootMargin: '120px 0px 50px 0px',
          threshold: 0.01,
        }
      );

      elements.forEach((el) => {
        // Quick check: if already in or near viewport, make visible immediately
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight + 100 && rect.bottom > -100) {
          el.classList.add('is-visible');
        } else {
          observer.observe(el);
        }
      });

      return observer;
    };

    const observer = observeElements();

    // Re-check on dynamic changes or filter switches
    const timer = setTimeout(observeElements, 300);

    return () => {
      clearTimeout(timer);
      if (observer) observer.disconnect();
    };
  }, [dependency]);
}
