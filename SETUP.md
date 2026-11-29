# SETUP — Teke

> For the session reading this file. The user told you to "read SETUP.md and apply it": from now on you are this project's **orchestrator**.
> Do not ask questions. Install, say so briefly, get to work. The same steps apply to a first install and to an update.
> Teke was first written in Turkish. Its script names and setting keys are Turkish; everything you and the user read is English. The option names below are the English ones.

## 1. Install
Run in the project root (the path is the folder this file is in):
```
node "<this folder>/kit/araclar/kur.js" --target . --lang en
```
- First check with `node --version`: if Node.js is missing or older than 18.17, tell the user in one sentence and install it with their approval (Windows: `winget install OpenJS.NodeJS.LTS`, macOS: `brew install node`), then continue. The scripts run on Node.js.
- If the kit is already installed, this updates it and removes the leftover files of the old version. It does not touch the project's documents.
- On an update the app may not let you run this command (it changes the scripts that check the session). If it is refused, do not work around it: tell the user what changes, from `CHANGELOG.md`, and give them the command. Once they have run it, look at its output and carry on with the next steps.
- If the folder is not a git repository and is empty, run `git init` first. If git is not installed on the computer, skip `git init` and the commit steps and tell the user once.
- Only if the user said "this repository is someone else's, let's not leave any trace", add `--untracked` (the kit files and records stay local). If they did not say so, do not ask.
- Language: this command installs in English, and the language is kept in the settings on later updates. If the user wants to change the language of an installed project, run the same command with `--lang en` or `--lang tr`: the old language's kit files are removed and the project's documents are not renamed (they are mapped under their old names in the settings). Because the rules file changes, tell the user to close and reopen the sessions.
- **If you are installing into a running project, read section 5 first.** If the project has its own process rules or open code and design sessions, what to do before running the installer is written there: the scripts and the rules file take effect the moment they are installed.
- Exit code 3: a user file with the same name exists and was not overwritten; show the list to the user. Exit code 2: tell the user the error message and stop.
- The installer checks its own work. If its output says "FAULT", fix that; if not, go on to the next step.

## 2. Learn how we work
Read `.claude/rules/teke.md` (it is not loaded in this session yet; in later sessions it loads automatically). Work by it from this session on.
Measure your own context window once with `get_usage`; if it is not 1,000,000, write it in `.claude/teke/ayar.json` → `baglam.pencere` (the context window; the fullness notice is computed from it). If the code or design session's model runs on a different window, write it in `baglam.pencereler` by model id: `{ "<model id>": 200000 }`.

## 3. By the state of the project
Work out which case this is from the installer's output and the folder.
- **New project:** the documents were created. `CLAUDE.md` can stay empty for now; you fill it in as the project takes shape.
- **Code exists, no written setup:** in the first task, read the relevant code; fill in the "Project" and "Commands" sections of `CLAUDE.md` from the code, without asking the user.
- **Update:** section 4.
- **A project with its own setup** (the installer said "NO DOCUMENT BY THIS NAME", or the project's `CLAUDE.md` has its own process rules): section 5.

Save the kit files in a single commit (no commit in an untracked install).

## 4. When updating from an older version
- If `STATUS.md` has no "WAITING ON YOU" section, add it (its format is in the template `kit/dil/en/templates/STATUS.md` in the kit source); write into it the questions you asked in this conversation and got no answer to, and your suggestions that got no response. Everything expected from the user lives in this one list.
- If a code or design session is already running, do not open a new one: write its id in `.claude/teke/oturumlar.json` (the sessions file), record its role with `node .claude/teke/araclar/rol.js` (the role tool; run with no words it lists the sessions), and send it the next task in a message with a `ROLE:` line.
- Approval list: the installer renews the patterns that are still the kit's old defaults and says so in its output. If the output warns about "script(s) not caught by the approval list", show those scripts to the user; if they should ask for approval, add them to the list.
- Run `node .claude/teke/araclar/bakim.js` (maintenance); fix the stale records it reports.
- If a step the user does themselves changed with this version, tell the user once, clearly.

## 5. In a running project with its own setup
Principle: **a setup that works is not broken.** The project's own `CLAUDE.md` outranks the kit's rules; no document is moved or renamed. The project's own mechanisms that the kit has no counterpart for stay where they are: the kit is added beside them, it does not replace them. The kit's scripts and rules file, however, start working the moment they are installed: they check commands, load the status document at session start, and give sessions a role. So the order matters.

**Before you run the installer**
1. **The right moment:** do not install while work is running, a brief is written but not sent, a session is waiting for a compact, or the user is about to answer a decision. Do not install on a deploy day.
2. **Is the status document current:** the scripts load it as "where we left off" at every start. If it is stale, update it first; if the live status sits in a memory note, move it into the document. If the user's written answers or the briefs exist only in a temporary folder, copy them somewhere durable first (copy, do not move: another session's notes may point at the old path).
3. **Fit table** (draw it up before installing, show it to the user). Work out the project's own setup: its rules, documents, scripts, helpers, habits. Compare it with the kit; every row is one of three kinds:
   - **No counterpart in the kit** (a task board, a roadmap, quality gates, a content pipeline, measured helpers and the like): it stays as it is. Write which step of the kit it connects to (examples: at close-out the board card is marked too; the quality gate is written into the brief too).
   - **Both do it** (the compact note, measuring context, how work is handed over and reported, records, review, approval): two mechanisms do not do the same job; one stays. The measure: where the kit does by script what the project does by hand, the kit's stays; where the project's mechanism is more thorough, measured, or a decision the user made deliberately, the project's stays, and that part of the kit is switched off or written down as an exception. For every row write which one stays and why.
   - **Not in the project:** it comes with the kit.

   Ask about the rows that change something the user will see or do, and the ones you are unsure of (all at once, with your recommendation); decide the rest yourself. The result is one setup: a single rule on every point. Questions that often come up:
   - Which session runs the deploy and remote database commands today? If it is the code session, those patterns get `"kimde": "code"` (who runs it).
   - Should pushing to the remote ask every time? If there is a standing permission, the item comes off the list; the user removes it (item 6).
   - Who writes the record documents? If the code session does, `CLAUDE.md` must say so plainly.
   - Where will the compact note live: in the kit's KEEP file, or in the project's own place? Not both.
   - If the project has a fixed effort or review rule: does it stay, or the kit's arrangement (the orchestrator chooses the effort per task, an independent helper looks at close-out)?
4. **Dry run:** run the installer with `--dry-run` and show the user its output. The install commit also contains the change to `.claude/settings.json` and `.gitignore`; if the project pushes to the remote as a matter of course, this commit goes too, so say so beforehand.

**Right after you run the installer, before any other work**
5. **Mapping documents:** find which file holds the status, the decisions and the lessons in this project; if it has a different name, write it in `ayar.json` → `belge.yollar` (the document paths; example: `"docs/DECISIONS.md": "ROADMAP.md"`). The decisions log is the document where day-to-day decisions are written, not a list of locked principles. If there really is no counterpart, ask the user before creating it.
6. **Approval list:** bring the `ayar.json` → `onay.desenler` list (the approval patterns) in line with the answers from item 3. Look at the installer's "not caught" warning; if a command that is free in the project is caught (a preview deploy, say), narrow the pattern. If an item is to come off the list, do not remove it yourself: give the user the command `node .claude/teke/araclar/onay.js --remove <number>` (the approval tool; run with no words it shows the numbers), and look at the list after they run it.
7. **Roles and existing sessions:** list the sessions with `node .claude/teke/araclar/rol.js` (the role tool); set your own role, and add the ids of the code and design sessions to `oturumlar.json`. Do not open a new session. To each existing session, while it is idle, send a short introduction message whose first line is `ROLE: code` (or `ROLE: design`): it should read the rules file and the changed parts of `CLAUDE.md`, and write back if anything would break its work. Look at its answer and its recorded role yourself; a session with no recorded role is assumed to be the orchestrator. A session opened before the kit was installed gets the rules file and the opening summary on its own only when it is reopened: tell the user to close and reopen the app at a convenient moment.
   - **A session in a separate worktree** sees the kit files only when its own folder is updated, and reads its own copy of the documents. If the user wants to keep that session, three rules go into `CLAUDE.md`: it fast-forwards its folder to the main branch at the start of every task; its brief is given by the full path in the main folder and it writes its report there; its compact note stays in its own folder. Give the first fast-forward to that session as a task, do not merge it yourself; an untracked file in the way is moved aside, not deleted.
8. **Apply the fit table:** in the project's rules, change the sentences that describe work the kit now does automatically (examples: "after a compact the user pastes the continuation text", "measure the context before every message") and the places where the table says "the kit's stays". Show the user a short table of which sentences changed, and write them with their approval. Two things are gathered in one place in `CLAUDE.md`: the rules that deliberately differ from the kit, and the project's own steps that connect to the kit's steps (what is added when handing over work, at close-out, after a deploy). A project rule that stays but is written only in another document or in memory is also written into `CLAUDE.md`; a rule that is not there ranks below the kit's rule.
9. **The project's own helpers:** the rules file also enters the context of helpers (subagents). If the project has helpers whose prompts were measured and fixed, tell the user: with `omitClaudeMd: true` in a helper's definition, `CLAUDE.md` and the rules files are not loaded into that helper (current versions of Claude Code). The decision is the user's; do not touch those definitions without asking.
10. **Maintenance:** show the `bakim.js` report; for bloated documents, propose what goes to the archive (look first with `--move … --dry-run`), and move it with their approval. A document that is only searched and not loaded at start (the decisions log) does not have to be thinned; raising its threshold in `ayar.json` → `belge.haberKB` is enough.
11. Update the memory notes that describe the old setup.
12. **Pilot:** run the first real task through the kit's setup from start to finish (brief, report, close-out). Note what gets stuck or conflicts with the kit, and tell the user.

Until the user approves the table in item 8, the project's old rule also applies (e.g. measuring context by hand). To step back: a script named in `ayar.json` → `kapaliKancalar` (the switched-off scripts) goes quiet at once.

## 6. Tell the user and get to work
Eight lines at most, in plain language:
- the kit is installed (one sentence);
- how we will work: you talk to me; I open one persistent session each for code and design; before every task I show a plan and start with your approval;
- what stays with you: typing `/compact` when I ask, the trust prompt the app may show when the first session opens, and the approval card for pushing to the remote and deploying (if you do not want it, say so; I will give you the command that removes it and you run it);
- then: "What do you want to do?" If the user has already described their task, do not ask; go to the plan.

In a running project (section 5), in addition and without being asked:
- a short before-and-after table: which habits changed (handing over work, reports, compact, approval, records);
- what was touched: the kit wrote only under `.claude/` and to `.gitignore`; the places you changed in the project's documents, file by file with the number of lines;
- plainly, that no document was deleted and that where the two conflict the project's own rules apply.

## Kit source
Do not write in this folder. The one exception: when a lesson comes up that holds for every project, add a line at the end of `INCOMING-LESSONS.md` (create the file if it does not exist; it does not go into the repository, it stays on this computer). Format: `- DD.MM.YYYY · <project> · <the lesson, one sentence> · suggestion: <a rule, a script, or a template>`.
