/* eslint-disable no-unused-vars */
import React, { useState } from 'react';
import Loading from '../../utils/Loading';


function TestLoading() {
  const [showLoader, setShowLoader] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center bg-app-light-gray">
      <button
        className="bg-app-yellow text-app-dark-gray px-4 py-2 rounded hover:bg-opacity-90 transition"
        onClick={() => setShowLoader(!showLoader)}
      >
        {showLoader ? 'Hide Loader' : 'Show Loader'}
      </button>
      {showLoader && <Loading />}
    </div>
  );
}

export default TestLoading;