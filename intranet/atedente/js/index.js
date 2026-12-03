const dashboardScriptUrl = document.currentScript.src;
const dashboardReportUrl = new URL("../json/relatorios.json", dashboardScriptUrl);
const dashboardMonthId = "2026-08";

async function getDashboardData() {
  const mockData = {
    userName: "Maria",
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
  peopleServed: `
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="9" cy="8" r="3" stroke="currentColor" stroke-width="2"/>
      <path d="M3 20v-1a6 6 0 0 1 12 0v1M16 5.2a3 3 0 0 1 0 5.6M18 14a5 5 0 0 1 3 4.6V20" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
    </svg>`,
  bookings: `
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 6h-4V4c0-1.11-.89-2-2-2h-4c-1.11 0-2 .89-2 2v2H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-6 0h-4V4h4v2z" fill="currentColor"/>
    </svg>`,
  responseTime: `
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="13" r="8" stroke="currentColor" stroke-width="2"/>
      <path d="M12 9v4l3 2M9 2h6M12 2v3" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,
  rating: `
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
    </svg>`,
};

function renderKpis(kpis) {
  const container = document.getElementById("kpiGrid");
  if (!container) return;

  container.innerHTML = kpis
    .map((kpi) => {
      const isNegative = kpi.deltaPercent < 0;
      const isUnfavorable = kpi.goodWhenDown
        ? kpi.deltaPercent > 0
        : isNegative;
      const arrow = isNegative ? "↓" : "↑";
      const deltaClass = isUnfavorable ? "kpi-delta negative" : "kpi-delta";
      const hasDelta = Number.isFinite(kpi.deltaPercent);
      const deltaAbs = hasDelta
        ? Math.abs(kpi.deltaPercent).toLocaleString("pt-BR", {
            minimumFractionDigits: 1,
            maximumFractionDigits: 1,
          })
        : "";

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

function getRelativeChange(current, previous) {
  return previous > 0 ? (current - previous) / previous : null;
}

function buildAttendantKpis(months) {
  const currentIndex = months.findIndex(
    (month) => month.month === dashboardMonthId,
  );
  const current = months[currentIndex];
  const previous = currentIndex > 0 ? months[currentIndex - 1] : null;
  if (!current) throw new Error("Os indicadores de agosto não estão disponíveis.");

  const comparisons = "em relação ao mês anterior";
  const number = (value) => Number(value);
  const avgRating = number(current.avgRating);
  const responseMinutes = number(current.avgResponseMinutes);

  return [
    {
      id: "peopleServed",
      label: "Pessoas atendidas",
      value: dashboardNumber.format(number(current.clientsServed)),
      deltaPercent: previous
        ? getRelativeChange(number(current.clientsServed), number(previous.clientsServed))
        : null,
      deltaLabel: comparisons,
    },
    {
      id: "bookings",
      label: "Reservas realizadas",
      value: dashboardNumber.format(number(current.bookings)),
      deltaPercent: previous
        ? getRelativeChange(number(current.bookings), number(previous.bookings))
        : null,
      deltaLabel: comparisons,
    },
    {
      id: "responseTime",
      label: "Tempo médio de resposta",
      value: `${dashboardNumber.format(responseMinutes)} min`,
      deltaPercent: previous
        ? getRelativeChange(
            responseMinutes,
            number(previous.avgResponseMinutes),
          )
        : null,
      deltaLabel: comparisons,
      goodWhenDown: true,
    },
    {
      id: "rating",
      label: "Avaliação média",
      value: `${dashboardNumber.format(avgRating)}/5`,
      deltaPercent: previous
        ? getRelativeChange(avgRating, number(previous.avgRating))
        : null,
      deltaLabel: comparisons,
    },
  ];
}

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
      label: "Pessoas não atendidas",
      value: dashboardNumber.format(missed),
      change: previous && Number(previous.clientsMissed)
        ? (missed - Number(previous.clientsMissed)) /
          Number(previous.clientsMissed)
        : null,
      goodWhenDown: true,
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

    renderKpis(buildAttendantKpis(report.months));
    renderAttendanceChart(report.months);
    renderAugustSummary(report.months);
  } catch (error) {
    console.error("Erro ao carregar o resumo de atendimentos do dashboard:", error);
    document.getElementById("kpiGrid").textContent =
      "Não foi possível carregar os indicadores do atendente.";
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

    renderRecentBookings(data.recentBookings);
    renderCustomerActivity(data.customerActivity);
    renderDashboardReport();
  } catch (err) {
    console.error("Erro ao carregar o dashboard:", err);
  }
}

document.addEventListener("DOMContentLoaded", initDashboard);
