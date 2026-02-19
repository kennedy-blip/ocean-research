import { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ScatterChart, Scatter, ZAxis } from 'recharts';
import { Cloud, CloudRain, Wind, Waves, Navigation, AlertTriangle, Activity, Compass, Droplets, Gauge, Thermometer } from 'lucide-react';

interface BuoyData {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  temperature: number;
  salinity: number;
  waveHeight: number;
  windSpeed: number;
  pressure: number;
  battery: number;
  lastUpdate: string;
  status: 'online' | 'warning' | 'offline';
}

interface TimeSeriesData {
  time: string;
  temperature: number;
  waveHeight: number;
  salinity: number;
  windSpeed: number;
}

interface StormAlert {
  id: string;
  type: 'hurricane' | 'storm' | 'tornado';
  severity: 'low' | 'medium' | 'high' | 'extreme';
  location: string;
  windSpeed: number;
  distance: number;
  eta: string;
}

interface DepthPoint {
  distance: number;
  depth: number;
  temperature: number;
}

const buoyData: BuoyData[] = [
  { id: 'B001', name: 'Atlantic-1', latitude: 40.7128, longitude: -74.0060, temperature: 18.5, salinity: 35.2, waveHeight: 2.3, windSpeed: 15.4, pressure: 1013.2, battery: 87, lastUpdate: '2 min ago', status: 'online' },
  { id: 'B002', name: 'Pacific-3', latitude: 37.7749, longitude: -122.4194, temperature: 14.2, salinity: 33.8, waveHeight: 3.1, windSpeed: 22.7, pressure: 1008.5, battery: 92, lastUpdate: '5 min ago', status: 'online' },
  { id: 'B003', name: 'Gulf-2', latitude: 29.7604, longitude: -95.3698, temperature: 26.8, salinity: 36.1, waveHeight: 1.8, windSpeed: 12.3, pressure: 1015.8, battery: 45, lastUpdate: '1 hour ago', status: 'warning' },
  { id: 'B004', name: 'Arctic-5', latitude: 71.2906, longitude: -156.7886, temperature: -1.2, salinity: 30.5, waveHeight: 4.2, windSpeed: 28.9, pressure: 995.3, battery: 78, lastUpdate: '8 min ago', status: 'online' },
];

const timeSeriesData: TimeSeriesData[] = [
  { time: '00:00', temperature: 18.2, waveHeight: 2.1, salinity: 35.0, windSpeed: 14.5 },
  { time: '04:00', temperature: 18.0, waveHeight: 2.3, salinity: 35.1, windSpeed: 15.2 },
  { time: '08:00', temperature: 18.5, waveHeight: 2.3, salinity: 35.2, windSpeed: 15.4 },
  { time: '12:00', temperature: 19.1, waveHeight: 2.5, salinity: 35.3, windSpeed: 16.8 },
  { time: '16:00', temperature: 19.3, waveHeight: 2.8, salinity: 35.2, windSpeed: 18.2 },
  { time: '20:00', temperature: 18.8, waveHeight: 2.6, salinity: 35.1, windSpeed: 17.1 },
  { time: '24:00', temperature: 18.5, waveHeight: 2.3, salinity: 35.2, windSpeed: 15.4 },
];

const stormAlerts: StormAlert[] = [
  { id: 'S001', type: 'hurricane', severity: 'extreme', location: 'Gulf of Mexico', windSpeed: 145, distance: 247, eta: '8 hours' },
  { id: 'S002', type: 'storm', severity: 'high', location: 'North Atlantic', windSpeed: 78, distance: 156, eta: '12 hours' },
  { id: 'S003', type: 'tornado', severity: 'medium', location: 'Coastal Region', windSpeed: 95, distance: 89, eta: '3 hours' },
];

const depthProfileData: DepthPoint[] = [
  { distance: 0, depth: 0, temperature: 18.5 },
  { distance: 10, depth: 15, temperature: 17.8 },
  { distance: 20, depth: 45, temperature: 16.2 },
  { distance: 30, depth: 120, temperature: 12.5 },
  { distance: 40, depth: 280, temperature: 8.3 },
  { distance: 50, depth: 450, temperature: 5.1 },
  { distance: 60, depth: 620, temperature: 3.8 },
  { distance: 70, depth: 750, temperature: 2.9 },
  { distance: 80, depth: 890, temperature: 2.1 },
  { distance: 90, depth: 1200, temperature: 1.8 },
  { distance: 100, depth: 1500, temperature: 1.5 },
];

export function App() {
  const [selectedBuoy, setSelectedBuoy] = useState<BuoyData>(buoyData[0]);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [activeAlert, setActiveAlert] = useState<StormAlert | null>(stormAlerts[0]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'bg-green-500';
      case 'warning': return 'bg-yellow-500';
      case 'offline': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'low': return 'bg-blue-500';
      case 'medium': return 'bg-yellow-500';
      case 'high': return 'bg-orange-500';
      case 'extreme': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getStormIcon = (type: string) => {
    switch (type) {
      case 'hurricane': return <CloudRain className="w-5 h-5" />;
      case 'storm': return <Cloud className="w-5 h-5" />;
      case 'tornado': return <Wind className="w-5 h-5" />;
      default: return <AlertTriangle className="w-5 h-5" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white p-6">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Ocean Research Dashboard
              </h1>
              <p className="text-slate-400 mt-2">Real-time monitoring of oceanographic sensors and weather conditions</p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-mono text-cyan-400">
                {currentTime.toLocaleTimeString()}
              </div>
              <div className="text-slate-400">
                {currentTime.toLocaleDateString()}
              </div>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2">
            <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Navigation className="w-5 h-5 text-blue-400" />
                Buoy Sensor Network
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {buoyData.map((buoy) => (
                  <div
                    key={buoy.id}
                    onClick={() => setSelectedBuoy(buoy)}
                    className={`bg-slate-700 rounded-lg p-4 cursor-pointer transition-all hover:bg-slate-600 border-2 ${
                      selectedBuoy.id === buoy.id ? 'border-cyan-400' : 'border-transparent'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <div className={`w-3 h-3 rounded-full ${getStatusColor(buoy.status)} animate-pulse`} />
                        <span className="font-semibold">{buoy.name}</span>
                        <span className="text-xs text-slate-400">{buoy.id}</span>
                      </div>
                      <span className="text-xs text-slate-400">{buoy.lastUpdate}</span>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div className="flex items-center gap-1">
                        <Thermometer className="w-4 h-4 text-orange-400" />
                        <span className="text-slate-300">{buoy.temperature}°C</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Waves className="w-4 h-4 text-blue-400" />
                        <span className="text-slate-300">{buoy.waveHeight}m</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Wind className="w-4 h-4 text-cyan-400" />
                        <span className="text-slate-300">{buoy.windSpeed} km/h</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Droplets className="w-4 h-4 text-blue-300" />
                        <span className="text-slate-300">{buoy.salinity}‰</span>
                      </div>
                    </div>
                    
                    <div className="mt-3 pt-3 border-t border-slate-600">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-400">Battery: {buoy.battery}%</span>
                        <span className="text-slate-400">{buoy.latitude.toFixed(2)}°, {buoy.longitude.toFixed(2)}°</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div>
            <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-red-400" />
                Storm Alerts
              </h2>
              <div className="space-y-3">
                {stormAlerts.map((alert) => (
                  <div
                    key={alert.id}
                    onClick={() => setActiveAlert(alert)}
                    className={`bg-slate-700 rounded-lg p-4 cursor-pointer transition-all hover:bg-slate-600 border-2 ${
                      activeAlert?.id === alert.id ? 'border-red-400' : 'border-transparent'
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <div className={`p-2 rounded-lg ${getSeverityColor(alert.severity)} bg-opacity-20`}>
                        {getStormIcon(alert.type)}
                      </div>
                      <div className="flex-1">
                        <div className="font-semibold capitalize">{alert.type}</div>
                        <div className="text-xs text-slate-400">{alert.location}</div>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="text-slate-300">Wind: {alert.windSpeed} km/h</div>
                      <div className="text-slate-300">Distance: {alert.distance} km</div>
                      <div className="text-slate-300">ETA: {alert.eta}</div>
                      <div className={`capitalize ${
                        alert.severity === 'extreme' ? 'text-red-400' :
                        alert.severity === 'high' ? 'text-orange-400' :
                        alert.severity === 'medium' ? 'text-yellow-400' :
                        'text-blue-400'
                      }`}>
                        {alert.severity}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Activity className="w-5 h-5 text-green-400" />
              Time Series Data - {selectedBuoy.name}
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={timeSeriesData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
                <XAxis dataKey="time" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }}
                  labelStyle={{ color: '#e2e8f0' }}
                />
                <Legend />
                <Line type="monotone" dataKey="temperature" stroke="#f97316" name="Temperature (°C)" strokeWidth={2} />
                <Line type="monotone" dataKey="waveHeight" stroke="#3b82f6" name="Wave Height (m)" strokeWidth={2} />
                <Line type="monotone" dataKey="salinity" stroke="#06b6d4" name="Salinity (‰)" strokeWidth={2} />
                <Line type="monotone" dataKey="windSpeed" stroke="#8b5cf6" name="Wind Speed (km/h)" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Compass className="w-5 h-5 text-purple-400" />
              Mini Map - Buoy Positions & Drifting Tracks
            </h2>
            <div className="relative bg-slate-900 rounded-lg h-72 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-b from-blue-900 via-blue-800 to-blue-900 opacity-50" />
              
              <div className="absolute inset-0 p-4">
                <div className="relative w-full h-full">
                  {buoyData.map((buoy, index) => (
                    <div
                      key={buoy.id}
                      className="absolute transform -translate-x-1/2 -translate-y-1/2"
                      style={{
                        left: `${20 + (index * 20)}%`,
                        top: `${20 + (index * 15)}%`,
                      }}
                    >
                      <div className="relative">
                        <div className={`w-4 h-4 rounded-full ${getStatusColor(buoy.status)} animate-pulse`} />
                        <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
                          <span className="text-xs bg-slate-800 px-1 rounded">{buoy.id}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  <svg className="absolute inset-0 w-full h-full pointer-events-none">
                    <path
                      d="M 20% 20% Q 40% 35% 60% 50% T 100% 80%"
                      stroke="#06b6d4"
                      strokeWidth="2"
                      fill="none"
                      strokeDasharray="5,5"
                      opacity="0.7"
                    />
                  </svg>
                  
                  <div className="absolute top-2 right-2 bg-slate-800 bg-opacity-90 rounded px-2 py-1">
                    <div className="text-xs text-slate-300">Scale: 100km</div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span>Online Buoys</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <span>Warning Status</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <span>Offline Buoys</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 border-t-2 border-cyan-400 border-dashed" />
                <span>Drift Track</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <Gauge className="w-5 h-5 text-blue-400" />
            Depth Profile Visualization
          </h2>
          <ResponsiveContainer width="100%" height={350}>
            <ScatterChart>
              <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
              <XAxis type="number" dataKey="distance" name="Distance" unit=" km" stroke="#94a3b8" />
              <YAxis type="number" dataKey="depth" name="Depth" unit=" m" stroke="#94a3b8" reversed />
              <ZAxis type="number" dataKey="temperature" range={[60, 400]} name="Temperature" unit="°C" />
              <Tooltip 
                cursor={{ strokeDasharray: '3 3' }}
                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }}
                labelStyle={{ color: '#e2e8f0' }}
              />
              <Legend />
              <Scatter name="Depth Profile" data={depthProfileData} fill="#3b82f6" />
            </ScatterChart>
          </ResponsiveContainer>
          <div className="mt-4 grid grid-cols-3 gap-4 text-sm">
            <div className="bg-slate-700 rounded p-3">
              <div className="text-slate-400">Max Depth</div>
              <div className="text-xl font-semibold text-blue-400">1,500m</div>
            </div>
            <div className="bg-slate-700 rounded p-3">
              <div className="text-slate-400">Avg Temperature</div>
              <div className="text-xl font-semibold text-orange-400">8.2°C</div>
            </div>
            <div className="bg-slate-700 rounded p-3">
              <div className="text-slate-400">Profile Length</div>
              <div className="text-xl font-semibold text-green-400">100km</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
