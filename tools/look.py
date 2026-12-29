"""The look in one short list (v272, golden rules 28 to 32).
Snaps every space, corner, border colour and quiet background in the <style> blocks to the list below. Running it twice changes nothing.
  python3 tools/look.py [file]      writes the file        DRY=1  only counts
Words never change size here (golden rule 29). What it leaves alone: arches and painted shapes, map and scene drawings, colours that are data."""
import re, sys, os, colorsys, collections
SPACE = [(2, 's0', 2), (4, 's1', 4), (9, 's2', 8), (14, 's3', 12), (19, 's4', 16), (28, 's5', 24)]      # up to, name, px
TALL = [(2, 's0', 2), (6, 's1', 4), (10, 's2', 8), (14, 's3', 12), (20, 's4', 16), (28, 's5', 24)]       # above and below: saves height, so the grow pass can make the words larger
BOTH = [(2, 's0', 2), (5, 's1', 4), (10, 's2', 8), (14, 's3', 12), (19, 's4', 16), (28, 's5', 24)]       # a gap runs both ways
ROUND = [(5, 'r1', 4), (9, 'r2', 8), (16, 'r3', 12)]
LINE = dict(l0='#3f2e22', l1='#5c4730', l2='#80633e', l3='#c9a24a', l4='#e6c98a', l5='#b5483a', l6='#6fae55', l7='#d08a3c', l8='#6f93b0')
BACK = dict(b0='#150d09', b1='#261910', b2='#33231a', b3='#48331f')
CARD = 'linear-gradient(180deg,#2b1c14,#21150f)'
ROOT = ':root{' + ''.join(f'--{n}:{p}px;' for _, n, p in SPACE) + ''.join(f'--{n}:{p}px;' for _, n, p in ROUND) + ''.join(f'--{k}:{v};' for k, v in LINE.items()) + ''.join(f'--{k}:{v};' for k, v in BACK.items()) + f'--card:{CARD}' + '}'
MARK = '/* v272: the look in one list */'
# gold stays gold here: chosen, hovered, the button that acts
MAIN = re.compile(r':hover|:focus|:active|checked|aria-(selected|pressed|current)|\.(on|sel|cur|act|active|me|now|gold|gold\d+|gd|gd\d+|g|buy|fav|best|pick|picked|hl\d+|open|run|ask|won|main|go|yes|top|top1|don|boss|luis|pt104|mine|us|own|ours|lit|nx|star|won|crest47|tl)\b|#path59|#tabs|#crest')
# painted shows, cards and medals keep their own frames (v112, v181, v182, v245 to v260)
SHOW = re.compile(r'[a-z](112|113b|181|182|245|246|250|251|254|255|256|257|258|259|260|304|305|306|307|308|309|310|311|312|313)\b|p-reward')
# medals, ranks and the best branches: the colour is the medal
METAL = re.compile(r'md212|mc212|be239|\.bd83\.r|\.so110\{?$|\.bt114\.g114\{?$')
# a border colour set by a second class on the same thing is a state (waiting, vacant, the second rank): it keeps its meaning
STATE = re.compile(r'\.[\w-]+\.[\w-]+(:[\w-]+(\([^)]*\))?)?$')
PLAIN = re.compile(r'\.btn\.ghost|\.sfb29\.|^\s*(#modal )?\.pop\.(pf|pr|es|o51)|\.view\.page|\.(tp|ckb|vb|chr)46')
SKIP = re.compile(r'^(from|to|[\d.]+%)')
NAMES = {'white': '#ffffff', 'black': '#000000'}
stat = collections.Counter()

def split(s, sep):
    out, d, q, cur = [], 0, '', ''
    for c in s:
        if q:
            q = '' if c == q else q
        elif c in '"\'':
            q = c
        elif c == '(':
            d += 1
        elif c == ')':
            d -= 1
        elif c == sep and not d:
            out.append(cur); cur = ''; continue
        cur += c
    out.append(cur); return out

def px(tok, table):
    m = re.fullmatch(r'(-?)(\d*\.?\d+)px', tok)
    if not m: return tok
    v = float(m[2])
    if v == 0: return '0'
    for top, n, p in table:
        if v <= top:
            return f'calc(-1*var(--{n}))' if m[1] else f'var(--{n})'
    return tok

def rgba(c):
    c = NAMES.get(c, c)
    m = re.fullmatch(r'#([0-9a-fA-F]{3,8})', c)
    if m:
        h = m[1]
        if len(h) in (3, 4): h = ''.join(x * 2 for x in h)
        if len(h) not in (6, 8): return None
        return tuple(int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)) + ((int(h[6:8], 16) / 255) if len(h) == 8 else 1,)
    m = re.fullmatch(r'rgba?\(\s*([\d.]+)[, ]+([\d.]+)[, ]+([\d.]+)(?:[,/ ]+([\d.]+))?\s*\)', c)
    return (float(m[1]) / 255, float(m[2]) / 255, float(m[3]) / 255, float(m[4]) if m[4] else 1) if m else None

def line(c, main):
    x = rgba(c)
    if not x or x[3] == 0: return c
    r, g, b, a = x; h, l, s = colorsys.rgb_to_hls(r, g, b); h *= 360
    if a < .3 or l < .16 and s < .75: return 'var(--l0)'
    if s < .12: return 'var(--l1)' if l < .4 or a < .6 else 'var(--l2)'
    if h >= 345 or h < 17: return 'var(--l1)' if l < .27 else 'var(--l5)'
    if 72 <= h < 170: return 'var(--l1)' if l < .2 else 'var(--l6)'
    if 170 <= h < 345: return 'var(--l1)' if l < .2 else 'var(--l8)' if h < 262 else c
    if h < 34 and s > .62 and l > .42: return 'var(--l7)'
    if l < .3 or a < .5: return 'var(--l1)'
    if l < .43: return 'var(--l2)'
    if main: return 'var(--l7)' if h < 37 and s > .4 else 'var(--l4)' if l > .66 else 'var(--l3)'
    return 'var(--l2)'

COL = re.compile(r'#[0-9a-fA-F]{3,8}\b|rgba?\([^()]*\)')
def quiet(cols):
    L = []
    for c in cols:
        x = rgba(c)
        if not x or x[3] < .95: return None
        h, l, s = colorsys.rgb_to_hls(*x[:3]); h *= 360
        if l > .235 or l > .03 and (s > .47 and l > .09 or not (h < 46 or h > 350)): return None
        L.append(l)
    return sum(L) / len(L)

def back(v, main, prop):
    t = v.strip()
    if t.startswith('linear-gradient(') and t.endswith(')') and len(split(t, ',')) == 1:
        inner = t[16:-1]
        if 'var(' in inner or 'transparent' in inner: return v
        cols = COL.findall(inner)
    elif COL.fullmatch(t):
        cols = [t]; x = rgba(t)
        if x and x[:3] == (0, 0, 0) and .1 <= x[3] <= .34: return '#0004'
        if x and x[:3] == (1, 1, 1) and x[3] <= .08: return '#ffffff0a'
    else: return v
    l = quiet(cols) if cols else None
    if l is None: return v
    if main: return 'var(--b3)' if l > .1 else v
    if l <= .072: return 'var(--b0)'
    if l <= .135: return 'var(--b1)' if prop == 'background-color' else 'var(--card)'
    return 'var(--b2)'

def decl(d, sel):
    m = re.match(r'(\s*)([a-zA-Z-]+)(\s*:\s*)(.*)$', d, re.S)
    if not m: return d
    sp, p, co, v = m.groups(); imp = ''
    k = re.search(r'\s*!important\s*$', v)
    if k: imp = '!important'; v = v[:k.start()]
    o = v; main = bool(MAIN.search(sel))
    if re.fullmatch(r'padding(-\w+)?|margin(-\w+)?|(row-|column-)?gap|grid-gap', p):
        T = v.split()
        if '(' not in v:
            if 'gap' in p: tab = [TALL if p == 'row-gap' else SPACE if p == 'column-gap' else BOTH, SPACE]
            elif re.search(r'-(top|bottom)$', p): tab = [TALL]
            elif re.search(r'-(left|right)$', p): tab = [SPACE]
            else: tab = [TALL, SPACE, TALL, SPACE] if len(T) > 1 else [BOTH]
            v = ' '.join(px(t, tab[i % len(tab)]) for i, t in enumerate(T))
    elif re.fullmatch(r'border(-\w+)*-radius', p):
        if '%' not in v and '/' not in v and '(' not in v and all(float(x) <= 16 for x in re.findall(r'([\d.]+)px', v)): v = ' '.join(px(t, ROUND) for t in v.split())
    elif SHOW.search(sel) or METAL.search(sel) and p.startswith('border'): pass
    elif re.fullmatch(r'border(-(top|right|bottom|left|color))*(-color)?', p):
        if p.endswith('color') and any(STATE.search(x.strip()) and not PLAIN.search(x) for x in split(sel, ',')): main = True
        v = COL.sub(lambda m: line(m[0], main), v).replace('var(--dim)', 'var(--l2)').replace('var(--line)', 'var(--l1)')
    elif p in ('background', 'background-color'):
        v = back(v, main, p)
    if v != o: stat[p.split('-')[0] + ('-radius' if 'radius' in p else '')] += 1
    return sp + p + co + v + imp if v != o else d

def css(s):
    def rule(m):
        sel, body = m[1], m[2]
        if SKIP.match(sel.strip()) or sel.strip() in (':root', '@font-face') or MARK in sel: return m[0]
        return sel + '{' + ';'.join(decl(d, sel) for d in split(body, ';')) + '}'
    return re.sub(r'([^{}]+)\{([^{}]*)\}', rule, s)

def main():
    f = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(__file__), '..', 'GOLDEN_GLOBE.html')
    g = open(f, encoding='utf-8').read(); n = len(g)
    g = re.sub(r'(<style[^>]*>)(.*?)(</style>)', lambda m: m[1] + css(m[2]) + m[3], g, flags=re.S)
    if MARK not in g: g = g.replace('<style>\n', '<style>\n' + MARK + '\n' + ROOT + '\n', 1)
    print(dict(stat), n, '→', len(g))
    if not os.environ.get('DRY'): open(f, 'w', encoding='utf-8').write(g)
if __name__ == '__main__': main()
