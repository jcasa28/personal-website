import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="max-w-2xl mx-auto px-6 py-8 flex justify-between items-center">

      <Link href="/" className="text-2xl font-bold tracking-tight">
        jc<span className="text-emerald-400">.</span>
      </Link>

      <div className="flex gap-6 text-sm text-neutral-400">

        <Link
          href="/"
          className="hover:text-white transition-colors"
        >
          Home
        </Link>

        <Link
          href="/projects"
          className="hover:text-white transition-colors"
        >
          Projects
        </Link>

        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-white transition-colors"
        >
          Résumé
        </a>

      </div>

    </nav>
  );
}