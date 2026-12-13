# MarketMind AI – Autonomous Digital Marketing Strategist

## 1. Project Overview

MarketMind AI is an AI-powered digital marketing strategy platform that helps businesses analyze their websites, understand competitors, identify marketing opportunities, and generate actionable digital marketing strategies.

The application uses a React frontend, FastAPI backend, and a locally hosted Qwen 2.5:3B language model through Ollama.

## 2. Key Features

1. **Website Analyzer** – Extracts website information, business descriptions, products, services, and relevant content.
2. **Competitor Analysis** – Compares competitor websites and identifies positioning, keyword, and content differences.
3. **Competitor Discovery** – Generates potential competitor suggestions based on business information.
4. **Content Calendar** – Generates a 30-day social media content calendar.
5. **SEO Research** – Identifies keywords, SEO opportunities, content topics, and recommendations.
6. **Campaign Strategy** – Recommends marketing objectives, audience segments, and budget allocations.
7. **Strategy Evaluation** – Evaluates marketing strategies and provides scores and improvement recommendations.
8. **Platform Strategies** – Generates marketing strategies for Instagram, Facebook, LinkedIn, and Google.
9. **Strategy Reports** – Generates downloadable PDF marketing strategy reports.

## 3. Technology Stack

### Frontend
- React.js
- Vite
- JavaScript
- Axios
- Lucide React

### Backend
- Python
- FastAPI
- Uvicorn
- Pydantic
- HTTPX
- BeautifulSoup

### AI Integration
- Ollama
- Qwen 2.5:3B

### Reporting
- ReportLab (PDF generation)

## 4. System Architecture

The application follows a frontend-backend architecture.

- React provides the user interface.
- FastAPI handles API requests and application logic.
- Backend services perform website analysis, SEO research, competitor analysis, and strategy generation.
- Ollama runs the local AI model.
- ReportLab generates downloadable PDF reports.

## 5. Project Structure

```text
MarketMind-AI/
│
├── backend/
│   ├── app/
│   │   ├── api/
│   │   │   └── routes/
│   │   ├── core/
│   │   ├── database/
│   │   ├── models/
│   │   ├── schemas/
│   │   ├── services/
│   │   └── main.py
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── App.jsx
│   ├── package.json
│   └── index.html
│
└── README.md
```

## 6. Prerequisites

Install the following software:

- Python
- Node.js and npm
- Git
- Visual Studio Code
- Ollama

Download Ollama from: https://ollama.com/

## 7. AI Model Setup

Open PowerShell and download the Qwen model:

```powershell
ollama pull qwen2.5:3b
```

Verify the installation:

```powershell
ollama list
```

The application uses the local Ollama API:

```text
http://localhost:11434/api/chat
```

## 8. Backend Setup

Open a terminal and navigate to the backend folder:

```powershell
cd C:\Users\Lenovo\MarketMind-AI\backend
```

Create a virtual environment if one does not already exist:

```powershell
python -m venv venv
```

Activate it:

```powershell
.\venv\Scripts\Activate.ps1
```

Install dependencies:

```powershell
pip install -r requirements.txt
```

Start the backend server:

```powershell
python -m uvicorn app.main:app --reload
```

Backend URL:

```text
http://127.0.0.1:8000
```

## 9. Frontend Setup

Open another terminal:

```powershell
cd C:\Users\Lenovo\MarketMind-AI\frontend
```

Install dependencies:

```powershell
npm install
```

Start the frontend:

```powershell
npm run dev
```

Frontend URL:

```text
http://localhost:5173/
```

Keep both frontend and backend servers running while using the application.

## 10. API Documentation

FastAPI automatically provides interactive API documentation.

Swagger UI:

http://127.0.0.1:8000/docs

OpenAPI JSON:

http://127.0.0.1:8000/openapi.json

## 11. API Endpoints

Base URL:

```text
http://127.0.0.1:8000/api/v1
```

| Method | Endpoint | Description |
|---|---|---|
| POST | `/website/analyze` | Analyze a website |
| POST | `/website/analyze-strategy` | Generate AI marketing analysis |
| POST | `/website/competitors/compare` | Compare competitor websites |
| POST | `/website/competitors/discover` | Discover potential competitors |
| POST | `/website/content-calendar/generate` | Generate a content calendar |
| POST | `/website/seo/research` | Perform SEO research |
| POST | `/website/reports/generate` | Generate a PDF report |
| POST | `/website/campaign/generate` | Generate campaign strategy |
| POST | `/website/strategy/evaluate` | Evaluate a marketing strategy |
| POST | `/website/platform-strategies/generate` | Generate platform-specific strategies |

## 12. Testing

The application can be tested using:

- FastAPI Swagger UI
- React frontend
- Website analysis using test URLs
- Competitor comparison
- Content calendar generation
- SEO research
- Campaign budget allocation
- Strategy evaluation
- PDF report generation

Example test website:

```text
https://example.com/
```

Note: Example.com is a documentation test domain, not a real business website.

## 13. AI Integration

MarketMind AI uses the Qwen 2.5:3B language model through Ollama.

The local model supports:
- Marketing analysis
- Brand positioning analysis
- Competitor insights
- Content generation
- SEO recommendations
- Platform-specific strategies
- Strategy evaluation

The application uses rule-based fallback logic for selected modules when AI generation is unavailable.

## 14. Security and Limitations

- Local AI processing is used through Ollama.
- Environment files and secret keys must not be committed to GitHub.
- Website analysis is subject to website accessibility and size restrictions.
- Competitor discovery suggestions should be independently verified.
- Competitor audience overlap is an estimate based on website content, not measured audience analytics.
- PostgreSQL integration is deferred in the current MVP.

## 15. Future Enhancements

- PostgreSQL database integration
- Live competitor data verification
- Real-time SEO metrics
- Advanced analytics dashboards
- User authentication and role management
- Cloud deployment
- Automated campaign performance tracking

## 16. Repository

GitHub:

https://github.com/Nitharsan-K/MarketMind-AI

## 17. Conclusion

MarketMind AI demonstrates how artificial intelligence can support digital marketing decision-making through website analysis, competitor intelligence, SEO research, content planning, campaign strategy, and automated reporting.

The project combines a modern web application architecture with locally hosted AI to provide an integrated digital marketing strategy platform.
