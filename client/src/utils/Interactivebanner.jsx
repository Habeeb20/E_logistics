/* eslint-disable no-unused-vars */
import React, { useState } from 'react';

function InteractiveBanner() {
  const [hover, setHover] = useState(false);

  return (
    <div
      className="relative w-full max-w-md mx-auto my-8 bg-app-white/10 rounded-lg p-6 animate-glow"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      {/* SVG: Interactive delivery scene */}
      <svg
        className="w-full h-48"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 300 150"
        fill="none"
      >
        {/* Road */}
        <rect x="0" y="120" width="300" height="30" fill="#E0E0E0" />
        <path d="M0 135 H300" stroke="#333333" strokeWidth="4" strokeDasharray="10,10" className="animate-path" />
        {/* Restaurant */}
        <rect x="20" y="40" width="60" height="60" fill="#333333" rx="5" />
        <path d="M40 60 H60" stroke="#FFC107" strokeWidth="4" />
        {/* Delivery van */}
        <g className={hover ? 'animate-drive-fast' : 'animate-drive'}>
          <rect x="100" y="90" width="60" height="30" fill="#FFC107" rx="5" />
          <circle cx="115" cy="120" r="8" fill="#333333" />
          <circle cx="145" cy="120" r="8" fill="#333333" />
          <rect x="115" y="95" width="30" height="15" fill="#333333" />
        </g>
        {/* Customer */}
        <circle cx="260" cy="80" r="20" fill="#333333" />
        <path d="M255 70 H265 M255 75 H265" stroke="#FFC107" strokeWidth="3" className={hover ? 'animate-bounce' : ''} />
        {/* Sparkles */}
        <path
          d="M80 30 L82 34 L86 34 L82 36 L80 40 L78 36 L74 34 L78 32 Z"
          fill="#FFC107"
          className="animate-sparkle"
          style={{ opacity: 0.7 }}
        />
        <path
          d="M220 30 L222 34 L226 34 L222 36 L220 40 L218 36 L214 34 L218 32 Z"
          fill="#FFC107"
          className="animate-sparkle-delay"
          style={{ opacity: 0.7 }}
        />
      </svg>
      <p className="mt-4 text-app-yellow text-lg font-poppins font-semibold text-center animate-type">
        {hover ? 'Fast Delivery Awaits!' : 'Order, Ride, Deliver!'}
      </p>
    </div>
  );
}

export default InteractiveBanner;