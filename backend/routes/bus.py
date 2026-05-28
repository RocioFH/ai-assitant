import json
from pathlib import Path

from fastapi import APIRouter

router = APIRouter(prefix="/api/bus", tags=["bus"])

DATA_PATH = Path(__file__).parent.parent / "data" / "bus_schedule.json"


def load_schedule() -> dict:
    with open(DATA_PATH) as f:
        return json.load(f)


@router.get("/schedule")
def get_all_schedules():
    data = load_schedule()
    return data["routes"]


@router.get("/schedule/{route_id}")
def get_route_schedule(route_id: str):
    data = load_schedule()
    for route in data["routes"]:
        if route["route_id"].upper() == route_id.upper():
            return route
    return {"error": f"Route '{route_id}' not found. Available routes: R1, R2, R3."}
