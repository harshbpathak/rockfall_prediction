import React from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { TrendingUp, Thermometer, Droplets, Activity, Zap } from 'lucide-react';

const DataForecastPanel: React.FC = () => {
  const { isDark } = useTheme();

  // Mock environmental data
  const temperatureData = [
    { time: '00:00', value: 18 },
    { time: '04:00', value: 16 },
    { time: '08:00', value: 22 },
    { time: '12:00', value: 28 },
    { time: '16:00', value: 32 },
    { time: '20:00', value: 25 },
  ];

  const humidityData = [
    { time: '00:00', value: 75 },
    { time: '04:00', value: 82 },
    { time: '08:00', value: 68 },
    { time: '12:00', value: 55 },
    { time: '16:00', value: 45 },
    { time: '20:00', value: 62 },
  ];

  const seismicData = [
    { time: '00:00', magnitude: 0.2 },
    { time: '04:00', magnitude: 0.1 },
    { time: '08:00', magnitude: 0.8 },
    { time: '12:00', magnitude: 1.2 },
    { time: '16:00', magnitude: 0.4 },
    { time: '20:00', magnitude: 0.3 },
  ];

  const rainfallData = [
    { day: 'Mon', amount: 0 },
    { day: 'Tue', amount: 2.3 },
    { day: 'Wed', amount: 5.7 },
    { day: 'Thu', amount: 1.2 },
    { day: 'Fri', amount: 0 },
    { day: 'Sat', amount: 3.1 },
    { day: 'Sun', amount: 0.8 },
  ];

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className={`p-3 rounded-lg shadow-lg border ${
          isDark 
            ? 'bg-gray-800 border-gray-700 text-white' 
            : 'bg-white border-gray-200 text-gray-900'
        }`}>
          <p>{`Time: ${label}`}</p>
          <p className="text-blue-600">
            {`${payload[0].name}: ${payload[0].value}${payload[0].dataKey === 'value' && payload[0].name === 'Temperature' ? '°C' : 
               payload[0].dataKey === 'value' && payload[0].name === 'Humidity' ? '%' :
               payload[0].dataKey === 'magnitude' ? ' magnitude' :
               payload[0].dataKey === 'amount' ? 'mm' : ''}`}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className={`${isDark ? 'bg-gray-900' : 'bg-white'} rounded-lg border ${isDark ? 'border-gray-700' : 'border-gray-200'} p-6`}>
      <div className="flex items-center space-x-2 mb-6">
        <TrendingUp className="h-6 w-6 text-blue-600" />
        <h3 className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
          Environmental Data Forecast
        </h3>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Temperature Chart */}
        <div className={`p-4 rounded-lg ${isDark ? 'bg-gray-800' : 'bg-gray-50'}`}>
          <div className="flex items-center space-x-2 mb-3">
            <Thermometer className="h-5 w-5 text-red-500" />
            <h4 className={`font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>Temperature</h4>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={temperatureData}>
              <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#374151' : '#e5e7eb'} />
              <XAxis 
                dataKey="time" 
                stroke={isDark ? '#9ca3af' : '#6b7280'}
                fontSize={12}
              />
              <YAxis 
                stroke={isDark ? '#9ca3af' : '#6b7280'}
                fontSize={12}
              />
              <Tooltip content={<CustomTooltip />} />
              <Line 
                type="monotone" 
                dataKey="value" 
                stroke="#ef4444" 
                strokeWidth={2}
                name="Temperature"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Humidity Chart */}
        <div className={`p-4 rounded-lg ${isDark ? 'bg-gray-800' : 'bg-gray-50'}`}>
          <div className="flex items-center space-x-2 mb-3">
            <Droplets className="h-5 w-5 text-blue-500" />
            <h4 className={`font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>Humidity</h4>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={humidityData}>
              <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#374151' : '#e5e7eb'} />
              <XAxis 
                dataKey="time" 
                stroke={isDark ? '#9ca3af' : '#6b7280'}
                fontSize={12}
              />
              <YAxis 
                stroke={isDark ? '#9ca3af' : '#6b7280'}
                fontSize={12}
              />
              <Tooltip content={<CustomTooltip />} />
              <Area 
                type="monotone" 
                dataKey="value" 
                stroke="#3b82f6" 
                fill="#3b82f6"
                fillOpacity={0.3}
                name="Humidity"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Seismic Activity */}
        <div className={`p-4 rounded-lg ${isDark ? 'bg-gray-800' : 'bg-gray-50'}`}>
          <div className="flex items-center space-x-2 mb-3">
            <Activity className="h-5 w-5 text-orange-500" />
            <h4 className={`font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>Seismic Activity</h4>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={seismicData}>
              <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#374151' : '#e5e7eb'} />
              <XAxis 
                dataKey="time" 
                stroke={isDark ? '#9ca3af' : '#6b7280'}
                fontSize={12}
              />
              <YAxis 
                stroke={isDark ? '#9ca3af' : '#6b7280'}
                fontSize={12}
              />
              <Tooltip content={<CustomTooltip />} />
              <Line 
                type="monotone" 
                dataKey="magnitude" 
                stroke="#f97316" 
                strokeWidth={2}
                name="Seismic"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Rainfall Forecast */}
        <div className={`p-4 rounded-lg ${isDark ? 'bg-gray-800' : 'bg-gray-50'}`}>
          <div className="flex items-center space-x-2 mb-3">
            <Droplets className="h-5 w-5 text-cyan-500" />
            <h4 className={`font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>7-Day Rainfall</h4>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={rainfallData}>
              <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#374151' : '#e5e7eb'} />
              <XAxis 
                dataKey="day" 
                stroke={isDark ? '#9ca3af' : '#6b7280'}
                fontSize={12}
              />
              <YAxis 
                stroke={isDark ? '#9ca3af' : '#6b7280'}
                fontSize={12}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar 
                dataKey="amount" 
                fill="#06b6d4"
                name="Rainfall"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Status Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
        <div className={`p-4 rounded-lg text-center ${isDark ? 'bg-gray-800' : 'bg-gray-50'}`}>
          <Thermometer className="h-8 w-8 text-red-500 mx-auto mb-2" />
          <div className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>28°C</div>
          <div className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Current Temp</div>
        </div>
        
        <div className={`p-4 rounded-lg text-center ${isDark ? 'bg-gray-800' : 'bg-gray-50'}`}>
          <Droplets className="h-8 w-8 text-blue-500 mx-auto mb-2" />
          <div className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>45%</div>
          <div className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Humidity</div>
        </div>
        
        <div className={`p-4 rounded-lg text-center ${isDark ? 'bg-gray-800' : 'bg-gray-50'}`}>
          <Activity className="h-8 w-8 text-orange-500 mx-auto mb-2" />
          <div className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>0.4</div>
          <div className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Magnitude</div>
        </div>
        
        <div className={`p-4 rounded-lg text-center ${isDark ? 'bg-gray-800' : 'bg-gray-50'}`}>
          <Zap className="h-8 w-8 text-yellow-500 mx-auto mb-2" />
          <div className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>Normal</div>
          <div className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Blasting</div>
        </div>
      </div>
    </div>
  );
};

export default DataForecastPanel;