// components/Experience.js
import React from 'react';

const Experience = () => {
  const experiences = [
    {
      title: "Frontend Developer & QA Engineer",
      company: "Digistay",
      duration: "June 2024 – September 2024",
      description: [
        "Developed interactive UI components using React.js and TypeScript",
        "Improved performance and design consistency across modules",
        "Utilized Selenium for automated testing and QA, ensuring bug-free, cross-browser compatibility",
        "Collaborated with backend developers for integration and debugging"
      ],
      technologies: ["React.js", "TypeScript", "Selenium", "JavaScript", "CSS"],
      color: "blue"
    },
    {
      title: "Educator",
      company: "Mahavir Coding Classes",
      duration: "March 2023 – June 2023",
      description: [
        "Conducted workshops on Java programming and OOP concepts",
        "Delivered hands-on training in web development using HTML, CSS, JavaScript",
        "Mentored students individually to overcome technical challenges",
        "Helped students complete projects and understand modern frameworks"
      ],
      technologies: ["Java", "HTML", "CSS", "JavaScript", "OOP"],
      color: "purple"
    }
  ];

  return (
    <section id="experience" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Professional Experience</h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            My journey through different roles, building expertise in full-stack development and education.
          </p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-gray-300 hidden md:block"></div>

          {experiences.map((exp, index) => (
            <div key={index} className={`relative flex items-center mb-12 ${
              index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
            }`}>
              {/* Timeline dot */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-blue-600 rounded-full border-4 border-white shadow hidden md:block"></div>

              <div className={`w-full md:w-1/2 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`px-4 py-2 rounded-full text-sm font-medium ${
                      exp.color === 'blue' ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800'
                    }`}>
                      {exp.duration}
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-2">{exp.title}</h3>
                  <h4 className="text-lg font-semibold text-blue-600 mb-4">{exp.company}</h4>

                  <ul className="space-y-2 mb-6">
                    {exp.description.map((item, i) => (
                      <li key={i} className="flex items-start">
                        <svg className="w-5 h-5 text-green-500 mt-0.5 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        <span className="text-gray-600">{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech, i) => (
                      <span key={i} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
