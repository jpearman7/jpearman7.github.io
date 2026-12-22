# Joshua Pearman's research site

A three-page Jekyll site served by GitHub Pages from `main`: About (`/`), Research (`/research/`), Publications (`/publications/`). There is no theme; all layout lives in this repo. Keep it simple and plain.

Joshua writes all prose himself (bio, theme paragraphs, project descriptions). Do not draft or reword that text unless he asks. Leave a description empty rather than inventing one.

## Where things live

| To change | Edit |
|---|---|
| Bio | body of `index.md` |
| Name, role line, CV path, links, email text | `_config.yml` |
| A research theme (title, order, intro paragraph) | a file in `_themes/` |
| A project (one tab on the Research page) | a file in `_projects/` |
| Publications | `_data/publications.yml` |
| Page structure | `_layouts/`, `research.html`, `publications.html` |
| Styles, tab behaviour | `assets/css/site.css`, `assets/js/tabs.js` |
| Photo, CV | `assets/img/photo.jpg`, `assets/files/pearman_cv.pdf` |

## Adding a project

Create `_projects/<short-name>.md`. Adding the file adds the tab; no layout changes are needed.

```
---
title: "Full project title"
tab: "Short tab label"          # two or three words
theme: teams                    # must match a `key` in _themes/
order: 3                        # position among the theme's tabs
collaborators: "A. Person and B. Person"      # optional
papers:                                       # optional; shown as a "Papers" list
  - text: "Authors (2026). Title. <i>Journal</i>."     # the full citation
    url: "https://doi.org/..."                # optional
    abstract: |                               # optional; adds an "Abstract" drop-down under the citation
      The paper's abstract, copied word for word. Markdown is allowed,
      and a blank line starts a new paragraph.
figures:                                      # optional, shown in this order
  - src: /assets/img/projects/short-name-what.png
    alt: "What the figure shows"              # required
    caption: "Caption, with source and license for a published figure"   # optional
more: /research/short-name/                   # optional "Read more" link to a longer page
---
One to three sentences describing the project, in Markdown. May be left empty.
```

Abstracts are copied from the paper exactly; never write or summarize one. If a paper has no abstract to hand, leave `abstract` out.

Figures go in `assets/img/projects/`, about 1400px wide, named `<project>-<what>.png`. Use the figure's original caption where there is one, and name the source and license for anything from a published paper. Clicking a figure opens it full size.

A theme with one project shows it without a tab bar. Not shown on the site by design: funding, code or data links, and per-tab links.

## Adding a theme

Create `_themes/<key>.md` with `key`, `title` and `order` in the front matter. The body is the theme's intro paragraph and may be empty.

## Rules that prevent broken builds

- Wrap every YAML string value in double quotes. A bare colon in a title has broken the deploy before. The one exception is `abstract: |`, where the text goes on the indented lines below and needs no quotes.
- In `_data/publications.yml`, `doi` is the bare DOI with no `https://doi.org/` prefix.
- Take DOIs from the paper or the CV. Never guess one.

## Checking a change

GitHub Pages builds with Jekyll 3.10. To build locally without Bundler:

```
gem install jekyll -v 3.10.0
JEKYLL_NO_BUNDLER_REQUIRE=true jekyll build
```

Roblox work is not described on the site beyond the role line until Joshua says what can be public.
