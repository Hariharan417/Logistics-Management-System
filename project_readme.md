# 🚚 LogisticsPro – Logistics Management System

**Task ID:** `WD-LOG-001`  
**Student Code:** `DAS-LOG-001`  
**Domain:** Logistics & Supply Chain Management  
**Internship:** Free Web Development Internship Online ([Data Alcott Systems](https://www.freeinternships.in/blog/))  

---

## 📌 Project Overview

**LogisticsPro** is a responsive, frontend-only logistics and supply chain management web application built using **HTML5**, **CSS3**, and **Vanilla JavaScript**. It enables logistics teams to manage shipments, monitor fleets and drivers, track warehouse stock levels, optimize delivery routes, handle customer orders, and export operational reports—all persisted locally in the browser using `localStorage` without requiring a backend database.

---

## ✨ Key Features Implemented

### Core Modules
1. **Dashboard Overview:** Real-time summary cards for total shipments, active/in-transit deliveries, completed deliveries, estimated revenue, recent shipment activity, and fleet utilization metrics.
2. **Shipment Management (CRUD):** Create new shipments, search by tracking ID/route/driver, filter by status (`Pending`, `In Transit`, `Out for Delivery`, `Delivered`, `Cancelled`), update statuses inline, and delete records.
3. **Fleet Management:** Register and manage fleet vehicles (plate number, vehicle type, capacity, maintenance status) and drivers (name, license number, contact info).
4. **Warehouse Management:** Track inventory hubs, item categories, maximum capacity, and visual stock-level progress bars.
5. **Route Planning & Optimization:** Calculate optimal routes between major Indian logistics hubs with estimated distance, transit duration, and fuel cost across Expressway and Eco-Route modes.
6. **Order Management:** Create and track customer orders linked directly to active shipment tracking numbers.
7. **Real-Time Tracking System:** Interactive tracking search displaying step-by-step shipment progress (`Pending` → `In Transit` → `Out for Delivery` → `Delivered`).
8. **Reports & Analytics:** Comprehensive shipment reporting table with one-click **CSV Export** and **Print / Save as PDF** functionality.
9. **User Authentication (Simulated):** Clean Login/Register modal with session persistence.

### Bonus Features
- **Dark Mode Toggle:** Seamless switch between light (`#F4F9FD`) and dark themes.
- **Simulated Customer Notifications:** Toast alerts triggered automatically upon shipment creation and status updates.
- **Mobile-First Responsive Design:** Collapsible hamburger navigation drawer and responsive data tables for mobile, tablet, and desktop screens.

---

## 🛠️ Technologies Used

- **HTML5** – Semantic layout and multi-section SPA architecture
- **CSS3** – Custom CSS variables, Flexbox/Grid layouts, responsive media queries, and dark mode styling (`#0EA5E9`, `#FFFFFF`, `#F4F9FD`)
- **JavaScript (ES6+)** – State management, CRUD operations, dynamic DOM rendering, CSV generation, and `localStorage` persistence
- **Font Awesome 6** – UI icons

---

## 📂 Project Structure

```text
logistics-pro-system/
├── index.html      # Main application structure & all 8 modules
├── style.css       # Styling, responsive rules, status badges & dark theme
├── script.js       # Sample seed data, CRUD logic, tracking & CSV export
└── README.md       # Project documentation
```

---

## 🚀 How to Run Locally

1. Clone or download this repository:
   ```bash
   git clone https://github.com/your-username/logistics-pro-system.git
   ```
2. Navigate into the project folder:
   ```bash
   cd logistics-pro-system
   ```
3. Open `index.html` directly in any modern web browser (Chrome, Edge, Firefox, Safari).

---

## 🔗 Internship & Submission Links

- **Internship Blog & Task Portal:** [https://www.freeinternships.in/blog/](https://www.freeinternships.in/blog/)
- **Live Website Demo:** *(Add your GitHub Pages / Netlify / Vercel URL here)*
- **YouTube Walkthrough Video:** *(Add your YouTube video link here)*

---

## 📄 License

This project was created for educational purposes as part of the **Data Alcott Systems – Free Web Development Internship Online**.