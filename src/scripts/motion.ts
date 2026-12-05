const motion = matchMedia("(prefers-reduced-motion: no-preference)");

if (motion.matches) {
  if (!location.hash) {
    document.querySelector("[data-hero]")?.setAttribute("data-hero-enter", "");
  }

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      const groups = new Map<Element, number>();

      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting || !(target instanceof HTMLElement)) continue;
        observer.unobserve(target);
        if (target.closest(":target") || target.matches(":focus-within")) {
          continue;
        }

        const group = target.parentElement?.closest("[data-reveal-group]");
        if (group) {
          const order = groups.get(group) ?? 0;
          target.style.setProperty(
            "--motion-order",
            String(Math.min(order, 2)),
          );
          groups.set(group, order + 1);
        }
        target.setAttribute("data-reveal-visible", "");
      }
    });

    // Keep the initial viewport stable, including content already reached by a fragment.
    for (const element of document.querySelectorAll("[data-reveal]")) {
      const bounds = element.getBoundingClientRect();
      if (bounds.height && bounds.top >= window.innerHeight) {
        observer.observe(element);
      }
    }

    motion.addEventListener("change", () => {
      if (motion.matches) return;
      observer.disconnect();
      document
        .querySelector("[data-hero-enter]")
        ?.removeAttribute("data-hero-enter");
      for (const element of document.querySelectorAll(
        "[data-reveal-visible]",
      )) {
        element.removeAttribute("data-reveal-visible");
      }
    });
  }
}
