import json
from pathlib import Path

from fastapi import APIRouter

router = APIRouter(prefix="/api/cafeteria", tags=["cafeteria"])

DATA_PATH = Path(__file__).parent.parent / "data" / "cafeteria_menu.json"


def load_menu() -> dict:
    with open(DATA_PATH) as f:
        return json.load(f)


@router.get("/menu")
def get_weekly_menu():
    data = load_menu()
    return data["week_menu"]


@router.get("/menu/{day}")
def get_daily_menu(day: str):
    data = load_menu()
    day_title = day.strip().title()
    menu = data["week_menu"].get(day_title)
    if not menu:
        return {"error": f"No menu found for '{day_title}'. Available days: Monday-Friday."}
    return {day_title: menu}
