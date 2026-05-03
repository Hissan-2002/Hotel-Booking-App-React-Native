<div align="center">

# 🏨 MANZIL
### *Your Destination Awaits*

**MANZIL** (Urdu: منزل — meaning *Destination*) is a premium, fully functional boutique hotel booking app prototype built for the Pakistani market. Discover mountain resorts, heritage havelis, and luxury stays across Pakistan — all from one elegantly designed app.

[![Made with Expo](https://img.shields.io/badge/Made%20with-Expo-000020?style=for-the-badge&logo=expo&logoColor=white)](https://expo.dev)
[![React Native](https://img.shields.io/badge/React%20Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactnative.dev)
[![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)](https://firebase.google.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)

---

*Software for Mobile Devices — Project 13 · FAST-NUCES*

**Hissan Butt** `22L-7859` &nbsp;·&nbsp; **Naila Awan** `22L-7950`

</div>

---

## ✨ Features

### 🔐 Authentication
- Secure **Email/Password** sign-in and sign-up via Firebase Auth
- Persistent sessions with automatic re-authentication on app launch

### 🏩 Hotel Discovery
- Curated catalog of boutique hotels across major Pakistani cities
- Real-time ratings, pricing, and availability
- High-quality image galleries per property
- Comprehensive facility lists with mapped icons (WiFi, Pool, Spa, Gym, and more)
- Direct **Call / Message** options to contact property owners

### 🔍 Smart Search
- Filter hotels instantly by **name** or **city**
- Real-time UI updates with zero page reloads

### 📅 Advanced Booking System
- Real-time booking persistence via **Cloud Firestore**
- **Duplicate booking prevention** — no accidental double reservations
- Multi-stage cancellation flow:
  - Stage 1: Mark booking as **Cancelled**
  - Stage 2: **Permanently remove** from booking history

### ❤️ Favorites
- Save and unsave properties with a single tap
- Real-time sync across all app screens via Firestore listeners

### 👤 User Profile
- Edit display name and phone number
- Upload a custom avatar using **expo-image-picker**
- Profile changes reflect instantly across the app

### 🎨 UI / UX
- **Edge-to-edge design** with full Safe Area support for notched and dynamic island devices
- Smooth screen transitions powered by **React Native Reanimated**
- Premium teal-themed design system with glassmorphism accents and modern typography
- Fully portrait-locked, mobile-first layout

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | React Native + Expo SDK |
| Navigation | Expo Router (file-based) |
| Auth & Database | Firebase Auth + Cloud Firestore |
| Styling | Vanilla RN StyleSheet + custom design tokens |
| Animations | React Native Reanimated |
| Date Handling | `date-fns` |
| Image Picker | `expo-image-picker` |
| Language | TypeScript |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** v18 or later
- **npm** or **yarn**
- **Expo Go** installed on your iOS or Android device

### 1. Clone & Install

```bash
git clone https://github.com/your-username/manzil.git
cd manzil
npm install
```

### 2. Configure Firebase

Open `src/services/firebase.ts` and replace the placeholder values with your own Firebase project credentials:

```ts
const firebaseConfig = {
  apiKey:            "YOUR_API_KEY",
  authDomain:        "YOUR_AUTH_DOMAIN",
  projectId:         "YOUR_PROJECT_ID",
  storageBucket:     "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId:             "YOUR_APP_ID",
};
```

> 📌 Find these values in the [Firebase Console](https://console.firebase.google.com) under **Project Settings → Your Apps**.

### 3. Run Locally

```bash
npx expo start
```

Scan the QR code with **Expo Go** on your phone to launch the app instantly — no build required.

---

## 📱 Building an Android APK

MANZIL is pre-configured for **EAS Build**. Generate a shareable `.apk` in three steps:

```bash
# Step 1 — Install EAS CLI
npm install -g eas-cli

# Step 2 — Log in to your Expo account
eas login

# Step 3 — Trigger the Android preview build
eas build -p android --profile preview
```

Once the build completes, download the `.apk` from the link provided in your terminal (or from [expo.dev/builds](https://expo.dev/builds)) and sideload it onto any Android device.

---

## 📂 Project Structure

```
manzil/
├── app/                    # Expo Router screens & navigation layouts
│   ├── (auth)/             # Login, Signup screens
│   ├── (tabs)/             # Main bottom-tab screens (Home, Search, Bookings, Profile)
│   ├── hotel/[id].tsx      # Hotel detail screen
│   └── booking/[id].tsx    # Booking flow screen
│
├── src/
│   ├── components/         # Reusable UI components (Inputs, Buttons, Hotel Cards)
│   ├── constants/          # Design tokens, color palette, theme config
│   ├── context/            # React Context providers (Auth, Location)
│   ├── services/           # Firebase init & Firestore service functions
│   ├── data/               # Static hotel catalog & JSON assets
│   └── types/              # TypeScript interfaces & shared type definitions
│
├── assets/                 # App icons, splash screen, images
├── eas.json                # EAS Build profiles
└── app.json                # Expo app configuration
```

---

## 🔥 Firebase Setup Checklist

Before running the app, make sure your Firebase project has the following enabled:

- [ ] **Authentication** → Email/Password provider turned on
- [ ] **Cloud Firestore** → Database created (start in test mode for development)
- [ ] **Storage** → Enabled (for profile avatar uploads)
- [ ] Firestore security rules updated before going to production

---

## 👨‍💻 Authors

| Name | Roll Number |
|---|---|
| Hissan Butt | 22L-7859 |
| Naila Awan | 22L-7950 |

**Course**: Software for Mobile Devices (SMD)  
**Project**: P13 — Term Project  
**Institution**: FAST-NUCES

---

## 📄 License

This project is submitted as an academic term project. All hotel data used is fictional and for demonstration purposes only.

---

<div align="center">

Built with ❤️ for Pakistan's hospitality landscape · FAST-NUCES 2024

</div>
