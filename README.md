# Transaction Insight AI

Transaction Insight AI is a powerful, AI-driven financial analysis tool designed to help users understand their spending habits. By leveraging Google's Gemini AI, the application automatically categorizes transactions from uploaded bank statements (CSV/PDF) and provides actionable insights through interactive visualizations.

## 🚀 Features

-   **AI-Powered Categorization**: Automatically classifies transactions into categories (e.g., Food, Transport, Utilities) using Google Gemini AI.
-   **Smart Insights**: Generates personalized financial advice and spending summaries.
-   **Interactive Dashboard**: Visualizes spending trends, monthly breakdowns, and category distribution using dynamic charts.
-   **Secure Authentication**: Robust user authentication system using JWT.
-   **Multi-Format Support**: Accepts transaction statements in both CSV and PDF formats.
-   **Responsive Design**: Modern, responsive frontend built with React and Tailwind CSS.
-   **Containerized Deployment**: Fully dockerized for easy setup and deployment.

## 🛠️ Tech Stack

### Frontend
-   **Framework**: React (Vite)
-   **Language**: TypeScript
-   **Styling**: Tailwind CSS
-   **State Management & API**: Axios, React Hooks
-   **Visualization**: Recharts
-   **Icons**: Lucide React

### Backend
-   **Runtime**: Node.js
-   **Framework**: Express.js
-   **Language**: TypeScript
-   **Database**: PostgreSQL
-   **ORM**: Prisma
-   **AI Integration**: Google Generative AI (Gemini)
-   **Authentication**: JSON Web Tokens (JWT)
-   **File Handling**: Multer (Uploads), PDF-Parse, CSV-Parser

### DevOps & Infrastructure
-   **Containerization**: Docker & Docker Compose
-   **CI/CD**: Jenkins
-   **Version Control**: Git

## 📋 Prerequisites

Before running the project, ensure you have the following installed:
-   [Node.js](https://nodejs.org/) (v18 or higher)
-   [Docker](https://www.docker.com/) & Docker Compose
-   [PostgreSQL](https://www.postgresql.org/) (if running locally without Docker)
-   A [Google Gemini API Key](https://ai.google.dev/)

## ⚙️ Environment Variables

Create a `.env` file in the `backend` directory with the following configuration:

```env
# Server Configuration
NODE_ENV=development
PORT=5000

# Database Configuration
# Use the Docker service name 'postgres' if running via Docker Compose
DATABASE_URL="postgresql://user:password@localhost:5432/transaction_insight?schema=public"

# JWT Configuration
JWT_SECRET=your_secure_jwt_secret
JWT_EXPIRY=7d

# Google Gemini API Key
GEMINI_API_KEY=your_gemini_api_key

# File Upload Configuration
MAX_FILE_SIZE=10485760 # 10MB
UPLOAD_DIR=./uploads

# CORS Configuration
CORS_ORIGIN=http://localhost:3000
```

Create a `.env` file in the `frontend` directory (if required by your setup, typically for API URL):

```env
VITE_API_URL=http://localhost:5000
```

## 🚀 Getting Started

### Option 1: Run with Docker (Recommended)

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/yourusername/transaction-insight-ai.git
    cd transaction-insight-ai
    ```

2.  **Configure Environment Variables:**
    Update `backend/.env` and `frontend/.env` with your credentials. Ensure `DATABASE_URL` points to the postgres container (e.g., `postgresql://...:@postgres:5432/...`).

3.  **Build and Run:**
    ```bash
    docker-compose up --build
    ```

4.  **Access the Application:**
    -   Frontend: `http://localhost:3000`
    -   Backend: `http://localhost:5000`

### Option 2: Run Locally

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/yourusername/transaction-insight-ai.git
    cd transaction-insight-ai
    ```

2.  **Backend Setup:**
    ```bash
    cd backend
    npm install
    
    # Run Database Migrations
    npx prisma migrate dev
    
    # Start the Server
    npm run dev
    ```

3.  **Frontend Setup:**
    ```bash
    cd ../frontend
    npm install
    npm run dev
    ```

## 📂 Project Structure

```
transaction-insight-ai/
├── backend/                # Node.js/Express Backend
│   ├── src/
│   │   ├── controllers/    # Request handlers
│   │   ├── routes/         # API routes
│   │   ├── services/       # Business logic (Gemini, etc.)
│   │   ├── middleware/     # Auth, Validation, etc.
│   │   └── index.ts        # Entry point
│   ├── prisma/             # Database schema
│   └── Dockerfile
├── frontend/               # React Frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Application pages
│   │   ├── services/       # API calls
│   │   └── App.tsx         # Main component
│   └── Dockerfile
├── docker-compose.yml      # Docker orchestration
├── Jenkinsfile             # CI/CD Pipeline
└── README.md               # Project Documentation
```

## 🤝 Contributing

Contributions are welcome! Please follow these steps:
1.  Fork the repository.
2.  Create a new branch (`git checkout -b feature/YourFeature`).
3.  Commit your changes (`git commit -m 'Add some feature'`).
4.  Push to the branch (`git push origin feature/YourFeature`).
5.  Open a Pull Request.

## 📄 License

This project is licensed under the MIT License.
