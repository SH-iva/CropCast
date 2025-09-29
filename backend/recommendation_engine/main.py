from fastapi import FastAPI, Query, HTTPException
from pydantic import BaseModel, Field
from typing import List
import asyncpg
import os

app = FastAPI(title="Crop Recommendation Engine")

DATABASE_URL = os.getenv("DATABASE_URL")

# --- Mock Market & Crop Data ---
# In a real system, this would come from a database or an external API
CROP_DATABASE = {
    "rice": {"soil": ["Clay Loam", "Alluvial"], "climate": "Tropical", "market_price": 25},
    "wheat": {"soil": ["Loam", "Clay Loam"], "climate": "Temperate", "market_price": 20},
    "cotton": {"soil": ["Black Cotton", "Alluvial"], "climate": "Subtropical", "market_price": 35},
    "sugarcane": {"soil": ["Loam"], "climate": "Tropical", "market_price": 30},
    "maize": {"soil": ["Red Sandy Loam", "Loam"], "climate": "Subtropical", "market_price": 18},
}

# --- Pydantic Models ---
class CropRecommendation(BaseModel):
    crop_name: str
    reason: str
    estimated_profit_score: int

class RecommendationResponse(BaseModel):
    recommendations: List[CropRecommendation]

# --- Helper Functions ---
async def get_db_connection():
    return await asyncpg.connect(DATABASE_URL)

# --- API Endpoints ---
@app.get("/recommend_crops", response_model=RecommendationResponse)
async def recommend_crops(lat: float = Query(..., example=17.3850), lon: float = Query(..., example=78.4867)):
    """
    Recommends crops based on soil type, location (climate), and market prices.
    """
    # Step 1: Determine soil type from the nearest farm (mocked logic)
    # In a real app, you might query a soil database based on lat/lon
    soil_type = "Clay Loam" # Defaulting for this example

    # Step 2: Determine climate zone from location (simplified)
    climate = "Tropical" if 8 <= lat <= 23.5 else "Subtropical"

    # Step 3: Filter crops based on soil and climate compatibility
    suitable_crops = []
    for crop, properties in CROP_DATABASE.items():
        if soil_type in properties["soil"] and climate in properties["climate"]:
            suitable_crops.append((crop, properties["market_price"]))

    if not suitable_crops:
        raise HTTPException(status_code=404, detail="No suitable crops found for the given conditions.")

    # Step 4: Rank by market price (as a proxy for demand/profit)
    suitable_crops.sort(key=lambda x: x[1], reverse=True)

    # Step 5: Format response
    recommendations = []
    for crop, price in suitable_crops:
        recommendations.append(
            CropRecommendation(
                crop_name=crop.capitalize(),
                reason=f"Suits {soil_type} soil and {climate} climate. High market demand.",
                estimated_profit_score=int(price * 2.5) # simple scoring
            )
        )

    return RecommendationResponse(recommendations=recommendations)
