import Navbar from "@/components/Navbar";

export default function About() {
  return (
    <main className="min-h-screen bg-[#faf9f7] text-[#1f1f1f]">
      <Navbar />

      {/* About Section */}
      <section className="max-w-6xl mx-auto px-6 py-16">

        {/* Heading */}
        <div className="text-center mb-12">
          <p className="text-[#8b6f47] font-semibold mb-2">
            Get To Know Me
          </p>

          <h1 className="text-4xl md:text-5xl font-bold">
            About Me
          </h1>
        </div>

        {/* Introduction */}
        <div className="bg-white border border-[#e8e1d8] rounded-2xl shadow-sm p-8 md:p-10 mb-10">
          <h2 className="text-2xl font-bold text-[#8b6f47] mb-5">
            Who I Am
          </h2>

          <p className="text-[#66615c] text-lg leading-8">
            Hello! I&apos;m{" "}
            <strong className="text-[#1f1f1f]">
              Zahra Khalid
            </strong>
            , a Bachelor of Artificial Intelligence student at the
            University of Sargodha. I am passionate about software
            development, artificial intelligence, and building modern
            web applications.
          </p>

          <p className="text-[#66615c] text-lg leading-8 mt-5">
            I enjoy turning ideas into practical applications and
            continuously learning new technologies. My current focus is
            modern web development using Next.js, TypeScript, React,
            and Tailwind CSS, along with exploring AI-powered
            applications.
          </p>
        </div>

        {/* Education + Career */}
        <div className="grid md:grid-cols-2 gap-8 mb-10">

          {/* Education */}
          <div className="bg-white border border-[#e8e1d8] rounded-2xl shadow-sm p-8">
            <h2 className="text-2xl font-bold text-[#8b6f47] mb-5">
              Education
            </h2>

            <h3 className="text-xl font-semibold">
              Bachelor of Artificial Intelligence
            </h3>

            <p className="text-[#66615c] mt-2">
              University of Sargodha
            </p>

            <p className="text-[#8a857e] mt-2">
              Currently in 4th Semester
            </p>
          </div>

          {/* Career Goal */}
          <div className="bg-white border border-[#e8e1d8] rounded-2xl shadow-sm p-8">
            <h2 className="text-2xl font-bold text-[#8b6f47] mb-5">
              Career Goal
            </h2>

            <p className="text-[#66615c] leading-7">
              My goal is to grow as a software developer and work on
              AI-powered applications that solve real-world problems.
              I am especially interested in combining modern full-stack
              development with artificial intelligence.
            </p>
          </div>

        </div>

        {/* What I Do */}
        <div className="bg-white border border-[#e8e1d8] rounded-2xl shadow-sm p-8 md:p-10">

          <h2 className="text-2xl font-bold text-[#8b6f47] mb-6">
            What I Do
          </h2>

          <div className="grid md:grid-cols-3 gap-6">

            {/* Web Development */}
            <div className="p-6 bg-[#f5f1eb] rounded-xl">
              <h3 className="font-bold text-lg mb-3">
                Web Development
              </h3>

              <p className="text-[#66615c] leading-7">
                Building responsive and modern web interfaces using
                React, Next.js, TypeScript, and Tailwind CSS.
              </p>
            </div>

            {/* AI Applications */}
            <div className="p-6 bg-[#f5f1eb] rounded-xl">
              <h3 className="font-bold text-lg mb-3">
                AI Applications
              </h3>

              <p className="text-[#66615c] leading-7">
                Exploring AI-powered applications and learning how
                AI APIs can be integrated into modern web applications.
              </p>
            </div>

            {/* Problem Solving */}
            <div className="p-6 bg-[#f5f1eb] rounded-xl">
              <h3 className="font-bold text-lg mb-3">
                Problem Solving
              </h3>

              <p className="text-[#66615c] leading-7">
                Enjoying challenges involving programming, databases,
                application development, and learning new technologies.
              </p>
            </div>

          </div>
        </div>

      </section>
    </main>
  );
}