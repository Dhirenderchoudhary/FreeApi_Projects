# FreeAPI Premium Dashboard

A modern, highly-polished React application demonstrating interactions with [FreeAPI](https://freeapi.app/). This project serves as a comprehensive dashboard connecting 8 distinct endpoints into a unified, premium user interface.

## 🚀 Features

- **Robust Data Fetching**: Utilizes custom React hooks (`usePaginatedFetch` & `useRandomFetch`) for flawless data synchronization, handling pagination, loading spinners, and error boundaries automatically.
- **Midnight Glassmorphism UI**: A highly refined UI design system featuring deep slate gradients, backdrop filters, and smooth micro-animations.
- **Persistent Authentication**: Fully functioning mock authentication layer using React Context and `localStorage` to securely persist sessions.
- **Multi-Module Architecture**: Features independent interfaces for interacting with YouTube, E-Commerce Products, User Directories, Quotes, and more.

## 🛠 Tech Stack

- **Framework**: React 19 + Vite
- **Routing**: React Router DOM (v6)
- **Styling**: Vanilla CSS (CSS Variables + Flexbox/Grid)
- **Icons**: Lucide React

## 📦 Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) (v18+) installed.

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`.

## 📂 Project Structure

```text
src/
├── components/       # Reusable UI components
├── context/          # React Context providers (Auth)
├── hooks/            # Custom API fetching hooks
├── pages/            # Distinct dashboard modules
├── App.jsx           # Application routing and layout wrapper
└── index.css         # Global design system & theme definitions
```

## 📝 License
This project is open source and available under the [MIT License](LICENSE).
