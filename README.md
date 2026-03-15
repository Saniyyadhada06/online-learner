# NEXUS LEARN — Cognitive Intelligence Platform

A premium, AI-powered educational analytics dashboard built with React, Vite, and Tailwind CSS. NEXUS LEARN provides real-time cognitive load monitoring, predictive performance forecasting, and comprehensive student wellbeing tracking for modern educators.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?logo=tailwind-css&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

---

## ✨ Features

### 📊 Dashboard Modules

| Module | Description |
|--------|-------------|
| **Cognitive Load Analyzer** | Real-time brain fatigue monitoring with radial gauges, 24-hour load trends, and AI-powered break recommendations |
| **Predictive Performance Engine** | ML-inspired grade forecasting with scenario modeling (current pace, accelerated, at-risk trajectories) |
| **Knowledge Graph Navigator** | Interactive concept mastery visualization with prerequisite tracking and gap detection |
| **Engagement Pulse Monitor** | Activity tracking, peak performance window detection, and content type preference radar charts |
| **Adaptive Learning Path Builder** | AI-generated personalized curriculum sequences with path divergence analysis |
| **Cohort Intelligence Dashboard** | Class-wide analytics, effort-vs-achievement scatter plots, early warning system, and rising stars identification |
| **Assessment Forensics Lab** | Deep item-level analysis, Bloom's taxonomy skill radar, error pattern classification |
| **Wellbeing & Motivation Tracker** | Burnout risk scoring, streak tracking, motivation index, and AI nudge recommendations |
| **Instructor Command Center** | Student roster with sorting/filtering, content effectiveness metrics, and class statistics |
| **NEXUS AI Assistant** | Context-aware AI chatbot for querying student data, generating intervention plans, and topic recommendations |

### 🎨 Design System

- **Dark Mode UI** with a deep navy/cyan color palette
- **Glassmorphism** panels with backdrop blur effects
- **Smooth Animations** powered by Framer Motion
- **Interactive Charts** via Recharts (Area, Line, Bar, Pie, Radar, Scatter)
- **Custom Typography** using Playfair Display (headings) and Space Grotesk (body)
- **Responsive Layout** with collapsible sidebar navigation

---

## 🛠️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| [React 19](https://react.dev) | UI library |
| [Vite 8](https://vite.dev) | Build tool & dev server |
| [Tailwind CSS 4](https://tailwindcss.com) | Utility-first CSS framework |
| [Framer Motion](https://www.framer.com/motion/) | Animation library |
| [Recharts](https://recharts.org) | Charting library |
| [D3.js](https://d3js.org) | Data visualization utilities |
| [Lucide React](https://lucide.dev) | Icon library |
| [React Router DOM](https://reactrouter.com) | Client-side routing |

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- npm (comes with Node.js)

### Installation

```bash
# Clone the repository
git clone https://github.com/Saniyyadhada06/education-plateform.git

# Navigate to the project directory
cd education-plateform

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at `http://localhost:5173`.

### Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

---

## 📁 Project Structure

```
education-plateform/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/
│   │   ├── hero.png
│   │   ├── react.svg
│   │   └── vite.svg
│   ├── App.jsx          # Main application (all components)
│   ├── index.css         # Global styles & Tailwind theme
│   └── main.jsx          # React entry point
├── index.html            # HTML template
├── package.json
├── vite.config.js        # Vite configuration
├── tailwind.config.js    # Tailwind CSS configuration
├── postcss.config.js     # PostCSS configuration
├── vercel.json           # Vercel deployment config
└── eslint.config.js      # ESLint configuration
```

---

## 🌐 Deployment

This project is configured for **Vercel** deployment:

1. Push your code to GitHub
2. Import the repository on [Vercel](https://vercel.com)
3. Vercel will auto-detect the Vite framework
4. The `vercel.json` handles SPA routing rewrites

### Environment

- **Framework Preset**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`

---

## 📊 Dashboard Navigation

The sidebar provides access to all modules:

| Route | Module |
|-------|--------|
| `/` | Dashboard (Overview) |
| `/cognitive` | Cognitive Load Analyzer |
| `/predictive` | Predictive Performance Engine |
| `/knowledge` | Knowledge Graph Navigator |
| `/engagement` | Engagement Pulse Monitor |
| `/learning-path` | Adaptive Learning Path Builder |
| `/cohort` | Cohort Intelligence Dashboard |
| `/assessment` | Assessment Forensics Lab |
| `/wellbeing` | Wellbeing & Motivation Tracker |
| `/instructor` | Instructor Command Center |

---

## 🤖 AI Assistant

The built-in NEXUS AI Assistant (right panel) responds to natural language queries:

- **"Why is this student struggling?"** — Analyzes cognitive load, engagement decline, and error patterns
- **"Who are the at-risk students?"** — Lists students showing pre-dropout patterns with interventions
- **"What should I reteach?"** — Identifies low-mastery concepts across the class
- **"Generate a remediation plan"** — Creates a 4-week structured intervention plan

---

## 📝 License

This project is licensed under the MIT License.

---

## 👤 Author

**Saniyya Dhada** — [@Saniyyadhada06](https://github.com/Saniyyadhada06)
