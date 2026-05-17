const storageKey = "persuasive-writing-builder-v1";

const reasons = [
  {
    id: "health",
    short: "Health",
    title: "Reason 1",
    question: "Is it good for your health or safety?",
    hint: "Think about bodies, feelings, being careful, and staying safe.",
    starter: "It is good for health or safety because"
  },
  {
    id: "friends",
    short: "Friends",
    title: "Reason 2",
    question: "Will it help you make or keep friendships?",
    hint: "Think about sharing, playing, teamwork, or being kind.",
    starter: "It can help people be better friends because"
  },
  {
    id: "learn",
    short: "Learn",
    title: "Reason 3",
    question: "Will you learn from it?",
    hint: "Think about new facts, skills, practice, or better focus.",
    starter: "It will help students learn because"
  },
  {
    id: "happy",
    short: "Happy",
    title: "Reason 4",
    question: "Will this make you feel happy?",
    hint: "Think about joy, comfort, fun, or feeling proud.",
    starter: "It can make people happy because"
  },
  {
    id: "money",
    short: "Deal",
    title: "Reason 5",
    question: "Is this a good deal? Will you save money?",
    hint: "Think about cost, value, supplies, or saving money.",
    starter: "It is a good deal because"
  },
  {
    id: "life",
    short: "Life",
    title: "Reason 6",
    question: "Will your life be better with this?",
    hint: "Think about how your day, home, or classroom could improve.",
    starter: "Life would be better because"
  },
  {
    id: "school",
    short: "School",
    title: "Reason 7",
    question: "Will this make your school a better place?",
    hint: "Think about students, teachers, learning spaces, and school rules.",
    starter: "It would make school better because"
  }
];

const state = {
  studentName: "",
  audience: "",
  customAudience: "",
  topic: "",
  opinion: "",
  draft: "",
  reasons: Object.fromEntries(reasons.map((reason) => [reason.id, { answer: "", explanation: "" }]))
};

const fields = {
  studentName: document.querySelector("#studentName"),
  audience: document.querySelector("#audience"),
  customAudience: document.querySelector("#customAudience"),
  topic: document.querySelector("#topic"),
  opinion: document.querySelector("#opinion"),
  draft: document.querySelector("#draft")
};

const audienceOptions = ["Friend", "Teacher", "Principal", "Mom", "Dad", "Mayor"];
const reasonCards = document.querySelector("#reasonCards");
const reasonTemplate = document.querySelector("#reasonCardTemplate");
const customAudienceLabel = document.querySelector("#customAudienceLabel");
const saveStatus = document.querySelector("#saveStatus");
const actionStatus = document.querySelector("#actionStatus");
const buildDraftButton = document.querySelector("#buildDraftButton");
const letterButton = document.querySelector("#letterButton");
const copyButton = document.querySelector("#copyButton");
const printLetterButton = document.querySelector("#printLetterButton");
const hideLetterButton = document.querySelector("#hideLetterButton");
const clearButton = document.querySelector("#clearButton");
const letterExport = document.querySelector("#letterExport");
const letterTopic = document.querySelector("#letterTopic");
const letterDate = document.querySelector("#letterDate");
const letterGreeting = document.querySelector("#letterGreeting");
const letterBody = document.querySelector("#letterBody");
const letterStudent = document.querySelector("#letterStudent");
let saveTimer;

const reasonIcons = {
  health: `
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <path d="M32 54 C18 43 10 35 10 24 C10 16 15 11 22 11 C27 11 30 14 32 18 C34 14 37 11 42 11 C49 11 54 16 54 24 C54 35 46 43 32 54 Z" fill="#d85c8a" stroke="#213047" stroke-width="4" />
      <path d="M22 32 H29 L32 25 L36 39 L40 32 H46" fill="none" stroke="#fffdf7" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  `,
  friends: `
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="23" cy="22" r="10" fill="#f0b45d" stroke="#213047" stroke-width="4" />
      <circle cx="43" cy="22" r="10" fill="#d85c8a" stroke="#213047" stroke-width="4" />
      <path d="M10 52 C12 39 20 34 30 38" fill="none" stroke="#213047" stroke-width="5" stroke-linecap="round" />
      <path d="M54 52 C52 39 44 34 34 38" fill="none" stroke="#213047" stroke-width="5" stroke-linecap="round" />
      <path d="M25 45 C29 49 35 49 39 45" fill="none" stroke="#2f7d73" stroke-width="5" stroke-linecap="round" />
    </svg>
  `,
  learn: `
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <path d="M11 16 H29 C34 16 37 20 37 25 V52 C34 49 30 48 25 48 H11 Z" fill="#fffdf7" stroke="#213047" stroke-width="4" stroke-linejoin="round" />
      <path d="M53 16 H39 C34 16 31 20 31 25 V52 C34 49 38 48 43 48 H53 Z" fill="#fff8e8" stroke="#213047" stroke-width="4" stroke-linejoin="round" />
      <path d="M18 26 H27 M18 35 H27 M40 26 H47 M40 35 H47" stroke="#3b6fb6" stroke-width="4" stroke-linecap="round" />
    </svg>
  `,
  happy: `
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r="23" fill="#f7c948" stroke="#213047" stroke-width="4" />
      <circle cx="24" cy="27" r="4" fill="#213047" />
      <circle cx="40" cy="27" r="4" fill="#213047" />
      <path d="M22 39 C27 46 37 46 42 39" fill="none" stroke="#213047" stroke-width="5" stroke-linecap="round" />
    </svg>
  `,
  money: `
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <rect x="9" y="18" width="46" height="30" rx="6" fill="#dff0dc" stroke="#213047" stroke-width="4" />
      <circle cx="32" cy="33" r="9" fill="#2f7d73" />
      <path d="M32 26 V40 M27 30 C29 27 36 27 37 31 C38 36 27 33 28 38 C29 42 36 42 38 38" fill="none" stroke="#fffdf7" stroke-width="3" stroke-linecap="round" />
      <path d="M15 25 H21 M43 41 H49" stroke="#213047" stroke-width="4" stroke-linecap="round" />
    </svg>
  `,
  life: `
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <path d="M12 34 L32 16 L52 34 V53 H38 V40 H26 V53 H12 Z" fill="#fff8e8" stroke="#213047" stroke-width="4" stroke-linejoin="round" />
      <path d="M24 29 H40" stroke="#f08a4b" stroke-width="5" stroke-linecap="round" />
      <circle cx="32" cy="8" r="5" fill="#f7c948" stroke="#213047" stroke-width="3" />
    </svg>
  `,
  school: `
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <path d="M9 52 H55" stroke="#213047" stroke-width="4" stroke-linecap="round" />
      <path d="M15 50 V25 L32 14 L49 25 V50" fill="#fffdf7" stroke="#213047" stroke-width="4" stroke-linejoin="round" />
      <path d="M24 50 V36 H40 V50" fill="#3b6fb6" stroke="#213047" stroke-width="4" stroke-linejoin="round" />
      <path d="M21 28 H43" stroke="#d85c8a" stroke-width="5" stroke-linecap="round" />
      <path d="M32 14 V7 H45" stroke="#213047" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  `
};

function sentenceCase(text) {
  const clean = text.trim();
  if (!clean) {
    return "";
  }

  return clean.charAt(0).toUpperCase() + clean.slice(1);
}

function endSentence(text) {
  const clean = sentenceCase(text);
  if (!clean) {
    return "";
  }

  return /[.!?]$/.test(clean) ? clean : `${clean}.`;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function setStatus(message) {
  saveStatus.textContent = message;
}

function setActionStatus(message) {
  actionStatus.textContent = message;
}

function selectedAudience() {
  return fields.audience.value === "other"
    ? fields.customAudience.value.trim()
    : fields.audience.value.trim();
}

function audienceForGreeting() {
  const audience = selectedAudience();
  if (!audience) {
    return "Reader";
  }

  if (/^(mom|dad)$/i.test(audience)) {
    return audience;
  }

  return audience.toLowerCase();
}

function syncStateFromInputs() {
  state.studentName = fields.studentName.value.trim();
  state.audience = fields.audience.value.trim();
  state.customAudience = fields.customAudience.value.trim();
  state.topic = fields.topic.value.trim();
  state.opinion = fields.opinion.value.trim();
  state.draft = fields.draft.value.trim();
}

function saveToDevice() {
  syncStateFromInputs();

  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
    setStatus(`Saved at ${new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}`);
  } catch {
    setStatus("Saving is unavailable in this browser.");
  }
}

function scheduleSave() {
  clearTimeout(saveTimer);
  setStatus("Saving...");
  saveTimer = setTimeout(saveToDevice, 300);
}

function loadFromDevice() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (!saved) {
      return;
    }

    Object.assign(state, saved);
    state.reasons = {
      ...Object.fromEntries(reasons.map((reason) => [reason.id, { answer: "", explanation: "" }])),
      ...(saved.reasons || {})
    };
    setStatus("Saved work restored");
  } catch {
    setStatus("Saved work could not be restored.");
  }
}

function renderReasonCards() {
  reasonCards.innerHTML = "";

  reasons.forEach((reason, index) => {
    const card = reasonTemplate.content.firstElementChild.cloneNode(true);
    const answer = state.reasons[reason.id]?.answer || "";
    const explanation = state.reasons[reason.id]?.explanation || "";

    card.dataset.reasonId = reason.id;
    card.dataset.answer = answer;
    card.querySelector(".reason-icon").innerHTML = `
      <span class="reason-number">${index + 1}</span>
      ${reasonIcons[reason.id]}
    `;
    card.querySelector("h3").textContent = reason.title;
    card.querySelector(".reason-question").textContent = reason.question;
    card.querySelector(".reason-hint").textContent = reason.hint;
    card.querySelectorAll(".toggle-button").forEach((button) => {
      const isPressed = button.dataset.value === answer;
      button.setAttribute("aria-pressed", String(isPressed));
      button.addEventListener("click", () => {
        state.reasons[reason.id].answer = button.dataset.value;
        renderReasonCards();
        scheduleSave();
      });
    });

    const textarea = card.querySelector("textarea");
    textarea.value = explanation;
    textarea.addEventListener("input", () => {
      state.reasons[reason.id].explanation = textarea.value.trim();
      scheduleSave();
    });

    reasonCards.append(card);
  });
}

function renderInputs() {
  fields.studentName.value = state.studentName || "";
  if (audienceOptions.includes(state.audience) || state.audience === "other") {
    fields.audience.value = state.audience;
  } else if (state.audience) {
    fields.audience.value = "other";
    state.customAudience = state.customAudience || state.audience;
    state.audience = "other";
  } else {
    fields.audience.value = "";
  }
  fields.customAudience.value = state.customAudience || "";
  updateCustomAudience();
  fields.topic.value = state.topic || "";
  fields.opinion.value = state.opinion || "";
  fields.draft.value = state.draft || "";
}

function buildParagraph() {
  syncStateFromInputs();

  const bodyParagraphs = buildBodyParagraphs();
  const greeting = selectedAudience() ? `Dear ${audienceForGreeting()},` : "";
  const draftParts = [greeting, ...bodyParagraphs].filter(Boolean);

  fields.draft.value = draftParts.join("\n\n");
  state.draft = fields.draft.value.trim();
  setActionStatus(bodyParagraphs.length > 2 ? "Paragraph built from your best reasons." : "Add at least one Yes reason with an explanation.");
  saveToDevice();
}

function buildBodyParagraphs() {
  const chosenReasons = reasons
    .filter((reason) => state.reasons[reason.id]?.answer === "yes")
    .map((reason) => ({
      ...reason,
      explanation: state.reasons[reason.id].explanation
    }))
    .filter((reason) => reason.explanation.trim());

  const opinion = endSentence(state.opinion || `I think ${state.topic || "this idea"} is a good idea`);
  const reasonSentences = chosenReasons.map((reason) => {
    const explanation = reason.explanation.trim();
    return endSentence(`${reason.starter} ${explanation.charAt(0).toLowerCase()}${explanation.slice(1)}`);
  });
  const closing = endSentence(`Please consider my opinion about ${state.topic || "this topic"}`);

  return [opinion, ...reasonSentences, closing].filter(Boolean);
}

function draftBodyParagraphs() {
  syncStateFromInputs();

  const paragraphs = state.draft
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  if (!paragraphs.length) {
    return buildBodyParagraphs();
  }

  return paragraphs.filter((paragraph, index) => {
    const isGreeting = index === 0 && /^dear\b/i.test(paragraph);
    const isSignoff = /^(sincerely|from),?$/i.test(paragraph);
    return !isGreeting && !isSignoff;
  });
}

function renderLetter() {
  const paragraphs = draftBodyParagraphs();
  const today = new Date().toLocaleDateString([], {
    month: "long",
    day: "numeric",
    year: "numeric"
  });

  letterTopic.textContent = state.topic ? sentenceCase(state.topic) : "My Opinion";
  letterDate.textContent = today;
  letterGreeting.textContent = `Dear ${audienceForGreeting()},`;
  letterBody.innerHTML = paragraphs
    .map((paragraph) => `<p>${escapeHtml(endSentence(paragraph))}</p>`)
    .join("");
  letterStudent.textContent = state.studentName || "Student Writer";
  letterExport.hidden = false;
  letterExport.scrollIntoView({ behavior: "smooth", block: "start" });
  setActionStatus("Letter preview is ready to print and sign.");
  saveToDevice();
}

function printLetter() {
  renderLetter();
  document.body.classList.add("printing-letter");
  window.print();
}

function insertStarter(starter) {
  const textarea = fields.draft;
  const start = textarea.selectionStart;
  const end = textarea.selectionEnd;
  const before = textarea.value.slice(0, start);
  const after = textarea.value.slice(end);
  const needsSpace = before && !before.endsWith(" ") && !before.endsWith("\n");
  const text = `${needsSpace ? " " : ""}${starter} `;

  textarea.value = `${before}${text}${after}`;
  textarea.focus();
  textarea.selectionStart = textarea.selectionEnd = start + text.length;
  scheduleSave();
}

async function copyDraft() {
  syncStateFromInputs();

  if (!state.draft) {
    setActionStatus("There is no paragraph to copy yet.");
    return;
  }

  try {
    await navigator.clipboard.writeText(state.draft);
    setActionStatus("Paragraph copied.");
  } catch {
    setActionStatus("Copy did not work. Select the paragraph and copy it manually.");
  }
}

function clearWork() {
  const shouldClear = window.confirm("Clear all saved writing on this device?");

  if (!shouldClear) {
    return;
  }

  localStorage.removeItem(storageKey);
  state.studentName = "";
  state.audience = "";
  state.customAudience = "";
  state.topic = "";
  state.opinion = "";
  state.draft = "";
  state.reasons = Object.fromEntries(reasons.map((reason) => [reason.id, { answer: "", explanation: "" }]));
  letterExport.hidden = true;
  renderInputs();
  renderReasonCards();
  setStatus("Ready to write");
  setActionStatus("Writing cleared.");
}

function updateCustomAudience() {
  const isCustom = fields.audience.value === "other";
  customAudienceLabel.hidden = !isCustom;
  customAudienceLabel.style.display = isCustom ? "" : "none";
  fields.customAudience.disabled = !isCustom;
}

Object.values(fields).forEach((field) => {
  field.addEventListener("input", scheduleSave);
});

fields.audience.addEventListener("change", () => {
  if (fields.audience.value !== "other") {
    fields.customAudience.value = "";
  }
  updateCustomAudience();
  scheduleSave();
});

document.querySelectorAll(".starter-button").forEach((button) => {
  button.addEventListener("click", () => insertStarter(button.dataset.starter));
});

buildDraftButton.addEventListener("click", buildParagraph);
letterButton.addEventListener("click", renderLetter);
copyButton.addEventListener("click", copyDraft);
printLetterButton.addEventListener("click", printLetter);
hideLetterButton.addEventListener("click", () => {
  letterExport.hidden = true;
});
clearButton.addEventListener("click", clearWork);
window.addEventListener("afterprint", () => {
  document.body.classList.remove("printing-letter");
});

loadFromDevice();
renderInputs();
renderReasonCards();
