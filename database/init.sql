-- Enable PostGIS extension
CREATE EXTENSION IF NOT EXISTS postgis;

-- Create a table for farm locations
CREATE TABLE farms (
    id SERIAL PRIMARY KEY,
    farmer_name VARCHAR(255) NOT NULL,
    phone_number VARCHAR(20) UNIQUE,
    location GEOGRAPHY(Point, 4326) NOT NULL,
    soil_type VARCHAR(100)
);

-- Create a table for crop data and yield predictions
CREATE TABLE crops (
    id SERIAL PRIMARY KEY,
    farm_id INTEGER REFERENCES farms(id),
    crop_name VARCHAR(100) NOT NULL,
    planting_date DATE,
    harvest_date DATE,
    predicted_yield DECIMAL(10, 2),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create a table for climate alerts
CREATE TABLE alerts (
    id SERIAL PRIMARY KEY,
    farm_id INTEGER REFERENCES farms(id),
    alert_type VARCHAR(100) NOT NULL,
    message TEXT,
    alert_date TIMESTAMP WITH TIME ZONE,
    is_sent BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Insert some sample data for demonstration
INSERT INTO farms (farmer_name, phone_number, location, soil_type) VALUES
('Ramesh Kumar', '+919876543210', ST_SetSRID(ST_MakePoint(78.4867, 17.3850), 4326), 'Clay Loam'), -- Hyderabad
('Sita Devi', '+919123456789', ST_SetSRID(ST_MakePoint(77.5946, 12.9716), 4326), 'Red Sandy Loam'); -- Bangalore
