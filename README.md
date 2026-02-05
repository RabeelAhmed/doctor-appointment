# 🏥 Doctor Appointment App

A comprehensive, full-stack medical appointment management system built using the MERN (MongoDB, Express, React, Node.js) stack. This application facilitates seamless interaction between patients and doctors, featuring real-time notifications, appointment scheduling, and a built-in chat system.

---

## ✨ Key Features

- **🔐 Dual Role Authentication**: Separate workflows and dashboards for Patients and Doctors.
- **📅 Appointment Scheduling**: Browse specialized doctors, view availability, and book appointments.
- **💬 Real-time Chat**: Direct communication between patients and doctors powered by Socket.io.
- **🔔 Instant Notifications**: Real-time alerts for appointment bookings, status updates, and messages.
- **⭐ Review System**: Patients can leave ratings and reviews for doctors they've visited.
- **🛠 Doctor Dashboard**: Doctors can manage their profile, appointments, and view patient history.
- **📱 Responsive UI**: Beautifully designed with Tailwind CSS, fully optimized for all devices.

---

## 🚀 Tech Stack

### Frontend
- **React.js (Vite)**: Modern UI development.
- **Tailwind CSS**: Utility-first styling for a premium look.
- **Framer Motion**: Smooth animations.
- **Socket.io-Client**: Real-time bidirectional communication.
- **React Router Dom**: Dynamic client-side routing.
- **React Toastify**: Professional toast notifications.

### Backend
- **Node.js & Express.js**: Scalable server-side logic.
- **MongoDB & Mongoose**: Flexible NoSQL database modeling.
- **JSON Web Token (JWT)**: Secure authentication and authorization.
- **Socket.io**: real-time engine for chat and notifications.
- **Bcrypt.js**: High-security password hashing.
- **Zod**: Robust schema validation.

---

## 🛠 Project Structure

```text
doctor-appointment-app/
├── backend/                # Express server and database logic
│   ├── config/             # Database configuration
│   ├── controllers/        # Business logic for routes
│   ├── models/             # Mongoose schemas
│   ├── routes/             # API endpoints
│   ├── middleware/         # Auth and error handling
│   └── server.js           # Entry point
├── frontend/               # React application
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Full page views
│   │   ├── context/        # State management
│   │   ├── hooks/          # Custom React hooks
│   │   └── assets/         # Images and icons
└── README.md
```

---

## ⚙️ Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v16.x or higher)
- [MongoDB](https://www.mongodb.com/) (Local or Atlas)

### 1. Clone the repository
```bash
git clone <repository-url>
cd doctor-appointment-app
```

### 2. Backend Setup
```bash
cd backend
npm install
```
Create a `.env` file in the `backend` directory and add your configurations:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
NODE_ENV=development
```
Start the backend server:
```bash
npm run server
```

### 3. Frontend Setup
```bash
cd ../frontend
npm install
```
Configure any environment variables if needed (e.g., in `src/config.js` or via `.env`), then start the development server:
```bash
npm run dev
```

---

## 📡 API Endpoints (Quick Reference)

| Endpoint | Method | Description |
| :--- | :--- | :--- |
| `/api/v1/auth` | POST | Login and Registration |
| `/api/v1/users` | GET/PUT | Patient Profile management |
| `/api/v1/doctors` | GET/PUT | Doctor Profiles and Search |
| `/api/v1/appointments` | POST/GET | Booking and Appointment history |
| `/api/v1/chat` | GET/POST | Chat history and messaging |

---

## 🤝 Contributing

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

Distributed under the ISC License. See `LICENSE` for more information.

---

Developed with ❤️ by [Rabeel Ahmed](https://github.com/RabeelAhmed)
