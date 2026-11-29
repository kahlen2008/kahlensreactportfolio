# Kahlen Ong — React Portfolio

My portfolio rebuilt as a React single-page app with React Router v6 (Web Programming, Week 13 Friday homework).

**Live site:** https://kahlen2008.github.io/kahlensreactportfolio/

## Homework checklist

| Requirement | Where |
|---|---|
| React SPA with React Router v6 | [`src/main.jsx`](src/main.jsx) (`BrowserRouter`), [`src/App.jsx`](src/App.jsx) (`Routes`) |
| Home, About, Projects, Contact pages | [`src/pages/`](src/pages) |
| Shared Layout with `NavLink` nav | [`src/components/Layout.jsx`](src/components/Layout.jsx) (`<Outlet />`), [`src/components/Navbar.jsx`](src/components/Navbar.jsx) |
| Projects data in a separate `data.js` | [`src/data.js`](src/data.js) — the Projects page maps over this array |
| Detail page for each project at `/projects/:id` | [`src/pages/ProjectDetail.jsx`](src/pages/ProjectDetail.jsx) (`useParams`) |
| React-controlled contact form that logs to the console | [`src/pages/Contact.jsx`](src/pages/Contact.jsx) |

Extras: a 404 page for unknown URLs, a "project not found" page for bad ids, a technology filter on the Projects page, and the original scroll-animated home intro (GSAP).

## Routes

| URL | Page |
|---|---|
| `/` | Home |
| `/about` | About |
| `/projects` | All projects (with filter) |
| `/projects/:id` | One project, e.g. `/projects/recipeplan` |
| `/contact` | Contact form |
| anything else | 404 |

## Run it locally

```bash
npm install
npm run dev
```

## Deploying to GitHub Pages

Pushing to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which builds the site and publishes it to GitHub Pages.
In the repo's **Settings → Pages**, the source must be set to **GitHub Actions**.

Two settings make React Router work on GitHub Pages:

- `base: '/kahlensreactportfolio/'` in [`vite.config.js`](vite.config.js), which is also passed to `BrowserRouter` as `basename`.
- [`scripts/spa-fallback.js`](scripts/spa-fallback.js) copies `index.html` to `404.html` after each build, so opening or refreshing a URL like `/projects/recipeplan` loads the app instead of GitHub's 404 page.
