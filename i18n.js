(function (window) {
  "use strict";

  const LANG_STORAGE_KEY = "apex_lang";
  const SUPPORTED_LANGS = ["es", "en"];
  const DEFAULT_LANG = "es";

  const DICTIONARY = {
    es: {
      meta: {
        title: "Apex Detail — Configurador y Reserva de Detailing Automotriz",
        description:
          "Apex Detail — Estudio de detailing automotriz. Configura tu servicio, consulta disponibilidad real y solicita tu cita en menos de un minuto.",
      },
      skipLink: "Saltar al configurador",
      header: {
        brandAria: "Apex Detail inicio",
        tagline: "Estudio de Detailing Automotriz",
        hoursAria: "Horario de apertura",
        hours: "Lun – Sáb · 09:00 – 20:00",
        langToggleAria: "Seleccionar idioma",
        workshopBtn: "Panel Taller",
        workshopCountAria: "Citas activas",
      },
      hero: {
        eyebrow: "Cuidado de precisión · Presupuesto instantáneo",
        titleStart: "Devuelve a tu coche su ",
        titleAccent: "brillo de showroom",
        subtitle:
          "Configura el tratamiento a medida en 4 pasos, conoce el rango estimado al instante y reserva tu franja horaria disponible sin llamadas.",
      },
      stepper: {
        aria: "Progreso del configurador",
        vehicle: "Vehículo",
        service: "Servicio",
        extras: "Extras",
        booking: "Reserva",
      },
      steps: {
        pending: "Pendiente",
        ready: "Listo",
        optional: "Opcional",
        slotReady: "Horario listo",
        extraSingular: "extra",
        extraPlural: "extras",
        s1: {
          title: "Tipo de vehículo",
          desc: "La tarifa del servicio principal se ajusta según el tamaño y superficie a tratar.",
        },
        s2: {
          title: "Servicio principal",
          desc: "Elige el nivel de limpieza, corrección o protección que necesita tu vehículo.",
          basePriceTag: "Tarifa base",
          adjustedLabel: "Ajustado: {price} €",
          multiplierLabel: "Con x{mult}: ~{price} €",
          baseDuration: "~{hours}h base",
          popular: "Más pedido",
        },
        s3: {
          title: "Extras opcionales",
          desc: "Añade tratamientos específicos con tarifa fija. Puedes combinar varios o continuar sin extras.",
        },
        s4: {
          title: "Fecha, hora y datos de solicitud",
          desc: "Disponible a partir de mañana de lunes a sábado. Los domingos permanecemos cerrados.",
        },
      },
      agenda: {
        selectDate: "Selecciona una fecha",
        otherDate: "Otra fecha:",
        quickDatesAria: "Próximas fechas disponibles",
        timeSlot: "Franja horaria",
        timeSlotsAria: "Franjas horarias",
        legendFree: "Libre",
        legendBusy: "Ocupado",
        receptionNote:
          "La franja seleccionada corresponde a la hora de recepción y entrega del vehículo en el taller.",
        freeSingular: "libre",
        freePlural: "libres",
        full: "Completo",
        slotAvailable: "Disponible",
        slotOccupied: "Ocupado",
        slotSelected: "Elegida",
        slotClosedFallback:
          "Elige una fecha válida de lunes a sábado para ver los horarios.",
      },
      form: {
        divider: "Tus datos de contacto",
        nameLabel: "Nombre completo",
        namePlaceholder: "Ej. Laura Martínez",
        contactLabel: "Teléfono o email",
        contactPlaceholder: "Ej. 612 345 678 o nombre@correo.es",
        carModelLabel: "Marca y modelo del coche",
        carModelPlaceholder: "Ej. Audi A3 Sportback 2022",
        notesLabel: "Notas opcionales",
        notesOptionalTag: "(opcional)",
        notesPlaceholder:
          "Indica detalles útiles: manchas concretas, pelos de mascota, acabado mate, hora de recogida...",
        disclaimer:
          "Sin pago anticipado. Confirmaremos tu recepción tras revisar el estado del vehículo.",
        submit: "Confirmar solicitud de cita",
      },
      summary: {
        aria: "Resumen de tu configuración",
        eyebrow: "Tu presupuesto",
        title: "Resumen estimado",
        uncalculated: "Sin calcular",
        rangeLabel: "Rango estimado",
        rangePlaceholder: "Elige vehículo y servicio",
        rangeNote: "Precio estimado (±5%, redondeado a 5€)",
        vehicleRow: "Tipo de vehículo",
        multiplierSub: "Multiplicador de tamaño",
        serviceRow: "Servicio principal",
        unselected: "Sin elegir",
        basePriceInline: "{price} € base",
        baseCalcSub: "Base {price} € × {mult}",
        baseDurationSub: "Duración base ~{hours}h",
        extrasRow: "Extras opcionales",
        extraFixedSub: "Extra fijo",
        none: "Ninguno",
        appointmentLabel: "Cita seleccionada",
        appointmentPending: "Pendiente de elegir fecha y hora",
        appointmentChooseTime: "Elige hora",
        trust1: "Productos pH neutro",
        trust2: "Iluminación LED de inspección",
        actionVehicle: "Elegir tipo de vehículo",
        actionService: "Elegir servicio principal",
        actionAgenda: "Elegir fecha y hora",
        actionSubmit: "Completar y confirmar cita",
        mobileAria: "Resumen móvil",
        mobilePlaceholder: "Configura tu cita",
        mobileMetaStart: "Paso 1: elige tu vehículo y servicio",
        mobileMetaService: "Ahora elige el servicio principal",
        mobileMetaReady: "{duration} aprox. · Ver desglose",
        mobileCtaStep1: "Paso 1",
        mobileCtaStep2: "Paso 2",
        mobileCtaAgenda: "Agendar",
        mobileCtaSubmit: "Confirmar",
        drawerTitle: "Resumen de tu presupuesto",
        drawerCloseAria: "Cerrar resumen",
        drawerDurationPending: "Selecciona tipo de vehículo y servicio principal",
        drawerDurationReady: "Duración aproximada {duration} · ±5%, redondeado a 5€",
      },
      footer: {
        tagline: "Estudio de detailing automotriz",
        demoNote: "Modo demo: los datos se guardan localmente en tu navegador",
      },
      confirm: {
        closeAria: "Cerrar confirmación",
        title: "¡Solicitud registrada!",
        subtitle:
          "Tu franja horaria ha quedado bloqueada. Copia el resumen para enviarlo por WhatsApp.",
        rowDateTime: "Fecha y hora",
        rowVehicle: "Vehículo",
        rowService: "Servicio",
        rowExtras: "Extras",
        rowDuration: "Duración aprox.",
        rowRange: "Rango estimado",
        rowClient: "Cliente",
        rowContact: "Contacto",
        rowNotes: "Notas",
        noExtras: "Ninguno",
        whatsappHeading: "Mensaje listo para WhatsApp",
        copyBtn: "Copiar mensaje para WhatsApp",
        copiedBtn: "¡Mensaje copiado!",
        newBookingBtn: "Hacer otra reserva",
      },
      workshop: {
        title: "Panel Taller",
        closeAria: "Cerrar Panel Taller",
        countSingular: "cita",
        countPlural: "citas",
        subtitle:
          "Agenda ordenada cronológicamente. Al cancelar una cita se libera el hueco al instante.",
        toolbarNote:
          "Los cambios se reflejan inmediatamente en el selector de horarios.",
        restoreDemo: "Restaurar demo",
        emptyTitle: "No hay citas registradas",
        emptyDesc: "Todos los horarios de la agenda están libres en este momento.",
        emptyRestore: "Restaurar datos demo",
        demoTag: "Demo",
        cancelBtn: "Cancelar cita",
        noExtras: "Sin extras",
        priceFallback: "A consultar",
        clientLabel: "Cliente:",
        contactLabel: "Contacto:",
      },
      validation: {
        missingVehicle: "Selecciona un tipo de vehículo para continuar.",
        missingService: "Selecciona un servicio principal para continuar.",
        missingVehicleItem: "tipo de vehículo",
        missingServiceItem: "servicio principal",
        missingDateItem: "fecha válida",
        missingSlotItem: "franja horaria",
        missingPrefix: "Falta completar: {items}.",
        dateEmpty: "Selecciona una fecha a partir de mañana.",
        dateInvalid: "La fecha introducida no es válida.",
        datePast: "Las reservas están disponibles a partir de mañana ({minDate}).",
        dateSunday:
          "Los domingos el estudio permanece cerrado. Elige un día de lunes a sábado.",
        dateRequired: "Elige una fecha válida de lunes a sábado.",
        slotRequired: "Selecciona una franja horaria disponible.",
        nameInvalid: "Introduce tu nombre (mínimo 2 caracteres).",
        contactInvalid:
          "Introduce un teléfono válido (9-15 dígitos) o un email correcto.",
        carModelInvalid: "Indica la marca y modelo de tu coche.",
        slotTakenBeforeSave:
          "Ese horario acaba de ser reservado. Por favor, elige otra franja horaria disponible.",
        slotSaveFailed: "No se pudo reservar ese hueco porque ya está ocupado.",
      },
      toasts: {
        reviewFields: "Revisa los campos marcados antes de confirmar.",
        slotJustTaken: "Ese horario acaba de ocuparse.",
        bookingCreated: "Cita registrada correctamente.",
        demoRestored: "Se han restaurado las 4 citas demo en la agenda.",
        apptCancelled: "Cita cancelada. El horario ya vuelve a estar disponible.",
        whatsappCopied: "Mensaje copiado al portapapeles, listo para WhatsApp.",
        whatsappCopyError:
          "No se pudo copiar automáticamente. Selecciona el texto manualmente.",
      },
      whatsapp: {
        greeting: "Hola *Apex Detail* 👋",
        intro: "Acabo de solicitar una cita a través del configurador web.",
        ref: "Ref:",
        date: "Fecha:",
        time: "Hora:",
        vehicle: "Vehículo:",
        service: "Servicio:",
        extras: "Extras:",
        noExtras: "• Ninguno",
        duration: "Duración aprox.:",
        range: "Rango estimado:",
        rangeNote: "(±5%, redondeado a 5€)",
        name: "Nombre:",
        contact: "Contacto:",
        notes: "Notas:",
        closing: "¡Gracias! Quedo a la espera de confirmación.",
      },
      dates: {
        daysShort: ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"],
        daysLong: [
          "Domingo",
          "Lunes",
          "Martes",
          "Miércoles",
          "Jueves",
          "Viernes",
          "Sábado",
        ],
        monthsShort: [
          "Ene",
          "Feb",
          "Mar",
          "Abr",
          "May",
          "Jun",
          "Jul",
          "Ago",
          "Sep",
          "Oct",
          "Nov",
          "Dic",
        ],
        monthsLong: [
          "enero",
          "febrero",
          "marzo",
          "abril",
          "mayo",
          "junio",
          "julio",
          "agosto",
          "septiembre",
          "octubre",
          "noviembre",
          "diciembre",
        ],
        readablePattern: "{dayName}, {dayNum} de {monthName} de {year}",
      },
      vehicles: {
        compacto: { name: "Compacto / Utilitario" },
        berlina: { name: "Berlina / Coupé" },
        suv: { name: "SUV / 4x4" },
        furgoneta: { name: "Furgoneta / Monovolumen" },
      },
      services: {
        "lavado-esencial": {
          name: "Lavado Integral Esencial",
          features: [
            "Prelavado con espuma activa y guante de microfibra",
            "Limpieza de llantas, pasos de rueda y marcos",
            "Aspirado completo y acondicionamiento rápido interior",
          ],
        },
        "interior-profundo": {
          name: "Detailing Interior Profundo",
          features: [
            "Desinfección a vapor y extracción de tapicerías",
            "Limpieza detallada de plásticos, rejillas y consola",
            "Cristales interiores impecables y aroma neutro",
          ],
        },
        "pulido-1-paso": {
          name: "Pulido en 1 Paso / Corrección Ligera",
          features: [
            "Descontaminado químico y mecánico (clay bar)",
            "Corrección de swirls ligeros y realce de brillo",
            "Sellante sintético de protección hasta 6 meses",
          ],
        },
        "ceramico-completo": {
          name: "Tratamiento Cerámico Completo",
          features: [
            "Preparación intensiva y pulido de acabado espejo",
            "Recubrimiento cerámico 9H hidrofóbico multicapa",
            "Curado controlado e inspección bajo luz LED",
          ],
        },
      },
      extras: {
        faros: {
          name: "Restauración y pulido de faros",
          desc: "Elimina opacidad y amarilleo con sellado UV",
        },
        cuero: {
          name: "Limpieza e hidratación de cuero",
          desc: "Limpiador suave y nutrición mate sin brillos grasos",
        },
        ozono: {
          name: "Eliminación de olores con ozono",
          desc: "Tratamiento higienizante para cabina y conductos",
        },
        llantas: {
          name: "Descontaminación y sellado de llantas",
          desc: "Férrico pH neutro y capa protectora anti polvo de freno",
        },
        motor: {
          name: "Limpieza de compartimento motor",
          desc: "Desengrasado seguro y dressing satinado en plásticos",
        },
      },
    },

    en: {
      meta: {
        title: "Apex Detail — Automotive Detailing Configurator & Booking",
        description:
          "Apex Detail — Automotive detailing studio. Configure your service, check real-time availability and book your slot in under a minute.",
      },
      skipLink: "Skip to configurator",
      header: {
        brandAria: "Apex Detail home",
        tagline: "Automotive Detailing Studio",
        hoursAria: "Opening hours",
        hours: "Mon – Sat · 09:00 – 20:00",
        langToggleAria: "Select language",
        workshopBtn: "Workshop",
        workshopCountAria: "Active bookings",
      },
      hero: {
        eyebrow: "Precision care · Instant estimate",
        titleStart: "Restore your car's ",
        titleAccent: "showroom shine",
        subtitle:
          "Build a tailored detailing package in 4 steps, see your estimated price range instantly and reserve an available time slot with no phone calls.",
      },
      stepper: {
        aria: "Configurator progress",
        vehicle: "Vehicle",
        service: "Service",
        extras: "Extras",
        booking: "Booking",
      },
      steps: {
        pending: "Pending",
        ready: "Ready",
        optional: "Optional",
        slotReady: "Slot selected",
        extraSingular: "extra",
        extraPlural: "extras",
        s1: {
          title: "Vehicle type",
          desc: "The main service rate scales according to your vehicle's size and surface area.",
        },
        s2: {
          title: "Main service",
          desc: "Choose the level of cleaning, paint correction or protection your vehicle needs.",
          basePriceTag: "Base rate",
          adjustedLabel: "Adjusted: {price} €",
          multiplierLabel: "With x{mult}: ~{price} €",
          baseDuration: "~{hours}h base",
          popular: "Most popular",
        },
        s3: {
          title: "Optional extras",
          desc: "Add targeted treatments at a flat rate. Combine as many as you like or skip them.",
        },
        s4: {
          title: "Date, time & request details",
          desc: "Available starting tomorrow, Monday to Saturday. We are closed on Sundays.",
        },
      },
      agenda: {
        selectDate: "Select a date",
        otherDate: "Other date:",
        quickDatesAria: "Upcoming available dates",
        timeSlot: "Time slot",
        timeSlotsAria: "Time slots",
        legendFree: "Available",
        legendBusy: "Occupied",
        receptionNote:
          "The selected time slot corresponds to vehicle drop-off and handover at the studio.",
        freeSingular: "free",
        freePlural: "free",
        full: "Full",
        slotAvailable: "Available",
        slotOccupied: "Occupied",
        slotSelected: "Selected",
        slotClosedFallback:
          "Choose a valid date from Monday to Saturday to view available slots.",
      },
      form: {
        divider: "Your contact details",
        nameLabel: "Full name",
        namePlaceholder: "e.g. Alex Morgan",
        contactLabel: "Phone or email",
        contactPlaceholder: "e.g. 612 345 678 or name@email.com",
        carModelLabel: "Car make and model",
        carModelPlaceholder: "e.g. Audi A3 Sportback 2022",
        notesLabel: "Optional notes",
        notesOptionalTag: "(optional)",
        notesPlaceholder:
          "Share helpful details: specific stains, pet hair, matte finish, pickup time...",
        disclaimer:
          "No upfront payment. We will confirm drop-off after reviewing your vehicle's condition.",
        submit: "Confirm booking request",
      },
      summary: {
        aria: "Summary of your configuration",
        eyebrow: "Your quote",
        title: "Estimated summary",
        uncalculated: "Pending",
        rangeLabel: "Estimated range",
        rangePlaceholder: "Choose vehicle & service",
        rangeNote: "Estimated price (±5%, rounded to €5)",
        vehicleRow: "Vehicle type",
        multiplierSub: "Size multiplier",
        serviceRow: "Main service",
        unselected: "Not selected",
        basePriceInline: "{price} € base",
        baseCalcSub: "Base {price} € × {mult}",
        baseDurationSub: "Base duration ~{hours}h",
        extrasRow: "Optional extras",
        extraFixedSub: "Flat-rate extra",
        none: "None",
        appointmentLabel: "Selected slot",
        appointmentPending: "Date and time not selected yet",
        appointmentChooseTime: "Choose time",
        trust1: "pH-neutral products",
        trust2: "LED inspection lighting",
        actionVehicle: "Choose vehicle type",
        actionService: "Choose main service",
        actionAgenda: "Choose date & time",
        actionSubmit: "Complete & confirm booking",
        mobileAria: "Mobile summary",
        mobilePlaceholder: "Build your quote",
        mobileMetaStart: "Step 1: choose vehicle & service",
        mobileMetaService: "Now choose your main service",
        mobileMetaReady: "{duration} est. · View breakdown",
        mobileCtaStep1: "Step 1",
        mobileCtaStep2: "Step 2",
        mobileCtaAgenda: "Schedule",
        mobileCtaSubmit: "Confirm",
        drawerTitle: "Your quote summary",
        drawerCloseAria: "Close summary",
        drawerDurationPending: "Select vehicle type and main service",
        drawerDurationReady: "Estimated duration {duration} · ±5%, rounded to €5",
      },
      footer: {
        tagline: "Automotive detailing studio",
        demoNote: "Demo mode: data is stored locally in your browser",
      },
      confirm: {
        closeAria: "Close confirmation",
        title: "Request registered!",
        subtitle:
          "Your time slot has been reserved. Copy the summary below to send it via WhatsApp.",
        rowDateTime: "Date & time",
        rowVehicle: "Vehicle",
        rowService: "Service",
        rowExtras: "Extras",
        rowDuration: "Est. duration",
        rowRange: "Estimated range",
        rowClient: "Client",
        rowContact: "Contact",
        rowNotes: "Notes",
        noExtras: "None",
        whatsappHeading: "Message ready for WhatsApp",
        copyBtn: "Copy message for WhatsApp",
        copiedBtn: "Message copied!",
        newBookingBtn: "Make another booking",
      },
      workshop: {
        title: "Workshop Panel",
        closeAria: "Close Workshop Panel",
        countSingular: "booking",
        countPlural: "bookings",
        subtitle:
          "Bookings sorted chronologically. Cancelling a booking frees the slot immediately.",
        toolbarNote:
          "Changes are reflected instantly in the time slot selector.",
        restoreDemo: "Restore demo",
        emptyTitle: "No bookings found",
        emptyDesc: "All time slots on the schedule are currently available.",
        emptyRestore: "Restore demo data",
        demoTag: "Demo",
        cancelBtn: "Cancel booking",
        noExtras: "No extras",
        priceFallback: "On request",
        clientLabel: "Client:",
        contactLabel: "Contact:",
      },
      validation: {
        missingVehicle: "Please select a vehicle type to continue.",
        missingService: "Please select a main service to continue.",
        missingVehicleItem: "vehicle type",
        missingServiceItem: "main service",
        missingDateItem: "valid date",
        missingSlotItem: "time slot",
        missingPrefix: "Still missing: {items}.",
        dateEmpty: "Please select a date starting from tomorrow.",
        dateInvalid: "The selected date is not valid.",
        datePast: "Bookings are available starting tomorrow ({minDate}).",
        dateSunday:
          "Our studio is closed on Sundays. Please pick a day from Monday to Saturday.",
        dateRequired: "Choose a valid date from Monday to Saturday.",
        slotRequired: "Please select an available time slot.",
        nameInvalid: "Enter your name (at least 2 characters).",
        contactInvalid:
          "Enter a valid phone number (9–15 digits) or a valid email address.",
        carModelInvalid: "Please enter your car's make and model.",
        slotTakenBeforeSave:
          "That time slot was just taken. Please select another available slot.",
        slotSaveFailed: "Could not reserve that slot because it is already occupied.",
      },
      toasts: {
        reviewFields: "Please review the highlighted fields before confirming.",
        slotJustTaken: "That time slot was just taken.",
        bookingCreated: "Booking registered successfully.",
        demoRestored: "The 4 demo bookings have been restored.",
        apptCancelled: "Booking cancelled. The time slot is now available again.",
        whatsappCopied: "Message copied to clipboard, ready for WhatsApp.",
        whatsappCopyError:
          "Could not copy automatically. Please select the text manually.",
      },
      whatsapp: {
        greeting: "Hi *Apex Detail* 👋",
        intro: "I just requested a booking through the web configurator.",
        ref: "Ref:",
        date: "Date:",
        time: "Time:",
        vehicle: "Vehicle:",
        service: "Service:",
        extras: "Extras:",
        noExtras: "• None",
        duration: "Est. duration:",
        range: "Estimated range:",
        rangeNote: "(±5%, rounded to €5)",
        name: "Name:",
        contact: "Contact:",
        notes: "Notes:",
        closing: "Thanks! Looking forward to your confirmation.",
      },
      dates: {
        daysShort: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
        daysLong: [
          "Sunday",
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        monthsShort: [
          "Jan",
          "Feb",
          "Mar",
          "Apr",
          "May",
          "Jun",
          "Jul",
          "Aug",
          "Sep",
          "Oct",
          "Nov",
          "Dec",
        ],
        monthsLong: [
          "January",
          "February",
          "March",
          "April",
          "May",
          "June",
          "July",
          "August",
          "September",
          "October",
          "November",
          "December",
        ],
        readablePattern: "{dayName}, {monthName} {dayNum}, {year}",
      },
      vehicles: {
        compacto: { name: "Compact / City Car" },
        berlina: { name: "Sedan / Coupé" },
        suv: { name: "SUV / 4x4" },
        furgoneta: { name: "Van / Minivan" },
      },
      services: {
        "lavado-esencial": {
          name: "Essential Full Wash",
          features: [
            "Active foam pre-wash and microfiber hand wash",
            "Wheel faces, arches and door jamb cleaning",
            "Full vacuum and light interior wipe-down",
          ],
        },
        "interior-profundo": {
          name: "Deep Interior Detailing",
          features: [
            "Steam sanitization and upholstery extraction",
            "Detailed cleaning of trim, vents and console",
            "Streak-free interior glass and neutral finish",
          ],
        },
        "pulido-1-paso": {
          name: "1-Step Polish / Light Correction",
          features: [
            "Chemical & mechanical decontamination (clay bar)",
            "Light swirl removal and gloss enhancement",
            "Synthetic paint sealant lasting up to 6 months",
          ],
        },
        "ceramico-completo": {
          name: "Full Ceramic Coating",
          features: [
            "Intensive prep and mirror-finish polishing",
            "Multi-layer hydrophobic 9H ceramic coating",
            "Controlled curing and LED paint inspection",
          ],
        },
      },
      extras: {
        faros: {
          name: "Headlight restoration & polish",
          desc: "Removes haze and yellowing with UV sealant",
        },
        cuero: {
          name: "Leather cleaning & conditioning",
          desc: "Gentle cleaner and matte nourishment with no greasy shine",
        },
        ozono: {
          name: "Ozone odor removal",
          desc: "Sanitizing treatment for cabin and air vents",
        },
        llantas: {
          name: "Wheel decontamination & sealing",
          desc: "pH-neutral iron remover and brake-dust shield",
        },
        motor: {
          name: "Engine bay detailing",
          desc: "Safe degreasing and satin dressing on plastics",
        },
      },
    },
  };

  function normalizeLang(lang) {
    const clean = typeof lang === "string" ? lang.trim().toLowerCase() : "";
    return SUPPORTED_LANGS.includes(clean) ? clean : DEFAULT_LANG;
  }

  function getLang() {
    try {
      const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
      return normalizeLang(saved);
    } catch (_err) {
      return DEFAULT_LANG;
    }
  }

  function setLang(lang) {
    const next = normalizeLang(lang);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch (_err) {
      // Ignore storage write issues in restricted modes
    }
    return next;
  }

  function resolveKey(obj, key) {
    if (!obj || typeof key !== "string") return undefined;
    return key.split(".").reduce((acc, part) => {
      if (acc != null && Object.prototype.hasOwnProperty.call(acc, part)) {
        return acc[part];
      }
      return undefined;
    }, obj);
  }

  function t(key, vars) {
    const lang = getLang();
    let value = resolveKey(DICTIONARY[lang], key);
    if (value === undefined) {
      value = resolveKey(DICTIONARY[DEFAULT_LANG], key);
    }
    if (value === undefined) {
      return key;
    }
    if (typeof value === "string" && vars && typeof vars === "object") {
      return value.replace(/\{(\w+)\}/g, (_match, name) =>
        Object.prototype.hasOwnProperty.call(vars, name) ? String(vars[name]) : `{${name}}`
      );
    }
    return value;
  }

  window.ApexI18n = {
    STORAGE_KEY: LANG_STORAGE_KEY,
    SUPPORTED_LANGS,
    dictionary: DICTIONARY,
    getLang,
    setLang,
    t,
  };
})(window);
