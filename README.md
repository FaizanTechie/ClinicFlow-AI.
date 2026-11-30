# ClinicFlow AI 🏥✨
### Intelligent Clinic Management SaaS Platform
*Built for the **MLH x CNP Hack Day Peshawar** — Competing for **Best AI Startup MVP***

---

## 1. Executive Summary & Vision

**ClinicFlow AI** is a purpose-built, commercial-grade healthcare operating SaaS designed specifically for small-to-medium private clinics, general practitioners (GPs), and specialist medical centers in Pakistan.

Across Pakistan, outpatient clinics (OPDs) still manage appointments, patient queues, and clinical histories on manual paper registers and physical token slips. This leads to crowded waiting halls, double-booked doctors, lost medical histories, and administrative burnout.

**ClinicFlow AI solves this with:**
- **Zero-Conflict Appointment Engine:** Auto-checks doctor availability and room schedules.
- **Dynamic Live Patient Queue Desk:** Real-time token generator with dynamic wait-time calculation based on actual doctor consultation pace.
- **Google Gemini-Powered Clinical Intake Summarizer:** Takes raw, patient-reported symptoms and constructs an executive briefing with suggested clarifying questions for the attending doctor before stepping into the examination room.
- **Natural Language Operations AI Assistant:** Answers staff queries like *"How many patients are waiting for Dr. Bilal?"* using live authorized clinic data.
- **Automated Executive Daily Clinic Reports:** Generates executive-level throughput, revenue, and queue health briefings.
- **Localized for Pakistan:** Native PKR currency support, Pakistani mobile phone formats (`+92 3XX`), and localized clinic workflows.

---

## 2. System Architecture

ClinicFlow AI is built using a modern, decoupled client-server architecture:

```
┌─────────────────────────────────────────────────────────────┐
│                       Client Tier                           │
│  React 18 + Vite + TypeScript + Tailwind CSS + Lucide Icons │
│      Recharts Analytics + React Router + Local Context      │
└──────────────────────────────┬──────────────────────────────┘
                               │ HTTP / JSON API Proxy
┌──────────────────────────────▼──────────────────────────────┐
│                    Node.js / Express Server                 │
│                      (Port 5000 /api)                       │
│  - /api/health                                              │
│  - /api/ai/intake-summary                                   │
│  - /api/ai/assistant                                        │
│  - /api/ai/daily-report                                     │
└──────────────┬──────────────────────────────┬───────────────┘
               │                              │
┌──────────────▼─────────────┐ ┌──────────────▼───────────────┐
│     Google Gemini API      │ │ Cloud Firestore / Demo Engine │
│ (gemini-1.5/2.5-flash)     │ │ - Role-based permissions     │
│ - Safe intake parsing      │ │ - Multi-tenant clinic scoping │
│ - Strict clinical bounds   │ │ - Full state persistence     │
└────────────────────────────┘ └──────────────────────────────┘
```

---

## 3. Technology Stack

- **Frontend:** React 18, Vite 6, TypeScript 5, Tailwind CSS, Lucide React, Recharts.
- **Backend & Middleware:** Node.js, Express.js, CORS, dotenv.
- **AI Engine:** Google Gemini API (`@google/generative-ai` SDK, `gemini-1.5-flash`), with resilient structured local intelligence fallback.
- **Database & Auth:** Google Cloud Firestore rules & Firebase Authentication integration with local persistent mock engine for hackathon evaluations.

---

## 4. Key Modules & Functional Workflows

### A. Live Operational Overview
- Top 4 KPI counters: Total Registered Patients, Today's Schedule, Live Waiting Hall Queue, and Consultations Completed with gross collections in PKR.
- Interactive Weekly Patient Throughput Bar Chart and Appointment Status Distribution Donut Chart.
- Real-time audit activity feed capturing staff actions.

### B. Intelligent Conflict-Free Appointments
- Automated collision prevention (detects if a doctor is already booked at a specified date and time).
- Sequential appointment number generation (`APT-2601`, etc.).
- Direct one-click check-in from appointment schedule directly into the live waiting room queue.

### C. Live Patient Queue Desk
- Real-time token number assignment with dynamic waiting time computation:
  $$\text{Estimated Wait} = \text{Patients Ahead} \times \text{Avg Doctor Consultation Minutes}$$
- Fast room dispatch actions: **Call Next Patient**, **Start Visit**, **Complete Consultation**, and **Skip**.
- Separate room tracking for multiple doctors simultaneously.

### D. Google Gemini AI Features
1. **AI Patient Intake Summarizer:** Takes freeform patient complaints, duration, and context; outputs structured chief complaint, duration, key points, suggested doctor clarification questions, and a concise 2-sentence executive summary.
2. **AI Operations Assistant:** Live chat assistant that parses authorized clinic context to report exact counts of waiting patients, upcoming appointments, and room statuses.
3. **AI Daily Operations Report:** Automatically digests aggregate operations data into a structured executive markdown briefing.

### E. Patient Management & Search
- Full clinical profile cards, blood group tracking, Pakistani phone number lookup, and complete historical consultation records.

---

## 5. Hackathon 2-Minute Judge Walkthrough

To experience the full flow in under 2 minutes:

1. **Launch Platform:** Open `http://localhost:5173/`. Observe the public startup landing page and value proposition.
2. **One-Click Demo Entry:** Click **"Enter Demo Dashboard"** (or choose between *Admin*, *Doctor*, or *Receptionist* personas on the login page).
3. **Inspect Real-time Overview:** Review today's 18 scheduled appointments, 4 waiting patients, and live revenue tracking.
4. **Issue a Queue Token:**
   - Go to **Patient Queue** (`/dashboard/queue`).
   - Click **"Issue Token (Walk-in)"**, choose *Hamza Afridi*, and assign to *Dr. Ayesha Khan*.
   - Token is instantly issued with an estimated wait duration.
5. **Call the Next Patient:** Click **"Call Next Patient"** on *Dr. Bilal Arshad's* room card. Observe the status change to `Called`.
6. **Experience Gemini AI Intake Summarization:**
   - Navigate to **AI Assistant** (`/dashboard/ai-assistant`).
   - Click **"Generate AI Summary"**.
   - Notice the AI structured analysis with chief complaint, duration, and tailored questions for the doctor to verify.
7. **Query the AI Operations Assistant:**
   - Switch to the **B. Admin Assistant** tab.
   - Click the prompt *"How many patients are waiting in the queue?"* or type your own question.
8. **View Clinic Analytics:** Check **Analytics** (`/dashboard/analytics`) to see doctor workload comparisons and wait-time trends.

---

## 6. Safety & Clinical Ethics Guardrails

- **Zero Diagnostic Claims:** ClinicFlow AI strictly formats administrative intake data and operations metrics.
- **No Prescriptions:** Does not recommend drugs, dosages, or treatments.
- **Doctor Verification:** Clearly states that the summary is an administrative brief and that the attending physician retains full diagnostic responsibility.

---

## 7. Business Model & Monetization Strategy

| Plan Tier | Monthly Price | Target Customer | Features |
| :--- | :--- | :--- | :--- |
| **Starter** | **PKR 2,999/mo** | Single Doctor / Dental Clinic | 2 Doctor profiles, appointments, live queue, patient records. |
| **Professional** | **PKR 5,999/mo** | Multi-Specialty Clinics | 10 Doctors, Gemini AI Intake Summarizer, multi-room queue, analytics. |
| **Enterprise** | **Custom Pricing** | Hospital Chains & Day Centers | Unlimited doctors, dedicated Firestore tenant, custom EHR integration. |

**Unit Economics in Pakistan:**
- Average private clinic OPD fees: PKR 2,000 – PKR 3,500 per patient.
- Subscription cost (PKR 5,999/mo) pays for itself in just **2 to 3 consultations**.

---

## 8. Setup & Development Instructions

### Prerequisites
- Node.js v18+ or v20+

### Installation
```bash
# Clone the repository
cd ClinicFlowAI

# Install dependencies
npm install

# Configure environment variables (optional - demo mode runs out of the box)
cp .env.example .env
```

### Running the Application
```bash
# Start backend Express server (Port 5000)
npm run server

# In a separate terminal, start frontend Vite server (Port 5173)
npm run dev

# Or start both concurrently:
npm run start
```
Visit `[http://localhost:5173/](https://clinic-flow-ai-swart.vercel.app/)` in your browser.

---
*Developed for MLH x CNP Hack Day Peshawar 2026.*
