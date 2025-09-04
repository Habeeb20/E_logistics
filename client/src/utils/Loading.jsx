import  { useState, useEffect } from 'react';

function Loading() {
  const messages = [
    'Delivering Your Order...',
    'Preparing Your Meal...',
    'On the Way...',
    'Almost There...',
  ];
  const [currentMessage, setCurrentMessage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentMessage((prev) => (prev + 1) % messages.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gradient-to-b from-app-dark-gray/70 to-app-dark-gray/90 backdrop-blur-md z-50">
      <div className="flex flex-col items-center animate-glow">
        {/* SVG: Animated scooter with orbiting delivery van */}
        <svg
          className="h-24 w-24"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 120 120"
          fill="none"
        >
          {/* Delivery path */}
          <path
            d="M20 100 Q50 80 100 100"
            stroke="#E0E0E0"
            strokeWidth="4"
            strokeDasharray="5,5"
            fill="none"
            className="animate-path"
          />
          {/* Scooter group with movement */}
          <g className="animate-along-path">
            {/* Scooter body */}
            <path
              d="M40 90 L50 70 H70 L80 90 M50 70 L50 60 H70 L70 70"
              stroke="#333333"
              strokeWidth="6"
            />
            {/* Food bag (bouncing) */}
            <rect
              x="55"
              y="40"
              width="20"
              height="20"
              fill="#333333"
              className="animate-bounce"
            />
            {/* Food bag details */}
            <path d="M60 45 H70 M60 50 H70" stroke="#FFC107" strokeWidth="3" />
          </g>
          {/* Orbiting delivery van */}
          <g className="animate-orbit">
            <rect x="0" y="-10" width="20" height="10" fill="#FFC107" />
            <circle cx="5" cy="0" r="3" fill="#333333" />
            <circle cx="15" cy="0" r="3" fill="#333333" />
            <path d="M5 -5 H15" stroke="#333333" strokeWidth="5" />
          </g>
          {/* Sparkles */}
          <path
            d="M30 30 L32 34 L36 34 L32 36 L30 40 L28 36 L24 34 L28 32 Z"
            fill="#FFC107"
            className="animate-sparkle"
            style={{ opacity: 0.7 }}
          />
          <path
            d="M90 30 L92 34 L96 34 L92 36 L90 40 L88 36 L84 34 L88 32 Z"
            fill="#FFC107"
            className="animate-sparkle-delay"
            style={{ opacity: 0.7 }}
          />
        </svg>
        <p className="mt-4 text-app-yellow text-xl font-poppins font-semibold animate-type">
          {messages[currentMessage]}
        </p>
        {/* Wavy progress */}
        <div className="mt-4 w-48 h-3 bg-app-light-gray/50 rounded-full overflow-hidden relative">
          <div className="h-full bg-app-yellow animate-wave"></div>
        </div>
      </div>
    </div>
  );
}

export default Loading;