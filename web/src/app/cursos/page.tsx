import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { levelLabels } from "@/lib/format";

export const revalidate = 0;

export default async function CoursesPage() {
  const courses = await prisma.course.findMany({
    where: { published: true },
    include: { category: true, lessons: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="mx-auto w-full max-w-6xl flex-1 px-6 py-16">
      <h1 className="text-3xl font-bold tracking-tight">Cursos</h1>
      <p className="mt-2 text-zinc-600 dark:text-zinc-400">
        Vídeo aulas práticas para empresas e profissionais de marketing digital.
      </p>

      {courses.length === 0 ? (
        <p className="mt-10 text-zinc-500">Nenhum curso publicado ainda.</p>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <Link
              key={course.id}
              href={`/cursos/${course.slug}`}
              className="flex flex-col rounded-xl border border-zinc-200 p-6 transition-shadow hover:shadow-md dark:border-zinc-800"
            >
              <span className="text-xs font-semibold uppercase tracking-wide text-blue-600">
                {course.category.name}
              </span>
              <h2 className="mt-2 text-lg font-semibold">{course.title}</h2>
              <p className="mt-2 flex-1 text-sm text-zinc-600 dark:text-zinc-400">
                {course.description}
              </p>
              <div className="mt-4 flex items-center justify-between text-sm text-zinc-500">
                <span>{levelLabels[course.level]}</span>
                <span>{course.lessons.length} aulas</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
