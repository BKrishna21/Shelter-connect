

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
