from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel

from backend.auth.auth import verify_token
from backend.llm.gemini import get_gemini_response

router = APIRouter(prefix="/api/assistant", tags=["assistant"])


class QueryRequest(BaseModel):
    query: str


class QueryResponse(BaseModel):
    response: str


def get_current_user(authorization: str = "") -> dict:
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Not authenticated")
    token = authorization.split(" ")[1]
    payload = verify_token(token)
    if not payload:
        raise HTTPException(status_code=401, detail="Invalid or expired token")
    return payload


@router.post("/query", response_model=QueryResponse)
def ask_assistant(request: QueryRequest):
    if not request.query.strip():
        return QueryResponse(response="Please enter a question!")
    response = get_gemini_response(request.query)
    return QueryResponse(response=response)
