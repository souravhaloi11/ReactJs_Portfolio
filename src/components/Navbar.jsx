// import React from 'react'

// const Navbar = () => {
//   return (
    
//     <nav className='bg-gray-500 text-white fixed top-0 left-0 w-full shadow-md'>nav
//     <div className=' max-w-6xl mx-auto px-4 flex justify-between items-center h-16'>
//       <div className='text-2xl font-bold'>Portfolio</div>
//       <div className='hidden md:flex space-x-6'>
//         <a href="" className='hover:text-indigo-400'>Home</a>
//         <a href="" className='hover:text-indigo-400'>Experience</a>
//         <a href="" className='hover:text-indigo-400'>Projects</a>
//         <a href="" className='hover:text-indigo-400'>Skills</a>
//         <a href="" className='hover:text-indigo-400'>contact</a>
//       </div>
//     </div>
//     </nav>
    
//   )
// }

// export default Navbar


import React from "react";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full bg-gradient-to-r from-indigo-900 via-purple-900 to-indigo-900 text-white shadow-lg z-50">
      <div className="max-w-6xl mx-auto px-6 flex justify-between items-center h-16">
        
        {/* Logo */}
        <div className="text-3xl font-extrabold tracking-wide cursor-pointer hover:text-yellow-400 transition duration-300">
          Portfolio
        </div>

        {/* Menu Links */}
        <div className="hidden md:flex space-x-8 text-lg font-medium">
          <a href="#home" className="relative group">
            Home
            <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-yellow-400 transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a href="#experience" className="relative group">
            Experience
            <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-yellow-400 transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a href="#experience" className="relative group">
            Projects
            <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-yellow-400 transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a href="#skills" className="relative group">
            Skills
            <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-yellow-400 transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a href="#contact" className="relative group">
            Contact
            <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-yellow-400 transition-all duration-300 group-hover:w-full"></span>
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;