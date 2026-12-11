document.body.classList.add("js-ready");

const revealElements = document.querySelectorAll(
  ".section-heading, .problem-card, .experience-copy, .demo-window, .process-step, .calculator-copy, .calculator-card, .industry-card, .faq-intro, .faq-list, .contact-panel",
);
const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 },
);
revealElements.forEach((element, index) => {
  element.classList.add("reveal");
  if (element.classList.contains("problem-card") || element.classList.contains("process-step")) {
    element.style.transitionDelay = `${(index % 4) * 70}ms`;
  }
  revealObserver.observe(element);
});

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const siteHeader = document.querySelector(".site-header");

function updateHeaderOnScroll() {
  siteHeader.classList.toggle("is-scrolled", window.scrollY > 20);
}

window.addEventListener("scroll", updateHeaderOnScroll, { passive: true });
updateHeaderOnScroll();

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Deschide meniul" : "Închide meniul");
  navLinks.classList.toggle("is-open", !isExpanded);
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Deschide meniul");
    navLinks.classList.remove("is-open");
  });
});

const calculatorInputs = ["conversations", "minutes", "workdays"].map((id) =>
  document.getElementById(id),
);

function updateCalculator() {
  const [conversations, minutes, workdays] = calculatorInputs.map((input) =>
    Number(input.value),
  );
  const hours = (conversations * minutes * workdays) / 60;

  document.getElementById("conversations-value").value = conversations;
  document.getElementById("minutes-value").value = minutes;
  document.getElementById("workdays-value").value = workdays;
  const result = document.getElementById("hours-result");
  const target = Number(hours.toFixed(1));
  const current = Number(result.textContent.replace(",", ".")) || 0;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reducedMotion) {
    result.textContent = formatHours(target);
    return;
  }

  const start = performance.now();
  const duration = 360;
  function countUp(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - (1 - progress) ** 3;
    result.textContent = formatHours(current + (target - current) * eased);
    if (progress < 1) requestAnimationFrame(countUp);
  }
  requestAnimationFrame(countUp);
}

function formatHours(hours) {
  const rounded = Math.round(hours * 10) / 10;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1).replace(".", ",");
}

calculatorInputs.forEach((input) => input.addEventListener("input", updateCalculator));
updateCalculator();

const chatForm = document.getElementById("chat-form");
const chatInput = document.getElementById("chat-input");
const chatMessages = document.getElementById("chat-messages");
const quickQuestions = document.getElementById("quick-questions");
const initialAssistantMessage = "Bună ziua! Cu plăcere vă ajut. Ce tip de apartament căutați?";
let chatStep = 0;
let conversationHistory = [];
let currentIndustry = "imobiliare";

const industryScenarios = {
  imobiliare: {
    welcome: "Bună ziua! Cu plăcere vă ajut. Ce tip de apartament căutați?",
    questions: ["Caut un apartament cu două camere", "Prefer zona centrală", "Aș dori să fiu contactat"],
    next: "În regulă! Aveți un buget aproximativ sau o zonă preferată?",
    followUp: "Am înregistrat preferințele dumneavoastră. Un reprezentant vă poate oferi detalii despre ofertele disponibile.",
  },
  clinici: {
    welcome: "Bună ziua! Cu ce informații despre clinică vă pot ajuta?",
    questions: ["Aș dori o programare", "Vreau informații generale", "Aș dori să fiu contactat"],
    next: "Sigur. Pentru ce serviciu sau interval ați dori să solicitați o programare?",
    followUp: "Am notat solicitarea. Echipa clinicii poate reveni cu informații despre disponibilitate.",
  },
  saloane: {
    welcome: "Bună! Ce serviciu sau programare te interesează?",
    questions: ["Mă interesează o programare", "Ce servicii sunt disponibile?", "Aș dori să fiu contactat"],
    next: "Cu drag. Ce serviciu ai în vedere și ce interval ți-ar conveni?",
    followUp: "Am notat preferințele. Echipa salonului poate confirma disponibilitatea.",
  },
  comert: {
    welcome: "Bună ziua! Te pot ajuta cu informații despre produse. Ce cauți?",
    questions: ["Mă interesează un produs", "Vreau să verific disponibilitatea", "Aș dori să fiu contactat"],
    next: "Desigur. Ce caracteristici sau detalii despre produs sunt importante pentru tine?",
    followUp: "Am notat întrebarea. Echipa poate verifica detaliile și disponibilitatea produsului.",
  },
  servicii: {
    welcome: "Bună ziua! Spune-mi pe scurt ce serviciu cauți.",
    questions: ["Aș dori o ofertă", "Vreau să explic cerințele", "Aș dori să fiu contactat"],
    next: "Ca să înțeleg mai bine, care este obiectivul principal și ce cerințe ai?",
    followUp: "Am organizat cerințele inițiale. Un reprezentant poate continua discuția despre ofertă.",
  },
};

function assistantResponse(message) {
  const text = message.toLocaleLowerCase("ro");
  const scenario = industryScenarios[currentIndustry];

  if (text.includes("contact") || text.includes("reprezentant") || chatStep >= 2) {
    chatStep = 3;
    return `${scenario.followUp} Acesta este un demo: solicitarea nu a fost transmisă.`;
  }
  chatStep += 1;
  return chatStep === 1
    ? scenario.next
    : `${scenario.followUp} Dorești să fii contactat de echipă?`;
}

function addMessage(text, sender) {
  const message = document.createElement("div");
  message.className = `demo-message ${sender === "user" ? "user-message-demo" : "assistant-message"}`;

  if (sender === "assistant") {
    const avatar = document.createElement("span");
    avatar.className = "message-avatar";
    avatar.textContent = "D";
    message.append(avatar);
  }

  const paragraph = document.createElement("p");
  paragraph.textContent = text;
  message.append(paragraph);
  chatMessages.append(message);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function sendDemoMessage(text) {
  const trimmedText = text.trim();
  if (!trimmedText) return;

  conversationHistory.push(trimmedText);
  addMessage(trimmedText, "user");
  const typing = document.createElement("div");
  typing.className = "demo-message assistant-message typing-message";
  typing.setAttribute("aria-label", "Asistentul scrie");
  typing.innerHTML = '<span class="message-avatar">D</span><span class="typing-bubble"><i></i><i></i><i></i></span>';
  chatMessages.append(typing);
  chatMessages.scrollTop = chatMessages.scrollHeight;

  window.setTimeout(() => {
    typing.remove();
    addMessage(assistantResponse(trimmedText), "assistant");
    if (chatStep >= 3) {
      const summaryText = `Rezumat demonstrativ (${currentIndustry}): ${conversationHistory.join(" · ")}`;
      const summary = document.createElement("div");
      summary.className = "demo-message demo-summary";
      const paragraph = document.createElement("p");
      paragraph.textContent = summaryText;
      summary.append(paragraph);
      chatMessages.append(summary);
      chatMessages.scrollTop = chatMessages.scrollHeight;
    }
  }, 1000);
}

chatForm.addEventListener("submit", (event) => {
  event.preventDefault();
  sendDemoMessage(chatInput.value);
  chatInput.value = "";
  chatInput.focus();
});

quickQuestions.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-question]");
  if (!button) return;
  sendDemoMessage(button.dataset.question);
});

document.getElementById("reset-chat").addEventListener("click", () => {
  chatMessages.replaceChildren();
  chatStep = 0;
  conversationHistory = [];
  addMessage(industryScenarios[currentIndustry].welcome || initialAssistantMessage, "assistant");
});

document.querySelectorAll("[data-industry]").forEach((button) => {
  button.addEventListener("click", () => {
    currentIndustry = button.dataset.industry;
    const scenario = industryScenarios[currentIndustry];
    document.querySelectorAll("[data-industry]").forEach((item) => {
      item.closest(".industry-card").classList.toggle("is-selected", item === button);
    });
    document.getElementById("demo-description").textContent =
      `Explorează o conversație demonstrativă pentru ${button.closest(".industry-card").querySelector("h3").textContent.toLocaleLowerCase("ro")}. Răspunsurile sunt predefinite și simulează organizarea solicitării.`;
    chatMessages.replaceChildren();
    chatStep = 0;
    conversationHistory = [];
    addMessage(scenario.welcome, "assistant");
    [...quickQuestions.querySelectorAll("button")].forEach((question, index) => {
      question.textContent = scenario.questions[index];
      question.dataset.question = scenario.questions[index];
    });
    document.getElementById("experimenteaza").scrollIntoView({ behavior: "smooth" });
  });
});

document.getElementById("demo-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const name = new FormData(form).get("name").trim();
  const feedback = document.getElementById("form-feedback");
  feedback.textContent = `Mulțumim, ${name}! Formularul este demonstrativ: solicitarea nu a fost trimisă sau stocată.`;
  form.reset();
});

document.getElementById("current-year").textContent = new Date().getFullYear();
