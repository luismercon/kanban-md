# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary:** the author, managing their own work alone. The board stays open in a desktop browser tab all day, next to other work.
- **Secondary:** other individuals who want the same kind of personal board and pick it up on their own. They have only the page itself, with "Help" and "About", to learn from.

It is not for teams. Assigning people to cards and sharing through git were both dropped.

## Product Purpose

A personal Kanban board whose only data source is a Markdown file. Editing the text redraws the board; changing the board rewrites the text.

Success means the board can stay open all day and be trusted: every change reaches the file, nothing written by hand is lost, and work that has stalled is noticed.

## Positioning

Four things must never be lost:

1. **The user owns the file.** The board is a plain `.md`, readable, editable and versionable without the app.
2. **Nothing to set up.** One HTML page, with no account, installation, server or terminal.
3. **Stalled work shows.** Cards left in the same column count the days and warm in color, at a pace stored in the file.
4. **Privacy.** Board content never leaves the computer.

## Operating Context

- Main scene: desktop, a tab open all day, with short and frequent actions: add, move, check off, filter.
- The same file may be open in a text editor. Outside changes are reloaded, and conflicts are put to the user.
- Chrome and Edge save straight to the file. Other browsers open a copy, which the user downloads and puts in place of the original.
- The phone has to be usable, but is not the main scene. Dragging does not work on touch; cards move through "All fields", in the open card.

## Capabilities and Constraints

- Cards with tags, priority, due date, a link, an energy rating, description and subtasks; columns with optional limits; text and tag filters; undo; aging.
- Several boards open at once, one file per tab, one on screen at a time. Cards don't move between boards.
- Cards and columns are reordered by drag or keyboard. Columns are renamed or deleted only in the Markdown.
- The app is `kanban.html`, plus one optional file per translation in `lang/`: plain HTML, CSS and JavaScript, with no runtime dependencies or build. The only external load is two web fonts, with system fallbacks.
- Changing a card changes only its own lines. Comments, loose text, blank lines and line endings are kept.
- Board data and settings live in the file. Nothing that matters exists only in the browser.
- Old files and drafts must still open when the format changes.
- `CLAUDE.md` holds the file format, technical rules and recorded decisions.

Undecided:

- Aging pace per column, and sharing with a team without git. Both are ideas, not approved.

## Brand Commitments

- Interface and help are in English and Brazilian Portuguese. File format, sample data, code and documentation are in English.
- The page calls itself "Kanban in Markdown". Its icon is a sheet of aged paper with "M↓" above three columns. No final product name has been set.
- The look is clean and familiar, close to Linear and Todoist: white page, gray columns, white cards, one purple accent. The author chose it over more unusual directions.

## Evidence on Hand

- `data/template.md`: a fictional sample board.
- `data/markdown.md`: the author's private board. Never publish it or use it as an example.
- There are no testimonials, usage numbers, press or case studies. Do not invent them.

## Product Principles

1. **Markdown is the truth.** The board is a view of the file, never the other way around.
2. **Preserve what isn't ours.** Never lose or rewrite what the user wrote, and never overwrite an outside change without asking.
3. **No friction.** Anything that needs an account, a server or a terminal is out.
4. **Built for one person's whole day.** Frequent actions come first; when desktop and phone compete, desktop wins.
5. **Learnable without the author.** A newcomer can start with only the page and its help.

## Accessibility & Inclusion

No formal standard has been set. Existing behavior to keep: cards and columns can be moved by keyboard, focus is visible, light and dark themes both work, reduced motion is respected, and card age is written in text as well as shown by color.
