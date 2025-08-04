import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import AnimatedMind from '../components/AnimatedMind';

const Home: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full opacity-10"
            style={{
              background: `radial-gradient(circle, ${['#667eea', '#764ba2', '#f093fb', '#f5576c', '#4facfe', '#a8edea'][i % 6]}, transparent)`,
              width: `${Math.random() * 80 + 40}px`,
              height: `${Math.random() * 80 + 40}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              x: [0, Math.random() * 50 - 25],
              y: [0, Math.random() * 50 - 25],
              scale: [0.8, 1.2, 0.8],
              opacity: [0.05, 0.15, 0.05],
            }}
            transition={{
              duration: Math.random() * 15 + 10,
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 5,
            }}
          />
        ))}
      </div>
      
      {/* Hero Section */}
      <section className="pt-20 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="mb-12"
          >
            <AnimatedMind />
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, scale: 0.3, rotateY: 180 }}
            animate={{ 
              opacity: 1, 
              scale: 1, 
              rotateY: 0,
            }}
            transition={{ 
              duration: 2, 
              delay: 0.5
            }}
            className="text-6xl md:text-8xl font-bold mb-8"
          >
            <motion.span 
              className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
              style={{
                backgroundSize: '300% 300%',
                filter: 'drop-shadow(0 0 30px rgba(147, 51, 234, 0.5))'
              }}
              animate={{
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              Eternal
            </motion.span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1 }}
            className="text-xl md:text-2xl text-gray-200 mb-12 max-w-4xl mx-auto leading-relaxed font-medium drop-shadow-lg"
          >
            Transform your mental wellness journey with personalized sessions, expert consultancies, 
            and a supportive community. Achieve mental fitness through our comprehensive platform 
            designed to nurture your mind, body, and soul.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.5 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <motion.div
              whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(147, 51, 234, 0.4)' }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                to="/signup"
                className="group bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white px-8 py-4 rounded-full font-semibold text-lg shadow-2xl transition-all duration-300 flex items-center space-x-2"
              >
                <span>Start Your Journey</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(255, 255, 255, 0.3)' }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                to="/about"
                className="group border-2 border-gray-300 text-gray-200 px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-purple-600 transition-all duration-300 flex items-center space-x-2 backdrop-blur-sm"
              >
                <Sparkles className="w-5 h-5" />
                <span>Learn More</span>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-slate-800/50 via-purple-800/30 to-slate-800/50 backdrop-blur-sm relative z-10">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-100 mb-6 drop-shadow-lg">
              Why Choose Eternal?
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto drop-shadow-md">
              Our platform combines cutting-edge technology with human expertise to provide 
              unparalleled mental wellness support.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Expert Guidance",
                description: "Connect with certified mental health professionals and experienced instructors for personalized support.",
                icon: "🧠",
                gradient: "from-blue-500/20 to-purple-500/20"
              },
              {
                title: "Flexible Sessions",
                description: "Choose from online or offline sessions that fit your schedule and comfort level.",
                icon: "⏰",
                gradient: "from-purple-500/20 to-pink-500/20"
              },
              {
                title: "Community Support",
                description: "Join interactive communities where you can share experiences and support others on their journey.",
                icon: "👥",
                gradient: "from-indigo-500/20 to-blue-500/20"
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                whileHover={{ 
                  scale: 1.05, 
                  boxShadow: '0 25px 50px rgba(0,0,0,0.2)',
                  y: -10
                }}
                className={`bg-gradient-to-br ${feature.gradient} backdrop-blur-sm rounded-xl p-8 hover:bg-white/5 transition-all duration-300 border border-gray-600/30`}
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-gray-100 mb-4">{feature.title}</h3>
                <p className="text-gray-300">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Founders Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            whileHover={{ scale: 1.02 }}
            className="bg-gradient-to-r from-slate-800/40 via-purple-800/30 to-slate-800/40 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-gray-600/30"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-100 mb-8 drop-shadow-lg">Meet Our Team</h2>
            <div className="space-y-4 text-gray-200">
              <p className="text-xl">
                <span className="font-semibold text-gray-100">Founder:</span> Sai Vivash
              </p>
              <p className="text-xl">
                <span className="font-semibold text-gray-100">Co-Founders:</span> Maulya & Aniket
              </p>
            </div>
            <p className="text-gray-300 mt-6 max-w-2xl mx-auto drop-shadow-md">
              Together, we're committed to making mental wellness accessible, engaging, 
              and transformative for everyone.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;