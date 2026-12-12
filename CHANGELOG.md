# Changelog

## 2.4.0 — lessons from long use
The kit was used in one project for weeks, across hundreds of tasks; the places where it got in the way were measured and fixed. No new skill or script; the existing ones changed.
- **Lessons were loaded incompletely at session start.** Once the lessons file grew, the opening summary took nine lessons from the start and nine from the end, and the ones in the middle were never loaded; the mistakes that repeated came from those. Now the start of every lesson is loaded, and the piece taken from each gets shorter as the file grows. In a file too long even for that, the newest lessons are taken; whether new lessons are added at the top or the bottom is read from their dates.
- **Where a lesson goes.** At close-out a lesson is also written where it will be applied: a rule the working session must follow in every task goes under the "For the working sessions" heading in the project's law file (added to the template).
- **Measuring before asking for a compact.** Compact and clear stay with the user. Before asking for a compact in another session, and before repeating its request, the orchestrator measures how full that session is; if the room has already been freed, it does not ask. A compact it asked for in its own session stays on the first line of its reply until it is done. A separate task is not queued to a working session. A session the user cleared with `/clear` gets its role and its note in the next handoff message.
- **Empty notifications.** The fixed part of the brief: the working session does not end its turn while waiting for a long run. The orchestrator writes to the user in three cases: something is needed from them, the task closed, the task stopped.
- **Review and testing fit the work.** Three levels at close-out: the orchestrator looks itself at small work, one helper at ordinary work, a review from several angles at a major turning point. The brief gained a narrow-testing line. Low findings collect in `docs/FINDINGS.md`; when the list grows, the maintenance script says so.
- **The "Waiting on you" list** holds only things that await an answer; a detail the orchestrator filled in without asking is said once at close-out. The maintenance script reports a list longer than fifteen items.
- **Temporary side session.** Only when there are two independent tasks and waiting for the persistent session would be wasted time; a "Working side by side" section in the brief, and a `--session` option in the watch tool.
- **Decision and comment rounds.** For a round with many frames, a page with a choice and a comment box and a summary; only what awaits a decision is shown. The brief of a correction round carries what was said in the previous round and the elements to keep.
- **The quote check** also counts an answer given in a question card as the user's words; an explanation may follow the file in the source parentheses.
- **The silence watch** ends only on a report message that names its own task; a late report from the previous task does not end the new task's watch.
- **The role tool** also shows how full each session is in its list; an idle session is measured from there.
- An update renews the brief template and the rules file; it does not touch the project's documents. If the project's own law file sets a different measure for any of these, that applies.

## 2.3.3 — the update command and the lessons-file notice
- **The user runs the update if need be.** Because an update changes the scripts that check the session, the app may refuse the orchestrator's installer command. The rules and the setup document now say so: the orchestrator does not work around it, says what changes, gives the command to the user, and then verifies the result.
- **Lessons-file notice.** The maintenance script reported the lessons file at 40 KB with "move to the archive". Since only the last lessons of each section are loaded at session start, the file's size is not a load: the threshold is now 120 KB and the message says not to delete a lesson that is still worth keeping.

## 2.3.2 — lessons from the first install into a running project
A small release: what got stuck, and what worked, in the first real install into a running project went into the setup document.
- **Approval tool (`onay.js`).** Shows the approval list with numbers. Taking an item off the list lifts a limit; a session does not do that itself, it gives the user the command and the user runs it (`--remove <number>`). Adding an item and narrowing a pattern remain the orchestrator's job.
- **Setup document, section 5.** A fit table is drawn up before installing. The project's own mechanisms that the kit has no counterpart for (a task board, quality gates and the like) stay and are connected to the kit's steps. Where both do the same job, one mechanism stays: the kit's script replaces what was done by hand; the project's mechanism stays where it is more thorough, measured, or deliberately set up by the user. The result is one setup. The `close-out` and `handoff` skills also apply the extra steps the project writes in `CLAUDE.md`. Existing sessions get an introduction message that starts with a role line, and their answer is checked. For sessions opened before the kit was installed, the user is asked to reopen the app. Three rules were written for a session in a separate worktree. Records that sit in a temporary folder are copied somewhere durable first. The last step is a pilot task.
- **Setup document, section 6.** In a running project the user is told, without asking, a before-and-after table, what was touched, and that no document was deleted.
- **Report template.** The working session writes a "for the records" line in its report: the number or version that must change in the status document and, if any, a lesson candidate. The lesson scan only reads the user's messages, so what a session learned by itself was being lost.

## 2.3.1 — installing into a running project
Closes the gaps that showed up when installing into long-running projects with open sessions.
- **Roles are recorded, not guessed.** When the first message of a session opened before the kit was installed cannot be seen, the role is no longer guessed and stored: the session is told its role is not recorded and which command records it. The new tool `rol.js` lists the sessions and sets a role. A session whose first message came from another session counts as the code session; a message whose first line is `ROLE:` corrects a wrongly inferred role. Neither a report arriving from another session nor `HANDOFF:` and `ROLE:` lines inside a message the user types to the orchestrator can change the orchestrator's role.
- **Approval list.** The deploy patterns catch a deploy from a subfolder (`pnpm -C … deploy`), with `pages`, and with `npx wrangler@…`; a dry run (`--dry-run`) is not asked about. New default item: changing live settings (`wrangler secret put`, rollback). On update, patterns that are still the kit's old defaults are renewed; patterns the user wrote are kept.
- **Who runs it.** Any pattern can carry `"kimde": "code"`: the approval card opens in that session and the command is refused in the other. For projects where the code session deploys.
- **False refusals.** `git push` or a deploy word inside a commit message body (heredoc, here-string) is not treated as a command; a body given to any other command is checked as before. A command passed in quotes to `eval` or `Invoke-Expression` is checked too. The co-author check refuses only a real `Co-Authored-By: Name <address>` line.
- **The health check** reports `package.json` scripts that run a deploy command inside them but are not caught by the approval list; the installer shows this in its output.
- **Stale status document.** The opening summary says how many days have passed and how many commits were made since the status document was last updated.
- **Lessons load section by section.** In a long, sectioned lessons file the last lessons of every section are taken; before, only the start and the end of the file were loaded.
- **The quote check** reads the session transcript from the end and stops once the quotes are found; it works on transcripts of hundreds of MB. If time runs out it no longer skips silently; it says so.
- The role line sent to the code and design sessions is softer: the orchestrator writes the record documents, and if the project's law file has that session write one, that applies.
- Because the rules file also enters the context of helpers, a line addressed to helpers was added at its top.
- Section 5 of `SETUP.md` was rewritten: what to do before and right after the installer in a running project.

## 2.3.0 — first public release
- The setup: one orchestrator, one persistent code session, one persistent design session. The orchestrator does not produce; tasks go to the same sessions by message.
- An install that asks no questions; the same command installs and updates. The installer checks its own work.
- One rules file, three skills (`handoff`, `close-out`, `compact-prep`), five helpers.
- Scripts: loading where you left off and the lessons at session start and after a compact · measuring context fullness from the session transcript · verifying the user's words in a brief · checking helper models (each call in a workflow separately; for an agent called by its definition name, the model in that definition is what counts) · the approval list · the silence watch (13 minutes) · the lesson scan · document maintenance.
- The orchestrator chooses the effort for every task and says so in the plan; the value in the settings is only the opening value. With Ultracode on, workflows are set up without asking.
- A held task is written with what it is waiting for and is checked every time a report arrives.
- Everything expected from the user (questions, decisions, approvals, trials) lives in one list, the "Waiting on you" section of `STATUS.md`. A blocking item is asked right away, a non-blocking one in a batch when the task closes. When the user says "continue", a script puts the list in front of the orchestrator.
- When asking for a compact in a session whose previous task is closed and whose next task is unrelated, the `/clear` option is mentioned too; the user decides.
- Two languages: Turkish and English. The scripts are shared; the rules, skills, helpers and templates are under `kit/dil/<language>/`, and the English script messages are in `kit/dil/en/dil.json`. The language is chosen at first install (`--lang`), kept in the settings, and can be changed later. The English install uses `SETUP.md`.
- The path of the kit source on the computer is kept in `yerel.json`, which does not go into the repository; personal defaults go in `kit/ayarlar/kisisel.json`. Saying "Update Teke" is enough.
- The forbidden-model list for helpers is empty and the co-author ban for commits is off by default; both are set in the settings.

Earlier versions (1.0.0 – 2.2.0) were used only during development, in Turkish. A project installed with one of them is moved over automatically on update: the old `.claude/orkestra/` folder becomes `.claude/teke/`, and settings and session ids are kept.
