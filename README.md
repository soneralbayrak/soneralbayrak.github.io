# soneralbayrak.com

The source of [soneralbayrak.com](https://soneralbayrak.com): a Jekyll site built by
GitHub Pages' own pipeline (no Actions workflow, no build step on your machine).
Every page is a typeset page in the style of the old teaching page — one typeface,
paper and ink, a running head, a title block, numbered sections — and that style
now lives in one place. The homepage adds a portrait and the contact links to its
title block, in the manner of a CV head. Every page exists in English and in
Turkish; the Turkish pages live under `/tr/`.

```
_config.yml            site settings and plugins
_layouts/default.html  the chrome around every page: head, running head, title block, contents, colophon
_includes/             the pieces the layout is made of
_data/strings.yml      interface strings in English and Turkish
_data/nav.yml          the links in the running head (Home, Research, Teaching, Schedule)
assets/css/style.css   the stylesheet
assets/js/main.js      running head, contents highlighting, theme toggle
assets/fonts/          EB Garamond (self-hosted)
assets/images/         the portrait (profile.jpg, 640×640)
index.md               homepage
research/index.md      research page (+ images/ for the photographs)
teaching/index.html    teaching page (+ files/ for the PDFs)
schedule/index.html    schedule page (+ images/schedule.png)
tr/                    the same four pages in Turkish: tr/index.md, tr/research/index.md,
                       tr/teaching/index.html, tr/schedule/index.html
404.html               shown for any address that does not exist
CNAME                  the custom domain
```

## Everyday edits

Each page has a Turkish twin under `tr/`. When you change the text of one, change
the other too; the twins share their files and images (see *Language* below), so
those are only ever replaced in one place.

**Update the teaching page.** Edit `teaching/index.html` and
`tr/teaching/index.html`, and change `last_revised` in the front matter of both.
Section numbers are counted automatically, both in the headings and in the
contents list, so when you add a section, add one line to `toc:` in the front
matter (in order) and nothing else. New PDFs go into `teaching/files/` only.

**Update the schedule.** Replace `schedule/images/schedule.png`; both the English
and the Turkish page show that one file. The pages have no "last revised" line,
on purpose, so nothing else changes.

**Edit the research page.** `research/index.md` and `tr/research/index.md` are
Markdown. A `## Heading {#id}` starts a numbered section; keep the `toc:` list in
the front matter in the same order. Photographs go into `research/images/` only.
Update `last_revised` in both.

**Edit the homepage.** `index.md` is Markdown; `tr/index.md` is its Turkish
twin, so change both. The portrait and the contact links in the title block come
from `photo:` and `links:` in the front matter; `affiliation: false` keeps the
department line off the page; the background lists are the `<ul class="timeline">`
blocks in the body. Update `last_revised` in both. To change the portrait, replace
`assets/images/profile.jpg` with another square image (640×640 is plenty).

## How the pieces fit

- **Dates.** `last_revised` in a page's front matter (`2026-09-19`) is written out
  in the page's language: "19 September 2026" or "19 Eylül 2026". A page without
  it shows no date line.
- **Language.** `lang: tr` in a page's front matter switches the interface
  strings (`_data/strings.yml`), the month names, and the browser's hyphenation.
  A page declares its twin in the other language with `translation:` (see
  `index.md`); that puts the en / tr pair in the running head, next to the theme
  toggle, and adds the `hreflang` tags. On a Turkish page the running head links
  to the Turkish pages (`url_tr` in `_data/nav.yml`). The Turkish pages do not
  carry copies of the PDFs and images: they link to `/teaching/files/…`,
  `/research/images/…` and `/schedule/images/…`, so each file exists once.
- **Running head.** Always visible: Home, Research, Teaching, Schedule, from
  `_data/nav.yml`, with the current page in ink; then the mark, which shows
  the current section while scrolling and the page's title (or `mark:` from the
  front matter, which may be empty) before the first section; then, at the
  right, the language pair and the theme toggle. On a phone the page names wrap
  onto a second line when they must.
- **Contents list.** Shown only on wide screens, in the margin beside the text,
  where it costs the page no height. In one column (phones, narrow windows) it
  is not shown at all.
- **Type size.** The text is set at 21px (17px on phones). If EB Garamond still
  reads thin on a standard-density laptop screen, there is a commented-out rule
  near the top of `assets/css/style.css` that sets the body text in the Medium
  weight on such screens only; uncomment it to try.
- **Mathematics.** Add `math: true` to the front matter of a page and it loads
  KaTeX from jsDelivr (pinned to 0.16); every other page loads nothing from
  anywhere. Write `$$E = mc^2$$` in Markdown — inline inside a paragraph,
  displayed on its own lines. (Do not write `\(…\)` yourself in Markdown text:
  Markdown eats the backslashes. kramdown produces them from `$$` for you.)
- **Theme.** Follows the system until the reader picks one with the toggle; the
  pick is kept in `localStorage` under `theme`, so it holds across all pages.

## Preview on your machine

Optional: GitHub Pages builds the site when you push. To see changes first:

```
bundle install
bundle exec jekyll serve      # http://localhost:4000
```

The `Gemfile` installs the `github-pages` gem, which pins exactly the versions
GitHub uses, so what you see locally is what gets published.

Previewing leaves things behind that do not belong in the repository:
`_site/` (the built pages), `vendor/` and `.bundle/` (the installed gems) and
`Gemfile.lock`. `.gitignore` keeps them out when you use git. If you upload
through GitHub's web page instead, leave them out by hand; the same goes for
any `…:Zone.Identifier` files that Windows adds beside downloaded files.

## Going live

1. Push this repository as `soneralbayrak.github.io` (it replaces the current
   contents of that repository). `CNAME` carries the custom domain; the DNS on
   Cloudflare does not change.
2. In the repository's *Settings → Pages*, the source is "Deploy from a branch",
   the default branch, folder `/ (root)`. Nothing else is needed: the PDFs are
   already in `teaching/files/` and the timetable in `schedule/images/`.
3. Switch off GitHub Pages in the old `teaching` and `schedule` repositories
   (or delete them). Until then, `/teaching/` and `/schedule/` may still be
   served from the old repositories rather than from here.
4. Delete the repositories of the retired blogs when you are ready. Their old
   addresses then show `404.html`, which points visitors to the four pages.
   `universe2048` can stay as it is: a project repository keeps working under
   the domain independently of this one.

## Left for you to check

Search the files for `EDIT`: two comments in `teaching/index.html` mark the
"This semester" table and the document list as things to keep current.

The e-mail address and the background list were taken from your CV; read them
once for anything out of date.
