// import React from "react";
// import { FaEnvelope, FaPhoneAlt, FaLinkedin, FaGithub } from "react-icons/fa";

// const Contact = () => {
//   return (
//     <div className="w-full py-16 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 flex justify-center items-center">
//       <div className="bg-white/10 backdrop-blur-md rounded-2xl shadow-xl p-8 w-[90%] max-w-md text-center text-white">
//         <h1 className="text-2xl font-bold mb-4">Contact Me</h1>
//         <p className="mb-6">Let’s work together! Reach me via:</p>

//         {/* Contact Info */}
//         <div className="flex flex-col gap-4 text-lg">
//           <a
//             href="mailto:souravhaloi41@gmail.com"
//             className="flex items-center gap-3 hover:text-yellow-300 transition"
//           >
//             <FaEnvelope /> souravhaloi41@gmail.co
//           </a>
//           <a
//             href="tel:+911234567890"
//             className="flex items-center gap-3 hover:text-yellow-300 transition"
//           >
//             <FaPhoneAlt /> +91 12345 67890
//           </a>
//           <a
//             href="https://linkedin.com/in/yourprofile"
//             target="_blank"
//             rel="noreferrer"
//             className="flex items-center gap-3 hover:text-yellow-300 transition"
//           >
//             <FaLinkedin /> LinkedIn
//           </a>
//           <a
//             href="https://github.com/yourprofile"
//             target="_blank"
//             rel="noreferrer"
//             className="flex items-center gap-3 hover:text-yellow-300 transition"
//           >
//             <FaGithub /> GitHub
//           </a>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Contact;
import React from "react";
import { FaEnvelope, FaPhone, FaLinkedin, FaGithub } from "react-icons/fa";

const Contact = () => {
  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 p-6" id="contact">
      <div className="bg-gray-900/80 backdrop-blur-lg shadow-lg rounded-2xl p-8 w-full max-w-md text-center border border-gray-700 hover:shadow-xl transition duration-500">
        <h1 className="text-3xl font-bold text-white mb-6">Contact Me</h1>

        <div className="flex flex-col gap-4 text-gray-300">
          {/* Email */}
          <a
           href="mailto:souravhaloi41@gmail.com?subject=Hello Sourav&body=I want to connect with you."

            className="flex items-center gap-3 hover:text-blue-400 transition text-lg justify-center"
          >
            <FaEnvelope className="text-blue-400 text-2xl" />
            souravhaloi41@gmail.com
          </a>

          {/* Phone */}
          <a
            href="8822103973"
            className="flex items-center gap-3 hover:text-green-400 transition text-lg justify-center"
          >
            <FaPhone className="text-green-400 text-2xl" />
            +91 8822103973
          </a>

          {/* LinkedIn */}
          <a
            href="https://linkedin.com/in/yourprofile"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 hover:text-blue-500 transition text-lg justify-center"
          >
            <FaLinkedin className="text-blue-500 text-2xl" />
            LinkedIn
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/yourgithub"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 hover:text-gray-400 transition text-lg justify-center"
          >
            <FaGithub className="text-gray-400 text-2xl" />
            GitHub
          </a>
        </div>
      </div>
    </div>
  );
};

export default Contact;
