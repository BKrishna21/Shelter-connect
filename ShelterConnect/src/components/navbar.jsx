// import React from 'react';
// import { Link } from 'react-router-dom';

// const Navbar = () => {
//   return (
//     <nav className="fixed top-4 left-1/2 transform -translate-x-1/2 w-[90%] max-w-6xl bg-gradient-to-br from-indigo-300 to-pink-300 border border-indigo-400 shadow-lg rounded-xl px-6 py-3 flex justify-between items-center backdrop-blur-md z-50">
//       {/* Logo / Brand */}
//       <div className="text-2xl font-bold text-black tracking-wide">
//         Shelter<span className="text-indigo-700">Connect</span>
//       </div>

//       {/* Navigation Links */}
//       <ul className="hidden md:flex gap-6 text-black font-medium">
//         <Link to="/" className="hover:underline cursor-pointer">Home</Link>
//         <Link to="/listings" className="hover:underline cursor-pointer">Find Shelter</Link>
//         <Link to="/offer-shelter" className="hover:underline cursor-pointer">Offer Shelter</Link>
//         <Link to="/contact" className="hover:underline cursor-pointer">Contact</Link>
//         <Link to="/login" className="hover:underline cursor-pointer">Login</Link>
//       </ul>

//       {/* Mobile Menu Button */}
//       <div className="md:hidden flex items-center">
//         <button className="text-black hover:text-indigo-700 focus:outline-none">
//           <svg
//             xmlns="http://www.w3.org/2000/svg"
//             className="h-6 w-6"
//             fill="none"
//             viewBox="0 0 24 24"
//             stroke="currentColor"
//           >
//             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
//               d="M4 6h16M4 12h16M4 18h16" />
//           </svg>
//         </button>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;

import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="fixed top-4 left-1/2 transform -translate-x-1/2 w-[90%] max-w-5xl bg-gradient-to-br from-violet-300 to-indigo-300 border border-blue-400 shadow-lg rounded-xl px-6 py-3 flex justify-between items-center backdrop-blur-md z-50">
      <div className="text-2xl font-bold text-black">Shelter.Connect</div>
      <ul className="flex gap-6 text-black font-medium">

        {/* <li className="cursor-pointer hover:underline">Home</li> */}
        <Link to="/" className="hover:underline">Home</Link>

        <li className="cursor-pointer hover:underline">Features</li>
        
        {/* <li className="cursor-pointer hover:underline">Login</li> */}
        <li><Link
          to="/login"
          className="cursor-pointer hover:underline"
        >
          Login
        </Link></li>
        <li><Link to="/signup" className="cursor-pointer hover:underline">Sign Up</Link></li>
        <li className="cursor-pointer hover:underline">Contact</li>
      </ul>
    </nav>
  );
};

export default Navbar;
