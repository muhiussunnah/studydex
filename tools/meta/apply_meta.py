"""Write metaTitle / metaDescription from tools/meta/output-*.json into guide frontmatter.

Run: python -I tools/meta/apply_meta.py  (from the repo root)
Only touches the two meta lines; `updated` stays as is (meta is not a content change).
"""
import glob
import json
import re

ROOT = "src/content/study-guides/"
done = skipped = 0
for out in sorted(glob.glob("tools/meta/output-*.json")):
    data = json.load(open(out, encoding="utf-8"))
    for ref, meta in data.items():
        path = ROOT + ref + ".md"
        text = open(path, encoding="utf-8").read()
        m = re.match(r"^---\n(.*?)\n---\n", text, re.S)
        if not m:
            print("no frontmatter", ref)
            skipped += 1
            continue
        fm = m.group(1)
        fm = re.sub(r"^metaTitle:.*\n?", "", fm, flags=re.M)
        fm = re.sub(r"^metaDescription:.*\n?", "", fm, flags=re.M)
        lines = (
            f"metaTitle: {json.dumps(meta['metaTitle'].strip(), ensure_ascii=False)}\n"
            f"metaDescription: {json.dumps(meta['metaDescription'].strip(), ensure_ascii=False)}"
        )
        # place after publishAt (or updated) so the frontmatter stays readable
        anchor = re.search(r"^(publishAt|updated):.*$", fm, re.M)
        if anchor:
            fm = fm[: anchor.end()] + "\n" + lines + fm[anchor.end():]
        else:
            fm = fm + "\n" + lines
        open(path, "w", encoding="utf-8", newline="\n").write("---\n" + fm.rstrip("\n") + "\n---\n" + text[m.end():])
        done += 1
print("updated", done, "skipped", skipped)
