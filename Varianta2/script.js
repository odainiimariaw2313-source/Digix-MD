const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  const open = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!open));
  menuToggle.setAttribute("aria-label", open ? "Deschide meniul" : "Închide meniul");
  navLinks.classList.toggle("is-open", !open);
});

navLinks.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  menuToggle.setAttribute("aria-expanded", "false");
  navLinks.classList.remove("is-open");
}));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

const goalOptions = document.querySelectorAll('input[name="goal"]');
const featureOptions = document.querySelectorAll(".feature-options input");
const estimatedPrice = document.getElementById("estimated-price");
const estimatedTime = document.getElementById("estimated-time");
const recommendationText = document.getElementById("recommendation-text");

function updateEstimate() {
  const selectedGoal = document.querySelector('input[name="goal"]:checked');
  const extras = [...featureOptions].filter((input) => input.checked);
  const total = Number(selectedGoal.value) + extras.reduce((sum, input) => sum + Number(input.value), 0);
  const goalLabel = selectedGoal.dataset.label;

  estimatedPrice.textContent = `de la €${total.toLocaleString("ro-RO")}`;
  estimatedTime.textContent = selectedGoal.dataset.time;

  if (goalLabel === "Magazin online") {
    recommendationText.textContent = "Pentru un magazin online cu trafic din Meta Ads, recomandăm integrarea CRM pentru a organiza comenzile și urmărirea clienților.";
  } else if (goalLabel === "Campanii de promovare") {
    recommendationText.textContent = "Pentru campanii, recomandăm o pagină rapidă și trackingul configurat corect înaintea lansării.";
  } else if (goalLabel === "Pachet complet") {
    recommendationText.textContent = "Pentru un pachet complet, recomandăm un sistem unificat: site rapid, formulare calificante, tracking și promovare continuă.";
  } else {
    recommendationText.textContent = "Pentru un site de prezentare, recomandăm o structură simplă, rapidă și orientată clar spre cereri.";
  }
}

goalOptions.forEach((input) => input.addEventListener("change", updateEstimate));
featureOptions.forEach((input) => input.addEventListener("change", updateEstimate));
document.querySelectorAll(".service-link").forEach((button) => button.addEventListener("click", () => {
  const service = button.dataset.service;
  if (service === "Automatizări AI") {
    const aiInput = [...featureOptions].find((input) => input.dataset.label === "Asistent AI pe site");
    if (aiInput) aiInput.checked = true;
  }
  updateEstimate();
  document.getElementById("calculator").scrollIntoView({ behavior: "smooth" });
}));

document.querySelectorAll(".case-filters button").forEach((button) => button.addEventListener("click", () => {
  document.querySelectorAll(".case-filters button").forEach((item) => item.classList.remove("active"));
  button.classList.add("active");
  const filter = button.dataset.filter;
  document.querySelectorAll(".case-card").forEach((card) => {
    card.classList.toggle("hidden", filter !== "all" && card.dataset.category !== filter);
  });
}));

document.getElementById("quick-lead-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const name = new FormData(form).get("name").trim();
  document.getElementById("lead-feedback").textContent =
    `Mulțumim, ${name}. În prototip, oferta nu este trimisă și datele nu sunt stocate.`;
  form.reset();
});

document.querySelectorAll(".language-switch button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".language-switch button").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
  });
});

const chatLauncher = document.querySelector(".chat-launcher");
const chatWidget = document.getElementById("ai-chat");
const chatMessages = document.getElementById("chat-messages");
const chatOptions = document.getElementById("chat-options");

function setChatOpen(open) {
  chatWidget.classList.toggle("open", open);
  chatLauncher.setAttribute("aria-expanded", String(open));
}

chatLauncher.addEventListener("click", () => {
  setChatOpen(!chatWidget.classList.contains("open"));
});
document.getElementById("chat-close").addEventListener("click", () => setChatOpen(false));

function addChatMessage(text, sender) {
  const message = document.createElement("div");
  message.className = `chat-message ${sender}`;
  if (sender === "assistant") {
    const avatar = document.createElement("span");
    avatar.textContent = "D";
    message.append(avatar);
  }
  const paragraph = document.createElement("p");
  paragraph.textContent = text;
  message.append(paragraph);
  chatMessages.append(message);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

chatOptions.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-answer]");
  if (!button) return;

  const questions = {
    pachet: "Ce pachet mi se potrivește?",
    landing: "Cât costă un landing page?",
    ai: "Cum ajută un asistent AI?",
    audit: "Ce include auditul gratuit?",
  };
  const answers = {
    pachet: "Este util să începem cu obiectivul principal și volumul lead-urilor. Calculatorul poate indica o direcție orientativă, iar auditul o validează.",
    landing: "Calculatorul începe estimarea de la €800, în funcție de conținut, funcționalități și integrare. Prețul final se stabilește după cerințe.",
    ai: "Un asistent demonstrativ poate răspunde, pre-califica solicitările și transmite contextul echipei. Integrarea reală se stabilește după audit.",
    audit: "Auditul poate analiza obiectivul, conversia actuală și câteva priorități pentru următorul pas. În prototip, cererea nu este transmisă.",
  };
  addChatMessage(questions[button.dataset.answer], "user");
  addChatMessage(answers[button.dataset.answer], "assistant");
});

const auditModal = document.getElementById("audit-modal");
const auditClose = auditModal.querySelector(".modal-close");

function setModalOpen(open) {
  auditModal.classList.toggle("open", open);
  auditModal.setAttribute("aria-hidden", String(!open));
  document.body.style.overflow = open ? "hidden" : "";
  if (open) document.getElementById("audit-name").focus();
}

document.querySelectorAll("[data-open-audit]").forEach((button) => {
  button.addEventListener("click", () => setModalOpen(true));
});
auditClose.addEventListener("click", () => setModalOpen(false));
auditModal.addEventListener("click", (event) => {
  if (event.target === auditModal) setModalOpen(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    setModalOpen(false);
    setChatOpen(false);
  }
});

document.getElementById("audit-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const name = new FormData(form).get("name").trim();
  document.getElementById("audit-feedback").textContent =
    `Mulțumim, ${name}. Cererea este demonstrativă; datele nu sunt trimise.`;
  form.reset();
});

document.getElementById("year").textContent = new Date().getFullYear();
