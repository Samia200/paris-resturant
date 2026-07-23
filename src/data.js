export const contact = {
  name: "Le Confidentiel",
  address: "6 rue Robert Estienne, 75008 Paris",
  phone: "01 53 76 37 38",
  phoneHref: "tel:+33153763738",
  whatsapp: "+33 6 58 08 08 18",
  whatsappHref:
    "https://wa.me/33658080818?text=Bonjour%20Le%20Confidentiel%2C%20je%20souhaite%20r%C3%A9server%20une%20table.",
  instagram: "https://www.instagram.com/le.confidentiel/",
  maps:
    "https://www.google.com/maps/search/?api=1&query=Le+Confidentiel+6+rue+Robert+Estienne+75008+Paris",
};

export const openingHours = [
  { days: "Lundi - jeudi", hours: "18h30 - 00h00" },
  { days: "Vendredi", hours: "18h30 - 02h00" },
  { days: "Samedi", hours: "12h00 - 02h00" },
  { days: "Dimanche", hours: "12h00 - 00h00" },
];

export const images = {
  hero: "/images/instagram/hero-steak.jpg",
  crispy: "/images/instagram/plate-crispy.jpg",
  croquette: "/images/instagram/croquette.jpg",
  dessert: "/images/instagram/dessert-chocolate.jpg",
  rice: "/images/instagram/rice.jpg",
  mocktail: "/images/instagram/mocktail-strawberry.jpg",
  signage: "/images/instagram/signage.jpg",
  burrata: "/images/instagram/burrata.jpg",
  pancake: "/images/instagram/pancake.jpg",
  skewers: "/images/instagram/skewers.jpg",
};

export const instagramPosts = [
  {
    src: images.hero,
    href: "https://www.instagram.com/p/DacwCq0jQDi/",
    alt: "Viande grillée, frites maison et sauces servies au Confidentiel",
    label: "À table",
  },
  {
    src: images.crispy,
    href: "https://www.instagram.com/reel/DbBUcxRMrjj/",
    alt: "Assiette généreuse publiée par Le Confidentiel",
    label: "En cuisine",
  },
  {
    src: images.croquette,
    href: "https://www.instagram.com/reel/DavS302sGD5/",
    alt: "Création salée et sauce onctueuse du Confidentiel",
    label: "Le geste",
  },
  {
    src: images.dessert,
    href: "https://www.instagram.com/p/Dacv0uiDYjJ/",
    alt: "Dessert au chocolat servi au Confidentiel",
    label: "Le chocolat",
  },
  {
    src: images.rice,
    href: "https://www.instagram.com/reel/DadRVtPsoYW/",
    alt: "Plat de riz épicé publié par Le Confidentiel",
    label: "À partager",
  },
  {
    src: images.mocktail,
    href: "https://www.instagram.com/p/DaDoOiXDZc2/",
    alt: "Cocktail sans alcool à la fraise du Confidentiel",
    label: "Le bar",
  },
  {
    src: images.signage,
    href: "https://www.instagram.com/reel/DZ5VE-XMo5q/",
    alt: "Enseigne du restaurant Le Confidentiel à Paris",
    label: "Paris VIII",
  },
  {
    src: images.burrata,
    href: "https://www.instagram.com/p/DZxmu6AjYdI/",
    alt: "Assiette fraîche publiée par Le Confidentiel",
    label: "Fraîcheur",
  },
  {
    src: images.pancake,
    href: "https://www.instagram.com/reel/DZnTkBcssUG/",
    alt: "Dessert dressé au Confidentiel",
    label: "Douceur",
  },
  {
    src: images.skewers,
    href: "https://www.instagram.com/p/DZflIRhDbJR/",
    alt: "Brochettes et accompagnements servis au Confidentiel",
    label: "La braise",
  },
];

export const signatureDishes = [
  {
    name: "Le Relais du Confidentiel",
    desc: "Émincé de faux-filet Black Angus, sauce secrète et frites maison.",
    price: "30 €",
  },
  {
    name: "Filet de bœuf",
    desc: "Jus de viande, sauce au poivre et purée maison.",
    price: "37 €",
  },
  {
    name: "Souris d’agneau fondante",
    desc: "Infusée au romarin, cuisson cinq heures et gratin dauphinois.",
    price: "29 €",
  },
  {
    name: "Mi-cuit chocolat Valrhona",
    desc: "Cœur coulant noisette et crème anglaise.",
    price: "13 €",
  },
];

export const menuSections = [
  {
    title: "Entrées",
    items: [
      [
        "Salade du Confidentiel",
        "Jeunes pousses, poulet frit, bacon de bœuf, tomates cerises et parmesan.",
        "17 €",
      ],
      [
        "La Burrata",
        "Burrata AOP, roquette, tomates cerises, pesto maison et balsamique.",
        "17 €",
      ],
      ["Tempura de crevettes", "Gambas panées et sauce maison piquante.", "17 €"],
      ["Foie gras de canard mi-cuit", "Du Sud-Ouest, chutney de figues.", "20 €"],
    ],
  },
  {
    title: "Plats",
    items: [
      ["Le tigre qui pleure", "Émincé de bœuf, sauce thaï et riz basmati.", "30 €"],
      [
        "Filet de bœuf",
        "Jus de viande, sauce au poivre et purée maison. Supplément Rossini 8 €.",
        "37 €",
      ],
      [
        "La souris d’agneau fondante",
        "Infusée au romarin, cuisson cinq heures et gratin dauphinois.",
        "29 €",
      ],
      [
        "Poulet croustillant à l’italienne",
        "Poulet farci au cheddar et blanc de dinde, sauce champignons.",
        "27 €",
      ],
      [
        "Hamburger gourmand du chef",
        "Black Angus, cheddar blanc mature, bacon de bœuf et frites maison.",
        "24 €",
      ],
    ],
  },
  {
    title: "Desserts",
    items: [
      ["Cheesecake fruits de la passion", "", "13 €"],
      ["Le fameux fraisier pistache", "", "15 €"],
      ["Mi-cuit chocolat Valrhona", "Cœur coulant noisette et crème anglaise.", "13 €"],
      ["Tiramisu à la mangue fraîche", "", "15 €"],
    ],
  },
  {
    title: "Formules & boissons",
    items: [
      [
        "Entrée + plat + dessert",
        "Du dimanche au jeudi inclus, uniquement sur les produits signalés.",
        "45 €",
      ],
      [
        "Menu enfant",
        "Poulet ou steak haché, frites maison et jus de fruits.",
        "20 €",
      ],
      [
        "Cocktails sans alcool",
        "Virgin colada, Red Sour, Pink Lady ou Le Confidentiel.",
        "10 - 12 €",
      ],
    ],
  },
];

export const experiences = [
  ["Dîner romantique", "Une lumière douce et une table intime pour prendre son temps."],
  ["Repas en famille", "Un cadre chaleureux pour se retrouver autour d’une cuisine généreuse."],
  ["Dîner professionnel", "Une adresse discrète à quelques pas des Champs-Élysées."],
  ["Célébration privée", "Anniversaires et moments marquants préparés avec attention."],
];
