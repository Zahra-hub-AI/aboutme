import Navbar from "@/components/Navbar";

export default function Projects() {
  const projects = [
    {
      title: "AI Study Assistant",
      description:
        "An AI-focused study assistant web application designed to help students with learning and study-related tasks.",
      technologies: ["Next.js", "TypeScript", "React", "Tailwind CSS"],
      github: "https://github.com/Zahra-hub-AI/aistudyassistant",
      demo: "https://aistudyassistant-kappa.vercel.app",
    },
    {
      title: "Job Listing",
      description:
        "A modern job listing web application for browsing and exploring job opportunities through a clean and responsive interface.",
      technologies: ["Next.js", "TypeScript", "React", "Tailwind CSS"],
      github: "https://github.com/Zahra-hub-AI/joblisting",
      demo: "https://joblisting-indol.vercel.app",
    },
    {
      title: "Attendance Management System",
      description:
        "A database-driven attendance management system for managing student records and attendance information efficiently.",
      technologies: ["PHP", "MySQL", "HTML", "CSS"],
      github:
        "https://github.com/AMS-Complete/Attendance-Management-System",
    },
    {
      title: "Mystery Escape Room",
      description:
        "An interactive mystery escape room website featuring animations, visual effects, and an immersive user experience.",
      technologies: ["Next.js", "TypeScript", "React", "Tailwind CSS"],
      github: "https://github.com/Zahra-hub-AI/mysteryroom",
    },
  ];

  return (
    <main className="min-h-screen bg-[#faf9f7] text-[#1f1f1f]">
      <Navbar />

      <section className="max-w-6xl mx-auto px-6 py-16">

        {/* Heading */}
        <div className="text-center mb-12">
          <p className="text-[#8b6f47] font-semibold mb-2">
            My Work
          </p>

          <h1 className="text-4xl md:text-5xl font-bold">
            My Projects
          </h1>

          <p className="text-[#66615c] mt-4 max-w-2xl mx-auto">
            A collection of projects I have built using modern web
            technologies, databases, and AI-focused development.
          </p>
        </div>

        {/* Projects */}
        <div className="grid md:grid-cols-2 gap-8">

          {projects.map((project) => (
            <div
              key={project.title}
              className="bg-white border border-[#e8e1d8]
              rounded-2xl shadow-sm p-8
              hover:shadow-lg transition duration-300"
            >
              {/* Project Title */}
              <h2 className="text-2xl font-bold mb-4">
                {project.title}
              </h2>

              {/* Description */}
              <p className="text-[#66615c] leading-7 mb-6">
                {project.description}
              </p>

              {/* Technologies */}
              <div className="flex flex-wrap gap-2 mb-8">
                {project.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="bg-[#eee9e2] text-[#5f4b32]
                    px-3 py-1 rounded-full text-sm font-medium"
                  >
                    {technology}
                  </span>
                ))}
              </div>

              {/* Buttons */}
              <div className="flex gap-3">

                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#1f1f1f] text-white
                  px-5 py-2.5 rounded-lg font-medium
                  hover:bg-[#333333] transition"
                >
                  GitHub
                </a>

                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-[#c9c0b4]
                    bg-[#faf9f7] text-[#5f4b32]
                    px-5 py-2.5 rounded-lg font-medium
                    hover:bg-[#f1eee9] transition"
                  >
                    Live Demo
                  </a>
                )}

              </div>
            </div>
          ))}

        </div>
      </section>
    </main>
  );
}