import random
import string
from datetime import datetime, timedelta, timezone

from jose import jwt
from pydantic import BaseModel

SECRET_KEY = "tata4-campus-assistant-secret-key-2024"
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60

otp_store: dict[str, str] = {}

VALID_EMPLOYEES = {
    "EMP001": "Alice Johnson",
    "EMP002": "Bob Smith",
    "EMP003": "Carlos Rivera",
    "EMP004": "Diana Chen",
    "EMP005": "Ethan Williams",
}


class LoginRequest(BaseModel):
    employee_id: str


class OTPVerifyRequest(BaseModel):
    employee_id: str
    otp: str


class TokenResponse(BaseModel):
    access_token: str
    token_type: str
    employee_name: str


def generate_otp() -> str:
    return "".join(random.choices(string.digits, k=6))


def create_access_token(data: dict) -> str:
    to_encode = data.copy()
    expire = datetime.now(timezone.utc) + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)


def verify_token(token: str) -> dict | None:
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        return payload
    except Exception:
        return None
