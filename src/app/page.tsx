import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#faf9f7] text-[#1f1f1f]">
      <Navbar />

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto min-h-[calc(100vh-80px)] px-6 py-16 flex items-center">
        <div className="grid md:grid-cols-2 gap-12 items-center w-full">

          {/* Text */}
          <div>
            <p className="text-[#8b6f47] font-semibold text-lg mb-3">
              AI Student & Aspiring Software Developer
            </p>

            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Hi, I&apos;m{" "}
              <span className="text-[#8b6f47]">
                Zahra Khalid
              </span>
            </h1>

            <p className="text-[#66615c] text-lg leading-8 mt-6 max-w-xl">
              I am a Bachelor of Artificial Intelligence student passionate
              about software development, modern web technologies, and
              AI-powered applications.
            </p>

            <p className="text-[#66615c] leading-7 mt-4 max-w-xl">
              I enjoy building practical projects using Next.js, React,
              TypeScript, Tailwind CSS, databases, and AI technologies.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4 mt-8">

              <Link
                href="/projects"
                className="bg-[#1f1f1f] text-white px-6 py-3 rounded-lg
                font-medium hover:bg-[#333333] transition"
              >
                View My Projects
              </Link>

              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-[#c9c0b4] bg-white
                px-6 py-3 rounded-lg font-medium
                hover:bg-[#f1eee9] transition"
              >
                View Resume
              </a>

            </div>

            {/* Skills */}
            <div className="flex flex-wrap gap-3 mt-8">

              <span className="bg-[#eee9e2] text-[#5f4b32] px-3 py-1 rounded-full text-sm">
                Next.js
              </span>

              <span className="bg-[#eee9e2] text-[#5f4b32] px-3 py-1 rounded-full text-sm">
                TypeScript
              </span>

              <span className="bg-[#eee9e2] text-[#5f4b32] px-3 py-1 rounded-full text-sm">
                React
              </span>

              <span className="bg-[#eee9e2] text-[#5f4b32] px-3 py-1 rounded-full text-sm">
                Tailwind CSS
              </span>

              <span className="bg-[#eee9e2] text-[#5f4b32] px-3 py-1 rounded-full text-sm">
                AI
              </span>

            </div>
          </div>

          {/* Professional Image */}
          <div className="flex justify-center md:justify-end">
            <div className="relative">

              <div className="absolute -inset-4 bg-[#e8dfd2] rounded-full blur-2xl opacity-70"></div>

              <Image
                src="/profile-professional.png"
                alt="Zahra Khalid"
                width={400}
                height={500}
                className="relative w-72 h-80 md:w-96 md:h-[480px]
                object-cover rounded-2xl shadow-xl"
                priority
              />

            </div>
          </div>

        </div>
      </section>
    </main>
  );
}