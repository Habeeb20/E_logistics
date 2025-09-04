import  { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { signupUser } from '../../../store/slices/authSlice';
import Loading from '../../../utils/Loading';
import Notification from '../../../utils/NotificationSystem';
import InteractiveBanner from '../../../utils/Interactivebanner';
import { statesAndLgas } from '../../../stateAndLga';

function SignupStep2() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { state: step1Data } = useLocation();
  const { loading, error, success } = useSelector((state) => state.auth);
  const [formData, setFormData] = useState({ email: '', state: '', lga: '', password: '', ...step1Data });
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevFormData) => ({ ...prevFormData, [name]: value }));
    if (name === 'state') setFormData((prevFormData) => ({ ...prevFormData, lga: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(signupUser(formData)).then((result) => {
      if (result.meta.requestStatus === 'fulfilled') {
         navigate('/user/verify-code', { state: { email: formData.email } }); 
      }
    });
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
              <h2 className="text-3xl md:text-4xl font-poppins font-bold text-[var(--app-dark-gray)] mb-8 text-center tracking-wide">Sign Up - Step 2</h2>
              <Notification message={error || success} type={error ? 'error' : 'success'} />
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="relative">
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full p-4 border-2 border-[var(--app-dark-gray)]/20 rounded-xl focus:outline-none focus:ring-4 focus:ring-[var(--app-yellow)]/50 bg-[var(--app-white)]/90 text-[var(--app-dark-gray)] placeholder-[var(--app-dark-gray)]/50"
                    required
                  />
                </div>
                <div className="relative">
                  <select
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    className="w-full p-4 border-2 border-[var(--app-dark-gray)]/20 rounded-xl focus:outline-none focus:ring-4 focus:ring-[var(--app-yellow)]/50 bg-[var(--app-white)]/90 text-[var(--app-dark-gray)] placeholder-[var(--app-dark-gray)]/50 appearance-none"
                    required
                  >
                    <option value="" disabled>Select your state</option>
                    {Object.keys(statesAndLgas).map((state) => (
                      <option key={state} value={state}>{state}</option>
                    ))}
                  </select>
                </div>
                <div className="relative">
                  <select
                    name="lga"
                    value={formData.lga}
                    onChange={handleChange}
                    className="w-full p-4 border-2 border-[var(--app-dark-gray)]/20 rounded-xl focus:outline-none focus:ring-4 focus:ring-[var(--app-yellow)]/50 bg-[var(--app-white)]/90 text-[var(--app-dark-gray)] placeholder-[var(--app-dark-gray)]/50 appearance-none"
                    required
                    disabled={!formData.state}
                  >
                    <option value="" disabled>Select your LGA</option>
                    {formData.state && statesAndLgas[formData.state] ? statesAndLgas[formData.state].map((lga) => (
                      <option key={lga} value={lga}>{lga}</option>
                    )) : null}
                  </select>
                </div>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full p-4 border-2 border-[var(--app-dark-gray)]/20 rounded-xl focus:outline-none focus:ring-4 focus:ring-[var(--app-yellow)]/50 bg-[var(--app-white)]/90 text-[var(--app-dark-gray)] placeholder-[var(--app-dark-gray)]/50 pr-10"
                    required
                  />
                  <span
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer text-[var(--app-dark-gray)]/50"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    👁️
                  </span>
                </div>
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-[var(--app-yellow)] to-[var(--app-dark-gray)] text-[var(--app-white)] p-4 rounded-xl hover:from-[var(--app-dark-gray)] hover:to-[var(--app-yellow)] transition-all duration-300 font-poppins font-semibold text-lg shadow-md hover:shadow-lg disabled:opacity-70"
                  disabled={loading}
                >
                  Submit
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SignupStep2;