AI usage policy
===============

This policy covers outside contributions to the Fedify Collective website
repository. For contributions to another Collective project, check that
project's policy. Maintainers may use AI tools at their discretion. This policy
draws on the [Ghostty AI policy][ghostty-policy].

You can use AI to help with code, prose, and translations. You are responsible
for the work you submit and for checking it before asking a maintainer to
review it.

[ghostty-policy]: https://github.com/ghostty-org/ghostty/blob/main/AI_POLICY.md


Before you submit
-----------------

Get an issue accepted by a maintainer before opening an AI-assisted pull
request, and link the accepted issue in the pull request. You can propose an
idea or share a prototype in a discussion while it is under consideration.

Review and edit any AI-generated material before posting an issue or
discussion. Check the facts and include the details a reader needs to
understand the problem or proposal.

For an AI-assisted pull request, verify the change yourself. Follow the
relevant checks in the [contribution guide](CONTRIBUTING.md). For
browser-facing changes, open the
affected pages and try the behavior you changed. Keep the contribution within
the platforms and environments you can test yourself.

Use AI-generated images, diagrams, and other media only in repository
documentation. Label each item as AI-generated and name the tool you used.


Disclose AI assistance
----------------------

Disclose all AI assistance in the pull request description and in the commit
messages for the work it affected. In the pull request, name each tool and
explain what it helped with. In each affected commit message, use the
`Assisted-by` trailer to identify the tool and model, and describe the extent
of its assistance in the message body.

~~~~
Assisted-by: AGENT_NAME:MODEL_VERSION
~~~~

~~~~
Assisted-by: OpenCode:qwen4-max
Assisted-by: Claude Code:claude-sonnet-5-5
Assisted-by: Antigravity CLI:gemini-4-hydrogen
Assisted-by: Codex:gpt-6.2-sol
~~~~

Add one `Assisted-by` trailer per AI tool used in the commit. Reserve
`Co-authored-by` for human co-authors.


Enforcement
-----------

Maintainers close AI-assisted pull requests that lack an accepted issue. They
also close a pull request if they suspect undisclosed AI use. Violations
may result in a ban from contributing, especially when they are repeated or
deliberate.
