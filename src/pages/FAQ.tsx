import React, { useState } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const FAQ: React.FC = () => {
  const { isDark } = useTheme();
  const [openItems, setOpenItems] = useState<number[]>([0]);

  const toggleItem = (index: number) => {
    setOpenItems(prev =>
      prev.includes(index)
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  const faqData = [
    {
      question: 'How does the system predict rockfalls and geological instabilities?',
      answer: 'PathFinders uses a combination of advanced technologies including real-time seismic monitoring, ground-penetrating radar, laser scanning (LiDAR), and AI-powered predictive analytics. Our algorithms analyze historical geological data, current environmental conditions (rainfall, temperature, humidity), seismic activity patterns, and structural changes in the mine walls. Machine learning models process thousands of data points per second to identify early warning signs of potential rockfalls, slope failures, or other geological hazards, providing alerts hours or even days before incidents occur.'
    },
    {
      question: 'What data sources are used for comprehensive risk assessment?',
      answer: 'Our platform integrates multiple data sources for comprehensive risk assessment: Real-time environmental sensors (temperature, humidity, rainfall, wind speed), seismic monitoring equipment for earthquake and vibration detection, 3D laser scanning and photogrammetry for structural analysis, weather forecasting APIs for predictive weather patterns, historical incident reports and geological surveys, equipment telemetry data from mining machinery, worker location tracking systems, and blasting schedule integration. All data is processed through our AI engine to provide actionable insights and risk predictions.'
    },
    {
      question: 'How often is the 3D DEM (Digital Elevation Model) updated?',
      answer: 'The 3D DEM model is updated using a multi-tiered approach: Critical areas are scanned daily using automated drone surveys, general mine areas are updated weekly through comprehensive aerial mapping, major structural changes trigger immediate rescanning protocols, and seasonal updates incorporate long-term geological changes. Additionally, our system uses interpolation algorithms to provide estimated updates between scans based on excavation schedules and known geological factors. High-risk zones identified by our AI system receive priority updating to ensure the most accurate real-time representation.'
    },
    {
      question: 'What should workers do when receiving risk alerts from the system?',
      answer: 'When receiving risk alerts, workers should follow our established safety protocol: STOP all current activities immediately, EVACUATE the flagged risk zone following designated emergency routes, ACKNOWLEDGE the alert through the mobile app or nearest emergency station, REPORT to the mine safety supervisor or control room, and WAIT for all-clear confirmation before resuming work. Different alert levels (Low, Medium, High, Critical) have specific response procedures. Critical alerts trigger automatic emergency protocols including siren activation, radio broadcasts, and coordination with emergency services. Workers receive regular training on alert response procedures and evacuation routes.'
    },
    {
      question: 'How accurate are the safety predictions and risk assessments?',
      answer: 'PathFinders maintains industry-leading prediction accuracy rates: Rockfall prediction accuracy of 94.7% with less than 2% false positive rate, weather-related risk predictions with 96.2% accuracy up to 48 hours in advance, seismic event prediction with 89.3% accuracy for events above 2.0 magnitude, and equipment failure predictions with 91.8% accuracy up to 72 hours before failure. Our AI models are continuously refined using machine learning techniques and validated against real-world outcomes. We maintain detailed performance metrics and undergo regular third-party audits to ensure reliability. The system is designed to err on the side of caution, prioritizing worker safety over operational efficiency.'
    }
  ];

  return (
    <div className={`min-h-screen pt-16 ${isDark ? 'bg-gray-900' : 'bg-white'}`}>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-cyan-600/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <HelpCircle className="h-16 w-16 text-blue-600 mx-auto mb-6" />
            <h1 className={`text-4xl md:text-5xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-6`}>
              Frequently Asked Questions
            </h1>
            <p className={`text-xl ${isDark ? 'text-gray-300' : 'text-gray-600'} max-w-3xl mx-auto`}>
              Get answers to common questions about PathFinders mining safety platform
            </p>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-6">
            {faqData.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border rounded-lg shadow-lg overflow-hidden`}
              >
                <button
                  onClick={() => toggleItem(index)}
                  className={`w-full p-6 text-left hover:${isDark ? 'bg-gray-750' : 'bg-gray-50'} transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-inset`}
                >
                  <div className="flex items-center justify-between">
                    <h3 className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-gray-900'} pr-4`}>
                      {item.question}
                    </h3>
                    <div className="flex-shrink-0">
                      {openItems.includes(index) ? (
                        <ChevronUp className={`h-5 w-5 ${isDark ? 'text-gray-400' : 'text-gray-500'}`} />
                      ) : (
                        <ChevronDown className={`h-5 w-5 ${isDark ? 'text-gray-400' : 'text-gray-500'}`} />
                      )}
                    </div>
                  </div>
                </button>
                
                <AnimatePresence>
                  {openItems.includes(index) && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className={`px-6 pb-6 ${isDark ? 'text-gray-300' : 'text-gray-600'} leading-relaxed`}>
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>

          {/* Contact Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className={`mt-16 text-center p-8 rounded-lg ${isDark ? 'bg-gray-800' : 'bg-gray-50'}`}
          >
            <h2 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-4`}>
              Still have questions?
            </h2>
            <p className={`${isDark ? 'text-gray-300' : 'text-gray-600'} mb-6`}>
              Our technical support team is available 24/7 to help with any questions about PathFinders.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="mailto:support@pathfinders.com"
                className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                Email Support
              </a>
              <a
                href="tel:+91 9125763052"
                className={`${isDark ? 'bg-gray-700 text-white border-gray-600' : 'bg-white text-gray-900 border-gray-300'} border-2 px-6 py-3 rounded-lg font-semibold hover:border-blue-500 hover:text-blue-600 transition-colors`}
              >
                Call: 9125763052
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default FAQ;