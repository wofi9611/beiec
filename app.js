/* ==========================================================================
   BEIEC — Interactive Engine (Home & Dedicated Devis Page)
   Auto-Rolling Chantier Slideshow · Lightbox · Quick Callback · Devis Builder
   ========================================================================== */

(() => {
  "use strict";

  const PHONE_RAW = "212662771956";
  const PHONE_DISPLAY = "+212 6 62 77 19 56";

  const buildWaUrl = (text) =>
    `https://wa.me/${PHONE_RAW}?text=${encodeURIComponent(text)}`;

  const isMobileDevice = () =>
    /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || "");

  const openWhatsApp = (text) => {
    const waUrl = buildWaUrl(text);
    if (isMobileDevice()) {
      window.location.href = waUrl;
      return { waUrl, opened: true };
    }
    const win = window.open(waUrl, "_blank");
    if (win) {
      win.opener = null;
      return { waUrl, opened: true };
    }
    return { waUrl, opened: false };
  };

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
  const quickCallStatus = document.getElementById("quickCallStatus");
  quickCallForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const phoneInput = document.getElementById("quickPhone");
    const num = phoneInput?.value.trim();
    if (!num) {
      phoneInput?.focus();
      return;
    }
    const msg = `Bonjour BEIEC, merci de me rappeler rapidement au ${num} concernant un projet d'étude.`;
    const { waUrl, opened } = openWhatsApp(msg);
    if (quickCallStatus) {
      quickCallStatus.innerHTML = "";
      const textNode = document.createTextNode(
        opened
          ? "WhatsApp s'est ouvert avec votre demande de rappel. "
          : "Le navigateur a bloqué l'onglet WhatsApp. "
      );
      const link = document.createElement("a");
      link.href = waUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "Ouvrir WhatsApp →";
      quickCallStatus.append(textNode, link);
      quickCallStatus.classList.add("show");
    }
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
      lines.push(`• Éléments préparés (${prepared.length}/4) : ${prepared.join(", ")}`);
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

  const showFeedback = (msg, waUrl = "") => {
    if (!feedback) return;
    feedback.innerHTML = "";
    const p = document.createElement("span");
    p.textContent = msg;
    feedback.appendChild(p);
    if (waUrl) {
      const link = document.createElement("a");
      link.href = waUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.className = "form-feedback__link";
      link.textContent = "Ouvrir WhatsApp manuellement →";
      feedback.appendChild(link);
    }
    feedback.classList.add("show");
  };

  devisForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!devisForm.checkValidity()) {
      devisForm.reportValidity();
      return;
    }
    const text = buildDevisText();
    const { waUrl, opened } = openWhatsApp(text);
    if (opened) {
      showFeedback(
        `Votre demande de devis est prête dans WhatsApp (${PHONE_DISPLAY}). Appuyez simplement sur « Envoyer » dans WhatsApp. `,
        waUrl
      );
    } else {
      showFeedback(
        `Votre navigateur a bloqué l'ouverture automatique. Cliquez sur le lien ci-dessous pour envoyer votre devis sur WhatsApp (${PHONE_DISPLAY}) : `,
        waUrl
      );
    }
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
