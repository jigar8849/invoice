# 🧾 PrismInvoice - Premium Invoice Management System

PrismInvoice is a modern, full-stack (MERN) invoicing platform designed for small businesses and freelancers. It provides a seamless experience for creating, managing, and tracking invoices with a professional and responsive UI.

---

## ✨ Key Features

- **📊 Comprehensive Dashboard**: Get a birds-eye view of your financial health with real-time statistics on total revenue, pending payments, and recent activity.
- **📄 Invoice Lifecycle Management**: Complete control over your invoices—from creation (Draft) to tracking payments and automatic status updates (Paid).
- **📝 Intelligent Invoice Creation**: Easily generate itemized invoices with automatic calculation of taxes, discounts, and totals.
- **💳 Payment Tracking**: Record multiple payments against a single invoice with balance validation and history.
- **📂 Invoice Arching & Restoration**: Keep your workspace clean by archiving old invoices while retaining the ability to restore them when needed.
- **⚙️ Multi-Currency & Settings**: Customizable settings for currency, business details, and platform preferences.
- **💎 Premium UI/UX**: Built with a "Modern-Finance" aesthetic using Framer Motion for smooth transitions and Bootstrap for responsive layouts.

---

## 🚀 Tech Stack

### Frontend
- **Framework**: React.js (Vite)
- **Styling**: Bootstrap 5 + Vanilla CSS (Custom tokens)
- **Animations**: Framer Motion
- **Icons**: Lucide React & Bootstrap Icons
- **Routing**: React Router DOM (v6)
- **API Client**: Axios

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB (Mongoose ODM)
- **Validation**: Express-Validator
- **Environment**: Dotenv

---

## 🛠️ Getting Started

### 1. Prerequisites
- **Node.js** (v16.x or higher)
- **MongoDB** (Local instance or MongoDB Atlas)
- **npm** or **yarn**

### 2. Backend Setup
1.  **Navigate to backend**:
    ```bash
    cd backend
    ```
2.  **Install dependencies**:
    ```bash
    npm install
    ```
3.  **Environment Configuration**:
    Create a `.env` file in the `backend` directory:
    ```env
    PORT=5000
    MONGODB_URI=mongodb://localhost:27017/invoice-db
    ```
4.  **Seed Sample Data**:
    Populate your database with demo invoices and statistics:
    ```bash
    npm run seed
    ```
5.  **Start the Server**:
    ```bash
    npm run dev
    ```
    *The backend will run on `http://localhost:5000`*

### 3. Frontend Setup
1.  **Navigate to frontend**:
    ```bash
    cd frontend
    ```
2.  **Install dependencies**:
    ```bash
    npm install
    ```
3.  **Launch the App**:
    ```bash
    npm run dev
    ```
    *The frontend will be available at `http://localhost:5173`*

---

## 📂 Project Structure

```text
invoice/
├── backend/
│   ├── controllers/    # Request handlers & logic
│   ├── models/         # Mongoose schemas (Invoice, Stats, etc.)
│   ├── routes/         # API endpoint definitions
│   ├── utils/          # Helper functions & seeds
│   └── server.js       # Entry point
└── frontend/
    ├── src/
    │   ├── components/ # Reusable UI components (Modals, Buttons)
    │   ├── pages/      # View components (Dashboard, Details, etc.)
    │   ├── services/   # API abstraction layer
    │   ├── App.jsx     # Routing & Layout
    │   └── index.css   # Global styles & design system
    └── public/         # Static assets
```

---

## 🔗 API Overview

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| **GET** | `/api/invoices` | List all invoices |
| **GET** | `/api/invoices/:id` | Get detailed invoice data |
| **POST** | `/api/invoices` | Create a new invoice |
| **POST** | `/api/invoices/:id/payments` | Record a payment |
| **PUT** | `/api/invoices/:id` | Update invoice details |
| **POST** | `/api/invoices/archive` | Archive an invoice |

---

## 📸 Screenshots

*(Add your screenshots here to showcase the stunning UI!)*

---

## 📄 License
This project is licensed under the ISC License.

