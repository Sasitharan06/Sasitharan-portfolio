/**
 * Smoothly scrolls to a target selector or element using Lenis when available,
 * falling back to native smooth scrolling.
 */
export function scrollToSection(target) {
  if (window.__lenis) {
    window.__lenis.scrollTo(target, { duration: 1.4 });
    return;
  }

  const element = typeof target === 'string' ? document.querySelector(target) : target;
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
}
