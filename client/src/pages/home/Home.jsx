/* eslint-disable no-unused-vars */
import React from 'react';
import { Link } from 'react-router-dom';

function Landing() {
  return (
    <div className="min-h-screen bg-[var(--app-dark-gray)] flex flex-col items-center justify-center text-center px-4">
      <h1 className="text-4xl md:text-6xl font-poppins font-bold text-[var(--app-yellow)] mb-6 animate-slide-in">
        Welcome to ChowDeck
      </h1>
      <p className="text-lg md:text-xl text-[var(--app-light-gray)] mb-8 animate-slide-in-delay">
        Order delicious meals, ride with us, or grow your restaurant business!
      </p>
      <svg
        className="w-64 h-64 mb-8 animate-bounce-slow"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 200 200"
        fill="none"
      >
        <rect x="60" y="80" width="80" height="40" fill="var(--app-yellow)" rx="5" />
        <circle cx="80" cy="120" r="10" fill="var(--app-dark-gray)" />
        <circle cx="120" cy="120" r="10" fill="var(--app-dark-gray)" />
        <rect x="80" y="90" width="40" height="20" fill="var(--app-dark-gray)" />
        <rect x="90" y="50" width="20" height="20" fill="var(--app-dark-gray)" className="animate-bounce" />
        <path d="M95 55 H105 M95 60 H105" stroke="var(--app-yellow)" strokeWidth="3" />
        <path d="M20 140 Q100 100 180 140" stroke="var(--app-light-gray)" strokeWidth="4" strokeDasharray="5,5" className="animate-path" />
      </svg>
      <div className="flex flex-col md:flex-row gap-4">
        <Link
          to="/user/login"
          className="bg-[var(--app-yellow)] text-[var(--app-dark-gray)] px-6 py-3 rounded-full font-poppins font-semibold text-lg hover:bg-opacity-90 transition transform hover:scale-105"
        >
          Login as User
        </Link>
        <Link
          to="/login/rider"
          className="bg-[var(--app-yellow)] text-[var(--app-dark-gray)] px-6 py-3 rounded-full font-poppins font-semibold text-lg hover:bg-opacity-90 transition transform hover:scale-105"
        >
          Login as Rider
        </Link>
        <Link
          to="/login/restaurant"
          className="bg-[var(--app-yellow)] text-[var(--app-dark-gray)] px-6 py-3 rounded-full font-poppins font-semibold text-lg hover:bg-opacity-90 transition transform hover:scale-105"
        >
          Login as Restaurant
        </Link>
      </div>
    </div>
  );
}

export default Landing;