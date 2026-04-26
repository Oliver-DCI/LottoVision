// 🎨 Zufällige Farben für Kugeln
const farben = [
  "#e74c3c", "#f39c12", "#27ae60", "#2980b9", 
  "#8e44ad", "#ff7f50", "#1abc9c", "#d35400", "#c0392b"
];

function zufallsFarbe() {
  return farben[Math.floor(Math.random() * farben.length)];
}

// 🎱 Lottozahlen generieren
function generiereLottozahlen() {
  const zahlen = [];
  while (zahlen.length < 6) {
    const zufall = Math.floor(Math.random() * 49) + 1;
    if (!zahlen.includes(zufall)) zahlen.push(zufall);
  }
  zahlen.sort((a, b) => a - b);

  const container = document.getElementById("zahlen");
  container.innerHTML = "";
  
  // Superzahl vorher entfernen
  document.getElementById("superzahl").innerHTML = "";

  zahlen.forEach((zahl, i) => {
    setTimeout(() => {
      const kugel = document.createElement("div");
      kugel.className = "kugel";
      kugel.style.background = zufallsFarbe();
      kugel.textContent = zahl;
      container.appendChild(kugel);

      // Sound abspielen
      const sound = document.getElementById("plopSound");
      if (sound) sound.play();

      // Nach letzter Kugel Superzahl erstellen
      if (i === zahlen.length - 1) {
        setTimeout(() => {
          const superzahl = Math.floor(Math.random() * 10);
          const superDivContainer = document.getElementById("superzahl");
          superDivContainer.innerHTML = `
            <div class="label">Superzahl:</div>
            <div class="superkugel">${superzahl}</div>
          `;
          const superDiv = superDivContainer.querySelector(".superkugel");
          superDiv.style.transform = "scale(0.5)";
          superDiv.style.opacity = 0;

          setTimeout(() => {
            superDiv.style.opacity = 1;
            superDiv.style.transform = "scale(1)";
          }, 50);

          // Ziehung speichern
          speichereZiehung(zahlen, null, superzahl);
        }, 400);
      }
    }, i * 600);
  });
}

// 🎱 Mehrere Tipps (4 Reihen)
function generiereMehrereTipps() {
  const tippsDiv = document.getElementById("tipps");
  tippsDiv.innerHTML = "";
  const tipps = [];

  for (let i = 0; i < 4; i++) {
    const zahlen = [];
    while (zahlen.length < 6) {
      const zufall = Math.floor(Math.random() * 49) + 1;
      if (!zahlen.includes(zufall)) zahlen.push(zufall);
    }
    zahlen.sort((a, b) => a - b);
    const tippText = zahlen.join(" - ");
    tipps.push(tippText);

    const zeile = document.createElement("div");
    zeile.textContent = `Tipp ${i + 1}: ${tippText}`;
    tippsDiv.appendChild(zeile);
  }

  speichereZiehung(null, tipps);
}

// 🎲 Glückszahlen basierend auf Name
function generiereGlueckszahlen() {
  const name = document.getElementById("nameInput").value.trim();
  if (!name) return alert("Bitte gib einen Namen ein!");

  const seed = Array.from(name).reduce((sum, ch) => sum + ch.charCodeAt(0), 0);

  const zahlen = [];
  while (zahlen.length < 6) {
    const zufall = (seed * (zahlen.length + 3) * 17) % 49 + 1;
    if (!zahlen.includes(zufall)) zahlen.push(zufall);
  }
  zahlen.sort((a, b) => a - b);

  alert(`Deine Glückszahlen (${name}): ${zahlen.join(" - ")}`);
}

// 🌙/☀️ Dark-Light Toggle
function toggleMode() {
  document.body.classList.toggle("light");
}

// 📌 Ziehungen speichern & Verlauf anzeigen
function speichereZiehung(zahlen, tipps = null, superzahl = null) {
  let verlauf = JSON.parse(localStorage.getItem("ziehungen")) || [];

  if (verlauf.length >= 10) verlauf = [];

  const now = new Date();
  const datum = now.toLocaleDateString("de-DE") + " " + now.toLocaleTimeString("de-DE");

  if (tipps) {
    verlauf.push({ datum: datum, tipps: tipps });
  } else if (zahlen) {
    verlauf.push({ datum: datum, zahlen: zahlen.join(" - "), superzahl: superzahl });
  }

  localStorage.setItem("ziehungen", JSON.stringify(verlauf));
  zeigeVerlauf();
}

function zeigeVerlauf() {
  const verlauf = JSON.parse(localStorage.getItem("ziehungen")) || [];
  const letzteDiv = document.getElementById("letzte");
  letzteDiv.innerHTML = "<strong>Ziehungsverlauf</strong>";

  verlauf.forEach((eintrag, i) => {
    const nummer = i + 1;
    if (eintrag.zahlen) {
      letzteDiv.innerHTML += `<br>${eintrag.datum} – Ziehung ${nummer}: ${eintrag.zahlen} | Superzahl: ${eintrag.superzahl}`;
    } else if (eintrag.tipps) {
      letzteDiv.innerHTML += `<br>${eintrag.datum} – Tipps ${nummer}:<br>`;
      eintrag.tipps.forEach((tipp, idx) => {
        letzteDiv.innerHTML += `&nbsp;&nbsp;Tipp ${idx + 1}: ${tipp}<br>`;
      });
    }
  });
}

// 🟢 Beim Laden Ziehungsverlauf anzeigen
window.onload = zeigeVerlauf;
