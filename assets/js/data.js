/* ÉPOQUE — catalogue */
const EPOQUE_DATA = {
  watches: [
    {
      id: "omega-speedmaster-145012-67",
      brand: "Omega",
      model: "Speedmaster Professional",
      reference: "145.012-67",
      year: 1967,
      era: "vintage",
      price: 27500,
      movement: "Calibre 321, remontage manuel",
      caseSize: "42 mm, acier",
      dial: "Cadran noir pas-de-vis, compteurs creusés, logo appliqué",
      headline: "Le dernier souffle du calibre 321",
      description:
        "Ultime référence à abriter le légendaire calibre 321, celle-là même qui accompagnera les missions Apollo. Le cadran « step » a pris cette teinte anthracite profonde que seule confère une vie entière passée à mesurer le temps des autres. Les poussoirs répondent avec cette fermeté sèche, presque militaire, qui distingue les chronographes Lemania de cette époque.",
      provenance:
        "Exemplaire à lunette DON d’origine, extract of the archives, révision complète par un atelier indépendant en 2025.",
      image: "assets/img/omega-speedmaster.jpg",
      altImage: "assets/img/amb-nato.jpg",
      collection: "la-seconde-disputee"
    },
    {
      id: "rolex-datejust-16013",
      brand: "Rolex",
      model: "Datejust",
      reference: "16013",
      year: 1985,
      era: "vintage",
      price: 7400,
      movement: "Calibre 3035, automatique, certifié chronomètre",
      caseSize: "36 mm, acier et or jaune Rolesor",
      dial: "Cadran argenté, index bâtons or, guichet date à 3 heures",
      headline: "Le quotidien élevé au rang d’institution",
      description:
        "Aucune montre n’a accompagné davantage de signatures, de poignées de main et de premières fois que la Datejust. Cet exemplaire Rolesor des années quatre-vingt marie lunette cannelée en or, cadran argenté soyeux et bracelet patiné par l’usage juste ce qu’il faut. La date y saute à minuit précise — un raffinement que Rolex fut la première à offrir, et que personne n’a fait mieux depuis.",
      provenance:
        "Ensemble cohérent et carrure pleine, révision 2024 chez un horloger agréé, écrin d’époque.",
      image: "assets/img/rolex-gmt.jpg",
      altImage: "assets/img/amb-outdoor.jpg",
      collection: "outils-devenus-icones"
    },
    {
      id: "patek-philippe-calatrava-570",
      brand: "Patek Philippe",
      model: "Calatrava",
      reference: "570",
      year: 1955,
      era: "vintage",
      price: 32000,
      movement: "Calibre 27 SC, remontage manuel",
      caseSize: "35,5 mm, or jaune",
      dial: "Cadran argenté deux tons, index bâtons appliqués, petite seconde",
      headline: "Le grand format du classicisme genevois",
      description:
        "La référence 570 est la Calatrava des connaisseurs : le dessin Bauhaus de la 96 porté à un diamètre de 35,5 mm, audacieux pour les années cinquante, parfaitement contemporain aujourd’hui. Le cadran deux tons capte la lumière en strates concentriques, et le calibre 27 SC se remonte avec une onctuosité que peu de mouvements ont jamais égalée.",
      provenance:
        "Cadran d’origine non restauré, poinçons nets, extrait des registres confirmant la livraison en 1955.",
      image: "assets/img/patek-calatrava.jpg",
      altImage: "assets/img/patek-alt.jpg",
      collection: "geometries-silencieuses"
    },
    {
      id: "cartier-santos-dumont-wssa0032",
      brand: "Cartier",
      model: "Santos-Dumont Grand Modèle",
      reference: "WSSA0032",
      year: 2020,
      era: "contemporaine",
      price: 4600,
      movement: "Calibre 430 MC, remontage manuel, extra-plat",
      caseSize: "46,6 × 33,9 mm, acier",
      dial: "Cadran argenté satiné, chiffres romains, aiguilles glaive bleuies",
      headline: "La première montre de pilote n’a pas pris une ride",
      description:
        "Dessinée en 1904 pour qu’Alberto Santos-Dumont puisse lire l’heure sans lâcher les commandes de son aéroplane, la Santos est la première montre-bracelet d’homme de l’histoire. Cette réédition conserve les vis apparentes de la lunette et les proportions exactes du dessin original, animée par un calibre extra-plat à remontage manuel que l’on ne réveille qu’une fois la semaine.",
      provenance:
        "Ensemble complet 2020, bracelet alligator noir d’origine, boucle ardillon acier.",
      image: "assets/img/cartier-tank.jpg",
      altImage: "assets/img/cartier-alt.jpg",
      collection: "geometries-silencieuses"
    },
    {
      id: "zenith-el-primero-a386",
      brand: "Zenith",
      model: "El Primero A386",
      reference: "A386",
      year: 1969,
      era: "vintage",
      price: 52000,
      movement: "Calibre 3019 PHC El Primero, automatique haute fréquence",
      caseSize: "38 mm, acier",
      dial: "Cadran argenté tricompax, compteurs gris, bleu et anthracite superposés",
      headline: "1969, l’année où le chronographe s’accéléra",
      description:
        "Première montre-bracelet à chronographe automatique haute fréquence, l’A386 bat à 36 000 alternances quand ses contemporaines se contentent de la moitié. Ses trois compteurs entrelacés, gris, bleu et anthracite, composent l’un des cadrans les plus immédiatement reconnaissables du XXe siècle. La trotteuse y glisse plus qu’elle ne saute — on jurerait du temps liquide.",
      provenance:
        "Exemplaire de première série, pompes de poussoirs d’origine, certifié par les archives Zenith au Locle.",
      image: "assets/img/zenith-el-primero.jpg",
      altImage: "assets/img/vintage-hero.jpg",
      collection: "la-seconde-disputee"
    },
    {
      id: "audemars-piguet-royal-oak-15202st",
      brand: "Audemars Piguet",
      model: "Royal Oak « Jumbo » Extra-Thin",
      reference: "15202BA.OO.1240BA.01",
      year: 2019,
      era: "contemporaine",
      price: 96000,
      movement: "Calibre 2121, automatique extra-plat",
      caseSize: "39 mm, or jaune",
      dial: "Cadran champagne « Grande Tapisserie », petite signature à 6 heures",
      headline: "Genta en habit d’or, proportions de 1972",
      description:
        "Dernière incarnation fidèle du dessin de Gérald Genta avant l’arrêt de la référence en 2021, la 15202 reprend les proportions exactes de la 5402 de 1972 — 39 mm, 8,1 mm d’épaisseur, lunette octogonale à huit vis polies. Dans sa déclinaison en or jaune, le motif « Grande Tapisserie » champagne accroche la lumière comme une façade au couchant, et le calibre 2121, dérivé du mythique JLC 920, anime l’ensemble avec une discrétion d’horloger de cour.",
      provenance:
        "Full set, acheté neuf en 2019, état proche du neuf, scellé d’usine conservé sur le fond.",
      image: "assets/img/ap-royal-oak.jpg",
      altImage: "assets/img/ap-alt.jpg",
      collection: "outils-devenus-icones"
    },
    {
      id: "grand-seiko-snowflake-sbga211",
      brand: "Grand Seiko",
      model: "Snowflake",
      reference: "SBGA211",
      year: 2021,
      era: "contemporaine",
      price: 5200,
      movement: "Calibre 9R65 Spring Drive, réserve de marche 72 heures",
      caseSize: "41 mm, titane",
      dial: "Cadran blanc texturé évoquant la neige fraîche de Shinshu",
      headline: "La neige de Shinshu arrêtée sous saphir",
      description:
        "Le cadran de la Snowflake n’imite pas la neige : il la convoque, avec ce relief irrégulier que les artisans de l’atelier de Shiojiri obtiennent par frappes successives. La seconde Spring Drive y glisse sans le moindre saut, seul balayage parfaitement continu de l’horlogerie contemporaine. Le titane poli au zaratsu rend la pièce presque immatérielle au poignet.",
      provenance:
        "Ensemble complet avec garantie internationale, monté sur alligator bleu nuit, bracelet titane d’origine fourni.",
      image: "assets/img/grand-seiko.jpg",
      altImage: "assets/img/amb-snow.jpg",
      collection: "geometries-silencieuses"
    },
    {
      id: "tudor-black-bay-58-79030n",
      brand: "Tudor",
      model: "Black Bay Fifty-Eight",
      reference: "79030N",
      year: 2020,
      era: "contemporaine",
      price: 3450,
      movement: "Calibre de manufacture MT5402, automatique, certifié COSC",
      caseSize: "39 mm, acier",
      dial: "Cadran noir bombé, index dorés « gilt », aiguille snowflake",
      headline: "La plongeuse de 1958 réincarnée sans nostalgie",
      description:
        "En ramenant la montre de plongée à 39 mm et à des cornes fuselées, la Fifty-Eight retrouve les proportions de la référence 7924 « Big Crown » de 1958 sans jamais tomber dans le pastiche. Les accents dorés sur fond noir évoquent les cadrans gilt d’époque, mais le calibre MT5402 et ses 70 heures de réserve appartiennent résolument au présent.",
      provenance:
        "Exemplaire 2020 complet, révisé en garantie, bracelet riveté et nato d’origine.",
      image: "assets/img/tudor-bb58.jpg",
      altImage: "assets/img/tudor-alt.jpg",
      collection: "outils-devenus-icones"
    },
    {
      id: "jaeger-lecoultre-club-e2351",
      brand: "Jaeger-LeCoultre",
      model: "Club Automatic",
      reference: "E2 351",
      year: 1972,
      era: "vintage",
      price: 3900,
      movement: "Calibre AS 1916, automatique",
      caseSize: "37 mm, acier, boîtier coussin",
      dial: "Cadran anthracite soleillé, date à 3 heures, index appliqués",
      headline: "Le charme décontracté des seventies genevoises",
      description:
        "Boîtier coussin, cadran anthracite, allure de week-end sur la Riviera : le Club est la Jaeger-LeCoultre que l’on porte sans y penser — et que l’on finit par ne plus quitter. Production confidentielle des années soixante-dix, il offre la signature de la Grande Maison avec ce supplément d’âme qu’ont les montres dessinées sans peur de plaire.",
      provenance:
        "État d’origine remarquable, bracelet tropic orange dans l’esprit d’époque, révision 2025.",
      image: "assets/img/jlc-reverso.jpg",
      altImage: "assets/img/jlc-alt.jpg",
      collection: "geometries-silencieuses"
    }
  ],
  collections: [
    {
      slug: "la-seconde-disputee",
      titre: "La Seconde disputée",
      sousTitre:
        "Chronographes nés sur les circuits et dans la course à la Lune, quand mesurer l’instant était une affaire d’honneur.",
      image: "assets/img/amb-laco.jpg"
    },
    {
      slug: "outils-devenus-icones",
      titre: "Outils devenus icônes",
      sousTitre:
        "Plongeuses, GMT et sportives d’acier — des instruments dessinés pour servir, que le temps a élevés au rang d’objets de désir.",
      image: "assets/img/amb-bw-diver.jpg"
    },
    {
      slug: "geometries-silencieuses",
      titre: "Géométries silencieuses",
      sousTitre:
        "Rectangles Art déco, ronds parfaits et cadrans de neige : l’élégance qui ne hausse jamais le ton.",
      image: "assets/img/cartier-alt.jpg"
    }
  ]
};
