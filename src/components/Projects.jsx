// components/Projects.js
import React, { useState } from 'react';

const Projects = () => {
  const [activeProject, setActiveProject] = useState(0);

  const projects = [
    {
      title: "E-Commerce Shoes Website",
      description: "Built a full-stack MERN application for online shoe shopping with Redis caching for performance optimization. Integrated Razorpay for secure online payments.",
      features: [
        "Product filtering and search",
        "Cart management system",
        "Order history tracking",
        "JWT-based authentication",
        "Redis caching for performance",
        "Razorpay payment integration"
      ],
      technologies: ["MongoDB", "Express.js", "React.js", "Node.js", "Redis", "Razorpay", "JWT"],
      github: "https://github.com/Rahulsati22/cohort3.0/tree/main/Ecommerce-store",
      live: "https://github.com/Rahulsati22/cohort3.0/tree/main/Ecommerce-store",
      image: "🛒",
      color: "from-blue-500 to-blue-600"
    },
    {
      title: "Real-Time Chat Application",
      description: "Developed a real-time chat application using the MERN stack and Socket.io. Features include private messaging, message reactions, and profile management.",
      features: [
        "Real-time messaging with Socket.io",
        "Private messaging system",
        "Message reactions and emojis",
        "User profile management",
        "JWT-based authentication",
        "Responsive design"
      ],
      technologies: ["MongoDB", "Express.js", "React.js", "Node.js", "Socket.io", "JWT"],
      github: "https://github.com/Rahulsati22/chatterbox",
      live: "https://chatterbox-2-6wgm.onrender.com/",
      image: "💬",
      color: "from-purple-500 to-purple-600"
    },
    {
      title: "Jarvis Desktop Assistant",
      description: "Created a desktop assistant in Python capable of performing everyday tasks via voice commands, including fetching weather updates, news, and current affairs.",
      features: [
        "Voice command recognition",
        "Weather updates integration",
        "News and current affairs",
        "Task automation",
        "Natural language processing",
        "Custom voice responses"
      ],
      technologies: ["Python", "Speech Recognition", "API Integration", "NLP"],
      github: "https://github.com/Rahulsati22/python/tree/main/projects/pythonProject1",
      live: "https://github.com/Rahulsati22/python/tree/main/projects/pythonProject1",
      image: "🤖",
      color: "from-green-500 to-green-600"
    }
  ];

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Projects</h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Here are some of my recent projects that showcase my skills in full-stack development, 
            problem-solving, and modern web technologies.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Project Navigation */}
          <div className="space-y-4">
            {projects.map((project, index) => (
              <div
                key={index}
                className={`p-6 rounded-xl cursor-pointer transition-all duration-300 ${
                  activeProject === index 
                    ? 'bg-gradient-to-r ' + project.color + ' text-white shadow-xl scale-105' 
                    : 'bg-gray-50 hover:bg-gray-100'
                }`}
                onClick={() => setActiveProject(index)}
              >
                <div className="flex items-center space-x-4">
                  <div className="text-4xl">{project.image}</div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                    <p className={`text-sm ${
                      activeProject === index ? 'text-white/90' : 'text-gray-600'
                    }`}>
                      {project.description.substring(0, 100)}...
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Project Details */}
          <div className="bg-gray-50 rounded-2xl p-8 sticky top-8">
            <div className="text-center mb-8">
              <div className="text-6xl mb-4">{projects[activeProject].image}</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {projects[activeProject].title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {projects[activeProject].description}
              </p>
            </div>

            {/* Features */}
            <div className="mb-8">
              <h4 className="text-lg font-semibold text-gray-900 mb-4">Key Features</h4>
              <ul className="space-y-2">
                {projects[activeProject].features.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <svg className="w-5 h-5 text-green-500 mt-0.5 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Technologies */}
            <div className="mb-8">
              <h4 className="text-lg font-semibold text-gray-900 mb-4">Technologies Used</h4>
              <div className="flex flex-wrap gap-2">
                {projects[activeProject].technologies.map((tech, index) => (
                  <span key={index} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Links */}
            <div className="flex space-x-4">
              <a
                target='_blank'
                href={projects[activeProject].github}
                className="flex-1 bg-gray-800 hover:bg-gray-900 text-white text-center py-3 rounded-lg font-medium transition-colors duration-200"
              >
                View Code
              </a>
              <a
                target='_blank'
                href={projects[activeProject].live}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-center py-3 rounded-lg font-medium transition-colors duration-200"
              >
                Live Demo
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
