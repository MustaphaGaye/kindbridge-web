/* ==========================================================================
   KindBridge — Dashboard Controller (Beneficiary & Volunteer Views)
   ========================================================================== */

(function () {
  "use strict";

  const role = document.body.getAttribute("data-dashboard-role"); // "beneficiary" | "volunteer"
  const isVolunteer = role === "volunteer";
  const items = isVolunteer
    ? window.SULAM_DATA.volunteerActivities
    : window.SULAM_DATA.beneficiaryRequests;

  let currentUser = window.SULAM_DATA.getSession(role);
  let activeCategory = "all";
  let activeStatus = "all";
  let lastTrigger = null;

  /* ---------------- Safe HTML Escape ---------------- */
  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* ---------------- Profile Display Sync ---------------- */
  function renderProfile() {
    const initials = window.SULAM_DATA.getInitials(currentUser.fullName);
    const firstName = window.SULAM_DATA.getFirstName(currentUser.fullName);

    // Friendly greeting matches Figma note ("Welcome back, Aina" for default Nur Aina Rahman)
    const displayFirst =
      isVolunteer && currentUser.fullName === "Nur Aina Rahman" ? "Aina" : firstName;

    document.getElementById("welcome-heading").textContent = `Welcome back, ${displayFirst}`;
    document.getElementById("topbar-avatar").textContent = initials;
    document.getElementById("topbar-name").textContent = currentUser.fullName;
    document.getElementById("card-avatar").textContent = initials;
    document.getElementById("card-name").textContent = currentUser.fullName;
    document.getElementById("card-email").textContent = currentUser.email;

    const phoneEl = document.getElementById("card-phone");
    const phoneVal = (currentUser.phone || "").trim();
    if (!phoneVal || phoneVal.toLowerCase() === "not provided") {
      phoneEl.innerHTML = `<button type="button" class="inline-prompt-btn" data-open-profile data-focus-field="profile-phone-input">Add phone</button>`;
    } else {
      phoneEl.textContent = phoneVal;
    }

    const locEl = document.getElementById("card-location");
    const locVal = (currentUser.location || "").trim();
    if (!locVal || locVal.toLowerCase() === "not provided") {
      locEl.innerHTML = `<button type="button" class="inline-prompt-btn" data-open-profile data-focus-field="profile-location-input">Add location</button>`;
    } else {
      locEl.textContent = locVal;
    }
  }

  /* ---------------- Next Up Session Callout (Volunteer View) ---------------- */
  function renderNextUp() {
    const callout = document.getElementById("next-session-callout");
    if (!callout || !isVolunteer) return;

    const upcoming = items
      .filter((i) => i.statusKey === "upcoming")
      .slice()
      .sort((a, b) => (Date.parse(a.date) || 0) - (Date.parse(b.date) || 0));

    if (upcoming.length === 0) {
      callout.hidden = true;
      return;
    }

    const nextItem = upcoming[0];
    document.getElementById("next-up-title").textContent = nextItem.title;
    document.getElementById("next-up-meta").textContent =
      `${nextItem.date} · ${nextItem.time} · ${nextItem.location}`;

    const actionBtn = document.getElementById("next-up-action");
    actionBtn.onclick = () => openDetailModal(nextItem.id, actionBtn);
    callout.hidden = false;
  }

  /* ---------------- Summary Stats ---------------- */
  function renderStats() {
    if (isVolunteer) {
      const upcoming = items.filter((i) => i.statusKey === "upcoming").length;
      const completed = items.filter((i) => i.statusKey === "completed").length;
      const totalHours = items.reduce((sum, i) => sum + (Number(i.hours) || 0), 0);
      document.getElementById("stat-1-value").textContent = String(upcoming);
      document.getElementById("stat-2-value").textContent = String(completed);
      document.getElementById("stat-3-value").textContent = String(totalHours);
    } else {
      const submitted = items.length;
      const review = items.filter((i) => i.statusKey === "review").length;
      const approved = items.filter((i) => i.statusKey === "approved").length;
      document.getElementById("stat-1-value").textContent = String(submitted);
      document.getElementById("stat-2-value").textContent = String(review);
      document.getElementById("stat-3-value").textContent = String(approved);
    }
  }

  /* ---------------- Table + Mobile Cards Rendering ---------------- */
  function getFilteredItems() {
    return items.filter((item) => {
      const catOk = activeCategory === "all" || item.categoryKey === activeCategory;
      const statusOk = activeStatus === "all" || item.statusKey === activeStatus;
      return catOk && statusOk;
    });
  }

  function renderItems() {
    const filtered = getFilteredItems();
    const tbody = document.getElementById("items-table-body");
    const mobileList = document.getElementById("items-mobile-cards");
    const emptyEl = document.getElementById("items-empty");
    const countEl = document.getElementById("results-count");

    countEl.textContent = `${filtered.length} ${filtered.length === 1 ? "item" : "items"}`;

    if (filtered.length === 0) {
      tbody.innerHTML = "";
      mobileList.innerHTML = "";
      emptyEl.hidden = false;
      return;
    }

    emptyEl.hidden = true;

    tbody.innerHTML = filtered
      .map((item) => {
        const dateVal = isVolunteer ? item.date : item.submittedDate;
        const subText = isVolunteer ? `${item.hours} hrs · ${item.time}` : item.id;
        return `
          <tr>
            <td>
              <span class="cell-title">${escapeHtml(item.title)}</span>
              <span class="cell-sub">${escapeHtml(subText)}</span>
            </td>
            <td><span class="badge badge--${escapeHtml(item.categoryKey)}">${escapeHtml(item.category)}</span></td>
            <td>${escapeHtml(dateVal)}</td>
            <td><span class="badge badge--${escapeHtml(item.statusKey)}">${escapeHtml(item.status)}</span></td>
            <td>
              <button type="button" class="btn btn--outline btn--sm" data-view-item="${escapeHtml(item.id)}">
                View Details
              </button>
            </td>
          </tr>
        `;
      })
      .join("");

    // Mobile stacked cards (date / title / status prominently ordered, zero horizontal scroll)
    mobileList.innerHTML = filtered
      .map((item) => {
        const dateVal = isVolunteer ? item.date : item.submittedDate;
        return `
          <article class="item-card">
            <div class="item-card__top">
              <h3 class="item-card__title">${escapeHtml(item.title)}</h3>
              <span class="badge badge--${escapeHtml(item.statusKey)}">${escapeHtml(item.status)}</span>
            </div>
            <div class="item-card__meta">
              <span class="badge badge--${escapeHtml(item.categoryKey)}">${escapeHtml(item.category)}</span>
              <span>${escapeHtml(dateVal)}</span>
              ${isVolunteer ? `<span>${escapeHtml(item.hours)} hrs</span>` : `<span>${escapeHtml(item.id)}</span>`}
            </div>
            <button type="button" class="btn btn--outline btn--sm btn--block" data-view-item="${escapeHtml(item.id)}">
              View Details
            </button>
          </article>
        `;
      })
      .join("");

    // Bind detail triggers
    document.querySelectorAll("[data-view-item]").forEach((btn) => {
      btn.addEventListener("click", () => openDetailModal(btn.getAttribute("data-view-item"), btn));
    });
  }

  /* ---------------- Filter Controls ---------------- */
  document.querySelectorAll("[data-filter-category]").forEach((pill) => {
    pill.addEventListener("click", () => {
      activeCategory = pill.getAttribute("data-filter-category");
      document.querySelectorAll("[data-filter-category]").forEach((p) => {
        p.setAttribute("aria-pressed", String(p === pill));
      });
      renderItems();
    });
  });

  document.getElementById("status-filter").addEventListener("change", (event) => {
    activeStatus = event.target.value;
    renderItems();
  });

  /* ---------------- HTML5 Canvas Summary Chart (Grouped) ---------------- */
  function drawCanvasChart() {
    const canvas = document.getElementById("summary-canvas");
    const legendEl = document.getElementById("chart-legend");
    const summaryEl = document.getElementById("chart-summary-text");
    if (!canvas || !canvas.getContext) return;

    const eduCount = items.filter((i) => i.categoryKey === "education").length;
    const sportsCount = items.filter((i) => i.categoryKey === "sports").length;

    const groups = isVolunteer
      ? [
          {
            title: "By Focus Area",
            entries: [
              { label: "Education", value: eduCount, color: "#1E88E5" },
              { label: "Sports", value: sportsCount, color: "#4CAF50" }
            ]
          },
          {
            title: "By Status",
            entries: [
              {
                label: "Upcoming",
                value: items.filter((i) => i.statusKey === "upcoming").length,
                color: "#1565C0"
              },
              {
                label: "Completed",
                value: items.filter((i) => i.statusKey === "completed").length,
                color: "#607D8B"
              }
            ]
          }
        ]
      : [
          {
            title: "By Focus Area",
            entries: [
              { label: "Education", value: eduCount, color: "#1E88E5" },
              { label: "Sports", value: sportsCount, color: "#4CAF50" }
            ]
          },
          {
            title: "By Status",
            entries: [
              {
                label: "Under Rev.",
                value: items.filter((i) => i.statusKey === "review").length,
                color: "#1565C0"
              },
              {
                label: "Approved",
                value: items.filter((i) => i.statusKey === "approved").length,
                color: "#2E7D32"
              }
            ]
          }
        ];

    const allSeries = groups.flatMap((g) => g.entries);

    // HiDPI scaling so bars & text stay sharp on Retina/desktop displays
    const dpr = window.devicePixelRatio || 1;
    const cssWidth = Math.max(240, canvas.parentElement.clientWidth || 300);
    const cssHeight = 236;
    canvas.width = Math.round(cssWidth * dpr);
    canvas.height = Math.round(cssHeight * dpr);
    canvas.style.width = `${cssWidth}px`;
    canvas.style.height = `${cssHeight}px`;

    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, cssWidth, cssHeight);

    const padLeft = 82;
    const padRight = 32;
    const headingHeight = 20;
    const barHeight = 26;
    const rowGap = 12;
    const groupGap = 18;
    const maxVal = Math.max(1, ...allSeries.map((s) => s.value));
    const maxBarW = Math.max(60, cssWidth - padLeft - padRight);

    let y = 10;
    ctx.textBaseline = "middle";

    groups.forEach((group, groupIdx) => {
      // Group subheading
      ctx.font = "700 11px Inter, Open Sans, system-ui, sans-serif";
      ctx.fillStyle = "#525B65";
      ctx.textAlign = "left";
      ctx.fillText(group.title.toUpperCase(), 4, y + headingHeight / 2);
      y += headingHeight + 6;

      // Group rows
      ctx.font = "600 12px Inter, Open Sans, system-ui, sans-serif";
      group.entries.forEach((entry) => {
        const centerY = y + barHeight / 2;

        // Label
        ctx.fillStyle = "#212121";
        ctx.textAlign = "right";
        ctx.fillText(entry.label, padLeft - 10, centerY);

        // Track
        ctx.fillStyle = "#ECEFF1";
        ctx.beginPath();
        if (ctx.roundRect) {
          ctx.roundRect(padLeft, y, maxBarW, barHeight, 6);
        } else {
          ctx.rect(padLeft, y, maxBarW, barHeight);
        }
        ctx.fill();

        // Bar
        const w = (entry.value / maxVal) * maxBarW;
        ctx.fillStyle = entry.color;
        ctx.beginPath();
        if (ctx.roundRect) {
          ctx.roundRect(padLeft, y, Math.max(8, w), barHeight, 6);
        } else {
          ctx.rect(padLeft, y, Math.max(8, w), barHeight);
        }
        ctx.fill();

        // Value text
        ctx.fillStyle = "#212121";
        ctx.textAlign = "left";
        ctx.fillText(String(entry.value), padLeft + maxBarW + 8, centerY);

        y += barHeight + rowGap;
      });

      if (groupIdx < groups.length - 1) {
        y += groupGap - rowGap + 2;
      }
    });

    // Accessible grouped legend + plain-text summary (never colour alone)
    if (legendEl.classList.contains("chart-legend-groups")) {
      legendEl.innerHTML = groups
        .map(
          (g) => `
            <div class="chart-legend-group">
              <p class="chart-legend-group__title">${escapeHtml(g.title)}</p>
              <ul class="chart-legend">
                ${g.entries
                  .map(
                    (s) =>
                      `<li><span class="legend-swatch" style="background:${s.color}" aria-hidden="true"></span>${escapeHtml(s.label)}: <strong>${s.value}</strong></li>`
                  )
                  .join("")}
              </ul>
            </div>
          `
        )
        .join("");
    } else {
      legendEl.innerHTML = allSeries
        .map(
          (s) =>
            `<li><span class="legend-swatch" style="background:${s.color}" aria-hidden="true"></span>${escapeHtml(s.label)}: <strong>${s.value}</strong></li>`
        )
        .join("");
    }

    summaryEl.textContent = isVolunteer
      ? `Summary: ${eduCount} Education Support and ${sportsCount} Sports Support activities.`
      : `Summary: ${eduCount} Education Support and ${sportsCount} Sports Support requests.`;
  }

  /* ---------------- Modal Helpers ---------------- */
  function openModal(id, trigger) {
    const modal = document.getElementById(id);
    if (!modal) return;
    lastTrigger = trigger || null;
    modal.hidden = false;
    const focusable = modal.querySelector("button, input, select, a");
    if (focusable) focusable.focus();
  }

  function closeModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.hidden = true;
    if (lastTrigger) lastTrigger.focus();
  }

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => closeModal(btn.getAttribute("data-close-modal")));
  });

  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (event) => {
      if (event.target === backdrop) closeModal(backdrop.id);
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      document.querySelectorAll(".modal-backdrop:not([hidden])").forEach((m) => closeModal(m.id));
    }
  });

  /* ---------------- Detail Modal ---------------- */
  function openDetailModal(itemId, trigger) {
    const item = items.find((i) => i.id === itemId);
    if (!item) return;

    document.getElementById("detail-modal-title").textContent = item.title;
    const dl = document.getElementById("detail-modal-content");

    if (isVolunteer) {
      dl.innerHTML = `
        <div class="detail-list__row"><dt>Reference ID</dt><dd>${escapeHtml(item.id)}</dd></div>
        <div class="detail-list__row"><dt>Focus Area</dt><dd><span class="badge badge--${escapeHtml(item.categoryKey)}">${escapeHtml(item.category)}</span></dd></div>
        <div class="detail-list__row"><dt>Status</dt><dd><span class="badge badge--${escapeHtml(item.statusKey)}">${escapeHtml(item.status)}</span></dd></div>
        <div class="detail-list__row"><dt>Date &amp; Time</dt><dd>${escapeHtml(item.date)} &middot; ${escapeHtml(item.time)}</dd></div>
        <div class="detail-list__row"><dt>Duration</dt><dd>${escapeHtml(item.hours)} hours</dd></div>
        <div class="detail-list__row"><dt>Location</dt><dd>${escapeHtml(item.location)}</dd></div>
        <div class="detail-list__row"><dt>Summary</dt><dd>${escapeHtml(item.summary)}</dd></div>
        <div class="detail-list__row"><dt>Next Step</dt><dd>${escapeHtml(item.notes)}</dd></div>
      `;
    } else {
      dl.innerHTML = `
        <div class="detail-list__row"><dt>Reference ID</dt><dd>${escapeHtml(item.id)}</dd></div>
        <div class="detail-list__row"><dt>Focus Area</dt><dd><span class="badge badge--${escapeHtml(item.categoryKey)}">${escapeHtml(item.category)}</span></dd></div>
        <div class="detail-list__row"><dt>Status</dt><dd><span class="badge badge--${escapeHtml(item.statusKey)}">${escapeHtml(item.status)}</span></dd></div>
        <div class="detail-list__row"><dt>Submitted</dt><dd>${escapeHtml(item.submittedDate)}</dd></div>
        <div class="detail-list__row"><dt>Summary</dt><dd>${escapeHtml(item.summary)}</dd></div>
        <div class="detail-list__row"><dt>Next Step</dt><dd>${escapeHtml(item.nextStep)}</dd></div>
      `;
    }

    openModal("detail-modal", trigger);
  }

  /* ---------------- Helper: Close Mobile Menu ---------------- */
  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  function closeMobileMenu() {
    if (menuToggle && mobileMenu && mobileMenu.classList.contains("is-open")) {
      mobileMenu.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    }
  }

  /* ---------------- Profile Modal (delegated for inline prompts) ---------------- */
  document.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-open-profile]");
    if (!btn) return;
    closeMobileMenu();
    document.getElementById("profile-name-input").value = currentUser.fullName;
    document.getElementById("profile-email-input").value = currentUser.email;
    document.getElementById("profile-phone-input").value =
      currentUser.phone && currentUser.phone.toLowerCase() !== "not provided"
        ? currentUser.phone
        : "";
    document.getElementById("profile-location-input").value =
      currentUser.location && currentUser.location.toLowerCase() !== "not provided"
        ? currentUser.location
        : "";
    document.getElementById("profile-feedback").hidden = true;
    openModal("profile-modal", btn);

    const focusFieldId = btn.getAttribute("data-focus-field");
    if (focusFieldId) {
      const targetInput = document.getElementById(focusFieldId);
      if (targetInput) targetInput.focus();
    }
  });

  /* ---------------- Dismissible Sample Data Badge ---------------- */
  const sampleBadge = document.getElementById("sample-data-badge");
  const dismissBadgeBtn = document.getElementById("dismiss-sample-badge");
  if (sampleBadge && dismissBadgeBtn) {
    try {
      if (sessionStorage.getItem("kindbridge_sample_badge_dismissed") === "1") {
        sampleBadge.hidden = true;
      }
    } catch (_) {
      // Ignore storage errors
    }
    dismissBadgeBtn.addEventListener("click", () => {
      sampleBadge.hidden = true;
      try {
        sessionStorage.setItem("kindbridge_sample_badge_dismissed", "1");
      } catch (_) {
        // Ignore storage errors
      }
    });
  }

  /* ---------------- Role Preview Modal ---------------- */
  document.querySelectorAll("[data-open-role-preview]").forEach((btn) => {
    btn.addEventListener("click", () => {
      closeMobileMenu();
      openModal("role-preview-modal", btn);
    });
  });

  document.querySelectorAll("[data-switch-role]").forEach((link) => {
    link.addEventListener("click", () => {
      const targetRole = link.getAttribute("data-switch-role");
      const preset = targetRole === "volunteer"
        ? window.SULAM_DATA.defaultVolunteer
        : window.SULAM_DATA.defaultBeneficiary;
      window.SULAM_DATA.saveSession({ ...preset });
    });
  });

  document.getElementById("profile-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const updatedName = document.getElementById("profile-name-input").value.trim();
    if (updatedName.length < 2) {
      document.getElementById("profile-name-input").focus();
      return;
    }

    currentUser = {
      ...currentUser,
      fullName: updatedName,
      phone: document.getElementById("profile-phone-input").value.trim() || "Not provided",
      location: document.getElementById("profile-location-input").value.trim() || "Not provided"
    };

    window.SULAM_DATA.saveSession(currentUser);
    renderProfile();

    const fb = document.getElementById("profile-feedback");
    fb.textContent = "Your profile changes have been saved.";
    fb.hidden = false;
  });

  /* ---------------- Cross-Module Notices ---------------- */
  document.querySelectorAll("[data-module-link]").forEach((el) => {
    el.addEventListener("click", () => {
      closeMobileMenu();
      const key = el.getAttribute("data-module-link");
      const info = window.SULAM_DATA.groupModules[key];
      if (!info) return;
      document.getElementById("info-modal-title").textContent = info.title;
      document.getElementById("info-modal-body").textContent = info.body;
      document.getElementById("info-modal-note").textContent = info.note;
      openModal("info-modal", el);
    });
  });

  /* ---------------- Sign Out ---------------- */
  document.querySelectorAll("[data-signout]").forEach((btn) => {
    btn.addEventListener("click", () => {
      window.SULAM_DATA.clearSession();
      window.location.href = "index.html";
    });
  });

  /* ---------------- Mobile Navigation Drawer ---------------- */
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      const open = mobileMenu.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(open));
    });
  }

  /* ---------------- Initial Render & Resize Redraw ---------------- */
  renderProfile();
  renderStats();
  renderNextUp();
  renderItems();
  drawCanvasChart();

  let resizeTimer = null;
  window.addEventListener("resize", () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(drawCanvasChart, 120);
  });
})();
