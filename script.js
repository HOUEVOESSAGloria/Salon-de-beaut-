// Lire et enregistrer les rendez-vous dans le navigateur
function lire() {
  return JSON.parse(localStorage.getItem("rdv")) || [];
}
function sauver(liste) {
  localStorage.setItem("rdv", JSON.stringify(liste));
}

const champs = ["Ton nom", "service", "date", "heure", "commentaire"];

// ---------- Page prdv.html : ajouter et modifier ----------
const form = document.getElementById("formService");

if (form) {
  const id = new URLSearchParams(location.search).get("id");
  const ancien = lire().find(r => r.id === id);

  if (ancien) {
    champs.forEach(c => document.getElementById(c).value = ancien[c]);
    document.getElementById("ok").textContent = "Enregistrer";
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const rdv = { id: ancien ? ancien.id : String(Date.now()) };
    champs.forEach(c => rdv[c] = document.getElementById(c).value.trim());

    if (!rdv.nom || !rdv.service || !rdv.date || !rdv.heure) {
      alert("Remplissez le nom, le service, la date et l'heure.");
      return;
    }

    const liste = lire();
    if (ancien) {
      liste[liste.findIndex(r => r.id === rdv.id)] = rdv;
    } else {
      liste.push(rdv);
    }
    sauver(liste);
    location.href = "rdv.html";
  });
}

// ---------- Page liste.html : afficher et supprimer ----------
const tableau = document.getElementById("corps");

function afficher() {
  tableau.innerHTML = "";

  lire().forEach(function (r) {
    const ligne = tableau.insertRow();
    champs.forEach(c => ligne.insertCell().textContent = r[c]);

    const modifier = document.createElement("button");
    modifier.textContent = "Modifier";
    modifier.onclick = () => location.href = "prdv.html?id=" + r.id;

    const supprimer = document.createElement("button");
    supprimer.textContent = "Supprimer";
    supprimer.onclick = function () {
      if (confirm("Supprimer le rendez-vous de " + r.nom + " ?")) {
        sauver(lire().filter(x => x.id !== r.id));
        afficher();
      }
    };

    ligne.insertCell().append(modifier, supprimer);
  });
}

if (tableau) afficher();
