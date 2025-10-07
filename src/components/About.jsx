// components/About.js
import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">About Me</h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-6">
              Passionate Developer & Problem Solver
            </h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              I'm a Computer Science Engineer with a 
              strong foundation in full-stack development and competitive programming. My journey 
              spans from teaching Java and web development to building production-ready applications 
              at Digistay.
            </p>
            <p className="text-gray-600 mb-6 leading-relaxed">
              With over 2000+ problems solved across various coding platforms and a top 5,000 
              ranking on LeetCode, I combine strong algorithmic thinking with modern web 
              development skills to create efficient, scalable solutions.
            </p>

            {/* Quick Info */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="border-l-4 border-blue-600 pl-4">
                <h4 className="font-semibold text-gray-900">Current Role</h4>
                <p className="text-gray-600">Full Stack Developer</p>
              </div>
              <div className="border-l-4 border-purple-600 pl-4">
                <h4 className="font-semibold text-gray-900">Location</h4>
                <p className="text-gray-600">India</p>
              </div>
              <div className="border-l-4 border-green-600 pl-4">
                <h4 className="font-semibold text-gray-900">Experience</h4>
                <p className="text-gray-600">6+ Months</p>
              </div>
              <div className="border-l-4 border-orange-600 pl-4">
                <h4 className="font-semibold text-gray-900">Focus</h4>
                <p className="text-gray-600">MERN Stack</p>
              </div>
            </div>

            {/* Contact Links */}
            <div className="flex space-x-4">
              <a
                target='_blank'
                href="https://github.com/Rahulsati22"
                className="bg-gray-800 hover:bg-gray-900 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200"
              >
                GitHub
              </a>
              <a
                target='_blank'
                href="https://www.linkedin.com/in/rahul-sati-9a6389224/"
                className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200"
              >
                LinkedIn
              </a>
            </div>
          </div>

          <div className="relative">
            {/* Code Editor Mockup */}
            <div className="bg-gray-900 rounded-lg shadow-2xl overflow-hidden">
              <div className="bg-gray-800 px-4 py-3 flex items-center space-x-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <div className="ml-4 text-gray-400 text-sm">portfolio.js</div>
              </div>
              <div className="p-6 text-green-400 font-mono text-sm">
                <div className="text-blue-400">const</div> developer = {'{'}
                <div className="ml-4">
                  <div><span className="text-yellow-400">name:</span> <span className="text-green-400">"Rahul Sati"</span>,</div>
                  <div><span className="text-yellow-400">skills:</span> [<span className="text-green-400">"React", "Node.js", "MongoDB"</span>],</div>
                  <div><span className="text-yellow-400">passion:</span> <span className="text-green-400">"Problem Solving"</span>,</div>
                  <div><span className="text-yellow-400">goal:</span> <span className="text-green-400">"Building Amazing Apps"</span></div>
                </div>
                {'}'};
                <div className="mt-4 text-gray-500">// Always learning, always growing</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
