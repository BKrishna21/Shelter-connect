
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import './App.css';
import Navbar from './components/navbar.jsx';
import LandingPage from './pages/home.jsx';
import LoginPage from "./pages/login.jsx";
import SignupPage from "./pages/signup.jsx";
import ProviderDashboard from "./components/providerdashboard.jsx";
import SeekerDashboard from "./components/seekerdashboard.jsx";

function App() {
  return (
    <>
      <Router>
        
      <Routes>        
        <Route path="/" element={
          <>
          <Navbar />
          <LandingPage />
          </> 
        } />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/provider-dashboard" element={<ProviderDashboard />} />
        <Route path="/seeker-dashboard" element={<SeekerDashboard />} />
      </Routes>
    </Router>

    </>
  )
}

export default App;
