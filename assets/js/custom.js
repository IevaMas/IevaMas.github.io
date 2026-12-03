/*--------------------------------------------------------------
# custom.js – Ievos Masiliauskaitės CV svetainės JavaScript
# LD11: kontaktų formos apdorojimas
--------------------------------------------------------------*/

// Kodas paleidžiamas, kai visas puslapis (HTML) jau įkeltas
document.addEventListener("DOMContentLoaded", function () {

  // 1. Surandame reikalingus elementus pagal jų id
  const forma = document.getElementById("cvForma");
  const siustiMygtukas = document.getElementById("siustiMygtukas");
  const rezultatai = document.getElementById("rezultatai");

  // Visi privalomi laukai (turi atributą required)
  const privalomiLaukai = forma.querySelectorAll("[required]");

  // 2. Mygtukas „Siųsti“ aktyvus tik tada, kai visi privalomi laukai užpildyti
  function tikrintiMygtuka() {
    let visiUzpildyti = true;

    privalomiLaukai.forEach(function (laukas) {
      if (laukas.value.trim() === "") {
        visiUzpildyti = false;
      }
    });

    siustiMygtukas.disabled = !visiUzpildyti;
  }

  // Tikriname kaskart, kai vartotojas ką nors įveda
  forma.addEventListener("input", tikrintiMygtuka);
  tikrintiMygtuka(); // pradžioje mygtukas neaktyvus

  // 3. Paspaudus „Siųsti“
  forma.addEventListener("submit", function (event) {
    // a) Sustabdome numatytąjį pateikimą, kad puslapis nepersikrautų
    event.preventDefault();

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
});