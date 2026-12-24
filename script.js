// Membres : modifie les pseudos et les rangs ici.
// "equipe" contient les personnes placées sous un membre dans l'arbre.
const chef = {
  pseudo: "Pseudo", rang: "Chef d’Arise", equipe: [
    { pseudo: "Pseudo", rang: "Conseiller", equipe: [
      { pseudo: "Pseudo", rang: "Membre" },
      { pseudo: "Pseudo", rang: "Membre" },
    ] },
    { pseudo: "Pseudo", rang: "Conseiller", equipe: [
      { pseudo: "Pseudo", rang: "Membre" },
      { pseudo: "Pseudo", rang: "Membre" },
    ] },
    { pseudo: "Pseudo", rang: "Conseiller", equipe: [
      { pseudo: "Pseudo", rang: "Membre" },
      { pseudo: "Pseudo", rang: "Membre" },
    ] },
  ],
};

// En-tête et pied de page, communs à toutes les pages
const bouton = document.body.id === "rejoindre"
  ? `<a class="bouton blanc" href="index.html">Retour à l’accueil</a>`
  : `<a class="bouton" href="rejoindre.html">Rejoindre</a>`;

document.querySelector("header").innerHTML = `
  <a class="logo" href="index.html">Arise</a>
  <nav>
    <a href="groupe.html">Le groupe</a>
    <a href="index.html#galerie">Galerie</a>
    <a href="membres.html">Membres</a>
  </nav>
  ${bouton}`;

document.querySelector("footer").innerHTML = `
  <a class="logo" href="index.html">Arise</a>
  <div><b>Le site</b><a href="groupe.html">Le groupe</a><a href="index.html#galerie">Galerie</a></div>
  <div><b>La civ</b><a href="membres.html">Membres</a></div>
  <div><b>Suivre</b><a href="#">Lien 1</a><a href="#">Lien 2</a></div>`;

// Membres
const carte = (m) => `<div class="arche"></div><h3>${m.pseudo}</h3><p>${m.rang}</p>`;
const branche = (m) =>
  `<li>${carte(m)}${m.equipe ? `<ul>${m.equipe.map(branche).join("")}</ul>` : ""}</li>`;

const arbre = document.querySelector(".arbre");
if (arbre) arbre.innerHTML = branche(chef);

// Accueil : les six premiers membres, du plus haut rang au plus bas
const liste = document.querySelector(".membres");
if (liste) {
  const tous = [chef];
  for (const m of tous) tous.push(...(m.equipe || []));
  liste.innerHTML = tous.slice(0, 6).map((m) => `<li>${carte(m)}</li>`).join("");
}

// Formulaire : la demande arrive par e-mail grâce à Web3Forms.
// La clé remplace l'adresse e-mail, qui n'apparaît donc pas dans le code.
const cle = "d04d954e-3033-40f7-a027-f190e4a17ff5";

const formulaire = document.querySelector("form");
if (formulaire) formulaire.addEventListener("submit", async (e) => {
  e.preventDefault();
  const envoyer = formulaire.querySelector("button");
  const message = formulaire.querySelector("[role=status]");
  const donnees = new FormData(formulaire);
  donnees.append("access_key", cle);
  donnees.append("subject", `Demande pour rejoindre Arise : ${donnees.get("Pseudo Minecraft")}`);

  envoyer.disabled = true;
  message.textContent = "Envoi en cours…";
  try {
    const reponse = await fetch("https://api.web3forms.com/submit", { method: "POST", body: donnees });
    if (!reponse.ok) throw new Error();
    formulaire.reset();
    message.textContent = "Ta demande est envoyée. Un membre d’Arise te répondra sur Discord.";
  } catch {
    message.textContent = "L’envoi n’a pas marché. Réessaie dans quelques minutes.";
  }
  envoyer.disabled = false;
});
