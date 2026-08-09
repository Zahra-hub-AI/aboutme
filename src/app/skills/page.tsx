import Navbar from "@/components/Navbar";

export default function Skills() {
  const skillGroups = [
    {
      title: "Frontend Development",
      skills: [
        "HTML",
        "CSS",
        "JavaScript",
        "TypeScript",
        "React",
        "Next.js",
        "Tailwind CSS",
      ],
    },
    {
      title: "AI & Programming",
      skills: [
        "Python",
        "Artificial Intelligence",
        "AI APIs",
        "AI Chatbots",
      ],
    },
    {
      title: "Database & Backend",
      skills: [
        "MySQL",
        "PHP",
        "Node.js",
        "REST APIs",
      ],
    },
    {
      title: "Tools & Platforms",
      skills: [
        "Git",
        "GitHub",
        "Vercel",
        "VS Code",
      ],
    },
  ];

  return (
    <main className="min-h-screen bg-[#faf9f7] text-[#1f1f1f]">
      <Navbar />

      <section className="max-w-6xl mx-auto px-6 py-16">

        {/* Heading */}
        <div className="text-center mb-12">
          <p className="text-[#8b6f47] font-semibold mb-2">
            My Technical Skills
          </p>

          <h1 className="text-4xl md:text-5xl font-bold">
            Skills & Technologies
          </h1>

          <p className="text-[#66615c] mt-4 max-w-2xl mx-auto">
            Technologies and tools I use while building web applications,
            database systems, and AI-focused projects.
          </p>
        </div>

        {/* Skill Cards */}
        <div className="grid md:grid-cols-2 gap-8">

          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="bg-white border border-[#e8e1d8]
              rounded-2xl shadow-sm p-8
              hover:shadow-lg transition duration-300"
            >
              <h2 className="text-2xl font-bold mb-6">
                {group.title}
              </h2>

              <div className="flex flex-wrap gap-3">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="bg-[#eee9e2] text-[#5f4b32]
                    px-4 py-2 rounded-full text-sm
                    font-medium border border-[#e0d7cc]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}

        </div>

        {/* Internship Focus */}
        <div
          className="mt-10 bg-[#1f1f1f] text-white
          rounded-2xl p-8 md:p-10 text-center"
        >
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Currently Learning & Growing
          </h2>

          <p className="text-[#d6d1ca] max-w-3xl mx-auto leading-7">
            I am continuously improving my full-stack development and
            artificial intelligence skills through personal projects,
            academic work, and hands-on learning. I am excited to apply
            these skills in a professional internship environment.
          </p>
        </div>

      </section>
    </main>
  );
}