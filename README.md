# 🏥 MediCore HMS — Hospital Management System

A fully functional, production-grade Hospital Management System built with React.

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** v16 or higher → https://nodejs.org
- **npm** (comes with Node.js)

### Installation & Run

```bash
# 1. Navigate into the project folder
cd medicore-hms

# 2. Install dependencies (~2 minutes)
npm install

# 3. Start the development server
npm start
```

Your browser will automatically open **http://localhost:3000**

---

## 📁 Project Structure

```
medicore-hms/
├── public/
│   └── index.html              # HTML entry point
├── src/
│   ├── index.js                # React entry point
│   ├── index.css               # Global styles & scrollbar
│   ├── App.jsx                 # Root app + page router
│   ├── theme.js                # Color tokens & constants
│   │
│   ├── components/
│   │   ├── ui/                 # Reusable UI primitives
│   │   │   ├── Badge.jsx       # Badge & StatusBadge
│   │   │   ├── Button.jsx      # Multi-variant button
│   │   │   ├── Card.jsx        # Card & StatCard
│   │   │   ├── Input.jsx       # Input, Select, Textarea, SearchBar
│   │   │   ├── Modal.jsx       # Accessible modal dialog
│   │   │   ├── SectionHeader.jsx
│   │   │   ├── Table.jsx       # Data table with hover
│   │   │   └── index.js        # Barrel exports
│   │   │
│   │   └── layout/
│   │       ├── Sidebar.jsx     # Collapsible sidebar nav
│   │       └── Topbar.jsx      # Header with clock
│   │
│   ├── data/
│   │   └── seedData.js         # Initial demo data
│   │
│   ├── hooks/
│   │   └── useHospitalData.js  # Central state management
│   │
│   ├── pages/
│   │   ├── Dashboard.jsx       # Overview & stats
│   │   ├── Patients.jsx        # Patient registry
│   │   ├── Doctors.jsx         # Doctor management
│   │   ├── Appointments.jsx    # Appointment booking
│   │   ├── BedManagement.jsx   # Bed grid + admit/discharge
│   │   ├── Prescriptions.jsx   # Rx writer & viewer
│   │   ├── Billing.jsx         # Invoicing & payments
│   │   ├── Inventory.jsx       # Stock management
│   │   └── Staff.jsx           # Staff management
│   │
│   └── utils/
│       └── helpers.js          # Date, age, total helpers
│
└── package.json
```

---

## 🏗️ Modules

| Module | Features |
|---|---|
| **Dashboard** | KPI stats, today's appointments, bed occupancy bars, inventory alerts |
| **Patients** | Register, edit, delete, view; allergies & emergency contacts |
| **Doctors** | Card view, specialization, schedule, leave management |
| **Appointments** | Book, date filter, status lifecycle (Confirmed → Waiting → Completed) |
| **Bed Management** | Visual 30-bed grid, 4 wards, one-click admit/discharge |
| **Prescriptions** | Multi-medicine Rx, dosage/duration, follow-up dates |
| **Billing** | Multi-item invoices, discounts, payment collection (Cash/Card/UPI) |
| **Inventory** | Stock levels, low-stock alerts, restock prompts, expiry tracking |
| **Staff** | Roles, shifts, departments, activate/deactivate |

---

## 🛠️ Tech Stack

- **React 18** — UI framework
- **React Router DOM v6** — (installed, ready for URL routing if needed)
- **Inline styles + CSS variables** — zero external CSS frameworks
- **Local state (useState)** — all data lives in memory (easily extendable to a backend)

---

## 🔌 Extending to a Real Backend

The data layer is isolated in `src/hooks/useHospitalData.js` and `src/data/seedData.js`.

To connect a backend (Node/Express, Firebase, Supabase, etc.):
1. Replace `useState` with `useQuery`/`useMutation` (React Query) or API calls
2. Swap seed data with your actual API endpoints
3. All UI components remain unchanged

---

## 📦 Build for Production

```bash
npm run build
```

Output goes to `build/` — serve with any static host (Nginx, Vercel, Netlify).

---

## 🎨 Customization

- **Colors** → edit `src/theme.js`
- **Hospital name/location** → edit `src/components/layout/Topbar.jsx`
- **Navigation items** → edit `src/components/layout/Sidebar.jsx` (NAV_ITEMS array)
- **Seed data** → edit `src/data/seedData.js`
