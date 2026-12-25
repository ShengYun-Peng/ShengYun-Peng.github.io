# AGENT.md

Guidance for contributors working on this Jekyll site.

## Build & Development

```bash
bundle install          # install dependencies
bundle exec jekyll serve  # local dev server at http://localhost:4000
```

Requires Ruby with Bundler. Uses `github-pages` gem for GitHub Pages compatibility.

## Architecture

This is a **metadata-driven Jekyll academic homepage** forked from [Fred Hohman's template](https://github.com/fredhohman/fredhohman.github.io). Content is primarily driven by YAML data files and Markdown front matter, not prose.

### Content Model

- **Publications** live in `_posts/papers/YYYY-MM-DD-<slug>.md` with rich front matter (authors, venue, links, figures, awards, etc.). The `featured: true` and `feature-order` fields control homepage display.
- **People** are registered in `_data/people.yaml` with URLs and headshots. Authors in papers are referenced by name and resolved against this file. The site owner has `me: true` and renders bold.
- **CV sections** (education, experience, awards, talks, funding, mentoring, reviewer roles, etc.) each have a corresponding `_data/*.yaml` file rendered by matching `_includes/cv/*.html` partials.

### Layout Hierarchy

```
default.html → head.html + header.html + content + footer.html
├── home.html    → index.md (intro + featured papers via feature.html)
├── cv.html      → cv.md (renders all _data/ YAML through cv/ includes)
├── paper.html   → individual paper detail pages
├── project.html → interactive paper pages, including unfeatured projects
├── page.html    → blog.md, tools.md
└── post.html    → blog posts
```

### Key Includes

- `feature.html` — featured publication cards with venue badges and action links
- `project/` — interactive examples, method figures, results and videos for project pages
- `person.html` / `person-image.html` — author name/photo rendering with people.yaml lookup
- `_includes/cv/` — 17 partials for CV section types

## Common Tasks

**Add a publication**: Create `_posts/papers/YYYY-MM-DD-slug.md` with the standard front matter (see existing papers for the template). Add author entries to `_data/people.yaml` if new collaborators. Place figure in `images/papers/`.

**Interactive paper pages** use `layout: project`, which loads `js/project.js`. The final part of the permalink selects `_data/projects/<slug>.yml` and `_includes/project/demos/<slug>.html`. Keep paper metadata, abstract and citation in the post. Put examples, results and their sources in the YAML file and media under `images/projects/`. RECAP keeps its original example data in the post and its custom sections in `_includes/project/recap.html`.

Set `video` in the post and `video_caption` in the project YAML to embed a YouTube video. For interactive demos, `demo` links to the standalone tool and `demo-embed` optionally provides a separate iframe URL. A fixed-width tool can provide an alternative for small screens and reduced motion through `compact_demo`, which selects an include under `_includes/project/`.

Each interactive figure uses the paper's original image. Define `regions` in the project YAML. A `box` gives the left edge, top edge, width and height as percentages of the full image. Pair each crop with an explanation and its supporting table or figure. Check the zoomed image, mobile buttons and keyboard navigation when changing a figure.

**Add a person**: Add entry to `_data/people.yaml` with name, url, and picture filename. Place headshot in `images/people/`.

**Update CV**: Edit the relevant `_data/*.yaml` file (experiences, education, awards, talks, etc.).

## Conventions

- Paper figure images: 2500×1650px, background #F6F6F6
- Author headshots go in `images/people/` matching the `picture` field in `people.yaml`
- Commit messages are terse (e.g., "typo", "latest publications", "update cv")
- `equal-contribution` front matter field renders asterisks on co-first authors
- `projects.md` is unpublished. The homepage links to the full publication list on the CV. Individual paper pages remain public.

## Image previews

Run `ruby _scripts/optimize-images.rb` with libwebp installed after adding or updating paper covers and headshots. Commit the generated WebP files in `images/previews/` with their sources. The site uses the originals when previews are absent. Provide a concise `figure-alt` description and the original figure’s pixel dimensions in `figure-width` and `figure-height`.
