// components/Education.js
import React from 'react';

const Education = () => {
  const education = [
    {
      degree: "B.Tech in Computer Science Engineering",
      institution: "Graphic Era Hill University",
      duration: "2021 – 2025",
      grade: "8.3 CGPA",
      description: "Comprehensive study of computer science fundamentals including algorithms, data structures, software engineering, and system design.",
      highlights: [
        "Strong foundation in programming and software development",
        "Active participation in coding competitions",
        "Project-based learning approach",
        "Focus on practical implementation"
      ]
    },
    {
      degree: "Intermediate, CBSE",
      institution: "Shemford School, Roorkee",
      duration: "2020 – 2021",
      grade: "93.8%",
      description: "Excelled in science and mathematics, building strong analytical and problem-solving foundations.",
      highlights: [
        "Outstanding performance in Mathematics",
        "Strong foundation in Physics and Chemistry",
        "Leadership roles in school activities",
        "Consistent academic excellence"
      ]
    },
    {
      degree: "High School, CBSE",
      institution: "Shemford School, Roorkee",
      duration: "2018 – 2019",
      grade: "92.8%",
      description: "Demonstrated academic excellence across all subjects with particular strength in STEM fields.",
      highlights: [
        "Top performer in the batch",
        "Excellence in Science and Mathematics",
        "Active in extracurricular activities",
        "Strong analytical thinking development"
      ]
    }
  ];

  return (
    <section id="education" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Education</h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            My educational journey that laid the foundation for my technical expertise and problem-solving abilities.
          </p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 md:left-1/2 transform md:-translate-x-px top-0 bottom-0 w-0.5 bg-blue-200"></div>

          {education.map((edu, index) => (
            <div key={index} className={`relative flex items-center mb-16 ${
              index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
            } flex-row`}>
              {/* Timeline dot */}
              <div className="absolute left-8 md:left-1/2 transform -translate-x-1/2 w-6 h-6 bg-blue-600 rounded-full border-4 border-white shadow-lg z-10">
                <div className="absolute inset-0 bg-blue-600 rounded-full animate-ping opacity-20"></div>
              </div>

              <div className={`w-full md:w-1/2 ml-20 md:ml-0 ${
                index % 2 === 0 ? 'md:pr-16' : 'md:pl-16'
              }`}>
                <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                  {/* Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold">
                      {edu.duration}
                    </div>
                    <div className="text-2xl font-bold text-green-600">
                      {edu.grade}
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{edu.degree}</h3>
                  <h4 className="text-lg font-semibold text-blue-600 mb-4">{edu.institution}</h4>
                  <p className="text-gray-600 mb-6 leading-relaxed">{edu.description}</p>

                  {/* Highlights */}
                  <div>
                    <h5 className="text-sm font-semibold text-gray-800 mb-3 uppercase tracking-wide">Key Highlights</h5>
                    <ul className="space-y-2">
                      {edu.highlights.map((highlight, i) => (
                        <li key={i} className="flex items-start">
                          <svg className="w-4 h-4 text-green-500 mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                          <span className="text-gray-600 text-sm">{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="text-center mt-16">
          <div className="bg-white rounded-2xl p-8 shadow-lg max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Academic Excellence</h3>
            <p className="text-gray-600 leading-relaxed mb-6">
              Throughout my educational journey, I have consistently demonstrated academic excellence 
              while building a strong foundation in computer science and mathematics. My education 
              has equipped me with both theoretical knowledge and practical skills essential for 
              modern software development.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">8.3</div>
                <div className="text-gray-500">Current CGPA</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600 mb-2">93.8%</div>
                <div className="text-gray-500">Best Performance</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">4+</div>
                <div className="text-gray-500">Years in CS</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
