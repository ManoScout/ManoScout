import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-6 py-24 text-center">
      <h1 className="max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl">
        Marketing digital e capacitação para empresas crescerem online
      </h1>
      <p className="mt-6 max-w-xl text-lg text-zinc-600 dark:text-zinc-400">
        Vídeo aulas, palestras, cursos e serviços digitais em um só lugar.
      </p>
      <Link
        href="/cursos"
        className="mt-8 rounded-full bg-blue-600 px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-blue-700"
      >
        Ver catálogo de cursos
      </Link>
    </div>
  );
}
