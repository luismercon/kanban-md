# Kanban in Markdown

A Kanban board whose only data source is a `.md` file. Several files can be open at once, one per tab. Editing the text redraws the board; changing the board rewrites the text.

Code, comments, file format, sample data, documentation and commit messages are in English. The interface is in English and Brazilian Portuguese; the only Portuguese in the project is that translation, in `lang/pt-BR.js`.

## Project

- `kanban.html`: the whole app. Plain HTML, CSS and JavaScript, with no runtime dependencies, build or server. The only external load is the Inter and JetBrains Mono fonts (Google Fonts), with system fallbacks.
- `lang/`: one `.js` file per interface language besides English. They are scripts, not JSON, because browsers don't let a page opened from disk read a `.json`.
- `index.html` and `.nojekyll`: only for the online version, https://luismercon.github.io/kanban-md/, which GitHub Pages publishes from `main` on every push. `index.html` just opens `kanban.html`.
- `data/template.md`: versioned sample board.
- `data/markdown.md`: the author's own board. Git ignores it, along with everything else in `data/` except the template. Never commit it. To create it, copy the template.
- `README.md`: for people using the board or looking at the project on GitHub. Keep its browser and file format notes in step with the "Help" page. Its screenshots are in `docs/` and show the built-in example.
- `create-shortcut.cmd`: optional, for Windows. Double-clicking it creates a desktop shortcut that opens the board in Chrome or Edge. It is a batch file that runs the PowerShell code after its `#PS#` line. Keep it in UTF-8 without BOM and with CRLF line endings (`.gitattributes` stores it as is).
- `kanban.ico`: the shortcut's icon, 16 to 256 px. The same drawing is the SVG `<link rel="icon">` in `kanban.html`; change both together.
- `package.json`, `eslint.config.js`, `.prettierrc.json`: development tooling only. The app never needs `npm install`.
- To run it, open `kanban.html` in the browser, click "Open .md" and choose `data/markdown.md`.

Commands, after `npm install`:

- `npm run lint`: ESLint plus a Prettier check. Run it after every change.
- `npm run lint:fix`: fixes what can be fixed automatically.
- `npm run format`: Prettier only.

There are no automated tests. When changing the parser, dates or file saving, go through "What to check".

## Workflow

Never work directly on `main`: GitHub Pages publishes it on every push.

1. Create a branch before the first edit of any feature or fix.
2. Commit there, push it and open a pull request.
3. Merge into `main` through the pull request, once the author approves it.

## Principles

1. **Markdown is the truth.** All board data and settings live in the `.md`, readable and editable by hand. Nothing that matters may exist only in the browser.
2. **Preserve what isn't ours.** Changing a card changes only its own lines. Comments, loose text, blank lines and CRLF line endings stay as they were, so the diff stays clean.
3. **No friction.** Users need no terminal, installation or account.

## File format

```markdown
# Board title

<!-- aging: 7, 14, 30 -->

## In progress (limit: 2)

- [ ] Pricing page layout #design !high due:2027-01-05 since:2026-12-15
  Description in simple **Markdown**.
  - [x] Finished subtask
  - [ ] Open subtask
```

| Element | Rule |
|---|---|
| `# Title` | Board name. The first one before the columns counts |
| `## Column` | A column. `(limit: N)` is optional; `wip` is also accepted |
| `## Column (exit)` | An exit: a column in the lane below the stages. Combines with `(limit: N)` in any order |
| Unindented list item | A card. Accepts `-`, `*` or `+`, with or without `[ ]` |
| Indented lines under the card | Description; an indented `- [ ]` is a subtask |
| `#tag` | May repeat |
| `!high`, `!medium`, `!low` | Priority |
| `due:YYYY-MM-DD` | Due date |
| `link:https://…` | One web address, `http` or `https`. Anything else stays title text |
| `energy:N` | Rating from 1 to 5, of a card or, on its line, of a subtask. Any other value stays text |
| `date:YYYY-MM-DD` | Date shown on a subtask, past or future. On a card's line it stays title text |
| `since:YYYY-MM-DD` | Day the card entered its current column |
| `from:"Stage"` | Stage a card in an exit came from. Always in quotes, so a title with `from:Ana` stays as it is |
| `<!-- aging: 7, 14, 30 -->` | Days for each aging stage, before the first column; `off` turns it off |

`##` inside a code block (three backticks or `~~~`) does not create a column.

## Features

### Board
- Move cards: drag with the mouse, Alt + arrows with the card focused, or the "Column" field in the card modal ("All fields"). Dragging does not work on touch; on phones, use the modal.
- Create a card in the field at the foot of the column (accepts `#`, `!` and `due:` in the text; the card goes to the top of the column) and a column in the field on the right. Renaming or deleting columns is done only in the Markdown.
- Reorder columns: drag by the title with the mouse, or Alt + left/right arrows with the title focused. On touch, edit the Markdown.
- Click a card, or press Enter on it, to write its Markdown in place. Clicking outside, leaving with the keyboard, "Save" and Ctrl/Cmd+Enter save. Esc and "Cancel" ask before discarding changes, inside the card. The bin deletes it.
- "All fields", in the open card, opens the modal with column, priority, tags, dates, link and energy. It also asks before discarding changes.
- Whatever is typed in a card stays in that card: unindented lines are indented, and an unclosed code block is closed. A text left blank is not saved.
- Check subtasks directly on the card.
- `[text](https://…)`, or `http://`, in a title, description or subtask is a link that opens in a new tab (`inline`). Clicking it doesn't open the card or check the subtask.
- Every link on a card has a button beside it that copies its address (`copyHTML`, `copyLink`), because a page can't open a link in another browser.
- The link and the energy stars sit right below the card title, above the description.
- A card's link shows its site name and always opens in a new tab, never the card. In the modal, `https://` is added when missing (`address`); an address that can't be used shows a warning and keeps the modal open.
- "Energy" is one optional rating for effort, energy and how the task felt. The user decides what 1 and 5 mean, and nothing asks for it. The card shows the stars only when rated. A subtask has its own rating, written in the Markdown and independent of the card's.
- `date:` on a subtask shows as a date label (`subHTML`). It is only a record: it never ages, warns or marks anything as overdue.
- A date that doesn't exist (`due:2026-02-31`) can't be shown by the date field: the modal warns about it and keeps the text until the user picks another date.
- The toolbar keeps the frequent actions; "More" holds "Copy Markdown", "Download .md", "Show file location", "Aging", "Theme" and "Language".
- "Theme" is System (default), Light or Dark. "Language" is English or Portuguese; without a choice, the board follows the browser and falls back to English. Both are preferences of the browser, not of the board: they live in `localStorage` (key `kanban-md-prefs`), never in the file.
- With an empty file or none, the board shows a first screen with "Create board", "Open .md" and "See an example". The example has dates relative to today and doesn't count as an unsaved change until edited; it isn't offered while a file is connected, so it can't end up in it.
- Filter by text, by tag, or both. The collapsible "Tags" menu under the toolbar lists every card tag with its card count, ignoring case; a card shows if it has any of the chosen tags. When closed, the menu still names the chosen tags. The filter is never saved; each tab has its own while the page is open.
- Undo (button or Ctrl/Cmd+Z, up to 100 steps). Each tab has its own history, so one board can't be undone into another's file.
- The column counter shows "N of limit" and stands out when over the limit, without blocking. An overdue card shows "Overdue".

### Tabs
- The bar below the toolbar has one tab per open file, named after the board title or, without one, the file. It is hidden while the only tab is the blank first screen.
- "+" opens a tab with the first screen, or goes to the blank one. "Open .md" and dropping a file use a new tab, or the current one if it is blank. A file that is already open brings up its tab.
- Changing tabs first saves the card being written and the pending changes. Only the board on screen reads and writes its file: a file changed outside is reloaded when its tab is shown.
- "×" on the current tab, or Delete on a focused one, closes it without touching the file. It asks first only when there are changes that are not in a file.
- With a tab focused, the arrows, Home and End move between tabs, and Enter opens one.
- A dot marks a tab with unsaved changes or no access to its file. It doesn't appear while a save is on its way.
- The browser never gives the page a file's path, only its name. Instead, "Open .md" starts in the folder of the current file (`startIn`), and "Show file location", in "More", opens that same window. It is hidden without a connected file.
- Cards don't move between boards, and tabs can't be reordered.

### Done columns
- Those starting with "Done", "Complete" or "Finished", or with "Conclu", "Feito/a" or "Pronto/a", whatever the interface language.
- Moving a card into one checks `[x]`; moving it out unchecks it.

### Exits
- Exits make a workflow non-linear: a card can leave from any stage and rejoin at any other. They are generic; the names and their meaning are the user's. A board without `(exit)` has no lane.
- The lane is below the stages and always visible. Exits start folded, with the card count and how many came from each stage. Clicking the title, or Enter on it, shows the cards; a filter opens those with matches. What is unfolded is kept per tab while the page is open, never saved.
- Moving a card from a stage to an exit writes `from:` and puts it at the top, or where it was dropped if the exit is unfolded. Between exits, `from:` stays; back in a stage, it is removed. `since:` changes as in any move, so in an exit it is the day the card entered it.
- Cards in an exit don't age, don't show "Overdue" and don't get an automatic date. The checkbox doesn't change, unless the name is also that of a done column.
- Alt + left/right keeps a card in its lane, because walking it to an exit would record the wrong stage. "Column", in "All fields", crosses lanes. Columns are reordered within their lane.
- "Left from", in "All fields", corrects `from:`; it shows only for cards in an exit.

### Aging
- A card sitting in the same column gets a soft tint in three stages: yellow, orange and red. The default is 7, 14 and 30 days.
- The card also shows "N days", so the information doesn't depend on color alone.
- Creating a card or changing its column writes `since:` with today's date. Reordering or editing within the column does not reset the count. The "In column since" field lets the date be corrected.
- A card without `since:` gets today's date the first time the board sees it: on page load, on opening or reloading a file, or on leaving the Markdown editor. With a connected file, that date is saved to it.
- Cards marked `[x]` or in a done column don't age and don't get an automatic date in that fill.
- "Aging", in the "More" menu, opens a modal to set the days, turn aging off or restore the default. The three values are increasing integers; in the file, an invalid value falls back to the default. There is one pace per board, not per column.

### Help and About
- The "Help" button opens a page with the file syntax and how to use the board; "About", reached from there, explains the project. Both live in `kanban.html`, at `#help` and `#about`, and replace the board on screen without touching its state.

### File and persistence
- **Chrome and Edge:** "Open .md", or dropping a file on the page, connects a tab to that file through the File System Access API. Every change is then saved to it.
- The browser never lets the page read `data/markdown.md` on its own: the user picks it once. On later visits the board reopens it, or shows "Reconnect" when the browser asks for permission again.
- **Other browsers (Brave, Firefox, Safari):** they don't offer the File System Access API to the page. Brave is Chromium-based but has it off by default, so check for `showOpenFilePicker`, never the browser's name. The first screen and the line beside the title say so and point to Chrome or Edge. The board opens a copy; the user must download the result and replace the file.
- The file name and its state are always visible beside the board title: "Saved", "Saving…", "Not saved" or "No access to file". While connected, a pending change shows "Saving…"; "Not saved" means the save failed or there is no connected file, and it always comes with a button: "Try again" (the save failed), "Reconnect" (no permission), "Save to file" (creates a file for a board made in the page) or, without direct file access, "Download .md".
- When the file changes outside the board, it is reloaded if nothing is pending here. If both sides changed, a modal asks which version to keep. Never overwrite an outside change without asking.
- Only UTF-8 files are opened, so that saving can't corrupt others.
- Each tab has a draft in `localStorage` (key `kanban-md-v2:<id>`, `{text, name, eol, dirty, seen}`), and `kanban-md-tabs` (`{ids, at}`) holds the order and the current tab. A draft missing from that list comes back as a tab, so two open windows can't lose one. `dirty` means there are changes not yet in the file; `seen` is the file's date at the last read or write. Older drafts without these two fields count as unsaved.
- IndexedDB (`kanban-md-v2`) holds only the references to the files, by tab id, never board data.
- Before tabs there was one draft, in the key `kanban-md-v2`, and one reference, `handle`. They become the tab with id `0`.
- When the format changes, old drafts and files must still open.

## How the code works

Everything is in the `<script>` at the end of `kanban.html`, except the few lines in the `<head>` that apply the theme.

- `parse(text)` returns `{pre, cols: [{head, items}]}`. Every line of the file is kept in some block: `pre`, `head`, a card (`card: true`) or loose text. `flat(model)` joins it all back without loss. **Preserve that property.**
- `info(card)` reads the metadata from the first line and `head(info)` rebuilds it. New metadata must go into both functions, the syntax highlighting in `tint`, the card modal, the "File format" help and the "Help" page.
- `colInfo(col)` reads the column name, limit and `exit`. `lane(col)` gives the columns shown with it, `rests` says whether its cards don't age, and `first` is where a card enters it without a chosen position.
- `draw` puts the stages in `.flow` and the exits in `.exits`, so the order on screen can differ from the file. Find a column by its `data-c` (`colAt`, `focusCol`), never by its position in the DOM.
- `draw` replaces the board's elements, so it puts keyboard focus back where it was (`holdFocus`). After saving or deleting a card, `focusAt(column, position)` picks the card or its nearest neighbor; `at` is the position `commit` last wrote.
- `put` and `move` change the model; `commit(card)` turns it into text and calls `set`.
- `moveInLane(col, before)` is how the interface reorders columns; it calls `moveCol`.
- `moveCol(col, before)` reorders columns by moving whole blocks of lines. It keeps the blank lines at the end of the file in place and refuses a move that would leave an unclosed code block swallowing other columns. During a drag, `drag` is a card or a column (a column has `head`).
- `set(text)` is the single point of change: it records undo, rebuilds the model, stores the draft, redraws with `draw` (board) and `paint` (editor), and schedules the save.
- `stamp` writes `since:`, `fill` fills in cards without a date, and `ages` and `setAges` read and write the aging pace.
- `text`, `model`, `name`, `handle`, `dirty` and the other state variables are always the board on screen. `tabs` holds all the boards and `tab` the current one; `keepTab` copies the variables into it and `showTab` brings another one in. New state per board must go into `fresh`, `keepTab` and `showTab`.
- Change boards only inside the queue, after `settle`, with `turn`. That is what guarantees that a save ends in the file of its own board. After an `await` outside the queue, check that `tab` is still the same.
- `connect(handle)` links a file and `load(file)` only opens one; `land` picks the tab for it. `adopt` puts file content on the board. `syncNow` compares with the disk and saves through `write`.
- File operations go through `enqueue`, one at a time; use `sync`, not `syncNow`, outside the queue. The board is not reloaded during a drag, while a card is being written or with a modal open (`busy`), because `cur`, `drag` and `writing` point into the current model.
- `openCard` turns a card into its editor and `writing` holds it. `absorb` puts the text back into the card; `commit` calls it first, so another change made meanwhile (a subtask, a drag) saves both. Code that changes the text without `commit` must call `absorb` before reading the model.
- `route` shows the board, "Help" or "About" according to `location.hash`. While a page is open, board shortcuts and file drops are ignored (`$('main').hidden`).
- Do not use the `.card`, `.col` or `.list` classes in those pages: the board code selects them across the whole document.
- The editor is a transparent `<textarea>` over a colored layer (`#hl`). Both need the same font, spacing and wrapping.

Conventions:
- Text from the file goes through `esc` or `inline` before entering HTML.
- Prettier does not format template literals. Break long ones by hand, without adding whitespace to the generated HTML.
- Dates are always local: use `today()` and `iso()`, never `toISOString()`.
- Interface texts are written in English in the code and go through `tr(text, ...values)`, which looks them up in the current language's `texts`; `{0}` marks a value. A text without a translation shows in English, so add new ones to every file in `lang/`. Texts in the HTML are collected into `fixed` when the page loads and translated by `speak`, without extra markup.
- Help, About and "File format" are in English in `kanban.html` and in `pages` in each language file. Change them together.
- To add a language: copy `lang/pt-BR.js`, translate it, and add its `<script>` line at the end of `kanban.html`. The "Language" option is built from the loaded files. Without any, the board is in English and the option is hidden.
- File keywords are never translated, so a board opens the same in every language.
- A small script in the `<head>` applies the chosen theme before the first paint, through `data-theme` on `<html>`. Without a choice there is no attribute and the system decides.
- Colors are variables in `:root` with `light-dark()`; the aging stages (`.o1` to `.o3`) only override some of them. `--h` is the height of controls, larger on touch. Every visual change must work in the light and dark themes.
- `window.claude` exists only in the version hosted as an artifact in Claude (download and state between versions). Elsewhere the code uses browser APIs. If the project is local only, those parts can go.

## Recorded decisions

- **Git as sharing: dropped.** We once built a local server with commit + push and pull buttons. The author gave up on it: a team would hardly use it. Whoever wants to can version the `.md` on their own. Do not reintroduce it without being asked.
- **Assigning people (`@name`): removed.** The board is for one person. An `@name` in a file is now plain title text. Do not reintroduce it without being asked.
- **Settings in the file, not the browser.** The aging pace travels with the board.
- **Open tabs in the browser, not in a file.** Which files are open is a preference of the browser, like the theme. Each board's data stays in its own `.md`.
- **Data outside the HTML.** The full sample is in `data/template.md`; the page starts empty. The only board text in the HTML is the short example behind "See an example".
- **Save straight to the file, without a local server.** A server would need a terminal, against principle 3.

- **Exits are a lane, not arrows.** A rejection or a block can happen at any stage, so drawing every branch would repeat the same arrow. The lane keeps the main line readable, and `from:` keeps the branch.
- **A general board.** Exits, like everything else, must serve any kind of workflow. Nothing in the app may be specific to one use.
- **Clean look instead of aging paper.** The author compared several directions and preferred the familiar one, in the spirit of Linear and Todoist, with a label and a soft tint on old cards. Do not bring the paper texture back without being asked.

## Open ideas

Suggested but not yet approved. Ask before implementing.

- Team sharing without git, with everyone on the same board.
- Aging pace per column.

## What to check

- Opening a card and saving without changes leaves the text identical, including with loose text, blank lines and code blocks.
- Moving to an empty column, to the last column, and in a file with no final newline.
- A card with an impossible date: saving without changes, picking another date, and clearing it.
- Writing a card in place: saving by clicking outside, on another card, on a subtask and with the keyboard; Enter inside subtasks; Esc with and without changes.
- Esc and "Cancel" in the card modal, with and without changes, and Esc again on the question.
- Keyboard focus after checking a subtask, saving, moving, deleting and undoing, also with a filter on.
- First screen: create a board, save it to a new file, open the example and undo it.
- Reordering columns: to the start, the middle and the end, with and without a final newline.
- Exits: from every stage to a folded and an unfolded one, between exits, and back to another stage, by mouse and in "All fields"; exits first, in the middle and last in the file; stage names with quotes, spaces and `#`.
- Link: addresses with `#`, `&`, `?`, quotes and parentheses; one without `https://`; one that can't be used; clicking it while another card is being written. Energy: by mouse, touch and arrow keys, and back to "None".
- `since:` when creating, moving, reordering, editing and undoing.
- `aging` in a file without a title and in a file with `---` frontmatter.
- A CRLF file stays CRLF when saved and when downloaded.
- Reloading the page keeps the draft and reconnects the file.
- File changed outside: with nothing pending, with pending changes (all three modal answers), and with a card open, in place and in the modal.
- Tabs: changing during a save, with a card open, after a failed save and with the file changed outside; the same file opened twice; two files with the same name; undo and filter in each tab.
- Closing a tab: saved, unsaved, in the background, and the last one. Reloading with several tabs, and with a draft from before tabs.
- Permission denied, file deleted, non-UTF-8 file, and a browser without `showOpenFilePicker`.
- Both languages, switching between them with a file connected, and `kanban.html` alone, without `lang/`.
- Light and dark themes, at 380 and 1280 px wide.
