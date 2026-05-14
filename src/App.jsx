import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

export default function Portfolio() {
  const [selectedProject, setSelectedProject] = useState(null);

  const skills = [
    "JavaScript",
    "Node.js",
    "Express.js",
    "React",
    "MongoDB",
    "MySQL",
    "REST APIs",
    "Git & GitHub",
  ];

  const projects = [
    {
      title: "SaaS Backend API",
      description:
        "Scalable backend system with authentication, REST APIs, and database integration.",
      tech: ["Node.js", "Express", "MongoDB"],
      details:
        "Built secure backend with JWT auth, role-based access, and scalable architecture.",
    },
    {
      title: "E-Commerce Dashboard",
      description:
        "Modern admin dashboard for managing products, users, and analytics.",
      tech: ["React", "Tailwind"],
      details:
        "Dashboard includes charts, CRUD operations, and admin control panel.",
    },
    {
      title: "Authentication System",
      description:
        "JWT authentication system with login, register, and protected routes.",
      tech: ["Node.js", "JWT", "MySQL"],
      details:
        "Secure auth system with hashed passwords and token verification.",
    },
  ];

  const socialLinks = [
    { name: "GitHub", link: "https://github.com/alinasser0011" },
    { name: "LinkedIn", link: "https://www.linkedin.com/in/ali-nasser-b63b9a296/" },
    { name: "Email", link: "https://mail.google.com/mail/?view=cm&fs=1&to=alisolimannasser@gmail.com" },
  ];

  return (
    <div className="min-h-screen bg-[#020617] text-white overflow-hidden">
      {/* Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-0 left-0 w-72 h-72 bg-cyan-500/20 blur-3xl rounded-full" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-blue-500/20 blur-3xl rounded-full" />
      </div>

      {/* Navbar */}
      <nav className="sticky top-0 z-50 backdrop-blur-xl bg-black/20 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 py-4 flex justify-between items-center">
          <h1 className="text-xl font-black">
            Ali<span className="text-cyan-400">Nasser</span>
          </h1>

          <div className="hidden md:flex gap-6 text-sm text-gray-300">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-7xl mx-auto px-5 py-20 md:py-28 grid lg:grid-cols-2 gap-16 items-center"
      >
        <div>
          <p className="text-cyan-400 mb-3">Hello, I'm</p>

          <motion.h2
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-7xl font-black leading-tight mb-6"
          >
            Ali Nasser
          </motion.h2>

          <h3 className="text-2xl text-gray-300 mb-6">Full Stack Developer</h3>

          <p className="text-gray-400 mb-8 leading-7">
            Full Stack Developer focused on building scalable APIs and modern web
            applications with clean UI and strong backend architecture.
          </p>

          <div className="flex flex-wrap gap-4 mb-6">
            <a
              href="#projects"
              className="px-5 py-3 rounded-xl bg-cyan-500 text-black font-semibold"
            >
              View Projects
            </a>

            {/* CV Download */}
            <a
              href="/New Text Document.txt"
              download
              className="px-5 py-3 rounded-xl border border-white/20 hover:border-cyan-400"
            >
              Download CV
            </a>

            <a
              href="#contact"
              className="px-5 py-3 rounded-xl border border-white/20"
            >
              Contact Me
            </a>
          </div>

          <div className="flex gap-3 flex-wrap">
            {socialLinks.map((s, i) => (
              <a
                key={i}
                href={s.link}
                target="_blank"
                className="px-4 py-2 text-sm rounded-full border border-white/10 bg-white/5 hover:border-cyan-400"
              >
                {s.name}
              </a>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex justify-center"
        >
          <div className="w-64 h-64 rounded-full bg-gradient-to-tr from-cyan-400 via-blue-500 to-blue-700 p-1">
  <div className="w-full h-full rounded-full overflow-hidden">
    <img
      src="/an.png"
      alt="Ali Nasser"
      className="w-full h-full object-cover"
    />
  </div>
</div>
        </motion.div>
      </motion.section>

      {/* About */}
      <section id="about" className="max-w-7xl mx-auto px-5 py-16">
        <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
          <h2 className="text-3xl font-bold mb-4">About Me</h2>
          <p className="text-gray-400 leading-7">
            I am a Full Stack Developer passionate about building modern web apps,
            scalable backend systems, and smooth user experiences.
          </p>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="max-w-7xl mx-auto px-5 py-16">
        <h2 className="text-3xl font-bold mb-8">Skills</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {skills.map((skill, i) => (
            <div
              key={i}
              className="bg-white/5 border border-white/10 rounded-2xl p-4 text-center"
            >
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="max-w-7xl mx-auto px-5 py-16">
        <h2 className="text-3xl font-bold mb-8">Projects</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <div
              key={i}
              onClick={() => setSelectedProject(p)}
              className="cursor-pointer bg-white/5 border border-white/10 rounded-3xl p-6 hover:border-cyan-400 transition"
            >
              <h3 className="text-xl font-bold mb-2">{p.title}</h3>
              <p className="text-gray-400 mb-4">{p.description}</p>

              <div className="flex flex-wrap gap-2">
                {p.tech.map((t, i) => (
                  <span
                    key={i}
                    className="text-xs px-2 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-cyan-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 flex items-center justify-center p-5 z-50"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              className="bg-[#0b1220] border border-white/10 rounded-3xl p-8 max-w-lg w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <h2 className="text-2xl font-bold mb-4">
                {selectedProject.title}
              </h2>
              <p className="text-gray-400 mb-4">
                {selectedProject.details}
              </p>

              <button
                onClick={() => setSelectedProject(null)}
                className="px-4 py-2 bg-cyan-500 text-black rounded-xl"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Contact */}
      <section id="contact" className="max-w-7xl mx-auto px-5 py-20">
        <div className="text-center bg-white/5 border border-white/10 rounded-3xl p-10">
          <h2 className="text-3xl font-bold mb-4">Let's Work Together</h2>
          <p className="text-gray-400 mb-6">
            Available for freelance and full-time opportunities.
          </p>

          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=alisolimannasser@gmail.com"
            className="px-6 py-3 bg-cyan-500 text-black font-semibold rounded-xl"
          >
            Email Me
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-8 text-gray-500 border-t border-white/10">
        © 2026 Ali Nasser — Full Stack Developer
      </footer>
    </div>
  );
}