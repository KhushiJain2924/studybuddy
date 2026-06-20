/* =========================================================
   STUDYBUDDY — script.js
   Concepts used: DOM selection & manipulation, event listeners,
   arrays of objects, localStorage API, Date API, form validation,
   search & filter, dynamic rendering, notifications (toast).
   ========================================================= */

/* ---------- 1. STATE: array of doubt objects ---------- */
// Each doubt is an object: { id, name, subject, type, urgency, message, status, date }
let doubts = [];

/* ---------- 2. DOM REFERENCES ---------- */
const doubtForm      = document.getElementById("doubtForm");
const studentNameEl  = document.getElementById("studentName");
const subjectEl      = document.getElementById("subject");
const postTypeEl     = document.getElementById("postType");
const urgencyEl      = document.getElementById("urgency");
const messageEl      = document.getElementById("message");
const charCountEl    = document.getElementById("charCount");

const boardGrid      = document.getElementById("boardGrid");
const emptyState     = document.getElementById("emptyState");

const searchInput    = document.getElementById("searchInput");
const filterSubject  = document.getElementById("filterSubject");
const filterStatus   = document.getElementById("filterStatus");
const sortOrder       = document.getElementById("sortOrder");

const toast          = document.getElementById("toast");

const statTotal      = document.getElementById("statTotal");
const statResolved   = document.getElementById("statResolved");
const statSubjects   = document.getElementById("statSubjects");

const subjectBars    = document.getElementById("subjectBars");
const topSubjectEl   = document.getElementById("topSubject");

const themeToggle    = document.getElementById("themeToggle");

const STORAGE_KEY = "studybuddy_doubts";
const THEME_KEY   = "studybuddy_theme";

/* ---------- 3. LOCAL STORAGE: load & save ---------- */
function loadDoubts() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    doubts = JSON.parse(saved);
  } else {
    // Seed with a couple of starter examples so the board isn't empty on first run
    doubts = [
      {
        id: Date.now() - 1000,
        name: "Rhea M.",
        subject: "DBMS",
        type: "Doubt",
        urgency: "High",
        message: "Can someone explain the difference between 3NF and BCNF with a simple example? Exam tomorrow!",
        status: "Open",
        date: new Date(Date.now() - 86400000).toISOString()
      },
      {
        id: Date.now() - 2000,
        name: "Aakash V.",
        subject: "FSD",
        type: "Resource",
        urgency: "Low",
        message: "Sharing my notes on Flexbox vs Grid — covers all the properties asked in lab tests.",
        status: "Resolved",
        date: new Date(Date.now() - 172800000).toISOString()
      }
    ];
    saveDoubts();
  }
}

function saveDoubts() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(doubts));
}

/* ---------- 4. FORM VALIDATION ---------- */
function validateForm() {
  let isValid = true;

  // Clear old errors first
  document.querySelectorAll(".field-error").forEach(el => (el.textContent = ""));

  const name = studentNameEl.value.trim();
  const subject = subjectEl.value;
  const message = messageEl.value.trim();

  if (name.length < 2) {
    document.getElementById("err-studentName").textContent = "Please enter your name.";
    isValid = false;
  }

  if (!subject) {
    document.getElementById("err-subject").textContent = "Please select a subject.";
    isValid = false;
  }

  if (message.length < 8) {
    document.getElementById("err-message").textContent = "Please write at least 8 characters describing your doubt.";
    isValid = false;
  }

  return isValid;
}

/* Live character counter for textarea */
messageEl.addEventListener("input", () => {
  const len = messageEl.value.length;
  charCountEl.textContent = `${len} / 250`;
  if (len > 250) {
    messageEl.value = messageEl.value.slice(0, 250);
    charCountEl.textContent = "250 / 250";
  }
});

/* ---------- 5. HANDLE FORM SUBMIT ---------- */
doubtForm.addEventListener("submit", function (e) {
  e.preventDefault(); // stop default page reload

  if (!validateForm()) {
    showToast("Please fix the highlighted fields.", "error");
    return;
  }

  const newDoubt = {
    id: Date.now(),                       // simple unique id
    name: studentNameEl.value.trim(),
    subject: subjectEl.value,
    type: postTypeEl.value,
    urgency: urgencyEl.value,
    message: messageEl.value.trim(),
    status: "Open",
    date: new Date().toISOString()        // Date API: store ISO timestamp
  };

  doubts.unshift(newDoubt);   // add to the front of the array (newest first)
  saveDoubts();
  renderBoard();
  updateStats();

  doubtForm.reset();
  charCountEl.textContent = "0 / 250";
  showToast("Your post is live on the board! 🎉", "success");
});

/* ---------- 6. RENDER BOARD (core DOM manipulation) ---------- */
function getFilteredDoubts() {
  const query = searchInput.value.trim().toLowerCase();
  const subjectFilter = filterSubject.value;
  const statusFilter = filterStatus.value;

  let result = doubts.filter(d => {
    const matchesQuery =
      d.message.toLowerCase().includes(query) ||
      d.name.toLowerCase().includes(query) ||
      d.subject.toLowerCase().includes(query);

    const matchesSubject = subjectFilter === "ALL" || d.subject === subjectFilter;
    const matchesStatus = statusFilter === "ALL" || d.status === statusFilter;

    return matchesQuery && matchesSubject && matchesStatus;
  });

  // Sorting
  const urgencyRank = { High: 3, Medium: 2, Low: 1 };
  if (sortOrder.value === "newest") {
    result.sort((a, b) => new Date(b.date) - new Date(a.date));
  } else if (sortOrder.value === "oldest") {
    result.sort((a, b) => new Date(a.date) - new Date(b.date));
  } else if (sortOrder.value === "urgent") {
    result.sort((a, b) => urgencyRank[b.urgency] - urgencyRank[a.urgency]);
  }

  return result;
}

function timeAgo(isoDate) {
  const diffMs = Date.now() - new Date(isoDate).getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

function renderBoard() {
  const filtered = getFilteredDoubts();
  boardGrid.innerHTML = ""; // clear existing cards

  if (filtered.length === 0) {
    emptyState.hidden = false;
  } else {
    emptyState.hidden = true;
  }

  filtered.forEach(doubt => {
    const card = document.createElement("article");
    card.className = `doubt-card ${doubt.status === "Resolved" ? "resolved" : ""}`;

    const urgencyClass =
      doubt.urgency === "High" ? "urgent-high" :
      doubt.urgency === "Medium" ? "urgent-medium" : "urgent-low";

    card.innerHTML = `
      <div class="card-top">
        <span class="card-subject">${doubt.subject} · ${doubt.type}</span>
        <span class="badge ${doubt.status === "Resolved" ? "" : urgencyClass}">
          ${doubt.status === "Resolved" ? "✅ Resolved" : doubt.urgency + " priority"}
        </span>
      </div>
      <p class="card-message">${escapeHTML(doubt.message)}</p>
      <div class="card-meta">
        <span>👤 ${escapeHTML(doubt.name)}</span>
        <span>${timeAgo(doubt.date)}</span>
      </div>
      <div class="card-actions">
        <button class="btn-resolve" data-id="${doubt.id}">
          ${doubt.status === "Resolved" ? "Mark Open" : "Mark Resolved"}
        </button>
        <button class="btn-delete" data-id="${doubt.id}">Delete</button>
      </div>
    `;

    boardGrid.appendChild(card);
  });
}

// Basic protection so user-entered text can't break the HTML structure
function escapeHTML(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

/* ---------- 7. EVENT DELEGATION for card buttons ---------- */
boardGrid.addEventListener("click", function (e) {
  const id = Number(e.target.dataset.id);
  if (!id) return;

  if (e.target.classList.contains("btn-resolve")) {
    const doubt = doubts.find(d => d.id === id);
    doubt.status = doubt.status === "Resolved" ? "Open" : "Resolved";
    saveDoubts();
    renderBoard();
    updateStats();
    showToast(
      doubt.status === "Resolved" ? "Marked as resolved 👍" : "Reopened the post",
      "success"
    );
  }

  if (e.target.classList.contains("btn-delete")) {
    doubts = doubts.filter(d => d.id !== id);
    saveDoubts();
    renderBoard();
    updateStats();
    showToast("Post deleted.", "error");
  }
});

/* ---------- 8. SEARCH & FILTER LISTENERS ---------- */
[searchInput, filterSubject, filterStatus, sortOrder].forEach(el => {
  el.addEventListener("input", renderBoard);
  el.addEventListener("change", renderBoard);
});

/* ---------- 9. STATS / ACTIVITY DASHBOARD ---------- */
function updateStats() {
  statTotal.textContent = doubts.length;
  statResolved.textContent = doubts.filter(d => d.status === "Resolved").length;

  // Count doubts per subject using an object as a tally map
  const counts = {};
  doubts.forEach(d => {
    counts[d.subject] = (counts[d.subject] || 0) + 1;
  });

  const subjectsActive = Object.keys(counts).length;
  statSubjects.textContent = subjectsActive;

  // Render bar chart (pure DOM + CSS, no library)
  subjectBars.innerHTML = "";
  const maxCount = Math.max(1, ...Object.values(counts));

  Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .forEach(([subject, count]) => {
      const row = document.createElement("div");
      row.className = "bar-row";
      const widthPct = (count / maxCount) * 100;
      row.innerHTML = `
        <span class="bar-label">${subject}</span>
        <div class="bar-track"><div class="bar-fill" style="width:${widthPct}%"></div></div>
        <span class="bar-count">${count}</span>
      `;
      subjectBars.appendChild(row);
    });

  // Find top subject
  const sortedSubjects = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  topSubjectEl.textContent = sortedSubjects.length ? sortedSubjects[0][0] : "—";
}

/* ---------- 10. TOAST NOTIFICATIONS ---------- */
let toastTimer;
function showToast(text, type = "success") {
  clearTimeout(toastTimer);
  toast.textContent = text;
  toast.className = `toast show ${type}`;
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2800);
}

/* ---------- 11. DARK MODE TOGGLE (uses localStorage to persist) ---------- */
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  themeToggle.textContent = theme === "dark" ? "☀️" : "🌙";
}

themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(current);
  localStorage.setItem(THEME_KEY, current);
});

/* ---------- 12. ACTIVE NAV LINK ON SCROLL (simple UX touch) ---------- */
const navLinks = document.querySelectorAll(".nav-link");
const sections = ["board", "post", "stats", "about"].map(id => document.getElementById(id));

window.addEventListener("scroll", () => {
  let currentSection = sections[0];
  sections.forEach(sec => {
    if (window.scrollY + 120 >= sec.offsetTop) currentSection = sec;
  });
  navLinks.forEach(link => {
    link.classList.toggle("active-link", link.getAttribute("href") === `#${currentSection.id}`);
  });
});

/* ---------- 13. INITIALISE APP ---------- */
function init() {
  const savedTheme = localStorage.getItem(THEME_KEY) || "light";
  applyTheme(savedTheme);

  loadDoubts();
  renderBoard();
  updateStats();
}

document.addEventListener("DOMContentLoaded", init);
