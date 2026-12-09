# 💬 ChatNow — Full-Stack Real-Time Chat Application

A full-stack real-time messaging application built from scratch using the MERN stack and Socket.io. ChatNow features custom JWT cookie authentication, instant bidirectional messaging, live online/offline presence tracking, Cloudinary media uploads, API rate limiting, and interactive sound effects.

---

## ✨ Features

- **🔐 Custom Authentication:** Secure signup, login, and logout built from scratch using JSON Web Tokens (JWT) stored in HTTP-only cookies and `bcryptjs` password hashing.
- **⚡ Real-Time Messaging:** Instant message delivery powered by Socket.io with optimistic UI updates and automatic rollback on failure.
- **🟢 Live Online/Offline Status:** Real-time presence indicators across the chat header, active chats, and contact lists.
- **🖼️ Image Sharing & Profile Avatars:** Upload and preview images in conversations or update your profile picture via Cloudinary.
- **🔊 Interactive Sound Effects:** Toggleable mechanical keystroke typing sounds and incoming message notification alerts persisted in `localStorage`.
- **🛡️ API Security & Rate Limiting:** Protected routes and sliding-window rate limiting/bot detection powered by Arcjet.
- **📧 Automated Welcome Emails:** Background transactional welcome emails triggered upon user registration via Resend.
- **🎨 Responsive Dark UI:** Styled with Tailwind CSS and DaisyUI featuring loading skeletons and smooth auto-scrolling.

---

## 🛠️ Tech Stack

### Frontend
- **Framework:** React (Vite)
- **State Management:** Zustand
- **Routing:** React Router
- **Styling:** Tailwind CSS & DaisyUI
- **HTTP & WebSockets:** Axios & `socket.io-client`
- **Icons & Notifications:** Lucide React & React Hot Toast

### Backend
- **Runtime & Framework:** Node.js & Express
- **Real-Time Engine:** Socket.io (with custom JWT handshake authentication)
- **Database:** MongoDB & Mongoose
- **Security:** JWT, `bcryptjs`, `cookie-parser`, & Arcjet
- **Cloud Services:** Cloudinary (media storage) & Resend (transactional email)

---

## 📁 Project Structure

```text
ChatNow/
├── backend/
│   ├── src/
│   │   ├── controllers/      # Auth & message request handlers
│   │   ├── emails/           # Welcome email templates & handlers
│   │   ├── lib/              # DB, Socket.io, Cloudinary, Resend, Arcjet & env config
│   │   ├── middleware/       # JWT route protection, Socket auth & Arcjet rate limiting
│   │   ├── models/           # Mongoose User & Message schemas
│   │   ├── routes/           # Express API routes (/api/auth, /api/messages)
│   │   └── server.js         # Entry point & static production server
│   └── package.json
├── frontend/
│   ├── public/
│   │   └── sounds/           # Keystroke & notification audio files
│   ├── src/
│   │   ├── components/       # ChatContainer, Sidebar lists, MessageInput, skeletons
│   │   ├── hooks/            # Custom keyboard sound hook
│   │   ├── lib/              # Configured Axios instance
│   │   ├── pages/            # ChatPage, LoginPage, SignUpPage
│   │   ├── store/            # Zustand stores (useAuthStore, useChatStore)
│   │   └── App.jsx
│   └── package.json
└── package.json              # Root build & production start scripts
```

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v20 or higher)
- A [MongoDB Atlas](https://www.mongodb.com/) cluster
- Free accounts for [Cloudinary](https://cloudinary.com/), [Resend](https://resend.com/), and [Arcjet](https://arcjet.com/)

### 1. Clone the Repository
```bash
git clone https://github.com/notvarnika/ChatNow.git
cd ChatNow
```

### 2. Configure Environment Variables
Create a `.env` file inside the `backend/` directory and add the following variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
NODE_ENV=development
JWT_SECRET=your_super_secret_jwt_key
CLIENT_URL=http://localhost:5173

RESEND_API_KEY=your_resend_api_key
EMAIL_FROM=onboarding@resend.dev
EMAIL_FROM_NAME=ChatNow

CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

ARCJET_KEY=your_arcjet_site_key
ARCJET_ENV=development
```

### 3. Install Dependencies & Run Locally

**Start the Backend Server:**
```bash
cd backend
npm install
npm run dev
```

**Start the Frontend Dev Server (in a new terminal):**
```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` in your browser to start chatting!

---

## 🔌 API Endpoints

### Authentication (`/api/auth`)
| Method | Endpoint | Description | Access |
| :--- | :--- | :--- | :--- |
| `POST` | `/signup` | Register a new user & set JWT cookie | Public |
| `POST` | `/login` | Authenticate user & set JWT cookie | Public |
| `POST` | `/logout` | Clear authentication cookie | Public |
| `PUT` | `/update-profile` | Update user profile avatar | Protected |
| `GET` | `/check` | Verify current authenticated session | Protected |

### Messages (`/api/messages`)
| Method | Endpoint | Description | Access |
| :--- | :--- | :--- | :--- |
| `GET` | `/contacts` | Fetch all registered users | Protected |
| `GET` | `/chats` | Fetch existing conversation partners | Protected |
| `GET` | `/:id` | Get message history with a specific user | Protected |
| `POST` | `/send/:id` | Send a text and/or image message | Protected |

---

## 📦 Production Build

To build both the backend and frontend from the root directory:

```bash
npm run build
npm start
```
