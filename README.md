CropCast  -Climate & Crop Prediction Platform
This repository contains a full-stack, microservices-based platform designed to provide farmers with actionable insights using real-time climate data and machine learning.

System Architecture
The platform is built on a distributed microservices architecture. An API gateway serves as the single entry point for the frontend, routing requests to the appropriate backend service. This design ensures scalability and separation of concerns.

<!-- You would generate and link a diagram here -->

Frontend: A responsive React application providing a farmer-friendly dashboard.

API Gateway: A FastAPI application that routes client requests to the correct microservice.

Weather Service: Fetches and provides real-time weather and soil data.

ML Inference Service: Hosts and serves the crop yield and disease classification models.

Recommendation Engine: Suggests suitable crops based on location, soil, and market data.

Alert Service: Generates and sends climate-related alerts.

Database: A PostgreSQL database with PostGIS for storing geospatial farm data.

Features
Real-time Weather: Get current weather conditions for any location using its geographical coordinates.

Crop Recommendation: Receive suggestions for the most suitable crops to plant based on soil, climate, and market prices.

Yield Prediction: Forecast potential crop yield using ML models that analyze environmental factors.

Crop Health Analysis: Upload a photo of a crop leaf to classify diseases and receive recommended remedies.

Climate Alerts: A backend system to monitor weather forecasts and alert farmers of potential heatwaves, floods, or droughts.

Getting Started
Prerequisites
Docker and Docker Compose installed on your machine.

An API key from OpenWeatherMap.

Setup Instructions
Clone the Repository

git clone [https://github.com/your-username/climate-crop-platform.git](https://github.com/your-username/climate-crop-platform.git)
cd climate-crop-platform

Configure API Keys

Open the docker-compose.yml file.

Find the weather_service and alert_service.

Replace your_openweather_api_key with your actual OpenWeatherMap API key.

Build and Run the Services

From the root directory, run the following command:

docker-compose up --build

This command will build the Docker images for each service and start the containers. It may take a few minutes on the first run.

Access the Platform

Frontend Application: Open your browser and go to http://localhost:3000

Backend API Docs:

Weather Service: http://localhost:8001/docs

ML Service: http://localhost:8002/docs

Recommendation Engine: http://localhost:8003/docs

Alert Service: http://localhost:8004/docs

A Farmer's Scenario Demo
Meet Priya, a farmer in rural India.

Planning the Season: Priya opens the web app on her phone. She enters the latitude and longitude of her farm. The dashboard immediately shows her the current weather (28°C, humid) and forecasts.

Choosing a Crop: She navigates to the "Recommend Crops" section. The platform analyzes her location's climate and known soil type ("Clay Loam"). It suggests planting Rice and Wheat, noting that Rice currently has a higher market price. Priya decides to plant rice.

Monitoring Growth: A few weeks later, she notices some strange spots on her rice plants. She takes a photo of a leaf using her phone and uploads it through the "Check Crop Health" feature. The ML model analyzes the image and identifies it as "Leaf Blight" with 95% confidence.

Taking Action: The app provides an immediate, simple remedy: "Apply a copper-based fungicide. Ensure proper plant spacing for air circulation." Priya is able to act quickly, saving a large portion of her crop.

Unexpected Alert: One afternoon, she receives an SMS: "Heavy rainfall warning for your farm. Expected in the next 6 hours. Check and clear drainage channels." This alert, triggered by the platform's Alert Service, gives her enough time to prepare her fields and prevent flooding.

Estimating a Harvest: As the season progresses, she uses the "Predict Yield" feature. Based on the weather data gathered over the past few months, the model predicts a yield of 5.2 tons per hectare, helping her plan logistics and negotiate with buyers in advance.

This platform empowers Priya to make data-driven decisions, mitigate risks, and improve her livelihood.