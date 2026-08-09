import Navbar from "@/components/Navbar";

export default function Contact() {
  return (
    <main className="min-h-screen bg-[#faf9f7] text-[#1f1f1f]">
      <Navbar />

      <section className="max-w-6xl mx-auto px-6 py-16">

        {/* Heading */}
        <div className="text-center mb-12">
          <p className="text-[#8b6f47] font-semibold mb-2">
            Get In Touch
          </p>

          <h1 className="text-4xl md:text-5xl font-bold">
            Contact Me
          </h1>

          <p className="text-[#66615c] mt-4 max-w-2xl mx-auto">
            Interested in working together or discussing an internship
            opportunity? Feel free to reach out.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">

          {/* Contact Information */}
          <div className="bg-white border border-[#e8e1d8] rounded-2xl shadow-sm p-8">

            <h2 className="text-2xl font-bold mb-6">
              Let&apos;s Connect
            </h2>

            <p className="text-[#66615c] leading-7 mb-8">
              I&apos;m interested in learning, building new projects, and
              exploring opportunities in software development and
              artificial intelligence.
            </p>

            {/* Email */}
            <div className="mb-6">
              <h3 className="font-semibold text-[#8b6f47] mb-1">
                Email
              </h3>

              <a
                href="mailto:zahraaakhalid304@gmail.com"
                className="text-[#66615c] hover:text-[#8b6f47] transition"
              >
                zahraaakhalid304@gmail.com
              </a>
            </div>

            {/* GitHub */}
            <div className="mb-6">
              <h3 className="font-semibold text-[#8b6f47] mb-1">
                GitHub
              </h3>

              <a
                href="https://github.com/Zahra-hub-AI"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#66615c] hover:text-[#8b6f47] transition"
              >
                github.com/Zahra-hub-AI
              </a>
            </div>

            {/* LinkedIn */}
            <div>
              <h3 className="font-semibold text-[#8b6f47] mb-1">
                LinkedIn
              </h3>

              <a
                href="https://www.linkedin.com/in/zahra-khalid-/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#66615c] hover:text-[#8b6f47] transition"
              >
                linkedin.com/in/zahra-khalid-
              </a>
            </div>

          </div>

          {/* Contact Form */}
          <div className="bg-white border border-[#e8e1d8] rounded-2xl shadow-sm p-8">

            <h2 className="text-2xl font-bold mb-6">
              Send a Message
            </h2>

            <form
              action="https://formsubmit.co/zahraaakhalid304@gmail.com"
              method="POST"
              className="space-y-5"
            >

              {/* Form Settings */}
              <input
                type="hidden"
                name="_subject"
                value="New Portfolio Contact Message"
              />

              <input
                type="hidden"
                name="_template"
                value="table"
              />

              <input
                type="hidden"
                name="_captcha"
                value="false"
              />

              {/* Name */}
              <div>
                <label className="block font-medium mb-2">
                  Name
                </label>

                <input
                  type="text"
                  name="name"
                  placeholder="Your name"
                  required
                  className="w-full border border-[#d8d0c6]
                  bg-[#faf9f7] rounded-lg px-4 py-3
                  outline-none focus:ring-2 focus:ring-[#8b6f47]"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block font-medium mb-2">
                  Email
                </label>

                <input
                  type="email"
                  name="email"
                  placeholder="Your email"
                  required
                  className="w-full border border-[#d8d0c6]
                  bg-[#faf9f7] rounded-lg px-4 py-3
                  outline-none focus:ring-2 focus:ring-[#8b6f47]"
                />
              </div>

              {/* Message */}
              <div>
                <label className="block font-medium mb-2">
                  Message
                </label>

                <textarea
                  name="message"
                  rows={5}
                  placeholder="Write your message..."
                  required
                  className="w-full border border-[#d8d0c6]
                  bg-[#faf9f7] rounded-lg px-4 py-3
                  outline-none focus:ring-2 focus:ring-[#8b6f47]"
                ></textarea>
              </div>

              {/* Button */}
              <button
                type="submit"
                className="w-full bg-[#1f1f1f] text-white
                py-3 rounded-lg font-medium
                hover:bg-[#333333] transition"
              >
                Send Message
              </button>

            </form>

          </div>

        </div>
      </section>
    </main>
  );
}