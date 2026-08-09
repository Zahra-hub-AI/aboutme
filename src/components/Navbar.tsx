import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full bg-[#faf9f7] border-b border-[#e8e1d8]">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link
          href="/"
          className="text-2xl font-bold text-[#8b6f47]"
        >
          Zahra Portfolio
        </Link>

        {/* Navigation */}
        <div className="flex items-center gap-6">

          <Link
            href="/"
            className="text-[#44403c] hover:text-[#8b6f47] transition"
          >
            Home
          </Link>

          <Link
            href="/about"
            className="text-[#44403c] hover:text-[#8b6f47] transition"
          >
            About
          </Link>

          <Link
            href="/skills"
            className="text-[#44403c] hover:text-[#8b6f47] transition"
          >
            Skills
          </Link>

          <Link
            href="/projects"
            className="text-[#44403c] hover:text-[#8b6f47] transition"
          >
            Projects
          </Link>

          <Link
            href="/contact"
            className="text-[#44403c] hover:text-[#8b6f47] transition"
          >
            Contact
          </Link>

          {/* Resume */}
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#1f1f1f] text-white px-5 py-2 rounded-lg
            hover:bg-[#333333] transition font-medium"
          >
            Resume
          </a>

        </div>
      </div>
    </nav>
  );
}