# Website Ridders in de Wortelorde: online zetten

Dit is een volledig statische website: geen database, geen Joomla, geen updates nodig.
Alles wat de site nodig heeft, zit in deze map, ook de lettertypes. De site maakt geen verbinding met externe diensten
(geen Google Fonts, geen trackers), wat ook goed is voor de privacy van bezoekers (GDPR).

## Offline testen

- Snel: dubbelklik op `index.html`.
- Zoals op een echte server: open PowerShell in deze map en typ `python -m http.server 8000`, surf dan naar http://localhost:8000 (stoppen met Ctrl+C).

## Inhoud

| Bestand / map | Waarvoor |
|---|---|
| `index.html` | Hoofdpagina Kindercarnaval (slider, aftelklok, kinderprinsen, overzicht) |
| `kindercarnaval-2027.html` | Dagverloop, categorieën, oproep aan ouders, plannetjes |
| `reglement.html` | Reglement |
| `kinderprinsen.html` | Kinderprinsenpaar en doorzoekbare erelijst |
| `deelnamepins.html` | Alle deelnamepins |
| `liedje.html` | Wauilen zenj de Ninovieterkes + video Geriët ver kinjercarnaval |
| `ridders-in-de-wortelorde.html` | Geschiedenis (tijdlijn), organisatie, leden, foto's |
| `monjdagridders.html` | Monjdagridders |
| `veiling.html` | Veiling: galerij met de kavels uit Shopify, met een knop "Bied mee" naar de webwinkel (foto's in `assets/veiling/`) |
| `404.html` | Pagina bij een fout adres |
| `assets/css/site.css` | De opmaak (huisstijl) voor alle pagina's |
| `assets/js/site.js` | Slider, aftelklok, menu, erelijst, pins, tijdlijn |
| `assets/` | Logo, slider, foto's, pins, plannen, het liedje en de lettertypes (`assets/fonts/`, SIL Open Font License) |
| `robots.txt`, `sitemap.xml` | Voor Google |
| `.htaccess` | Alleen voor een klassieke webhost (Apache): https, 404-pagina, caching |

De site gaat ervan uit dat hij op **https://www.riddersindewortelorde.be/** komt te staan (in de hoofdmap, niet meer in `/kcn/`).
Komt hij ergens anders, pas dan het adres aan in elke `.html` (canonical, og:image, ld+json), `robots.txt` en `sitemap.xml`.

## Optie A: bij de huidige webhost (FTP)

1. **Maak eerst een back-up** van de huidige site (map `kcn/` en de database) via het controlepaneel van de host.
2. Upload de inhoud van deze map (niet de map zelf) naar de hoofdmap van de website, meestal `public_html/` of `www/`.
   Zorg dat `.htaccess` mee gaat: dat is een verborgen bestand, zet in je FTP-programma "verborgen bestanden tonen" aan.
3. Surf naar https://www.riddersindewortelorde.be en controleer.
4. Werkt alles? Verwijder dan de oude Joomla-map `kcn/` en haal in `.htaccess` het `#` weg voor de `RedirectMatch`-regels,
   zodat oude links (bv. vanop Facebook) naar de juiste nieuwe pagina leiden (bv. `/kcn/14-reglement` → `reglement.html`).

## Optie B: gratis bij Netlify of Cloudflare Pages

1. Maak een (gratis) account aan.
2. Sleep deze map (of het zip-bestand uitgepakt) in "Deploy manually" / "Upload assets".
3. Koppel het domein `www.riddersindewortelorde.be` via de DNS-instellingen bij je domeinregistrar (de dienst legt stap voor stap uit welke records).
   Let op: e-mail op het domein blijft werken zolang je de MX-records niet aanraakt.

## Iets aanpassen

Open het juiste bestand in een teksteditor (bv. Kladblok of VS Code). Gebruik "Zoeken in bestanden" als iets op meerdere pagina's staat.

- **Nieuwe datum**: zoek in alle `.html`-bestanden op `13 februari 2027` (zichtbare tekst, staat ook in de zijbalk van elke pagina)
  en `2027-02-13` (Google-gegevens in `index.html` en `kindercarnaval-2027.html`); de aftelklok staat in `assets/js/site.js`.
- **Nieuwe kinderprinsen**: voeg een regel toe bovenaan de lijst `const honor=[...]` in `assets/js/site.js`,
  pas de namen aan in `index.html` en `kinderprinsen.html` en vervang de foto in `assets/foto/`.
- **Nieuwe pin**: zet de afbeelding in `assets/pins/` (bv. `pin2027.jpg`) en voeg de naam toe aan `const pins=[...]` in `assets/js/site.js`.
- **Slider**: afbeeldingen in `assets/slider/` (formaat 630 x 280 of een veelvoud), ingesteld in `index.html`.
- **Tijdlijn**: in `ridders-in-de-wortelorde.html` is elk moment een `<li>` binnen `<ol class="htl-track">`. Met `class="key"` wordt het jaartal in brons uitgelicht.
- **Veiling**: elke kavel is een `<article class="lot">` in `veiling.html` (foto in `assets/veiling/`, link naar het product in Shopify).
  De galerij is een momentopname: wijzigen de kavels in Shopify, laat de pagina dan opnieuw opbouwen of pas de kaartjes met de hand aan.
  De einddatum staat in `veiling.html` (zichtbare tekst en `data-end="2027-02-14T23:59:59+01:00"`); na die datum tonen de knoppen vanzelf "Afgelopen".
  Krijgt de webwinkel een eigen domein, vervang dan `https://0jfaxc-7d.myshopify.com` in `veiling.html`.
- **Menu**: het menu en de zijbalk "Lees ook" staan bovenaan in elke pagina. Voeg je een pagina toe, pas ze dan in alle pagina's aan.
