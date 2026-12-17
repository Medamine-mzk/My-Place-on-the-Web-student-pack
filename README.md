# My Place on the Web

**Build your first real website with HTML, CSS & JavaScript**

>**Teacher:** Dr. Mohamed Amine Marzouk  
>**Email:** med.amine.mzk@horizon-tech.tn  
> **Driving question:** How can I introduce myself on the web in a way that is clear, usable, and truly mine?   

This repository is your complete project pack. You will build a three-page personal website — **Home**, **Hobbies** and **Contact** — with a shared design, a dark-mode toggle, a live character counter and a validated contact form.

No framework, no account, no server. You need VS Code, a modern browser, and these files.

---

## What you will build

| Page | File | What is on it |
|---|---|---|
| **Home** | `index.html` | Shared header, hero with portrait, “About me”, three “What I’m learning” cards, footer |
| **Hobbies** | `hobbies.html` | Three hobby sections with images, a bullet list, a numbered list |
| **Contact** | `contact.html` | Links, an email link, a form with labels, error messages and a character counter |

**Three interactive features**

1. **Dark mode** that remembers your choice across pages and reloads.
2. **Live character counter** with warning and over-limit states.
3. **Form validation** with separate error messages, a success state and a reset.

---

## Start here

### 1. Get the files

- **Easy way:** click the green **Code** button on this page → **Download ZIP**, then unzip it.
- **Or clone:** `git clone <this-repository-url>`

### 2. Make your working copy

Copy the `starter/` folder and rename the copy `portfolio/`. Keep `starter/` clean. Your work goes in `portfolio/`.

```text
starter/  →  portfolio/
```

### 3. Open the folder in VS Code

**File → Open Folder** → choose `portfolio/`.

### 4. Follow the guide

Open **[02-build-guide.pdf](02-build-guide.pdf)** and start with **Phase 0**. Do the steps in order. Every step ends with a checkpoint so you know you are on track.

### 5. Compare as you go

After each phase, compare your work with the matching folder in [checkpoints/](checkpoints/). If something differs, find the one line that is different and fix it yourself. **Compare, don’t copy.**

| After | Compare with |
|---|---|
| Phase 0 | `checkpoints/00-blueprint/` (PDFs) |
| Phase 1 | `checkpoints/01-html/` |
| Phase 2 | `checkpoints/02-css/` |
| Phase 3 | `checkpoints/03-js/` |
| Phase 4 | `checkpoints/04-final/` |

[checkpoints/04-final/](checkpoints/04-final/) is the finished site. Open its `index.html` in a browser to see the destination.

---

## Your documents

| File | What it is | Use it when |
|---|---|---|
| **[00-START-HERE.pdf](00-START-HERE.pdf)** | Folder map, quick start, working rules | First |
| **[01-project-brief.pdf](01-project-brief.pdf)** | Scenario, deliverables, milestones, definition of done | Before you start |
| **[02-build-guide.pdf](02-build-guide.pdf)** | 38 steps with exact code, explanations and troubleshooting | Throughout |
| **[03-rubric.pdf](03-rubric.pdf)** | Assessment criteria + student-friendly checklist | Before you start and before submitting |
| **[04-test-plan.pdf](04-test-plan.pdf)** | Ten core tests, accessibility, responsive and failure tests | Phase 4 |
| **[05-content-pack.pdf](05-content-pack.pdf)** | Sample “Amira” text and alt text | If you do not want to write your own content |
| **[assets/DIAGRAMS.pdf](assets/DIAGRAMS.pdf)** | The visual guide to the diagrams | When a diagram in the guide needs explaining |

The PDFs are read-only guides. Your working files are in [starter/](starter/) → copied to `portfolio/`.

---

## What is in the folders

```text
starter/                    ← your starting point (copy to portfolio/)
├── index.html, hobbies.html, contact.html
├── style.css, theme.js, contact.js
├── bug-log.txt, test-table.txt, reflection.txt
└── images/                 ← portrait, three hobby illustrations, favicon

checkpoints/                ← reference snapshots after each phase
├── 00-blueprint/           ← site map + Phase 0 checklist (PDFs)
├── 01-html/                ← all three pages, unstyled
├── 02-css/                 ← all three pages, styled
├── 03-js/                  ← all three pages, interactive
└── 04-final/               ← the finished, tested site

assets/                     ← diagrams and screenshots
├── site-map.svg, box-model.svg, flexbox.svg, event-flow.svg, palette.svg
├── DIAGRAMS.pdf            ← the visual guide
└── screenshots/            ← the finished site at desktop and mobile widths
```

---

## Opening your site

- Double-click `index.html` in `portfolio/`. The address starts with `file://`.
- For the saved dark-mode preference, use a local server:
  - In VS Code, install **Live Server** and click **Go Live**, or
  - In a terminal inside `portfolio/`: `python -m http.server 8000`, then open <http://localhost:8000>.
- Keep the console open: **F12 → Console**.

---

## The working loop

```text
Write or change code → Save (Ctrl+S) → Reload (F5) → Check → Fix or continue
```

Most “my change does nothing” problems are one of three things: the file was not saved, the browser was not reloaded, or the code has an error that stopped the script.

---

## Working rules

1. **Type the code yourself.** Do not paste whole files.
2. **Save before you reload.** Ctrl+S, then F5.
3. **Change one small thing at a time.**
4. **Read the first error in the console**, not the last.
5. **Compare with checkpoints, don’t copy.**
6. **Keep a bug log.** Every bug is evidence of learning.
7. **Ask three before me.** Notes → partner → checkpoint → teacher.
8. **Accessibility is part of done.** Alt text, labels, focus, contrast, keyboard.
9. **AI is a tutor, not a ghostwriter.** You must be able to explain every line.

---

## If you get stuck

1. Read the first error in the console.
2. Check the selector or the file path.
3. Add a `console.log` to see the value.
4. Compare your file with the matching checkpoint.
5. Ask a partner.
6. Ask your teacher.

Do not spend more than ten minutes silently stuck.

---

## What “finished” means

- [ ] Three pages — Home, Hobbies, Contact — linked by a shared header and footer.
- [ ] One external stylesheet `style.css`, one shared `theme.js`, one `contact.js` on Contact.
- [ ] One `h1` per page, a logical heading order, alt text on every image, a label on every field.
- [ ] Dark mode works and persists; the counter works; the form shows separate errors and a success state.
- [ ] No console errors, no 404s, no horizontal scroll at 320px, visible keyboard focus.
- [ ] `bug-log.txt`, `test-table.txt` and `reflection.txt` are complete.

The full checklist, submission list and reflection questions are in `01-project-brief.pdf` and at the end of `02-build-guide.pdf`.

> **Honest limit:** the form validates in the browser but does not send email. A real site needs a server to receive and re-check the data.

---

## Course

**Web Technologies — HTML, CSS & JavaScript**

*Built with plain HTML, CSS and JavaScript. No frameworks, no build tools, no dependencies.*
