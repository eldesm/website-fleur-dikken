// ────────────────────────────────────────────────────────────
//  AGENDA: dit is de enige plek waar je speeldata aanpast.
//  Eén regel per voorstelling. Wat geweest is, verdwijnt vanzelf.
//
//    datum      jaar-maand-dag
//    wat        naam van de voorstelling
//    waar       theater, plaats
//    tijd       bijvoorbeeld "20:15" (mag je weglaten)
//    pagina     bestandsnaam in de map projecten (mag je weglaten)
//    kaartjes   link naar de kaartverkoop (mag je weglaten)
//    info       link naar meer informatie, als er geen kaartjes zijn (mag je weglaten)
// ────────────────────────────────────────────────────────────
const AGENDA = [
  { datum: "2027-01-09", wat: "Kwestie Kaiser", waar: "Schouwburg Odeon, Zwolle", pagina: "kwestie-kaiser", kaartjes: "https://www.zwolsetheaters.nl/programma/2026-2027/theatergroep-de-jonge-honden-kwestie-kaiser" },
  { datum: "2027-01-10", wat: "Kwestie Kaiser", waar: "Schouwburg Odeon, Zwolle", pagina: "kwestie-kaiser", kaartjes: "https://www.zwolsetheaters.nl/programma/2026-2027/theatergroep-de-jonge-honden-kwestie-kaiser" },
  { datum: "2027-01-15", wat: "Kwestie Kaiser", waar: "Junushoff, Wageningen", pagina: "kwestie-kaiser", kaartjes: "https://www.junushoff.nl/programma/theatergroep-jonge-honden-thyj" },
  { datum: "2027-01-29", wat: "Trio Cinéma", waar: "Uitnacht, Arnhem", tijd: "18:00", pagina: "trio-cinema", info: "https://www.uitnacht.nl/info/" },
  { datum: "2027-04-05", wat: "Een Vreemde Dag", waar: "De Tamboer, Hoogeveen", pagina: "een-vreemde-dag", kaartjes: "https://detamboer.nl/" },
  { datum: "2027-04-08", wat: "Een Vreemde Dag", waar: "Deventer Schouwburg, Deventer", pagina: "een-vreemde-dag", kaartjes: "https://deventerschouwburg.nl/programma/een-vreemde-dag-reprise" },
  { datum: "2027-05-02", wat: "Een Vreemde Dag", waar: "Schouwburg Odeon, Zwolle", pagina: "een-vreemde-dag", kaartjes: "https://www.zwolsetheaters.nl/programma/2026-2027/een-vreemde-dag-de-jonge-honden" },
  { datum: "2027-05-03", wat: "Een Vreemde Dag", waar: "Schouwburg Odeon, Zwolle", pagina: "een-vreemde-dag", kaartjes: "https://www.zwolsetheaters.nl/programma/2026-2027/een-vreemde-dag-de-jonge-honden" },
  { datum: "2027-05-04", wat: "Een Vreemde Dag", waar: "Schouwburg Odeon, Zwolle", pagina: "een-vreemde-dag", kaartjes: "https://www.zwolsetheaters.nl/programma/2026-2027/een-vreemde-dag-de-jonge-honden" },
];

// ── Hieronder hoef je niets te veranderen ───────────────────
(() => {
  const lijst = document.getElementById("agenda");
  const nu = new Date();
  const vandaag = [nu.getFullYear(), String(nu.getMonth() + 1).padStart(2, "0"), String(nu.getDate()).padStart(2, "0")].join("-");
  const maanden = ["jan", "feb", "mrt", "apr", "mei", "juni", "juli", "aug", "sep", "okt", "nov", "dec"];
  const dagen = ["zondag", "maandag", "dinsdag", "woensdag", "donderdag", "vrijdag", "zaterdag"];
  const maak = (soort, tekst, eigen = {}) => Object.assign(document.createElement(soort), { textContent: tekst }, eigen);
  const komend = AGENDA.filter((v) => v.datum >= vandaag).sort((a, b) => a.datum.localeCompare(b.datum));
  if (!komend.length) lijst.append(maak("li", "Binnenkort meer optredens.", { className: "leeg" }));
  for (const v of komend) {
    const [jaar, maand, dag] = v.datum.split("-").map(Number);
    const rij = document.createElement("li");
    const info = document.createElement("div");
    const kop = maak("h2", v.pagina ? "" : v.wat);
    if (v.pagina) kop.append(maak("a", v.wat, { href: `projecten/${v.pagina}.html` }));
    const wanneer = `${dagen[new Date(jaar, maand - 1, dag).getDay()]}${v.tijd ? `, ${v.tijd} uur` : ""}`;
    info.append(kop, maak("p", v.waar), maak("p", wanneer));
    rij.append(maak("time", `${dag} ${maanden[maand - 1]}`, { dateTime: v.datum }), info);
    if (v.kaartjes) rij.append(maak("a", "Kaartjes", { href: v.kaartjes, className: "luister", target: "_blank", rel: "noopener" }));
    else if (v.info) rij.append(maak("a", "Meer info", { href: v.info, className: "luister", target: "_blank", rel: "noopener" }));
    lijst.append(rij);
  }

  // Dezelfde optredens, in een vorm die zoekmachines kunnen lezen.
  const optredens = komend.filter((v) => v.waar).map((v) => ({
    "@type": "Event",
    name: v.wat,
    startDate: v.tijd ? `${v.datum}T${v.tijd}` : v.datum,
    location: { "@type": "Place", name: v.waar, address: { "@type": "PostalAddress", addressLocality: v.waar.split(",").pop().trim(), addressCountry: "NL" } },
    performer: { "@type": "Person", "@id": "https://fleurdikken.nl/#fleur", name: "Fleur Dikken" },
    ...(v.kaartjes && { offers: { "@type": "Offer", url: v.kaartjes } }),
  }));
  if (optredens.length) document.head.append(maak("script", JSON.stringify({ "@context": "https://schema.org", "@graph": optredens }), { type: "application/ld+json" }));
})();
