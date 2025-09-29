import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { MapPin, Zap, Shield, TestTube2, Leaf, BarChart, CloudSun, Github, Rocket } from 'lucide-react';

// --- Main App Component (Router) ---
function App() {
  const [showPlatform, setShowPlatform] = useState(false);

  if (showPlatform) {
    return <PlatformDashboard onBack={() => setShowPlatform(false)} />;
  }
  return <LandingPage onExplore={() => setShowPlatform(true)} />;
}


// --- 1. Landing Page Component ---
const LandingPage = ({ onExplore }) => {
  const FeatureCard = ({ icon, title, text }) => (
    <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 shadow-lg transform hover:-translate-y-2 transition-transform duration-300">
      <div className="bg-green-400/20 text-green-300 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
      <p className="text-gray-300">{text}</p>
    </div>
  );

  const HowItWorksStep = ({ icon, title, text }) => (
    <div className="flex flex-col items-center text-center">
       <div className="bg-white/10 border border-green-400/30 text-green-300 w-16 h-16 rounded-full flex items-center justify-center mb-4">
        {icon}
      </div>
      <h4 className="font-bold text-white text-lg">{title}</h4>
      <p className="text-gray-400 text-sm">{text}</p>
    </div>
  );

  return (
    <div className="bg-gray-900 text-white font-sans">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-green-900/70 z-0"></div>
        <div className="absolute -top-1/4 -left-1/4 w-1/2 h-1/2 bg-green-500/10 rounded-full filter blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-teal-500/10 rounded-full filter blur-3xl animate-pulse animation-delay-4000"></div>
        
        <div className="z-10 text-center">
          <h1 className="text-5xl md:text-7xl font-extrabold mb-4">CropCast 🌱</h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8">Smarter crops, safer harvests.</p>
          <div className="flex justify-center gap-4">
            <button onClick={onExplore} className="bg-green-500 text-white font-bold py-3 px-8 rounded-full hover:bg-green-600 transition-all duration-300 transform hover:scale-105">
              Explore Platform
            </button>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="bg-gray-700/50 text-white font-bold py-3 px-8 rounded-full hover:bg-gray-600/50 transition-all duration-300 flex items-center gap-2">
              <Github size={20}/> GitHub Repo
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-4 container mx-auto text-center">
        <h2 className="text-4xl font-bold mb-4">Revolutionizing Agriculture with AI</h2>
        <p className="text-lg text-gray-400 max-w-3xl mx-auto mb-12">
          CropCast provides farmers with precise, data-driven insights to increase yield, prevent diseases, and mitigate risks from climate change. We turn complex satellite data into simple, actionable advice.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gray-800/50 p-6 rounded-xl"><Zap className="mx-auto text-green-400 mb-2" size={32}/> AI Predictions</div>
            <div className="bg-gray-800/50 p-6 rounded-xl"><Leaf className="mx-auto text-green-400 mb-2" size={32}/> Crop Health Analysis</div>
            <div className="bg-gray-800/50 p-6 rounded-xl"><Shield className="mx-auto text-green-400 mb-2" size={32}/> Weather Alerts</div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-gray-800/30">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">Powerful Features for Modern Farming</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <FeatureCard icon={<BarChart size={24}/>} title="Yield Prediction" text="Forecast crop yield using satellite imagery and machine learning models to plan your harvest."/>
            <FeatureCard icon={<TestTube2 size={24}/>} title="Disease Detection" text="Snap a photo of a leaf to instantly identify diseases and get effective remedy suggestions."/>
            <FeatureCard icon={<CloudSun size={24}/>} title="Climate Alerts" text="Receive timely alerts for heatwaves, floods, and droughts to protect your crops."/>
            <FeatureCard icon={<MapPin size={24}/>} title="Crop Recommendation" text="Get suggestions for the best crops based on your area's soil, climate, and market demand."/>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 px-4 container mx-auto">
        <h2 className="text-4xl font-bold text-center mb-16">Get Insights in Three Simple Steps</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
           <div className="absolute top-8 left-0 w-full h-1 bg-white/10 hidden md:block">
              <div className="h-1 bg-green-500 w-full"></div>
            </div>
            <HowItWorksStep icon={<MapPin size={32}/>} title="Step 1: Set Location" text="Input your farm's geo-coordinates to fetch localized weather and soil data."/>
            <HowItWorksStep icon={<Leaf size={32}/>} title="Step 2: Upload Photo" text="For health checks, upload a clear picture of a crop's leaf."/>
            <HowItWorksStep icon={<Rocket size={32}/>} title="Step 3: Get Predictions" text="Receive instant predictions, alerts, and recommendations on your dashboard."/>
        </div>
      </section>
      
      {/* Team Section */}
       <section className="py-20 px-4 text-center bg-gray-800/30">
          <h2 className="text-4xl font-bold mb-8">Our Contributor</h2>
          <div className="inline-block bg-gray-700/30 p-6 rounded-lg">
             <p className="text-2xl font-bold text-green-400">Shiva 🚀</p>
             <p className="text-gray-400">Lead Architect & Developer</p>
          </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900/80 text-center p-8">
        <p className="text-gray-400">&copy; {new Date().getFullYear()} CropCast. An Open-Source Project.</p>
        <div className="flex justify-center gap-6 mt-4">
          <a href="#" className="text-gray-500 hover:text-green-400">GitHub</a>
          <a href="#" className="text-gray-500 hover:text-green-400">Contact</a>
        </div>
      </footer>
    </div>
  );
}


// --- 2. Platform Dashboard Component (Your existing App) ---
const PlatformDashboard = ({ onBack }) => {
  // --- Helper Components ---
  const Card = ({ title, children }) => (
    <div className="bg-white shadow-lg rounded-xl p-6 m-4 border border-gray-200">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">{title}</h2>
      {children}
    </div>
  );

  const Spinner = () => (
    <div className="flex justify-center items-center">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
    </div>
  );

  const Alert = ({ type, message }) => {
    const bgColor = type === 'error' ? 'bg-red-100 border-red-400 text-red-700' : 'bg-blue-100 border-blue-400 text-blue-700';
    return (
      <div className={`${bgColor} border px-4 py-3 rounded-lg relative`} role="alert">
        <span className="block sm:inline">{message}</span>
      </div>
    );
  };

  // State management
  const [lat, setLat] = useState('17.3850');
  const [lon, setLon] = useState('78.4867');
  const [weather, setWeather] = useState(null);
  const [recommendations, setRecommendations] = useState(null);
  const [diseaseResult, setDiseaseResult] = useState(null);
  const [yieldResult, setYieldResult] = useState(null);
  const [loading, setLoading] = useState({ weather: false, crops: false, disease: false, yield: false });
  const [error, setError] = useState(null);
  const [file, setFile] = useState(null);


  // --- API Fetching Functions ---
  const handleFetchData = async () => {
    if (!lat || !lon) {
      setError("Please enter valid latitude and longitude.");
      return;
    }
    setError(null);

    // Fetch Weather
    setLoading(prev => ({ ...prev, weather: true }));
    try {
      // Note: In a real app, the API gateway URL would be in an env var
      const res = await fetch(`/api/weather?lat=${lat}&lon=${lon}`);
      if (!res.ok) throw new Error('Failed to fetch weather data.');
      const data = await res.json();
      setWeather(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(prev => ({ ...prev, weather: false }));
    }

    // Fetch Crop Recommendations
    setLoading(prev => ({ ...prev, crops: true }));
    try {
      const res = await fetch(`/api/recommend_crops?lat=${lat}&lon=${lon}`);
       if (!res.ok) throw new Error('Failed to fetch crop recommendations.');
      const data = await res.json();
      setRecommendations(data.recommendations);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(prev => ({ ...prev, crops: false }));
    }
  };
  
  const handlePredictYield = async () => {
      if (!weather) {
          setError("Fetch weather data first to predict yield.");
          return;
      }
      setLoading(prev => ({ ...prev, yield: true }));
      setError(null);
      try {
          const payload = {
              temperature: weather.temperature,
              humidity: weather.humidity,
              rainfall_mm: 50, // Mocked value
              soil_type: "Clay Loam" // Mocked value
          };
          const res = await fetch(`/api/predict_yield`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(payload)
          });
          if (!res.ok) throw new Error('Failed to predict yield.');
          const data = await res.json();
          setYieldResult(data);
      } catch (err) {
          setError(err.message);
      } finally {
          setLoading(prev => ({ ...prev, yield: false }));
      }
  };


  const handleDiseaseClassification = async () => {
    if (!file) {
      setError("Please upload an image first.");
      return;
    }
    setLoading(prev => ({ ...prev, disease: true }));
    setError(null);
    setDiseaseResult(null);

    const formData = new FormData();
    formData.append('file', file);

    try {
      // NOTE: Bypassing API gateway for file upload as it's simpler
      const res = await fetch(`http://localhost:8002/classify_disease`, {
        method: 'POST',
        body: formData,
      });
      if (!res.ok) {
         const errData = await res.json();
         throw new Error(errData.detail || 'Failed to classify disease.');
      }
      const data = await res.json();
      setDiseaseResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(prev => ({ ...prev, disease: false }));
    }
  };

  // --- Drag and Drop ---
  const onDrop = useCallback(acceptedFiles => {
    setFile(acceptedFiles[0]);
    setDiseaseResult(null); // Clear previous results
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop, accept: 'image/*' });


  // --- Render ---
  return (
    <div className="bg-gray-50 min-h-screen font-sans">
      <header className="bg-green-700 text-white p-6 shadow-md flex justify-between items-center">
        <h1 className="text-4xl font-bold">🌿 CropCast Platform</h1>
        <button onClick={onBack} className="bg-white/20 text-white font-bold py-2 px-6 rounded-full hover:bg-white/30 transition-all">
            &larr; Back to Home
        </button>
      </header>
      
      <main className="container mx-auto p-4">

        {error && <div className="my-4"><Alert type="error" message={error} /></div>}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* --- Input and Weather --- */}
          <Card title="1. Location & Weather">
            <div className="flex flex-col md:flex-row gap-4 mb-4">
              <input type="text" value={lat} onChange={e => setLat(e.target.value)} placeholder="Latitude (e.g., 17.3850)" className="p-2 border rounded-md w-full" />
              <input type="text" value={lon} onChange={e => setLon(e.target.value)} placeholder="Longitude (e.g., 78.4867)" className="p-2 border rounded-md w-full" />
            </div>
            <button onClick={handleFetchData} disabled={loading.weather || loading.crops} className="bg-green-600 text-white w-full py-2 rounded-md hover:bg-green-700 transition duration-300 disabled:bg-gray-400">
              {loading.weather || loading.crops ? 'Fetching...' : 'Get Weather & Crop Ideas'}
            </button>
            {loading.weather && <Spinner />}
            {weather && (
              <div className="mt-6 bg-green-50 p-4 rounded-lg">
                <h3 className="font-bold text-lg text-gray-700">Current Weather in {weather.city}</h3>
                <p><strong>Temperature:</strong> {weather.temperature}°C</p>
                <p><strong>Humidity:</strong> {weather.humidity}%</p>
                <p><strong>Wind Speed:</strong> {weather.wind_speed} m/s</p>
                <p><strong>Conditions:</strong> {weather.description}</p>
              </div>
            )}
          </Card>

          {/* --- Crop Recommendations --- */}
          <Card title="2. Recommended Crops">
            {loading.crops && <Spinner />}
            {recommendations && (
              <ul>
                {recommendations.map(crop => (
                  <li key={crop.crop_name} className="border-b last:border-b-0 py-2">
                    <p className="font-bold text-lg text-green-800">{crop.crop_name}</p>
                    <p className="text-sm text-gray-600">{crop.reason}</p>
                  </li>
                ))}
              </ul>
            )}
            {!loading.crops && !recommendations && <p className="text-gray-500">Crop recommendations will appear here.</p>}
          </Card>

          {/* --- Yield Prediction --- */}
          <Card title="3. Predict Crop Yield">
               <button onClick={handlePredictYield} disabled={!weather || loading.yield} className="bg-blue-600 text-white w-full py-2 rounded-md hover:bg-blue-700 transition duration-300 disabled:bg-gray-400">
                   {loading.yield ? 'Predicting...' : 'Predict Yield'}
               </button>
               {loading.yield && <Spinner />}
               {yieldResult && (
                    <div className="mt-4 bg-blue-50 p-4 rounded-lg text-center">
                        <p className="text-xl font-bold text-blue-800">
                            {yieldResult.predicted_yield_tons_per_hectare}
                        </p>
                        <p className="text-gray-600">Predicted Tons per Hectare</p>
                    </div>
               )}
          </Card>

          {/* --- Disease Classification --- */}
          <Card title="4. Check Crop Health">
            <div {...getRootProps()} className={`p-10 border-2 border-dashed rounded-lg text-center cursor-pointer ${isDragActive ? 'border-green-600 bg-green-50' : 'border-gray-300'}`}>
              <input {...getInputProps()} />
              {file ? (
                <p className="text-gray-800">Selected: <strong>{file.name}</strong></p>
              ) : (
                <p className="text-gray-500">Drag & drop a leaf image here, or click to select</p>
              )}
            </div>
            <button onClick={handleDiseaseClassification} disabled={!file || loading.disease} className="bg-yellow-500 text-white w-full py-2 mt-4 rounded-md hover:bg-yellow-600 transition duration-300 disabled:bg-gray-400">
              {loading.disease ? 'Analyzing...' : 'Analyze Image'}
            </button>
            {loading.disease && <Spinner />}
            {diseaseResult && (
               <div className="mt-4 bg-yellow-50 p-4 rounded-lg">
                   <p className="font-bold text-lg">Diagnosis: <span className="text-yellow-800">{diseaseResult.disease}</span></p>
                   <p><strong>Confidence:</strong> {(diseaseResult.confidence * 100).toFixed(0)}%</p>
                   <p className="mt-2 pt-2 border-t"><strong>Recommended Action:</strong> {diseaseResult.remedy}</p>
               </div>
            )}
          </Card>
        </div>
      </main>
    </div>
  );
};


export default App;

