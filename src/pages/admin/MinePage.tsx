import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useTheme } from '../../contexts/ThemeContext';
import { Edit3, Save, X, AlertTriangle, Users, MapPin, Calendar } from 'lucide-react';
import MineVisualization from '../../components/3D/MineVisualization';
import AlertPanel from '../../components/AlertPanel';
import DataForecastPanel from '../../components/DataForecastPanel';
import FileUpload from '../../components/FileUpload';
import { motion } from 'framer-motion';

const MinePage: React.FC = () => {
  const { mineId } = useParams<{ mineId: string }>();
  const { isDark } = useTheme();
  const [isEditing, setIsEditing] = useState(false);
  const [mineInfo, setMineInfo] = useState({
    name: 'Jharia Coal Mines',
    number: 2,
    manager: 'John Manager',
    location: 'Jharia,Jharkhand',
    workers: 45,
    lastUpdate: new Date()
  });
  const [editData, setEditData] = useState(mineInfo);

  // Mock alerts data
  const [alerts, setAlerts] = useState([
    {
      id: '1',
      type: 'warning' as const,
      title: 'Elevated Seismic Activity',
      message: 'Increased seismic activity detected in Zone B. Monitoring for potential rockfall risks.',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      zone: 'B'
    },
    {
      id: '2',
      type: 'danger' as const,
      title: 'Weather Alert: Heavy Rainfall',
      message: 'Heavy rainfall expected in the next 6 hours. Risk of slope instability increased.',
      timestamp: new Date(Date.now() - 30 * 60 * 1000),
      acknowledged: false
    }
  ]);

  const handleSave = () => {
    setMineInfo(editData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditData(mineInfo);
    setIsEditing(false);
  };

  const handleAcknowledge = (alertId: string) => {
    setAlerts(prev => prev.map(alert => 
      alert.id === alertId ? { ...alert, acknowledged: true } : alert
    ));
  };

  return (
    <div className={`min-h-screen pt-16 ${isDark ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header with Mine Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border rounded-lg p-6 mb-8`}
        >
          <div className="flex items-start justify-between mb-6">
            <div className="flex-1">
              {isEditing ? (
                <div className="space-y-4">
                  <div>
                    <label className={`block text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'} mb-1`}>
                      Mine Name
                    </label>
                    <input
                      type="text"
                      value={editData.name}
                      onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                      className={`w-full px-3 py-2 border rounded-lg ${
                        isDark 
                          ? 'bg-gray-700 border-gray-600 text-white' 
                          : 'bg-white border-gray-300 text-gray-900'
                      }`}
                    />
                  </div>
                  <div>
                    <label className={`block text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'} mb-1`}>
                      Mine Number
                    </label>
                    <input
                      type="number"
                      value={editData.number}
                      onChange={(e) => setEditData({ ...editData, number: parseInt(e.target.value) })}
                      className={`w-full px-3 py-2 border rounded-lg ${
                        isDark 
                          ? 'bg-gray-700 border-gray-600 text-white' 
                          : 'bg-white border-gray-300 text-gray-900'
                      }`}
                    />
                  </div>
                </div>
              ) : (
                <>
                  <h1 className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-2`}>
                    {mineInfo.name}
                  </h1>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="flex items-center space-x-2">
                      <MapPin className={`h-5 w-5 ${isDark ? 'text-gray-400' : 'text-gray-500'}`} />
                      <div>
                        <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Mine Number</p>
                        <p className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>#{mineInfo.number}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Users className={`h-5 w-5 ${isDark ? 'text-gray-400' : 'text-gray-500'}`} />
                      <div>
                        <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Manager</p>
                        <p className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>{mineInfo.manager}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Users className={`h-5 w-5 ${isDark ? 'text-gray-400' : 'text-gray-500'}`} />
                      <div>
                        <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Workers</p>
                        <p className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>{mineInfo.workers}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar className={`h-5 w-5 ${isDark ? 'text-gray-400' : 'text-gray-500'}`} />
                      <div>
                        <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Last Updated</p>
                        <p className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                          {mineInfo.lastUpdate.toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
            
            <div className="flex items-center space-x-2 ml-4">
              {isEditing ? (
                <>
                  <button
                    onClick={handleSave}
                    className="bg-green-600 text-white p-2 rounded-lg hover:bg-green-700 transition-colors"
                  >
                    <Save className="h-5 w-5" />
                  </button>
                  <button
                    onClick={handleCancel}
                    className={`${isDark ? 'bg-gray-700 text-white' : 'bg-gray-200 text-gray-700'} p-2 rounded-lg hover:bg-gray-600 transition-colors`}
                  >
                    <X className="h-5 w-5" />
                  </button>
                </>
              ) : (
                <button
                  onClick={() => setIsEditing(true)}
                  className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <Edit3 className="h-5 w-5" />
                </button>
              )}
            </div>
          </div>
        </motion.div>

        {/* Main Content Grid */}
        <div className="space-y-8">
          {/* 3D Visualization */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-4`}>
              3D DEM Visualization
            </h2>
            <MineVisualization isSimplified={false} />
          </motion.div>

          {/* Alerts and Data Forecast */}
          <div className="grid lg:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <h2 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-4`}>
                Active Alerts
              </h2>
              <AlertPanel 
                alerts={alerts} 
                onAcknowledge={handleAcknowledge}
                showHistorical={false}
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="space-y-8"
            >
              <div>
                <h2 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-4`}>
                  Data Forecast
                </h2>
                <DataForecastPanel />
              </div>
            </motion.div>
          </div>

          {/* File Upload */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <h2 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-4`}>
              Upload Analysis Data
            </h2>
            <FileUpload />
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default MinePage;