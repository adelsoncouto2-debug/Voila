function getBasePath() {
  if (location.hostname.endsWith("github.io")) {
    const partes = location.pathname.split("/").filter(Boolean);
    return partes.length > 0 ? "/" + partes[0] : "";
  }
  return "";
}

function basePath(caminho) {
  if (!caminho.startsWith("/")) caminho = "/" + caminho;
  return getBasePath() + caminho;
}

if (!window.adminSwitchInitialized) {
  const adminSwitchScript = document.createElement("script");
  adminSwitchScript.src = basePath("/js/admin-switch.js");
  document.head.appendChild(adminSwitchScript);
}

fetch(basePath("/components/header.html"))
  .then((r) => r.text())
  .then((html) => {
    html = html.replace(/(src|href)="\.\.\//g, `$1="${basePath("/")}`);

    document.getElementById("header").innerHTML = html;

    function mostrarNotificacao(mensagem, tipo = "success") {
      document.querySelector(".site-toast")?.remove();
      const toast = document.createElement("div");
      toast.className = `site-toast ${tipo}`;
      toast.setAttribute("role", tipo === "success" ? "status" : "alert");
      toast.innerHTML = `
        <span class="site-toast-icon">${tipo === "success" ? "✓" : "!"}</span>
        <span>${mensagem}</span>
      `;
      document.body.appendChild(toast);
      requestAnimationFrame(() => toast.classList.add("open"));
      window.setTimeout(() => {
        toast.classList.remove("open");
        window.setTimeout(() => toast.remove(), 250);
      }, 3200);
    }

    const menuToggle = document.querySelector(".menu-toggle");
    const headerNavigation = document.querySelector(".header-text");

    if (menuToggle && headerNavigation) {
      menuToggle.addEventListener("click", function (event) {
        event.stopPropagation();
        const isOpen = headerNavigation.classList.toggle("open");
        menuToggle.classList.toggle("open", isOpen);
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute(
          "aria-label",
          isOpen ? "Fechar menu" : "Abrir menu",
        );
      });

      headerNavigation.addEventListener("click", function (event) {
        event.stopPropagation();
      });

      document.addEventListener("click", function () {
        headerNavigation.classList.remove("open");
        menuToggle.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Abrir menu");
      });

      window.addEventListener("resize", function () {
        if (window.innerWidth > 850) {
          headerNavigation.classList.remove("open");
          menuToggle.classList.remove("open");
          menuToggle.setAttribute("aria-expanded", "false");
          menuToggle.setAttribute("aria-label", "Abrir menu");
        }
      });
    }

    const pagina = window.location.pathname.split("/").pop() || "index.html";

    document.querySelectorAll(".header-text a.text").forEach((link) => {
      const href = link.getAttribute("href").split("/").pop();
      if (href === pagina) {
        link.classList.remove("text");
        link.classList.add("text-selected");
      }
    });

    const vai = document.querySelector(".vai-container");
    if (vai && pagina === "vai.html") {
      vai.classList.add("active");
    }
    const loginContainer = document.querySelector(".login-container");
    const loginButton = document.querySelector(".login");
    const dropdown = document.querySelector(".user-dropdown");

    loginButton.addEventListener("click", function (e) {
      e.stopPropagation();
      dropdown.classList.toggle("open");
    });

    document.addEventListener("click", function () {
      dropdown.classList.remove("open");
      userDropdown.classList.remove("open");
      notificationDropdown.classList.remove("open");
    });

    dropdown.addEventListener("click", function (e) {
      e.stopPropagation();
    });

    const loginModal = document.querySelector(".login-modal");
    const emailButton = document.querySelector(".dropdown-email");
    const closeButton = document.querySelector(".login-close");

    emailButton.addEventListener("click", function (e) {
      e.stopPropagation();
      dropdown.classList.remove("open");
      loginModal.classList.add("open");
    });

    closeButton.addEventListener("click", function () {
      loginModal.classList.remove("open");
    });

    loginModal.addEventListener("click", function (e) {
      if (e.target === loginModal) {
        loginModal.classList.remove("open");
      }
    });

    const password = document.getElementById("password");
    const eye = document.querySelector(".eye-icon");

    eye.addEventListener("click", function () {
      if (password.type === "password") {
        password.type = "text";
        eye.src = basePath("/img/eye-off.svg");
      } else {
        password.type = "password";
        eye.src = basePath("/img/eye.svg");
      }
    });

    const forgotLink = document.querySelector(".forgot-password");
    const forgotModal = document.querySelector(".forgot-modal");
    const forgotCloseButton = document.querySelector(".forgot-close");

    forgotLink.addEventListener("click", function (e) {
      e.preventDefault();
      loginModal.classList.remove("open");
      forgotModal.classList.add("open");
    });

    forgotCloseButton.addEventListener("click", function () {
      forgotModal.classList.remove("open");
    });

    forgotModal.addEventListener("click", function (e) {
      if (e.target === forgotModal) {
        forgotModal.classList.remove("open");
      }
    });
    const loggedContainer = document.querySelector(".logged-container");
    const userButton = document.querySelector(".user-button");
    const userDropdown = document.querySelector(".user-dropdown-logged");
    const userNameSpan = document.querySelector(".user-button .user-name");
    const dropdownName = document.querySelector(".user-dropdown-name");
    const dropdownEmail = document.querySelector(".user-dropdown-email");
    const btnLogout = document.getElementById("btn-logout");

    userButton.addEventListener("click", function (e) {
      e.stopPropagation();
      notificationDropdown.classList.remove("open");
      userDropdown.classList.toggle("open");
    });

    userDropdown.addEventListener("click", function (e) {
      e.stopPropagation();
    });
    const notificationButton = document.querySelector(".notification-button");
    const notificationDropdown = document.querySelector(
      ".notification-dropdown",
    );
    const notificationBadge = document.querySelector(".notification-badge");
    const btnMarcarLidas = document.getElementById("btn-marcar-lidas");

    notificationButton.addEventListener("click", function (e) {
      e.stopPropagation();
      userDropdown.classList.remove("open");
      notificationDropdown.classList.toggle("open");
    });

    notificationDropdown.addEventListener("click", function (e) {
      e.stopPropagation();
    });

    btnMarcarLidas.addEventListener("click", function () {
      document
        .querySelectorAll(".notification-item.unread")
        .forEach((item) => item.classList.remove("unread"));
      notificationBadge.classList.add("hidden");
    });

    function entrar(nome, email) {
      userNameSpan.textContent = "Olá, " + nome;
      dropdownName.textContent = nome;
      dropdownEmail.textContent = email;
      loginContainer.classList.add("hidden");
      loggedContainer.classList.remove("hidden");
      dropdown.classList.remove("open");
      loginModal.classList.remove("open");
    }

    function sair() {
      sessionStorage.removeItem("usuarioLogado");
      loggedContainer.classList.add("hidden");
      loginContainer.classList.remove("hidden");
      userDropdown.classList.remove("open");
      notificationDropdown.classList.remove("open");
    }

    btnLogout.addEventListener("click", function (e) {
      e.stopPropagation();
      sair();
    });
    const btnEfetuarLogin = document.getElementById("btn-efetuar-login");
    const loginEmailInput = document.getElementById("login-email");
    const loginPasswordInput = document.getElementById("password");

    btnEfetuarLogin.addEventListener("click", () => {
      const usuario = loginEmailInput.value.trim();
      const senha = loginPasswordInput.value.trim();
      if (usuario === "Voila@gmail.com" && senha === "1234") {
        mostrarNotificacao("Login realizado com sucesso!");
        sessionStorage.setItem("usuarioLogado", usuario);
        window.setTimeout(
          () => (window.location.href = basePath("/intranet/atedente/index.html")),
          500,
        );
      } else if (usuario === "ricardo@iftm.edu.br" && senha === "1234") {
        mostrarNotificacao("Login realizado com sucesso!");
        sessionStorage.setItem("usuarioLogado", usuario);
        entrar("Ricardo", usuario);
        sessionStorage.setItem("usuarioLogado", usuario);
      } else if (usuario === "ceo@voila.com" && senha === "1234") {
        mostrarNotificacao("Login realizado com sucesso!");
        sessionStorage.setItem("usuarioLogado", usuario);
        window.setTimeout(
          () => (window.location.href = basePath("/intranet/ceo/index.html")),
          500,
        );
      } else {
        mostrarNotificacao("Usuário ou senha incorretos.", "error");
      }
    });

    const usuarioSalvo = sessionStorage.getItem("usuarioLogado");
    if (usuarioSalvo) {
      if (usuarioSalvo === "Voila@gmail.com") {
        entrar("Admin", usuarioSalvo);
      } else if (usuarioSalvo === "ceo@voila.com") {
        entrar("CEO", usuarioSalvo);
      } else {
        entrar("Ricardo", usuarioSalvo);
      }
    }
  })
  .catch((erro) => console.error("Erro ao carregar o header:", erro));
