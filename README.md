# rule-1

A skill manager for Claude Code. Say "rule 1" with a task, and it finds the right skill, checks it and uses it.

## Install

Paste this into Claude Code:

```
install the skill https://github.com/johnkj8292-a11y/rule-1
```

Or run this in a terminal (needs [Node.js](https://nodejs.org)):

```
npx skills@1.11.0 add https://github.com/johnkj8292-a11y/rule-1 -g
```

## Use

| Say | What happens |
|---|---|
| `rule 1, make my website load faster` | Uses a skill you already have, or finds one |
| `rule 1, find a skill for PDF forms` | Checks your device first, then searches online |
| `rule 1, install <GitHub link>` | Checks that skill, then asks before installing |
| `rule 1, update skills` | Checks new versions, then asks before updating |

You can also type `/rule-1` followed by your task.

## How it works

1. It looks through the skills you already have and uses one if it fits.
2. If none fits, it searches the public skill directory using generic words.
3. It downloads the best match to a separate folder, reads it and scans it.
4. It shows you the result and asks before installing.
5. It does your task and tells you which skills it used.

It installs only the skills you need, not whole packs, and asks before replacing a skill with the same name.

## What it needs

The first time it has to go online, it offers to set up anything missing:

- [SkillSpector](https://github.com/NVIDIA/SkillSpector) by NVIDIA, which scans skills
- [find-skills](https://github.com/vercel-labs/skills) by Vercel, which helps search for them

You also need Git and Node.js 22.20 or newer. SkillSpector needs either [uv](https://docs.astral.sh/uv/) or Python 3.12 to 3.15.

## If something goes wrong

| You see | What to do |
|---|---|
| `Need to install the following packages: skills` | This is normal. Type `y` and press Enter. It downloads the small tool that adds skills. |
| `npx is not recognized` or `command not found` | Install [Node.js](https://nodejs.org), which includes npx. Then close and reopen the terminal. |
| `running scripts is disabled on this system` | In PowerShell, use `npx.cmd` instead of `npx`. |
| `Repository not found`, or it asks you to sign in | Check the link. If the repo is private, ask its owner for access and sign in to GitHub. |
| `/rule-1` doesn't show up | Start a new Claude Code session. |

## Good to know

- A scan lowers the risk but can't prove that a skill is safe. Be careful with authors you don't know.
- If you scan `rule-1` with SkillSpector, expect it to be flagged as high risk. Its job is to install and update skills, which is what those warnings are about. It asks before doing either, and it doesn't update itself.
- To make "rule 1" work more reliably, add this line to your `CLAUDE.md`: `When I say "rule 1", or no installed skill fits the task, use the rule-1 skill.`
- It is written for Claude Code. Codex can read the same format, but it hasn't been tested there.
