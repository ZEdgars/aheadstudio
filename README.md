# AHEAD Studio: aheadstudio.lv

Statiska lapa GitHub Pages. Nav ne ietvara, ne servera. Pārlūks lasa tieši to, kas ir repozitorijā.

## Mapju struktūra

```
index.html          galvenā lapa (teksts angļu valodā, struktūra)
privacy.html        privātuma politika (LV + EN)
404.html            "lapa nav atrasta"
CNAME               domēns aheadstudio.lv (GitHub Pages)
robots.txt, sitemap.xml
.nojekyll

scss/               ŠEIT TIEK RAKSTĪTS DIZAINS (avots)
  main.scss           saraksts, kas savieno visus failus
  abstracts/          _variables (krāsas, breakpointi), _mixins
  base/               fonti, :root, virsraksti
  layout/             header, sekciju režģis, footer
  sections/           hero, services, gallery, partners, contact
  components/         totop poga, sīkdatņu logs
  legal.scss          privacy.html un 404.html stili
css/                kompilētais CSS (to lasa pārlūks; to NERediģē ar roku)
js/
  config.js           Google Analytics ID (vienīgā vieta)
  lang-lv.js          visi latviešu teksti
  lang.js             EN/LV pārslēgšana
  ui.js               gads footerī, "uz augšu" poga, "Copy Email"
  analytics.js        Google Analytics ar piekrišanu
fonts/              Inter Tight (.woff2)
images/             tavas bildes (hero.jpg, projektu bildes, logo, og.jpg ...)
```

## Dizaina maiņa (SCSS)

Vajag vienreiz uzinstalēt Node.js (nodejs.org), pēc tam repozitorija mapē:

```bash
npm install          # tikai pirmo reizi
npm run watch        # kompilē CSS katru reizi, kad saglabā .scss failu
npm run build        # gala versija (saspiests CSS), palaid pirms commit
```

**Svarīgi:** GitHub Pages SCSS pats nekompilē. Pēc katras izmaiņas `scss/` mapē palaid `npm run build` un commito arī `css/main.css`.
Ja SCSS nevajag, vari rediģēt tieši `css/main.css`, bet tad izmaiņas pazudīs pie nākamās kompilācijas.

Biežākās izmaiņas:
- Krāsa: `scss/abstracts/_variables.scss` (piem., `$lav-deep` ir lavandas krāsa virsrakstam, hero pogai un "Copy Email" hover).
- Sekcijas izskats: atbilstošais fails mapē `scss/sections/`.

## Teksti un tulkojumi

Angļu teksts ir tieši `index.html`. Latviešu versija ir `js/lang-lv.js`: atslēga ir angļu teksts tieši tāds pats kā lapā, vērtība ir latviešu teksts. Ja maini angļu tekstu HTML, nomaini arī atslēgu.

## Google Analytics

Ieraksti Measurement ID failā `js/config.js` (`gaId: 'G-XXXXXXXXXX'`). Kamēr ir `XXXX`, nekas neielādējas un sīkdatņu logs nerādās.

## Bildes

| Fails | Izmērs |
|---|---|
| `images/hero.jpg` | ap 1800 px platumā |
| `images/RMMT.jpg` ... projektu bildes | ap 1600×1200 px, 200-300 KB |
| portrets kontaktu kartiņā | ap 600×600 px |
| `images/og.jpg` | tieši 1200×630 px (priekšskatījums, kad dalās ar saiti) |

Faila nosaukumu lielie/mazie burti ir svarīgi (GitHub tos nošķir).

## Publicēšana

Settings → Pages → Deploy from a branch → `main` / root. Domēns tiek ņemts no `CNAME`.
