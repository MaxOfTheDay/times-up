# Tijd is Om -- ontwerpnotities

De volledige redenering achter de regels in `CLAUDE.md`: waarom iets zo is,
wat er geprobeerd is, en wat er gemeten werd. `CLAUDE.md` is de korte
versie die bij elke wijziging geldt; dit is waar je kijkt vóór je zo'n
regel verandert.

Wat hier staat beschrijft de app zoals ze is. Hoe ze zo geworden is staat in
git en in de pull requests; een "hier stond eerst ..." hoort daar, niet hier,
tenzij de oude toestand nodig is om de regel te begrijpen. Klopt iets niet
meer met de code, pas het dan hier aan in dezelfde pull request.

## Het speelbord

Na een reeks losse verbeteringen (de rastergrond, één grond, één pen, één
taal voor een druk) is de hele vormtaal in één keer naast elkaar gelegd:
elk scherm gerenderd op drie maten, en geteld wat er aan kleuren, curves,
lengtes en lettermaten in `index.html` staat. Het bleek al grotendeels één
taal; ze was alleen niet als één opgeschreven, maar als dertig losse regels
van het type "één X". Daarom staat er nu een thema boven: een gedrukt
bordspel waarop alleen Vos en Uil leven, in vier regels (materiaal,
stukken, krachten, stem; zie `CLAUDE.md`).

Wat er bij die audit niet bij het thema paste, en is aangepast:

- op de overdracht bewogen vier dingen uit zichzelf (zie "De grond beweegt
  alleen als iets hem indrukt");
- wijnrood las als een derde rood (zie "Stoppen heeft geen eigen kleur");
- de regel voor goud beschreef iets anders dan goud deed (zie "Goud is
  'dit, nu'");
- de beweging had naast de vier tokens vijf losse curves, vijf namen
  (`ease-out` en verwanten) en zo'n twintig lengtes (zie "Vier lengtes,
  vier curves");
- acht lettermaten op het grote scherm stonden buiten de trap.

Wat erbij paste en bleef: de sluier van 82% bij pauze (een gedrukt
raster in plaats daarvan was druk en trok het oog weg van het paneel; sinds
"Pauze draait de kaart om, zonder sluier" alleen nog op het losse paneel),
en de hitte van de klok als enige eigen kleurtrap.

### Vier lengtes, vier curves

Elke animatie pakt een lengte uit `--t-press` (60 ms, indrukken),
`--t-los` (160 ms, terugveren en kleine wissels), `--t-kom` (280 ms, iets
komt binnen) of `--t-groot` (450 ms, een groot moment), en een curve uit
`--e-uit` (indrukken, binnenkomen, tot rust komen), `--e-los` (veren),
`--e-weg` (vertrekken) of `--e-vloei` (heen en weer: vliegen, ademen).
`linear` blijft voor wat stroomt: de klokband, de stralen, de snippers.
Web Animations lezen geen `var()`, dus halen ze hun curve met `curve()` uit
`:root`.

Buiten de trap blijven, met reden: `--t-fly` (220 ms) en `PAS_MS`
(300 ms), gemeten voor een speellus waarin een snelle ploeg om de twee
tellen scoort; `drukKaart()` (220 ms, precies één druk plus terugveren); en
de lussen die leven of een gevoel dragen (ademen, juichen, de zandloper,
de stralen, de val snippers), die hun eigen, lange tijd hebben. De
`--e-pop` van vroeger is opgegaan in `--e-los`; het verschil was niet te
zien.

Op het grote scherm (700 bij 700 en meer) zijn de lettermaten naar de trap
geschoven: 18 en 19 px naar `--fs-4`, 24 naar `--fs-5`, 34 tot 46 naar
`--fs-6`. Het rondewoord op de overdracht wordt daarmee iets kleiner (46
naar 40 px) en blijft het grootste woord op het scherm; een eigen trede van
56 px was niet nodig.

## Zeven werkwoorden

De vier regels zeggen waar een beweging vandaan mag komen, niet wat ze
betekent. Bij een tweede, diepere review van de hele speelronde bleek dat
dezelfde beweging op twee plekken iets anders zei: de opdrachtkaart zakte
op het aftellen in de grond (vertrekken), terwijl elke andere kaart
omdraaide; de pauze legde een sluier van inkt over de ploegkleur (dat gaf
bruin en marine), terwijl stilstand elders "ingedrukt" was; de punten
verdwenen op nul door een gat in een schijf die verder nergens voorkwam.
Daarom staat er nu een lijst van zeven werkwoorden in `CLAUDE.md`, elk met
één betekenis: drukken, ingedrukt blijven, rimpelen, omdraaien, stromen,
vliegen en leven. Max keurde de lijst goed, samen met de vier wijzigingen
die eruit volgden (zie "Eén kaart, twee kanten", "Pauze draait de kaart
om, zonder sluier" en "Punten komen en gaan vanuit de kaart").

Hoe je hem gebruikt: zoek bij een nieuwe beweging eerst het werkwoord. Past
ze in geen van de zeven, dan zegt ze waarschijnlijk niets wat de tafel moet
weten, en dan is ze overbodig. Zegt ze wél iets nieuws, dan krijgt ze een
achtste regel in de tabel, met haar ene betekenis.

- **Drukken** is van de vinger en de klok. De klok drukt de kaart in bij
  elke tel van het aftellen, precies zoals een vinger een knop indrukt.
- **Ingedrukt blijven** is stilstand: goed en pas tijdens het aftellen
  (nog niet) en na het stempel (niet meer), de startknop die na de bel
  even ingedrukt aankomt (nog niet), en alles wat stilstaat in de
  pauze. Nooit vervagen; een tint op een stromende grond mengt kleuren
  buiten het palet.
- **Rimpelen** heeft de vorm van wat drukte: een cirkel vanaf de rand van
  een knop, een rechthoek vanaf de rand van de kaart.
- **Omdraaien** is "wat nu komt staat op de achterkant": elk einde, de
  pauze, de start van een beurt, het merk en de eindstand naar de eerste
  opdracht.

## De harde eis

Geen enkele speler hoeft ooit een woord te lezen: niet op de kaarten, niet op
de knoppen, niet op het scorebord. Tekst hoort op het instellingenscherm, dat
voor de volwassene is. Waar tekst elders toch helpt, staat ze náást een beeld
dat hetzelfde vertelt — nooit in plaats daarvan.

Op de kaart stáát nu zo'n woord, onder de tekening, en hier stond eerst dat
spelers het nooit te zien kregen. Dat was geen regel maar een misverstand
over de eis: "hoeft niet te lezen" is niet hetzelfde als "mag niets zien".
Een emoji is dubbelzinnig — een luiaard leest als beertje, een zeehond als
dolfijn, een eekhoorn als muis — en de omschrijver moet weten wélk woord
telt, anders krijg je "ik zei toch beer!" aan tafel. Het woord beslecht dat
zonder dat iemand iets moet: het zegt exact hetzelfde als het beeld erboven,
en wie niet leest mist niets. Dezelfde constructie als de ronde-tegel
(pictogram plus OMSCHRIJVEN) en de kaarten in de bak op de instellingen.

Wat de eis wél verbiedt is tekst die iets toevoegt dat het beeld niet zegt.
Een woord dat pas na tien seconden verschijnt als hint zou daaronder vallen,
en een woord dat de kaart moeilijker of makkelijker maakt ook. Blijf dus bij
"zoals een vierjarige het zou zeggen", en zet het in `--ink-2` zonder kader:
het teken is de mededeling, het woord is het bijschrift.

Bijschrift is geen kleine letter: de omschrijver leest het met de telefoon op
een armlengte. Het woord is 6% van de kortste zijde van de kaart, tussen 12
en 32 px (`sizeCard()`), dus 22 px op een telefoon van 412 breed. Op 4,5% was
dat 17 px, op een tablet 20 px. Op 6,6% en 36 px paste het ook nog, maar ging
het woord met het teken wedijveren. Het teken levert er een paar pixels voor
in (238 naar 232 px op 412 breed). Het langste woord van de bak past dan op
elke maat op één regel; `test/deck.test.js` meet dat op 320 px, dwars op
568x320, op een telefoon en op een tablet.

## Wie niet kijkt, hoort hetzelfde

Alle knoppen hadden al een label, maar wat ernaast stond niet. Een
voorleesfunctie las op de eindstand "afbeelding 12, afbeelding 5,
afbeelding 4", op de overdracht "0 0" en in de balk twee keer
"afbeelding". De bedoeling stond er wel: de stand, de rondechip en de
kaart op de eindstand kregen een `aria-label`. Maar op een kale `div`
zonder rol gooit Chrome dat label weg en leest hij de inhoud. Zo'n vak
krijgt daarom een rol: `role="img"` als het label alles zegt ("Vos: 12
punten"), `role="group"` als er nog iets in staat dat zelf gelezen moet
worden (de opdrachtkaart, met de knop van de stapel erin). De tekens
zelf (`svgUse()`) zijn `aria-hidden`: hun naam staat op het vak.

De labels gebruikten ook andere woorden dan de regels: "Geraden" en
"Overslaan" op de knoppen, "goed geraden" en "passen" in Zo speel je,
"Spel stoppen" waar Instellingen "potje" zegt. Nu is het overal goed,
pas, het huisje en een potje. Zo speel je zet de knoppen ook als teken
in de zin, plat en zonder lift, net als Vos en Uil ernaast: wie de regels
voorleest wees anders naar een vinkje dat "goed" heette en een dubbele
pijl die "passen" heette, en hoe je een potje stopt stond er niet.

Een test leest de toegankelijkheidsboom van Chrome zelf (`naamloos()` in
`test/browser.js`), niet de opmaak: die ziet ook wat een script erin hangt,
en rekent `hidden`, `inert` en `aria-hidden` mee. Op de oude code vond hij
precies de twaalf plekken hierboven. Hij kijkt op elk scherm dat de spelers
zien: de titel, de overdracht, het spel, de pauze en de eindstand.

## Klein en dwars

Op 568x320 (een kleine telefoon dwars, of een telefoon in gesplitst
scherm) was de speelkaart 57 px en viel het woord eraf. De liggende
indeling (balk boven, pas links, kaart in het midden, goed rechts) begon
pas bij 640 px breed; daaronder kreeg een dwars scherm de staande
stapeling, en die past niet in 320 px hoogte. Ze begint nu bij 480 px: de
kaart wordt 196 px. De pauze valt daar nog terug op het losse paneel,
zoals "Pauze legt het spel weg" toelaat. `npm run foto` kent deze maat en
een tablet in beide standen nu ook, en meldt een speelkaart onder
`KAART_MIN` (150 px).

## Kleur betekent één ding

Rood is Vos en blauw is Uil, en verder niets. Wie een kleur nodig heeft voor
een toestand pakt er een uit `:root`: `--go` (goud) voor "dit, nu",
`--good` voor geraden, `--time-3/2/1` voor de hitte van de klok.
Nooit een ploegkleur lenen — dan betekent rood op het ene scherm "de vossen"
en op het volgende "haast je", en daarmee niets meer.

Dat geldt net zo goed voor goud, en daar is het één keer misgegaan: op het
overdrachtscherm stond goud tegelijk voor de kroon (staat voor), het
"+N"-label (net verdiend), de ronde-schijf (dit is de ronde nu), de rand om
de overgedragen tijd én de startknop. Vijf betekenissen op één scherm.

Het label groen maken haalde er één weg en liet er vier staan, en dát is de
les die overblijft: **één instantie repareren brengt de telling niet omlaag.**
Er staan er nu twee — de ronde-schijf en de startknop — doordat de kroon en de overgedragen tijd om hun eigen
redenen van dit scherm verdwenen zijn. Tel bij een nieuw element dus niet of
díe kleur al iets betekent, maar hoe vaak ze op datzelfde scherm al staat.

Kleur staat ook nooit alleen: elke toestand heeft er een tweede kanaal bij
(een vorm, een teken, een woord, een beweging).

### Goud is "dit, nu"

De regel zei eerst dat goud "verdergaan" betekent, maar goud stond ook op de
gekozen keuzeknop, de ronde waarin je zit, de kroon en
de plaat onder het merk. Bij de audit van de hele vormtaal bleek dat geen
verwarring maar één betekenis: goud is wat nu geldt, het ene uit een rij.
De regel is herschreven naar wat er al stond; er is geen pixel veranderd.

### Stoppen heeft geen eigen kleur

Wijnrood (`--danger`) stond op de vloed van de stopknop, zijn stippellijn,
de streep door de ballon van ronde 3 en de rand bij een weigering. Op een
telefoon las het naast vermiljoen als een vuile Vos: een derde rood. De
stopknop zei al wat hij is (huisje, vloed), dus
vloeit hij nu in inkt met het huisje in papier (15,9:1), is de streep door de
ballon inkt, en krijgt een geweigerde knop bij beperkte beweging heel even
een tweede inktring (het stilstaande signaal in plaats van de schud). Mét
schud stond die ring er ook, en was hij een derde rand om het stuk die
meeschudde; daarom alleen nog onder `prefers-reduced-motion`. Het palet
is daarmee: papier, inkt, Vos, Uil, goud, groen voor geraden, en de hitte
van de klok.

## Papier heeft twee randen, geen drie

`.surface` legt twee lagen onder een vlak: de kleurplaat een paar pixels naar
linksboven (`--mis`, de misregistratie van de pers) en de inktschaduw naar
rechtsonder. Samen met de eigen contour geeft dat twee zichtbare randen.

`--mis` is weg (code-gezondheid, november 2026): geen enkel vlak zette hem
nog, en een laag die altijd doorzichtig is, is een regel om te onthouden
voor niets. Wat er over hem gezegd werd, blijft staan voor wie ooit weer
een tweede laag wil:

`--mis` staat standaard op doorzichtig, en dat is inmiddels overal zo: geen
enkel vlak zet 'm nog. Het merk en het pauzepaneel deden dat samen, tot het
merk zijn plaat als slagschaduw ging dragen (zie hieronder) -- en toen was
het paneel de laatste. Een misregistratie die op één plek voorkomt is geen
kenmerk van de pers meer maar een gouden randje zonder reden, en op dat
scherm was het meteen een derde betekenis voor goud naast de wijzerplaat en
de verder-knop. Weg dus.

Wie 'm ooit weer aanzet: zet 'm nooit op `--ink`. Dan is de bovenste laag
geen verschoven kleur meer maar een tweede zwarte rand, en lijkt de kaart er
drie te hebben. Dat is precies wat er eerder gebeurde toen
`--team: var(--ink)` als "geen kleur hier" werd gebruikt. En zet 'm niet op
één los vlak: een kleurplaat die nergens anders terugkomt, verklaart zichzelf
niet.

Dezelfde fout andersom: **een laag in de kleur van de plaat zelf is geen
laag meer, maar een tweede plaat.** Op het merk (een inkt-vlak) viel de
inktschaduw van `.surface` naar rechtsonder in precies de kleur van de
plaat. Ze werd dus geen schaduw maar een tweede zwarte rechthoek die het
silhouet verlengde, en met de gouden kleurplaat linksboven erbij lagen er
drie rechthoeken over elkaar — zichtbaar op de twee hoeken waar niemand
kijkt, rechtsboven en linksonder, als een trap waar de ene rechthoek onder
de andere uitsteekt. Een inkt-vlak krijgt dus maar één verschoven laag.

Wélke, dat is de tweede helft van de les. Die laag stond linksboven, op de
plek van de misregistratie — en daarmee was het merk het enige vlak in de
app dat de andere kant op verschoof, terwijl elke andere kaart vijf pixels
naar rechtsonder van de pagina af ligt. Naast de opdrachtkaart van het
volgende scherm viel dat op: die lag óp het papier, het merk lag erin. De
gouden plaat is daarom de schaduw geworden — zelfde afstand en richting als
overal, alleen in goud in plaats van inkt:

```css
box-shadow: var(--lift-1) var(--lift-1) 0 0 var(--go);
```

Op een inkt-vlak kun je de misregistratie óf de lift hebben, niet allebei:
de laag die de lift geeft is juist de inktlaag die hier een tweede plaat
wordt. Een crème contour ertussen om plaat en schaduw te scheiden lost het
niet op — dan liggen er vier rechthoeken (goud, crème, zwart, zwart).

Een rand op de kleur van wat eronder ligt is óók een derde rand. Datzelfde
merk zette zijn contour op `--paper` om de inkt-rand van `.surface` te
neutraliseren — maar `--paper` is de pagina, dus dat werd geen rand maar een
spleet van vier pixels tussen de plaat en haar eigen lagen. Wie een contour
niet wil, zet `border: 0` en niet een kleur die toevallig wegvalt.

Wat wél mag: **twee lagen op precies hetzelfde pad zijn geen twee ringen maar
één ring in twee toestanden.** De klokbaan om de kaart heeft er zo een — een
lege baan in `--paper-2` onder de inkt die afwindt, op dezelfde `d`, dezelfde
streekdikte, dezelfde plek. Zonder haar zie je alleen hoevéél inkt er nog is
en niet welk deel op is, en voor een verhouding heb je een referentie nodig.
Dat "precies" is de hele voorwaarde: wijkt de baan een pixel af, of geeft ze
zichzelf een contour, dan is het alsnog een rand erbij. `--paper-2` is de
kleur die deze app al voor tracks en putjes gebruikt, dus het is geen nieuw
vlak maar een bekend.

Kortom: tel bij elk vlak hoeveel rechthoeken er in het silhouet zitten, niet
hoeveel je er bedoeld hebt. Een screenshot met de hoeken uitvergroot laat het
in één blik zien; in de tests is het onzichtbaar. Doe die telling met de
stapel eronder weggehaald (`.cardslot .under` op `display: none`) — anders
tel je de scheve kaarten van de stapel mee en lijkt elke hoek een trap.

## De klok windt af

Er is één voortgangsmeter in deze app: de rand om de kaart. Het aftellen
windt die band op (zie "Eén kaart, twee kanten"). En het
pauzepaneel had een stilstaande wijzerplaat (`#pauseRect`); die is weg sinds
de pauze de kaart omdraait en haar eigen band overneemt (zie "Pauze draait
de kaart om"). De band rekent met `perim * (1 - p)`, en dat betekent
dat de inkt aan haar beginpunt vast blijft zitten terwijl het vrije uiteinde
zich terugtrekt. De band windt dus af, tegen de wijzers in, zoals een
keukenwekker die je hebt opgedraaid.

Dat is één keer omgedraaid met "een klok loopt nu eenmaal met de wijzers
mee" als reden, en dat is een regel van buiten deze app: hij zou de kaartrand
de enige van drie maken die de andere kant op gaat. Aflopende tijd wíndt af.

Wat er wél te kiezen valt is het **ankerpunt**: de plek waar de band vast zit
en waar dus de laatste inkt overblijft als de tijd bijna om is. Bij de kaart
lag dat lang linksboven, niet omdat het gekozen was maar omdat een `<rect>`
zijn pad nu eenmaal linksboven begint — precies in de hoek waar de mascotte
en de teller al om aandacht vragen. Het is nu een `<path>` die op het midden
van de bovenrand begint: twaalf uur, pal boven het teken. Wie een meter
toevoegt, kiest dat punt dus bewust in plaats van het aan de vorm over te
laten.

Die regel stond hier wel opgeschreven maar was nooit doorgetrokken, en dat
is precies de fout die de stand in twee kopieën ook al eens maakte: alleen
de kaartband kreeg zijn `<path>`. `#pauseRect` bleef een `<rect>` en hield
dus zijn anker in de hoek linksboven, terwijl de kaartband en de aftelschijf
(die zijn twaalf uur van `rotate(-90deg)` op `.cd-disc .ring` krijgt) op
twaalf uur stonden. Alle drie staan nu op twaalf uur. Bij een vaste `viewBox`
kan dat gewoon in de opmaak — `M40 5 H75 V75 H5 V5 Z` voor de 70×70 van het
paneel — en de omtrek die de JS al hardcodeert blijft kloppen, want een
gesloten pad om dezelfde rechthoek is even lang. Controleer dat door te
tékenen en niet door te rekenen: zet ze alle drie op 60% en kijk waar het gat
valt.

En hou de baan in één stuk. Er hebben even inkepingen op de hele seconden in
gezeten, zodat je de laatste tien tellen kon tellen in plaats van schatten.
Dat wérkte, maar een band die op het drukste moment van de beurt in stukken
uiteenvalt trekt de blik weg van de kaart — en de kaart is het enige waar de
speler dan íets mee moet. Haast hoort in de rand te zitten zonder dat je
ernaar kijkt. Prijs daarvan: de stap op tien seconden is kleur en niets
anders (de band verkleurt, en het cijfer ernaast verkleurt mee, wat hetzelfde
kanaal twee keer is). Wie dat ooit wil repareren, zoekt iets stils — de band
die dikker wordt, bijvoorbeeld — en niet iets dat beweegt of opbreekt.

**De lege baan warmt mee.** Onder vijf seconden wordt het papier van de
kaart warm (`--paper-hot`). De lege baan bleef `--paper-2`, en dan lag er
een bleke lijst tussen de inktrand en het warme papier: een derde rand op
het spannendste moment, en "op" was ineens lichter dan de kaart in plaats
van erin gezonken. Nu warmt de baan mee, op de kaart en op de achterkant in
de pauze. Wat er dan nog telt is het stukje pruim dat over is; hoeveel er al
op is, hoeft niemand in die vijf tellen te zien. Bij tijd om sluit de baan
in `--ink-2` zoals altijd.

**Frisse inkten, dezelfde vorm.** De ramp was gekozen op contrast met het
papier (goud op 3,3:1) en las daardoor als bruin: een vieze lijst om de
kaart naast het heldere goud van de knoppen. Nu is het goud goud, het oranje
oranje, en het warme papier licht in plaats van karton. Dat goud haalt maar
2,1:1 op papier. Dat mag, omdat de band nooit alleen staat: de inktcontour
ligt eraan vast (7,6:1) en de seconden staan ernaast. Het cijfer leunt niet
op een contour en houdt daarom zijn eigen, donkerder oranje
(`--time-2-cijfer`). Voorgelegd en niet gekozen: een inktlijn om de band,
een smallere band zonder baan, een zwarte band, een kraal aan het eind, een
rand die als een zandloper leegloopt en een kaart die in haar geheel
leegloopt. De beweging blijft zoals ze is.

## Vorm zegt wat het is, diepte hoe zwaar

Drie kanalen, en ze doen elk één ding:

- **Vorm.** Een cirkel op tapmaat is de handeling waar dit scherm voor
  bestaat: spelen, geraden, nog een keer, verder. Eén per scherm, nooit
  meer. Al het andere is een rechthoek — de mindere keuze (passen), de
  uitgang (pauze, huisje, tandwiel), de onomkeerbare (stoppen) en elke
  knop met tekst op het instellingenscherm. Een cirkel *onder* tapmaat is
  iets anders: een teken dat je telt, zoals de fiches op het scorebord.
  Het tandwiel brak dit als enige — een ronde knop van 64 px voor iets
  waar het titelscherm niet voor bestaat — en is nu gewoon een `.btn-icon`.
- **Diepte.** `--lift-2` (6 px) is de hoofdhandeling, `--lift-1` (4 px) al
  het andere. Dit stond ooit als "5 staat stil, 8 kun je indrukken"
  genoteerd en dat is nooit waar geweest: de pauzeknop, "terug", de chips
  en de kaarttegels in de bak liggen allemaal op `--lift-1` en zijn allemaal
  indrukbaar, op dezelfde hoogte als de kaart en de opdracht, die het niet
  zijn. Reken dus niet uit de schaduw af of iets een knop is.
- **Beweging.** Dát is waar indrukbaarheid staat: elke knop zakt bij
  `:active` precies zijn eigen schaduw in, een stilstaand vlak beweegt
  nooit. In en uit zijn twee bewegingen: in in `--t-press` (60 ms) zonder
  veer, zodat ook een vluchtige tik te zien is; uit in `--t-los` (160 ms)
  met `--e-los`, die even voorbij de rust veert. Allebei gelijk op 90 ms las
  als een knipper, en een snelle tik zag je soms helemaal niet. Safari zet
  `:active` op een aanraking alleen als er naar `touchstart` geluisterd
  wordt; daarom staat er een lege, passieve luisteraar op `document`.

Hoe groot de twee hoogtes zijn, is op het oog bijgesteld. Op 5 en 8 px hing
er onder elke grote cirkel een zware zwarte sikkel, en op de sluiter van
72 px was de schaduw ruim een tiende van de knop. Op 4 en 6 px liggen kaarten
en tegels nog zichtbaar op het bord en blijven de twee gewichten te
onderscheiden. Lager kan niet: op 3 px is de schaduw van een kaart dunner dan
haar eigen rand van 4 px (`--line`), en dan leest hij niet meer als diepte
maar als een scheve, dikke rand. Houd `--lift-1` dus minstens op `--line`.

De sluiter in de maker droeg als enige cirkel geen teken maar een dunne
binnenring, en die las als een doelwit of een munt. Nu draagt hij het
fototoestel, zoals spelen het driehoekje en goed het vinkje. Een papieren
kern in een gouden ring (de sluiter van een telefoon) viel af: dat zijn drie
randen.

Zet een primaire knop nooit met alleen `min()` op maat. De knop in het
pauzepaneel kromp liggend mee met de schermhoogte tot 68 px — even groot als
de stopknop ernaast — en dan wegen de hoofdhandeling en de onomkeerbare even
zwaar. Er hoort een `max()` met een ondergrens omheen. Ook 96 tegen 68 woog
liggend nog bijna gelijk; de ondergrens is nu 112 px waar de hoogte het
toelaat (`min(112px, 29vh)`), met 96 als bodem. Onder elkaar was het
pauzepaneel zo'n 400 px hoog en viel het op 568 bij 320 onderaan van het
scherm; dat los je op met de opbouw, niet met een kleinere knop. Liggend tot
430 px hoog staan klok en stand daarom links en de twee deuren rechts
(192 px hoog op 568 bij 320).

`--tap` (48 px) geldt ook liggend. De hulpknoppen gingen op een laag scherm
naar 44 px om hoogte te sparen, en dat waren de pauzeknop en het huisje: de
knoppen die een volwassene snel moet raken.

En: **stapel nooit twee knoppen van rand tot rand met een verschillende
`--lift`.** Op het instellingenscherm stonden "Beginnen" (8 px) en "Terug"
(5 px) allebei op `width: 100%` boven elkaar, en dan lopen hun silhouetten
3 px uit de pas — een trapje aan de rechterkant dat je ziet zonder het te
kunnen benoemen. Uitlijnen kan niet: de schaduw hoort bij het gewicht, en het
gewicht hoort te verschillen. Kwam bovenop een tweede rekenfout: het gat
ertussen was `--s-2` (8 px) en de schaduw van de bovenste ook, dus die
schaduw landde precies op de rand van de onderste. Ze deelden een rand en
lazen als één blok, en bij `:active` zakte de bovenste er echt tegenaan.

De echte fout zat er nog onder. **Een uitgang hoort rechtsboven**, niet
onderaan tegen de hoofdhandeling geplakt — daar leest hij als gelijkwaardige
keuze ("beginnen of terug?") terwijl het titelscherm waar hij heen gaat
strikt minder kan dan het scherm dat je verlaat. "Terug" is daarom het
huisje in die hoek geworden, dezelfde knop als op overdracht en winnaar, en
dezelfde hoek waar je via het tandwiel binnenkwam. De voet zakte van 175
naar 115 px; liggend van 45% van het scherm naar 29%.

Prijs die daarbij hoort en die je moet zien: een zwevende hoekknop op een
scherm dat scrollt, krijgt de inhoud ónder zich door. De chips schuiven met
hun eigen kader en schaduw langs het kader en de schaduw van het huisje. Zijn
eigen vlak is dekkend, dus hij blijft leesbaar, maar het is even druk in die
hoek. Wie dat wil verhelpen maakt de titelregel plakkend met een dekkende
`--paper`-band — en betaalt daar liggend zo'n 15% schermhoogte voor, precies
waar net ruimte gewonnen is.

## De hoek van het scherm is geen rechte hoek

Een telefoon met gebogen hoeken snijdt weg wat er te dicht in de bocht staat,
en `env(safe-area-inset-*)` waarschuwt daar niet voor: dat zegt alleen wat het
tóéstel opeist (statusbalk, gebarenbalk, notch), niets over de ronding. Twee
regels, allebei hier misgegaan:

- **Optellen, niet kiezen.** `calc(env(...) + eigen marge)`, nooit
  `max(env(...), marge)`. Met `max()` verdwijnt je eigen marge zodra het
  toestel iets opeist — en andersom net zo goed: in app-modus (`standalone`)
  meldt een Pixel 10 onderaan gewoon **nul**, dus `max(12px, env(...))` gaf
  exact 12 px en de knop stond twaalf pixels van de fysieke onderrand. Van
  het toestel valt daar dus niets te verwachten; die marge moet volledig uit
  onszelf komen.
- **Eén maat voor beide assen.** In een hoek telt de afstand tot allebei de
  randen mee, dus smaller aan de zijkant kopen door onderaan ruimer te gaan
  werkt niet. Vandaar `--corner` (32 px): **elk blijvend geplaatst
  rechthoekig vlak houdt `--corner` van beide schermranden.** Wat
  voorbijscrolt hoeft dat niet — dat komt met één veeg weer vrij.

Cirkels zijn vrijgesteld: die wijken in de hoek vanzelf terug. Het meest
blootgestelde vlak van de app is daarom `.btn-skip`, het vierkant linksonder.

Hoever 32 px reikt is gemeten en niet geschat: met de slagschaduw van 4 px
erbij ligt zo'n hoek feitelijk op (28, 28), en die blijft binnen een straal
tot 93 px. Uit de opname van het toestel volgt dat er minstens 48 px ronding
op staat (een hoek op (16, 12) werd afgesneden, en dat kan pas vanaf 48);
telefoons zitten rond de 50 à 60. Er zit dus ruim een factor twee tussen.

Controleren doe je door de boog te tékenen: leg een overlay met vier
`radial-gradient`-hoeken in een schreeuwkleur over elk scherm en kijk of ze
iets raken. Meten met alleen `getBoundingClientRect()` liegt twee keer — een
percentage-`border-radius` komt als `"50%"` terug (dus `parseFloat` haalt 50,
niet de halve breedte, en een cirkel telt ten onrechte als rechthoek), en een
vlak dat door een scrollend voorouder-vak wordt weggeknipt staat er nog
gewoon in met volle maten.

## Wat je moet vasthouden, zegt dat

Een lange druk is alleen voor wat echt niet ongedaan te maken is, en dat is
nog precies één ding: **stoppen**. Het huisje dat je vasthoudt loopt via
`holdButton()` (`.btn-houd`) en staat op twee plekken: in de hoek van de
overdracht (`#btnStopHo`) en op de achterkant van de speelkaart in de pauze
(`#btnStop`). `holdButton()` tekent de voortgang zelf, per frame: een
CSS-overgang zou bij `prefers-reduced-motion` meteen op vol springen, en het
toetsenbord zou de druk overslaan.

### Geen stippellijn

Een stippellijn in de knop moest zeggen "vasthouden". Ze is twee keer heen
en weer gegaan en daarna helemaal weg. Eerst een streepje van 22 px onderin, in de kleur
van de knop zelf op 45% dekking: onzichtbaar, en het las als een vlekje.
Het antwoord daarop was de hele omtrek stippelen — waarmee stoppen het enige
vlak in de app werd zonder inkt-contour én zonder reliëf, en dus niet op het
paneel lag maar eruit geknipt leek. Rood-gestippeld betekent buiten deze app
bovendien "uitgeschakeld" of "sleep hier iets heen", niet "pas op".

Daarna werd het een regel van volle breedte en volle dekking onderin de
knop. Op een tegel van 48 px bleven daar twee streepjes van over, en Max
vond het lelijk. Wat de knop echt uitlegt is de tik: die doet de druk voor
(de knop blijft ingezakt terwijl de vloed een kwart oploopt), en dat leert
meer dan een teken dat je eerst moet kennen.

De knop draagt nu dezelfde huid als pauze, huisje en terug (papier,
inkt-rand, `--lift-1`), zonder eigen teken in rust.

### Huis groeit uit het huisje

Max (7 november): het vasthouden is niet duidelijk voor spelers. Wat er
misging, gekeken op de overdracht en de pauze:

- In rust ziet het huisje eruit als pauze en terug, die je alleen tikt.
- Het voordoen van een tik speelde zich af in een tegel van 48 px: een
  inktbalk die een kwart opliep en weer zakte. Het las als "deed het niet".
- Tijdens het houden lag de enige voortgang onder de duim, en de vloed van
  inkt zei niet waar je heen ging.

Nu laat de druk zien waar hij heen gaat: de titel groeit als cirkel uit het
huisje (`thuisGluur()`), dezelfde grond die `naarTitel()` bij aankomst laat
groeien. De cirkel begint net buiten de tegel, dus de eerste ring ligt om
de duim heen. Hij groeit met p^1,5: eerst traag (een blik op huis), dan
sneller; op vol is hij de cirkel naar huis, zonder tweede beweging. In de
titel zit een gat op de plek van de knop, in de vorm van de knop zoals hij
op dat moment ligt (vlak plus schaduw, of ingezakt alleen het vlak); een
vast gat liet een rand van de oude grond zien. Het tandwiel van de titel,
op dezelfde hoek als het huisje van de overdracht, is tijdens het gluren
weg. Merk, startknop en dieren staan in de cirkel op het eerste beeld van
hun binnenkomst, zodat die gewoon doorloopt als je thuis bent.

Loslaten laat huis terugkrimpen in `--t-kom` (280 ms) op `--e-uit`,
altijd even lang. Vergeleken in de mockup: 160 ms (`--t-los`) las als een
snauw, "nee!", 450 ms en meer leek nog op weg naar huis. Een tik laat huis
een kwart gluren (`HOUD_PIEK`), wacht even en krimpt terug; de terugveeg op
de overdracht doet hetzelfde. Een nieuwe druk gaat verder waar de cirkel
staat.

Geluid en trilling lopen mee: één triangle-toon (`Snd.houdAan()`,
`houdNaar()`, `houdUit()`) die een octaaf stijgt van 520 Hz terwijl je
houdt en weer daalt als huis terugkrimpt, en `Tril.ijk()` op een derde en
twee derde. In het telefoonmodel ligt de toon op het laagste punt 6 dB
onder `goed()` en op het hoogste even luid. De korte klik halverwege
(`Snd.ijk()`) is daarmee weg: de toon zegt het de hele druk lang. Op vol
klinkt de deur (`dicht()`), de toon valt dan in 40 ms weg. Bij loslaten valt
de toon in dezelfde 280 ms weg als huis terugkrimpt; `houdNaar()` volgt
dan alleen nog de toonhoogte. Zette hij per frame ook de sterkte, dan
bleef de toon op vol (bij p 0 zelfs luider dan bovenaan) en kapte de stop
hem af: Max hoorde een knetter bij het terugkrimpen. `test/zintuigen.test.js`
meet het eind van het terugkrimpen (`uitklinken()`, minstens 30 dB stiller).
Daarna is elk geluid op zo'n sprong nagelopen. Alles gaat door `tone()`,
met 12 ms aanzet en een uitklink tot stil vóór de stop; geen cue klipte,
ook gestapeld niet (de fanfare met haar stemmen, een reeks goed). Eén
noot was korter dan haar aanzet: de 12 ms van de sluiter in `klik()`,
waar aanzet en uitklink op hetzelfde moment eindigden en de toon 56 dB
in één stap viel. De aanzet is nu hoogstens 40% van de noot.
`zonderKnip()` legt van elke cue elke geplande sterkte vast en weigert een
sprong van meer dan 40 dB binnen 2 ms; renderen zag deze niet, omdat de
tweede noot van de sluiter eronder doorklonk.

**Een duim rolt.** Max zag dat vasthouden niet altijd lukte. Gemeten met
echte aanraking (CDP, touch-toestel): een vinger die tijdens de 1,1 s 16 px
of meer schoof, werd door de browser als veeg overgenomen
(`pointercancel`), en de druk brak af terwijl niemand losliet. Wie stevig
drukt, rolt met de duim. Nu heeft het huisje `touch-action: none`, houdt
het de vinger vast (`setPointerCapture`) en breekt het pas af als de vinger
`LOS_PX` (40 px) van zijn begin is: wie echt wegschuift, kan nog terug. Om
de tegel ligt een onzichtbare ring van 12 px, zoals die van 20 px om goed.
Een tweede vinger elders op het glas telt niet mee.

**De klik na de druk.** Na een voltooide druk ligt de vinger nog op het
glas, en op de titel ligt het tandwiel precies onder het huisje van de
overdracht: op een touchscherm opende het loslaten Instellingen. Met het
toetsenbord drukte de herhaalde toets op Beginnen, waar de focus heen gaat.
`slikKlik()` slikt de klik tot 60 ms na het loslaten in; een nieuwe tik
komt nooit zo snel. De knop die eronder ligt
(het tandwiel) zakt al ingedrukt in onder de vinger (`.onder`) en veert pas
op bij het loslaten, zoals een stuk waar je op drukt; anders sprong hij
onder de duim omhoog. Allebei staan in `test/game.test.js`.

Bij beperkte beweging geen cirkel: de tegel loopt vol met inkt van onder
naar boven en het teken keert halverwege om naar papier, zoals voorheen.

Alternatieven die in de mockup lagen: twee tikken (de eerste maakt het
huisje goud met een lont van 3 s), en één tik naar huis met een gouden
tegel om terug te gaan (5 s). Allebei zonder vasthouden, maar een kind tikt
net zo makkelijk twee keer, en een losse tik midden in het spel gooide
iedereen naar de titel.

### Het huisje op de overdracht is zelf de uitgang

Op de overdracht stond rechtsboven een huisje, want daar loopt geen klok en
valt er niets te pauzeren. Een tik erop opende toch het pauzepaneel: de
opdrachtkaart draaide om naar een achterkant met een tweede, kleiner huisje
om vast te houden, en onder de gouden "verder" lag de ingedrukte startknop.
Twee huisjes en twee speeltekens, en het eerste huisje bracht je niet naar
huis. Max: "twee huisjes?".

Nu is het huisje in de hoek zelf de knop die je vasthoudt: één huisje, één
stap. Er is geen pauze op de overdracht meer; de stand en de ronde staan al
op de opdrachtkaart, en zonder klok valt er niets stil te zetten. Een tik
doet de druk voor, en de terugveeg ook: wie terugveegt, ziet waar de
uitgang zit, maar een veeg gooit geen potje weg. Liggend viel het
overdrachtpaneel bovendien terug op het losse paneel met de bruine sluier;
dat bestaat nu niet meer. Alternatief bekeken: overal het pauzeteken in de
hoek, met de startknop die wegzakt tijdens de pauze. Dat hield een stap
extra om weg te gaan, en een pauze zonder klok.

### Goed, pas en het +N tellen op de vinger

Bij snel spelen kwam een tik soms niet aan. Gemeten met echte aanraking
(CDP, Chrome op een touch-toestel): een tik op goed die 16 px of meer
schoof, werd een veeg (`pointercancel`, geen `click`), en een tik terwijl
er ergens anders een vinger op het glas lag (de duim die de telefoon
vasthoudt, een tweede kind) gaf helemaal geen `click`. Allebei precies wat
er gebeurt in de laatste tellen. En een `click` komt pas bij het loslaten:
bij een stevige druk kwamen de toon, de trilling en de vlucht laat.

Daarom tellen goed, pas en het +N via `tikKnop()` op het neerzetten van
de vinger (`pointerdown`), elke vinger apart, met `touch-action: none` op
die knoppen. Je kunt een tik niet meer afbreken door weg te schuiven; een
te vroege goed neem je terug op het +N. Elke druk laat de knop minstens
`TIK_NEER` (70 ms) ingezakt zien (`.tik`), ook een vluchtige tik die
`:active` anders overslaat. Om goed ligt een onzichtbare ring van 20 px
(`.btn-good::after`): wie uitbeeldt, kijkt naar de ander en niet naar de
knop. Pas krijgt geen ring, hij is de mindere keuze en ligt ver weg. Het
toetsenbord komt via `click` met `detail` 0 binnen. De dubbeltik van 280 ms
(`acts()`) blijft. Proef: de tiktest uit de review (goed-tik.html), met de
oude klik, loslaten en neerzetten naast elkaar. De test staat in
`test/game.test.js`.

### Elke knop telt een rollende tik

Dezelfde meting op de andere knoppen (Beginnen, start, afbreken, verder,
het tandwiel, de uitgangen): een tik die 20 px rolde of een duim die op het
glas lag, gaf geen `click`, net als goed vóór `tikKnop()`. Die knoppen
houden hun `click` (ze moeten bij het loslaten gebeuren, en een veeg over
een lijst mag niet tellen), maar krijgen een vangnet: een aanraking die op
een knop begon en binnen `TIK_ROL` (24 px) loslaat, klikt hem alsnog als de
browser na 80 ms geen eigen `click` gaf. Op de knoppen van het bord staat
`touch-action: none`, zodat een rollende duim geen veeg wordt; in een
scrollende lijst niet. Goed, pas, het +N en het huisje doen het zelf
(`TIK_ZELF`).

Een dubbeltik landde op de knop van het volgende scherm: het tandwiel en de
uitgang van Instellingen liggen op dezelfde plek, dus twee snelle tikken
openden en sloten Instellingen, en zo ook pauze en verder. Een klik binnen
`SPOOK_MS` (300 ms) na een schermwissel, op 32 px van de klik die hem
veroorzaakte, telt niet (`spookTik()`). Een bedoelde tweede tik komt
zelden zo snel op dezelfde plek.

De teller van wat er nog ligt (`#hoCards`) was 24 px hoog; om hem ligt nu
een onzichtbare ring van 12 px, zoals om het huisje.

### Starten is een tik

Starten hoorde daar ooit ook bij, maar dat was het niet waard. De klok
starten is niet onomkeerbaar — pauze zet 'm zo weer stil — en de rekening
kwam bij de speler die deze knop élke beurt indrukt: een kind van vier, voor
wie 700 ms volhouden het lastigste gebaar in de app is. Wat de lange druk
écht afdekte was een strijkende vinger tijdens het doorgeven, en dat vangt
het **aftellen** nu op: tikken, drie tellen, dan pas de kaart en de klok. Een
misser kost drie tellen in plaats van een beurt, en er is meteen een tel om
je klaar te zetten. Afbreken kan, via de tegel rechtsboven — zonder die
uitweg zou een losse aanraking alsnog een beurt starten, alleen later.

Dat afbreken ging eerst via het hele vlak, en daar brak precies het kind af
dat op "drie, twee, een" enthousiast op het scherm tikt: het meest
natuurlijke wat je bij een aftellend cijfer doet. Een strijkende vinger
tijdens het doorgeven is met de tik op start en de drie tellen al twee keer
opgevangen, dus het vlak hoeft dat niet ook nog te doen. Afbreken is een
echte `.btn-icon`, dezelfde tegel op dezelfde plek als de pauzeknop die er
een tel later staat, en met hetzelfde teken: die hoek betekent de hele beurt
"wacht even". Er stond eerst de pas-pijl omgekeerd, en die las als
terugspoelen, of als familie van de pasknop eronder.

**Het teken op stoppen is het huisje, geen kruis.** Een kruis op een paneel
betekent overal "sluit dit", en wie dat dacht, wilde juist verder spelen: de
betekenis was precies omgekeerd. Het huisje zegt waar je heen gaat. Dat het
iets kost, zegt de lange druk (en de tik die hem voordoet), niet het teken.

**Een tik is een vraag, geen fout.** Wie er alleen op tikt, wil weten wat de
knop doet. Een schud en een nee-trilling vertelden alleen dát het niet
mocht. Nu doet de knop de druk voor: hij blijft ingezakt (`.voordoen`)
terwijl huis een kwart uit het huisje gluurt, veert dan terug en huis
krimpt weer in (`holdButton()`, korter dan 250 ms telt als tik; zie "Huis
groeit uit het huisje").

**Geen getekende hand.** Er stond een hand bij die op het huisje drukte. Ze
zei hetzelfde als de knop die ingedrukt blijft, met een figuur die nergens
anders in het spel voorkomt, op een tegel van 48 px. Ze drukte bovendien op
een knop die al teruggeveerd was, en vervaagde boven de inkt door grijs.
Max koos voor de knop alleen. Wie wél hield en te vroeg losliet, ziet het rood in
0,3 s weglopen in plaats van in één beeld te verdwijnen, en een nieuwe druk
gaat verder waar de vloed stond. Twee keer tikken als alternatief is bekeken
en afgewezen: een kleuter die twee keer port, stopt dan het spel, en dat is
precies wat de lange druk tegenhoudt.

Daarmee is de speelknop op de titel en die op het overdrachtscherm ook
dezelfde knop geworden: zelfde maat, zelfde vlak, zelfde rand. Ze betekenen
allebei "spelen", dus horen ze er niet verschillend uit te zien.

Het tandwiel kreeg deze behandeling ooit ook, maar instellingen openen is
niets onomkeerbaars en het tandwiel bestaat alleen op het titelscherm --
geen risico dat een lange druk moest afdekken. Hij is nu een gewone tik,
zoals alles wat niets kost om ongedaan te maken.

"Beginnen" op de instellingen kreeg deze behandeling ooit ook, toen het nog
een lopend spel kon weggooien. Er bestaat geen lopend spel meer om weg te
gooien: het titelscherm start altijd vers, er is geen "verder spelen" en
geen potje overleeft een herlaadbeurt. Die knop is nu ook een gewone tik.

Alles staat in `index.html`: geen build, geen externe assets, werkt met de
wifi uit. Houd dat zo.

## Eén overdrachtscherm, drie vakken

Vroeger waren er vier schermen tussen "de klok is om" en "de volgende beurt
begint": een terugblik, een overdracht, een rondeafsluiting, een
ronde-intro. Geen van de tikken ertussen bewaakte iets -- ze wachtten alleen
tot je verder tikte -- terwijl "wie is er nu aan de beurt" op twee van die
schermen apart onthuld werd. `#s-handoff` is nu het enige scherm, en het
vult altijd dezelfde drie vakken in dezelfde volgorde:

1. **stand** -- hoe staan we, wie is er aan zet;
2. **opdracht** -- wat moet je doen, en hoe groot is wat eraan komt;
3. **start** -- één tik, de enige handeling; het aftellen komt erna.

Minder is meer op die kaart. Twee dingen stonden er elke beurt terwijl ze
niets nieuws zeiden:

- **De seconden** (`#hoSecs`) waren een hele avond dezelfde 30. Ze staan er
  nu alleen als een onderbroken beurt met haar resttijd verdergaat
  (`G.pendingMs` kleiner dan een volle beurt): dan zeggen ze iets.
- **De regel van de ronde** (een zin onder het rondewoord) staat er niet
  meer. De tekening zegt de regel al (veel woorden, één woord, geen
  woorden), en het woord noemt de ronde voor wie voorleest; de zin herhaalde
  dat in een vorm die de spelers niet kunnen lezen, en liep in ronde 1 over
  twee regels. Zo zijn beurt- en rondewissel ook dezelfde kaart; alleen de
  schijf die doorschuift onderscheidt ze. De volledige regels staan bij de
  instellingen ("Zo speel je"), en `ROUND_HOW` blijft in de aria-label.

De eerste twee zitten inmiddels op hetzelfde vlak. De stand stond ernaast, in
een eigen omrand kaartje op de ploegkleur, en dat gaf het scherm drie vlakken
waar twee genoeg zijn. `buildTally()` hangt haar met `prepend` in de
opdrachtkaart; daarmee staat alle tekst op hetzelfde papier -- op ploegkleur
haalt `--ink-2` maar 1,5:1 -- en houdt het scherm nog de kaart en de knop
over.

De twee wissels vragen het tegenovergestelde, en dát is wat het verschil
tussen de twee standen moet dragen. Bij een **beurtwissel** gaat het toestel
écht van hand: `turnEnd()` draait `G.team` om, en "wie krijgt hem" is dan het
enige waar het scherm voor bestaat. Bij een **rondewissel** blijft het
toestel in dezelfde handen -- wie de stapel leeg speelde, speelt door (zie
"Een lege stapel speelt door") -- en is de nieuwe regel het grootste nieuws.

Het verschil zat lang in de **dichtheid van vak 2**: compact bij een
beurtwissel, uitgeklapt bij een rondewissel. Dat kanaal zegt over de handeling
niets -- een tafel die de overdracht eenmaal geleerd heeft, geeft het toestel
bij ronde 2 aan de verkeerde ploeg door, want het scherm ziet eruit als "geef
door". De compacte variant bestond wel om een goede reden -- de kaart
overstemde het antwoord op "wie is er nu" met 39.372 px2 tegen 4.484 -- maar
het was een symptoom repareren. Twee dingen vochten om dezelfde blik omdat het
twee vlakken wáren. Zet de stand ín de kaart en die strijd is voorbij: wie aan
zet is, is de grote mascotte in de kop van de kaart zelf.

Daarmee heeft de kaart nog maar één maat, in allebei de standen, en zijn de
twee wissels meetkundig gelijk: gemeten op 390 bij 844 een kaart van 343 bij
372 en een knop op y 557, wat het ook is. Wat de twee onderscheidt is
**beweging en één merkteken**, niet de opmaak:

- **beurtwissel** -- wie net speelde duikt achter de rand en de ander komt
  op en ademt daarna (zie "De dieren op de rand"); het opdrachtblok staat
  stil;
- **rondewissel** -- de tekening en het woord komen op; de stand staat stil,
  en de gouden schijf schuift door naar de volgende ronde in de rij.

Precies één gebied van de kaart leeft, en wélk gebied dat is, ís de
mededeling. `.mode-round` schakelt ertussen, en elke regel die eraan hangt
staat als `#s-handoff:not(.mode-round)` genoteerd.

Dat je een marker voor "nieuwe ronde" verder niet nodig hebt, komt doordat
het onderscheid al in het luidste element zit: `turnEnd()` draait `G.team` om
en `endRound()` niet, dus bij een beurtwissel is de grote mascotte de ándere
ploeg en bij een rondewissel dezélfde -- met een woord en een tekening die
dan volledig veranderd zijn.

Wat er níet meer staat, en waarom:

- **Geen routekaart.** Die noemde de ronde nog een keer met hetzelfde
  pictogram en hetzelfde woord dat er al in kapitalen boven stond.
- **Geen grote mascotte op een plaat.** Het scherm heeft al de ploegkleur en
  de stand toont die mascotte al; ze stond er dus drie keer, terwijl de
  opdracht -- het enige waar de speler íets mee moet -- het kleinste kaartje
  op het scherm was. Wie aan zet is, blijkt nu uit de opgetilde tegel in de
  stand: vorm en reliëf, dus kleur staat nog steeds niet alleen.
- **Geen aparte regel-schijf.** Die is de tekening ín de uitgeklapte kaart
  geworden.

De ronde komt in drie maten in beeld -- alleen het teken, teken plus woord,
en de tekening met het woord. Ze werden op drie plekken los bijgewerkt en
lazen alle drie dezelfde rijtjes zelf uit; één plek die je vergeet en de
ronde staat op twee opeenvolgende schermen anders. `paintRound(ico, size,
host)` doet ze nu alle drie, met `size` op `"teken"`, `"chip"` of `"kaart"`.
`ROUND_HOW` staat alleen in de aria-label van de `"kaart"`-tak.

`"chip"` zet het woord alleen als de host er een `<b>` voor heeft -- en de
balk tijdens het spelen heeft er sindsdien geen meer. Hier stond dat die
balk juist "teken plus woord" was, met als reden dat beeld én woord samen
lezen zeker maakt wie wél leest. Dat argument stond niet ter discussie, maar
de afweging wel: tijdens het spelen is de kaart het enige waar de speler
iets mee moet, en het pictogram houdt de drie rondes al uit elkaar op vorm
(drie stippen, één dikke stip, een doorgestreepte ballon) -- geen tekst
nodig om ze te onderscheiden. Het woord is daarom van de balk gehaald; wie
leest krijgt de naam nog via de aria-label van de tegel, alleen niet meer
zichtbaar. De compacte kaart op de overdracht hield haar `<b>` wel -- dat
scherm is juist naslag, en daar mag een bijschrift blijven staan.

Dat trok twee dingen recht die alleen bestonden om die balk-tekst netjes te
houden: het kritieke cijfer kromp op smalle telefoons van 34 naar 26 px om
niet over het woord heen te vallen, en het woord zelf kromp op zijn beurt
naar 10 px om nog te passen -- op 320 px zelfs dan nog krap. Zonder woord is
de ronde-tegel een vast vlak van 48 px zonder tekst, met een marge tot het
cijfervak die niet meer van lettertype tot lettertype kan verschuiven. Het
cijfer staat weer op zijn volle maat.

Alle tekst staat op papier, nooit rechtstreeks op de ploegkleur: `--ink-2`
haalt op ploegblauw maar 1,5:1 en op ploegrood 2,0:1, en de uitleg bij de
regel is juist de enige tekst in het spel die een speler moet kunnen lezen.

De stand (`#hoTally`) toont geen fiche per punt. Zo'n stapel duwde tegen
ronde 3 de startknop van het scherm af -- onzichtbaar in de test tot je 'm met
een screenshot ziet staan. Er staat nu per ploeg een mascotte en een getal, en
verder niets.

**De kroon en het "+N" zijn er allebei af gegaan**, en de reden is bij allebei
dezelfde: ze zeiden iets over de ploeg die het toestel juist kwijtraakt, op
het scherm dat aan de ploeg erná gericht is, en van geen van beide hangt een
handeling af.

De kroon zei wie voorstaat. Dat is twaalf keer per potje een mededeling waar
niemand iets mee doet -- en voor het kind dat achterstaat twaalf keer dezelfde
mededeling. Het argument dat haar hier ooit neerzette ("twee getallen
vergelijken kan een vierjarige nog niet") klopt, maar het is een argument over
het winnaarsscherm: dáár doet de vraag ertoe. Ze bestaat daar nog, gebouwd door
`tallyNode()`, en is door de schaarste een prijs geworden in plaats van
doorlopend commentaar.

Het "+N" zei wat de vorige beurt opleverde. Dat is tijdens het spelen al
verteld, en luider: het label in de balk telt per kaart op, de geraden kaart
vliegt erin, en `Snd.goed()` gaat er een halve toon bij omhoog. Wie scoorde
heeft het gezien én gehoord. Het hier nog eens stil herhalen is de zwakste van
de twee vertoningen -- en het was ook het element dat de rij scheeftrok: het
schoof het cijfer van de ene ploeg opzij en dat van de andere niet, zodat twee
getallen die je moet vergelijken nooit op dezelfde plek in hun eigen blok
stonden. Er is geen schikking die een derde element gratis in dat blok houdt:
ernaast geeft een gat, eronder duwt het cijfer van de hartlijn van de
mascotte. Voor wie luistert verandert er niets -- `paintHoTally()` zet allebei
de feiten nog in de aria-label.

De knop rechtsboven draagt hier een huisje en geen pauzeteken: er loopt geen
klok, dus er valt niets te pauzeren. De enige reden om er te tikken is
weggaan -- en dat is wat het huisje op het winnaarsscherm ook betekent.

De hoeveelste ronde staat als één rij van de drie rondes (`.ronderij`),
in allebei de standen: de ronde van nu is de gouden schijf met haar tekening,
de twee andere zijn kleine papieren tegels met hun eigen ballon. Er stonden
drie vierkantjes onder de tekening (verbruikt inkt, nu goud, nog te komen
leeg), en die lazen niet: een code die je moet leren, die naar geen enkele
ronde wees, en waarvan in ronde 3 het zwart het luidst was -- het oog ging
naar wat voorbij was in plaats van naar nu.

De rij gebruikt het verhaal dat de tekeningen al vertellen (veel woorden, één
woord, geen woorden), en voegt niets toe: ze vervangt de tekening en de
vierkantjes allebei, en elke ronde staat één keer in beeld. Daarom is het geen
routekaart (zie hierboven): die noemde de ronde van nu een tweede keer.

Geweest en nog te komen hebben dezelfde huid. Een inkt-tegel voor "geweest"
is geprobeerd in de mockup, en gaf in ronde 2 drie looks naast elkaar (zwart,
goud, papier). Dat is niet nodig: de plek links of rechts van de schijf zegt
het al. De rij is zo hoog als de schijf, zodat de kaart niet verspringt.

**De maat van de rij.** De tegels waren een derde van de schijf: 30 tot 37 px
op een telefoon, met een teken van 17 tot 22 px, kleiner dan de cijfers van
de stand en te klein om "veel woorden" van "één woord" te onderscheiden in
één blik. Nu zijn ze `--tap` (48 px) met het teken op 74% (zo'n 31 px), en
de schijf blijft ruim twee keer zo groot en goud (`min(16vh, 30vw, 132px)`),
dus "nu" wint nog. Geprobeerd: tegels op 42% van de schijf, met een kleinere
schijf. Dat schaalde mee op een tablet, maar op 320 px bleef de tegel net
onder tapmaat, en het verschil tussen nu en de rest werd kleiner.

Liggend (844x390) kromp de kaart tot 198 px breed: ze had `width: auto` onder
een `max-height`, en de inhoud bepaalde de breedte. De schijf werd 62 px en
de cijfers van de stand (40 px) waren groter dan de ronde. Nu heeft de kaart
liggend een vaste breedte (`min(46vw, 22rem)`, zo'n 350 px), de schijf
`min(22vh, 96px)` en de cijfers `--fs-5`.

Bij een rondewissel vanuit het spel staat eerst de vorige ronde als schijf;
als de omgedraaide kaart geland is (`RIJ_WACHT`), krimpt ze tot tegel en
groeit de volgende tot schijf, die dan haar regel twee keer voorspeelt. Dat
doorschuiven is het teken dat er een ronde afgesloten is. Een hersteld potje,
een afgebroken aftelling en beperkte beweging krijgen meteen de stand van nu.
De gouden schijf zit daarom niet meer in `RI_ART`: ze is het vak zelf, anders
kan een tegel niet tot schijf groeien.

Aan de voet van de kaart staat wat er nog ligt (`#i-stapel`) en hoeveel
seconden de beurt krijgt (`#i-zand`), altijd allebei: een volle beurt is 30,
een onderbroken beurt of een beurt die de vorige ronde leegspeelde gaat
verder met haar resttijd. Ze staan aan de
vóét omdat ze over de beurt gaan die de knop eronder start; in de kop lazen
ze als bijschrift bij de ronde erboven. `#i-glass` kon daar niet staan, want
dat is de merkplaat -- gouden zandloper op crème contour, getekend om op een
inkt-vlak te staan -- en naast een inkt-teken op papier las hij als een
gouden splinter.

**Drie vakken, gescheiden door lucht.** De kaart draagt drie dingen: de
stand, de ronde, wat er nog ligt. Ze liepen in elkaar over: de cijfers van de
stand waren het kleinste op de kaart (zo'n 20 px) en stonden 6 px boven de
rij met rondes, zodat "12 9" las als een deel van die rij; de teller aan de
voet stond onder een haarlijn in `--paper-2`, als grijs getal in ronde 1 en
als tegeltje vanaf ronde 2, met een teken (twee vierkantjes) dat las als
"kopiëren". Geprobeerd: inktlijnen tussen de drie vakken, rand tot rand, en
fijnere lijnen in `--rule` binnen de rand, met een lijn tussen de twee
helften van de stand. Dat scheidde wel, maar het waren drie lijnen erbij om
een probleem van afstand op te lossen: ruis. Nu:

- de cijfers staan groot onder hun dier (`max(--fs-5, min(9vw, --fs-6))`,
  op 390 px zo'n 35 px), met `min(2.2vh, 18px)` lucht tot de rij met rondes;
- geen lijn boven de voet;
- de voet is bijzaak en ziet er zo uit: twee tellers met dezelfde
  behandeling, een teken van 24 px en een getal op `--fs-4`, allebei in
  `--ink-2`, zonder kader. De tekens delen hun lijn (contour in
  `currentColor`, streek 9). Het teken voor de stapel is twee staande
  kaarten, scheef op elkaar, zoals onder de speelkaart.

Geprobeerd voor wat er nog ligt: een stapeltje van 38 bij 46 met het getal
erop en één kaart erachter, met lift vanaf ronde 2. Dat was een klein,
vierkant, omrand stuk papier, net als de rondetegels erboven, en las als een
vierde tegel. Ook geprobeerd: de opdrachtkaart zelf op een stapel scheve
kaarten, zoals de speelkaart (geen getal meer: dat wilde Max houden), een
kaart die onder de opdrachtkaart uitsteekt met het getal (las als een
label, en kwam op 320 px tegen de startknop), en een waaier van drie
kaarten (druk). Het kader was het probleem, niet het getal.

Het scherm blijft hier aan. De wake lock liep alleen tijdens een beurt --
`show()` liet hem los op elk scherm dat geen `play` was -- en daarmee was
de overdracht het enige moment waarop het toestel écht van hand gaat én het
scherm ondertussen gewoon mocht uitvallen. Bij terugkomst staat er dan een
pincode tussen de tafel en de volgende beurt.

Wel begrensd (`WAKE_MAX`, drie minuten), want dit scherm heeft geen einde
uit zichzelf: er loopt geen klok die hem afsluit. Een beurt duurt 30 à 60
seconden en een overdracht seconden, dus drie minuten dekt een tafel die
begint te praten en laat ruim los voordat het de accu iets kost. Blijft een
vergeten potje toch liggen, dan vergrendelt het toestel zoals elk ander
scherm, en `loadGame()` zet het binnen twee uur terug. De timer wordt in
`releaseWake()` gewist, dus elke bestaande uitgang ruimt hem al op.

Let op de `visibilitychange`-handler: die keerde terug tenzij `current` op
`"play"` stond. De browser laat de lock los zodra het document verborgen
raakt, dus zonder een eigen tak voor de overdracht komt hij daar nooit meer
terug -- en valt het scherm alsnog uit op precies het verkeerde moment.

### Na de bel tikt de vinger door

Gemeten (CDP-touch, 390x844, 360x780 en 320x568): een kind dat na de bel
blijft tikken op goed, raakt zo'n 1,9 s later de startknop van de
overdracht, die staand het bovenste stuk van goed overlapt (11 tot 17%
van de knop). Dat startte het aftellen van de andere ploeg terwijl het
toestel nog bij de vorige lag, en op 320x568 landde dezelfde tik op
"nog een keer" van de eindstand: een nieuw potje, en de stand was weg.
Liggend overlappen ze niet. `spookTik()` vangt dit niet: die kijkt alleen
300 ms na een klik die het scherm wisselde.

Daarom komt de knop na een beurt of ronde ingedrukt aan (`.neer`, "nog
niet") en veert hij op als zijn kaart geland is (`RUST_MS`, 600 ms) en er
`STIL_MS` (500 ms) geen vinger op het glas kwam (`rustKnop()`). Wie
doortikt, houdt hem ingedrukt; wie stopt, ziet hem meteen opkomen. Een
onzichtbaar slot van een vaste seconde was het alternatief: dan ziet de
knop er klaar uit en doet hij niets, en dat leest als bevroren. Een
hersteld potje en een afgebroken aftelling krijgen geen rust: daar tikte
niemand door. Op de eindstand rusten ook nog een keer en het huisje, dat op
de plek van de pauzetegel ligt.

### De buit telt erbij

Na een beurt is "hoeveel hebben we?" het eerste wat kinderen roepen, en de
stand gaf dat antwoord als een stille wissel van cijfer: de kaart draaide
om en er stond een ander getal. Nu staat eerst de stand van vóór de beurt,
en als de kaart geland is (`RAND_WEG`) telt het getal van wie net speelde
op naar het nieuwe totaal (`telBuit()`): één tik per kaart, op dezelfde
`Snd.tel()` als de eindstand en een halve toon hoger per punt, en elke tik
veert het cijfer even op (`--t-los`, `--e-uit`). Samen hoogstens
`TEL_BUIT` (700 ms, 60 tot 140 ms per punt); de startknop blijft ingedrukt
tot de laatste tik (`rustKnop(knoppen, rust)`), zodat het tellen in de
rust past die er toch al was.

- **Eén getal, geen "+N".** Een los label of een fiche per punt zou een
  tweede ding zijn dat hetzelfde zegt; het tellen van het getal zelf is
  het enige kanaal erbij, met de klank als tweede.
- **Groter.** De cijfers gingen van `min(9vw, 40px)` naar
  `max(40px, min(12vw, 56px))`: na de ronde het grootste op de kaart,
  in de lucht die er staand boven de kaart lag. Liggend en op een tablet
  blijven de maten van hun eigen regels.
- **Niet bij een hersteld potje, een afgebroken aftelling of beperkte
  beweging**: daar staat meteen het totaal.

## Eén kaart, twee kanten

Op de overdracht kijkt het kind naar de opdrachtkaart. Daarna kwam het
aftellen: de kaart zakte in de grond, een gouden schijf rees uit de
startknop met een cijfer, en op nul ging de schijf open tot een gat waar
het spelscherm door lag. Drie dingen die nergens anders in het spel
voorkwamen (vertrekken, een tweede fiche, een gat), op het moment dat het
toestel van hand gaat. Bij elke andere wissel draait de kaart om. Max
keurde het voorstel goed en koos daarna voor de kaart alleen het cijfer, in
inkt.

Nu is de opdrachtkaart de achterkant van de speelkaart:

- **Start draait haar om.** De tik rimpelt nog op de overdracht, de kaart
  (en de stand erin) wordt smal tot een rand (`draaiWeg()`, `OMDRAAI`), en
  de startknop zakt achter de onderrand weg: zijn werk is gedaan, er wacht
  niets achter. Op het spelscherm wordt de speelkaart breed vanaf de plek en
  maat van de opdrachtkaart (`landOm(#cardslot, ..., KAART_GROEI)`, 280 ms;
  de stapel eronder groeit mee, anders stond die er eerder dan de kaart).
  Gemeten wordt in de klik-handler (`goKaart`), want een tel later is de
  opdrachtkaart weg.
- **De balk staat er al.** Wie, de ronde en de klok liggen op hun plek;
  alleen staat `#cdBack` (het pauzeteken) waar het pauzeteken van de
  klokknop staat. Goed en pas komen ingedrukt van onder het scherm op en
  blijven ingedrukt tot nul: nog niet.
- **Het aftellen is de klok die zich opwindt.** Drie rukken op één maat
  (`TEL_EERST` 460 ms, dan elke `TEL_MAAT` 800 ms). Elke ruk trekt de band
  een derde om de kaart, als een ratel net voorbij de inkeping en terug
  (`rukBand()`, 180 ms); de kaart zakt haar schaduw in zoals onder een vinger
  (`drukKaart()`); het cijfer staat groot in inkt op de kaart; en 60 ms
  later, bij het terugveren, gaat een rimpel door de punten in de vorm van de
  kaart (`rimpelRand()`), elke tel iets sterker (0,7, 0,85, 1,0). Een
  ratelende wekker is de klok die je opdraait voor hij afloopt: dezelfde band
  die daarna aftelt.
- **Het cijfer is inkt, geen goud en geen raster.** Goud is "druk hier",
  en op de kaart valt niets te drukken. Een cijfer in rasterpunten oogde in
  de mock-up als een tweede grond. Groot in Fredoka op het papier, waar
  straks de tekening komt (`.cd-cijfer`, `--glyph` maal 1,05), met een
  kleine klop per tel. Het woord onder de tekening ligt zolang verborgen.
- **Op nul draait de kaart om** naar het eerste woord (`draaiOm()`,
  `landOm()`) en veren goed en pas op; de punten blijven liggen (zie "De
  punten blijven de hele beurt"). De band
  staat dan vol: hij is opgewonden, en begint af te lopen.
- **Afbreken draait terug.** `#cdBack` meet de speelkaart, gaat naar de
  overdracht met dezelfde grond (`handoff(..., zelfdeGrond)`), en de
  opdrachtkaart wordt daar breed vanaf de speelkaart
  (`terugNaarOpdracht()`), terwijl de startknop van onder het scherm
  terugkomt.
- **De band bij het begin.** De `ResizeObserver` tekent de klok opnieuw
  zodra het spelscherm verschijnt, en zette de band daarmee vol vóór de
  eerste ruk. `zetBand()` onthoudt daarom de stand (`bandNu`), en
  `remeasure()` zet hem terug zolang er geteld wordt.
- Bij beperkte beweging draait en zakt er niets: de kaart staat er, het
  cijfer verspringt per tel, de band springt per derde.

Wat vervallen is: de gouden schijf (`.cd-disc`), haar ring en haar gat, de
kopie van de opdrachtkaart die in de grond zakte (`.cd-kaart`, met
`bevries()`), en de tegels die de mascotte en de ronde over de balk legden
(`.cd-team`, `.cd-round`): de balk zelf staat er nu. Wat bleef: drie tellen,
alleen afbreken via de tegel rechtsboven, de klank en de trilling per tel.

## De worp verklapt zichzelf niet

`handoff()` zette de ploegkleur op het scherm vóór `tossTeams()` liep. Dat was
onschuldig zolang de worp een klein opgetild tegeltje in een aparte balk
omschakelde: een achtergrond die het antwoord al wist, viel daar niet naast
op. Sinds de stand in de kaart staat wisselt de worp de gróte mascotte, en
toen stond er een seconde lang "vos" op de kaart terwijl het hele scherm
"uil" zei -- het luidste kanaal in tegenspraak met het op een na luidste, op
het ene scherm dat aankondigt wie begint.

De grond blijft nu neutraal zolang er geloot wordt, en de kleur komt binnen
op het moment dat de worp landt. De kleur ís het antwoord, dus
ze hoort met het antwoord te komen. `landToss()` zet haar goed bij een
afgebroken worp en bij beperkte beweging, waar `tossTeams()` meteen
terugkeert; `tossTeams()` zet daarna opzettelijk weer neutraal en zet de
echte kleur pas in de laatste stap.

Wat hier níet moet: de achtergrond mee laten flikkeren met de worp. Dat is
veel spannender en het is de eerlijkste vertaling van "de kleur wordt
geloot", maar het zijn zeven volledige schermwisselingen in een seconde,
waarvan de eerste paar 50 ms uit elkaar -- dat zet je niet voor kinderen neer.

### Ook de balk van het venster wacht

De grond wachtte, maar de balk van de browser niet: `show()` gaf
`<meta name="theme-color">` de kleur van `G.team` zodra de overdracht
opende. Als geïnstalleerde app op een desktop is dat de titelbalk van het
venster, op Android de statusbalk: een seconde lang zei de rand al wie
begon. Max zag het in de desktop-app. De balk volgt nu de grond die in beeld
is (`hoChrome()` leest `--team` van `#s-handoff`), en wie die grond verzet,
doet dat via `zetHoGrond()`, die de balk meeneemt. Zo landt de kleur in de
balk op hetzelfde moment als de cirkel uit de startknop klaar is, ook na een
gewone beurt. Voor wie niet kijkt geldt hetzelfde: tot de landing zegt de
stand niet wie aan de beurt is. `test/game.test.js` kijkt naar de balk
tijdens en na de worp.

### Tussen de knop en de worp gaat de grond niet uit

Neutraal was eerst `--paper-2`, met de papieren punten van de ploeggrond
erop. Die punten zie je op beige niet, dus het begin van een potje las als
aan, uit, aan: de inkten punten van de titel, een seconde een kale beige
grond met de worp, dan de ploegkleur met punten. De knop die je net
indrukte sprong bovendien 80 px omlaag, en de kaart verscheen uit het niets.
Frame voor frame gefilmd, met een live mock-up ernaast; Max koos deze
versie.

- De worp loopt op de grond van de titel: papier met inkten punten op 11%
  (`veldHo.inkt(true)`). Ook bij Nog een keer na een gelijkspel.
- De knop glijdt van waar je hem indrukte naar zijn plek op de overdracht
  (`rimpelDoor()`, met `--e-los`). De kaart die je zag (het merk, of de
  eindstand bij Nog een keer) draait om: ze wordt smal (`draaiWeg()`), en de
  opdrachtkaart wordt op de overdracht breed vanaf haar maat.
- Als de worp landt, groeit de ploegkleur als een cirkel uit de startknop
  (`veldHo.onthul()`, 450 ms), en worden de punten papier waar de cirkel
  langskomt. Daarna staat de kleur op het scherm zelf, zonder overgang, anders
  begint die weer vanaf papier.

De regel daaronder: een druk die de grond verandert, laat de nieuwe grond
uit de ingedrukte knop groeien. Waar de klok de grond verandert (tijd om,
ronde om) stroomt de kleur, zoals hieronder bij "De grond stroomt".

### Nog een keer: wie verloor begint

Beginnen is een voordeel: in een simulatie van 20.000 potjes met gelijke
ploegen (24 kaarten, 30 seconden) wint wie begint 58%, de ander 30%, en 12%
eindigt gelijk. De stapel is er altijd een keer eerder leeg. Dat is binnen
één potje niet op te lossen zonder een inhaalbeurt (afgewezen), maar over
een avond wel: bij Nog een keer begint wie verloor (`Spel.verliezer()`,
`opent` van `Spel.nieuw()`). Van drie potjes op een avond eindigt dan 8% in
3-0, tegen 17% met elke keer een worp. En het is een regel die iedereen al
kent van andere spelletjes.

Er valt dan niets te loten, dus is er geen worp: de overdracht groeit
meteen in de ploegkleur uit de knop, en `OPENT_WACHT` later, als de cirkel
rond is, wipt wie begint op zijn eigen stem. Een worp die altijd dezelfde
uitkomst heeft, zou liegen. Na een gelijkspel, en vanaf de titel, loot het
spel zoals altijd: vanaf de titel kan het een ander gezelschap zijn. Na een
herlaadbeurt op de eindstand weet de app nog wie verloor, want `winner()`
rekent het uit de bewaarde stand.

### Naar huis groeit uit de knop

Stoppen (het huisje vasthouden in de pauze) en naar huis vanaf de eindstand
deden allebei hetzelfde: het gekleurde scherm weg, één beeld kaal papier,
dan kwam de titel binnen via grijs (`screenIn` op een leeg scherm). Het was
de enige druk in de app die niet vanuit je vinger begon. Frame voor frame
gefilmd met een mock-up ernaast; Max koos deze versie.

`naarTitel(k, sluier)` laat de titel, met haar papier en inkten punten, als
cirkel groeien uit de knop die je indrukte (450 ms, `--e-uit`), over het
scherm dat je verlaat. Dat scherm blijft eronder staan (`.blijft`, zonder
pointer-events), en bij stoppen ook de sluier met het paneel. De knop wordt
gemeten vóór het paneel verdwijnt; daarna meet hij nul. De titel heeft
geen `screenIn` (zie "Het titelscherm heeft twee dingen"), dus na de cirkel
vervaagt er niets meer. Vos en Uil gluren daarna op zoals altijd.

### Afbreken zet de grond niet uit

Wie tijdens het aftellen op de tegel in de hoek tikt, ging van de
ploegkleur naar kaal papier en daarna weer naar dezelfde ploegkleur:
`handoff()` dacht dat het van een ander scherm kwam (`current` is dan
`"play"`) en liet de kleur vanaf papier stromen. Nu krijgt het
`zelfdeGrond` mee, en draait de speelkaart terug naar de opdracht
(`terugNaarOpdracht()`).

## De grond stroomt, het scherm vervaagt niet

Die vloed was er alleen voor de worp. Ze geldt nu voor elke overdracht, en
daarmee is `#s-handoff` het enige scherm zonder `screenIn`. Dat is geen
vergeten regel maar de hele maatregel, en de reden staat in beeld.

`screenIn` vervaagt het hele scherm -- grond én inhoud -- boven het papier
van het scherm eronder. Op elk ander scherm is dat onschuldig, want daar is
de grond ook papier. Hier is de grond het antwoord op "van wie is dit
toestel nu", en die kwam dus binnen via grijs. Gefilmd op vijf keer traag en
teruggerekend: de grond stond op 47 ms op `170,191,208` en pas op 231 ms op
ploegkleur, en de regeltekst op de kaart haalde 1,1 : 1 op 3 ms, 2,2 op 47
en 4,8 op 93 -- het luidste kanaal van de app en de enige tekst die een
volwassene moet lezen, allebei een derde van de binnenkomst lang
onleesbaar. Bij een niet-lezer aan tafel is dat precies de verkeerde helft
om te laten wachten.

Nu staat de kaart vanaf het eerste beeld op 15,8 : 1 en doet de grond het
werk alleen: papier op 3 ms, ploegkleur op 360. Je ziet het papier waar je
net vandaan komt vollopen met de kleur van de ploeg die hem krijgt.

**De vervaging verhuist niet, ze vervalt.** Dat is de les die het proberen
waard was: er zijn drie varianten gebouwd die de grond een eigen laag gaven
zodat de inhoud haar `screenIn` kon houden. Met de inhoud 120 ms achter de
grond stond er ruim een tiende seconde een leeg gekleurd scherm; met 40 ms
achter kwam het grijs gewoon terug (1,1 - 2,2 - 4,7 : 1), want inhoud die
vervaagt bóven een grond die zelf nog beweegt is precies waar de regel "een
vlak in een keten vervaagt maar op één plek" over gaat. Krijgt de grond zijn
eigen tijd, dan moet de vervaging weg.

En er hoeft geen laag bij. `#s-handoff` had de `transition:
background-color` al staan, voor de worp. `handoff()` zet `--team` op
`var(--paper)` vóór `show()` en na twee beeldjes op de echte kleur -- twee,
want het eerste zet `display` op flex en pas het tweede heeft een
beginwaarde om vandaan te lopen.

Bij beperkte beweging niet: daar staat `transition: none !important`, dus
papier zou geen begin van een vloed zijn maar één beeld flikkering. Dat is
dezelfde uitzondering die `landFly()` en `holdButton()` al maken, en om
dezelfde reden.

Bij het filmen kwam er iets anders boven dat hier los van staat:
`#s-handoff.on > #hoTally` raakte niets meer, want `buildTally()` hangt de
stand ín de opdrachtkaart. De golf van drie vakken was dus een golf van twee
die op haar tweede tel begon -- niets op nul, de kaart op zeventig. Een
selector die niets raakt zegt dat niet, en geen test kijkt ernaar. De
vertragingen zijn een tel opgeschoven; de kaart begint weer op nul.

### En het spelscherm precies andersom

`#s-play` heeft er ook geen, en om de spiegelbeeldige reden: **daar
verandert de grond hélemaal niet.** Dit scherm komt altijd binnen achter
het aftellen -- `show("play")` staat maar op één plek, in `startTurn()`, en
die roept `countdown()` aan -- en dat aftelvlak is rand-tot-rand dezelfde
ploegkleur als de overdracht waar je net vandaan komt. De vervaging voerde
dus een verandering op die er niet was: op t+0 een bleke crème-roze wasem
met een spookschijf erin, en pas na ruim 200 ms de kleur die er al stond.

Erger was wat ze brak. De gouden schijf wordt op de gemeten rechthoek van
de startknop gelegd, zodat de cirkel die je indrukte de cirkel is die
begint te tellen. Maar die knop was dekkend en de schijf begon op nul, dus
je zag geen "de knop wordt de schijf" maar "de knop verdween en er
verscheen een schim". Nagemeten na de wijziging: knop op (106, 557) van
177 px, schijf op het eerste beeld op (106, 557) van 177 px, dekking 1,00.
Dezelfde cirkel, geen overgang nodig -- die was er al, ze was alleen niet
te zien.

Meegenomen: zonder die animatie heeft `#s-play` tijdens het aftellen geen
transform meer, en daarmee vervalt de coördinatenval bij `.cd-round` en
`.cd-team` (zie hierboven) helemaal. De gemeten rechthoeken kloppen nu
zonder dat je op transform-invariantie hoeft te vertrouwen, en `sizeCard()`
meet een kaart die stilstaat.

### Het spelscherm in de ploegkleur

Lang was de grond van `#s-play` papier, terwijl de overdracht en het
aftellen in de ploegkleur stonden. De schijf ging dus open op crème, en op
het enige scherm waar de tafel echt moet zien wie er speelt, stond de ploeg
alleen nog in een mascotte van 48 px. De zin hierboven ("daar verandert de
grond helemaal niet") klopte daardoor niet meer. Nu is de grond
`var(--team)` (eerst vlak; zie "De punten blijven de hele beurt" voor
waarom er nu stille punten op liggen), en is die zin weer waar: door het gat van de schijf zie je dezelfde
kleur, met alleen de kaart erbij.

Het einde moest daarvoor mee. De overdracht stroomt vol vanaf papier; vanaf
een rode grond zou ze in één beeld naar papier springen. Rechtstreeks van
rood naar blauw laten lopen is bekeken en afgewezen: de tussentint is paars,
en paars (`--time-1`) betekent al "nog vijf tellen". Daarom maakt de grond plaats voor papier
zodra het stempel valt (`#s-play.over` bij tijd om, `.leeg` bij een lege
stapel; hoe, staat onder "Elke grond verandert als cirkel"): `--t-groot` lang, binnen de adem van `BEURT_ADEM`, en dan draait de
kaart om zoals altijd. Het geeft de ploeg die klaar is ook haar eigen
moment: de hele tafel ziet het vel leeglopen, ook wie niet naar de kaart
kijkt. De overgang staat alleen op die eindtoestand; terug naar de
ploegkleur gaat in één beeld, onder het aftellen. Bij beperkte beweging
meteen papier.

Een omdraai bij elke nieuwe kaart is ook bekeken en afgewezen: omdraaien
betekent "dit is voorbij" (zie "Elke kaart draait om"), en per kaart zou de
tekening tien tot twintig keer per beurt 140 ms weg zijn.

### Rasterpunten op de grond

De ploegkleur op de overdracht was één vlak, en las daardoor als een
achtergrondkleur in plaats van als "deze kant van het bord". Nu liggen er
rasterpunten op, zoals op gedrukt karton: `#s-handoff::before`, papier op
16% dekking in een raster van 12 px. Op 20% en 14 px was het te veel: de
punten werden een patroon om naar te kijken in plaats van een grond.

Eerst waren ze inkt. Dat maakte de ploegkleur donker en een beetje vuil;
papier licht hem op, zoals de witte punten op gedrukt karton, en het is
geen nieuwe kleur: papier staat al overal op het scherm, en een
donkerder ploegtint zou een derde "rood" of "blauw" zijn. Ze lopen van
rand tot rand (zie "Een vol bord" hieronder).

Het raster staat stil. Het schoof eerst traag, maar dan liepen de
opzwellende punten van de deining en de rimpel (een tweede laag op een
eigen raster) er schuin naast, en zag je de grond dubbel. Nu delen alle
lagen hetzelfde raster (`--stip`, `--stip-op`, gecentreerd), en zwelt een
punt op over zijn eigen plek.

Daarbovenop twee bewegingen, gekozen uit vier die naast elkaar zijn
gezet (een golf bij binnenkomst, ademende punten, deining, een rimpel):

- **Deining**: om de elf tellen trekt er een brede band schuin over de
  grond, als wind over een veld, waarin de punten opzwellen
  (`#s-handoff::after`, een tweede laag grotere punten met een
  bandmasker, `--band` via `@property`). Sfeer vanuit de ooghoek. De
  golf bij binnenkomst deed hetzelfde werk één keer en is vervallen.
- **Rimpel**: een tik op de grond (niet op de kaart of de knoppen) stuurt
  een ring vanaf de vinger (`#hoRimpel`). Speelgoed, zoals Vos en Uil op
  de titel; het doet verder niets.

Ademende punten vielen af: als alles op het scherm tegelijk klopt, voelt
het onrustig. Beide lagen liggen achter de kaart en de knop, en staan
stil bij beperkte beweging.

Ook op het aftellen, dat dezelfde ploeggrond heeft (`#countdown::before`),
Daar gaat bij elke tel één ring vanuit
de schijf naar buiten (`#cdGolf`, `telGolf()`), op de maat van het tikje:
drie, twee, een, ook te zien voor wie het geluid niet hoort.

Na de eerste versie op een telefoon was het een tik te veel: de opgezwollen
punten stonden op het dubbele van de grond, en de ring van het aftellen
kwam drie keer op volle sterkte voorbij. Nu zwellen de punten minder op
(27% tegen 16%), komt de deining om de elf tellen, en staat de ring van het
aftellen op 60% van de rimpel die je zelf met een tik maakt.

Het einde van beide bewegingen bleef hangen. De deining liep op
`ease-in-out`, dus remde ze af vlak voor ze uit beeld ging; de ring liep
op een sterke uitloop en stopte op 460 px, zodat hij aan het eind kroop en
nog half in een hoek stond toen hij verdween. Nu loopt de deining op
gelijke snelheid, als wind, van buiten beeld naar buiten beeld. De ring
remt maar zacht af, loopt door tot 560 px (verder dan de hoek van een
staand scherm) en vervaagt vanaf de helft terwijl hij nog groeit. Op het
aftellen duurt hij 0,95 s, zodat hij weg is vóór de volgende tel.

### Eén grond, van knop tot kaart

(Wat hier over het aftellen staat, de kaart die in de grond zakt en de
schijf die opengaat, is vervangen; zie "Eén kaart, twee kanten".)

Uit drie live versies (alleen een rimpel; één grond; één grond plus de weg
terug) koos Max de middelste. Elke schermwissel komt nu voort uit wat je net
aanraakte:

- **De druk** stuurt een rimpel vanaf de knop door het veld van het
  aftellen (sterkte 1,2, vanaf de rand van de knop). Dat is de ring van de
  eerste tel.
- **De opdrachtkaart zakt in de grond**: een kopie op haar gemeten plek
  (`.cd-kaart`, in de klik-handler gemaakt, want een tel later is de kaart
  weg) zakt in 0,45 s achter haar eigen onderrand weg, met de dieren op
  haar rand mee: de knip blijft staan waar die rand lag terwijl de kaart
  erdoor zakt. Ze vervaagde eerst (10 px zakken, 94%), maar op de
  ploegkleur gaf dat kleuren buiten het palet: olijfgoud, een paarse vos op
  blauw. Max koos uit de twee, naast elkaar gefilmd, het zakken. De
  punten lagen er al die tijd onder, dus de grond springt niet. De kopie
  is een afdruk: `bevries()` geeft elk element de berekende maat, plek en
  verf van zijn origineel mee (lijst `AFDRUK`). Zonder dat verloor ze alles
  wat op `#s-handoff` of een id hangt, en sprong ze op het eerste beeld naar
  een andere opmaak terwijl Vos en Uil van de rand verdwenen. Alle ruim 500
  eigenschappen kopiëren kostte 30 tot 50 ms op de tik; de lijst kost 4 ms.
- **Op nul gaat de schijf open** (`.countdown.open`): een gat zo groot als
  de schijf groeit in 0,45 s uit tot het hele scherm, met een laatste ring.
  Door het gat ligt het spelscherm al klaar; `done()` draait meteen, dus er
  wacht niets.

De weg terug (de ploegkleur die bij tijd om uit de kaart groeit) viel af:
die beweging kwam precies op het moment dat het toestel doorgegeven wordt.
Bij beperkte beweging is er geen kopie, geen vloeien en geen gat; dan blijft
het `cdOut`.

### Eén taal voor een druk

(De schijf van het aftellen bestaat niet meer; haar druk per tel is de
kaart geworden, `drukKaart()`. Zie "Eén kaart, twee kanten".)

Max vroeg of het aftellen "nog klopte" en wilde daarna één taal voor alle
knoppen. Wat niet klopte: de inktring om de schijf liep vloeiend af over drie
tellen, terwijl het cijfer, de piep, de klop en de ring door de punten per
tel sprongen. Twee ritmes tegelijk, en de ring hing los van de schijf met
een strook ploegkleur ertussen.

Getoond (live): de ring in drie stukken die per tel wegspringen, de rand van
de schijf zelf als meter, geen ring, en zonder ring met een schijf die per
tel knijpt (rek en klets) of springt. Knijpen viel af om een regel van
binnen deze app: vervormen is wat Vos en Uil doen als ze juichen of
schrikken. Een knijpende schijf leest als een dier, niet als een knop.

Wat bleef is de knop zelf. De schijf begint op de gemeten plek van de
startknop; ze ís die knop. Dus houdt ze zijn `--lift-2`, en elke tel drukt de
klok haar in zoals een vinger dat doet: 60 ms zonder veer erin, met
`--e-los` terug (`telDruk`, 0,22 s). De ring door de punten vertrekt 60 ms
later, bij het terugveren. Na een tik op de knop is de eerste tel de druk van
de vinger zelf, met zijn rimpel vanaf de knop.

Bij het nalopen van alle knoppen tegen die taal:

- elke cirkel heeft `--lift-2` en elk vierkant `--lift-1`, en ze zakken allemaal
  hun volle lift in;
- het kaartentegeltje op de overdracht en de letters A-Z in de instellingen
  zakten wel in, maar stonden niet in de selectorlijst en sprongen dus terug
  zonder veer; nu wel;
- alleen de startknop van de overdracht gaf een rimpel. Spelen op de titel
  en Nog een keer op de eindstand nu ook (`knopRimpel()`). Die wisselen
  meteen van scherm, dus loopt hun rimpel door op de grond van de
  overdracht vanaf de plek van de knop (`rimpelDoor()`);
- de rimpel zelf was te zwak om als antwoord op een tik te lezen: 4,5 px
  opzij en 1,3 px groei. Nu 12 px, een punt tot ruim het dubbele en 0,45
  lichter, een bredere golf (32 px) die trager uitdempt (2,1 s). De deining
  houdt haar oude, zachte maat.

De titel kreeg dezelfde grond, maar niet in een ploegkleur: hij is van
allebei de ploegen, en rood is Vos. Inkt op papier, 11% (eerst 7%: op
armlengte las de doos als kaal beige, en een tik op de grond gaf een rimpel
die je nauwelijks zag). De eindstand kreeg
vuurwerk in de punten: vier rimpels bij de hoeken op de vier noten van de
fanfare, 130 ms uit elkaar, en een ring uit de kaart op de slotnoot. De
snippers vallen nu één keer in plaats van twee: het feest is de grond.

### Rastertoon op een canvas

De lagen hierboven (`::before`, `::after`, `#hoRimpel`, `#cdGolf`) konden
een punt alleen laten oplichten: een tweede laag grotere punten die door
een masker zichtbaar werd. Naast elkaar gezet met twee alternatieven (een
live mock-up, gekozen door Max): **rastertoon**, waarin de punt zelf groeit
en krimpt zoals in drukwerk, en een tik de punten als een steentje in water
naar buiten duwt en terug laat veren; en **wind**, een veld dat overal
traag ademt en bij een tik uiteenspat. Wind was het speelst maar druk,
terwijl de grond achter de kaart rustig moet blijven. Rastertoon is
gekozen.

Dat kan niet met CSS-verlopen: elke punt krijgt een eigen maat en een eigen
verschuiving. Het is nu één canvas per grond (`.stipveld`, `stipveld()`),
met dezelfde maten als ervoor: raster 12 px op het midden, straal 2 px op
16%, aanzwellend tot 3,3 px op 28%, van rand tot rand.

- **Rimpel**: een golfpakket (een gaussische omhullende maal een cosinus)
  dat met 360 px/s uitloopt en uitdempt. De positieve kant laat de punten
  groeien; het hele pakket duwt ze tot 4,5 px opzij, dus naar buiten en
  daarna terug. Op het aftellen sterkte 0,6, vanaf de rand van de schijf.
- **Zuinig**: er loopt alleen een `requestAnimationFrame`-lus zolang er een
  rimpel onderweg is (of een onthulling loopt) en de grond in
  beeld is. Daarbuiten staat er één getekend beeld. Bij beperkte beweging
  alleen dat beeld, zonder rimpel.
- **Alleen wat verandert** (code-gezondheid, november 2026): elke punt is
  een eigen cirkel en dus een eigen rasterbeurt, en het canvas tekende er
  elk beeld ~2.000. Gemeten in Chromium op 390x844, 3x pixels, met de CPU
  4x vertraagd: het aftellen haalde mediaan 30 beelden per seconde, de
  eindstand 21. Eén pad per kleur en een gestempelde punt (`drawImage`)
  hielpen niets: de kost zit in het vullen, niet in het aantal aanroepen.
  Wat wel hielp: een rimpel tekent alleen de punten over die anders liggen
  dan het vorige beeld, plus wat binnen 22 px daarvan valt, in een masker
  (`clip()`). Het aftellen haalt zo mediaan 60 beelden per seconde, met
  ~500 cirkels in plaats van 2.000; het beeld is gelijk op randpixels na
  (hoogstens 7/255 dekking). De stralen tekenen met 20 beelden per seconde
  zolang er niets anders beweegt: een punt springt er toch maar een paar
  keer per seconde in of uit. Eindstand nu 36 beelden per seconde.
- **Een groot scherm** (november 2026): op een desktop voelde de titel
  traag. Een scherm van 2560x1440 heeft 25.000 punten, tien keer een
  telefoon, en een rimpel die uitloopt tot 750 px raakt er duizenden.
  Gemeten in Chromium, rekenen en tekenen van het veld per beeld, op
  1920x1080 met 125% schaal (Windows) en de CPU 4x vertraagd: tikken op de
  titel 17 ms, Spelen 24, tijd om 44 tot 50, de eindstand 80. Drie dingen
  gingen er per beeld over het hele bord, waar alleen een band bewoog:
  - *Uitrekenen*: alleen de punten in de band van een rimpel (de kam
    ±128 px), van de toon of van de rand van de onthulling, dit beeld en
    het vorige, waar een punt tot rust komt (`band()`, `celReken`). Elders
    ligt elke punt nog waar hij lag. De stralen rekenen het hele bord, met
    de hoek van elke punt één keer uitgerekend (`p.hoek`).
  - *Overtekenen*: het masker volgt de vakken van het raster die een
    veranderde punt echt raakt, zijn oude en zijn nieuwe cirkel, in plaats
    van een vierkant van 44 px om elke punt en alles binnen vier vakken.
    Een punt wordt heel overgetekend of niet: reikt hij in een vuil vak,
    dan wordt alles wat hij beslaat ook vuil. Anders bleef de helft buiten
    het masker op een oudere stand staan, en dat stapelde op. De randen van
    het masker liggen op hele schermpixels, ook bij 125% en 150%: half
    wissen en half overtekenen gaf daar lijnen in de schijf van de
    onthulling. Onthullen, toon en stralen tekenen nu ook zo; wordt meer
    dan 60% van de vakken vuil, dan alles.
  - *Kleur*: de punten gaan per kleur, met één `fillStyle` per kleur in
    plaats van een kleurtekst per punt. Elke punt houdt zijn eigen `fill`,
    zodat twee punten die elkaar in de kam raken over elkaar vallen zoals
    altijd.

  Daarna: titel 8 ms, Spelen 11, tijd om 13, eindstand 12; op 2560x1440
  bij 150% zonder vertraging 3 tot 6 ms, waar het 6 tot 30 was. Elk beeld
  is naast een volledig getekend beeld gelegd: hetzelfde op randpixels na,
  hoogstens 33/255 dekking op een enkele pixel van een punt in beweging.
- **Op de grafische kaart** (november 2026, dezelfde avond): snel en veel
  tikken op de titel schokte op een desktop nog steeds. Twaalf tikken in
  anderhalve tel op 1920x1080 bij 125% kostten op de hoofddraad tot 6 ms
  per beeld, en 26 ms met de CPU 4x vertraagd: elke rimpel is een band
  van duizenden punten, en elke punt is een cirkel die het canvas
  rastert. Nu rekent en tekent een vertex-shader elke punt
  (`stipGpu()`): de punten liggen één keer in een buffer, per beeld gaan
  alleen de rimpels, de onthulling, de toon en de stralen als een handvol
  getallen mee, en het hele veld is één tekenopdracht. De hoofddraad zakte
  naar 0,4 ms per beeld (2,5 ms vertraagd), wat er ook rimpelt.
  - *Dezelfde rekensom twee keer*: de shader is `reken()` in GLSL, en de
    2D-weg blijft voor een toestel zonder kaart. `test/stip.test.js` legt
    de twee over elkaar op een stilgezette klok (rimpels rond en vanaf een
    rand, onthullen, toon, stralen, de handtekening; op 1x, 1,5x en 3x) en
    vergelijkt elke pixel: hoogstens een paar tientallen op 255 op de
    zachte rand. Die test vond meteen een fout in de 2D-weg: een toon die
    op een trage telefoon meer dan zijn band van 120 px per beeld sprong,
    liet gaten achter. Hij markeert nu ook wat de rand sinds het vorige
    beeld overstak (`vorTgR`).
  - *Geen nagebootste kaart*: zonder echte kaart (SwiftShader, llvmpipe,
    versnelling uit) tekent Chrome WebGL op de CPU, en dan wint het
    2D-canvas, dat alleen tekent wat verandert. `stipGlKan()` proeft dat
    één keer op een los canvas, met dezelfde shaders, want een canvas met
    WebGL krijgt daarna geen 2D meer. De headless browser van de tests
    heeft alleen SwiftShader; `echteKaart()` in `test/browser.js` laat die
    doorgaan, voor de test en voor `STIP=gl npm run foto`.
  - *Geen instancing*: elke punt is zes hoeken met de hele punt erbij.
    Met `drawArraysInstanced` tekende SwiftShader punt voor punt, 300 ms
    per beeld; zo is het 22 ms, en in WebGL 1 is er geen extensie nodig.
  - *Een vaste bovengrens*: de shader kent `STIP_MAX_RIMPELS` (32)
    rimpels tegelijk; meer, en de oudste vallen weg, ook op het 2D-canvas.
- **Opstarten, de maat en de kaartenlijst** (november 2026, daarna):
  wat er na de punten op de kaart nog overbleef, gemeten op 390x844 bij 3x
  met de CPU 6x vertraagd.
  - Elke grond maakte bij het laden zijn WebGL-context en shaders, vijf
    tegelijk, ook voor schermen die je nog niet ziet. Nu pas bij het eerste
    beeld (`maat()`): scripts bij het laden 340 → 135 ms, en één context
    in plaats van vijf zolang je op de titel staat.
  - `maat()` las elk beeld `getBoundingClientRect()`, en dat dwingt midden
    in een animatie de opmaak af. De maat komt nu uit een ResizeObserver,
    die ook de lus wekt als het scherm van maat verandert; alleen als er
    nog geen maat is, wordt er gemeten.
  - De lijst Gewone kaarten (tot 275 tegels) opende in ~175 ms, allemaal
    opmaak. Met `content-visibility: auto` op de tegels maakt de browser
    alleen op wat bijna in beeld is: ~120 ms. De geschatte maat is de
    inhoud van een tegel met één regel (49 px, zonder padding en rand);
    een rij met een woord op twee regels groeit 14 px als ze in beeld komt.
    De lijst wordt bij het eerste keer doorscrollen zo tot 4% langer
    (liggend, waar meer woorden afbreken), onder de rand van het beeld:
    wat je ziet springt niet.
- **Canvas terug**: een grond die 1,2 s uit beeld is, zet zijn canvas op
  0 bij 0 (`ruimOp()`, via `VELDEN` in `show()`). Drie grondcanvassen van
  1170x2532 hielden samen 37 MB vast; nu ~1 MB. Die 1,2 s is er voor de
  cirkel die over het oude scherm groeit en de oude grond nog laat zien.

Op het spelscherm en de instellingen liggen geen punten: het spelscherm
moet rustig blijven, en de instellingen zijn voor de volwassene. Op het
spelscherm is dat gemeten en niet alleen gevoeld: in een live mock-up met
punten in de ploegkleur rimpelde elke geraden kaart (de regel voor een
cirkel op een stippengrond), en een rimpel duurt 2,1 s terwijl een goede
ploeg elke 1 à 2 s tikt. In een reeks golfde de grond dus aan één stuk door
naast de kaart, en het canvas tekende elk beeld opnieuw terwijl de kaart
naar de teller vloog. Max koos de vlakke grond. Op de
titel staan ze wel, als inkt op 11% (zie "Eén taal voor een druk"); een
eerdere poging met papieren punten op papier las daar als vuil.

### De grond beweegt alleen als iets hem indrukt

Bij de audit van de hele vormtaal bewogen er op de overdracht vier dingen
uit zichzelf tegelijk: de deining, de ademende mascotte, het rondeteken dat
eindeloos zijn regel voordeed, en het knipperen. Het thema van de app is
een gedrukt bordspel waarop alleen Vos en Uil leven, dus mag alleen wat
leeft uit zichzelf bewegen. De rest beweegt als er gedrukt wordt: door een
vinger, door de klok (het aftellen, de zandloper op de titel) of door de
fanfare.

Daarom is de deining weg, op alle gronden. Een rimpel heeft nu altijd een
oorzaak die je net zag of voelde. Het rondeteken op de overdracht speelt
zijn regel twee keer voor als het scherm binnenkomt (`paintRound()` zet het
opnieuw neer) en staat daarna stil. Vergeleken in een live mock-up naast de
oude versie; Max koos deze.

### Een vol bord

De punten vervaagden naar het midden: één ellips (75% bij 60% op 45% van de
hoogte), gemaakt voor de opdrachtkaart en ongewijzigd overgenomen op de
titel en de eindstand; op het aftellen een vaste ring van 110 tot 260 px om
het midden van het scherm. Geen van die uitsparingen volgde wat er op het
scherm lag, en daarom oogde de lege plek willekeurig. Liggend was het het
duidelijkst: op de overdracht een lege band tussen kaart en knop, op het
aftellen bleven er twee stroken punten over aan de zijkanten. Bij beperkte
beweging staat de schijf op de plek van de startknop, en lag het gat naast
haar.

De uitsparing kwam uit de tijd van de deining: achter de kaart mocht niets
onrustigs bewegen. De deining is weg, en de kaart is ondoorzichtig papier;
een rimpel die eronder doorloopt verdwijnt gewoon. Drie versies naast elkaar
gezet, op echte opnames staand en liggend: de ellips, een vol bord, en een
harde uitsparing van 18 px om elk stuk. Die laatste tekent een derde rand
om elke kaart (zie "Papier heeft twee randen") en moet bij elke draai
opnieuw gemeten worden. Max koos het volle bord. Daarmee verviel ook het
vloeien van het ene masker naar het andere op het aftellen.

`stipveld()` neemt nog een `masker` (0 tot 1 per punt) als iemand later
toch een verloop wil; geen enkele grond gebruikt hem nu. Past dat ooit, dan
als rastertoon: een punt die groter wordt, niet een die vervaagt.

### Rastertoon, afgewerkt

Bij het nalopen van het volle bord, live naast elkaar gezet:

- **Rood en blauw even zichtbaar.** Papier op 16% haalde op rood 1,17:1 en
  op blauw 1,28:1: Vos had een vlakker bord dan Uil. Nu 23% op rood
  (1,27:1) en 16% op blauw (`STIP_PAPIER`); de titel van 11 naar 12% inkt
  (1,28:1). Alles blijft onder 1,3:1, dus een textuur en geen patroon.
- **Een rimpel met een dal.** Alleen de kam was te zien: punten die groeien
  en oplichten, zodat een tik een ring van kralen tekende, een los ding op
  de grond. Nu krimpen de punten ook in het dal achter de kam (tot 80% van
  hun straal), en leest de tik als een duw door het bord. Sterkte en
  snelheid zijn gelijk gebleven.
- **De stralen in de punten.** De eindstand had bleke wiggen (een svg op
  16%) over de punten heen, die eindeloos draaiden: twee texturen op
  elkaar. Nu zijn de stralen rastertoon: binnen twaalf stralen vanuit het
  midden is een punt 1,75 keer zo groot en een kwart voller. Voorgesteld
  was dat ze één keer meedraaien met de fanfare en dan stilstaan; Max wilde
  het draaien houden, binnen de punten. Ze draaien dus in 26 s rond zolang
  het scherm in beeld is: het feest is het enige dat hier uit zichzelf
  loopt. Bij gelijkspel blijft de grond papier en worden het inkten punten,
  zoals op de titel (de gouden wiggen vielen weg met de svg). Bij beperkte
  beweging staan ze stil. Sinds november 2026 draaien ze het feest lang,
  `STRAAL_FEEST` (30 s), en blijven dan staan waar ze waren: zie "Snel op
  een trage telefoon".
- **Scherp op 3x.** Het canvas stopte bij 2x, dus op de meeste telefoons van
  nu was elke punt zacht aan de rand. Nu tot 3x.

Bekeken en gehouden: de worp, de snelheid en maat van de rimpel, de ring per
tel op het aftellen, het vuurwerk, en het vlakke spelscherm.

### Punten komen en gaan vanuit de kaart

Op nul verdwenen de punten door het gat van de schijf; na een beurt
stonden ze op de overdracht er in één beeld weer. Nu komen en gaan ze als
rastertoon vanuit de kaart (`toon(x, y, weg, ms)`): een rand die vanaf het
midden van de kaart naar buiten loopt, met een band van 120 px waarin elke
punt krimpt tot niets of groeit tot zijn maat. Op nul trekken ze in 520 ms
weg terwijl de kaart omdraait, zodat het vlakke spelscherm begint waar je
keek. Na een beurt of ronde groeien ze in 700 ms terug vanuit de
opdrachtkaart terwijl de kleur volstroomt. Bij beperkte beweging staat de
eindstand er meteen.

### Elke grond verandert als cirkel

Gefilmd op drie maten (5 november, zo'n 6000 beelden per potje) veranderde
de grond op drie manieren. De worp en naar huis: een cirkel uit de knop.
Tijd om, ronde om, elke overdracht na een beurt en de eindstand: een
vervaging van `background-color`. Nog een keer: een knip, halverwege het
omdraaien van rood naar papier in één beeld. De vervagingen liepen door
tinten die het palet niet kent: blauw via grijsblauw en beige naar papier,
papier via zalmroze naar rood. "Een tint op een stromende grond mengt
kleuren buiten het palet" stond al bij de beloning; hier gebeurde het vier
keer per potje.

Nu is er één vorm. Bij tijd om en een lege stapel groeit het papier als
cirkel uit de kaart over de ploegkleur (`papierUitKaart()`: een laag
`#plVloed` onder de stukken, met `clip-path` van de halve kaart tot over de
verste hoek, 450 ms `--e-uit`). Op de overdracht en de eindstand groeit de
ploegkleur uit de kaart die daar net landt, op het canvas van die grond
(`kleurUitKaart()`, met `onthul()` van de worp), en staat daarna zonder
overgang op het scherm zelf. Nog een keer laat de grond van de worp uit
zijn knop groeien over de eindstand (`groeiUit()`, dezelfde als
`naarTitel()`). De kaart is de bron omdat daar iedereen kijkt en omdat zij
het stuk van de klok is: de kleur komt van waar de beurt gebeurde. Halftoon
als overgang (punten die groeien tot ze samenvallen) is ook bekeken: het
meest gedrukt, maar drukker, en het zou naast de rimpels staan die de
punten al gebruiken.

Een cirkel die niet af kwam (je tikte op start voor ze rond was), maakt
het veld pas af bij de volgende; `vloedNr` zorgt dat zijn kleur dan niet
alsnog op het scherm gezet wordt.

### De punten blijven de hele beurt

Het spelscherm was vlak: "goed" is een cirkel, en een cirkel op punten
rimpelt, tien keer per beurt naast de kaart. Op nul trokken de punten
daarom vanuit de kaart weg, en na de beurt groeiden ze op de overdracht
terug. Max wilde ze houden. Ze blijven nu liggen, stil: het canvas van het
aftellen (`veldCd`) blijft tot `NA_NUL` na nul staan, zodat de laatste
rimpel uitloopt, en daaronder ligt hetzelfde raster als CSS-achtergrond van
`#s-play` (`--stip`, per ploeg `STIP_PAPIER`). Een tweede canvas dat de hele
beurt meeliep, gaf in de opnames haperende beelden; een stilstaand raster
kost niets. Goed en pas rimpelen er
niet in; dat is de enige uitzondering op "een cirkel op punten rimpelt", en
om dezelfde reden als eerst het vlakke scherm. De kaart is dekkend, dus de
tekening staat nooit op punten. Het scheelt een grondwissel per beurt: van
overdracht tot tijd om ligt het spel op hetzelfde bord, en het papier van
tijd om bedekt kleur en punten in één cirkel (`#plVloed`). Op nul draagt het omdraaien en het startsein het
begin. De pauze legt de stukken weg, niet het bord: de punten blijven ook
daar.

### Op nul landt de kaart

Op nul vouwde de kaart tot een rand en stond de eerste kaart daarna in één
beeld vol: de tweede helft van het omdraaien ontbrak. `draaiOm()` liet zijn
vouw (`fill: forwards`) staan tot na `verder()`, en `landOm()` meet zijn
doel. Op elk einde is dat een ander stuk (de opdrachtkaart, de eindstand),
maar op nul is het dezelfde kaart, nog 0 breed, en dan slaat de landing
zichzelf over. Nu laat `draaiOm()` de vouw eerst los; het scherm wisselt in
dezelfde taak, dus de ongevouwen kaart komt nooit in beeld.

Afbreken knipte: de speelkaart, de balk en goed en pas waren in één beeld
weg, en twee beelden lang stond er niets. Een volledig spiegelbeeld van
start (vouwen, wegzakken, landen) gaf in de opnames een kwart seconde
zonder kaart. Nu doet afbreken alleen de eerste helft van het omdraaien
(`draaiOm()` op de speelkaart en haar stapel, 140 ms), houdt de volgende
tel tegen, en wisselt dan het scherm in dezelfde taak als de landing: één
beeld zonder kaart, het midden van de draai, zoals op nul.

Op nul werd de klokknop ook in één beeld twee keer zo breed: tijdens het
aftellen stond alleen `#cdBack`, een losse tegel met het pauzeteken. Nu
staat de klokknop er het hele aftellen, met de seconden van de beurt die
komt, en ligt `#cdBack` alleen op zijn pauzeteken (de knop zelf is zolang
`inert`). Op nul verdwijnt `#cdBack` en ligt daar hetzelfde teken.

De druk op start rimpelt op de overdracht, en de golf werd na 140 ms
afgeknipt als het aftellen verscheen. Nu neemt het canvas van het aftellen
de rimpels over die nog lopen, op dezelfde plek en met dezelfde leeftijd
(`veldCd.neem(veldHo.rimpels(), ...)`): een kopie van een paar getallen,
geen extra tekenwerk.

### Instellingen openen zonder leeg beeld

De eerste tik van de avond op het tandwiel gaf zo'n 130 ms leeg papier.
Gemeten: `Snd.unlock()` maakte de AudioContext (51 ms) en `paintSetup()`
liep twee keer (in `openSetup()` en in `show()`). Het geluid wordt nu wakker
bij het neerzetten van de vinger (`pointerdown`, vangt elke eerste tik), en
`openSetup()` tekent niet meer zelf.

### De laatste vijf tellen wiebelt de kaart

Onder vijf seconden wiebelde de kaart: schaal en een halve graad, twee keer
per seconde, los van de tik. Een druk per seconde in plaats daarvan
(`drukKaart()`, zoals het opwinden) leek op het indrukken van pas, en Max
wilde de wiebel houden. Hij is bijgeschaafd: één heen-en-weer per seconde,
zodat elke zwaai op een tik valt, symmetrisch (-0,7° en +0,7°, schaal 1,015)
met `--e-vloei`, en hij begint precies op vijf. De hittekleuren en het
tikken blijven.

### Een knop die glijdt, neemt zijn golf mee

Vier keer glijdt de gouden knop over de punten naar een nieuwe plek: van
Spelen op de titel, van Opnieuw op de eindstand en van `#cdBack` naar de
startknop van de overdracht (`rimpelDoor()`), en van die startknop naar de
schijf van het aftellen. Er was alleen de rimpel van de druk; onderweg en
bij aankomst deed de grond niets, alsof de knop boven het bord zweefde.

Bekeken in een live mock-up:

- **Een rimpel bij de landing.** Las als twee rimpels na elkaar, niet als
  één beweging. Afgewezen.
- **Een rasterschaduw** die met de knop meeschuift en bij aankomst sluit.
- **Een deuk die meeloopt**, met de knop ingedrukt tijdens de glijvlucht.
- **De golf meenemen.** Zolang de knop onderweg is, vertrekt er om de 34 ms
  een zwakke ring (0,28, tegen 1,2 voor de druk) vanaf zijn rand, waar hij
  op dat moment is. Voor de knop dringen de ringen samen, erachter waaieren
  ze uit, zoals de boeggolf van een bootje.

Max koos de golf (`golfMee()`), voorlopig. Bij beperkte beweging valt hij
weg, zoals elke rimpel. Wat in de lucht beweegt (sprongen, de vliegende
kaart, snippers) duwt de punten niet.

### Snelle tikken klonteren niet

Max vroeg of de rimpel beter kon. Gefilmd op 390x844 (de klok van
Playwright stilgezet, beeld voor beeld): een tik is scherp na 200 ms en
op 550 ms zo goed als weg, zo'n 200 px van de vinger. Dat is goed zo: Max
wil de rimpel laten uitdoven, en dat hij het merk niet haalt is geen
gemis.

Wel mis: de duw van elke rimpel telde op. Zes tikken binnen een halve
seconde (zo tikt een kind) duwden punten tot 44 px van hun plek, in
klonten. Nu duwen alle rimpels samen een punt hoogstens zo ver als één
rimpel (`STIP_DUW`, 12 px), in de shader en in `reken()`. Eén tik ziet er
precies hetzelfde uit; snel tikken geeft een woelige zee in plaats van
bulten.

`test/stip.test.js` kreeg daarvoor zes tikken op een kluitje, en bleek
sinds de context pas bij het eerste beeld komt twee keer de grafische kaart
te vergelijken: de 2D-weg kreeg haar "geen WebGL" alleen tijdens
`stipveld()`. Nu hangt dat aan het canvas zelf, en toetst de test na het
eerste beeld welk canvas welke context heeft. Een grens alleen in de
shader valt nu op.

Bekeken in een live mock-up en niet gekozen:

- **Verder.** Langzamer uitdempen, zodat de ring over het hele scherm
  loopt. Max vindt het uitdoven goed.
- **Drukken en loslaten.** De punten onder de vinger zakken in zolang je
  drukt, de ring vertrekt bij het loslaten. Dan wacht de ring (en de plop)
  op de vinger, en een snelle tik toont de deuk nauwelijks.
- **Een spoor.** Een vinger die over de punten sleept, trekt zwakke ringen
  mee zoals `golfMee()`. Een nieuw speeltje op het bord.
- **Krachtiger.** Een tik op 1,4: dan overstemt hij de ring van de
  startknop (1,2), die de grotere gebeurtenis is.

## Het titelscherm heeft twee dingen

Het merk en de knop. Vos en Uil stonden eerst klein naast de knop, op de
hoogte van zijn onderkant: drie losse dingen op een rij, met veel lege ruimte
boven en onder. Vergeleken zijn vier versies: zo, een waaier van drie
speelkaarten achter het merk, de mascottes bovenop het merk, en een rode en
een blauwe strook onderaan. De waaier vertelde het meest (plaatjes raden),
maar maakte het scherm vol; de stroken zetten de ploegkleur neer voor er
geloot is. Gekozen is de eenvoudigste: Vos en Uil zitten op de bovenrand van
het merk, als één logo, en daaronder alleen de knop.

Ze zijn kinderen van `.wordmark`, zodat ze meedraaien en meelanden, en staan
net boven de rand: hun inktlijn op de inkt van de plaat zou verdwijnen. Ze
zijn zo groot als een letter van de titel (`--gluur`), een beetje naar
binnen en elk een kant op gekanteld. Bij binnenkomst komen ze één na één van
achter de rand omhoog kijken (`gluurOp`); de plaat ligt over hen heen,
zodat ze er echt achter vandaan komen.

**Ze mochten niet schokken.** Op een telefoon trilden ze een beetje, om drie
redenen. Ze werden aan de rand geknipt, en die knip schoof mee met de
tekening: `clip-path` en `transform` in één keyframe, maar alleen de
transform loopt op de grafische kaart, dus de rand liep een paar beelden
achter. Nu is er geen knip meer (zie hieronder). Ten tweede overschreef de
sprong bij aantikken (Web Animations op `transform`) de adem (een CSS-animatie
op dezelfde `transform`): bij het eind sprong de schaal van 1 terug naar
waar de adem net was, tot 6% in één beeld. Nu heeft elke beweging haar eigen
eigenschap: `rotate` de kanteling, `translate` het opkomen, `scale` de adem
(`gluurAdem`), en `transform` blijft voor `mascotte()`. Ten derde ademden ze
om hun onderkant, die onder de rand zit; dan schoof het stuk op de rand op
en neer. Alles draait nu om het punt waar de tekening de rand raakt (76%).

De adem zit op het vak om de tekening (`.gluur`, op de overdracht en de
eindstand `.head`), niet op de svg. Chrome laat een svg met een eigen
`rotate` of `translate` niet door de grafische kaart bewegen
(`compositeFailed`, reden "SVG met losse transform-eigenschap"). Dan tekende
de hoofddraad zolang de titel openstond elk beeld opnieuw, en zonder
grafische kaart voor het canvas kopieerde hij daarbij elk beeld het hele
stippenvlak: op 2560x1440 8 ms per beeld, terwijl er niets gebeurde. Het
vak ademt om de rand van de plaat; omdat de svg om hetzelfde punt draait,
ziet het er hetzelfde uit. Nu tekent de hoofddraad in rust op de titel en de
overdracht niets.

Aantikken is een hoge wip met het blije gezicht, geen juich: de salto werd
door de rand doorsneden, en wie achter een rand gluurt draait daar niet rond.

Ze zakken een kwart achter de rand (`--zak`) en blijven daar. Eerst stonden
ze er in rust bovenop, met hun onderkant net boven de plaat: dan gluurde er
niemand, en balanceerde de vos op de punt van zijn snuit, wat kleiner en
wankeler oogde dan de uil die op zijn ronde onderkant stond. Nu is de rand
van de plaat hun onderkant.

**Ze zitten achter het stuk, ze worden niet geknipt.** Dat geldt voor het
merk, de opdrachtkaart en de eindkaart. Het vlak van zo'n stuk ligt op
`::before` met `z-index: -1`, de dieren op `-2`, de inhoud erboven, in een
eigen stapelcontext (`isolation: isolate`). Eerst werden de dieren met
`clip-path` op de rand afgesneden, met een strook inkt over de snede: 3 px
diep onder een strook van 4 px op het merk. De browser rondt een knip en een
vlak elk apart af op schermpixels, zeker op een gedraaide plaat met een dier
dat beweegt, en die ene pixel speling was dan op: op 1910x926 stond onder de
uil, ín de plaat, een blauw lijntje over zijn hele breedte, en onder de vos
een paar lichte puntjes. Lag de knip precies op de rand, dan scheen er juist
papier door. Met één rand kan geen van beide: wat onder de rand steekt, is
altijd bedekt, hoe er ook afgerond wordt. Voorwaarde is dat niets tussen het
stuk en het dier een eigen stapelcontext opent (`transform`, `scale`,
`z-index`), anders komt het dier vóór het stuk te liggen; daarom draait bij
het omdraaien alleen de kaart, niet ook nog de stand erin.

Het merk krijgt een marge bovenaan zo hoog als de mascottes, zodat de groep
als geheel in het midden staat en op 320x568 niet tegen het tandwiel komt.

### De doos komt gedrukt binnen, en de dieren spelen

Max vroeg om een beter titelscherm, en of de dieren ook een rimpel moeten
geven. Frame voor frame gefilmd naast een prototype in de echte app; hij koos
deze vier, binnen de regel van twee dingen.

- **Geen `screenIn`.** Bij openen en terug van de instellingen vervaagde de
  hele titel: de eerste beelden stonden de zwarte plaat en de gouden knop
  grijs en doorschijnend. Nu staat de doos er vanaf het eerste beeld, en
  schuiven merk en knop alleen op hun plek (`markIn`, `goIn`).
- **De punten op 11%.** Op 7% las de titel op armlengte als kaal beige, en
  gaf een tik op de grond een rimpel die je nauwelijks zag.
- **Ze antwoorden elkaar.** Wie Vos aantikt, laat hem wippen; 230 ms later
  wipt Uil kleiner terug, ook met een blij gezicht (en andersom).
- **Een getikte wip rimpelt.** Een rimpel betekent in deze app "er drukte
  iets op het bord". Een wip die een vinger begon, landt op de rand van het
  merk en drukt het bord in: `wipOpRand()` stuurt op de klets (265 ms, 78%
  van de wip) een rimpel vanaf onder de voeten, sterkte 0,7 voor de getikte
  en 0,45 voor het antwoord, kleiner dan een knop (1,2). Wat de dieren uit
  zichzelf doen -- opkomen, ademen, knipperen, juichen op de eindstand --
  rimpelt niet: dan ging de grond weer deinen, en die is er met opzet uit.

Niet gedaan: een derde ding (verder spelen, een ploegkeuze, tekst) en een
knop die uit zichzelf klopt. Alleen de vinger, de klok en de dieren laten
iets bewegen.

### Je vinger draait de zandloper

Max vroeg of een tik op het merk ook iets moet doen. De plaat was het enige
dode vlak op het scherm: een tik ernaast rimpelt de punten, een tik erop
deed niets, en voor een kind leest het grootste ding op het scherm dan als
kapot. Drie versies naast elkaar in een prototype: niets (zoals het was), de
zandloper draait om, en Vos en Uil wippen allebei. Gekozen is de zandloper.

- **De plaat blijft stil.** In deze app zegt een vlak dat onder je vinger
  inzakt "ik ben een knop", en de plaat is er geen. Alleen de zandloper erin
  beweegt.
- **De klok draait, en jij draait haar.** Alleen de vinger, de klok en de
  dieren laten iets bewegen; de zandloper is de klok. Ze draait al om de
  negen seconden uit zichzelf om; een tik doet die draai meteen, sneller en
  met vering (`draaiGlas()`, --t-groot, --e-los), en zet de wachttijd van de
  klok terug op nul, zodat er niet vlak daarna nog een draai volgt.
- **Vanaf waar ze staat.** Een tik midden in een draai, of in een vorige
  tik, draait verder vanaf die stand naar de volgende halve draai (minstens
  een kwart verder). De tik draait op `rotate`, de klok op `transform`, zodat
  ze elkaar niet overschrijven; het silhouet is puntsymmetrisch, dus na elke
  halve draai valt `rotate` weg zonder dat je iets ziet springen.
- **Geen rimpel en geen geluid.** Een rimpel betekent dat er iets op het bord
  drukte; de zandloper draait in de plaat en raakt de punten niet. Elke
  klank heeft al een betekenis.

Niet gedaan: de plaat laten inzakken (een knop die niets doet), het spel
laten starten (twee knoppen voor één ding, en een kind dat de telefoon
pakt start per ongeluk), de instellingen openen (die zijn voor de
volwassene, achter het tandwiel), en beide dieren laten wippen (dat doet een
tik op een dier al).

### Ze kijken naar je vinger

De punten rimpelden onder je vinger, en de enige twee levende dingen op het
bord keken er stokstijf overheen. Nu volgen de ogen van Vos en Uil je
vinger (of de muis), op elk scherm waar ze op een rand zitten, en kijken ze
`KIJK_NA` na het loslaten weer voor zich. Het is leven, het zevende
werkwoord: alleen de ogen bewegen, zonder geluid, trilling of rimpel.

De pupillen staan in het symbool in één groep (`.oog`), die op `translate`
schuift met twee eigenschappen van de svg eromheen (`--kijk-x`,
`--kijk-y`): die erven door `<use>` heen. Uil kijkt 6,5 ver, net binnen het
wit; Vos 5 opzij en 3,5 op en neer, anders raakt zijn oog de snuit. Een dicht,
lachend of geschrokken gezicht heeft geen `.oog` en kijkt dus niet mee.

### De handtekening zit in de punten

Max wilde zijn naam op het titelscherm, klein, onderaan. Vergeleken zijn
drie versies in de punten: grotere en vollere punten, weggelaten punten,
en punten die alleen in een rimpel opzwellen. Gekozen is de eerste. Ze is
gemaakt van wat het bord al is (toon uit het raster, regel 1), je leest
haar als je kijkt, en een rimpel duwt de letters mee zoals elke punt.
Weggelaten punten lezen in rust als een drukfout; alleen in de rimpel vindt
niemand haar. Een geschreven naam viel af: het enige woord op een scherm
zonder woorden.

`merkMax()` zet MAX in een letter van vijf bij vijf punten op het raster
van 12 px, de onderste rij 36 px boven de rand, in het midden. Liggend is
onder de knop geen 60 px vrij, dus staat ze daar rechtsonder. Een punt van
de handtekening is 1,6 keer zo groot en 1,4 keer zo vol (`opt.merk` in
`stipveld()`); dat geldt ook als de worp de punten papier maakt.

## Elke kaart draait om

Tussen twee beurten stond een harde knip: de gestempelde kaart bleef een
adem staan, en dan werd in één beeld het hele scherm verwisseld voor de
opdrachtkaart, die bijna op dezelfde plek ligt. Bij een rondewissel net zo,
en de eindstand kwam zelfs binnen via `screenIn` op leeg papier, zodat
alles even verbleekt stond. Frame voor frame gefilmd; Max koos deze versie.

Nu draait de kaart om. `draaiOm()` maakt de gestempelde kaart smal tot een
rand (`OMDRAAI`, 140 ms, `--e-weg`); `landOm()` laat op dezelfde plek de
achterkant breed worden (180 ms, `--e-uit`), vanaf de maat van de
speelkaart: de opdracht voor de volgende ploeg, de volgende ronde, of de
eindstand. Plat, zonder perspectief, zoals een kaart op tafel omgaan
eruitziet als je erboven hangt. De kleur stroomt intussen zoals ze deed.
Eén beweging voor alle drie de eindes, en de kaart waar het kind naar keek,
is de kaart die zegt wat er nu komt.

- Het spel wacht die eerste helft af: `turnEnd()` en `endRound()` doen hun
  werk in de terugroep van `draaiOm()`, en kijken daar opnieuw of het
  spelscherm er nog is. De staat verandert pas daarna, dus wie in die
  140 ms wegveegt, wordt bewaard zoals tijdens de adem.
- `#s-winner` heeft daarom geen `screenIn` meer en laat zijn grond stromen
  zoals de overdracht (`--wn-grond` eerst papier, twee beelden later de
  winnaar). Bij gelijkspel blijft het papier.
- Bij beperkte beweging gebeurt alles meteen.
- Bij Nog een keer blijft de eindstand onder de groeiende cirkel staan
  (`groeiUit()`). Haar kaart vouwt pas weer open als die cirkel rond is;
  meteen terugzetten liet de volle kaart een beeld lang terugkomen.

## Pauze legt het spel weg en draait de kaart om, zonder sluier

### Het spel gaat van het bord

Max: na de start was de pauze "niet duidelijk", ook zonder de dubbele
huisjes. De grond bleef vol rood, goed en pas lagen er ingedrukt bij, en van
een afstand zag het scherm eruit als een beurt die liep. In zeven rondes
mockups (`pauze/pauze-staat.html` in de projectmap) is geprobeerd:

- **Donkerder.** Rasterpunten van inkt over de grond (Max: "zwart is niet
  mooi"), fijne inktpunten (nog steeds zwart op rood), en een vlak donkere
  inkt (een nieuwe kleur per ploeg, en die zakt naar bruin en marine).
- **Lichter.** Papieren punten op rood (bleek, maar druk), en de grond naar
  `--paper-2` met het rood als punten. Het rustigst, maar het bleef "niet
  duidelijk".
- **Papier.** De ploegkleur wijkt voor ingedrukt papier met de inktpunten
  van de titel. Dat las goed als pauze, maar het lijkt op twee dingen die
  iets anders betekenen: de titel (thuis) en het einde van een beurt (de
  kleur trekt weg). Midden in een beurt zei het "dit is voorbij".
- **Tekens.** Een zandloper op zijn zij, een groot pauzeteken op de kaart,
  Vos en Uil slapend op de rand. Allemaal een tweede teken voor iets wat het
  bord al zegt; de dieren brachten vooral beweging, en liggend is er boven
  de kaart geen plek.

Wat het duidelijk maakte, was niet de grond maar de vorm: het spel gaat
van het bord. `legSpelWeg()` laat goed en pas achter de onderrand zakken
en de mascotte en het rondeteken in de balk boven de rand wegschuiven, op
`translate` met Web Animations (`transform` is van het indrukken), in
`KAART_GROEI` met `--e-weg`; `legSpelTerug()` brengt ze met `--e-uit`
terug. De stapel onder de kaart verdwijnt (`#s-play.pauze .cardslot
.under`). Wat overblijft is een leeg bord in de ploegkleur, de ingedrukte
klokknop (het pauzeteken, en wat je indrukte) en één omgedraaide kaart. De
grond blijft zeggen wie er speelt, dus de kaart hoeft dat niet. Bij beperkte
beweging verbergt `.pauze` de stukken meteen.

Op de kaart staat wat je nodig hebt om verder te gaan: de regel van deze
ronde, groot in het midden (een pictogram in een hoek leek op een knop), en
de gouden knop eronder. Het huisje staat rechtsboven. De stand is weg: hij
hoort op de overdracht, en midden in een beurt helpt hij niet.

### Geen sluier

Achter de omgedraaide kaart lag eerst nog een sluier van 82% inkt over het
hele scherm. Op de ploegkleur gaf dat bruin (op rood) en marine (op blauw):
twee kleuren buiten het palet, op een scherm waar de kaart de pauze al
zegt. Nu is er geen sluier; de klokknop blijft ingedrukt (`.neer`, lijst
`PAUZE_NEER`) en veert bij verder terug. Het losse paneel (de kaart is te
klein, liggend op 568 bij 320) houdt de sluier: daar
dekt geen kaart iets af.

Het pauzepaneel lag als tweede vel papier midden op de kaart. Haar randen en
haar gouden band staken eromheen uit, en op 320 bij 568 vielen de twee bijna
samen, zodat het op een misdruk leek: drie randen waar er twee horen. Liggend
was het woord onder de tekening door de sluier van 82% nog te lezen, dus wie
pauzeerde kon spieken. Op het paneel stond een vierkante wijzerplaat, een
kleine kopie van de band die er pal achter lag, en twee pauzebalken naast
de pauzetegel die rechtsboven al staat. Drie versies in de echte app
gefotografeerd; Max koos deze.

Nu draait pauze de kaart om, met dezelfde twee helften als elk einde:
`draaiPauze()` maakt de kaart smal (`OMDRAAI`) en laat het paneel op
dezelfde plek breed worden (180 ms, `--e-uit`). Het paneel ligt op de
gemeten plek van de kaart (`legPaneel()`, `--kx/--ky/--kw/--kh`), met
dezelfde contour en schaduw, en zijn rand is een kopie van haar band: pad,
`viewBox`, streepjes en `data-time` worden overgenomen, dus ook de dikkere
band en het warme papier onder vijf tellen. Erop: de ronde en de twee
deuren. Verder draait de kaart weer om, met beide helften: de achterkant
wordt smal tot een rand (`closePause()`, `OMDRAAI`), dan wordt de kaart op
haar plek weer breed (`kaartBoven()`). Een paneel dat in één beeld verdwijnt
en alleen de kaart die openvouwt was een half omdraaien. Pas na de eerste
helft gaat het paneel dicht en loopt de klok; het losse paneel en beperkte
beweging sluiten meteen.

- **De maat komt uit de opmaak.** De kaart staat tijdens de pauze op
  `scaleX(0)`, dus `legPaneel()` neemt `offsetWidth`/`offsetHeight` en
  alleen het midden uit `getBoundingClientRect()`. Draaien met het paneel
  open legt het opnieuw (via `remeasure()`).
- **De haast gaat eraf.** `.cardslot.hurry` wiebelt de kaart in de laatste
  vijf tellen; onder een paneel dat precies op haar past, staken de hoeken
  dan om de beurt uit. `openPause()` haalt de klasse weg, `runClock()` zet
  hem bij verder terug.
- **Past het niet, dan een los paneel.** Liggend op 568 bij 320 is de kaart
  nog geen 60 px; dan meet `legPaneel()` overloop en valt terug op het
  paneel in het midden.
- **Op de overdracht is er geen pauze.** Daar loopt geen klok, en het
  huisje in de hoek is zelf de uitgang (zie "Het huisje op de overdracht is
  zelf de uitgang").

Wat er op de achterkant staat. Eerst lagen de stand en de twee deuren klein
in het midden van een grote kaart: leeg, zei Max, en het huisje (een
vierkant van 68) naast "verder" (een gouden cirkel van 112) stond scheef:
twee vormen, twee maten en twee gewichten op één regel. Drie versies in de
echte app gefotografeerd; Max koos deze:

- **Het huisje in de hoek rechtsboven**, waar elke uitgang in de app staat.
  Het blijft de knop die je vasthoudt. "Verder" staat alleen in het midden,
  groter, en heeft niets naast zich om tegen af te wegen.
- **Het rondeteken boven "verder"** (`#pauseRonde`, via `paintRound(...,
  "teken")`, 28 `cqmin`). Na een pauze is de regel van de ronde het eerste
  wat je kwijt bent, en de balk is dan weg. Dat vult de kaart met iets wat
  je nodig hebt, in plaats van alles groter te maken. De stand stond hier
  eerst ook, bovenaan op één regel met het huisje; die is weg (zie "Het spel
  gaat van het bord").
- **Alles in `cqmin`**: het paneel is een container (`container-type:
  size`), dus de maten volgen de kaart, en liggend en op 320 bij 568 blijft
  alles binnen de band. De rijen zijn `auto 1fr auto auto 1fr`: rondeteken
  en "verder" staan samen in het midden van wat er onder het huisje
  overblijft.
- Het losse paneel (de kaart is te klein) houdt de deuren naast elkaar,
  met het rondeteken erboven.
- Bij beperkte beweging draait er niets; het paneel ligt er meteen.

## Vertrekken mag, als er niets achter wacht

De ladder in `index.html` zegt "geen vertrekanimaties", en de reden erbij is
scherper dan de regel: *"een uitloop houdt het volgende scherm tegen, en dat
wachten voel je in een spel dat je doorgeeft."* Lees die reden, niet alleen
de regel. Er zijn twee plekken waar geen volgend scherm staat te wachten, en
daar mag het dus wel.

De eerste is de startknop van de overdracht: na zijn tik zakt hij achter
de onderrand weg terwijl de opdrachtkaart omdraait. Er staat geen scherm
achter te wachten; het aftellen begint pas als de kaart op haar rand staat,
en die eerste helft van het omdraaien duurt toch al `OMDRAAI`. De tweede is
de sluier van het losse pauzepaneel. Het
spelscherm is nooit weggeweest -- het ligt eronder, met dezelfde kaart -- en
`closePause()` zet de klok meteen weer aan. Alleen de pixels blijven nog
0,18 s hangen. Zonder dat was hervatten de laatste harde knip in de app: één
beeld paneel, het volgende beeld kaart met een lopende klok, terwijl je nog
naar de knop keek die je net indrukte.

Drie dingen die daaraan vastzitten:

- **`hidden` gaat meteen aan.** `paused()` leest hem, en de klok, Escape en
  de tik naast het paneel hangen daaraan. De uitloop is daarom een klasse
  (`.uit`) die met een specifieker selector van
  `[hidden] { display: none !important }` wint, plus een `@media`-regel
  eronder die bij beperkte beweging weer `display: none` zet. Gemeten: 1,00
  - 0,95 - 0,81 - 0,62 - 0,39 - 0,12 en weg op 210 ms; bij beperkte beweging
  vanaf het eerste beeld weg.
- **`inert` pas ná het verzetten van de focus**, anders belandt de focus op
  de body in plaats van op de knop waar je vandaan kwam.
- **Alleen bij hervatten, niet bij stoppen.** De stopknop gaat naar de
  titel, die als cirkel over de sluier groeit (zie "Naar huis groeit uit de
  knop"). `openPause()` kapt een lopende uitloop af, anders gaat het paneel
  open in een sluier die nog aan het oplossen is.
- **Alleen de sluier vervaagt, het paneel niet.** De achtergrond stond op
  het overlay zelf, dus het paneel vervaagde mee en de kaart schemerde
  erdoor: de laatste doorkijk in de app. Nu is de sluier een eigen laag
  (`.overlay::before`); het paneel staat er bij openen meteen dekkend (en
  schaalt in), en is bij hervatten meteen weg.

De derde is de kopie van de kaart (`kaartSpook()`): de volgende kaart ligt
er vanaf het eerste beeld al onder. Die kopie blijft dekkend. Eerst vervaagde
ze terwijl ze bewoog, en dan lagen twee tekeningen over elkaar (een appel
door een paraplu, "APPEL" door "PARAPLU"); in slowmotion las het als vuil.
Bij goed vliegt ze dekkend naar de teller (zie "Eén label voor wat er bij
komt"). Bij pas gaat ze onderop, zoals met een echte stapel: eerst schuift
ze bóven de stapel een flink stuk omlaag (`PAS_OMLAAG`, 42% van de kaart,
een kleine draai), halverwege duikt ze achter de stapel (de `z-index` zit
in dezelfde animatie) en schuift ze er onderdoor terug in, in `PAS_MS`
(300 ms). De nieuwe kaart en de klokband bewegen niet.

Daarvoor zijn twee versies geprobeerd. Een kopie die alleen bóven de
nieuwe kaart naar beneden zakte, zei het omgekeerde van wat er gebeurt:
weg, niet onderop. Daarna begon ze achter de stapel, vóór de randen in
`.cardslot`, en piepte ze even onder de onderrand uit, terwijl de nieuwe
kaart 14 px van onder kwam (`.card.tuck`). Op een tiende van de snelheid
gefilmd verdween de overgeslagen kaart in één beeld; het piepen was een
paar pixels tussen de randen van de stapel, en wat je wél zag was de
nieuwe kaart met de klokband die zakte en terugkwam. Uit een mock-up met
nu, onderop, en dieper piepen koos Max onderop: je ziet welke kaart
weggaat, dat ze onder de stapel gaat (dus terugkomt), en ze gaat omlaag
waar goed omhoog gaat.

Terugnemen (`kaartTerug()`) is geraden achterstevoren: de kaart komt uit de
teller terug naar haar plek, en de kaart die er lag schuift onder de
stapel. Eerst werd ze opnieuw gedeeld zoals elke nieuwe kaart, en dan zag
je niet dat dít de kaart was die je net had weggegeven.

Twee meer, om dezelfde reden. De eerste helft van het omdraaien
(`draaiOm()`, `draaiWeg()`): het spel wacht die 140 ms af, maar er staat geen scherm te
wachten, alleen de achterkant van dezelfde kaart. En het scherm dat je
verlaat als je naar huis gaat (`naarTitel()`): het blijft liggen terwijl de
titel eroverheen groeit, en is weg als de cirkel rond is.

Wat er níet bij komt: een aftelling bij hervatten. Die is geopperd -- de
klok begint immers op de tik -- maar het aftellen bestaat om een strijkende
vinger tijdens het doorgeven op te vangen, en bij hervatten gaat het toestel
niet van hand. Je hebt het paneel zelf opengedaan en de stilstaande
band staat op de achterkant van de kaart; je weet waar je staat.

## Eén pen voor tekening en mascotte

Vos en Uil zijn vlakke kleur in een dikke inktlijn, zoals een sticker of een
zeefdruk, en de rest van de app is met dezelfde pen getekend: de kaartrand,
de tegels, de knoppen. Het teken op de kaart kwam van ergens anders: de
emoji van het toestel, met verloop, glans en schaduw en zonder lijn. Op het
spelscherm is dat het grootste ding in beeld, dus het zette de toon.

Daarom krijgt het teken de inktlijn, als contour om zijn silhouet. 4 px, de
dikte van de kaartrand; op de kleine plaatjes van `#kijk` 2 px.

**Eén keer getekend, niet elk beeld.** De lijn was eerst een CSS-filter: vier
schaduwen zonder vervaging, elk 4 px één kant op. Twee dingen gingen daarmee
mis. Na elkaar gezet legt elke schaduw een kopie van wat er al lag, dus dat
waren negen kopieën op een rooster van 4 px. Waar het teken dunner is dan
4 px (de poten van de spin, de spaken, de krabbenpoten, een eigen tekening
met een dunne lijn) vielen er gaten tussen de kopieën, en de lijn kreeg
trapjes en rafels; een ronde punt werd een vierkant met een hap eruit, en
schuin was de lijn 5,7 px in plaats van 4. En het filter rekende bij elk
beeld opnieuw: de klokband tekent de kaart zestig keer per seconde. Acht
schaduwen (een achthoek zonder gaten) haalden in Chromium zonder GPU geen 60
beelden meer: de mediaan van een beeld ging van 17 naar 50 ms.

Nu tekent `Pen` het teken één keer op een canvas, op schermpixels, met
kopieën op twee ringen eromheen (de hele lijn en de halve, hoogstens twee
schermpixels uit elkaar), alles in inkt en het teken erbovenop: een ronde
lijn van gelijke dikte. De kaart hangt dat canvas op; het filter is weg.
Gemeten over tien keer goed of pas: rasterwerk van 2,1 s naar 0,18 s, elk
beeld 16,7 ms. Een teken kost 6 ms (zonder GPU; een telefoon tekent een
canvas op de GPU) en gebeurt op een rustig moment voor de volgende kaart
(`penVooruit()`, `G.pile[0]` is altijd de volgende), zodat goed en pas
alleen een klaar beeld ophangen (0,1 tot 0,5 ms). De laatste zes blijven
bewaard, voor terugnemen.

Wat erbij hoort: het canvas beslaat precies het vak van de tekst (breedte
van het teken, hoogte van de regel, de basislijn zoals de browser haar zet:
in het midden van de regel naar de maten van de eerste letter), met een
rand in een negatieve marge; de kaart staat dus op dezelfde plek. Het
canvas is in `em`, zodat het meeschaalt tot `remeasure()` het op de nieuwe
maat opnieuw tekent. De emoji staat er onzichtbaar bij als tekst (`.vh`),
voor wie voorleest. `kaartSpook()` kopieert het canvas, want een kloon van
een canvas is leeg. Een tekening krijgt de pen zodra haar beeld er is.

Over alle 275 kaarten bekeken op Noto: de tekening blijft zichzelf, alleen
zachte gloed (de kaarsjes op de taart, de straal van de douche) wordt een
donkere vlek, en losse sterretjes krijgen elk een eigen randje. Dat is
klein genoeg om te laten.

Een SVG-filter met `feMorphology` gaf hetzelfde beeld, maar `filter: url()`
op HTML is in Safari niet te vertrouwen, en het rekent net zo goed elk beeld.

**De tekens zijn vectoren.** De emoji van een Android-telefoon is een
plaatje van 136 px. Op een telefoon met 3 pixels per punt tekent de kaart
hem op 700 schermpixels, vijf keer uitgerekt, en dan is alles wazig: de
randen van het teken en de inktlijn die de pen ervan afleidt, naast een
kaartrand en een woord die wel scherp zijn. Het canvas was niet te klein;
de bron was het. Verscherpen helpt een rand, maar maakt geen snorhaar die er
niet in zit.

Daarom zit Noto Color Emoji als vectorletter (COLRv1) in de app, alleen de
275 emoji uit `DECKS`: 247 kB, "Kaartbeeld", gemaakt door `tools/emoji.py`.
Het zijn de vlakke tekeningen van Noto, dichter bij de vlakke inkten van het
bord dan de glanzende die nieuwe telefoons zelf hebben, en op elk toestel
dezelfde. Een teken tekenen kost evenveel als eerst (mediaan 119 tegen
123 ms met de CPU vier keer vertraagd en zonder grafische kaart). De prijs
is de download: 462 kB in plaats van 214 kB (gzip), eens per release.

- Een canvas wacht niet op een letter. `haalKaartbeeld()` vraagt hem na de
  start, en wat dan al getekend is, tekent de pen over.
- Safari tekent COLRv1 niet en slaat de letter over door `tech()`; daar
  blijft de emoji van het toestel (Apple, 160 px).
- De letter staat op elke plek waar een kaart staat (`--font-teken`), ook
  klein, zodat een kaart in de lijst hetzelfde beeld heeft als in het spel.
- Een nieuwe emoji in `DECKS` vraagt een nieuwe letter; `deck.test.js` valt
  om als dat vergeten is.

**Niet vlakker maken.** Een filter dat de emoji tot een paar tinten
terugbrengt, maakt ze echt vlak als de mascottes, maar gezichten worden
modder en elke emoji-set breekt anders. Dezelfde les als bij de
manifest-screenshots (zie "App-pictogram en installeerbaarheid"). Zelf 275
kaarten tekenen is het meest consequent en kost een veelvoud aan bytes.

**De lijn van de mascotte.** Die stond als 5 van de 100 in het symbool,
dus hij schaalde mee: 4 px op de titel, 2,4 px in de balk, 1,3 px voor de
kleine Vos in de stand op de overdracht, een haarlijn op een kaart met een
rand van 4 px. De kleine tekens hadden hetzelfde: de rondetekens op de
eindstand (16 px, 1,1 px lijn) en het kaartenteken op de overdracht (18 px,
1,6 px) lazen als grijs potlood naast gedrukte inkt.

Nu zet `penLijn()` met een `ResizeObserver` op elke svg `--pen`: hoeveel
eenheden 2,3 px op het scherm zijn. Elke lijn in die symbolen neemt het
grootste van haar eigen dikte en `--pen`, met een plafond zodat een kleine
kop niet dichtloopt: `max(5px, min(var(--pen, 0px), 10px))` voor de
mascottes, 7 en 12 voor de rondetekens. Op de
titel en de grote schijf verandert er dus niets. Een waarnemer omdat de
maat aan schermstand en scherm hangt, en een verborgen scherm nul meet.
Vaste svg's in de opmaak worden bij het opstarten aangemeld, de rest via
`svgUse()`.

Op de eindstand stonden de drie rondes bovendien op 55%: dat vervagen zegt
"dit is niet de ronde van nu", en na het laatste potje is geen ronde meer
nu. Daar staan ze in volle inkt.

## Beloning

De momenten die een kind onthoudt -- een kaart geraden, de bel, de stapel
leeg, de winnaar -- kregen alleen geluid. Nu reageren ook de mascottes, met
Web Animations en overgeslagen bij beperkte beweging: `mascotte(el, soort)`
laat ze wippen (elke geraden kaart, hoger in een reeks), juichen (stapel
leeg, aantikken op de titel) of schrikken (tijd om).

Bij juichen en schrikken wisselt ook het gezicht: elk dier heeft een blije
(ogen als boogjes) en een geschrokken versie (`#m-vos-blij`,
`#m-uil-schrik`, ...). De kop staat één keer getekend (`#m-vos-kop`,
`#m-uil-kop`); de varianten tekenen alleen andere ogen erop. Het gezicht
gaat terug zodra de beweging uit is, en zonder beweging wisselt het niet:
een gezicht zonder sprong eromheen leest als een fout. Op de eindstand lacht
wie won, de hele tijd.

**Rek en klets.** De sprongen waren een stijve verschuiving met een gelijke
schaal. Nu rekt de mascotte uit bij het opspringen en wordt ze plat bij de
landing, zoals een stuiterbal, en draait ze bij juichen één keer rond in de
lucht (om haar midden, niet om haar voeten). Dat is het verschil tussen een
plaatje dat beweegt en een dier dat springt. Rek en klets gebeuren wel op de
voeten: plat drukken om het midden tilde de voeten bij de landing van de
grond, en dan zweefde ze net als ze moest neerkomen. Daarom schuift juich bij
elke vorm zoveel omlaag als de voeten opkomen.

**Knipperen en glans.** Elke mascotte in beeld met het gewone gezicht doet om
de drie à zes tellen even haar ogen dicht (`#m-vos-dicht`, `#m-uil-dicht`),
elk op een eigen moment en soms twee keer kort. De ogen kregen een klein
papieren glansje. Allebei kosten ze bijna niets en maken ze van een teken een
figuurtje dat kijkt. Een blij of geschrokken gezicht laat het knipperen met
rust.

**Nee bij overslaan.** Overslaan deed niets met de mascotte. Nu schudt ze kort
nee met de ogen dicht: klein, want overslaan is geen fout. Een sip gezicht
voor wie verliest is bekeken en weggelaten: aan het eind van een potje met
kleuters juicht iedereen mee.

**Tijd om drukt de knoppen in.** Goed en pas gingen bij tijd om en bij een
lege stapel naar 38% dekking. Op een grond die tegelijk van ploegkleur naar
papier stroomt gaf dat een halve seconde kleuren die nergens in het palet
staan (een bruine vinkknop op een roze grond), en daarna bleke spookknoppen.
Nu drukt het stempel ze in: 120 ms na de klap zakken ze hun schaduw in, met
de beweging van een vinger, en blijven ze op `--paper-2` liggen. "Kan niet
meer" is een vorm, geen tint, zoals bij stoppen. De buit groeide tegelijk tot
125% over het rondeteken heen, en dekte het op 320 px half af; nu springt de
tegel twee keer op haar eigen plek. Een groter groen vak zou boven en onder
uit zijn tegel steken.

**Pas die niet meer kan, ligt ook ingedrukt.** Bij de laatste kaart stond
pas nog op 38% dekking: papier op de ploegkleur werd roze of staalblauw.
Na een lege stapel hield hij die stand bovendien het hele aftellen van de
volgende beurt, terwijl hij na tijd om gewoon ingedrukt lag. Nu zakt hij in
en blijft hij dekkend op `--paper-2` liggen, met de streep erdoor: "niet
meer". In het aftellen ligt er nog geen kaart en geen streep: "nog niet",
net als goed. Het indrukken gaat op `translate`, zodat `nudge()` hem op zijn
ingedrukte plek schudt.

De streep snijdt door de pijlen, met eronder een rand in `--paper-2`, de
kleur van de knop. Zonder die rand liep de zwarte streep over in de zwarte
pijlen en bleef er alleen een staart rechtsonder over: dat las als een
muispijl.

**De stapel draait mee om.** Bij tijd om werd de kaart smal boven een volle
stapel die bleef liggen, en dan las het omdraaien als wegschuiven. Nu
draaien de kaarten eronder mee (`draaiOm()`, op `scale`, want `transform`
draagt hun scheve stand).

**De lege stapel is leeg papier.** Bij de laatste geraden kaart vloog de
kopie naar de teller, maar de kaart zelf bleef met hetzelfde teken en woord
liggen: de kaart stond er twee keer, en het vinkje viel op een kaart die al
weg was. Nu verdwijnen teken en woord onder `#s-play.leeg`, zoals er ook
niets meer onder de kaart ligt, en valt het stempel op leeg papier. Bij tijd
om blijft het woord wel liggen: die kaart gaat terug op de stapel.

De oorpluimen van de uil liggen achter de kop, niet erop: getekend over de
cirkel liep er een zwarte lijn door zijn hoofd waar elke pluim begon.

## De eindstand telt niet, ze noemt

Het winnaarsscherm hield de fiches nog even -- het was "verder leeg", dus
daar was ruimte. Dat klopte niet meer: bij 42 tegen 20 stond er een raster
van negen rijen bolletjes dat een derde van het scherm vulde, en hetzelfde
getal stond er vier keer (de stapel, de drie rondes, het totaal, en de kroon
zei allang wie won). Nergens in de app ligt dus nog één bolletje per punt.

Er is niets voor in de plaats gekomen. Geen kolom, geen balk, geen tweede
grafiek: **wie won staat in de kroon en in de mascotte die groeit, en dat
zijn de twee kanalen die een niet-lezer nodig heeft.** Hoevéél is naslag, en
naslag is een getal. Vandaar de volgorde per ploeg: mascotte, dan het totaal
groot, dan de drie rondes klein eronder met hun pictogram. Eerst de uitslag,
dan waar ze vandaan komt.

De twee totalen staan even groot. Het is verleidelijk om de winnaar ook
daar te laten groeien, maar dan zeggen kroon, mascotte én cijfergrootte
alle drie hetzelfde, terwijl twee cijfers van verschillend formaat juist
lastiger naast elkaar te leggen zijn.

### De grond wacht op de kroon

De kleur van wie won groeide uit de kaart zodra ze landde, terwijl de
totalen nog op 2 tegen 2 stonden, en de rondes eronder stonden meteen op
hun eindgetal: wie een beetje optelde, wist de uitslag voor de telling klaar
was. Max zag het na de titelbalk van de worp (zie "De worp verklapt zichzelf
niet") en koos uit een mock-up met twee varianten deze: tijdens het optellen
is de grond die van de worp, papier met inkten punten (`veldWn.inkt(true)`),
en de kleur groeit uit de kaart op het moment dat de kroon landt
(`kleurUitKaart()` op `KROON + VAL`). De rondes tellen mee, elk tot haar
eigen getal. Bij beperkte beweging, na herladen en bij gelijkspel staat alles
er meteen, zoals eerst.

**De stand ligt op papier.** Elk scherm tussen twee beurten is nu
hetzelfde: een papieren kaart op de grond, de gouden knop eronder. De
overdracht had dat al, de pauze ook; de eindstand stond als enige los op de
stralen, met de cijfers rechtstreeks op de ploegkleur -- tegen de harde eis.
Nu staat ze op `.wn-kaart`, even breed als de opdrachtkaart, met bovenaan
ruimte voor de kroon zodat die binnen de rand valt. De stralen en de confetti
blijven de grond.

**De grond is de ploegkleur van wie won.** De stralen waren een tint van 16%
van die kleur op papier: roze voor Vos, grijsblauw voor Uil. Dat waren de
enige kleuren in de app buiten het palet, en de winst las als een vale
kleur in plaats van als de ploeg. Nu krijgt het scherm dezelfde grond als de
overdracht van die ploeg: de volle ploegkleur met het stipveld (`#wnVeld`),
met de stralen in de punten (zie "Rastertoon, afgewerkt"). De stand blijft
op papier, dus er komt geen tekst op de ploegkleur. De confetti is papier en
goud, want snippers in de ploegkleur verdwijnen in de grond. Bij gelijkspel
is er geen ploeg: papier met inkten punten, zoals de titel.

**Vos en Uil op de rand.** Op het merk en de overdracht zitten ze op de
bovenrand van de kaart; op de eindstand stonden ze als enige ín de kaart,
los boven hun getal, met ruimte bovenin voor de kroon. Nu zitten ze ook hier
op de rand, een kwart achter de kaart, zoals op de overdracht. Wie won
gluurt tijdens het optellen en komt overeind als de kroon valt, juichend en lachend; de ander gluurt tot de
ogen, zoals wie op de overdracht niet aan zet is. Bij gelijkspel staan ze
allebei rechtop, even groot. In de kaart staan alleen nog de totalen en de
rondes, dus ze is lager en de knop staat waar hij op de overdracht staat.
Een verliezer die meejuicht is bekeken en weggelaten: dan zegt niets meer
wie won.

**De kroon hoort bij de kop.** De kroon was een los plaatje boven het dier,
8° scheef, half op het oor van de vos, met een dunnere lijn dan het dier.
Het dier wiebelde zonder ophouden (schaal 1,07, ±2°) en de kroon niet, dus
schoof ze over de kop: aan de ene kant erin, aan de andere kant los erboven.
Ze viel ook op hetzelfde moment dat het dier opstond, en kwam dus nergens
op terecht. En de verliezer schommelde nog altijd ±5° heen en weer, een
restje van toen hij meeklapte. Nu:

- De kroon is getekend in de svg van het dier, in zijn eenheden en met zijn
  pen (`#m-vos-kroon` tussen de oren op de platte kruin, `#m-uil-kroon`
  tussen de pluimen op de bol), recht en zo breed dat oren en pluimen
  blijven staan. Wat het dier doet, doet de kroon mee.
- Eerst komt het dier overeind, dan valt de kroon (scheef in, recht neer,
  `--t-kom` op `--e-weg`) en zakt de kop even in onder de landing
  (`mascotte(..., "klets")`). Ze vervaagt niet: ze is er niet, en dan valt ze.
- Op de fanfare juicht het dier zoals overal: een wip op de eerste noot, de
  juich met zijn draai op de slotnoot (de kroon draait mee), elke landing een
  rimpel vanaf de rand. Daarna ademt het (`.adem`, `gluurAdem`), zoals wie
  op de overdracht aan zet is, en het blijft lachen (`data-rust`). Het
  eindeloze wiebelen is weg: het scherm komt tot rust, de stand is te lezen.
- De verliezer gluurt stil tot de ogen en knippert, zoals op de overdracht.

Bekeken en weggelaten: de stralen vanuit de winnaar laten beginnen, om een
rode vos los te maken van een rode grond. Op de huidige sterkte zie je het
verschil niet, en sterkere stralen veranderen de hele grond; de inktlijn en
de papieren ogen dragen het dier al.

Let op de klassenaam als je hier ooit tóch iets bijtekent: `.bar` bestond
al -- dat is de streep door de pas-knop als de stapel op is. Een tweede
`.bar` erbij zette meteen `display: flex` en een rand op dat SVG-pad. Grep
even voor je een korte naam pakt.

## Eén label voor "wat er bij komt", en nog maar één plek

Wat je tijdens een beurt verzamelt is een groen `+N` (`.gain`), als tweede
vak van de mascotte-tegel in de balk (zie "De balk heeft drie stukken"). Het waren ooit twee dingen --
een rij ploegkleurige fiches onder de mascotte tijdens het spelen, een groen
label op het overdrachtscherm -- en die zijn toen tot één vorm gebracht: zelfde
kleur, zelfde vorm, zelfde plek, zelfde leesrichting.

Van die twee plekken is er nu één over. Het label op de overdracht is weg
(zie hierboven bij de stand): daar was het een stille herhaling van iets dat
tijdens de beurt al luider verteld is, op het scherm van de ploeg erná. Wat
hieronder staat gaat dus over de balk tijdens het spelen -- de plek waar het
label wél hoort, bij de ploeg die scoort, op het moment dat ze scoort.

Groen en niet de ploegkleur: dit zijn geraden kaarten, en geraden is
`--good`. De ploeg staat al in de mascotte ernaast.

Bij een goede tik vliegt de kaart zelf van haar plek naar de teller. Er
was niets dat díe kaart met díe teller verbond: twee gebeurtenissen op twee
plekken, alleen gelijktijdig — de kaart verdween en ergens ver linksboven
sprong een getal, en het kind moest zelf bedenken dat het ene het andere
veroorzaakte.

Eerst vlogen er twee dingen: de kaart (versnellend, `--e-weg`, krimpend tot
10%) en een groen `+1` in de huid van de teller (`--e-vloei`, van 1,9 naar
1), naar hetzelfde doel, even lang. Ze zeiden twee keer hetzelfde op twee
curves, en het label begon groot bovenop de tekening, net op het moment dat
de volgende kaart eronder verscheen. Uit een mock-up met beide, alleen de
kaart en alleen het label, koos Max alleen de kaart:

- **De kaart is wat je wint.** Een vliegend `+1` alleen zegt het getal maar
  niet wélke kaart het opleverde; de kaart zegt allebei, want het vak telt
  kaarten.
- **Terugnemen is het spiegelbeeld.** `kaartTerug()` haalde al alleen de
  kaart uit het vak terug, zonder `-1`. Raden en terugnemen zijn nu
  dezelfde vlucht, heen en terug.
- **Ze krimpt tot de hoogte van het vak**, niet tot 10%, en blijft dekkend
  tot 80% van de vlucht: ze lijkt het vak in te schuiven in plaats van
  ervoor te vervagen.

Drie dingen die daarbij vastzitten:

- **Het getal én de wip horen bij het aankomen**, niet bij het aantikken:
  de kaart komt het getal brengen. Bij de tik springen schuift de teller
  230 ms vóór de landing omhoog, en op de eerste kaart stonden er dan twee
  dingen voor één punt in beeld. Beide gebeuren in `landFly()`, aan het
  einde van de vlucht van de kopie (`vliegKaart()` hangt hem aan de
  animatie die `kaartSpook()` teruggeeft). Wat de meting nodig had staat
  apart: `meetTurnScore()` schildert vooruit, meet, en zet meteen terug. De
  volgorde bij aankomst is schilderen dan wippen, want `popTurnScore()` slaat
  een verborgen label over. Op de laatste kaart wacht `endRound()` op
  dezelfde landing.
- **Web Animations, geen CSS-animatie**, om dezelfde reden als
  `holdButton()`: bij `prefers-reduced-motion` ligt er een
  `animation: none !important` over alles heen, en dan zou de landing — en
  dus de wip — nooit afgaan. Bij beperkte beweging maakt `kaartSpook()` geen
  kopie, en zonder vlucht staat het getal meteen.
- **Een vlucht die nog loopt als het scherm wisselt, landt alsnog**
  (`landFly()` in `show()`): hij breekt de animatie af, en afbreken ruimt
  de kopie op. De kopie hangt aan de `body` en niet aan het spelscherm, want
  een transform op een voorouder laat een `position: fixed` nakomeling tegen
  dát vlak rekenen in plaats van tegen het venster; zonder de landing bleef
  ze over het overdrachtscherm heen vliegen.

Daarna nog twee dingen, uit een opname op een tiende van de snelheid en
een mock-up met drie versies (nu, vliegen zonder duw, eerst optillen dan
vliegen). Max koos vliegen zonder duw:

- **De kaart eronder beweegt niet.** De volgende kaart werd schuin van
  linksboven gedeeld (`.card.in`, 180 ms). Dat gebeurde bijna helemaal
  onder de vliegende kopie, die haar eerste 100 ms nog bijna op ware
  grootte staat; wat overbleef was een scheve hoek die uitstak in de
  richting waar de kopie heen ging. Het las als een stapel die schokt, niet
  als een kaart die aankomt, en het was geen van de zeven werkwoorden. Een
  kaart van een stapel tillen laat zien wat eronder lag; meer hoeft niet.
  Pas kreeg daarna hetzelfde (zie "Vertrekken mag"): ook daar beweegt de
  nieuwe kaart niet meer, en de kopie zegt welke knop het deed: omhoog naar
  de teller, of omlaag en onderop.
- **De vlucht vervaagt niet en vliegt op `--e-vloei`.** Op `--e-weg` was
  de kaart op 80% van de tijd pas 64% van de weg gekomen, nog zo'n 110 px
  breed, en daar begon het vervagen: een doorschijnende kaart over de
  balk, roze op rood en twee beelden over het groene vak. Nu blijft ze
  dekkend en heeft ze bij aankomst precies de hoogte van het vak; dan is ze
  weg en wipt het vak op haar plek. `--e-vloei` is de curve die de
  bewegingstabel al voor vliegen noemt; hij remt af in het vak in plaats
  van er op volle snelheid tegenaan te slaan. Dezelfde 220 ms.

Hetzelfde stijgt hoorbaar mee: `Snd.goed(i)` gaat een halve toon omhoog per
geraden kaart van deze beurt, tot zeven. Een reeks klinkt dan als klimmen,
ook voor het kind dat staat uit te beelden en niet naar het scherm kijkt. Na
zeven stopt het: een kwint hoger is nog vrolijk, een octaaf hoger is schel,
en een goede ploeg haalt er twaalf.

## De balk heeft drie stukken

Met de ploegkleur als grond kreeg alles in de balk een papieren tegel, en
toen stonden er vier losse vakjes van verschillende maat naast elkaar: de
mascotte op 68 px, de ronde en pauze op 48, de seconden ertussen, en het
`+N` los tussen mascotte en ronde. Uit vijf mock-ups (zonder seconden, vier
gelijke tegels, de ronde als hoekteken op de kaart, ronde en seconden op één
plaatje, en deze) koos Max de indeling naar betekenis:

| Stuk       | Zegt                         | Werkt op      |
|------------|------------------------------|---------------|
| mascotte   | wie er speelt                | de ploeg      |
| `+N`       | wat die ploeg binnenhaalde   | de ploeg      |
| rondeteken | hoe je mag uitleggen         | wie uitlegt   |
| seconden   | hoe lang nog                 | de klok       |
| pauze      | zet de klok stil             | de klok       |

Dat geeft drie stukken, links naar rechts in de volgorde waarin je ze leest:
**wie** (`.who`: mascotte, inktlijn, groen vak), **hoe** (het rondeteken,
alleen) en **de klok** (`.klokknop`: seconden, inktlijn, pauzeteken). De
seconden staan dus in de knop die de klok stilzet, niet bij de ronde: lezen
en stilzetten gaan over dezelfde klok.

- **Twee vakken, één stuk.** De buit was een sticker op de hoek van de
  mascotte-tegel, en dat was het enige stuk in de app dat over een ander lag:
  het dekte de kin van de vos af en gaf de tegel een trapje in het silhouet.
  Nu is het het tweede vak van dezelfde tegel, net als de seconden in de
  klokknop. Het pijltje voor terugnemen staat achter het getal en de lont
  loopt in inkt langs de onderrand van het groen: in donkergroen op de
  ploegkleur verdween ze.
- **Het vak gaat open bij de eerste geraden kaart.** Een `+0` vanaf het
  begin is overwogen, zodat de tegel nooit van breedte verandert, maar dat
  is een getal zonder nieuws op een plek waar het kind kijkt. De wip van de
  landing (`gainPop`, vanaf de linkerrand) is nu het opengaan van het vak.
- **De buit aan het eind groeit als hele tegel** (`buit` op `.who`, vanuit
  de linkerbovenhoek). Groeide alleen het groene vak, dan stak het boven en
  onder uit zijn tegel.
- **Het aftellen heeft de balk al.** Alleen `#cdBack` ligt op de gemeten
  plek van de klokknop, met het pauzeteken waar het daar ook staat; op nul
  verschijnen de seconden.
- **Alleen de klokknop heeft lift**, dus alleen hij leest als knop. Het
  cijfer houdt zijn vaste vak (`--digit-w`), zodat de knop niet versmalt als
  10 naar 9 gaat.
- **Op 320 px** past het breedste geval (`+12` met pijltje) niet naast een
  rondeteken dat precies in het midden staat. Daar verdeelt `flex` de ruimte
  gelijk en schuift het rondeteken een paar pixels als het vak opengaat.
- Liggend krimpen de tegels niet meer tot 40 px: de klokknop is een knop en
  houdt `--tap`, en de andere twee horen even hoog te zijn.

## Met een muis is het spel één bord

Op een desktop (1910x926, november 2026) liep het spelscherm uit elkaar. De
liggende opmaak is gemaakt voor een telefoon dwars in twee handen: goed en
pas aan de randen, waar de duimen zitten. Op een breed scherm hingen ze
daardoor tot 800 px van de kaart, goed op 10 px van de rand, en de balk
liep van hoek tot hoek. De kaart werd zo hoog als het scherm (zo'n 800 px),
terwijl het teken op `GLYPH_MAX` (300 px) stopt: vooral leeg papier, met
het woord klein in het midden. Titel, overdracht, eindstand en
instellingen stonden al in het midden en bleven zoals ze waren.

Drie standen vergeleken: zo laten, de kaart groot houden en de bediening
ertegenaan schuiven, of één bord. Gekozen: één bord. De kaart is hoogstens
600 px (`--kol`), goed en pas staan er 40 px naast (`--spleet`), de balk is
zo breed als dat geheel, en het geheel staat midden in het scherm. Zo leest
het als een bordspel op tafel, reist de muis een paar centimeter, en is de
speelkaart ongeveer zo groot als de opdrachtkaart waaruit ze omdraait.

- Alleen bij `(hover: hover) and (pointer: fine)`: een tablet of telefoon
  dwars houdt de knoppen aan de randen. Een laptop met aanraakscherm en
  muis telt als muis.
- Alleen vanaf 560 px hoog: lager is er geen plek voor een vaste kaart en
  geldt de gewone liggende opmaak.
- `.cardwrap` krijgt een vaste hoogte, geen `max-height`: `sizeCard()` meet
  de kaart aan dit vak, en een vak dat zich naar zijn inhoud voegt kromp
  tot een kaart van 60 px.
- "Pas" hangt aan het scherm (zie `.controls`) en rekent hier zijn plek
  vanaf het midden: `50% - --kol/2 - --spleet - --skip`.
- `npm run foto` heeft er een vierde maat voor: desktop, 1910x926, zonder
  aanraking.

### De andere schermen groeien mee

Op de desktop bleef de rest op tabletmaat: de opdrachtkaart 544 px breed
tegen een speelkaart van 600, de eindkaart 384 (24rem, terwijl de regel zegt
"zo breed als de opdrachtkaart"), het merk 294. De kaart die omdraait
sprong dus bij elke wissel van maat. Nu staat `--kol` op `:root` in de
desktopregel, en nemen `.roundcard.big` en `#wnPiles.wn-kaart` die breedte
over; het merk groeit naar `min(13vh, 120px)` letters. Op de tabletmaat is
de eindkaart nu ook zo breed als de opdrachtkaart (`min(70vw, 34rem)`).

## Eén stand

De stand staat op één plek: in de opdrachtkaart van de overdracht
(`#hoTally`). De pauze laat hem weg (zie "Het spel gaat van het bord"):
midden in een beurt helpt hij je niet verder. `buildTally()` bouwt hem één
keer bij het laden, `paintHoTally()` zet de getallen.

Dat er één bouwer is, komt uit de tijd dat de stand ook in het pauzepaneel
stond. Die twee waren losse kopieën, en ze groeiden uit elkaar: de kopie in
het paneel miste de `.head`-omhulling, zodat beide mascottes op 0 bij 0
pixels stonden en er twee kale getallen overbleven zonder eigenaar --
precies het soort tekst-zonder-beeld dat de harde eis verbiedt. Komt de
stand ooit op een tweede plek terug, dan via `buildTally()` en met de
stijlen in één selectorlijst voor allebei de plekken, niet onder
`#s-handoff` alleen.

Op de overdracht ademt de mascotte van wie aan zet is.

### De dieren op de rand

Bij een visuele doorloop van het hele potje (november) bleek de overdracht
het scherm waar Vos en Uil het kleinst waren, terwijl "wie is er nu?" daar
de enige vraag is: een kopje van 44 tegen 26 px in de standregel, op een
grond in dezelfde kleur. Op de titel zitten ze groot op de rand van het merk.
Nu zitten ze ook op de bovenrand van de opdrachtkaart, met dezelfde knip,
kanteling en adem als `.gluur`: één motief van titel tot overdracht, de
dieren leven op de rand van het papier. Er kwam geen mascotte bij; de koppen
van de stand zijn verhuisd, en de standregel houdt alleen de cijfers, elk
onder zijn dier.

- **Wie aan zet is staat rechtop, de ander gluurt.** Gezakt tot de oren (een
  eerste versie) las de wachtende ploeg als een rood vlekje; tot de ogen
  blijft hij een dier dat meekijkt, en het verschil met rechtop blijft groot.
- **Geen papieren rand om het dier.** Wie aan zet is, heeft altijd de kleur
  van de grond. De inktlijn en de ogen dragen het; een papieren rand erom
  (als een standaard uit een bordspel) is geprobeerd en las als een derde
  lijn.
- **De wissel.** Eerst staat nog wie net speelde rechtop. Als de omgedraaide
  kaart geland is (`RAND_WEG`, 180 ms) duikt hij weg, en 140 ms later komt de
  ander op, net als het tweede dier op de titel (`RAND_OP`), op de
  ploegklank. Pas na `RIJ_WACHT` (260 ms) was te laat: de grond is dan al van
  de nieuwe ploeg, en een dier dat er nog rechtop staat spreekt haar tegen.
  Waar het nieuwe dier op de rand neerkomt (`RAND_LAND`, 200 ms na het
  opkomen) gaat een zachte rimpel door de punten, sterkte 0,6, vanaf zijn
  voeten: het doorgeven drukt op het bord, net als een aangetikte wip op de
  titel. Het is geen beweging uit zichzelf maar de gebeurtenis van het
  scherm, dus de regel "wat de dieren uit zichzelf doen rimpelt niet" staat
  er niet tegenover. Bij de worp wippen ze om beurten op tot hij landt, zonder
  rimpel: daar groeit de ploegkleur al uit de knop.

### Toetsen tijdens de beurt

Op een laptop is de muis een omweg: je mikt terwijl je naar de ander kijkt.
Spatie en pijl naar rechts zijn goed (de grote toets en de kant waar goed
ligt), pijl naar links is pas, Esc is de pauze. Op het aftellen breekt Esc
af, en op de overdracht start de spatie de beurt, omdat de startknop daar de
focus heeft. De toets klikt op de knop zelf (`spelToets()`), dus de knop
zakt, en de dubbeltik van 280 ms, de weigering van pas en de rest gelden
ook hier.

- Een vastgehouden toets telt één keer.
- Een muisklik op pas geeft pas de focus, en dan zou de spatie passen. Dus
  is de spatie overal goed, behalve voor wie met Tab op een knop ging staan:
  die drukt op díe knop.
- Doortikken op de spatie na de bel houdt de startknop ingedrukt, zoals een
  vinger dat doet (`laatsteVinger`): anders begon de andere ploeg vanzelf.

Er staat nergens een lijstje toetsen: het instellingenscherm is voor
telefoons, en wie ze probeert vindt ze.

## Geluid en trilling

**Gemeten, niet gehoord.** Elke cue is weergegeven uit het echte `Snd`-blok in
Chromium met een `OfflineAudioContext`, na de opwarmtoon van `unlock()`, met
de piek en het luidste RMS-venster van 20 ms. Een telefoonluidspreker is
nagebootst met een hoogdoorlaat van 600 Hz, 24 dB per octaaf. Dat is een
model, geen luidspreker: de getallen zeggen hoe cues zich tot elkaar
verhouden, niet hoe luid het in de kamer is. Let op bij het namaken: een
`BiquadFilterNode` van het type `highpass` neemt zijn Q in dB. Twee filters
met Q 0,707 geven elk 3,7 dB opslag op de kantelfrequentie; vlak
(Butterworth) is Q -3,01. De getallen hieronder vanaf "Elke cue haalt de
kamer" zijn zo gemeten.

**Overslaan en weigeren vielen weg op een telefoon.** Het waren sinussen van
200 en 220 Hz. Over het volle bereik even luid als "goed", in het
telefoonmodel 32 en 25 dB zachter: op een telefoon was overslaan stil. Nu
zijn het triangles rond 500 Hz, nog steeds lager en doffer dan `goed()`, en
in het model 7 en 9 dB eronder (sinds 6 november 6 en 8, zie "Elke cue haalt de kamer").

**Luider.** Met de bus op .9 piekte de luidste cue (fanfare, timeUp) op
-11,7 dBFS en zat "goed" rond -22 dBFS RMS. Op 1.6 piekt het zwaarste
stapelen (fanfare met de optel-tikken eronder) op -4,7 dBFS.

**De stilteschakelaar van een iPhone.** Web Audio volgt hem standaard, en
`navigator.vibrate` bestaat op iOS niet: met de schakelaar op stil eindigde
een beurt alleen op het scherm. `navigator.audioSession.type = "playback"`
(Safari 16.4 en later) laat het geluid door; de app heeft zelf een aan/uit.
De prijs: muziek die op hetzelfde toestel speelt, stopt. Safari zet de
context ook op `"interrupted"` na een telefoongesprek; `ac()` hervat bij
elke stand behalve `"running"` en `"closed"`.

**De ploeg klinkt.** Kleur en vorm zeiden al wie er aan zet is, het geluid
niet, en de worp landde stil. Vos is helder en vlug (twee korte noten
omhoog), Uil rond en lager (een kleine terts omlaag). Drie plekken: de worp
landt, de overdracht opent (na de buit, met de mascotte die opkomt), en na de
fanfare voor wie won, bij gelijkspel allebei. Niet in `handoff()`: dat opent
ook na een afgebroken aftelling en na herladen, waar niets nieuws te melden
is, en bij herladen is er nog geen aanraking geweest die geluid toelaat.

**De ploeg is een stem.** Twee klanken waren geleend. Een tik op Vos of Uil
op de titel speelde `goed()`, het geluid van een geraden kaart, en de worp
tikte met de tik van de klok. Nu is `ploeg` de stem van het dier en `roep`
één noot ervan, en ze klinken waar het dier zelf iets doet: wie je aantikt
roept zacht (`ploeg(t, 0, .72)`), de ander antwoordt met `roep` op het
moment dat hij wipt, en elke stap van de worp klinkt als de kant die
oplicht, vertragend tot de hele roep bij de landing. Zo betekent de stem
overal hetzelfde: dit is Vos, dit is Uil.

**Elke cue haalt de kamer.** Gemeten in het telefoonmodel, het luidste
venster van 20 ms, met `goed()` op -18,3 dB als ijkpunt:

| Cue | Was | Nu | Wat er veranderde |
|---|---|---|---|
| Uil (`ploeg(1)`) | -22,0 | -18,3 | 587/494 naar 784/659 Hz: even luid als Vos (-17,9), nog steeds de lagere |
| `timeUp()` | -19,4 | -16,5 | valt van 840 naar 220 Hz in plaats van 420 naar 90: het grootste einde was zachter dan één goed |
| `haul(3)` | -20,9 | -18,1 | grondtoon 659 (die van `goed()`) in plaats van 523 |
| `ijk()` | -34,8 | -26,0 | 750 in plaats van 150 Hz; op iOS het enige teken dat de lange druk werkt (sinds 7 november vervangen door `houdAan()`, zie "Huis groeit uit het huisje") |
| `dicht()` | -24,7 | -20,8 | valt van 660 naar 220 Hz in plaats van 330 naar 110 |
| `pas()` | -28,0 | -24,7 | 620 naar 470 Hz: nog zachter dan goed, maar 6 dB in plaats van 10 |
| `nee()` | -29,7 | -26,3 | twee vlakke noten op 554 in plaats van 466 Hz |

De regel die daaruit volgt: geen cue zakt meer dan 8 dB onder `goed()`,
behalve de tik van de klok, die bewust op de achtergrond loopt.

**Trillengtes liggen uit elkaar.** Trillen kent alleen duur en ritme. Het
startsein (35 ms) lag 5 ms van overslaan (40), het tegenovergestelde
bericht; nu is het 60. De ladder: 20 licht (goed, een tel, een derde en twee derde van de lange druk), 30
de sluiter, 40 dof (overslaan), 50 de deur (stoppen voltooid), 60 het
startsein (ook verder). De trilling van een lege stapel liep naast haar
noten (pulsen op 0, 70 en 140 ms, noten op 0, 80 en 160); `[30, 50, 30, 50,
60]` valt op elke noot, met de lange op de hoogste.

**Niet gedaan.** Een tik-tak van twee toonhoogtes in de laatste tien
seconden (twee hoogtes lezen als twee betekenissen) en zand bij het
omdraaien van de zandloper (de titel heeft twee dingen en krijgt er niets
bij). Allebei geprobeerd in de review van 6 november; de laatste seconden
en de titel werken zonder.

**De ronde klinkt.** Een rondewissel verandert de regels, maar opende stil na
`leeg()`. Nu zoveel klokjes als het rondenummer, samen met de tekening die
opkomt, en daarna de ploeg die de ronde opent.

**Hervatten en stoppen.** Hervatten met meer dan tien seconden over was stil:
de tik op `lastTickAt = 0` valt pas in de laatste tien. Nu `verder()`, het
startsein 6 dB zachter, met `Tril.go()`. Stoppen voltooid had alleen een
trilling, en op iOS dus niets; nu `dicht()`, één lage noot die valt.

**Trilling.** Pulsen van 8 tot 12 ms voelde je op een oudere trilmotor niet:
die heeft zo'n 20 ms nodig om aan te lopen. Twintig is de ondergrens; `pas`
is 40, zodat hij naast `tik` een eigen gewicht houdt, en de dubbele tik is
trager dan de weigering (`[20, 110, 20]` tegen `[20, 40, 20]`). De trilling
voor een lege stapel komt ook in de laatste ronde: wie het toestel
vasthoudt, voelt het, en de fanfare heeft er geen last van. Het feestritme
valt niet meer weg bij beperkte beweging: trillen is geen beweging op het
scherm, en er is een eigen aan/uit voor. Het ritme loopt gelijk met het
vuurwerk: een puls van 40 ms op elk van de vier uitbarstingen (0, 130, 260,
390 ms, de noten van de fanfare) en een van 120 ms op de slotring (550 ms).
Eerder was het in 0,3 s voorbij, terwijl het feest tot 0,55 s doorliep.

**Een rimpel trilt niet.** Een trilling hoort bij een gebeurtenis, niet bij
het beeld van een druk. Waar een rimpel een gebeurtenis draagt, trilt die al,
op hetzelfde moment: elke tel van het aftellen (`Tril.tel()` met
`rimpelRand()`), het omdraaien op nul (`Tril.go()`), het vuurwerk
(`Tril.feest()`). De rest is spel: een tik op de grond, de landing van een
dier op de titel, de golf achter een glijdende knop. Kinderen tikken daar
twintig keer achter elkaar, en trillen kent alleen duur en ritme, met 20 ms
als ondergrens; elke extra trilling maakt `tik` en `tel` minder te
onderscheiden.

**Ronde twee: waar geluid en beeld nog los liepen (8 november).** Elke cue
naast zijn animatie gelegd. Het aftellen, goed en pas, de worp, de
overdracht en het huisje klopten; de tik van de laatste tien tellen valt
gemeten op elke hele seconde mee met het cijfer en het wiebelen (hooguit
33 ms ernaast). Vier gaten:

- *De telling van de eindstand leende de klok.* Ze tikte met `Snd.tick`
  (square vanaf 1500 Hz), en die tik betekent "de tijd loopt". Nu
  `Snd.tel(k)`: een triangle uit de familie van `goed()`, die over de hele
  telling een octaaf klimt, hoe hoog de stand ook is (`k = 12 * waarde /
  hoogst`). In het telefoonmodel -25,8 tot -21,8 dB, binnen 8 dB van
  `goed()` (de oude tik zat op -32,3).
- *De kroon viel stil.* Tussen het einde van de telling en de fanfare lag
  840 ms waarin het dier opstaat en de kroon valt, zonder klank. Nu op de
  klets `Snd.kroon()` (2093 Hz met een kwint, -16,9 dB) en `Tril.kroon()`
  (20 ms): telling, ting, fanfare. Bij gelijkspel één belletje.
- *Het stempel landde na de trilling.* Het stempel valt in `--t-kom`
  (280 ms); `Tril.om` was na 190 ms voorbij, `Tril.leeg` na 220. Beide
  ritmes krijgen er een puls van 50 ms bij, op 280 ms. Geen eigen geluid:
  de zoemer en de drie noten zeggen het al.
- *De titel praatte niet terug.* Thuiskomen na een potje (`naarTitel()`)
  was stil terwijl de dieren opkwamen. Nu roept elk één noot als zijn kop
  boven de rand komt (`THUIS_ROEP`: de vertraging van `gluurOp` plus
  170 ms). Niet bij terug uit Instellingen, daar kom je niet thuis; bij de
  eerste start kan het niet (nog geen tik). Een tik op een dier trilt nu
  licht (`Tril.dier()`, op het neerzetten van de vinger), en een reeks
  tikken binnen `REEKS_MS` (1,2 s) klimt een halve toon per tik, tot zeven,
  met het antwoord van de ander mee. Dat trilt bij elke tik; de rimpel van
  de landing trilt nog steeds niet.

**Een vinger op de punten klinkt.** De rimpel van een tik op de grond was
stil. Nu `Snd.plop()`: een triangle die in 50 ms van 720 naar 1500 Hz
glijdt, met een korte sinus erachter (-23,1 dB in het telefoonmodel, 5 dB
onder `goed()`). Steeds dezelfde plop, op de titel, de overdracht en de
eindstand: dezelfde rimpel klinkt overal hetzelfde. Geprobeerd en niet
gekozen: een xylofoon, waar de hoogte van de tik een van vijf noten kiest
(een instrument erbij op een scherm met twee dingen). Niet bij de druk op
Beginnen (de worp begint meteen met de stem van de dieren) en niet bij de
landing van een dier (die tik klinkt al twee keer). Hoogstens één per
`PLOP_MS` (70 ms), en geen trilling: een rimpel trilt niet.

Niet gedaan: zand bij het omdraaien van de zandloper (opnieuw voorgesteld,
opnieuw niet: het betekent niets), een eigen klank voor het stempel, en een
klank voor de startknop die na de bel opveert (wachten is stil).

**De laatste kaart heeft een cue.** Dat de stapel op één na leeg is, zag je
aan de rand eronder die verdween en aan de streep door pas, maar wie raadt
kijkt daar niet. `Snd.laatste()` zegt "nog één!": twee keer dezelfde noot
en dan een kwint omhoog (587, 587, 880 Hz, samen 0,42 s), na de `goed()`
die haar bracht of na het startsein als een beurt ermee begint. Geen eigen
trilling: die zou in de `tik` van goed vallen. Wie snel doortikt valt er
middenin, en dan breekt die tik haar af (`stopLaatste()`, in 24 ms, zodat
het niet knettert): één geluid tegelijk.

**Een kaart klinkt als papier.** Alles op het bord is gedrukt papier, maar
elke cue was een toon en omdraaien was stil. Daardoor gaven de twee tikken
die een kaart omdraaien, start en pauze, helemaal geen antwoord: geen klank
en geen trilling. Nu `Snd.kaart()`: een veeg ruis door een bandfilter die
van 1500 naar 4200 Hz oploopt terwijl de kaart smal wordt (85 ms), en een
zachte tik als ze ligt (35 ms). -22,3 dB in het telefoonmodel, 4 onder
`goed()`: hoorbaar, en ze trekt niet aan je. Ruis en geen toon, zodat ze met
geen enkele andere cue te verwarren is. Ze klinkt bij elke omdraai (het
merk, de eindstand, start, afbreken, pauze en verder, het einde van een
beurt en een ronde, terugkijken), behalve op nul, want daar klinkt het
startsein. Ze is 20 ms korter dan `OMDRAAI`, dus wat er op de achterkant
spreekt (de telling, de klokjes, `verder()`) komt erna. Bij beperkte
beweging draait er niets; dan klinkt ze alleen waar ze het antwoord op een
tik is of niets in de weg zit. Alleen start en pauze trillen erbij (20 ms):
die draai doet je vinger zelf.

**Geen muziek.** De raders moeten de uitbeelder horen, en de klok bouwt de
spanning al op in de laatste tien seconden.

**Eén woordenboek voor de zintuigen (11 november).** Een volledig potje in
Chromium, met elke `Snd`- en `Tril`-aanroep, elke oscillator, elke
trilling en elke Web Animation op de milliseconde gelogd, en elke cue door
het telefoonmodel. De tokens hielden stand (geen losse kleur, hoek, schaduw
of curve); de fouten zaten in de tijd:

- De overdracht zei drie dingen tegelijk sinds de telling erbij kwam: na
  een beurt begonnen `haul()`, de stem van de volgende ploeg en de eerste
  `tel()` binnen 5 ms van elkaar (320 ms); bij een rondewissel liepen de
  klokjes, dertien noten telling en de stem 700 ms door elkaar. Nu één
  geluid tegelijk: na een beurt is de telling de buit (`haul()` is weg, het
  zei hetzelfde) en komt de volgende ploeg pas daarna op, met haar stem;
  bij een rondewissel telt het getal stil en spreken de klokjes, dan de
  stem. De startknop wachtte al op de telling, dus starten gaat niet trager.
- De lange druk begon met een klik: een nieuwe `GainNode` meldt
  `gain.value` 1 ook als er 0,0001 gepland staat, en `houdAan()` begon
  daarvandaan: 30 ms op tien keer de sterkte, 0 dBFS, het luidste stuk
  van de app. Bovenaan was de toon ook 2 dB luider dan de deur die erboven
  moet uitkomen. Nu begint hij bij stilte en wordt hij zachter naarmate
  hij stijgt (`2^(-.8p)`, bovenaan -22,8 tegen -20,7 voor `dicht()`).
- De worp landde op twee noten tegelijk (de laatste `roep()` en `ploeg()`,
  dezelfde toon): de landing is nu alleen de roep.
- `nee()` klonk alleen bij pas op de laatste kaart; de zeven andere
  weigeringen schudden en trilden, dus op een iPhone gebeurde er niets
  hoorbaars. Nu zit het geluid in `nudge()`. Het staat 0,8 dB hoger (.22),
  want het lag precies op de grens van 8 dB onder `goed()`.
- Twee tellingen, twee regels: de eindstand spreidde een octaaf maar
  herhaalde noten (een hapering), de overdracht klom per kaart en bleef na
  twaalf op de bovenste noot hangen. Nu één regel (`telToon()`): een halve
  toon per stap, boven dertien stappen één octaaf verdeeld, nooit twee keer
  dezelfde noot na elkaar.
- Vijf maten voor "een getal verandert" (1,14, 1,18, 1,3, 0,62 en niets op
  de eindstand): nu één, `--veer` 1,18 op `--t-los` en `--e-uit` (`veer()`).
- Een dubbele tik liet de rand van de kaart goud oplichten, en goud is
  "druk hier nu". Nu zakt de kaart één keer in (`drukKaart()`).
- "Gekopieerd" leende de sluiter (30 ms); nu de lichte 20 (`Tril.gelukt`).
- Beperkte beweging zette ook de kroon en de telling stil. Nu klinken ze,
  zonder de beweging.

De bewaker is `test/zintuigen.test.js`: het woordenboek als tabel, elke
aanroep moet erin staan, geen twee gebeurtenissen met dezelfde klank en
trilling (behalve terugnemen en pas, en de voorproef in de instellingen),
trillingen van de ladder, de luidheid en de piek in het telefoonmodel, en
een gespeeld potje waarin geen twee cues overlappen. Op de code van vóór
deze ronde vond hij alle punten hierboven die te horen zijn.

## App-pictogram en installeerbaarheid

Het manifest staat niet als los bestand naast `index.html` -- dat zou de
regel "alles staat in `index.html`" breken -- maar wordt bij het laden in
het geheugen opgebouwd en als blob-URL aan `<link rel="manifest">` gehangen.
Een blob-URL heeft geen pad om relatief tegenaan te resolven, dus
`start_url` en `scope` staan er expliciet in als de volledige map-URL
(`location.href` met de bestandsnaam eraf), niet als `"."` of `"/"`.

Dat het werkt is gemeten en niet aangenomen: met een blijvend profiel
(`launchPersistentContext`, want een schone context geeft altijd
`in-incognito`) plus `--bypass-app-banner-engagement-checks` geeft
`Page.getInstallabilityErrors` een lege lijst en vuurt
`beforeinstallprompt` zo'n 80 ms na het laden -- ruim vóór de service
worker, want een geldig manifest is tegenwoordig genoeg. Data-URI's als
pictogram worden gewoon geslikt. Kopieer die opstelling als je hier ooit
iets wijzigt; kop noch staart hiervan is in een gewone testbrowser te zien.

`id` staat er expliciet in, op dezelfde map-URL die de browser er anders
zelf van maakt. Zonder dat veld hangt de identiteit van de geïnstalleerde
app aan `start_url`, en dan is elke wijziging daarvan een ándere app: de
oude blijft naast de nieuwe op het beginscherm staan. Verzin er dus nooit
een naam voor -- dat doet precies wat het moest voorkomen, in één keer voor
iedereen die de app al heeft.

### Eén zin, drie plekken

Wat de app is, staat één keer voluit: in de `<meta name="description">`. Het
manifest (dat is wat de installatiedialoog toont) en de deelknop lezen hem
daaruit. Zelfde reden als bij het pictogram hieronder -- drie overgetypte
kopieën groeien uit elkaar, en dan zegt de installatiedialoog iets anders
dan het bericht waarmee je de app doorstuurt. De README heeft zijn eigen
kopie, want die staat buiten het bestand; die moet je met de hand meenemen.

De zin luidt "Time's Up voor kinderen -- ook voor wie nog niet kan lezen."
Er stond "voor kinderen die nog niet kunnen lezen", en dat sloot precies de
tafel uit waar deze app voor gemaakt is. Een stand is een plafond (zie
`poolFor`): een potje met een vijfjarige én een achtjarige is het normale
geval en niet de uitzondering. Niet kunnen lezen is hier geen toelatingseis
maar iets wat je niet in de weg zit -- en dat is ook precies wat de harde
eis zegt.

De deelknop zet er een zandloper (⏳) voor, en alleen de deelknop: dat is
het enige van de drie dat als bericht in een chat terechtkomt, en daar doet
een teken werk dat het in een installatiedialoog niet doet. Het is bovendien
het merk zelf. Wie er ooit een ander teken bij zet, houdt zich aan dezelfde
regel als bij `DECKS`: geen ZWJ-reeksen en geen huidskleur-modifiers, want
die vallen op een oud toestel uiteen in losse tekens. U+23F3 is van 2010 en
dus veilig.

### De platen

De pictogrammen zijn dezelfde zeefdruk-plaat als `.wordmark`: inkt-vlak,
gouden zandloper, crème contour. Vier stuks, als vaste PNG's ingebakken --
geen build-stap. De 192 staat er één keer in: het manifest leest hem uit de
`<link rel="icon">` in plaats van dezelfde base64 een tweede keer neer te
zetten, zodat het tabblad en het beginscherm niet uit elkaar kunnen groeien.

Hier stond dat ze "met Pillow gegenereerd zijn uit dezelfde coördinaten als
`#i-glass`". Dat overtypen was precies de fout: de platen misten de ronde
uiteinden van de balken en de ronde hoeken van de strik, dus stond op het
beginscherm van het toestel een nét andere zandloper dan op het beginscherm
van de app. Niemand die dat ziet zonder ze naast elkaar te leggen.

Ze worden nu getekend uit de páden van `#i-glass` zelf: Chromium rendert het
symbool op een inkt-plaat, Pillow brengt dat terug tot precies drie kleuren
en schrijft een palet-PNG. Die tweede stap is geen afwerking maar de helft
van de winst -- zachte randen kosten 31 kB base64 extra op een bestand van
ruim 250, voor een overgang die op geen enkele weergavemaat te zien is (een
pictogram wordt overal verkleind; alleen op iOS staat het 1:1, en daar is
een trede een derde CSS-pixel). Een zeefdruk heeft trouwens ook geen
kleurverloop aan de rand van een vlak. Met palet erbij is de hele set
kleiner dan de oude vier.

Wijzigt `#i-glass`, draai dan `npm run pictogrammen`. Dat script leest de
paden uit `index.html`, tekent de vier platen en schrijft de base64 terug
op hun plek -- er valt dus niets over te typen en niets te vergeten. Twee
keer draaien geeft hetzelfde bestand.

Drie maten die vastliggen:

- **Volvlaks staat het teken op 80% van de tegel**, 10% marge boven en
  onder. Het stond op 90% en drukte daarmee tegen zijn eigen randen, waar
  elk pictogram ernaast op het beginscherm meer lucht houdt.
- **Maskable staat op 64%, en dat is meetkunde en geen slordigheid.** Het
  toestel legt daar zijn eigen masker overheen, dus alles moet binnen een
  cirkel van 80% blijven; met een zandloper van 66 bij 90 eenheden komt de
  halve diagonaal bij 64% op 39,7% en is de limiet 40. Kleiner hoeft niet,
  groter kan niet. Het stond op 61,3% tegen 90% volvlaks -- een gezin met
  een iPad en een Pixel keek naar twee verschillend zware versies van
  hetzelfde merk. Nu is dat 64 tegen 80.
- **Vierkante hoeken.** De ronding is van het toestel, niet van ons. Er zat
  er een van 15,5% in de plaat gebakken, met doorzichtige hoeken eromheen:
  de enige niet-ronde ronding in de hele app -- elke andere `border-radius`
  in `index.html` is `50%`, een echte cirkel -- en elk platform rondde daar
  vervolgens nog eens overheen.

Controleer een wijziging door te tellen en niet door te kijken: leg het
pictogram onder een ronde uitsnede en tel de tekenpixels die erbuiten
vallen. Op het oog is dat niet te doen -- een uitvergrote weergave gaf hier
de indruk dat de iOS-plaat werd afgesneden, en per pixel geteld was het
nul van 8936.

### De screenshots

Chrome op Android toont de grote installatiedialoog alleen als er
`screenshots` met `form_factor: "narrow"` in het manifest staan; zonder
blijft het de kleine balk onderaan. Dat is dezelfde afweging als bij de
iOS-weg hieronder: een aanwijzing te weinig kost de installatie.

Ze worden gerénderd en niet nagemaakt -- de echte app, in een echte
browser -- door `tools/schermen.js` (`npm run schermen`). De
palet-schrijver die in `pictogrammen.js` zat is daarvoor `tools/png.js`
geworden: hij kon vier kleuren, twee bits, vierkant, en dat is precies
genoeg voor een zeefdruk-plaat en te weinig voor een heel scherm. De
bitdiepte volgt nu uit het aantal kleuren, die uit `:root` gelezen worden
zodat ze niet kunnen afdrijven (15 stuks, dus vier bits).

Beide scripts zochten anders in hetzelfde bestand naar hetzelfde soort
blok. `pictogrammen.js` pakte élk base64-blok van 500+ tekens en eiste er
precies vier als vangrail -- en die vangrail breekt zodra er iets anders
met een `data:`-URI bijkomt. Elk script vindt zijn eigen blokken nu op
context: de platen aan hun `<link>` of hun `purpose`, de screenshots aan
hun `label`.

**Het spelscherm staat er niet bij, en dat is gemeten en niet gekozen.** Op
een kaart staat een emoji, en een emoji is vol kleur mét verlopen --
precies wat een palet-PNG niet kan. Op de 15 kleuren van de app werd een
tros druiven modder met magenta randen. En zodra je het palet groot genoeg
maakt om hem wél te dragen, valt de winst van een palet-PNG helemaal weg:
11 kB bij 16 kleuren, 98 kB bij 64, 139 kB bij 256, en Chromiums eigen PNG
232 kB. Voor één plaat, op een bestand van ruim 250 kB. De twee die
overblijven -- titel en overdracht -- zijn puur app-palet en quantiseren
zonder verlies, samen 32 kB.

**En let op het determinisme.** `newGame()` schudt de stapel én lóót welke
ploeg opent, dus zonder ingrijpen gaf elke draaibeurt een ander plaatje en
stond er bij elke commit een diff waarin niets gewijzigd was. `Math.random`
gaat daarom op een vaste reeks, en de platen worden geschoten met
`animations: 'disabled'` -- want de zandloper valt om bij binnenkomst en de
mascotte ademt, en wachten helpt niet tegen iets dat nooit ophoudt. Die
stilgezette plaat wijkt 0,08% van de pixels af van wat een speler na vier
seconden ziet. Twee keer draaien geeft hetzelfde bestand, net als bij
`pictogrammen`.

### De service worker windt niet op het netwerk

`sw.js` is **cache eerst, ververs erachter**: de app start meteen uit de
kast en haalt op de achtergrond een verse kopie voor de vólgende keer.

Hier stond network-first, met "wie online is krijgt altijd de nieuwste
versie" als reden. Dat klopt in de twee gevallen die je zelf uitprobeert --
online, en vliegtuigstand -- maar niet in het geval ertussenin, en dat is
op een telefoon in een woonkamer juist het gewone geval: verbonden met
wifi, geen route. `fetch()` faalt dan niet, hij hángt, tot de time-out van
het toestel. Nagemeten met een server die het document 20 seconden
vasthoudt: 20.074 ms tot het titelscherm stond, tegen 59 ms erna.

Twee dingen die daarbij vastzitten:

- **`res.ok` vóór `cache.put`.** Dat stond er niet, en het is een fout die
  je pas offline ziet: een 404 of de foutpagina van een deploy die nog
  liep, ging gewoon de kast in. Nagemeten haalde de oude worker het
  titelscherm daarna helemáál niet meer.
- **Verversen met `cache: "no-cache"`**, niet met een kale `fetch()`. Dat
  dwingt een gesprek met de server af maar staat een 304 toe, dus er komt
  alleen een body over de lijn als er echt iets gewijzigd is. Het is ook
  nodig: GitHub Pages zet `Cache-Control: max-age=600` op HTML, dus een
  kale `fetch()` werd tien minuten lang uit de HTTP-cache van de browser
  beantwoord en verifieerde niets -- met een verse HTTP-cache stálde zelfs
  de oude worker niet.

De prijs: de woonkamer loopt hoogstens één opstartbeurt achter op `main`.
`periodicsync` koopt die terug waar het toestel meewerkt (alleen Chromium
op Android, alleen geïnstalleerd, en de browser bepaalt zelf of hij wekt --
een meevaller dus, nooit een garantie). Er komt met opzet **geen** melding
over een nieuwe versie: dat zou tekst zijn op een scherm dat zonder tekst
moet kunnen, voor iets wat de eerstvolgende koude start vanzelf oplost.

"Eén opstartbeurt" bleek op Android lang te duren: een geïnstalleerde app
wordt uit de recente apps hervat, niet opnieuw gestart, soms dagen achter
elkaar. Een gemergede fix kwam dan pas aan na het wegvegen van de app. Daarom
stuurt de worker een stil seintje (`meldNieuw()`) als hij een andere versie
in de kast zet dan er stond, en herlaadt de pagina zichzelf op het enige
moment dat niets kost: ze raakt verborgen, staat op de titel, en er is geen
bewaard potje. Een herlaadbeurt in beeld blijft afvallen, want die speelt de
zandloper zichtbaar opnieuw af; uit beeld ziet niemand hem. Nagemeten in
Chromium met een tweede versie op de server: de verborgen titel herlaadt naar
de nieuwe versie, een pagina met een lopend potje niet. Op een echt toestel
nog niet bekeken.

### Installeren en doorgeven, zeven standen

Het veld op de instellingen heeft zeven standen en er staat er altijd
hoogstens één. Vijf zijn de rij "Op je beginscherm", die het vel opent
(zie "Eén vel, twee ingangen" hieronder); ze verschillen alleen in wat er
op dat vel staat:

- **knop** -- het toestel biedt zelf een installatie aan
  (`beforeinstallprompt`): een gouden knop die de dialoog opent.
- **ios** -- de weg via het deelmenu, als tegels: het deel-teken
  (`#i-deel`) en het plus-vierkant (`#i-erbij`) met "Zet op beginscherm",
  op Safari 26 met ••• ervoor.
- **menu** -- de weg via het menu van de browser (⋮, App installeren; op
  Firefox ⋮, Installeren): de dialoog is weggetikt, of een Android-browser
  gaf geen signaal.
- **inapp** -- de browser van een andere app (Instagram, Facebook): open in
  Safari of Chrome, met een knop die de link kopieert.
- **mac** -- Safari op de Mac: Archief, Voeg toe aan Dock. De rij heet dan
  "In je Dock".

En twee zonder vel:

- **delen** -- de app draait geïnstalleerd; dan valt er niets te
  installeren en juist wel iets door te geven.
- **weg** -- het veld dicht.

Die stand heette eerst **deel**, naar het deelmenu waar de iOS-weg
doorheen loopt. Dat werd onhoudbaar zodra er echt gedeeld kon worden: de
ene "deel" zet de app op je eigen beginscherm, de andere stuurt hem naar
iemand anders.

**Delen is geen knop erbij maar een stand erbij**, en dat onderscheid is de
hele kwestie. Een losse deelknop zou naast de installatieknop komen te
staan; nu vervangt hij hem, dus de dichtheid van het scherm groeit niet.

Hier stond daarbij dat het veld "geen blijvend meubilair" wordt, omdat
installeren eenmalig is en zichzelf afsluit. Dat geldt maar voor één van de
vier zichtbare standen. `knop` sluit zichzelf inderdaad af, en `menu` blijft
de sessie staan. Maar `zetop` staat er op iOS-in-Safari voorgoed -- de code
kan van buiten de geïnstalleerde app niet zien of hij er al staat, en dat is
met opzet zo geraden -- en `delen` staat er in de geïnstalleerde app
voorgoed, want delen sluit zichzelf nooit af: volgende maand is er een
andere ouder. Twee van de vier zijn dus wél blijvend meubilair, en het zijn
net de twee die de gewone huishoudens dekken: de iPad in Safari, en het
gezin dat de app leuk genoeg vond om hem te installeren. Wie de plek van dit
veld weegt, weegt dus een blok dat er elke avond staat.

Waaróm hij er hoort, is scherper dan "handig": **in een geïnstalleerde app
is er geen adresbalk en geen deelmenu van de browser meer.** Wie de app
leuk genoeg vond om hem te installeren -- precies de ouder die hem zou
doorgeven -- heeft daarna geen enkele weg meer. In een tabblad bestaat die
weg wél, en dan hoort de app niets te doen. De regel is dus: **de app
levert alleen de weg die het platform heeft weggenomen.**

Let op `inAppModus()`: die werd precies één keer gelezen, bij het laden.
Onschuldig zolang het veld alleen "installeren" kon zeggen -- daarna ging
het toch dicht -- maar niet meer nu het ook "delen" zegt. Wie installeert
terwijl dit scherm openstaat, hield anders de rest van de sessie de
installatieknop. Er luistert nu een `matchMedia` op `display-mode`.

**De knop verdwijnt pas als er écht geïnstalleerd is.** Zo stond het hier
niet: het veld ging dicht vóór `prompt()`, "want een prompt is maar één
keer te gebruiken". Dat laatste klopt, het gevolg deugde niet. De pagina
sprong 97 px omhoog op het moment van de tik -- dus nog voordat de dialoog
er stond -- en wie die dialoog wegtikte was de knop kwijt voor de rest van
het bezoek, zonder dat er iets achterbleef dat vertelde waar hij heen was.
`beforeinstallprompt` vuurt na een afwijzing namelijk niet opnieuw, en deze
app navigeert nooit. Nu beslist de uitkomst wat er daarna staat, en een
afwijzing levert de weg via het menu op -- die werkt namelijk nog.

**iOS kreeg niets.** Het `apple-touch-icon` en de meta-tags stonden er en
doen hun werk, maar niets in de app wees de ouder ooit de weg naar "Zet op
beginscherm", en op een tablet in huis is dat de helft van de toestellen.
Herkenning gaat op de user-agent plus `maxTouchPoints`: iPadOS meldt zich
sinds 13 als "Macintosh", dus alleen aan de aanraakpunten te onderscheiden
van een echte Mac. Draait de app al in app-modus, dan blijft alles dicht --
`display-mode` dekt Android en desktop, `navigator.standalone` is de
iOS-variant, en je hebt ze allebei nodig. Wat iOS níet vertelt, is of de app
al op het beginscherm staat terwijl je in Safari kijkt -- `navigator.standalone`
is daar alleen waar bínnen de geïnstalleerde app. Wie hem op iOS al heeft,
ziet de aanwijzing dus staan. Dat is de goede kant om op te raden: een
aanwijzing te veel kost één regel op het scherm van de volwassene, een
aanwijzing te weinig kost de installatie. Zet er dus geen vlag in
`localStorage` voor -- die weet niet of de app er nog staat, en dan
verdwijnt de weg voorgoed voor wie hem van zijn beginscherm veegt. (De
vlag `tijdisom.welkom` hieronder zegt iets anders: alleen dat het vel al
eens vanzelf opkwam.)

De knop draagt de plaat zelf, en dat is geen versiering: dít vlak komt na
een tik op het beginscherm te staan. Het was de enige knop in het hele
bestand met alleen tekst erop, op het scherm waar elk ander vlak een
tekening draagt. De plaat krijgt géén eigen schaduw en géén contour -- ze
ligt ín een knop die haar lift al draagt, en reliëf op reliëf leest als een
knop op een knop.

### Eén vel, twee ingangen

Installeren was alleen te vinden als je het tandwiel aantikte, en dan
stond er per toestel een andere zin onder de rij. Drie toestellen kregen
een weg die niet werkte of niets:

- **Safari 26 op de iPhone** zet de deelknop in de standaardweergave achter
  •••. "Tik op het deel-teken" wees naar een knop die er niet staat. Het
  OS-nummer helpt niet om dat te zien (iOS 26 meldt zich als 18_6); het
  `Version/26` van Safari wel. Chrome, Firefox en Edge op de iPhone hebben
  de deelknop gewoon in beeld en krijgen de weg zonder •••.
- **De browser in een andere app** (Instagram, Facebook, TikTok, een
  Android WebView) kent geen weg naar het beginscherm. Op de iPhone stond
  daar toch de uitleg van Safari, op Android niets. Juist daar komt een
  doorgestuurde link binnen. Het tabblad van Chrome binnen WhatsApp of
  Gmail is aan niets te herkennen; dat krijgt de weg via het menu, waar
  "Openen in Chrome" ook staat.
- **Android zonder signaal**: Firefox geeft `beforeinstallprompt` nooit,
  Chrome pas na wat gebruik, en dan stond er niets terwijl de weg via het
  menu wel werkt. Na drie tellen zonder signaal wordt het `menu`; komt het
  signaal later, dan wordt het `knop`. Staat de app al op het toestel, dan
  zegt Chrome in dat menu "Openen in app" in plaats van "App installeren";
  dat is niet te zien van binnen een tabblad, en de rij staat er dan te
  veel. De goede kant om op te raden, om dezelfde reden als op iOS.
  Firefox heet in dat menu niet "App installeren" maar "Installeren"
  (zo staat het in de hulp van Mozilla), en is aan de user-agent te
  herkennen: hij krijgt `menu` meteen, met zijn eigen woord. Met de drie
  tellen sprong het vel op als je al naar de titel keek.

Safari op de Mac kan het sinds 17 (Archief, Voeg toe aan Dock) en kreeg
ook niets. Dat is de minst belangrijke van de vier, maar kost één regel.

Het antwoord is **één vel** (`#installVel`) met **twee ingangen**: de rij
in Instellingen, en één keer vanzelf in een browser: na het eerste potje
(`welkom()`) of vóór de eerste eigen kaart (`eersteEigen()`). Het vel is altijd hetzelfde -- de plaat, "Op je
beginscherm", knoppen onderaan -- en alleen het midden hangt af van het
toestel (`paintVel()`). Zo leert de volwassene het één keer.

**De rij heeft geen zin meer eronder.** Een zin met een teken erin
("Tik op [teken] en kies ...") las als een gebruiksaanwijzing. De weg
staat nu op het vel, als tegels met een pijl: wat je op het toestel
aantikt, met het teken dat je daar ziet, en alleen op de laatste tegel het
woord uit het menu. De pijl hoort bij de tegel erna (`.stap`), zodat er
op een smalle telefoon nooit een pijl alleen aan het eind van een regel
staat. De prijs: op Android met signaal kost installeren nu een tik meer
(rij, dan Zet erop). Eén vel voor alle toestellen is dat waard.

**Eén keer vanzelf, als je weet wat je bewaart.** Bij de eerste start
vraagt het vel iets aan wie nog niets zag, en staat het tussen een kind en
het spel. Na een uitgespeeld potje (`tijdisom.gespeeld`, gezet in
`winner()`) is het een antwoord: dit was leuk, zo vind je het terug. Een
potje dat je halverwege stopt telt niet. Het komt op de titel, `VEL_WACHT`
(1,3 s) na aankomst: dan is de cirkel uit het huisje rond en zijn Vos en
Uil uitgesproken. Tikt iemand eerder op spelen, dan komt het de volgende
keer.

Eén ding kan niet wachten: een eigen kaart. Op een iPhone deelt de app op
het beginscherm haar opslag niet met Safari, dus kaarten die je in Safari
maakt, zijn na het installeren weg. Wie zijn eerste eigen kaart wil maken
en het vel nog niet zag, krijgt het daarom vóór de maker
(`eersteEigen()`). Na "nu niet" gaat de maker alsnog open; na "Zet erop"
niet, want dan staat de dialoog van het toestel er al.

Het komt alleen als er een weg is, en de vlag
`tijdisom.welkom` gaat aan bij het tonen, niet bij het wegtikken: ook wie
meteen naast het vel op spelen tikt, ziet het niet terug. Kan er niets
bewaard worden (een privévenster dat `localStorage` weigert), dan niet
tonen, anders komt het bij elke start. In de geïnstalleerde app nooit.

Afgewogen en niet gekozen: een gouden stip op het tandwiel (zegt niet wát
er te doen is, en kinderen tikken er als eerste op), en de eigen balk van
Chrome toelaten door `preventDefault()` weg te halen (alleen Chrome op
Android, en Chrome kiest het moment, ook midden in een beurt).

**De titel heeft twee dingen, en dit vel is geen derde.** Het is voor de
volwassene, zoals Instellingen, en het komt één keer; daarom mag er tekst
op. Het ligt onder de sluier van het losse paneel (82% inkt): zonder
sluier lag het als een vierde kaart tussen de rijen van Instellingen en
half over de startknop. Een tik op de sluier is "nu niet", zodat een kind
dat op spelen tikt het vel wegdoet en niet per ongeluk een spel start. Het
vel komt van achter de onderrand op (`velOp`, `--t-kom`, `--e-los`), zoals
de startknop na zijn tik daar achter wegzakt; weg is meteen weg.

In de browser van een andere app is de gouden knop "Kopieer link": het
klembord, en waar dat geweigerd wordt het deelmenu van het toestel. Lukt
geen van beide, dan schudt de knop. Gelukt zegt de knop "Gekopieerd" met de
klik-trilling.

### Het veld staat in Deze telefoon

Het stond bovenaan, als eerste blok onder de titel, met een eigen marge van
48 om het van de regeluitleg los te maken -- "een eenmalige handeling is
geen instelling". De reden om het daar te zetten was dat vooraan het moment
is dat het er het meest toe doet: de eerste keer dat dit scherm opengaat.
Dat klopt voor die ene keer en voor niets daarna, en de vorige alinea zegt
waarom dat uitmaakt -- op de twee gewone huishoudens staat dit blok er élke
avond.

Wie het tandwiel aantikt komt de moeilijkheid of de tijd bijstellen, of een
kaart wegleggen. Installeren is nooit de boodschap en delen al helemaal
niet. Het staat in `DEZE TELEFOON`, onder Geluid en Trilling (zie "Het
instellingenscherm").

Gemeten op 390x844 met de regels dichtgeklapt -- de gewone avond -- stond de
eerste keuzeknop op 38% van het eerste scherm en staat hij nu op 22%. Met de
regels open (het allereerste bezoek) van 66% naar 49%. Liggend op 844x390
van 87% naar 56%. En het geval dat het ergst was: op een kleine telefoon van
320x568 stond bij dat eerste bezoek de eerste spelinstelling op 121% --
er stond dan geen enkele instelling in beeld zonder te scrollen. Nu 95%.

Belangrijker dan al die getallen is dat ze niet meer van de stand afhangen.
Het veld verschoof de eerste keuzeknop met 121 px zodra het er stond; nu
staat die knop in alle vijf de standen op dezelfde plek.

Drie dingen die eraan vastzitten:

- **Verberg het veld, niet de groep.** In de stand `weg` staat hier niets,
  en `toonInstall()` verbergt dan `#installField`. De kop blijft, want
  Geluid staat er altijd. (Dat `hidden` het wint van `display: flex` komt
  door de `[hidden] { display: none !important }` bovenaan het bestand --
  de regel die er staat omdat deze val hier al drie keer eerder toesloeg.)
- **De eigen marge van 48 moest weg.** Die verzon een groepsgrens die er
  toen niet was; nu levert `.field-group + .field-group` dezelfde 48 al, en
  allebei geeft 72.
- **Verplaats het óf verzwak het, nooit allebei.** De prijs van de plek
  onderaan is dat je ervoor moet scrollen -- op 390x844 zo'n 299 van de 332
  px die het scherm te scrollen heeft, dus één veeg. Juist daarom blijft de
  knop een knop en blijft de plaat staan: die plaat is met 32 bij 32 px het
  enige volvlakse inkt-vlak op het hele instellingenscherm, en dat is wat
  het blok aan het eind van de rol nog vindbaar maakt. Het was ook precies
  wat het bovenaan te zwaar maakte. Eén van de twee degradaties is genoeg.

Meegenomen, en gemeten: onderaan is de laatste aanraakbare rechthoek nu de
knop op (16, 58) in plaats van twee keuzeknoppen op (16, 32), en de
rechteronderhoek blijft helemaal leeg. Met de boog getekend op straal 60
raakt op dit scherm niets de bocht, in geen van de standen -- op de
plakkende titelband na, en die is met opzet een papieren band die tot de
schermrand doorbloedt.

### Wat er op de knoppen staat

`Installeren` en `Delen`, niet `App installeren` en `App delen`: de kop
erboven zegt al welke app. Dat scheelt niet alleen de herhaling -- het maakt
ook de zin in de `menu`-stand zichtbaar een citaat van de browser
("kies daar **App installeren**") in plaats van ons eigen woord.

De hint onder de knop is voor `knop` en `zetop` één en dezelfde zin
geworden. Er stonden er twee die hetzelfde zeiden in andere woorden, terwijl
alleen de wég erheen verschilt -- en die staat al in de knop of in de zin
erboven. De hint zegt wat je eraan hebt, en dat is op beide platforms
hetzelfde.

Bij `delen` stond "Stuur hem door aan iemand die hem ook wil", terwijl de
app twee regels hoger `ze` heet. Nu staat er geen voornaamwoord meer. En
"sturen", niet "doorgeven": doorgeven is in deze app het toestel over tafel
aanreiken.

De zinnen onder de knop zijn later weg: de stand is nu een rij in de lijst
van Deze telefoon, en het woord op de rij zegt het al (zie Instellingen).

De standen zijn niet af te dwingen in een test -- `beforeinstallprompt`
vuurt alleen in een echte browser met een echt profiel, en iOS al helemaal
niet. `toonInstall` en `openVel` staan daarom onder `?debug` in
`window.__tijd`, zodat je ze allemaal kunt fotograferen zonder
opstartvlaggen. De herkenning zelf test je met een user-agent op de
context (Playwright `userAgent`): het vel van de eerste start komt dan
vanzelf.

## Een lege stapel speelt door

Speelt een ploeg de stapel leeg, dan speelt ze de volgende ronde door met
de tijd die ze nog had, zoals in het bordspel: snel raden wint tijd.
`Spel.rondeEinde(G, rnd, restMs)` houdt `G.team` en zet `G.pendingMs` op de
rest, gemeten op de tik op de laatste kaart (vóór de vlucht naar de buit),
met `MIN_REST` (vijf tellen) als ondergrens: na drie tellen aftellen is een
beurt van een halve seconde geen beurt. De overdracht toont die seconden
aan de voet (`#hoSecs`); de beurt daarna is weer vol.

Een tijd lang ging de ronde naar de andere ploeg, met een volle beurt, omdat
één ploeg in een gespeeld potje alle drie de rondes opende. In november 2026
koos Max weer voor de regel van het bordspel, die de spelers kennen; hij
vond de simulaties achter die afwijking niet representatief.

## Een geraden kaart kun je terugnemen

Met een kleuter aan het toestel is een te vroege tik op "goed" de meest
gemaakte fout, en de volwassene kon hem alleen wegwuiven. `Spel.terug()`
haalt het laatste punt eraf en legt de kaart weer in beeld; de kaart die er
lag gaat bovenop de stapel. Eén stap, niet meer (`G.vorige`), en niet na tijd
om, een lege stapel of een nieuwe beurt.

Geen eigen knop en geen tekst: je tikt op het groene `+N` in de balk, het
label dat het punt kreeg neemt het ook weer af. Dát het kan, en hoe lang nog,
staat eronder: een pijltje dat omkeert met een lont die in `TERUG_MS`
opbrandt (`.kan-terug`). Zonder dat wist alleen wie de regels had gelezen
dat het label een knop was. Eronder en niet ernaast: op 320 px breed staat
"+10" al op 2 px van het rondetegeltje. De tikzone is groter dan het
label (`::after`). Het venster is `TERUG_MS` (3 s) na de laatste tik op goed,
zodat een ploeg aan het eind van haar beurt geen buit kan terugdraaien; hoe
lang beslist het hoofdscript, niet de spelkern. Uitgelegd staat het alleen
in de regels op het instellingenscherm, voor de volwassene.

## Terugkijken naar de kaarten

Ronde 2 en 3 werken alleen als je de kaarten van ronde 1 nog weet, en kleine
kinderen vergeten de helft. Vanaf ronde 2 is de kaartenteller op de
overdracht (`#hoCards`) daarom een knop die de kaarten die nog liggen als
plaatjes toont (`#kijk`), met het woord eronder
zoals op de kaart. Een tik waar dan ook sluit het weer, net als Escape en de
terugveeg.

- **Op alfabet, niet in stapelvolgorde.** De stapel is geschud; zijn
  volgorde tonen zou verklappen wat er komt.
- **Niet in ronde 1.** Dan heeft niemand de kaarten nog gezien, en is
  kijken spieken. De knop staat er dan uit (`disabled`).
- **Zonder lift.** Terugkijken is voor de volwassene; een tegel met lift
  aan de voet trok het oog weg van de stand en de ronde. Hij zakt wel 2 px
  in bij de druk, en de tikzone reikt 10 px verder dan teken en getal.
- **Geen kaders om de plaatjes.** Het zijn geen knoppen; met een rand om
  elk plaatje kwamen er tientallen rechthoeken op één paneel.
- **De achterkant van de opdrachtkaart, zonder sluier.** Het paneel lag
  onder een sluier van 82% inkt: rood werd bruin, blauw marine, en het
  paneel stak half over de kaart met de stand als donkere strook erboven.
  Precies wat de pauze al kwijt was. Nu draait de opdrachtkaart om
  (`legKijk()`): smal tot een rand, en op haar plek wordt de achterkant met
  de plaatjes breed, zo breed als zij. Liggend is ze daarvoor te smal; daar
  wordt de achterkant zo breed als het losse paneel, op haar midden. Te hoog
  voor haar plek schuift ze omhoog, en pas als het scherm vol is scrolt ze.
  De startknop zakt achter de onderrand, zoals bij Start: zolang je kijkt
  valt er niets te beginnen. Een tik draait haar terug (`sluitKijk()`) en
  de knop veert op.

## Het instellingenscherm

Wie het tandwiel aantikt komt iets bijstellen voor het volgende potje. Vier
groepen, elk één vraag:

- **Potje**: hoe lang een potje loopt. Aantal kaarten, Tijd per beurt.
- **Kaarten**: welke kaarten erin kunnen. De lijst met Gewone en Eigen,
  met de moeilijkheid onder de naam van Gewone en "4 in elk potje" onder
  de naam van Eigen.
- **Deze telefoon**: Geluid, Trilling, installeren.
- **Zo speel je**: één rij naar de regels op `#s-regels`, met Contact
  eronder.

**Contact.** Een rij met een envelop onder Zo speel je, in dezelfde lijst.
Een tik opent de mail-app van de telefoon met het adres van de maker en
"Tijd is Om" als onderwerp (`MAIL_MAKER`, een `mailto:`). Geen formulier in
de app en geen net: de mail wacht in de mail-app tot je hem verstuurt.
Instellingen, omdat het het scherm voor de volwassene is: daar mag een
woord, en een kind komt er niet per ongeluk. Gewogen: onderaan Zo speel je
("Gemaakt door Max", warmer maar een scherm dieper) en vasthouden op MAX in
de punten van de titel (verstopt, en vasthouden is alleen voor stoppen).
De naam is "Contact", zonder het adres eronder: één woord, zoals de rij
erboven. Wat het kost: op een toestel zonder mail-app gebeurt er niets, en
het adres staat nergens.

**Twee banen, twee schermen.** Het spel voor vanavond instellen (een paar
tikken, elke avond) en je kaarten beheren (wegleggen, eigen maken, af en
toe) stonden op één rol. Wie een lade opende, kreeg tot 275 kaarten tussen
zijn instellingen. Nu staan de kaarten op `#s-kaarten`: Instellingen is elke
avond even kort, en de lijsten mogen daar lang zijn. Het kost één tik meer
naar de kaarten, en een tweede scherm met zijn eigen terug.

**Moeilijkheid bij de gewone kaarten.** Ze verandert alleen wat Gewone is
(108, 210, 275), en staat dus bovenaan die kaarten, op `#s-kaarten`, met het
raster eronder dat meegroeit. Op Instellingen zegt de rij van Gewone welke
stand het is ("Moeilijk"). Een potje is dan wat er overblijft: hoeveel
kaarten en hoe lang een beurt. Ook gewogen: de keuzeknoppen als eigen veld
boven de lijst (las als een derde ding naast Gewone en Eigen) en klein in
de rij van Gewone, zoals "In elk potje" bij Eigen (één tik, maar een
tweede rij getallen en woorden in één vak). De pagina wint: het
hoofdscherm blijft het rustigst, en wie de stand omzet wil meestal ook zien
welke kaarten dat zijn. Het kost één tik meer.

**Eigen kaarten zoals de moeilijkheid.** Hoeveel eigen kaarten er in elk
potje gaan, kies je bovenaan haar kaarten op `#s-kaarten`, zoals de
moeilijkheid bovenaan Gewone; op Instellingen zegt de rij van Eigen alleen
de stand ("4 in elk potje", of "uit"). Zo zijn de twee rijen elkaars
gelijke: een naam, een getal, de stand eronder, een pijl. Daarvoor stonden
de knoppen klein in de rij van Eigen ("In elk potje 0 3 6 12"), met de
menging ("5 eigen · 19 gewone") naast Aantal kaarten. Dat was één uitkomst
uit twee groepen, met knoppen die van getal wisselden als je 16 of 32 koos,
en vier keer "5" voor één vraag. Ook gewogen: één schakelaar (de app kiest
hoeveel; maar je wil kunnen kiezen), de schakelaar in de rij van Eigen zelf
(één rij met twee doelen), een teller met min en plus (een nieuw stuk dat
nergens anders staat), en woorden als Geen, Wat, Veel (vaag tot je het
getal ernaast leest, en met drie eigen kaarten doen Wat en Veel hetzelfde).
Wat het kost: 0 voor bezoek is een scherm verder.

**Eén lijst per bezoek, zonder tabbladen.** Je komt op `#s-kaarten` via de
rij Gewone of de rij Eigen, en wilt dan die lijst. Bovenaan stonden toch nog
Gewone en Eigen als keuzeknoppen, met elk hun getal: een tweede keuze voor
iets wat je net gekozen had, en een getal dat de rij op Instellingen al
noemde. Nu zegt de titel welke lijst het is ("Gewone kaarten", "Eigen
kaarten", `paintLade()`), en terug is de weg naar de andere. Op 320 tot 389
breed staat die titel één trede kleiner (`--fs-4`): op `--fs-5` brak
"GEWONE KAARTEN" over twee regels en werd de titelband 34 px hoger.

Onder Moeilijkheid staat één regel: links het aantal in de bak (`#cbTal`, in
Fredoka), rechts de sleuf met "Tik om weg te leggen" of "Alles terug". Eén
regel, omdat het getal en de knop over hetzelfde gaan: wat er in de bak ligt.

**De letter bij het scrollen.** De letterbalk stond eerst als rij boven
het raster die opzij schoof (acht letters in beeld, en weg zodra je in de
lijst zat), daarna als strook A tot Z die naast het raster meeliep. Die
kostte altijd 34 px breedte en bleef een balk die je de hele tijd zag. Nu
is het zoals in een contactenlijst: in rust staat er niets naast het
raster. Zodra je scrollt, schuift rechts een kleine greep in (`.cb-greep`,
een tegel met lift en drie strepen) op de hoogte die zegt hoe ver je in de
lijst bent. Pak hem en sleep: de lijst volgt de vinger, de greep zakt in,
en ernaast staat groot de letter van de bovenste rij (`.cb-bel`, in
Fredoka). Een tel (`RUST`, 1200 ms) na het laatste scrollen is hij weg,
meteen en zonder uitloop. De baan begint onder de schaduw van de uitgang en
eindigt op `--corner` boven de onderrand. Alleen op Gewone, en alleen als
de lijst meer dan anderhalf scherm lang is. Wat het kost: je kunt niet in
één tik naar de K; je sleept tot er K staat. Ook gewogen: de strook die
alleen tijdens het scrollen inschuift (ze lag dan over de rechterkolom
tegels heen, en het bleef een balk).

**De schuifbalk.** Op een laptop tekent de browser een schuifbalk naast wat
rolt. Dat was de kolom van 560 px, dus stond er een grijze balk met pijltjes
midden op het papier, tegen de knoppen aan, en deed het wiel niets met de
muis naast de kolom. Met een muis is het rolvlak daarom zo breed als het
scherm (de kolom staat in het midden door haar marge, met aan beide kanten
evenveel ruimte voor de balk, zodat niets verspringt tussen een lang en een
kort scherm), en is de balk één platte lijn inkt van 8 px aan de rand van het
venster: `--ink-2`, en `--ink` onder de muis. De baan begint onder de schaduw
van de uitgang en eindigt op `--corner`. Op Gewone is die lijn ook de greep:
sleep haar en de letter staat ernaast; de losse greep is er alleen voor de
vinger, anders staan er twee balken naast elkaar. Ook gewogen: een papieren
tegel met een inktrand, zoals de greep. Op Instellingen past bijna alles in
beeld, en dan is die tegel zo lang als het scherm: een lege buis die harder
spreekt dan de knoppen.

Ook gewogen: de lijst in stukken per moeilijkheid zonder letters (het raster
is per stand alfabetisch, en dan kun je niet naar een letter), en een
zoekveld (een toetsenbord voor één kaart, op een scherm dat verder alleen
tikken kent).

**Eén vorm, één betekenis.** Op dit scherm zijn er twee soorten stukken. Een
rij keuzeknoppen kiest er één; goud met een vinkje is de keuze. Een rij in
een lijst (`.lijst`, `.rij`) gaat ergens heen (de pijl) of schakelt (de
knop die schuift, goud is aan). Een gouden keuzeknop als schakelaar las
naast een tweede als een keuze tussen de twee. Een rij zakt niet in: het
vlak van de lijst draagt de schaduw, een druk kleurt de rij.

Eerder stonden de regels bovenaan, open bij het eerste bezoek, en waren de
spelknoppen verdeeld over "Welke kaarten" en "Hoe lang". Die grens ("wat
verandert de knop") was juist, maar las als twee keer hetzelfde: allebei
bepalen ze hoe het volgende potje loopt. Op 390x844 met de regels open stond
de eerste keuzeknop op 49% van het scherm; nu, open of dicht, op 22% en staan daar
alle drie de spelknoppen in het eerste scherm.

**De regels op hun eigen scherm.** Ze stonden onderaan als vouwregel, open
tot het eerste potje: een kop met een min ervoor en een lap tekst, het
enige stuk op het scherm dat geen keuzeknop of rij was. Nu zijn ze één rij
in een eigen lijst, met een pijl, net als Gewone en Eigen, en staan ze op
`#s-regels` met de beelden uit het spel: de twee ploegen met hun dier en de
drie rondes met hun teken. Vos en Uil staan ín de eerste zin, zonder tegel:
twee opgetilde vlakken naast elkaar lazen als keuzeknoppen (zoals 16 / 24 /
32), en een tik deed niets. Wat het kost: een oppas die ze nooit zag moet
één keer tikken. Ook gewogen: de rij die in de lijst openklapt (geen extra
scherm, maar open nog steeds een lap tekst, en een derde soort rij naast
"gaat ergens heen" en "schakelt").

**De app als rij.** Installeren en Delen stonden als losse knop met de
merkplaat onder de lijst van Deze telefoon, met een zin eronder ("Dan staat
ze met een eigen icoon tussen je andere apps", "Stuur de app door aan iemand
die ook wil spelen"). Twee vormen in één groep, en een zin die uitlegt wat
het woord al zegt. Nu is het de derde rij van die lijst: de plaat, "Op je
beginscherm" of "Delen", en de pijl. Op iOS, waar niets aan te tikken valt,
is het een rij zonder pijl met de weg eronder.

**Drie lagen tekst, niet vier.** Titel, groepskop, veldnaam en vouwregel
stonden alle vier in vette hoofdletters met spatiëring, alleen in maat
verschillend; het oog vond geen orde. Nu zijn alleen de titel en de
groepskoppen in hoofdletters. Veldnamen, de vouwregel van de bak en de
keuzeknoppen zijn zin-tekst in inkt, 16 px. Dat haalde ook een fout weg: op
320 px sprong "MOEILIJK" naar een eigen regel; in zin-tekst en met gelijke
delen (`flex: 1 1 0`) passen er drie naast elkaar.

**Aan/uit weegt minder dan een keuze.** Geluid en trilling waren twee rijen
volle-breedte knoppen, zwaarder dan de moeilijkheid. Nu is elk één regel
(`.field.rij`): de naam links, twee knoppen van 76 px rechts. De `legend`
zweeft (`float: left`), anders tekent de browser hem als randonderschrift en
lukt de flex-regel niet.

**Minder is meer: geen uitleg onder een knop die zichzelf uitlegt.** Onder
moeilijkheid, kaarten per potje en tijd stond elk een zin ("Elke stand bevat
ook alle kaarten van de standen eronder", "Elk potje trekt pas bij de start
24 nieuwe kaarten uit die 90", "30 seconden werkt goed voor de meeste
groepen"). Ze zijn weg, net als "Kort/Normaal/Lang" onder 16, 24 en 32: het
getal zegt het al, en de telling van de bak loopt zichtbaar op als je een
stand hoger kiest. Wat bleef: de leeftijd onder de moeilijkheid (die zegt
iets wat het woord niet zegt) en de zin in de bak over wegleggen (die zie je
pas als je hem openklapt). De regels zijn drie zinnen korter.

**Geen strepen onder de koppen.** Onder de titel, onder elke groepskop en
onder de vouwregel van de regels stond een streep: vier strepen voor vier
groepen, waarvan de eerste twee vlak boven elkaar ("INSTELLINGEN", dan
"SPEL"). Een kop in hoofdletters met lucht erboven scheidt al; de streep
zei het een tweede keer. De plakkende titelband houdt zijn streep alleen
zodra er iets onder schuift (`.geschoven`, een schaduw zodat er niets
verspringt): dan scheidt hij wel iets.

**Hiërarchie door maat en kleur, niet door strepen.** Groepskop, veldnaam
en de vouwregel van de bak stonden alle drie op 16 px in inkt; alleen de
hoofdletters scheidden een kop van een veld. Nu:

- groepskoppen (en de vouwregel van de regels) zijn klein, 14 px, in
  hoofdletters en in `--ink-2`: een etiket boven de groep, niet een regel die
  met de velden wedijvert;
- veldnamen blijven 16 px in inkt, het luidste na de titel;
- keuzeknoppen dragen `--line-2` (3 px) in plaats van de primaire contour,
  en zijn 52 px hoog: op dit scherm is geen enkele knop de hoofdhandeling;
- de tijd is een rij van vier keuzeknoppen (20, 30, 45, 60 s), net als
  kaarten per potje (zie hieronder);
- ritme: 24 px tussen velden, 40 tussen groepen. Op 390x844 is het scherm 1013 px hoog (was 1228 vanochtend). Het scherm werd
op 390x844 151 px korter (1228 naar 1077).

**Drie keer dezelfde knop.** De tijd per beurt was een schuif van 20 tot 60
in stappen van 5: het enige op dit scherm dat geen tegel was, met een ronde
gouden duim op een scherm zonder hoofdhandeling, en een slepende vinger met
negen standen waar elke andere keuze één tik is. De lege strook onder de baan
zette Voorkeuren ook 64 px verder in plaats van de 48 tussen de andere
groepen. Nu zijn het vier knoppen (`TIJDEN`: 20, 30, 45, 60), dezelfde als
kaarten per potje: goud met een vinkje is gekozen, zoals overal. Een bewaarde
waarde ertussenin gaat in `load()` naar de dichtstbijzijnde knop (35 wordt
30, 50 wordt 45).

**Eén vet in de systeemletter.** Veldnamen, keuzeknoppen en de vouwregel
van de bak stonden op 800, de vette woorden in de regels op 700. 800 is op een iPhone SF
Heavy, maar Roboto had vóór Android 12 geen 800, en dan valt de browser door
naar Black (900): dezelfde veldnaam was per toestel anders zwaar, en altijd
zwaarder dan het vet in de regels. Alles staat nu op 700, die elk toestel
heeft. De uitlegzinnen (`.hint`, `.handmatig`) gingen van 13 naar 14 px
(`--fs-2`), de maat van de regeltekst eronder; 13 stond als enige op dit
scherm buiten de trap.

## Eén letter voor cijfers en koppen

De app tekende alles in de systeemletter: SF Pro op een iPhone, Roboto op
Android. Net de grootste dingen op het scherm, de klok en de totalen, zagen
er daardoor op elk toestel anders uit, en nergens leek het op de ronde,
dikke lijn van de mascottes. Vijf kandidaten zijn naast elkaar gezet op
dezelfde stukjes app (woordmerk, stand, aftelschijf, rondenaam, labels,
kaartwoord): de systeemletter, Fredoka, Rubik, Baloo 2 en Lilita One.
Fredoka won: de 1 en de 7 verschillen ook voor een kleuter duidelijk, de
ronde vormen passen bij de uil en de inktranden, en hij blijft rustig in
lange woorden zoals OMSCHRIJVEN. Baloo 2 had een te hoge regel voor
cijfers in een vak, Lilita One maar één dikte.

**Waar hij staat.** Op wat je in één blik ziet: cijfers, koppen, het woord
op de kaart, de rondenaam en knoppen in hoofdletters. Ook de getallen in een
keuzeknop (`.chips.getal`: kaarten per potje en tijd per beurt), zodat 16,
24 en 32 dezelfde letter hebben als elk ander getal in de app. Eén selectorlijst
direct na `:root`, zodat je ziet wat erin zit. Niet op zin-tekst voor de
volwassene (veldnamen, keuzeknoppen, uitleg): die leest beter in de letter
van het toestel, en zou anders met de koppen wedijveren.

**Hoe hij erin zit.** Als base64 in een `@font-face`, net als de
pictogrammen: geen extern bestand, werkt met de wifi uit. `tools/letter.py`
maakt hem uit `@fontsource-variable/fredoka`:

- vast op 700, één stand van 14 KB; de variabele as zou het dubbele zijn
  en de app gebruikt één dikte. De `@font-face` meldt `600 900`, zodat een
  regel met `font-weight: 900` hem pakt zonder namaak-vet;
- alleen Latijn (ASCII, Latin-1, een paar leestekens);
- cijfers allemaal even breed, het glyph gecentreerd in het bredere vak.
  Fredoka heeft geen `tnum`, dus `font-variant-numeric: tabular-nums` deed
  niets: de klok sprong bij elke tel en de eindstand bij het optellen. De
  1 is van zichzelf twee derde zo breed als de 0;
- deterministisch: de tijdstempel van de bron blijft staan.

`font-display: block`: de letter zit in de pagina zelf, er valt niets te
wachten, en zo knippert er bij het openen geen systeemletter voorbij.

**De trap.** Er stonden twintig verschillende vaste maten in de stijlen,
van 12 tot 30 px, vaak een pixel uit elkaar (15, 16, 17; 19, 20, 22). Nu
zes stappen, `--fs-1` tot `--fs-6`: 12, 14, 16, 20, 28, 40. Wat met het
scherm meeschaalt (klok, totalen, woordmerk, aftelcijfer) houdt zijn eigen
`min()`/`max()`, maar neemt zijn ondergrens van de trap. `--type-label` en
`--type-note` waren de bodems voor tekst die meeschaalt; `--type-note`
werd nergens meer gebruikt en is weg (november 2026). Letterspatiëring
was er in vijf maten (.01 tot .1em); nu twee: 0 voor zin-tekst en
`--track-caps` (.06em) voor hoofdletters.

## Kaarten

`DECKS` bovenaan `index.html`, één regel per kaart. Drie tiers, en ze spelen
niet los van elkaar: `poolFor()` geeft een tier **alle kaarten tot en met zijn
eigen moeilijkheid**. Klein speelt met 108 kaarten, midden met 210, groot
met alle 275.

Een tier is dus een plafond en geen band -- precies wat deze notitie altijd al
beweerde ("de tier zegt tot en met zo moeilijk in plaats van alleen deze
band"). De code deed dat niet. Ze nam één band mee omlaag en liet de rest
vallen, en de reden daarvoor klopte: zonder venster trekt een tafel van
negenjarigen ook peuterkaarten. Die prijs wordt nu betaald -- van een greep
van 24 komen er bij groot zo'n acht uit de makkelijkste band, waar dat er nul
waren, en de stap van Medium naar Moeilijk is daarmee kleiner.

Wat zwaarder woog: het venster zei iets anders dan de knoppen. "Makkelijk /
Medium / Moeilijk" met "3+ / 6+ / 9+ jaar" beschrijft een plafond, en op het
scherm was het verschil alleen te zien aan een telling die van 183 naar 185
sprong: twee kaarten erbij, terwijl de halve bak omwisselde. Wie voor een
gemengde tafel een stap hoger deed, haalde ongemerkt precies de kaarten weg
die de jongste aankon. En die fout is duurder dan saai -- te veel makkelijke
kaarten verveelt, geen enkele makkelijke kaart zet een kind een derde van de
avond vast.

De rest van de oude redenering blijft staan en verklaart waarom dit werkt: de
moeilijkheid van een avond komt maar half uit de kaart. De andere helft komt
uit de ronde, en die is voor iedereen gelijk -- omschrijven, één woord,
zwijgend uitbeelden. Een makkelijke kaart is in ronde 3 nog steeds werk.

Wordt die stap naar Moeilijk te klein, stuur dan bij met kaarten en niet met
code: een grotere moeilijke band trekt het gemiddelde vanzelf omhoog. Trek
**nooit** scheef uit een volle bak -- dan staat er "275 in het spel" boven een
greep die dat niet is, en dat is precies het verschil tussen wat je ziet en
wat je krijgt dat de kaartenbak onmogelijk gemaakt heeft.

Zes regels bij het toevoegen:

- **één betekenis los van context** (geen ⭐, niets cultureel gebonden). Geen
  test ziet dit; dit is mensenwerk;
- **het woord is wat je ziet.** In ronde 2 en 3 heeft een kind dat niet leest
  alleen het beeld. Ziet het een vergrootglas en telt "zoeken", dan raadt de
  ploeg goed en is het fout. Dus de zaak en niet de gedachte erachter: 🔍 is
  "vergrootglas", 😇 "engel", 🎤 "microfoon", en een begrip zonder eigen
  beeld (diploma, verboden, verlegen) is geen kaart;
- **wat op elkaar lijkt, komt niet samen in een potje.** Bij "dinosaurus" en
  "draak" past in ronde 2 hetzelfde woord en in ronde 3 hetzelfde gebaar, en
  de ploeg gokt er dan een. Allebei houden mag: ze staan in een groep in
  `APART`, en `Spel.drawDeck` neemt van elke groep hoogstens één kaart. De
  langst niet gespeelde gaat voor, dus ze wisselen elkaar af. Een eigen kaart
  met een woord uit de groep telt mee. Is de bak te klein (veel weggelegd),
  dan vullen de overgeslagen kaarten het potje aan: de maat die je koos geldt;
- **een ander woord is een regel in `HERNOEMD`.** De telefoon onthoudt
  weggelegde kaarten en wat er laatst kwam op het woord. Zonder die regel ligt
  een weggelegde kaart na de update weer in de bak;
- **geen dubbele emoji of woorden over de tiers heen**, niet alleen binnen
  één tier. Een kaart die in twee tiers staat komt twee keer in hetzelfde
  potje. Zo bleven `hamer` (klein + midden) en `slapen` (midden + groot) lang
  onzichtbaar: per tier klopte het. Sinds een tier een plafond is, is de pool
  van groot de hele verzameling, dus de controle in `test/deck.test.js` dekt
  in één keer alle 275 kaarten. Diezelfde test bewaakt ook dat elke tier
  alles bevat wat eronder zit en met precies zijn eigen band groeit;
- **geen ZWJ-reeksen en geen huidskleur-modifiers.** Die vallen op een oud
  toestel uiteen in losse tekens. Er zitten er nu nul in; de 26 kaarten met
  een variatieselector (☂️ ✈️ ❤️) zijn de veilige soort.

Over de Unicode-versie: hier stond dat alleen emoji tot en met 9.0 (2016)
mochten, en dat de test dat bewaakte. Dat tweede klopte niet -- de controle
meet of een glyph tekent op de máchine die de test draait, en die heeft een
verse letterfamilie. Een splinternieuwe emoji komt daar dus doorheen en staat
op een oude tablet alsnog als ▯. De grens is dus een keuze, geen hek. Er staan
nu bewust nieuwere kaarten in (🧸 🪁 🦥 🪑 🧩 🪐 …); kijk bij twijfel één keer
op het oudste toestel dat in huis meespeelt.

## De bak en de greep

Twee dingen, en ze zijn één keer voor elkaar aangezien. De **bak** is alles
waar ooit uit getrokken kan worden: 108, 210 of 275 kaarten, afhankelijk van
de stand. De **greep** is wat één potje daaruit meekrijgt: 16, 24, 32 of 48.

De 48 is er voor een grote groep. Gesimuleerd met 5 tellen per kaart en
beurten van 30 seconden (6000 potjes) geeft 32 zo'n 17 beurten in 8 minuten
spelen, 48 zo'n 26 in 12 minuten: met vijftien spelers leggen er dan elf
twee keer uit in plaats van twee. Een regel onder de knoppen die de lengte
van het potje noemt, is geprobeerd in een voorbeeld en niet gekozen: de
meeste avonden leest niemand hem.

Op het instellingenscherm stond de greep, als raster onder de kop "Jullie
kaarten". Dat werd gelezen als de bak -- en dan klopt er van alles niet:
"boom zit wel in het spel maar niet in de instellingen" (natuurlijk, het
waren 24 van de 90), en "wat ik daar zie is niet wat ik krijg" (ook waar:
elk nieuw potje trok stilletjes opnieuw, dus wie ná een potje ging kijken
zag een andere 24 dan hij net gespeeld had). Een tik op zo'n kaartje ruilde
hem om, maar alleen voor dat ene potje -- de volgende keer stond hij er
gewoon weer.

Nu staat de bak er, en de greep bestaat pas op het moment dat je op
Beginnen tikt (`drawDeck` in `newGame`, nergens anders). Er ís dus geen
getoonde greep meer die verouderen kan. **Trek nooit opnieuw vooruit** --
zodra er weer ergens een greep klaarligt vóór het potje, is die hele klasse
fouten terug.

Wélke kaarten de greep krijgt, is niet helemaal het lot. Een audit van het
hele spelverloop (november 2026) speelde potjes achter elkaar: uit de 90
makkelijke kaarten kwamen er bij Nog een keer gemiddeld 6 van de 24 terug
uit het potje ervoor, en 11 van de 32. Kinderen onthouden die en roepen ze
voor ze beschreven zijn. De eigen kaarten hadden dat al opgelost (de langst
niet getrokken eerst); de gewone doen nu hetzelfde. `tijdisom.gezien`
bewaart per woord wanneer het laatst in een greep zat, `newGame` werkt het
bij, en `Spel.drawDeck` schudt de bak en zet daarna de oudste vooraan (een
stabiele sortering, dus bij gelijke stand blijft het lot). Pas na drie à
vier potjes komt een kaart terug. Het is een geheugen, geen keuze: niets op
het scherm toont het, en kwijt is gewoon "nooit gezien".

Wat er te kiezen valt zit in de bak, en die keuze blijft staan:
`settings.hidden`, op het wóórd en niet op de emoji, want een tekening kan
ooit door een betere vervangen worden voor hetzelfde woord. Eén lijst voor
alle drie de standen -- dit hangt aan de kaart, niet aan de moeilijkheid.
Elke kaart zit in precies één band, en dus in hoogstens twee standen (een
makkelijke in Makkelijk en Medium, een moeilijke in Medium en Moeilijk).
Wie van Makkelijk naar Moeilijk springt ziet zijn weggelegde kaarten dus
uit de lijst verdwijnen. Daar zijn twee dingen op geprobeerd die allebei
niet deugden, en de les eronder is dezelfde.

Eerst een regel die het uitlegde ("2 weggelegde kaarten horen niet bij deze
stand") -- een zin die een afwezigheid verklaart, in beeld bij iedereen die
één kaart weglegt en daarna van stand wisselt. Daarna het getal op de knop,
dat de hele lijst telde: "Alles terugleggen (2)" boven een lijst zonder één
weggelegde kaart. Dat is erger dan ruis. Het is een knop waarvan je het
effect niet kunt zien, en een getal dat een vraag oproept die het scherm
niet kan beantwoorden ("welke twee dan?").

**Alles op dit paneel gaat over de stand die je voor je hebt** -- de
telling, de zin over trekken, de lijst, en dus ook de knop: hij verschijnt
alleen als er in dít lijstje iets weg ligt, en hij legt ook alleen dít
lijstje terug. Zou hij de hele lijst legen, dan haalde één tik op Makkelijk
ook stilletjes de kaarten terug die op Moeilijk weggelegd zijn.

Dat er in een andere stand nog iets ligt, hoeft nergens te staan: zet die
stand terug en het staat er weer. **Zet daar geen uitleg voor terug** --
niet als zin en niet als getal.

### Die knop verschijnt, maar duwt niets

Hij stond ónder de hint en kwam erbij op de eerste tik, en dat kostte 60 px
(48 knop plus 12 marge): het hele raster zakte, en de tegel waar je vinger
nog op lag zakte mee -- negentig procent van haar eigen hoogte van 67. Bij
het terugleggen van de laatste kaart sprong diezelfde 60 px terug omhoog.
Precies de fout waar `buildCards()` al voor oppast ("dan springt de kaart
weg onder je hand"), alleen langs een andere weg.

Twee dingen aan die fout zijn het onthouden waard. Chrome's **scroll
anchoring** vangt hem op zodra de kop van de bak boven het venster uit
staat -- daar is de verschuiving gemeten nul. Hij valt dus juist in het
geval dat telt: je klapt de bak open en tikt je eerste kaart weg met die
kop nog in beeld. En de knop is met zijn `.btn-plain`-huid het op één na
zwaarste vlak van het paneel, terwijl de code er zelf al bij zei dat het
"het zeldzaamste is wat je hier doet".

De hint en de knop delen nu één rastervak (`.cb-slot`), zodat de sleuf
altijd zo hoog is als de hoogste van de twee. Gemeten op 320, 360, 390,
412, 844 en 768 breed, over vier overgangen (eerste kaart weg, twaalf erbij,
alles terug): nul verschuiving, en één sleufhoogte per breedte.

Dat de hint mag wijken is de kern en geen bezuiniging: **hij belóóft dat het
terug kan, de knop dóét dat.** Wie één kaart terug wil tikt haar tegel --
die staat bleek, doorgestreept en met "weggelegd, tik om terug te leggen"
in haar aria-label.

Wat er níet moest komen: een gereserveerde lege sleuf. Getekend is dat 60 px
niets tussen de hint en de letterbalk, méér dan de 24 tot 48 waarmee dit
scherm zijn velden scheidt, en het leest dus als een ontbrekend element. Een
knop die blijft staan maar dood is, is dat ook -- die zegt niets wat de hint
niet al zei. En in de letterbalk (waar hij zonder één pixel hoogte in past)
draagt hij dezelfde huid als de lettertoetsen, dus las hij als nóg een
letter, en zakte de balk van acht zichtbare letters naar vier -- weg is dan
het teken dat er meer is.

Twee dingen om niet stuk te maken:

- **`visibility`, nooit `hidden` of `display: none`.** Die halen het vak uit
  het raster, en dan zakt de sleuf terug naar de hoogte van de ander --
  gemeten −13 px bij het terugleggen. `visibility` houdt allebei de vakken
  staan én haalt het onzichtbare uit de tabvolgorde en de
  toegankelijkheidsboom. Dat is de vierde keer dat de `[hidden]`-val hier
  toeslaat, en de eerste waar `hidden` niet de oplossing maar de fout is.
- **`#cbVol` blijft erbuiten.** Dat is de weigering bij `MIN_BAK`, en die
  hoort zichzelf juist wél aan te kondigen -- je bereikt hem pas na een tik
  of vijftig.

De prijs, en die is gemeten: op 390 is de sleuf 48 px waar een hint van twee
regels er 35 haalt, dus 13 px erbij als er niets weg ligt. Ligt er wél iets
weg, dan scheelt het 47 (60 tegen 107). Op 320, waar de hint drie regels
haalt, is het nul tegen zestig.

Vier keuzes in de lijst die er anders uitzien dan ze bedoeld zijn:

- **Weggelegde kaarten blijven op hun plek in het alfabet**, verbleekt en
  met een streep door het woord. Ze verhuizen níet naar een groepje
  bovenaan -- dat stond wel in het voorstel, maar dan springt de tegel weg
  onder de vinger die haar net aantikte, en moet je scrollen om te zien
  waar ze heen ging. `buildCards()` bouwt daarom alleen opnieuw op bij een
  andere stand; wegleggen en terugleggen zetten één klasse om.
- **Alfabetisch**, niet in de volgorde van `DECKS`. Die volgorde is er een
  van het schrijven (dieren, dan eten, dan spullen) en kent niemand die de
  app gebruikt. Je komt hier voor één kaart, en de letter is de enige
  manier om haar te vinden -- heen én terug.
- **Eén tik, geen lange druk.** Vasthouden is in deze app het teken voor
  het onomkeerbare, en dit is juist het tegenovergestelde: dezelfde tik
  zet de kaart terug.
- **Een tegel is minstens 96 px breed.** Op de 74 van de oude
  voorvertoning gaf dat vier kolommen van 84 px, en daar past het woord van
  24 van de 275 kaarten niet op één regel: "bouwvakker" brak af als
  BOUWVAKKE / R. Drie kolommen van 114 px laten er drie over. En let op met
  `overflow-wrap: break-word` -- alleen `anywhere` telt mee in de kleinst
  mogelijke breedte, dus met `break-word` groeit het woord dwars over zijn
  buurtegels heen in plaats van af te breken.

De ondergrens (`MIN_BAK`, 48: zoveel als het langste potje) wordt gecontroleerd over **alle drie de
standen**, ook de stand waar je niet in staat. Anders leeg je vanuit Medium
(210 kaarten, ruim zat) de bak van Makkelijk (108) zonder dat er ooit iets
tegenhoudt, en sta je twee avonden later voor een stand die elk potje
dezelfde kaarten trekt. De weigering is de gewone `nudge()`, met een regel
erbij die zegt waarom -- een schud alleen laat de app stuk lijken in plaats
van vol. Wie er onder een lagere ondergrens al meer had weggelegd, houdt dat
zo: er komt niets ongevraagd terug, en een potje van 48 is dan zo groot als
de bak.

Eén ding om te zien en niet uit te rekenen: de telling in de vouwregel
stond eerst rechts uitgelijnd, en dat is precies de kolom waar het zwevende
huisje hangt. "89 in het spel · 1 weggelegd" verdween er half achter zodra
je dat veld in beeld scrollde. Alles op dit scherm lijnt links uit, en dat
is niet toevallig: rechtsboven is van de uitgang.

**Twee stapels, één lade.** Welke kaarten er kunnen komen werd op drie
manieren beantwoord: keuzeknoppen (Moeilijkheid), een kleine vouwregel met
een plus ("Alle kaarten · 90 in het spel") en een rij tegels met een
gestippelde plus (Eigen kaarten). Drie vormen voor één vraag lazen als drie
losse instellingen, en de twee getallen telden niet op: de 90 liet de eigen
kaarten weg en stond op een andere plek dan hun aantal. Nu is er één veld,
**Kaartenbak**, met twee gelijke stapels naast elkaar: Gewone en Eigen,
elk met haar bovenste kaart en haar getal in Fredoka. Zo is elke rij in
Spel een rij gelijke stukken (keuzeknoppen, stapels, keuzeknoppen,
keuzeknoppen), en wie Moeilijkheid omzet ziet de stapel eronder meegaan
(108, 210, 275, met de eerste kaart van die stand bovenop).

- Een tik op een stapel laat hem inzakken (`aria-expanded`, op
  `--paper-2`, zonder schaduw) en legt zijn kaarten in de lade eronder; een
  tik op de andere wisselt, nog een tik sluit. Eén lade tegelijk
  (`settings.lade`): twee open laden duwden Kaarten per potje een scherm of
  drie weg. Geen goud: dat is hier "gekozen", en een open lade kiest niets.
- Zonder eigen kaarten is Eigen een lege plek: gestippeld en plat, zoals de
  plus, met één lege kaart en het getal 0. Een tik opent meteen de maker;
  een lade met alleen een plus erin is een tik voor niets. Na bewaren gaat
  de lade open op de nieuwe kaart.
- In de eigen lade staat alleen de zin dat ze op deze telefoon blijven,
  dan de kaarten. Hoeveel er meedoen staat bij Potje; bij 0 zegt "uit" het
  op de stapel, en wijkt de waaier terug.
- Ook getest: twee gelijke vouwregels onder elkaar (dezelfde vorm, maar een
  formulier zonder beeld), en alles in één rij die opzij schuift (de stapel
  gewone kaarten leek er één kaart meer tussen, en Aan/Uit kwam en ging nog).

## Eigen kaarten

Er stond één zelfgemaakte kaart in `DECKS` (🦸 "Max H"), met de hand in de
code gezet. Dat het spel van jullie is, is wat kinderen het hardst laat
gieren: oma uitbeelden, of de hond. Eigen kaarten maken dat mogelijk zonder
code: een foto of tekening en het woord, in Instellingen.

- **Leeg nodigt de rij uit, ze telt niet.** Zonder eigen kaarten is de
  rij Eigen de enige wenk naar een eigen kaart: een gestippelde plus en
  "Maak je eerste kaart", en een tik opent meteen de maker. Er stond een
  "0 ›" naast, en dat las als een lege lijst in plaats van een uitnodiging;
  het getal komt pas met de eerste kaart. Meer wenk is overwogen en niet
  gedaan: voorbeelden op de regel ("Oma, de hond, de knuffel") zei niets wat
  de maker niet meteen laat zien, een lege kaart achteraan Gewone ziet na 108
  tegels niemand, en een stip op het tandwiel zet iets op de titel, die
  alleen het merk en de knop heeft.
- **Een vast aantal, de langst niet getrokken eerst.** Je kiest 0, 2, 4
  of 8 ("In elk potje", bovenaan Eigen), standaard 4. Een aantal en geen
  deel: eerst was het ⅛, ¼ of ½ van het potje, en dan stond er op de
  knoppen 0 3 6 12 bij 24 en 0 4 8 16 bij 32. Je koos een deel en zag een
  aantal, dus leek het of de app je keuze veranderde. Nu is 4 altijd 4, en
  je denkt toch in foto's ("we hebben er vijf"), niet in delen. 8 is de
  helft van de kleinste greep, dus elke knop kan bij elke maat. Met minder
  eigen kaarten draagt de eerste knop die meer vraagt hun aantal (met twee:
  0, 2 en verzonken 4 en 8), de knoppen erna liggen verzonken met hun eigen
  getal, en de keuze blijft bewaard voor wie er later bijmaakt. Naast de
  naam staat de uitkomst bij de maat van nu ("4 van de 24, om de beurt").
  Een bewaard deel wordt bij het laden het aantal dat er het dichtst bij
  ligt. Niet hoger dan de helft: met de
  helft zat na drie avonden steeds hetzelfde gezicht in elk potje en was oma
  geen verrassing meer. Los erdoor schudden was het andere uiterste: bij 275
  kaarten komt een eigen kaart dan bijna nooit, en daar maakte je haar niet
  voor. `laatst` wordt gezet als de kaart getrokken wordt (`newGame`), dus
  elke kaart komt aan de beurt.
- **Nul is uit.** "Bobby" zegt een vriendje niets, en in ronde 2 en 3 kan
  het die kaart niet raden. Dit is de enige plek waar het spel de regel
  "één betekenis los van context" bewust loslaat, dus moet je die keuze
  kunnen terugdraaien: 0 bij "In elk potje". Een aparte Aan/Uit
  stond ver van de vraag die er echt toe doet (hoeveel), en een oude Uit
  wordt bij het laden 0. Bij 0 wijken de beelden in de tegels en in de rij
  terug, en staat "uit" onder de naam. Boven de kaarten staat geen zin: de
  lege kaart met de plus legt zichzelf uit, en dat ze op de telefoon
  blijven verandert niets aan wat je doet.
- **Het woord wint van een gewone kaart.** Een foto van je eigen hond heet
  "hond"; weigeren voelde als een fout van de app. De gewone kaart met dat
  woord blijft uit het potje zolang de eigen bestaat. Twee eigen kaarten met
  hetzelfde woord blijven geweigerd: dan weet niemand welke telt.
- **Een kaart zonder beeld bestaat niet.** Een kaart met alleen een woord is
  voor wie niet leest een lege kaart (de harde eis). Is een beeld weg, dan
  gaat de kaart uit de lijst bij de start en uit de stapel van een bewaard
  potje.
- **De foto in kleur, zonder kader.** Emoji zijn al kleur, en een kind
  herkent oma op een foto sneller dan op een gestileerde. De inktlijn van
  `.glyph` legt om een vierkante foto een kader van 4 px, en dat is op de
  kaart een derde rand (kaart, gouden band, kader) en in de tegel een kader
  in een kader; op de telefoon las het als een fout. Een foto ligt daarom kaal
  op het papier (`.kaal`), ook in de maker, de tegels en `#kijk`. Gedrukt in
  rasterpunten paste beter bij het bord, maar op kaartmaat herken je er geen
  gezicht meer in.
- **Hetzelfde raster als de gewone kaarten, met één lege kaart vooraan.**
  Een rij die opzij schoof verstopte bij tien kaarten de meeste uit beeld;
  in de lade lopen veertig tegels gewoon naar beneden door, en de lade is
  dicht als je haar niet nodig hebt (zie Het instellingenscherm). Vooraan
  staat een lege kaart met een stippelrand en een plus, ook als de rij leeg is: ze
  leest als "kaart erbij" en staat altijd op dezelfde plek. Ze ligt plat,
  zonder schaduw: stippelrand en slagschaduw samen zeiden "lege plek" en
  "stuk dat hier ligt" tegelijk. Een druk kleurt haar `--paper-2`, zoals een
  putje. Een volle tegel met een plus verloor de lege plek, een tegel in de
  stippelrand gaf een rechthoek in een rechthoek. Twee tegels
  (camera en potlood) zonder naam stonden tussen de kaarten, zagen eruit als
  kaarten, en lieten je in de maker vastzitten in de soort waarop je had
  getikt; een derde voor toveren zou niemand meer raden.
- **Foto of tekening kies je in de maker.** In de kop staan Foto en Tekenen
  als keuzeknoppen, zoals de keuzes in Instellingen (goud met een vinkje).
  Wisselen houdt het woord, en wat er al gemaakt was blijft als klad liggen:
  terugwisselen brengt het terug. Een nieuwe kaart opent in de soort van de
  vorige keer, de eerste keer op de foto. Een bestaande kaart heeft de keuze
  niet: wisselen zou haar beeld weggooien. Twee knoppen in het veld ("+ Foto",
  "+ Tekening") zeiden meteen welke soorten er zijn, maar herhaalden die
  keuze en stonden los van de kaarten.
- **Een eigen scherm, en het vierkant is de kaart.** Het beeld in het
  vierkant, het woord eronder, op de plek waar het in het spel komt.
  Schuiven met één vinger, knijpen met twee. De maker was een paneel over
  een gedimd scherm, het laatste op Instellingen nu Kaarten en Zo speel je
  eigen schermen zijn. Als scherm (`#s-maker`) werkt hij zoals die: de titel
  in de band (Nieuwe kaart, Kaart aanpassen), de uitgang rechtsboven met de
  pijl terug (geen kruis: er sluit geen paneel), terugvegen. Foto en
  Tekenen staan onder de titel. Het vierkant is staand zo breed als de kolom
  (358 px op 390, was 274 in het paneel: zo'n 70% meer vel om op te
  tekenen), maar nooit zo hoog dat Bewaren op een gewone telefoon onder de
  rand valt; op 320 bij 568 is het 240 en rol je even. Liggend staat de
  titel boven, de kaart links en de rest rechts.
- **Geen − en +.** Na een foto stonden er vier knoppen onder het vierkant:
  opnieuw, kleiner, groter, album. Kleiner en groter deden wat knijpen al
  doet, en een foto staat bij het openen al passend in het vierkant. Wat het
  kost: wie niet weet dat je kunt knijpen, kan niet inzoomen.
- **Bewaren wijst de weg.** Bewaren is goud zodra er een beeld is. Een
  grijze knop die pas met een woord oplicht, zei niet waarom hij niets deed;
  met het toetsenbord weg viel de woordregel niet op. Nu laat een tik zonder
  woord de woordregel schudden en opent het toetsenbord, zoals elders een
  losse tik voordoet in plaats van te weigeren.
- **Niets gaat verloren.** Wie per ongeluk op terug tikt of terugveegt,
  vindt de niet bewaarde kaart terug bij de volgende tik op de plus
  (een klad per soort). Geen
  "weet je het zeker?": dat is een vraag in tekst. Weggooien kost twee tikken
  (de knop wordt inkt en vraagt het), geen lange druk, want die is alleen
  voor stoppen.
- **Opslag.** De lijst in `localStorage`, de beelden als JPEG van 512 px
  (zo'n 50 kB) in IndexedDB, hoogstens veertig. Safari wist de gegevens van
  een site in een tabblad na zeven dagen zonder bezoek; daarom vraagt de
  eerste bewaarbeurt `navigator.storage.persist()`. Een geïnstalleerde app
  heeft daar geen last van. Zonder IndexedDB (een privévenster) staat het
  veld er niet.
- **De camera zit in de kaart.** Een nieuwe kaart opent op de zoeker: het
  vierkant toont de camera precies zoals de foto op de kaart komt, en eronder
  liggen het album, de sluiter en omdraaien. De keuze van de telefoon zelf
  (`<input type="file">`) haalde je uit de app naar een ander scherm met
  andere knoppen; zo blijft alles op de kaart. De sluiter is de enige cirkel
  op het paneel: 80 px, met het fototoestel van de Foto-chip erin, en
  `--lift-2`, want afdrukken is zolang de camera
  loopt waar het paneel voor is; een tik op de zoeker zelf drukt ook af.
  Omdraaien staat er alleen als er twee camera's zijn, en houdt dan zijn
  plek (`visibility`), zodat de sluiter in het midden blijft.
- **Een spiegel in de zoeker, niet op de kaart.** De voorcamera spiegelt in
  de zoeker, zoals je jezelf verwacht te zien; de foto wordt ongespiegeld
  bewaard, zoals de camera van de telefoon dat doet.
- **Afdrukken klikt.** Eerst stond het beeld bij afdrukken alleen stil: geen
  klank, geen trilling, en met de voorcamera klapte het zichtbaar om van
  gespiegeld naar echt. Nu klapt de sluiter dicht: twee inktplaten van boven
  en onder (`.mk-plaat`, `sluitPlaten()`), 70 ms op `--e-weg`, 50 ms dicht,
  180 ms open op `--e-uit`. Achter de dichte platen wisselt de zoeker voor de
  foto, dus de spiegeling klapt niet meer in beeld om. Daarbij `Snd.klik()`
  (een droge klik bij de druk, een rondere klak als de platen opengaan) en
  `Tril.klik()` (30 ms, als ze dicht zijn). Platte inkt met harde randen: een
  witte flits of een vervaging valt buiten het papier. De platen zijn de
  druk van de vinger die het beeld raakt (Drukken), geen eigen leven. Het
  beeld komt uit de zoeker op het moment van de tik, niet na de platen.
  Getoetst tegen een omdraai van de zoeker (trager, 0,3 s, en omdraaien
  betekent "wat nu komt") en tegen alleen klank en trilling (dan blijft de
  sprong van de voorcamera). Bij beperkte beweging geen platen, wel klank
  en trilling.
- **Zonder camera het album.** Geen `getUserMedia`, geen toestemming of geen
  camera: dan is het vierkant leeg met het albumteken, en een tik opent de
  keuze van de telefoon, die daar ook zijn eigen camera aanbiedt. Een nee
  wordt onthouden tot de app sluit, zodat niet elke kaart opnieuw vraagt.
  Een iPhone vraagt in een geïnstalleerde app bij elke start opnieuw; dat is
  WebKit en niet te omzeilen. Wat de browser niet kan lezen (HEIC op
  Android) wordt geweigerd zoals overal: het vierkant schudt.
- **De camera gaat uit** bij afdrukken, sluiten, `visibilitychange` en
  `pagehide`, anders blijft het lampje branden. Komt de app terug terwijl de
  zoeker openstond, dan gaat hij weer aan.
- **Of je tekent haar.** Niet elk ding heeft een foto, en een kind tekent
  zelf graag. De potloodtegel opent de maker op een vel in hetzelfde vierkant. Een
  dunne en een dikke pen, een emmer, een gum, een stap terug en alles weg:
  genoeg voor een kind van vier, zonder menu. Wie de gum pakt,
  heeft geen kleur meer gekozen; een tik op een kleur pakt de pen weer.
  Een nieuwe tekening begint op de dikke pen (26 op 512): met de dunne (10)
  werd een lijn op de tegel in Eigen kaarten ongeveer 2 px, en een kind
  tekent grof. Fijn tekenen is één tik op de kleine stip.
- **Dun en dik zijn twee knoppen.** Eerst was het één pen die bij een
  tweede tik van dikte wisselde; dat vond je alleen per toeval. Met de staf
  uit was er plek: twee knoppen met een kleine en een grote stip in de
  kleur van nu, goud is wat geldt. Zes knoppen, zoals met de staf, dus het
  past op 320 px.
- **Het gereedschap is zo breed als de kleuren.** Het stond smaller en
  gecentreerd onder een rij die van rand tot rand liep: twee randen. Nu zes
  vierkante tegels van hoogstens 44 px met tekens van 62%, verdeeld over de
  breedte; is de rij smal (256 px, op 320 en liggend), dan krimpen ze zodat
  er 8 px tussen blijft, anders ligt een schaduw op de buurtegel.
- **Twee groepen, gescheiden door lucht.** Dun, dik, emmer en gum zijn vier
  manieren om te tekenen, je kiest er één; de gum hoort er dus bij. Stap
  terug en weg doen iets met wat er al staat en staan rechts. Een grijs
  streepje ertussen las als een losse veeg. Eén strook met inktlijnen
  (zoals Foto/Tekenen) was ook duidelijk, maar een nieuw soort stuk; lucht
  houdt gewone tegels. Alleen lucht was op 320 px te weinig (12 px tegen
  8), dus krimpen de tegels daar tot 32 px, zodat er tussen de groepen
  minstens 32 px ligt.
- **De kleur van nu staat op de knoppen.** De stippen van dun en dik en de
  verf in de emmer (de onderkant en de druppel, via `--verf`) dragen de
  gekozen kleur, met een inktrand: een gouden stip viel weg op de gouden
  knop die aan staat.
- **Het lege vel zegt "teken hier".** Een leeg papieren vlak met een rand
  in `--paper-2` las als niets. Leeg krijgt het vel wat het lege fotovak
  heeft: een gestippelde rand en het teken van de knop, hier het potlood
  (`.blanco`). De rand is een laag erboven (`::after`), geen border, zodat
  het doek niet verschuift. De eerste aanraking haalt hem weg; na alles weg
  of een stap terug tot leeg komt hij terug.
- **Het vierkant krimpt tot Bewaren in beeld is.** Onder het vierkant staat
  met tekenen 470 px; de ondergrens van 240 duwde Bewaren op 360x640 en
  375x667 onder de rand. Nu 180, en kleiner wordt tekenen te krap. Sinds
  de zin "Staat al in het spel" onder Bewaren staat, past Bewaren ook op
  320x568. Het toetsenbord
  telt niet mee: op Chrome (sinds 108) en Safari schuift het over de
  pagina en verkleint het de layout niet.
- **De eerste aanraking sluit het toetsenbord.** Gemeten: met de focus op
  het woord verzet een tik de focus, een streep niet. Het toetsenbord bleef
  dan op en lag over de kleuren en Bewaren. Een streep die het toetsenbord
  meteen sluit gaat ook mis: het scherm schuift terug onder de vinger en de
  lijn veegt mee. Dus sluit de eerste aanraking op het vel alleen het
  toetsenbord, zonder streep. Een tik op het gereedschap sluit het ook en
  doet wat de knop doet (Safari geeft een knop geen focus, dus expliciet).
- **"Staat al in het spel" staat ook in de woordregel.** De zin onder het
  woord ligt op een iPhone onder het toetsenbord, juist terwijl je typt.
  Het teken van de gewone kaart staat daarom ook rechts in de regel
  (`#mkWoordTeken`), die de browser altijd in beeld houdt; de tekst wijkt
  aan beide kanten even ver, zodat hij in het midden blijft. De zin zelf
  staat onder Bewaren: onder het woord was zijn lege sleuf van twee regels
  meestal een gat boven de kleuren. Zo past Bewaren ook op 320x568 zonder
  rollen.
- **Acht tekenkleuren zijn inhoud, geen betekenis.** Inkt, rood, oranje,
  goud, groen, blauw, roze en bruin. Oranje en roze kwamen erbij omdat een
  vos, een varken, een wortel of een flamingo zonder ze niet te tekenen is.
  Ze staan op één rij: een staal is hoogstens 38 px en krimpt op 320 px
  tot zo'n 29, met een raakvlak dat boven en onder groter is. "Kleur betekent één ding" gaat over de stukken van het
  bord; wat er op een kaart staat is inhoud, net als de kleuren van een
  emoji. De knoppen zelf houden de regel: gekozen is goud.
- **Een tekening is doorzichtig en krijgt de pen.** Bewaard als PNG zonder
  achtergrond, zodat het papier van de kaart erdoor komt en `Pen` om elke
  lijn een inktrand legt, zoals om een emoji. Om een vrije vorm is dat een
  lijn, geen kader. Aanpassen tekent verder op het bewaarde beeld; een stap
  terug haalt alleen wat er in deze beurt bij kwam.
- **De pen ligt al op het vel.** Zonder die rand in de maker gaf de kaart een
  verrassing: een rode lijn werd rood in zwart, een zwarte werd dikker, een
  vlak kreeg een omtrek. `tekenRand()` legt dezelfde twee ringen als `Pen`
  op een canvas onder het vel (`#mkRand`), in verhouding tot de kaart (4 px
  op een teken van zo'n 262 px: `RAND_DEEL`). Hij komt erom als de vinger
  loslaat, na een emmer en na een stap terug, niet tijdens de streek: dat
  kost op een vertraagde browser (zes keer) zo'n 50 ms, te veel per
  beweging. Een getoverde tekening ligt kaal, dus hier ook (`getoverdVel()`).
  Een foto krijgt geen pen: om een vierkant is dat een kader.
- **De emmer lekt niet door een kier.** Een kind sluit een lijn zelden; door
  het kleinste gaatje werd het hele vel geel, en op de kaart was dat een
  vierkant met een rand. Een kier tot de dikke pen (`KIER`, 13 op 512 als
  straal) telt als dicht: de emmer vult eerst wat verder dan `KIER` van een
  lijn ligt, en groeit dan binnen dezelfde kleur terug tot tegen de lijnen,
  hoogstens anderhalve `KIER` ver, zodat ook de hoeken vol komen. In de
  kier zelf steekt de verf een paar pixels naar buiten; de inktrand dekt
  dat. Tik je in een stuk smaller dan de kier, dan vult hij gewoon.
- **Stap terug begint bij de laatste emmer.** Opnieuw tekenen deed elke
  vulling opnieuw: na twintig emmers 1,3 s op een zes keer vertraagde
  browser. Elke emmer bewaart nu het vel erna (`a.na`, de laatste `NA_MAX`,
  zes, want elke kopie is 4 MB); `tekenDoek()` begint bij de laatste kopie.
  Nu zo'n 70 ms, de rand inbegrepen.
- **Alles weg is een stap.** De prullenbak duwt `{ wis }` op de stappen in
  plaats van ze te legen, zodat een stap terug de tekening teruggeeft, ook
  het bewaarde beeld van een kaart die je aanpast. Eén tik van een kind op
  de prullenbak kostte de hele tekening. Wat er nu op het vel ligt, en dus
  of Bewaren mag, rekent `opVel()` vanaf de laatste wis.
- **Tekenen op 1024, bewaren op 512.** Het vel van 512 werd op een
  telefoon (358 px breed, 3x) zo'n twee keer opgeblazen: zachte randen.
  Het canvas is nu `VEL` (1024) groot; de stappen rekenen in punten van
  512 en `doekBlob()` verkleint bij het bewaren, zodat de kaart precies
  blijft wat ze was. De emmer vult per pixel van het vel: zo'n 10 ms in
  plaats van 2,5.
- **Een lijn is een bocht, geen veelhoek.** Een telefoon geeft één
  `pointermove` per beeld; een snelle cirkel van een tiende seconde werd zo
  een twaalfhoek. De lijn neemt alle punten van de vinger
  (`getCoalescedEvents()`) en loopt als bocht door de middens ertussen.
  Tijdens het tekenen gaat het vel van vóór de streek terug en komt de hele
  streek erop, zodat hij er net zo uitziet als na terug of bewaren.

## Toveren

**Staat uit sinds 7 november 2026.** Max wilde de staf niet meer in de
maker: Foto en Tekenen volstaan. De code en de Worker blijven; `TOVER_URL`
is leeg, het adres staat in `TOVER_ADRES`, en `test/deck.test.js` zet de
staf aan met `__tijd.zetTover(true)` zodat hij getoetst blijft. Weer aanzetten
is één regel.

Een tekening uit een woord: typ "kameel", tik op de toverstaf, en een
tekening in de stijl van de app landt op het doek van de tekenmaker. Gekozen
op 4 november 2026, na drie mockups (Tover een kaart, Foto tekenen of
toveren); de afwegingen staan hieronder.

- **Een Cloudflare Worker, geen sleutel in de app.** `worker/tover.mjs`
  roept Workers AI aan via een binding; `index.html` kent alleen het adres.
  Uitgerold door `.github/workflows/worker.yml` met het geheim
  `CLOUDFLARE_API_TOKEN` (sjabloon "Edit Cloudflare Workers"), los van
  GitHub Pages. Vanaf de ontwikkelmachine zijn `api.cloudflare.com` en
  `workers.dev` niet bereikbaar; daarom rolt GitHub uit en tekent GitHub het
  proefvel (`workflow_dispatch` met `proef`, op de branch `tover-proef`).
- **Twee stappen.** Een klein taalmodel (Llama 3.1 8B) zet het woord om naar
  Engels en keurt het: FLUX begrijpt Engels het best, en het taalmodel is het
  slot voor wat niet op een kinderkaart hoort. Daarna tekent FLUX.1 schnell
  in vier stappen een vlakke tekening met een dikke zwarte lijn op effen crème.
- **Alleen het woord gaat de deur uit.** Geen foto, geen naam, geen adres.
  Cloudflare traint niet op wat Workers AI verwerkt en bewaart niets na het
  antwoord, zolang er geen logging aan staat (`observability` uit).
- **Begrensd.** Alleen `https://maxoftheday.github.io` mag hem aanroepen
  (CORS, `text/plain` zodat er geen preflight is), per adres twaalf per
  minuut (rate-limit-binding), en per dag het gratis budget van 10.000
  neurons: zo'n honderdvijftig tekeningen. Daarna weigert Workers AI tot
  middernacht UTC; op het gratis plan kost het nooit geld.
- **Antwoorden.** `{ beeld }` als data-URL, of `{ fout }`: `nee` (verboden
  of afgekeurd woord), `druk` (de limiet per minuut), `op` (het dagbudget),
  `stuk` (iets anders). De app maakt van elke fout dezelfde schudbeweging;
  alleen `op` krijgt een eigen teken.
- **Getoetst** in `test/tover.test.js` met een nagebootste Workers AI. Of de
  tekening mooi is, ziet alleen een mens: daarvoor is het proefvel.
- **De staf zit in Tekenen, niet in een derde soort.** Een getoverde kaart ís
  een tekening: daarna kun je bijkleuren en gummen. Een derde knop "Toveren"
  naast Foto en Tekenen was een weg te veel. Een gouden tegel naast het
  woord las als "OK"; midden op het lege vel zegt de staf "hier komt het",
  zoals het album in het lege fotovak. Grijs en gestippeld zonder woord (een
  tik wijst de woordregel aan), goud met woord; "Klaar" op het toetsenbord
  tovert ook. Staat er iets op het vel, dan staat de staf in het gereedschap,
  voor nog een. Op het lege vel is hij rond, met `--lift-2`: de fiche van
  Tekenen, zoals de sluiter die van Foto, want toveren is dan waar het vel
  voor is.
- **Een getoverde tekening is een stap.** Ze komt als één actie in
  `mk.acties` die het vel vervangt; stap terug haalt de vorige terug, de
  prullenbak alles. De crème achtergrond knipt de telefoon weg (`knipUit()`,
  vanaf de randen, met een halve rand), zodat ze doorzichtig is zoals een
  getekende, en snijdt haar bij tot de tekening (`snijBij()`): FLUX liet de
  helft van het vel leeg, en dan stond ze een maat kleiner dan een emoji.
- **Een getoverde kaart ligt kaal.** Ze heeft haar eigen zwarte lijn. De pen
  van `.glyph` erom gaf een dubbele, vlekkerige rand: om de lijn van FLUX,
  een witte snijrand en een slagschaduw. Uit drie versies naast elkaar op de
  kaart (de pen houden, de rand ook wegknippen, geen pen) las alleen "geen
  pen" als dezelfde wereld als de emoji. De kaart onthoudt het
  (`getoverd`); wie op een getoverde kaart bijtekent, houdt haar kaal. De
  stijl noemt geen "sticker" meer: dat woord gaf de snijrand en de schaduw.
- **Wachten is rastertoon.** Terwijl Workers AI tekent (twee tot vijf tellen)
  liggen er punten op het vel (`stipveld()`, inkt op papier zoals de titel)
  en blijft de staf ingedrukt; om de 0,9 tel (`TOVER_TEL`) drukt hij een ring
  door de punten vanaf zijn rand (`toverGolf()`), zoals de klok elke tel bij
  het aftellen. Geen draaiend wieltje, geen ring bij de landing, geen
  trilling. Eerst zwollen alle punten samen aan en af; dat was beweging
  zonder dat iets drukte, en de staf zelf deed niets. Zonder net een
  wifi-teken op de staf, met het dagbudget op de zandloper (`#i-glass`);
  een afgekeurd woord of een andere fout laat de staf schudden.

**De Workers.** `worker.yml` rolde de toverstaf en de foutenbak uit zonder
hun tests, en met de nieuwste `wrangler@4`. Nu draaien `tover.test.js` en
`fout.test.js` eerst (een tel, op kaal Node), en is de versie vast
(`WRANGLER`, 4.159.0: de versie van de laatste geslaagde uitrol).

## Al in het spel

Wie een eigen kaart maakt met een woord dat al een gewone kaart is, ziet
onder het woord het teken van die kaart en "Staat al in het spel. Jouw kaart
neemt haar plaats in." (`#mkAl`, `gewoneKaart()`). Bewaren blijft mogen: een
eigen kaart verdringt de gewone met hetzelfde woord, en dat is vaak precies
de bedoeling (jullie eigen hond). Vergeleken over alle standen, zonder
accenten ("pinguin" is "pinguïn").

- **Een regel, geen kaartje en geen spook.** Uit drie versies: een kaartje
  naast het woord zonder zin liet raden wat het betekende, en het teken vaag
  op het lege vel botste met de staf en las als "teken dit na". De maker is
  voor de volwassene, dus een zin mag.
- **Een vaste sleuf.** De zin komt bij de letter die het woord afmaakt, en
  liet dan kleuren, gereedschap en Bewaren 38 px verspringen terwijl je
  typt. Nu houdt hij altijd twee regels vrij en wisselt hij met
  `visibility`, zoals de sleuf van hint en Alles terug op Gewone.
- **Geen vaste beeldbank.** Een zoekfunctie over emoji of OpenMoji zou vooral
  kaarten vinden die al in het spel zitten; eigen kaarten zijn voor wat geen
  beeldbank heeft (de camera) en wat er tussenin valt (de staf).

## Weggaan kost niets

Android sluit de app bij de tweede terugveeg als er tussen de twee vegen
niet getikt is, wat de app ook in de geschiedenis zet. Dat is Chrome's
[history manipulation intervention](https://chromium.googlesource.com/chromium/src/+/127.0.6533.99/docs/history_manipulation_intervention.md):
een document dat zonder tik een invoer toevoegt, wordt bij de terugknop en
het terug-gebaar in zijn geheel overgeslagen. Een veeg is geen tik, dus de
invoer die na de eerste veeg terugkomt, telt niet. Alle invoeren van één
document delen die vlag, dus een voorraad invoeren (PR #85) helpt niet, en
`history.back()` uit een test valt er buiten -- daarom zag Playwright het nooit.
`CloseWatcher` heeft dezelfde regel.

Het vangnet blijft (één invoer, de eerste veeg opent het pauzepaneel, en na
een tik vangt het weer). Wat veranderde is dat weggaan niets meer kost:
`bewaarBeurt()` bewaart bij `visibilitychange` en `pagehide` de lopende beurt,
afgerond via `Spel.onderbreek()`. De punten blijven, de kaart in beeld komt
bovenop de stapel, en dezelfde ploeg gaat op de overdracht verder met haar
resttijd (minstens `MIN_REST`, vijf tellen; de zandloper op de opdrachtkaart
toont die resttijd). Dat dekt ook herladen, vergrendelen en een toestel dat
de app opruimt. Voorheen werd een onderbroken beurt overgespeeld, met
kaarten die de ploeg al gezien had.

Een beurt die eindigt, bewaart zichzelf meteen (`bewaarEinde()`): bij tijd
om en op de tik van de laatste kaart, op een kopie zoals ze na de wissel is.
Alleen op de overdracht bewaren liet een gat van ruim een seconde (stempel en
omdraai) waarin herladen de hele beurt wiste, gemeten tot zestien punten.

Na een herlaadbeurt ligt onze invoer nog in de geschiedenis; `backGuard`
wordt bij de start uit `history.state` gelezen, anders kwam er een tweede
bij en deed de eerste veeg op de titel niets.

Ook de eindstand overleeft het: `winner()` bewaart het uitgespeelde potje
als `"uit"`, en de app opent daarop weer op de eindstand tot je dat scherm
verlaat (huisje, terug of "nog een keer"). Trillen wacht dan op een eerste
tik, want zonder tik weigert de browser `navigator.vibrate` met een
waarschuwing.

### Wegklikken midden in een omdraai

Twee keer 0,3 s waarin wegklikken de beurt liet lopen (gevonden in de review
van 6 november, met een nagebootste `visibilitychange`). Na verder draait de
pauzekaart dicht en pas dan loopt de klok; het paneel stond nog open, dus
`openPause()` deed niets en de klok liep na het omdraaien buiten beeld. Na
start draait de opdrachtkaart weg en pas dan begint het aftellen; het scherm
heette nog `handoff`, dus er werd niets afgebroken, en aftellen en beurt
liepen op hun timers in de achtergrond. Nu breekt wegklikken het dichtdraaien
af (`stopPauzeDicht()`, het paneel blijft liggen) en begint start niet als de
app uit beeld is (de kaart komt terug, zoals bij een afgebroken aftellen).

Een derde omdraai is die op nul, van het startsein naar het eerste woord
(0,14 s). Wegklikken brak het aftellen af, maar de omdraai liep door en begon
de beurt onder de overdracht: een klok die liep, en een kaart die bij de
volgende start uit de ronde viel. De omdraai kijkt nu of er nog geteld wordt.
`test/toestel.test.js` ("weg op de grens") toetst beide, en
`npm run test:chaos` telt na elke stap de kaarten.

`Snd.stil()` zet de audiocontext stil zodra de app uit beeld raakt: anders
speelde de staart van de fanfare of de ploegklank van een beurt die in de
adem na tijd-om afliep in je broekzak verder. `ac()` maakt hem bij de
volgende cue weer wakker, zoals na een telefoongesprek.

Een lange druk op een `<img>` (een eigen kaart) opende op Android het
beeldmenu van Chrome (downloaden, delen) over het lopende spel. Beelden
nemen daarom geen aanraking aan; de druk valt door naar de kaart of knop
eronder. Draaien vastzetten tijdens een beurt (`screen.orientation.lock`) is
voorgesteld en voorlopig niet gedaan.

## Een latere stap loopt via na()

Bij de code-gezondheidscheck van november 2026 waren acht van de laatste
twintig pull requests een overgang die op het verkeerde moment afging
(#178, #179, #180, #183, #184, #191, #195, #197). Elke overgang was een
kale `setTimeout` met een eigen bewaker, zoals `if (current === "winner")`
of `if (!G || current !== "play") { ...opruimen...; return; }`, en een
vergeten bewaker was de fout. Twee echte gaten zaten er nog: Spelen op de
titel en Nog een keer op de eindstand riepen `newGame()` na `OMDRAAI` ook
als je in die 140 ms al naar de instellingen of naar huis was gegaan.

`na(ms, stap, af)` onthoudt het scherm waarop hij begon; `show()` naar een
ander scherm breekt hem af en roept `af()`. Geen toestandsmachine: die zou
het hele spelverloop herschrijven voor een winst die de helper ook geeft.
Een stap die vaker opnieuw begint op hetzelfde scherm (de dieren op de rand
van de overdracht, de tellen van het aftellen) houdt zijn eigen timer met
een eigen clear. Een willekeurige tik-test (3.450 stappen: tikken, lang
drukken, terugvegen, herladen, wegklikken) vond voor en na geen fout.

## Beeld voor beeld nagelopen

Een volledig potje, beeld voor beeld opgenomen (CDP-screencast, de beelden
gesorteerd op hun tijdstempel: de screencast levert er soms een te laat,
en dat leest als een flits die er niet is), op de drie maten en op een
4x tragere processor. Wat er gevonden en rechtgezet werd:

- **De klokband knipperde bij elke goed, pas en terugnemen.** De kopie van
  de kaart die wegvliegt (`kaartSpook()`) werd zonder band gemaakt en lag
  twee, drie beelden over de echte. Nu houdt de kopie haar band: ze vertrekt
  precies zoals ze eruitzag, en de band op tafel wordt nooit bedekt.
- **De stapel sprong bij pauze en verder.** Hij verdween in één beeld voor
  de kaart begon te draaien, en stond bij verder in één beeld weer vol, met
  een leeg papieren vel waar de kaart nog moest landen. Nu draait hij mee
  om (`draaiPauze()`, `kaartBoven()`, `.stapel-om`), zoals op nul.
- **Goed liep bij tijd om door saliegroen.** De achtergrond had een
  overgang van 60 ms, en die mengt groen met papier. Nu springt de kleur
  in één keer om als de knop geland is: inzakken is de beweging, de kleur
  is een stand.
- **De ploegkleur stond twee beelden als losse stip.** `kleurUitKaart()`
  begon de cirkel op de halve kaart terwijl die kaart nog 0 breed was. Nu
  wacht de cirkel (hoogstens acht beelden) tot de kaart een derde breed
  is, zodat hij altijd van achter de kaart komt.
- **De rimpel van start en het afbreken van het aftellen**: zie "Op nul landt de kaart".

Wat bleef: de wissen van Nog een keer en naar huis snijden even door
kaart en knop terwijl die groeien; dat is de wis zelf. Op een 4x tragere
processor kost een tik op goed een beeld van zo'n 125 ms, vooral voor de
inktlijn om het volgende teken. De testbrowser tekent canvassen op de
processor, een telefoon op de grafische chip; het canvas verplaatsen in
plaats van kopiëren en vooraf leegmaken in rusttijd veranderden in de
testbrowser niets en staan er dus niet in.

## Een fout meldt zichzelf

Een fout op de telefoon van een andere familie zag niemand: er was geen
log, en wie schrijft er nu "het bleef hangen op de overdracht"? Drie
manieren lagen op tafel: niets, de laatste fouten meesturen met de
Contact-mail, of ze vanzelf naar een eigen Worker sturen. Max koos het
laatste (november): dan zie je een fout zonder dat iemand iets hoeft te
doen.

- **Wat er meegaat**: de melding met regel en kolom, het scherm
  (`current`), de versie (`document.lastModified`, de datum van het
  bestand zoals Pages en de service worker het geven) en de browser in een
  paar woorden (`browserKort()`). Geen kaarten, geen woorden, geen foto's,
  geen instellingen. Het adres ziet Cloudflare wel, maar de Worker bewaart
  het niet: het dient alleen de rate limit.
- **Hoe**: `navigator.sendBeacon` met tekst, zodat er geen preflight is en
  een melding vlak voor het sluiten van de app nog weggaat. Elke fout één
  keer per bezoek, hoogstens `FOUT_MAX` (5).
- **Alleen vanaf de echte site.** Op elke andere herkomst (de tests, een
  kopie, `file://`) is `FOUT_URL` leeg en gaat er niets weg.
- **Het eerste script.** De melder stond eerst in het hoofdscript. Een
  proefrelease met één foute regel (november) liet zien wat dat kostte: een
  syntaxfout houdt het hele script tegen, ook de luisteraars, en de app die
  niet startte meldde niets. Juist die breuk wil je horen. Nu is de melder
  een eigen `<script id="foutmelder">` vóór alles; het scherm leest hij in
  een `try`, want `current` bestaat dan misschien nog niet ("start").
  `test/toestel.test.js` zet de app met een syntaxfout op de echte
  herkomst, met een nagebootste bak, en wacht op de melding.
- **De bak** (`worker/fout.mjs`) is één Durable Object met SQLite: dat zit
  in het gratis plan en vraagt geen KV of D1, waar het token van de
  workflow geen rechten op heeft. Dezelfde fout op dezelfde versie is één
  regel met een teller; een regel valt weg na dertig dagen zonder nieuwe
  melding. Per adres tien meldingen per minuut, over de wereld `PER_DAG`
  (500) per dag. Een fetch-handler in plaats van RPC, zodat het bestand
  geen import van `cloudflare:workers` heeft en `test/fout.test.js` het op
  Node draait.
- **Lezen**: `https://tijdisom-fout.maxheyrman.workers.dev/?sleutel=...`,
  met de sleutel uit het repo-geheim `FOUT_SLEUTEL`; de workflow zet hem
  bij elke uitrol als geheim `LEES` bij Cloudflare (Max zette hem in het
  dashboard; een uitrol laat hem staan). Zonder sleutel geeft de pagina
  een 404.
- **Vanzelf nakijken**: elke aanvaarde melding schrijft ook één logregel
  (`{ foutenbak: 1, b, s, v, w }`) naar Workers Logs. Die leest een
  dagelijkse controle met de API van Cloudflare, met het token dat de
  sessie al heeft: geen sleutel nodig, en het adres van de Worker hoeft
  niet open. Het gratis plan bewaart logs drie dagen, dus dagelijks kijken
  mist niets. De logregel per aanvraag staat uit (`invocation_logs`),
  want die draagt het adres en de user-agent.

## Het toestel

Een scan in november zocht de plekken waar een telefoon, een instelling,
een browser of een andere app iets stil breekt: geen uitzondering, geen
melding in de foutenbak, en de app ziet er gewoon kapot uit. Vier ervan
zijn nagebootst in Chromium en gerepareerd; elk heeft een regel in
`test/toestel.test.js`, die op de oude code faalde.

- **Wifi met een inlogpagina** (hotel, trein, bibliotheek). De verversing
  van `sw.js` kreeg een doorverwijzing naar de inlogpagina met 200 terug en
  zette die in de kast. Een doorgestuurd antwoord kan een navigatie niet
  bedienen: de volgende start toonde de foutpagina van de browser, ook mét
  net, en zonder net bleef het zo. Nu gaat alleen een antwoord zonder
  doorverwijzing met `id="spelkern"` erin de kast in, en een doorgestuurd
  antwoord dat er al lag wordt niet getoond.
- **Gedwongen donker.** Chrome met "Websites donker maken" keert een pagina
  met `color-scheme: light` toch om: het papier werd donkerbruin, de
  inktschaduwen bleek. `only light` (in de meta en op `:root`) houdt het
  bord zoals het gedrukt is. Samsung Internet is niet nagemeten.
- **Een haperende fotokast.** `Beeld` bewaarde een mislukte verbinding met
  IndexedDB voor altijd. Eén mislukking bij het opstarten (een iPhone die
  de verbinding verbrak op de achtergrond) verborg de eigen kaarten de hele
  sessie, haalde ze uit een hersteld potje, en elke Bewaren schudde tot
  herladen. Nu wordt de verbinding vergeten (ook bij `onclose`) en één keer
  opnieuw geprobeerd.
- **Geluid dat een andere app heeft** (telefoontje, Siri, muziek). Met een
  stilstaande context en een `resume()` die niet lukt, plande `tone()` elke
  cue op de bevroren klok: twintig tonen in drie tellen, die samen
  klonken zodra het geluid terugkwam, terwijl Geluid "aan" bleef zeggen.
  Nu valt een cue weg als de context niet loopt en er geen vinger is die
  hem wekt (`navigator.userActivation.isActive`); `ac()` blijft het wekken
  proberen.

Daarna nog twee, ook met een regel in de test:

- **Een oud toestel.** Dertien emoji komen uit Unicode 12 en 13 (vijf in
  Makkelijk: flamingo, zeehond, stoel, tandenborstel, vlieger) en tekenen
  op Android 9 en 10, de oude tablets, als een leeg vak. `zonderLeegVak()`
  tekent bij het opstarten elke emoji op een canvas van 28 px naast
  U+10FFFD, een teken dat nooit bestaat, en haalt wat daar pixel voor pixel
  op lijkt uit `DECKS`. Eerst keek ze of er kleur in zat, maar dan vielen
  op een gewoon toestel zeventien grijze en zwarte emoji weg (panda, wolf,
  wolk). Lijkt meer dan een vijfde te ontbreken, dan meet ze iets anders
  (een canvas dat vingerafdrukken weert) en blijft alles staan. Ze tekent
  één keer per browserversie en onthoudt de uitkomst
  (`tijdisom.leegvak`): zie "Snel op een trage telefoon".
- **Het scherm valt uit.** Het wakker houden faalt stil in een app op het
  beginscherm van iOS vóór 18.4 (beloofd, niet gehouden) en ontbreekt op
  een oudere iPhone. Voorkomen kan niet zonder een video als lus, dus
  wordt het gemeten: raakt de app midden in een beurt verborgen na
  `SLAAP_MS` (14 s, Androids kortste time-out is 15) zonder aanraking, dan
  gaat er één regel naar de foutenbak met de stand van het wakker houden
  ("aan", "geweigerd", "ontbreekt"). Wie na veertien stille tellen zelf
  weggaat, telt ook mee (de veeg naar huis komt niet bij de pagina): het
  is een teken, geen bewijs, en pas veel meldingen met "aan" uit één
  browser zeggen dat het wakker houden daar niet werkt.

Nog open: met grote letters zoomt Android de hele pagina, en op 200% passen spelen en
overdracht niet meer (op 150% alleen de titel van Instellingen, nu op
`--fs-3` onder 300 px). Bewust gelaten, want een keuze van de
gebruiker: mediavolume op nul, trillen uit of niet storen, een
bluetoothspeaker in een andere kamer, automatisch vertalen, en een privévenster
zonder IndexedDB (de rij Eigen verdwijnt dan met opzet). Op een iPhone
zet `audioSession.type = "playback"` de muziek van een andere app
waarschijnlijk stil bij de eerste cue; dat is de prijs van geluid met de
stilteschakelaar aan, en is nog op een toestel na te kijken.

**Een update.** Een update komt bij een speler terwijl er een potje en
instellingen bewaard staan van de vorige versie. Dat ging tot nu goed, maar
niets bewaakte het: de tests van `herstel()` bouwden hun potje met de code
van nu, en de oude velden in `load()` (`cardsOpen`, `rulesOpen`,
`eigenDeel`, een tijd van de schuif) had niemand meer gezien. Nu staan er
in `test/opslag/` een potje midden in een beurt en instellingen zoals een
uitgebrachte versie ze echt schreef (november), en een met de oude velden.
`kern.test.js` herstelt het potje, `toestel.test.js` start de app erop en
wil de overdracht met dezelfde stand zien en de keuzes van nu. Een nieuwe
vorm krijgt een nieuw bestand; de oude blijven.

Beschadigde opslag kan ook: een onbekende moeilijkheid in de instellingen
hield de hele app leeg. `load()` zet een keuze die niet bestaat op de
standaard of op de dichtstbijzijnde knop, en `herstel()` weigert een stapel
met een dubbele kaart, of een lege stapel terwijl het potje nog loopt.

## Snel op een trage telefoon

Een meting in november 2026, op de toestellen van echte spelers en vooral
de traagste. Gegevens van spelers zijn er niet: geen analytics, en de
foutenbak was drie dagen leeg. Gemeten is daarom in Chromium op 390x844,
met de CPU vier en zes keer vertraagd (een goedkope Android) en traag 4G,
met lange beelden (LoAF) en Event Timing per tik, een trace om script te
scheiden van wat de browser hier zonder grafische kaart op de CPU rastert,
zes volle potjes achter elkaar voor het geheugen, en twee oudere versies
ernaast.

Drie dingen waren traag, alle drie opgelost:

- **De start.** `zonderLeegVak()` (november 2026) tekende bij elke start
  alle 275 emoji en las ze een voor een terug. Een emoji de eerste keer
  tekenen kost, en elke lees dwong de browser zijn vel af te maken: op 6x
  280 tot 640 ms, en een app die opent werd pas na 0,9 tot 1,4 s
  aantikbaar in plaats van 0,5 tot 0,7. Nu staat alles op één vel dat in
  één keer gelezen wordt, en de uitkomst blijft per browserversie bewaard:
  een toestel dat emoji mist (Android 9 en 10) krijgt geen nieuwe zonder
  systeemupdate, en dan verandert de user-agent. Script bij de start, in
  een nieuw proces op 4x: 285 ms, nu rond 100.
- **Goed op een oud toestel.** De volgende kaart ging door de pen in een
  "rustig moment" (`requestIdleCallback`). Tijdens een beurt tekent de klok
  elk beeld: er bleef 8 tot 14 ms rust over, de pen kost op 6x 40 tot 55
  ms, dus viel hij na de time-out van een tel op een willekeurig moment,
  soms net onder de volgende tik (tot 46 ms wachten voor die tik
  begon). Nu tekent hij meteen nadat de tik in beeld staat (een beeld,
  dan `na()`): de volgende vinger is dan nog ver weg, en de vlucht van de
  kaart loopt op de grafische kaart door. Onder het aftellen, waar niet
  getikt wordt, blijft het de rust.
- **De eindstand.** De stralen draaiden zolang de eindstand in beeld
  was, en die blijft vaak liggen tot het scherm uitgaat: elk beeld het
  hele bord opnieuw, op het 2D-canvas 10% van de hoofddraad op volle
  snelheid. Nu draaien ze `STRAAL_FEEST` (30 s) en blijven dan staan waar
  ze waren; een tik op de grond rimpelt nog gewoon.

Gemeten en goed, niet aangeraakt:

- Elke andere tik rekent op 6x hoogstens 0,18 s van tik tot beeld, onder
  de grens van 0,2 s. Een paar schermwissels (het tandwiel, Gewone)
  meten de pagina na een schrijfactie, 40 tot 60 ms op 6x: binnen budget.
- Lang spelen: na zes potjes blijven knopen, luisteraars en lopende
  intervallen gelijk; de heap groeit 0,2 MB per potje (`tijdisom.gezien`).
- Offline na het eerste bezoek werkt, en de app opent uit de kast in
  ongeveer 0,3 s. Het eerste bezoek haalde toen 208 kB (gzip), op traag 4G
  1,2 s; met de kaarttekens als vectoren is dat 462 kB.
- De gemiste beelden onder het aftellen op 4x zijn de compositor die
  zonder grafische kaart rastert, geen script: op 1x vallen er geen.

De bewaker is `test/snel.test.js`, met de CPU 4x vertraagd: het script van
een start (de tweede, in een nieuw proces met de opslag van de eerste, zoals
een speler de app opent) onder `START_MS`, per tik het rekenen onder
`TIK_MS` en de geforceerde layout onder `DWING_MS`, en geen enkele
`requestAnimationFrame` in twee tellen op de titel, Instellingen, de
overdracht, de pauze en de eindstand na het feest. Hij meet script, nooit
beelden per seconde, want het rasteren hier zegt niets over een telefoon.
Een vaste rekensom (`ijk()`) zegt hoeveel trager de machine is dan die
waarop de budgetten gezet zijn, en de budgetten schalen mee. Op de oude
code faalt hij op de start (285 ms) en op de eindstand (120 beelden in
2 s).

Wat eerst een op de drie runs omviel, was een buurman en geen vertraging:
de tik op het tandwiel mat 88, 97 en 121 ms bij een budget van 120, en de
121 viel samen met ander werk op dezelfde machine. `ijk()` meet de machine
één keer, aan het begin, en ziet dat niet. Daarom meet de test bij een
misser de hele ronde nog een keer, en telt alleen wat beide keren omvalt.
De budgetten bleven staan. Let wel: het tandwiel zit dicht tegen zijn
budget aan (tot 130 ms gemeten); dat is het eerste dat om zal vallen.
