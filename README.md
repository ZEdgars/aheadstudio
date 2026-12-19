# AHEAD Studio — mājaslapa

Statiska lapa bez servera, publicēta ar GitHub Pages adresē https://aheadstudio.lv

## Faili (visiem jābūt repozitorija saknē)

| Fails | Kam domāts |
|---|---|
| `index.html` | Galvenā lapa (viss saturs, stili un skripti vienā failā) |
| `privacy.html` | Privātuma politika (latviski un angliski), uz to ved kājenes saite |
| `404.html` | Lapa, ko GitHub rāda, ja adrese nav atrasta |
| `robots.txt` | Norāda meklētājiem, ka lapu drīkst indeksēt, un kur ir `sitemap.xml` |
| `sitemap.xml` | Lapu saraksts meklētājiem |
| `CNAME` | Norāda GitHub, ka lapa darbojas domēnā `aheadstudio.lv` |
| `.nojekyll` | Tukšs fails, lai GitHub nepārveido lapu ar Jekyll |
| `fonts/` | Inter Tight fonta faili (SIL OFL licence), `index.html`, `privacy.html` un `404.html` tos ielādē no šīs mapes |
| `images/` | Šeit liec savus attēlus (jāizveido pašam), piem. `images/hero.jpg`, `images/og.jpg` |

## Publicēšana

1. GitHub izveido repozitoriju un augšupielādē visus failus tā saknē.
2. Settings → Pages → Source: Deploy from a branch → `main` / `(root)`.
3. Pages sadaļā ieraksti pasūtījuma domēnu `aheadstudio.lv` un, kad pieejams, ieslēdz *Enforce HTTPS*.
4. Pie domēna reģistratora DNS iestatījumos pievieno A ierakstus uz `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` (pārbaudi aktuālās adreses GitHub Pages dokumentācijā) un CNAME `www` → `tavslietotajs.github.io`.

## Attēli

Attēlu ceļos raksti ar sākuma slīpsvītru: `/images/hero.jpg`. Tad tie darbosies no jebkuras lapas. Šobrīd `index.html` izmanto pagaidu bildes no `picsum.photos` un `i.pravatar.cc`, tās jānomaina.

## Google Analytics

1. Google Analytics izveido GA4 īpašumu un datu plūsmu (Admin → Data streams) un nokopē *Measurement ID* (izskatās kā `G-AB12CD34EF`).
2. `index.html` skriptā atrodi `var GA_ID = 'G-XXXXXXXXXX';` un ieraksti savu ID.
3. Analytics iestatījumos (Admin → Data retention) iestati datu glabāšanu uz 14 mēnešiem, kā rakstīts privātuma politikā.

Kamēr ID nav ierakstīts, lapa neielādē neko no Google un sīkdatņu paziņojums netiek rādīts. Pēc ID ierakstīšanas Analytics ielādējas tikai tad, ja apmeklētājs paziņojumā nospiež “Piekrītu”.

## Tekstu maiņa

Angļu teksts ir tieši HTML, latviešu tulkojumi ir skripta sarakstā `LV`. Mainot angļu tekstu, jāmaina arī atbilstošā `LV` rinda, citādi latviešu versijā teksts paliks angliski.
