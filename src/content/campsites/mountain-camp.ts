import type { CampsiteConfig } from "../types";

const IMG = "/campsites/mountain-camp";

const mountainCamp: CampsiteConfig = {
  name: "Mountain Camp Pitztal",
  shortName: "Mountain Camp",
  slug: "mountain-camp",
  ort: "Jerzens im Pitztal",
  region: "Tirol",
  brandKind: "Sommer- & Wintercamping",
  see: "Fischteich",
  regionLong: "Pitztal · Tirol · Österreich",

  heroVariant: "center",

  claim: "Mitten in den Pitztaler Bergen — Sommer wie Winter",
  claimEmphasis: "Pitztaler Bergen",
  emailDetail: "der umgebaute Heustadl mit Blick auf euren kleinen See",
  intro:
    "Willkommen hoch in den Pitztaler Bergen: Familie Eiter führt ihren Platz das ganze Jahr — 38 winterfeste Komfortstellplätze, eine Zeltwiese am Wasserfall, Bungalows, einen Heustadl und einen eigenen See mit Fischrestaurant.",

  logo: { src: `${IMG}/logo-e4996aebea.png`, alt: "Mountain Camp Pitztal Logo" },

  statement: {
    text: "Morgens weckt dich klare Bergluft, abends spiegeln sich die Gipfel in unserem kleinen See.",
    emphasis: "in unserem kleinen See",
  },

  pillars: [
    {
      title: "Komfortstellplätze",
      text: "38 Komfortplätze mit Strom, Gas und winterfestem Wasser- und Abwasseranschluss direkt am Platz.",
      image: { src: `${IMG}/amenity-813c88bb72.webp`, alt: "Komfortstellplätze des Mountain Camp mit Blick auf die Pitztaler Berge" },
    },
    {
      title: "Unser kleiner See",
      text: "Am eigenen See kannst du angeln und dich abkühlen — der kleine Wasserfall rauscht gleich nebenan.",
      image: { src: `${IMG}/gallery-f23c81b657.webp`, alt: "Liegestühle am kleinen See des Mountain Camp Pitztal" },
    },
    {
      title: "Sommer wie Winter",
      text: "Der Platz ist ganzjährig geöffnet — Wandern, Bergbahnen und Pisten liegen direkt vor der Tür.",
      image: { src: `${IMG}/activity-62b49fb61f.webp`, alt: "Bergbahn am Hochzeiger über dem Wolkenmeer im Pitztal" },
    },
  ],

  usps: [
    "Ganzjährig geöffnet",
    "Eigener See zum Angeln",
    "Restaurant Fischteich",
    "Winterfeste Stellplätze",
    "Brötchenservice",
    "Hunde willkommen",
  ],

  trust: {
    heading: "Darauf ist im Mountain Camp Verlass",
    headingEmphasis: "Verlass",
    intro:
      "Familie Eiter empfängt dich persönlich: ehrliche Bergküche mit Fisch aus dem eigenen Teich, Tiere vom Hof und ein Platz, auf dem Kinder noch den ganzen Tag draußen sein können.",
  },

  awards: [],

  saison: { von: "Jänner", bis: "Dezember" },

  hero: {
    aerial: { src: `${IMG}/gallery-6288edcfcb.webp`, alt: "Mountain Camp Pitztal mit kleinem See, Almhütten und Spielplatz vor bewaldeten Bergen" },
  },

  breather: {
    image: { src: `${IMG}/gallery-76e49a1c18.webp`, alt: "Blick über den See auf das Mountain Camp und die Pitztaler Berge" },
    line: "Ein stiller Moment am Wasser, mitten in den Bergen.",
  },

  camping: {
    heading: "Camping zwischen Berg und Wasser",
    intro:
      "Vom winterfesten Komfortplatz bis zur Zeltwiese am Wasserfall — dazu Restaurant, Brötchenservice und fangfrischer Fisch aus dem eigenen Teich.",
    features: [
      {
        title: "Mitten in den Bergen",
        text: "Der Campingplatz liegt eingebettet zwischen Wäldern und Pitztaler Gipfeln — ruhig und doch zentral.",
        image: { src: `${IMG}/gallery-8c1b2bf86d.webp`, alt: "Campingwiese und Restaurant des Mountain Camp vor den Pitztaler Bergen" },
      },
      {
        title: "Zeltwiese am Wasserfall",
        text: "Auf der nicht parzellierten Wiese rund um den Wasserfall findest du Platz für kleine und große Zelte.",
        image: { src: `${IMG}/accommodation-55575d5984.webp`, alt: "Zelte auf der Campingwiese des Mountain Camp Pitztal" },
      },
      {
        title: "Wohnmobilstellplätze",
        text: "Befestigte Stellplätze direkt vor dem Platz, mit Stromanschluss und Nutzung des Sanitärgebäudes.",
        image: { src: `${IMG}/amenity-808efbad77.webp`, alt: "Wohnmobil am Stellplatz des Mountain Camp Pitztal" },
      },
      {
        title: "Restaurant Fischteich",
        text: "Im Restaurant am Platz kommen Forellen, Saiblinge und Tiroler Klassiker geschmackvoll auf den Tisch.",
        image: { src: `${IMG}/gallery-11fce07e8a.webp`, alt: "Gemütliche Gaststube im Restaurant Fischteich" },
      },
      {
        title: "Fangfrischer Fisch",
        text: "Forellen und Saiblinge kommen erst kurz vor der Zubereitung aus dem Wasser.",
        image: { src: `${IMG}/gallery-a0c44f20d2.webp`, alt: "Frisch zubereitete Forelle im Restaurant Fischteich" },
      },
      {
        title: "Hofeigene Spezialitäten",
        text: "Selbst angesetzte Zirben- und Baumschnäpse, Marmeladen und Kräutersalze gibt es zum Mitnehmen.",
        image: { src: `${IMG}/gallery-2d4b478655.webp`, alt: "Selbst angesetzter Fichtenschnaps aus dem Mountain Camp" },
      },
    ],
  },

  mobilheime: {
    heading: "Bungalows & Heustadl",
    intro:
      "Lieber ein festes Dach? Almhütten- und Panoramabungalow oder der umgebaute Heustadl machen den Bergurlaub auch ohne Zelt und Camper möglich.",
    items: [
      {
        name: "Almhüttenbungalow",
        kind: "Bungalow für bis zu 5 Personen",
        text: "Gemütliches Bungalow mit kleiner Küche, eigenem Bad und Holzofen — direkt am Campingplatz.",
        image: { src: `${IMG}/gallery-226dc422fa.webp`, alt: "Almhüttenbungalow mit Terrasse und Liegestühlen am Mountain Camp" },
        priceFrom: 95,
        features: ["Bis 5 Personen", "Eigenes Bad & Küche", "Holzofen"],
      },
      {
        name: "Panoramabungalow",
        kind: "Bungalow für bis zu 4 Personen",
        text: "Einfaches Bungalow mit rustikalem Stockbett und kleiner Frühstücksecke mit Kühlschrank und Kaffeemaschine.",
        image: { src: `${IMG}/hero-475b913006.webp`, alt: "Rustikales Stockbett im Panoramabungalow des Mountain Camp mit Blick auf den verschneiten Campingplatz" },
        priceFrom: 65,
        features: ["Bis 4 Personen", "Frühstücksecke", "Sanitär nebenan"],
      },
      {
        name: "Heustadl",
        kind: "Übernachten für bis zu 2 Personen",
        text: "Im umgebauten Heustadl übernachtest du das ganze Jahr mit Blick auf den kleinen See.",
        image: { src: `${IMG}/activity-a9caab1107.webp`, alt: "Umgebauter Heustadl am See des Mountain Camp" },
        priceFrom: 24,
        features: ["Bis 2 Personen", "Seeblick", "Ganzjährig buchbar"],
      },
    ],
  },

  aktivitaeten: {
    heading: "Das Pitztal vor der Haustür",
    intro:
      "Wandern in jeder Höhenlage, Bergbahnen zum Gletscher, im Winter Pisten und Loipen — und das alles startet direkt am Platz.",
    items: [
      {
        title: "Wandern & Bergtouren",
        text: "Wanderungen jeden Schwierigkeitsgrads starten am Platz — zu Stuibenfall, Almen und Bergseen.",
        image: { src: `${IMG}/gallery-d0890885d8.webp`, alt: "Blick durch den Jerzner Wald auf die Pitztaler Gipfel" },
      },
      {
        title: "Angeln & Abkühlen",
        text: "Im eigenen See angelst du deinen Fisch und kühlst dich an heißen Tagen unter dem Wasserfall ab.",
        image: { src: `${IMG}/gallery-2421a86bbd.webp`, alt: "Idyllischer See mit Hütte am Mountain Camp Pitztal" },
      },
      {
        title: "Winter im Pitztal",
        text: "Skifahren am Hochzeiger und Gletscher, Rodeln, Langlaufen und Winterwandern — viele Wege ab Platz.",
        image: { src: `${IMG}/gallery-925b539421.webp`, alt: "Verschneiter Campingplatz des Mountain Camp im Winter" },
      },
    ],
  },

  anreise: {
    heading: "Dein Weg ins Pitztal",
    modes: [
      {
        title: "Mit dem Auto",
        text: "Über die Inntalautobahn A12, Abfahrt Imst-Pitztal, dann der Pitztaler Landesstraße L16 über Wenns nach Jerzens.",
      },
      {
        title: "Mit Bus & Bahn",
        text: "Ab Bahnhof Imst-Pitztal weiter mit dem Pitztaler Bus bis zur Haltestelle Fischteich in Jerzens.",
      },
      {
        title: "Mit dem Flugzeug",
        text: "Der Flughafen Innsbruck liegt rund eine Autostunde entfernt.",
      },
    ],
  },

  galerie: {
    heading: "Eindrücke vom Mountain Camp",
    headingEmphasis: "Mountain Camp",
    intro:
      "Bergpanorama, eigener See und Tiroler Gemütlichkeit — ein paar Eindrücke von Sommer und Winter am Platz.",
    tag: "Sommer & Winter",
    moreCount: 18,
    images: [
      { src: `${IMG}/accommodation-a3cf99262b.webp`, alt: "Bunte Zelte auf der Wiese des Mountain Camp" },
      { src: `${IMG}/gallery-73b2b07597.webp`, alt: "Gemütliche Sitzecke mit Kachelofen im Restaurant Fischteich" },
      { src: `${IMG}/gallery-4f0cb7d736.webp`, alt: "Hofeigene Schnäpse, Marmeladen und Kräutersalze des Mountain Camp" },
      { src: `${IMG}/gallery-dc4ddf86a4.webp`, alt: "Kornblumenblüten aus dem eigenen Bauerngarten" },
    ],
  },

  booking: {
    heading: "Sichere dir deinen Platz im Pitztal",
    headingEmphasis: "im Pitztal",
    intro:
      "Sag uns Zeitraum und Personen — Familie Eiter meldet sich persönlich mit deiner Verfügbarkeit.",
    pricesArePlaceholder: false,
    priceNote:
      "ab-Preise pro Nacht · Komfortstellplatz für 2 Personen · Zeltplatz pro Person · Nebensaison · Strom/Gas nach Verbrauch · zzgl. Ortstaxe € 4 pro Erwachsenem/Nacht",
    highlight: {
      title: "Eigener Fischteich",
      text: "Angeln, frischer Fisch und ein kleiner See mitten am Platz.",
    },
    categories: [
      { id: "komfort", label: "Komfortstellplatz", perNight: 36, perExtraGuest: 14 },
      { id: "zelt", label: "Zeltplatz", perNight: 22, perExtraGuest: 12 },
      { id: "almhuette", label: "Almhüttenbungalow", perNight: 95, perExtraGuest: 25 },
      { id: "panorama", label: "Panoramabungalow", perNight: 65, perExtraGuest: 18 },
      { id: "heustadl", label: "Heustadl (pro Person)", perNight: 24 },
    ],
  },

  kontakt: {
    coords: { lat: 47.14297, lng: 10.746161 },
    tel: "+43 676 9448804",
    telHref: "tel:+436769448804",
    mail: "info@mountain-camp.at",
    facebook: "https://www.facebook.com/mountain.camp.5",
    adresse: "Niederhof 206 · 6474 Jerzens · Tirol",
  },

  languages: ["DE"],

  nav: [
    { label: "Camping", href: "#camping" },
    { label: "Unterkünfte", href: "#mobilheime" },
    { label: "Aktivitäten", href: "#aktivitaeten" },
    { label: "Preise & Lage", href: "#booking", children: [
      { label: "Preise", href: "#booking" },
      { label: "Anreise", href: "#anreise" },
    ]},
  ],
};

export default mountainCamp;
