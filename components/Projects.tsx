import { FaGithub } from "react-icons/fa6";
import { Terminal } from "lucide-react";

const projects = [
  {
    name: "Local Deep Research",
    repository: "local-deep-research",
    role: "Open Source Contributor",
    description:
      "Contributed to a feature that allows users to download and manage local Ollama models directly from the application, including download progress, cancellation, and connection handling.",
    technologies: [
      "Python",
      "JavaScript",
      "Ollama API",
      "REST APIs",
      "Git",
      "GitHub Actions",
    ],
    video: "/projects/local-deep-research.mp4",
    url: "https://github.com/LearningCircuit/local-deep-research",
  },
  {
    name: "Panthers Marketplace",
    repository: "panthers-marketplace",
    role: "Project Lead & iOS Developer",
    description:
      "An iOS marketplace designed for 30,000+ FIU students. Led a five-member team, delegated tasks, coordinated sprints, managed technical documentation, merged feature branches, resolved Git conflicts, and contributed to authentication.",
    technologies: [
      "Swift",
      "SwiftUI",
      "Supabase",
      "PostgreSQL",
      "MVVM",
      "Git",
      "Agile",
    ],
    video: "/projects/panthers.mp4",
    url: "https://github.com/jcasa28/PanthersMarketplace",
  },
];

export default function Projects() {
  return (
    <section className="mt-12">

      {/* Section heading */}
      <div className="flex items-center gap-3 mb-6">

        <Terminal size={20} className="text-accent" />

        <h2 className="text-xl font-semibold">
          Selected Projects
        </h2>

        <div className="flex-1 h-px bg-border" />

      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

        {projects.map((project) => (
          <a
            key={project.name}
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col border border-border rounded-xl overflow-hidden transition-all duration-300 hover:border-accent hover:-translate-y-1 hover:shadow-lg"
          >

            {/* Terminal window header */}
            <div className="flex items-center gap-3 px-4 py-3 bg-surface border-b border-border">

              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
              </div>

              <span className="flex-1 text-center text-xs font-mono text-muted truncate">
                {project.repository}
              </span>

              <FaGithub
                size={18}
                className="text-muted group-hover:text-foreground transition-colors"
              />

            </div>

            {/* Project video */}
            <div className="h-64 bg-surface overflow-hidden">

              <video
                src={project.video}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-label={`${project.name} demo`}
                className="w-full h-full object-contain"
              />

            </div>

            {/* Project details */}
            <div className="p-5 flex flex-col flex-1">

              <h3 className="text-lg font-semibold">
                {project.name}
              </h3>

              <p className="text-xs text-accent font-mono mt-2">
                {project.role}
              </p>

              <p className="text-sm text-muted mt-4 leading-relaxed">
                {project.description}
              </p>

              {/* Technologies */}
              <div className="flex flex-wrap gap-2 mt-auto pt-5">

                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-xs text-muted bg-surface border border-border px-2.5 py-1 rounded-md"
                  >
                    {tech}
                  </span>
                ))}

              </div>

            </div>

          </a>
        ))}

      </div>

    </section>
  );
}