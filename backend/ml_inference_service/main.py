from fastapi import FastAPI, File, UploadFile, HTTPException
from pydantic import BaseModel
import numpy as np
import tensorflow as tf
from PIL import Image
import io
import random

app = FastAPI(title="ML Model Inference Service")

# --- ML Model Loading (mocked) ---
# In a real application, load your trained models here.
# For demonstration, we'll use placeholder logic.
# yield_model = tf.keras.models.load_model('path/to/yield_model.h5')
# disease_model = tf.keras.models.load_model('path/to/disease_model.h5')
DISEASE_CLASSES = ["Healthy", "Leaf Blight", "Rust", "Powdery Mildew"]

# --- Pydantic Models ---
class YieldPredictionRequest(BaseModel):
    temperature: float
    humidity: float
    rainfall_mm: float # Example feature
    soil_type: str # Example feature

class YieldPredictionResponse(BaseModel):
    predicted_yield_tons_per_hectare: float

class DiseaseClassificationResponse(BaseModel):
    disease: str
    confidence: float
    remedy: str

# --- Helper Functions ---
def get_remedy(disease_class: str) -> str:
    remedies = {
        "Healthy": "No action needed. Keep monitoring your crops.",
        "Leaf Blight": "Apply a copper-based fungicide. Ensure proper plant spacing for air circulation.",
        "Rust": "Use a sulfur-based or neem oil fungicide. Remove and destroy infected leaves.",
        "Powdery Mildew": "Spray with a solution of baking soda or potassium bicarbonate. Improve air flow."
    }
    return remedies.get(disease_class, "Consult a local agricultural expert for advice.")

# --- API Endpoints ---
@app.post("/predict_yield", response_model=YieldPredictionResponse)
async def predict_yield(request: YieldPredictionRequest):
    """
    Predicts crop yield based on weather and soil features.
    This is a mocked endpoint. Replace with your actual model's inference logic.
    """
    # Mocked prediction logic
    base_yield = 5.0 # tons per hectare
    temp_factor = 1 - abs(request.temperature - 25) / 25
    humidity_factor = 1 - abs(request.humidity - 70) / 70
    predicted_yield = base_yield * temp_factor * humidity_factor * random.uniform(0.9, 1.1)

    return YieldPredictionResponse(predicted_yield_tons_per_hectare=round(predicted_yield, 2))

@app.post("/classify_disease", response_model=DiseaseClassificationResponse)
async def classify_disease(file: UploadFile = File(...)):
    """
    Classifies crop disease from an uploaded leaf image.
    This is a mocked endpoint. Replace with your actual model's inference logic.
    """
    if not file.content_type.startswith('image/'):
        raise HTTPException(status_code=400, detail="File provided is not an image.")

    contents = await file.read()
    
    # Preprocess the image (mocked)
    # try:
    #     image = Image.open(io.BytesIO(contents)).resize((224, 224))
    #     image_array = np.array(image) / 255.0
    #     image_batch = np.expand_dims(image_array, axis=0)
    # except Exception:
    #     raise HTTPException(status_code=400, detail="Invalid image file.")

    # Mocked classification logic
    predicted_class = random.choice(DISEASE_CLASSES)
    confidence_score = random.uniform(0.85, 0.99)
    remedy = get_remedy(predicted_class)

    # # Real inference logic would look like this:
    # # prediction = disease_model.predict(image_batch)
    # # predicted_class_index = np.argmax(prediction[0])
    # # predicted_class = DISEASE_CLASSES[predicted_class_index]
    # # confidence_score = float(np.max(prediction[0]))
    # # remedy = get_remedy(predicted_class)

    return DiseaseClassificationResponse(
        disease=predicted_class,
        confidence=round(confidence_score, 2),
        remedy=remedy
    )
