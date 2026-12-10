#!/usr/bin/env python3
"""Look something up in docs/CODE_MAP.md without reading the file (it is 230 KB; its lines are very long).

  python3 tools/codemap.py v121             the whole entry of one version
  python3 tools/codemap.py seat98           every sentence that names seat98, with its version
  python3 tools/codemap.py "painted city"   any words (case does not matter)
  python3 tools/codemap.py --list           the versions, one line each
  python3 tools/codemap.py --recipes        every "A new X = ..." sentence, with its version

W=900 (environment) sets how many characters of a sentence are shown (default 700).
"""
import os, re, signal, sys

signal.signal(signal.SIGPIPE, signal.SIG_DFL)

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W = int(os.environ.get("W", "700"))


def entries():
    out = []
    for line in open(os.path.join(ROOT, "docs", "CODE_MAP.md"), encoding="utf-8"):
        line = line.rstrip("\n")
        if not line.startswith("- **"):
            continue
        m = re.match(r"- \*\*([^*]+?):?\*\*", line)
        out.append(((m.group(1) if m else line[4:40]).strip(), line))
    return out


def sentences(text):
    return re.split(r"(?<=[.;!?])\s+(?=\*\*|[A-Z`(])", text)


def clip(s, at):
    if len(s) <= W:
        return s
    a = max(0, at - W // 3)
    return ("… " if a else "") + s[a:a + W] + (" …" if a + W < len(s) else "")


def main():
    if len(sys.argv) < 2:
        print(__doc__)
        return 1
    q = " ".join(sys.argv[1:])
    E = entries()
    if q == "--list":
        for k, line in E:
            body = re.sub(r"^- \*\*[^*]+\*\*:?\s*", "", line)
            print(f"{k:12} {body[:110]}")
        return 0
    if q == "--recipes":
        rx = re.compile(r"\b[Aa] new [a-z ]{2,40}?(=|needs|goes|uses|joins|gets|is built|copies)")
        for k, line in E:
            for s in sentences(line):
                m = rx.search(s)
                if m:
                    print(f"[{k}] {clip(s.strip('* '), m.start())}\n")
        return 0
    if re.fullmatch(r"v\d+[a-z]?", q):
        hit = [line for k, line in E if re.match(re.escape(q) + r"(\b|$)", k)]
        if hit:
            print("\n\n".join(hit))
            return 0
    ql = q.lower()
    n = 0
    for k, line in E:
        if ql not in line.lower():
            continue
        for s in sentences(line):
            at = s.lower().find(ql)
            if at >= 0:
                n += 1
                print(f"[{k}] {clip(s, at)}\n")
    if not n:
        print("nothing in docs/CODE_MAP.md names", q, "- grep GOLDEN_GLOBE.html (use grep -o or cut: some lines are very long)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
