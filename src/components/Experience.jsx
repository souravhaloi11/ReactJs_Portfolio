import React, { useState } from "react";
import { FaShoppingCart, FaBaseballBall } from "react-icons/fa";

const Experience = () => {
  // All Projects
  const projects = [
    {
      id: 1,
      title: "Amazon Clone",
      description:
        "Built a full-featured Amazon clone with product catalog, cart, and payment gateway.",
      techStack: ["React", "JavaScript", "UI/UX"],
      icon: <FaShoppingCart size={30} className="text-yellow-500" />,
    },
    {
      id: 2,
      title: "Local Cricket App",
      description:
        "App for local players with team creation, player hiring, and match organization.",
      techStack: ["Django", "React Native"],
      icon: <FaBaseballBall size={30} className="text-green-500" />,
    },
    // Other Projects
    {
      id: 3,
      title: "School Management System",
      description: "Manage students, teachers, attendance, and results.",
      techStack: ["Django", "Python", "SQLite"],
    },
    {
      id: 4,
      title: "Portfolio Website",
      description: "Personal portfolio with React and Tailwind CSS.",
      techStack: ["React", "Tailwind CSS"],
    },
    {
      id: 5,
      title: "LifePlot – AI Habit & Mood Tracker",
      description: "Habit & mood tracker with AI insights.",
      techStack: ["Django", "React", "OpenAI API"],
    },
  ];

  // Show only 2 main projects first
  const [showAll, setShowAll] = useState(false);

  const mainProjects = projects.slice(0, 2);
  const otherProjects = projects.slice(2);

  return (
    <section className="py-10 bg-gray-100" id="experience">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-8 text-black">My Projects</h2>

        <div className="grid md:grid-cols-2 gap-6">
          {(showAll ? projects : mainProjects).map((project) => (
            <div
              key={project.id}
              className="bg-white shadow-md rounded-xl p-5 hover:shadow-lg transition"
            >
              <div className="flex items-center gap-3 mb-3">
                {project.icon && project.icon}
                <h3 className="text-xl font-semibold">{project.title}</h3>
              </div>
              <p className="text-gray-600 mb-3">{project.description}</p>
              <p className="text-sm text-gray-500">
                <strong>Tech Stack:</strong> {project.techStack.join(", ")}
              </p>
            </div>
          ))}
        </div>

        {/* Show More / Show Less Button */}
        <div className="text-center mt-6">
          <button
            onClick={() => setShowAll(!showAll)}
            className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            {showAll ? "Show Less" : "See More Projects"}
          </button>
        </div>
      </div>
    </section>
  );
};

export default Experience;
