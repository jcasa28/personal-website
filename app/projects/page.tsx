import { Code } from "lucide-react";

export default function Projects() {
  return (
    <main className="max-w-2xl mx-auto px-6 py-20">
      <h1 className="text-3xl font-semibold tracking-tight">Projects</h1>

      <p className="text-neutral-400 mt-3">
        Things I&apos;ve built and contributed to.
      </p>

      <div className="mt-10 space-y-4">
        <a
          href="https://github.com/LearningCircuit/local-deep-research"
          target="_blank"
          rel="noopener noreferrer"
          className="block border border-neutral-800 rounded-xl p-6 hover:border-neutral-500 transition-colors"
        >
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-medium">Local Deep Research</h2>

            <Code size={20} className="text-neutral-400" />
          </div>

          <p className="mt-2 text-sm text-neutral-400 leading-relaxed">
            Open-source AI research platform. Contributor to local model
            discovery and Ollama integration.
          </p>

          <div className="flex flex-wrap gap-2 mt-5">
            {["Python", "JavaScript", "Ollama", "Open Source"].map((tech) => (
              <span
                key={tech}
                className="text-xs bg-neutral-800 text-neutral-300 px-3 py-1 rounded-full"
              >
                {tech}
              </span>
            ))}
          </div>
        </a>
        <a
          href="https://github.com/jcasa28/PanthersMarketplace"
          target="_blank"
          rel="noopener noreferrer"
          className="block border border-neutral-800 rounded-xl p-6 hover:border-neutral-500 transition-colors"
        >
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-medium">Panthers Marketplace</h2>

            <Code size={20} className="text-neutral-400" />
          </div>

          <p className="text-xs text-emerald-400 mt-1">
            Project Lead & iOS Developer
          </p>

          <p className="mt-3 text-sm text-neutral-400 leading-relaxed">
            An iOS marketplace for FIU students. Led a team of five, coordinated
            development sprints, managed project documentation, and contributed
            to the authentication system.
          </p>

          <div className="flex flex-wrap gap-2 mt-5">
            {["Swift", "SwiftUI", "Supabase", "MVVM", "Agile"].map((tech) => (
              <span
                key={tech}
                className="text-xs bg-neutral-800 text-neutral-300 px-3 py-1 rounded-full"
              >
                {tech}
              </span>
            ))}
          </div>
        </a>
      </div>
    </main>
  );
}
