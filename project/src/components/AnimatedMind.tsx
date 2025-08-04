import React from 'react';
import { motion } from 'framer-motion';

const AnimatedMind: React.FC = () => {
  return (
    <div className="relative w-80 h-80 mx-auto">
      {/* Main Infinity Symbol */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
      >
        <svg width="300" height="150" viewBox="0 0 300 150" className="overflow-visible">
          {/* Primary Infinity Path */}
          <motion.path
            d="M50 75 C50 25, 100 25, 150 75 C200 125, 250 125, 250 75 C250 25, 200 25, 150 75 C100 125, 50 125, 50 75 Z"
            fill="none"
            stroke="url(#infinityGradient)"
            strokeWidth="4"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ 
              pathLength: 1, 
              opacity: 1,
              stroke: [
                "url(#infinityGradient)",
                "url(#infinityGradient2)",
                "url(#infinityGradient3)",
                "url(#infinityGradient)"
              ]
            }}
            transition={{ 
              pathLength: { duration: 3, ease: "easeInOut" },
              opacity: { duration: 1, delay: 0.5 },
              stroke: { duration: 6, repeat: Infinity, ease: "easeInOut" }
            }}
          />
          
          {/* Secondary Infinity Path */}
          <motion.path
            d="M60 75 C60 35, 100 35, 150 75 C200 115, 240 115, 240 75 C240 35, 200 35, 150 75 C100 115, 60 115, 60 75 Z"
            fill="none"
            stroke="url(#infinityGradient2)"
            strokeWidth="2"
            opacity="0.7"
            initial={{ pathLength: 0 }}
            animate={{ 
              pathLength: [0, 1, 0],
              opacity: [0, 0.7, 0]
            }}
            transition={{ 
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1
            }}
          />
          
          {/* Tertiary Infinity Path */}
          <motion.path
            d="M70 75 C70 45, 100 45, 150 75 C200 105, 230 105, 230 75 C230 45, 200 45, 150 75 C100 105, 70 105, 70 75 Z"
            fill="none"
            stroke="url(#infinityGradient3)"
            strokeWidth="1.5"
            opacity="0.5"
            initial={{ pathLength: 0 }}
            animate={{ 
              pathLength: [0, 1, 0],
              opacity: [0, 0.5, 0]
            }}
            transition={{ 
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2
            }}
          />
          
          {/* Gradient Definitions */}
          <defs>
            <linearGradient id="infinityGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#667eea" />
              <stop offset="25%" stopColor="#764ba2" />
              <stop offset="50%" stopColor="#f093fb" />
              <stop offset="75%" stopColor="#f5576c" />
              <stop offset="100%" stopColor="#4facfe" />
            </linearGradient>
            <linearGradient id="infinityGradient2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#a8edea" />
              <stop offset="50%" stopColor="#fed6e3" />
              <stop offset="100%" stopColor="#d299c2" />
            </linearGradient>
            <linearGradient id="infinityGradient3" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#ffecd2" />
              <stop offset="50%" stopColor="#fcb69f" />
              <stop offset="100%" stopColor="#667eea" />
            </linearGradient>
          </defs>
        </svg>
      </motion.div>
      
      {/* Orbiting Elements */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-3 h-3 rounded-full"
          style={{
            background: `linear-gradient(45deg, ${
              ['#667eea', '#764ba2', '#f093fb', '#f5576c', '#4facfe', '#a8edea', '#fed6e3', '#d299c2'][i]
            }, ${
              ['#764ba2', '#f093fb', '#f5576c', '#4facfe', '#a8edea', '#fed6e3', '#d299c2', '#667eea'][i]
            })`,
            boxShadow: `0 0 15px ${['#667eea', '#764ba2', '#f093fb', '#f5576c', '#4facfe', '#a8edea', '#fed6e3', '#d299c2'][i]}`
          }}
          animate={{
            rotate: [0, 360],
          }}
          transition={{
            duration: 8 + i * 2,
            repeat: Infinity,
            ease: "linear",
          }}
          transformTemplate={({ rotate }) => {
            const angle = parseFloat(rotate || '0');
            const radius = 140;
            const x = Math.cos((angle * Math.PI) / 180) * radius;
            const y = Math.sin((angle * Math.PI) / 180) * radius * 0.3; // Flatten to infinity shape
            return `translate(${x}px, ${y}px)`;
          }}
        />
      ))}
      
      {/* Central Glow Effect */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        animate={{
          opacity: [0.3, 0.7, 0.3],
          scale: [0.8, 1.2, 0.8],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <div 
          className="w-32 h-16 rounded-full"
          style={{
            background: 'radial-gradient(ellipse, rgba(102, 126, 234, 0.3), rgba(118, 75, 162, 0.2), transparent)',
            filter: 'blur(20px)'
          }}
        />
      </motion.div>
      
      {/* Floating Particles */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={`particle-${i}`}
          className="absolute w-1 h-1 rounded-full opacity-60"
          style={{
            background: ['#667eea', '#764ba2', '#f093fb', '#f5576c', '#4facfe', '#a8edea'][i % 6],
            left: `${20 + (i * 5)}%`,
            top: `${30 + (i % 3 * 20)}%`,
          }}
          animate={{
            y: [-10, 10, -10],
            x: [-5, 5, -5],
            opacity: [0.3, 0.8, 0.3],
            scale: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 3 + (i * 0.5),
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.3,
          }}
        />
      ))}
      
      {/* Infinity Symbol Highlight */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        animate={{
          opacity: [0, 1, 0],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1
        }}
      >
        <div 
          className="text-6xl font-bold text-transparent bg-clip-text"
          style={{
            background: 'linear-gradient(45deg, #667eea, #764ba2, #f093fb)',
            WebkitBackgroundClip: 'text',
            filter: 'drop-shadow(0 0 20px rgba(102, 126, 234, 0.5))'
          }}
        >
          ∞
        </div>
      </motion.div>
    </div>
  );
};

export default AnimatedMind;