import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { verifyCode, resendVerificationCode } from '../../store/slices/authSlice';
import { useNavigate, useLocation } from 'react-router-dom';
import Loading from '../../utils/Loading';
import Notification from '../../utils/NotificationSystem';
import InteractiveBanner from '../../utils/Interactivebanner';

function VerifyCode() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { state } = useLocation();
  const { loading, error, success, email: reduxEmail } = useSelector((state) => state.auth);
  const [code, setCode] = useState(['', '', '', '']);
  const [resendLoading, setResendLoading] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);

  useEffect(() => {
    console.log('Email from Redux:', reduxEmail);
    console.log('Email from state:', state?.email);
    console.log('Email from localStorage:', localStorage.getItem('email'));
  }, [reduxEmail, state]);

  const handleChange = (e, index) => {
    const newCode = [...code];
    newCode[index] = e.target.value.slice(-1);
    setCode(newCode);
    if (e.target.value && index < 3) e.target.nextSibling?.focus();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const verificationCode = code.join('');
    console.log('Submitting:', { verificationCode });
    const emailToUse = reduxEmail || state?.email || localStorage.getItem('email');
    if (!emailToUse) {
      dispatch({ type: 'auth/setError', payload: 'Email not found. Please sign up again.' });
      return;
    }
    console.log('Using email:', emailToUse);
    dispatch(verifyCode({ code: verificationCode, email: emailToUse }))
      .then((result) => {
        console.log('Verify result:', result); // Debug full result
        if (result?.meta?.requestStatus === 'fulfilled') { // Guard against undefined meta
          navigate('/user/login');
        } else if (result?.meta?.requestStatus === 'rejected') {
          dispatch({ type: 'auth/setError', payload: result.payload || 'Verification failed' });
        }
      })
      .catch((err) => {
        console.error('Verify error:', err); // Catch unhandled errors
        dispatch({ type: 'auth/setError', payload: err.message || 'Verification failed' });
      });
  };

  const handleResend = () => {
    if (resendCooldown > 0) return;
    setResendLoading(true);
    const emailToUse = reduxEmail || state?.email || localStorage.getItem('email');
    if (!emailToUse) {
      setResendLoading(false);
      dispatch({ type: 'auth/setError', payload: 'Email not found. Please sign up again.' });
      return;
    }
    console.log('Resending for email:', emailToUse);
    dispatch(resendVerificationCode({ email: emailToUse }))
      .then((result) => {
        console.log('Resend result:', result);
        setResendLoading(false);
        setResendCooldown(60);
      })
      .catch((err) => {
        console.error('Resend error:', err);
        setResendLoading(false);
        dispatch({ type: 'auth/setError', payload: err.message || 'Failed to resend code' });
      });
  };

  useEffect(() => {
    let timer;
    if (resendCooldown > 0) {
      timer = setInterval(() => setResendCooldown((prev) => prev - 1), 1000);
    }
    return () => clearInterval(timer);
  }, [resendCooldown]);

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
              <h2 className="text-3xl md:text-4xl font-poppins font-bold text-[var(--app-dark-gray)] mb-8 text-center tracking-wide">Verify Your Email</h2>
              <Notification message={error || success} type={error ? 'error' : 'success'} />
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="flex justify-between">
                  {code.map((digit, index) => (
                    <input
                      key={index}
                      type="text"
                      maxLength="1"
                      value={digit}
                      onChange={(e) => handleChange(e, index)}
                      className="w-12 h-12 text-center text-2xl font-poppins border-2 border-[var(--app-dark-gray)]/20 rounded-xl focus:outline-none focus:ring-4 focus:ring-[var(--app-yellow)]/50 bg-[var(--app-white)]/90 text-[var(--app-dark-gray)]"
                      required
                      autoFocus={index === 0}
                    />
                  ))}
                </div>
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-[var(--app-yellow)] to-[var(--app-dark-gray)] text-[var(--app-white)] p-4 rounded-xl hover:from-[var(--app-dark-gray)] hover:to-[var(--app-yellow)] transition-all duration-300 font-poppins font-semibold text-lg shadow-md hover:shadow-lg disabled:opacity-70"
                  disabled={loading || code.some(digit => !digit)}
                >
                  Verify
                </button>
              </form>
              <div className="mt-4 text-center">
                <button
                  onClick={handleResend}
                  className={`text-[var(--app-yellow)] hover:underline ${resendCooldown > 0 ? 'cursor-not-allowed opacity-50' : ''}`}
                  disabled={resendLoading || resendCooldown > 0}
                >
                  {resendLoading ? 'Resending...' : resendCooldown > 0 ? `Resend in ${resendCooldown}s` : 'Resend Token'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default VerifyCode;