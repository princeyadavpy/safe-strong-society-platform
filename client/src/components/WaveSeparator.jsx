import { motion } from 'framer-motion';

const WaveSeparator = ({ flip = false, color = 'blue' }) => {
  const colorClasses = {
    blue: '#3b82f6',
    purple: '#8b5cf6',
    pink: '#ec4899',
    green: '#10b981',
    orange: '#f59e0b',
  };

  const paths = [
    "M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,154.7C960,171,1056,181,1152,165.3C1248,149,1344,107,1392,85.3L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z",
    "M0,192L48,197.3C96,203,192,213,288,197.3C384,181,480,139,576,122.7C672,107,768,117,864,128C960,139,1056,149,1152,138.7C1248,128,1344,96,1392,80L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z",
  ];

  return (
    <div className={`relative w-full ${flip ? 'transform rotate-180' : ''}`}>
      <svg
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        className="w-full h-24 md:h-32"
      >
        <defs>
          <linearGradient id={`waveGradient-${color}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={colorClasses[color]} stopOpacity="0.3" />
            <stop offset="50%" stopColor={colorClasses[color]} stopOpacity="0.2" />
            <stop offset="100%" stopColor={colorClasses[color]} stopOpacity="0.1" />
          </linearGradient>
        </defs>
        <motion.path
          fill={`url(#waveGradient-${color})`}
          d={paths[0]}
          animate={{
            d: [paths[0], paths[1], paths[0]],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </svg>
    </div>
  );
};

export default WaveSeparator;

