import React from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { Shield, Users, Target, Award, Mail, Phone, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  const { isDark } = useTheme();

  const teamMembers = [
    {
      name: 'Mr. Y',
      role: 'Chief Technology Officer',
      expertise: 'Geological Engineering & AI',
      image: ''
    },
    {
      name: 'Mr.X',
      role: 'Lead Safety Engineer',
      expertise: 'Mining Safety & Risk Assessment',
      image: ''
    },
    {
      name: 'Dr. Harsh Bhushan Pathak',
      role: 'Data Science Director',
      expertise: 'Predictive Analytics & ML',
      image: ''
    },
    {
      name: 'Mr.Ram Prakash',
      role: 'Field Operations Manager',
      expertise: '15+ Years Mining Experience',
      image: ''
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
            <h1 className={`text-4xl md:text-5xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-6`}>
              About PathFinders
            </h1>
            <p className={`text-xl ${isDark ? 'text-gray-300' : 'text-gray-600'} max-w-3xl mx-auto`}>
              Leading the future of mining safety through innovative technology and data-driven insights
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className={`py-16 ${isDark ? 'bg-gray-800' : 'bg-gray-50'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h2 className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-6`}>
                Our Mission
              </h2>
              <p className={`text-lg ${isDark ? 'text-gray-300' : 'text-gray-600'} mb-6`}>
                PathFinders is dedicated to revolutionizing mining safety through cutting-edge technology. 
                We believe that every worker deserves to return home safely, and every mine operation should 
                have access to the most advanced safety monitoring and prediction systems available.
              </p>
              <p className={`text-lg ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                Our platform combines 3D visualization, real-time environmental monitoring, predictive analytics, 
                and AI-powered risk assessment to create the most comprehensive mining safety solution in the industry.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid grid-cols-2 gap-6"
            >
              {[
                { icon: <Shield className="h-8 w-8" />, title: 'Safety First', desc: 'Zero compromises on worker safety' },
                { icon: <Target className="h-8 w-8" />, title: 'Precision', desc: 'Accurate risk predictions' },
                { icon: <Users className="h-8 w-8" />, title: 'Collaboration', desc: 'Seamless team communication' },
                { icon: <Award className="h-8 w-8" />, title: 'Excellence', desc: 'Industry-leading technology' }
              ].map((item, index) => (
                <div key={index} className={`p-6 rounded-lg ${isDark ? 'bg-gray-900' : 'bg-white'} shadow-lg`}>
                  <div className="text-blue-600 mb-3">{item.icon}</div>
                  <h3 className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'} mb-2`}>{item.title}</h3>
                  <p className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>{item.desc}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Technology Overview */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-4`}>
              Technology Stack
            </h2>
            <p className={`text-lg ${isDark ? 'text-gray-300' : 'text-gray-600'} max-w-2xl mx-auto`}>
              Built with modern technologies to ensure reliability, scalability, and performance
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: '3D Visualization',
                description: 'Advanced WebGL-based 3D rendering for realistic mine site visualization with real-time risk zone mapping.',
                technologies: ['Three.js', 'WebGL', 'DEM Processing']
              },
              {
                title: 'AI & Machine Learning',
                description: 'Sophisticated algorithms analyze sensor data, weather patterns, and historical incidents to predict potential risks.',
                technologies: ['TensorFlow', 'Python', 'Neural Networks']
              },
              {
                title: 'Real-time Processing',
                description: 'High-performance backend systems process thousands of sensor readings per second with sub-second latency.',
                technologies: ['Node.js', 'WebSocket', 'Redis']
              }
            ].map((tech, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 + index * 0.2 }}
                className={`p-6 rounded-lg ${isDark ? 'bg-gray-800' : 'bg-white'} shadow-lg`}
              >
                <h3 className={`text-xl font-semibold ${isDark ? 'text-white' : 'text-gray-900'} mb-4`}>
                  {tech.title}
                </h3>
                <p className={`${isDark ? 'text-gray-300' : 'text-gray-600'} mb-6`}>
                  {tech.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {tech.technologies.map((t, i) => (
                    <span
                      key={i}
                      className={`px-3 py-1 text-sm rounded-full ${
                        isDark ? 'bg-blue-900 text-blue-300' : 'bg-blue-100 text-blue-800'
                      }`}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className={`py-16 ${isDark ? 'bg-gray-800' : 'bg-gray-50'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="text-center mb-12"
          >
            <h2 className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-4`}>
              Meet Our Team
            </h2>
            <p className={`text-lg ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
              Industry experts committed to advancing mining safety
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.4 + index * 0.1 }}
                className={`text-center p-6 rounded-lg ${isDark ? 'bg-gray-900' : 'bg-white'} shadow-lg`}
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'} mb-2`}>
                  {member.name}
                </h3>
                <p className="text-blue-600 font-medium mb-2">{member.role}</p>
                <p className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                  {member.expertise}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.8 }}
            className="text-center mb-12"
          >
            <h2 className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-4`}>
              Get in Touch
            </h2>
            <p className={`text-lg ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
              Ready to revolutionize your mining operations? Contact us today.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Mail className="h-8 w-8" />,
                title: 'Email Us',
                info: 'contact@pathfinders.com',
                description: 'Get in touch for demos and inquiries'
              },
              {
                icon: <Phone className="h-8 w-8" />,
                title: 'Call Us',
                info: '+1 (555) 123-4567',
                description: '24/7 emergency support available'
              },
              {
                icon: <MapPin className="h-8 w-8" />,
                title: 'Visit Us',
                info: 'Mining Tech Center, Denver, CO',
                description: 'Schedule a facility tour'
              }
            ].map((contact, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 2.0 + index * 0.1 }}
                className={`text-center p-6 rounded-lg ${isDark ? 'bg-gray-800' : 'bg-white'} shadow-lg`}
              >
                <div className="text-blue-600 mb-4 flex justify-center">{contact.icon}</div>
                <h3 className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'} mb-2`}>
                  {contact.title}
                </h3>
                <p className="text-blue-600 font-medium mb-2">{contact.info}</p>
                <p className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                  {contact.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;