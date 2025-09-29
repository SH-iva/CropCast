import os
import httpx
from fastapi import FastAPI, HTTPException, Query
from pydantic import BaseModel
import asyncpg

# --- Configuration ---
DATABASE_URL = os.getenv("DATABASE_URL")
OPENWEATHER_API_KEY = os.getenv("OPENWEATHER_API_KEY", "your_default_key")
WEATHER_API_URL = "https://api.openweathermap.org/data/2.5/weather"

app = FastAPI(title="Weather and Soil Data Service")

# --- Database Connection ---
async def get_db_connection():
    return await asyncpg.connect(DATABASE_URL)

# --- Pydantic Models ---
class WeatherData(BaseModel):
    temperature: float
    humidity: int
    wind_speed: float
    description: str
    city: str

class SoilData(BaseModel):
    soil_type: str | None
    organic_matter: float = 2.5 # Placeholder
    ph_level: float = 6.8 # Placeholder

# --- API Endpoints ---
@app.on_event("startup")
async def startup():
    # You can add logic here to check DB connection on startup
    pass

@app.get("/weather", response_model=WeatherData)
async def get_weather_data(lat: float = Query(..., example=17.3850), lon: float = Query(..., example=78.4867)):
    """
    Fetches real-time weather data from OpenWeatherMap API.
    """
    if not OPENWEATHER_API_KEY or OPENWEATHER_API_KEY == "your_default_key":
        raise HTTPException(status_code=500, detail="Weather API key is not configured.")

    params = {
        "lat": lat,
        "lon": lon,
        "appid": OPENWEATHER_API_KEY,
        "units": "metric"
    }
    async with httpx.AsyncClient() as client:
        try:
            response = await client.get(WEATHER_API_URL, params=params)
            response.raise_for_status()
            data = response.json()

            return WeatherData(
                temperature=data["main"]["temp"],
                humidity=data["main"]["humidity"],
                wind_speed=data["wind"]["speed"],
                description=data["weather"][0]["description"],
                city=data["name"]
            )
        except httpx.HTTPStatusError as e:
            raise HTTPException(status_code=e.response.status_code, detail=f"Error fetching weather data: {e.response.text}")
        except Exception as e:
            raise HTTPException(status_code=500, detail=f"An unexpected error occurred: {str(e)}")

@app.get("/soil/{farm_id}", response_model=SoilData)
async def get_soil_data(farm_id: int):
    """
    Fetches soil data for a given farm from the database.
    In a real-world scenario, this would integrate with a soil data API or sensor data.
    """
    conn = await get_db_connection()
    try:
        row = await conn.fetchrow('SELECT soil_type FROM farms WHERE id = $1', farm_id)
        if not row:
            raise HTTPException(status_code=404, detail="Farm not found")
        return SoilData(soil_type=row['soil_type'])
    finally:
        await conn.close()
