---
title: "Short Segments of Newly Synthesized DNA Are Joined Into a Continuous Strand by What?"
slug: "short-segments-of-newly-synthesized-dna-are-joined-into-a-continuous"
subject: "biology"
volume: 600
answer: "DNA ligase. On the lagging strand, DNA is made in short pieces called Okazaki fragments, each started by its own RNA primer. Once the primers are replaced with DNA, DNA ligase seals every remaining nick by forming a phosphodiester bond between the 3'-OH end of one fragment and the 5' phosphate of the next, giving one continuous strand."
updated: "2026-12-15"
metaTitle: "Short DNA Segments Are Joined Into a Strand by DNA Ligase"
metaDescription: "Short segments of new DNA are joined into a continuous strand by DNA ligase, which seals Okazaki fragments. Enzyme table, primer steps and a practice quiz."
publishAt: "2026-07-31T15:35:31.609Z"
products: ["molecular-model"]
figures:
  diagram: {alt: "Diagram of lagging-strand DNA replication in five steps: helicase unwinds the helix, primase lays down an RNA primer of 5 to 10 nucleotides, DNA polymerase extends away from the fork, the RNA primer is replaced with DNA, and DNA ligase seals the nick to make one continuous strand, above a table showing that only DNA ligase joins the fragments while DNA polymerase, helicase and primase do not", caption: "DNA ligase is the enzyme that turns Okazaki fragments into one continuous strand. Source: OpenStax Biology 2e, sections 14.4 and 14.5.", width: 1600, height: 900}
widget:
  type: "practice-quiz"
  props: {"options":["DNA polymerase","DNA ligase","Helicase","Primase"],"correct":[1],"explanation":"DNA ligase seals the nicks between Okazaki fragments on the lagging strand by forming a phosphodiester bond between the 3'-OH of one fragment and the 5' phosphate of the next. DNA polymerase builds each fragment but leaves a nick, helicase unwinds the helix, and primase makes the RNA primers."}
faq:
  - q: "What are Okazaki fragments?"
    a: "Okazaki fragments are the short stretches of DNA made on the lagging strand during replication. DNA polymerase only adds nucleotides in the 5' to 3' direction, so on the strand that runs the other way it works away from the fork in short pieces, each with its own RNA primer. OpenStax notes they are named after their discoverer."
  - q: "What is the difference between the leading and lagging strand?"
    a: "The leading strand is made continuously toward the replication fork, starting from a single primer. The lagging strand is made away from the fork in short Okazaki fragments, and each fragment needs a new primer. Both end up as one continuous strand, but only the lagging strand needs DNA ligase to join many separate pieces."
  - q: "Which enzyme removes RNA primers before ligation?"
    a: "In bacteria, DNA polymerase I removes the RNA primers with its exonuclease activity and fills the gaps with DNA. In eukaryotes, polymerase delta pushes the primer aside, RNase H removes it, and the gap is filled with DNA. In both cases DNA ligase then seals the single nick that remains in the backbone."
  - q: "Does DNA ligase need energy to join DNA?"
    a: "Yes. Ligase first takes an AMP group from a cofactor, passes it to the 5' phosphate at the nick, then forms the phosphodiester bond and releases the AMP. A 2020 Nucleic Acids Research review reports that eukaryotes use ATP-dependent ligases, while bacteria use NAD+-dependent ligases to join Okazaki fragments."
  - q: "Why can't DNA polymerase join the fragments itself?"
    a: "DNA polymerase extends a strand one nucleotide at a time from a free 3'-OH end. When it reaches the start of the next fragment, every base is in place but the backbone still has a break, called a nick. Closing that break with a phosphodiester bond is the job OpenStax assigns to DNA ligase, not polymerase."
---
## Short segments of newly synthesized DNA are joined into a continuous strand by what?

**DNA ligase joins the short segments, called Okazaki fragments, into one continuous strand.** OpenStax Biology 2e describes ligase as the enzyme that seals the gaps in the lagging strand by forming a phosphodiester bond between the 3'-OH end of one fragment and the 5' phosphate of the next. That is the same kind of link that holds the rest of the DNA backbone together, so the finished strand has no seams.

The question shows up in a few forms. Match the wording to the answer:

| If the question asks | Answer | Why |
|---|---|---|
| What joins the short segments into a continuous strand? | **DNA ligase** | It seals the nick between neighboring fragments |
| What are the short segments called? | **Okazaki fragments** | Named after their discoverer (OpenStax 14.4) |
| Which strand is made in short segments? | **The lagging strand** | It is built away from the replication fork |
| What removes the RNA primers first? | DNA pol I (bacteria) or RNase H (eukaryotes) | Primers must be replaced with DNA before ligation |

Why the other usual options are wrong:

- **DNA polymerase** builds each fragment, adding nucleotides in the 5' to 3' direction, but it leaves a nick where one fragment meets the next.
- **Helicase** opens the helix by breaking the hydrogen bonds between base pairs. It separates strands; it never joins fragments.
- **Primase** makes the short RNA primers each fragment starts from.
- **Topoisomerase** makes temporary cuts ahead of the fork to relieve twisting strain, then reseals them. It does not connect Okazaki fragments.

## Why is the lagging strand made in short segments?

DNA polymerase can only add nucleotides to a free 3' end, so new DNA always grows in the 5' to 3' direction. The two template strands run in opposite directions. On one template the new strand can grow continuously toward the replication fork. On the other, polymerase has to work away from the fork and start again each time more template is exposed, and every restart makes a new short fragment.

{{figure:diagram}}

Each fragment needs its own RNA primer, about five to 10 nucleotides long, because polymerase cannot start a strand from nothing. The leading strand needs only one primer. That is why the lagging strand ends up as a row of primer-plus-DNA pieces that must be cleaned up and joined before it is one molecule.

Replication is fast. OpenStax gives about 1,000 nucleotides per second in bacteria, where the 4.6 million base pair *E. coli* chromosome is copied in about 42 minutes. Eukaryotes add only 50 to 100 nucleotides per second, but they start at many origins at once; the human genome can have up to 100,000 of them.

## What happens to the RNA primers before ligase seals the strand?

The primers are removed and replaced with DNA, and only then can ligase seal the strand. In bacteria, DNA polymerase I does both jobs. In eukaryotes, polymerase delta pushes the primer aside when it reaches it, RNase H removes the RNA, and the gap is filled with DNA. Either way, one nick in the backbone is left for ligase to close.

The steps are the same in principle in every cell, but the enzymes differ. This table follows the comparison in OpenStax Biology 2e, section 14.5, with the ligase cofactor added from a 2020 review in Nucleic Acids Research:

| Feature | Bacteria (prokaryotes) | Eukaryotes |
|---|---|---|
| Origins of replication | One | Many (up to 100,000 in humans) |
| Speed | About 1,000 nucleotides per second | 50 to 100 nucleotides per second |
| Main elongating polymerase | DNA pol III | Pol α starts each strand; pol ε (leading) and pol δ (lagging) extend |
| Clamp that holds polymerase on | Sliding clamp | PCNA |
| RNA primer removal | DNA pol I | RNase H |
| Nick sealing | DNA ligase (NAD+-dependent) | DNA ligase (ATP-dependent; ligase I in mammals) |

## How does DNA ligase form the phosphodiester bond?

DNA ligase joins two DNA ends in three steps, as set out in a 2020 Nucleic Acids Research review. First the enzyme picks up an AMP group from its cofactor and holds it on a lysine. Next it transfers that AMP to the 5' phosphate at the nick. Finally, the 3'-OH end on the other side of the nick bonds to that activated phosphate, which makes the phosphodiester bond and releases the AMP.

The cofactor depends on the organism. The same review reports that eukaryotes and almost all archaea use ATP-dependent ligases for replication and repair, while all bacteria studied so far use NAD+-dependent ligases for replication. In mammals, DNA ligase I is the enzyme that seals Okazaki fragments.

The 3' and 5' labels come from the numbered carbons of the deoxyribose sugar in each nucleotide, the smallest unit on the ladder in our guide to [ordering genetic terms from smallest to largest](/study-guides/biology/which-of-the-following-correctly-organizes-these-genetic-terms). Building one deoxyribose ring with a molecular model kit makes it easy to see which carbon carries the 3'-OH and which carries the 5' phosphate group.

{{product:molecular-model}}

## Where does DNA replication fit in the life of a cell?

Replication copies the whole genome before a cell divides. OpenStax Biology 2e places it in the S phase of interphase, which produces identical pairs of DNA molecules, the sister chromatids, joined at the centromere. A lagging strand left as a string of unjoined fragments would be a broken DNA molecule, so ligase is part of what makes each copy complete.

Mitosis then sends one copy of every chromosome to each new cell, which is why [the end result of mitosis](/study-guides/biology/what-is-the-end-result-of-mitosis) is two genetically identical cells.

Two terms are easy to mix up on exams. **DNA ligase** joins fragments of one strand, end to end, along the backbone. **Hydrogen bonds** between base pairs hold the two strands of the helix together, and those are what helicase breaks. Ligase never forms hydrogen bonds between strands. For more cell and genetics questions, browse the [biology study guides](/study-guides/biology).

## Sources

- [OpenStax Biology 2e, 14.4 DNA Replication in Prokaryotes](https://openstax.org/books/biology-2e/pages/14-4-dna-replication-in-prokaryotes)
- [OpenStax Biology 2e, 14.5 DNA Replication in Eukaryotes](https://openstax.org/books/biology-2e/pages/14-5-dna-replication-in-eukaryotes)
- [OpenStax Biology 2e, 10.2 The Cell Cycle](https://openstax.org/books/biology-2e/pages/10-2-the-cell-cycle)
- [OpenStax Microbiology, 11.2 DNA Replication](https://openstax.org/books/microbiology/pages/11-2-dna-replication)
- [Structural insight into DNA joining: from conserved mechanisms to diverse scaffolds, Nucleic Acids Research (2020), PMC7470946](https://pmc.ncbi.nlm.nih.gov/articles/PMC7470946/)
- [NHGRI Talking Glossary: DNA Replication](https://www.genome.gov/genetics-glossary/DNA-Replication)

Last checked: December 15, 2026.
