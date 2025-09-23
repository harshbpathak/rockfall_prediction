import React from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import { Shield, Users, Monitor, TrendingUp, ArrowRight, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const LandingPage: React.FC = () => {
  const { isDark } = useTheme();

  return (
    <div className={`min-h-screen pt-16 ${isDark ? 'bg-gray-900' : 'bg-white'}`}>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-cyan-600/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className={`text-4xl md:text-6xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-6`}>
                MineWatch.AI
              </h1>
              <p className={`text-xl md:text-2xl ${isDark ? 'text-blue-300' : 'text-blue-600'} mb-8 font-medium`}>
                Where innovation clears the way for life
              </p>
              <p className={`text-lg ${isDark ? 'text-gray-300' : 'text-gray-600'} mb-12 max-w-3xl mx-auto`}>
                Advanced mining safety platform providing real-time risk assessment, 3D visualization, 
                and predictive analytics to ensure the safety of mining operations and workers.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link
                  to="/signup"
                  className="bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors flex items-center space-x-2"
                >
                  <span>Get Started</span>
                  <ArrowRight className="h-5 w-5" />
                </Link>
                <Link
                  to="/about"
                  className={`${isDark ? 'text-gray-300 border-gray-600' : 'text-gray-600 border-gray-300'} border-2 px-8 py-4 rounded-lg text-lg font-semibold hover:border-blue-500 hover:text-blue-600 transition-colors`}
                >
                  Learn More
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Portal Selection */}
      <section className={`py-20 ${isDark ? 'bg-gray-800' : 'bg-gray-50'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-4`}>
              Choose Your Portal
            </h2>
            <p className={`text-lg ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
              Access the platform through your designated role
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Admin Portal */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className={`${isDark ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200'} border rounded-xl p-8 hover:shadow-xl transition-shadow`}
            >
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-full mb-6">
                  <Monitor className="h-8 w-8 text-white" />
                </div>
                <h3 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-4`}>
                  Admin Portal
                </h3>
                <p className={`${isDark ? 'text-gray-300' : 'text-gray-600'} mb-8`}>
                  Comprehensive dashboard for mine managers with full access to analytics, 
                  historical data, and system management.
                </p>
                <div className="space-y-3 mb-8">
                  {[
                    '3D DEM Visualization',
                    'Real-time Alerts Management',
                    'Historical Data Analytics',
                    'File Upload & Analysis',
                    'Multi-mine Management'
                  ].map((feature, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                      <span className={isDark ? 'text-gray-300' : 'text-gray-600'}>{feature}</span>
                    </div>
                  ))}
                </div>

                <Link
                  to="/signin"
                  className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors block text-center"
                >
                  Access Admin Portal
                </Link>
              </div>
            </motion.div>

            {/* Worker Portal */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className={`${isDark ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200'} border rounded-xl p-8 hover:shadow-xl transition-shadow`}
            >
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-green-600 rounded-full mb-6">
                  <Users className="h-8 w-8 text-white" />
                </div>
                <h3 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-4`}>
                  Worker Portal
                </h3>
                <p className={`${isDark ? 'text-gray-300' : 'text-gray-600'} mb-8`}>
                  Simplified interface for field workers and citizens with essential safety information 
                  and real-time alerts.

                  
                </p>
                
                <div className="space-y-3 mb-8">
                  {[
                    'Simplified 3D Mine View',
                    'Real-time Safety Alerts',
                    'Risk Zone Notifications',
                    'Mobile-Optimized Interface',
                    'Easy Mine Assignment'
                  ].map((feature, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                      <span className={isDark ? 'text-gray-300' : 'text-gray-600'}>{feature}</span>
                    </div>
                  ))}
                </div>

                <Link
                  to="/signup"
                  className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors block text-center"
                >
                  Access Worker Portal
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-4`}>
              Advanced Safety Features
            </h2>
            <p className={`text-lg ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
              Cutting-edge technology for comprehensive mine safety monitoring
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Shield className="h-8 w-8" />,
                title: 'Real-time Risk Assessment',
                description: 'Continuous monitoring of environmental conditions and geological stability with instant alerts for potential hazards.'
              },
              {
                icon: <TrendingUp className="h-8 w-8" />,
                title: 'Predictive Analytics',
                description: 'Advanced AI algorithms analyze historical data to predict potential risks and optimize safety protocols.'
              },
              {
                icon: <Monitor className="h-8 w-8" />,
                title: '3D Visualization',
                description: 'Interactive 3D models of mine sites with color-coded risk zones for comprehensive spatial awareness.'
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 + 0.6 }}
                className={`${isDark ? 'bg-gray-800' : 'bg-white'} p-8 rounded-xl shadow-lg`}
              >
                <div className="text-blue-600 mb-4">{feature.icon}</div>
                <h3 className={`text-xl font-semibold ${isDark ? 'text-white' : 'text-gray-900'} mb-4`}>
                  {feature.title}
                </h3>
                <p className={isDark ? 'text-gray-300' : 'text-gray-600'}>
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;