from fastapi import FastAPI, HTTPException
import httpx

app = FastAPI(title="API Gateway")

# Service URLs would ideally be discovered (e.g., from env vars, service discovery)
WEATHER_SERVICE_URL = "http://weather_service:8000"
ML_SERVICE_URL = "http://ml_inference_service:8000"
RECOMMENDATION_SERVICE_URL = "http://recommendation_engine:8000"
ALERT_SERVICE_URL = "http://alert_service:8000"

client = httpx.AsyncClient()

# --- Passthrough routes to microservices ---

@app.get("/api/weather")
async def get_weather(lat: float, lon: float):
    try:
        response = await client.get(f"{WEATHER_SERVICE_URL}/weather", params={"lat": lat, "lon": lon})
        response.raise_for_status()
        return response.json()
    except httpx.HTTPStatusError as e:
        raise HTTPException(status_code=e.response.status_code, detail=e.response.json())


@app.get("/api/soil/{farm_id}")
async def get_soil(farm_id: int):
    try:
        response = await client.get(f"{RECOMMENDATION_SERVICE_URL}/soil/{farm_id}")
        response.raise_for_status()
        return response.json()
    except httpx.HTTPStatusError as e:
        raise HTTPException(status_code=e.response.status_code, detail=e.response.json())


@app.post("/api/predict_yield")
async def predict_yield(data: dict):
    try:
        response = await client.post(f"{ML_SERVICE_URL}/predict_yield", json=data)
        response.raise_for_status()
        return response.json()
    except httpx.HTTPStatusError as e:
        raise HTTPException(status_code=e.response.status_code, detail=e.response.json())


@app.post("/api/classify_disease")
async def classify_disease(files: dict):
    # This is a simplified passthrough for multipart forms
    # A more robust gateway might handle file streams directly
    # This route is harder to implement in a simple gateway, often frontend calls service directly
    # For now, we assume the frontend will call the ML service directly for file uploads.
    raise HTTPException(status_code=501, detail="File upload via gateway not implemented. Call ml_inference_service directly.")


@app.get("/api/recommend_crops")
async def recommend_crops(lat: float, lon: float):
    try:
        response = await client.get(f"{RECOMMENDATION_SERVICE_URL}/recommend_crops", params={"lat": lat, "lon": lon})
        response.raise_for_status()
        return response.json()
    except httpx.HTTPStatusError as e:
        raise HTTPException(status_code=e.response.status_code, detail=e.response.json())


@app.post("/api/check_alerts")
async def check_alerts():
    try:
        response = await client.post(f"{ALERT_SERVICE_URL}/check_alerts")
        response.raise_for_status()
        return response.json()
    except httpx.HTTPStatusError as e:
        raise HTTPException(status_code=e.response.status_code, detail=e.response.json())
