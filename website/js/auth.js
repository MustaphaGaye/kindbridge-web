/* ==========================================================================
   KindBridge — Account Access Controller
   ========================================================================== */

(function () {
  "use strict";

  const tabSignIn = document.getElementById("tab-signin");
  const tabRegister = document.getElementById("tab-register");
  const panelSignIn = document.getElementById("panel-signin");
  const panelRegister = document.getElementById("panel-register");
  const feedbackEl = document.getElementById("auth-feedback");

  const signInForm = document.getElementById("signin-form");
  const registerForm = document.getElementById("register-form");

  const switchToRegisterBtn = document.getElementById("switch-to-register");
  const switchToSignInBtn = document.getElementById("switch-to-signin");

  const infoModal = document.getElementById("info-modal");
  const infoModalTitle = document.getElementById("info-modal-title");
  const infoModalBody = document.getElementById("info-modal-body");
  const infoModalNote = document.getElementById("info-modal-note");
  let lastTrigger = null;

  /* ---------------- Tab Switching ---------------- */
  function setActiveTab(mode, moveFocus) {
    const isRegister = mode === "register";
    tabSignIn.setAttribute("aria-selected", String(!isRegister));
    tabRegister.setAttribute("aria-selected", String(isRegister));
    tabSignIn.tabIndex = isRegister ? -1 : 0;
    tabRegister.tabIndex = isRegister ? 0 : -1;

    panelSignIn.hidden = isRegister;
    panelRegister.hidden = !isRegister;

    clearFeedback();
    if (moveFocus) {
      (isRegister ? tabRegister : tabSignIn).focus();
    }
  }

  tabSignIn.addEventListener("click", () => setActiveTab("signin", false));
  tabRegister.addEventListener("click", () => setActiveTab("register", false));
  switchToRegisterBtn.addEventListener("click", () => {
    setActiveTab("register", false);
    const firstRole = registerForm.querySelector('input[name="registerRole"]');
    if (firstRole) firstRole.focus();
  });
  switchToSignInBtn.addEventListener("click", () => {
    setActiveTab("signin", false);
    document.getElementById("signin-email").focus();
  });

  // Keyboard ArrowLeft / ArrowRight support for tabs
  [tabSignIn, tabRegister].forEach((tab) => {
    tab.addEventListener("keydown", (event) => {
      if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        event.preventDefault();
        setActiveTab(tab === tabSignIn ? "register" : "signin", true);
      }
    });
  });

  /* ---------------- Role Card Selection Styling ---------------- */
  function syncRoleCards(groupName) {
    const inputs = document.querySelectorAll(`input[type="radio"][name="${groupName}"]`);
    inputs.forEach((input) => {
      const card = input.closest(".role-card");
      if (card) card.classList.toggle("role-card--selected", input.checked);
    });
  }

  ["signinRole", "registerRole"].forEach((groupName) => {
    document.querySelectorAll(`input[type="radio"][name="${groupName}"]`).forEach((input) => {
      input.addEventListener("change", () => {
        syncRoleCards(groupName);
        if (groupName === "registerRole") {
          setError("register-role-error", null, "");
        }
      });
    });
    syncRoleCards(groupName);
  });

  /* ---------------- Show / Hide Password ---------------- */
  document.querySelectorAll("[data-toggle-password]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const inputId = btn.getAttribute("data-toggle-password");
      const input = document.getElementById(inputId);
      if (!input) return;
      const showing = input.type === "text";
      input.type = showing ? "password" : "text";
      btn.textContent = showing ? "Show" : "Hide";
      btn.setAttribute("aria-pressed", String(!showing));
    });
  });

  /* ---------------- Feedback & Error Helpers ---------------- */
  function showFeedback(type, message) {
    feedbackEl.className = `alert alert--${type}`;
    feedbackEl.textContent = message;
    feedbackEl.hidden = false;
  }

  function clearFeedback() {
    feedbackEl.hidden = true;
    feedbackEl.textContent = "";
  }

  function setError(errorId, inputEl, message) {
    const errEl = document.getElementById(errorId);
    if (errEl) {
      errEl.textContent = message;
      errEl.hidden = !message;
    }
    if (inputEl) {
      if (message) inputEl.setAttribute("aria-invalid", "true");
      else inputEl.removeAttribute("aria-invalid");
    }
  }

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
  }

  /* ---------------- Sign In Validation & Routing ---------------- */
  signInForm.addEventListener("submit", (event) => {
    event.preventDefault();
    clearFeedback();

    const emailInput = document.getElementById("signin-email");
    const passwordInput = document.getElementById("signin-password");
    const selectedRole = signInForm.querySelector('input[name="signinRole"]:checked')?.value || "beneficiary";

    const email = emailInput.value.trim();
    const password = passwordInput.value;

    let valid = true;
    if (!email) {
      setError("signin-email-error", emailInput, "Please enter your email address.");
      valid = false;
    } else if (!isValidEmail(email)) {
      setError("signin-email-error", emailInput, "Please enter a valid email address (for example, name@example.org).");
      valid = false;
    } else {
      setError("signin-email-error", emailInput, "");
    }

    if (!password) {
      setError("signin-password-error", passwordInput, "Please enter your password.");
      valid = false;
    } else {
      setError("signin-password-error", passwordInput, "");
    }

    if (!valid) {
      showFeedback("error", "Please correct the highlighted fields before signing in.");
      const firstInvalid = signInForm.querySelector('[aria-invalid="true"]');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    // Simulated sign-in session (demo only, no real credential verification)
    const fallback = selectedRole === "volunteer"
      ? window.SULAM_DATA.defaultVolunteer
      : window.SULAM_DATA.defaultBeneficiary;

    window.SULAM_DATA.saveSession({
      ...fallback,
      email
    });

    const target = selectedRole === "volunteer"
      ? "volunteer-dashboard.html"
      : "beneficiary-dashboard.html";
    const label = selectedRole === "volunteer" ? "Volunteer Dashboard" : "Beneficiary Dashboard";

    showFeedback(
      "success",
      `Signed in successfully. Opening ${label}...`
    );

    window.setTimeout(() => {
      window.location.href = target;
    }, 650);
  });

  /* ---------------- Create Account Validation & Routing ---------------- */
  registerForm.addEventListener("submit", (event) => {
    event.preventDefault();
    clearFeedback();

    const roleInput = registerForm.querySelector('input[name="registerRole"]:checked');
    const nameInput = document.getElementById("register-name");
    const emailInput = document.getElementById("register-email");
    const passwordInput = document.getElementById("register-password");
    const confirmInput = document.getElementById("register-confirm");

    const fullName = nameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value;
    const confirmPassword = confirmInput.value;

    let valid = true;

    if (!roleInput) {
      setError("register-role-error", null, "Please select either Beneficiary or Volunteer.");
      valid = false;
    } else {
      setError("register-role-error", null, "");
    }

    if (fullName.length < 2) {
      setError("register-name-error", nameInput, "Please enter your full name (at least 2 characters).");
      valid = false;
    } else {
      setError("register-name-error", nameInput, "");
    }

    if (!email) {
      setError("register-email-error", emailInput, "Please enter an email address.");
      valid = false;
    } else if (!isValidEmail(email)) {
      setError("register-email-error", emailInput, "Please enter a valid email address.");
      valid = false;
    } else {
      setError("register-email-error", emailInput, "");
    }

    if (password.length < 8) {
      setError("register-password-error", passwordInput, "Password must be at least 8 characters long.");
      valid = false;
    } else {
      setError("register-password-error", passwordInput, "");
    }

    if (!confirmPassword) {
      setError("register-confirm-error", confirmInput, "Please confirm your password.");
      valid = false;
    } else if (password !== confirmPassword) {
      setError("register-confirm-error", confirmInput, "Passwords do not match.");
      valid = false;
    } else {
      setError("register-confirm-error", confirmInput, "");
    }

    if (!valid) {
      showFeedback("error", "Please fix the highlighted fields to create your account.");
      const firstInvalid = registerForm.querySelector('[aria-invalid="true"]');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const role = roleInput.value;
    const roleLabel = role === "volunteer" ? "Volunteer" : "Beneficiary";
    window.SULAM_DATA.saveSession({
      fullName,
      email,
      role,
      roleLabel,
      phone: "Not provided",
      location: "Community area"
    });

    const target = role === "volunteer"
      ? "volunteer-dashboard.html"
      : "beneficiary-dashboard.html";

    showFeedback(
      "success",
      `Account created for ${fullName} (${roleLabel}). Opening your dashboard...`
    );

    window.setTimeout(() => {
      window.location.href = target;
    }, 750);
  });

  /* ---------------- Preview Links Set Matching Demo Role ---------------- */
  document.querySelectorAll("[data-preview]").forEach((link) => {
    link.addEventListener("click", () => {
      const role = link.getAttribute("data-preview");
      const preset = role === "volunteer"
        ? window.SULAM_DATA.defaultVolunteer
        : window.SULAM_DATA.defaultBeneficiary;
      window.SULAM_DATA.saveSession({ ...preset });
    });
  });

  /* ---------------- Cross-Module Modal ---------------- */
  function openInfoModal(moduleKey, trigger) {
    const info = window.SULAM_DATA.groupModules[moduleKey];
    if (!info) return;
    lastTrigger = trigger || null;
    infoModalTitle.textContent = info.title;
    infoModalBody.textContent = info.body;
    infoModalNote.textContent = info.note;
    infoModal.hidden = false;
    infoModal.querySelector("[data-close-modal]").focus();
  }

  function closeInfoModal() {
    infoModal.hidden = true;
    if (lastTrigger) lastTrigger.focus();
  }

  document.querySelectorAll("[data-module-link]").forEach((el) => {
    el.addEventListener("click", () => openInfoModal(el.getAttribute("data-module-link"), el));
  });

  infoModal.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", closeInfoModal);
  });
  infoModal.addEventListener("click", (event) => {
    if (event.target === infoModal) closeInfoModal();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !infoModal.hidden) closeInfoModal();
  });

  /* ---------------- URL Query Init (?tab=register&role=beneficiary) ---------------- */
  const params = new URLSearchParams(window.location.search);
  const initialTab = params.get("tab");
  const initialRole = params.get("role");

  if (initialTab === "register") {
    setActiveTab("register", false);
  }
  if (initialRole === "beneficiary" || initialRole === "volunteer") {
    const regRadio = registerForm.querySelector(`input[name="registerRole"][value="${initialRole}"]`);
    const signRadio = signInForm.querySelector(`input[name="signinRole"][value="${initialRole}"]`);
    if (regRadio) {
      regRadio.checked = true;
      syncRoleCards("registerRole");
    }
    if (signRadio) {
      signRadio.checked = true;
      syncRoleCards("signinRole");
    }
  }
})();
