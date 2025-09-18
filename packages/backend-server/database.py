# packages/backend-server/database.py
import json
from pathlib import Path

DATA_PATH = Path(__file__).resolve().parent.parent.parent / "packages/web-dashboard/src/data"

def load_data_from_json(filename: str):
    """A simple function to load data from a JSON file."""
    with open(DATA_PATH / filename, "r", encoding="utf-8") as f:
        return json.load(f)

# Load the data once when the server starts
_tourists_db = load_data_from_json("mockTouristData.json")
_alerts_db = load_data_from_json("mockAlertData.json")

def get_tourists_from_db():
    return _tourists_db

def get_alerts_from_db():
    return _alerts_db