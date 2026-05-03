import { Layout, Smartphone, Code, Server, Database, BrainCircuit, Globe, Braces, Terminal, FileCode2, Cpu, Wrench } from 'lucide-react';

export const portfolioData = {
  personal: {
    name: "Mohit Deepak Marathe",
    role: "B.Tech Computer Engineering Student | Tech Enthusiast",
    tagline: "Bridging logic and creativity to build elegant digital solutions.",
    bio: "I am a passionate Computer Engineering student with a deep interest in technology and innovation. I enjoy building smart systems, automating workflows, and solving complex problems with efficient code. My approach combines a strong technical mindset with a hint of creativity—drawing inspiration from music and art to craft seamless, engaging user experiences.",
    education: {
      degree: "B.Tech in Computer Engineering",
      institution: "R. C. Patel Institute of Technology, Shirpur",
      period: "2024 - Present",
    },
    email: "mohitmarathe19092006@gmail.com",
    github: "https://github.com/mohitmarathe19",
    linkedin: "https://www.linkedin.com/in/mohit-marathe-65ab3832b/",
  },
  experience: [
    {
      id: 1,
      title: "Intern",
      company: "Infosys Springboard 6.0",
      period: "Recent",
      description: "Worked on practical problem-solving scenarios, gaining valuable exposure to industry-level tools, concepts, and software development methodologies.",
    }
  ],
  projects: [
    {
      id: 1,
      title: "Smart Cooking Assistant for Commercial Purpose",
      description: "An AI-based cooking guidance system specifically designed to optimize efficiency, recipe consistency, and workflow in commercial kitchens.",
      tech: ["AI/ML", "React", "Node.js"],
      github: "https://github.com/mohitmarathe19",
      demo: "#",
      image: "/cooking_assistant.png"
    },
    {
      id: 2,
      title: "Smart Password Generator",
      description: "A secure utility that generates highly customizable passwords with a built-in strength indicator to enforce best security practices.",
      tech: ["HTML", "CSS", "JavaScript"],
      github: "https://github.com/mohitmarathe19",
      demo: "#",
      image: "/password_generator.png"
    },
    {
      id: 3,
      title: "Smart Timetable Builder for College",
      description: "An automated scheduling tool that allocates classes and resources using logic-based constraints to effectively avoid conflicts.",
      tech: ["React", "Node.js", "MongoDB"],
      github: "https://github.com/mohitmarathe19",
      demo: "#",
      image: "/timetable_builder.png"
    }
  ],
  skills: {
    frontend: [
      { name: "HTML", icon: Globe },
      { name: "CSS", icon: Layout },
      { name: "JavaScript", icon: Braces },
      { name: "React", icon: Code },
    ],
    backend: [
      { name: "C", icon: Terminal },
      { name: "Java", icon: FileCode2 },
      { name: "Node.js", icon: Server },
      { name: "Python", icon: Cpu },
    ],
    tools: [
      { name: "Git", icon: Terminal },
      { name: "VS Code", icon: Wrench },
    ]
  }
};
