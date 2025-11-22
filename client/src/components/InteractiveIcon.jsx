import { motion } from 'framer-motion';
import { useState } from 'react';

const InteractiveIcon = ({ icon, color = 'blue', size = 64, className = '' }) => {
  const [isHovered, setIsHovered] = useState(false);

  const icons = {
    shield: (
      <path
        d="M12 2L4 5V11C4 16.55 7.16 21.74 12 23C16.84 21.74 20 16.55 20 11V5L12 2ZM12 7C13.1 7 14 7.9 14 9C14 10.1 13.1 11 12 11C10.9 11 10 10.1 10 9C10 7.9 10.9 7 12 7ZM12 13C14.67 13 17 14.33 17 16V17H7V16C7 14.33 9.33 13 12 13Z"
        fill="currentColor"
      />
    ),
    heart: (
      <path
        d="M12 21.35L10.55 20.03C5.4 15.36 2 12.28 2 8.5C2 5.42 4.42 3 7.5 3C9.24 3 10.91 3.81 12 5.09C13.09 3.81 14.76 3 16.5 3C19.58 3 22 5.42 22 8.5C22 12.28 18.6 15.36 13.45 20.04L12 21.35Z"
        fill="currentColor"
      />
    ),
    star: (
      <path
        d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
        fill="currentColor"
      />
    ),
    hand: (
      <path
        d="M9 11.24V7.5C9 6.12 10.12 5 11.5 5S14 6.12 14 7.5V11H15V4.5C15 3.12 16.12 2 17.5 2S20 3.12 20 4.5V11H21V5.5C21 4.12 22.12 3 23.5 3S26 4.12 26 5.5V15.5C26 20.19 22.19 24 17.5 24H11C7.69 24 5 21.31 5 18V11.5C5 10.12 6.12 9 7.5 9S9 10.12 9 11.24Z"
        fill="currentColor"
      />
    ),
    lightbulb: (
      <>
        <path
          d="M12 2C8.13 2 5 5.13 5 9C5 11.38 6.19 13.47 8 14.74V17C8 18.1 8.9 19 10 19H14C15.1 19 16 18.1 16 17V14.74C17.81 13.47 19 11.38 19 9C19 5.13 15.87 2 12 2ZM14 21H10V22C10 23.1 10.9 24 12 24C13.1 24 14 23.1 14 22V21Z"
          fill="currentColor"
        />
        <circle cx="12" cy="9" r="1.5" fill="white" />
      </>
    ),
    users: (
      <>
        <path
          d="M16 7C16 9.21 14.21 11 12 11C9.79 11 8 9.21 8 7C8 4.79 9.79 3 12 3C14.21 3 16 4.79 16 7ZM12 14C16.42 14 20 15.79 20 18V20H4V18C4 15.79 7.58 14 12 14Z"
          fill="currentColor"
        />
        <path
          d="M22 9C22 11.21 20.21 13 18 13C15.79 13 14 11.21 14 9C14 6.79 15.79 5 18 5C20.21 5 22 6.79 22 9ZM18 16C19.1 16 20 16.9 20 18V19H16V18C16 16.9 16.9 16 18 16Z"
          fill="currentColor"
        />
        <path
          d="M10 9C10 11.21 8.21 13 6 13C3.79 13 2 11.21 2 9C2 6.79 3.79 5 6 5C8.21 5 10 6.79 10 9ZM6 16C7.1 16 8 16.9 8 18V19H4V18C4 16.9 4.9 16 6 16Z"
          fill="currentColor"
        />
      </>
    ),
  };

  const colorClasses = {
    blue: 'text-blue-500',
    purple: 'text-purple-500',
    pink: 'text-pink-500',
    green: 'text-green-500',
    orange: 'text-orange-500',
    yellow: 'text-yellow-500',
  };

  return (
    <motion.div
      className={`inline-block ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ scale: 1.2, rotate: 5 }}
      whileTap={{ scale: 0.9 }}
    >
      <motion.svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        className={colorClasses[color]}
        animate={{
          rotate: isHovered ? [0, -10, 10, -10, 0] : 0,
          scale: isHovered ? 1.1 : 1,
        }}
        transition={{ duration: 0.5 }}
      >
        {icons[icon] || icons.shield}
      </motion.svg>
    </motion.div>
  );
};

export default InteractiveIcon;

