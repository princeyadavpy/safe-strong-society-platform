import { motion } from 'framer-motion';

const DecorativeSVG = ({ type = 'blob', className = '' }) => {
  const svgTypes = {
    blob: (
      <motion.svg
        viewBox="0 0 200 200"
        className={className}
      >
        <defs>
          <linearGradient id="blobGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.3" />
          </linearGradient>
        </defs>
        <motion.path
          fill="url(#blobGradient)"
          d="M66.1,-58.1C82.8,-42.4,90.8,-21.2,88.1,-1.4C85.4,18.4,72,36.8,55.3,50.1C38.6,63.4,18.6,71.6,-1.2,72.8C-21,74,-42,68.2,-58.7,54.9C-75.4,41.6,-87.8,20.8,-88.4,-0.5C-89,-21.8,-77.8,-43.6,-61.1,-59.3C-44.4,-75,-22.2,-84.6,-1.1,-83.5C20,-82.4,40,-70.6,66.1,-58.1Z"
          transform="translate(100 100)"
          animate={{
            d: [
              "M66.1,-58.1C82.8,-42.4,90.8,-21.2,88.1,-1.4C85.4,18.4,72,36.8,55.3,50.1C38.6,63.4,18.6,71.6,-1.2,72.8C-21,74,-42,68.2,-58.7,54.9C-75.4,41.6,-87.8,20.8,-88.4,-0.5C-89,-21.8,-77.8,-43.6,-61.1,-59.3C-44.4,-75,-22.2,-84.6,-1.1,-83.5C20,-82.4,40,-70.6,66.1,-58.1Z",
              "M70.2,-62.3C88.1,-46.6,96.8,-23.3,94.1,-1.5C91.4,20.3,77.3,40.6,59.4,54.3C41.5,68,19.8,75.1,-0.9,76C-21.6,76.9,-43.2,71.6,-61.1,57.9C-79,44.2,-93.2,22.1,-93.8,-0.3C-94.4,-22.7,-81.4,-45.4,-63.5,-61.1C-45.6,-76.8,-22.8,-85.5,-0.4,-85.1C22,-84.7,44,-75.2,70.2,-62.3Z",
              "M66.1,-58.1C82.8,-42.4,90.8,-21.2,88.1,-1.4C85.4,18.4,72,36.8,55.3,50.1C38.6,63.4,18.6,71.6,-1.2,72.8C-21,74,-42,68.2,-58.7,54.9C-75.4,41.6,-87.8,20.8,-88.4,-0.5C-89,-21.8,-77.8,-43.6,-61.1,-59.3C-44.4,-75,-22.2,-84.6,-1.1,-83.5C20,-82.4,40,-70.6,66.1,-58.1Z",
            ],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </motion.svg>
    ),
    wave: (
      <motion.svg
        viewBox="0 0 1440 320"
        className={className}
        preserveAspectRatio="none"
        initial={{ x: 0 }}
        animate={{ x: [-100, 0, -100] }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        <path
          fill="url(#waveGradient)"
          fillOpacity="0.2"
          d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,154.7C960,171,1056,181,1152,165.3C1248,149,1344,107,1392,85.3L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
        />
        <defs>
          <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="50%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#ec4899" />
          </linearGradient>
        </defs>
      </motion.svg>
    ),
    spiral: (
      <motion.svg
        viewBox="0 0 200 200"
        className={className}
        animate={{ rotate: 360 }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        <path
          d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0"
          fill="none"
          stroke="url(#spiralGradient)"
          strokeWidth="2"
          opacity="0.4"
        />
        <defs>
          <linearGradient id="spiralGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#8b5cf6" />
          </linearGradient>
        </defs>
      </motion.svg>
    ),
    grid: (
      <motion.svg
        viewBox="0 0 100 100"
        className={className}
        animate={{
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <defs>
          <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
            <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#3b82f6" strokeWidth="0.5" opacity="0.3" />
          </pattern>
        </defs>
        <rect width="100" height="100" fill="url(#grid)" />
      </motion.svg>
    ),
  };

  return svgTypes[type] || svgTypes.blob;
};

export default DecorativeSVG;

