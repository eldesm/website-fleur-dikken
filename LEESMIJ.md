# Website Fleur Dikken

Open `index.html` in de browser. Er is niets te installeren; upload de hele map om de site online te zetten.

- **Agenda**: alleen `agenda.js` aanpassen, één regel per voorstelling. Wat geweest is, verdwijnt vanzelf.
- **Teksten** staan gewoon in de html-bestanden. Elk project heeft een eigen pagina in `projecten/`.
- **Kleur van een projectpagina**: bovenin het bestand, bij `--papier`.
- **Figuren in het tafereel**: op de voorpagina staan de knipsels van het menu, onder elke projectpagina die van de andere projecten. `--x`, `--y` en `--w` zijn links, hoogte en breedte op een breed scherm. `--mx`, `--my` en `--mw` zijn dezelfde maten op een telefoon. Het tafereel staat onderaan elke projectpagina, dus een wijziging moet in elk projectbestand.
- **Muziek**: de mp3's staan in `audio/`, de hoezen in `beeld/hoes/`. Een plaat via Spotify (zoals Feia V) staat als knop `Luister op Spotify` met de code van Spotify erin. Een nummer toevoegen in `muziek.html`: kopieer een regel `<li><a href="audio/...mp3" ...>` binnen de goede plaat, pas bestandsnaam, titel en duur aan en hoog de nummers (`data-nr` en het zichtbare nummer) op. De speler pakt de rest zelf op.
- **Beelden**: losgeknipte figuren in `beeld/figuren/`, foto's in `beeld/foto/` (`-klein` is de versie op de pagina).
- **Herkomst gouden lijst** (het schilderij op de voorpagina, dat een rondje draait als je erop klikt): Vlaamse lijst, 1700-1720, The Metropolitan Museum of Art, Robert Lehman Collection 1975.1.2220. Vrij te gebruiken (CC0), naamsvermelding hoeft niet.
- **Vindbaarheid**: elke pagina heeft bovenin het bestand een eigen vast adres (`canonical` en `og:url`) en een deelafbeelding (`og:image`, voor WhatsApp en social media). Bij een nieuw project: pas die regels aan, zet een jpg van 1200 breed in `beeld/delen/` met dezelfde naam als de pagina, en voeg het adres toe aan `sitemap.xml`. De optredens voor zoekmachines komen vanzelf uit `agenda.js`.
