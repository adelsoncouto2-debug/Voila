async function getDashboardData() {
  const mockData = {
    userName: "Maria",
    kpis: [
      {
        id: "trips",
        label: "Viagens cadastradas",
        value: "12",
        icon: "",
        deltaPercent: null,
        deltaLabel: "no catálogo atual",
      },
      {
        id: "bookings",
        label: "Reservas Realizadas",
        value: "853",
        icon: "💼",
        deltaPercent: 12.6,
        deltaLabel: "em relação a abril",
      },
      {
        id: "promotions",
        label: "Promoções Ativas",
        value: "12",
        icon: "🏷️",
        deltaPercent: 18.6,
        deltaLabel: "em relação a abril",
      },
      {
        id: "activeReservations",
        label: "Reservas ativas",
        value: "4",
        icon: "",
        deltaPercent: null,
        deltaLabel: "reservadas ou marcadas",
      },
    ],
    recentBookings: [
      {
        clientName: "Ricardo Soares",
        description: "Pacote Paris · 5 noites",
        value: "R$ 8.450,00",
        status: "confirmed",
      },
      {
        clientName: "Ricardo Boa",
        description: "Voo + Hotel · Tóquio",
        value: "R$ 12.300,00",
        status: "pending",
      },
      {
        clientName: "Ricardo Boaventura",
        description: "Cruzeiro Rio–Santos",
        value: "R$ 3.200,00",
        status: "confirmed",
      },
      {
        clientName: "Ricardo Soares Boaventura",
        description: "Pacote Maldivas",
        value: "R$ 15.900,00",
        status: "confirmed",
      },
    ],
  };

  return mockData;
}
// Ícones SVG brancos (substituem os emojis)
const kpiIcons = {
  trips: `
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 10.5c0 5.4-8 11-8 11s-8-5.6-8-11a8 8 0 1 1 16 0Z" stroke="currentColor" stroke-width="2"/>
      <circle cx="12" cy="10.5" r="2.5" stroke="currentColor" stroke-width="2"/>
    </svg>`,
  bookings: `
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 6h-4V4c0-1.11-.89-2-2-2h-4c-1.11 0-2 .89-2 2v2H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-6 0h-4V4h4v2z" fill="currentColor"/>
    </svg>`,
  promotions: `
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="m20.6 13.4-7.2 7.2a2 2 0 0 1-2.8 0l-8.2-8.2A2 2 0 0 1 1.8 11V4a2 2 0 0 1 2-2h7a2 2 0 0 1 1.4.6l8.4 8a2 2 0 0 1 0 2.8Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="7" cy="7" r="1.5" fill="currentColor"/>
      <path d="m14 7 3 3m-7 4 3 3" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
    </svg>`,
  activeReservations: `
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="3" y="5" width="18" height="16" rx="2" stroke="currentColor" stroke-width="2"/>
      <path d="M16 3v4M8 3v4M3 10h18M8 15l2 2 4-4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,
};

function renderKpis(kpis) {
  const container = document.getElementById("kpiGrid");
  if (!container) return;

  container.innerHTML = kpis
    .map((kpi) => {
      const isNegative = kpi.deltaPercent < 0;
      const arrow = isNegative ? "↓" : "↑";
      const hasDelta = Number.isFinite(kpi.deltaPercent);
      const deltaClass = isNegative ? "kpi-delta negative" : "kpi-delta";
      const deltaAbs = hasDelta
        ? Math.abs(kpi.deltaPercent).toLocaleString("pt-BR", {
            minimumFractionDigits: 1,
            maximumFractionDigits: 1,
          })
        : "";

      // Usa o SVG correspondente ou fallback
      const iconSvg = kpiIcons[kpi.id] || kpi.icon;

      return `
        <div class="kpi-card" data-kpi-id="${kpi.id}">
          <div class="kpi-card-top">
            <div class="kpi-icon">${iconSvg}</div>
            <div>
              <p class="kpi-label">${kpi.label}</p>
              <p class="kpi-value">${kpi.value}</p>
            </div>
          </div>
          <div class="kpi-card-footer">
            ${hasDelta ? `<span class="${deltaClass}">${arrow} ${deltaAbs}%</span>` : ""}
            <span>${kpi.deltaLabel}</span>
          </div>
        </div>
      `;
    })
    .join("");
}

function renderRecentBookings(bookings) {
  const list = document.getElementById("recentBookingsList");
  if (!list) return;

  list.innerHTML = bookings
    .map((booking) => {
      const initials = booking.clientName
        .split(" ")
        .slice(0, 2)
        .map((n) => n[0])
        .join("")
        .toUpperCase();

      const tagClass =
        booking.status === "confirmed"
          ? "info-tag-confirmed"
          : "info-tag-pending";
      const tagLabel =
        booking.status === "confirmed" ? "Confirmada" : "Pendente";

      return `
        <li class="info-list-item">
          <div class="info-avatar">${initials}</div>
          <div class="info-main">
            <p class="info-title">${booking.clientName}</p>
            <p class="info-sub">${booking.description}</p>
          </div>
          <div class="info-side">
            <p class="info-value">${booking.value}</p>
            <span class="info-tag ${tagClass}">${tagLabel}</span>
          </div>
        </li>
      `;
    })
    .join("");
}

async function initDashboard() {
  try {
    const data = await getDashboardData();

    const nameEl = document.getElementById("dashUserName");
    if (nameEl && data.userName) nameEl.textContent = data.userName;

    renderKpis(data.kpis);
    renderRecentBookings(data.recentBookings);
  } catch (err) {
    console.error("Erro ao carregar o dashboard:", err);
  }
}

document.addEventListener("DOMContentLoaded", initDashboard);
