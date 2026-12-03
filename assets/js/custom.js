/*--------------------------------------------------------------
# custom.js – Ievos Masiliauskaitės CV svetainės JavaScript
# LD11: kontaktų formos apdorojimas, validacija ir išvalymas
--------------------------------------------------------------*/

// Kodas paleidžiamas, kai visas puslapis (HTML) jau įkeltas
document.addEventListener("DOMContentLoaded", function () {

  // 1. Surandame reikalingus elementus pagal jų id
  const forma = document.getElementById("cvForma");
  const siustiMygtukas = document.getElementById("siustiMygtukas");
  const isvalytiMygtukas = document.getElementById("isvalytiMygtukas");
  const rezultatai = document.getElementById("rezultatai");
  const telefonoLaukas = document.getElementById("telefonas");

  // Visi privalomi laukai (turi atributą required)
  const privalomiLaukai = forma.querySelectorAll("[required]");

  /*------------------------------------------------------------
  # PAPILDOMA 1. Validacija realiu laiku
  ------------------------------------------------------------*/

  // Po kiekvienu lauku sukuriame vietą klaidos tekstui
  privalomiLaukai.forEach(function (laukas) {
    const klaidosTekstas = document.createElement("div");
    klaidosTekstas.className = "klaida";
    laukas.after(klaidosTekstas);
  });

  // Taisyklės: jei viskas gerai, grąžinama "", jei ne – klaidos tekstas
  function gautiKlaida(laukas) {
    const reiksme = laukas.value.trim();

    // a) privalomas laukas negali būti tuščias
    if (reiksme === "") {
      return "Šis laukas privalomas";
    }

    // c) vardą ir pavardę gali sudaryti tik raidės
    if (laukas.id === "vardas" || laukas.id === "pavarde") {
      if (!/^\p{L}+$/u.test(reiksme)) {
        return "Galima naudoti tik raides";
      }
    }

    // b) el. pašto formatas: tekstas@tekstas.domenas
    if (laukas.id === "elPastas") {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(reiksme)) {
        return "Neteisingas el. pašto formatas";
      }
    }

    // Telefonas turi atitikti formatą +370 6xx xxxxx
    if (laukas.id === "telefonas") {
      if (!/^\+370 6\d{2} \d{5}$/.test(reiksme)) {
        return "Numeris turi būti formato +370 6xx xxxxx";
      }
    }

    // d) vertinimai turi būti sveikieji skaičiai nuo 1 iki 10
    if (laukas.type === "number") {
      const skaicius = Number(reiksme);
      if (!Number.isInteger(skaicius) || skaicius < 1 || skaicius > 10) {
        return "Įveskite skaičių nuo 1 iki 10";
      }
    }

    return "";
  }

  // f) Parodome arba paslepiame klaidą prie konkretaus lauko
  function rodytiKlaida(laukas) {
    const klaida = gautiKlaida(laukas);
    const klaidosTekstas = laukas.nextElementSibling;

    klaidosTekstas.textContent = klaida;
    laukas.classList.toggle("klaidingas", klaida !== "");
  }

  // e) „Siųsti“ aktyvus tik tada, kai visi laukai užpildyti ir be klaidų
  function tikrintiMygtuka() {
    let visiTeisingi = true;

    privalomiLaukai.forEach(function (laukas) {
      if (gautiKlaida(laukas) !== "") {
        visiTeisingi = false;
      }
    });

    siustiMygtukas.disabled = !visiTeisingi;
  }

  // Tikriname kiekvieną lauką, kai vartotojas jame ką nors įveda
  privalomiLaukai.forEach(function (laukas) {
    laukas.addEventListener("input", function () {
      rodytiKlaida(laukas);
      tikrintiMygtuka();
    });
  });

  tikrintiMygtuka(); // pradžioje mygtukas neaktyvus

  /*------------------------------------------------------------
  # PAPILDOMA 2. Telefono numerio formatavimas realiu laiku
  ------------------------------------------------------------*/
  telefonoLaukas.addEventListener("input", function () {
    // Nuimame automatiškai pridėtą „+370 “ pradžią ir paliekame tik skaitmenis
    let skaitmenys = telefonoLaukas.value.replace(/^\+370\s?/, "").replace(/\D/g, "");

    // b) Apribojame ilgį: po +370 leidžiami tik 8 skaitmenys
    skaitmenys = skaitmenys.slice(0, 8);

    // c) Automatiškai pridedame +370 ir tarpus: +370 6xx xxxxx
    let formatuotas = "";
    if (skaitmenys.length > 0) {
      formatuotas = "+370 " + skaitmenys.slice(0, 3);
    }
    if (skaitmenys.length > 3) {
      formatuotas += " " + skaitmenys.slice(3);
    }

    telefonoLaukas.value = formatuotas;

    // Patikriname jau suformatuotą numerį
    rodytiKlaida(telefonoLaukas);
    tikrintiMygtuka();
  });

  /*------------------------------------------------------------
  # Formos pateikimas („Siųsti“)
  ------------------------------------------------------------*/
  forma.addEventListener("submit", function (event) {
    // a) Sustabdome numatytąjį pateikimą, kad puslapis nepersikrautų
    event.preventDefault();

    // Saugiklis: jei yra klaidų, nieko nedarome
    if (siustiMygtukas.disabled) {
      return;
    }

    // b) Surenkame visas formos vertes į JavaScript objektą
    const duomenys = {
      vardas: document.getElementById("vardas").value.trim(),
      pavarde: document.getElementById("pavarde").value.trim(),
      elPastas: document.getElementById("elPastas").value.trim(),
      telefonas: document.getElementById("telefonas").value.trim(),
      adresas: document.getElementById("adresas").value.trim(),
      klausimas1: Number(document.getElementById("klausimas1").value),
      klausimas2: Number(document.getElementById("klausimas2").value),
      klausimas3: Number(document.getElementById("klausimas3").value)
    };

    // c) Išvedame objektą naršyklės konsolėje
    console.log(duomenys);

    // Apskaičiuojame 3 klausimų vidurkį
    const vidurkis = (duomenys.klausimas1 + duomenys.klausimas2 + duomenys.klausimas3) / 3;

    // d) Parodome duomenis formos apačioje
    const eilutes = [
      "Vardas: " + duomenys.vardas,
      "Pavardė: " + duomenys.pavarde,
      "El. paštas: " + duomenys.elPastas,
      "Tel. numeris: " + duomenys.telefonas,
      "Adresas: " + duomenys.adresas,
      "Dizaino įvertinimas: " + duomenys.klausimas1,
      "Turinio įvertinimas: " + duomenys.klausimas2,
      "Rekomendacija: " + duomenys.klausimas3,
      duomenys.vardas + " " + duomenys.pavarde + ": " + vidurkis.toFixed(1)
    ];

    rezultatai.innerHTML = ""; // išvalome senus rezultatus

    eilutes.forEach(function (tekstas, i) {
      const p = document.createElement("p");
      p.textContent = tekstas;

      // Paskutinė eilutė (vidurkis) paryškinama
      if (i === eilutes.length - 1) {
        p.classList.add("vidurkis");
      }

      rezultatai.appendChild(p);
    });
  });

  /*------------------------------------------------------------
  # PAPILDOMA 3. Mygtukas „Išvalyti“
  ------------------------------------------------------------*/
  isvalytiMygtukas.addEventListener("click", function () {
    // Išvalome visus laukus
    forma.reset();

    // Išvalome pavaizduotus duomenis ir vidurkį
    rezultatai.innerHTML = "";

    // Pašaliname klaidų pranešimus ir raudonus rėmelius
    privalomiLaukai.forEach(function (laukas) {
      laukas.classList.remove("klaidingas");
      laukas.nextElementSibling.textContent = "";
    });

    // Grąžiname neaktyvų „Siųsti“ mygtuką
    tikrintiMygtuka();
  });
});
