# Kanban in Markdown

A personal Kanban board that lives in a single Markdown file. Move a card and the file changes; edit the file and the board changes.

**[Try it online](https://luismercon.github.io/kanban-md/)**: click **See an example** to look around. Nothing you write is uploaded.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/board-dark.png" />
  <img src="docs/board-light.png" alt="A board with three columns beside its Markdown file. Older cards are tinted yellow, orange and red, with the number of days on them." />
</picture>

- **You own the file.** The board is plain text, readable and editable without this project.
- **Nothing to install.** It's one HTML page, with no account or server.
- **Stalled work shows.** Cards left in the same column count the days and turn yellow, orange, then red.
- **Not only a straight line.** Cards can leave for an exit, such as Blocked or Cancelled, from any stage, and rejoin at any other.
- **Several boards.** Each file opens in its own tab.
- **Private.** Board content never leaves your computer.
- **Light and dark, English and Portuguese.** The board follows your browser, or you choose in **More**.

## Getting started

1. Open the [online version](https://luismercon.github.io/kanban-md/) in Chrome or Edge. To keep your own copy, download this project and open `kanban.html`, or use the [desktop shortcut](#desktop-shortcut-windows).
2. Click **Create board**, or **Open .md** if you already have a file. **See an example** shows a ready-made board to try out.
3. For a new board, click **Save to file**, below the title. From then on, every change saves automatically.

Click a card to edit its Markdown right on the board; clicking outside saves it.

To work on more than one board, click **+** or **Open .md**: each file gets its own tab. Closing a tab leaves its file where it is. To find a file again, **More > Show file location** opens the file window in its folder (Chrome and Edge).

The save state is next to the file name. When something needs your attention, a button appears beside it:

| Button       | What happened                                         |
| ------------ | ----------------------------------------------------- |
| Reconnect    | The browser needs your permission again, file by file |
| Save to file | The board doesn't have a file yet                     |
| Try again    | Saving failed; another program may be using the file  |
| Download .md | The browser can't save straight to the file           |

Each browser keeps its own draft. Save or download the board before switching browsers.

## Browser support

For the board to **save automatically** to your file, open it in Google Chrome or Microsoft Edge on a computer.

| Browser                           | Autosave | How to save                                                                       |
| --------------------------------- | -------- | --------------------------------------------------------------------------------- |
| Chrome and Edge                   | Yes      | Open the file with **Open .md** and allow saving                                  |
| Brave, Firefox, Safari and others | No       | Use **More > Download .md** and replace the original file with the downloaded one |

Autosave depends on the File System Access API. Firefox and Safari don't offer it for files on your computer. Brave is based on the same engine as Chrome, but has the feature turned off by default.

### Desktop shortcut (Windows)

A shortcut opens the board in the right browser, in its own window, even if your default browser is a different one.

1. Keep `create-shortcut.cmd` and `kanban.ico` (the icon) in the same folder as `kanban.html`.
2. Double-click `create-shortcut.cmd`.

It creates a "Kanban" shortcut on your desktop, using Chrome if it's installed and Edge otherwise. If you move the folder later, run it again to update the shortcut.

Windows may show a security warning because the script came from the internet. It only creates that shortcut, and you can open it in Notepad to read it first.

To create the shortcut by hand, right-click the desktop, choose **New > Shortcut** and paste this, with your own path:

```text
"C:\Program Files\Google\Chrome\Application\chrome.exe" --app="file:///C:/path/to/kanban.html"
```

## File format

<!-- prettier-ignore -->
```markdown
# Board title

<!-- aging: 7, 14, 30 -->

## In progress (limit: 2)

- [ ] Pricing page layout #design !high due:2027-01-05
  Description in simple **Markdown**.
  - [x] Finished subtask
  - [ ] Open subtask
```

| Write                       | To                                                             |
| --------------------------- | -------------------------------------------------------------- |
| `## Column (limit: 2)`      | Create a column; the limit is optional                         |
| `## Column (exit)`          | Create an exit, in the lane below the board                    |
| `- [ ] Title`               | Create a card; indented lines below it are its description     |
| `#design`                   | Add a tag                                                      |
| `!high`, `!medium`, `!low`  | Set the priority                                               |
| `due:2027-01-05`            | Set the due date                                               |
| `link:https://example.com`  | Add a link, which opens in a new tab; one per card             |
| `energy:4`                  | Rate a card or a subtask from 1 to 5 stars                     |
| `date:2026-12-30`           | Show a date on a subtask, such as when it happened             |
| `since:2026-12-30`          | Record when the card entered the column; the board writes this |
| `from:"In progress"`        | Record the stage a card in an exit left; the board writes this |
| `<!-- aging: 7, 14, 30 -->` | Set the days for each aging stage; `off` turns aging off       |

### Exits

Some work leaves the main line: it gets blocked, cancelled or rejected. Add `(exit)` to a column name, in the file or in **New column**, and that column moves to a lane below the board:

<!-- prettier-ignore -->
```markdown
## Blocked (exit)

- [ ] Payment form #site since:2026-12-30 from:"In progress"
```

Drop a card there from any stage, and drag it back to any stage when it rejoins. Each card keeps the stage it left, and the exit counts them. Click an exit to show its cards.

The **Help** button on the board explains everything in more detail. There is a larger sample in [`data/template.md`](data/template.md).

## How it works

The app is `kanban.html`: plain HTML, CSS and JavaScript, with no dependencies or build step. Translations are separate files, and the page works without them, in English. The only things it loads are two web fonts, with system fallbacks.

- **Lossless parsing.** Every line of the file is kept in some block, so joining the blocks gives back the original text. Changing a card touches only its own lines; comments, loose text and line endings stay as they were.
- **One path for changes.** Dragging, editing, typing Markdown and undoing all end in the same function, which updates the model, the board and the text together.
- **Safe saving.** The board checks the file on disk before writing. If the file also changed in another program, it asks which version to keep.

## Languages

The interface comes in English and Brazilian Portuguese. Each language besides English is one file in [`lang/`](lang). To add another:

1. Copy `lang/pt-BR.js` to a file named after your language, such as `lang/es.js`, and change the code `'pt-BR'` inside it.
2. Translate the texts. Anything you leave out shows in English.
3. Add a `<script>` line for it at the end of `kanban.html`, beside the existing one.

It then appears in **More > Language**. File keywords such as `due:` stay the same in every language, so any board opens anywhere.

## Development

`npm install` is only needed for the checking tools:

- `npm run lint` checks the code and formatting.
- `npm run lint:fix` fixes what it can.

Project rules and recorded decisions are in [`CLAUDE.md`](CLAUDE.md).

## License

[MIT](LICENSE). You can use, change and share it, as long as you keep the copyright notice.
