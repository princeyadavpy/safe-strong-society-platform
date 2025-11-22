const ChildProtection = ({ className = "w-full h-full" }) => {
  return (
    <svg viewBox="0 0 500 500" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Background gradient */}
      <defs>
        <linearGradient id="bgGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFE8D6" />
          <stop offset="50%" stopColor="#FFD4A3" />
          <stop offset="100%" stopColor="#FFBF69" />
        </linearGradient>
        <linearGradient id="shieldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FF7F11" />
          <stop offset="50%" stopColor="#FF9F1C" />
          <stop offset="100%" stopColor="#FFBF69" />
        </linearGradient>
        <linearGradient id="bookGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0077B6" />
          <stop offset="100%" stopColor="#00B4D8" />
        </linearGradient>
      </defs>
      
      <rect width="500" height="500" fill="url(#bgGradient)" />

      {/* Breaking chains - left side */}
      <g transform="translate(100, 200)">
        {/* Chain links breaking */}
        <ellipse cx="0" cy="0" rx="25" ry="15" fill="#654321" opacity="0.6" />
        <ellipse cx="0" cy="0" rx="20" ry="12" fill="#8B4513" opacity="0.4" />
        <ellipse cx="30" cy="0" rx="25" ry="15" fill="#654321" opacity="0.6" />
        <ellipse cx="30" cy="0" rx="20" ry="12" fill="#8B4513" opacity="0.4" />
        {/* Broken link */}
        <path d="M15 0 L15 -20 M15 0 L15 20" stroke="#E76F51" strokeWidth="4" strokeLinecap="round" />
        <circle cx="15" cy="0" r="3" fill="#E76F51" />
        
        {/* Work tools falling away */}
        <g transform="translate(0, 30)">
          <rect x="-8" y="-5" width="16" height="10" rx="2" fill="#808080" opacity="0.5" />
          <rect x="-6" y="-3" width="12" height="6" rx="1" fill="#A0A0A0" opacity="0.5" />
        </g>
      </g>

      {/* Central child figure - reaching upward */}
      <g transform="translate(250, 300)">
        {/* Head */}
        <circle cx="0" cy="-80" r="30" fill="#F4D1AE" />
        
        {/* Hair - styled nicely */}
        <path
          d="M-30 -80 Q-32 -95 -22 -102 Q-12 -108 -2 -105 Q8 -108 18 -102 Q28 -95 30 -80"
          fill="#8B4513"
        />
        {/* Hair details */}
        <path
          d="M-20 -90 Q-15 -95 -10 -90 Q-5 -95 0 -90 Q5 -95 10 -90 Q15 -95 20 -90"
          stroke="#654321"
          strokeWidth="1.5"
          fill="none"
        />
        
        {/* Body - school uniform */}
        <rect x="-20" y="-50" width="40" height="50" rx="3" fill="#0077B6" />
        {/* White shirt collar */}
        <path
          d="M-20 -50 L-15 -45 L15 -45 L20 -50"
          fill="white"
        />
        {/* Tie */}
        <path
          d="M-3 -45 L-3 -20 L3 -20 L3 -45"
          fill="#FF7F11"
        />
        <path
          d="M-5 -20 L-3 -15 L3 -15 L5 -20"
          fill="#FF7F11"
        />
        
        {/* Arms reaching upward */}
        <path
          d="M-20 -40 Q-25 -60 -30 -80 Q-25 -90 -20 -85"
          stroke="#F4D1AE"
          strokeWidth="6"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M20 -40 Q25 -60 30 -80 Q25 -90 20 -85"
          stroke="#F4D1AE"
          strokeWidth="6"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="-25" cy="-87" r="7" fill="#F4D1AE" />
        <circle cx="25" cy="-87" r="7" fill="#F4D1AE" />
        
        {/* Legs */}
        <rect x="-12" y="0" width="8" height="35" rx="2" fill="#023E8A" />
        <rect x="4" y="0" width="8" height="35" rx="2" fill="#023E8A" />
        
        {/* Shoes */}
        <ellipse cx="-8" cy="38" rx="6" ry="4" fill="#654321" />
        <ellipse cx="8" cy="38" rx="6" ry="4" fill="#654321" />
        
        {/* Face - hopeful, determined expression */}
        <circle cx="-10" cy="-85" r="3" fill="#023E8A" />
        <circle cx="10" cy="-85" r="3" fill="#023E8A" />
        {/* Determined eyebrows */}
        <path
          d="M-15 -90 Q-10 -92 -8 -90"
          stroke="#023E8A"
          strokeWidth="2"
          fill="none"
        />
        <path
          d="M8 -90 Q10 -92 15 -90"
          stroke="#023E8A"
          strokeWidth="2"
          fill="none"
        />
        {/* Hopeful smile */}
        <path
          d="M-10 -75 Q0 -70 10 -75"
          stroke="#023E8A"
          strokeWidth="2.5"
          fill="none"
        />
      </g>

      {/* Books and education symbols - top right, child reaching for them */}
      <g transform="translate(350, 80)">
        {/* Stack of books */}
        <rect x="0" y="0" width="50" height="35" rx="2" fill="url(#bookGradient)" />
        <rect x="5" y="5" width="40" height="3" fill="white" opacity="0.6" />
        <rect x="5" y="10" width="40" height="3" fill="white" opacity="0.6" />
        
        <rect x="5" y="40" width="50" height="35" rx="2" fill="#00B4D8" />
        <rect x="10" y="45" width="40" height="3" fill="white" opacity="0.6" />
        <rect x="10" y="50" width="40" height="3" fill="white" opacity="0.6" />
        
        <rect x="10" y="80" width="50" height="35" rx="2" fill="#0096C7" />
        <rect x="15" y="85" width="40" height="3" fill="white" opacity="0.6" />
        <rect x="15" y="90" width="40" height="3" fill="white" opacity="0.6" />
        
        {/* Sparkles around books */}
        {[
          { x: -15, y: 20, r: 4 },
          { x: 70, y: 30, r: 3 },
          { x: 75, y: 60, r: 5 },
          { x: -10, y: 70, r: 3 },
        ].map((sparkle, i) => (
          <g key={i} transform={`translate(${sparkle.x}, ${sparkle.y})`}>
            <path
              d="M0 -4 L2 -1 L4 0 L2 1 L0 4 L-2 1 L-4 0 L-2 -1 Z"
              fill="#FFD700"
              opacity="0.8"
            />
          </g>
        ))}
      </g>

      {/* Protective shield around child */}
      <g transform="translate(250, 250)">
        {/* Large protective shield */}
        <path
          d="M0 -150 Q-80 -120 -120 -50 Q-120 20 -80 80 Q-40 120 0 140 Q40 120 80 80 Q120 20 120 -50 Q80 -120 0 -150 Z"
          fill="url(#shieldGradient)"
          opacity="0.2"
          stroke="#FF7F11"
          strokeWidth="3"
        />
        
        {/* Shield pattern */}
        <path
          d="M0 -150 Q-60 -130 -90 -70 Q-90 -20 -60 30 Q-30 70 0 90 Q30 70 60 30 Q90 -20 90 -70 Q60 -130 0 -150 Z"
          fill="none"
          stroke="#FF9F1C"
          strokeWidth="2"
          opacity="0.4"
        />
        
        {/* Shield symbol - checkmark */}
        <path
          d="M-30 -50 L-10 -30 L30 -70"
          stroke="#FF7F11"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          opacity="0.6"
        />
      </g>

      {/* School building in background */}
      <g transform="translate(250, 150)" opacity="0.3">
        {/* Building structure */}
        <rect x="-60" y="-40" width="120" height="80" fill="#0077B6" />
        {/* Roof */}
        <path
          d="M-70 -40 L0 -60 L70 -40"
          fill="#E76F51"
        />
        {/* Door */}
        <rect x="-15" y="0" width="30" height="40" fill="#654321" />
        <circle cx="5" cy="20" r="2" fill="#FFD700" />
        {/* Windows */}
        <rect x="-45" y="-20" width="20" height="20" fill="#CAF0F8" />
        <rect x="25" y="-20" width="20" height="20" fill="#CAF0F8" />
        {/* Window crosses */}
        <line x1="-35" y1="-20" x2="-35" y2="0" stroke="#0077B6" strokeWidth="2" />
        <line x1="-45" y1="-10" x2="-25" y2="-10" stroke="#0077B6" strokeWidth="2" />
        <line x1="35" y1="-20" x2="35" y2="0" stroke="#0077B6" strokeWidth="2" />
        <line x1="25" y1="-10" x2="45" y2="-10" stroke="#0077B6" strokeWidth="2" />
        {/* Bell on roof */}
        <circle cx="0" cy="-50" r="8" fill="#FFD700" />
        <path
          d="M0 -58 L0 -62 M-3 -60 L3 -60"
          stroke="#FF9F1C"
          strokeWidth="2"
        />
      </g>

      {/* Rays of hope/light */}
      <g opacity="0.4">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => {
          const rad = (angle * Math.PI) / 180;
          const x1 = 250 + Math.cos(rad) * 180;
          const y1 = 150 + Math.sin(rad) * 180;
          const x2 = 250 + Math.cos(rad) * 220;
          const y2 = 150 + Math.sin(rad) * 220;
          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="#FFD700"
              strokeWidth="2"
              strokeLinecap="round"
            />
          );
        })}
      </g>

      {/* Decorative elements - flowers/plants (growth, hope) */}
      <g transform="translate(80, 400)" opacity="0.6">
        {/* Flower */}
        <circle cx="0" cy="0" r="8" fill="#FF7F11" />
        <circle cx="0" cy="0" r="4" fill="#FFD700" />
        <ellipse cx="-12" cy="0" rx="6" ry="4" fill="#FF9F1C" />
        <ellipse cx="12" cy="0" rx="6" ry="4" fill="#FF9F1C" />
        <ellipse cx="0" cy="-12" rx="4" ry="6" fill="#FF9F1C" />
        <ellipse cx="0" cy="12" rx="4" ry="6" fill="#FF9F1C" />
        <rect x="-2" y="8" width="4" height="15" fill="#10B981" />
      </g>

      <g transform="translate(420, 400)" opacity="0.6">
        {/* Another flower */}
        <circle cx="0" cy="0" r="8" fill="#FF7F11" />
        <circle cx="0" cy="0" r="4" fill="#FFD700" />
        <ellipse cx="-12" cy="0" rx="6" ry="4" fill="#FF9F1C" />
        <ellipse cx="12" cy="0" rx="6" ry="4" fill="#FF9F1C" />
        <ellipse cx="0" cy="-12" rx="4" ry="6" fill="#FF9F1C" />
        <ellipse cx="0" cy="12" rx="4" ry="6" fill="#FF9F1C" />
        <rect x="-2" y="8" width="4" height="15" fill="#10B981" />
      </g>

      {/* Text elements */}
      <text
        x="250"
        y="450"
        fontSize="24"
        fill="#E76F51"
        textAnchor="middle"
        fontWeight="bold"
        fontFamily="Arial, sans-serif"
        opacity="0.7"
      >
        Education • Freedom • Hope
      </text>
    </svg>
  );
};

export default ChildProtection;
