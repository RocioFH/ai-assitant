import json
from pathlib import Path

from fastapi import APIRouter

router = APIRouter(prefix="/api/campus", tags=["campus"])

DATA_PATH = Path(__file__).parent.parent / "data" / "campus_locations.json"


def load_locations() -> dict:
    with open(DATA_PATH) as f:
        return json.load(f)


@router.get("/locations")
def get_all_locations():
    data = load_locations()
    return data["locations"]


@router.get("/locations/{location_id}")
def get_location(location_id: str):
    data = load_locations()
    for loc in data["locations"]:
        if loc["id"] == location_id:
            return loc
    return {"error": f"Location '{location_id}' not found."}
