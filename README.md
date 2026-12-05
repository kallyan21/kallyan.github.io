# Lily & Bird

A personal Jekyll blog: sidebar, categories, tags, archives, search, math (MathJax), RSS, pagination.
It uses only plugins GitHub Pages supports, so no build setup is needed to publish.

## Put it online (GitHub Pages)

1. Create a GitHub account, then a new **public** repository.
   - Named `YOUR-USERNAME.github.io` for the address `https://YOUR-USERNAME.github.io`.
   - Any other name gives `https://YOUR-USERNAME.github.io/REPO-NAME` (then set `baseurl: "/REPO-NAME"` in `_config.yml`).
2. Upload everything in this folder to the repository (drag and drop on github.com works).
3. In the repository: Settings, Pages, Source: "Deploy from a branch", branch `main`, folder `/ (root)`.
4. Wait a minute or two and open the address.

## Edit

- `_config.yml`: title, tagline, your name, GitHub username, email, URL.
- `about.md`: the About page.
- `_posts/YYYY-MM-DD-title.md`: one file per post. Start each with:

      ---
      title: My post title
      categories: [Life]
      tags: [notes]
      ---

- Math: `$x^2$` inline, `$$ ... $$` as a block.
- Colors and fonts: top of `assets/css/style.css`.

## Preview on your computer (optional)

Install Ruby, then in this folder:

    bundle install
    bundle exec jekyll serve

and open http://localhost:4000.
