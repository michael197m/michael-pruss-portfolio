# Michael Pruss Portfolio

A statically rendered personal portfolio built with Next.js, TypeScript, and CSS. The site is content-driven, accessible, responsive, and designed for straightforward Vercel deployment.

## Development

Requirements:

- Node.js 20 or newer
- pnpm

Install dependencies and start the local development server:

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Validation

```bash
pnpm lint
pnpm typecheck
pnpm build
pnpm start
```

## Updating content

Portfolio copy, experience, case studies, skills, principles, and public links live in `data/portfolio.ts`. Components remain presentation-only so most content changes require editing a single file.

The downloadable résumé is stored at `public/michael-pruss-resume.pdf`. Keep this filename when replacing the document, or update the `resume` entry in `data/portfolio.ts`.

## Site URL and metadata

Copy `.env.example` to `.env.local` and set the production origin:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.example
```

This value is used for canonical metadata, the sitemap, social sharing, and structured data. It should not end with a slash.

## Deploying to Vercel

1. Push the repository to GitHub, GitLab, or Bitbucket.
2. Import the repository in Vercel.
3. Keep the detected Next.js framework settings and `pnpm build` build command.
4. Add `NEXT_PUBLIC_SITE_URL` with the final production origin.
5. Deploy, then update the environment variable if Vercel assigned a different canonical domain and redeploy.

No database, server-side service, or runtime secret is required.
