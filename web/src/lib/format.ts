import type { CourseLevel } from "@prisma/client";

export const levelLabels: Record<CourseLevel, string> = {
  BEGINNER: "Iniciante",
  INTERMEDIATE: "Intermediário",
  ADVANCED: "Avançado",
};
