# 📱 Mobile Device Info & Analytics Tracker

A full-stack demo project built with **React Native (Expo)** for mobile device information tracking and event analytics, combined with a **Node.js (Express)** backend.  
Perfect for demonstrating API integration, analytics tracking, and device data collection in a cross-platform mobile app.

---

## 🚀 Features

### **Frontend (React Native + Expo)**
- 📲 Collects device information using Expo APIs (`expo-device`, `expo-battery`, `expo-location`, etc.)
- 🎯 Sends analytics events (screen views, button clicks, app opens) to backend
- 🌐 Reads API URL from `.env` via `expo-constants`
- ⚡ Auto-refresh analytics page every 3 seconds
- 📱 Works on Android, iOS, and Web via Expo

### **Backend (Node.js + Express)**
- 📡 REST API endpoints for:
  - Device info (`/device`)
  - Analytics events (`/analytics`)
  - Analytics dashboard (`/analytics-view`)
- 📋 Stores incoming events in memory (demo purposes)
- 🌍 CORS-enabled for mobile app access
- 🖥 Simple HTML page to visualize analytics in real-time

---

## 🗂 Project Structure

mobile-device-info/
 ├── app/                # Expo Router screens
 ├── assets/             # Images, fonts, icons
 ├── components/         # Reusable UI components
 ├── constants/          # App-wide constants (colors, configs)
 ├── hooks/              # Custom React hooks
 ├── lib/                # Utility modules (analytics, API calls)
 ├── mobile-device-backend/ # Express backend
 ├── scripts/            # Project helper scripts
 ├── .env                # Environment variables
 ├── app.config.ts       # Expo config with extra values
 ├── package.json        # Dependencies & scripts
 └── tsconfig.json       # TypeScript config

---

## ⚙️ Installation & Setup

### 1️⃣ Clone Repository
git clone https://github.com/yourusername/mobile-device-info.git
cd mobile-device-info

### 2️⃣ Install Dependencies
# Frontend
npm install

# Backend
cd mobile-device-backend
npm install

### 3️⃣ Configure Environment Variables
Create a `.env` file in the root:
API_URL=http://<YOUR_LOCAL_IP>:3001

💡 Use your **local network IP** so the mobile device can connect to your PC.

### 4️⃣ Start Backend
cd mobile-device-backend
node index.js

Server runs at: http://localhost:3001

### 5️⃣ Start Frontend
npm start

Scan the QR code with **Expo Go** on your device.

---

## 📊 Viewing Analytics

1. Start backend
2. Open: http://localhost:3001/analytics-view
3. Perform actions in the mobile app
4. Watch analytics events update every 3 seconds

---

## 🛠 Tech Stack

**Frontend**
- React Native (Expo)
- TypeScript
- Expo APIs (Device, Battery, Location, etc.)
- Expo Router

**Backend**
- Node.js
- Express.js
- CORS
- Body-parser

---

## 📝 Notes
- Data is stored **in memory** for demo purposes. In production, connect to a database (e.g., MongoDB, PostgreSQL).
- Backend and mobile device must be on the **same network** for API calls to work.
- This setup is **interview/demo-ready**.

---

## 📄 License
This project is open source and available under the MIT License.
