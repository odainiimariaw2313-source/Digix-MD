const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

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
  document.getElementById("hours-result").textContent = Number.isInteger(hours)
    ? String(hours)
    : hours.toFixed(1).replace(".", ",");
}

calculatorInputs.forEach((input) => input.addEventListener("input", updateCalculator));
updateCalculator();

const chatForm = document.getElementById("chat-form");
const chatInput = document.getElementById("chat-input");
const chatMessages = document.getElementById("chat-messages");
const quickQuestions = document.getElementById("quick-questions");
const initialAssistantMessage =
  "Bună! Te interesează o locuință? Spune-mi ce cauți și te ajut să-ți organizezi solicitarea.";
let chatStep = 0;

function assistantResponse(message) {
  const text = message.toLocaleLowerCase("ro");

  if (text.includes("contact") || text.includes("agent") || chatStep >= 3) {
    chatStep = 4;
    return "Perfect. Într-un flux real, solicitarea ar putea fi transmisă unui agent pentru a continua discuția. Această demonstrație nu trimite date.";
  }
  if (text.includes("informa") || text.includes("locuin") || text.includes("apartament")) {
    chatStep = Math.max(chatStep, 1);
    return "Sigur. Ca exemplu, hai să notăm ce cauți. Ce zonă și ce buget orientativ ai în vedere?";
  }
  if (text.includes("buget") || /[0-9]/.test(text) || chatStep >= 1) {
    chatStep = 3;
    return "Am notat criteriile demonstrative. Ai dori să fii contactat de un agent pentru a discuta opțiunile?";
  }

  chatStep += 1;
  return "Mulțumesc! Ce tip de locuință cauți și care este bugetul orientativ? În acest demo, răspunsurile sunt simulate.";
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

  addMessage(trimmedText, "user");
  addMessage(assistantResponse(trimmedText), "assistant");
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
  addMessage(initialAssistantMessage, "assistant");
});

document.getElementById("demo-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const name = new FormData(form).get("name").trim();
  const feedback = document.getElementById("form-feedback");
  feedback.textContent = `Mulțumim, ${name}! Formularul este demonstrativ: solicitarea nu a fost trimisă.`;
  form.reset();
});

document.getElementById("current-year").textContent = new Date().getFullYear();
