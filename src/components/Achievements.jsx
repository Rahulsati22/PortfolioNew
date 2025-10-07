// components/Achievements.js
import React from 'react';

const Achievements = () => {
    const achievements = [
        {
            title: "LeetCode Top 5K",
            description: "Ranked under 5,000 on LeetCode among 5 million students",
            icon: "🏆",
            stat: "Top 0.1%",
            color: "from-yellow-400 to-orange-500"
        },
        {
            title: "2000+ Problems Solved",
            description: "Solved over 2000 coding problems across various platforms",
            icon: "🧩",
            stat: "2000+",
            color: "from-blue-500 to-purple-600"
        },
        {
            title: "CodeStudio Rating 2160",
            description: "Achieved a competitive rating of 2160 on CodeStudio platform",
            icon: "⭐",
            stat: "2160",
            color: "from-purple-500 to-pink-500"
        },
        {
            title: "University Rank #1",
            description: "Ranked 1st in the university on GeeksforGeeks platform",
            icon: "👑",
            stat: "#1",
            color: "from-green-400 to-blue-500"
        },
        {
            title: "Flipkart Grid Qualifier",
            description: "Successfully cleared Flipkart Grid level 1.1 competition",
            icon: "🎯",
            stat: "Qualified",
            color: "from-red-400 to-pink-500"
        },
        {
            title: "Academic Excellence",
            description: "Maintaining 8.3 CGPA in Computer Science Engineering",
            icon: "📚",
            stat: "8.3/10",
            color: "from-indigo-500 to-purple-600"
        }
    ];

    return (
        <section id="achievements" className="py-20 bg-white relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5">
                <div className="absolute inset-0" style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.1'%3E%3Cpath d='m36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
                }}></div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-gray-900 mb-4">Achievements & Recognition</h2>
                    <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
                    <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
                        Milestones that showcase my dedication to continuous learning and excellence in competitive programming and academics.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {achievements.map((achievement, index) => (
                        <div
                            key={index}
                            className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100 cursor-pointer"
                        >
                            {/* Icon and Background */}
                            <div className="relative mb-6">
                                <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${achievement.color} flex items-center justify-center text-3xl shadow-lg mx-auto group-hover:scale-110 transition-transform duration-300`}>
                                    {achievement.icon}
                                </div>
                                {/* Glow Effect */}
                                <div className={`absolute inset-0 w-20 h-20 rounded-full bg-gradient-to-br ${achievement.color} opacity-0 group-hover:opacity-20 blur-xl mx-auto transition-opacity duration-300`}></div>
                            </div>

                            {/* Content */}
                            <div className="text-center">
                                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-200">
                                    {achievement.title}
                                </h3>
                                <p className="text-gray-600 mb-4 leading-relaxed">
                                    {achievement.description}
                                </p>

                                {/* Stat */}
                                <div className={`inline-block px-4 py-2 rounded-full bg-gradient-to-r ${achievement.color} text-white font-bold text-lg shadow-md group-hover:shadow-lg transition-shadow duration-300`}>
                                    {achievement.stat}
                                </div>
                            </div>

                            {/* Hover Effect Border - Fixed positioning */}
                            <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${achievement.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none`}></div>
                        </div>
                    ))}
                </div>

                {/* Call to Action */}
                <div className="text-center mt-16">
                    <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 max-w-4xl mx-auto">
                        <h3 className="text-2xl font-bold text-gray-900 mb-4">
                            Always Striving for Excellence
                        </h3>
                        <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                            These achievements represent my journey of continuous learning and growth.
                            I'm always looking for new challenges and opportunities to push my limits further.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <a
                                href="#contact"
                                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200"
                            >
                                Let's Connect
                            </a>
                            <a
                                href="#projects"
                                className="border-2 border-gray-300 hover:border-blue-600 text-gray-700 hover:text-blue-600 px-8 py-3 rounded-lg font-semibold transition-all duration-200"
                            >
                                View My Work
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Achievements;
