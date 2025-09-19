import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';
import { AlertTriangle, MapPin, Clock, Users } from 'lucide-react';
import MineVisualization from '../../components/3D/MineVisualization';
import AlertPanel from '../../components/AlertPanel';
import { motion } from 'framer-motion';

const WorkerMine: React.FC = () => {
  const { user } = useAuth();
  const { isDark } = useTheme();
  
  // Mock mine data based on user's mine number
  const mineData = {
    name: `Mine #${user?.mineNumber || 2}`,
    status: 'Active',
    currentWorkers: 23,
    riskLevel: 'Medium',
    location: 'North Sector'
  };

  // Simplified alerts for workers (no historical data)
  const [currentAlerts] = useState([
    {
      id: '1',
      type: 'warning' as const,
      title: 'Weather Advisory',
      message: 'Light rain expected in 2 hours. Exercise caution in elevated areas.',
      timestamp: new Date(Date.now() - 45 * 60 * 1000),
      zone: 'A'
    },
    {
      id: '2',
      type: 'danger' as const,
      title: 'Restricted Access Zone',
      message: 'Zone C temporarily closed due to equipment maintenance. Use alternative routes.',
      timestamp: new Date(Date.now() - 10 * 60 * 1000),
      zone: 'C'
    }
  ]);

  const riskLevelColor = {
    'Low': 'text-green-600 bg-green-100 dark:bg-green-900 dark:text-green-300',
    'Medium': 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900 dark:text-yellow-300',
    'High': 'text-red-600 bg-red-100 dark:bg-red-900 dark:text-red-300'
  };

  return (
    <div className={`min-h-screen pt-16 ${isDark ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between mb-4">
            <h1 className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
              {mineData.name}
            </h1>
            <div className={`px-4 py-2 rounded-full text-sm font-semibold ${riskLevelColor[mineData.riskLevel as keyof typeof riskLevelColor]}`}>
              {mineData.riskLevel} Risk Level
            </div>
          </div>
          
          <p className={`${isDark ? 'text-gray-300' : 'text-gray-600'} mb-6`}>
            Welcome, {user?.name}. Stay safe and check alerts regularly.
          </p>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} p-4 rounded-lg border ${isDark ? 'border-gray-700' : 'border-gray-200'}`}>
              <div className="flex items-center space-x-3">
                <Users className="h-6 w-6 text-blue-600" />
                <div>
                  <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Workers On Site</p>
                  <p className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    {mineData.currentWorkers}
                  </p>
                </div>
              </div>
            </div>

            <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} p-4 rounded-lg border ${isDark ? 'border-gray-700' : 'border-gray-200'}`}>
              <div className="flex items-center space-x-3">
                <MapPin className="h-6 w-6 text-green-600" />
                <div>
                  <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Current Location</p>
                  <p className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    {mineData.location}
                  </p>
                </div>
              </div>
            </div>

            <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} p-4 rounded-lg border ${isDark ? 'border-gray-700' : 'border-gray-200'}`}>
              <div className="flex items-center space-x-3">
                <Clock className="h-6 w-6 text-purple-600" />
                <div>
                  <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Shift Time</p>
                  <p className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    Day Shift
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Main Content */}
        <div className="space-y-8">
          {/* Critical Alerts Banner */}
          {currentAlerts.some(alert => alert.type === 'danger') && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-red-100 border border-red-400 rounded-lg p-4 dark:bg-red-900/20 dark:border-red-800"
            >
              <div className="flex items-center space-x-3">
                <AlertTriangle className="h-6 w-6 text-red-600 animate-pulse" />
                <div>
                  <h3 className="font-semibold text-red-800 dark:text-red-300">Critical Safety Alert</h3>
                  <p className="text-red-700 dark:text-red-400">
                    There are active critical alerts. Please review immediately and follow safety protocols.
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {/* Mine Overview */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h2 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-4`}>
              Mine Overview
            </h2>
            <MineVisualization isSimplified={true} />
          </motion.div>

          {/* Alerts Panel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <h2 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-4`}>
              Current Safety Alerts
            </h2>
            <AlertPanel 
              alerts={currentAlerts}
              showHistorical={false}
            />
          </motion.div>

          {/* Safety Guidelines */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border rounded-lg p-6`}
          >
            <h3 className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-gray-900'} mb-4`}>
              Today's Safety Reminders
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className={`p-4 rounded-lg ${isDark ? 'bg-gray-700' : 'bg-blue-50'}`}>
                <h4 className={`font-medium ${isDark ? 'text-blue-300' : 'text-blue-800'} mb-2`}>
                  Equipment Check
                </h4>
                <p className={`text-sm ${isDark ? 'text-gray-300' : 'text-blue-700'}`}>
                  Ensure all safety equipment is properly secured and functional before starting work.
                </p>
              </div>
              
              <div className={`p-4 rounded-lg ${isDark ? 'bg-gray-700' : 'bg-green-50'}`}>
                <h4 className={`font-medium ${isDark ? 'text-green-300' : 'text-green-800'} mb-2`}>
                  Communication Protocol
                </h4>
                <p className={`text-sm ${isDark ? 'text-gray-300' : 'text-green-700'}`}>
                  Stay in regular contact with your team leader and report any unusual conditions immediately.
                </p>
              </div>
              
              <div className={`p-4 rounded-lg ${isDark ? 'bg-gray-700' : 'bg-yellow-50'}`}>
                <h4 className={`font-medium ${isDark ? 'text-yellow-300' : 'text-yellow-800'} mb-2`}>
                  Weather Awareness
                </h4>
                <p className={`text-sm ${isDark ? 'text-gray-300' : 'text-yellow-700'}`}>
                  Monitor weather conditions and be prepared to evacuate if conditions deteriorate.
                </p>
              </div>
              
              <div className={`p-4 rounded-lg ${isDark ? 'bg-gray-700' : 'bg-purple-50'}`}>
                <h4 className={`font-medium ${isDark ? 'text-purple-300' : 'text-purple-800'} mb-2`}>
                  Emergency Procedures
                </h4>
                <p className={`text-sm ${isDark ? 'text-gray-300' : 'text-purple-700'}`}>
                  Know your evacuation routes and emergency assembly points. Practice makes perfect.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Emergency Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.0 }}
            className={`${isDark ? 'bg-red-900/20 border-red-800' : 'bg-red-50 border-red-200'} border rounded-lg p-6 text-center`}
          >
            <AlertTriangle className={`h-8 w-8 ${isDark ? 'text-red-400' : 'text-red-600'} mx-auto mb-3`} />
            <h3 className={`font-semibold ${isDark ? 'text-red-300' : 'text-red-800'} mb-2`}>
              Emergency Contact
            </h3>
            <p className={`${isDark ? 'text-red-400' : 'text-red-700'} mb-3`}>
              In case of emergency, immediately contact:
            </p>
            <div className={`text-2xl font-bold ${isDark ? 'text-red-300' : 'text-red-800'} mb-1`}>
              911
            </div>
            <div className={`text-lg font-semibold ${isDark ? 'text-red-400' : 'text-red-700'}`}>
              Mine Control: (555) 123-MINE
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default WorkerMine;