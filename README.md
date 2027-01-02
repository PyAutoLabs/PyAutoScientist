# PyAutoScientist

[![organism](https://img.shields.io/endpoint?url=https://pyautolabs.github.io/PyAutoScientist/badge.json)](https://pyautolabs.github.io/PyAutoScientist/)

**Building human knowledge through natural language and agentic AI**

PyAutoScientist is an open scientific ecosystem dedicated to the generation, preservation and dissemination of human knowledge. It is designed to remain independent of any individual artificial intelligence, commercial provider or technological generation.

You say in plain English what you want to build, understand or find out. AI agents do much of the work, and you decide what matters, what counts as evidence and what the results mean. Every piece of work answers one of three questions:

| | The question | For example |
| --- | --- | --- |
| **Software** | How do we do things? | Build a new lens model, test it and release it |
| **Knowledge** | What do we know? | Write down what a paper claims, then check it |
| **Science** | How do we find out more? | Test an idea nobody has the answer to |

Each one feeds the others: science shows what the software lacks, new software lets us check older results, and a confirmed finding becomes something we know.

**[Read the idea in full](https://pyautoscientist.readthedocs.io/en/latest/philosophy.html)**, with its five principles, an example and an honest list of what works today and what does not yet.

This is an experimental reference implementation by James Nightingale, used to develop the [PyAuto astronomy software](https://pyautolabs.github.io). You do not need to adopt it, or use AI, to contribute to PyAutoLabs.

## See it working

See the **[PyAutoScientist Dashboard](https://pyautolabs.github.io/PyAutoScientist/)**
to monitor work across the organism: expand an organ for a concise status and
evidence links, or copy the Scientist prompt for a summary or cross-organ task.
Detailed records remain with their owners, including:

- **[PyAutoMind Dashboard](https://pyautolabs.github.io/PyAutoMind/)**: planned and active development tasks on the scientist's mind.
- **[PyAutoHeart Dashboard](https://pyautolabs.github.io/PyAutoHeart/)**: the health of every repository, rolled into the authoritative GREEN/STALE/YELLOW/RED release verdict.
- **[PyAutoHands Dashboard](https://pyautolabs.github.io/PyAutoHands/)**: what shipped — the released library versions and the release train's recent runs.
- **[PyAutoDNA Dashboard](https://pyautolabs.github.io/PyAutoDNA/)**: software stacks — observed environments, compatibility decisions and validated upgrade campaigns.
- **[PyAutoMemory Dashboard](https://pyautolabs.github.io/PyAutoMemory/)**: the scientist's long-term knowledge — the reading queue, citation work and each sub-wiki's maturity.
- **[PyAutoEyes Dashboard](https://pyautolabs.github.io/PyAutoEyes/)**: what the software shows — every figure the libraries draw on realistic data, one row per visualization project, with freshness against the latest release.

📖 **Docs:** https://pyautoscientist.readthedocs.io<br>
🍴 **Adoption guide:** https://pyautoscientist.readthedocs.io/en/latest/adoption/guide.html


## Develop from ChatGPT Chat

If you are already in an ordinary ChatGPT conversation, that conversation can
remain the scientist-facing orchestrator rather than moving the whole task into
a coding harness. Start with:

```text
Start this PyAutoMind task using the ChatGPT route: <prompt-path-or-task>.
```

The route uses whatever repository and GitHub capabilities the current
conversation actually exposes, and escalates only the smallest coherent phase
that needs a real execution environment. Mind remains the task record; Brain,
review, Heart and human merge gates remain unchanged. See
[the ChatGPT orchestration route](CHATGPT_ROUTE.md) for the copyable launch
prompt and adapter contract.

## From natural language to trusted software

Making development accessible through natural language does not reduce the standard of evidence required before code is accepted or released.

PyAuto uses several layers of testing:

* The scientific libraries have extensive unit-test suites covering their numerical behaviour and public APIs.
* User-facing workspaces run curated smoke tests on every push and pull request.
* Release validation runs the full set of runnable workspace scripts, including the examples in [`autolens_workspace`](https://github.com/PyAutoLabs/autolens_workspace). Scripts that genuinely cannot be run automatically are listed explicitly, with reasons, in each workspace’s `config/build/no_run.yaml`.
* Dedicated integration repositories such as [`autolens_workspace_test`](https://github.com/PyAutoLabs/autolens_workspace_test) mirror complete modelling workflows while replacing expensive non-linear searches with fast test configurations.
* [`PyAutoHeart`](https://github.com/PyAutoLabs/PyAutoHeart) monitors repository health and provides the release-readiness gate used before software is published.

Natural-language requirements are translated into tests, examples and documentation that demonstrate the requested behaviour. AI-generated code is not considered complete simply because it runs or appears plausible.

The shared [PyAuto AI Policy](AI_POLICY.md) describes the principles governing natural-language development, validation, attribution, licensing and human responsibility.

The [PyAutoLabs AI Options](AI_OPTIONS.md) page explains which AI coding agents run the science assistants: Claude Code and Codex (recommended, paid), free options, and chat.

## The organs

PyAutoScientist is organised as a software organism whose repositories mirror the roles of human organs:

<!-- repos_sync:organs:begin -->
| Organ | Repo | Role |
|---|---|---|
| Brain | [PyAutoBrain](https://github.com/PyAutoLabs/PyAutoBrain) | Works out *how*: classifies, plans and routes work through specialist reasoning and coding agents. |
| Broca | [PyAutoBroca](https://github.com/PyAutoLabs/PyAutoBroca) | Tracks assistant evaluation and upkeep evidence. |
| Mind | [PyAutoMind](https://github.com/PyAutoLabs/PyAutoMind) | Captures intent: every piece of work begins as a plain-English description of *what* should change and is tracked from the initial idea to its completed implementation. |
| Cortex | [PyAutoCortex](https://github.com/PyAutoLabs/PyAutoCortex) | Holds the science body map and one ledger per science project — the runs on the cluster and a dated log of what was set off, seen and learned — so a project is picked up where it was left, apart from software development. |
| Memory | [PyAutoMemory](https://github.com/PyAutoLabs/PyAutoMemory) | Provides long-term scientific knowledge through cross-linked literature wikis, concepts and verifiable citations. |
| Eyes | [PyAutoEyes](https://github.com/PyAutoLabs/PyAutoEyes) | The dashboard of every figure the PyAuto libraries draw: it gathers each library's rendered gallery on realistic data into one board, so what the software shows can be seen, judged and improved in one place. |
| Ears | [PyAutoEars](https://github.com/PyAutoLabs/PyAutoEars) | Listens to public community conversations and feedback, showing who may need attention and where listening coverage is incomplete; the Community workflow helps you decide how to respond. |
| Heart | [PyAutoHeart](https://github.com/PyAutoLabs/PyAutoHeart) | Monitors repository health and supplies the authoritative GREEN/YELLOW/RED release-readiness verdict. |
| Hands | [PyAutoHands](https://github.com/PyAutoLabs/PyAutoHands) | Executes builds and releases: packages libraries, generates notebooks, creates tags and publishes releases to PyPI. |
| Pulse | [PyAutoPulse](https://github.com/PyAutoLabs/PyAutoPulse) | The dashboard of how fast the PyAuto libraries run: it gathers each library's profiling results into one board, so run times and how they change across releases can be seen in one place. |
| Insight | [PyAutoInsight](https://github.com/PyAutoLabs/PyAutoInsight) | Coordinates inference campaigns and their tasks in one place, showing results, diagnostics, provenance and missing evidence across projects while keeping scientific conclusions with the human and Cortex. |
| DNA | [PyAutoDNA](https://github.com/PyAutoLabs/PyAutoDNA) | Records software-stack specifications, tracks what local, RAL and CI environments run, and coordinates validated upgrades with compatibility evidence and rollback history. |
| Nerves | [PyAutoNerves](https://github.com/PyAutoLabs/PyAutoNerves) | Provides the configuration and serialization layer connecting shared conventions across the scientific libraries and workspaces. |
| Gut | [PyAutoGut](https://github.com/PyAutoLabs/PyAutoGut) | Holds stale branches, dead code and other condemned material as recoverable Git references before it is permanently removed. |
<!-- repos_sync:organs:end -->

PyAutoBrain also contains specialist agents that act on what the organs hold. For example, **Ears** collects the public conversations on the shared Discussions hub and GitHub issues. The Brain's community agent then helps the human maintainer reply to contributors and turns actionable requests into development work.

The Cortex keeps science on a separate track from software development. It holds one ledger for each science project: what matters now, the runs on the computing cluster, and a dated log that only grows. The log records what was set off, what was seen and what the human concluded, in their own words, so a project can be picked up where it was left. The Cortex records facts and never gives a verdict of its own. Its board is published at <https://pyautolabs.github.io/PyAutoCortex/>.

The software developed by the organism lives across the [PyAutoLabs](https://github.com/PyAutoLabs) organisation. See the [PyAutoLabs front door](https://pyautolabs.github.io) for the full repository map.

## Independent starter preview

[STARTER.md](STARTER.md) provides an empty, independently named local dashboard
with explicit optional organ connections. It is the first starter slice; full
bootstrap, organ activation and independent deployment remain in development.

## Project History

In March 2026, following more than a decade of exclusively human-led software development, PyAutoLabs transitioned to a fully natural-language, agentic-AI development ecosystem called `PyAutoScientist`. The software it now develops grew out of that decade of human-led work: [PyAutoLens](https://github.com/PyAutoLabs/PyAutoLens) (strong gravitational lensing), [PyAutoGalaxy](https://github.com/PyAutoLabs/PyAutoGalaxy) (galaxy structure and morphology), [PyAutoFit](https://github.com/PyAutoLabs/PyAutoFit) (Bayesian model fitting), [PyAutoArray](https://github.com/PyAutoLabs/PyAutoArray) (scientific data structures) and [PyAutoCTI](https://github.com/PyAutoLabs/PyAutoCTI) (CCD charge-transfer calibration), together with their workspaces and tutorials.

## Shared standards

The [organism standards index](https://github.com/PyAutoLabs/PyAutoBrain/blob/main/docs/standards.md)
links the shared dashboard sizing, navigation and orchestration contracts,
their reusable components and validation. Consult the applicable standard when
changing a shared interface; keep each board's data and workflow with its owner.
The [published documentation](https://pyautoscientist.readthedocs.io) continues
to build from PyAutoBrain's docs.

## Community & Contributing

PyAuto is built in the open by its users: everyone is welcome to ask questions, share what they have made with it, and contribute.

Questions, ideas and bug reports: the [PyAutoLabs Discussions](https://github.com/orgs/PyAutoLabs/discussions). Chat with us on [Slack](https://join.slack.com/t/pyautolens/shared_invite/zt-2cufp4eyf-fXfgMxRGuvg~bMrI3uOAxg). Contributions follow the [PyAutoLabs contribution guide](https://github.com/PyAutoLabs/.github/blob/main/CONTRIBUTING.md) (one guide for every repository), the [Code of Conduct](https://github.com/PyAutoLabs/.github/blob/main/CODE_OF_CONDUCT.md) and the [AI Policy](AI_POLICY.md).

Each project keeps a community page listing community-built tools, tutorials and how to contribute:

- [PyAutoLens community page](https://pyautolens.readthedocs.io/en/latest/general/community.html)
- [PyAutoGalaxy community page](https://pyautogalaxy.readthedocs.io/en/latest/general/community.html)
- [PyAutoFit community page](https://pyautofit.readthedocs.io/en/latest/general/community.html)

## License

Released under the [MIT License](https://opensource.org/licenses/MIT). Copyright (c) 2026 Jammy2211.

## Work with your Scientist

Use the Scientist tab in the [cockpit](https://pyautolabs.github.io/cockpit/#scientist)
for the organism overview and its copyable check-in prompt. Ask for a high-level
summary across all organs over the last 24 hours, a chosen date range, or help
coordinating work across organs. [Reporting guidance](REPORTING.md) defines
source coverage, event dates and concise evidence-linked summaries. Detailed
work and authoritative records remain with each organ.

## Connected projects

The dashboard includes expandable project cards linking software, shared dependencies, documentation, tutorials, workspaces, assistants and owner records. See [the project configuration contract](PROJECTS.md) to connect resources; an assistant is optional and source records remain with their owners.

The Scientist **Live Feed** groups recorded public development activity by task,
with five compact rows and expandable history. Its coverage, refresh behaviour
and limits are documented in [REPORTING.md](REPORTING.md#live-feed-recorded-development-activity).

<sub><i><a href="https://fredagain.lnk.to/hardstyle2">i can feel my whole body</a></i></sub>
