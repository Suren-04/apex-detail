(function (window, document) {
  "use strict";

  const Storage = window.ApexStorage;
  const I18n = window.ApexI18n;
  const Dates = Storage.dates;
  const t = (key, vars) => I18n.t(key, vars);

  const VEHICLES = [
    {
      id: "compacto",
      multiplier: 1.0,
      examples: "Golf, Clio, Mini, Polo",
      icon: `<svg class="vehicle-icon" viewBox="0 0 64 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M10 23h44c1.5 0 2-1 2-2v-4c0-2-2-3.5-5-4l-9-1.5L35 6c-1.5-1-3-1.5-5-1.5H19c-2 0-3.5.8-5 2.5L9.5 13C7.5 13.8 6 15.5 6 18v3c0 1 .8 2 2 2h2Z"/>
        <circle cx="17" cy="24" r="4" fill="#171a22"/>
        <circle cx="47" cy="24" r="4" fill="#171a22"/>
      </svg>`,
    },
    {
      id: "berlina",
      multiplier: 1.15,
      examples: "Serie 3, A4, Model 3, 911",
      icon: `<svg class="vehicle-icon" viewBox="0 0 64 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M6 23h52c1.2 0 2-.8 2-2v-3.2c0-1.8-1.4-3-3.5-3.6L46 12l-9-5.8C35.2 5 33.4 4.5 31 4.5h-9c-2 0-3.8.7-5.5 2L10 12l-4 2c-1.3.7-2 2-2 3.5V21c0 1.2.8 2 2 2Z"/>
        <circle cx="16.5" cy="24" r="4" fill="#171a22"/>
        <circle cx="47.5" cy="24" r="4" fill="#171a22"/>
      </svg>`,
    },
    {
      id: "suv",
      multiplier: 1.3,
      examples: "Q5, X3, Tiguan, Defender",
      icon: `<svg class="vehicle-icon" viewBox="0 0 64 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M7 23h50c1.4 0 2-1 2-2v-5.5c0-2-1.4-3.4-3.5-4L46 9.5 40 4.5H16c-2 0-3.6 1-4.8 2.6L8 12l-1.5 1.5C5.5 14.5 5 16 5 17.5V21c0 1.1.9 2 2 2Z"/>
        <circle cx="16.5" cy="24.2" r="4.4" fill="#171a22"/>
        <circle cx="47.5" cy="24.2" r="4.4" fill="#171a22"/>
      </svg>`,
    },
    {
      id: "furgoneta",
      multiplier: 1.45,
      examples: "Clase V, Multivan, Berlingo",
      icon: `<svg class="vehicle-icon" viewBox="0 0 64 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M6 23h52c1.2 0 2-.9 2-2v-5c0-2-1.2-3.5-3-4.2L49 9.5 44 4.8C43 4 41.8 3.5 40 3.5H10C7.8 3.5 6 5.3 6 7.5V21c0 1.1.9 2 2 2Z"/>
        <line x1="36" y1="4" x2="36" y2="12"/>
        <circle cx="16.5" cy="24" r="4.2" fill="#171a22"/>
        <circle cx="47.5" cy="24" r="4.2" fill="#171a22"/>
      </svg>`,
    },
  ];

  const SERVICES = [
    { id: "lavado-esencial", basePrice: 60, hours: 2, popular: false },
    { id: "interior-profundo", basePrice: 110, hours: 4, popular: true },
    { id: "pulido-1-paso", basePrice: 240, hours: 7, popular: false },
    { id: "ceramico-completo", basePrice: 450, hours: 14, popular: false },
  ];

  const EXTRAS = [
    { id: "faros", price: 40, hours: 1 },
    { id: "cuero", price: 45, hours: 1 },
    { id: "ozono", price: 30, hours: 0.5 },
    { id: "llantas", price: 35, hours: 0.5 },
    { id: "motor", price: 40, hours: 0.5 },
  ];

  const CHECK_ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>`;
  const CLOCK_ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`;

  const state = {
    vehicleId: null,
    serviceId: null,
    extraIds: [],
    date: "",
    dateErrorKey: null,
    time: null,
    lastAppointment: null,
    copySuccessTimer: null,
    errors: {
      vehicle: null,
      service: null,
      slot: null,
      name: null,
      contact: null,
      carModel: null,
      formAlertItems: null,
      formAlertKey: null,
    },
  };

  let dom = {};

  function cacheDom() {
    dom = {
      langToggle: document.getElementById("langToggle"),
      metaDescription: document.querySelector('meta[name="description"]'),
      vehicleGrid: document.getElementById("vehicleGrid"),
      serviceGrid: document.getElementById("serviceGrid"),
      extrasGrid: document.getElementById("extrasGrid"),
      quickDates: document.getElementById("quickDates"),
      bookingDate: document.getElementById("bookingDate"),
      selectedDateReadable: document.getElementById("selectedDateReadable"),
      timeSlotsGrid: document.getElementById("timeSlotsGrid"),
      vehicleError: document.getElementById("vehicleError"),
      serviceError: document.getElementById("serviceError"),
      dateError: document.getElementById("dateError"),
      slotError: document.getElementById("slotError"),
      formAlert: document.getElementById("formAlert"),
      bookingForm: document.getElementById("bookingForm"),
      customerName: document.getElementById("customerName"),
      customerContact: document.getElementById("customerContact"),
      carModel: document.getElementById("carModel"),
      customerNotes: document.getElementById("customerNotes"),
      nameError: document.getElementById("nameError"),
      contactError: document.getElementById("contactError"),
      carModelError: document.getElementById("carModelError"),
      submitBookingBtn: document.getElementById("submitBookingBtn"),
      // Stepper & status badges
      stepper1: document.getElementById("stepper-1"),
      stepper2: document.getElementById("stepper-2"),
      stepper3: document.getElementById("stepper-3"),
      stepper4: document.getElementById("stepper-4"),
      statusStep1: document.getElementById("status-step-1"),
      statusStep2: document.getElementById("status-step-2"),
      statusStep3: document.getElementById("status-step-3"),
      statusStep4: document.getElementById("status-step-4"),
      // Desktop summary
      summaryDurationChip: document.getElementById("summaryDurationChip"),
      summaryPriceRange: document.getElementById("summaryPriceRange"),
      summaryBreakdown: document.getElementById("summaryBreakdown"),
      summaryDateTime: document.getElementById("summaryDateTime"),
      summaryActionBtn: document.getElementById("summaryActionBtn"),
      // Mobile summary & drawer
      mobileDrawerToggle: document.getElementById("mobileDrawerToggle"),
      mobilePriceRange: document.getElementById("mobilePriceRange"),
      mobileDurationMeta: document.getElementById("mobileDurationMeta"),
      mobileActionBtn: document.getElementById("mobileActionBtn"),
      mobileSummaryDrawer: document.getElementById("mobileSummaryDrawer"),
      closeMobileDrawerBtn: document.getElementById("closeMobileDrawerBtn"),
      drawerPriceRange: document.getElementById("drawerPriceRange"),
      drawerDurationNote: document.getElementById("drawerDurationNote"),
      drawerBreakdown: document.getElementById("drawerBreakdown"),
      drawerDateTime: document.getElementById("drawerDateTime"),
      // Confirmation modal
      confirmationModal: document.getElementById("confirmationModal"),
      confirmRef: document.getElementById("confirmRef"),
      confirmDetails: document.getElementById("confirmDetails"),
      whatsappPreview: document.getElementById("whatsappPreview"),
      copyWhatsappBtn: document.getElementById("copyWhatsappBtn"),
      copyWhatsappLabel: document.getElementById("copyWhatsappLabel"),
      newBookingBtn: document.getElementById("newBookingBtn"),
      // Workshop modal
      openWorkshopBtn: document.getElementById("openWorkshopBtn"),
      footerWorkshopBtn: document.getElementById("footerWorkshopBtn"),
      workshopCountBadge: document.getElementById("workshopCountBadge"),
      workshopModal: document.getElementById("workshopModal"),
      workshopModalCount: document.getElementById("workshopModalCount"),
      workshopList: document.getElementById("workshopList"),
      restoreDemoBtn: document.getElementById("restoreDemoBtn"),
      // Toasts
      toastContainer: document.getElementById("toastContainer"),
    };
  }

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // Localized catalog lookups (also support previously stored appointments)
  function getVehicleName(id, fallback) {
    const key = `vehicles.${id}.name`;
    const translated = t(key);
    return translated !== key ? translated : fallback || id;
  }

  function getServiceName(id, fallback) {
    const key = `services.${id}.name`;
    const translated = t(key);
    return translated !== key ? translated : fallback || id;
  }

  function getServiceFeatures(id) {
    const features = t(`services.${id}.features`);
    return Array.isArray(features) ? features : [];
  }

  function getExtraName(id, fallback) {
    const key = `extras.${id}.name`;
    const translated = t(key);
    return translated !== key ? translated : fallback || id;
  }

  function getExtraDesc(id) {
    const key = `extras.${id}.desc`;
    const translated = t(key);
    return translated !== key ? translated : "";
  }

  function roundTo5(value) {
    return Math.round(value / 5) * 5;
  }

  function formatEuro(amount) {
    const hasDecimals = Math.abs(amount - Math.round(amount)) > 0.001;
    const decimalSep = I18n.getLang() === "en" ? "." : ",";
    return hasDecimals
      ? `${amount.toFixed(1).replace(".", decimalSep)} €`
      : `${Math.round(amount)} €`;
  }

  function formatDuration(hours) {
    const rounded = Math.round(hours * 2) / 2;
    const whole = Math.floor(rounded);
    const hasHalf = rounded - whole >= 0.5;
    if (whole === 0 && hasHalf) return "~30min";
    if (hasHalf) return `~${whole}h 30min`;
    return `~${whole}h`;
  }

  function formatDateReadable(isoStr) {
    const parsed = Dates.parseDateISO(isoStr);
    if (!parsed) return "";
    const daysLong = t("dates.daysLong");
    const monthsLong = t("dates.monthsLong");
    const dayName = daysLong[parsed.getDay()];
    const dayNum = parsed.getDate();
    const monthName = monthsLong[parsed.getMonth()];
    const year = parsed.getFullYear();
    return t("dates.readablePattern", { dayName, dayNum, monthName, year });
  }

  function formatDateShort(isoStr) {
    const parsed = Dates.parseDateISO(isoStr);
    if (!parsed) return isoStr || "";
    const daysShort = t("dates.daysShort");
    const monthsShort = t("dates.monthsShort");
    const dayName = daysShort[parsed.getDay()];
    const dayNum = parsed.getDate();
    const monthName = monthsShort[parsed.getMonth()];
    return `${dayName} ${dayNum} ${monthName}`;
  }

  function getSelectedVehicle() {
    return VEHICLES.find((v) => v.id === state.vehicleId) || null;
  }

  function getSelectedService() {
    return SERVICES.find((s) => s.id === state.serviceId) || null;
  }

  function getSelectedExtras() {
    return EXTRAS.filter((e) => state.extraIds.includes(e.id));
  }

  function calculateEstimate() {
    const vehicle = getSelectedVehicle();
    const service = getSelectedService();
    const extras = getSelectedExtras();
    const extrasTotal = extras.reduce((sum, item) => sum + item.price, 0);
    const extrasHours = extras.reduce((sum, item) => sum + item.hours, 0);

    if (!vehicle || !service) {
      return {
        ready: false,
        vehicle,
        service,
        extras,
        serviceAdjusted: service ? service.basePrice : 0,
        extrasTotal,
        exactPrice: 0,
        priceMin: 0,
        priceMax: 0,
        rangeLabel: "",
        durationHours: 0,
        durationLabel: "~0h",
      };
    }

    const serviceAdjusted = service.basePrice * vehicle.multiplier;
    const exactPrice = serviceAdjusted + extrasTotal;
    const priceMin = roundTo5(exactPrice * 0.95);
    const priceMax = Math.max(priceMin + 5, roundTo5(exactPrice * 1.05));
    const rawHours = service.hours * vehicle.multiplier + extrasHours;
    const durationHours = Math.round(rawHours * 2) / 2;

    return {
      ready: true,
      vehicle,
      service,
      extras,
      serviceAdjusted,
      extrasTotal,
      exactPrice,
      priceMin,
      priceMax,
      rangeLabel: `${priceMin} € – ${priceMax} €`,
      durationHours,
      durationLabel: formatDuration(durationHours),
    };
  }

  function isValidContact(rawValue) {
    const value = rawValue.trim();
    if (!value) return false;
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (emailPattern.test(value)) return true;

    const cleanedPhone = value.replace(/[\s\-().+]/g, "");
    return /^\d{9,15}$/.test(cleanedPhone);
  }

  function setInlineError(el, message, inputEl) {
    if (!el) return;
    if (message) {
      el.textContent = message;
      el.hidden = false;
      if (inputEl) inputEl.classList.add("is-invalid");
    } else {
      el.textContent = "";
      el.hidden = true;
      if (inputEl) inputEl.classList.remove("is-invalid");
    }
  }

  function getDateErrorMessage() {
    if (!state.dateErrorKey) return "";
    if (state.dateErrorKey === "validation.datePast") {
      return t("validation.datePast", {
        minDate: formatDateShort(Dates.getMinBookingDate()),
      });
    }
    return t(state.dateErrorKey);
  }

  function renderValidationErrors() {
    setInlineError(
      dom.vehicleError,
      state.errors.vehicle ? t(state.errors.vehicle) : ""
    );
    setInlineError(
      dom.serviceError,
      state.errors.service ? t(state.errors.service) : ""
    );
    setInlineError(dom.dateError, getDateErrorMessage(), dom.bookingDate);
    setInlineError(dom.slotError, state.errors.slot ? t(state.errors.slot) : "");
    setInlineError(
      dom.nameError,
      state.errors.name ? t(state.errors.name) : "",
      dom.customerName
    );
    setInlineError(
      dom.contactError,
      state.errors.contact ? t(state.errors.contact) : "",
      dom.customerContact
    );
    setInlineError(
      dom.carModelError,
      state.errors.carModel ? t(state.errors.carModel) : "",
      dom.carModel
    );

    if (state.errors.formAlertKey) {
      dom.formAlert.textContent = t(state.errors.formAlertKey);
      dom.formAlert.hidden = false;
    } else if (
      Array.isArray(state.errors.formAlertItems) &&
      state.errors.formAlertItems.length > 0
    ) {
      const itemsText = state.errors.formAlertItems.map((key) => t(key)).join(", ");
      dom.formAlert.textContent = t("validation.missingPrefix", { items: itemsText });
      dom.formAlert.hidden = false;
    } else {
      dom.formAlert.textContent = "";
      dom.formAlert.hidden = true;
    }
  }

  function showToast(message, variant) {
    const type = variant || "info";
    const toast = document.createElement("div");
    toast.className = `toast is-${type}`;
    toast.setAttribute("role", "status");

    const dot = document.createElement("span");
    dot.className = "toast-dot";
    dot.setAttribute("aria-hidden", "true");

    const text = document.createElement("span");
    text.textContent = message;

    toast.appendChild(dot);
    toast.appendChild(text);
    dom.toastContainer.appendChild(toast);

    window.setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(-6px)";
      toast.style.transition = "opacity 180ms ease, transform 180ms ease";
      window.setTimeout(() => toast.remove(), 200);
    }, 3400);
  }

  function scrollToElement(el) {
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  // Static i18n application
  function applyStaticTranslations() {
    const lang = I18n.getLang();
    document.documentElement.lang = lang;
    document.title = t("meta.title");
    if (dom.metaDescription) {
      dom.metaDescription.setAttribute("content", t("meta.description"));
    }

    // Toggle button states
    if (dom.langToggle) {
      dom.langToggle.querySelectorAll("[data-lang]").forEach((btn) => {
        const active = btn.dataset.lang === lang;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      el.setAttribute("placeholder", t(el.dataset.i18nPlaceholder));
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      el.setAttribute("aria-label", t(el.dataset.i18nAria));
    });
  }

  // Rendering Functions
  function renderVehicles() {
    dom.vehicleGrid.innerHTML = VEHICLES.map((vehicle) => {
      const selected = state.vehicleId === vehicle.id;
      return `
        <button
          type="button"
          class="vehicle-card${selected ? " is-selected" : ""}"
          role="radio"
          aria-checked="${selected}"
          data-vehicle-id="${vehicle.id}"
        >
          <span class="vehicle-top">
            ${vehicle.icon}
            <span class="multiplier-pill">x${vehicle.multiplier}</span>
          </span>
          <span class="option-title">${escapeHtml(getVehicleName(vehicle.id))}</span>
          <span class="option-meta">${escapeHtml(vehicle.examples)}</span>
        </button>
      `;
    }).join("");
  }

  function renderServices() {
    const vehicle = getSelectedVehicle();

    dom.serviceGrid.innerHTML = SERVICES.map((service) => {
      const selected = state.serviceId === service.id;
      const adjusted = vehicle ? Math.round(service.basePrice * vehicle.multiplier) : null;
      const hintText = vehicle
        ? vehicle.multiplier === 1
          ? t("steps.s2.adjustedLabel", { price: adjusted })
          : t("steps.s2.multiplierLabel", { mult: vehicle.multiplier, price: adjusted })
        : t("steps.s2.basePriceTag");

      const featuresHtml = getServiceFeatures(service.id)
        .map((feat) => `<li>${escapeHtml(feat)}</li>`)
        .join("");

      return `
        <button
          type="button"
          class="service-card${selected ? " is-selected" : ""}"
          role="radio"
          aria-checked="${selected}"
          data-service-id="${service.id}"
        >
          <span class="service-head">
            <span class="option-title">${escapeHtml(getServiceName(service.id))}</span>
            <span class="service-price-wrap">
              <span class="service-price">${service.basePrice} €</span>
              <span class="service-price-hint">${escapeHtml(hintText)}</span>
            </span>
          </span>
          <ul class="service-features">${featuresHtml}</ul>
          <span class="service-footer">
            <span class="duration-badge">${CLOCK_ICON}<span>${escapeHtml(t("steps.s2.baseDuration", { hours: service.hours }))}</span></span>
            ${
              service.popular
                ? `<span class="popular-badge">${escapeHtml(t("steps.s2.popular"))}</span>`
                : `<span class="select-check" aria-hidden="true">${CHECK_ICON}</span>`
            }
          </span>
        </button>
      `;
    }).join("");
  }

  function renderExtras() {
    dom.extrasGrid.innerHTML = EXTRAS.map((extra) => {
      const selected = state.extraIds.includes(extra.id);
      return `
        <button
          type="button"
          class="extra-card${selected ? " is-selected" : ""}"
          role="checkbox"
          aria-checked="${selected}"
          data-extra-id="${extra.id}"
        >
          <span class="select-check" aria-hidden="true">${CHECK_ICON}</span>
          <span class="extra-body">
            <span class="extra-title">${escapeHtml(getExtraName(extra.id))}</span>
            <span class="extra-sub">${escapeHtml(getExtraDesc(extra.id))}</span>
          </span>
          <span class="extra-price">+${extra.price} €</span>
        </button>
      `;
    }).join("");
  }

  function renderQuickDates() {
    const workingDates = Dates.getNextWorkingDates(10);
    const daysShort = t("dates.daysShort");
    const monthsShort = t("dates.monthsShort");

    dom.quickDates.innerHTML = workingDates
      .map((isoDate) => {
        const parsed = Dates.parseDateISO(isoDate);
        const dayShort = daysShort[parsed.getDay()];
        const dayNum = parsed.getDate();
        const monthShort = monthsShort[parsed.getMonth()];
        const freeCount = Storage.TIME_SLOTS.filter((slot) =>
          Storage.isSlotAvailable(isoDate, slot)
        ).length;
        const isSelected = state.date === isoDate && !state.dateErrorKey;
        let availClass = "";
        let availText = `${freeCount} ${t("agenda.freePlural")}`;
        if (freeCount === 0) {
          availClass = " is-full";
          availText = t("agenda.full");
        } else if (freeCount <= 2) {
          availClass = " is-tight";
          availText = `${freeCount} ${freeCount === 1 ? t("agenda.freeSingular") : t("agenda.freePlural")}`;
        }

        return `
          <button
            type="button"
            class="date-chip${isSelected ? " is-selected" : ""}"
            role="option"
            aria-selected="${isSelected}"
            data-date="${isoDate}"
          >
            <span class="date-chip-day">${escapeHtml(dayShort)}</span>
            <span class="date-chip-num">${dayNum}</span>
            <span class="date-chip-month">${escapeHtml(monthShort)}</span>
            <span class="date-chip-avail${availClass}">${escapeHtml(availText)}</span>
          </button>
        `;
      })
      .join("");
  }

  function renderTimeSlots() {
    if (!state.date || state.dateErrorKey) {
      dom.selectedDateReadable.textContent = "";
      dom.timeSlotsGrid.innerHTML = `
        <div class="slots-closed-note">
          ${escapeHtml(getDateErrorMessage() || t("agenda.slotClosedFallback"))}
        </div>
      `;
      return;
    }

    dom.selectedDateReadable.textContent = formatDateShort(state.date);

    dom.timeSlotsGrid.innerHTML = Storage.TIME_SLOTS.map((slot) => {
      const available = Storage.isSlotAvailable(state.date, slot);
      const selected = available && state.time === slot;

      if (!available) {
        return `
          <button
            type="button"
            class="slot-btn is-occupied"
            role="radio"
            aria-checked="false"
            aria-label="${slot} ${escapeHtml(t("agenda.slotOccupied"))}"
            disabled
          >
            <span class="slot-time">${slot}</span>
            <span class="slot-state">${escapeHtml(t("agenda.slotOccupied"))}</span>
          </button>
        `;
      }

      return `
        <button
          type="button"
          class="slot-btn${selected ? " is-selected" : ""}"
          role="radio"
          aria-checked="${selected}"
          data-slot="${slot}"
        >
          <span class="slot-time">${slot}</span>
          <span class="slot-state">${escapeHtml(selected ? t("agenda.slotSelected") : t("agenda.slotAvailable"))}</span>
        </button>
      `;
    }).join("");
  }

  function buildBreakdownHtml(estimate) {
    const rows = [];

    if (estimate.vehicle) {
      rows.push(`
        <li class="summary-row">
          <span class="summary-row-label">
            <strong>${escapeHtml(getVehicleName(estimate.vehicle.id))}</strong>
            <small>${escapeHtml(t("summary.multiplierSub"))}</small>
          </span>
          <span class="summary-row-value">x${estimate.vehicle.multiplier}</span>
        </li>
      `);
    } else {
      rows.push(`
        <li class="summary-row">
          <span class="summary-row-label">${escapeHtml(t("summary.vehicleRow"))}</span>
          <span class="summary-row-value is-muted">${escapeHtml(t("summary.unselected"))}</span>
        </li>
      `);
    }

    if (estimate.service) {
      const priceText = estimate.vehicle
        ? formatEuro(estimate.serviceAdjusted)
        : t("summary.basePriceInline", { price: estimate.service.basePrice });
      const detailText = estimate.vehicle
        ? t("summary.baseCalcSub", {
            price: estimate.service.basePrice,
            mult: estimate.vehicle.multiplier,
          })
        : t("summary.baseDurationSub", { hours: estimate.service.hours });
      rows.push(`
        <li class="summary-row">
          <span class="summary-row-label">
            <strong>${escapeHtml(getServiceName(estimate.service.id))}</strong>
            <small>${escapeHtml(detailText)}</small>
          </span>
          <span class="summary-row-value">${escapeHtml(priceText)}</span>
        </li>
      `);
    } else {
      rows.push(`
        <li class="summary-row">
          <span class="summary-row-label">${escapeHtml(t("summary.serviceRow"))}</span>
          <span class="summary-row-value is-muted">${escapeHtml(t("summary.unselected"))}</span>
        </li>
      `);
    }

    if (estimate.extras.length > 0) {
      estimate.extras.forEach((extra) => {
        rows.push(`
          <li class="summary-row">
            <span class="summary-row-label">
              <strong>${escapeHtml(getExtraName(extra.id))}</strong>
              <small>${escapeHtml(t("summary.extraFixedSub"))}</small>
            </span>
            <span class="summary-row-value">+${extra.price} €</span>
          </li>
        `);
      });
    } else {
      rows.push(`
        <li class="summary-row">
          <span class="summary-row-label">${escapeHtml(t("summary.extrasRow"))}</span>
          <span class="summary-row-value is-muted">${escapeHtml(t("summary.none"))}</span>
        </li>
      `);
    }

    return rows.join("");
  }

  function updateStepperAndStatuses() {
    const hasVehicle = Boolean(state.vehicleId);
    const hasService = Boolean(state.serviceId);
    const hasExtras = state.extraIds.length > 0;
    const hasAgenda = Boolean(state.date && !state.dateErrorKey && state.time);

    // Step 1
    dom.stepper1.classList.toggle("is-complete", hasVehicle);
    dom.stepper1.classList.toggle("is-active", !hasVehicle);
    dom.statusStep1.textContent = hasVehicle ? t("steps.ready") : t("steps.pending");
    dom.statusStep1.classList.toggle("is-done", hasVehicle);

    // Step 2
    dom.stepper2.classList.toggle("is-complete", hasService);
    dom.stepper2.classList.toggle("is-active", hasVehicle && !hasService);
    dom.statusStep2.textContent = hasService ? t("steps.ready") : t("steps.pending");
    dom.statusStep2.classList.toggle("is-done", hasService);

    // Step 3
    dom.stepper3.classList.toggle("is-complete", hasExtras);
    dom.stepper3.classList.toggle("is-active", false);
    dom.statusStep3.textContent = hasExtras
      ? `${state.extraIds.length} ${state.extraIds.length === 1 ? t("steps.extraSingular") : t("steps.extraPlural")}`
      : t("steps.optional");
    dom.statusStep3.classList.toggle("is-done", hasExtras);
    dom.statusStep3.classList.toggle("is-optional", !hasExtras);

    // Step 4
    dom.stepper4.classList.toggle("is-complete", hasAgenda);
    dom.stepper4.classList.toggle("is-active", hasVehicle && hasService && !hasAgenda);
    dom.statusStep4.textContent = hasAgenda ? t("steps.slotReady") : t("steps.pending");
    dom.statusStep4.classList.toggle("is-done", hasAgenda);
  }

  function getNextAction() {
    if (!state.vehicleId) {
      return {
        label: t("summary.actionVehicle"),
        mobileLabel: t("summary.mobileCtaStep1"),
        target: "step-1",
      };
    }
    if (!state.serviceId) {
      return {
        label: t("summary.actionService"),
        mobileLabel: t("summary.mobileCtaStep2"),
        target: "step-2",
      };
    }
    if (!state.date || state.dateErrorKey || !state.time) {
      return {
        label: t("summary.actionAgenda"),
        mobileLabel: t("summary.mobileCtaAgenda"),
        target: "step-4",
      };
    }
    return {
      label: t("summary.actionSubmit"),
      mobileLabel: t("summary.mobileCtaSubmit"),
      target: "bookingForm",
    };
  }

  function renderSummary() {
    const estimate = calculateEstimate();
    const breakdownHtml = buildBreakdownHtml(estimate);

    dom.summaryBreakdown.innerHTML = breakdownHtml;
    dom.drawerBreakdown.innerHTML = breakdownHtml;

    if (estimate.ready) {
      dom.summaryDurationChip.textContent = estimate.durationLabel;
      dom.summaryPriceRange.textContent = estimate.rangeLabel;
      dom.summaryPriceRange.classList.remove("is-placeholder");
      dom.drawerPriceRange.textContent = estimate.rangeLabel;
      dom.drawerPriceRange.classList.remove("is-placeholder");
      dom.drawerDurationNote.textContent = t("summary.drawerDurationReady", {
        duration: estimate.durationLabel,
      });
      dom.mobilePriceRange.textContent = estimate.rangeLabel;
      dom.mobileDurationMeta.textContent = t("summary.mobileMetaReady", {
        duration: estimate.durationLabel,
      });
    } else {
      dom.summaryDurationChip.textContent = t("summary.uncalculated");
      dom.summaryPriceRange.textContent = t("summary.rangePlaceholder");
      dom.summaryPriceRange.classList.add("is-placeholder");
      dom.drawerPriceRange.textContent = t("summary.rangePlaceholder");
      dom.drawerPriceRange.classList.add("is-placeholder");
      dom.drawerDurationNote.textContent = t("summary.drawerDurationPending");
      dom.mobilePriceRange.textContent = t("summary.mobilePlaceholder");
      dom.mobileDurationMeta.textContent = state.vehicleId
        ? t("summary.mobileMetaService")
        : t("summary.mobileMetaStart");
    }

    const apptText =
      state.date && !state.dateErrorKey && state.time
        ? `${formatDateShort(state.date)} · ${state.time}`
        : state.date && !state.dateErrorKey
          ? `${formatDateShort(state.date)} · ${t("summary.appointmentChooseTime")}`
          : t("summary.appointmentPending");

    dom.summaryDateTime.textContent = apptText;
    dom.drawerDateTime.textContent = apptText;

    const nextAction = getNextAction();
    dom.summaryActionBtn.textContent = nextAction.label;
    dom.summaryActionBtn.dataset.target = nextAction.target;
    dom.mobileActionBtn.textContent = nextAction.mobileLabel;
    dom.mobileActionBtn.dataset.target = nextAction.target;

    updateStepperAndStatuses();
  }

  function updateWorkshopBadge() {
    const count = Storage.getAppointments().length;
    dom.workshopCountBadge.textContent = String(count);
    dom.workshopModalCount.textContent = `${count} ${
      count === 1 ? t("workshop.countSingular") : t("workshop.countPlural")
    }`;
  }

  function renderWorkshopList() {
    const appointments = Storage.getAppointments();
    updateWorkshopBadge();

    if (appointments.length === 0) {
      dom.workshopList.innerHTML = `
        <div class="empty-state">
          <h3>${escapeHtml(t("workshop.emptyTitle"))}</h3>
          <p>${escapeHtml(t("workshop.emptyDesc"))}</p>
          <button type="button" class="btn-secondary btn-sm" id="emptyRestoreDemoBtn">
            ${escapeHtml(t("workshop.emptyRestore"))}
          </button>
        </div>
      `;
      const emptyBtn = document.getElementById("emptyRestoreDemoBtn");
      if (emptyBtn) {
        emptyBtn.addEventListener("click", handleRestoreDemo);
      }
      return;
    }

    dom.workshopList.innerHTML = appointments
      .map((appt) => {
        const vehicleLabel = getVehicleName(appt.vehicleId, appt.vehicleName);
        const serviceLabel = getServiceName(appt.serviceId, appt.serviceName);
        const extrasList =
          Array.isArray(appt.extras) && appt.extras.length > 0
            ? appt.extras.map((ex) => getExtraName(ex.id, ex.name)).join(", ")
            : t("workshop.noExtras");

        const rangeText =
          appt.priceMin != null && appt.priceMax != null
            ? `${appt.priceMin} € – ${appt.priceMax} €`
            : t("workshop.priceFallback");

        const notesHtml = appt.notes
          ? `<p class="appt-notes">${escapeHtml(appt.notes)}</p>`
          : "";

        return `
          <article class="appt-card" data-appt-id="${escapeHtml(appt.id)}">
            <div class="appt-card-head">
              <div class="appt-slot-group">
                <span class="appt-date-badge">${escapeHtml(formatDateShort(appt.date))} · ${escapeHtml(appt.time)}</span>
                <span class="appt-id">${escapeHtml(appt.id)}</span>
                ${appt.isDemo ? `<span class="demo-tag">${escapeHtml(t("workshop.demoTag"))}</span>` : ""}
              </div>
              <button
                type="button"
                class="btn-danger-outline"
                data-delete-id="${escapeHtml(appt.id)}"
              >
                ${escapeHtml(t("workshop.cancelBtn"))}
              </button>
            </div>

            <div class="appt-body">
              <div class="appt-car">${escapeHtml(appt.carModel)} · ${escapeHtml(vehicleLabel)}</div>
              <div class="appt-service">
                <strong>${escapeHtml(serviceLabel)}</strong> — ${escapeHtml(extrasList)}
              </div>
              <div class="appt-meta">
                <span>${escapeHtml(t("workshop.clientLabel"))} <strong>${escapeHtml(appt.customerName)}</strong></span>
                <span>${escapeHtml(t("workshop.contactLabel"))} <strong>${escapeHtml(appt.customerContact)}</strong></span>
              </div>
              ${notesHtml}
            </div>

            <div class="appt-footer">
              <span class="appt-price">
                ${escapeHtml(rangeText)}
                <span>${escapeHtml(appt.durationLabel || "")}</span>
              </span>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function buildWhatsAppMessage(appt) {
    const vehicleLabel = getVehicleName(appt.vehicleId, appt.vehicleName);
    const serviceLabel = getServiceName(appt.serviceId, appt.serviceName);
    const extrasText =
      Array.isArray(appt.extras) && appt.extras.length > 0
        ? appt.extras
            .map((ex) => `• ${getExtraName(ex.id, ex.name)} (+${ex.price} €)`)
            .join("\n")
        : t("whatsapp.noExtras");

    const lines = [
      t("whatsapp.greeting"),
      t("whatsapp.intro"),
      ``,
      `📋 *${t("whatsapp.ref")}* ${appt.id}`,
      `📅 *${t("whatsapp.date")}* ${formatDateReadable(appt.date)}`,
      `🕒 *${t("whatsapp.time")}* ${appt.time}`,
      ``,
      `🚗 *${t("whatsapp.vehicle")}* ${appt.carModel} (${vehicleLabel}, x${appt.vehicleMultiplier})`,
      `✨ *${t("whatsapp.service")}* ${serviceLabel}`,
      `➕ *${t("whatsapp.extras")}*`,
      extrasText,
      ``,
      `⏱ *${t("whatsapp.duration")}* ${appt.durationLabel}`,
      `💶 *${t("whatsapp.range")}* ${appt.priceMin} € – ${appt.priceMax} € ${t("whatsapp.rangeNote")}`,
      ``,
      `👤 *${t("whatsapp.name")}* ${appt.customerName}`,
      `📞 *${t("whatsapp.contact")}* ${appt.customerContact}`,
    ];

    if (appt.notes) {
      lines.push(`📝 *${t("whatsapp.notes")}* ${appt.notes}`);
    }

    lines.push(``, t("whatsapp.closing"));
    return lines.join("\n");
  }

  function renderConfirmationContent(appt) {
    dom.confirmRef.textContent = appt.id;

    const vehicleLabel = getVehicleName(appt.vehicleId, appt.vehicleName);
    const serviceLabel = getServiceName(appt.serviceId, appt.serviceName);
    const extrasLabel =
      Array.isArray(appt.extras) && appt.extras.length > 0
        ? appt.extras.map((ex) => getExtraName(ex.id, ex.name)).join(", ")
        : t("confirm.noExtras");

    const rows = [
      {
        label: t("confirm.rowDateTime"),
        value: `${formatDateReadable(appt.date)} · ${appt.time}`,
        accent: true,
      },
      { label: t("confirm.rowVehicle"), value: `${appt.carModel} (${vehicleLabel})` },
      { label: t("confirm.rowService"), value: serviceLabel },
      { label: t("confirm.rowExtras"), value: extrasLabel },
      { label: t("confirm.rowDuration"), value: appt.durationLabel },
      {
        label: t("confirm.rowRange"),
        value: `${appt.priceMin} € – ${appt.priceMax} €`,
        accent: true,
      },
      { label: t("confirm.rowClient"), value: appt.customerName },
      { label: t("confirm.rowContact"), value: appt.customerContact },
    ];

    if (appt.notes) {
      rows.push({ label: t("confirm.rowNotes"), value: appt.notes });
    }

    dom.confirmDetails.innerHTML = rows
      .map(
        (row) => `
          <div class="confirm-row">
            <span class="confirm-row-label">${escapeHtml(row.label)}</span>
            <span class="confirm-row-val${row.accent ? " is-accent" : ""}">${escapeHtml(row.value)}</span>
          </div>
        `
      )
      .join("");

    dom.whatsappPreview.textContent = buildWhatsAppMessage(appt);
    dom.copyWhatsappLabel.textContent = t("confirm.copyBtn");
  }

  function openModal(modalEl) {
    if (!modalEl) return;
    modalEl.hidden = false;
    document.body.classList.add("has-modal");
  }

  function closeModal(modalEl) {
    if (!modalEl) return;
    modalEl.hidden = true;
    const anyOpen =
      !dom.confirmationModal.hidden ||
      !dom.workshopModal.hidden ||
      !dom.mobileSummaryDrawer.hidden;
    if (!anyOpen) {
      document.body.classList.remove("has-modal");
    }
  }

  function openConfirmationModal(appt) {
    state.lastAppointment = appt;
    renderConfirmationContent(appt);
    openModal(dom.confirmationModal);
  }

  function handleLanguageSwitch(nextLang) {
    const current = I18n.getLang();
    if (nextLang === current) return;

    I18n.setLang(nextLang);
    if (state.copySuccessTimer) {
      window.clearTimeout(state.copySuccessTimer);
      state.copySuccessTimer = null;
    }

    applyStaticTranslations();
    renderVehicles();
    renderServices();
    renderExtras();
    renderQuickDates();
    renderTimeSlots();
    renderSummary();
    renderValidationErrors();
    updateWorkshopBadge();

    if (!dom.workshopModal.hidden) {
      renderWorkshopList();
    }
    if (!dom.confirmationModal.hidden && state.lastAppointment) {
      renderConfirmationContent(state.lastAppointment);
    }
  }

  function handleDateChange(rawDate) {
    if (!rawDate) {
      state.date = "";
      state.dateErrorKey = "validation.dateEmpty";
      state.time = null;
      renderValidationErrors();
      renderQuickDates();
      renderTimeSlots();
      renderSummary();
      return;
    }

    if (!Dates.parseDateISO(rawDate)) {
      state.date = rawDate;
      state.dateErrorKey = "validation.dateInvalid";
      state.time = null;
      renderValidationErrors();
      renderQuickDates();
      renderTimeSlots();
      renderSummary();
      return;
    }

    if (Dates.isDateInPastOrToday(rawDate)) {
      state.date = rawDate;
      state.dateErrorKey = "validation.datePast";
      state.time = null;
      renderValidationErrors();
      renderQuickDates();
      renderTimeSlots();
      renderSummary();
      return;
    }

    if (Dates.isSunday(rawDate)) {
      state.date = rawDate;
      state.dateErrorKey = "validation.dateSunday";
      state.time = null;
      renderValidationErrors();
      renderQuickDates();
      renderTimeSlots();
      renderSummary();
      return;
    }

    state.date = rawDate;
    state.dateErrorKey = null;
    state.errors.slot = null;
    dom.bookingDate.value = rawDate;
    renderValidationErrors();

    if (state.time && !Storage.isSlotAvailable(state.date, state.time)) {
      state.time = null;
    }

    renderQuickDates();
    renderTimeSlots();
    renderSummary();
  }

  function handleRestoreDemo() {
    Storage.seedDemoData(true);
    if (state.date && !state.dateErrorKey && state.time) {
      if (!Storage.isSlotAvailable(state.date, state.time)) {
        state.time = null;
      }
    }
    renderQuickDates();
    renderTimeSlots();
    renderSummary();
    renderWorkshopList();
    showToast(t("toasts.demoRestored"), "info");
  }

  function handleDeleteAppointment(id) {
    const removed = Storage.deleteAppointment(id);
    if (!removed) return;

    renderWorkshopList();
    renderQuickDates();
    renderTimeSlots();
    renderSummary();
    showToast(t("toasts.apptCancelled"), "success");
  }

  function resetConfiguratorForNewBooking() {
    state.vehicleId = null;
    state.serviceId = null;
    state.extraIds = [];
    state.time = null;
    state.dateErrorKey = null;
    state.date = Dates.getFirstAvailableDate();
    state.errors = {
      vehicle: null,
      service: null,
      slot: null,
      name: null,
      contact: null,
      carModel: null,
      formAlertItems: null,
      formAlertKey: null,
    };

    dom.bookingDate.value = state.date;
    dom.bookingForm.reset();

    renderValidationErrors();
    renderVehicles();
    renderServices();
    renderExtras();
    renderQuickDates();
    renderTimeSlots();
    renderSummary();

    closeModal(dom.confirmationModal);
    scrollToElement(document.getElementById("step-1"));
  }

  async function copyWhatsAppMessage() {
    const message = dom.whatsappPreview.textContent || "";
    if (!message) return;

    let copied = false;
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      try {
        await navigator.clipboard.writeText(message);
        copied = true;
      } catch (_err) {
        copied = false;
      }
    }

    if (!copied) {
      const textarea = document.createElement("textarea");
      textarea.value = message;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        copied = document.execCommand("copy");
      } catch (_err) {
        copied = false;
      }
      textarea.remove();
    }

    if (copied) {
      dom.copyWhatsappLabel.textContent = t("confirm.copiedBtn");
      showToast(t("toasts.whatsappCopied"), "success");
      if (state.copySuccessTimer) {
        window.clearTimeout(state.copySuccessTimer);
      }
      state.copySuccessTimer = window.setTimeout(() => {
        dom.copyWhatsappLabel.textContent = t("confirm.copyBtn");
        state.copySuccessTimer = null;
      }, 2600);
    } else {
      showToast(t("toasts.whatsappCopyError"), "error");
    }
  }

  function handleBookingSubmit(event) {
    event.preventDefault();

    state.errors = {
      vehicle: null,
      service: null,
      slot: null,
      name: null,
      contact: null,
      carModel: null,
      formAlertItems: null,
      formAlertKey: null,
    };

    let firstInvalidTarget = null;
    const missingKeys = [];

    if (!state.vehicleId) {
      state.errors.vehicle = "validation.missingVehicle";
      missingKeys.push("validation.missingVehicleItem");
      if (!firstInvalidTarget) firstInvalidTarget = document.getElementById("step-1");
    }

    if (!state.serviceId) {
      state.errors.service = "validation.missingService";
      missingKeys.push("validation.missingServiceItem");
      if (!firstInvalidTarget) firstInvalidTarget = document.getElementById("step-2");
    }

    if (!state.date || state.dateErrorKey) {
      if (!state.dateErrorKey) state.dateErrorKey = "validation.dateRequired";
      missingKeys.push("validation.missingDateItem");
      if (!firstInvalidTarget) firstInvalidTarget = document.getElementById("step-4");
    }

    if (!state.time) {
      state.errors.slot = "validation.slotRequired";
      missingKeys.push("validation.missingSlotItem");
      if (!firstInvalidTarget) firstInvalidTarget = document.getElementById("step-4");
    }

    const customerName = dom.customerName.value.trim();
    const customerContact = dom.customerContact.value.trim();
    const carModel = dom.carModel.value.trim();
    const notes = dom.customerNotes.value.trim();

    if (customerName.length < 2) {
      state.errors.name = "validation.nameInvalid";
      if (!firstInvalidTarget) firstInvalidTarget = dom.customerName;
    }

    if (!isValidContact(customerContact)) {
      state.errors.contact = "validation.contactInvalid";
      if (!firstInvalidTarget) firstInvalidTarget = dom.customerContact;
    }

    if (carModel.length < 2) {
      state.errors.carModel = "validation.carModelInvalid";
      if (!firstInvalidTarget) firstInvalidTarget = dom.carModel;
    }

    if (missingKeys.length > 0) {
      state.errors.formAlertItems = missingKeys;
    }

    renderValidationErrors();

    if (firstInvalidTarget) {
      scrollToElement(firstInvalidTarget);
      if (typeof firstInvalidTarget.focus === "function" && firstInvalidTarget.tagName === "INPUT") {
        window.setTimeout(() => firstInvalidTarget.focus({ preventScroll: true }), 260);
      }
      showToast(t("toasts.reviewFields"), "error");
      return;
    }

    // Double availability check right before saving
    if (!Storage.isSlotAvailable(state.date, state.time)) {
      state.time = null;
      state.errors.formAlertKey = "validation.slotTakenBeforeSave";
      state.errors.slot = "validation.slotTakenBeforeSave";
      renderQuickDates();
      renderTimeSlots();
      renderSummary();
      renderValidationErrors();
      showToast(t("validation.slotTakenBeforeSave"), "error");
      scrollToElement(document.getElementById("step-4"));
      return;
    }

    const estimate = calculateEstimate();
    const payload = {
      date: state.date,
      time: state.time,
      customerName,
      customerContact,
      carModel,
      vehicleId: estimate.vehicle.id,
      vehicleName: getVehicleName(estimate.vehicle.id),
      vehicleMultiplier: estimate.vehicle.multiplier,
      serviceId: estimate.service.id,
      serviceName: getServiceName(estimate.service.id),
      serviceBasePrice: estimate.service.basePrice,
      extras: estimate.extras.map((ex) => ({
        id: ex.id,
        name: getExtraName(ex.id),
        price: ex.price,
      })),
      exactPrice: estimate.exactPrice,
      priceMin: estimate.priceMin,
      priceMax: estimate.priceMax,
      durationHours: estimate.durationHours,
      durationLabel: estimate.durationLabel,
      notes,
      isDemo: false,
    };

    const result = Storage.saveAppointment(payload);
    if (!result.ok) {
      state.time = null;
      state.errors.formAlertKey = "validation.slotSaveFailed";
      state.errors.slot = "validation.slotSaveFailed";
      renderQuickDates();
      renderTimeSlots();
      renderSummary();
      renderValidationErrors();
      showToast(t("validation.slotSaveFailed"), "error");
      return;
    }

    state.time = null;
    updateWorkshopBadge();
    renderQuickDates();
    renderTimeSlots();
    renderSummary();
    openConfirmationModal(result.appointment);
    showToast(t("toasts.bookingCreated"), "success");
  }

  function bindEvents() {
    // Language toggle
    if (dom.langToggle) {
      dom.langToggle.addEventListener("click", (event) => {
        const btn = event.target.closest("[data-lang]");
        if (!btn) return;
        handleLanguageSwitch(btn.dataset.lang);
      });
    }

    // Vehicle selection
    dom.vehicleGrid.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-vehicle-id]");
      if (!btn) return;
      state.vehicleId = btn.dataset.vehicleId;
      state.errors.vehicle = null;
      renderValidationErrors();
      renderVehicles();
      renderServices();
      renderSummary();
    });

    // Service selection
    dom.serviceGrid.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-service-id]");
      if (!btn) return;
      state.serviceId = btn.dataset.serviceId;
      state.errors.service = null;
      renderValidationErrors();
      renderServices();
      renderSummary();
    });

    // Extras multi-toggle
    dom.extrasGrid.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-extra-id]");
      if (!btn) return;
      const id = btn.dataset.extraId;
      if (state.extraIds.includes(id)) {
        state.extraIds = state.extraIds.filter((item) => item !== id);
      } else {
        state.extraIds.push(id);
      }
      renderExtras();
      renderSummary();
    });

    // Quick dates
    dom.quickDates.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-date]");
      if (!btn) return;
      handleDateChange(btn.dataset.date);
    });

    // Native date picker
    dom.bookingDate.addEventListener("change", (event) => {
      handleDateChange(event.target.value);
    });

    // Time slots
    dom.timeSlotsGrid.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-slot]");
      if (!btn || btn.disabled) return;
      const slot = btn.dataset.slot;
      if (!Storage.isSlotAvailable(state.date, slot)) {
        renderTimeSlots();
        showToast(t("toasts.slotJustTaken"), "error");
        return;
      }
      state.time = slot;
      state.errors.slot = null;
      renderValidationErrors();
      renderTimeSlots();
      renderSummary();
    });

    // Live input error clearing
    dom.customerName.addEventListener("input", () => {
      if (dom.customerName.value.trim().length >= 2) {
        state.errors.name = null;
        renderValidationErrors();
      }
    });

    dom.customerContact.addEventListener("input", () => {
      if (isValidContact(dom.customerContact.value)) {
        state.errors.contact = null;
        renderValidationErrors();
      }
    });

    dom.carModel.addEventListener("input", () => {
      if (dom.carModel.value.trim().length >= 2) {
        state.errors.carModel = null;
        renderValidationErrors();
      }
    });

    // Booking submit
    dom.bookingForm.addEventListener("submit", handleBookingSubmit);

    // Stepper navigation
    document.querySelectorAll("[data-step-target]").forEach((btn) => {
      btn.addEventListener("click", () => {
        scrollToElement(document.getElementById(btn.dataset.stepTarget));
      });
    });

    // Summary jump buttons (desktop & mobile)
    const handleSummaryJump = (btn) => {
      const targetId = btn.dataset.target;
      if (targetId === "bookingForm") {
        scrollToElement(dom.bookingForm);
        window.setTimeout(() => dom.customerName.focus({ preventScroll: true }), 260);
      } else {
        scrollToElement(document.getElementById(targetId));
      }
    };

    dom.summaryActionBtn.addEventListener("click", () => handleSummaryJump(dom.summaryActionBtn));
    dom.mobileActionBtn.addEventListener("click", () => handleSummaryJump(dom.mobileActionBtn));

    // Mobile drawer
    dom.mobileDrawerToggle.addEventListener("click", () => {
      dom.mobileDrawerToggle.setAttribute("aria-expanded", "true");
      openModal(dom.mobileSummaryDrawer);
    });

    dom.closeMobileDrawerBtn.addEventListener("click", () => {
      dom.mobileDrawerToggle.setAttribute("aria-expanded", "false");
      closeModal(dom.mobileSummaryDrawer);
    });

    dom.mobileSummaryDrawer.addEventListener("click", (event) => {
      if (event.target === dom.mobileSummaryDrawer) {
        dom.mobileDrawerToggle.setAttribute("aria-expanded", "false");
        closeModal(dom.mobileSummaryDrawer);
      }
    });

    // Confirmation modal actions
    dom.copyWhatsappBtn.addEventListener("click", copyWhatsAppMessage);
    dom.newBookingBtn.addEventListener("click", resetConfiguratorForNewBooking);

    // Workshop modal open/close
    const openWorkshop = () => {
      renderWorkshopList();
      openModal(dom.workshopModal);
    };

    dom.openWorkshopBtn.addEventListener("click", openWorkshop);
    dom.footerWorkshopBtn.addEventListener("click", openWorkshop);
    dom.restoreDemoBtn.addEventListener("click", handleRestoreDemo);

    dom.workshopList.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-delete-id]");
      if (!btn) return;
      handleDeleteAppointment(btn.dataset.deleteId);
    });

    // Generic modal close buttons & backdrop clicks
    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        closeModal(document.getElementById(btn.dataset.closeModal));
      });
    });

    [dom.confirmationModal, dom.workshopModal].forEach((overlay) => {
      overlay.addEventListener("click", (event) => {
        if (event.target === overlay) {
          closeModal(overlay);
        }
      });
    });

    // Keyboard Escape closes open modal or drawer
    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;
      if (!dom.mobileSummaryDrawer.hidden) {
        dom.mobileDrawerToggle.setAttribute("aria-expanded", "false");
        closeModal(dom.mobileSummaryDrawer);
      } else if (!dom.workshopModal.hidden) {
        closeModal(dom.workshopModal);
      } else if (!dom.confirmationModal.hidden) {
        closeModal(dom.confirmationModal);
      }
    });
  }

  function init() {
    cacheDom();

    // Seed 4 demo appointments on first visit only
    Storage.seedDemoData(false);

    // Apply persisted language (defaults to "es")
    applyStaticTranslations();

    // Configure date picker starting from tomorrow
    dom.bookingDate.min = Dates.getMinBookingDate();
    state.date = Dates.getFirstAvailableDate();
    dom.bookingDate.value = state.date;

    renderVehicles();
    renderServices();
    renderExtras();
    renderQuickDates();
    renderTimeSlots();
    renderSummary();
    updateWorkshopBadge();
    bindEvents();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})(window, document);
