# packages/backend-server/main.py
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from typing import List

from models import Tourist, Alert
from database import get_tourists_from_db, get_alerts_from_db

app = FastAPI(
    title="Safeyatra 2.1 API",
    description="API for the Safeyatra Tourist Safety Co-Pilot Dashboard.",
    version="1.0.0",
)

origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"status": "ok", "message": "Welcome to the Safeyatra 2.1 Backend!"}

@app.get("/api/tourists", response_model=List[Tourist])
def get_all_tourists():
    """
    Retrieve a list of all active tourists.
    """
    # THE FIX IS HERE: Changed get_alerts_from_db to get_tourists_from_db
    return get_tourists_from_db()

@app.get("/api/alerts", response_model=List[Alert])
def get_all_alerts():
    """
    Retrieve a list of the latest safety alerts.
    """
    return get_alerts_from_db()