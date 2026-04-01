## WaitLessHub - Smart Digital Queue & Appointment Management System

WaitLessHub is a **SMART DIGITAL QUEUE & APPOINTMENT MANAGEMENT SYSTEM** designed for **hospitals and colleges** to eliminate physical queues using a **digital token system with real-time updates, QR-based check-in, voice alerts, and appointment management**.

### Tech Stack

- **Frontend**: React, Vite, TailwindCSS, Axios, Socket.IO client
- **Backend**: Node.js, Express.js, JWT Authentication, Socket.IO
- **Database**: MongoDB with Mongoose
- **Other Integrations**: Twilio (voice notifications), QR code generation

### Project Structure

The project is organized as a monorepo with npm workspaces:

- `backend/` - Express API, Socket.IO server, business logic, MongoDB models
- `frontend/` - React SPA (Vite), TailwindCSS UI, real-time queue dashboard

### Prerequisites

- Node.js (v18+ recommended)
- npm (v8+)
- MongoDB instance (local or remote)
- Twilio account for voice notifications (optional but recommended)

### Setup

1. **Clone or open the project directory in Cursor**
2. **Create `.env` at the project root** based on `.env.example` and configure:
   - `MONGO_URI`
   - `JWT_SECRET`
   - `PORT`
   - `FRONTEND_URL`
   - Twilio credentials (if using voice calls)
3. **Install dependencies for all workspaces**:

```bash
npm install
```

4. **Run the full stack (backend + frontend) in dev mode**:

```bash
npm run dev
```

- Backend will normally run on `http://localhost:5000`
- Frontend will normally run on `http://localhost:5173`

### High-Level Features

- **Role-based access control**: User (patient/student), Staff/Counter Operator, Admin
- **Digital token system**: Generate, cancel, and monitor tokens with priority support
- **Priority queues**: Emergency → Senior Citizen → Appointment → Normal
- **Doctor availability**: Status tracking (Available, Busy, On break, Not available)
- **QR-based check-in**: QR generated per token, scannable on arrival
- **Real-time updates**: Live queue and doctor updates via Socket.IO
- **Voice alerts**: Twilio-based calls when a token is near in queue and for appointment reminders
- **Follow-up appointments**: Next-visit scheduling and reminders
- **Admin analytics**: Basic system metrics and queue analytics

### Notes

- This codebase is structured with **clean, modular architecture** in mind: controllers, services, models, and routes are separated for maintainability and scalability.
- The AI waiting time estimation currently uses a simple formula: `tokens_ahead × average_consultation_time` with a configurable default; you can later plug in an ML model.

