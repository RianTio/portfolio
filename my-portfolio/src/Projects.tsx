const projects = [
  {
    title: "Portfolio",
    description: "My Portfolio Website",
    tech: ["React", "Tailwind", "TypeScript"],
    link: "",
  },
  {
    title: "MechaDetect",
    description: "Using AI to make an LLM to detect AI-generated images. Built for Tiktok Techjam 2026",
    tech: ["Claude", "Python"],
    link: "https://github.com/dalzyu/MechaDetect",
  },
  {
    title: "Accord",
    description: "Using AI to make three AI agents (ATC, Pilot, Ground) negotiate recovery plans for delayed flight arrivals, validated against nine hard constraints for human review. Built for Anthropic Hackathon 2026. ",
    tech: ["Claude", "TypeScript"],
    link: "https://github.com/Gordi0n/hackathon",
  },
];

function Projects() {
  return (
    <section
      id="projects"
      className="max-w-5xl mx-auto px-6 py-20 border-t border-darkgrey/20"
    >
      <h2 className="text-2xl sm:text-3xl font-bold mb-10">Projects</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <div
            key={project.title}
            className="border border-darkgrey rounded-lg p-5 flex flex-col justify-between bg-nearwhite hover:-translate-y-1 transition-transform"
          >
            <div>
              <h3 className="text-xl font-bold mb-2">{project.title}</h3>
              <p className="text-sm text-darkgrey/80 mb-4">
                {project.description}
              </p>
            </div>

            <div>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((item) => (
                  <span
                    key={item}
                    className="text-xs px-2 py-1 border border-darkgrey/40 rounded-md"
                  >
                    {item}
                  </span>
                ))}
              </div>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium underline underline-offset-4 hover:opacity-75"
              >
                View Project →
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
