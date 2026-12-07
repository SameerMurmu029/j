(() => {
  const pages = new Map(
    Array.from(document.querySelectorAll(".page")).map((el) => [
      Number(el.dataset.page),
      el,
    ])
  );
  const envelopeBtn = document.getElementById("open-envelope-btn");
  const replayBtn = document.getElementById("replay-btn");
  const confettiLayer = document.getElementById("confetti-layer");

  let currentPage = 1;
  let isTransitioning = false;

  const TRANSITION_MS = 380;
  const ENVELOPE_OPEN_MS = 760;

  function showPage(targetNumber) {
    if (isTransitioning || targetNumber === currentPage || !pages.has(targetNumber)) {
      return;
    }

    isTransitioning = true;
    const outgoing = pages.get(currentPage);
    const incoming = pages.get(targetNumber);

    outgoing.classList.remove("page--active");
    outgoing.classList.add("page--leaving");

    window.setTimeout(() => {
      outgoing.hidden = true;
      outgoing.classList.remove("page--leaving");

      incoming.hidden = false;
      // Force reflow before adding active class so CSS transition runs reliably
      void incoming.offsetWidth;
      incoming.classList.add("page--active");

      currentPage = targetNumber;
      isTransitioning = false;

      if (targetNumber === 4) {
        burstFloatingHearts();
      }
    }, TRANSITION_MS);
  }

  function openEnvelope() {
    if (isTransitioning || currentPage !== 1) return;
    isTransitioning = true;
    envelopeBtn.classList.add("is-opening");

    window.setTimeout(() => {
      isTransitioning = false;
      showPage(2);
      window.setTimeout(() => {
        envelopeBtn.classList.remove("is-opening");
      }, TRANSITION_MS + 60);
    }, ENVELOPE_OPEN_MS);
  }

  function burstFloatingHearts() {
    if (!confettiLayer) return;
    const symbols = ["\u2665", "\u2766", "\u273f", "\u2661"];
    const colors = ["#8f1120", "#b81d2d", "#e39ca8", "#f7d6dc"];
    const count = 20;

    for (let i = 0; i < count; i += 1) {
      const span = document.createElement("span");
      span.className = "floating-heart";
      span.textContent = symbols[i % symbols.length];
      span.style.left = `${Math.random() * 96 + 2}vw`;
      span.style.color = colors[i % colors.length];
      span.style.fontSize = `${22 + Math.random() * 18}px`;
      span.style.setProperty("--drift", `${(Math.random() - 0.5) * 110}px`);
      span.style.animationDuration = `${3.4 + Math.random() * 2.4}s`;
      span.style.animationDelay = `${Math.random() * 1.1}s`;
      confettiLayer.appendChild(span);

      span.addEventListener("animationend", () => {
        span.remove();
      });
    }
  }

  envelopeBtn?.addEventListener("click", openEnvelope);

  document.querySelectorAll("[data-go]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = Number(btn.dataset.go);
      showPage(target);
    });
  });

  replayBtn?.addEventListener("click", () => {
    showPage(1);
  });

  // Keyboard support for navigating pages
  document.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") {
      if (currentPage === 1) {
        openEnvelope();
      } else if (currentPage < 4) {
        showPage(currentPage + 1);
      }
    } else if (event.key === "ArrowLeft" && currentPage > 1) {
      showPage(currentPage - 1);
    }
  });
})();
