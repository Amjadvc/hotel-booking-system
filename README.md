# 🏨 The Wild Oasis – Hotel Management System

A complete hotel operations platform built for hotel employees.  
This application handles bookings, guests, cabins, check-in/check-out, dashboard insights, and app-wide settings — all powered by **React**, **React Query**, and **Supabase**.

🔗 **Live Demo:**  
https://hotelbooking-system.netlify.app/login

---

## 🚀 Features

### 👤 User Management

- Secure login with Supabase Auth
- Only hotel employees can create new user accounts
- Update profile (name, avatar, password)

### 🏠 Cabins Management

- Table view of all cabins
- Display photo, name, price, capacity, discount
- Create a new cabin (with image upload)
- Edit or delete existing cabins

### 📅 Bookings Management

- Table view of all bookings
- Includes: arrival/departure, status, paid amount, cabin & guest info
- Filter by booking status: **unconfirmed**, **checked-in**, **checked-out**
- Create a new booking with full form (guest, cabin, dates, guests count, breakfast, observations)
- Date validation (no past dates, no same start/end date, end date must be after start date)
- Auto-calculate nights, extras, total price based on app settings
- Form auto-saves progress using sessionStorage
- Load available guests & available cabins dynamically from Supabase Views
- Delete or manage bookings
- Handle check-in / check-out
- Confirm payments during check-in
- Optionally add breakfast during check-in
- Shows number of nights, number of guests, breakfast info, extra price, total price

### 🧾 Guest Management

- Full guest details with nationality flags
- Add guests with validation (email + national ID)
- Search, sort, and paginate the guest list
- Delete guests easily
- Live updates powered by React Query + Supabase

### 📊 Dashboard Overview

Insights for the last **7 / 30 / 90 days**:

- Daily list of incoming & outgoing guests
- Quick check-in / check-out actions
- Statistics on bookings, sales, check-ins, occupancy
- Daily sales chart (total sales + extras)
- Stay-duration statistics chart

### ⚙️ Application Settings

- Set breakfast price
- Configure minimum & maximum nights per booking
- Set maximum number of guests per booking

### 🌙 Dark Mode

Full UI theme switcher using custom context.

---

## 🧰 Technologies Used

### 🎨 Frontend

- **React 18**
- **React Router DOM**
- **Styled Components**
- **React Hook Form**
- **React Query (TanStack Query)**
- **React Hot Toast**
- **React Icons**
- **Recharts**
- **React-Select**
- **Browser Image Compression**

### 🗄️ Backend

- **Supabase**
  - Authentication
  - Database
  - Storage (images)
  - RLS Policies
  - SQL Views (e.g., `available_cabins`, `available_guests`)

### 🛠️ Build Tools

- **Vite**
- **ESLint**
- **Prettier**

---

## 🔧 React Hooks Used in the Project

### ⚛️ Core React Hooks

- `useState`
- `useEffect`
- `useContext`
- `useRef`

### 🧭 React Router Hooks

- `useNavigate`
- `useParams`
- `useSearchParams`

### 📡 React Query (TanStack) Hooks

- `useQuery`
- `useMutation`
- `useQueryClient`

---

## ⚡ Installation

1. Clone the repository:

```bash
git clone h
cd the-wild-oasis
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

### 📌 Environment Variables

Create a .env file in the project root with the following:

VITE_SUPABASE_URL=your-supabase-url
VITE_SUPABASE_KEY=your-supabase-key
