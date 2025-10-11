
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import './App.css';
import Navbar from './components/navbar.jsx';
import LandingPage from './pages/home.jsx';
import LoginPage from "./pages/login.jsx";
import SignupPage from "./pages/signup.jsx";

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
      </Routes>
    </Router>

    </>
  )
}

export default App;
