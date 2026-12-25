---
title: "What Program Command Saves a Copy of a File Under a Different Name?"
slug: "what-program-command-saves-a-copy-of-a-file-under-a-different-name"
subject: "computer-technology"
volume: 3500
answer: "Save As. The Save As command writes a new copy of the open file under the name or folder you choose, and the file you started from keeps its last saved version. Plain Save (Ctrl+S) writes your changes back into the same file. In Microsoft Word, F12 opens the Save As dialog on Windows and Command+Shift+S opens it on a Mac."
updated: "2026-12-15"
metaTitle: "Command That Saves a Copy Under a Different Name: Save As"
metaDescription: "Save As saves a copy of a file under a different name and leaves the original as it was. See Save vs Save As vs Save a Copy, plus the Word shortcuts."
publishAt: "2026-07-22T20:06:25.987Z"
products: ["comptia-a-plus"]
figures:
  diagram: {alt: "Comparison of Save and Save As: Save writes changes back into the same file so you keep one file, while Save As writes a new copy under a new name or folder so you end up with two files, plus a table of the Microsoft Word shortcuts F12, Ctrl+S and Command+Shift+S and the Save a Copy command used when AutoSave is on", caption: "Save keeps one file; Save As branches off a second one. Shortcuts from Microsoft Support, Keyboard shortcuts in Word.", width: 1600, height: 900}
widget:
  type: "practice-quiz"
  props: {"question": "What program command saves a copy of a file under a different name?", "options": ["Save", "Save As", "Copy", "Open"], "correct": [1], "explanation": "Save As writes a new copy under the name or location you choose and leaves the original file as last saved. Save writes changes into the same file, Copy puts selected content on the clipboard, and Open loads an existing file."}
faq:
  - q: "What is the difference between Save and Save As?"
    a: "Save writes your changes back into the file you have open, replacing its last saved version. Save As asks for a name and location and writes a new file, so you end up with two: the original as it was last saved and the new copy with your changes. For a document that has never been saved, both commands open the same dialog."
  - q: "What is the keyboard shortcut for Save As?"
    a: "In Microsoft Word for Windows, F12 displays the Save As dialog box, according to Microsoft's list of Word keyboard shortcuts. On a Mac, Word uses Command+Shift+S. The plain Save shortcut is Ctrl+S on Windows. Other programs may map keys differently, so check the File menu, which always shows the command name."
  - q: "Why is there no Save As in my Word file?"
    a: "Microsoft says Save As isn't on the File menu when you open a document from OneDrive, OneDrive for Business or SharePoint Online. Those files use AutoSave, which keeps saving changes to the original, so the menu offers Save a Copy instead. Use File > Save a Copy before you edit if you want your changes in a separate file."
  - q: "Does Save As keep the original file?"
    a: "Yes, as long as you give the copy a different name or folder. The original stays as it was the last time you saved it, and your current changes go into the new file. If you pick the same name in the same folder, you are saving over the original, which defeats the purpose."
  - q: "Is Save As the same as Copy?"
    a: "No. Copy (Ctrl+C) puts selected text or objects on the clipboard so you can paste them somewhere else. It does not create a file. Save As works on the whole document and writes a new file under a name you choose. On a test, the command that saves a copy under a different name is Save As."
---
## What program command saves a copy of a file under a different name?

**Save As.** Save As opens a dialog where you choose a new name, a new folder or both, and the program writes your current document into that new file. The file you opened is left as it was when you last saved it. You end up with two files: the original and the newly named copy.

Plain **Save** does something different: it writes your changes back into the same file and replaces the last saved version. Microsoft's Word shortcut list shows the split: Ctrl+S is "save the document," while F12 alone displays the Save As dialog box.

| Answer choice | Verdict | What the command actually does |
|---|---|---|
| Save As | **Correct** | Writes a new file under the name and location you pick; the original stays as last saved |
| Save | Wrong | Writes changes into the same file, under the same name |
| Copy | Wrong | Puts selected content on the clipboard; it does not create a file |
| Open | Wrong | Loads an existing file; it saves nothing |
| Save a Copy | Same idea, different name | Microsoft 365's replacement for Save As when AutoSave is on |

If your test lists both "Save As" and "Save a Copy," pick Save As unless the question is specifically about Microsoft 365 files stored in OneDrive or SharePoint.

## What is the difference between Save and Save As?

Save updates one file; Save As creates a second one. After Save, there is still only one file, now containing your changes. After Save As with a new name, there are two files: the original as last saved and the new file holding your current work. Every later Save then goes to the new file, not the original.

{{figure:diagram}}

| | Save | Save As |
|---|---|---|
| What gets written | Your changes, into the open file | Your current document, into a new file |
| Files afterward | One | Two (original plus new copy) |
| Original file | Replaced by the new version | Left as it was last saved |
| Asks for a name? | Only the first time a new document is saved | Every time |
| Word shortcut, Windows | Ctrl+S | F12 |
| Word shortcut, Mac | File > Save | Command+Shift+S |

One point trips people up: after Save As, the document you keep working in is the new file. Any later Save updates the copy, while the original stays at the version you had before. To change the original, open it again.

A brand-new document that has never been saved has no file yet, so Save and Save As both open the same naming dialog. The difference only matters once a file exists.

## Why does Microsoft 365 show Save a Copy instead of Save As?

Because AutoSave is on. Microsoft says Save As isn't on the File menu when you open a document from OneDrive, OneDrive for Business or SharePoint Online. In those files AutoSave keeps writing your changes to the original, so Microsoft offers **Save a Copy** to branch off a separate file. It does the same job as Save As.

AutoSave changes the order of steps. With classic Save As, you can edit first and then save the result under a new name. With AutoSave on, every edit lands in the original almost at once, so Microsoft recommends using File > Save a Copy before you make any changes.

| Where the file lives | AutoSave | Command on the File menu | When to use it |
|---|---|---|---|
| Your computer or a network drive | Off | Save As | Any time, before or after editing |
| OneDrive or SharePoint Online (Microsoft 365) | On by default | Save a Copy | Before you edit, so changes go to the copy |

Microsoft lists AutoSave for Excel, Word and PowerPoint for Microsoft 365 subscribers, on Windows and Mac. Files stored elsewhere, such as local folders or file servers, keep AutoSave off and show the classic Save As.

## When should you use Save As?

Use Save As whenever you need a second version and want the first one untouched. It is how you keep a draft history, reuse a template or hand someone a copy without changing your master file. In each case the key move is the same: give the copy a different name or folder before you save.

- **Keep a version history.** Save `report-v1`, then use Save As to create `report-v2` before major edits. If the edits go wrong, v1 is still there.
- **Start from a template.** Open a finished document, use Save As with a new project name, and edit the copy. The template stays clean for next time.
- **Make a copy for someone else.** Save As into a shared folder, then remove private notes from the copy only.
- **Change the location.** Save As lets you pick a different folder, so you can keep the same file name in two places, for example a working copy and a backup.

Knowing where Save As lives also depends on knowing the parts of the screen. The guide to [what the computer term "desktop" refers to](/study-guides/computer-technology/desktop-is-a-computer-term-that-refers-to) covers the basics, and the page on [opening a program when there are no desktop icons](/study-guides/computer-technology/how-do-you-open-a-program-when-there-are-no-icons-on-the-desktop) shows other ways to reach an app. More computer-literacy questions are in the [computer technology study guides](/study-guides/computer-technology).

If questions like this one lead you toward an IT certification such as CompTIA A+, a full study guide takes file and operating-system basics much further.

{{product:comptia-a-plus}}

## Sources

- [Microsoft Support, Keyboard shortcuts in Word (Ctrl+S save; F12 Save As on Windows; Command+Shift+S Save As on Mac)](https://support.microsoft.com/en-us/office/keyboard-shortcuts-in-word-95ef89dd-7142-4b50-afb2-f762f663ceb2)
- [Microsoft Support, What is AutoSave? (Save a Copy replaces Save As for OneDrive and SharePoint files)](https://support.microsoft.com/en-us/office/what-is-autosave-6d6bd723-ebfd-4e40-b5f6-ae6e8088f7a5)

Last checked: December 15, 2026.
