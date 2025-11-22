const WomanShield = ({ className = "w-full h-full" }) => {
  return (
    <svg viewBox="0 0 500 500" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Background organic shapes */}
      <path
        d="M50 200 Q100 150 150 200 T250 200 T350 200 T450 200"
        fill="#FDE4F2"
        opacity="0.6"
      />
      <path
        d="M100 350 Q150 300 200 350 T300 350 T400 350"
        fill="#FDE4F2"
        opacity="0.4"
      />
      
      {/* Handprints in background */}
      <g opacity="0.3">
        <path
          d="M80 100 Q85 90 90 100 Q95 110 90 120 Q85 130 80 120 Q75 110 80 100 M85 120 L90 140 L80 140 Z"
          fill="#F72585"
        />
        <path
          d="M420 120 Q425 110 430 120 Q435 130 430 140 Q425 150 420 140 Q415 130 420 120 M425 140 L430 160 L420 160 Z"
          fill="#F72585"
        />
      </g>

      {/* Pink ribbon wrapping around */}
      <path
        d="M0 250 Q100 200 200 250 Q300 300 400 250 Q450 230 500 250"
        stroke="#F72585"
        strokeWidth="25"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M0 250 Q100 200 200 250 Q300 300 400 250 Q450 230 500 250"
        stroke="#B5179E"
        strokeWidth="20"
        fill="none"
        strokeLinecap="round"
        opacity="0.7"
      />

      {/* Crown icon above ribbon */}
      <g transform="translate(150, 180)">
        <path
          d="M0 20 L10 0 L20 5 L30 0 L40 20 L35 25 L30 20 L20 30 L10 20 L5 25 Z"
          fill="#FFD700"
        />
      </g>

      {/* Speech bubble with exclamation */}
      <g transform="translate(320, 150)">
        <ellipse cx="0" cy="0" rx="30" ry="25" fill="#00B4D8" />
        <path d="M-10 0 L0 -8 L10 0 M0 -8 L0 5" stroke="white" strokeWidth="3" strokeLinecap="round" />
        <path d="M0 25 L-5 35 L5 35 Z" fill="#00B4D8" />
      </g>

      {/* Central woman figure */}
      <g transform="translate(250, 250)">
        {/* Head */}
        <circle cx="0" cy="-80" r="35" fill="#D4A574" />
        
        {/* Hair */}
        <path
          d="M-35 -80 Q-40 -100 -30 -110 Q-20 -115 -10 -110 Q0 -105 10 -110 Q20 -115 30 -110 Q40 -100 35 -80 Q35 -70 30 -60 Q25 -50 20 -55 Q15 -60 10 -58 Q5 -56 0 -58 Q-5 -56 -10 -58 Q-15 -60 -20 -55 Q-25 -50 -30 -60 Q-35 -70 -35 -80 Z"
          fill="#8B4513"
        />
        
        {/* Body - Purple dress */}
        <path
          d="M-30 -45 L-30 40 L30 40 L30 -45 Q30 -50 25 -50 L-25 -50 Q-30 -50 -30 -45 Z"
          fill="#7209B7"
        />
        
        {/* White collar */}
        <path
          d="M-25 -45 L-25 -35 L25 -35 L25 -45 Q25 -50 20 -50 L-20 -50 Q-25 -50 -25 -45 Z"
          fill="white"
        />
        
        {/* Yellow trim on sleeves */}
        <rect x="-35" y="-30" width="10" height="20" rx="5" fill="#FFD700" />
        <rect x="25" y="-30" width="10" height="20" rx="5" fill="#FFD700" />
        
        {/* Yellow trim on hem */}
        <rect x="-30" y="35" width="60" height="8" fill="#FFD700" />
        
        {/* Arms crossed - protective posture */}
        <path
          d="M-30 -20 Q-50 -10 -55 10 Q-50 20 -40 15 Q-35 10 -30 5"
          stroke="#D4A574"
          strokeWidth="8"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M30 -20 Q50 -10 55 10 Q50 20 40 15 Q35 10 30 5"
          stroke="#D4A574"
          strokeWidth="8"
          strokeLinecap="round"
          fill="none"
        />
        
        {/* Hands on shoulders */}
        <circle cx="-45" cy="8" r="8" fill="#D4A574" />
        <circle cx="45" cy="8" r="8" fill="#D4A574" />
        
        {/* Facial features - concerned expression */}
        <path
          d="M-12 -85 Q-8 -88 -4 -85"
          stroke="#3A0CA3"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M4 -85 Q8 -88 12 -85"
          stroke="#3A0CA3"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M-5 -75 Q0 -70 5 -75"
          stroke="#3A0CA3"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>

      {/* Female gender symbols */}
      <g opacity="0.4">
        <circle cx="100" cy="380" r="15" fill="#F72585" />
        <path
          d="M100 365 L100 395 M85 375 L115 375"
          stroke="#F72585"
          strokeWidth="3"
        />
        <path
          d="M100 380 L100 395 M100 395 L85 410 M100 395 L115 410"
          stroke="#F72585"
          strokeWidth="3"
          strokeLinecap="round"
        />
        
        <circle cx="400" cy="380" r="15" fill="#F72585" />
        <path
          d="M400 365 L400 395 M385 375 L415 375"
          stroke="#F72585"
          strokeWidth="3"
        />
        <path
          d="M400 380 L400 395 M400 395 L385 410 M400 395 L415 410"
          stroke="#F72585"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </g>

      {/* Decorative stars */}
      <g opacity="0.5">
        {[
          { x: 60, y: 80 },
          { x: 440, y: 100 },
          { x: 80, y: 300 },
          { x: 420, y: 320 },
        ].map((star, i) => (
          <g key={i} transform={`translate(${star.x}, ${star.y})`}>
            <path
              d="M0 -8 L2 -2 L8 -2 L3 1 L5 7 L0 4 L-5 7 L-3 1 L-8 -2 L-2 -2 Z"
              fill="#FFD700"
            />
          </g>
        ))}
      </g>

      {/* Small flower on ribbon */}
      <g transform="translate(80, 240)">
        <circle cx="0" cy="0" r="8" fill="#FFD700" />
        <circle cx="0" cy="0" r="4" fill="white" />
        <ellipse cx="-12" cy="0" rx="6" ry="4" fill="#00B4D8" />
        <ellipse cx="12" cy="0" rx="6" ry="4" fill="#00B4D8" />
        <ellipse cx="0" cy="-12" rx="4" ry="6" fill="#00B4D8" />
        <ellipse cx="0" cy="12" rx="4" ry="6" fill="#00B4D8" />
      </g>
    </svg>
  );
};

export default WomanShield;
