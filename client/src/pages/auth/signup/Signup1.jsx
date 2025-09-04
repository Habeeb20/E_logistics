import  { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import Loading from '../../../utils/Loading';
import Notification from '../../../utils/NotificationSystem';
import InteractiveBanner from '../../../utils/Interactivebanner';

function SignupStep1() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ firstname: '', lastname: '', phoneNumber: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleNext = (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setTimeout(() => {
      setLoading(false);
      navigate('/user/signup/step2', { state: formData });
    }, 1000); 
  };

  return (
    <div className="min-h-screen bg-[var(--app-light-gray)] flex items-center justify-center p-4">
      {loading && <Loading />}
      <div className="w-full max-w-4xl bg-[var(--app-light-gray)]/90 rounded-3xl overflow-hidden shadow-2xl">
        <div className="flex flex-col md:flex-row">
          <div className="w-full md:w-1/2 h-1/3 md:h-auto p-6 flex items-center justify-center relative rounded-t-3xl md:rounded-l-3xl md:rounded-tr-none overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-[var(--app-yellow)] via-[var(--app-yellow)]/70 to-[var(--app-dark-gray)] opacity-90"></div>
            <InteractiveBanner className="relative z-10" />
          </div>
          <div className="w-full md:w-1/2 flex items-center justify-center p-6">
            <div className="bg-[var(--app-light-gray)] p-8 rounded-2xl shadow-2xl w-full max-w-md transform transition-all hover:shadow-3xl">
              <h2 className="text-3xl md:text-4xl font-poppins font-bold text-[var(--app-dark-gray)] mb-8 text-center tracking-wide">Sign Up - Step 1</h2>
              <Notification message={error} type="error" />
              <form onSubmit={handleNext} className="space-y-6">
                <div className="relative">
                  <input
                    type="text"
                    name="firstname"
                    placeholder="Enter your first name"
                    value={formData.firstname}
                    onChange={handleChange}
                    className="w-full p-4 border-2 border-[var(--app-dark-gray)]/20 rounded-xl focus:outline-none focus:ring-4 focus:ring-[var(--app-yellow)]/50 bg-[var(--app-white)]/90 text-[var(--app-dark-gray)] placeholder-[var(--app-dark-gray)]/50"
                    required
                  />
                </div>
                <div className="relative">
                  <input
                    type="text"
                    name="lastname"
                    placeholder="Enter your last name"
                    value={formData.lastname}
                    onChange={handleChange}
                    className="w-full p-4 border-2 border-[var(--app-dark-gray)]/20 rounded-xl focus:outline-none focus:ring-4 focus:ring-[var(--app-yellow)]/50 bg-[var(--app-white)]/90 text-[var(--app-dark-gray)] placeholder-[var(--app-dark-gray)]/50"
                    required
                  />
                </div>
                <div className="relative">
                  <input
                    type="tel"
                    name="phoneNumber"
                    placeholder="Enter your phone number"
                    value={formData.phoneNumber}
                    onChange={handleChange}
                    className="w-full p-4 border-2 border-[var(--app-dark-gray)]/20 rounded-xl focus:outline-none focus:ring-4 focus:ring-[var(--app-yellow)]/50 bg-[var(--app-white)]/90 text-[var(--app-dark-gray)] placeholder-[var(--app-dark-gray)]/50"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-[var(--app-yellow)] to-[var(--app-dark-gray)] text-[var(--app-white)] p-4 rounded-xl hover:from-[var(--app-dark-gray)] hover:to-[var(--app-yellow)] transition-all duration-300 font-poppins font-semibold text-lg shadow-md hover:shadow-lg disabled:opacity-70"
                  disabled={loading}
                >
                  Next
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SignupStep1;