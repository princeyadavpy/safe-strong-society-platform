import { motion } from 'framer-motion';
import { useState } from 'react';

const AnimatedHelplineCard = ({ number, name, description, color = 'blue', delay = 0 }) => {
  const [isHovered, setIsHovered] = useState(false);

  const colorClasses = {
    blue: 'from-blue-500 to-cyan-500',
    pink: 'from-pink-500 to-rose-500',
    orange: 'from-orange-500 to-yellow-500',
    green: 'from-green-500 to-emerald-500',
    purple: 'from-purple-500 to-indigo-500',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      whileHover={{ scale: 1.05, y: -10 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="relative bg-white/90 p-6 rounded-2xl shadow-lg overflow-hidden cursor-pointer"
    >
      {/* Animated background gradient */}
      <motion.div
        className={`absolute inset-0 bg-gradient-to-r ${colorClasses[color]} opacity-0 group-hover:opacity-10`}
        animate={{
          opacity: isHovered ? 0.1 : 0,
        }}
        transition={{ duration: 0.3 }}
      />

      {/* Pulsing ring animation */}
      <motion.div
        className={`absolute top-1/2 left-1/2 w-32 h-32 rounded-full border-2 border-${color}-300`}
        style={{ x: '-50%', y: '-50%' }}
        animate={{
          scale: isHovered ? [1, 1.5, 1] : 1,
          opacity: isHovered ? [0.5, 0, 0.5] : 0,
        }}
        transition={{
          duration: 2,
          repeat: isHovered ? Infinity : 0,
        }}
      />

      {/* Phone icon SVG */}
      <motion.svg
        className="absolute top-4 right-4 w-12 h-12 opacity-20"
        viewBox="0 0 24 24"
        fill="none"
        animate={{
          rotate: isHovered ? [0, 10, -10, 0] : 0,
        }}
        transition={{ duration: 0.5 }}
      >
        <path
          d="M6.62 10.79C8.06 13.62 10.38 15.93 13.21 17.38L15.41 15.18C15.68 14.91 16.08 14.82 16.43 14.94C17.55 15.31 18.76 15.51 20 15.51C20.55 15.51 21 15.96 21 16.51V20C21 20.55 20.55 21 20 21C10.61 21 3 13.39 3 4C3 3.45 3.45 3 4 3H7.5C8.05 3 8.5 3.45 8.5 4C8.5 5.25 8.7 6.45 9.07 7.57C9.18 7.92 9.1 8.31 8.82 8.59L6.62 10.79Z"
          fill={`url(#phoneGradient-${color})`}
        />
        <defs>
          <linearGradient id={`phoneGradient-${color}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={`var(--color-${color}-500)`} />
            <stop offset="100%" stopColor={`var(--color-${color}-600)`} />
          </linearGradient>
        </defs>
      </motion.svg>

      <div className="relative z-10">
        <motion.div
          className={`text-4xl font-bold mb-3 bg-gradient-to-r ${colorClasses[color]} bg-clip-text text-transparent`}
          animate={{
            scale: isHovered ? [1, 1.1, 1] : 1,
          }}
          transition={{ duration: 0.5 }}
        >
          {number}
        </motion.div>
        <div className="font-bold text-gray-800 mb-2 text-lg">{name}</div>
        <div className="text-sm text-gray-600 leading-relaxed">{description}</div>
      </div>

      {/* Decorative dots */}
      <div className="absolute bottom-4 left-4 flex space-x-1">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className={`w-2 h-2 rounded-full bg-gradient-to-r ${colorClasses[color]}`}
            animate={{
              scale: isHovered ? [1, 1.5, 1] : 1,
              opacity: isHovered ? [0.5, 1, 0.5] : 0.5,
            }}
            transition={{
              duration: 1,
              repeat: isHovered ? Infinity : 0,
              delay: i * 0.2,
            }}
          />
        ))}
      </div>
    </motion.div>
  );
};

export default AnimatedHelplineCard;

