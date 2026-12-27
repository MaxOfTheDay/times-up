"""
Maakt de ingebakken kaarttekens voor "Tijd is Om" (Noto Color Emoji als
vectoren, alleen de emoji uit DECKS) en schrijft ze als base64 terug in de
@font-face "Kaartbeeld" van index.html. Draai dit na elke emoji die erbij
komt in DECKS; test/deck.test.js valt om als je het vergeet.

    npm pack @fontsource/noto-color-emoji@5.3.4
    tar xzf fontsource-noto-color-emoji-5.3.4.tgz
    pip install fonttools brotli
    python3 tools/emoji.py package/files/noto-color-emoji-emoji-400-normal.woff2

Waarom: docs/ontwerp.md, "Eén pen voor tekening en mascotte".
Deterministisch: dezelfde invoer geeft dezelfde base64.
"""
import base64, io, re, sys
from fontTools.ttLib import TTFont
from fontTools import subset

BRON = sys.argv[1]
HTML = 'index.html'

html = open(HTML, encoding='utf-8').read()
start = html.index('const DECKS = {')
blok = html[start:html.index('\n};', start)]
emoji = re.findall(r'\["([^"]+)","[^"]+"\]', blok)
punten = {ord(c) for e in emoji for c in e} - {0xFE0F}   # de keuze voor kleur is geen teken

f = TTFont(BRON, recalcTimestamp=False)
mist = [hex(p) for p in punten if p not in f.getBestCmap()]
assert not mist, f'niet in deze Noto: {mist}'
# De SVG-tabel is dezelfde tekening nog een keer, voor Safari en oude Firefox.
if 'SVG ' in f:
    del f['SVG ']
opt = subset.Options()
opt.layout_features = []
opt.hinting = False
s = subset.Subsetter(opt)
s.populate(unicodes=punten)
s.subset(f)
uit = io.BytesIO(); f.flavor = 'woff2'; f.save(uit)
b64 = base64.b64encode(uit.getvalue()).decode()

html, n = re.subn(r'(font-family: "Kaartbeeld";\n  src: url\(data:font/woff2;base64,)[A-Za-z0-9+/=]*',
                  lambda m: m.group(1) + b64, html)
assert n == 1, 'de @font-face van Kaartbeeld niet gevonden'
open(HTML, 'w', encoding='utf-8').write(html)
print(f'Kaartbeeld: {len(emoji)} emoji, {len(uit.getvalue())} bytes')
