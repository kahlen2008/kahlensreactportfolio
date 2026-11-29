// GitHub Pages has no idea about React Router's routes, so opening
// /kahlensreactportfolio/projects/recipeplan directly (or refreshing it)
// would show GitHub's 404 page. Pages serves 404.html for any unknown path,
// so making 404.html a copy of index.html loads the app, and React Router
// then shows the right page for the URL.
import { copyFileSync } from 'node:fs'

copyFileSync('dist/index.html', 'dist/404.html')
console.log('Copied dist/index.html to dist/404.html for GitHub Pages routing')
