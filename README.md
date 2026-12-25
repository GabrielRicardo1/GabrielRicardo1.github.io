**English** | [Português](README.pt-BR.md)

# gabrielricardo1.github.io

My personal site: who I am, where I have worked and the projects, each told from the problem to the result.

Live at https://gabrielricardo1.github.io/

## Pages

- **Home** (`/`): introduction, the three main projects, a map of the projects by technology, data and markets, and the latest commits.
- **Projects** (`/projetos/`): every project, filterable by area and by whether it is live. Main projects and studies have their own page (`/projetos/<id>/`) with an executive reading and a technical one that opens the code and architecture details.
- **Markets** (`/mercado/`): the financial market side of the projects (Lastro and Trava), with the findings and where to check them.
- **Career** (`/sobre/`): experience, education, certifications and skills, each pointing to where it can be checked.
- **Resume** (`/curriculo/`): a print-ready page, with the same content as a PDF to download.

The site opens in Brazilian Portuguese and has a `PT-BR | EN` switch in the header. The switch is instant and does not reload the page: the HTML ships with both languages and the choice is kept in `localStorage` (key `lang`), so it carries over to the other pages and to the project sites under the same domain.

## How it is built

- [Astro](https://astro.build) generating static pages, with no UI framework. The little JavaScript there is (language switch, filters, charts, gallery, live GitHub data) runs directly in the browser.
- Hand-written CSS, no component library. Newsreader, Geist and Geist Mono fonts served by the site itself.
- Charts are SVG built at build time from series extracted from the project repositories (`src/data/series/`).
- Repository data (languages, commits, dates) comes from the GitHub API at build time; which repositories appear is chosen by hand in `src/data/repos.json`. In the browser, the page fetches the current version from the API and caches it for 15 minutes.
- Published by GitHub Actions to GitHub Pages on every push to `main` and once a day, to refresh the GitHub numbers.

### Code in Portuguese

My other repositories follow the rule of code in English and notebook text in Portuguese. This one is the documented exception: the site is written for a Brazilian audience first, so file names, identifiers, comments and the maintenance guide ([MANUTENCAO.md](MANUTENCAO.md)) are in Portuguese. The English version of every visible text lives in `src/i18n/en.ts`, in the `en` block of each project YAML and in the `en` field of each profile item.

## Running locally

Requires Node 24 or newer, the same version the deploy uses (`engines` in `package.json`).

```bash
npm ci
npm run dev        # http://localhost:4321
```

Before pushing a change, run the same checks as the deploy:

```bash
npm run check      # types and project content (astro check)
npm run i18n       # Portuguese and English in step: keys, en blocks, numbers
npm run build
npm run links      # broken internal links in dist/
```

The deploy stops at the first one that fails, so a change that skips them can leave the site on the previous version.

To add a project, replace images, update the charts or regenerate the resume PDF, see [MANUTENCAO.md](MANUTENCAO.md) (in Portuguese). The Python scripts in `scripts/` (`dados_projetos.py` and `imagens.py`) run by hand, outside the build; their packages are in `scripts/requirements.txt`.

## Structure

```
src/
  content/projetos/   one YAML file per project, with the English version in the en block
  data/               profile and experience (perfil.ts), skills, categories, chosen repositories,
                      GitHub data, image sizes and chart series
  i18n/               interface texts (pt-BR.ts, en.ts) and the parity check between them
  components/         interface pieces, charts (graficos/) and project page parts (projeto/)
  layouts/Base.astro  head, header, footer and the language script that runs before first paint
  lib/                helpers for data, chart scales, inline Markdown and safe inline JSON
  pages/              home, projects hub, project page, markets, career, resume and 404
  scripts/            browser code: language switch (idioma.ts) and live GitHub data (github-vivo.ts)
  styles/global.css   colors, typography and base components
scripts/              GitHub data, link and translation checks, share images, resume PDF,
                      chart series and project images
public/               images, icons, share images and the resume PDF
```

## Disclaimers

The market data used in the projects comes from public sources. Screens marked as simulated use made-up data for demonstration. Nothing here is investment advice.
