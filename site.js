// Website Fleur Dikken. De site werkt ook zonder dit bestand; dit maakt hem levendig.

const rustig = matchMedia("(prefers-reduced-motion: reduce)").matches;

// 0. Wijs een knipsel aan en linksboven staat welk menu-item het is.
//    Op een telefoon: eerste tik zet het woord bovenaan, tweede tik (op het knipsel of het woord) gaat erheen.
const bijschrift = document.querySelector(".voorpagina .bijschrift");
if (bijschrift) {
  const vast = [...bijschrift.childNodes];
  const tikken = matchMedia("(hover: none), (max-aspect-ratio: 9/10)");
  let gekozen = null;
  const toon = (knipsel) => {
    const a = document.createElement("a");
    a.href = knipsel.href;
    a.textContent = knipsel.querySelector("b").textContent;
    bijschrift.replaceChildren(a);
  };
  const terug = () => { if (!gekozen) bijschrift.replaceChildren(...vast); };
  const kies = (knipsel) => {
    gekozen?.classList.remove("gekozen");
    gekozen = knipsel;
    knipsel?.classList.add("gekozen");
    if (knipsel) toon(knipsel); else bijschrift.replaceChildren(...vast);
  };
  document.querySelectorAll(".knipsel[href]").forEach((knipsel) => {
    knipsel.addEventListener("pointerenter", (e) => e.pointerType === "mouse" && !tikken.matches && toon(knipsel));
    knipsel.addEventListener("pointerleave", (e) => e.pointerType === "mouse" && terug());
    knipsel.addEventListener("focus", () => !tikken.matches && toon(knipsel));
    knipsel.addEventListener("blur", terug);
    knipsel.addEventListener("click", (e) => {
      if (!tikken.matches || gekozen === knipsel) return;
      e.preventDefault();
      kies(knipsel);
    });
  });
  document.addEventListener("click", (e) => {
    if (gekozen && !e.target.closest(".knipsel[href], .bijschrift")) kies(null);
  });
}

// 0b. Het schilderij draait een rondje als je erop klikt, verder niets.
document.querySelectorAll(".schilderij").forEach((knop) => knop.addEventListener("click", () => {
  knop.classList.remove("draait");
  void knop.offsetWidth;
  knop.classList.add("draait");
}));
document.querySelectorAll(".schilderij img").forEach((img) => img.addEventListener("animationend", () => img.parentElement.classList.remove("draait")));

// 1. Wie op de voorpagina langer dan twee tellen naar haar billen kijkt, wordt betrapt.
const billen = document.querySelector(".billen");
if (billen) {
  const fleur = document.querySelector(".fleur img");
  let klok = null;
  const kijk = () => {
    const r = fleur.getBoundingClientRect();
    const hoogte = (r.top + r.height * 0.57) / innerHeight; // 0.57: zo ver naar beneden zitten haar billen in het knipsel
    const raak = hoogte > 0.08 && hoogte < 0.74; // 0 is de bovenkant van het scherm, 1 de onderkant
    if (raak && klok === null) klok = setTimeout(() => billen.classList.add("zichtbaar"), 2000);
    if (!raak && klok !== null) { clearTimeout(klok); klok = null; billen.classList.remove("zichtbaar"); }
  };
  addEventListener("scroll", kijk, { passive: true });
  addEventListener("resize", kijk);
  kijk();
}

// 2. De stapel balanceert mee met de muis.
if (!rustig && matchMedia("(hover: hover)").matches) {
  document.querySelectorAll(".draagt").forEach((stapel) => {
    let doel = 0, nu = 0, bezig = false;
    const stap = () => {
      nu += (doel - nu) * 0.07;
      stapel.style.setProperty("--wip", nu.toFixed(3));
      if (Math.abs(doel - nu) > 0.004) requestAnimationFrame(stap);
      else bezig = false;
    };
    stapel.parentElement.addEventListener("pointermove", (e) => {
      doel = (e.clientX / innerWidth - 0.5) * 2.6;
      if (!bezig) { bezig = true; requestAnimationFrame(stap); }
    });
  });
}

// 3. Het aangeklikte figuur loopt mee naar de volgende pagina.
const naam = (url) => (url || "").split(/[?#]/)[0].split("/").pop().replace(".html", "") || "index";
const hoofd = () => document.querySelector("[data-hoofd]");
const inStapel = (url) => document.querySelector(`[data-naar="${CSS.escape(naam(url))}"]`);
const zichtbaar = (el) => { const r = el?.getBoundingClientRect(); return r && r.bottom > 0 && r.top < innerHeight ? el : null; };
const loper = (url) => {
  const a = zichtbaar(inStapel(url));
  return (a && (a.querySelector("img") || a)) || zichtbaar(hoofd());
};
addEventListener("pageswap", (e) => {
  if (!e.viewTransition) return;
  const el = loper(e.activation?.entry?.url);
  if (el) el.style.viewTransitionName = "figuur";
});
addEventListener("pagereveal", (e) => {
  if (!e.viewTransition) return;
  const el = loper(window.navigation?.activation?.from?.url);
  if (!el) return;
  el.style.viewTransitionName = "figuur";
  e.viewTransition.finished.then(() => (el.style.viewTransitionName = ""));
});

// 4. Foto's groot bekijken.
const fotos = [...document.querySelectorAll(".foto")];
if (fotos.length) {
  const venster = document.createElement("dialog");
  venster.className = "groot-beeld";
  venster.setAttribute("aria-label", "Foto groot");
  venster.innerHTML = '<img alt=""><div><p></p><button type="button" data-stap="-1">Vorige</button><button type="button" data-stap="1">Volgende</button><button type="button" data-sluit>Sluiten</button></div>';
  document.body.append(venster);
  let plek = 0;
  const toon = (i) => {
    plek = (i + fotos.length) % fotos.length;
    const beeld = venster.querySelector("img");
    beeld.src = fotos[plek].href;
    beeld.alt = fotos[plek].querySelector("img").alt;
    venster.querySelector("p").textContent = fotos[plek].dataset.bij;
  };
  fotos.forEach((f, i) => f.addEventListener("click", (e) => {
    if (e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    toon(i);
    venster.showModal();
  }));
  if (fotos.length < 2) venster.querySelectorAll("[data-stap]").forEach((b) => b.remove());
  venster.addEventListener("click", (e) => {
    if (e.target.dataset.stap) toon(plek + Number(e.target.dataset.stap));
    else if ("sluit" in e.target.dataset || e.target.tagName === "IMG") venster.close();
  });
  venster.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") toon(plek + 1);
    if (e.key === "ArrowLeft") toon(plek - 1);
  });
}

// 5. Spotify laadt pas als iemand op Luister klikt.
document.querySelectorAll(".luister").forEach((knop) => knop.addEventListener("click", () => {
  const plaat = knop.closest(".plaat");
  const speler = document.createElement("iframe");
  speler.src = `https://open.spotify.com/embed/${knop.dataset.spotify}`;
  speler.title = `Spotify-speler: ${plaat.querySelector("h2").textContent}`;
  speler.allow = "autoplay; encrypted-media; fullscreen";
  plaat.append(speler);
  knop.remove();
  speler.focus();
}));

// 6. De platenspeler: klik een nummer, de plaat schuift uit de hoes en draait.
const balk = document.querySelector(".speler");
if (balk) {
  const geluid = new Audio();
  geluid.preload = "none";
  const nummers = [...document.querySelectorAll(".nummers a")];
  const knop = balk.querySelector(".speler-knop");
  const schuif = balk.querySelector("input");
  const klok = (s) => (isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}` : "0:00");
  let huidig = null, schuift = false;

  const zet = (a) => {
    huidig?.removeAttribute("aria-current");
    document.querySelectorAll(".plaat.speelt").forEach((p) => p.classList.remove("speelt", "pauze"));
    huidig = a;
    const plaat = a.closest(".plaat");
    a.setAttribute("aria-current", "true");
    plaat.classList.add("speelt");
    geluid.src = a.href;
    balk.hidden = false;
    balk.querySelector(".speler-hoes").src = plaat.dataset.hoes;
    balk.querySelector("b").textContent = a.querySelector(".t").firstChild.textContent.trim();
    balk.querySelector(".speler-wat span").textContent = plaat.dataset.titel;
    balk.querySelector(".totaal").textContent = a.querySelector(".duur").textContent;
    schuif.value = 0;
    geluid.play();
  };
  const stand = () => {
    const stil = geluid.paused;
    balk.classList.toggle("pauze", stil);
    huidig?.closest(".plaat").classList.toggle("pauze", stil);
    knop.setAttribute("aria-label", stil ? "Speel af" : "Pauzeer");
  };
  const volgende = () => {
    const i = nummers.indexOf(huidig);
    if (i > -1 && i < nummers.length - 1) zet(nummers[i + 1]);
    else huidig?.closest(".plaat").classList.remove("speelt", "pauze");
  };

  nummers.forEach((a) => a.addEventListener("click", (e) => {
    if (e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    if (a === huidig) geluid.paused ? geluid.play() : geluid.pause();
    else zet(a);
  }));
  knop.addEventListener("click", () => (geluid.paused ? geluid.play() : geluid.pause()));
  balk.querySelector("[data-doe=volgende]").addEventListener("click", volgende);
  geluid.addEventListener("play", stand);
  geluid.addEventListener("pause", stand);
  geluid.addEventListener("ended", volgende);
  geluid.addEventListener("timeupdate", () => {
    balk.querySelector(".nu").textContent = klok(geluid.currentTime);
    if (!schuift && geluid.duration) schuif.value = Math.round((geluid.currentTime / geluid.duration) * 1000);
  });
  geluid.addEventListener("loadedmetadata", () => (balk.querySelector(".totaal").textContent = klok(geluid.duration)));
  schuif.addEventListener("input", () => {
    schuift = true;
    if (geluid.duration) balk.querySelector(".nu").textContent = klok((schuif.value / 1000) * geluid.duration);
  });
  schuif.addEventListener("change", () => {
    if (geluid.duration) geluid.currentTime = (schuif.value / 1000) * geluid.duration;
    schuift = false;
  });
}
