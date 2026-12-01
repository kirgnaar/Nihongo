// Données P7 : écran « À propos et sources ».
// Rédaction : examinateur en chef. Ce fichier fournit les données et la fonction
// aboutHTML() appelée par app.js (onglet « À propos »).
// Contenu : promesse N5 chiffrée, sources du contenu, JLPT, licences, local-first.

var ABOUT = {
  stats: [
    ["92", "kana (hiragana + katakana)"],
    ["20", "leçons progressives"],
    ["238", "mots de vocabulaire"],
    ["104", "kanji JLPT N5"],
    ["23", "lectures graduées"],
    ["434", "cartes de révision"]
  ],
  sections: [
    {
      t: "Le site",
      p: [
        "Nihongo Dōjō est une méthode de japonais de zéro au JLPT N5, en français, gratuite, sans compte, sans publicité et sans mesure d'audience.",
        "Votre progression (leçons terminées, scores, révisions, lectures révélées) est stockée uniquement dans votre navigateur : rien ne quitte votre appareil."
      ]
    },
    {
      t: "Sources du contenu",
      p: [
        "Leçons, dialogues, vocabulaire, lectures, quiz, mnémoniques kana et kanji : rédaction originale de ce site.",
        "La liste des 104 kanji suit le référentiel public du niveau N5 ; les kanji, leurs lectures et leurs sens sont des faits de langue, libres d'usage.",
        "Aucune base de données externe n'est importée à ce jour. Si le vocabulaire venait à s'appuyer sur JMdict ou KANJIDIC (projet EDRDG, licence CC BY-SA), l'attribution due figurerait ici."
      ]
    },
    {
      t: "JLPT",
      p: [
        "« JLPT » et « N5 » désignent le Japanese-Language Proficiency Test. Ce site indique un niveau visé ; il n'est ni affilié à l'organisme qui administre l'examen, ni approuvé par celui-ci."
      ]
    },
    {
      t: "Licences",
      p: [
        "Code du site : GNU General Public License version 3.0. Contenus pédagogiques : Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0).",
        "Toute réutilisation doit créditer l'auteur ; le détail figure dans le fichier LICENCE du dépôt."
      ]
    }
  ]
};

function aboutHTML() {
  var h = '<h2 class="serif">À propos et sources</h2>';
  h += '<p class="muted small">Ce que contient ce site, d\u2019où vient le contenu, sous quelles licences.</p>';
  h += '<div class="grid g3" style="margin-top:.75rem">';
  ABOUT.stats.forEach(function (s) {
    h += '<div class="card" style="text-align:center"><div class="serif" style="font-size:1.5rem">' + esc(s[0]) + '</div><div class="muted small" style="margin-top:.25rem">' + esc(s[1]) + '</div></div>';
  });
  h += '</div>';
  ABOUT.sections.forEach(function (sec) {
    h += '<h3 class="serif" style="margin:1.5rem 0 .5rem">' + esc(sec.t) + '</h3>';
    sec.p.forEach(function (p) {
      h += '<p style="margin:.4rem 0">' + esc(p) + '</p>';
    });
  });
  h += '<p class="muted small" style="margin-top:1.5rem">Fichier LICENCE : <a href="https://github.com/kirgnaar/Nihongo/blob/main/LICENCE" target="_blank" rel="noopener">github.com/kirgnaar/Nihongo/blob/main/LICENCE</a></p>';
  return h;
}