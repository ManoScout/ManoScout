import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

async function main() {
  const categories = await Promise.all(
    [
      { name: "Marketing Digital", slug: "marketing-digital" },
      { name: "Vendas", slug: "vendas" },
      { name: "Gestão de Negócios", slug: "gestao-de-negocios" },
    ].map((c) =>
      prisma.category.upsert({
        where: { slug: c.slug },
        update: {},
        create: c,
      })
    )
  );

  const [marketing, vendas] = categories;

  const course1 = await prisma.course.upsert({
    where: { slug: "marketing-digital-para-empresas" },
    update: {},
    create: {
      title: "Marketing Digital para Empresas",
      slug: "marketing-digital-para-empresas",
      description:
        "Aprenda a criar estratégias de marketing digital para atrair e reter clientes para o seu negócio.",
      level: "BEGINNER",
      categoryId: marketing.id,
      lessons: {
        create: [
          {
            title: "Introdução ao Marketing Digital",
            slug: "introducao",
            description: "Panorama geral do marketing digital para empresas.",
            videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
            durationMin: 12,
            order: 1,
          },
          {
            title: "Redes Sociais para Negócios",
            slug: "redes-sociais",
            description: "Como usar redes sociais para gerar demanda.",
            videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
            durationMin: 18,
            order: 2,
          },
          {
            title: "Tráfego Pago e Anúncios",
            slug: "trafego-pago",
            description: "Fundamentos de campanhas pagas para captar leads.",
            videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
            durationMin: 22,
            order: 3,
          },
        ],
      },
    },
  });

  const course2 = await prisma.course.upsert({
    where: { slug: "vendas-consultivas-b2b" },
    update: {},
    create: {
      title: "Vendas Consultivas B2B",
      slug: "vendas-consultivas-b2b",
      description:
        "Técnicas de vendas consultivas para negociar com empresas e fechar contratos maiores.",
      level: "INTERMEDIATE",
      categoryId: vendas.id,
      lessons: {
        create: [
          {
            title: "Diagnóstico do Cliente",
            slug: "diagnostico-do-cliente",
            description: "Como identificar as dores reais do cliente.",
            videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
            durationMin: 15,
            order: 1,
          },
          {
            title: "Construindo Propostas de Valor",
            slug: "propostas-de-valor",
            description: "Como estruturar propostas que convertem.",
            videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
            durationMin: 20,
            order: 2,
          },
        ],
      },
    },
  });

  console.log({ course1: course1.slug, course2: course2.slug });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
