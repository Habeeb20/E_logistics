
import { Link } from 'react-router-dom';

function Onboarding3() {
  return (
    <div className="min-h-screen bg-[var(--app-light-gray)]  flex items-center justify-center p-4 bg-gradient-to-br from-[var(--app-yellow)]/20 to-[var(--app-light-gray)]/50">
      <div className="w-full max-w-4xl bg-[var(--app-light-gray)]/90 rounded-3xl overflow-hidden shadow-2xl">
        <div className="p-6 flex flex-col items-center justify-center text-center">
          <div className="animate-fade-in">
            <span className="text-6xl md:text-8xl text-[var(--app-yellow)] mb-4">🏠</span>
            <h1 className="text-3xl md:text-5xl font-poppins font-bold text-[var(--app-dark-gray)] mb-6 tracking-wide">Grow Your Restaurant</h1>
            <p className="text-lg md:text-xl text-[var(--app-dark-gray)]/70 mb-8 max-w-md">
              Expand your reach with ChowDeck’s powerful platform!
            </p>
          </div>
          <div className="mt-6 flex justify-between w-full max-w-xs">
            <Link to="/onboarding2" className="bg-[var(--app-light-gray)] text-[var(--app-dark-gray)] px-4 py-2 rounded-full hover:bg-[var(--app-light-gray)]/80">Prev</Link>
            <Link to="/user/signup/step1" className="bg-gradient-to-r from-[var(--app-yellow)] to-[var(--app-dark-gray)] text-[var(--app-white)] px-4 py-2 rounded-full hover:from-[var(--app-dark-gray)] hover:to-[var(--app-yellow)] transition-all duration-300">Get Started</Link>
          </div>
          <div className="mt-4 flex space-x-2">
            <div className="w-3 h-3 bg-[var(--app-light-gray)] rounded-full"></div>
            <div className="w-3 h-3 bg-[var(--app-light-gray)] rounded-full"></div>
            <div className="w-3 h-3 bg-[var(--app-white)] rounded-full"></div>
          </div>
          <div className="mt-6">
            <Link to="/user/signup/step1" className="text-[var(--app-yellow)] mr-4 hover:underline">Sign Up</Link>
            <Link to="/user/login" className="text-[var(--app-dark-gray)]/70 hover:underline">Login as Existing User</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Onboarding3;