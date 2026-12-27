/* ==========================================================================
   ASHIK ASSOCIATES — Real Estate & Property Advisory Client Script
   Zero dependencies · Accessible progressive enhancement
   ========================================================================== */

(function () {
  "use strict";

  const SITE_CONFIG = {
    companyName: "ASHIK ASSOCIATES",
    registrationNo: "C-187926/2022",
    incorporationDate: "11 May 2022",
    issueNo: "188088",
    issueDate: "15 May 2022",
    address: "53/1 West Jatrabari, Dhaka 1204, Bangladesh",
    contactEmail: "contact@ashikassociates.com",
    formEndpoint: "" // Optional HTTPS endpoint (e.g., Formspree or backend API)
  };

  /* ------------------------------------------------------------------------
     4-Stage Acquisition & Joint-Venture Process Data
     ------------------------------------------------------------------------ */
  const PROCESS_STAGES = [
    {
      id: "title-audit",
      num: "Stage 01",
      name: "Title & Legal Audit",
      title: "Land Verification & Statutory Title Due Diligence",
      copy:
        "Every residential, commercial, or joint-venture mandate begins with an exhaustive legal review of ownership history to protect buyers and landowners from boundary or mutation disputes.",
      checkpoints: [
        {
          code: "01.A",
          text: "CS, SA, RS, and City Jorip / BS khatiyan chain-of-title verification"
        },
        {
          code: "01.B",
          text: "Non-encumbrance (NEC), mutation, and up-to-date Khajna tax clearance"
        },
        {
          code: "01.C",
          text: "On-site physical boundary survey and road-access width validation"
        }
      ],
      documents: [
        { name: "Chain of Title & Via-Deed Dossier", tag: "Legal Vetting" },
        { name: "Up-to-Date Mutation & DCR Record", tag: "AC Land" },
        { name: "Topographic & Soil Investigation", tag: "Sub-Soil Report" },
        { name: "Joint-Venture Sharing Term Sheet", tag: "Draft Agreement" }
      ]
    },
    {
      id: "planning",
      num: "Stage 02",
      name: "Design & Approvals",
      title: "Architectural Planning & RAJUK Statutory Clearance",
      copy:
        "We coordinate licensed structural engineers and architects to maximize natural ventilation, FAR efficiency, setback compliance, and utility provisions in alignment with Dhaka building codes.",
      checkpoints: [
        {
          code: "02.A",
          text: "BNBC-compliant structural frame and earthquake-resistant foundation design"
        },
        {
          code: "02.B",
          text: "RAJUK layout approval, Fire Service clearance, and environmental NOCs"
        },
        {
          code: "02.C",
          text: "Transparent floor-area schedule with exact net-to-gross efficiency"
        }
      ],
      documents: [
        { name: "RAJUK Approved Architectural Plan", tag: "Statutory Permit" },
        { name: "Structural & MEP Working Drawings", tag: "BNBC Standard" },
        { name: "Schedule of Finishes & Materials", tag: "Buyer Annex" },
        { name: "Utility Connection Blueprints", tag: "DESCO / WASA / Gas" }
      ]
    },
    {
      id: "construction",
      num: "Stage 03",
      name: "Construction & QA",
      title: "Supervised Structural Execution & Quality Inspection",
      copy:
        "Site supervision emphasizes material authenticity—certified deformed rebar, batch-tested concrete cylinders, waterproofing integrity, and scheduled progress reporting to landowners and buyers.",
      checkpoints: [
        {
          code: "03.A",
          text: "Batch-wise compressive strength cylinder testing (BUET / accredited labs)"
        },
        {
          code: "03.B",
          text: "Multi-layer damp-proofing on basements, wet areas, and rooftop slabs"
        },
        {
          code: "03.C",
          text: "Milestone-linked payment schedule verified against site inspection logs"
        }
      ],
      documents: [
        { name: "Concrete Cube & Steel Test Certificates", tag: "Lab Verified" },
        { name: "Bi-Monthly Site Progress Reports", tag: "Partner Update" },
        { name: "MEP Pressure & Electrical Continuity Logs", tag: "QA Sign-Off" },
        { name: "Milestone Billing Statements", tag: "Accounts" }
      ]
    },
    {
      id: "handover",
      num: "Stage 04",
      name: "Handover & Stewardship",
      title: "Deed Registration, Handover & Property Management",
      copy:
        "Upon completion, we oversee sub-registry deed execution, apartment owner association formation, and optional leasing or facility upkeep for non-resident and institutional owners.",
      checkpoints: [
        {
          code: "04.A",
          text: "Joint pre-handover snag inspection and utility meter commissioning"
        },
        {
          code: "04.B",
          text: "Saf Kabala deed registration & undivided proportionate land transfer"
        },
        {
          code: "04.C",
          text: "Optional tenant placement, rent collection & preventive maintenance"
        }
      ],
      documents: [
        { name: "Registered Saf Kabala Deed Pack", tag: "Sub-Registry" },
        { name: "As-Built MEP & Warranty Manuals", tag: "Owner Pack" },
        { name: "Possession & Key Handover Certificate", tag: "Signed Ledger" },
        { name: "Rental & Facility Management Mandate", tag: "Optional SLA" }
      ]
    }
  ];

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) =>
    Array.from(scope.querySelectorAll(selector));

  let toastTimer = null;

  function showToast(message) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2600);
  }

  async function copyText(text, successLabel) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const helper = document.createElement("textarea");
        helper.value = text;
        helper.setAttribute("readonly", "");
        helper.style.position = "fixed";
        helper.style.opacity = "0";
        document.body.appendChild(helper);
        helper.select();
        document.execCommand("copy");
        document.body.removeChild(helper);
      }
      showToast(successLabel || "Copied to clipboard");
    } catch (_err) {
      showToast("Copy unavailable in this browser context");
    }
  }

  /* ------------------------------------------------------------------------
     1. Live Dhaka Standard Time Clock
     ------------------------------------------------------------------------ */
  function initDhakaClock() {
    const clockNodes = $$("[data-dhaka-clock]");
    if (!clockNodes.length) return;

    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Dhaka",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false
    });

    function tick() {
      const formatted = `${formatter.format(new Date())} BST`;
      clockNodes.forEach((el) => {
        el.textContent = formatted;
      });
    }

    tick();
    window.setInterval(tick, 1000);
  }

  /* ------------------------------------------------------------------------
     2. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  function initMobileDrawer() {
    const openBtn = $("#menu-toggle");
    const closeBtn = $("#drawer-close");
    const drawer = $("#mobile-drawer");
    if (!openBtn || !closeBtn || !drawer) return;

    const drawerLinks = $$("a", drawer);

    function openDrawer() {
      drawer.classList.add("is-open");
      drawer.setAttribute("aria-hidden", "false");
      openBtn.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
      closeBtn.focus();
    }

    function closeDrawer() {
      drawer.classList.remove("is-open");
      drawer.setAttribute("aria-hidden", "true");
      openBtn.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
      openBtn.focus();
    }

    openBtn.addEventListener("click", openDrawer);
    closeBtn.addEventListener("click", closeDrawer);

    drawerLinks.forEach((link) => {
      link.addEventListener("click", () => {
        drawer.classList.remove("is-open");
        drawer.setAttribute("aria-hidden", "true");
        openBtn.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && drawer.classList.contains("is-open")) {
        closeDrawer();
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Portfolio Filter & Direct Property Inquiry Pre-fill
     ------------------------------------------------------------------------ */
  function initPortfolioFilter() {
    const filterButtons = $$("[data-filter]");
    const cards = $$(".property-card");
    const countLabel = $("#portfolio-count");
    if (!filterButtons.length || !cards.length) return;

    function applyFilter(category) {
      let visibleCount = 0;

      cards.forEach((card) => {
        const cardCat = card.getAttribute("data-category");
        const matches = category === "all" || cardCat === category;
        card.classList.toggle("is-hidden", !matches);
        if (matches) visibleCount += 1;
      });

      filterButtons.forEach((btn) => {
        const active = btn.getAttribute("data-filter") === category;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", active ? "true" : "false");
      });

      if (countLabel) {
        countLabel.textContent = `SHOWING ${visibleCount} OF ${cards.length} PROFILES`;
      }
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        applyFilter(btn.getAttribute("data-filter"));
      });
    });

    $$("[data-inquire-property]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const propertyName = btn.getAttribute("data-inquire-property") || "";
        const category = btn.getAttribute("data-inquire-scope") || "";
        const scopeSelect = $("#inquiry-scope");
        const briefField = $("#inquiry-brief");

        if (scopeSelect && category) {
          scopeSelect.value = category;
        }
        if (briefField && propertyName) {
          briefField.value = `Interested in details, floor schedule, and site visit availability for: ${propertyName}.`;
        }
      });
    });

    applyFilter("all");
  }

  /* ------------------------------------------------------------------------
     4. Property Installment & Rental Yield Estimator (BDT)
     ------------------------------------------------------------------------ */
  function initPropertyEstimator() {
    const priceInput = $("#calc-price");
    const downInput = $("#calc-down");
    const yearsInput = $("#calc-years");
    const rateInput = $("#calc-rate");
    const yieldInput = $("#calc-yield");

    if (!priceInput || !downInput || !yearsInput || !rateInput || !yieldInput) {
      return;
    }

    const bdtFormatter = new Intl.NumberFormat("en-IN", {
      maximumFractionDigits: 0
    });

    function formatBdtCompact(amountBdt) {
      if (amountBdt >= 10000000) {
        return `BDT ${(amountBdt / 10000000).toFixed(2)} Cr`;
      }
      if (amountBdt >= 100000) {
        return `BDT ${(amountBdt / 100000).toFixed(2)} Lakh`;
      }
      return `BDT ${bdtFormatter.format(Math.round(amountBdt))}`;
    }

    function recalculate() {
      const priceLakh = Number(priceInput.value);
      const priceBdt = priceLakh * 100000;
      const downPct = Number(downInput.value);
      const years = Number(yearsInput.value);
      const annualRate = Number(rateInput.value);
      const rentalYieldPct = Number(yieldInput.value);

      const downAmount = priceBdt * (downPct / 100);
      const principal = priceBdt - downAmount;
      const months = years * 12;
      const monthlyRate = annualRate / 12 / 100;

      let emi = 0;
      if (monthlyRate === 0) {
        emi = principal / months;
      } else {
        const factor = Math.pow(1 + monthlyRate, months);
        emi = (principal * monthlyRate * factor) / (factor - 1);
      }

      const annualRent = priceBdt * (rentalYieldPct / 100);
      const monthlyRent = annualRent / 12;

      $("#val-price").textContent = formatBdtCompact(priceBdt);
      $("#val-down").textContent = `${downPct}%`;
      $("#val-years").textContent = `${years} Years (${months} mo)`;
      $("#val-rate").textContent = `${annualRate.toFixed(1)}% p.a.`;
      $("#val-yield").textContent = `${rentalYieldPct.toFixed(1)}% p.a.`;

      $("#out-emi").textContent = `BDT ${bdtFormatter.format(Math.round(emi))} / mo`;
      $("#out-down-amount").textContent = formatBdtCompact(downAmount);
      $("#out-principal").textContent = formatBdtCompact(principal);
      $("#out-monthly-rent").textContent = `BDT ${bdtFormatter.format(Math.round(monthlyRent))} / mo`;
      $("#out-annual-rent").textContent = formatBdtCompact(annualRent);
    }

    [priceInput, downInput, yearsInput, rateInput, yieldInput].forEach((input) => {
      input.addEventListener("input", recalculate);
    });

    recalculate();
  }

  /* ------------------------------------------------------------------------
     5. Acquisition & Joint-Venture Process Stepper
     ------------------------------------------------------------------------ */
  function initProcessStepper() {
    const tabList = $("#process-tablist");
    const panel = $("#process-panel");
    if (!tabList || !panel) return;

    const tabs = $$("[data-stage-id]", tabList);

    function renderStage(id) {
      const stage =
        PROCESS_STAGES.find((item) => item.id === id) || PROCESS_STAGES[0];

      tabs.forEach((tab) => {
        const active = tab.getAttribute("data-stage-id") === stage.id;
        tab.classList.toggle("is-active", active);
        tab.setAttribute("aria-selected", active ? "true" : "false");
        tab.setAttribute("tabindex", active ? "0" : "-1");
      });

      const checkpointsHtml = stage.checkpoints
        .map(
          (cp) =>
            `<li><span class="checklist-code">${escapeHtml(cp.code)}</span><span>${escapeHtml(cp.text)}</span></li>`
        )
        .join("");

      const docsHtml = stage.documents
        .map(
          (doc) =>
            `<li><span>${escapeHtml(doc.name)}</span><span class="docs-tag">${escapeHtml(doc.tag)}</span></li>`
        )
        .join("");

      panel.innerHTML = `
        <div>
          <span class="eyebrow">${escapeHtml(stage.num)}</span>
          <h3 class="process-panel-title">${escapeHtml(stage.title)}</h3>
          <p class="process-panel-copy">${escapeHtml(stage.copy)}</p>
          <ul class="checklist">${checkpointsHtml}</ul>
        </div>
        <div class="docs-box">
          <div>
            <span class="spec-label">Key Stage Documentation</span>
            <ul class="docs-list">${docsHtml}</ul>
          </div>
          <span class="spec-label">VERIFIED AT REGISTERED OFFICE · DHAKA 1204</span>
        </div>
      `;
    }

    tabs.forEach((tab, idx) => {
      tab.addEventListener("click", () => {
        renderStage(tab.getAttribute("data-stage-id"));
      });

      tab.addEventListener("keydown", (event) => {
        let nextIndex = null;
        if (event.key === "ArrowRight" || event.key === "ArrowDown") {
          nextIndex = (idx + 1) % tabs.length;
        } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
          nextIndex = (idx - 1 + tabs.length) % tabs.length;
        }
        if (nextIndex !== null) {
          event.preventDefault();
          const target = tabs[nextIndex];
          target.focus();
          renderStage(target.getAttribute("data-stage-id"));
        }
      });
    });

    renderStage(PROCESS_STAGES[0].id);
  }

  /* ------------------------------------------------------------------------
     6. Statutory Record Modal
     ------------------------------------------------------------------------ */
  function initStatutoryModal() {
    const openBtn = $("#open-statutory-modal");
    const backdrop = $("#statutory-modal");
    const closeBtn = $("#close-statutory-modal");
    const printBtn = $("#print-statutory-modal");
    if (!openBtn || !backdrop || !closeBtn) return;

    let lastFocused = null;

    function openModal() {
      lastFocused = document.activeElement;
      backdrop.classList.add("is-open");
      backdrop.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      closeBtn.focus();
    }

    function closeModal() {
      backdrop.classList.remove("is-open");
      backdrop.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
      }
    }

    openBtn.addEventListener("click", openModal);
    closeBtn.addEventListener("click", closeModal);

    if (printBtn) {
      printBtn.addEventListener("click", () => window.print());
    }

    backdrop.addEventListener("click", (event) => {
      if (event.target === backdrop) closeModal();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && backdrop.classList.contains("is-open")) {
        closeModal();
      }
    });
  }

  /* ------------------------------------------------------------------------
     7. Copy Helpers
     ------------------------------------------------------------------------ */
  function initCopyButtons() {
    $$("[data-copy]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const value = btn.getAttribute("data-copy");
        const label = btn.getAttribute("data-copy-label") || "Copied";
        if (value) copyText(value, label);
      });
    });

    $$("[data-email-link]").forEach((link) => {
      link.textContent = SITE_CONFIG.contactEmail;
      link.setAttribute("href", `mailto:${SITE_CONFIG.contactEmail}`);
    });
  }

  /* ------------------------------------------------------------------------
     8. Real Estate Consultation & Site Visit Form
     ------------------------------------------------------------------------ */
  function initInquiryForm() {
    const form = $("#inquiry-form");
    const resultBox = $("#inquiry-result");
    const previewPre = $("#inquiry-preview");
    const mailtoLink = $("#inquiry-mailto");
    const copyBriefBtn = $("#copy-inquiry-brief");
    if (!form) return;

    const fields = {
      name: $("#inquiry-name"),
      organization: $("#inquiry-org"),
      email: $("#inquiry-email"),
      scope: $("#inquiry-scope"),
      brief: $("#inquiry-brief"),
      consent: $("#inquiry-consent"),
      honeypot: $("#company_website")
    };

    function setFieldError(inputEl, message) {
      if (!inputEl) return;
      const wrapper = inputEl.closest(".field") || inputEl.closest(".checkbox-wrap");
      const errorEl = wrapper ? $(".field-error", wrapper) : null;
      if (wrapper) {
        wrapper.classList.toggle("has-error", Boolean(message));
      }
      if (errorEl) {
        errorEl.textContent = message || "";
      }
      inputEl.setAttribute("aria-invalid", message ? "true" : "false");
    }

    function validate() {
      let valid = true;
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

      if (fields.name.value.trim().length < 2) {
        setFieldError(fields.name, "Please enter your full name.");
        valid = false;
      } else {
        setFieldError(fields.name, "");
      }

      if (!emailPattern.test(fields.email.value.trim())) {
        setFieldError(fields.email, "Please enter a valid email address.");
        valid = false;
      } else {
        setFieldError(fields.email, "");
      }

      if (!fields.scope.value) {
        setFieldError(fields.scope, "Please select an inquiry type.");
        valid = false;
      } else {
        setFieldError(fields.scope, "");
      }

      if (fields.brief.value.trim().length < 15) {
        setFieldError(
          fields.brief,
          "Please share a brief note (at least 15 characters) about your property or land requirement."
        );
        valid = false;
      } else {
        setFieldError(fields.brief, "");
      }

      if (!fields.consent.checked) {
        setFieldError(
          fields.consent,
          "Please acknowledge our Privacy Policy to proceed."
        );
        valid = false;
      } else {
        setFieldError(fields.consent, "");
      }

      return valid;
    }

    Object.values(fields).forEach((el) => {
      if (!el || el === fields.honeypot) return;
      const evt = el.type === "checkbox" || el.tagName === "SELECT" ? "change" : "input";
      el.addEventListener(evt, () => {
        if (el.getAttribute("aria-invalid") === "true") validate();
      });
    });

    form.addEventListener("submit", async (event) => {
      event.preventDefault();

      if (fields.honeypot && fields.honeypot.value.trim() !== "") return;

      if (!validate()) {
        const firstInvalid = $("[aria-invalid='true']", form);
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const scopeText =
        fields.scope.options[fields.scope.selectedIndex]?.text ||
        fields.scope.value;

      const payload = {
        name: fields.name.value.trim(),
        organization: fields.organization.value.trim() || "Individual Buyer / Landowner",
        email: fields.email.value.trim(),
        scope: scopeText,
        brief: fields.brief.value.trim(),
        submittedAt: new Date().toISOString()
      };

      const formattedBrief = [
        `TO: ${SITE_CONFIG.companyName} (${SITE_CONFIG.contactEmail})`,
        `FROM: ${payload.name} <${payload.email}>`,
        `ENTITY / PROFILE: ${payload.organization}`,
        `INQUIRY TYPE: ${payload.scope}`,
        `---`,
        payload.brief
      ].join("\n");

      if (SITE_CONFIG.formEndpoint) {
        const submitBtn = $("button[type='submit']", form);
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = "SUBMITTING...";
        }

        try {
          const resp = await fetch(SITE_CONFIG.formEndpoint, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json"
            },
            body: JSON.stringify(payload)
          });
          if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
          showResult(formattedBrief, payload, true);
          form.reset();
        } catch (_err) {
          showResult(formattedBrief, payload, false);
        } finally {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = "REQUEST CONSULTATION BRIEF";
          }
        }
      } else {
        showResult(formattedBrief, payload, false);
      }
    });

    function showResult(formattedBrief, payload, sentViaApi) {
      if (!resultBox || !previewPre) return;
      const titleEl = $(".form-result-title", resultBox);
      if (titleEl) {
        titleEl.textContent = sentViaApi
          ? "INQUIRY DISPATCHED TO ASHIK ASSOCIATES"
          : "CONSULTATION BRIEF PREPARED — READY TO SEND";
      }
      previewPre.textContent = formattedBrief;

      if (mailtoLink) {
        const subject = encodeURIComponent(
          `[Property Inquiry] ${payload.scope} — ${payload.name}`
        );
        const body = encodeURIComponent(formattedBrief);
        mailtoLink.setAttribute(
          "href",
          `mailto:${SITE_CONFIG.contactEmail}?subject=${subject}&body=${body}`
        );
      }

      if (copyBriefBtn) {
        copyBriefBtn.onclick = () => {
          copyText(formattedBrief, "Consultation brief copied to clipboard");
        };
      }

      resultBox.classList.add("is-visible");
      resultBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  /* ------------------------------------------------------------------------
     9. Navigation Scrollspy
     ------------------------------------------------------------------------ */
  function initScrollSpy() {
    const navLinks = $$(".primary-nav .nav-link[href^='#']");
    if (!navLinks.length || !("IntersectionObserver" in window)) return;

    const sectionMap = new Map();
    navLinks.forEach((link) => {
      const id = link.getAttribute("href").slice(1);
      const section = document.getElementById(id);
      if (section) sectionMap.set(section, link);
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            navLinks.forEach((l) => l.classList.remove("is-active"));
            const active = sectionMap.get(entry.target);
            if (active) active.classList.add("is-active");
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    sectionMap.forEach((_link, section) => observer.observe(section));
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  document.addEventListener("DOMContentLoaded", () => {
    initDhakaClock();
    initMobileDrawer();
    initPortfolioFilter();
    initPropertyEstimator();
    initProcessStepper();
    initStatutoryModal();
    initCopyButtons();
    initInquiryForm();
    initScrollSpy();
  });
})();
