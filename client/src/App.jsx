/* eslint-disable no-unused-vars */

import { BrowserRouter as Router, Routes, Route, } from "react-router-dom";
import { Toaster } from "sonner";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Home from "./pages/home/Home";
import Onboarding1 from "./components/Onboarding/Onbaording1";
import Onboarding2 from "./components/Onboarding/Onboarding2";
import Onboarding3 from "./components/Onboarding/Onboarding3";
import Login from "./pages/auth/Login";
import SignupStep1 from "./pages/auth/signup/Signup1";
import SignupStep2 from "./pages/auth/signup/Signup2";
import VerifyCode from "./pages/auth/VerifyCode";
import TestLoading from "./pages/home/testLoading";
import { Provider } from "react-redux";
import { store } from "./store";
const App = () => {
  return (
    <div>
      <Provider store={store}>
      <Router>
        <Toaster />
        {/* <Navbar /> */}
        <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/onboarding1" element={<Onboarding1 />} />
          <Route path="/onboarding2" element={<Onboarding2 />} />
          <Route path="/onboarding3" element={<Onboarding3 />} />
          <Route path="/user/login" element={<Login />} />
          <Route path="/user/signup/step1" element={<SignupStep1 />} />
          <Route path="/user/signup/step2" element={<SignupStep2 />} />
          <Route path="/user/verify-code" element={<VerifyCode />} />
          <Route path="/test-loading" element={<TestLoading />} />
        </Routes>
      </Router>
      </Provider>
      
    </div>
  )
}

export default App


