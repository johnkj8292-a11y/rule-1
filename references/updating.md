# Updating skills

An update is new content from the internet, so it gets the same checks as a new skill. That is why this doesn't use `npx skills update`, which replaces files without our scan.

## 1. Find out what changed

Installed skills record their source in one of two places:

- `INSTALLED_FROM.txt` inside the skill's folder
- `~/.agents/.skill-lock.json`, for skills added with `npx skills add`

Group the skills by repo so each repo is checked once. For skills with a recorded commit, compare it to the newest one:

```
git ls-remote <repo url> HEAD
```

If it matches, that repo is up to date. If it differs, or the record has no commit, clone the repo into a temporary folder and compare each installed skill's folder with the new one. A repo often changes without touching the skill in question.

List any skill with no recorded source as "can't check". Don't guess where it came from: many skills share a name.

## 2. Check the new versions

For each skill that changed, do steps 3 and 4 of `installing.md`, paying most attention to what is different.

## 3. Ask, then update

Show one short table: skill, what changed, scan result. Mention any skill the user seems to have edited by hand, because updating would lose those edits. Ask which ones to update, and end your turn there. The rule in `installing.md` about when the question can be skipped applies here too.

For each approved skill:

1. Copy the current folder to a backup outside every skills folder, so it isn't loaded as a second skill.
2. Replace the files, and leave out anything `INSTALLED_FROM.txt` lists as left out.
3. Write a fresh `INSTALLED_FROM.txt`.

If the skill's folder is a link, update the folder it points to and keep the link.

Finish with what was updated, what was skipped and why, and where the backups are. `rule-1` doesn't update itself: tell the user to run its install command again if they want the newest version.
