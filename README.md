
# 🛍️ RetailIQ – Smart Retail Intelligence Platform

  Smarter Retail Management Through Technology & Intelligence.

  A modern retail management platform designed to simplify inventory operations, analyze sales performance, and support smarter business decisions.
---

## 📌 About RetailIQ

**RetailIQ** is a Smart Retail Intelligence Platform developed to help small and medium-sized shop owners manage their retail operations more efficiently.

Traditional retail management often involves manual inventory tracking, limited sales analysis, and difficulty predicting future product demand. RetailIQ aims to address these challenges by bringing essential retail management tools and intelligent features together in one platform.

The system combines a modern web interface with backend services, database management, and machine learning capabilities to support data-driven retail operations.

## 🎯 Problem Statement

Small and medium-sized retailers often face challenges such as:

- Difficulty maintaining accurate inventory records.
- Limited visibility into sales performance.
- Unexpected stock shortages and overstocking.
- Difficulty identifying unusual business activities.
- Time-consuming manual billing and record management.

**Our Solution:** RetailIQ aims to provide a centralized platform that simplifies these operations and helps retailers make informed decisions using business data.

## ✨ Key Features

### 📊 Dashboard
- Centralized business overview.
- Summary cards for important business metrics.
- Quick access to retail management modules.

### 📦 Inventory Management
- Product and stock management interface.
- Inventory monitoring.
- Organized product information.

### 📈 Sales & Analytics
- Sales management interface.
- Business performance visualization.
- Data-driven insights for decision-making.

### 🔮 Sales Prediction & Demand Forecasting
- Machine learning-based sales prediction.
- Future demand estimation.
- Support for inventory planning.

### 🔄 Smart Restocking
- Inventory and demand-based restocking recommendations.
- Helps reduce stock shortages and unnecessary overstocking.

### 🚨 Anomaly Detection
- Identification of unusual patterns in retail activities.
- Support for monitoring suspicious or unexpected changes.

### 🤖 AI Assistant
- Conversational assistance for retail-related queries.
- Designed to make platform interaction easier.

### ⚡ Additional Modules
- Employee management.
- Voice billing interface.
- Invoice scanner interface.
- Login and signup.
- Application settings.

*Feature availability depends on the implementation and integration status of individual team modules.*

## 🛠️ Technology Stack

### Frontend
| Technology | Purpose |
|---|---|
| React.js | Building component-based user interfaces |
| JavaScript | Application logic and interactivity |
| Vite | Development server and build tooling |
| CSS | Styling, layouts, animations, and responsiveness |

### Backend & Data Layer
| Technology | Purpose |
|---|---|
| Node.js | Server-side JavaScript runtime |
| Express.js | Backend API development |
| MongoDB | Database management |
| Python | Machine learning development |

### Development & Collaboration Tools
- Git – Version control.
- GitHub – Repository hosting and collaboration.
- Visual Studio Code – Development environment.

## 🏗️ System Architecture

RetailIQ follows a modular architecture where the frontend communicates with backend APIs. The backend manages business logic and database operations, while machine learning services provide predictive and analytical capabilities.

```text
                 USER
                   |
                   v
             FRONTEND
             (React.js)
                   |
                   v
             BACKEND APIs
          (Node.js / Express)
                   |
          +--------+--------+
          |                 |
          v                 v
       DATABASE        ML SERVICES
      (MongoDB)         (Python)
          |                 |
          +--------+--------+
                   |
                   v
          BUSINESS INSIGHTS
                   |
                   v
           USER INTERFACE
```

*This diagram represents the intended high-level system architecture.*

## 📁 Project Structure

The frontend repository follows a modular structure to keep pages, reusable components, and assets organized.

```text
retailiq-frontend/
│
├── public/
│   ├── favicon.svg
│   ├── icons.svg
│   └── retailiq-aurora.png
│
├── src/
│   ├── assets/
│   │   ├── components/
│   │   │   ├── Navbar/
│   │   │   ├── Sidebar/
│   │   │   └── StatCard/
│   │   ├── hero.png
│   │   └── ...
│   │
│   ├── pages/
│   │   ├── AIAssistant/
│   │   ├── Analytics/
│   │   ├── Anomalies/
│   │   ├── Dashboard/
│   │   ├── Employee/
│   │   ├── Forecast/
│   │   ├── Inventory/
│   │   ├── InvoiceScanner/
│   │   ├── Login/
│   │   ├── Sales/
│   │   ├── Settings/
│   │   ├── SignUp/
│   │   ├── SmartRestock/
│   │   └── VoiceBilling/
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## 🚀 Getting Started

Follow these instructions to run the frontend locally.

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/)
- npm (included with Node.js)
- Git

### 1. Clone the repository

```bash
git clone https://github.com/2k24cs1c2411679-ops/retailiq-frontend.git
```

### 2. Navigate to the project directory

```bash
cd retailiq-frontend
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal. The default Vite address is usually:

```text
http://localhost:5173/
```

### 5. Create a production build

```bash
npm run build
```

### 6. Run ESLint

```bash
npm run lint
```

## 👩‍💻 Team Contributions

RetailIQ is developed collaboratively, with responsibilities divided into different modules.

| Team Area | Responsibility |
|---|---|
| Frontend Development | User interface, reusable components, and user experience |
| Backend Development | Server-side logic and API development |
| Database Management | Data storage and management |
| ML Forecasting | Sales prediction, demand forecasting, and restocking logic |
| ML Anomaly Detection | Identification of unusual retail patterns |
| GenAI Development | AI assistant and intelligent interaction features |

### Frontend Contribution

The frontend development focuses on creating a consistent and user-friendly interface.

Key contributions include:

- React application setup using Vite.
- Development of reusable UI components.
- Dashboard and feature-page interfaces.
- Navbar and Sidebar implementation.
- Login and Signup interfaces.
- Styling, animations, and visual consistency.
- Organized frontend project structure.
- Git and GitHub-based collaboration.

## 🔄 Version Control & Collaboration

Git and GitHub are used to manage project development and team collaboration.

Our workflow:

```text
Feature Branch
      |
      v
    Commit
      |
      v
     Push
      |
      v
 Pull Request
      |
      v
    Review
      |
      v
     Main
```

This approach allows team members to work independently on their assigned modules and integrate changes through pull requests.

## 🔮 Future Enhancements

- Complete frontend and backend integration.
- Real-time inventory and sales updates.
- Improved forecasting accuracy.
- Advanced retail analytics and reporting.
- Enhanced AI-powered assistance.
- Improved mobile responsiveness.
- Further improvements to authentication and security.

## 🎯 Project Vision

Our vision is to make retail management smarter, simpler, and more accessible by combining modern web technologies, automation, and data-driven intelligence.

---

## 🔗 Project Repositories

**Frontend Repository:**  
[RetailIQ Frontend](https://github.com/2k24cs1c2411679-ops/retailiq-frontend)

**Upstream Team Repository:**  
[RetailIQ – Team Project](https://github.com/Ananya696/RetailIQ)

---

  <strong>Built with ❤️ by Team RetailIQ</strong>
