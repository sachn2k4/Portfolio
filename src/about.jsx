import React from 'react';
import Tilt from 'react-parallax-tilt';
import ReactTypingEffect from 'react-typing-effect';
import profileimage from './assets/sachin.jpg';

const About = () => {
  return (
    <section
      id="about"
      className="py-12 px-6 md:px-12 lg:px-24 font-sans mt-16 md:mt-24 lg:mt-32"
    >
      <div className="max-w-7xl mx-auto flex flex-col-reverse md:flex-row items-center justify-between gap-12">
        {/* Left Side */}
        <div className="md:w-1/2 text-center md:text-left">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-2 leading-tight">
            Hi, I am
          </h1>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 leading-tight">
            Sachin Maurya
          </h2>

          <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-4 text-[#8245ec] leading-tight">
            <span className="text-white">I am a </span>
            <ReactTypingEffect
              text={[
                'Fullstack Developer',
                'App Developer',
                'UI/UX Designer',
                'Coder',
              ]}
              speed={100}
              eraseSpeed={50}
              typingDelay={500}
              eraseDelay={2000}
              cursorRenderer={(cursor) => (
                <span className="text-[#8245ec]">{cursor}</span>
              )}
            />
          </h3>

          <p className="text-gray-300 text-base md:text-lg leading-relaxed max-w-xl">
            I’m a passionate Full-Stack Developer skilled in the MERN stack
            (MongoDB, Express.js, React, and Node.js). I love building responsive
            and user-friendly web applications with clean design and efficient
            functionality. Proficient in HTML, CSS, JavaScript, Tailwind CSS, and
            Git/GitHub, I focus on creating modern interfaces and scalable back-end
            systems. Always eager to learn and improve, I strive to craft impactful
            digital experiences through clean and effective code.
          </p>

          <a
            href="https://drive.google.com/file/d/18PIk8yPQvHBsfvF6gPMF4qAQ3_Irl7sU/view?usp=drivesdk"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-white py-3 px-8 rounded-full mt-6 text-lg font-bold transition duration-300 transform hover:scale-105"
            style={{
              background: 'linear-gradient(90deg, #8245ec, #a855f7)',
              boxShadow: '0 0 10px #8245ec, 0 0 20px #8245ec, 0 0 40px #8245ec',
            }}
          >
            DOWNLOAD CV
          </a>
        </div>

        {/* Right Side - Profile Image */}
        <div className="md:w-1/2 flex justify-center md:justify-end">
          <Tilt
            className="w-56 h-56 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-[22rem] lg:h-[22rem] border-4 border-[#8245ec] rounded-full shadow-[0_0_40px_rgba(130,69,236,0.5)]"
            tiltMaxAngleX={20}
            tiltMaxAngleY={20}
            perspective={1000}
            scale={1.05}
            transitionSpeed={1000}
          >
            <img
              src={profileimage}
              alt="Sachin Maurya"
              className="w-full h-full rounded-full object-cover"
            />
          </Tilt>
        </div>
      </div>
    </section>
  );
};

export default About;
