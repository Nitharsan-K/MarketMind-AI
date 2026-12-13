
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.routes.website import router as website_router

app = FastAPI(
    title="MarketMind AI",
    description="Autonomous AI Digital Marketing Strategist",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(website_router)

@app.get("/")
def home():
    return {
        "message": "Welcome to MarketMind AI",
        "status": "Running"
    }

@app.get("/api/v1/health")
def health_check():
    return {
        "status": "healthy",
        "application": "MarketMind AI",
        "version": "1.0.0"
    }
