// import React from 'react'
// import pdf from '../pdf/resume.pdf'
// import hero from './Data/hero.json'
// const Home = () => {
//   return (
//     <div className='text-white pt-20'>
//         <div>
//             <h1>left section</h1>
//             <a href={pdf} download="resume.pdf">download pdf</a>
//         </div>
//         <div>
//             right section
//             <div>
//                 <img src={`/assests/${hero.imgSrc}`} alt="" srcset="" />
//             </div>
//         </div>
//     </div>
//   )
// }

// export default Home

// import React from "react";
// import pdf from "../pdf/resume.pdf";
// import hero from "./Data/hero.json";

// const Home = () => {
//   return (
//     <div className="text-white pt-24 px-6 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
      
//       {/* Left Section */}
//       <div className="space-y-6">
//         <h1 className="text-4xl md:text-6xl font-bold">
//           Hi, I'm <span className="text-yellow-400">Your Name</span>
//         </h1>
//         <p className="text-lg text-gray-300">
//           I am a passionate React Developer who loves building modern web
//           applications with beautiful UI/UX.
//         </p>
//         <a
//           href={pdf}
//           download="resume.pdf"
//           className="inline-block px-6 py-3 bg-yellow-400 text-gray-900 font-semibold rounded-lg shadow-md hover:bg-yellow-500 transition"
//         >
//           Download Resume
//         </a>
//       </div>

//       {/* Right Section (Image) */}
//       <div className="flex justify-center">
//         <img
//           src={`/assets/${hero.imgSrc}`}   // ✅ This will now resolve correctly
//           alt="Hero"
//           className="w-72 md:w-96 rounded-lg shadow-lg"
//         />
//       </div>
//     </div>
//   );
// };

// export default Home;
import React from "react";
import pdf from "../pdf/resume.pdf";
import hero from "./Data/hero.json";

const Home = () => {
  return (
    <div className="text-white pt-20 px-6 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 items-center" id="home">
      
      {/* Left Section */}
      <div className="relative p-6 rounded-2xl bg-gradient-to-r from-purple-500/20 via-pink-500/20 to-yellow-500/20 border border-purple-400/40 shadow-xl backdrop-blur-sm transition-transform duration-700 hover:scale-105 hover:shadow-2xl">
        <h1 className="text-3xl md:text-5xl font-bold animate-fade-in">
          Hi, I'm <span className="text-yellow-400">Sourav</span>
        </h1>
        <p className="mt-4 text-base md:text-lg text-gray-300 animate-slide-up">
          I am a passionate React Developer who loves building modern web
          applications with beautiful UI/UX.
        </p>
        <a
          href={pdf}
          download="resume.pdf"
          className="inline-block mt-6 px-6 py-2 bg-yellow-400 text-gray-900 font-semibold rounded-lg shadow-md hover:bg-yellow-500 transition"
        >
          Download Resume
        </a>
      </div>

      {/* Right Section (Image) */}
      <div className="flex justify-center">
        <div className="relative p-2 rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-500 animate-bounce-slow">
          <img
            src={`/assets/${hero.imgSrc}`}
            alt="Hero"
            className="w-60 md:w-80 h-60 md:h-80 object-cover rounded-full shadow-lg transition-transform duration-700 hover:scale-105"
          />
        </div>
      </div>
    </div>
  );
};

export default Home;
