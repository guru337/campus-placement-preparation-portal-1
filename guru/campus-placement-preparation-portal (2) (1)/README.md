# Campus Placement Preparation Portal 🎓

A complete, production-grade, highly responsive frontend application designed for engineering and technology students preparing for corporate campus recruitment drives (Google, Amazon, TCS Digital, Infosys, Microsoft, Wipro).

Built using pure **HTML5**, **Modular CSS3** (Flexbox, CSS Grid, Custom Properties), and **Modern Vanilla JavaScript (ES6+ Modules / LocalStorage / Event Delegation)** with zero heavy third-party framework overhead.

---

## 🌟 Key Features & Modules

1. **Global Auth & Client-Side Route Guards (`auth.js` / `store.js`)**
   - Persistent user sessions, profile management, test results, coding submissions, and company application states stored in browser `localStorage`.
   - Automatic redirection for unauthenticated users accessing protected pages (`dashboard.html`, `aptitude.html`, `coding.html`, `interview.html`, `analytics.html`).
   - Sign In and Sign Up tab switching, client validation, and Quick Demo credential auto-fill.

2. **Student Dashboard (`dashboard.html`)**
   - Animated SVG Readiness Score Gauge (0-100%) dynamically calculated across Aptitude, Coding, and AI Interview practice.
   - Quick Stats Grid (Tests Taken, Coding Problems Solved, AI Interview Rating, Days Until Next Drive).
   - Active Campus Placement Drives Table with company logos, CTC packages, deadlines, and direct "Apply Now" state persistence.

3. **Aptitude & Technical Practice Suite (`aptitude.html`)**
   - Category filtering (Quantitative, Logical Reasoning, Verbal Ability, Technical CS).
   - Live Test Interface with real-time countdown timer (auto-submit on 0:00).
   - Visual Question Palette (Answered - Green, Flagged - Yellow, Unvisited - Gray).
   - Question Pane with radio option choices, "Flag for Review", "Clear Choice", and instant result score breakdown.

4. **Dual-Pane Coding Workspace (`coding.html`)**
   - Left Pane: Problem statements, input/output examples, constraints, difficulty badges.
   - Right Pane: Code Editor supporting JavaScript, Python, C++, and Java with language selection and boilerplate code templates.
   - Execution Output Terminal: "Run Code" and "Submit Solution" buttons with test case verification, runtime stats, and submission history.

5. **AI Mock Interview Simulator (`interview.html`)**
   - Rounds for HR, Behavioral, and Technical rounds.
   - WebCam live preview and microphone audio waveform animation.
   - Text-to-Voice (`window.speechSynthesis`) for listening to AI questions aloud.
   - Speech Recognition transcript recorder and instant AI Evaluation feedback.
   - Expandable Company FAQ Accordions for TCS, Infosys, Google, Amazon, Microsoft.

6. **Analytics & Performance Reports (`analytics.html`)**
   - Overall readiness breakdown and subject-wise accuracy bar graphs.
   - Submission history log table with filter options.
   - One-click JSON Performance Report export.

7. **Universal Navigation & Responsive Design**
   - Sticky top header, active link highlighting, user profile badge, mobile hamburger drawer (<768px).
   - Dark & Light Theme Toggle persisted in `localStorage`.
   - Toast notification alerts for all key actions.

---

## 📁 Repository Directory Structure

```
├── /assets
│   ├── /css
│   │   ├── styles.css        # Global CSS variables, reset, utility classes, buttons
│   │   ├── components.css    # Header, sidebar, toast, modals, gauge, editor, table styles
│   │   └── responsive.css    # Mobile (<768px) and Tablet (<1024px) breakpoint rules
│   └── /js
│       ├── store.js          # Central data store, seed datasets, localStorage manager
│       ├── auth.js           # Authentication engine & client-side route guards
│       ├── app.js            # Toast notifications, theme management, initializers
│       ├── navigation.js     # Top header navbar, sidebar drawer, active link highlighter
│       ├── dashboard.js      # Dashboard gauge, drives table, quick stats logic
│       ├── tests.js          # Aptitude test engine, timer, question palette
│       ├── coding.js         # Code editor workspace, language selector, terminal execution
│       ├── interview.js      # AI interview simulator, speech synthesis & transcript
│       └── analytics.js      # Subject bar graphs, history logs, JSON report exporter
├── index.html                # Landing hero page & portal launcher
├── login.html                # Sign In / Sign Up tabbed portal
├── dashboard.html            # Main student dashboard
├── aptitude.html             # Aptitude diagnostic test page
├── coding.html               # Interactive coding workspace page
├── interview.html            # AI mock interview simulator page
├── analytics.html            # Performance metrics & submission log page
├── package.json              # Vite & build configuration
├── metadata.json             # Applet metadata
└── README.md                 # Project documentation & GitHub deployment guide
```

---

## 🚀 How to Commit to GitHub & Deploy on GitHub Pages

Follow these step-by-step instructions to publish this portal live on GitHub Pages:

### Step 1: Initialize Git and Commit Code locally

Open your terminal in the root directory of the project and run:

```bash
git init
git add .
git commit -m "Initial commit: Complete Campus Placement Preparation Portal"
```

### Step 2: Create a New Repository on GitHub

1. Log in to [GitHub](https://github.com).
2. Click the **"+"** icon in the top right corner and select **"New repository"**.
3. Name your repository (e.g., `campus-placement-portal`).
4. Set visibility to **Public**.
5. Do **NOT** initialize with a README (since we already created one).
6. Click **"Create repository"**.

### Step 3: Link Local Repository to GitHub and Push

Copy the repository URL from GitHub and execute:

```bash
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/campus-placement-portal.git
git push -u origin main
```

*(Replace `YOUR_USERNAME` with your actual GitHub username).*

---

### Step 4: Deploying to GitHub Pages

#### Option A: Direct Static Deployment from `main` branch (Simplest)

1. Go to your GitHub repository in your browser.
2. Click on **Settings** > **Pages** (in the left sidebar).
3. Under **Build and deployment**:
   - **Source**: Select `Deploy from a branch`.
   - **Branch**: Select `main` branch and `/ (root)` folder.
4. Click **Save**.
5. Wait 1-2 minutes. Your site will be live at:
   `https://YOUR_USERNAME.github.io/campus-placement-portal/`

#### Option B: Automated Build via GitHub Actions (Vite Static Build)

1. Go to **Settings** > **Pages** in your GitHub repository.
2. Under **Build and deployment**:
   - **Source**: Select `GitHub Actions`.
3. Select the **Static HTML** or **Vite** starter workflow.
4. Click **Configure** and **Commit changes**.
5. GitHub will build the site automatically whenever you push new changes to `main`!

---

## 💻 Local Development Setup

To run the project locally using Vite dev server:

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Open in browser at http://localhost:3000
```

---

## ⚡ Demo Credentials

For quick testing on `login.html`:
- **Email:** `alex.rivera@university.edu`
- **Password:** `demo123`
- Click the **"Fill Credentials"** button on `login.html` for instant one-click login!

---

## 📜 License
Apache-2.0 License. Designed for education, university recruitment cells, and student preparation.
