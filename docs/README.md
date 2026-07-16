<div align="center">

# 🏥 AI-First Healthcare CRM

An AI-powered Healthcare CRM built using **FastAPI**, **PostgreSQL**, **Groq LLM**, and **LangGraph** to help Medical Representatives efficiently manage Healthcare Professionals (HCPs), doctor interactions, AI-generated summaries, follow-ups, and analytics.

![FastAPI](https://img.shields.io/badge/FastAPI-Backend-009688?logo=fastapi&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Database-4169E1?logo=postgresql&logoColor=white)
![LangGraph](https://img.shields.io/badge/LangGraph-Agent%20Orchestration-1C3C3C)
![Groq](https://img.shields.io/badge/Groq-LLM-F55036)
![Next.js](https://img.shields.io/badge/Next.js-Frontend-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?logo=typescript&logoColor=white)

</div>

---

## 🚀 Features

### 👨‍⚕️ HCP Management
- Add Healthcare Professionals (Doctors)
- View HCP directory
- Store specialization, hospital, city, and contact details

### 📝 Doctor Interaction Management
- Log doctor visits with feedback and duration tracking
- Sentiment tracking and outcome recording
- Follow-up action creation

### 🤖 AI Integration
- AI-generated interaction summaries using **Groq LLM**
- **LangGraph** workflow for multi-step AI processing
- Automatic summarization of doctor interactions

### 📊 Dashboard
- Total HCPs and today's visits
- Pending follow-ups
- AI insights and recent interactions

### 📅 Follow-up Management
- Automatic follow-up creation
- Track and update follow-up status

### 📄 API Documentation
- Swagger UI and OpenAPI documentation
- REST APIs

---

## 🛠 Tech Stack

| Category | Technology |
|---|---|
| Backend Framework | FastAPI |
| Language | Python |
| ORM | SQLAlchemy |
| Database | PostgreSQL |
| Validation | Pydantic |
| Agent Orchestration | LangGraph, LangChain |
| LLM Provider | Groq |
| Frontend Framework | Next.js |
| Frontend Library | React |
| Frontend Language | TypeScript |
| Styling | Tailwind CSS |

---

## 📂 Project Structure

```text
healthcare-crm/
├── backend/
│   └── app/
│       ├── api/
│       ├── ai/
│       ├── database/
│       ├── models/
│       ├── schemas/
│       ├── services/
│       ├── config.py
│       └── main.py
├── frontend/
│   ├── app/
│   ├── components/
│   ├── lib/
│   └── public/
└── README.md
```

---

## ⚙️ Installation

**1. Clone the repository**
```bash
git clone https://github.com/kishan-koli/healthcare-crm.git
cd healthcare-crm
```

**2. Backend setup**
```bash
cd backend
python -m venv venv

# Windows
venv\Scripts\activate

# macOS / Linux
source venv/bin/activate

pip install -r requirements.txt
```

Create a `.env` file inside `backend/`:
```env
DATABASE_URL=postgresql://postgres:password@localhost:5432/ai_crm
GROQ_API_KEY=YOUR_GROQ_API_KEY
```

Run the backend:
```bash
uvicorn app.main:app --reload
```
- API: `http://127.0.0.1:8000`
- Swagger Docs: `http://127.0.0.1:8000/docs`

**3. Frontend setup**
```bash
cd frontend
npm install
npm run dev
```
- App: `http://localhost:3000`

---

## 🤖 AI Workflow

```text
Doctor Interaction → FastAPI API → LangGraph Workflow → Groq LLM
   → AI Summary Generated → Stored in PostgreSQL → Displayed on Dashboard
```

---

## 📸 Screenshots

![Dashboard](public/screenshots/dashboard.png)
*Dashboard — Total HCPs, today's visits, pending follow-ups, and AI insights*

![Swagger API Docs](public/screenshots/swagger-docs.png)
*Interactive Swagger/OpenAPI documentation for HCP and Interaction endpoints*

![AI-Generated Summary](public/screenshots/ai-summary.png)
*AI-generated interaction summary produced via the LangGraph + Groq workflow*

---

## 📌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/hcps/` | List all HCPs |
| `POST` | `/hcps/` | Create a new HCP |
| `POST` | `/interactions/` | Log a doctor interaction |
| `GET` | `/dashboard/stats` | Fetch dashboard analytics |
| `GET` | `/followups/` | List follow-ups |
| `PATCH` | `/followups/{id}` | Update follow-up status |

---

## 🌟 Highlights

- FastAPI backend with PostgreSQL and SQLAlchemy ORM
- LangGraph + Groq LLM integration for AI-generated doctor summaries
- Dashboard analytics with follow-up tracking
- Interactive Swagger API documentation
- Responsive React/Next.js frontend

---

## 🔮 Future Improvements

- [ ] Authentication (JWT) and role-based access
- [ ] AI chat assistant
- [ ] Email and WhatsApp follow-up notifications
- [ ] PDF report generation
- [ ] Doctor recommendation engine

---

## 👨‍💻 Developer

**Kishan Koli**
B.Tech — Computer Science Engineering, AI & Full Stack Developer

🔗 [GitHub](https://github.com/kishan-koli)

---

## 📄 License

This project was developed for educational, learning, and portfolio purposes.

---

<div align="center">

⭐ If you like this project, don't forget to star this repository!

</div>