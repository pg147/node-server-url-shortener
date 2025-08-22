# 🌐 URL Shortener Service

A **production-ready URL Shortener Service** built with **Node.js + Express**, featuring authentication, secure URL shortening, PostgreSQL persistence, and Dockerized deployment.

---

## 🚀 Features

- 🔐 **User Authentication** with JWT
- ✂️ **Shorten URLs** with unique short codes
- 📡 **RESTful API** endpoints for users & URLs
- 🛡 **Request Validation** using Zod
- 🗄 **PostgreSQL Database** with Drizzle ORM
- 🐳 **Docker Support** for production setup
- ⚡ Easy **Environment Config** with dotenv

---

## 📂 Project Structure
``````bash
node-server-url-shortener-prod/
├── app.js                   # Main entry point
├── docker-compose.yml       # Docker services
├── drizzle.config.js        # Drizzle ORM config
├── controllers/             # Request controllers
│   ├── url.controller.js
│   └── user.controller.js
├── lib/
│   └── db.js                # Database connection
├── middlewares/             # Auth & custom middlewares
│   └── auth.middleware.js
├── models/                  # Database models
│   ├── url.model.js
│   └── users.model.js
├── routes/                  # Route definitions
│   ├── index.js
│   ├── url.route.js
│   └── user.route.js
├── services/                # Business logic
│   ├── url.services.js
│   └── user.services.js
├── utils/                   # Helper functions
│   └── helper.js
└── validations/             # Request validation
└── request.validations.js
``````

---

## 🛠 Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** PostgreSQL
- **ORM:** Drizzle ORM
- **Auth:** JWT (JSON Web Tokens)
- **Validation:** Zod
- **Containerization:** Docker + Docker Compose
- **Environment Management:** dotenv

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository
``````bash
git clone https://github.com/your-username/url-shortener.git
cd url-shortener
``````

### 2️⃣ Install dependencies
``````bash
npm install
``````

### 3️⃣ Configure environment variables

Create a `.env` file in the root directory:
``````bash

PORT=8000
DATABASE_URL=postgresql://user:password@localhost:5432/urlshortener 
JWT_SECRET=your_secret_key

``````

### 4️⃣ Run database migrations
``````bash
npm run db:push
``````

### 5️⃣ Start the server
Development
``````bash
npm run dev
``````

Production
``````bash
npm run start
``````

---

## 🐳 Docker Setup

Make sure **Docker** & **Docker Compose** are installed. Then run:

Start services
``````bash
npm run start:docker
``````

Stop services
``````bash
npm run stop:docker
``````

---

## 📡 API Endpoints

### 👤 User Routes
| Method | Endpoint          | Description         |
|--------|------------------|---------------------|
| POST   | `/users/register` | Register a new user |
| POST   | `/users/login`    | Login and get JWT   |

### 🔗 URL Routes
| Method | Endpoint       | Description                |
|--------|---------------|----------------------------|
| POST   | `/urls`       | Create a short URL         |
| GET    | `/urls/:id`   | Get original URL by ID     |
| DELETE | `/urls/:id`   | Delete a short URL         |

---

## 🧪 Scripts

| Command              | Description                      |
|----------------------|----------------------------------|
| `npm run dev`        | Start server in development mode |
| `npm run start`      | Start server in production       |
| `npm run db:push`    | Apply database migrations        |
| `npm run db:studio`  | Open Drizzle Studio GUI          |
| `npm run start:docker` | Start app with Docker Compose  |
| `npm run stop:docker`  | Stop Docker services           |

---

## 🤝 Contributing

Contributions are always welcome! 💡  
Please **fork** the repo and submit a **pull request (PR)** with your improvements.

---

## ⭐ Show Your Support

If you found this project helpful, give it a ⭐ on GitHub! 