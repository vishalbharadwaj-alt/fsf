const storageKeys = {
  memories: "anniversaryMemories",
  notes: "anniversaryNotes",
  timeline: "anniversaryTimeline",
  settings: "anniversarySettings"
};

const defaultSettings = {
  title: "Our Love Universe",
  anniversaryDate: "2026-03-27",
  mainMessage:
    "You are my calm in chaos, my light in uncertainty, and my favorite part of every day. Loving you has been the most beautiful chapter of my life, and I cannot wait to keep writing this story with you."
};

const defaultTimeline = [
  {
    id: crypto.randomUUID(),
    title: "First Message",
    date: "2024-01-10",
    description: "The day everything started with one simple hello."
  },
  {
    id: crypto.randomUUID(),
    title: "First Call",
    date: "2024-01-17",
    description: "Hours felt like minutes because your voice felt like home."
  }
];

const defaultNotes = [
  {
    id: crypto.randomUUID(),
    text: "Thank you for being the best part of every ordinary day.",
    createdAt: new Date().toISOString()
  }
];

const tabs = document.querySelectorAll(".tab-btn");
const panels = document.querySelectorAll(".tab-panel");

const countdownElement = document.getElementById("countdown");
const relationshipDurationElement = document.getElementById("relationshipDuration");
const messageTextElement = document.getElementById("messageText");
const heroTitleElement = document.getElementById("heroTitle");
const heroTextElement = document.getElementById("heroText");
const statsGridElement = document.getElementById("statsGrid");

const memoryForm = document.getElementById("memoryForm");
const memoryList = document.getElementById("memoryList");
const photoCollection = document.getElementById("photoCollection");
const memoryTemplate = document.getElementById("memoryTemplate");

const timelineForm = document.getElementById("timelineForm");
const timelineList = document.getElementById("timelineList");
const timelineTemplate = document.getElementById("timelineTemplate");

const noteForm = document.getElementById("noteForm");
const noteList = document.getElementById("noteList");
const noteTemplate = document.getElementById("noteTemplate");

const settingsForm = document.getElementById("settingsForm");
const siteTitleInput = document.getElementById("siteTitle");
const anniversaryDateInput = document.getElementById("anniversaryDate");
const mainMessageInput = document.getElementById("mainMessage");

function readLocalStorage(key, fallback) {
  const raw = localStorage.getItem(key);
  if (!raw) return fallback;
  try {
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function saveLocalStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

let settings = readLocalStorage(storageKeys.settings, defaultSettings);
let memories = readLocalStorage(storageKeys.memories, []);
let notes = readLocalStorage(storageKeys.notes, defaultNotes);
let timeline = readLocalStorage(storageKeys.timeline, defaultTimeline);

if (!Array.isArray(memories)) memories = [];
if (!Array.isArray(notes)) notes = [...defaultNotes];
if (!Array.isArray(timeline)) timeline = [...defaultTimeline];

function formatDate(dateString) {
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return "Unknown date";
  return new Intl.DateTimeFormat("en-US", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  }).format(date);
}

function setActiveTab(tabName) {
  tabs.forEach((button) => {
    button.classList.toggle("active", button.dataset.tab === tabName);
  });
  panels.forEach((panel) => {
    panel.classList.toggle("active", panel.id === tabName);
  });
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => setActiveTab(tab.dataset.tab));
});

function renderStats(anniversaryDate) {
  const start = new Date(anniversaryDate);
  const now = new Date();
  const diffMs = now - start;
  const days = Math.max(0, Math.floor(diffMs / (1000 * 60 * 60 * 24)));
  const months = Math.max(0, Math.floor(days / 30.4375));
  const years = Math.max(0, Math.floor(months / 12));

  const stats = [
    { value: days, label: "Days Together" },
    { value: months, label: "Months of Us" },
    { value: years, label: "Years of Love" }
  ];

  statsGridElement.innerHTML = "";
  stats.forEach((stat) => {
    const div = document.createElement("div");
    div.className = "stat-item";
    div.innerHTML = `<span class="stat-value">${stat.value}</span><span class="stat-label">${stat.label}</span>`;
    statsGridElement.appendChild(div);
  });
}

function calculateElapsedParts(startDate, endDate) {
  const start = new Date(startDate);
  const end = new Date(endDate);

  if (Number.isNaN(start.getTime()) || end < start) {
    return {
      years: 0,
      months: 0,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      totalDays: 0
    };
  }

  let years = end.getFullYear() - start.getFullYear();
  let months = end.getMonth() - start.getMonth();
  let days = end.getDate() - start.getDate();
  let hours = end.getHours() - start.getHours();
  let minutes = end.getMinutes() - start.getMinutes();
  let seconds = end.getSeconds() - start.getSeconds();

  if (seconds < 0) {
    seconds += 60;
    minutes -= 1;
  }
  if (minutes < 0) {
    minutes += 60;
    hours -= 1;
  }
  if (hours < 0) {
    hours += 24;
    days -= 1;
  }

  if (days < 0) {
    const prevMonthDays = new Date(end.getFullYear(), end.getMonth(), 0).getDate();
    days += prevMonthDays;
    months -= 1;
  }

  if (months < 0) {
    months += 12;
    years -= 1;
  }

  const totalDays = Math.max(0, Math.floor((end - start) / (1000 * 60 * 60 * 24)));

  return {
    years: Math.max(0, years),
    months: Math.max(0, months),
    days: Math.max(0, days),
    hours: Math.max(0, hours),
    minutes: Math.max(0, minutes),
    seconds: Math.max(0, seconds),
    totalDays
  };
}

function updateCountdown() {
  const togetherFrom = new Date(settings.anniversaryDate);
  const now = new Date();

  const elapsed = calculateElapsedParts(togetherFrom, now);
  countdownElement.textContent = `${elapsed.years}y ${elapsed.months}m ${elapsed.days}d ${elapsed.hours}h ${elapsed.minutes}m ${elapsed.seconds}s`;
  relationshipDurationElement.textContent = `Together for ${elapsed.totalDays} days and counting.`;
}

function applySettings() {
  heroTitleElement.textContent = settings.title || defaultSettings.title;
  heroTextElement.textContent = settings.mainMessage || defaultSettings.mainMessage;
  messageTextElement.textContent = settings.mainMessage || defaultSettings.mainMessage;
  anniversaryDateInput.value = settings.anniversaryDate || defaultSettings.anniversaryDate;
  siteTitleInput.value = settings.title || defaultSettings.title;
  mainMessageInput.value = settings.mainMessage || defaultSettings.mainMessage;

  renderStats(settings.anniversaryDate);
  updateCountdown();
}

function renderMemories() {
  memoryList.innerHTML = "";
  photoCollection.innerHTML = "";

  if (!memories.length) {
    memoryList.innerHTML = "<p>No memories added yet. Start with your favorite moment.</p>";
    photoCollection.innerHTML = "<p>Add photos to build your collection.</p>";
    return;
  }

  memories
    .slice()
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .forEach((memory) => {
      const node = memoryTemplate.content.cloneNode(true);
      node.querySelector(".memory-image").src = memory.image;
      node.querySelector(".memory-title").textContent = `${memory.emoji} ${memory.title}`;
      node.querySelector(".memory-date").textContent = formatDate(memory.date);
      node.querySelector(".memory-desc").textContent = memory.description;
      node.querySelector(".danger-btn").addEventListener("click", () => {
        memories = memories.filter((item) => item.id !== memory.id);
        saveLocalStorage(storageKeys.memories, memories);
        renderMemories();
      });
      memoryList.appendChild(node);

      const thumb = document.createElement("img");
      thumb.className = "photo-thumb";
      thumb.src = memory.image;
      thumb.alt = memory.title;
      thumb.title = `${memory.emoji} ${memory.title}`;
      photoCollection.appendChild(thumb);
    });
}

function renderTimeline() {
  timelineList.innerHTML = "";

  timeline
    .slice()
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .forEach((milestone) => {
      const node = timelineTemplate.content.cloneNode(true);
      node.querySelector(".timeline-item-title").textContent = milestone.title;
      node.querySelector(".timeline-item-date").textContent = formatDate(milestone.date);
      node.querySelector(".timeline-item-desc").textContent = milestone.description;
      node.querySelector(".danger-btn").addEventListener("click", () => {
        timeline = timeline.filter((item) => item.id !== milestone.id);
        saveLocalStorage(storageKeys.timeline, timeline);
        renderTimeline();
      });
      timelineList.appendChild(node);
    });
}

function renderNotes() {
  noteList.innerHTML = "";

  notes
    .slice()
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .forEach((note) => {
      const node = noteTemplate.content.cloneNode(true);
      node.querySelector(".note-content").textContent = note.text;
      node.querySelector(".note-date").textContent = `Written on ${formatDate(note.createdAt)}`;
      node.querySelector(".danger-btn").addEventListener("click", () => {
        notes = notes.filter((item) => item.id !== note.id);
        saveLocalStorage(storageKeys.notes, notes);
        renderNotes();
      });
      noteList.appendChild(node);
    });
}

memoryForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const fileInput = document.getElementById("memoryImage");
  const file = fileInput.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    const memory = {
      id: crypto.randomUUID(),
      title: document.getElementById("memoryTitle").value.trim(),
      date: document.getElementById("memoryDate").value,
      emoji: document.getElementById("memoryEmoji").value.trim() || "💖",
      description: document.getElementById("memoryDescription").value.trim(),
      image: reader.result
    };

    memories.push(memory);
    saveLocalStorage(storageKeys.memories, memories);
    memoryForm.reset();
    renderMemories();
  };
  reader.readAsDataURL(file);
});

timelineForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const milestone = {
    id: crypto.randomUUID(),
    title: document.getElementById("timelineTitle").value.trim(),
    date: document.getElementById("timelineDate").value,
    description: document.getElementById("timelineDescription").value.trim()
  };

  timeline.push(milestone);
  saveLocalStorage(storageKeys.timeline, timeline);
  timelineForm.reset();
  renderTimeline();
});

noteForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const noteText = document.getElementById("noteText").value.trim();
  if (!noteText) return;

  notes.push({
    id: crypto.randomUUID(),
    text: noteText,
    createdAt: new Date().toISOString()
  });
  saveLocalStorage(storageKeys.notes, notes);
  noteForm.reset();
  renderNotes();
});

settingsForm.addEventListener("submit", (event) => {
  event.preventDefault();

  settings = {
    title: siteTitleInput.value.trim() || defaultSettings.title,
    anniversaryDate: anniversaryDateInput.value || defaultSettings.anniversaryDate,
    mainMessage: mainMessageInput.value.trim() || defaultSettings.mainMessage
  };

  saveLocalStorage(storageKeys.settings, settings);
  applySettings();
});

applySettings();
renderMemories();
renderTimeline();
renderNotes();
setActiveTab("message");

setInterval(updateCountdown, 1000);
