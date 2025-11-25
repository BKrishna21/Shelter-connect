
import React from 'react';
import { Link } from 'react-router-dom';
import shelterImage from '../assets/image.png'; // Replace with your actual image path

const LandingPage = () => {
  return (
    <div className="w-screen h-screen min-h-screen  flex items-center justify-center bg-gradient-to-br from-indigo-500 via-pink-400 to-violet-500 px-4 font-serif">
      <div className="flex md:flex-row items-center justify-center w-screen max-w-6xl gap-10">
        
        {/* Left Content */}
        <div className="w-2xl md:w-1/2 text-center md:text-left">
          <h1 className="text-xl md:text-3xl font-bold text-black mb-3">
            Shelter Connect: Find or Offer a Safe Haven
          </h1>
          <p className="text-lg text-gray-800 mb-6">
            Bridging the gap between those in need and those who can help — with smart, location-based shelter listings.
          </p>
          <div className="flex justify-center md:justify-start gap-4 mt-6">
            <Link to="/signup">
              <button className="px-7 py-3 bg-gradient-to-br from-indigo-700 to-violet-700 text-white font-semibold rounded-2xl shadow-md hover:opacity-90 transition">
                Get Started
              </button>
            </Link>
            <Link to="/shelters">
              <button className="px-7 py-3 bg-white text-indigo-700 font-semibold rounded-2xl shadow-md hover:bg-gray-100 transition">
                Browse Shelters
              </button>
            </Link>
          </div>
        </div>

        {/* Right Image */}
        <div className="w-[550px] md:w-1/2 flex justify-center">
          <img 
            src={shelterImage} 
            alt="Shelter illustration" 
            className="max-w-[90%] md:max-w-xs lg:max-w-sm rounded-xl shadow-lg"
          />
        </div>
      </div>
    </div>
  );
};

export default LandingPage;