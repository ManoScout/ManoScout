# ManoScout Web

Plataforma de marketing digital e serviços digitais para empresas: cursos, vídeo aulas, palestras e vitrine de serviços.

## Stack

- [Next.js](https://nextjs.org) (App Router) + TypeScript + Tailwind CSS
- [Prisma](https://www.prisma.io) + PostgreSQL (via `@prisma/adapter-pg`)

## MVP atual

- Catálogo de cursos (`/cursos`)
- Página de curso com lista de aulas (`/cursos/[slug]`)
- Player de vídeo aula (`/cursos/[slug]/aulas/[lessonSlug]`)

## Rodando localmente

1. Suba um Postgres e crie um banco (ou use um já existente).
2. Copie `.env.example` para `.env` e ajuste `DATABASE_URL`.
3. Instale as dependências e aplique as migrations:

   ```bash
   npm install
   npx prisma migrate dev
   npx tsx prisma/seed.ts
   ```

4. Rode o servidor de desenvolvimento:

   ```bash
   npm run dev
   ```

Abra [http://localhost:3000](http://localhost:3000).

## Próximos passos sugeridos

- Palestras/eventos com agenda e inscrição
- Vitrine de serviços digitais de empresas parceiras
- Autenticação e área do usuário (aluno/empresa)
- Monetização (assinatura ou pagamento único)
