/* ==========================================================================
   BEIEC — Interactive Engine (Home & Dedicated Devis Page)
   Auto-Rolling Chantier Slideshow · Lightbox · Quick Callback · Devis Builder
   ========================================================================== */

(() => {
  "use strict";

  const PHONE_RAW = "212662771956";
  const PHONE_DISPLAY = "+212 6 62 77 19 56";

  /* ------------------------------------------------------------------------
     1. Header Scroll Elevation & Mobile Drawer
     ------------------------------------------------------------------------ */
  const header = document.getElementById("header");
  const onScroll = () => {
    header?.classList.toggle("scrolled", window.scrollY > 24);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const burgerBtn = document.getElementById("burgerBtn");
  const drawer = document.getElementById("drawer");
  const drawerClose = document.getElementById("drawerClose");

  const setDrawer = (open) => {
    if (!drawer) return;
    drawer.classList.toggle("open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    document.body.style.overflow = open ? "hidden" : "";
  };

  burgerBtn?.addEventListener("click", () => setDrawer(true));
  drawerClose?.addEventListener("click", () => setDrawer(false));
  drawer?.addEventListener("click", (e) => {
    if (e.target === drawer) setDrawer(false);
  });
  drawer?.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setDrawer(false)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      setDrawer(false);
      closeLightbox();
    }
  });

  /* ------------------------------------------------------------------------
     2. Auto-Rolling Hero Slideshow (Engineering Works & Chantier Engineers)
     ------------------------------------------------------------------------ */
  const slides = document.querySelectorAll(".hero__slide");
  const dots = document.querySelectorAll(".slide-dot");
  const prevBtn = document.getElementById("slidePrev");
  const nextBtn = document.getElementById("slideNext");
  const slideCounter = document.getElementById("slideCounter");
  const slideTitle = document.getElementById("slideTitle");
  const slideDesc = document.getElementById("slideDesc");
  const heroSection = document.querySelector(".hero");

  if (slides.length > 0) {
    const meta = [
      {
        title: "Équipe d'ingénieurs sur chantier",
        desc: "Direction technique, contrôle de ferraillage et suivi d'exécution d'ouvrages en béton armé."
      },
      {
        title: "Structures & travaux sur site",
        desc: "Encadrement des opérations de construction, charpente et conformité sécurité sur le terrain."
      },
      {
        title: "Ouvrages d'art & environnement",
        desc: "Intégration harmonieuse des infrastructures civiles dans les écosystèmes naturels au Maroc."
      },
      {
        title: "Études techniques & plans d'exécution",
        desc: "Conception, modélisation et établissement des plans de structure et de voirie."
      },
      {
        title: "Génie civil & contrôle qualité",
        desc: "Vérification rigoureuse des étapes clés pour garantir solidité et durabilité des ouvrages."
      }
    ];

    let current = 0;
    let timer = null;
    const INTERVAL = 5500;

    const showSlide = (index) => {
      current = (index + slides.length) % slides.length;
      slides.forEach((s, i) => s.classList.toggle("active", i === current));
      dots.forEach((d, i) => {
        d.classList.remove("active", "done");
        // Force animation restart for the active dot
        void d.offsetWidth;
        if (i < current) d.classList.add("done");
        else if (i === current) d.classList.add("active");
      });
      if (slideCounter) slideCounter.textContent = `0${current + 1} / 0${slides.length}`;
      if (slideTitle && meta[current]) slideTitle.textContent = meta[current].title;
      if (slideDesc && meta[current]) slideDesc.textContent = meta[current].desc;
    };

    const startAuto = () => {
      stopAuto();
      timer = setInterval(() => showSlide(current + 1), INTERVAL);
    };

    const stopAuto = () => {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    };

    prevBtn?.addEventListener("click", () => {
      showSlide(current - 1);
      startAuto();
    });
    nextBtn?.addEventListener("click", () => {
      showSlide(current + 1);
      startAuto();
    });
    dots.forEach((d, i) => {
      d.addEventListener("click", () => {
        showSlide(i);
        startAuto();
      });
    });

    heroSection?.addEventListener("mouseenter", stopAuto);
    heroSection?.addEventListener("mouseleave", startAuto);

    showSlide(0);
    startAuto();
  }

  /* ------------------------------------------------------------------------
     3. Quick Callback Mini-Form (First Page Instant Call Request)
     ------------------------------------------------------------------------ */
  const quickCallForm = document.getElementById("quickCallForm");
  quickCallForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const phoneInput = document.getElementById("quickPhone");
    const num = phoneInput?.value.trim();
    if (!num) {
      phoneInput?.focus();
      return;
    }
    const msg = `Bonjour BEIEC, merci de me rappeler rapidement au ${num} concernant un projet d'étude.`;
    window.open(`https://wa.me/${PHONE_RAW}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
  });

  /* ------------------------------------------------------------------------
     4. Chantier Photo Lightbox
     ------------------------------------------------------------------------ */
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCap = document.getElementById("lightboxCap");
  const lightboxClose = document.getElementById("lightboxClose");

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".gal-tile").forEach((tile) => {
    tile.addEventListener("click", () => {
      const img = tile.querySelector("img");
      const cap = tile.querySelector(".gal-tile__title")?.textContent || "";
      if (!lightbox || !img) return;
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightboxCap.textContent = cap;
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    });
  });

  lightboxClose?.addEventListener("click", closeLightbox);
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  /* ------------------------------------------------------------------------
     5. Dedicated Devis Page — Interactive Checklist & Live Brief Builder
     ------------------------------------------------------------------------ */
  const prepItems = document.querySelectorAll(".prep-item");
  const prepCount = document.getElementById("prepCount");
  const prepFill = document.getElementById("prepFill");
  const prepNote = document.getElementById("prepNote");

  const prepNotes = [
    "Cochez les éléments dont vous disposez déjà.",
    "1 / 4 — Bon début ! Vous pouvez envoyer votre demande même partielle.",
    "2 / 4 — La moitié des informations clés sont réunies.",
    "3 / 4 — Presque complet pour une estimation ultra-précise.",
    "4 / 4 — Parfait ! Tous les éléments sont prêts pour votre devis."
  ];

  const updatePrep = () => {
    const total = prepItems.length;
    if (!total) return;
    const checked = document.querySelectorAll(".prep-item.checked").length;
    if (prepCount) prepCount.textContent = `${checked} / ${total}`;
    if (prepFill) prepFill.style.width = `${(checked / total) * 100}%`;
    if (prepNote) prepNote.textContent = prepNotes[checked] || prepNotes[0];
    updateLivePreview();
  };

  prepItems.forEach((item) => {
    item.addEventListener("click", () => {
      const isChecked = item.classList.toggle("checked");
      item.setAttribute("aria-pressed", String(isChecked));
      updatePrep();
    });
  });

  const devisForm = document.getElementById("devisForm");
  const livePreview = document.getElementById("livePreview");
  const copyBtn = document.getElementById("copyDevisBtn");
  const feedback = document.getElementById("devisFeedback");

  // Pre-select project type from URL query parameter (?type=civil|env|eco)
  const params = new URLSearchParams(window.location.search);
  const typeParam = params.get("type");
  const projectSelect = document.getElementById("projectType");
  if (projectSelect && typeParam) {
    const map = {
      civil: "Étude de génie civil (structure, bâtiment, voirie)",
      env: "Étude d'impact environnemental",
      eco: "Étude économique & conseil"
    };
    if (map[typeParam]) projectSelect.value = map[typeParam];
  }

  function buildDevisText() {
    const name = document.getElementById("fullName")?.value.trim() || "[Nom / Organisme]";
    const phone = document.getElementById("clientPhone")?.value.trim() || "[Téléphone]";
    const email = document.getElementById("clientEmail")?.value.trim() || "";
    const projectType = document.getElementById("projectType")?.value || "[Nature du projet]";
    const location = document.getElementById("location")?.value.trim() || "[Localisation]";
    const surface = document.getElementById("surface")?.value.trim() || "À préciser";
    const deadline = document.getElementById("deadline")?.value.trim() || "À préciser";
    const details = document.getElementById("details")?.value.trim() || "";

    const docs = Array.from(document.querySelectorAll('input[name="docs"]:checked')).map(
      (c) => c.value
    );
    const prepared = Array.from(document.querySelectorAll(".prep-item.checked")).map(
      (p) => p.dataset.item
    );

    const lines = [
      "Bonjour BEIEC,",
      "Je souhaite demander un devis pour un projet :",
      "",
      `• Demandeur : ${name}`,
      `• Téléphone : ${phone}${email ? ` | Email : ${email}` : ""}`,
      `• Nature du projet : ${projectType}`,
      `• Localisation & surface : ${location} (${surface})`,
      `• Documents disponibles : ${docs.length ? docs.join(", ") : "À préciser"}`,
      `• Délais souhaités : ${deadline}`
    ];

    if (prepared.length) {
      lines.push(`• Éléments préparés : ${prepared.length}/4`);
    }
    if (details) {
      lines.push("", "Précisions :", details);
    }
    lines.push("", `— Demande envoyée via le site BEIEC (${PHONE_DISPLAY})`);
    return lines.join("\n");
  }

  function updateLivePreview() {
    if (livePreview) livePreview.textContent = buildDevisText();
  }

  devisForm?.addEventListener("input", updateLivePreview);
  devisForm?.addEventListener("change", updateLivePreview);
  updateLivePreview();

  const showFeedback = (msg) => {
    if (!feedback) return;
    feedback.textContent = msg;
    feedback.classList.add("show");
  };

  devisForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!devisForm.checkValidity()) {
      devisForm.reportValidity();
      return;
    }
    const text = buildDevisText();
    window.open(
      `https://wa.me/${PHONE_RAW}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
    showFeedback(
      `Votre demande de devis a été ouverte dans WhatsApp pour envoi direct à BEIEC (${PHONE_DISPLAY}).`
    );
  });

  copyBtn?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(buildDevisText());
      showFeedback("Récapitulatif copié dans le presse-papiers !");
    } catch {
      showFeedback(`Copie indisponible. Envoyez via WhatsApp ou appelez le ${PHONE_DISPLAY}.`);
    }
  });

  /* ------------------------------------------------------------------------
     6. Scroll Reveal & Dynamic Year
     ------------------------------------------------------------------------ */
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("visible"));
  }

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
