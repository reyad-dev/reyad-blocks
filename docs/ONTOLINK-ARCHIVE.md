# OntoLink Skills — Archived Knowledge

> **Note for AI agents:** This file documents the `ontolink-skills` system that was
> previously bundled in this repo under `/ontolink-skills/`. That folder has been
> **deleted**. All essential knowledge is preserved here so any agent can understand
> what it was, why it existed, and what replaced it.

---

## What was OntoLink?

**OntoLink Skills** (v1.3.0) was an ontology-mediated project execution framework.
It used an OWL knowledge graph (`knowledge.owl`) as a shared state store between AI
agent sessions, so agents could resume work without reloading the full project history.

It was not a core part of the Blocks Code site. It was a third-party agent
orchestration tool (`github.com/asgmodel/ontolink-skills`) that was cloned locally
for experimentation and was never committed to the repo.

**Decision to remove it (2026-11-22):** The folder was untracked (never committed),
added complexity without benefit for this project, and its knowledge is now captured
in `PROJECT.md` — which serves the same "shared memory" purpose for AI agents in
this codebase.

---

## What OntoLink Did (for reference)

### Core idea
OntoLink maintained a `knowledge.owl` file at the project root. Each agent session
would query it via a Python mediator script to get:
- The current eligible task and its phase
- Relevant dependencies, contracts and evidence
- Required outcome before marking a task `DONE`

This avoided re-reading the entire project history every session.

### Eight skills (phases)

| # | Skill | Purpose |
|---|---|---|
| 0 | `ontolink-skills` (coordinator) | Routing, handoffs, canonical knowledge |
| 1 | `ontolink-discovery` | Requirements and acceptance criteria |
| 2 | `ontolink-architecture` | Reviewed architecture and contracts |
| 3 | `ontolink-planning` | Execution plan and dependencies |
| 4 | `ontolink-implementation` | Working implementation |
| 5 | `ontolink-verification` | Verification evidence (PASS/FAIL) |
| 6 | `ontolink-delivery` | Authorized delivery and handoff |
| 7 | `ontolink-monitoring` | Observed health and follow-up work |

### Key files that existed

```
ontolink-skills/
├── catalog.json                         — skill registry (name, path, role, sequence)
├── AGENTS.md                            — instructions: run ontolink.py start first
├── README.md                            — full system documentation
├── requirements-dev.txt                 — Python dev deps (rdflib, etc.)
├── scripts/
│   ├── mediator.py                      — core: bootstrap, context, record, validate
│   ├── project_intelligence.py          — optional BM25 code index
│   ├── project_setup.py                 — installer / updater
│   ├── check.py                         — CI validation
│   └── generate_sitemap.py
└── skills/ontolink-skills/
    ├── SKILL.md                         — coordinator instructions for agents
    ├── assets/ontolink.owl              — shared OWL model (classes, relationships)
    ├── assets/catalog.json              — phase catalog
    ├── .rule/ontolink.py               — project adapter (run on session start)
    ├── .rule/ONTOLOGY-FIRST.md         — mandatory: read before any project work
    └── skills/
        ├── ontolink-discovery/SKILL.md
        ├── ontolink-architecture/SKILL.md
        ├── ontolink-planning/SKILL.md
        ├── ontolink-implementation/SKILL.md
        ├── ontolink-verification/SKILL.md
        ├── ontolink-delivery/SKILL.md
        └── ontolink-monitoring/SKILL.md
```

### How the mediator worked

```sh
# Bootstrap (first session)
python mediator.py bootstrap --root <project-root>

# Get current task context
python mediator.py context --state <project-root>/knowledge.owl

# Record a completed task
python mediator.py record --state knowledge.owl --input record.json --expected-revision N

# Validate state
python mediator.py validate --state knowledge.owl
```

### Key design rules
- Phase order enforced: cannot mark phase N done while phase N-1 is incomplete
- Task is `DONE` only with current `PASS` evidence on its required outcome artifact
- Records include SHA-256 hashes of artifacts as proof
- Never reset state to clear an error — stop and report instead
- The `.ontolink/` directory held runtime caches (rebuildable) and durable records (keep)

---

## What Replaces OntoLink in This Project

**`PROJECT.md`** is the single source of truth for AI agents in this repo.
It already covers everything OntoLink was trying to solve:

| OntoLink concept | Equivalent in this project |
|---|---|
| Project identity / goal | `PROJECT.md` §Vision |
| Architecture decisions | `PROJECT.md` §Architecture + §Decisions log |
| Task state (done/todo) | `PROJECT.md` §Status + §Next |
| File map / structure | `PROJECT.md` §File map |
| Session continuity | `PROJECT.md` §Session log |
| Block inventory | `PROJECT.md` §Block inventory |
| Known issues | `PROJECT.md` §Known issues |

**Instructions for AI agents:**
1. Read `PROJECT.md` at the start of every session — it is the source of truth.
2. Update `PROJECT.md` §Status and §Session log at the end of every session.
3. Do not re-create the `ontolink-skills` folder unless explicitly asked.
4. The original OntoLink source is available at: https://github.com/asgmodel/ontolink-skills

---

## Upstream Reference

- **Repo:** https://github.com/asgmodel/ontolink-skills
- **Version archived here:** 1.3.0
- **OWL ontology URI:** `skills/ontolink-skills/assets/ontolink.owl`
- **License:** see upstream repo
- **Python requirement:** 3.10+, standard library only (no install needed for core)
