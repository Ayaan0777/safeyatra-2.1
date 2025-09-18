# packages/backend-server/models.py
from pydantic import BaseModel
from typing import List, Optional

# --- Location Model ---
class Location(BaseModel):
    lat: float
    lng: float

# --- Tourist Model ---
class Tourist(BaseModel):
    id: str
    name: str
    location: Location
    tss: int
    status: str

# --- Alert Model ---
class Alert(BaseModel):
    id: str
    type: str
    touristName: str
    location: Location
    timestamp: str  # We'll keep it simple as a string for now
    details: str
    priority: str
    status: str