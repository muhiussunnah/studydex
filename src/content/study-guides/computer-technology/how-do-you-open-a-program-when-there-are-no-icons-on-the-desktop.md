---
title: "How Do You Open a Program When There Are No Icons on the Desktop?"
slug: "how-do-you-open-a-program-when-there-are-no-icons-on-the-desktop"
subject: "computer-technology"
volume: 12100
answer: "Click the Start button on the taskbar, or press the Windows logo key, and choose the program from the Start menu. In Windows 11 the All section of Start lists every installed app. You can also press Windows + S and type the app's name, press Windows + R to use the Run box, or open the program's folder in File Explorer. Desktop icons are only shortcuts."
updated: "2026-12-15"
metaTitle: "How Do You Open a Program With No Icons on the Desktop?"
metaDescription: "Open a program with no desktop icons from the Start menu: click Start or press the Windows key and pick the app. More built-in ways, with a shortcut table."
publishAt: "2026-07-15T12:52:36.360Z"
figures:
  diagram: {alt: "Diagram of four ways to open a program in Windows when the desktop has no icons: the Start menu, where the All section lists every installed app; search with Windows + S; the Run box with Windows + R; and File Explorer with Windows + E; a note explains that desktop icons are only shortcuts and removing them does not stop you from starting programs another way", caption: "With no desktop icons, open programs from Start, search, the Run box or File Explorer. Sources: Microsoft Learn (Start menu configuration; NoDesktop policy) and Microsoft Support (Windows keyboard shortcuts).", width: 1600, height: 900}
widget:
  type: "step-flow"
  props: {"mode": "steps", "steps": [{"label": "Click Start or press the Windows logo key", "detail": "The Start menu opens. In Windows 11, Pinned shows your pinned apps and the All section lists every installed app. In Windows 10, All apps is an alphabetical list."}, {"label": "Or search by name", "detail": "Press Windows logo key + S, type the program's name and press Enter when it appears."}, {"label": "Or open a pinned taskbar app", "detail": "Press Windows logo key + a number from 1 to 9 to open the app pinned in that position on the taskbar."}, {"label": "Or use the Run box", "detail": "Press Windows logo key + R, type a program name such as notepad, and press Enter."}, {"label": "Or browse in File Explorer", "detail": "Press Windows logo key + E, go to the folder where the program is installed and open it."}], "outcome": "Any of these starts the program without a desktop icon. The Start menu is the standard answer on a computer basics quiz."}
faq:
  - q: "How do I see all my apps in Windows 11?"
    a: "Open Start by clicking the Start button or pressing the Windows logo key. Microsoft's Start menu documentation says the All section includes all installed applications and offers category, grid and list views. Category view groups apps automatically, while grid and list views sort them alphabetically, so you can scroll to any program."
  - q: "What is the keyboard shortcut for the Run box?"
    a: "Press the Windows logo key + R. Microsoft's list of Windows keyboard shortcuts describes it simply as the shortcut to open the Run dialog box. Type the name of a program, such as notepad, and press Enter to start it without using the desktop or the Start menu."
  - q: "Why are there no icons on my desktop?"
    a: "Often a program never created one. Microsoft tells app makers to offer a desktop shortcut only for frequently used programs and to leave that option unselected by default. At work or school, an administrator may also have turned on the policy called Hide and disable all items on the desktop, which removes icons and shortcuts."
  - q: "Does deleting a desktop icon uninstall the program?"
    a: "No. A desktop icon is usually a shortcut that points to the program stored elsewhere. Microsoft's guidance for app makers says to put only program shortcuts on the desktop, not the program itself, and its policy documentation notes that removing icons and shortcuts does not stop a user from starting the programs another way."
  - q: "How do you open a program from Command Prompt?"
    a: "Type start followed by the program's name and press Enter, for example start notepad. Microsoft's documentation for the start command says it starts a specified program or command, and that start searches for the executable file and launches it regardless of the current working directory when it finds it."
---
## How do you open a program when there are no icons on the desktop?

Use the **Start button**. Click it on the taskbar, or press the Windows logo key, and the Start menu opens with a list of your programs. Microsoft's Windows design guide calls the Start button the access point for all programs, and in Windows 11 the All section of Start includes every installed application.

The wrong choices on this question all depend on the desktop or do not launch anything:

- **Double-click the program's icon:** the question says there are no icons, so there is nothing to double-click.
- **Restart the computer:** restarting does not open a program, and missing icons do not mean anything is broken.
- **Right-click the desktop:** that menu is for arranging the desktop itself, not for launching installed programs.
- **Open the Recycle Bin:** it holds deleted files; it is not a program launcher, and its icon may be hidden too.

## Why does the Start menu still work when the desktop is empty?

Because desktop icons are only shortcuts, and the programs they point to are still installed. Microsoft's policy documentation for the setting Hide and disable all items on the desktop says it removes icons, shortcuts and default items, and notes that removing them does not stop the user from starting the programs another way.

{{figure:diagram}}

The Start menu reads from the list of installed programs, not from the desktop. Microsoft's Start menu documentation describes these parts:

| Start menu area | Windows 11 | Windows 10 |
|---|---|---|
| Pinned apps | Pinned section with links to apps and folders | Start layout of tiles linking to apps, folders, websites or files |
| Full app list | All section with every installed app, in category, grid or list view | All apps, an alphabetical list with Most used and Recently added sections |
| Suggestions | Recommended section with frequently used apps, documents and websites | Not a separate area |
| Account and power | Links to sign out, lock, switch user, shut down, restart and sleep | Same |

Once you find a program in Start, you can pin it so it stays in the Pinned section. Microsoft's documentation notes that you can pin, unpin and rearrange apps in Start, and change more Start options under Settings > Personalization > Start.

Microsoft's design guide adds why many programs never have a desktop icon: app makers are told to offer a desktop shortcut only if people are likely to use the program often, and to leave that setup option unselected by default.

## What other ways can you open a program in Windows?

Search, the Run box, pinned taskbar buttons and File Explorer all work without desktop icons. Each has a keyboard shortcut, which helps when the mouse is not handy or the screen is crowded. These come from Microsoft's official list of Windows keyboard shortcuts.

| Shortcut | What Microsoft says it does | How it helps you open a program |
|---|---|---|
| Windows logo key | Open or close the Start menu | Pick the app from Pinned or All |
| Windows logo key + S | Open search | Type the app's name and press Enter |
| Windows logo key + R | Open the Run dialog box | Type a program name such as notepad |
| Windows logo key + E | Open File Explorer | Browse to the program's folder |
| Windows logo key + number (1-9) | Open the app pinned to the taskbar in that position | One keystroke for pinned apps |
| Windows logo key + D | Display and hide the desktop | Check whether icons are there but covered |
| Ctrl + Shift + Esc | Open Task Manager | See which programs are already running |

From Command Prompt you can also type **start** followed by a program name. Microsoft's documentation explains that the start command looks for the executable file and launches it regardless of the current working directory. It also opens files through their file association: type the name of a document and it opens in its associated app, and a web address opens in your default browser.

## Why would a desktop have no icons at all?

Usually because nobody put any there, and sometimes because an administrator removed them on purpose. On work and school computers, the Hide and disable all items on the desktop policy can be set for a user or for the whole device, and Microsoft documents it for Windows 10 and Windows 11.

The same policy page suggests pairing it with a setting that removes the Desktop shortcut from the Places Bar in Open and Save dialogs, to discourage people from saving data to the desktop.

Organizations can also restrict the Start menu itself. Microsoft notes that kiosks, for example, can be set up so Start allows only one app or a small set of apps. If Start shows only a few programs on a managed computer, that is likely a setting, and your IT help desk is the right contact.

On your own computer, an empty desktop is normal on a fresh install. To learn what the desktop is and what belongs on it, see [what the computer term desktop refers to](/study-guides/computer-technology/desktop-is-a-computer-term-that-refers-to). Once your program is open, you may want [the command that saves a copy of a file under a different name](/study-guides/computer-technology/what-program-command-saves-a-copy-of-a-file-under-a-different-name). More answers are in the [computer technology study guides](/study-guides/computer-technology).

## Sources

- [Microsoft Learn, Configure the Windows Start menu with policy settings](https://learn.microsoft.com/en-us/windows/configuration/start/), Start structure for Windows 10 and Windows 11
- [Microsoft Learn, ADMX_Desktop Policy CSP: NoDesktop](https://learn.microsoft.com/en-us/windows/client-management/mdm/policy-csp-admx-desktop) (Hide and disable all items on the desktop)
- [Microsoft Support, Keyboard shortcuts in Windows](https://support.microsoft.com/en-us/windows/keyboard-shortcuts-in-windows-dcc61a57-8ff0-cffe-9796-cb9706c75eec)
- [Microsoft Learn, The Windows 7 Desktop (Windows desktop design guidelines)](https://learn.microsoft.com/en-us/windows/win32/uxguide/winenv-desktop)
- [Microsoft Learn, start command reference](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/start)

Last checked: December 15, 2026.
