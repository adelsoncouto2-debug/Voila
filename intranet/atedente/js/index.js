const dashboardScriptUrl = document.currentScript.src;
const dashboardReportUrl = new URL("../json/relatorios.json", dashboardScriptUrl);
const dashboardMonthId = "2026-08";

async function getDashboardData() {
  const mockData = {
    userName: "Maria",
    kpis: [
      {
        id: "revenue",
        label: "Receita do Mês",
        value: "R$ 120.450,00",
        icon: "💲",
        deltaPercent: 18.6,
        deltaLabel: "em relação a abril",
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
        id: "conversion",
        label: "Taxa de conversão",
        value: "27,6%",
        icon: "📈",
        deltaPercent: 18.6,
        deltaLabel: "em relação a abril",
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
    customerActivity: [
      {
        clientName: "Mariana Alves",
        action: "Cadastrou-se na plataforma",
        time: "há 12 min",
      },
      {
        clientName: "Pedro Henrique",
        action: "Favoritou o destino Tóquio",
        time: "há 40 min",
      },
      {
        clientName: "Juliana Santos",
        action: "Concluiu uma reserva",
        time: "há 1h",
      },
      {
        clientName: "Rafael Souza",
        action: "Entrou em contato via chat",
        time: "há 2h",
      },
    ],
  };

  return mockData;
}
// Ícones SVG brancos (substituem os emojis)
const kpiIcons = {
  revenue: `
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1.41 16.09V20h-2.67v-1.93c-1.71-.36-3.16-1.46-3.27-3.4h1.96c.1 1.05.82 1.87 2.65 1.87 1.96 0 2.4-.98 2.4-1.59 0-.83-.44-1.61-2.67-2.14-2.48-.6-4.18-1.62-4.18-3.67 0-1.72 1.39-2.84 3.11-3.21V4h2.67v1.95c1.86.45 2.79 1.86 2.85 3.39H14.3c-.05-1.11-.64-1.87-2.22-1.87-1.5 0-2.4.68-2.4 1.64 0 .84.65 1.39 2.67 1.91s4.18 1.39 4.18 3.91c-.01 1.83-1.38 2.83-3.12 3.16z" fill="currentColor"/>
    </svg>`,
  bookings: `
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 6h-4V4c0-1.11-.89-2-2-2h-4c-1.11 0-2 .89-2 2v2H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-6 0h-4V4h4v2z" fill="currentColor"/>
    </svg>`,
  promotions: `
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M21.41 11.58l-9-9C12.05 2.22 11.55 2 11 2H4c-1.1 0-2 .9-2 2v7c0 .55.22 1.05.59 1.42l9 9c.36.36.86.58 1.41.58s1.05-.22 1.41-.59l7-7c.37-.36.59-.86.59-1.41s-.23-1.06-.59-1.42zM5.5 7C4.67 7 4 6.33 4 5.5S4.67 4 5.5 4 7 4.67 7 5.5 6.33 7 5.5 7z" fill="currentColor"/>
    </svg>`,
  conversion: `
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M3.5 18.49l6-6.01 4 4L22 6.92l-1.41-1.41-7.09 7.97-4-4L2 16.99l1.5 1.5z" fill="currentColor"/>
    </svg>`,
};

function renderKpis(kpis) {
  const container = document.getElementById("kpiGrid");
  if (!container) return;

  container.innerHTML = kpis
    .map((kpi) => {
      const isNegative = kpi.deltaPercent < 0;
      const arrow = isNegative ? "↓" : "↑";
      const deltaClass = isNegative ? "kpi-delta negative" : "kpi-delta";
      const deltaAbs = Math.abs(kpi.deltaPercent).toLocaleString("pt-BR", {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1,
      });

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
            <span class="${deltaClass}">${arrow} ${deltaAbs}%</span>
            <span>${kpi.deltaLabel}</span>
          </div>
        </div>
      `;
    })
    .join("");
}

const dashboardNumber = new Intl.NumberFormat("pt-BR");
const dashboardPercent = new Intl.NumberFormat("pt-BR", {
  style: "percent",
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});
const dashboardPercentChange = new Intl.NumberFormat("pt-BR", {
  style: "percent",
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

function renderAttendanceChart(months) {
  const container = document.getElementById("attendanceChart");
  if (!months.length) {
    container.innerHTML =
      '<p class="dashboard-report-empty">Não há dados de atendimentos por mês.</p>';
    return;
  }

  const maxTotal = Math.max(
    ...months.map(
      (month) => Number(month.clientsServed) + Number(month.clientsMissed),
    ),
    1,
  );
  const monthNames = new Intl.DateTimeFormat("pt-BR", { month: "short", timeZone: "UTC" });

  container.innerHTML = months
    .map((month) => {
      const served = Number(month.clientsServed);
      const missed = Number(month.clientsMissed);
      const total = served + missed;
      const servedWidth = (served / maxTotal) * 100;
      const missedWidth = (missed / maxTotal) * 100;
      const label = monthNames
        .format(new Date(`${month.month}-01T00:00:00Z`))
        .replace(".", "");

      return `
        <div class="attendance-row">
          <span class="attendance-month">${label}</span>
          <div
            class="attendance-track"
            role="img"
            aria-label="${label}: ${dashboardNumber.format(served)} atendidos e ${dashboardNumber.format(missed)} não atendidos"
          >
            <span class="attendance-bar-served" style="width: ${servedWidth}%"></span>
            <span class="attendance-bar-missed" style="width: ${missedWidth}%"></span>
          </div>
          <span class="attendance-total">${dashboardNumber.format(total)}</span>
        </div>
      `;
    })
    .join("");
}

function renderAugustSummary(months) {
  const current = months.find((month) => month.month === dashboardMonthId);
  const currentIndex = months.findIndex((month) => month.month === dashboardMonthId);
  const previous = currentIndex > 0 ? months[currentIndex - 1] : null;
  if (!current) throw new Error("O resumo de agosto não está disponível.");

  const served = Number(current.clientsServed);
  const missed = Number(current.clientsMissed);
  const attendanceRate = served + missed ? served / (served + missed) : 0;
  const bookings = Number(current.bookings);
  const conversionRate = served ? bookings / served : 0;
  const responseMinutes = Number(current.avgResponseMinutes);
  const ratingsCount = Number(current.ratingsCount);

  document.getElementById("summaryTitle").textContent = "Resumo de Agosto";
  document.getElementById("summaryDonut").innerHTML = `
    <svg class="dashboard-donut" viewBox="0 0 168 168" role="img" aria-label="Taxa de atendimento: ${dashboardPercent.format(attendanceRate)}">
      <circle class="dashboard-donut-track" cx="84" cy="84" r="64"></circle>
      <circle class="dashboard-donut-arc" cx="84" cy="84" r="64" stroke-dasharray="${2 * Math.PI * 64 * attendanceRate} ${2 * Math.PI * 64 * (1 - attendanceRate)}" transform="rotate(-90 84 84)"></circle>
      <text class="dashboard-donut-value" x="84" y="88" text-anchor="middle">${dashboardPercent.format(attendanceRate)}</text>
      <text class="dashboard-donut-label" x="84" y="108" text-anchor="middle">atendimento</text>
    </svg>
  `;

  const stats = [
    {
      label: "Reservas fechadas",
      value: dashboardNumber.format(bookings),
      change: previous && Number(previous.bookings)
        ? (bookings - Number(previous.bookings)) / Number(previous.bookings)
        : null,
      goodWhenDown: false,
    },
    {
      label: "Taxa de conversão",
      value: dashboardPercent.format(conversionRate),
      change: previous && Number(previous.bookings) && Number(previous.clientsServed)
        ? (conversionRate - Number(previous.bookings) / Number(previous.clientsServed)) /
          (Number(previous.bookings) / Number(previous.clientsServed))
        : null,
      goodWhenDown: false,
    },
    {
      label: "Tempo médio de resposta",
      value: `${dashboardNumber.format(responseMinutes)} min`,
      change: previous && Number(previous.avgResponseMinutes)
        ? (responseMinutes - Number(previous.avgResponseMinutes)) /
          Number(previous.avgResponseMinutes)
        : null,
      goodWhenDown: true,
    },
    {
      label: "Avaliações recebidas",
      value: dashboardNumber.format(ratingsCount),
      change: null,
    },
  ];

  document.getElementById("summaryStats").innerHTML = stats
    .map(({ label, value, change, goodWhenDown }) => {
      const delta = change === null
        ? ""
        : `<span class="dashboard-summary-delta${(goodWhenDown ? change <= 0 : change >= 0) ? "" : " negative"}">${change >= 0 ? "↑" : "↓"} ${dashboardPercentChange.format(Math.abs(change))}</span>`;
      return `<div class="dashboard-summary-stat"><dt>${label}</dt><dd>${value}${delta}</dd></div>`;
    })
    .join("");
}

async function renderDashboardReport() {
  try {
    const response = await fetch(dashboardReportUrl, {
      headers: { Accept: "application/json" },
    });
    if (!response.ok) {
      throw new Error(`Resposta inesperada do servidor (HTTP ${response.status}).`);
    }

    const report = await response.json();
    if (!Array.isArray(report.months)) {
      throw new Error("Os dados mensais do relatório estão inválidos.");
    }

    renderAttendanceChart(report.months);
    renderAugustSummary(report.months);
  } catch (error) {
    console.error("Erro ao carregar o resumo de atendimentos do dashboard:", error);
    document.getElementById("attendanceChart").innerHTML =
      '<p class="dashboard-report-empty">Não foi possível carregar os dados de atendimentos.</p>';
    document.getElementById("summaryDonut").innerHTML = "";
    document.getElementById("summaryStats").innerHTML =
      '<div class="dashboard-summary-stat"><dt>Resumo indisponível</dt><dd>Não foi possível carregar o resumo de agosto.</dd></div>';
  }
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

function renderCustomerActivity(activity) {
  const list = document.getElementById("customerActivityList");
  if (!list) return;

  list.innerHTML = activity
    .map((item) => {
      const initials = item.clientName
        .split(" ")
        .slice(0, 2)
        .map((n) => n[0])
        .join("")
        .toUpperCase();

      return `
        <li class="info-list-item">
          <div class="info-avatar">${initials}</div>
          <div class="info-main">
            <p class="info-title">${item.clientName}</p>
            <p class="info-sub">${item.action}</p>
          </div>
          <div class="info-side">
            <span class="info-time">${item.time}</span>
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
    renderCustomerActivity(data.customerActivity);
    renderDashboardReport();
  } catch (err) {
    console.error("Erro ao carregar o dashboard:", err);
  }
}

document.addEventListener("DOMContentLoaded", initDashboard);
