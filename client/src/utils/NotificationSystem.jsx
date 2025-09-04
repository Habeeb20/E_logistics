/* eslint-disable no-unused-vars */
/* eslint-disable react/prop-types */
import React from 'react';

function Notification({ message, type }) {
  if (!message) return null;

  const bgColor = type === 'error' ? 'bg-red-500' : 'bg-green-500';
  const textColor = 'text-[var(--app-white)]';

  return (
    <div className={`${bgColor} ${textColor} p-4 rounded-lg shadow-md fixed top-4 left-1/2 transform -translate-x-1/2 z-50 animate-fade-in-out`}>
      {message}
    </div>
  );
}

export default Notification;