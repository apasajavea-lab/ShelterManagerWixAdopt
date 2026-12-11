(function () {
  "use strict";
  const scriptUrl = document.currentScript && document.currentScript.src;
  const query = new URLSearchParams(location.search), referrer = (document.referrer || "").toLowerCase();
  query.delete("colour");
  const lang = /^(en|es|de)$/.test(query.get("lang")) ? query.get("lang") : referrer.includes("/de/") ? "de" : referrer.includes("/es/") ? "es" : "en";
  const index = lang === "en" ? 0 : lang === "es" ? 1 : 2;
  const escapeHtml = value => String(value || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
  const set = (selector, value) => { const element = document.querySelector(selector); if (element && value) element.textContent = value; };
  const sex = value => /female|hembra|hündin/i.test(value) ? ["Female", "Hembra", "Hündin"][index] : /male|macho|rüde/i.test(value) ? ["Male", "Macho", "Rüde"][index] : value;
  function lookup(value) {
    const key = value.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const map = {
      yes: ["Yes", "Sí", "Ja"], si: ["Yes", "Sí", "Ja"], ja: ["Yes", "Sí", "Ja"],
      no: ["No", "No", "Nein"], nein: ["No", "No", "Nein"],
      "see notes below": ["See notes below", "Ver notas a continuación", "Siehe Hinweise unten"],
      "ver notas a continuacion": ["See notes below", "Ver notas a continuación", "Siehe Hinweise unten"],
      "consulte las notas a continuacion": ["See notes below", "Ver notas a continuación", "Siehe Hinweise unten"],
      "siehe hinweise unten": ["See notes below", "Ver notas a continuación", "Siehe Hinweise unten"],
      unknown: ["Unknown", "Desconocido", "Unbekannt"], desconocido: ["Unknown", "Desconocido", "Unbekannt"], unbekannt: ["Unknown", "Desconocido", "Unbekannt"],
      selective: ["Selective", "Selectivo", "Selektiv"], selectivo: ["Selective", "Selectivo", "Selektiv"], selektiv: ["Selective", "Selectivo", "Selektiv"]
    };
    return map[key] ? map[key][index] : value;
  }
  function duration(value) {
    const y = Number((value.match(/(\d+)\s*(?:years?|años?|jahre?)/i) || [])[1] || 0), m = Number((value.match(/(\d+)\s*(?:months?|mes(?:es)?|monate?)/i) || [])[1] || 0), w = Number((value.match(/(\d+)\s*(?:weeks?|semanas?|wochen?)/i) || [])[1] || 0), d = Number((value.match(/(\d+)\s*(?:days?|días?|tage?)/i) || [])[1] || 0);
    if (!y && !m && !w && !d) return value;
    const words = { en: [["year", "years"], ["month", "months"], ["week", "weeks"], ["day", "days"]], es: [["año", "años"], ["mes", "meses"], ["semana", "semanas"], ["día", "días"]], de: [["Jahr", "Jahre"], ["Monat", "Monate"], ["Woche", "Wochen"], ["Tag", "Tage"]] }[lang];
    return [[y, words[0]], [m, words[1]], [w, words[2]], [d, words[3]]].filter(item => item[0]).map(item => `${item[0]} ${item[1][item[0] === 1 ? 0 : 1]}`).join(" ");
  }
  function colour(value) {
    const map = {
      marron: ["Brown", "Marrón", "Braun"], brown: ["Brown", "Marrón", "Braun"], braun: ["Brown", "Marrón", "Braun"],
      negro: ["Black", "Negro", "Schwarz"], black: ["Black", "Negro", "Schwarz"], schwarz: ["Black", "Negro", "Schwarz"],
      blanco: ["White", "Blanco", "Weiß"], white: ["White", "Blanco", "Weiß"], weiss: ["White", "Blanco", "Weiß"],
      gris: ["Grey", "Gris", "Grau"], grey: ["Grey", "Gris", "Grau"], gray: ["Grey", "Gris", "Grau"], grau: ["Grey", "Gris", "Grau"],
      tan: ["Tan", "Canela", "Lohfarben"], canela: ["Tan", "Canela", "Lohfarben"], lohfarben: ["Tan", "Canela", "Lohfarben"],
      yellow: ["Yellow", "Amarillo", "Gelb"], amarillo: ["Yellow", "Amarillo", "Gelb"], gelb: ["Yellow", "Amarillo", "Gelb"],
      fawn: ["Fawn", "Leonado", "Falbfarben"], leonado: ["Fawn", "Leonado", "Falbfarben"], falbfarben: ["Fawn", "Leonado", "Falbfarben"],
      chocolate: ["Chocolate", "Chocolate", "Schokoladenbraun"],
      cream: ["Cream", "Crema", "Cremefarben"], crema: ["Cream", "Crema", "Cremefarben"], cremefarben: ["Cream", "Crema", "Cremefarben"],
      red: ["Red", "Rojo", "Rot"], rojo: ["Red", "Rojo", "Rot"], rot: ["Red", "Rojo", "Rot"],
      blue: ["Blue", "Azul", "Blau"], azul: ["Blue", "Azul", "Blau"], blau: ["Blue", "Azul", "Blau"],
      golden: ["Golden", "Dorado", "Goldfarben"], dorado: ["Golden", "Dorado", "Goldfarben"], goldfarben: ["Golden", "Dorado", "Goldfarben"],
      brindle: ["Brindle", "Atigrado", "Gestromt"], atigrado: ["Brindle", "Atigrado", "Gestromt"], gestromt: ["Brindle", "Atigrado", "Gestromt"],
      tricolour: ["Tricolour", "Tricolor", "Dreifarbig"], tricolor: ["Tricolour", "Tricolor", "Dreifarbig"], dreifarbig: ["Tricolour", "Tricolor", "Dreifarbig"],
      apricot: ["Apricot", "Albaricoque", "Apricot"], albaricoque: ["Apricot", "Albaricoque", "Apricot"],
      harlequin: ["Harlequin", "Arlequín", "Harlekin"], arlequin: ["Harlequin", "Arlequín", "Harlekin"], harlekin: ["Harlequin", "Arlequín", "Harlekin"],
      beige: ["Beige", "Beige", "Beige"],
      bicolour: ["Bicolour", "Bicolor", "Zweifarbig"], bicolor: ["Bicolour", "Bicolor", "Zweifarbig"], zweifarbig: ["Bicolour", "Bicolor", "Zweifarbig"],
      spotted: ["Spotted", "Manchado", "Gefleckt"], manchado: ["Spotted", "Manchado", "Gefleckt"], gefleckt: ["Spotted", "Manchado", "Gefleckt"],
      merle: ["Merle", "Merlé", "Merle"],
      multicolour: ["Multicolour", "Multicolor", "Mehrfarbig"], multicolor: ["Multicolour", "Multicolor", "Mehrfarbig"], mehrfarbig: ["Multicolour", "Multicolor", "Mehrfarbig"],
      silver: ["Silver", "Plateado", "Silber"], plateado: ["Silver", "Plateado", "Silber"], silber: ["Silver", "Plateado", "Silber"],
      sable: ["Sable", "Sable", "Zobel"], zobel: ["Sable", "Sable", "Zobel"],
      unknown: ["Unknown", "Desconocido", "Unbekannt"], desconocido: ["Unknown", "Desconocido", "Unbekannt"], unbekannt: ["Unknown", "Desconocido", "Unbekannt"],
      other: ["Other", "Otro", "Andere"], otro: ["Other", "Otro", "Andere"], andere: ["Other", "Otro", "Andere"]
    };
    return value.split(/\s*(?:-\s*(?:with|con|mit)?|\/|,|\b(?:and|with|y|con|und|mit)\b)\s*/i).filter(Boolean).map(part => { const key = part.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); return map[key] ? map[key][index] : part.trim(); }).join({ en: " and ", es: " y ", de: " und " }[lang]);
  }
  function translateBreed() {
    const element = document.querySelector(".apasa-subtitle");
    if (!element || !window.APASA_BREEDS) return;
    const raw = element.textContent.trim();
    const normalise = value => String(value || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/gi, " ")
      .trim()
      .toLocaleLowerCase();
    const translateSingle = value => {
      const record = Object.values(window.APASA_BREEDS).find(item =>
        Object.values(item).some(name => normalise(name) === normalise(value))
      );
      return record?.[lang] || String(value || "").trim();
    };
    const exact = Object.values(window.APASA_BREEDS).find(item =>
      Object.values(item).some(value => normalise(value) === normalise(raw))
    );
    if (exact?.[lang]) {
      element.textContent = exact[lang];
      return;
    }
    const parts = raw.split(/\s*(?:\/|×|\+|\bx\b)\s*/i).map(value => value.trim()).filter(Boolean);
    if (parts.length < 2) return;
    const translated = parts.map(translateSingle);
    const mixedBreedNames = Object.values(window.APASA_BREEDS["442"] || {}).map(normalise);
    if (mixedBreedNames.includes(normalise(parts.at(-1)))) {
      const primary = translated.slice(0, -1).join(" / ");
      element.textContent = lang === "es"
        ? `Cruce de ${primary}`
        : lang === "de" ? `${primary}-Mischling` : `${primary} Mix`;
      return;
    }
    element.textContent = lang === "es"
      ? `Cruce de ${translated.slice(0, -1).join(", ")} y ${translated.at(-1)}`
      : translated.join(" / ");
  }
  function loadBreedTranslations() {
    if (window.APASA_BREEDS) { translateBreed(); return; }
    if (!scriptUrl) return;
    const script = document.createElement("script");
    script.src = scriptUrl.replace(/apasa-profile(?:\.min)?\.js(?:\?.*)?$/, "apasa-breeds.js");
    script.addEventListener("load", translateBreed);
    document.head.appendChild(script);
  }
  function addSizeFact() {
    const key = query.get("size");
    const values = { small: ["Small", "Pequeño", "Klein"], medium: ["Medium", "Mediano", "Mittel"], large: ["Large", "Grande", "Groß"] };
    if (!values[key]) return;
    const facts = document.querySelector(".apasa-facts");
    if (!facts || facts.querySelector(".apasa-size")) return;
    const fact = document.createElement("div");
    fact.className = "apasa-fact apasa-size";
    const label = document.createElement("dt");
    label.textContent = ["Size", "Tamaño", "Größe"][index];
    const value = document.createElement("dd");
    value.textContent = values[key][index];
    fact.append(label, value);
    facts.appendChild(fact);
  }
  function configureFacts() {
    const facts = document.querySelector(".apasa-facts");
    if (!facts) return;
    const dateOfBirthFact = facts.firstElementChild;
    const sexFact = document.querySelector(".apasa-sex")?.closest(".apasa-fact");
    const colourFact = document.querySelector(".apasa-colour")?.closest(".apasa-fact");
    const shelterFact = document.querySelector(".apasa-duration")?.closest(".apasa-fact");
    const sizeFact = document.querySelector(".apasa-size");
    const rawDate = String(dateOfBirthFact?.querySelector("dd")?.textContent || "").trim();
    const parts = rawDate.split(/[./-]/).map(Number);
    const isoDate = /^\d{4}-\d{1,2}-\d{1,2}$/.test(rawDate);
    const birthDate = parts.length === 3
      ? new Date(isoDate ? parts[0] : parts[2], parts[1] - 1, isoDate ? parts[2] : parts[0])
      : null;
    let ageText = "";
    if (birthDate && !Number.isNaN(birthDate.getTime())) {
      const now = new Date();
      let months = (now.getFullYear() - birthDate.getFullYear()) * 12 + now.getMonth() - birthDate.getMonth();
      if (now.getDate() < birthDate.getDate()) months -= 1;
      months = Math.max(0, months);
      const years = Math.floor(months / 12), remainingMonths = months % 12;
      if (years) {
        const yearWords = [["year", "years"], ["año", "años"], ["Jahr", "Jahre"]][index];
        const monthWords = [["month", "months"], ["mes", "meses"], ["Monat", "Monate"]][index];
        ageText = `${years} ${yearWords[years === 1 ? 0 : 1]}${remainingMonths ? ` ${remainingMonths} ${monthWords[remainingMonths === 1 ? 0 : 1]}` : ""}`;
      } else if (months) {
        const monthWords = [["month", "months"], ["mes", "meses"], ["Monat", "Monate"]][index];
        ageText = `${months} ${monthWords[months === 1 ? 0 : 1]}`;
      } else {
        const days = Math.max(0, Math.floor((now - birthDate) / 86400000));
        const weeks = Math.floor(days / 7);
        const words = weeks ? [["week", "weeks"], ["semana", "semanas"], ["Woche", "Wochen"]][index] : [["day", "days"], ["día", "días"], ["Tag", "Tage"]][index];
        const amount = weeks || days;
        ageText = `${amount} ${words[amount === 1 ? 0 : 1]}`;
      }
    }
    const ageFact = document.createElement("div");
    ageFact.className = "apasa-fact apasa-age";
    ageFact.innerHTML = `<dt>${["Age", "Edad", "Alter"][index]}</dt><dd>${escapeHtml(ageText || ["Unknown", "Desconocida", "Unbekannt"][index])}</dd>`;
    [shelterFact, ageFact, dateOfBirthFact, sexFact, sizeFact, colourFact].filter(Boolean).forEach(fact => facts.appendChild(fact));
  }
  function handleOptionalContent() {
    const hasContent = element => {
      const value = String(element?.textContent || "").replace(/\u00a0/g, " ").trim();
      return Boolean(value) && !/^\$\$[^$]+\$\$$/.test(value);
    };
    const specialNote = document.querySelector(`.apasa-note[data-language="${lang}"]`);
    if (!hasContent(specialNote)) specialNote?.closest(".apasa-section")?.remove();

    const description = document.querySelector(`.apasa-description [data-language="${lang}"]`);
    if (hasContent(description)) return;
    const dogName = String(document.querySelector(".apasa-name")?.textContent || "").trim();
    const safeName = escapeHtml(dogName);
    const female = /female|hembra|hündin/i.test(document.querySelector(".apasa-sex")?.textContent || "");
    const messages = {
      en: `${safeName} has only just arrived with us and we are still getting to know ${female ? "her" : "him"}. Check back soon for further details or contact our Dog Caring team on WhatsApp <a href="https://wa.me/34618754635" target="_blank" rel="noopener">+34 618 754 635</a> for more details.`,
      es: `${safeName} acaba de llegar con nosotros y todavía estamos ${female ? "conociéndola" : "conociéndolo"}. Vuelve pronto para consultar más información o contacta con nuestro equipo de cuidado canino por WhatsApp en el <a href="https://wa.me/34618754635" target="_blank" rel="noopener">+34 618 754 635</a> para obtener más detalles.`,
      de: `${safeName} ist gerade erst bei uns angekommen und wir lernen ${female ? "sie" : "ihn"} noch kennen. Schauen Sie bald wieder vorbei oder kontaktieren Sie unser Hundebetreuungsteam per WhatsApp unter <a href="https://wa.me/34618754635" target="_blank" rel="noopener">+34 618 754 635</a>, um weitere Informationen zu erhalten.`
    };
    if (description) description.innerHTML = `<p>${messages[lang]}</p>`;
  }
  function addSponsorAction() {
    const animalId = Number(query.get("animalid") || 0);
    const actions = document.querySelector(".apasa-actions");
    if (!animalId || !actions || query.get("reserved") === "1" || actions.querySelector(".apasa-sponsor-action")) return;
    const hasStayedEightMonths = dog => {
      const entered = new Date(String(dog.DATEBROUGHTIN || "").slice(0, 10));
      const day = entered.getUTCDate();
      const month = entered.getUTCMonth() + 8;
      const year = entered.getUTCFullYear();
      const lastDay = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
      return Date.now() >= Date.UTC(year, month, Math.min(day, lastDay));
    };
    fetch("https://service.sheltermanager.com/asmservice?method=animal_view_adoptable_js&account=zz1727")
      .then(response => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.text();
      })
      .then(source => {
        const match = source.match(/var adoptables = (\[.*?\]);/s);
        if (!match) throw new Error("Adoptable data not found");
        const dog = JSON.parse(match[1]).find(item => Number(item.ID) === animalId);
        const eligible = dog &&
          Number(dog.SPECIESID) === 1 &&
          Number(dog.WEBSITEIMAGECOUNT) > 0 &&
          Number(dog.WEBSITEMEDIAID) > 0 &&
          String(dog.WEBSITEMEDIADATE || "").trim() !== "" &&
          Number(dog.HASACTIVERESERVE) !== 1 &&
          Number(dog.HASTRIALADOPTION) !== 1 &&
          Number(dog.HASPERMANENTFOSTER) !== 1 &&
          hasStayedEightMonths(dog) &&
          String(dog.DISPLAYLOCATION || "").toLowerCase() === "shelter";
        if (!eligible) return;
        const formIds = { en: 53, es: 55, de: 54 };
        const labels = { en: "Sponsor me", es: "Apadríname", de: "Patenschaft übernehmen" };
        const sponsor = document.createElement("a");
        sponsor.className = "apasa-action apasa-sponsor-action";
        sponsor.href = `https://service.sheltermanager.com/asmservice?account=apasa&method=online_form_html&formid=${formIds[lang]}&animalid=${animalId}`;
        sponsor.target = "_top";
        sponsor.textContent = labels[lang];
        const profileFooter = document.querySelector(".apasa-profile-footer");
        if (profileFooter) {
          const noMatchHeading = profileFooter.querySelector("h3");
          if (noMatchHeading) profileFooter.insertBefore(sponsor, noMatchHeading);
          else profileFooter.appendChild(sponsor);
        } else {
          const adoptionAction = actions.querySelector(".apasa-action");
          adoptionAction?.insertAdjacentElement("afterend", sponsor) || actions.prepend(sponsor);
        }
        const sponsorshipIntro = {
          en: [
            "If you aren't ready to adopt, how about sponsoring one of our dogs? With a monthly or yearly donation, you can help us provide food, medical care, love, and safe shelter for the many dogs still waiting for a forever home.",
            "Sponsorships are especially vital for older, shy, or long-term residents who need extra support and time.",
            "Start your sponsorship today by clicking the link below. You can choose your dog and how you would like to sponsor to keep tails wagging!"
          ],
          es: [
            "Si aún no te animas a adoptar, ¿qué tal si apadrinas a uno de nuestros perros? Con una donación mensual o anual, puedes ayudarnos a dar alimento, atención veterinaria, cariño y un refugio seguro a los muchos perros que aún esperan un hogar definitivo.",
            "Los apadrinamientos son especialmente importantes para los perros mayores, tímidos o que llevan mucho tiempo en el refugio, ya que necesitan más tiempo y apoyo.",
            "¡Empieza hoy mismo haciendo clic en el enlace de abajo! Puedes elegir a tu perro y cómo quieres apadrinarlo para que siga moviendo la cola."
          ],
          de: [
            "Wenn Sie noch nicht bereit sind, einen Hund zu adoptieren, wie wäre es mit einer Patenschaft? Mit einer monatlichen oder jährlichen Spende helfen Sie uns, den vielen Hunden, die noch auf ein dauerhaftes Zuhause warten, Futter, tierärztliche Versorgung, Zuwendung und einen sicheren Platz im Tierheim zu geben.",
            "Patenschaften sind besonders wichtig für ältere und schüchterne Hunde sowie für Hunde, die schon lange bei uns sind und mehr Zeit und Unterstützung brauchen.",
            "Übernehmen Sie noch heute eine Patenschaft über den Link unten. Wählen Sie Ihren Hund und die passende Form der Unterstützung – so sorgen Sie für freudiges Schwanzwedeln!"
          ]
        }[lang];
        const intro = document.createElement("div");
        intro.style.marginTop = "18px";
        for (const paragraph of sponsorshipIntro) {
          const text = document.createElement("p");
          text.textContent = paragraph;
          intro.appendChild(text);
        }
        sponsor.before(intro);
        reportHeight();
      })
      .catch(error => console.error("APASA sponsor action:", error));
  }
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-language]").forEach(element => { element.style.display = element.dataset.language === lang ? "block" : "none"; });
  document.querySelectorAll("[data-i18n]").forEach(element => { const value = element.dataset[lang]; if (value) element.textContent = value; });
  const note = document.querySelector(`.apasa-note[data-language="${lang}"]`);
  if (note) {
    const heading = note.closest(".apasa-section")?.querySelector("h2");
    if (heading) heading.textContent = { en: "Good to know", es: "Conviene saber", de: "Gut zu wissen" }[lang];
    const lines = note.innerText.split(/[·•\r\n]+/).map(s => s.trim().replace(/^[-–]\s+/, "")).filter(Boolean);
    if (lines.length) {
      const list = document.createElement("ul");
      list.style.cssText = "margin:0;padding-left:1.25em;list-style:disc;font-size:1.1em;line-height:1.5";
      for (const line of lines) {
        const item = document.createElement("li");
        item.style.color = "var(--orange, #f5a300)";
        if (list.childElementCount) item.style.marginTop = "0.45em";
        const text = document.createElement("span");
        text.style.color = "var(--text, #444)";
        text.textContent = line;
        item.append(text);
        list.append(item);
      }
      note.replaceChildren(list);
    }
  }
  loadBreedTranslations();
  addSizeFact();
  configureFacts();
  document.querySelectorAll(".apasa-trait strong").forEach((element, traitIndex) => {
    const rawValue = String(element.textContent || "").trim();
    const normalisedValue = rawValue.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const isNegative = ["no", "nein"].includes(normalisedValue);
    element.textContent = traitIndex === 0 && isNegative
      ? ["Please see description below", "Consulte la descripción a continuación", "Bitte lesen Sie die Beschreibung unten"][index]
      : lookup(rawValue);
  });
  set(".apasa-sex", sex(document.querySelector(".apasa-sex")?.textContent || "")); set(".apasa-duration", duration(document.querySelector(".apasa-duration")?.textContent || "")); set(".apasa-colour", colour(query.get("colour") || document.querySelector(".apasa-colour")?.textContent || ""));
  handleOptionalContent();
  addSponsorAction();
  const back = document.querySelector(".apasa-back"), backUrls = { en: "https://www.apasa.eu/adopt-a-dog", es: "https://www.apasa.eu/es/adopt-a-dog", de: "https://www.apasa.eu/de/adopt-a-dog" };
  let backUrl = backUrls[lang];
  const requestedReturnValue = query.get("return");
  if (requestedReturnValue) {
    try {
      const requestedReturn = new URL(requestedReturnValue, "https://www.apasa.eu");
      if (requestedReturn.protocol === "https:" && ["apasa.eu", "www.apasa.eu"].includes(requestedReturn.hostname)) backUrl = requestedReturn.toString();
    } catch (_) { /* Use the normal adoptable-dogs page. */ }
  }
  if (back) { back.href = backUrl; back.target = "_top"; back.textContent = back.dataset[lang] || back.textContent; }
  const main = document.querySelector(".apasa-main-photo");
  const thumbs = document.querySelector(".apasa-thumbs");
  function updateArrowVisibility() {
    const hidden = document.querySelectorAll(".apasa-thumb").length < 2;
    document.querySelectorAll(".apasa-gallery-arrow").forEach(button => { button.hidden = hidden; });
  }
  function setupGalleryNavigation() {
    if (!main || !main.parentNode) return;
    const style = document.createElement("style");
    style.textContent = ".apasa-photo-stage{position:relative;width:100%;aspect-ratio:1/1;overflow:hidden;border-radius:18px;background:#f3f4ed}.apasa-photo-stage .apasa-main-photo{width:100%;height:100%!important;aspect-ratio:auto;object-fit:contain;border-radius:0}.apasa-gallery-arrow{position:absolute;top:50%;z-index:2;width:48px;height:48px;padding:0;transform:translateY(-50%);border:0;border-radius:50%;color:#333;background:rgba(255,255,255,.9);box-shadow:0 2px 10px rgba(0,0,0,.22);font-size:34px;line-height:1;cursor:pointer}.apasa-gallery-arrow:hover{background:#fff}.apasa-gallery-arrow:focus-visible{outline:3px solid #f5a300}.apasa-gallery-prev{left:14px}.apasa-gallery-next{right:14px}.apasa-senior-rosette{position:absolute;top:18px;right:18px;z-index:3;width:105px;height:105px;padding:14px 9px 9px;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#111;background:#f5a300;border:5px solid #111;border-radius:50%;box-shadow:0 3px 12px rgba(0,0,0,.32),inset 0 0 0 2px rgba(255,255,255,.85);font-size:11px;font-weight:900;line-height:1.05;letter-spacing:.2px;text-align:center;text-transform:uppercase;pointer-events:none}.apasa-senior-rosette:before{content:'';width:30px;height:26px;margin-bottom:4px;flex:0 0 auto;background:#fff;-webkit-mask:url(data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20viewBox=%270%200%2064%2056%27%3E%3Cellipse%20cx=%2732%27%20cy=%2740%27%20rx=%2718%27%20ry=%2714%27/%3E%3Cellipse%20cx=%2710%27%20cy=%2724%27%20rx=%277%27%20ry=%279%27%20transform=%27rotate(-25%2010%2024)%27/%3E%3Cellipse%20cx=%2724%27%20cy=%2711%27%20rx=%277%27%20ry=%279%27%20transform=%27rotate(-10%2024%2011)%27/%3E%3Cellipse%20cx=%2740%27%20cy=%2711%27%20rx=%277%27%20ry=%279%27%20transform=%27rotate(10%2040%2011)%27/%3E%3Cellipse%20cx=%2754%27%20cy=%2724%27%20rx=%277%27%20ry=%279%27%20transform=%27rotate(25%2054%2024)%27/%3E%3C/svg%3E) center/contain no-repeat;mask:url(data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20viewBox=%270%200%2064%2056%27%3E%3Cellipse%20cx=%2732%27%20cy=%2740%27%20rx=%2718%27%20ry=%2714%27/%3E%3Cellipse%20cx=%2710%27%20cy=%2724%27%20rx=%277%27%20ry=%279%27%20transform=%27rotate(-25%2010%2024)%27/%3E%3Cellipse%20cx=%2724%27%20cy=%2711%27%20rx=%277%27%20ry=%279%27%20transform=%27rotate(-10%2024%2011)%27/%3E%3Cellipse%20cx=%2740%27%20cy=%2711%27%20rx=%277%27%20ry=%279%27%20transform=%27rotate(10%2040%2011)%27/%3E%3Cellipse%20cx=%2754%27%20cy=%2724%27%20rx=%277%27%20ry=%279%27%20transform=%27rotate(25%2054%2024)%27/%3E%3C/svg%3E) center/contain no-repeat}.apasa-senior-rosette:after{content:'';position:absolute;right:9px;bottom:-20px;left:9px;height:29px;z-index:-1;background:linear-gradient(135deg,#df9200 0 42%,transparent 43%),linear-gradient(225deg,#df9200 0 42%,transparent 43%);background-position:left top,right top;background-size:50% 100%;background-repeat:no-repeat}@media(max-width:430px){.apasa-gallery-arrow{width:42px;height:42px;font-size:30px}.apasa-gallery-prev{left:9px}.apasa-gallery-next{right:9px}.apasa-senior-rosette{top:12px;right:12px;width:88px;height:88px;font-size:9px;border-width:4px}}";
    style.textContent += ".apasa-senior-rosette{top:16px;right:auto;left:16px;width:90px;height:90px;padding:8px 7px 7px;transform:rotate(-9deg);border-width:4px;font-size:8.5px;line-height:1.02;white-space:pre-line;pointer-events:auto;cursor:help}.apasa-senior-rosette:before{width:26px;height:22px;margin-bottom:2px}.apasa-senior-rosette:after{content:none}.apasa-senior-rosette:focus-visible{outline:3px solid #fff;outline-offset:2px}.apasa-puppy-rosette{position:absolute;top:16px;left:16px;z-index:3;width:90px;height:90px;padding:8px 7px 7px;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;transform:rotate(-9deg);color:#111;background:#f5a300;border:4px solid #111;border-radius:50%;box-shadow:0 3px 12px rgba(0,0,0,.32),inset 0 0 0 2px rgba(255,255,255,.85);font-size:11px;font-weight:900;line-height:1.02;letter-spacing:.2px;text-align:center;text-transform:uppercase;pointer-events:auto;cursor:help}.apasa-puppy-rosette:before{content:'🐾';margin-bottom:2px;font-size:25px;line-height:1}.apasa-puppy-rosette:focus-visible{outline:3px solid #fff;outline-offset:2px}@media(max-width:430px){.apasa-senior-rosette,.apasa-puppy-rosette{top:11px;right:auto;left:11px;width:80px;height:80px;padding:7px 5px 5px;border-width:3px}.apasa-senior-rosette{font-size:7.5px}.apasa-senior-rosette:before{width:22px;height:19px}.apasa-puppy-rosette{font-size:9.5px}.apasa-puppy-rosette:before{font-size:21px}}";
    style.textContent += ".apasa-senior-rosette:before{background:transparent url('data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20viewBox=%270%200%2064%2056%27%20fill=%27%23fff%27%3E%3Cellipse%20cx=%2732%27%20cy=%2740%27%20rx=%2718%27%20ry=%2714%27/%3E%3Cellipse%20cx=%2710%27%20cy=%2724%27%20rx=%277%27%20ry=%279%27%20transform=%27rotate(-25%2010%2024)%27/%3E%3Cellipse%20cx=%2724%27%20cy=%2711%27%20rx=%277%27%20ry=%279%27%20transform=%27rotate(-10%2024%2011)%27/%3E%3Cellipse%20cx=%2740%27%20cy=%2711%27%20rx=%277%27%20ry=%279%27%20transform=%27rotate(10%2040%2011)%27/%3E%3Cellipse%20cx=%2754%27%20cy=%2724%27%20rx=%277%27%20ry=%279%27%20transform=%27rotate(25%2054%2024)%27/%3E%3C/svg%3E') center/contain no-repeat;-webkit-mask:none;mask:none}";
    style.textContent += ".apasa-profile-reserved{display:inline-block;margin:-10px 0 20px;padding:7px 14px;color:#fff;background:#f5a300;border-radius:20px;font-size:13px;font-weight:900;line-height:1;text-transform:uppercase;letter-spacing:.4px}";
    style.textContent += ".apasa-description a{color:#f5a300;font-weight:800;text-decoration:none}.apasa-description a:hover,.apasa-description a:focus-visible{text-decoration:underline}";
    style.textContent += ".apasa-profile-footer{padding:34px 28px;color:#222;background:#fff;border-top:1px solid #eee}.apasa-profile-footer h2{margin:0 0 10px;color:#111;font-family:'Comic Sans MS','Chalkboard SE','Comic Neue',cursive;font-size:28px;line-height:1.2}.apasa-profile-footer h3{margin:28px 0 10px;color:#111;font-size:22px}.apasa-profile-footer p{margin:5px 0;line-height:1.5}.apasa-profile-footer .apasa-contact-title{margin-top:8px;font-weight:800}.apasa-profile-footer a{color:#f5a300;font-weight:800;text-decoration:none}.apasa-profile-footer a:hover,.apasa-profile-footer a:focus-visible{text-decoration:underline}.apasa-profile-footer .apasa-sponsor-action{display:inline-block;margin:22px 0 4px;padding:13px 24px;color:#fff!important;background:#f5a300;border-radius:30px;text-align:center}.apasa-profile-footer .apasa-sponsor-action:hover,.apasa-profile-footer .apasa-sponsor-action:focus-visible{background:#df9200;text-decoration:none!important}.apasa-profile-share-title{margin-top:20px!important;font-weight:800}.apasa-profile-share{display:flex;flex-wrap:wrap;align-items:center;gap:12px;margin:10px 0 30px}.apasa-share-control{display:inline-grid!important;place-items:center;width:48px;height:48px;padding:0;border:0;border-radius:50%;color:#fff!important;box-shadow:0 2px 7px rgba(0,0,0,.18);cursor:pointer;transition:transform .15s ease,box-shadow .15s ease}.apasa-share-control svg{display:block;width:25px;height:25px;fill:currentColor}.apasa-share-instagram svg,.apasa-share-whatsapp svg,.apasa-copy-link svg{fill:none}.apasa-share-control:hover,.apasa-share-control:focus-visible{transform:translateY(-2px) scale(1.04);box-shadow:0 4px 11px rgba(0,0,0,.24);text-decoration:none!important;outline:3px solid rgba(245,163,0,.35);outline-offset:2px}.apasa-share-facebook{background:#1877f2}.apasa-share-instagram{background:linear-gradient(135deg,#833ab4 0%,#c13584 35%,#fd1d1d 68%,#fcb045 100%)}.apasa-share-whatsapp{background:#25d366}.apasa-copy-link{background:#5b6573}.apasa-copy-link.is-copied{background:#5c8d42}.apasa-back-button{display:inline-block;min-width:190px;padding:12px 20px;color:#fff!important;background:#f5a300;border-radius:24px;text-align:center}.apasa-profile-footer-reserved .apasa-back-button{margin-top:24px}.apasa-back-button:hover{background:#df9200;text-decoration:none!important}@media(max-width:600px){.apasa-profile-footer{padding:26px 18px}.apasa-profile-footer h2{font-size:25px}.apasa-profile-footer h3{font-size:20px}.apasa-profile-share{gap:10px}.apasa-share-control{width:46px;height:46px}}";
    document.head.appendChild(style);
    const stage = document.createElement("div");
    stage.className = "apasa-photo-stage";
    main.parentNode.insertBefore(stage, main);
    stage.appendChild(main);
    [["prev", "‹", -1], ["next", "›", 1]].forEach(([name, symbol, direction]) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = `apasa-gallery-arrow apasa-gallery-${name}`;
      button.textContent = symbol;
      button.setAttribute("aria-label", direction < 0 ? ["Previous photo", "Foto anterior", "Vorheriges Foto"][index] : ["Next photo", "Foto siguiente", "Nächstes Foto"][index]);
      button.addEventListener("click", () => {
        const photos = Array.from(document.querySelectorAll(".apasa-thumb"));
        if (!photos.length) return;
        const current = Math.max(0, photos.findIndex(photo => photo.getAttribute("aria-current") === "true"));
        photos[(current + direction + photos.length) % photos.length].click();
      });
      stage.appendChild(button);
    });
    updateArrowVisibility();
  }
  function addSeniorRosette() {
    const birthParts = String(document.querySelector(".apasa-fact dd")?.textContent || "").trim().split(/[./-]/).map(Number);
    const birthDate = birthParts.length === 3 ? new Date(birthParts[2], birthParts[1] - 1, birthParts[0]) : null;
    const tenthBirthday = birthDate && !Number.isNaN(birthDate.getTime()) ? new Date(birthDate.getFullYear() + 10, birthDate.getMonth(), birthDate.getDate()) : null;
    if (query.get("senior") !== "1" && (!tenthBirthday || tenthBirthday > new Date())) return;
    const stage = document.querySelector(".apasa-photo-stage");
    if (!stage || stage.querySelector(".apasa-senior-rosette")) return;
    const rosette = document.createElement("span");
    rosette.className = "apasa-senior-rosette";
    rosette.textContent = ["Senior Foster Program", "Programa de Acogida Sénior", "Senioren-\nPflege-\nprogramm"][index];
    const description = [
      "This dog is part of our Senior Foster Program, whereby APASA will cover veterinary costs via the designated vet.",
      "Este perro forma parte de nuestro Programa de Acogida Sénior, mediante el cual APASA cubrirá los gastos veterinarios a través del veterinario designado.",
      "Dieser Hund nimmt an unserem Senioren-Pflegeprogramm teil. APASA übernimmt die Tierarztkosten bei der dafür vorgesehenen Tierarztpraxis."
    ][index];
    rosette.setAttribute("aria-label", description);
    rosette.title = description;
    rosette.tabIndex = 0;
    stage.appendChild(rosette);
  }
  function addPuppyRosette() {
    const birthParts = String(document.querySelector(".apasa-fact dd")?.textContent || "").trim().split(/[./-]/).map(Number);
    const birthDate = birthParts.length === 3 ? new Date(birthParts[2], birthParts[1] - 1, birthParts[0]) : null;
    const firstBirthday = birthDate && !Number.isNaN(birthDate.getTime()) ? new Date(birthDate.getFullYear() + 1, birthDate.getMonth(), birthDate.getDate()) : null;
    if (!firstBirthday || firstBirthday <= new Date()) return;
    const stage = document.querySelector(".apasa-photo-stage");
    if (!stage || stage.querySelector(".apasa-puppy-rosette, .apasa-senior-rosette")) return;
    const rosette = document.createElement("span");
    rosette.className = "apasa-puppy-rosette";
    rosette.textContent = ["Puppy", "Cachorro", "Welpe"][index];
    const description = [
      "This dog is under 12 months old.",
      "Este perro tiene menos de 12 meses.",
      "Dieser Hund ist jünger als 12 Monate."
    ][index];
    rosette.setAttribute("aria-label", description);
    rosette.title = description;
    rosette.tabIndex = 0;
    stage.appendChild(rosette);
  }
  function addReservedStatus() {
    if (query.get("reserved") !== "1") return;
    const subtitle = document.querySelector(".apasa-subtitle");
    if (!subtitle || document.querySelector(".apasa-profile-reserved")) return;
    const status = document.createElement("span");
    status.className = "apasa-profile-reserved";
    const female = /female|hembra|hündin/i.test(document.querySelector(".apasa-sex")?.textContent || "");
    status.textContent = lang === "es" ? (female ? "Reservada" : "Reservado") : lang === "de" ? "Reserviert" : "Reserved";
    subtitle.insertAdjacentElement("afterend", status);
  }
  function addProfileFooter() {
    const actions = document.querySelector(".apasa-actions");
    const card = document.querySelector(".apasa-profile-card");
    if (!card || document.querySelector(".apasa-profile-footer")) return;
    const dogName = String(document.querySelector(".apasa-name")?.textContent || "").trim();
    const displayName = dogName.toLocaleUpperCase(lang);
    const isReserved = query.get("reserved") === "1";
    const female = /female|hembra|hündin/i.test(document.querySelector(".apasa-sex")?.textContent || "");
    const prefix = lang === "en" ? "" : `/${lang}`;
    const canonicalProfile = query.get("slug")
      ? new URL(`${prefix}/adopt/${encodeURIComponent(query.get("slug"))}`, "https://www.apasa.eu")
      : new URL(`${prefix}/dogprofile`, "https://www.apasa.eu");
    if (!query.get("slug")) ["animalid", "lang", "colour", "size", "senior", "reserved"].forEach(key => { if (query.get(key)) canonicalProfile.searchParams.set(key, query.get(key)); });
    const shareUrl = canonicalProfile.toString();
    const copyLabels = { en: ["Copy link", "Copied!"], es: ["Copiar enlace", "¡Copiado!"], de: ["Link kopieren", "Kopiert!"] }[lang];
    const words = {
      en: { title: "Meet Your Match?", intro: `If you think ${displayName} could be the one for you, we’d love for you to meet in person. Just drop by the shelter in Jávea – no appointment needed. For opening hours, please check the footer of our homepage.`, contactBefore: `If you have any questions about ${dogName}, please reach out to our dog caring team on`, contactBetween: "or via our", contactForm: "contact form", contactAfter: ".", noMatch: "Did Not Find Your Match?", wait: "JOIN OUR WAITLIST", waitText: "We will let you know when a suitable companion becomes available.", share: "Want to help this dog get adopted? Share this profile.", facebook: "Share on Facebook", instagram: "Share on Instagram", whatsapp: "Share on WhatsApp", back: "Back to all dogs →" },
      es: { title: "¿Has encontrado a tu compañero ideal?", intro: `Si crees que ${displayName} podría ser para ti, nos encantaría que vinieras a conocerlo en persona. Acércate al refugio en Jávea, sin cita previa. Consulta los horarios en el pie de nuestra página de inicio.`, contactBefore: `Si tienes alguna pregunta sobre ${dogName}, ponte en contacto con nuestro equipo de cuidadores de perros por`, contactBetween: "o mediante nuestro", contactForm: "formulario de contacto", contactAfter: ".", noMatch: "¿No has encontrado a tu compañero ideal?", wait: "ÚNETE A NUESTRA LISTA DE ESPERA", waitText: "Te avisaremos cuando haya un compañero adecuado disponible.", share: "¿Quieres ayudar a este perro a encontrar hogar? Comparte este perfil.", facebook: "Compartir en Facebook", instagram: "Compartir en Instagram", whatsapp: "Compartir en WhatsApp", back: "Volver a todos los perros →" },
      de: { title: "Den passenden Hund gefunden?", intro: `Wenn Sie glauben, dass ${displayName} zu Ihnen passen könnte, würden wir uns freuen, wenn Sie den Hund persönlich kennenlernen. Besuchen Sie uns einfach im Tierheim in Jávea – ein Termin ist nicht nötig. Die Öffnungszeiten finden Sie in der Fußzeile unserer Homepage.`, contactBefore: `Wenn Sie Fragen zu ${dogName} haben, wenden Sie sich bitte per`, contactBetween: "oder über unser", contactForm: "Kontaktformular", contactAfter: " an unser Hundepflegeteam.", noMatch: "Noch nicht den passenden Hund gefunden?", wait: "IN UNSERE WARTELISTE EINTRAGEN", waitText: "Wir informieren Sie, sobald ein passender Begleiter verfügbar ist.", share: "Möchten Sie diesem Hund bei der Adoption helfen? Teilen Sie dieses Profil.", facebook: "Auf Facebook teilen", instagram: "Auf Instagram teilen", whatsapp: "Auf WhatsApp teilen", back: "Zurück zu allen Hunden →" }
    }[lang];
    const reservedWords = {
      en: { title: `${dogName} has already been reserved`, before: "Please keep browsing our available dogs or fill out our ", link: "Waiting List Form", after: "." },
      es: { title: `${dogName} ya está ${female ? "reservada" : "reservado"}`, before: "Sigue consultando nuestros perros disponibles o rellena nuestro ", link: "Formulario de Lista de Espera", after: "." },
      de: { title: `${dogName} ist bereits reserviert`, before: "Sehen Sie sich gerne weiter unsere verfügbaren Hunde an oder füllen Sie unser ", link: "Wartelistenformular", after: " aus." }
    }[lang];
    const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;
    const whatsappShareUrl = `https://wa.me/?text=${encodeURIComponent(`${dogName} – ${shareUrl}`)}`;
    const icons = {
      facebook: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 8h3V4h-3c-3.3 0-5 2-5 5v2H6v4h3v7h4v-7h3.2l.8-4h-4V9c0-.7.3-1 1-1Z"/></svg>',
      instagram: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
      whatsapp: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11.5a8 8 0 0 1-11.8 7L4 20l1.5-4A8 8 0 1 1 20 11.5Z"/><path d="M9 8.5c.5 3 2 4.5 5 5l1-1.5 2 1c-.3 2-1.5 3-3 3-4 0-7-3-7-7 0-1.5 1-2.7 3-3l1 2-2 1Z"/></svg>',
      link: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M10 13a5 5 0 0 0 7.5.5l2-2a5 5 0 0 0-7-7l-1.1 1.1"/><path d="M14 11a5 5 0 0 0-7.5-.5l-2 2a5 5 0 0 0 7 7l1.1-1.1"/></svg>'
    };
    const section = document.createElement("section");
    section.className = `apasa-profile-footer${isReserved ? " apasa-profile-footer-reserved" : ""}`;
    section.innerHTML = isReserved
      ? `<h2>${escapeHtml(reservedWords.title)}</h2><p>${escapeHtml(reservedWords.before)}<a href="https://www.apasa.eu${prefix}/wait-list" target="_top">${escapeHtml(reservedWords.link)}</a>${escapeHtml(reservedWords.after)}</p><a class="apasa-back-button" href="${escapeHtml(backUrl)}" target="_top">${escapeHtml(words.back)}</a>`
      : `<h2>${escapeHtml(words.title)}</h2><p>${escapeHtml(words.intro)}</p><p>${escapeHtml(words.contactBefore)} <a href="https://wa.me/34618754635" target="_blank" rel="noopener">WhatsApp +34 618 754 635</a> ${escapeHtml(words.contactBetween)} <a href="https://www.apasa.eu${prefix}/contact-apasa" target="_top">${escapeHtml(words.contactForm)}</a>${escapeHtml(words.contactAfter)}</p><h3>${escapeHtml(words.noMatch)}</h3><p><a href="https://www.apasa.eu${prefix}/wait-list" target="_top">${escapeHtml(words.wait)}</a></p><p>${escapeHtml(words.waitText)}</p><p class="apasa-profile-share-title">${escapeHtml(words.share)}</p><div class="apasa-profile-share"><a class="apasa-share-control apasa-share-facebook" href="${facebookUrl}" target="_blank" rel="noopener" aria-label="${escapeHtml(words.facebook)}" title="${escapeHtml(words.facebook)}">${icons.facebook}</a><button class="apasa-share-control apasa-share-instagram" type="button" aria-label="${escapeHtml(words.instagram)}" title="${escapeHtml(words.instagram)}">${icons.instagram}</button><a class="apasa-share-control apasa-share-whatsapp" href="${whatsappShareUrl}" target="_blank" rel="noopener" aria-label="${escapeHtml(words.whatsapp)}" title="${escapeHtml(words.whatsapp)}">${icons.whatsapp}</a><button class="apasa-share-control apasa-copy-link" type="button" aria-label="${escapeHtml(copyLabels[0])}" title="${escapeHtml(copyLabels[0])}">${icons.link}</button></div><a class="apasa-back-button" href="${escapeHtml(backUrl)}" target="_top">${escapeHtml(words.back)}</a>`;
    const copyButton = section.querySelector(".apasa-copy-link");
    const copyShareUrl = async () => {
      try { await navigator.clipboard.writeText(shareUrl); }
      catch (_) { const field = document.createElement("textarea"); field.value = shareUrl; document.body.appendChild(field); field.select(); document.execCommand("copy"); field.remove(); }
    };
    copyButton?.addEventListener("click", async () => {
      await copyShareUrl();
      copyButton.classList.add("is-copied");
      copyButton.setAttribute("aria-label", copyLabels[1]);
      copyButton.title = copyLabels[1];
      window.setTimeout(() => { copyButton.classList.remove("is-copied"); copyButton.setAttribute("aria-label", copyLabels[0]); copyButton.title = copyLabels[0]; }, 1800);
    });
    section.querySelector(".apasa-share-instagram")?.addEventListener("click", async () => {
      if (navigator.share) {
        try { await navigator.share({ title: dogName, text: dogName, url: shareUrl }); return; }
        catch (error) { if (error?.name === "AbortError") return; }
      }
      window.open("https://www.instagram.com/", "_blank", "noopener");
      await copyShareUrl();
    });
    if (actions) actions.replaceWith(section); else card.appendChild(section);
  }
  function bindThumb(button) {
    const image = button.querySelector("img");
    image.style.objectFit = "contain";
    image.style.background = "#f3f4ed";
    const removeBroken = () => { button.remove(); updateArrowVisibility(); reportHeight(); };
    image.addEventListener("error", removeBroken);
    if (image.complete && image.naturalWidth === 0) removeBroken();
    button.addEventListener("click", () => { main.src = image.src; document.querySelectorAll(".apasa-thumb").forEach(item => item.removeAttribute("aria-current")); button.setAttribute("aria-current", "true"); });
  }
  document.querySelectorAll(".apasa-thumb").forEach(bindThumb);
  function loadExtraPhoto(sequence) {
    if (!thumbs || sequence > 30 || !query.get("animalid")) return;
    const url = new URL(location.href);
    url.search = "";
    url.searchParams.set("account", query.get("account") || "zz1727");
    url.searchParams.set("method", "animal_image");
    url.searchParams.set("animalid", query.get("animalid"));
    url.searchParams.set("seq", sequence);
    const image = new Image();
    image.alt = "";
    image.addEventListener("load", () => {
      const button = document.createElement("button");
      button.className = "apasa-thumb";
      button.type = "button";
      button.appendChild(image);
      thumbs.appendChild(button);
      bindThumb(button);
      updateArrowVisibility();
      reportHeight();
      loadExtraPhoto(sequence + 1);
    });
    image.addEventListener("error", reportHeight);
    image.src = url.href;
  }
  setupGalleryNavigation();
  addSeniorRosette();
  addPuppyRosette();
  addReservedStatus();
  addProfileFooter();
  const matchHeading = document.querySelector(".apasa-profile-footer:not(.apasa-profile-footer-reserved) h2");
  const aboutHeading = document.querySelector(".apasa-description h2");
  if (matchHeading && aboutHeading) matchHeading.style.fontFamily = getComputedStyle(aboutHeading).fontFamily;
  loadExtraPhoto(7);
  if (main) { main.style.objectFit = "contain"; main.style.background = "#f3f4ed"; }
  main?.addEventListener("error", () => { main.closest(".apasa-gallery").hidden = true; });
  function reportHeight() { if (window.parent !== window) window.parent.postMessage({ type: "apasa-profile-height", height: Math.max(document.body.scrollHeight, document.documentElement.scrollHeight) }, "https://www.apasa.eu"); }
  window.addEventListener("load", reportHeight); window.setTimeout(reportHeight, 300); window.setTimeout(reportHeight, 1200);
  if (window.ResizeObserver) new ResizeObserver(reportHeight).observe(document.body);
}());
