Fedify Collective website
=========================

This repository contains the source for the Fedify Collective website at
[fedify.org][website]. The Collective develops free/open source software for
ActivityPub and the fediverse. The [Fedify framework documentation][framework]
lives at fedify.dev.

[website]: https://fedify.org/
[framework]: https://fedify.dev/


Run locally
-----------

The site uses Astro and TypeScript and builds static pages for GitHub Pages.
English starts at `/`, Korean at `/ko/`, and Japanese at `/ja/`.

With mise 2026.12.2 or newer, review *mise.toml* in your clone, then run these
commands.

~~~~ sh
mise trust
mise install
mise deps
mise run dev
~~~~

Run `mise run check` for the project checks and `mise run build` to generate
the static site in *dist/*.


Contributing
------------

Before opening a pull request, read the [contribution guide](CONTRIBUTING.md)
and the [AI usage policy](AI_POLICY.md). Use this repository's issue tracker
for problems with the website.


License
-------

The website source is licensed under the [GNU Affero General Public License,
version 3](LICENSE). The Fedify Collective logo is licensed separately under
CC BY-SA 4.0. The [artwork notes](artwork/README.md) give its attribution.
