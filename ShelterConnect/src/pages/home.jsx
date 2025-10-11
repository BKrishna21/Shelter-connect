
// client/src/pages/LandingPage.jsx
// import React from 'react';
// import { Link } from 'react-router-dom';

// const LandingPage = () => {
//   return (
//     <div className="min-h-screen flex flex-col bg-gray-100">
//       {/* Navbar */}
//       <nav className="flex justify-between items-center p-6 bg-white shadow-md">
//         <h1 className="text-2xl font-bold text-indigo-600">Shelter Connect</h1>
//         <div>
//           <Link to="/login" className="text-indigo-600 hover:underline mr-4">Login</Link>
//           <Link
//             to="/register"
//             className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
//           >
//             Get Started
//           </Link>
//         </div>
//       </nav>

//       {/* Hero Section */}
//       <header className="flex flex-col md:flex-row items-center justify-between px-6 md:px-20 py-20">
//         <div className="max-w-xl mb-10 md:mb-0">
//           <h2 className="text-4xl font-bold text-gray-800 mb-6 leading-snug">
//             Find or Offer a Shelter <br /> When It Matters Most
//           </h2>
//           <p className="text-gray-600 mb-6">
//             Whether you're in need or willing to help, Shelter Connect bridges people during times of crisis with location-based shelter sharing.
//           </p>
//           <Link
//             to="/shelters"
//             className="bg-indigo-600 text-white px-6 py-3 rounded hover:bg-indigo-700 transition duration-200"
//           >
//             Browse Shelters
//           </Link>
//         </div>
//         <img
//           src="https://source.unsplash.com/600x400/?shelter,home,help"
//           alt="Shelter"
//           className="rounded-lg shadow-lg"
//         />
//       </header>

//       {/* Features Section */}
//       <section className="bg-white py-16 px-6 md:px-20">
//         <h3 className="text-3xl font-bold text-center text-gray-800 mb-12">Why Shelter Connect?</h3>
//         <div className="grid md:grid-cols-3 gap-10">
//           <div className="text-center">
//             <div className="text-indigo-600 text-4xl mb-4">🏠</div>
//             <h4 className="text-xl font-semibold mb-2">Find Nearby Shelters</h4>
//             <p className="text-gray-600">Search shelters based on your location and needs.</p>
//           </div>
//           <div className="text-center">
//             <div className="text-indigo-600 text-4xl mb-4">🤝</div>
//             <h4 className="text-xl font-semibold mb-2">Offer Help</h4>
//             <p className="text-gray-600">Easily list a space to offer help to someone in need.</p>
//           </div>
//           <div className="text-center">
//             <div className="text-indigo-600 text-4xl mb-4">🔒</div>
//             <h4 className="text-xl font-semibold mb-2">Secure & Verified</h4>
//             <p className="text-gray-600">Protected with secure logins and admin oversight.</p>
//           </div>
//         </div>
//       </section>

//       {/* Footer */}
//       <footer className="bg-gray-800 text-white text-center p-6">
//         &copy; {new Date().getFullYear()} Shelter Connect. All rights reserved.
//       </footer>
//     </div>
//   );
// };

// export default LandingPage;


import React from 'react';
import { Link } from 'react-router-dom';
import shelterImage from '../assets/image.png'; // Replace with your actual image path

const LandingPage = () => {
  return (
    <div className="w-screen h-screen min-h-screen  flex items-center justify-center bg-gradient-to-br from-indigo-500 via-pink-400 to-violet-500 px-4 font-serif">
      <div className="flex md:flex-row items-center justify-center w-full max-w-6xl gap-10">
        
        {/* Left Content */}
        <div className="w-2xl md:w-1/2 text-center md:text-left">
          <h1 className="text-xl md:text-3xl font-bold text-black mb-3">
            Shelter Connect: Find or Offer a Safe Haven
          </h1>
          <p className="text-lg text-gray-800 mb-6">
            Bridging the gap between those in need and those who can help — with smart, location-based shelter listings.
          </p>
          <div className="flex justify-center md:justify-start gap-4 mt-6">
            <Link to="/register">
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