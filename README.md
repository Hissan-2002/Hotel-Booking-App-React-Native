# MANZIL - Boutique Hotel Booking 🏨

**MANZIL** (meaning 'Destination') is a premium, fully functional hotel booking application prototype designed specifically for the Pakistani market. It offers a sleek, modern interface for users to discover and book boutique hotels, mountain resorts, and luxury stays across Pakistan.

## ✨ Key Features

- **Robust Authentication**: Secure Email/Password sign-in and sign-up powered by Firebase Auth.
- **Smart Hotel Catalog**: Browse a curated list of hotels across major Pakistani cities with real-time ratings and details.
- **Dynamic Search**: Filter hotels by name or city with instant UI updates.
- **Advanced Booking System**:
    - Real-time booking persistence in Firestore.
    - Multi-stage cancellation flow (Cancel status vs. Permanent Removal).
    - Prevention of duplicate/double bookings.
- **Favorites System**: Save and manage your favorite properties with real-time synchronization across the app.
- **Detailed Hotel Profiles**: 
    - High-quality image galleries.
    - Comprehensive facility lists with unique, mapped icons (WiFi, Pool, Spa, etc.).
    - Direct communication options (Call/Message) with property owners.
- **User Profile Management**: Customize your profile with name, phone, and avatar uploads (powered by `expo-image-picker`).
- **Modern UI/UX**:
    - Edge-to-edge design with full Safe Area support for modern devices.
    - Smooth transitions using React Native Reanimated.
    - Premium teal-themed aesthetics with glassmorphism and modern typography.

## 🛠️ Tech Stack

- **Framework**: [React Native](https://reactnative.dev/) with [Expo](https://expo.dev/)
- **Navigation**: [Expo Router](https://docs.expo.dev/routing/introduction/) (File-based routing)
- **Backend**: [Firebase](https://firebase.google.com/) (Authentication & Cloud Firestore)
- **Styling**: Vanilla React Native StyleSheet with a custom design system.
- **Animations**: [React Native Reanimated](https://docs.swmansion.com/react-native-reanimated/)
- **Data Handling**: `date-fns` for scheduling and custom utility formatters.

## 🚀 Getting Started

### 1. Prerequisites
- Node.js (v18 or later)
- npm or yarn
- Expo Go app on your mobile device (to preview)

### 2. Installation
```bash
# Install dependencies
npm install

# Install EAS CLI (for builds)
npm install -g eas-cli
```

### 3. Firebase Configuration
Ensure your Firebase configuration is correctly set up in `src/services/firebase.ts`. You will need:
- `apiKey`
- `authDomain`
- `projectId`
- `storageBucket`
- `messagingSenderId`
- `appId`

### 4. Running Locally
```bash
# Start the project
npx expo start
```
Scan the QR code with your phone to open the app in **Expo Go**.

## 📱 Building for Android (APK)

This project is pre-configured for **EAS Build**. To generate a standalone Android APK:

1. Log in to Expo: `eas login`
2. Run the preview build:
   ```bash
   eas build -p android --profile preview
   ```
3. Once the build finishes, download the `.apk` from the provided link and install it on your device.

## 📂 Project Structure

- `app/`: Expo Router screens and navigation layouts.
- `src/components/`: Reusable UI components (Inputs, Buttons, Hotel Cards).
- `src/constants/`: Design tokens, colors, and theme settings.
- `src/context/`: React Context providers for Auth and Location.
- `src/services/`: Firebase initialization and service logic.
- `src/data/`: Static hotel catalog and JSON assets.
- `src/types/`: TypeScript interfaces and type definitions.

---
*Created with ❤️ for premium travel experiences in Pakistan.*
