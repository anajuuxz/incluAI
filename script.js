// ===== incluAI — script comum a todas as páginas =====

// BANCO DE DADOS LOCAL
const DB = {
  get(k, d) {
    try {
      return JSON.parse(localStorage.getItem("incluai_" + k)) ?? d;
    } catch {
      return d;
    }
  },

  set(k, v) {
    localStorage.setItem("incluai_" + k, JSON.stringify(v));
  },
};

// USUÁRIO
const user = () => DB.get("user", null);

// NOTIFICAÇÕES
function toast(t) {
  let el = document.querySelector(".toast");

  if (!el) {
    el = document.createElement("div");
    el.className = "toast";
    el.setAttribute("role", "status");
    document.body.appendChild(el);
  }

  el.textContent = t;
  el.classList.add("show");

  setTimeout(() => el.classList.remove("show"), 2800);
}

// CABEÇALHO E RODAPÉ
function layout() {
  const logged = !!user();
  const page = location.pathname.split("/").pop() || "index.html";

  const links = logged
    ? [
        ["index.html", "Sobre"],
        ["deficiencias.html", "Deficiências"],
        ["assistente.html", "Assistente"],
        ["pesquisas.html", "Pesquisas"],
        ["avaliar.html", "Avaliar"],
        ["perfil.html", "Perfil"],
        ["contato.html", "Contato"]
      ]
    : [
        ["index.html", "Sobre"],
        ["deficiencias.html", "Deficiências"],
        ["contato.html", "Contato"],
        ["cadastro.html", "Cadastrar"]
      ];

  document.body.insertAdjacentHTML("afterbegin", `
    <a class="skip" href="#conteudo">Pular para o conteúdo</a>

    <header>
      <div class="container nav">

        <a class="logo" href="index.html" aria-label="incluAI, início">
          inclu<span>AI</span>
        </a>

        <button
          class="menu-btn"
          aria-label="Abrir menu"
          aria-expanded="false"
          type="button"
        >☰</button>

        <ul class="links">
          ${links.map(([h, t]) => `
            <li>
              <a href="${h}" class="${h === page ? "active" : ""}">
                ${t}
              </a>
            </li>
          `).join("")}

          ${logged ? `
            <li>
              <a href="#" id="sair">Sair</a>
            </li>
          ` : ""}
        </ul>

      </div>
    </header>
  `);

  document.body.insertAdjacentHTML("beforeend", `
    <footer>
      <div class="container">
        <strong>incluAI</strong>
        <span>Tecnologia para uma cidade sem barreiras.</span>
        <a href="termos-privacidade.html" style="color:var(--cream)">
          Termos de Uso e Privacidade
        </a>
      </div>
    </footer>
  `);

  // MENU RESPONSIVO
  const btn = document.querySelector(".menu-btn");
  const ul = document.querySelector(".links");

  btn.onclick = () => {
    const o = ul.classList.toggle("open");
    btn.setAttribute("aria-expanded", o);
  };

  // BOTÃO SAIR — FIREBASE
  const s = document.getElementById("sair");

  if (s) {
    s.onclick = async (e) => {
      e.preventDefault();

      try {
        const { auth } = await import("./firebase.js");

        const { signOut } = await import(
          "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js"
        );

        await signOut(auth);

        DB.set("user", null);

        location.href = "index.html";

      } catch (erro) {
        console.error("Erro ao sair:", erro);
        toast("Não foi possível sair da conta.");
      }
    };
  }
}

// PÁGINAS QUE EXIGEM CADASTRO
function requireLogin() {
  if (!user()) {
    location.href = "cadastro.html";
  }
}

// EFEITO 3D NOS CARDS
function cardEffects() {
  document.querySelectorAll(".card").forEach(card => {

    card.addEventListener("pointermove", event => {
      if (event.pointerType !== "mouse") return;

      const rect = card.getBoundingClientRect();

      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;

      const rotateX = (0.5 - y) * 8;
      const rotateY = (x - 0.5) * 8;

      card.style.transform = `
        translateY(-9px)
        perspective(800px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        scale(1.025)
      `;
    });

    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });

  });
}

// EFEITO 3D NA IMAGEM PRINCIPAL
function imageEffects() {
  document.querySelectorAll(".hero-img").forEach(container => {

    const img = container.querySelector("img");

    if (!img) return;

    container.addEventListener("pointermove", event => {
      if (event.pointerType !== "mouse") return;

      const rect = container.getBoundingClientRect();

      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;

      const rotateX = (0.5 - y) * 8;
      const rotateY = (x - 0.5) * 8;

      img.style.transform = `
        perspective(800px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        translateY(-9px)
        scale(1.025)
      `;
    });

    container.addEventListener("pointerleave", () => {
      img.style.transform = "";
    });

  });
}

// INICIALIZAÇÃO DOS EFEITOS
function initializeEffects() {
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (reduceMotion) return;

  cardEffects();
  imageEffects();
}

// INICIALIZAÇÃO GERAL
document.addEventListener("DOMContentLoaded", () => {
  layout();
  initializeEffects();
});
