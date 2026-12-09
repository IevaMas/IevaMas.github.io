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

    // b) el. pašto formatas: vardas@domenas.lt
    //    leidžiamos tik lotyniškos raidės, skaičiai ir . _ - (be tarpų ir kitų simbolių)
    if (laukas.id === "elPastas") {
      if (!/^[A-Za-z0-9._-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/.test(reiksme)) {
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

/*--------------------------------------------------------------
# LD12. Kompetencijų pažangos modulis
--------------------------------------------------------------*/
document.addEventListener("DOMContentLoaded", function () {

  // 2a. Pradiniai įgūdžiai: masyvas iš objektų (pavadinimas, būsena, XP)
  const pradiniaiIgudziai = [
    { pavadinimas: "HTML ir CSS", busena: "Atlikta", xp: 40 },
    { pavadinimas: "JavaScript", busena: "Mokomasi", xp: 60 },
    { pavadinimas: "MATLAB", busena: "Atlikta", xp: 50 },
    { pavadinimas: "C++", busena: "Mokomasi", xp: 70 },
    { pavadinimas: "Elektros grandinių analizė", busena: "Planuojama", xp: 80 },
    { pavadinimas: "Python", busena: "Planuojama", xp: 50 },
    { pavadinimas: "Git ir GitHub", busena: "Atlikta", xp: 30 }
  ]; // iš viso 380 XP

  // 2b. Trys galimos būsenos
  const busenos = ["Planuojama", "Mokomasi", "Atlikta"];

    /*------------------------------------------------------------
  # PAPILDOMA 1. Būsenų saugojimas naršyklės vietinėje saugykloje
  ------------------------------------------------------------*/
  const saugyklosRaktas = "igudziuBusenos";

  // 1b, 1c. Užkrauna išsaugotas būsenas; jei jų nėra – naudoja pradines
  function uzkrautiIgudzius() {
    let issaugotos = null;

    try {
      issaugotos = JSON.parse(localStorage.getItem(saugyklosRaktas));
    } catch (klaida) {
      issaugotos = null; // sugadinti arba neprieinami duomenys
    }

    return pradiniaiIgudziai.map(function (igudis) {
      let busena = igudis.busena; // pradinė būsena

      if (issaugotos && busenos.includes(issaugotos[igudis.pavadinimas])) {
        busena = issaugotos[igudis.pavadinimas]; // išsaugota būsena
      }

      return { pavadinimas: igudis.pavadinimas, busena: busena, xp: igudis.xp };
    });
  }

  // 1a. Išsaugo dabartines būsenas, pvz. { "MATLAB": "Atlikta", ... }
  function issaugotiIgudzius() {
    const busenuObjektas = {};
    igudziai.forEach(function (igudis) {
      busenuObjektas[igudis.pavadinimas] = igudis.busena;
    });

    try {
      localStorage.setItem(saugyklosRaktas, JSON.stringify(busenuObjektas));
    } catch (klaida) {
      // jei saugykla neprieinama, modulis veikia ir be jos
    }
  }

  // Darbinė įgūdžių kopija (ją keičiame, pradinė lieka nepaliesta)
  let igudziai = uzkrautiIgudzius();

  // Stulpeliai, į kuriuos dedamos kortelės
  const stulpeliai = {
    "Planuojama": document.getElementById("stulpelisPlanuojama"),
    "Mokomasi": document.getElementById("stulpelisMokomasi"),
    "Atlikta": document.getElementById("stulpelisAtlikta")
  };

  /*------------------------------------------------------------
  # 1 funkcija. Įgūdžių kortelių atvaizdavimas (2d, 2e, 3a, 3b)
  ------------------------------------------------------------*/
  function atvaizduotiKorteles() {
    // Išvalome visus stulpelius
    busenos.forEach(function (busena) {
      stulpeliai[busena].innerHTML = "";
    });

    // Kiekvienam įgūdžiui sukuriame kortelę JavaScript pagalba
    igudziai.forEach(function (igudis, indeksas) {
      const kortele = document.createElement("div");
      kortele.className = "igudzio-kortele";

      const pavadinimas = document.createElement("h5");
      pavadinimas.textContent = igudis.pavadinimas;

      const xp = document.createElement("span");
      xp.className = "kortele-xp";
      xp.textContent = igudis.xp + " XP";

      // Pasirinkimas būsenai pakeisti
      const pasirinkimas = document.createElement("select");
      pasirinkimas.setAttribute("aria-label", "Įgūdžio „" + igudis.pavadinimas + "“ būsena");

      busenos.forEach(function (busena) {
        const variantas = document.createElement("option");
        variantas.value = busena;
        variantas.textContent = busena;
        if (busena === igudis.busena) {
          variantas.selected = true;
        }
        pasirinkimas.appendChild(variantas);
      });

      // Pakeitus būseną – kortelė perkeliama ir viskas perskaičiuojama
      pasirinkimas.addEventListener("change", function () {
        igudziai[indeksas].busena = pasirinkimas.value;
        atnaujintiModuli();
      });

      kortele.appendChild(pavadinimas);
      kortele.appendChild(xp);
      kortele.appendChild(pasirinkimas);

      stulpeliai[igudis.busena].appendChild(kortele);
    });
  }

  /*------------------------------------------------------------
  # 2 funkcija. Bendro XP apskaičiavimas (3c, 3d, 4a)
  ------------------------------------------------------------*/
  function skaiciuotiXP() {
    let suma = 0;
    igudziai.forEach(function (igudis) {
      // Taškai skaičiuojami tik „Atlikta“ įgūdžiams
      if (igudis.busena === "Atlikta") {
        suma += igudis.xp;
      }
    });
    return suma;
  }

  /*------------------------------------------------------------
  # 3 funkcija. Lygio ir rango nustatymas (4b)
  ------------------------------------------------------------*/
  function gautiLygi(xp) {
    if (xp >= 300) {
      return { lygis: 4, rangas: "Profesionalas", nuo: 300, iki: 300 };
    } else if (xp >= 150) {
      return { lygis: 3, rangas: "Specialistas", nuo: 150, iki: 300 };
    } else if (xp >= 50) {
      return { lygis: 2, rangas: "Praktikantas", nuo: 50, iki: 150 };
    } else {
      return { lygis: 1, rangas: "Pradedantysis", nuo: 0, iki: 50 };
    }
  }

  /*------------------------------------------------------------
  # 4 funkcija. Progreso juosta iki kito lygio (5)
  ------------------------------------------------------------*/
  function atnaujintiProgresoJuosta(xp, lygioInfo) {
    let procentai;
    let tekstas;

    if (lygioInfo.lygis === 4) {
      // 5d. Pasiekus 4 lygį – maksimalus progresas
      procentai = 100;
      tekstas = "Pasiektas aukščiausias lygis!";
    } else {
      // 5b. Progresas nuo einamojo lygio pradžios iki kito lygio ribos
      procentai = ((xp - lygioInfo.nuo) / (lygioInfo.iki - lygioInfo.nuo)) * 100;
      tekstas = "Iki " + (lygioInfo.lygis + 1) + " lygio liko " + (lygioInfo.iki - xp) + " XP";
    }

    document.getElementById("xpJuostaUzpildyta").style.width = procentai + "%";
    document.getElementById("xpIkiLygio").textContent = tekstas + " (" + Math.round(procentai) + "%)";
  }

  /*------------------------------------------------------------
  # 5 funkcija. Statistika (6)
  ------------------------------------------------------------*/
  function atnaujintiStatistika() {
    const viso = igudziai.length;
    const atlikta = igudziai.filter(function (igudis) {
      return igudis.busena === "Atlikta";
    }).length;
    const procentai = Math.round((atlikta / viso) * 100);

    document.getElementById("statViso").textContent = viso;
    document.getElementById("statAtlikta").textContent = atlikta;
    document.getElementById("statProcentai").textContent = procentai + "%";
  }

  /*------------------------------------------------------------
  # 6 funkcija. Vartotojo ikonėlė pagal lygį (7d, 7e)
  ------------------------------------------------------------*/
  function atnaujintiIkonele(lygis) {
    const ikonele = document.getElementById("vartotojoIkonele");

    if (lygis === 4) {
      ikonele.src = "assets/img/avatar-lygis4.svg";
    } else if (lygis === 3) {
      ikonele.src = "assets/img/avatar-lygis3.svg";
    } else if (lygis === 2) {
      ikonele.src = "assets/img/avatar-lygis2.svg";
    } else {
      ikonele.src = "assets/img/avatar-lygis1.svg";
    }
  }

    /*------------------------------------------------------------
  # PAPILDOMA 2. Pasiekimų sistema
  ------------------------------------------------------------*/
  const pasiekimai = [
    {
      pavadinimas: "Įgūdžių atradėjas",
      aprasymas: "Atlikite bent 1 įgūdį",
      ikona: "🌱",
      salyga: function (atlikta, lygis) { return atlikta >= 1; }
    },
    {
      pavadinimas: "Įgūdžių meistras",
      aprasymas: "Atlikite bent 4 įgūdžius",
      ikona: "🏅",
      salyga: function (atlikta, lygis) { return atlikta >= 4; }
    },
    {
      pavadinimas: "Įgūdžių ekspertas",
      aprasymas: "Pasiekite 4 lygį",
      ikona: "👑",
      salyga: function (atlikta, lygis) { return lygis === 4; }
    }
  ];

  function atnaujintiPasiekimus(atlikta, lygis) {
    const konteineris = document.getElementById("pasiekimai");
    konteineris.innerHTML = "";

    // 2b. Rodomos visos pasiekimų kortelės, ir atrakintos, ir ne
    pasiekimai.forEach(function (pasiekimas) {
      const atrakintas = pasiekimas.salyga(atlikta, lygis);

      const kortele = document.createElement("div");
      kortele.className = "pasiekimas";
      // 2c. Atrakintas pasiekimas gauna kitą stilių
      if (atrakintas) {
        kortele.classList.add("atrakintas");
      }

      const ikona = document.createElement("span");
      ikona.className = "pasiekimo-ikona";
      ikona.textContent = atrakintas ? pasiekimas.ikona : "🔒";

      const pavadinimas = document.createElement("h5");
      pavadinimas.textContent = pasiekimas.pavadinimas;

      const aprasymas = document.createElement("p");
      aprasymas.textContent = pasiekimas.aprasymas;

      const busena = document.createElement("span");
      busena.className = "pasiekimo-busena";
      busena.textContent = atrakintas ? "Atrakinta" : "Neatrakinta";

      kortele.appendChild(ikona);
      kortele.appendChild(pavadinimas);
      kortele.appendChild(aprasymas);
      kortele.appendChild(busena);
      konteineris.appendChild(kortele);
    });
  }
  /*------------------------------------------------------------
  # Pagrindinė funkcija: viską perskaičiuoja ir atnaujina (4d)
  ------------------------------------------------------------*/
  function atnaujintiModuli() {
    const xp = skaiciuotiXP();
    const lygioInfo = gautiLygi(xp);

    atvaizduotiKorteles();

    document.getElementById("bendrasXP").textContent = xp;
    document.getElementById("lygis").textContent = lygioInfo.lygis;
    document.getElementById("rangas").textContent = lygioInfo.rangas;

    atnaujintiProgresoJuosta(xp, lygioInfo);
    atnaujintiStatistika();
    atnaujintiIkonele(lygioInfo.lygis);
    
    // Papildoma: pasiekimai ir būsenų išsaugojimas
    const atlikta = igudziai.filter(function (igudis) {
      return igudis.busena === "Atlikta";
    }).length;
    atnaujintiPasiekimus(atlikta, lygioInfo.lygis);
    issaugotiIgudzius();
  }

  // Paleidžiame modulį pirmą kartą
  atnaujintiModuli();
});