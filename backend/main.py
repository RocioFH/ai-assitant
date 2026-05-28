from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from backend.auth.auth import (
    VALID_EMPLOYEES,
    LoginRequest,
    OTPVerifyRequest,
    TokenResponse,
    create_access_token,
    generate_otp,
    otp_store,
)
from backend.routes import assistant, bus, cafeteria, campus

app = FastAPI(
    title="Tata 4 Campus Assistant API",
    description="Backend API for the Tata 4 Campus Assistant corporate concierge",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(cafeteria.router)
app.include_router(bus.router)
app.include_router(campus.router)
app.include_router(assistant.router)


@app.get("/")
def root():
    return {"message": "Tata 4 Campus Assistant API", "version": "1.0.0"}


@app.get("/api/health")
def health_check():
    return {"status": "healthy"}


@app.post("/api/auth/login")
def login(request: LoginRequest):
    employee_id = request.employee_id.upper()
    if employee_id not in VALID_EMPLOYEES:
        raise HTTPException(
            status_code=404,
            detail=f"Employee ID '{employee_id}' not found. Valid IDs: EMP001-EMP005.",
        )
    otp = generate_otp()
    otp_store[employee_id] = otp
    print(f"[DEBUG] OTP for {employee_id}: {otp}")
    return {
        "message": f"OTP sent to employee {VALID_EMPLOYEES[employee_id]}",
        "employee_name": VALID_EMPLOYEES[employee_id],
        "hint": f"For demo purposes, your OTP is: {otp}",
    }


@app.post("/api/auth/verify", response_model=TokenResponse)
def verify_otp(request: OTPVerifyRequest):
    employee_id = request.employee_id.upper()
    if employee_id not in VALID_EMPLOYEES:
        raise HTTPException(status_code=404, detail="Employee not found")

    stored_otp = otp_store.get(employee_id)
    if not stored_otp or stored_otp != request.otp:
        raise HTTPException(status_code=401, detail="Invalid OTP")

    del otp_store[employee_id]

    token = create_access_token(
        {"sub": employee_id, "name": VALID_EMPLOYEES[employee_id]}
    )
    return TokenResponse(
        access_token=token,
        token_type="bearer",
        employee_name=VALID_EMPLOYEES[employee_id],
    )
