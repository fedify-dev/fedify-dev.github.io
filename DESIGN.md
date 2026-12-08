Fedify Collective website design
================================

Design concept
--------------

The Fedify Collective website is a quiet, practical directory of community-run
free and open source software projects. The Collective's logo, project logos,
and contributor avatars shape its visual identity. Use a restrained palette
and readable type. Make it easy for visitors to find a project, see who
maintains it, and learn how to contribute or donate.


Layout and type
---------------

Use spacing, type size, and weight to show what belongs together. Project links
and maintainer lists are distinct groups. Put a contributor's projects just
below their name, with more space before the next person. Use dividers and
bordered panels sparingly.

Keep body text readable and let each language use its own font and line spacing.
The site uses Atkinson Hyperlegible Next for English, Noto Sans KR for Korean,
and Noto Sans JP for Japanese. Keep Japanese ruby readings at regular weight
even when the base text is bold. Wrap fediverse handles and Matrix addresses in
`<bdi>` and apply the `network-address` class.


Color palette
-------------

| Use                                    | Token       | Light     | Dark      |
| -------------------------------------- | ----------- | --------- | --------- |
| Page background                        | `--page`    | `#f7f8f5` | `#171d1c` |
| Control and secondary backgrounds      | `--surface` | `#ffffff` | `#1e2724` |
| Main text                              | `--ink`     | `#202a27` | `#e8eeea` |
| Secondary text                         | `--muted`   | `#48544e` | `#adbdb4` |
| Links and keyboard focus               | `--link`    | `#0c4a6e` | `#a9d9f2` |
| Control borders                        | `--control` | `#778780` | `#71847b` |
| Footer and selected filters            | `--art`     | `#e9f1ef` | `#243835` |
| Fediverse handles and Matrix addresses | `--address` | `#31594b` | `#aed8c5` |

Token definitions in <src/styles/site.css>.


Logos and people
----------------

Give the Collective logo more room on the home page and a smaller place beside
the introduction on the about page. Use each project's own logo in the project
directory and contributor filter. Let the artwork sit directly on the page
where it remains legible, especially when the logo already has its own border.
Use a light or dark variant where the original needs more contrast.

Use profile photos or avatars for maintainers and contributors. For GitHub
contributors, show the public display name first and the handle alongside it
when they differ.

Give institutional funding its own space with funder logos and links to the
awards. Group Open Collective supporters by tier and give corporate sponsors
more space for their logos.


Accessibility and themes
------------------------

Keep links identifiable without relying on color alone. Give keyboard focus a
visible outline. In the contributor filter, combine the project logo with a
text label and mark the selection with an underline as well as background color.

The published site follows the visitor's system theme. The theme selector is
available in development to check both appearances. When changing a layout,
preview all three languages at wide and narrow widths, including 320px. Check
line wrapping, keyboard navigation, and logo legibility in both themes.
