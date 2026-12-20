(function (window) {
  "use strict";

  const STORAGE_KEY = "apex_appointments";
  const TIME_SLOTS = ["09:00", "11:00", "16:00", "18:00"];

  function pad2(num) {
    return String(num).padStart(2, "0");
  }

  function formatDateISO(dateObj) {
    const year = dateObj.getFullYear();
    const month = pad2(dateObj.getMonth() + 1);
    const day = pad2(dateObj.getDate());
    return `${year}-${month}-${day}`;
  }

  function parseDateISO(isoStr) {
    if (typeof isoStr !== "string") return null;
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoStr.trim());
    if (!match) return null;
    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);
    const date = new Date(year, month - 1, day);
    if (
      date.getFullYear() !== year ||
      date.getMonth() !== month - 1 ||
      date.getDate() !== day
    ) {
      return null;
    }
    return date;
  }

  function isSunday(isoStr) {
    const parsed = parseDateISO(isoStr);
    if (!parsed) return false;
    return parsed.getDay() === 0;
  }

  function getTodayLocal() {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }

  function getMinBookingDate() {
    const tomorrow = getTodayLocal();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return formatDateISO(tomorrow);
  }

  function isDateInPastOrToday(isoStr) {
    const parsed = parseDateISO(isoStr);
    if (!parsed) return true;
    const today = getTodayLocal();
    return parsed.getTime() <= today.getTime();
  }

  function getNextWorkingDates(count) {
    const results = [];
    const cursor = getTodayLocal();
    cursor.setDate(cursor.getDate() + 1);

    while (results.length < count) {
      if (cursor.getDay() !== 0) {
        results.push(formatDateISO(cursor));
      }
      cursor.setDate(cursor.getDate() + 1);
    }

    return results;
  }

  function getFirstAvailableDate() {
    return getNextWorkingDates(1)[0];
  }

  function generateAppointmentId() {
    const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let suffix = "";
    for (let i = 0; i < 4; i += 1) {
      suffix += alphabet.charAt(Math.floor(Math.random() * alphabet.length));
    }
    return `APX-${suffix}`;
  }

  function sortAppointments(list) {
    return list.slice().sort((a, b) => {
      const keyA = `${a.date || ""} ${a.time || ""}`;
      const keyB = `${b.date || ""} ${b.time || ""}`;
      return keyA.localeCompare(keyB);
    });
  }

  function readRawAppointments() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (_err) {
      return [];
    }
  }

  function writeRawAppointments(list) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  }

  function getAppointments() {
    return sortAppointments(readRawAppointments());
  }

  function isSlotAvailable(date, time) {
    if (!parseDateISO(date) || isSunday(date) || isDateInPastOrToday(date)) {
      return false;
    }
    if (!TIME_SLOTS.includes(time)) {
      return false;
    }
    const appointments = readRawAppointments();
    return !appointments.some((appt) => appt.date === date && appt.time === time);
  }

  function saveAppointment(appointment) {
    if (!appointment || !isSlotAvailable(appointment.date, appointment.time)) {
      return { ok: false, error: "SLOT_TAKEN" };
    }

    const appointments = readRawAppointments();
    let id = appointment.id || generateAppointmentId();
    const existingIds = new Set(appointments.map((item) => item.id));
    while (existingIds.has(id)) {
      id = generateAppointmentId();
    }

    const saved = {
      ...appointment,
      id,
      createdAt: appointment.createdAt || new Date().toISOString(),
    };

    appointments.push(saved);
    writeRawAppointments(sortAppointments(appointments));

    return { ok: true, appointment: saved };
  }

  function deleteAppointment(id) {
    const appointments = readRawAppointments();
    const next = appointments.filter((item) => item.id !== id);
    if (next.length === appointments.length) {
      return false;
    }
    writeRawAppointments(sortAppointments(next));
    return true;
  }

  function buildDemoAppointments() {
    const [d0, d1, d2] = getNextWorkingDates(3);
    const createdAt = new Date().toISOString();

    return sortAppointments([
      {
        id: "APX-D101",
        date: d0,
        time: "09:00",
        customerName: "Carlos Mendoza",
        customerContact: "612 345 678",
        carModel: "Porsche 911 Carrera",
        vehicleId: "berlina",
        vehicleName: "Berlina / Coupé",
        vehicleMultiplier: 1.15,
        serviceId: "pulido-1-paso",
        serviceName: "Pulido en 1 Paso / Corrección Ligera",
        serviceBasePrice: 240,
        extras: [
          {
            id: "llantas",
            name: "Descontaminación y sellado de llantas",
            price: 35,
          },
        ],
        exactPrice: 311,
        priceMin: 295,
        priceMax: 325,
        durationHours: 8.5,
        durationLabel: "~8h 30min",
        notes: "Swirls leves en capó y aletas delanteras.",
        createdAt,
        isDemo: true,
      },
      {
        id: "APX-D102",
        date: d0,
        time: "18:00",
        customerName: "Elena Navarro",
        customerContact: "elena.navarro@ejemplo.es",
        carModel: "Audi Q5 S-Line",
        vehicleId: "suv",
        vehicleName: "SUV / 4x4",
        vehicleMultiplier: 1.3,
        serviceId: "interior-profundo",
        serviceName: "Detailing Interior Profundo",
        serviceBasePrice: 110,
        extras: [
          {
            id: "cuero",
            name: "Limpieza e hidratación de cuero",
            price: 45,
          },
          {
            id: "ozono",
            name: "Eliminación de olores con ozono",
            price: 30,
          },
        ],
        exactPrice: 218,
        priceMin: 205,
        priceMax: 230,
        durationHours: 6.5,
        durationLabel: "~6h 30min",
        notes: "Tapicería beige, especial cuidado en asientos delanteros.",
        createdAt,
        isDemo: true,
      },
      {
        id: "APX-D103",
        date: d1,
        time: "16:00",
        customerName: "Javier Ruiz",
        customerContact: "644 890 123",
        carModel: "Volkswagen Golf GTI",
        vehicleId: "compacto",
        vehicleName: "Compacto / Utilitario",
        vehicleMultiplier: 1.0,
        serviceId: "lavado-esencial",
        serviceName: "Lavado Integral Esencial",
        serviceBasePrice: 60,
        extras: [
          {
            id: "faros",
            name: "Restauración y pulido de faros",
            price: 40,
          },
        ],
        exactPrice: 100,
        priceMin: 95,
        priceMax: 105,
        durationHours: 3,
        durationLabel: "~3h",
        notes: "Faros ligeramente opacos por el sol.",
        createdAt,
        isDemo: true,
      },
      {
        id: "APX-D104",
        date: d2,
        time: "09:00",
        customerName: "Sofía Delgado",
        customerContact: "sofia.delgado@ejemplo.es",
        carModel: "Mercedes-Benz Clase V",
        vehicleId: "furgoneta",
        vehicleName: "Furgoneta / Monovolumen",
        vehicleMultiplier: 1.45,
        serviceId: "ceramico-completo",
        serviceName: "Tratamiento Cerámico Completo",
        serviceBasePrice: 450,
        extras: [
          {
            id: "motor",
            name: "Limpieza de compartimento motor",
            price: 40,
          },
        ],
        exactPrice: 692.5,
        priceMin: 660,
        priceMax: 725,
        durationHours: 21,
        durationLabel: "~21h",
        notes: "Vehículo recién adquirido, entrega con protección cerámica completa.",
        createdAt,
        isDemo: true,
      },
    ]);
  }

  function seedDemoData(force) {
    const shouldForce = Boolean(force);
    if (!shouldForce && window.localStorage.getItem(STORAGE_KEY) !== null) {
      return getAppointments();
    }
    const demo = buildDemoAppointments();
    writeRawAppointments(demo);
    return demo;
  }

  window.ApexStorage = {
    STORAGE_KEY,
    TIME_SLOTS,
    getAppointments,
    saveAppointment,
    deleteAppointment,
    isSlotAvailable,
    seedDemoData,
    dates: {
      formatDateISO,
      parseDateISO,
      isSunday,
      isDateInPastOrToday,
      getMinBookingDate,
      getNextWorkingDates,
      getFirstAvailableDate,
    },
  };
})(window);
