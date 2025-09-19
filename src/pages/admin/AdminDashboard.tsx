import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../../contexts/ThemeContext';
import { useAuth } from '../../contexts/AuthContext';
import { Plus, MapPin, Users, AlertTriangle, Activity, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

const AdminDashboard: React.FC = () => {
  const { isDark } = useTheme();
  const { user } = useAuth();
  const [mines] = useState([
    { id: 1, name: 'Jharia Coal Field', status: 'Active', workers: 45, alerts: 2, location: 'Jharia, Jharkhand' },
    { id: 2, name: 'Korba Mines', status: 'Active', workers: 67, alerts: 0, location: 'Chhattisgarh' },
    { id: 3, name: 'Singrauli Mines', status: 'Maintenance', workers: 23, alerts: 1, location: 'Madhya Pradesh' },
  ]);

  const stats = [
    { label: 'Total Mines', value: mines.length, icon: <MapPin className="h-6 w-6" />, color: 'blue' },
    { label: 'Total Workers', value: mines.reduce((sum, mine) => sum + mine.workers, 0), icon: <Users className="h-6 w-6" />, color: 'green' },
    { label: 'Active Alerts', value: mines.reduce((sum, mine) => sum + mine.alerts, 0), icon: <AlertTriangle className="h-6 w-6" />, color: 'red' },
    { label: 'System Status', value: 'Operational', icon: <Activity className="h-6 w-6" />, color: 'emerald' },
  ];

  return (
    <div className={`min-h-screen pt-16 ${isDark ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h1 className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-2`}>
            Admin Dashboard
          </h1>
          <p className={`${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
            Welcome back, {user?.name}. Here's an overview of your mining operations.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border rounded-lg p-6`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                    {stat.label}
                  </p>
                  <p className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    {stat.value}
                  </p>
                </div>
                <div className={`text-${stat.color}-600`}>
                  {stat.icon}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mines Grid */}
        <div className="flex items-center justify-between mb-6">
          <h2 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
            Your Mines
          </h2>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
            <Plus className="h-5 w-5" />
            <span>Add Mine</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {mines.map((mine, index) => (
            <motion.div
              key={mine.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
              className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border rounded-lg p-6 hover:shadow-lg transition-shadow`}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className={`text-xl font-semibold ${isDark ? 'text-white' : 'text-gray-900'} mb-1`}>
                    {mine.name}
                  </h3>
                  <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                    {mine.location}
                  </p>
                </div>
                <div className={`px-3 py-1 rounded-full text-sm ${
                  mine.status === 'Active' 
                    ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                    : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                }`}>
                  {mine.status}
                </div>
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Users className={`h-4 w-4 ${isDark ? 'text-gray-400' : 'text-gray-500'}`} />
                    <span className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>Workers</span>
                  </div>
                  <span className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    {mine.workers}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <AlertTriangle className={`h-4 w-4 ${mine.alerts > 0 ? 'text-red-500' : isDark ? 'text-gray-400' : 'text-gray-500'}`} />
                    <span className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>Active Alerts</span>
                  </div>
                  <span className={`font-semibold ${mine.alerts > 0 ? 'text-red-600' : isDark ? 'text-white' : 'text-gray-900'}`}>
                    {mine.alerts}
                  </span>
                </div>
              </div>

              <Link
                to={`/admin/mine/${mine.id}`}
                className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors text-center block"
              >
                Manage Mine
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className={`mt-8 ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border rounded-lg p-6`}
        >
          <h3 className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-gray-900'} mb-4`}>
            Quick Actions
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button className="flex items-center space-x-3 p-4 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
              <TrendingUp className="h-5 w-5 text-blue-600" />
              <div className="text-left">
                <p className={`font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>Generate Report</p>
                <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Weekly safety report</p>
              </div>
            </button>
            
            <button className="flex items-center space-x-3 p-4 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
              <AlertTriangle className="h-5 w-5 text-orange-600" />
              <div className="text-left">
                <p className={`font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>Safety Briefing</p>
                <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Schedule team meeting</p>
              </div>
            </button>
            
            <button className="flex items-center space-x-3 p-4 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
              <Activity className="h-5 w-5 text-green-600" />
              <div className="text-left">
                <p className={`font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>System Check</p>
                <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Run diagnostics</p>
              </div>
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AdminDashboard;