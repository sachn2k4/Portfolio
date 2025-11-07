import React from "react";
import { experiences } from "./assets/constant.js"; // ✅ correct path

const Experience = () => {
  return (
    <section
      id="experience"
      className="py-20 px-[8vw] md:px-[12vw] font-sans bg-gradient-to-b from-[#0a0a0f] via-[#111827] to-[#0a0a0f] text-white"
    >
      {/* Section Title */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold tracking-wide">EXPERIENCE</h2>
        <div className="w-24 h-1 bg-purple-500 mx-auto mt-4 rounded-full"></div>
        <p className="text-gray-400 mt-4 max-w-2xl mx-auto text-lg">
          A journey through my professional experience and the roles where I
          shaped my skills in web development.
        </p>
      </div>

      {/* Timeline */}
      <div className="relative">
        {/* Center Line */}
        <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-purple-500 to-indigo-500 opacity-40"></div>

        {/* Experience Cards */}
        {experiences.map((exp, index) => (
          <div
            key={exp.id}
            className={`relative flex flex-col sm:flex-row items-center ${
              index % 2 === 0 ? "sm:justify-end" : "sm:justify-start"
            } mb-20`}
          >
            {/* Timeline Dot */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-10 h-10 bg-purple-500 rounded-full border-4 border-[#0a0a0f] shadow-lg"></div>

            {/* Card */}
            <div
              className={`relative bg-gray-900 border border-purple-500/30 shadow-[0_0_20px_rgba(130,69,236,0.3)] rounded-2xl p-6 md:p-8 w-full sm:max-w-md ${
                index % 2 === 0
                  ? "sm:mr-[calc(50%+2rem)]"
                  : "sm:ml-[calc(50%+2rem)]"
              } transition-transform duration-300 hover:scale-[1.03]`}
            >
              {/* Header */}
              <div className="flex items-center space-x-4">
                <div className="w-14 h-14 bg-white rounded-md overflow-hidden shadow-md">
                  <img
                    src={exp.img}
                    alt={exp.company}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-purple-400">
                    {exp.role}
                  </h3>
                  <p className="text-gray-300">{exp.company}</p>
                  <p className="text-gray-500 text-sm mt-1">{exp.date}</p>
                </div>
              </div>

              {/* Description */}
              <p className="mt-4 text-gray-400 leading-relaxed">{exp.desc}</p>

              {/* Skills */}
              <div className="mt-5 flex flex-wrap gap-2">
                {exp.skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="bg-[#8245ec]/20 border border-[#8245ec]/40 text-[#c9b6ff] px-3 py-1 rounded-full text-xs tracking-wide"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
