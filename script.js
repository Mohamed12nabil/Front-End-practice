document.addEventListener("DOMContentLoaded", () => {
  const reveals = document.querySelectorAll(".reveal");
  const scrollTopBtn = document.getElementById("scrollTopBtn");
  const navbar = document.getElementById("navbar");

  if (!scrollTopBtn) console.warn("Warning: #scrollTopBtn not found in DOM");
  if (!navbar) console.warn("Warning: #navbar not found in DOM");

  // last scroll pos for navbar hide/show
  let lastScrollY = window.scrollY;

  // one scroll handler for everything (better performance, no duplicates)
  function handleScroll() {
    const winH = window.innerHeight;

    // 1) reveal sections
    reveals.forEach((el) => {
      const rectTop = el.getBoundingClientRect().top;
      const revealPoint = 150; // قابل للتعديل
      if (rectTop < winH - revealPoint) {
        el.classList.add("active");
      } else {
        el.classList.remove("active");
      }
    });

    // 2) show/hide scroll-to-top button
    if (scrollTopBtn) {
      if (window.scrollY > 300) {
        scrollTopBtn.classList.add("show");
      } else {
        scrollTopBtn.classList.remove("show");
      }
    }

    // 3) navbar hide on scroll down, show on scroll up
    if (navbar) {
      const currentY = window.scrollY;
      // فقط نختفي لو نازل ومررنا مسافة معقولة (تقلل الوميض)
      if (currentY > lastScrollY && currentY > 120) {
        navbar.classList.add("hide");
      } else {
        navbar.classList.remove("hide");
      }
      lastScrollY = currentY;
    }
  }

  // attach scroll listener (passive improves performance)
  window.addEventListener("scroll", handleScroll, { passive: true });

  // initial call to set states on load
  handleScroll();

  // scroll-to-top button click
  if (scrollTopBtn) {
    scrollTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // optional: keyboard shortcut (Home) to scroll top — حذف لو مش عايز
  // document.addEventListener("keydown", (e) => { if (e.key === "Home") window.scrollTo({ top: 0, behavior: "smooth" }); });
});
