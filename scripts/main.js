/* ==========================================================================
   ASHIK ASSOCIATES — Production Client Script (Vanilla ES6+)
   Zero external runtime dependencies · Strict progressive enhancement
   ========================================================================== */

(function () {
  "use strict";

  /**
   * Central site configuration.
   * Update `contactEmail` or `formEndpoint` before production deployment.
   */
  const SITE_CONFIG = {
    companyName: "ASHIK ASSOCIATES",
    registrationNo: "C-187926/2022",
    incorporationDate: "11 May 2022",
    issueNo: "188088",
    issueDate: "15 May 2022",
    address: "53/1 West Jatrabari, Dhaka 1204, Bangladesh",
    contactEmail: "contact@ashikassociates.com",
    formEndpoint: "" // Optional HTTPS endpoint (e.g., Formspree or API route)
  };

  /* ------------------------------------------------------------------------
     Domain Data: Capabilities & Delivery Methodology
     ------------------------------------------------------------------------ */
  const CAPABILITIES = [
    {
      id: "mobile",
      index: "01",
      title: "Mobile & Cross-Platform Systems",
      subtitle: "Production Android & iOS applications built for reliability.",
      eyebrow: "CAPABILITY 01 / MOBILE ENGINEERING",
      summary:
        "End-to-end engineering of customer-facing and field-operations mobile software. Designed around deterministic state management, resilient offline caching, strict memory budgets, and compliant store distribution.",
      deliverables: [
        "Cross-platform iOS & Android codebases (Flutter / native bridges)",
        "Offline-first local persistence and background synchronization",
        "Biometric authentication, encrypted local storage & deep linking",
        "Automated CI/CD signing and Google Play / App Store release pipelines"
      ],
      stack: [
        "Flutter",
        "Dart",
        "Kotlin",
        "Swift",
        "SQLite / Drift",
        "REST & WebSockets",
        "Fastlane"
      ],
      cadence: "TYPICAL ENGAGEMENT: 8 – 16 WEEKS · MILESTONE DELIVERY"
    },
    {
      id: "web",
      index: "02",
      title: "Web Platforms & API Engineering",
      subtitle: "Structured web applications, internal portals & backend services.",
      eyebrow: "CAPABILITY 02 / PLATFORM & API ARCHITECTURE",
      summary:
        "Maintainable web platforms and backend services engineered with clear domain boundaries, relational data integrity, and predictable latency under real operating load.",
      deliverables: [
        "Versioned RESTful & GraphQL API services with OpenAPI documentation",
        "Role-based access control (RBAC) administrative dashboards",
        "Relational schema design, migrations & query performance tuning",
        "Audit logging, webhook reliability & external partner integrations"
      ],
      stack: [
        "TypeScript",
        "Node.js",
        "Python",
        "PostgreSQL",
        "Redis",
        "HTML5 / CSS3",
        "Docker & Linux"
      ],
      cadence: "TYPICAL ENGAGEMENT: 6 – 14 WEEKS · FIXED OR PHASED SCOPE"
    },
    {
      id: "operations",
      index: "03",
      title: "Enterprise Operations & Commerce Tooling",
      subtitle: "Digitizing inventory, billing, dispatch & reconciliation workflows.",
      eyebrow: "CAPABILITY 03 / OPERATIONAL DIGITIZATION",
      summary:
        "Custom operational software replacing fragmented spreadsheets and manual ledgers for distribution networks, service firms, and commercial operators across Bangladesh and regional markets.",
      deliverables: [
        "Multi-branch inventory, stock transfer & supplier ledger modules",
        "Automated invoicing, VAT/tax calculation rules & receipt generation",
        "Local payment gateway integration and settlement reconciliation",
        "Exportable statutory financial reports (PDF, CSV & XLSX)"
      ],
      stack: [
        "PostgreSQL",
        "Flutter Web/Mobile",
        "REST APIs",
        "Payment Gateways",
        "PDF Generation",
        "Scheduled Workers"
      ],
      cadence: "TYPICAL ENGAGEMENT: 10 – 20 WEEKS · PHASED ROLLOUT"
    },
    {
      id: "advisory",
      index: "04",
      title: "Technical Advisory & Codebase Audits",
      subtitle: "Architecture review, remediation & release readiness.",
      eyebrow: "CAPABILITY 04 / ADVISORY & REMEDIATION",
      summary:
        "Independent technical inspection for organizations inheriting stalled codebases, preparing for commercial scale, or aligning software systems with institutional security and operational requirements.",
      deliverables: [
        "Full-stack architecture audit & dependency risk assessment",
        "Database bottleneck profiling and crash-rate stabilization",
        "Deployment automation, staging parity & backup verification",
        "Engineering documentation, handover runbooks & team mentoring"
      ],
      stack: [
        "Static Analysis",
        "Load Testing",
        "OWASP Verification",
        "PostgreSQL Explain",
        "GitHub Actions",
        "Observability"
      ],
      cadence: "TYPICAL ENGAGEMENT: 2 – 4 WEEKS AUDIT · ONGOING RETAINER"
    }
  ];

  const METHODOLOGY_PHASES = [
    {
      id: "specification",
      num: "Phase 01",
      name: "Specification",
      title: "Operational Discovery & Technical Specification",
      copy:
        "Every engagement begins by mapping actual operational rules, user roles, edge cases, and failure modes before writing application code. Scope boundaries and acceptance criteria are documented in plain language.",
      checkpoints: [
        {
          code: "01.A",
          text: "Stakeholder workflow mapping and constraint identification"
        },
        {
          code: "01.B",
          text: "Canonical data model & entity-relationship blueprint"
        },
        {
          code: "01.C",
          text: "Fixed milestone schedule with explicit non-goals and assumptions"
        }
      ],
      artifacts: [
        { name: "System Requirements Specification", format: "Markdown / PDF" },
        { name: "Entity-Relationship Schema", format: "SQL / Diagram" },
        { name: "API Contract Draft", format: "OpenAPI 3.1" },
        { name: "Milestone Acceptance Ledger", format: "Signed Scope" }
      ]
    },
    {
      id: "architecture",
      num: "Phase 02",
      name: "Architecture",
      title: "System Design & Interface Prototyping",
      copy:
        "We establish infrastructure boundaries, authentication models, and interface wireframes early so critical trade-offs—such as offline synchronization or payment idempotency—are verified before full buildout.",
      checkpoints: [
        {
          code: "02.A",
          text: "Authentication, session security & permission matrix design"
        },
        {
          code: "02.B",
          text: "Wireframe verification covering edge states and empty/error views"
        },
        {
          code: "02.C",
          text: "Automated staging environment & CI build pipeline initialization"
        }
      ],
      artifacts: [
        { name: "Architecture Decision Records", format: "ADR Docs" },
        { name: "RBAC Permission Matrix", format: "Specification" },
        { name: "UI Component Inventory", format: "Interactive Spec" },
        { name: "Staging Pipeline", format: "Automated CI" }
      ]
    },
    {
      id: "implementation",
      num: "Phase 03",
      name: "Implementation & QA",
      title: "Incremental Engineering & Verification",
      copy:
        "Code is delivered in inspectable two-week increments deployed directly to staging. Critical business logic—billing calculations, state transitions, and access checks—is backed by automated tests.",
      checkpoints: [
        {
          code: "03.A",
          text: "Strict code review, linting & static type verification on every merge"
        },
        {
          code: "03.B",
          text: "Unit & integration test coverage on financial and permission flows"
        },
        {
          code: "03.C",
          text: "Cross-device viewport, accessibility & low-bandwidth field testing"
        }
      ],
      artifacts: [
        { name: "Version-Controlled Repository", format: "Clean Git History" },
        { name: "Automated Test Report", format: "CI Verification" },
        { name: "Bi-Weekly Staging Builds", format: "Live Preview" },
        { name: "Security Checklist Review", format: "OWASP Baseline" }
      ]
    },
    {
      id: "stewardship",
      num: "Phase 04",
      name: "Release & Stewardship",
      title: "Production Cutover, Handover & Continuity",
      copy:
        "Launch is treated as an engineering operation—not an abrupt handoff. We verify database backups, monitor early telemetry, deliver operator runbooks, and remain available for structured long-term stewardship.",
      checkpoints: [
        {
          code: "04.A",
          text: "Zero-downtime release checklist, SSL/DNS audit & backup restore test"
        },
        {
          code: "04.B",
          text: "Structured logging, error alerting & uptime probes active on day one"
        },
        {
          code: "04.C",
          text: "Complete source ownership transfer & operator training session"
        }
      ],
      artifacts: [
        { name: "Production Operations Runbook", format: "Documentation" },
        { name: "Disaster Recovery & Backup Plan", format: "Verified Procedure" },
        { name: "Source & Credential Custody Pack", format: "Client Owned" },
        { name: "Post-Launch Stabilization Window", format: "SLA Support" }
      ]
    }
  ];

  /* ------------------------------------------------------------------------
     Utility Helpers
     ------------------------------------------------------------------------ */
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
     1. Monochrome Polarity Switcher (Light / Dark)
     ------------------------------------------------------------------------ */
  function initThemeToggle() {
    const toggleBtn = $("#theme-toggle");
    const themeLabel = $("#theme-label");
    const root = document.documentElement;
    const STORAGE_KEY = "aa-monochrome-polarity";

    function applyTheme(theme) {
      if (theme === "dark") {
        root.setAttribute("data-theme", "dark");
        if (toggleBtn) toggleBtn.setAttribute("aria-pressed", "true");
        if (themeLabel) themeLabel.textContent = "POLARITY: DARK";
      } else {
        root.removeAttribute("data-theme");
        if (toggleBtn) toggleBtn.setAttribute("aria-pressed", "false");
        if (themeLabel) themeLabel.textContent = "POLARITY: LIGHT";
      }
    }

    let saved = null;
    try {
      saved = window.localStorage.getItem(STORAGE_KEY);
    } catch (_e) {
      saved = null;
    }

    applyTheme(saved === "dark" ? "dark" : "light");

    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        const next =
          root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        applyTheme(next);
        try {
          window.localStorage.setItem(STORAGE_KEY, next);
        } catch (_e) {
          /* Ignore storage unavailability */
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     2. Live Dhaka Standard Time Clock (Asia/Dhaka, UTC+6)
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
     3. Mobile Navigation Drawer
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
     4. Interactive Capabilities Ledger
     ------------------------------------------------------------------------ */
  function initCapabilitiesLedger() {
    const tabList = $("#capabilities-tablist");
    const panel = $("#capability-detail-panel");
    if (!tabList || !panel) return;

    const tabs = $$("[data-capability-id]", tabList);

    function renderCapability(id) {
      const cap =
        CAPABILITIES.find((item) => item.id === id) || CAPABILITIES[0];

      tabs.forEach((tab) => {
        const active = tab.getAttribute("data-capability-id") === cap.id;
        tab.classList.toggle("is-active", active);
        tab.setAttribute("aria-selected", active ? "true" : "false");
        tab.setAttribute("tabindex", active ? "0" : "-1");
      });

      const deliverableMarkup = cap.deliverables
        .map((item) => `<li>${escapeHtml(item)}</li>`)
        .join("");

      const stackMarkup = cap.stack
        .map((tech) => `<span class="stack-tag">${escapeHtml(tech)}</span>`)
        .join("");

      panel.innerHTML = `
        <div>
          <div class="capability-detail-head">
            <span class="eyebrow">${escapeHtml(cap.eyebrow)}</span>
            <h3 class="capability-detail-title">${escapeHtml(cap.title)}</h3>
            <p class="capability-detail-desc">${escapeHtml(cap.summary)}</p>
          </div>
        </div>
        <div class="capability-specs">
          <div>
            <h4 class="spec-block-label">Core Deliverables</h4>
            <ul class="spec-list">${deliverableMarkup}</ul>
          </div>
          <div>
            <h4 class="spec-block-label">Primary Stack &amp; Standards</h4>
            <div class="stack-tags">${stackMarkup}</div>
          </div>
        </div>
        <div class="capability-detail-foot">
          <span class="delivery-meta">${escapeHtml(cap.cadence)}</span>
          <a class="btn btn-secondary" href="#contact" data-prefill-scope="${escapeHtml(cap.title)}">
            Discuss This Scope
            <svg class="icon-arrow" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" stroke-width="1.5"/>
            </svg>
          </a>
        </div>
      `;

      const scopeBtn = $("[data-prefill-scope]", panel);
      if (scopeBtn) {
        scopeBtn.addEventListener("click", () => {
          const select = $("#inquiry-scope");
          if (select) {
            const match = Array.from(select.options).find(
              (opt) => opt.value === cap.id
            );
            if (match) select.value = cap.id;
          }
        });
      }
    }

    tabs.forEach((tab, idx) => {
      tab.addEventListener("click", () => {
        renderCapability(tab.getAttribute("data-capability-id"));
      });

      tab.addEventListener("keydown", (event) => {
        let nextIndex = null;
        if (event.key === "ArrowDown" || event.key === "ArrowRight") {
          nextIndex = (idx + 1) % tabs.length;
        } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
          nextIndex = (idx - 1 + tabs.length) % tabs.length;
        } else if (event.key === "Home") {
          nextIndex = 0;
        } else if (event.key === "End") {
          nextIndex = tabs.length - 1;
        }
        if (nextIndex !== null) {
          event.preventDefault();
          const target = tabs[nextIndex];
          target.focus();
          renderCapability(target.getAttribute("data-capability-id"));
        }
      });
    });

    renderCapability(CAPABILITIES[0].id);
  }

  /* ------------------------------------------------------------------------
     5. Interactive Methodology Stepper
     ------------------------------------------------------------------------ */
  function initMethodologyStepper() {
    const tabList = $("#methodology-tablist");
    const panel = $("#methodology-panel");
    if (!tabList || !panel) return;

    const tabs = $$("[data-phase-id]", tabList);

    function renderPhase(id) {
      const phase =
        METHODOLOGY_PHASES.find((item) => item.id === id) ||
        METHODOLOGY_PHASES[0];

      tabs.forEach((tab) => {
        const active = tab.getAttribute("data-phase-id") === phase.id;
        tab.classList.toggle("is-active", active);
        tab.setAttribute("aria-selected", active ? "true" : "false");
        tab.setAttribute("tabindex", active ? "0" : "-1");
      });

      const checkpointsHtml = phase.checkpoints
        .map(
          (cp) =>
            `<li><code>${escapeHtml(cp.code)}</code><span>${escapeHtml(cp.text)}</span></li>`
        )
        .join("");

      const artifactsHtml = phase.artifacts
        .map(
          (art) =>
            `<li><span>${escapeHtml(art.name)}</span><span class="artifact-format">${escapeHtml(art.format)}</span></li>`
        )
        .join("");

      panel.innerHTML = `
        <div>
          <span class="eyebrow">${escapeHtml(phase.num)}</span>
          <h3 class="phase-panel-title">${escapeHtml(phase.title)}</h3>
          <p class="phase-panel-copy">${escapeHtml(phase.copy)}</p>
          <ul class="phase-checkpoints">${checkpointsHtml}</ul>
        </div>
        <div class="artifact-box">
          <div>
            <h4 class="spec-block-label">Verified Phase Artifacts</h4>
            <ul class="artifact-list">${artifactsHtml}</ul>
          </div>
          <div class="delivery-meta">
            ALL ARTIFACTS ARCHIVED IN VERSIONED CLIENT REPOSITORIES
          </div>
        </div>
      `;
    }

    tabs.forEach((tab, idx) => {
      tab.addEventListener("click", () => {
        renderPhase(tab.getAttribute("data-phase-id"));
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
          renderPhase(target.getAttribute("data-phase-id"));
        }
      });
    });

    renderPhase(METHODOLOGY_PHASES[0].id);
  }

  /* ------------------------------------------------------------------------
     6. Representative System Architectures Accordion
     ------------------------------------------------------------------------ */
  function initArchitectureAccordions() {
    const items = $$(".arch-item");
    if (!items.length) return;

    items.forEach((item) => {
      const btn = $(".arch-summary", item);
      const icon = $(".arch-toggle-icon", item);
      if (!btn) return;

      btn.addEventListener("click", () => {
        const isOpen = item.classList.toggle("is-open");
        btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
        if (icon) icon.textContent = isOpen ? "−" : "+";
      });
    });
  }

  /* ------------------------------------------------------------------------
     7. Statutory Record Modal (Governance Section)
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
      printBtn.addEventListener("click", () => {
        window.print();
      });
    }

    backdrop.addEventListener("click", (event) => {
      if (event.target === backdrop) {
        closeModal();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && backdrop.classList.contains("is-open")) {
        closeModal();
      }
    });
  }

  /* ------------------------------------------------------------------------
     8. Copy Actions (Address, Email, Registration No.)
     ------------------------------------------------------------------------ */
  function initCopyButtons() {
    $$("[data-copy]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const value = btn.getAttribute("data-copy");
        const label = btn.getAttribute("data-copy-label") || "Copied";
        if (value) {
          copyText(value, label);
        }
      });
    });

    $$("[data-email-link]").forEach((link) => {
      link.textContent = SITE_CONFIG.contactEmail;
      link.setAttribute("href", `mailto:${SITE_CONFIG.contactEmail}`);
    });
  }

  /* ------------------------------------------------------------------------
     9. Project Inquiry Form Validation & Submission Handler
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

      const nameVal = fields.name.value.trim();
      if (nameVal.length < 2) {
        setFieldError(fields.name, "Please enter your full name.");
        valid = false;
      } else {
        setFieldError(fields.name, "");
      }

      const emailVal = fields.email.value.trim();
      if (!emailPattern.test(emailVal)) {
        setFieldError(fields.email, "Please enter a valid work email address.");
        valid = false;
      } else {
        setFieldError(fields.email, "");
      }

      if (!fields.scope.value) {
        setFieldError(fields.scope, "Please select an engagement scope.");
        valid = false;
      } else {
        setFieldError(fields.scope, "");
      }

      const briefVal = fields.brief.value.trim();
      if (briefVal.length < 20) {
        setFieldError(
          fields.brief,
          "Provide at least 20 characters describing your system requirements."
        );
        valid = false;
      } else {
        setFieldError(fields.brief, "");
      }

      if (!fields.consent.checked) {
        setFieldError(
          fields.consent,
          "Please acknowledge the Privacy Policy before continuing."
        );
        valid = false;
      } else {
        setFieldError(fields.consent, "");
      }

      return valid;
    }

    Object.values(fields).forEach((el) => {
      if (!el || el === fields.honeypot) return;
      const eventName = el.type === "checkbox" || el.tagName === "SELECT" ? "change" : "input";
      el.addEventListener(eventName, () => {
        if (el.getAttribute("aria-invalid") === "true") {
          validate();
        }
      });
    });

    form.addEventListener("submit", async (event) => {
      event.preventDefault();

      // Silent trap for automated bots
      if (fields.honeypot && fields.honeypot.value.trim() !== "") {
        return;
      }

      if (!validate()) {
        const firstInvalid = $("[aria-invalid='true']", form);
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const selectedScopeLabel =
        fields.scope.options[fields.scope.selectedIndex]?.text ||
        fields.scope.value;

      const payload = {
        name: fields.name.value.trim(),
        organization: fields.organization.value.trim() || "Not specified",
        email: fields.email.value.trim(),
        scope: selectedScopeLabel,
        brief: fields.brief.value.trim(),
        submittedAt: new Date().toISOString()
      };

      const formattedBrief = [
        `TO: ${SITE_CONFIG.companyName} (${SITE_CONFIG.contactEmail})`,
        `FROM: ${payload.name} <${payload.email}>`,
        `ORGANIZATION: ${payload.organization}`,
        `ENGAGEMENT SCOPE: ${payload.scope}`,
        `---`,
        payload.brief
      ].join("\n");

      if (SITE_CONFIG.formEndpoint) {
        const submitBtn = $("button[type='submit']", form);
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = "TRANSMITTING...";
        }

        try {
          const response = await fetch(SITE_CONFIG.formEndpoint, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json"
            },
            body: JSON.stringify(payload)
          });

          if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
          }

          showResult(formattedBrief, payload, true);
          form.reset();
        } catch (_err) {
          showResult(formattedBrief, payload, false);
        } finally {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = "PREPARE INQUIRY BRIEF";
          }
        }
      } else {
        showResult(formattedBrief, payload, false);
      }
    });

    function showResult(formattedBrief, payload, sentViaApi) {
      if (!resultBox || !previewPre) return;
      const heading = $(".form-result-title", resultBox);
      if (heading) {
        heading.textContent = sentViaApi
          ? "INQUIRY DISPATCHED TO ASHIK ASSOCIATES"
          : "STRUCTURED INQUIRY BRIEF PREPARED — READY TO DISPATCH";
      }

      previewPre.textContent = formattedBrief;

      if (mailtoLink) {
        const subject = encodeURIComponent(
          `[Project Inquiry] ${payload.scope} — ${payload.organization}`
        );
        const body = encodeURIComponent(formattedBrief);
        mailtoLink.setAttribute(
          "href",
          `mailto:${SITE_CONFIG.contactEmail}?subject=${subject}&body=${body}`
        );
      }

      if (copyBriefBtn) {
        copyBriefBtn.onclick = () => {
          copyText(formattedBrief, "Inquiry brief copied to clipboard");
        };
      }

      resultBox.classList.add("is-visible");
      resultBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  /* ------------------------------------------------------------------------
     10. Navigation Scrollspy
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
            const activeLink = sectionMap.get(entry.target);
            if (activeLink) activeLink.classList.add("is-active");
          }
        });
      },
      {
        rootMargin: "-35% 0px -55% 0px",
        threshold: 0
      }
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

  /* ------------------------------------------------------------------------
     Bootstrap
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    initThemeToggle();
    initDhakaClock();
    initMobileDrawer();
    initCapabilitiesLedger();
    initMethodologyStepper();
    initArchitectureAccordions();
    initStatutoryModal();
    initCopyButtons();
    initInquiryForm();
    initScrollSpy();
  });
})();

