// components/Skills.js
import React from 'react';

const Skills = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      skills: [
        { name: "JavaScript", level: 95, icon: "⚡" },
        { name: "TypeScript", level: 90, icon: "🔷" },
        { name: "Java", level: 85, icon: "☕" },
        { name: "Python", level: 80, icon: "🐍" }
      ],
      color: "blue"
    },
    {
      title: "Frontend Technologies",
      skills: [
        { name: "React.js", level: 95, icon: "⚛️" },
        { name: "HTML5", level: 98, icon: "🌐" },
        { name: "CSS3", level: 92, icon: "🎨" },
        { name: "Redux Toolkit", level: 85, icon: "🔄" }
      ],
      color: "purple"
    },
    {
      title: "Backend & Database",
      skills: [
        { name: "Node.js", level: 90, icon: "🟢" },
        { name: "MongoDB", level: 88, icon: "🍃" },
        { name: "Redis", level: 75, icon: "🔴" },
        { name: "REST API", level: 92, icon: "🔌" }
      ],
      color: "green"
    },
    {
      title: "Tools & Others",
      skills: [
        { name: "Socket.io", level: 85, icon: "🔥" },
        { name: "Selenium", level: 80, icon: "🧪" },
        { name: "Git", level: 90, icon: "📝" },
        { name: "DSA", level: 95, icon: "🧠" }
      ],
      color: "orange"
    }
  ];

  const getColorClasses = (color, type = 'bg') => {
    const colors = {
      blue: type === 'bg' ? 'bg-blue-500' : 'text-blue-600',
      purple: type === 'bg' ? 'bg-purple-500' : 'text-purple-600',
      green: type === 'bg' ? 'bg-green-500' : 'text-green-600',
      orange: type === 'bg' ? 'bg-orange-500' : 'text-orange-600'
    };
    return colors[color] || colors.blue;
  };

  return (
    <section id="skills" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Technical Skills</h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            A comprehensive overview of my technical expertise across different domains of software development.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <div key={categoryIndex} className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <h3 className={`text-2xl font-bold ${getColorClasses(category.color, 'text')} mb-8 text-center`}>
                {category.title}
              </h3>
              
              <div className="space-y-6">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="relative">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-3">
                        <span className="text-2xl">{skill.icon}</span>
                        <span className="text-lg font-semibold text-gray-800">{skill.name}</span>
                      </div>
                      <span className="text-sm font-medium text-gray-600">{skill.level}%</span>
                    </div>
                    
                    <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                      <div 
                        className={`h-full ${getColorClasses(category.color)} rounded-full transition-all duration-1000 ease-out relative`}
                        style={{ width: `${skill.level}%` }}
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white opacity-20"></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Additional Skills */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-semibold text-gray-900 mb-8">Core Fundamentals</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {[
              "DBMS",
              "Operating Systems",
              "OOP",
              "Computer Networks",
              "Data Structures",
              "Algorithms",
              "System Design",
              "Problem Solving",
              "Code Optimization",
              "Testing & QA"
            ].map((skill, index) => (
              <div key={index} className="bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200">
                <span className="text-gray-700 font-medium">{skill}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
