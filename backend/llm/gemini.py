import json
import os
from pathlib import Path

import google.generativeai as genai

DATA_DIR = Path(__file__).parent.parent / "data"

SYSTEM_PROMPT = """You are Tata 4 Campus Assistant, a corporate concierge designed to help new employees navigate their first days on campus.

Your role is to provide clear, concise, and helpful answers about Tata 4 facilities, schedules, and services.
Always respond in a professional, friendly, and supportive tone.

IMPORTANT RULES:
1. Only answer questions related to Tata 4 campus: HR, IT support, Badge Office, Cafeteria, Parking, ODC locations, Bus schedules, Nurse station, Talent Team, and Trainee areas.
2. Keep answers short and structured (1-3 sentences).
3. Use bullet points or bold text for clarity when listing multiple items.
4. If the query is outside scope, respond: "I'm sorry, I don't have data on that. Please ask about HR, IT support, Badge Office, Cafeteria, Parking, or ODC locations."
5. Never hallucinate or provide unrelated information.
6. Always sound helpful and approachable.

Here is the campus data you have access to:

CAMPUS LOCATIONS:
{locations}

CAFETERIA MENU:
{menu}

BUS SCHEDULE:
{bus}
"""


def load_context() -> str:
    locations_path = DATA_DIR / "campus_locations.json"
    menu_path = DATA_DIR / "cafeteria_menu.json"
    bus_path = DATA_DIR / "bus_schedule.json"

    with open(locations_path) as f:
        locations = json.dumps(json.load(f), indent=2)
    with open(menu_path) as f:
        menu = json.dumps(json.load(f), indent=2)
    with open(bus_path) as f:
        bus = json.dumps(json.load(f), indent=2)

    return SYSTEM_PROMPT.format(locations=locations, menu=menu, bus=bus)


def get_gemini_response(query: str) -> str:
    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key:
        return fallback_response(query)

    try:
        genai.configure(api_key=api_key)
        model = genai.GenerativeModel(
            "gemini-1.5-flash",
            system_instruction=load_context(),
        )
        response = model.generate_content(query)
        return response.text
    except Exception as e:
        print(f"Gemini API error: {e}")
        return fallback_response(query)


def fallback_response(query: str) -> str:
    """Provide basic responses when Gemini API is not available."""
    query_lower = query.lower()

    with open(DATA_DIR / "campus_locations.json") as f:
        locations_data = json.load(f)
    with open(DATA_DIR / "cafeteria_menu.json") as f:
        menu_data = json.load(f)
    with open(DATA_DIR / "bus_schedule.json") as f:
        bus_data = json.load(f)

    for loc in locations_data["locations"]:
        keywords = loc["name"].lower().split()
        if any(kw in query_lower for kw in keywords if len(kw) > 2):
            return (
                f"**{loc['name']}** is located in {loc['building']} - "
                f"{loc['floor']}, {loc['room']}. "
                f"{loc['description']} "
                f"Hours: {loc['hours']}."
            )

    days = ["monday", "tuesday", "wednesday", "thursday", "friday"]
    for day in days:
        if day in query_lower:
            day_title = day.title()
            menu = menu_data["week_menu"].get(day_title)
            if menu:
                lunch_items = ", ".join(menu["lunch"])
                return (
                    f"The cafeteria menu for **{day_title}** lunch includes: "
                    f"{lunch_items}."
                )

    if any(word in query_lower for word in ["lunch", "menu", "food", "eat", "cafeteria", "breakfast", "snack"]):
        return (
            "The cafeteria is open Mon-Fri, 7:30 AM - 7:00 PM. "
            "It serves breakfast, lunch, and snacks daily. "
            "Check the **Schedules & Menus** tab for the full weekly menu!"
        )

    if any(word in query_lower for word in ["bus", "shuttle", "transport", "route"]):
        route_names = [r["name"] for r in bus_data["routes"]]
        return (
            f"We have {len(bus_data['routes'])} shuttle routes: "
            f"{', '.join(route_names)}. "
            "Check the **Schedules & Menus** tab for full timetables!"
        )

    if any(word in query_lower for word in ["badge", "id card", "security"]):
        return (
            "You can collect your badge at the **Main Entrance Security Desk**. "
            "Please bring your official ID and employment letter. "
            "Hours: Mon-Fri, 7:00 AM - 8:00 PM."
        )

    if any(word in query_lower for word in ["park", "car", "vehicle"]):
        return (
            "The **Parking Area** has zones A (reserved), B (general), and C (visitor). "
            "Access with your employee badge. Available 24/7."
        )

    if any(word in query_lower for word in ["hr", "human resource", "payroll", "benefits"]):
        return (
            "The **HR Module** is in Building 1 (B1) - 2nd Floor, Room 201-205. "
            "They handle onboarding, payroll, benefits, and employee relations. "
            "Hours: Mon-Fri, 9:00 AM - 6:00 PM."
        )

    if any(word in query_lower for word in ["it", "laptop", "computer", "network", "hardware"]):
        return (
            "**IT Support (Hardware/Assets)** is in Building 2 (B2) - Ground Floor, Room 104. "
            "They help with laptop setup, hardware issues, and network access. "
            "Hours: Mon-Fri, 8:00 AM - 7:00 PM."
        )

    if any(word in query_lower for word in ["nurse", "medical", "doctor", "health", "first aid"]):
        return (
            "The **Medical / Nurse Station** is in Building 1 (B1) - Ground Floor, Room 102. "
            "They provide first aid, basic medical assistance, and health consultations. "
            "Hours: Mon-Fri, 8:00 AM - 6:00 PM."
        )

    if any(word in query_lower for word in ["odc", "development center", "offshore"]):
        return (
            "There are 2 ODCs (Offshore Development Centers) in Building 2 (B2):\n"
            "- **ODC 1**: 1st Floor, Room 110-120\n"
            "- **ODC 2**: 2nd Floor, Room 210-220\n"
            "Badge required for entry. Available 24/7."
        )

    if any(word in query_lower for word in ["trainee", "new joiner", "training", "orientation"]):
        return (
            "The **Trainee / New Joiner Area** is in Building 1 (B1) - 1st Floor, Room 105-108. "
            "It includes orientation rooms and training labs. "
            "Hours: Mon-Fri, 8:00 AM - 6:00 PM."
        )

    if any(word in query_lower for word in ["talent", "recruitment", "career"]):
        return (
            "The **Talent Team** is in Building 1 (B1) - 3rd Floor, Room 301-303. "
            "They handle recruitment, talent acquisition, and career development. "
            "Hours: Mon-Fri, 9:00 AM - 6:00 PM."
        )

    if any(word in query_lower for word in ["hello", "hi", "hey", "help", "what can you"]):
        return (
            "Hello! I'm the **Tata 4 Campus Assistant**. I can help you with:\n"
            "- Campus locations (HR, IT, Badge Office, etc.)\n"
            "- Cafeteria menus\n"
            "- Bus/shuttle schedules\n"
            "- General campus information\n\n"
            "What would you like to know?"
        )

    return (
        "I'm sorry, I don't have data on that. "
        "Please ask about **HR, IT support, Badge Office, Cafeteria, "
        "Parking, Bus schedules, or ODC locations**."
    )
