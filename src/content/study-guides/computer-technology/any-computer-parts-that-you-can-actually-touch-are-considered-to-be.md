---
title: "Any Computer Parts That You Can Actually Touch Are Considered to Be What?"
slug: "any-computer-parts-that-you-can-actually-touch-are-considered-to-be"
subject: "computer-technology"
volume: 5600
answer: "Hardware. Any computer part you can physically touch, such as the keyboard, monitor, mouse, motherboard, processor (CPU), memory (RAM) or a storage drive, is hardware. NIST defines hardware as the material physical components of a system. Software is the programs and data that run on that hardware, and firmware is software stored on a hardware chip."
updated: "2026-12-15"
metaTitle: "Computer Parts You Can Actually Touch Are Called Hardware"
metaDescription: "Computer parts you can actually touch, like the monitor, keyboard, CPU and RAM, are hardware. How it differs from software and firmware, with a table."
publishAt: "2026-07-20T14:51:03.826Z"
products: ["raspberry-pi", "comptia-a-plus"]
figures:
  diagram: {alt: "Diagram comparing hardware and software: hardware is physical and you can touch it, such as the keyboard, mouse, monitor, printer, CPU, RAM, hard drive, SSD, flash drive and motherboard; software is programs and data with no physical form, such as the operating system, apps and saved files; firmware is programs and data stored in a hardware chip such as ROM or flash", caption: "If you can touch it, it is hardware. Firmware sits in between: code stored on a hardware chip. Sources: NIST CSRC Glossary (CNSSI 4009-2022) and OpenStax Introduction to Computer Science, 5.1.", width: 1600, height: 900}
widget:
  type: "comparison-table"
  props: {"columns": ["Item", "Hardware or software?", "Why"], "rows": [["Keyboard", "Hardware", "A physical input device you can touch and unplug"], ["Monitor", "Hardware", "A physical output device"], ["Motherboard", "Hardware", "The physical board that connects the computer's parts"], ["RAM stick", "Hardware", "Physical main memory; the data held in it is not"], ["Web browser", "Software", "A program with no physical form"], ["A saved photo file", "Software (data)", "Information stored on a drive, not an object"], ["SSD or flash drive", "Hardware", "A physical storage device; the files on it are data"], ["Code in a ROM or flash chip", "Firmware", "Software stored in hardware; the chip itself is hardware"]], "highlightRow": 0}
faq:
  - q: "What are examples of computer hardware?"
    a: "Outside the case, hardware includes the keyboard, mouse, monitor and printer. Inside, it includes the motherboard, the processor (CPU), main memory (RAM) and storage such as a hard drive or SSD. A flash drive you plug in is hardware too. The test is simple: if it is a physical object, it is hardware."
  - q: "What is the difference between hardware and software?"
    a: "Hardware is the material, physical part of a computer system. Software is the programs, and the data they use, that run on that hardware. NIST describes software as computer programs and associated data that may be written or changed while they run. A computer needs both: hardware does the work and software tells it what to do."
  - q: "Is firmware hardware or software?"
    a: "Firmware is software. NIST defines it as computer programs and data stored in hardware, typically in read-only memory (ROM) or programmable ROM. The chip that holds firmware is hardware you could touch, but the code written into it is software. On an exam that asks what you can physically touch, the answer is still hardware."
  - q: "Is a keyboard hardware or software?"
    a: "A keyboard is hardware. It is a physical input device you can touch, plug in and unplug. The driver that lets the operating system understand your key presses is software, but the keyboard itself is a tangible part of the computer system, so it belongs on the hardware side of any sorting question."
  - q: "Is the operating system hardware or software?"
    a: "The operating system is software. OpenStax describes it as the core piece of software that manages how hardware and software connect on a computer. Windows, macOS and Linux are examples. You cannot touch an operating system; you can only touch the drive or memory chip it is stored on, and those are hardware."
---
## What are computer parts you can touch called?

Any computer part you can actually touch is **hardware**. The NIST glossary, using the CNSSI 4009-2022 definition, calls hardware the material physical components of a system. That covers the keyboard, mouse and monitor on your desk and the motherboard, processor, memory and storage drive inside the case.

Exam versions of this question usually offer software, programs, applications, data or firmware as the other choices. Each of those is wrong for the same reason: none of them has a physical form.

- **Software, programs and applications** are instructions. OpenStax describes software as the programs you run, such as a media player or web browser, plus the data they need.
- **Data and files** are information stored on a drive. The drive is hardware; the photo on it is not.
- **Firmware** is code stored in a hardware chip. You can touch the chip, but the firmware itself is software.

If you see the word "tangible" or "physical" in the question, the answer is hardware.

## What is the difference between hardware, software and firmware?

Hardware is the physical machine, software is the programs and data that run on it, and firmware is software that lives inside a hardware chip. NIST draws the line in its glossary, and OpenStax uses the same split: a computer system consists of two major parts, hardware and software, and the hardware runs programs that work on data.

{{figure:diagram}}

| Term | NIST glossary meaning (CNSSI 4009-2022) | Can you touch it? | Examples |
|---|---|---|---|
| Hardware | The material physical components of a system | Yes | Monitor, keyboard, CPU, RAM, SSD, motherboard |
| Software | Computer programs and associated data that may be written or modified while they run | No | Windows, a web browser, a saved document |
| Firmware | Computer programs and data stored in hardware, typically in ROM or PROM | The chip, yes; the code, no | Code on a ROM or flash chip |

Software reaches the hardware through the operating system. OpenStax calls the operating system the core piece of software that manages and controls how hardware and software connect, and names Windows, macOS and Linux as the typical operating systems for computers. When you open an app, the processor copies the program and its data from the slower storage drive into RAM so it can work on them quickly.

The difference matters when something breaks. A cracked screen or a dead drive is a hardware fault you fix by replacing a part. A crashing app is a software fault you fix by updating, reinstalling or changing settings. Knowing which side a problem sits on tells you whether you need a screwdriver or a download.

## Which computer parts count as hardware?

Every physical component counts, and they are easiest to learn by job. OpenStax groups them into the processor, memory, storage and input/output devices, all tied together by the motherboard and connected by a bus, which OpenStax describes as a collection of wires that moves data between components.

| Hardware group | Examples | What it does |
|---|---|---|
| Input devices | Keyboard, mouse | Send information into the computer |
| Output devices | Monitor, printer | Show or print results |
| Processor | CPU (microprocessor) | Fetches, decodes and executes instructions |
| Main memory | RAM | Holds active work; cleared when the computer shuts off |
| Storage | Hard disk, SSD, flash drive | Keeps data permanently |
| Motherboard and bus | Main circuit board and its wiring | Connect the parts so data can move between them |

OpenStax Workplace Software and Skills calls RAM primary or short-term storage and treats hard disks and flash drives as secondary, permanent storage. It names the keyboard, mouse, printer and monitor as hardware and explains that input and output devices let you communicate with the computer.

The easiest way to make this split concrete is to handle the parts yourself. A small single-board computer kit puts the board, case and storage in your hands, and the operating system you install on it is the software.

{{product:raspberry-pi}}

## Is a file, a disc or a USB drive hardware or software?

The object is hardware and whatever is stored on it is software or data. That rule settles almost every tricky case on a quiz. A USB flash drive is hardware; the documents saved on it are data. A storage drive is hardware; the operating system installed on it is software.

A few cases worth practicing:

- **A keyboard or mouse:** hardware, because you can touch it.
- **The driver for a printer:** software, even though it controls hardware.
- **A desktop computer:** hardware. The word "desktop" also names the main screen you see after you sign in, which is part of the software. See [what the computer term desktop refers to](/study-guides/computer-technology/desktop-is-a-computer-term-that-refers-to) for both meanings.
- **A song or photo:** data. OpenStax explains that a digitized song is stored as numbers the computer turns into sound. The numbers are data; the speaker that plays them is hardware.
- **A phone or smartwatch:** hardware. OpenStax notes that computers range from smartwatches to supercomputers, and all of them are built from physical parts.
- **A personally owned headset or webcam:** hardware, often called a peripheral. Workplaces set rules for these, as covered in [which personally owned peripherals you can use with government equipment](/study-guides/it-cybersecurity/which-personally-owned-peripherals-can-you-use-with-government).

If you are studying hardware for IT certification prep rather than a single class quiz, an all-in-one exam guide keeps the component names and their jobs in one place.

{{product:comptia-a-plus}}

For more answers on computer basics, browse the [computer technology study guides](/study-guides/computer-technology).

## Sources

- [NIST CSRC Glossary: hardware](https://csrc.nist.gov/glossary/term/hardware) (CNSSI 4009-2022; NIST SP 800-37 Rev. 2; SP 800-53 Rev. 5)
- [NIST CSRC Glossary: software](https://csrc.nist.gov/glossary/term/software)
- [NIST CSRC Glossary: firmware](https://csrc.nist.gov/glossary/term/firmware)
- [OpenStax, Introduction to Computer Science (2024), 5.1 Computer Systems Organization](https://openstax.org/books/introduction-computer-science/pages/5-1-computer-systems-organization)
- [OpenStax, Introduction to Computer Science (2024), 6.1 What Is an Operating System?](https://openstax.org/books/introduction-computer-science/pages/6-1-what-is-an-operating-system)
- [OpenStax, Workplace Software and Skills (2023), 1.2 Computer Hardware and Networks](https://openstax.org/books/workplace-software-skills/pages/1-2-computer-hardware-and-networks)

Last checked: December 15, 2026.
