/* =========================================================
   Semana 16 — Acessibilidade e Usabilidade
   HTML/CSS/JS puro. Sem dependências.
   ========================================================= */

/* ---------- Menu mobile ---------- */
function setupMobileMenu() {
  const toggle = document.getElementById("navToggle");
  const nav = document.getElementById("mainNav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });

  // Fecha ao clicar em um link (mobile)
  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

/* ---------- Tema claro/escuro ---------- */
function setupThemeToggle() {
  const btn = document.getElementById("themeToggle");
  const label = document.getElementById("themeLabel");
  if (!btn) return;

  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const saved = localStorage.getItem("tema");
  const startDark = saved ? saved === "dark" : prefersDark;

  const apply = (dark) => {
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
    btn.setAttribute("aria-pressed", String(dark));
    if (label) label.textContent = dark ? "Modo claro" : "Modo escuro";
  };

  apply(startDark);

  btn.addEventListener("click", () => {
    const dark = document.documentElement.getAttribute("data-theme") !== "dark";
    apply(dark);
    localStorage.setItem("tema", dark ? "dark" : "light");
  });
}

/* ---------- Consoles de código ao vivo ---------- */
function setupCodeConsoles() {
  document.querySelectorAll("[data-console]").forEach((box) => {
    const editor = box.querySelector(".code-editor");
    const frame = box.querySelector(".console-frame");
    const runBtn = box.querySelector(".console-run");
    if (!editor || !frame || !runBtn) return;

    const run = () => {
      const html =
        '<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8">' +
        "<style>body{font-family:system-ui,-apple-system,sans-serif;margin:16px;color:#16202e;background:#fff;line-height:1.6}img{max-width:100%}button{cursor:pointer;font:inherit;padding:8px 14px;border-radius:8px;border:1px solid #4f46e5;background:#4f46e5;color:#fff}input{font:inherit;padding:6px 10px;border:1px solid #c9d0dc;border-radius:6px}label{font-weight:600;display:block;margin-bottom:4px}</style>" +
        "</head><body>" +
        editor.value +
        "</body></html>";
      // srcdoc funciona mesmo com sandbox restrito (sem allow-same-origin)
      frame.srcdoc = html;
    };

    runBtn.addEventListener("click", run);
    // Executa uma vez ao carregar para já mostrar o resultado
    run();
  });
}

/* ---------- Quiz ---------- */
const QUIZ = [
  {
    q: "O que significa a sigla POUR, base da acessibilidade (WCAG)?",
    options: [
      "Perceptível, Operável, Compreensível (Understandable) e Robusto",
      "Popular, Online, Único e Rápido",
      "Público, Otimizado, Usável e Responsivo",
    ],
    answer: 0,
    explain: "POUR = Perceivable, Operable, Understandable, Robust — os 4 princípios da WCAG.",
  },
  {
    q: "Qual das imagens abaixo é acessível para um leitor de tela?",
    code: '<img src="logo.png">\n<img src="logo.png" alt="Logotipo da escola">',
    options: [
      "A primeira, porque é mais curta",
      "A segunda, porque tem o atributo alt descrevendo a imagem",
      "As duas são iguais para o leitor de tela",
    ],
    answer: 1,
    explain: "Sem alt, o leitor de tela não consegue descrever a imagem. O alt descritivo é essencial.",
  },
  {
    q: "Para ligar um rótulo a um campo de formulário, o correto é:",
    code: '<label for="email">E-mail</label>\n<input id="email" type="email">',
    options: [
      "O for do label deve ser igual ao id do input",
      "O for do label deve ser igual ao type do input",
      "Não é necessário ligar label e input",
    ],
    answer: 0,
    explain: "O atributo for do <label> precisa ter o mesmo valor do id do <input> para associá-los.",
  },
  {
    q: "Num teste de usabilidade, qual é a atitude correta do observador?",
    options: [
      "Ajudar o usuário sempre que ele hesitar",
      "Observar e anotar sem interferir, deixando a pessoa tentar sozinha",
      "Fazer a tarefa pelo usuário para ganhar tempo",
    ],
    answer: 1,
    explain: "O objetivo é descobrir onde as pessoas travam — por isso não se deve ajudar durante o teste.",
  },
  {
    q: "Qual media query faz uma interface adaptativa respeitar quem prefere menos animação?",
    code: "@media (________) {\n  * { transition: none; }\n}",
    options: [
      "prefers-color-scheme: dark",
      "min-width: 768px",
      "prefers-reduced-motion: reduce",
    ],
    answer: 2,
    explain: "prefers-reduced-motion: reduce detecta quem pediu menos movimento no sistema.",
  },
  {
    q: "Sobre navegação por teclado, o que é essencial garantir?",
    options: [
      "Que o foco fique visível e dê para alcançar tudo usando a tecla Tab",
      "Que só funcione com o mouse",
      "Remover o contorno de foco para ficar mais bonito",
    ],
    answer: 0,
    explain: "Muita gente navega só pelo teclado. O foco visível e o acesso via Tab são obrigatórios.",
  },
];

function buildQuiz() {
  const form = document.getElementById("quiz-form");
  if (!form) return;
  form.innerHTML = "";

  QUIZ.forEach((item, qi) => {
    const fs = document.createElement("fieldset");
    fs.className = "question";
    fs.id = "q" + qi;

    const legend = document.createElement("legend");
    legend.innerHTML =
      '<span class="q-number">' + (qi + 1) + ".</span>" + escapeHtml(item.q);
    fs.appendChild(legend);

    if (item.code) {
      const pre = document.createElement("pre");
      const code = document.createElement("code");
      code.textContent = item.code;
      pre.appendChild(code);
      fs.appendChild(pre);
    }

    item.options.forEach((opt, oi) => {
      const wrap = document.createElement("div");
      wrap.className = "option";
      wrap.dataset.index = String(oi);

      const id = "q" + qi + "-o" + oi;
      const label = document.createElement("label");
      label.setAttribute("for", id);

      const input = document.createElement("input");
      input.type = "radio";
      input.name = "q" + qi;
      input.id = id;
      input.value = String(oi);

      const span = document.createElement("span");
      span.className = "option-text";
      span.innerHTML = optionHtml(opt);

      const tick = document.createElement("span");
      tick.className = "tick";
      tick.setAttribute("aria-hidden", "true");

      label.appendChild(input);
      label.appendChild(span);
      label.appendChild(tick);
      wrap.appendChild(label);
      fs.appendChild(wrap);
    });

    const fb = document.createElement("p");
    fb.className = "q-feedback";
    fb.id = "fb" + qi;
    fb.hidden = true;
    fs.appendChild(fb);

    form.appendChild(fs);
  });
}

// Permite <code>...</code> nas opções sem abrir a porta para HTML arbitrário
function optionHtml(text) {
  return escapeHtml(text).replace(/`([^`]+)`/g, "<code>$1</code>");
}
function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function gradeQuiz() {
  let score = 0;
  let answered = 0;

  QUIZ.forEach((item, qi) => {
    const fs = document.getElementById("q" + qi);
    const chosen = document.querySelector('input[name="q' + qi + '"]:checked');
    const fb = document.getElementById("fb" + qi);
    fs.classList.add("answered");

    // limpa estados anteriores
    fs.querySelectorAll(".option").forEach((o) => {
      o.classList.remove("correct", "incorrect");
      o.querySelector(".tick").textContent = "";
    });

    const correctOpt = fs.querySelector('.option[data-index="' + item.answer + '"]');
    correctOpt.classList.add("correct");
    correctOpt.querySelector(".tick").textContent = "✓";

    if (chosen) {
      answered++;
      const chosenIndex = Number(chosen.value);
      if (chosenIndex === item.answer) {
        score++;
        fb.className = "q-feedback ok";
        fb.textContent = "Correto! " + item.explain;
      } else {
        const chosenOpt = fs.querySelector('.option[data-index="' + chosenIndex + '"]');
        chosenOpt.classList.add("incorrect");
        chosenOpt.querySelector(".tick").textContent = "✗";
        fb.className = "q-feedback no";
        fb.textContent = "Quase! " + item.explain;
      }
    } else {
      fb.className = "q-feedback no";
      fb.textContent = "Sem resposta. " + item.explain;
    }
    fb.hidden = false;
  });

  const result = document.getElementById("quiz-result");
  const total = QUIZ.length;
  let msg;
  if (score === total) msg = "Perfeito! Você mandou muito bem.";
  else if (score >= total * 0.6) msg = "Muito bom! Revise os pontos marcados e você fecha tudo.";
  else msg = "Vamos revisar juntos os conceitos marcados acima.";

  result.classList.add("show");
  result.innerHTML =
    '<span class="score">' + score + " / " + total + " acertos</span>" + msg;
  result.scrollIntoView({ behavior: "smooth", block: "center" });
}

function resetQuiz() {
  document.getElementById("quiz-form").reset();
  buildQuiz();
  const result = document.getElementById("quiz-result");
  result.classList.remove("show");
  result.innerHTML = "";
  document.getElementById("quiz").scrollIntoView({ behavior: "smooth", block: "start" });
}

function setupQuiz() {
  buildQuiz();
  const submit = document.getElementById("quiz-submit");
  const reset = document.getElementById("quiz-reset");
  if (submit) submit.addEventListener("click", gradeQuiz);
  if (reset) reset.addEventListener("click", resetQuiz);
}

/* ---------- Init ---------- */
function init() {
  setupMobileMenu();
  setupThemeToggle();
  setupCodeConsoles();
  setupQuiz();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
