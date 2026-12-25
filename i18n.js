/* Digitixx — single content source for the whole site.
   Every user-facing string lives here, per language. app.js renders the page
   from this object, so switching language updates everything at once.
   To change a description: edit it in this file, in every language. */
window.I18N = {
  en: {
    meta: {
      title: "Digitixx — Minimalist digital wall art",
      description: "Three collections of minimalist wall art prints — moon, nebula and forest — with four prints in each. 300 dpi PDFs and JPGs, US sizes and A4/A3. Instant digital download.",
      ogTitle: "Digitixx — Minimalist digital wall art",
      ogDescription: "Three collections, four prints each: a pastel moon, a violet nebula and a quiet forest. 300 dpi, US and A-series, instant download."
    },
    banner: "Six collections are live — four prints in each, plus a five-print wildlife set. The Calm Wall bundle has the first twelve.",
    brandTagline: "Digital wall art",
    nav: { collections: "Collections", sizes: "Sizes", how: "How it works" },
    hero: {
      eyebrow: "Digital prints · 4 or 5 per collection · 300 dpi",
      title: "Wall art that makes a room slower.",
      lead: "Six collections — a moon, a nebula, a forest, flowers, a wedding dress and a wildlife series — with four prints in each, plus five wildlife prints. Made for bedrooms, offices and living rooms. Download, print, frame.",
      shop: "Shop the collections",
      sizes: "See sizes",
      note: "Instant digital download. Personal use only. No physical item is shipped.",
      imageAlt: "Twelve minimalist prints hanging together on a wall",
      imageNote: "The Calm Wall: 3 collections, 12 prints."
    },
    collections: {
      eyebrow: "Collections",
      title: "Six collections",
      intro: "Four or five prints in each. Pick one collection, the twelve-print bundle, or the wildlife set. Every file is 300 dpi, with no text, signature or frame."
    },
    products: {
      "moon-mountain": {
        name: "Moon & Mountain",
        description: "Four quiet moon-and-mountain prints: a full moon among the stars, a close lunar surface, a moon above a mountain landscape and a peak at twilight. For a bedroom or reading nook.",
        alts: ["Full moon and stars", "Lunar surface", "Moon above a mountain landscape", "Mountain peak at twilight"],
        price: { eur: "8,99 €", xof: "5 500 XOF" },
        count: "4 prints",
        buyInternational: "Buy international",
        buyLocal: "Benin / AOF"
      },
      "violet-nebula": {
        name: "Violet Nebula",
        description: "Four cosmic prints: a gas giant with rings, a nebula of gas and stars, a planet in deep space and a dark deep-sky field. A small piece of cosmos for a living room or office.",
        alts: ["Gas giant with rings", "Nebula gas clouds and stars", "Planet in deep space", "Dark deep-sky field"],
        price: { eur: "6,99 €", xof: "4 500 XOF" },
        count: "4 prints",
        buyInternational: "Buy international",
        buyLocal: "Benin / AOF"
      },
      "wet-forest": {
        name: "Wet Forest",
        description: "Four calm forest prints: a boreal forest in autumn, a forest during blue hour, a spruce forest at dawn and sunlight illuminating ferns. A quiet green corner for a living room, office or bedroom.",
        alts: ["Boreal forest in autumn", "Forest during blue hour", "Spruce forest at dawn", "Sunlight illuminating ferns"],
        price: { eur: "14,99 €", xof: "9 000 XOF" },
        count: "4 prints",
        buyInternational: "Buy international",
        buyLocal: "Benin / AOF"
      },
      "calm-wall-collection": {
        name: "The Calm Wall",
        description: "Twelve prints from the first three collections: Moon & Mountain (4), Violet Nebula (4) and Wet Forest (4). One wall, three moods, a whole room.",
        alts: ["Twelve prints from the three collections shown together"],
        price: { eur: "24,99 €", xof: "15 000 XOF" },
        badge: "Best value",
        count: "12 prints",
        save: "Save vs. singles",
        buyBundle: "Buy the bundle",
        buyLocal: "Benin / AOF"
      },

      "wild-life": {
        name: "Wild Life",
        description: "Five wildlife prints: a bird in an evening sky, a deer in a forest, an elephant in the savanna, a lion portrait and a sea turtle surfacing. Calm, detailed images with one clear subject, for a bedroom, an office or a nature corner.",
        alts: ["Bird in the evening sky", "Deer in the forest", "Elephant in the savanna", "Lion portrait", "Sea turtle surfacing"],
        price: { eur: "11,99 €", xof: "7 000 XOF" },
        count: "5 prints",
        buyInternational: "Buy international",
        buyLocal: "Benin / AOF"
      },
      "wedding-dress": {
        name: "The Wedding Dress",
        description: "Four wedding-dress artworks: gowns I to IV in an ivory and champagne palette. Calm, editorial illustrations with a clear subject, for a bedroom, an office or a bridal corner.",
        alts: ["Wedding dress 01", "Wedding dress 02", "Wedding dress 03", "Wedding dress 04"],
        price: { eur: "9,99 €", xof: "5 500 XOF" },
        count: "4 prints",
        buyInternational: "Buy international",
        buyLocal: "Benin / AOF"
      },
      "flowers": {
        name: "Flowers",
        description: "Four flower artworks: a blooming peony macro, a cherry branch against the twilight sky, red tulips in grass and sunflowers in a field. Bright, calm pieces for a living room, office or bedroom.",
        alts: ["Blooming peony", "Cherry branch at twilight", "Red tulips in grass", "Sunflowers in a field"],
        price: { eur: "9,99 €", xof: "5 500 XOF" },
        count: "4 prints",
        buyInternational: "Buy international",
        buyLocal: "Benin / AOF"
      },
    },
    sizes: {
      eyebrow: "Sizes & files",
      title: "Every print, five sizes.",
      intro: "Each print in a collection includes PDFs for 8x10, 11x14, 16x20, A4 and A3 at 300 dpi, plus a JPG for digital use. The art keeps a 4:5 proportion; A4/A3 PDFs include white margins.",
      th: { size: "Size", use: "Use case", aspect: "Aspect" },
      rows: [
        ["8x10 in", "Small prints, desks, galleries", "4:5"],
        ["11x14 in", "Standard framed prints", "~8:11"],
        ["16x20 in", "Large walls, sofas, beds", "4:5"],
        ["A4", "Europe / A-series frames", "1:1.414"],
        ["A3", "Large Europe / A-series frames", "1:1.414"]
      ],
      note: "Print at 100% / actual size. Do not use “fit to page” if you need the exact printed size; check your printer margins."
    },
    how: {
      eyebrow: "How it works",
      title: "How it works",
      intro: "Digital download. No shipping, no inventory.",
      steps: [
        { title: "Choose a collection", text: "Pick one collection of four or five prints, the twelve-print bundle, or the wildlife set. Choose US or A-series sizes inside the files." },
        { title: "Pay", text: "International: card / PayPal through Whop. Benin / AOF: mobile money or card through FedaPay." },
        { title: "Download", text: "International checkout: instant access. Local checkout: we send the download link by email or WhatsApp within a few hours (usually minutes)." }
      ],
      noteTitle: "What’s included:",
      note: "Each print comes as PDF 8x10, 11x14, 16x20, A4 and A3 at 300 dpi, plus a JPG 3000x3750. A collection has four prints, the wildlife set five, the bundle twelve. Personal, non-commercial use only. Files are not resalable or redistributable."
    },
    footer: {
      tagline: "Digital wall art. © 2026. All rights reserved.",
      collections: "Collections",
      sizes: "Sizes",
      license: "Personal use license.",
      contact: "Contact:"
    },
    region: {
      international: "international (US/Europe)",
      local: "Benin / West Africa"
    },
    mail: {
      subject: "Order {name} — {region}",
      greeting: "Hello,",
      line1: "I would like to purchase: {name}",
      line2: "Region: {region}",
      line3: "Please confirm payment and the download link."
    }
  },

  fr: {
    meta: {
      title: "Digitixx — Art mural numérique minimaliste",
      description: "Trois collections d’affiches murales minimalistes — lune, nébuleuse et forêt — avec quatre impressions par collection. PDFs 300 dpi et JPG, tailles US et A4/A3. Téléchargement immédiat.",
      ogTitle: "Digitixx — Art mural numérique minimaliste",
      ogDescription: "Trois collections, quatre impressions chacune : une lune pastel, une nébuleuse violette et une forêt tranquille. 300 dpi, tailles US et A, téléchargement immédiat."
    },
    banner: "Six collections en ligne — quatre impressions chacune, plus une série de cinq impressions faune sauvage. Le bundle Le Mur Calme contient les douze premières.",
    brandTagline: "Art mural numérique",
    nav: { collections: "Collections", sizes: "Tailles", how: "Comment ça marche" },
    hero: {
      eyebrow: "Impressions numériques · 4 ou 5 par collection · 300 dpi",
      title: "Des affiches qui rendent une pièce plus calme.",
      lead: "Six collections — une lune, une nébuleuse, une forêt, des fleurs, une robe de mariage et une série faune sauvage — avec quatre impressions chacune, plus cinq impressions de faune. Pour les chambres, les bureaux et les séjours. Téléchargez, imprimez, encadrez.",
      shop: "Voir les collections",
      sizes: "Voir les tailles",
      note: "Téléchargement immédiat. Usage personnel uniquement. Aucun objet physique n’est expédié.",
      imageAlt: "Douze impressions minimalistes accrochées ensemble",
      imageNote: "Le Mur Calme : 3 collections, 12 impressions."
    },
    collections: {
      eyebrow: "Collections",
      title: "Six collections",
      intro: "Quatre ou cinq impressions par collection. Choisissez une collection, le bundle de douze ou la série faune sauvage. Tous les fichiers sont en 300 dpi, sans texte, signature ni cadre."
    },
    products: {
      "moon-mountain": {
        name: "Lune sur la Montagne",
        description: "Quatre affiches tranquilles lune et montagne : une pleine lune parmi les étoiles, une surface lunaire au rapproché, une lune au-dessus d’un paysage montagneux et une cime au crépuscule. Pour une chambre ou un coin lecture.",
        alts: ["Pleine lune et étoiles", "Surface lunaire", "Lune au-dessus d’un paysage montagneux", "Cime au crépuscule"],
        price: { eur: "8,99 €", xof: "5 500 XOF" },
        count: "4 impressions",
        buyInternational: "Acheter international",
        buyLocal: "Bénin / AOF"
      },
      "violet-nebula": {
        name: "Nebuleuse Violette",
        description: "Quatre impressions cosmiques : un géant gazeux avec anneaux, une nébuleuse de gaz et d’étoiles, une planète dans l’espace profond et un champ sombre de fond univers. Un petit morceau de cosmos pour le salon ou le bureau.",
        alts: ["Géante gazeux avec anneaux", "Nébuleuse de gaz et d’étoiles", "Planète dans l’espace profond", "Champ sombre de fond univers"],
        price: { eur: "6,99 €", xof: "4 500 XOF" },
        count: "4 impressions",
        buyInternational: "Acheter international",
        buyLocal: "Bénin / AOF"
      },
      "wet-forest": {
        name: "Forêt Humide",
        description: "Quatre affiches de forêt calme : une forêt boréale en automne, une forêt à l’heure bleue, une forêt d’épicéa à l’aube et un soleil illuminant les fougères. Un coin vert tranquille pour le salon, le bureau ou la chambre.",
        alts: ["Forêt boréale en automne", "Forêt à l’heure bleue", "Forêt d’épicéa à l’aube", "Soleil illuminant les fougères"],
        price: { eur: "14,99 €", xof: "9 000 XOF" },
        count: "4 impressions",
        buyInternational: "Acheter international",
        buyLocal: "Bénin / AOF"
      },
      "calm-wall-collection": {
        name: "Le Mur Calme",
        description: "Douze impressions des trois premières collections : Lune sur la Montagne (4), Nebuleuse Violette (4) et Forêt Humide (4). Un mur, trois ambiances, une pièce entière.",
        alts: ["Les douze impressions des trois collections accrochées ensemble"],
        price: { eur: "24,99 €", xof: "15 000 XOF" },
        badge: "La meilleure valeur",
        count: "12 impressions",
        save: "Économie vs. unités",
        buyBundle: "Acheter le bundle",
        buyLocal: "Bénin / AOF"
      },

      "wild-life": {
        name: "La vie sauvage",
        description: "Cinq impressions de faune sauvage : un oiseau dans un ciel du soir, un cerf dans une forêt, un éléphant en savane, un portrait de lion et une tortue marine. Des images calmes et détaillées, à un sujet clair, pour une chambre, un bureau ou un coin nature.",
        alts: ["Oiseau dans un ciel du soir", "Cerf dans une forêt", "Éléphant en savane", "Portrait de lion", "Tortue marine"],
        price: { eur: "11,99 €", xof: "7 000 XOF" },
        count: "5 impressions",
        buyInternational: "Acheter international",
        buyLocal: "Bénin / AOF"
      },
      "wedding-dress": {
        name: "La Robe de Mariage",
        description: "Quatre artworks de robe de mariage : robes I à IV dans une palette ivoire et champagne. Des illustrations éditoriales calmes et détaillées, pour une chambre, un bureau ou un coin mariage.",
        alts: ["Robe de mariage 01", "Robe de mariage 02", "Robe de mariage 03", "Robe de mariage 04"],
        price: { eur: "9,99 €", xof: "5 500 XOF" },
        count: "4 impressions",
        buyInternational: "Acheter international",
        buyLocal: "Bénin / AOF"
      },
      "flowers": {
        name: "Fleurs",
        description: "Quatre artworks floraux : un macro de péonie en fleur, une branche de cerisier contre le ciel du crépuscule, des tulipes rouges dans l’herbe et des tournesols en champ. Des pièces vives et calmes pour le salon, le bureau ou la chambre.",
        alts: ["Péonie en fleur", "Branche de cerisier au crépuscule", "Tulipes rouges dans l’herbe", "Tournesols en champ"],
        price: { eur: "9,99 €", xof: "5 500 XOF" },
        count: "4 impressions",
        buyInternational: "Acheter international",
        buyLocal: "Bénin / AOF"
      },
    },
    sizes: {
      eyebrow: "Tailles & fichiers",
      title: "Chaque impression, cinq tailles.",
      intro: "Chaque impression d’une collection inclut des PDF 8x10, 11x14, 16x20, A4 et A3 en 300 dpi, plus un JPG pour un usage numérique. L’image garde un ratio 4:5 ; les PDF A4/A3 incluent des marges blanches.",
      th: { size: "Taille", use: "Usage", aspect: "Ratio" },
      rows: [
        ["8x10 po", "Petites impressions, bureaux, galeries", "4:5"],
        ["11x14 po", "Impressions encadrées standard", "~8:11"],
        ["16x20 po", "Grands murs, canapés, lits", "4:5"],
        ["A4", "Cadres Europe / série A", "1:1.414"],
        ["A3", "Grands cadres Europe / série A", "1:1.414"]
      ],
      note: "Imprimez à 100 % / taille réelle. N’utilisez pas « ajuster à la page » si vous voulez la taille exacte ; vérifiez les marges de votre imprimante."
    },
    how: {
      eyebrow: "Comment ça marche",
      title: "Comment ça marche",
      intro: "Téléchargement numérique. Aucune livraison, aucun stock.",
      steps: [
        { title: "Choisissez une collection", text: "Une collection de quatre ou cinq impressions, le bundle de douze ou la série faune sauvage. Choisissez les tailles US ou A dans les fichiers." },
        { title: "Payez", text: "International : carte / PayPal via Whop. Bénin / AOF : mobile money ou carte via FedaPay." },
        { title: "Téléchargez", text: "Paiement international : accès immédiat. Paiement local : nous envoyons le lien par email ou WhatsApp dans les heures qui suivent (souvent en minutes)." }
      ],
      noteTitle: "Ce qui est inclus :",
      note: "Chaque impression est fournie en PDF 8x10, 11x14, 16x20, A4 et A3 en 300 dpi, plus un JPG 3000x3750. Une collection contient quatre impressions, la série faune sauvage cinq, le bundle, douze. Usage personnel et non commercial uniquement. Les fichiers ne peuvent ni être revendus ni être redistribués."
    },
    footer: {
      tagline: "Art mural numérique. © 2026. Tous droits réservés.",
      collections: "Collections",
      sizes: "Tailles",
      license: "Licence d’usage personnel.",
      contact: "Contact :"
    },
    region: {
      international: "international (UE/États-Unis)",
      local: "Bénin / Afrique de l’Ouest"
    },
    mail: {
      subject: "Commande {name} — {region}",
      greeting: "Bonjour,",
      line1: "Je souhaite acquérir : {name}",
      line2: "Zone : {region}",
      line3: "Merci de me confirmer le paiement et le lien de téléchargement."
    }
  },

  es: {
    meta: {
      title: "Digitixx — Arte mural digital minimalista",
      description: "Tres colecciones de estampas murales minimalistas — luna, nebulosa y bosque — con cuatro estampas cada una. PDF 300 dpi y JPG, tamaños US y A4/A3. Descarga inmediata.",
      ogTitle: "Digitixx — Arte mural digital minimalista",
      ogDescription: "Tres colecciones, cuatro estampas cada una: una luna pastel, una nebulosa violeta y un bosque tranquilo. 300 dpi, tamaños US y A, descarga inmediata."
    },
    banner: "Six colecciones en línea — cuatro estampas cada una, más un set de cinco estampas de fauna silvestre. El pack The Calm Wall incluye las doce primeras.",
    brandTagline: "Arte mural digital",
    nav: { collections: "Colecciones", sizes: "Tamaños", how: "Cómo funciona" },
    hero: {
      eyebrow: "Estampas digitales · 4 o 5 por colección · 300 dpi",
      title: "Arte mural que hace más lenta una habitación.",
      lead: "Six colecciones — una luna, una nebulosa, un bosque, flores, un vestido de novia y una serie de fauna silvestre — con cuatro estampas cada una, más cinco estampas de fauna. Para dormitorios, escritorios y salones. Descarga, imprime, enmarca.",
      shop: "Ver las colecciones",
      sizes: "Ver tamaños",
      note: "Descarga inmediata. Uso personal único. No se envía ningún objeto físico.",
      imageAlt: "Doce estampas minimalistas colgadas juntas en una pared",
      imageNote: "The Calm Wall: 3 colecciones, 12 estampas."
    },
    collections: {
      eyebrow: "Colecciones",
      title: "Six colecciones",
      intro: "Cuatro o cinco estampas por colección. Elige una colección, el pack de doce o el set de fauna. Todos los archivos son 300 dpi, sin texto, firma ni marco."
    },
    products: {
      "moon-mountain": {
        name: "Luna y Montaña",
        description: "Cuatro estampas tranquilas de luna y montaña: una luna llena entre estrellas, una superficie lunar de cerca, una luna sobre un paisaje montañoso y una cumbre al atardecer. Para un dormitorio o un rincón de lectura.",
        alts: ["Luna llena y estrellas", "Superficie lunar", "Luna sobre un paisaje montañoso", "Cumbre al atardecer"],
        price: { eur: "8,99 €", xof: "5 500 XOF" },
        count: "4 estampas",
        buyInternational: "Comprar internacional",
        buyLocal: "Benin / UEMOA"
      },
      "violet-nebula": {
        name: "Nebulosa Violeta",
        description: "Cuatro estampas cósmicas: un gigante gaseoso con anillos, una nebulosa de gas y estrellas, un planeta en el espacio profundo y un campo oscuro de fondo celeste. Un pequeño pedazo de cosmos para un salón o un escritorio.",
        alts: ["Gigante gaseoso con anillos", "Nebulosa de gas y estrellas", "Planeta en el espacio profundo", "Campo oscuro de fondo celeste"],
        price: { eur: "6,99 €", xof: "4 500 XOF" },
        count: "4 estampas",
        buyInternational: "Comprar internacional",
        buyLocal: "Benin / UEMOA"
      },
      "wet-forest": {
        name: "Bosque Húmedo",
        description: "Cuatro estampas de bosque tranquilo: un bosque boreal en otoño, un bosque a la hora azul, un bosque de abetos al amanecer y la luz del sol iluminando helechos. Un rincón verde tranquilo para un salón, un escritorio o un dormitorio.",
        alts: ["Bosque boreal en otoño", "Bosque a la hora azul", "Bosque de abetos al amanecer", "Sol iluminando helechos"],
        price: { eur: "14,99 €", xof: "9 000 XOF" },
        count: "4 estampas",
        buyInternational: "Comprar internacional",
        buyLocal: "Benin / UEMOA"
      },
      "calm-wall-collection": {
        name: "La Pared Calma",
        description: "Doce estampas de las tres primeras colecciones: Luna y Montaña (4), Nebulosa Violeta (4) y Bosque Húmedo (4). Una pared, tres atmósferas, una habitación entera.",
        alts: ["Las doce estampas de las tres colecciones colgadas juntas"],
        price: { eur: "24,99 €", xof: "15 000 XOF" },
        badge: "La mejor relación calidad-precio",
        count: "12 estampas",
        save: "Ahorro frente a por separado",
        buyBundle: "Comprar el pack",
        buyLocal: "Benin / UEMOA"
      },

      "wild-life": {
        name: "La vida silvestre",
        description: "Cinco estampas de fauna silvestre: una ave en el cielo del atardecer, un ciervo en un bosque, un elefante en la sabana, un retrato de león y una tortuga marina. Estampas tranquilas y detalladas, con un tema claro, para un dormitorio, un escritorio o un rincón natural.",
        alts: ["Ave en el cielo del atardecer", "Ciervo en un bosque", "Elefante en la sabana", "Retrato de león", "Tortuga marina"],
        price: { eur: "11,99 €", xof: "7 000 XOF" },
        count: "5 estampas",
        buyInternational: "Comprar internacional",
        buyLocal: "Benin / UEMOA"
      },
      "wedding-dress": {
        name: "El Vestido de Novia",
        description: "Cuatro ilustraciones de vestido de novia: vestidos I a IV en una paleta de huevo y champán. Ilustraciones editoriales tranquilas y detalladas, para un dormitorio, un escritorio o un rincón de boda.",
        alts: ["Vestido de novia 01", "Vestido de novia 02", "Vestido de novia 03", "Vestido de novia 04"],
        price: { eur: "9,99 €", xof: "5 500 XOF" },
        count: "4 estampas",
        buyInternational: "Comprar internacional",
        buyLocal: "Benin / UEMOA"
      },
      "flowers": {
        name: "Flores",
        description: "Cuatro ilustraciones florales: un macro de peonía en flor, una rama de cerezo contra el cielo del atardecer, tulipanes rojos en el césped y girasoles en un campo. Piezas vivas y serenas para un salón, un escritorio o un dormitorio.",
        alts: ["Peonía en flor", "Rama de cerezo al atardecer", "Tulipanes rojos en el césped", "Girasoles en un campo"],
        price: { eur: "9,99 €", xof: "5 500 XOF" },
        count: "4 estampas",
        buyInternational: "Comprar internacional",
        buyLocal: "Benin / UEMOA"
      },
    },
    sizes: {
      eyebrow: "Tamaños y archivos",
      title: "Cada estampa, cinco tamaños.",
      intro: "Cada estampa de una colección incluye PDF de 8x10, 11x14, 16x20, A4 y A3 a 300 dpi, más un JPG para uso digital. El arte mantiene una proporción 4:5; los PDF A4/A3 incluyen márgenes blancos.",
      th: { size: "Tamaño", use: "Uso", aspect: "Proporción" },
      rows: [
        ["8x10 pulg.", "Estampas pequeñas, escritorios, galerías", "4:5"],
        ["11x14 pulg.", "Estampas enmarcadas estándar", "~8:11"],
        ["16x20 pulg.", "Grandes paredes, sofás, camas", "4:5"],
        ["A4", "Marcos europeos / serie A", "1:1.414"],
        ["A3", "Grandes marcos europeos / serie A", "1:1.414"]
      ],
      note: "Imprime al 100% / tamaño real. No uses “ajustar a la página” si necesitas el tamaño importe exacto; revisa los márgenes de tu impresora."
    },
    how: {
      eyebrow: "Cómo funciona",
      title: "Cómo funciona",
      intro: "Descarga digital. Sin envío, sin inventario.",
      steps: [
        { title: "Elige una colección", text: "Elige una colección de cuatro o cinco estampas, el pack de doce o el set de fauna. Elige tamaños US o serie A dentro de los archivos." },
        { title: "Paga", text: "Internacional: tarjeta / PayPal mediante Whop. Benin / UEMOA: dinero móvil o tarjeta mediante FedaPay." },
        { title: "Descarga", text: "Compra internacional: acceso inmediato. Compra local: enviamos el enlace por correo o WhatsApp en horario (a menudo minutos)." }
      ],
      noteTitle: "Qué incluye:",
      note: "Cada estampa incluye PDF 8x10, 11x14, 16x20, A4 y A3 a 300 dpi, más un JPG 3000x3750. Una colección tiene cuatro estampas, el set de fauna cinco, el pack, doce. Uso personal y no comercial único. Los archivos no se pueden revender ni redistribuir."
    },
    footer: {
      tagline: "Arte mural digital. © 2026. Todos los derechos reservados.",
      collections: "Colecciones",
      sizes: "Tamaños",
      license: "Licencia de uso personal.",
      contact: "Contacto:"
    },
    region: {
      international: "internacional (EE. UU./Europa)",
      local: "Benin / África Occidental"
    },
    mail: {
      subject: "Pedido {name} — {region}",
      greeting: "Hola,",
      line1: "Quisiera comprar: {name}",
      line2: "Zona: {region}",
      line3: "Por favor, confirma el pago y el enlace de descarga."
    }
  },

  pt: {
    meta: {
      title: "Digitixx — Arte mural digital minimalista",
      description: "Três coleções de impressões mural minimalistas — lua, nebulosa e floresta — com quatro impressões cada uma. PDF 300 dpi e JPG, tamanhos US e A4/A3. Transferência imediata.",
      ogTitle: "Digitixx — Arte mural digital minimalista",
      ogDescription: "Três coleções, quatro impressões cada uma: uma lua pastel, uma nebulosa violeta e uma floresta tranquila. 300 dpi, tamanhos US e A, transferência imediata."
    },
    banner: "Six coleções online — quatro impressões cada uma, mais um conjunto de cinco impressões de fauna selvagem. O pacote The Calm Wall traz as doze primeiras.",
    brandTagline: "Arte mural digital",
    nav: { collections: "Coleções", sizes: "Tamanhos", how: "Como funciona" },
    hero: {
      eyebrow: "Impressões digitais · 4 ou 5 por coleção · 300 dpi",
      title: "Arte mural que deixa um ambiente mais calmo.",
      lead: "Six coleções — uma lua, uma nebulosa, uma floresta, flores, um vestido de casamento e uma série de fauna selvagem — com quatro impressões cada uma, mais cinco impressões de fauna. Para quartos, escritórios e salas. Transfira, imprima, enquadre.",
      shop: "Ver as coleções",
      sizes: "Ver tamanhos",
      note: "Transferência imediata. Uso pessoal apenas. Nenhum artigo físico é enviado.",
      imageAlt: "Doze impressões minimalistas penduradas juntas numa parede",
      imageNote: "The Calm Wall: 3 coleções, 12 impressões."
    },
    collections: {
      eyebrow: "Coleções",
      title: "Six coleções",
      intro: "Quatro ou cinco impressões por coleção. Escolha uma coleção, o pacote de doze ou o conjunto de fauna. Todos os ficheiros são 300 dpi, sem texto, assinatura ou moldura."
    },
    products: {
      "moon-mountain": {
        name: "Lua e Montanha",
        description: "Quatro impressões tranquilas de lua e montanha: uma lua cheia entre estrelas, uma superfície lunar de perto, uma lua sobre um paisagem montanhosa e uma cresta ao pôr do sol. Para um quarto ou um canto de leitura.",
        alts: ["Lua cheia e estrelas", "Superfície lunar", "Lua sobre um paisagem montanhosa", "Cresta ao pôr do sol"],
        price: { eur: "8,99 €", xof: "5 500 XOF" },
        count: "4 impressões",
        buyInternational: "Comprar internacional",
        buyLocal: "Benin / AOF"
      },
      "violet-nebula": {
        name: "Nebulosa Violeta",
        description: "Quatro impressões cósmicas: um gigante gasoso com anéis, uma nebulosa de gás e estrelas, um planeta no espaço profundo e um campo escuro de fundo celeste. Um pedaço de cosmos para a sala ou o escritório.",
        alts: ["Gigante gasoso com anéis", "Nebulosa de gás e estrelas", "Planeta no espaço profundo", "Campo escuro de fundo celeste"],
        price: { eur: "6,99 €", xof: "4 500 XOF" },
        count: "4 impressões",
        buyInternational: "Comprar internacional",
        buyLocal: "Benin / AOF"
      },
      "wet-forest": {
        name: "Floresta Úmida",
        description: "Quatro impressões de floresta calma: uma floresta boreal no outono, uma floresta à hora azul, uma floresta de eitom ao amanecer e o sol iluminando samambaias. Um canto verde tranquilo para a sala, a escritório ou o quarto.",
        alts: ["Floresta boreal no outono", "Floresta à hora azul", "Floresta de eitom ao amanecer", "Sol iluminando samambaias"],
        price: { eur: "14,99 €", xof: "9 000 XOF" },
        count: "4 impressões",
        buyInternational: "Comprar internacional",
        buyLocal: "Benin / AOF"
      },
      "calm-wall-collection": {
        name: "A Parede Calma",
        description: "Doze impressões das três primeiras coleções: Lua e Montanha (4), Nebulosa Violeta (4) e Floresta Úmida (4). Uma parede, três atmosferas, um ambiente inteiro.",
        alts: ["As doze impressões das três coleções penduradas juntas"],
        price: { eur: "24,99 €", xof: "15 000 XOF" },
        badge: "Melhor relação custo-benefício",
        count: "12 impressões",
        save: "Economia vs. unidades",
        buyBundle: "Comprar o pacote",
        buyLocal: "Benin / AOF"
      },

      "wild-life": {
        name: "A vida selvagem",
        description: "Cinco impressões de fauna selvagem: uma ave num céu de fim de dia, um cervo numa floresta, um elefante na savana, um retrato de leão e uma tartaruga marina. Impressões calmas e detalhadas, com um tema claro, para um quarto, uma escritório ou um canto natural.",
        alts: ["Ave no céu do fim de dia", "Cervo numa floresta", "Elefante na savana", "Retrato de leão", "Tartaruga marina"],
        price: { eur: "11,99 €", xof: "7 000 XOF" },
        count: "5 impressões",
        buyInternational: "Comprar internacional",
        buyLocal: "Benin / AOF"
      },
      "wedding-dress": {
        name: "O Vestido de Casamento",
        description: "Quatro ilustrações de vestido de casamento: vestidos I a IV numa paleta de branco cortento e champanhe. Ilustrações editoriais calmas e detalhadas, para um quarto, uma escritório ou um canto de casamento.",
        alts: ["Vestido de casamento 01", "Vestido de casamento 02", "Vestido de casamento 03", "Vestido de casamento 04"],
        price: { eur: "9,99 €", xof: "5 500 XOF" },
        count: "4 impressões",
        buyInternational: "Comprar internacional",
        buyLocal: "Benin / AOF"
      },
      "flowers": {
        name: "Flores",
        description: "Quatro ilustrações florais: um macro de peónia em flor, um ramo de cereja contra o céu do crepúsculo, tulipas vermelhas no relvado e girassóis num campo. Peças vivas e serenas para uma sala, uma escritório ou um quarto.",
        alts: ["Peónia em flor", "Ramo de cereja ao crepúsculo", "Tulipas vermelhas no relvado", "Girassóis num campo"],
        price: { eur: "9,99 €", xof: "5 500 XOF" },
        count: "4 impressões",
        buyInternational: "Comprar internacional",
        buyLocal: "Benin / AOF"
      },
    },
    sizes: {
      eyebrow: "Tamanhos e ficheiros",
      title: "Cada impressão, cinco tamanhos.",
      intro: "Cada impressão de uma coleção inclui PDFs de 8x10, 11x14, 16x20, A4 e A3 em 300 dpi, além de um JPG para uso digital. A arte mantém a proporção 4:5; os PDF A4/A3 incluem margens brancas.",
      th: { size: "Tamanho", use: "Uso", aspect: "Proporção" },
      rows: [
        ["8x10 pol.", "Impressões pequenas, escritórios, galerias", "4:5"],
        ["11x14 pol.", "Impressões enquadradas padrão", "~8:11"],
        ["16x20 pol.", "Paredes grandes, sofás, camas", "4:5"],
        ["A4", "Molduras europeias / série A", "1:1.414"],
        ["A3", "Grandes molduras europeias / série A", "1:1.414"]
      ],
      note: "Imprima a 100% / tamanho real. Não use “ajustar à página” se precisa do tamanho impresso exato; confirme as margens da sua impressora."
    },
    how: {
      eyebrow: "Como funciona",
      title: "Como funciona",
      intro: "Transferência digital. Sem envio, sem estoque.",
      steps: [
        { title: "Escolha uma coleção", text: "Escolha uma coleção de quatro ou cinco impressões, o pacote de doze ou o conjunto de fauna. Escolha tamanhos US ou série A nos ficheiros." },
        { title: "Pague", text: "Internacional: cartão / PayPal via Whop. Benin / AOF: dinheiro móvel ou cartão via FedaPay." },
        { title: "Transfira", text: "Compra internacional: acesso imediato. Compra local: enviamos o link por e-mail ou WhatsApp em poucas horas (normalmente minutos)." }
      ],
      noteTitle: "O que está incluído:",
      note: "Cada impressão vem em PDF 8x10, 11x14, 16x20, A4 e A3 em 300 dpi, mais um JPG 3000x3750. Uma coleção tem quatro impressões, o conjunto de fauna cinco, o pacote, doze. Uso pessoal e não comercial apenas. Os ficheiros não podem ser revendidos ou redistribuídos."
    },
    footer: {
      tagline: "Arte mural digital. © 2026. Todos os direitos reservados.",
      collections: "Coleções",
      sizes: "Tamanhos",
      license: "Licença de uso pessoal.",
      contact: "Contacto:"
    },
    region: {
      international: "internacional (UE/Europa)",
      local: "Benin / África Ocidental"
    },
    mail: {
      subject: "Encomenda {name} — {region}",
      greeting: "Olá,",
      line1: "Gostaria de comprar: {name}",
      line2: "Zona: {region}",
      line3: "Por favor, confirme o pagamento e o link de download."
    }
  },
  it: {
    meta: {
      title: "Digitixx — Arte murale digitale minimalista",
      description: "Tre collezioni di stampe murali minimaliste — luna, nebulosa e bosco — con quattro stampe ciascuna. PDF 300 dpi e JPG, dimensioni US e A4/A3. Download immediato.",
      ogTitle: "Digitixx — Arte murale digitale minimalista",
      ogDescription: "Tre collezioni, quattro stampe ciascuna: una luna pastel, una nebulosa violetta e un bosco tranquillo. 300 dpi, dimensioni US e A, download immediato."
    },
    banner: "Six collezioni in linea — quattro stampe ciascuna, più un set di cinque stampe di fauna selvatica. Il pacchetto The Calm Wall include le dodici prime.",
    brandTagline: "Arte murale digital",
    nav: { collections: "Collezioni", sizes: "Dimensioni", how: "Come funziona" },
    hero: {
      eyebrow: "Stampe digitali · 4 o 5 per collezione · 300 dpi",
      title: "Arte murale che rende una stanza più lenta.",
      lead: "Six collezioni — una luna, una nebulosa, un bosco, fiori, un abito da sposa e una serie di fauna selvatica — con quattro stampe ciascuna, più cinque stampe di fauna. Per camere, uffici e salotti. Scarica, stampa, inquadra.",
      shop: "Scopri le collezioni",
      sizes: "Vedi le dimensioni",
      note: "Download immediato. Uso personale solo. Nessun oggetto fisico viene spedito.",
      imageAlt: "Dodici stampe minimaliste appese insieme su un muro",
      imageNote: "The Calm Wall: 3 collezioni, 12 stampe."
    },
    collections: {
      eyebrow: "Collezioni",
      title: "Six collezioni",
      intro: "Quattro o cinque stampe per collezione. Scegli una collezione, il pacchetto di dodici o il set di fauna. Tutti i file sono 300 dpi, senza testo, firma o cornice."
    },
    products: {
      "moon-mountain": {
        name: "Luna e Montagna",
        description: "Quattro stampe tranquille di luna e montagna: una luna piena tra le stelle, una superficie lunare vicina, una luna sopra un paesaggio montano e una cresta al tramonto. Per una camera o un angolo di lettura.",
        alts: ["Luna piena e stelle", "Superficie lunare", "Luna sopra un paesaggio montano", "Cresta al tramonto"],
        price: { eur: "8,99 €", xof: "5 500 XOF" },
        count: "4 stampe",
        buyInternational: "Acquista internazionale",
        buyLocal: "Benin / CAF"
      },
      "violet-nebula": {
        name: "Nebulosa Violetta",
        description: "Quattro stampe cosmiche: un gigante gassoso con anelli, una nebulosa di gas e stelle, un pianeta nello spazio profondo e un campo scuro di fondo celestiale. Un piccolo pezzo di cosmos per un salotto o un ufficio.",
        alts: ["Gigante gassoso con anelli", "Nebulosa di gas e stelle", "Pianeta nello spazio profondo", "Campo scuro di fondo celestiale"],
        price: { eur: "6,99 €", xof: "4 500 XOF" },
        count: "4 stampe",
        buyInternational: "Acquista internazionale",
        buyLocal: "Benin / CAF"
      },
      "wet-forest": {
        name: "Bosco Umido",
        description: "Quattro stampe di bosco tranquille: una foresta boreale in autunno, una foresta all’ora blu, una foresta di abete all’alba e il sole che illumina le felci. Un angolo verde tranquillo per un salotto, un ufficio o una camera.",
        alts: ["Foresta boreale in autunno", "Foresta all’ora blu", "Foresta di abete all’alba", "Sole che illumina le felci"],
        price: { eur: "14,99 €", xof: "9 000 XOF" },
        count: "4 stampe",
        buyInternational: "Acquista internazionale",
        buyLocal: "Benin / CAF"
      },
      "calm-wall-collection": {
        name: "Il Muro Calmo",
        description: "Dodici stampe delle prime tre collezioni: Luna e Montagna (4), Nebulosa Violetta (4) e Bosco Umido (4). Un muro, tre atmosfere, una stanza intera.",
        alts: ["Tutte e dodici le stampe delle tre collezioni appese insieme"],
        price: { eur: "24,99 €", xof: "15 000 XOF" },
        badge: "La migliore relazione qualità-prezzo",
        count: "12 stampe",
        save: "Risparmio vs. singoli",
        buyBundle: "Acquista il pacchetto",
        buyLocal: "Benin / CAF"
      },

      "wild-life": {
        name: "La vita selvatica",
        description: "Cinque stampe di fauna selvatica: un uccello nel cielo del tramonto, un cervo in un bosco, un elefante nella savana, un ritratto di leone e una tartaruga marina. Stampe calme e dettagliate, con un soggetto chiaro, per una camera, un ufficio o un angolo natura.",
        alts: ["Uccello nel cielo del tramonto", "Cervo in un bosco", "Elefante nella savana", "Ritratto di leone", "Tartaruga marina"],
        price: { eur: "11,99 €", xof: "7 000 XOF" },
        count: "5 stampe",
        buyInternational: "Acquista internazionale",
        buyLocal: "Benin / CAF"
      },

      "wedding-dress": {
        name: "Il Vestito Da Sposa",
        description: "Quattro illustrazioni di abito da sposa: abiti I a IV in una palette di avorio e champagne. Illustrazioni editoriali calme e dettagliate, per una camera, un ufficio o un angolo cerimonia.",
        alts: ["Abito da sposa 01", "Abito da sposa 02", "Abito da sposa 03", "Abito da sposa 04"],
        price: { eur: "9,99 €", xof: "5 500 XOF" },
        count: "4 stampe",
        buyInternational: "Acquista internazionale",
        buyLocal: "Benin / CAF"
      },
      "flowers": {
        name: "Fiori",
        description: "Quattro illustrazioni floreali: un macro di peonia in fiore, un ramo di ciliegio contro il cielo del tramonto, tulipani rossi nell’erba e girasoli in un campo. Pezze vive e serene per un salotto, un ufficio o una camera.",
        alts: ["Peonia in fiore", "Ramo di ciliegio al tramonto", "Tulipani rossi nell’erba", "Girasoli in un campo"],
        price: { eur: "9,99 €", xof: "5 500 XOF" },
        count: "4 stampe",
        buyInternational: "Acquista internazionale",
        buyLocal: "Benin / CAF"
      },
    },
    sizes: {
      eyebrow: "Dimensioni e file",
      title: "Ogni stampa, cinque dimensioni.",
      intro: "Ogni stampa di una collezione include PDF in 8x10, 11x14, 16x20, A4 e A3 a 300 dpi, più un JPG per uso digitale. L’arte mantiene il rapporto 4:5; i PDF A4/A3 includono margini bianchi.",
      th: { size: "Dimensione", use: "Utilizzo", aspect: "Rapporto" },
      rows: [
        ["8x10 pol", "Stampe piccole, scrivanie, gallerie", "4:5"],
        ["11x14 pol", "Stampe in cornice standard", "~8:11"],
        ["16x20 pol", "Muri grandi, divani, letti", "4:5"],
        ["A4", "Cornici europee / serie A", "1:1.414"],
        ["A3", "Grandi cornici europee / serie A", "1:1.414"]
      ],
      note: "Stampa al 100% / dimensione reale. Non usare “adatta alla pagina” se ti serve la dimensione esatta; controlla i margini della tua stampante."
    },
    how: {
      eyebrow: "Come funziona",
      title: "Come funziona",
      intro: "Download digital. Nessuna spedizione, nessun magazzino.",
      steps: [
        { title: "Scegli una collezione", text: "Scegli una collezione di quattro o cinque stampe, il pacchetto di dodici o il set di fauna. Scegli dimensioni US o serie A nei file." },
        { title: "Paga", text: "Internazionale: carta / PayPal tramite Whop. Benin / CAF: denaro mobile o carta tramite FedaPay." },
        { title: "Scarica", text: "Acquisto internazionale: accesso immediato. Acquisto locale: inviamo il link via e-mail o WhatsApp entro pochi ore (spesso minuti)." }
      ],
      noteTitle: "Cosa è incluso:",
      note: "Ogni stampa è disponibile in PDF 8x10, 11x14, 16x20, A4 e A3 a 300 dpi, più un JPG 3000x3750. Una collezione ha quattro stampe, il set di fauna cinque, il pacchetto, dodici. Uso personale e non commerciale solo. I file non sono rivendibili né ridistribuibili."
    },
    footer: {
      tagline: "Arte murale digital. © 2026. Tutti i diritti riservati.",
      collections: "Collezioni",
      sizes: "Dimensioni",
      license: "Licenza d’uso personale.",
      contact: "Contatto:"
    },
    region: {
      international: "internazionale (USA/Europa)",
      local: "Benin / Africa occidentale"
    },
    mail: {
      subject: "Ordine {name} — {region}",
      greeting: "Ciao,",
      line1: "Vorrei acquistare: {name}",
      line2: "Zona: {region}",
      line3: "Conferma il pagamento e il link di download."
    },  }
};