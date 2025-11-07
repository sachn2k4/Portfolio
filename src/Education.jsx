import React from "react";
import { education } from "./assets/constant.js";

const Education = () => {
  return (
    <section
      id="education"
      className="py-24 px-[8vw] md:px-[12vw] font-sans bg-gradient-to-b from-[#0a0a0f] via-[#111827] to-[#0a0a0f] text-white"
    >
      {/* Section Title */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold tracking-wide">EDUCATION</h2>
        <div className="w-24 h-1 bg-purple-500 mx-auto mt-4 rounded-full"></div>
        <p className="text-gray-400 mt-4 max-w-2xl mx-auto text-lg">
          My academic background and the journey that shaped my technical skills.
        </p>
      </div>

      {/* Education Timeline */}
      <div className="relative border-l-2 border-[#8245ec]/40 ml-4 md:ml-10 space-y-12">
        {education.map((edu) => (
          <div
            key={edu.id}
            className="pl-8 relative transition-all duration-300 hover:-translate-y-1"
          >
            {/* Timeline Dot */}
            <span className="absolute left-[-10px] top-5 w-5 h-5 bg-[#8245ec] rounded-full border-2 border-[#a87df8] shadow-[0_0_10px_rgba(130,69,236,0.6)]" />

            {/* Card */}
            <div className="bg-[#111827] border border-gray-700 rounded-2xl p-6 shadow-[0_0_20px_rgba(130,69,236,0.2)] hover:shadow-[0_0_25px_rgba(130,69,236,0.4)] transition-shadow">
              <h3 className="text-xl font-semibold text-white mb-1">
                {edu.degree}
              </h3>
              <p className="text-[#c9b6ff] font-medium mb-1">
                {edu.institution}
              </p>
              <p className="text-gray-400 text-sm mb-3">{edu.duration}</p>
              <p className="text-gray-400 text-sm leading-relaxed">
                {edu.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;
