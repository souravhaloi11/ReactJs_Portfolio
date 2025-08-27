
// import React from 'react'
// import skills from './Data/skills.json'

// const Skills = () => {
//   return (
//     <div>
//       <h2>Skills</h2>
//       {skills.map((data, index) => {
//         return (
//           <div key={index} className="flex items-center gap-2 my-2">
//             {/* Image */}
//             <img 
//               src={`/assets/${data.imageSrc}`} 
//               alt={data.title} 
//               className="w-12 h-12 object-contain"
//             />
            
//             {/* Title */}
//             <span className="text-lg font-medium">{data.title}</span>
//           </div>
//         )
//       })}
//     </div>
//   )
// }

// export default Skills
import React from "react";
import skills from "./Data/skills.json";

const Skills = () => {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center py-12" id="skills">
      <h1 className="text-4xl font-bold mb-10">My Skills</h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8">
        {skills.map((data, index) => {
          return (
            <div
              key={index}
              className="group relative bg-gray-900 p-6 rounded-2xl shadow-lg flex flex-col items-center justify-center transition-all duration-300 ease-in-out hover:scale-105"
            >
              {/* RGB Border Effect */}
              <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-rgb animate-border"></div>

              {/* Skill Icon */}
              <img
                src={`/assets/${data.imageSrc}`}
                alt={data.title}
                className="w-16 h-16 mb-4 relative z-10"
              />

              {/* Skill Title */}
              <h2 className="text-lg font-semibold relative z-10">{data.title}</h2>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Skills;
