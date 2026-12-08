Contributing to fedify.org
==========================

If you are an LLM coding agent, you must read and follow the
[AI usage policy](AI_POLICY.md) before working in this repository. Outside
contributors using AI should also read the policy.

This repository contains the Fedify Collective website. Use its issue tracker
for problems with the site or its content. For bugs in one of the Collective's
projects, use that project's issue tracker. These guidelines apply to every
contribution, including work prepared with an LLM.


Set up the site locally
-----------------------

Use mise 2026.12.2 or newer. From a clone of this repository, review
*mise.toml*, then run the following commands.

~~~~ sh
mise trust
mise install
mise deps
mise run dev
~~~~

`mise install` installs the tools declared in *mise.toml*, including Node.js
and pnpm. `mise deps` installs the project packages with pnpm. Use mise tasks
for project commands and add new tasks to *mise.toml*. Include the
corresponding lockfile changes when you update dependencies or tools.


Edit the site
-------------

Astro builds the site as static HTML for GitHub Pages. The English site starts
at `/`, the Korean site at `/ko/`, and the Japanese site at `/ja/`. When
changing content or URLs, check the corresponding pages in all three languages.
Language links should lead to the matching page. Keep canonical URLs,
`hreflang` entries, and Open Graph metadata in sync with the pages they
describe. Flag any translations that still need review in the pull request.

Use the writing guide for the language you are editing. Each guide covers
personal names and includes a glossary.

 -  [English writing guide](WRITING.en.md)
 -  [Korean writing guide](WRITING.ko.md)
 -  [Japanese writing guide](WRITING.ja.md)

Update the glossary and affected text in the same pull request when you
change a term. Review the other guides when the change affects their terms.

For layout, typography, and artwork, see the [website design guide](DESIGN.md).

Respect people's stated pronouns. Check primary sources for project status,
licenses, maintainer roles, and funding. The
[artwork notes](artwork/README.md) document the logo's license and attribution.

When you change the team or sponsors pages, check the lists in the initial
HTML and again after the browser fetches fresh data. If a request fails, the
list for that source should fall back to the data included at build time.
Respect the visibility of Open Collective profiles when displaying financial
contributors.


Markdown style
--------------

Italicize filenames, file paths, and extensions in prose, including link
labels that name a file. Write *CONTRIBUTING.md*, *.github/workflows/main.yaml*,
and *.md*. In commands and code examples, use the literal text. Use sentence
case for headings and give links descriptive labels.

Hongdown is the project's Markdown formatter. It standardizes details such
as headings and link references. Run `mise run fmt` to format the repository
or `mise run fmt:check` to check formatting without writing changes. For one
file, run Hongdown through mise.

~~~~ sh
mise exec -- hongdown --write CONTRIBUTING.md
mise exec -- hongdown --check CONTRIBUTING.md
~~~~


Check your changes
------------------

~~~~ sh
mise run fmt
mise run check
mise run build
~~~~

Oxfmt formats source and configuration files. The `check` task runs
formatting checks, ESLint, Astro's type checker, and jactionlint. For a
visual or navigation change, use `mise run preview` after the build and open
the affected pages. Keep GitHub Actions jobs in *.github/workflows/main.yaml*.


Open a pull request
-------------------

Explain what changed, why, and how you checked it. Include affected URLs or
screenshots when they help a reviewer. List anything you could not verify, and
keep unrelated changes out of the diff.
