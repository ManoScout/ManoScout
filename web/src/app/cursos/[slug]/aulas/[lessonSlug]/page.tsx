import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";

export const revalidate = 0;

export default async function LessonPage({
  params,
}: {
  params: Promise<{ slug: string; lessonSlug: string }>;
}) {
  const { slug, lessonSlug } = await params;

  const course = await prisma.course.findUnique({
    where: { slug },
    include: {
      lessons: { orderBy: { order: "asc" } },
    },
  });

  if (!course || !course.published) {
    notFound();
  }

  const lesson = course.lessons.find((l) => l.slug === lessonSlug);
  if (!lesson) {
    notFound();
  }

  const currentIndex = course.lessons.findIndex((l) => l.id === lesson.id);
  const nextLesson = course.lessons[currentIndex + 1];
  const previousLesson = course.lessons[currentIndex - 1];

  return (
    <div className="mx-auto w-full max-w-4xl flex-1 px-6 py-16">
      <Link
        href={`/cursos/${course.slug}`}
        className="text-sm font-medium text-blue-600 hover:underline"
      >
        ← {course.title}
      </Link>

      <h1 className="mt-4 text-2xl font-bold tracking-tight">{lesson.title}</h1>
      {lesson.description && (
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">{lesson.description}</p>
      )}

      <div className="mt-6 aspect-video w-full overflow-hidden rounded-xl bg-black">
        <iframe
          className="h-full w-full"
          src={lesson.videoUrl}
          title={lesson.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>

      <div className="mt-8 flex items-center justify-between text-sm">
        {previousLesson ? (
          <Link
            href={`/cursos/${course.slug}/aulas/${previousLesson.slug}`}
            className="font-medium text-blue-600 hover:underline"
          >
            ← Aula anterior
          </Link>
        ) : (
          <span />
        )}
        {nextLesson ? (
          <Link
            href={`/cursos/${course.slug}/aulas/${nextLesson.slug}`}
            className="font-medium text-blue-600 hover:underline"
          >
            Próxima aula →
          </Link>
        ) : (
          <span />
        )}
      </div>
    </div>
  );
}
