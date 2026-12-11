/* ════════════ CONFIGURACIÓN FORMSPREE ════════════
   1. Crea un formulario gratis en https://formspree.io
   2. Pega tu endpoint aquí abajo, por ejemplo:
      const FORMSPREE_ENDPOINT = "https://formspree.io/f/tuCodigoAqui";
   Mientras esté vacío, el formulario valida los datos y guarda una copia local en el navegador. */
const FORMSPREE_ENDPOINT = "https://formspree.io/f/mkjbjgpe";

const PROGRAM_LEVELS = [
  {
    name: "Zero to Hero",
    color: "#C8FF00",
    weeks: [
      {
        num: 1,
        icon: "👋",
        title: "Who Are You?",
        tip: "'Hello' y 'Hey' suenan más naturales que 'Good morning' con gente de tu edad.",
        phrases: [
          ["Hello", "Hola"],
          ["What's your name?", "¿Cómo te llamas?"],
          ["Nice to meet you", "Mucho gusto"]
        ]
      },
      {
        num: 2,
        icon: "🌎",
        title: "Your World",
        tip: "'Awesome', 'cool' y 'nice' son los adjetivos más usados en inglés informal.",
        phrases: [
          ["It's awesome", "Está increíble"],
          ["Where do you live?", "¿Dónde vives?"],
          ["My favorite", "Mi favorito/a"]
        ]
      },
      {
        num: 3,
        icon: "⏰",
        title: "Daily Vibes",
        tip: "Recuerda la 's' en tercera persona del presente: he works, she eats.",
        phrases: [
          ["I wake up at 7", "Me despierto a las 7"],
          ["On weekends", "Los fines de semana"],
          ["After lunch", "Después del almuerzo"]
        ]
      },
      {
        num: 4,
        icon: "🍔",
        title: "Out & About",
        tip: "Añade 'please' a cada pedido. Marca la diferencia entre sonar educado o grosero.",
        phrases: [
          ["Can I have...?", "¿Me puede dar...?"],
          ["How much is this?", "¿Cuánto cuesta?"],
          ["The check, please", "La cuenta, por favor"]
        ]
      }
    ]
  },
  {
    name: "Level Up",
    color: "#FF2D6F",
    weeks: [
      {
        num: 1,
        icon: "📖",
        title: "Tell Your Story",
        tip: "El pasado no cambia por persona: I went, you went, he went. Sin 's'.",
        phrases: [
          ["It was amazing", "Fue increíble"],
          ["I used to...", "Yo solía..."],
          ["I ended up...", "Terminé..."]
        ]
      },
      {
        num: 2,
        icon: "🚀",
        title: "Dream Big",
        tip: "'Going to' = planes concretos. 'Will' = decisiones espontáneas o predicciones.",
        phrases: [
          ["My goal is to", "Mi meta es"],
          ["I can't wait to", "No puedo esperar para"],
          ["Someday I'll...", "Algún día voy a..."]
        ]
      },
      {
        num: 3,
        icon: "😎",
        title: "Sound Native",
        tip: "'I'm down' es tu frase más versátil: significa que estás de acuerdo o quieres ir.",
        phrases: [
          ["I'm down", "Me apunto"],
          ["For real?", "¿En serio?"],
          ["It's a vibe", "Tiene buena onda"]
        ]
      },
      {
        num: 4,
        icon: "⚔️",
        title: "Battle Ready",
        tip: "Empieza con 'In my opinion' o 'I believe': suena más seguro que solo 'I think'.",
        phrases: [
          ["In my opinion...", "En mi opinión..."],
          ["On the other hand", "Por otro lado"],
          ["To sum up", "En resumen"]
        ]
      }
    ]
  },
  {
    name: "Fluent AF",
    color: "#00E5FF",
    weeks: [
      {
        num: 1,
        icon: "💼",
        title: "Career Mode",
        tip: "En entrevistas di 'I bring value through...' en vez de frases genéricas.",
        phrases: [
          ["I bring value through", "Aporto valor mediante"],
          ["I'm a quick learner", "Aprendo rápido"],
          ["Let's schedule a call", "Agendemos una llamada"]
        ]
      },
      {
        num: 2,
        icon: "🧠",
        title: "Think Different",
        tip: "Aprende 2 idioms por semana y úsalos de verdad: así suenas nativo.",
        phrases: [
          ["Break a leg", "¡Mucha suerte!"],
          ["Hit the nail on the head", "Dar en el clavo"],
          ["The ball is in your court", "Te toca a ti"]
        ]
      },
      {
        num: 3,
        icon: "🎤",
        title: "Own The Room",
        tip: "'To kick things off' y 'To wrap up' son las frases que más usarás al presentar.",
        phrases: [
          ["To kick things off", "Para comenzar"],
          ["Let me elaborate", "Déjenme explicar"],
          ["To wrap up", "Para concluir"]
        ]
      },
      {
        num: 4,
        icon: "🌊",
        title: "Full Immersion",
        tip: "Semana final: usa estas frases en conversaciones reales, sin español por 24 horas.",
        phrases: [
          ["I couldn't agree more", "Estoy totalmente de acuerdo"],
          ["Bear in mind", "Ten en cuenta"],
          ["A blessing in disguise", "Un mal que por bien viene"]
        ]
      }
    ]
  }
];

function speakEnglish(text, triggerBtn) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  document.querySelectorAll(".speak-mini.playing").forEach((b) => b.classList.remove("playing"));

  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "en-US";
  utter.rate = 0.88;
  const voice = window.speechSynthesis.getVoices().find((v) => v.lang && v.lang.startsWith("en"));
  if (voice) utter.voice = voice;

  if (triggerBtn) {
    triggerBtn.classList.add("playing");
    utter.onend = () => triggerBtn.classList.remove("playing");
    utter.onerror = () => triggerBtn.classList.remove("playing");
  }
  window.speechSynthesis.speak(utter);
}

// Menú móvil
const menuToggle = document.getElementById("menu-toggle");
const mobileMenu = document.getElementById("mobile-menu");
if (menuToggle && mobileMenu) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Demo interactiva en el Hero con XP en vivo
const demoStage = document.getElementById("demo-stage");
const demoTabs = document.querySelectorAll(".demo-tab");
const demoXpEl = document.getElementById("demo-xp");
let demoXp = 120;
let currentDemo = "flashcard";
let cardFlipped = false;
let quizResult = null;
let quizRewarded = false;

function bumpDemoXp(points) {
  demoXp += points;
  if (demoXpEl) demoXpEl.textContent = String(demoXp);
}

function renderDemo() {
  if (!demoStage) return;

  if (currentDemo === "flashcard") {
    demoStage.innerHTML = `
      <div>
        <div class="demo-label">${cardFlipped ? "TRADUCCIÓN" : "INGLÉS · TOCA LA TARJETA"}</div>
        <div class="demo-card-box" id="demo-card-flip" role="button" tabindex="0">
          <div class="syne demo-word ${cardFlipped ? "" : "text-lime"}">
            ${cardFlipped ? "Me apunto" : "I'm down"}
          </div>
          <div style="font-size:0.82rem;color:var(--muted)">
            ${cardFlipped ? '"Party tonight? I\'m down!"' : "Toca para revelar traducción y ejemplo"}
          </div>
        </div>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px">
        <button class="demo-audio-btn" id="demo-speak">🔊 Escuchar</button>
        <span style="font-size:0.75rem;color:var(--muted)">Level Up · S3</span>
      </div>
    `;
    const flipBox = document.getElementById("demo-card-flip");
    const toggleFlip = () => {
      cardFlipped = !cardFlipped;
      renderDemo();
    };
    flipBox.addEventListener("click", toggleFlip);
    flipBox.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleFlip();
      }
    });
    document.getElementById("demo-speak").addEventListener("click", (e) => speakEnglish("I'm down", e.currentTarget));
    return;
  }

  if (currentDemo === "quiz") {
    const options = [
      { text: "A. Dar en el clavo", ok: true },
      { text: "B. Costar un ojo de la cara", ok: false },
      { text: "C. Estar indeciso", ok: false }
    ];
    demoStage.innerHTML = `
      <div>
        <div class="demo-label">VOCAB WARS · +20 XP</div>
        <div class="syne demo-word text-cyan" style="font-size:1.3rem">Hit the nail on the head</div>
        <div class="demo-quiz-opts">
          ${options
            .map((opt, idx) => {
              let cls = "demo-quiz-opt";
              if (quizResult !== null) {
                if (opt.ok) cls += " right";
                else if (idx === quizResult) cls += " wrong";
              }
              return `<button class="${cls}" data-q="${idx}">${opt.text}</button>`;
            })
            .join("")}
        </div>
      </div>
      <div style="font-size:0.76rem;color:${quizResult === 0 ? "var(--lime)" : "var(--muted)"};margin-top:8px">
        ${quizResult === 0 ? "🎉 ¡Correcto! +20 XP sumados arriba" : quizResult !== null ? "💪 Casi — prueba con la opción A" : "Elige la traducción correcta"}
      </div>
    `;
    demoStage.querySelectorAll("[data-q]").forEach((btn) => {
      btn.addEventListener("click", () => {
        quizResult = Number(btn.getAttribute("data-q"));
        if (quizResult === 0 && !quizRewarded) {
          quizRewarded = true;
          bumpDemoXp(20);
        }
        renderDemo();
      });
    });
    return;
  }

  demoStage.innerHTML = `
    <div>
      <div class="demo-label" style="margin-bottom:10px">ENGLISH BATTLE · TURNO 2/4</div>
      <div class="demo-bubble user">In my opinion, working from home saves time and boosts focus.</div>
      <div class="demo-bubble ai">Interesting point! However, don't you think remote work makes teamwork harder?</div>
    </div>
    <a href="app.html" class="btn btn-lime btn-sm" style="width:100%">Responder en la App →</a>
  `;
}

demoTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    currentDemo = tab.getAttribute("data-demo");
    cardFlipped = false;
    quizResult = null;
    demoTabs.forEach((t) => {
      const active = t === tab;
      t.classList.toggle("active", active);
      t.setAttribute("aria-selected", String(active));
    });
    renderDemo();
  });
});

renderDemo();

// Selector de niveles del programa
const levelPanel = document.getElementById("level-panel");
const levelTabs = document.querySelectorAll(".level-tab");

function renderLevel(index) {
  const level = PROGRAM_LEVELS[index];
  if (!level || !levelPanel) return;

  levelPanel.innerHTML = `
    <div class="weeks-grid">
      ${level.weeks
        .map(
          (week) => `
        <article class="week-card">
          <div class="week-top">
            <div class="week-icon" style="background:${level.color}1F">${week.icon}</div>
            <div>
              <div class="week-num" style="color:${level.color}">Semana ${week.num} · ${level.name}</div>
              <h3 class="syne week-title">${week.title}</h3>
            </div>
          </div>
          <div class="week-tip">💡 ${week.tip}</div>
          <div class="phrase-list">
            ${week.phrases
              .map(
                ([en, es]) => `
              <div class="phrase-row">
                <div>
                  <div class="phrase-en">${en}</div>
                  <div class="phrase-es">${es}</div>
                </div>
                <button class="speak-mini" data-say="${en.replace(/"/g, "&quot;")}">🔊 Escuchar</button>
              </div>
            `
              )
              .join("")}
          </div>
        </article>
      `
        )
        .join("")}
    </div>
  `;
}

if (levelPanel) {
  levelPanel.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-say]");
    if (btn) speakEnglish(btn.getAttribute("data-say"), btn);
  });
}

levelTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const idx = Number(tab.getAttribute("data-level"));
    levelTabs.forEach((t) => {
      const active = t === tab;
      t.classList.toggle("active", active);
      t.setAttribute("aria-selected", String(active));
    });
    renderLevel(idx);
  });
});

renderLevel(0);

// Acordeón FAQ
document.querySelectorAll(".faq-item").forEach((item) => {
  const btn = item.querySelector(".faq-question");
  btn.addEventListener("click", () => {
    const isOpen = item.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(isOpen));
  });
});

// Formulario con soporte real para Formspree + fallback local
const contactForm = document.getElementById("contact-form");
const cfFeedback = document.getElementById("cf-feedback");
const cfSubmit = document.getElementById("cf-submit");
const formModeBadge = document.getElementById("form-mode-badge");

if (formModeBadge) {
  formModeBadge.textContent = FORMSPREE_ENDPOINT ? "Formspree Activo" : "Modo Local (sin endpoint)";
}

if (contactForm) {
  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = document.getElementById("cf-name").value.trim();
    const email = document.getElementById("cf-email").value.trim().toLowerCase();
    const level = document.getElementById("cf-level").value;
    const message = document.getElementById("cf-goal").value.trim();

    if (!name || !/^\S+@\S+\.\S+$/.test(email)) {
      cfFeedback.style.color = "var(--pink)";
      cfFeedback.textContent = "Por favor escribe tu nombre y un correo electrónico válido.";
      return;
    }

    // Envío real cuando FORMSPREE_ENDPOINT está configurado
    if (FORMSPREE_ENDPOINT) {
      cfSubmit.disabled = true;
      cfSubmit.textContent = "Enviando…";
      cfFeedback.style.color = "var(--muted)";
      cfFeedback.textContent = "Conectando con Formspree…";

      try {
        const res = await fetch(FORMSPREE_ENDPOINT, {
          method: "POST",
          headers: { Accept: "application/json" },
          body: new FormData(contactForm)
        });
        const data = await res.json().catch(() => ({}));

        if (res.ok) {
          cfFeedback.style.color = "var(--lime)";
          cfFeedback.textContent = `🎉 ¡Gracias, ${name}! Tu registro fue enviado correctamente.`;
          contactForm.reset();
        } else {
          const msg = Array.isArray(data.errors)
            ? data.errors.map((err) => err.message).join(", ")
            : "No se pudo completar el envío. Intenta de nuevo.";
          cfFeedback.style.color = "var(--pink)";
          cfFeedback.textContent = msg;
        }
      } catch (_) {
        cfFeedback.style.color = "var(--pink)";
        cfFeedback.textContent = "Error de conexión al enviar. Verifica tu internet e intenta nuevamente.";
      } finally {
        cfSubmit.disabled = false;
        cfSubmit.textContent = "Enviar registro →";
      }
      return;
    }

    // Respaldo local mientras el usuario configura su endpoint de Formspree
    try {
      const saved = JSON.parse(localStorage.getItem("vibespeak_waitlist") || "[]");
      saved.push({ name, email, level, message, date: new Date().toISOString() });
      localStorage.setItem("vibespeak_waitlist", JSON.stringify(saved));
    } catch (_) {}

    cfFeedback.style.color = "var(--cyan)";
    cfFeedback.textContent = `Registro validado en modo local para ${name}. Agrega tu URL de Formspree en script.js (FORMSPREE_ENDPOINT) para recibirlo en tu correo.`;
    contactForm.reset();
  });
}

// Aparición progresiva optimizada
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  revealEls.forEach((el) => observer.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("visible"));
}

if ("speechSynthesis" in window) {
  window.speechSynthesis.getVoices();
}
