import Organization from "@/components/Organization";
import Projects from "@/components/Projects";
import { FileText, Mail, Terminal } from "lucide-react";
import Image from "next/image";
import { FaGithub, FaLinkedin } from "react-icons/fa6";

export default function Home() {
  return (
    <main className="max-w-6xl mx-auto px-6 py-20">
      {/* Profile */}
      <div className="flex items-center gap-6">
        <Image
          src="/me.jpeg"
          alt="Jesus Casasanta"
          width={160}
          height={160}
          className="w-32 h-32 sm:w-40 sm:h-40 rounded-full object-cover shrink-0"
        />

        <div>
          <div>
            <p className="font-mono text-sm text-accent mb-2">$ whoami</p>

            <h1 className="font-mono text-3xl sm:text-4xl font-bold tracking-tight">
              Jesus Casasanta
              <span className="text-accent animate-pulse">_</span>
            </h1>

            <p className="text-muted mt-2">Software Engineer · MSCS @ UNT</p>
          </div>

          {/* <p className="flex items-center gap-1 text-sm text-subtle mt-2">
            <MapPin size={14} />
            Dallas–Fort Worth, Texas
          </p> */}
        </div>
      </div>

      {/* About */}
      <div className="mt-10 space-y-4 text-muted leading-relaxed">
        <p>
          I&apos;m a Computer Science graduate student at the University of
          North Texas.
        </p>

        <p>
          I enjoy building software, contributing to open source, and
          collaborating with other developers. I&apos;m always up for learning
          and building something new.
        </p>
      </div>

      {/* Social links */}
      <div className="flex flex-wrap gap-6 mt-8 text-sm text-muted">
        <a
          href="https://github.com/jcasa28"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 hover:text-foreground transition-colors"
        >
          <FaGithub size={20} />
          GitHub
        </a>

        <a
          href="https://linkedin.com/in/TU_USUARIO"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 hover:text-foreground transition-colors"
        >
          <FaLinkedin size={20} />
          LinkedIn
        </a>

        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 hover:text-foreground transition-colors"
        >
          <FileText size={20} />
          Résumé
        </a>
        <a
          href="mailto:jsuscasasanta@gmail.com"
          className="flex items-center gap-2 hover:text-foreground transition-colors"
        >
          <Mail size={20} />
          jsuscasasanta@gmail.com
        </a>
      </div>

      {/* <Contact /> */}

      <Projects />

      {/* Experience */}
      <section className="mt-16">
        <div className="flex items-center gap-3 mb-6">
          <Terminal size={20} className="text-accent" />

          <h2 className="text-xl font-semibold">Experience</h2>

          <div className="flex-1 h-px bg-border" />
        </div>

        <div className="space-y-6">
          <Organization
            name="Citi"
            role="Production Support Summer Analyst"
            date="Summer 2025"
            logo="/logos/citi.gif"
          />

          <Organization
            name="Apple"
            logo="/logos/apple.jpg"
            role="Specialist / Operations"
            date="2024 – 2025"
          />
        </div>
      </section>

      {/* Education */}
      <section className="mt-12">
        <div className="flex items-center gap-3 mb-6">
          <Terminal size={20} className="text-accent" />

          <h2 className="text-xl font-semibold">Education</h2>

          <div className="flex-1 h-px bg-border" />
        </div>

        <div className="space-y-6">
          <Organization
            name="University of North Texas"
            logo="/logos/unt.jpeg"
            role="M.S. Computer Science"
            date="Present"
          />

          <Organization
            name="Florida International University"
            logo="/logos/fiu.jpg"
            role="B.A. Computer Science"
            date="2026"
            credentialUrl="https://onestop.fiu.edu/registration/academic-records/digital-diplomas/validation/index.html"
            credentialCode="265T-L2I6-JPAC"
          />
        </div>
      </section>
    </main>
  );
}
