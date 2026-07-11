import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { levelLabels } from "@/lib/format";

export const revalidate = 0;

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const course = await prisma.course.findUnique({
    where: { slug },
    include: {
      category: true,
      lessons: { orderBy: { order: "asc" } },
    },
  });

  if (!course || !course.published) {
    notFound();
  }

  return (
    <div className="mx-auto w-full max-w-4xl flex-1 px-6 py-16">
      <span className="text-xs font-semibold uppercase tracking-wide text-blue-600">
        {course.category.name}
      </span>
      <h1 className="mt-2 text-3xl font-bold tracking-tight">{course.title}</h1>
      <p className="mt-4 text-zinc-600 dark:text-zinc-400">{course.description}</p>
      <p className="mt-2 text-sm text-zinc-500">
        Nível: {levelLabels[course.level]} · {course.lessons.length} aulas
      </p>

      <h2 className="mt-10 text-xl font-semibold">Aulas</h2>
      <ol className="mt-4 divide-y divide-zinc-200 rounded-xl border border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
        {course.lessons.map((lesson, index) => (
          <li key={lesson.id}>
            <Link
              href={`/cursos/${course.slug}/aulas/${lesson.slug}`}
              className="flex items-center justify-between gap-4 p-4 hover:bg-zinc-100 dark:hover:bg-zinc-900"
            >
              <span className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-600/10 text-sm font-semibold text-blue-600">
                  {index + 1}
                </span>
                <span className="font-medium">{lesson.title}</span>
              </span>
              <span className="text-sm text-zinc-500">{lesson.durationMin} min</span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
