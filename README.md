# 📚 StudyBuddy — Campus Doubt & Resource Sharing Board

> A front-end only web app that lets students post quick academic doubts or share study resources on a searchable, filterable board — built as a CIA-IB submission for **Full Stack Development**, MCA, CHRIST (Deemed to be University).

🔗 **Live Demo:** _add your GitHub Pages link here after deployment_
🎥 **Screen Recording / Screenshots:** see [Screenshots](#-screenshots) section below

---

## 📖 Overview

Students constantly ask quick academic doubts in scattered WhatsApp/Telegram groups, where messages get buried under memes and forwards and often never get answered. **StudyBuddy** solves this by giving every doubt or shared resource a permanent, searchable, taggable home — right in the browser, with zero backend, zero signup, and zero data leaving the device.

This project is built strictly using concepts from **Unit 1 (HTML5 & CSS3)** and **Unit 2 (JavaScript fundamentals)** of the Full Stack Development syllabus — no frameworks, no backend, no database.

---

## ✨ Features

| # | Feature | Description |
|---|---------|--------------|
| 1 | **Post a Doubt / Resource** | A validated form to submit a doubt or share notes, tagged by subject, type, and urgency. |
| 2 | **Live Board Feed** | All posts render dynamically as cards using JavaScript DOM manipulation — no page reloads. |
| 3 | **Search** | Instantly filter posts by keyword, student name, or subject as you type. |
| 4 | **Filter & Sort** | Filter by subject / status (Open / Resolved), and sort by newest, oldest, or most urgent. |
| 5 | **Mark Resolved / Delete** | One-click actions to manage the lifecycle of a post, using event delegation. |
| 6 | **Activity Dashboard** | Auto-generated bar chart of doubts per subject + most active subject, built with plain DOM + CSS (no chart library). |
| 7 | **Data Persistence** | Posts and theme preference are saved using the **Local Storage API**, so refreshing the page doesn't lose data. |
| 8 | **Dark Mode Toggle** | Theme preference persists across visits. |
| 9 | **Form Validation & Toast Notifications** | Inline error messages plus animated toast confirmations for every action. |

---

## 🛠️ Technologies Used

- **HTML5** — Semantic structure (`header`, `nav`, `main`, `section`, `article`, `aside`, `footer`)
- **CSS3** — Flexbox, CSS Grid, custom properties (design tokens), hover states, keyframe animations, responsive media queries
- **Vanilla JavaScript (ES6)** — DOM manipulation, event listeners & event delegation, arrays of objects, array methods (`filter`, `map`, `sort`, `find`, `reduce`-style tallying), template literals, form validation, the **Date** object
- **Web Storage API** — `localStorage` for persisting posts and theme without any backend or database
- **Google Fonts** — Fraunces (display) + Inter (body)

No frameworks, no build tools, no backend — open `index.html` and it works.

---

## 📂 Folder Structure

```
studybuddy/
│
├── index.html          # Semantic HTML5 structure
├── style.css           # All styling: Flexbox, Grid, responsive design, animations
├── script.js           # All JavaScript logic: DOM, events, storage, validation
├── assets/
│   ├── images/         # Screenshots used in this README
│   └── icons/          # (reserved for future icon assets)
└── README.md           # Project documentation (this file)
```

---

## 🚀 Installation & Setup

No installation, no dependencies, no build step required.

1. **Clone this repository**
   ```bash
   git clone https://github.com/<your-username>/studybuddy.git
   cd studybuddy
   ```

2. **Open it in your browser**
   - Simply double-click `index.html`, **or**
   - Right-click `index.html` in VS Code → "Open with Live Server" (recommended, avoids any local file quirks)

3. **That's it.** Try posting a doubt, searching the board, switching dark mode, and refreshing the page to confirm your data is still there (Local Storage in action).

---

## 🖼️ Screenshots

> _Replace the placeholders below with actual screenshots before submitting. Save images inside `assets/images/` and update the paths._

| Home / Hero | Doubt Board | Activity Dashboard |
|---|---|---|
| `assets/images/hero.png` | `assets/images/board.png` | `assets/images/stats.png` |

---

## 🔮 Future Improvements

- Add a real backend (Node.js + Express + MongoDB) so the board is shared across all students, not just the local browser
- Add user authentication so each student has their own login and history
- Add upvoting on doubts so the most relevant ones surface first
- Push notifications when someone answers your doubt
- Allow file/image attachments for shared notes (e.g., PDFs, photos of handwritten notes)
- Convert into a Progressive Web App (PWA) for offline mobile use

---

## 👩‍💻 Author

Built by **Khushi**, MCA Student, Department of Computer Science, CHRIST (Deemed to be University), Bangalore — as part of CIA-IB (Problem Solving + Prototyping + Documentation) for Full Stack Development.

---

## 📄 License

This project is created for academic purposes as part of a university assessment. Free to reference and reuse with attribution.
