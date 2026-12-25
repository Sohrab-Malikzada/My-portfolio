# Project rules

- Keep personal portfolio information in `src/data/portfolio.ts` and consume it in both the website and PDF to prevent conflicting resume details.
- Render project repository links only when a repository URL is supplied; never substitute a personal profile for missing project code.
- Label supplied team organization links as team GitHub links, not project code, and show live-demo links only when supplied, so link destinations remain accurate.
- Bundle project screenshots in `src/assets` with optimized Vite imports when standalone deployment is required, so images work on Vercel without Lovable-specific serving paths.
- Import only the used simple-icons exports into the explicit TechIcon registry to keep initial JavaScript small.
- Load PDF generation only on download clicks so jsPDF stays outside the initial page bundle.
- Use vite-imagetools WebP variants for bundled website images; keep original sources available for PDF export.
- Keep above-the-fold content visible immediately and decorative backgrounds static to avoid delayed paint and continuous GPU work.
