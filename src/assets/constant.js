import inventory from "./tech_logo/inventory.png";
import car from "./tech_logo/car.png";
import resume from "./tech_logo/resume.png";
import webverseLogo from "./s.png";
import htmlLogo from "./tech_logo/html.png";
import cssLogo from "./tech_logo/css.png";
import javascriptLogo from "./tech_logo/javascript.png";
import reactjsLogo from "./tech_logo/reactjs.png";
import nodejsLogo from "./tech_logo/nodejs.png";
import mongodbLogo from "./tech_logo/mongodb.png";
import gitLogo from "./tech_logo/git.png";
import githubLogo from "./tech_logo/github.png";
import pythonLogo from "./tech_logo/python.png";
import postmanLogo from "./tech_logo/postman.png";
import tailwindLogo from "./tech_logo/tailwindcss.png";
import bootstrapLogo from "./tech_logo/bootstrap.png";
import vscodeLogo from "./tech_logo/vscode.png";
import javaLogo from "./tech_logo/java.png";
import cLogo from "./tech_logo/c.png";
import angularLogo from "./tech_logo/angular.png";
import vercelLogo from "./tech_logo/vercel.png";

// 🧠 Skills Section
export const SkillsInfo = [
  { name: "HTML", img: htmlLogo },
  { name: "CSS", img: cssLogo },
  { name: "JavaScript", img: javascriptLogo },
  { name: "React JS", img: reactjsLogo },
  { name: "Angular", img: angularLogo },
  { name: "Node JS", img: nodejsLogo },
  { name: "MongoDB", img: mongodbLogo },
  { name: "Python", img: pythonLogo },
  { name: "C Language", img: cLogo },
  { name: "Java", img: javaLogo },
  { name: "Bootstrap", img: bootstrapLogo },
  { name: "Tailwind CSS", img: tailwindLogo },
  { name: "Git", img: gitLogo },
  { name: "GitHub", img: githubLogo },
  { name: "Postman", img: postmanLogo },
  { name: "VS Code", img: vscodeLogo },
  { name: "Vercel", img: vercelLogo },
];

// 💼 Experience Section
export const experiences = [
  {
    id: 1,
    img: webverseLogo,
    role: "Frontend Developer",
    company: "Nil",
    date: "March 2025 – Present",
    desc: "Turning design ideas into live, interactive, and optimized web pages using modern front-end tools.",
    skills: ["HTML", "CSS", "JavaScript", "React", "Tailwind", "Node.js"],
  },
];

// 🚀 Projects Section
export const projects = [
  {
    id: 1,
    title: "Resume Builder",
    description:
      "A web-based resume builder that allows users to create, edit, and download professional resumes with customizable templates and real-time preview.",
    img: resume,
    tech: ["React", "Tailwind CSS", "Vite"],
    link: "#",
  },
  {
    id: 2,
    title: "Inventory Management",
    description:
      "A full-stack web application to manage product inventory, track stock levels, and generate detailed reports for businesses.",
    img: inventory,
    tech: ["React", "Node.js", "Express", "MongoDB"],
    link: "#",
  },
  {
    id: 3,
    title: "Autonomous Car Detection",
    description:
      "An AI-powered system that detects and tracks vehicles in real-time using computer vision and deep learning techniques.",
    img: car,
    tech: ["Python", "OpenCV", "TensorFlow"],
    link: "#",
  },
];

// 🎓 Education Section
export const education = [
  {
    id: 1,
    degree: "Bachelor of Technology in Computer Science",
    institution: "Greater Noida Institute of Technology, Greater Noida",
    duration: "2022 - 2026",
    description:
      "Pursuing a B.Tech in Computer Science with a focus on software engineering, data structures, algorithms, and full-stack web development. Actively engaged in projects, hackathons, and technical learning.",
  },
  {
    id: 2,
    degree: "Higher Secondary Education (12th)",
    institution: "Angel public School",
    duration: "2020 - 2022",
    description:
      "Completed higher secondary education with a focus on Physics, Chemistry, and Mathematics, building strong analytical and problem-solving skills.",
  },
  {
    id: 3,
    degree: "Secondary Education (10th)",
    institution: "Angel public School",
    duration: "2019 - 2020",
    description:
      "Completed secondary education with distinction, developing foundational knowledge in core subjects and an early interest in technology and computing.",
  },
];
