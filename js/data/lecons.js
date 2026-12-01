const LESSONS = [
  {
    n: 1,
    title: "Se présenter",
    goal: "Dire qui vous êtes, poser une question simple, remercier.",
    dialog: [
      ["田中", "はじめまして。田中です。", "Enchanté. Je m'appelle Tanaka."],
      ["リナ", "はじめまして。リナです。フランス人です。", "Enchantée. Je m'appelle Lina. Je suis française."],
      ["田中", "リナさんは学生ですか。", "Lina, êtes-vous étudiante ?"],
      ["リナ", "はい、学生です。田中さんは先生ですか。", "Oui, je suis étudiante. Tanaka, êtes-vous professeur ?"],
      ["田中", "いいえ、会社員です。", "Non, je suis employé de bureau."],
    ],
    vocab: [
      ["私", "わたし", "je, moi"],
      ["〜さん", "さん", "Monsieur / Madame (politesse)"],
      ["先生", "せんせい", "professeur"],
      ["学生", "がくせい", "étudiant"],
      ["会社員", "かいしゃいん", "employé de bureau"],
      ["フランス人", "フランスじん", "français(e)"],
      ["日本語", "にほんご", "japonais (langue)"],
      ["はい", "はい", "oui"],
      ["いいえ", "いいえ", "non"],
      ["はじめまして", "はじめまして", "enchanté(e)"],
      ["よろしくお願いします", "よろしくおねがいします", "ravi(e) de vous rencontrer"],
    ],
    grammar: [
      {
        t: "A は B です — « A est B »",
        d: "は marque le thème de la phrase, です est la copule polie. Le japonais n'a ni article, ni genre, ni nombre : 犬 = le chien, un chien, des chiens.",
        ex: [
          ["私は学生です。", "Je suis étudiant."],
          ["田中さんは先生です。", "M. Tanaka est professeur."],
        ],
      },
      {
        t: "La question en か",
        d: "On garde la phrase affirmative et on ajoute か à la fin. Pas besoin d'inverser l'ordre des mots.",
        ex: [["リナさんは学生ですか。", "Lina est-elle étudiante ?"]],
      },
      {
        t: "の — la possession",
        d: "の relie deux noms comme « de » en français : possesseur の chose possédée.",
        ex: [["私の本です。", "C'est mon livre."]],
      },
    ],
    quiz: [
      { q: "「私は学生です」 signifie :", choices: ["Je suis étudiant.", "Je ne suis pas étudiant.", "Est-ce un étudiant ?", "L'étudiant est là."], a: 0, e: "は (thème) + です (copule)." },
      { q: "Comment forme-t-on une question ?", choices: ["En ajoutant か à la fin", "En inversant les mots", "En ajoutant か au début", "En élevant だけ"], a: 0, e: "か en fin de phrase, à l'écrit avec un point." },
      { q: "「私の本」 signifie :", choices: ["mon livre", "le livre de l'école", "je lis", "une librairie"], a: 0, e: "私 の 本 = le livre de moi." },
    ],
  },
  {
    n: 2,
    title: "Ceci, cela, là-bas",
    goal: "Désigner des objets et des lieux, demander « qu'est-ce que c'est ? ».",
    dialog: [
      ["田中", "これは何ですか。", "Qu'est-ce que c'est (près de moi) ?"],
      ["リナ", "それは日本の本です。", "C'est (près de vous) un livre japonais."],
      ["田中", "あれは何ですか。", "Et ça, là-bas, c'est quoi ?"],
      ["リナ", "あれは私のかばんです。", "Là-bas, c'est mon sac."],
      ["田中", "トイレはどこですか。", "Où sont les toilettes ?"],
      ["リナ", "あそこです。", "Là-bas."],
    ],
    vocab: [
      ["これ", "これ", "ceci (près de moi)"],
      ["それ", "それ", "cela (près de vous)"],
      ["あれ", "あれ", "cela (loin de nous deux)"],
      ["この〜", "この", "ce… (près de moi)"],
      ["その〜", "その", "ce… (près de vous)"],
      ["あの〜", "あの", "ce… (là-bas)"],
      ["ここ・そこ・あそこ", "ここ・そこ・あそこ", "ici / là / là-bas"],
      ["何", "なに / なん", "quoi"],
      ["だれ", "だれ", "qui"],
      ["どこ", "どこ", "où"],
      ["かばん", "かばん", "sac"],
      ["本", "ほん", "livre"],
    ],
    grammar: [
      {
        t: "これ・それ・あれ — les trois distances",
        d: "これ : près du locuteur. それ : près de l'interlocuteur. あれ : loin des deux. Ces mots seuls remplacent le nom.",
        ex: [["これはペンです。", "Ceci est un stylo."]],
      },
      {
        t: "この・その・あの + nom",
        d: "Même logique, mais ils sont suivis du nom qu'ils déterminent.",
        ex: [["あの人は先生です。", "Cette personne là-bas est professeur."]],
      },
      {
        t: "ここ・そこ・あそこ — les lieux",
        d: "La même série à trois distances s'applique aux endroits.",
        ex: [["駅はあそこです。", "La gare est là-bas."]],
      },
    ],
    quiz: [
      { q: "Votre interlocuteur tient un livre. Vous dites :", choices: ["この本", "その本", "あの本", "どの本"], a: 1, e: "Près de l'interlocuteur → その." },
      { q: "「あれは何ですか」 signifie :", choices: ["Qu'est-ce que c'est, là-bas ?", "Qu'est-ce que c'est, ici ?", "Qui est là ?", "Où est-ce ?"], a: 0, e: "あれ = loin des deux personnes." },
      { q: "Pour demander où sont les toilettes :", choices: ["トイレはどこですか。", "トイレはだれですか。", "トイレは何ですか。", "トイレはあれです。"], a: 0, e: "どこ = où." },
    ],
  },
  {
    n: 3,
    title: "Les particules essentielles",
    goal: "Assembler une phrase correcte : qui fait quoi, où, avec qui, jusqu'où.",
    dialog: [
      ["リナ", "明日、友達と駅へ行きます。", "Demain, je vais à la gare avec un ami."],
      ["田中", "何をしますか。", "Vous allez faire quoi ?"],
      ["リナ", "図書館で本を読みます。それから、カフェでコーヒーを飲みます。", "Je lis un livre à la bibliothèque. Puis je bois un café au café."],
      ["田中", "いいですね。私も行きたいです。", "Ah, c'est sympa. Moi aussi je voudrais y aller."],
      ["リナ", "じゃあ、九時から一緒に。", "Alors, ensemble à partir de 9h."],
    ],
    vocab: [
      ["行きます", "いきます", "aller"],
      ["見ます", "みます", "voir / regarder"],
      ["食べます", "たべます", "manger"],
      ["飲みます", "のみます", "boire"],
      ["読みます", "よみます", "lire"],
      ["買います", "かいます", "acheter"],
      ["駅", "えき", "gare"],
      ["図書館", "としょかん", "bibliothèque"],
      ["明日", "あした", "demain"],
      ["友達", "ともだち", "ami"],
      ["一緒に", "いっしょに", "ensemble"],
      ["それから", "それから", "ensuite"],
    ],
    grammar: [
      {
        t: "は (wa) — le thème",
        d: "Annonce de quoi on parle. Se prononce « wa » malgré son écriture は.",
        ex: [["私は学生です。", "Quant à moi, je suis étudiant."]],
      },
      {
        t: "を (o) — l'objet direct",
        d: "Marque ce qui subit l'action. Prononcé « o ».",
        ex: [["パンを食べます。", "Je mange du pain (le pain est mangé)."]],
      },
      {
        t: "に (ni) — destination, moment, personne visée",
        d: "Aller à…, à telle heure, donner à quelqu'un.",
        ex: [["学校に行きます。", "Je vais à l'école."], ["三時に会います。", "On se retrouve à 3h."]],
      },
      {
        t: "で (de) — lieu de l'action, moyen",
        d: "Là où l'action se passe, ou l'instrument utilisé.",
        ex: [["図書館で勉強します。", "J'étudie à la bibliothèque."], ["電車で行きます。", "J'y vais en train."]],
      },
      {
        t: "と・も・へ・から・まで",
        d: "と : avec / et. も : aussi. へ (se lit « e ») : direction. から : depuis. まで : jusqu'à.",
        ex: [["友達と行きます。", "J'y vais avec un ami."], ["私も行きます。", "Moi aussi j'y vais."], ["九時から五時まで働きます。", "Je travaille de 9h à 17h."]],
      },
    ],
    quiz: [
      { q: "パン＿食べます。", choices: ["を", "は", "に", "で"], a: 0, e: "Le pain est l'objet direct → を." },
      { q: "図書館＿本を読みます。", choices: ["で", "に", "を", "と"], a: 0, e: "Lieu où se passe l'action → で." },
      { q: "友達＿話します。", choices: ["と", "を", "が", "へ"], a: 0, e: "« Avec » un ami → と." },
    ],
  },
  {
    n: 4,
    title: "Décrire : adjectifs い et な",
    goal: "Décrire objets, lieux et personnes ; négocier un prix.",
    dialog: [
      ["店員", "いらっしゃいませ。", "Bienvenue (formule de boutique)."],
      ["リナ", "このかばんは大きいですね。いくらですか。", "Ce sac est grand, n'est-ce pas. Il coûte combien ?"],
      ["店員", "8,000円です。軽くて、きれいですよ。", "8 000 yens. Il est léger et joli."],
      ["リナ", "ちょっと高いですね。もっと安いのはありますか。", "Un peu cher. Vous avez moins cher ?"],
      ["店員", "はい、これは4,000円です。静かな色です。", "Oui, celui-ci est à 4 000 yens. Une couleur sobre."],
      ["リナ", "じゃ、これをください。", "Alors je prends celui-ci."],
    ],
    vocab: [
      ["大きい", "おおきい", "grand"],
      ["小さい", "ちいさい", "petit"],
      ["新しい", "あたらしい", "nouveau"],
      ["古い", "ふるい", "vieux"],
      ["高い", "たかい", "haut, cher"],
      ["安い", "やすい", "pas cher"],
      ["軽い", "かるい", "léger"],
      ["いい", "いい", "bon, bien"],
      ["静かな", "しずかな", "calme (な)"],
      ["きれいな", "きれいな", "joli (な)"],
      ["有名な", "ゆうめいな", "célèbre (な)"],
      ["いくら", "いくら", "combien (prix)"],
    ],
    grammar: [
      {
        t: "Adjectifs en い",
        d: "Ils se terminent en い et se placent directement devant le nom ou en fin de phrase : 大きいかばん / かばんは大きいです.",
        ex: [["新しい本ですね。", "C'est un livre neuf, non ?"]],
      },
      {
        t: "Adjectifs en な",
        d: "Ils ont besoin de な devant un nom : 静かな町. Attention : きれい et ゆうめい finissent par « い » mais sont des adjectifs な.",
        ex: [["きれいな町です。", "C'est une jolie ville."]],
      },
      {
        t: "Enchaîner : 〜くて / 〜で",
        d: "い-adjectif → くて (大きくて). な-adjectif → で (静かで). Permet de lier deux descriptions.",
        ex: [["軽くてきれいです。", "C'est léger et joli."]],
      },
    ],
    quiz: [
      { q: "きれい est :", choices: ["un adjectif な", "un adjectif い", "un verbe", "une particule"], a: 0, e: "Malgré le « i » final, きれい prend な." },
      { q: "« un livre neuf » :", choices: ["新しい本", "新な本", "本新しい", "新しく本"], a: 0, e: "い-adjectif directement devant le nom." },
      { q: "« grand et petit » (enchaîné) :", choices: ["大きくて小さい", "大きいと小さい", "大きいで小さい", "大きいに小さい"], a: 0, e: "い-adjectif → forme くて." },
    ],
  },
  {
    n: 5,
    title: "Les verbes et la forme polie ます",
    goal: "Conjuguer au présent, passé, négatif ; décrire votre journée.",
    dialog: [
      ["田中", "毎朝、何時に起きますか。", "À quelle heure vous levez-vous chaque matin ?"],
      ["リナ", "7時に起きます。朝ご飯を食べて、学校へ行きます。", "Je me lève à 7h. Je mange le petit-déjeuner et vais à l'école."],
      ["田中", "夜は何をしますか。", "Et le soir, vous faites quoi ?"],
      ["リナ", "日本語を勉強します。10時に寝ます。", "J'étudie le japonais. Je me couche à 22h."],
      ["田中", "日曜日は？", "Et le dimanche ?"],
      ["リナ", "日曜日は何もしません。", "Le dimanche, je ne fais rien."],
    ],
    vocab: [
      ["起きます", "おきます", "se lever"],
      ["寝ます", "ねます", "se coucher, dormir"],
      ["します", "します", "faire"],
      ["勉強します", "べんきょうします", "étudier"],
      ["働きます", "はたらきます", "travailler"],
      ["来ます", "きます", "venir"],
      ["毎朝", "まいあさ", "chaque matin"],
      ["夜", "よる", "soir, nuit"],
      ["日曜日", "にちようび", "dimanche"],
      ["何も", "なにも", "rien (avec négation)"],
      ["〜時", "〜じ", "heure"],
      ["朝ご飯", "あさごはん", "petit-déjeuner"],
    ],
    grammar: [
      {
        t: "Les trois groupes de verbes",
        d: "Groupe 1 (う) : 買う, 書く, 話す, 待つ, 飲む, 帰る. Groupe 2 (る) : 食べる, 見る, 寝る, 起きる. Groupe 3 (irréguliers) : する, 来る.",
        ex: [["辞書形 → ます形 : 飲む → 飲みます", "boire → je bois"]],
      },
      {
        t: "La série polie",
        d: "ます (présent/futur) ・ ません (négatif) ・ ました (passé) ・ ませんでした (passé négatif). Concerne l'accompli et le non-accompli.",
        ex: [["見ます / 見ません / 見ました / 見ませんでした", "je vois / je ne vois pas / j'ai vu / je n'ai pas vu"]],
      },
      {
        t: "Le moment : に, から, まで",
        d: "7時に (à 7h). 9時から5時まで (de 9h à 17h). Les jours et mois prennent に aussi : 日曜日に.",
        ex: [["7時に起きます。", "Je me lève à 7h."]],
      },
    ],
    quiz: [
      { q: "Le passé poli de 食べます :", choices: ["食べました", "食べましたです", "食べるました", "食べんでした"], a: 0, e: "ます → ました." },
      { q: "« Je ne vais pas » :", choices: ["行きません", "行きないです", "行きました", "行きませなかった"], a: 0, e: "Négatif présent : ません." },
      { q: "« à 7 heures » :", choices: ["7時に", "7時で", "7時を", "7時は"], a: 0, e: "Moment précis → に." },
    ],
  },
  {
    n: 6,
    title: "La forme て : actions en chaîne",
    goal: "Enchaîner plusieurs actions, exprimer une action en cours, demander poliment.",
    dialog: [
      ["田中", "今、何をしていますか。", "Qu'est-ce que vous êtes en train de faire ?"],
      ["リナ", "日本語を勉強しています。漢字を書いています。", "J'étudie le japonais. Je suis en train d'écrire des kanji."],
      ["田中", "頑張りますね。すみません、窓を開けてもいいですか。", "Vous vous donnez du mal. Pardon, puis-je ouvrir la fenêtre ?"],
      ["リナ", "はい、どうぞ。コーヒーを飲んでから、一緒に勉強しませんか。", "Oui, je vous en prie. Après avoir bu un café, voulez-vous étudier ensemble ?"],
      ["田中", "はい、手を洗って来ます。", "Oui, je me lave les mains et j'arrive."],
    ],
    vocab: [
      ["〜ています", "〜ています", "être en train de"],
      ["待って", "まって", "attendez (forme て)"],
      ["開けて", "あけて", "ouvrez"],
      ["閉めて", "しめて", "fermez"],
      ["読んで", "よんで", "lisez"],
      ["書いて", "かいて", "écrivez"],
      ["飲んで", "のんで", "buvez"],
      ["住んでいます", "すんでいます", "habiter (état)"],
      ["窓", "まど", "fenêtre"],
      ["手", "て", "main"],
      ["洗います", "あらいます", "laver"],
      ["頑張ります", "がんばります", "persévérer"],
    ],
    grammar: [
      {
        t: "Former la forme て",
        d: "Groupe 1 : う・つ・る→って ; む・ぶ・ぬ→んで ; く→いて (exception 行く→行って) ; ぐ→いで ; す→して. Groupe 2 : る→て. Groupe 3 : する→して, 来る→来て.",
        ex: [["待つ→待って, 読む→読んで, 書く→書いて", "les trois grandes règles"]],
      },
      {
        t: "〜ています — action en cours ou état",
        d: "勉強しています : j'étudie (en ce moment). 住んでいます : j'habite (état continu).",
        ex: [["今、雨が降っています。", "Il pleut en ce moment."]],
      },
      {
        t: "〜てください / 〜てもいいですか",
        d: "Forme て + ください : requête polie. てもいいですか : demander la permission.",
        ex: [["もう一度言ってください。", "Répétez, s'il vous plaît."], ["写真を撮ってもいいですか。", "Puis-je prendre une photo ?"]],
      },
      {
        t: "〜てから — « après avoir fait »",
        d: "Enchaîne deux actions dans l'ordre.",
        ex: [["手を洗ってから、食べます。", "Après m'être lavé les mains, je mange."]],
      },
    ],
    quiz: [
      { q: "La forme て de 読む :", choices: ["読んで", "読って", "読いて", "読みて"], a: 0, e: "む・ぶ・ぬ → んで." },
      { q: "La forme て de 書く :", choices: ["書いて", "書って", "書きて", "書んで"], a: 0, e: "く → いて (sauf 行く)." },
      { q: "« Je suis en train de manger » :", choices: ["食べています", "食べました", "食べましょう", "食べたいです"], a: 0, e: "Forme て + います." },
    ],
  },
  {
    n: 7,
    title: "Compter et acheter",
    goal: "Commander, demander un prix, utiliser les bons compteurs.",
    dialog: [
      ["リナ", "すみません、りんごはいくらですか。", "Excusez-moi, les pommes, c'est combien ?"],
      ["店員", "一つ200円です。", "200 yens la pièce."],
      ["リナ", "じゃ、三つください。全部でいくらですか。", "Alors, j'en prends trois. Ça fait combien en tout ?"],
      ["店員", "600円です。お弁当はいかがですか。一つ500円です。", "600 yens. Un bentō, ça vous dit ? 500 yens l'unité."],
      ["リナ", "二つお願いします。", "J'en prends deux, s'il vous plaît."],
      ["店員", "はい、1,600円です。ありがとうございます。", "Voilà, 1 600 yens. Merci beaucoup."],
    ],
    vocab: [
      ["いくら", "いくら", "combien"],
      ["〜円", "〜えん", "yen(s)"],
      ["一つ・二つ・三つ", "ひとつ・ふたつ・みっつ", "1, 2, 3 (objets génériques)"],
      ["四つ・五つ・六つ", "よっつ・いつつ・むっつ", "4, 5, 6 (objets)"],
      ["七つ・八つ・九つ・十", "ななつ・やっつ・ここのつ・とお", "7 à 10 (objets)"],
      ["〜人", "〜にん", "compteur de personnes (ひとり, ふたり)"],
      ["〜本", "〜ほん", "objets longs (いっぽん, さんぼん…)"],
      ["〜枚", "〜まい", "objets plats"],
      ["〜個", "〜こ", "petits objets"],
      ["全部で", "ぜんぶで", "en tout"],
      ["〜ください", "〜ください", "…s'il vous plaît (pour commander)"],
      ["お願いします", "おねがいします", "s'il vous plaît"],
    ],
    grammar: [
      {
        t: "Les nombres de base",
        d: "1 いち, 2 に, 3 さん, 4 し/よん, 5 ご, 6 ろく, 7 なな/しち, 8 はち, 9 きゅう/く, 10 じゅう. Puis 11 じゅういち, 20 にじゅう, 100 ひゃく, 1 000 せん, 10 000 まん.",
        ex: [["300 さんびゃく / 600 ろっぴゃく / 8000 はっせん", "attention aux exceptions"]],
      },
      {
        t: "Les compteurs",
        d: "Chaque catégorie d'objets a son compteur. 〜つ sert d'objet générique (1-10 uniquement). Personnes : 〜人 (ひとり, ふたり, さんにん). Objets longs : 〜本. Objets plats : 〜枚.",
        ex: [["りんごを三つください。", "Trois pommes, s'il vous plaît."], ["二人で行きます。", "J'y vais à deux."]],
      },
      {
        t: "Commander",
        d: "Nom + を + 数 + ください / お願いします. Le prix : 〜円です.",
        ex: [["水を二本ください。", "Deux bouteilles d'eau, s'il vous plaît."]],
      },
    ],
    quiz: [
      { q: "« trois personnes » se dit :", choices: ["さんにん", "さんじん", "みつひと", "さんひと"], a: 0, e: "さん + にん = さんにん (1 et 2 sont irréguliers : ひとり, ふたり)." },
      { q: "Compteur pour deux stylos :", choices: ["二本", "二枚", "二つ人", "二個"], a: 0, e: "Objets longs → ほん." },
      { q: "« Deux pommes, s'il vous plaît » :", choices: ["りんごを二つください。", "りんごが二枚です。", "りんごは二本です。", "りんごを二人ください。"], a: 0, e: "Objets génériques → 〜つ." },
    ],
  },
  {
    n: 8,
    title: "L'heure et les dates",
    goal: "Donner un rendez-vous, lire un horaire, situer dans la semaine et l'année.",
    dialog: [
      ["田中", "日本語の授業は何時から何時までですか。", "Le cours de japonais, c'est de quelle heure à quelle heure ?"],
      ["リナ", "9時から10時半までです。", "De 9h à 10h30."],
      ["田中", "何曜日ですか。", "C'est quel jour ?"],
      ["リナ", "月曜日と木曜日です。来週の金曜日はテストがあります。", "Lundi et jeudi. Vendredi prochain, il y a un test."],
      ["田中", "テストは大変ですね。今度の週末、一緒に勉強しましょう。", "Le test, c'est dur. Ce week-end, révise ensemble ?"],
      ["リナ", "はい、10時に駅で会いましょう。", "Oui, retrouvons-nous à 10h à la gare."],
    ],
    vocab: [
      ["何時", "なんじ", "quelle heure"],
      ["〜時・〜分", "〜じ・〜ふん", "heure(s), minute(s)"],
      ["半", "はん", "et demie"],
      ["何曜日", "なんようび", "quel jour"],
      ["月曜日", "げつようび", "lundi"],
      ["木曜日", "もくようび", "jeudi"],
      ["今日・明日・昨日", "きょう・あした・きのう", "aujourd'hui, demain, hier"],
      ["来週・今週・先週", "らいしゅう・こんしゅう・せんしゅう", "semaine prochaine, cette semaine, la semaine passée"],
      ["来年・去年", "らいねん・きょねん", "l'année prochaine, l'année dernière"],
      ["授業", "じゅぎょう", "cours"],
      ["テスト", "テスト", "test"],
      ["会います", "あいます", "se rencontrer"],
    ],
    grammar: [
      {
        t: "L'heure",
        d: "Heure : 〜時 (4時 = よじ, 7時 = しちじ exceptions). Minutes : 〜分 (いっぷん, さんぷん, ろっぷん…). 半 = et demie. 午前/午後 = am/pm.",
        ex: [["3時20分です。", "Il est 3h20."], ["9時半に会いましょう。", "Retrouvons-nous à 9h30."]],
      },
      {
        t: "Les jours",
        d: "曜日 : 月火水木金土日. Lundi = « jour de la Lune », mardi = « jour du Feu », etc.",
        ex: [["水曜日", "すいようび — mercredi"]],
      },
      {
        t: "Situer dans le temps",
        d: "今日, 明日, 昨日 ; 先週/今週/来週 ; 去年/今年/来年. に marque le moment : 日曜日に.",
        ex: [["来年の4月に日本へ行きます。", "Je vais au Japon en avril de l'année prochaine."]],
      },
    ],
    quiz: [
      { q: "4 heures :", choices: ["よじ", "しじ", "よんじ", "しちじ"], a: 0, e: "Exception : 4時 = よじ." },
      { q: "« De 9h à 17h » :", choices: ["9時から5時まで", "9時まで5時から", "9時に5時に", "9時も5時も"], a: 0, e: "から = depuis, まで = jusqu'à." },
      { q: "木曜日 est :", choices: ["jeudi", "mardi", "samedi", "dimanche"], a: 0, e: "月火水木 : 4e jour de la semaine." },
    ],
  },
  {
    n: 9,
    title: "Exister, aimer, comparer",
    goal: "Dire ce qu'il y a, exprimer ses goûts, comparer deux choses.",
    dialog: [
      ["田中", "東京に猫がいますか。", "Y a-t-il des chats à Tokyo ?"],
      ["リナ", "はい、家の近くにたくさんいます。でも犬のほうが好きです。", "Oui, il y en a plein près de chez moi. Mais je préfère les chiens."],
      ["田中", "東京と京都、どちらが好きですか。", "Tokyo et Kyoto, lequel préférez-vous ?"],
      ["リナ", "京都のほうが静かです。でも、食べ物は東京がいちばんおいしいです。", "Kyoto est plus calme. Mais côté nourriture, Tokyo est la meilleure."],
      ["田中", "そうですね。京都にはお寺がたくさんあります。", "C'est vrai. À Kyoto, il y a beaucoup de temples."],
    ],
    vocab: [
      ["あります", "あります", "il y a (objets, plantes)"],
      ["います", "います", "il y a (êtres vivants)"],
      ["好きです", "すきです", "aimer, aimer bien"],
      ["嫌いです", "きらいです", "détester"],
      ["上手です", "じょうずです", "être doué"],
      ["下手です", "へたです", "être maladroit"],
      ["猫", "ねこ", "chat"],
      ["犬", "いぬ", "chien"],
      ["近く", "ちかく", "près de"],
      ["たくさん", "たくさん", "beaucoup"],
      ["〜のほうが", "〜のほうが", "plutôt… (comparatif)"],
      ["いちばん", "いちばん", "le plus (superlatif)"],
    ],
    grammar: [
      {
        t: "あります / います — exister",
        d: "あります pour les objets et plantes, います pour les humains et animaux. Structure : 場所に 〜が あります/います.",
        ex: [["机の上に本があります。", "Il y a un livre sur la table."], ["公園に子供がいます。", "Il y a des enfants au parc."]],
      },
      {
        t: "Aimer / détester / être doué",
        d: "Ces adjectifs prennent が (pas を) : 猫が好きです. Le « aimer » est ressenti, pas agi.",
        ex: [["日本語が好きです。", "J'aime le japonais."]],
      },
      {
        t: "Comparer : より, のほうが, いちばん",
        d: "AよりBのほうが… : B est plus… que A. 〜がいちばん… : le plus.",
        ex: [["犬より猫のほうが好きです。", "J'aime plus les chats que les chiens."], ["富士山は日本でいちばん高い山です。", "Le Fuji est la montagne la plus haute du Japon."]],
      },
    ],
    quiz: [
      { q: "« Il y a un chat » :", choices: ["猫がいます", "猫があります", "猫をいます", "猫はいます"], a: 0, e: "Être vivant → います, avec が." },
      { q: "« J'aime les chats » :", choices: ["猫が好きです", "猫を好きです", "猫は好きます", "猫に好きです"], a: 0, e: "好き prend が." },
      { q: "« plus que le chien » :", choices: ["犬より", "犬から", "犬まで", "犬のほう"], a: 0, e: "より = « par rapport à »." },
    ],
  },
  {
    n: 10,
    title: "Inviter, vouloir, pouvoir",
    goal: "Proposer une sortie, dire ce qu'on veut faire et ce qu'on sait faire.",
    dialog: [
      ["田中", "今週の週末、映画を見ませんか。", "Ce week-end, ça te dirait d'aller voir un film ?"],
      ["リナ", "いいですね。日本の映画が見たいです。", "Bonne idée. J'ai envie de voir un film japonais."],
      ["田中", "いい映画ができますよ。一緒に行きましょう。", "Il y a un bon film. Allons-y ensemble."],
      ["リナ", "はい。ちなみに、日本語の新聞が読めますか。", "Oui. Au fait, savez-vous lire les journaux japonais ?"],
      ["田中", "少し読めます。まだ難しいですが、頑張ります。", "Je lis un peu. C'est encore difficile, mais je persévère."],
      ["リナ", "じゃ、映画の後、教えてください。", "Alors après le film, apprends-moi."],
    ],
    vocab: [
      ["映画", "えいが", "film"],
      ["週末", "しゅうまつ", "week-end"],
      ["〜ませんか", "〜ませんか", "ça te dirait de… ?"],
      ["〜ましょう", "〜ましょう", "faisons… ensemble"],
      ["〜たいです", "〜たいです", "je veux (faire)"],
      ["〜ことができます", "〜ことができます", "savoir faire, pouvoir"],
      ["〜ことができますか", "〜ことができますか", "pouvez-vous… ?"],
      ["少し", "すこし", "un peu"],
      ["まだ", "まだ", "encore, pas encore"],
      ["難しい", "むずかしい", "difficile"],
      ["教えます", "おしえます", "enseigner"],
      ["楽しみです", "たのしみです", "j'ai hâte"],
    ],
    grammar: [
      {
        t: "〜ませんか / 〜ましょう",
        d: "ませんか : inviter poliment (« et si on… ? »). ましょう : proposer ensemble (« allons-y »).",
        ex: [["コーヒーを飲みませんか。", "On boit un café ?"], ["行きましょう。", "Allons-y."]],
      },
      {
        t: "〜たいです — le désir",
        d: "Forme ます sans ます + たいです : 食べたいです. Le verbe devient comme un adjectif い : 食べたくないです.",
        ex: [["日本へ行きたいです。", "Je veux aller au Japon."]],
      },
      {
        t: "〜ことができます — la capacité",
        d: "Forme en dictionnaire + ことができます : savoir / pouvoir faire. Plus simple en apprenant : forme potentielle (読めます).",
        ex: [["ピアノを弾くことができます。", "Je sais jouer du piano."]],
      },
    ],
    quiz: [
      { q: "« On boit un thé ? » (invitation) :", choices: ["お茶を飲みませんか。", "お茶を飲みましょうか。", "お茶を飲みたいです。", "お茶を飲むことができます。"], a: 0, e: "Invitation polie : 〜ませんか." },
      { q: "« Je veux manger » :", choices: ["食べたいです", "食べります", "食べましょう", "食べてです"], a: 0, e: "Souche de ます + たいです." },
      { q: "« Je sais nager » :", choices: ["泳ぐことができます", "泳ぎたいです", "泳ぎません", "泳ぎましょう"], a: 0, e: "Dictionnaire + ことができます." },
    ],
  },
  {
    n: 11,
    title: "Météo et souvenirs",
    goal: "Raconter au passé ce qu'on a vu et ressenti : la météo, la nourriture, un voyage.",
    dialog: [
      ["田中", "京都の旅行はどうでしたか。", "Comment s'est passé le voyage à Kyoto ?"],
      ["リナ", "とても楽しかったです。お寺をたくさん見ました。", "C'était très amusant. J'ai vu beaucoup de temples."],
      ["田中", "天気はどうでしたか。", "Et le temps, comment était-il ?"],
      ["リナ", "一日目は雨でした。二日目は晴れでした。", "Le premier jour, il a plu. Le deuxième jour, il faisait beau."],
      ["田中", "京都は寒かったですか。", "Faisait-il froid à Kyoto ?"],
      ["リナ", "はい、少し寒かったです。ご飯はとてもおいしかったです。", "Oui, il faisait un peu froid. Le repas était très bon."]
    ],
    vocab: [
      ["天気", "てんき", "le temps (météo)"],
      ["雨", "あめ", "la pluie"],
      ["晴れ", "はれ", "le beau temps"],
      ["暑い", "あつい", "chaud (climat)"],
      ["寒い", "さむい", "froid (climat)"],
      ["おいしい", "おいしい", "bon (goût)"],
      ["楽しい", "たのしい", "amusant, agréable"],
      ["旅行", "りょこう", "le voyage"],
      ["写真", "しゃしん", "la photo"],
      ["とても", "とても", "très"],
      ["あまり", "あまり", "pas très (avec un négatif)"],
      ["どう", "どう", "comment"]
    ],
    grammar: [
      {
        t: "Adjectifs い au passé : 〜かったです — « était… »",
        d: "On enlève い et on ajoute かったです : 暑い → 暑かったです. Au négatif, 〜くなかったです : 暑くなかったです (il ne faisait pas chaud).",
        ex: [
          ["昨日は暑かったです。", "Hier, il faisait chaud."],
          ["旅行は楽しかったです。", "Le voyage était agréable."]
        ]
      },
      {
        t: "Adjectifs な et noms au passé : 〜でした",
        d: "L'adjectif な ne change pas, c'est です qui passe au passé : 静かでした. Négatif : 〜ではありませんでした. Avec un nom, même logique : 雨でした.",
        ex: [
          ["図書館は静かでした。", "La bibliothèque était calme."],
          ["一日目は雨でした。", "Le premier jour, c'était la pluie."]
        ]
      },
      {
        t: "いい → よかったです ; あまり + négatif",
        d: "いい est irrégulier : よかったです (c'était bien), négatif よくなかったです. あまり + phrase négative = « pas très ».",
        ex: [
          ["映画はよかったです。", "Le film était bien."],
          ["ご飯はあまりおいしくなかったです。", "Le repas n'était pas très bon."]
        ]
      }
    ],
    quiz: [
      { q: "「昨日は暑かったです」 signifie :", choices: ["Hier, il faisait chaud.", "Aujourd'hui, il fait chaud.", "Hier, il ne faisait pas chaud.", "Demain, il fera chaud."], a: 0, e: "暑い → 暑かったです : passé de l'adjectif en い." },
      { q: "Comment met-on « 大きい » au passé ?", choices: ["大きいでした", "大きかったです", "大きくでした", "大きいかったです"], a: 1, e: "大きい → 大きかったです : い devient かったです." },
      { q: "「あまり寒くなかったです」 signifie :", choices: ["Il ne faisait pas très froid.", "Il faisait très froid.", "Il ne fait pas très froid.", "Il faisait un peu froid."], a: 2, e: "あまり + négatif = « pas très ». 寒くなかったです : passé négatif." }
    ],
  },
  {
    n: 12,
    title: "Les règles et la forme ない",
    goal: "Former le négatif neutre d'un verbe et demander poliment de ne pas faire quelque chose.",
    dialog: [
      ["田中", "リナさん、図書館では走らないでください。", "Lina, ne courez pas dans la bibliothèque, s'il vous plaît."],
      ["リナ", "はい、わかりました。", "D'accord, compris."],
      ["田中", "この古い本に触らないでください。手を洗ってから、読んでください。", "Ne touchez pas ce vieux livre, s'il vous plaît. Lisez-le après vous être lavé les mains."],
      ["リナ", "ここで写真を撮ってもいいですか。", "Puis-je prendre des photos ici ?"],
      ["田中", "いいえ、ここでは撮らないでください。静かに歩いてくださいね。", "Non, n'en prenez pas ici, s'il vous plaît. Marchez tranquillement."],
      ["リナ", "はい、すみません。", "D'accord, excusez-moi."]
    ],
    vocab: [
      ["危ない", "あぶない", "dangereux"],
      ["触ります", "さわります", "toucher"],
      ["走ります", "はしります", "courir"],
      ["使います", "つかいます", "utiliser"],
      ["入ります", "はいります", "entrer"],
      ["出ます", "でます", "sortir"],
      ["消します", "けします", "éteindre"],
      ["撮ります", "とります", "prendre (une photo)"],
      ["場所", "ばしょ", "le lieu, l'endroit"],
      ["電気", "でんき", "la lumière, l'électricité"],
      ["歩きます", "あるきます", "marcher"],
      ["〜ないでください", "〜ないでください", "ne… pas, s'il vous plaît"]
    ],
    grammar: [
      {
        t: "La forme ない : formation",
        d: "Groupe 1 : la syllabe en う passe à la colonne あ + ない (書く→書かない, 話す→話さない, 待つ→待たない, 読む→読まない, 買う→買わない). Groupe 2 : on enlève る + ない (食べる→食べない). Irréguliers : 来る→来ない, する→しない.",
        ex: [
          ["明日、図書館へ行かない。", "Demain, je ne vais pas à la bibliothèque."],
          ["今日は勉強しない。", "Aujourd'hui, je n'étudie pas."]
        ]
      },
      {
        t: "〜ないでください : ne… pas, s'il vous plaît",
        d: "Forme ない + でください : demande polie de ne pas faire. C'est le négatif de 〜てください (leçon 6).",
        ex: [
          ["ここで写真を撮らないでください。", "Ne prenez pas de photos ici, s'il vous plaît."],
          ["この本に触らないでください。", "Ne touchez pas ce livre, s'il vous plaît."]
        ]
      }
    ],
    quiz: [
      { q: "« 書く » (écrire) à la forme ない :", choices: ["書きない", "書かない", "書くない", "書ってない"], a: 1, e: "Groupe 1 : く → か + ない, donc 書かない." },
      { q: "« 食べる » (manger) à la forme ない :", choices: ["食べない", "食べらない", "食べんない", "食べました"], a: 0, e: "Groupe 2 : る → ない : 食べない." },
      { q: "「ここで走らないでください」 signifie :", choices: ["Courez ici, s'il vous plaît.", "Vous pouvez courir ici.", "Ne marchez pas ici, s'il vous plaît.", "Ne courez pas ici, s'il vous plaît."], a: 3, e: "走らない + でください : demande de ne pas courir." }
    ],
  },
  {
    n: 13,
    title: "Permission et obligation",
    goal: "Demander la permission, exprimer l'interdit, le devoir et l'absence de besoin.",
    dialog: [
      ["田中", "リナさん、元気ではありませんね。", "Lina, vous n'avez pas l'air en forme."],
      ["リナ", "はい、少し熱があります。", "Oui, j'ai un peu de fièvre."],
      ["田中", "病院へ行かなければなりませんよ。", "Il faut aller à l'hôpital."],
      ["リナ", "はい。薬も飲まなければなりません。", "Oui. Je dois aussi prendre un médicament."],
      ["田中", "今日は授業はありません。家に帰って、ゆっくり休んでください。", "Aujourd'hui, pas de cours. Rentrez chez vous et reposez-vous bien."],
      ["リナ", "はい、ありがとうございます。", "D'accord, merci beaucoup."]
    ],
    vocab: [
      ["薬", "くすり", "le médicament"],
      ["病院", "びょういん", "l'hôpital"],
      ["熱", "ねつ", "la fièvre"],
      ["元気", "げんき", "en forme (adjectif な)"],
      ["仕事", "しごと", "le travail"],
      ["忙しい", "いそがしい", "occupé"],
      ["休みます", "やすみます", "se reposer"],
      ["部屋", "へや", "la chambre"],
      ["帰ります", "かえります", "rentrer"],
      ["昼ご飯", "ひるごはん", "le déjeuner"],
      ["〜なければなりません", "〜なければなりません", "il faut, on doit"],
      ["〜なくてもいいです", "〜なくてもいいです", "pas besoin de"]
    ],
    grammar: [
      {
        t: "〜てもいいです / 〜てはいけません : permis et interdit",
        d: "〜てもいいです = c'est permis (leçon 6 : 〜てもいいですか pour demander). L'interdit formel est 〜てはいけません : c'est défendu.",
        ex: [
          ["ここで昼ご飯を食べてもいいです。", "On peut déjeuner ici."],
          ["図書館で走ってはいけません。", "Il est interdit de courir dans la bibliothèque."]
        ]
      },
      {
        t: "〜なければなりません : devoir",
        d: "Forme ない sans い + ければなりません : 食べない → 食べなければなりません. Sens : il faut, on doit.",
        ex: [
          ["薬を飲まなければなりません。", "Je dois prendre mon médicament."],
          ["明日、6時に起きなければなりません。", "Demain, je dois me lever à 6 h."]
        ]
      },
      {
        t: "〜なくてもいいです : pas besoin",
        d: "Même formation avec なくてもいいです : ce n'est pas nécessaire.",
        ex: [
          ["明日は学校へ行かなくてもいいです。", "Demain, pas besoin d'aller à l'école."],
          ["日曜日は働かなくてもいいです。", "Dimanche, pas besoin de travailler."]
        ]
      }
    ],
    quiz: [
      { q: "「〜なければなりません» exprime :", choices: ["une permission", "une interdiction", "une obligation", "un souhait"], a: 2, e: "なければなりません = il faut, on doit." },
      { q: "« 買う » (acheter) : la forme correcte est :", choices: ["買うなければなりません", "買わなければなりません", "買たなければなりません", "買ってならなりません"], a: 1, e: "買う → 買わない → 買わなければなりません." },
      { q: "「今日は働かなくてもいいです」 signifie :", choices: ["Aujourd'hui, je dois travailler.", "Aujourd'hui, il est interdit de travailler.", "Aujourd'hui, je peux travailler.", "Aujourd'hui, pas besoin de travailler."], a: 3, e: "〜なくてもいいです = ce n'est pas nécessaire." }
    ],
  },
  {
    n: 14,
    title: "Parler de ses expériences",
    goal: "Former le passé neutre des verbes et raconter ses expériences : ce qu'on a déjà fait, pas encore fait.",
    dialog: [
      ["田中", "リナさんは温泉に入ったことがありますか。", "Lina, êtes-vous déjà allée dans un onsen ?"],
      ["リナ", "いいえ、一度も入ったことがありません。", "Non, je n'y suis jamais allée."],
      ["田中", "新幹線には乗ったことがありますか。", "Avez-vous déjà pris le Shinkansen ?"],
      ["リナ", "はい、一度だけ乗ったことがあります。とても速かったです。", "Oui, je l'ai pris une seule fois. C'était très rapide."],
      ["田中", "着物は着たことがありますか。", "Avez-vous déjà porté un kimono ?"],
      ["リナ", "いいえ、まだ一度もありません。着たいです。", "Non, pas encore une seule fois. J'ai envie d'en porter un."]
    ],
    vocab: [
      ["乗ります", "のります", "monter (dans un véhicule)"],
      ["着ます", "きます", "porter (vêtement)"],
      ["着物", "きもの", "le kimono"],
      ["温泉", "おんせん", "la source chaude (onsen)"],
      ["富士山", "ふじさん", "le mont Fuji"],
      ["新幹線", "しんかんせん", "le Shinkansen"],
      ["一度", "いちど", "une fois"],
      ["初めて", "はじめて", "pour la première fois"],
      ["実は", "じつは", "en fait"],
      ["洋服", "ようふく", "les vêtements"],
      ["〜たことがあります", "〜たことがあります", "avoir déjà fait (expérience)"],
      ["まだ〜ていません", "まだ〜ていません", "pas encore (fait)"]
    ],
    grammar: [
      {
        t: "La forme た : passé neutre",
        d: "Comme la forme て (leçon 6), mais en た ou だ : 書く→書いた, 待つ→待った, 読む→読んだ, 買う→買った, 食べる→食べた, 来る→来た, する→した. C'est le passé du dictionnaire ; à la forme polie, on utilise ました.",
        ex: [
          ["昨日、映画を見た。", "Hier, j'ai vu un film."],
          ["京都で写真を撮った。", "J'ai pris des photos à Kyoto."]
        ]
      },
      {
        t: "〜たことがあります : avoir déjà fait",
        d: "Forme た + ことがあります = c'est déjà arrivé : une expérience. Négatif : 〜たことがありません (jamais).",
        ex: [
          ["温泉に入ったことがあります。", "Je suis déjà allé(e) dans un onsen."],
          ["新幹線に乗ったことがありません。", "Je n'ai jamais pris le Shinkansen."]
        ]
      },
      {
        t: "まだ〜ていません / もう〜ました",
        d: "En cours : まだ + forme て + いません = pas encore. Terminé : もう + ました = déjà.",
        ex: [
          ["まだ昼ご飯を食べていません。", "Je n'ai pas encore déjeuné."],
          ["もう映画を見ました。", "J'ai déjà vu le film."]
        ]
      }
    ],
    quiz: [
      { q: "« 待つ » (attendre) à la forme た :", choices: ["待って", "待った", "待た", "待んだ"], a: 1, e: "待つ → 待った, comme la forme て 待って." },
      { q: "「温泉に入ったことがありますか» signifie :", choices: ["Êtes-vous déjà allé(e) dans un onsen ?", "Allez-vous entrer dans un onsen ?", "N'êtes-vous jamais allé(e) dans un onsen ?", "Avez-vous vu un onsen ?"], a: 0, e: "〜たことがありますか = avez-vous déjà… ? C'est une expérience passée." },
      { q: "「まだ食べていません» signifie :", choices: ["Je ne mangerai pas.", "Je n'aime pas manger.", "Je mange maintenant.", "Je n'ai pas encore mangé."], a: 3, e: "まだ + 〜ていません = pas encore." }
    ],
  },
  {
    n: 15,
    title: "Donner et recevoir",
    goal: "Donner, recevoir, prêter : maîtriser la direction de l'échange.",
    dialog: [
      ["田中", "リナさん、誕生日はいつですか。", "Lina, quand est ton anniversaire ?"],
      ["リナ", "4月10日です。", "Le 10 avril."],
      ["田中", "お母さんは何をくれますか。", "Que te donne ta mère ?"],
      ["リナ", "母は手紙をくれます。友達は花をくれます。", "Ma mère m'écrit une lettre. Mon amie me donne des fleurs."],
      ["田中", "リナさんは何をあげますか。", "Et toi, que donnes-tu ?"],
      ["リナ", "今年は母にプレゼントをあげます。去年は花をあげました。", "Cette année, je donne un cadeau à ma mère. L'an dernier, je lui ai offert des fleurs."],
      ["田中", "私は去年、学生に手紙をもらいました。", "Moi, l'an dernier, j'ai reçu une lettre d'un étudiant."]
    ],
    vocab: [
      ["プレゼント", "プレゼント", "le cadeau"],
      ["花", "はな", "les fleurs"],
      ["手紙", "てがみ", "la lettre"],
      ["誕生日", "たんじょうび", "l'anniversaire"],
      ["母", "はは", "ma mère"],
      ["貸します", "かします", "prêter"],
      ["借ります", "かります", "emprunter"],
      ["送ります", "おくります", "envoyer"],
      ["あげます", "あげます", "donner (vers quelqu'un d'autre)"],
      ["くれます", "くれます", "donner (vers moi)"],
      ["もらいます", "もらいます", "recevoir (de quelqu'un)"],
      ["住所", "じゅうしょ", "l'adresse"]
    ],
    grammar: [
      {
        t: "あげます : donner",
        d: "Le sujet donne à quelqu'un d'autre : 私は母に花をあげます. Le don sort de mon camp.",
        ex: [
          ["私は友達にプレゼントをあげます。", "Je donne un cadeau à mon ami."],
          ["田中さんは学生に本をあげました。", "M. Tanaka a donné un livre à l'étudiant."]
        ]
      },
      {
        t: "くれます : on me le donne",
        d: "La direction est inversée : c'est moi (ou mon camp) qui reçoit l'action de donner. Le destinataire 私に est souvent omis.",
        ex: [
          ["母は手紙をくれます。", "Ma mère m'écrit une lettre."],
          ["友達は花をくれました。", "Mon amie m'a donné des fleurs."]
        ]
      },
      {
        t: "もらいます : recevoir de",
        d: "Le sujet reçoit de quelqu'un, marqué par に : 友達にプレゼントをもらいました. Même scène que くれます, vue du receveur.",
        ex: [
          ["私は田中さんに本をもらいました。", "J'ai reçu un livre de M. Tanaka."],
          ["誕生日に手紙をもらいました。", "J'ai reçu une lettre pour mon anniversaire."]
        ]
      }
    ],
    quiz: [
      { q: "「友達は私に花をくれました» signifie :", choices: ["J'ai donné des fleurs à mon amie.", "Mon amie a reçu des fleurs de moi.", "Mon amie m'a donné des fleurs.", "J'ai acheté des fleurs."], a: 2, e: "くれます : la direction va vers moi. 私に = à moi." },
      { q: "Qui est le sujet de あげます ?", choices: ["Celui qui reçoit.", "Celui qui regarde.", "Personne, c'est un verbe sans sujet.", "Celui qui donne, vers quelqu'un d'autre."], a: 3, e: "あげます : je donne, le don sort de mon camp." },
      { q: "「田中さんに本をもらいました» signifie :", choices: ["J'ai donné un livre à M. Tanaka.", "J'ai reçu un livre de M. Tanaka.", "M. Tanaka m'a prêté un livre.", "J'ai acheté un livre à M. Tanaka."], a: 1, e: "もらいます = recevoir (de quelqu'un, marqué par に)." }
    ],
  },
  {
    n: 16,
    title: "Lister et limiter",
    goal: "Faire des listes incomplètes, dire « seulement », « ne… que ».",
    dialog: [
      ["田中", "リナさん、今から何を買いますか。", "Lina, qu'achetez-vous maintenant ?"],
      ["リナ", "野菜や果物を買います。牛乳も卵も買います。", "J'achète des légumes, des fruits (entre autres). Du lait aussi, des œufs aussi."],
      ["田中", "魚は買いませんか。", "Vous n'achetez pas de poisson ?"],
      ["リナ", "今日は買いません。五百円しかありません。", "Pas aujourd'hui. Je n'ai que 500 yens."],
      ["田中", "肉も高いですね。", "La viande aussi, c'est cher."],
      ["リナ", "はい。今日は食べ物を買いません。水だけ買います。", "Oui. Aujourd'hui je n'achète pas de nourriture. Seulement de l'eau."]
    ],
    vocab: [
      ["野菜", "やさい", "les légumes"],
      ["果物", "くだもの", "les fruits"],
      ["肉", "にく", "la viande"],
      ["魚", "さかな", "le poisson"],
      ["牛乳", "ぎゅうにゅう", "le lait"],
      ["卵", "たまご", "l'œuf"],
      ["水", "みず", "l'eau"],
      ["食べ物", "たべもの", "la nourriture"],
      ["紅茶", "こうちゃ", "le thé noir"],
      ["〜や〜など", "〜や〜など", "…, … (entre autres), etc."],
      ["〜だけ", "〜だけ", "seulement"],
      ["〜しか〜", "〜しか〜", "ne… que (avec un négatif)"]
    ],
    grammar: [
      {
        t: "〜や〜など : lister sans tout dire",
        d: "〜や relie deux noms comme と, mais la liste n'est pas exhaustive ; など = « etc. ».",
        ex: [
          ["かばんの中に、本やノートがあります。", "Dans mon sac, il y a des livres, des cahiers (entre autres)."],
          ["野菜や果物を買いました。", "J'ai acheté des légumes, des fruits (entre autres)."]
        ]
      },
      {
        t: "〜だけ : seulement",
        d: "〜だけ suit le nom : 水だけ = seulement de l'eau. Neutre, sans nuance particulière.",
        ex: [
          ["今日は果物だけ買います。", "Aujourd'hui, je n'achète que des fruits."],
          ["日本語だけ話します。", "Je ne parle que japonais."]
        ]
      },
      {
        t: "〜しか + négation : ne… que",
        d: "〜しか s'emploie avec une phrase négative, mais le sens est positif : 五百円しかありません = je n'ai que 500 yens (nuance de regret).",
        ex: [
          ["今日は五百円しかありません。", "Je n'ai que 500 yens aujourd'hui."],
          ["水しか飲みません。", "Je ne bois que de l'eau."]
        ]
      }
    ],
    quiz: [
      { q: "「〜や〜など» sert à :", choices: ["faire une liste incomplète (et cetera)", "faire une liste complète", "comparer deux choses", "donner une raison"], a: 0, e: "や relie des exemples, など = etc." },
      { q: "「三百円しかありません» signifie :", choices: ["Il y a exactement 300 yens.", "Il n'y a pas 300 yens.", "Il y a plus de 300 yens.", "Il n'y a que 300 yens."], a: 3, e: "しか + ありません : ne… que (nuance de regret)." },
      { q: "「水だけ飲みます» signifie :", choices: ["Je ne bois pas d'eau.", "Je bois aussi autre chose.", "Je ne bois que de l'eau.", "Je bois tout sauf de l'eau."], a: 2, e: "〜だけ = seulement, sans nuance de regret." }
    ],
  },
  {
    n: 17,
    title: "Exprimer une condition",
    goal: "Poser une condition : si le temps le permet, si c'est le cas.",
    dialog: [
      ["田中", "明日、一緒に出かけませんか。", "Demain, on sort ensemble ?"],
      ["リナ", "いいですね。明日の天気はどうですか。", "Bonne idée. Il fera quel temps demain ?"],
      ["田中", "天気予報は雨です。", "Les prévisions annoncent de la pluie."],
      ["リナ", "雨が降ったら、出かけません。図書館で勉強します。", "S'il pleut, je ne sors pas. J'étudie à la bibliothèque."],
      ["田中", "もし晴れたら、京都へ行きましょう。", "S'il fait beau, allons à Kyoto."],
      ["リナ", "はい。電車の切符を二枚買いました。", "D'accord. J'ai acheté deux billets de train."]
    ],
    vocab: [
      ["傘", "かさ", "le parapluie"],
      ["降ります", "ふります", "tomber (pluie)"],
      ["晴れます", "はれます", "s'éclaircir"],
      ["もし", "もし", "si (renforce たら, なら)"],
      ["出かけます", "でかけます", "sortir (se rendre quelque part)"],
      ["予定", "よてい", "le programme, l'emploi du temps"],
      ["天気予報", "てんきよほう", "les prévisions météo"],
      ["切符", "きっぷ", "le billet"],
      ["〜たら", "〜たら", "si / quand (condition)"],
      ["〜なら", "〜なら", "si c'est le cas (pour un nom)"],
      ["雲", "くも", "le nuage"],
      ["荷物", "にもつ", "les bagages"]
    ],
    grammar: [
      {
        t: "〜たら : si / quand",
        d: "On part de la forme た et on change た en ら : 雨が降ったら, 安かったら, 晴れたら. Sens : si (ou quand) cela arrive, alors…",
        ex: [
          ["明日、晴れたら、出かけます。", "Demain, s'il fait beau, je sortirai."],
          ["安かったら、買います。", "Si c'est pas cher, j'achète."]
        ]
      },
      {
        t: "〜なら : si c'est le cas",
        d: "なら suit un nom ou un adjectif, et reprend un élément déjà mentionné : 雨なら = « s'il pleut (dans ce cas) ».",
        ex: [
          ["雨なら、家にいます。", "S'il pleut, je reste à la maison."],
          ["忙しいなら、来なくてもいいですよ。", "Si tu es occupé(e), pas besoin de venir."]
        ]
      },
      {
        t: "もし : si (renfort)",
        d: "もし renforce 〜たら ou 〜なら dans une hypothèse : もし雨が降ったら.",
        ex: [
          ["もし雨が降ったら、傘を使ってください。", "S'il pleut, utilisez le parapluie."],
          ["もし晴れたら、京都へ行きましょう。", "S'il fait beau, allons à Kyoto."]
        ]
      }
    ],
    quiz: [
      { q: "「安かったら買います» signifie :", choices: ["C'était pas cher, j'ai acheté.", "Si c'est pas cher, j'achète.", "Je veux acheter quelque chose de pas cher.", "C'est trop cher, je n'achète pas."], a: 1, e: "〜たら = si. 安い → 安かったら." },
      { q: "〜なら s'emploie pour :", choices: ["marquer le passé", "exprimer une obligation", "reprendre un cas déjà mentionné (« si c'est le cas »)", "remercier"], a: 2, e: "雨なら = s'il pleut (dans ce cas précis)." },
      { q: "「もし» sert à :", choices: ["renforcer une condition (si)", "exprimer une raison", "comparer", "citer quelqu'un"], a: 0, e: "もし + 〜たら = si jamais…." }
    ],
  },
  {
    n: 18,
    title: "Pensées et paroles",
    goal: "Dire ce qu'on pense et rapporter les paroles des autres.",
    dialog: [
      ["田中", "昨日の映画はどうでしたか。", "Comment était le film d'hier ?"],
      ["リナ", "面白かったです。歌もよかったです。", "Intéressant. Les chansons étaient bien aussi."],
      ["田中", "私は少し長いと思いました。", "Je l'ai trouvé un peu long."],
      ["リナ", "そうですか。私は長くないと思います。", "Ah. Je ne le trouve pas long."],
      ["田中", "友達も映画を見ましたか。", "Ton amie a aussi vu le film ?"],
      ["リナ", "友達は「見たい」と言いました。", "Mon amie a dit qu'elle voulait le voir."]
    ],
    vocab: [
      ["思います", "おもいます", "penser"],
      ["言います", "いいます", "dire"],
      ["〜と思います", "〜とおもいます", "je pense que…"],
      ["〜と言いました", "〜といいました", "a dit : … (citation)"],
      ["質問", "しつもん", "la question"],
      ["答えます", "こたえます", "répondre"],
      ["面白い", "おもしろい", "intéressant, amusant"],
      ["意味", "いみ", "le sens"],
      ["絵", "え", "le tableau, le dessin"],
      ["歌", "うた", "la chanson"],
      ["本当", "ほんとう", "la vérité, vraiment"],
      ["大丈夫", "だいじょうぶ", "ça va, pas de problème"]
    ],
    grammar: [
      {
        t: "〜と思います : je pense que…",
        d: "Phrase + と思います exprime une opinion. Devant と, on utilise la forme neutre : 面白いと思います, 寒くないと思います.",
        ex: [
          ["この映画は面白いと思います。", "Je trouve ce film intéressant."],
          ["明日は寒くないと思います。", "Je pense qu'il ne fera pas froid demain."]
        ]
      },
      {
        t: "〜と思いますか : quel est votre avis ?",
        d: "La question en か porte sur l'opinion de l'interlocuteur.",
        ex: [
          ["日本語は難しいと思いますか。", "Trouvez-vous le japonais difficile ?"],
          ["この歌はいいと思いますか。", "Que pensez-vous de cette chanson ?"]
        ]
      },
      {
        t: "〜と言いました : rapporter des paroles",
        d: "On cite les mots entre 「」, suivis de と言いました.",
        ex: [
          ["リナさんは「見たい」と言いました。", "Lina a dit qu'elle voulait le voir."],
          ["田中さんは「大丈夫です」と言いました。", "M. Tanaka a dit : « Tout va bien »."]
        ]
      }
    ],
    quiz: [
      { q: "「日本語は面白いと思います» signifie :", choices: ["Je pense que le japonais est intéressant.", "Le japonais est difficile, je pense.", "Je veux étudier le japonais.", "M. Tanaka trouve le japonais intéressant."], a: 0, e: "Phrase + と思います = je pense que…." },
      { q: "«〜と言いました» permet de :", choices: ["demander la permission", "exprimer une condition", "remercier", "rapporter les paroles de quelqu'un"], a: 3, e: "「…」と言いました = il / elle a dit : …." },
      { q: "「明日は雨が降ると思います» signifie :", choices: ["Je pense qu'il va pleuvoir demain.", "Il va pleuvoir demain, c'est sûr.", "Il a plu aujourd'hui.", "S'il pleut demain, je resterai."], a: 0, e: "と思います = à mon avis." }
    ],
  },
  {
    n: 19,
    title: "Projets et séquences",
    goal: "Parler de ses intentions et ordonner ses actions : avant de, après avoir.",
    dialog: [
      ["田中", "来週の予定は何ですか。", "Quel est ton programme la semaine prochaine ?"],
      ["リナ", "友達がフランスから来ます。", "Une amie vient de France."],
      ["田中", "そうですか。空港へ行きますか。", "Ah bon. Tu vas à l'aéroport ?"],
      ["リナ", "はい。水曜日の朝、空港へ行くつもりです。", "Oui. Mercredi matin, je compte y aller."],
      ["田中", "友達は飛行機で来ますか。", "Ton amie vient en avion ?"],
      ["リナ", "はい、10時に着きます。", "Oui, elle arrive à 10 h."],
      ["田中", "お土産の準備もしましたか。", "Tu as aussi préparé les cadeaux ?"],
      ["リナ", "はい。友達が来る前に、部屋を掃除しました。洗濯もしました。", "Oui. Avant son arrivée, j'ai nettoyé ma chambre. J'ai aussi fait la lessive."]
    ],
    vocab: [
      ["〜つもりです", "〜つもりです", "avoir l'intention de"],
      ["〜前に", "〜まえに", "avant de"],
      ["〜後で", "〜あとで", "après avoir"],
      ["辞書", "じしょ", "le dictionnaire"],
      ["掃除", "そうじ", "le nettoyage"],
      ["洗濯", "せんたく", "la lessive"],
      ["予約", "よやく", "la réservation"],
      ["空港", "くうこう", "l'aéroport"],
      ["準備", "じゅんび", "la préparation"],
      ["飛行機", "ひこうき", "l'avion"],
      ["着きます", "つきます", "arriver"],
      ["お土産", "おみやげ", "le souvenir (cadeau)"]
    ],
    grammar: [
      {
        t: "〜つもりです : avoir l'intention de",
        d: "Forme du dictionnaire + つもりです : un projet déjà décidé. 行くつもりです = j'ai l'intention d'y aller.",
        ex: [
          ["明日、図書館で勉強するつもりです。", "Demain, je compte étudier à la bibliothèque."],
          ["来年、日本へ行くつもりです。", "L'année prochaine, je compte aller au Japon."]
        ]
      },
      {
        t: "〜前に : avant de",
        d: "Verbe à la forme du dictionnaire + 前に : 食べる前に = avant de manger.",
        ex: [
          ["食べる前に、手を洗います。", "Avant de manger, je me lave les mains."],
          ["寝る前に、日本語を読みます。", "Avant de dormir, je lis du japonais."]
        ]
      },
      {
        t: "〜後で : après avoir",
        d: "Forme た + 後で : 映画を見た後で = après avoir vu le film. Avec un nom : 授業の後で.",
        ex: [
          ["授業の後で、カフェへ行きます。", "Après le cours, je vais au café."],
          ["映画を見た後で、ご飯を食べましょう。", "Après le film, allons manger."]
        ]
      }
    ],
    quiz: [
      { q: "「〜つもりです» exprime :", choices: ["un souhait", "une possibilité", "une intention, un projet décidé", "une interdiction"], a: 2, e: "つもりです = avoir l'intention de." },
      { q: "「食べる前に、手を洗います» signifie :", choices: ["Je me lave les mains avant de manger.", "Je mange avant de me laver les mains.", "Je me lave les mains après manger.", "Je ne mange pas."], a: 0, e: "Forme du dictionnaire + 前に = avant de." },
      { q: "〜後で se forme avec :", choices: ["la forme て", "la forme ない", "la forme ます", "la forme た"], a: 3, e: "Forme た + 後で : 見た後で." }
    ],
  },
  {
    n: 20,
    title: "Relier ses idées",
    goal: "Relier ses phrases : donner une raison (から, ので), nuancer (が), et consolider les vingt leçons.",
    dialog: [
      ["田中", "京都の旅行はどうでしたか。", "Comment s'est passé le voyage à Kyoto ?"],
      ["リナ", "少し疲れましたが、とても楽しかったです。", "Je suis un peu fatiguée, mais c'était très agréable."],
      ["田中", "新幹線はどうでしたか。", "Et le Shinkansen ?"],
      ["リナ", "とても速かったです。電車より速いですから、便利でした。", "Très rapide. Plus rapide que le train, donc pratique."],
      ["田中", "京都は遠いですから、新幹線がいいですね。", "Kyoto est loin, alors le Shinkansen, c'est bien."],
      ["リナ", "はい。お土産もたくさん買いました。友達にあげます。", "Oui. J'ai aussi acheté beaucoup de souvenirs. Je vais en offrir à mes amis."],
      ["田中", "来年も日本語を勉強しますか。", "Tu étudieras aussi le japonais l'année prochaine ?"],
      ["リナ", "はい、勉強するつもりです。新しい言葉も覚えたいです。", "Oui, je compte continuer. Je veux aussi apprendre de nouveaux mots."]
    ],
    vocab: [
      ["〜から", "〜から", "parce que (raison)"],
      ["〜ので", "〜ので", "parce que (plus doux)"],
      ["〜が", "〜が", "mais (entre deux phrases)"],
      ["遠い", "とおい", "loin"],
      ["近い", "ちかい", "proche"],
      ["速い", "はやい", "rapide"],
      ["遅い", "おそい", "lent, tard"],
      ["疲れます", "つかれます", "être fatigué"],
      ["終わります", "おわります", "finir, se terminer"],
      ["覚えます", "おぼえます", "mémoriser, apprendre"],
      ["お正月", "おしょうがつ", "le Nouvel An"],
      ["言葉", "ことば", "le mot, la langue"]
    ],
    grammar: [
      {
        t: "〜から : parce que",
        d: "Phrase + から = la raison. Après un adjectif, on garde です : 忙しいですから, ou la forme neutre : 忙しいから.",
        ex: [
          ["忙しいですから、今日は行きません。", "Je suis occupé(e), donc je n'irai pas aujourd'hui."],
          ["安いから、買いました。", "C'était pas cher, alors j'ai acheté."]
        ]
      },
      {
        t: "〜ので : parce que (plus doux)",
        d: "ので s'emploie comme から, mais le ton est plus doux, plus poli. Adjectif い + ので : 遅いので.",
        ex: [
          ["遅いので、タクシーで行きます。", "C'est tard, alors je prends un taxi."],
          ["熱がありますので、今日は休みます。", "J'ai de la fièvre, donc je me repose aujourd'hui."]
        ]
      },
      {
        t: "〜が : mais",
        d: "Entre deux phrases, が = mais : 疲れましたが、楽しかったです. La deuxième phrase nuance la première.",
        ex: [
          ["高いですが、おいしいです。", "C'est cher, mais c'est bon."],
          ["少し疲れましたが、とても楽しかったです。", "Je suis un peu fatigué(e), mais c'était très agréable."]
        ]
      }
    ],
    quiz: [
      { q: "「忙しいですから、行きません» signifie :", choices: ["Je suis occupé, mais je n'irai pas.", "Je suis occupé, donc je n'irai pas.", "Je ne suis pas occupé, donc j'irai.", "Je suis occupé, alors j'irai."], a: 1, e: "から = parce que, donc (la raison vient d'abord)." },
      { q: "〜が entre deux phrases signifie :", choices: ["et", "parce que", "ou", "mais"], a: 3, e: "〜が = mais : 疲れましたが、楽しかったです." },
      { q: "「熱がありますので、休みます» signifie :", choices: ["J'ai de la fièvre, mais je travaille.", "Je me repose, puis j'ai de la fièvre.", "J'ai de la fièvre, donc je me repose.", "Si j'ai de la fièvre, je me repose."], a: 2, e: "ので = parce que, plus doux que から." }
    ],
  },
];