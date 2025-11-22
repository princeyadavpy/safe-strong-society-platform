const YouthLearning = ({ className = "w-full h-full" }) => {
  return (
    <svg viewBox="0 0 500 500" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Dark starry night background */}
      <rect width="500" height="500" fill="#023E8A" />
      
      {/* Many small stars scattered across */}
      {Array.from({ length: 80 }).map((_, i) => {
        const x = (i * 47 + 23) % 500;
        const y = (i * 73 + 37) % 500;
        const size = Math.random() * 2 + 1;
        return (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={size}
            fill="#CAF0F8"
            opacity={0.4 + Math.random() * 0.6}
          />
        );
      })}

      {/* Large organic flowing shapes - light blue */}
      <path
        d="M-50 180 Q50 120 150 180 Q250 240 350 180 Q400 160 550 180"
        fill="#00B4D8"
        opacity="0.25"
      />
      <path
        d="M-30 220 Q80 180 180 220 Q280 260 380 220 Q430 200 530 220"
        fill="#0096C7"
        opacity="0.2"
      />
      
      {/* Lower organic shapes - leaves/foliage */}
      <path
        d="M0 380 Q50 360 100 380 Q150 400 200 380 Q250 360 300 380 Q350 400 400 380 Q450 360 500 380"
        fill="#00B4D8"
        opacity="0.3"
      />
      <ellipse cx="80" cy="420" rx="50" ry="30" fill="#00B4D8" opacity="0.25" />
      <ellipse cx="420" cy="420" rx="50" ry="30" fill="#00B4D8" opacity="0.25" />
      <ellipse cx="120" cy="450" rx="40" ry="25" fill="#0096C7" opacity="0.2" />
      <ellipse cx="380" cy="450" rx="40" ry="25" fill="#0096C7" opacity="0.2" />

      {/* Small decorative geometric shapes */}
      <g opacity="0.4">
        <circle cx="60" cy="430" r="6" fill="#FF9F1C" />
        <rect x="57" y="427" width="6" height="6" rx="1" fill="white" />
        <polygon points="440,425 448,420 456,425 448,430" fill="#00B4D8" />
        <circle cx="70" cy="460" r="5" fill="white" />
        <rect x="430" y="455" width="8" height="8" rx="1" fill="#FF9F1C" />
      </g>

      {/* Leftmost Character (Female) - Waving */}
      <g transform="translate(130, 280)">
        {/* Head */}
        <circle cx="0" cy="-50" r="28" fill="#F4D1AE" />
        
        {/* Hair - medium brown, shoulder length with side part and small ponytail */}
        <path
          d="M-28 -50 Q-30 -65 -20 -72 Q-10 -78 0 -75 Q10 -78 20 -72 Q30 -65 28 -50"
          fill="#8B4513"
        />
        {/* Side part */}
        <line x1="0" y1="-78" x2="0" y2="-50" stroke="#654321" strokeWidth="1" />
        {/* Ponytail/bun on right side */}
        <circle cx="18" cy="-65" r="10" fill="#8B4513" />
        <circle cx="18" cy="-65" r="6" fill="#FF9F1C" />
        
        {/* Body - red sleeveless crop top */}
        <rect x="-22" y="-22" width="44" height="20" rx="3" fill="#E63946" />
        
        {/* Yellow high-waisted skirt */}
        <path
          d="M-22 -2 L-22 35 L22 35 L22 -2 Q22 -7 17 -7 L-17 -7 Q-22 -7 -22 -2 Z"
          fill="#FFD700"
        />
        
        {/* Left arm raised high, waving */}
        <path
          d="M-22 -15 Q-45 -5 -50 15 Q-45 25 -35 20 Q-30 15 -25 10"
          stroke="#F4D1AE"
          strokeWidth="7"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="-38" cy="17" r="8" fill="#F4D1AE" />
        {/* Waving hand - open palm, fingers spread */}
        <g transform="translate(-38, 17)">
          <line x1="-6" y1="-4" x2="-6" y2="4" stroke="#F4D1AE" strokeWidth="2" />
          <line x1="-3" y1="-5" x2="-3" y2="5" stroke="#F4D1AE" strokeWidth="2" />
          <line x1="0" y1="-5" x2="0" y2="5" stroke="#F4D1AE" strokeWidth="2" />
          <line x1="3" y1="-4" x2="3" y2="4" stroke="#F4D1AE" strokeWidth="2" />
          <line x1="6" y1="-3" x2="6" y2="3" stroke="#F4D1AE" strokeWidth="2" />
        </g>
        
        {/* Right arm around middle character */}
        <path
          d="M22 -15 Q42 -5 52 15 Q47 25 37 20 Q32 15 27 10"
          stroke="#F4D1AE"
          strokeWidth="7"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="47" cy="17" r="8" fill="#F4D1AE" />
        
        {/* Face - very happy, open-mouthed smile */}
        <circle cx="-10" cy="-55" r="3" fill="#023E8A" />
        <circle cx="10" cy="-55" r="3" fill="#023E8A" />
        {/* Wide open smile with teeth */}
        <path
          d="M-18 -40 Q0 -35 18 -40"
          stroke="#023E8A"
          strokeWidth="2.5"
          fill="none"
        />
        <rect x="-12" y="-42" width="24" height="10" rx="3" fill="white" />
        <line x1="-8" y1="-40" x2="-8" y2="-32" stroke="#023E8A" strokeWidth="1" />
        <line x1="0" y1="-40" x2="0" y2="-32" stroke="#023E8A" strokeWidth="1" />
        <line x1="8" y1="-40" x2="8" y2="-32" stroke="#023E8A" strokeWidth="1" />
      </g>

      {/* Middle Character (Female) - Embracing both */}
      <g transform="translate(250, 280)">
        {/* Head */}
        <circle cx="0" cy="-50" r="28" fill="#F4D1AE" />
        
        {/* Hair - medium brown, shoulder length, side part, slightly wavy ends */}
        <path
          d="M-28 -50 Q-30 -65 -20 -72 Q-10 -78 0 -75 Q10 -78 20 -72 Q30 -65 28 -50"
          fill="#8B4513"
        />
        <line x1="0" y1="-78" x2="0" y2="-50" stroke="#654321" strokeWidth="1" />
        {/* Wavy ends */}
        <path
          d="M-20 -50 Q-18 -45 -20 -40 Q-18 -35 -20 -30"
          stroke="#8B4513"
          strokeWidth="2"
          fill="none"
        />
        <path
          d="M20 -50 Q22 -45 20 -40 Q22 -35 20 -30"
          stroke="#8B4513"
          strokeWidth="2"
          fill="none"
        />
        
        {/* Body - bright yellow long-sleeved jacket/cardigan */}
        <rect x="-25" y="-22" width="50" height="45" rx="4" fill="#FFD700" />
        {/* White t-shirt underneath */}
        <rect x="-20" y="-18" width="40" height="35" rx="3" fill="white" />
        
        {/* Light blue pants/jeans */}
        <path
          d="M-18 23 L-18 38 L18 38 L18 23"
          fill="#00B4D8"
        />
        
        {/* Both arms around others */}
        <path
          d="M-25 -15 Q-50 -5 -60 15 Q-55 25 -45 20 Q-40 15 -35 10"
          stroke="#F4D1AE"
          strokeWidth="7"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M25 -15 Q50 -5 60 15 Q55 25 45 20 Q40 15 35 10"
          stroke="#F4D1AE"
          strokeWidth="7"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="-55" cy="17" r="8" fill="#F4D1AE" />
        <circle cx="55" cy="17" r="8" fill="#F4D1AE" />
        
        {/* Face - very happy, open-mouthed smile */}
        <circle cx="-10" cy="-55" r="3" fill="#023E8A" />
        <circle cx="10" cy="-55" r="3" fill="#023E8A" />
        <path
          d="M-18 -40 Q0 -35 18 -40"
          stroke="#023E8A"
          strokeWidth="2.5"
          fill="none"
        />
        <rect x="-12" y="-42" width="24" height="10" rx="3" fill="white" />
        <line x1="-8" y1="-40" x2="-8" y2="-32" stroke="#023E8A" strokeWidth="1" />
        <line x1="0" y1="-40" x2="0" y2="-32" stroke="#023E8A" strokeWidth="1" />
        <line x1="8" y1="-40" x2="8" y2="-32" stroke="#023E8A" strokeWidth="1" />
      </g>

      {/* Rightmost Character (Male) - Thumbs up */}
      <g transform="translate(370, 280)">
        {/* Head */}
        <circle cx="0" cy="-50" r="28" fill="#F4D1AE" />
        
        {/* Hair - short light brown with slight fringe */}
        <path
          d="M-28 -50 Q-28 -65 -18 -70 Q-8 -75 0 -72 Q8 -75 18 -70 Q28 -65 28 -50"
          fill="#A0522D"
        />
        <rect x="-25" y="-72" width="50" height="8" rx="4" fill="#A0522D" />
        {/* Fringe */}
        <path
          d="M-15 -72 Q-10 -68 -5 -72 Q0 -68 5 -72 Q10 -68 15 -72"
          fill="#A0522D"
        />
        
        {/* Body - dark teal/blue short-sleeved t-shirt */}
        <rect x="-22" y="-22" width="44" height="35" rx="3" fill="#0077B6" />
        
        {/* Red shorts */}
        <path
          d="M-15 13 L-15 38 L15 38 L15 13 Q15 8 10 8 L-10 8 Q-15 8 -15 13 Z"
          fill="#E63946"
        />
        
        {/* Left arm around middle character */}
        <path
          d="M-22 -15 Q-42 -5 -52 15 Q-47 25 -37 20 Q-32 15 -27 10"
          stroke="#F4D1AE"
          strokeWidth="7"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="-47" cy="17" r="8" fill="#F4D1AE" />
        
        {/* Right arm - bent at elbow, thumbs up gesture */}
        <path
          d="M22 -15 Q42 -5 52 15 Q47 25 37 20 Q32 15 27 10"
          stroke="#F4D1AE"
          strokeWidth="7"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="47" cy="17" r="8" fill="#F4D1AE" />
        {/* Thumb pointing up */}
        <g transform="translate(47, 10)">
          <path
            d="M0 0 L0 -18 Q0 -23 5 -23 L8 -23 Q13 -23 13 -18 L13 0"
            fill="#F4D1AE"
          />
          <circle cx="8" cy="-12" r="3" fill="#023E8A" />
        </g>
        
        {/* Face - gentle, closed-mouth smile */}
        <circle cx="-10" cy="-55" r="3" fill="#023E8A" />
        <circle cx="10" cy="-55" r="3" fill="#023E8A" />
        <path
          d="M-10 -42 Q0 -40 10 -42"
          stroke="#023E8A"
          strokeWidth="2"
          fill="none"
        />
      </g>
    </svg>
  );
};

export default YouthLearning;
