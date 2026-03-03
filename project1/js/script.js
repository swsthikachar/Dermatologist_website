/* Minimal vanilla JS:
   - Smooth scroll with sticky nav offset
   - Close navbar after selection (mobile)
   - Scroll-to-top button
   - Footer year
   - Contact form: no-backend friendly handler
*/

(function () {
  function getNavOffset() {
    const nav = document.querySelector(".navbar.sticky-top");
    const h = nav?.offsetHeight;
    if (typeof h === "number" && h > 0) return h;
    const cssVal = getComputedStyle(document.documentElement)
      .getPropertyValue("--nav-offset")
      .trim();
    const parsed = parseInt(cssVal, 10);
    return Number.isFinite(parsed) ? parsed : 78;
  }

  function getTargetFromHash(hash) {
    if (!hash || hash.length < 2) return null;
    try {
      return document.querySelector(hash);
    } catch {
      return null;
    }
  }

  function scrollToEl(el) {
    if (!el) return;
    const NAV_OFFSET = getNavOffset();
    const y =
      window.pageYOffset + el.getBoundingClientRect().top - (NAV_OFFSET - 2);
    window.scrollTo({ top: Math.max(y, 0), behavior: "smooth" });
  }

  // Smooth scroll for in-page links
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    if (a.classList.contains("skip-link")) return;

    const hash = a.getAttribute("href");
    const target = getTargetFromHash(hash);
    if (!target) return;

    e.preventDefault();
    scrollToEl(target);

    // Update URL hash without jumping
    history.pushState(null, "", hash);

    // Close mobile navbar if open
    const nav = document.getElementById("primaryNav");
    if (nav && nav.classList.contains("show") && window.bootstrap?.Collapse) {
      const instance = window.bootstrap.Collapse.getOrCreateInstance(nav);
      instance.hide();
    }
  });

  // Scroll-to-top button
  const scrollTopBtn = document.getElementById("scrollTopBtn");
  if (scrollTopBtn) {
    const toggleScrollTop = () => {
      if (window.scrollY > 500) scrollTopBtn.classList.add("is-visible");
      else scrollTopBtn.classList.remove("is-visible");
    };
    window.addEventListener("scroll", toggleScrollTop, { passive: true });
    toggleScrollTop();

    scrollTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Footer year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Contact form handler (no backend)
  const form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = form.querySelector("#name")?.value?.trim();
      const phone = form.querySelector("#phone")?.value?.trim();
      const message = form.querySelector("#message")?.value?.trim();

      if (!name || !phone || !message) {
        alert("Please fill in Name, Phone, and Message.");
        return;
      }

      alert(
        "Thank you! Your message is noted. Please call or WhatsApp the clinic to confirm an appointment (subject to availability)."
      );
      form.reset();
    });
  }
})();

