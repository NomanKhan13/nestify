# 🏡 Nestify

A small boutique hotel with 8 cabins.

---

## 🎯 Why

Nestify helps hotel staff efficiently manage **bookings, cabins, guests, and analytics** — all through a single internal dashboard.

---

# Project requirements

1. User should be hotel staff, they need to be logged in to perform any task.
2. New users can only be signed up inside the application via admin.
3. Users can change their Avatar, name and passwords.
4. App needs a table view of all cabins with details.
5. Users should be able to update, delete or create a new cabin.
6. App needs a table view for all bookings with details (arrival and departure dates, status and paid ammount, as well as cabin and guest data)
7. The booking can be unconfirmed(booked but !checked in), checked in, or checked out. The table should be filterable based on this status.
8. Other data includes: no. of guests, no. of nights, guest observations, wheather they booked breakfast, breakfast price, airport pickup etc.
9. Users should be able to delete, check in, or check-out a booking as the guests arrives.
10. Take payment on guest arrival and confirm the payment recieved.
11. On booking guest should be able to add breakfast for entire stay, if they hadn't already
12. Guest data should contain: full name, national ID, nationality, and a country flag.
13. Dashboard, to display imp info for last 7, 30 & 90 days.
    - list of guest checkin and checkout on current day. (edit from here available)
    - stats on recent bookings, sales, checkins and occupancy rate.
    - Chart showing all daily hotel sales, showing tota; sales and extra sales(breakfast for now)
    - Chart showing stats on stay duraton, as this is imp metric for the hotel
14. Users should be able to define a few application wide settings: breakfast price, min and max nights/booking, max guests/bookings
15. App needs a dark mode too.

---

# Feature categories

1. Authentication (feature 1,2 & 3)
2. Cabin management (feature 4 & 5)
3. Booking management (feature 6, 7 & 8)
4. Check-in and check-out management (feature 9, 10 & 11)
5. Guest management (feature 12)
6. Dashboard (feature 13)
7. App settings (feature 14)

---

# Necessary pages

1. /login - for existing users
2. /users - add a new user
3. /account - for account settings
4. /cabins - for cabin management
5. /bookings - for booking management
6. /checkin/bookingID - for checkin and checkout management
7. /dashboard - for dashboard
8. /settings - app settings

---

# Client side rending OR server side rendering?

1. We will us this tool internally and everything is behind the auth screen, so we don't want SEO.
2. This tool will not be downloaded by multiple user so we are not concerned about performance issue in this sense.
   If this was to be used by many users then we might have choosen Next or Remix to make sure we are rendering less HTML on client and we have less Javascript to download on users.

**Conclusion is that this an internal where SPA vanilla app is best choice.**

---

# Tech stack

## ⚙️ Core Framework

### **React (with Vite + TypeScript)**

- **React:** Main library to build UI using small reusable components.
- **Vite:** Superfast dev server and build tool.
  - ⚙️ Used during **development** and **build** only.
  - After deployment, the app runs as plain JS/CSS/HTML.
- **TypeScript:** Adds types → catches errors early, improves IntelliSense, and makes the code safer.

🧠 _Think: React = engine, Vite = mechanic, TypeScript = safety helmet._

---

## 🌐 Routing

### **React Router**

- Handles page navigation like `/cabins`, `/bookings`, `/dashboard`.
- Keeps app as a smooth single-page experience (no reloads).

📍 _Think: The app’s internal GPS._

---

## 🎨 Styling

### **TailwindCSS**

- Utility-based CSS for fast, consistent styling.
- Built-in **dark mode** support.
- No need to write separate CSS files.

🎨 _Think: Lego blocks for UI design._

---

## 🔄 State & Data Management

### **React Query (TanStack Query)**

- Fetches and manages data from backend (Supabase).
- Handles caching, refetching, and background updates automatically.

📦 _Think: The app’s data manager._

### **Context API + useState**

- For small UI-related states (like sidebar, dark mode).
- No need for Redux.

🪄 _Think: Walkie-talkie for sharing small pieces of state._

---

## 🧾 Form Handling

### **React Hook Form**

- Simplifies form creation and validation.
- Great for login, cabin, and booking forms.

✍️ _Think: Smart assistant for form data._

---

## 🧰 Utilities

- **date-fns:** For date calculations (nights, durations).
- **React Hot Toast:** For notifications.
- **React Icons:** For adding icons easily.

---

## ☁️ Backend

### **Supabase**

- Handles:
  - Authentication (login/signup)
  - Database (cabins, bookings, guests)
  - Storage (images, avatars)
- No need to create your own backend.

☁️ _Think: Ready-made backend with plug-and-play features._

---

## 🧹 Code Quality

- **ESLint:** Warns about mistakes.
- **Prettier:** Auto-formats code (consistent and clean).

---

## ✅ One-Line Summary

> **Nestify** is a React + TypeScript SPA styled with Tailwind, powered by Supabase, and managed through React Query & React Hook Form — all built with Vite for a fast, type-safe developer experience.
