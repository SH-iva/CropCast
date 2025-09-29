from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import asyncpg
import os
import httpx # For fetching weather data again

app = FastAPI(title="Climate Alert Service")

DATABASE_URL = os.getenv("DATABASE_URL")
OPENWEATHER_API_KEY = os.getenv("OPENWEATHER_API_KEY", "your_default_key") # Needs API key too
WEATHER_API_URL = "https://api.openweathermap.org/data/2.5/weather"

# --- Pydantic Models ---
class Alert(BaseModel):
    farm_id: int
    alert_type: str
    message: str
    preventive_measure: str

class AlertCheckResponse(BaseModel):
    alerts_generated: int
    details: list[Alert]

# --- Helper Functions ---
async def get_db_connection():
    return await asyncpg.connect(DATABASE_URL)

def get_preventive_measure(alert_type: str) -> str:
    measures = {
        "heatwave": "Ensure adequate irrigation. Apply mulch to retain soil moisture. Provide shade to sensitive crops if possible.",
        "drought": "Implement water conservation techniques like drip irrigation. Choose drought-resistant crop varieties. Monitor soil moisture levels closely.",
        "flood": "Ensure proper drainage in fields. Move equipment to higher ground. Prepare for potential crop damage assessment.",
        "heavy_rainfall": "Check and clear drainage channels. Reinforce structures that could be damaged by strong winds or rain."
    }
    return measures.get(alert_type, "Monitor conditions and consult local agricultural advisories.")

# --- API Endpoints ---
@app.post("/check_alerts", response_model=AlertCheckResponse)
async def check_and_generate_alerts():
    """
    Checks weather conditions for all registered farms and generates alerts if thresholds are met.
    This would typically be run as a scheduled job (e.g., cron).
    """
    alerts_generated = []
    conn = await get_db_connection()
    try:
        farms = await conn.fetch('SELECT id, ST_X(location::geometry) as lon, ST_Y(location::geometry) as lat FROM farms')

        async with httpx.AsyncClient() as client:
            for farm in farms:
                params = {"lat": farm['lat'], "lon": farm['lon'], "appid": OPENWEATHER_API_KEY, "units": "metric"}
                try:
                    response = await client.get(WEATHER_API_URL, params=params)
                    response.raise_for_status()
                    weather = response.json()

                    temp = weather["main"]["temp"]
                    rainfall = weather.get("rain", {}).get("1h", 0) # rainfall in last hour in mm

                    alert_type = None
                    if temp > 38: # Heatwave threshold
                        alert_type = "heatwave"
                    elif rainfall > 20: # Heavy rainfall threshold
                        alert_type = "heavy_rainfall"
                    # Add more conditions for drought, floods etc.

                    if alert_type:
                        message = f"Potential {alert_type.replace('_', ' ')} warning for your farm. Current temperature: {temp}°C, Rainfall: {rainfall}mm."
                        measure = get_preventive_measure(alert_type)
                        
                        alert = Alert(
                            farm_id=farm['id'],
                            alert_type=alert_type,
                            message=message,
                            preventive_measure=measure
                        )
                        alerts_generated.append(alert)

                        # Insert into DB (and later send SMS/WhatsApp)
                        await conn.execute(
                            'INSERT INTO alerts (farm_id, alert_type, message) VALUES ($1, $2, $3)',
                            farm['id'], alert_type, message
                        )

                except httpx.HTTPStatusError:
                    # Log error but continue for other farms
                    print(f"Failed to fetch weather for farm {farm['id']}")
                    continue

    finally:
        await conn.close()

    return AlertCheckResponse(alerts_generated=len(alerts_generated), details=alerts_generated)
