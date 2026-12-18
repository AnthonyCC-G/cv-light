const titres = {
  stage: "Le stage",
  parcours: "Parcours",
  "votre-appli": "Idées",
  faq: "Vos questions",
  messages: "Messages",
  maps: "Maps",
  spam: "Stop Spam",
  projets: "Mes projets",
};

const exemples = {
  compta:
    "La paperasse vous prend du temps ? Une petite appli peut suivre vos recettes et vos dépenses à votre place, et vous montrer d'un coup d'œil où vous en êtes.",
  devis:
    "Faire un devis ne devrait pas prendre une soirée. Une appli peut simplifier la gestion de vos devis et factures : vous choisissez le client et les prestations, le document est prêt.",
  rdv:
    "Fini les rendez-vous notés sur des bouts de papier. Une appli peut organiser votre agenda et vous éviter les doublons et les oublis.",
  clients:
    "Vos clients sont éparpillés entre votre téléphone, vos mails et un cahier ? Une appli peut tout rassembler : leurs coordonnées, votre historique avec eux, et un petit rappel pour penser à les relancer.",
};

const parcours = [
  {
    titre: "D'où je viens",
    texte:
      "Dix ans dans l'assurance santé, la prévoyance et la retraite complémentaire. J'ai l'habitude d'écouter un besoin métier et de le traduire sans jargon. J'ai aussi participé à la mise en place d'outils et de procédures, et formé de nouveaux collègues.",
  },
  {
    titre: "Ma reconversion",
    texte:
      "J'avais appris à coder avant ma reconversion, et cela m'a beaucoup aidé dans mes métiers de l'assurance. Un jour, j'ai décidé de sauter le pas et d'officialiser mon entrée dans le monde du développement. Je construis donc des outils avec un regard de métier, en sachant ce que c'est d'avoir un besoin concret et de devoir faire avec.",
  },
  {
    titre: "Formations",
    liste: [
      "2026 : diplômé développeur web et web mobile.",
      "En cours : concepteur développeur d'applications, à l'école ENI (niveau bac+3).",
    ],
  },
  {
    titre: "Certifications",
    liste: [
      "Power BI : transformer des chiffres en tableaux de bord clairs.",
      "Utilisation éthique et responsable de l'IA (2025).",
      "Certificat Voltaire, niveau Professionnel : maîtrise du français écrit (2026).",
    ],
  },
];

// ===== Carte plus réaliste et en couleurs (schématique, pas à l'échelle) =====
const routesCarte = [
  { d: "M-10 225 C60 215 130 170 215 126 S330 60 410 35", principale: true },
  { d: "M60 -10 C90 50 150 100 215 126" },
  { d: "M215 126 C235 165 255 200 270 270" },
  { d: "M-10 100 C60 110 130 95 190 70 S330 40 410 100" },
  { d: "M300 270 C320 200 360 175 410 165" },
  { d: "M80 270 C100 230 140 215 180 205 S250 215 270 210" },
];

function dessinerRoutes() {
  // Chaque route est dessinée deux fois : un contour, puis le remplissage par-dessus
  const contour = routesCarte
    .map((r) => `<path d="${r.d}" stroke="${r.principale ? "#e2c27a" : "#cfd6df"}" stroke-width="${r.principale ? 13 : 10}"/>`)
    .join("");
  const centre = routesCarte
    .map((r) => `<path d="${r.d}" stroke="${r.principale ? "#f7dc9a" : "#ffffff"}" stroke-width="${r.principale ? 9 : 6.5}"/>`)
    .join("");
  return contour + centre;
}

const carteCroix = `
<svg class="carte" viewBox="0 0 400 260" role="img" aria-label="Carte simplifiée : Croix, entre Lille et Roubaix, dans la métropole lilloise">
  <defs><clipPath id="carte-clip"><rect width="400" height="260" rx="16"/></clipPath></defs>
  <g clip-path="url(#carte-clip)">
    <rect width="400" height="260" fill="#eef1e6"/>

    <!-- Zones bâties -->
    <g fill="#e3dfd3">
      <ellipse cx="68" cy="198" rx="58" ry="42"/>
      <ellipse cx="300" cy="74" rx="52" ry="36"/>
      <ellipse cx="350" cy="40" rx="34" ry="24"/>
      <ellipse cx="215" cy="126" rx="42" ry="30"/>
      <ellipse cx="158" cy="150" rx="26" ry="20"/>
      <ellipse cx="270" cy="214" rx="48" ry="28"/>
    </g>

    <!-- Parcs et espaces verts -->
    <g fill="#cfe5c1">
      <ellipse cx="256" cy="100" rx="26" ry="16" transform="rotate(-30 256 100)"/>
      <ellipse cx="112" cy="168" rx="22" ry="13"/>
      <ellipse cx="345" cy="172" rx="36" ry="22"/>
      <ellipse cx="170" cy="48" rx="34" ry="20"/>
      <ellipse cx="40" cy="60" rx="30" ry="18"/>
    </g>

    <!-- Canal -->
    <path d="M300 78 C270 100 240 112 215 126 S150 150 100 190" fill="none" stroke="#a9d1ee" stroke-width="5" stroke-linecap="round"/>

    <!-- Routes -->
    <g fill="none" stroke-linecap="round">${dessinerRoutes()}</g>

    <!-- Villes -->
    <g font-family="system-ui, sans-serif" font-size="13" fill="#3b4654" stroke="#ffffff" stroke-width="3.5" stroke-linejoin="round" paint-order="stroke">
      <circle cx="65" cy="195" r="4" stroke="none"/>
      <text x="73" y="199">Lille</text>
      <circle cx="160" cy="150" r="3.5" stroke="none"/>
      <text x="150" y="171" text-anchor="end">Wasquehal</text>
      <circle cx="300" cy="72" r="4" stroke="none"/>
      <text x="308" y="76">Roubaix</text>
      <circle cx="352" cy="38" r="3.5" stroke="none"/>
      <text x="344" y="42" text-anchor="end">Tourcoing</text>
      <circle cx="270" cy="215" r="3.5" stroke="none"/>
      <text x="278" y="219">Villeneuve-d'Ascq</text>
      <text x="12" y="250" font-size="10" fill="#6b7785">Carte simplifiée</text>
    </g>

    <!-- Croix : repère rouge et étiquette lisible sur fond blanc -->
    <g transform="translate(215 126)">
      <ellipse cx="0" cy="1" rx="7" ry="2.5" fill="rgba(0,0,0,0.18)"/>
      <path d="M0 0 C-12 -14 -18 -22 -18 -33 A18 18 0 0 1 18 -33 C18 -22 12 -14 0 0 Z" fill="#e53935"/>
      <circle cx="0" cy="-33" r="6.5" fill="#ffffff"/>
      <rect x="-29" y="8" width="58" height="23" rx="11.500" fill="#ffffff" stroke="#d5dce6"/>
      <text x="0" y="24" text-anchor="middle" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="#1f2933">Croix</text>
    </g>
  </g>
  <rect width="400" height="260" rx="16" fill="none" stroke="#d5dce6" stroke-width="2"/>
</svg>`;

// Visiteur qui limite les animations (réglage du système)
const reduireMouvement = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Stop Spam : le compteur monte un peu à chaque ouverture
const appelsBloques = [
  "Un faux sondage",
  "Un faux conseiller bancaire",
  "Un prétendu service de colis",
];
let ouverturesSpam = 0;
let animationCompteur = null;

function afficherSpam() {
  ouverturesSpam++;
  const total = 6 + ouverturesSpam * 3;

  const nombre = document.createElement("p");
  nombre.className = "compteur";
  nombre.textContent = reduireMouvement ? String(total) : "0";

  const phrase = document.createElement("p");
  phrase.textContent = "appels bloqués aujourd'hui grâce à Stop Spam.";

  const intro = document.createElement("p");
  intro.textContent = "Cette fois encore, j'ai évité d'être contacté par :";

  const ul = document.createElement("ul");
  ul.className = "liste-spam";
  appelsBloques.forEach((ligne) => {
    const li = document.createElement("li");
    li.textContent = ligne;
    ul.appendChild(li);
  });

  const clin = document.createElement("p");
  clin.className = "mention clin-spam";
  clin.textContent = "Rassurez-vous : vous, vous ne serez jamais sur cette liste.";

  corps.append(nombre, phrase, intro, ul, clin);

  if (!reduireMouvement) {
    const debut = performance.now();
    const duree = 900;
    const pas = (t) => {
      const avancement = Math.min(1, (t - debut) / duree);
      nombre.textContent = String(Math.round(total * avancement));
      if (avancement < 1) animationCompteur = requestAnimationFrame(pas);
    };
    animationCompteur = requestAnimationFrame(pas);
  }
}

const stage = [
  {
    titre: "En clair",
    texte:
      "Je termine une formation de concepteur développeur d'applications à l'école ENI. Le stage en fait partie, et je le fais une fois formé : deux mois pour tout mettre en pratique avec une vraie entreprise, en construisant un outil qui sert vraiment.",
  },
  {
    titre: "Les repères",
    liste: [
      "Durée : 2 mois, du 22 février au 16 avril 2027.",
      "Coût pour vous : aucun, le stage n'est pas rémunéré.",
      "Où : à distance, depuis chez moi. Rien à installer ni à prévoir chez vous.",
      "Votre temps : quelques échanges pour me dire ce dont vous avez besoin, puis un point de temps en temps pour valider.",
    ],
  },
  {
    titre: "Ce que vous obtenez",
    texte:
      "Une première version de votre outil, clé en main, avec l'essentiel qui fonctionne. Ensuite, on pourra en reparler, sans engagement.",
  },
];

// ===== Blocs qui se déplient dans l'appli « Stage » =====
const depliants = [
  {
    question: "C'est quoi un MVP ?",
    reponse:
      "C'est la première version d'un outil, avec l'essentiel qui fonctionne. Par exemple, pour une pâtisserie : un outil qui prend les commandes et les affiche jour par jour. Pas de fioritures au départ. Vous l'utilisez, on voit ce qui manque, et on ajuste.",
  },
  {
    question: "C'est quoi une application web ?",
    reponse:
      "C'est un outil qu'on ouvre dans son navigateur, comme un site internet, mais qui travaille pour vous : calculer, ranger, rappeler. Rien à installer, et il fonctionne sur téléphone, tablette ou ordinateur.",
  },
];

function creerSection(section) {
  const bloc = document.createElement("div");
  const h2 = document.createElement("h2");
  h2.textContent = section.titre;
  bloc.appendChild(h2);
  if (section.texte) {
    const p = document.createElement("p");
    p.textContent = section.texte;
    bloc.appendChild(p);
  }
  if (section.liste) {
    const ul = document.createElement("ul");
    section.liste.forEach((ligne) => {
      const li = document.createElement("li");
      li.textContent = ligne;
      ul.appendChild(li);
    });
    bloc.appendChild(ul);
  }
  return bloc;
}

function creerDepliant(question, reponse) {
  const bloc = document.createElement("details");
  bloc.className = "depliant";
  const resume = document.createElement("summary");
  resume.textContent = question;
  const p = document.createElement("p");
  p.textContent = reponse;
  bloc.append(resume, p);
  return bloc;
}

function afficherDepliants() {
  const h2 = document.createElement("h2");
  h2.textContent = "Deux mots expliqués simplement";
  corps.appendChild(h2);
  const grille = document.createElement("div");
  grille.className = "depliants";
  corps.appendChild(grille);
  depliants.forEach((d) => grille.appendChild(creerDepliant(d.question, d.reponse)));
}

const fichierCV = "assets/CV_Anthony_CATAN-CAVERY.pdf";

// Phrase d'accroche en haut de l'appli « Parcours »
function afficherAccroche() {
  const accroche = document.createElement("p");
  accroche.className = "accroche";
  accroche.append("Développeur web et web mobile, ");
  const fort = document.createElement("strong");
  fort.textContent = "diplômé";
  accroche.append(fort, " en 2026.");
  corps.appendChild(accroche);
}

// Barre du bas : reste visible en bas de la fenêtre pendant qu'on lit
function afficherBarreCV() {
  const barre = document.createElement("div");
  barre.className = "barre-cv";

  const phrase = document.createElement("p");
  phrase.textContent =
    "Mon CV classique, plus technique.";

  const boutons = document.createElement("div");
  boutons.className = "boutons";

  const voir = document.createElement("a");
  voir.className = "bouton-lien";
  voir.href = fichierCV;
  voir.target = "_blank";
  voir.rel = "noopener";
  voir.textContent = "Consulter le CV";

  const telecharger = document.createElement("a");
  telecharger.className = "bouton-lien secondaire";
  telecharger.href = fichierCV;
  telecharger.setAttribute("download", "");
  telecharger.textContent = "Télécharger le CV";

  boutons.append(voir, telecharger);

  const github = document.createElement("a");
  github.className = "bouton-lien secondaire petit";
  github.href = "https://github.com/AnthonyCC-G";
  github.target = "_blank";
  github.rel = "noopener";
  github.textContent = "Voir mes projets sur GitHub";

  const droite = document.createElement("div");
  droite.className = "barre-cv-droite";
  droite.append(boutons, github);
  barre.append(phrase, droite);
  corps.appendChild(barre);
}

const fichierQuestionnaire = "assets/Questionnaire_validation.pdf";

// En bas, le texte du questionnaire à gauche et son bouton à droite, sur la même ligne
function afficherQuestionnaire() {
  const h2 = document.createElement("h2");
  h2.textContent = "Le questionnaire de l'école";

  const texte = document.createElement("p");
  texte.textContent =
    "L'école demande un court questionnaire, pour vérifier que le stage correspond bien à ce qui est attendu pour l'examen. Rien d'effrayant : on le remplit ensemble, et je vous explique chaque question.";

  const lien = document.createElement("a");
  lien.className = "bouton-lien";
  lien.href = fichierQuestionnaire;
  lien.target = "_blank";
  lien.rel = "noopener";
  lien.textContent = "Voir le questionnaire";

  const ligne = document.createElement("div");
  ligne.className = "colonnes questionnaire";
  const gauche = document.createElement("div");
  gauche.append(h2, texte);
  const droite = document.createElement("div");
  droite.className = "questionnaire-bouton";
  droite.appendChild(lien);
  ligne.append(gauche, droite);
  corps.appendChild(ligne);
}

// Phrase d'avertissement de l'appli « Idées » (version ordinateur)
const avertissement =
  "Le téléphone et l'ordinateur ne sont qu'une mise en scène : je construis des applications web, qui s'ouvrent dans un navigateur, sur n'importe quel écran, sans rien installer.";

const introVotreAppli =
  "Parlez-moi de ce qui vous fait perdre du temps au quotidien : je construis une première version qui répond à votre besoin.";

// ===== Appli « Projets » (vidéos courtes, muettes, en boucle) =====
// Fichiers attendus : assets/videos/<fichier>.mp4 et assets/images/<fichier> (image fixe, aussi utilisée comme aperçu)
const projets = [
  {
    nom: "My-Ankode",
    video: "ankode", // assets/videos/ankode.mp4 ; mettre "" s'il n'y a pas de vidéo
    image: "assets/images/ankode.jpg",
    etat: "",
    origine: "Projet de diplôme",
    note: "",
    texte:
      "Mon premier projet complet, réalisé pour mon diplôme. Un tableau où chaque tâche passe de « à faire » à « en cours » puis « terminé » : le même principe qu'un suivi de commandes.",
    detail:
      "Testé de fond en comble : 135 vérifications automatiques, dont 52 sur la sécurité.",
  },
  {
    nom: "Chaussettes Compagnie",
    video: "chaussettes-compagnie",
    image: "assets/images/chaussettes_compagnie.png",
    etat: "",
    origine: "Projet personnel",
    note: "En dehors de ma formation : un exercice pour m'entraîner sur une page vitrine classique.",
    texte:
      "Une page vitrine pour une entreprise de chaussettes imaginaire : menu, formulaire de contact, horaires. Simple, mais c'est le genre de page qu'on peut imaginer pour votre activité.",
    detail: "",
  },
  {
    nom: "RawWrite",
    video: "rawwrite",
    image: "assets/images/rawwrite.png",
    etat: "En construction",
    origine: "Projet personnel",
    note: "En dehors de ma formation : je l'ai lancé une semaine après avoir appris Angular à l'ENI.",
    texte:
      "Un éditeur de texte où chaque morceau de texte est un bloc (texte, titre, titre de page), avec sa couleur. Les pages s'ajoutent toutes seules et on exporte le tout en PDF.",
    detail: "",
  },
];

// Capture d'écran fixe (utilisée seule, ou si la vidéo ne se charge pas)
function creerImageProjet(projet, media, vide) {
  const img = document.createElement("img");
  img.src = projet.image;
  img.alt = projet.nom + " : capture d'écran";
  img.addEventListener("error", () => media.replaceChildren(vide));
  return img;
}

function creerMediaProjet(projet) {
  const media = document.createElement("div");
  media.className = "projet-media";

  const vide = document.createElement("div");
  vide.className = "projet-vide";
  vide.textContent = "Aperçu à venir";

  if (!projet.video) {
    media.appendChild(creerImageProjet(projet, media, vide));
    return media;
  }

  const video = document.createElement("video");
  video.muted = true;
  video.loop = true;
  video.playsInline = true;
  video.autoplay = !reduireMouvement; // Si le visiteur limite les animations : image fixe + bouton lecture
  video.controls = reduireMouvement;
  video.preload = "metadata";
  video.poster = projet.image;
  video.setAttribute("aria-label", projet.nom + " : aperçu en vidéo");

  const source = document.createElement("source");
  source.src = "assets/videos/" + projet.video + ".mp4";
  source.type = "video/mp4";
  video.appendChild(source);
  // Si la vidéo ne se charge pas, on affiche la capture à la place
  source.addEventListener("error", () =>
    media.replaceChildren(creerImageProjet(projet, media, vide))
  );

  media.appendChild(video);
  return media;
}

function afficherProjets() {
  const onglets = document.createElement("div");
  onglets.className = "projets-onglets";
  onglets.setAttribute("role", "group");
  onglets.setAttribute("aria-label", "Choisir un projet");

  const zone = document.createElement("div");
  zone.className = "projet";

  function montrer(i) {
    const projet = projets[i];
    onglets.querySelectorAll("button").forEach((b, j) => {
      b.setAttribute("aria-pressed", String(j === i));
    });
    zone.replaceChildren();

    const texte = document.createElement("div");
    texte.className = "projet-texte";
    if (projet.origine) {
      const origine = document.createElement("span");
      origine.className = "projet-origine" + (projet.origine === "Projet personnel" ? " perso" : "");
      origine.textContent = projet.origine;
      texte.appendChild(origine);
    }
    if (projet.etat) {
      const badge = document.createElement("span");
      badge.className = "projet-etat";
      badge.textContent = projet.etat;
      texte.appendChild(badge);
    }
    const h2 = document.createElement("h2");
    h2.textContent = projet.nom;
    const p = document.createElement("p");
    p.textContent = projet.texte;
    texte.append(h2, p);
    if (projet.detail) {
      const d = document.createElement("p");
      d.textContent = projet.detail;
      texte.appendChild(d);
    }
    if (projet.note) {
      const n = document.createElement("p");
      n.className = "projet-note";
      n.textContent = projet.note;
      texte.appendChild(n);
    }
    zone.append(creerMediaProjet(projet), texte);
  }

  projets.forEach((projet, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = projet.nom;
    b.addEventListener("click", () => montrer(i));
    onglets.appendChild(b);
  });

  corps.append(onglets, zone);
  montrer(0);
}

// ===== Mini-devis d'exemple (appli « Devis ») =====
const prestationsExemple = [
  { nom: "Prestation 1", prix: 120, cochee: true },
  { nom: "Prestation 2", prix: 80, cochee: true },
  { nom: "Déplacement", prix: 30, cochee: false },
];

function afficherDevisExemple(zone = corps) {
  const carte = document.createElement("div");
  carte.className = "maquette";

  const entete = document.createElement("div");
  entete.className = "maquette-entete";
  const nomDevis = document.createElement("strong");
  nomDevis.textContent = "Devis";
  const badge = document.createElement("span");
  badge.className = "maquette-badge";
  badge.textContent = "Exemple";
  entete.append(nomDevis, badge);

  const client = document.createElement("div");
  client.className = "maquette-client";
  client.textContent = "Client : Mme Dupont";

  const total = document.createElement("strong");
  const euros = (n) => n.toLocaleString("fr-FR") + " €";
  const lignes = [];

  function majTotal() {
    const somme = lignes.reduce((s, l) => (l.case.checked ? s + l.prix : s), 0);
    total.textContent = euros(somme);
  }

  const liste = document.createElement("div");
  liste.className = "maquette-lignes";
  prestationsExemple.forEach((p) => {
    const ligne = document.createElement("label");
    ligne.className = "maquette-ligne";
    const case_ = document.createElement("input");
    case_.type = "checkbox";
    case_.checked = p.cochee;
    case_.addEventListener("change", majTotal);
    const nom = document.createElement("span");
    nom.textContent = p.nom;
    const prix = document.createElement("span");
    prix.className = "maquette-prix";
    prix.textContent = euros(p.prix);
    ligne.append(case_, nom, prix);
    liste.appendChild(ligne);
    lignes.push({ case: case_, prix: p.prix });
  });

  const pied = document.createElement("div");
  pied.className = "maquette-total";
  const libelle = document.createElement("span");
  libelle.textContent = "Total";
  pied.append(libelle, total);

  const aide = document.createElement("div");
  aide.className = "maquette-aide";
  aide.textContent = "Cochez ou décochez : le total se met à jour tout seul.";

  carte.append(entete, client, liste, pied, aide);
  zone.appendChild(carte);
  majTotal();
}

// Briques communes aux autres maquettes (Compta, Rendez-vous, Clients)
function creerMaquette(titre) {
  const carte = document.createElement("div");
  carte.className = "maquette";
  const entete = document.createElement("div");
  entete.className = "maquette-entete";
  const nom = document.createElement("strong");
  nom.textContent = titre;
  const badge = document.createElement("span");
  badge.className = "maquette-badge";
  badge.textContent = "Exemple";
  entete.append(nom, badge);
  carte.appendChild(entete);
  return carte;
}

function creerSpan(classe, texte) {
  const s = document.createElement("span");
  if (classe) s.className = classe;
  s.textContent = texte;
  return s;
}

// Compta : chiffres du mois + petites barres recettes / dépenses
function afficherComptaExemple(zone = corps) {
  const carte = creerMaquette("Mon mois");

  const chiffres = document.createElement("div");
  chiffres.className = "maquette-chiffres";
  [["Recettes", "2 400 €"], ["Dépenses", "950 €"], ["Il me reste", "1 450 €"]].forEach(([nom, valeur], i) => {
    const bloc = document.createElement("div");
    bloc.append(creerSpan("maquette-etiquette", nom), creerSpan(i === 2 ? "maquette-valeur fort" : "maquette-valeur", valeur));
    chiffres.appendChild(bloc);
  });

  const barres = document.createElement("div");
  barres.className = "maquette-barres";
  barres.setAttribute("role", "img");
  barres.setAttribute("aria-label", "Recettes et dépenses sur les 4 semaines du mois");
  [["Sem. 1", 60, 30], ["Sem. 2", 85, 40], ["Sem. 3", 45, 55], ["Sem. 4", 70, 25]].forEach(([nom, recette, depense]) => {
    const groupe = document.createElement("div");
    groupe.className = "maquette-groupe";
    const paire = document.createElement("div");
    paire.className = "maquette-paire";
    const r = document.createElement("span");
    r.className = "barre barre-recette";
    r.style.height = recette + "%";
    const d = document.createElement("span");
    d.className = "barre barre-depense";
    d.style.height = depense + "%";
    paire.append(r, d);
    groupe.append(paire, creerSpan("maquette-etiquette", nom));
    barres.appendChild(groupe);
  });

  const legende = document.createElement("div");
  legende.className = "maquette-aide";
  legende.textContent = "Bleu : ce qui rentre. Gris : ce qui sort.";

  carte.append(chiffres, barres, legende);
  zone.appendChild(carte);
}

// Rendez-vous : la semaine en trois lignes
function afficherRdvExemple(zone = corps) {
  const carte = creerMaquette("Ma semaine");
  const liste = document.createElement("div");
  liste.className = "maquette-lignes";
  [["Lun", "9 h", "Mme Dupont", "Devis à présenter"], ["Mer", "14 h", "M. Martin", "Livraison"], ["Ven", "10 h 30", "Mme Leroy", "Premier contact"]].forEach(([jour, heure, qui, quoi]) => {
    const ligne = document.createElement("div");
    ligne.className = "maquette-ligne maquette-rdv";
    const texte = document.createElement("span");
    texte.className = "maquette-rdv-texte";
    texte.append(creerSpan("", qui), creerSpan("maquette-etiquette", quoi));
    ligne.append(creerSpan("maquette-jour", jour), creerSpan("maquette-heure", heure), texte);
    liste.appendChild(ligne);
  });
  carte.appendChild(liste);
  zone.appendChild(carte);
}

// Clients : quatre fiches, dont une à relancer
function afficherClientsExemple(zone = corps) {
  const carte = creerMaquette("Mes clients");
  const liste = document.createElement("div");
  liste.className = "maquette-lignes";
  [["MD", "Mme Dupont", "Dernier échange : hier", false], ["JM", "M. Martin", "Dernier échange : il y a 3 jours", false], ["CL", "Mme Leroy", "Dernier échange : il y a 5 semaines", true], ["PB", "M. Bernard", "Dernier échange : il y a 2 semaines", false]].forEach(([init, nom, dernier, relance]) => {
    const ligne = document.createElement("div");
    ligne.className = "maquette-ligne maquette-client-ligne";
    const texte = document.createElement("span");
    texte.className = "maquette-rdv-texte";
    texte.append(creerSpan("", nom), creerSpan("maquette-etiquette", dernier));
    ligne.append(creerSpan("maquette-avatar", init), texte);
    if (relance) ligne.appendChild(creerSpan("maquette-relance", "À relancer"));
    liste.appendChild(ligne);
  });
  carte.appendChild(liste);
  zone.appendChild(carte);
}

const maquettes = {
  devis: afficherDevisExemple,
  compta: afficherComptaExemple,
  rdv: afficherRdvExemple,
  clients: afficherClientsExemple,
};

// ===== L'appli « Idées » ouvre 5 onglets dans le navigateur dessiné =====
// Le premier (Idées) présente la démarche ; les 4 autres sont les exemples, chacun de sa couleur.
const motMVP =
  "Cette première version, on l'appelle un MVP : l'essentiel, qui fonctionne vraiment. Ensuite, on ajuste ensemble.";

function afficherPresentationIdees(zone) {
  const intro = document.createElement("p");
  intro.textContent = introVotreAppli;
  const mvp = document.createElement("p");
  mvp.textContent = motMVP;
  const invite = document.createElement("p");
  invite.textContent = petitEcran.matches
    ? "Voici quelques exemples de ce que je pourrais construire pour vous : touchez un onglet ci-dessus pour les découvrir."
    : "Voici quelques exemples de ce que je pourrais construire pour vous : cliquez sur les onglets en haut de la fenêtre pour les découvrir.";
  zone.append(intro, mvp, invite);
  ajouterAvertissement(zone);
}

function afficherExempleIdees(idee, zone) {
  const texte = document.createElement("p");
  texte.textContent = exemples[idee.cle];
  zone.appendChild(texte);
  idee.afficher(zone);
  const mention = document.createElement("p");
  mention.className = "mention";
  mention.textContent = "Exemple de ce que je pourrais construire pour vous.";
  zone.appendChild(mention);
}

const idees = [
  { cle: "idees", nom: "Idées", couleur: "#475569", adresse: "", afficher: afficherPresentationIdees },
  { cle: "devis", nom: "Devis", couleur: "#2b6cb0", adresse: "/devis", afficher: afficherDevisExemple },
  { cle: "compta", nom: "Compta", couleur: "#2f855a", adresse: "/compta", afficher: afficherComptaExemple },
  { cle: "rdv", nom: "Rendez-vous", couleur: "#c05621", adresse: "/rendez-vous", afficher: afficherRdvExemple },
  { cle: "clients", nom: "Clients", couleur: "#6b46c1", adresse: "/clients", afficher: afficherClientsExemple },
];

function afficherIdees() {
  // Rangée d'onglets dans la page : visible seulement sur petit écran (la barre dessinée n'existe pas là)
  const rangee = document.createElement("div");
  rangee.className = "idees-onglets";
  rangee.setAttribute("role", "group");
  rangee.setAttribute("aria-label", "Choisir un exemple");

  const zone = document.createElement("div");
  zone.className = "idees-zone";

  const boutonsRangee = [];
  const boutonsBarre = [];

  // Tant que le visiteur n'a ouvert aucun exemple, les 4 onglets d'exemples se signalent à tour de rôle
  function inviterAuClic(oui) {
    [...boutonsRangee, ...boutonsBarre].forEach((b) => {
      const ordre = Number(b.dataset.i) - 1;
      b.classList.toggle("invite", oui && ordre >= 0);
      b.style.setProperty("--ordre", String(Math.max(ordre, 0)));
    });
  }

  function montrer(i) {
    const idee = idees[i];
    if (i > 0) inviterAuClic(false);
    [...boutonsRangee, ...boutonsBarre].forEach((b) => {
      b.setAttribute("aria-pressed", String(Number(b.dataset.i) === i));
    });
    // La couleur de l'onglet se retrouve dans toute la zone (titres, barres, pastilles)
    zone.style.setProperty("--accent", idee.couleur);
    zone.replaceChildren();
    if (i === 0) idee.afficher(zone);
    else afficherExempleIdees(idee, zone);
    titre.textContent = idee.nom;
    adresseTexte.textContent = "votre-application.fr/idees" + idee.adresse;
  }

  idees.forEach((idee, i) => {
    // Version page (mobile)
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = idee.nom;
    b.dataset.i = String(i);
    b.style.setProperty("--teinte", idee.couleur);
    b.addEventListener("click", () => montrer(i));
    rangee.appendChild(b);
    boutonsRangee.push(b);

    // Version navigateur dessiné (ordinateur)
    const o = document.createElement("button");
    o.type = "button";
    o.className = "onglet-idee";
    o.dataset.i = String(i);
    o.style.setProperty("--teinte", idee.couleur);
    const puce = document.createElement("span");
    puce.className = "puce";
    const nom = document.createElement("span");
    nom.className = "onglet-idee-nom";
    nom.textContent = idee.nom;
    o.append(puce, nom);
    o.addEventListener("click", () => montrer(i));
    barreIdees.appendChild(o);
    boutonsBarre.push(o);
  });

  corps.append(rangee, zone);
  inviterAuClic(true);
  montrer(0); // Idées d'abord : la phrase d'explication, puis les 4 exemples à côté
}

// ===== Appli « FAQ » : les questions qu'une entreprise se pose avant de dire oui =====
const faqEssentiel = [
  {
    question: "À qui appartient l'application ?",
    court: "À vous. C'est votre outil, fait pour votre activité.",
    detail:
      "Je ne réutiliserai pas votre code ailleurs : pour moi, une solution adaptée répond à un problème précis. Si on me demande un jour quelque chose de proche, je le recoderai à zéro, et c'est aussi comme ça que je progresse. Pour mon examen, je présente l'application avec des données inventées, jamais les vôtres.",
  },
  {
    question: "Que deviennent les données de mes clients ?",
    court: "Je ne travaille qu'avec des données inventées, proches de la réalité.",
    detail:
      "Vos vraies données n'entrent pas dans l'application pendant le stage. Une fois l'outil livré, si vous le souhaitez, on les y insère ensemble.",
  },
  {
    question: "Et après les deux mois ?",
    court: "Je reste disponible, et tout est documenté.",
    detail:
      "Mon examen a lieu en mai, environ trois semaines après la fin du stage ; ensuite j'attends les résultats, et je suis disponible. France Travail propose aussi des conventions de stage : je peux donc continuer à travailler sur l'application avec vous. Tout est documenté (l'examen l'exige), et l'application est livrée prête à être installée. La mettre en ligne a un coût réel : c'est à vous de décider, après le stage.",
  },
];

const faqPratique = [
  {
    question: "Combien de temps cela me demande-t-il ?",
    reponse:
      "Des points rapides chaque semaine, ou chaque jour si vous préférez. Je travaille avec la méthode Agile : on avance par petites étapes, vous voyez le résultat au fur et à mesure, et je m'adapte facilement.",
  },
  {
    question: "Pourquoi pas un logiciel déjà existant ?",
    reponse:
      "Il a un coût, alors qu'avec moi c'est gratuit. Et les logiciels existants proposent des solutions génériques. Moi, je conçois une application solide, sécurisée, qui répond à un besoin précis : le vôtre.",
  },
  {
    question: "Et si le résultat ne me convient pas ?",
    reponse:
      "Les rendez-vous réguliers sont là justement pour l'éviter. Et si le résultat final ne vous convient pas, rien n'est engagé : l'application vous appartient, vous en faites ce que vous voulez. S'il ne s'agit que de réglages, on peut les faire ensemble (voir « Et après les deux mois ? »).",
  },
];

// Une question = une ligne ; la réponse s'ouvre dessous, et une seule réponse reste ouverte à la fois
function creerQuestionFaq(question, paragraphes, ouverte = false) {
  const bloc = document.createElement("details");
  bloc.className = "faq-item";
  bloc.open = ouverte;
  const resume = document.createElement("summary");
  resume.textContent = question;
  bloc.appendChild(resume);
  paragraphes.forEach((texte, i) => {
    const p = document.createElement("p");
    if (i === 0 && paragraphes.length > 1) p.className = "faq-court";
    p.textContent = texte;
    bloc.appendChild(p);
  });
  bloc.addEventListener("toggle", () => {
    if (!bloc.open) return;
    bloc.parentElement
      .closest(".faq-liste")
      .querySelectorAll("details.faq-item[open]")
      .forEach((autre) => {
        if (autre !== bloc) autre.open = false;
      });
  });
  return bloc;
}

function afficherFaq() {
  const liste = document.createElement("div");
  liste.className = "faq-liste";

  const h2 = document.createElement("h2");
  h2.textContent = "Avant de dire oui, trois questions importantes";
  const groupe1 = document.createElement("div");
  faqEssentiel.forEach((f, i) => groupe1.appendChild(creerQuestionFaq(f.question, [f.court, f.detail], i === 0)));

  const h2Pratique = document.createElement("h2");
  h2Pratique.textContent = "Questions pratiques";
  const groupe2 = document.createElement("div");
  faqPratique.forEach((f) => groupe2.appendChild(creerQuestionFaq(f.question, [f.reponse])));

  const fin = document.createElement("p");
  fin.className = "mention";
  fin.textContent = "Une autre question ? Appelez-moi ou écrivez-moi, c'est avec plaisir.";

  liste.append(h2, groupe1, h2Pratique, groupe2);
  corps.append(liste, fin);
}

// Sur petit écran, il n'y a plus de téléphone ni d'ordinateur dessinés
const petitEcran = window.matchMedia("(max-width: 1000px)");
const avertissementMobile =
  "Je construis des applications web, qui s'ouvrent dans un navigateur, sur n'importe quel écran, sans rien installer.";

function ajouterAvertissement(zone = corps) {
  const p = document.createElement("p");
  p.className = "avertissement";
  const fort = document.createElement("strong");
  fort.textContent = petitEcran.matches ? avertissementMobile : avertissement;
  p.appendChild(fort);
  zone.appendChild(p);
}

const titre = document.getElementById("titre-contenu");
const corps = document.getElementById("corps-contenu");

// ===== Onglet et barre d'adresse du navigateur simulé =====
const ongletTitre = document.getElementById("onglet-titre");
const adresseTexte = document.getElementById("adresse-texte");
const fenetreOnglets = document.querySelector(".fenetre-onglets");
const barreIdees = document.getElementById("onglets-idees");
const adresses = {
  stage: "stage",
  parcours: "parcours",
  "votre-appli": "idees",
  faq: "faq",
  messages: "messages",
  maps: "maps",
  spam: "stop-spam",
  projets: "projets",
};
const boutons = document.querySelectorAll("button.appli, button.dock-appli");

function ouvrir(cle) {
  titre.textContent = titres[cle];
  fenetreOnglets.classList.toggle("mode-idees", cle === "votre-appli");
  barreIdees.replaceChildren();
  ongletTitre.textContent = titres[cle];
  adresseTexte.textContent = "votre-application.fr/" + adresses[cle];
  cancelAnimationFrame(animationCompteur);
  corps.innerHTML = "";
  if (cle === "spam") afficherSpam();
  if (cle === "projets") afficherProjets();
  if (cle === "maps") {
    const carte = document.createElement("div");
    carte.className = "carte-bloc";
    carte.innerHTML = carteCroix;
    const texte = document.createElement("p");
    texte.textContent =
      "Je suis à Croix, dans la métropole lilloise : à côté de chez vous si vous êtes dans le coin. Et si ce n'est pas le cas, le télétravail est possible partout.";
    // Carte et phrase côte à côte sur grand écran (pas de défilement)
    const colonnesMaps = document.createElement("div");
    colonnesMaps.className = "maps-colonnes";
    colonnesMaps.append(carte, texte);
    corps.appendChild(colonnesMaps);
  }
  if (cle === "parcours") {
    afficherAccroche();
    parcours.forEach((section) => corps.appendChild(creerSection(section)));
    afficherBarreCV();
  }
  if (cle === "stage") {
    // Deux colonnes : à gauche « En clair » et « Ce que vous obtenez », à droite « Les repères »
    const colonnes = document.createElement("div");
    colonnes.className = "colonnes";
    const gauche = document.createElement("div");
    const droite = document.createElement("div");
    gauche.append(creerSection(stage[0]), creerSection(stage[2]));
    droite.append(creerSection(stage[1]));
    colonnes.append(gauche, droite);
    corps.appendChild(colonnes);
  }
  if (cle === "stage") afficherDepliants();
  if (cle === "stage") afficherQuestionnaire();
  if (cle === "votre-appli") afficherIdees();
  if (cle === "faq") afficherFaq();
  boutons.forEach((b) => b.classList.toggle("active", b.dataset.appli === cle));
}

boutons.forEach((b) => {
  b.addEventListener("click", () => {
    ouvrir(b.dataset.appli);
    // Sur petit écran, on descend jusqu'au contenu qui vient de s'ouvrir
    if (petitEcran.matches) {
      document.querySelector(".fenetre").scrollIntoView({
        behavior: reduireMouvement ? "auto" : "smooth",
        block: "start",
      });
    }
  });
});

ouvrir("parcours");

// Barre d'état : l'heure avance en temps réel
const heure = document.getElementById("heure");
// Horloge et date de la barre des tâches de l'ordinateur
const heurePc = document.getElementById("heure-pc");
const datePc = document.getElementById("date-pc");

function majHeure() {
  const maintenant = new Date();
  const hhmm = maintenant.toLocaleTimeString("fr-FR", {
    hour: "2-digit",
    minute: "2-digit",
  });
  heure.textContent = hhmm;
  heurePc.textContent = hhmm;
  datePc.textContent = maintenant.toLocaleDateString("fr-FR");
}

majHeure();
setInterval(majHeure, 10000);

// Messages : l'icône bouge tant que le visiteur n'a pas cliqué dessus
const btnMessages = document.getElementById("btn-messages");
function marquerLu() {
  btnMessages.querySelector(".icone").classList.remove("attire");
  document.getElementById("pastille").classList.add("lu");
  btnMessages.setAttribute("aria-label", "Messages");
}
btnMessages.addEventListener("click", () => {
  marquerLu();
  ouvrirConversation();
});

// ---------- Conversation « Messages » ----------
const notif = document.getElementById("notif");
const conversation = document.getElementById("conversation");
const fil = document.getElementById("fil");
const choix = document.getElementById("choix");

const introduction =
  "Bonjour, je suis Anthony. Je cherche un stage de 2 mois pour construire un petit outil sur mesure pour un artisan ou un commerçant. Vous vous posez sûrement des questions : choisissez la vôtre.";

const echanges = [
  {
    question: "Ça me coûte combien ?",
    appli: "stage",
    reponse:
      "Rien. C'est un stage de 2 mois, du 22 février au 16 avril 2027, dans le cadre de ma formation. Pas de facture de mon côté.",
  },
  {
    question: "Je dois y connaître quelque chose ?",
    appli: "parcours",
    reponse:
      "Non, pas du tout. Vous me dites ce qui vous fait perdre du temps au quotidien, et je m'occupe du reste. Le jargon, c'est mon problème, pas le vôtre.",
  },
  {
    question: "Ça me prend du temps ?",
    appli: "maps",
    reponse:
      "Très peu. Le stage se fait à distance, personne à installer chez vous. Quelques échanges pour comprendre votre besoin, puis un point de temps en temps pour valider.",
  },
  {
    question: "Concrètement, vous feriez quoi pour moi ?",
    appli: "votre-appli",
    reponse:
      "Une première version d'un outil qui fonctionne vraiment, adaptée à votre métier. Par exemple simplifier la gestion de vos devis et factures, ou le suivi de vos commandes.",
  },
];

const conclusion =
  "Si ça vous parle, appelez-moi ou écrivez-moi : on fixe un créneau ensemble. À très vite !";

let conversationLancee = false;
let restantes = echanges.length;
// Appli affichée sur le portable pendant la conversation : Parcours au départ, puis celle de la dernière réponse
let appliAffichee = "parcours";

function defiler() {
  fil.scrollTop = fil.scrollHeight;
}

function ajouterBulle(texte, auteur) {
  const b = document.createElement("div");
  b.className = "bulle " + auteur;
  b.textContent = texte;
  fil.appendChild(b);
  defiler();
}

// Anthony « est en train d'écrire », puis le message apparaît
function ecrire(texte, suite) {
  const points = document.createElement("div");
  points.className = "bulle anthony ecrit";
  points.setAttribute("aria-label", "Anthony est en train d'écrire");
  points.innerHTML = "<span></span><span></span><span></span>";
  fil.appendChild(points);
  defiler();
  const delai = Math.min(2200, 800 + texte.length * 8);
  setTimeout(() => {
    points.remove();
    ajouterBulle(texte, "anthony");
    if (suite) suite();
  }, delai);
}

function afficherChoix() {
  choix.innerHTML = "";
  echanges.forEach((e) => {
    if (e.posee) return;
    const bouton = document.createElement("button");
    bouton.type = "button";
    bouton.textContent = e.question;
    bouton.addEventListener("click", () => poserQuestion(e));
    choix.appendChild(bouton);
  });
}

function poserQuestion(e) {
  e.posee = true;
  restantes--;
  choix.innerHTML = "";
  ajouterBulle(e.question, "visiteur");
  ecrire(e.reponse, () => {
    appliAffichee = e.appli;
    ouvrir(appliAffichee);
    if (restantes > 0) {
      afficherChoix();
    } else {
      ecrire(conclusion, () => {
        document.getElementById("conv-retour").classList.add("fini");
      });
    }
  });
}

function ouvrirConversation() {
  notif.classList.remove("visible");
  conversation.hidden = false;
  // Le portable ne reste pas vide : il affiche l'appli liée à la conversation
  ouvrir(appliAffichee);
  if (!conversationLancee) {
    conversationLancee = true;
    ecrire(introduction, afficherChoix);
  }
}

function fermerConversation() {
  conversation.hidden = true;
}

document.getElementById("conv-retour").addEventListener("click", fermerConversation);

// Notification d'arrivée : apparaît, puis disparaît discrètement
notif.addEventListener("click", () => {
  marquerLu();
  ouvrirConversation();
});
setTimeout(() => notif.classList.add("visible"), 1500);
setTimeout(() => notif.classList.remove("visible"), 8500);

// Téléphone : le numéro n'apparaît pas en clair dans la page (il est inversé puis encodé),
// et le lien « tel: » n'est construit qu'au moment du clic. Simple barrière contre les robots
// qui collectent les numéros ; ce n'est pas du chiffrement au sens de la sécurité.
const numeroCode = "NjkwNzU5NzQ2MzMr";
document.getElementById("lien-tel").addEventListener("click", (e) => {
  e.preventDefault();
  const numero = atob(numeroCode).split("").reverse().join("");
  window.location.href = "tel:" + numero;
});
