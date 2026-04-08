from fastapi import FastAPI
from fastapi import Request
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional




app = FastAPI(title="Celia API - The AI guide for travel Gluten-free")

# configuracion de CORS para que el front pueda acceder a la API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Permitir todas las fuentes (puedes restringir esto en producción)
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
# Definición de modelos de datos
class TravelPlan(BaseModel):
    startDate: str
    endDate: str
    adults: int
    children: int
    budget: str
    interests: Optional[List[str]] = None


class GenerateResponse(BaseModel):
    status: str
    message: str
    travel_plan: TravelPlan
    
@app.get("/")
def read_root():
    return {"message": "Welcome to the Celia API - The AI guide for travel Gluten-free"}

@app.post("/generate-travel-plan", response_model=GenerateResponse)
async def generate_travel_plan(travel_plan: TravelPlan, request: Request):
    raw = await request.json()
    print("respuesta de tipo:", type(raw))
    print(f"Raw body: {raw}")
    print("Parsed model:", travel_plan.model_dump())

    return {
        "status": "success",
        "message": "Travel plan generated successfully",
        "travel_plan": travel_plan.model_dump()
    }