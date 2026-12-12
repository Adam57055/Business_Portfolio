const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );
  
  const revealElements = document.querySelectorAll(".reveal");
  const tiltCards = document.querySelectorAll("[data-tilt]");
  
  /* Reveal text and sections as they enter the viewport. */
  if (!reducedMotion.matches && "IntersectionObserver" in window) {
    document.documentElement.classList.add("js-motion");
  
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px"
      }
    );
  
    revealElements.forEach((element) => {
      revealObserver.observe(element);
    });
  }
  
  /* Add subtle 3D movement to the project cards while scrolling. */
  if (!reducedMotion.matches && tiltCards.length > 0) {
    let scheduled = false;
  
    function updateCardTilt() {
      const viewportHeight = window.innerHeight;
  
      tiltCards.forEach((card) => {
        const rect = card.getBoundingClientRect();
  
        if (rect.bottom < 0 || rect.top > viewportHeight) {
          return;
        }
  
        const cardCenter = rect.top + rect.height / 2;
        const viewportCenter = viewportHeight / 2;
  
        const distance = Math.max(
          -1,
          Math.min(1, (cardCenter - viewportCenter) / viewportHeight)
        );
  
        const rotateX = distance * 7;
        const rotateY = distance * -5;
  
        card.style.setProperty(
          "--rotate-x",
          `${rotateX.toFixed(2)}deg`
        );
  
        card.style.setProperty(
          "--rotate-y",
          `${rotateY.toFixed(2)}deg`
        );
      });
  
      scheduled = false;
    }
  
    function scheduleTiltUpdate() {
      if (!scheduled) {
        scheduled = true;
        window.requestAnimationFrame(updateCardTilt);
      }
    }
  
    window.addEventListener("scroll", scheduleTiltUpdate, {
      passive: true
    });
  
    window.addEventListener("resize", scheduleTiltUpdate);
  
    updateCardTilt();
  }
  