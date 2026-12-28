# First-time setup

`rule-1` relies on two separate tools:

| Tool | Made by | Job |
|---|---|---|
| `skillspector` | NVIDIA | Scans a skill for risky content before it is installed |
| `find-skills` | Vercel | Explains how to search the public skill directory |

Set up only what is missing. "Not on PATH" is not always missing: check the user's standing instructions for a custom location first.

## Ask once

Tell the user what is missing, who makes it and what it does, then ask one question covering everything missing. Don't install anything before they answer.

If they decline, carry on with installed skills only. Without `skillspector`, don't install new skills, because there is nothing to check them with. Don't ask again in the same session.

## 1. SkillSpector (first, because it checks the other one)

With `uv`, which also fetches a suitable Python by itself:

```
uv tool install --python 3.13 skillspector==2.14.0
```

Without `uv`, using Python 3.12 to 3.15:

```
python -m venv ~/.skillspector
```

Then run `python -m pip install skillspector==2.14.0` with the Python inside that folder (`Scripts` on Windows, `bin` elsewhere).

If neither `uv` nor a suitable Python is there, point the user to https://docs.astral.sh/uv/ and let them choose. Check that it works with `skillspector --version`. If the command isn't found after a `uv` install, `uv tool dir --bin` shows its folder.

## 2. find-skills

Needs Node.js 22.20 or newer (https://nodejs.org) for its searches. Install it the same way as any other skill, by following `installing.md`:

- Repo: `https://github.com/vercel-labs/skills`
- Folder in the repo: `skills/find-skills`

The answer to the setup question covers this install, so ask again only if the scan finds a real high or critical risk. Warnings that `npx skills` has no fixed version are expected.

Then go back to what the user asked for.
