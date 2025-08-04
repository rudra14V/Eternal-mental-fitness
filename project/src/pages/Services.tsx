import React from 'react';
import { motion } from 'framer-motion';
import { Video, Users, User, MessageCircle, Calendar, Globe } from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    {
      icon: MessageCircle,
      title: 'Personal Consultancies',
      description: 'One-on-one sessions with expert mental health professionals, available both online and offline.',
      features: ['Personalized assessment', 'Flexible scheduling', 'Professional guidance', 'Progress tracking'],
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      icon: User,
      title: 'Expert Sessions',
      description: 'Interactive sessions with certified instructors covering various aspects of mental wellness.',
      features: ['Group sessions', 'Expert-led workshops', 'Skill development', 'Practical techniques'],
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      icon: Users,
      title: 'Personal Instructors',
      description: 'Dedicated instructors for personalized guidance and support throughout your journey.',
      features: ['Dedicated support', 'Customized programs', 'Regular check-ins', 'Goal setting'],
      gradient: 'from-green-500 to-teal-500'
    },
    {
      icon: Video,
      title: 'Interactive Communities',
      description: 'Join supportive communities where you can share experiences and connect with others.',
      features: ['Peer support', 'Discussion forums', 'Shared experiences', 'Safe environment'],
      gradient: 'from-orange-500 to-red-500'
    },
    {
      icon: Globe,
      title: 'Online Sessions',
      description: 'Convenient online sessions that fit your schedule, accessible from anywhere.',
      features: ['Video conferencing', 'Screen sharing', 'Digital resources', 'Recording access'],
      gradient: 'from-indigo-500 to-purple-500'
    },
    {
      icon: Calendar,
      title: 'Offline Workshops',
      description: 'In-person workshops and sessions for hands-on learning and deeper connections.',
      features: ['Face-to-face interaction', 'Hands-on activities', 'Group dynamics', 'Immediate feedback'],
      gradient: 'from-pink-500 to-rose-500'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 pt-20">
      {/* Hero Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-8"
          >
            Our Services
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-xl text-gray-700 max-w-4xl mx-auto leading-relaxed"
          >
            Comprehensive mental wellness solutions designed to support your journey towards better mental health 
            through personalized care, expert guidance, and community support.
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden"
              >
                <div className={`h-2 bg-gradient-to-r ${service.gradient}`}></div>
                
                <div className="p-8">
                  <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${service.gradient} flex items-center justify-center mb-6`}>
                    <service.icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">{service.title}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                  
                  <div className="space-y-3">
                    <h4 className="font-semibold text-gray-800">Key Features:</h4>
                    <ul className="space-y-2">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center space-x-2">
                          <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${service.gradient}`}></div>
                          <span className="text-gray-600 text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12"
          >
            How It Works
          </motion.h2>
          
          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: '1',
                title: 'Sign Up',
                description: 'Create your account and complete your profile to get personalized recommendations.'
              },
              {
                step: '2',
                title: 'Choose Service',
                description: 'Select from our range of services based on your needs and preferences.'
              },
              {
                step: '3',
                title: 'Book Session',
                description: 'Schedule your session with available instructors or join community groups.'
              },
              {
                step: '4',
                title: 'Start Journey',
                description: 'Begin your mental wellness journey with ongoing support and guidance.'
              }
            ].map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">
                  {step.step}
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
                
                {index < 3 && (
                  <div className="hidden md:block absolute top-8 left-1/2 transform translate-x-8 w-24 h-px bg-gradient-to-r from-purple-600 to-blue-600"></div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-purple-600 to-blue-600">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-3xl md:text-4xl font-bold text-white mb-6"
          >
            Ready to Transform Your Mental Wellness?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-purple-100 mb-8"
          >
            Join thousands of others who have started their journey towards better mental health with Eternal.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <button className="bg-white text-purple-600 px-8 py-4 rounded-full font-semibold text-lg hover:shadow-lg transition-all duration-200">
              Get Started Today
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-purple-600 transition-all duration-200">
              Learn More
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Services;