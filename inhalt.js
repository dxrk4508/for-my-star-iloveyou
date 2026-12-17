// ============================================================
//  HIER TRÄGST DU ALLES EIN – den Rest der Seite musst du nicht anfassen.
// ============================================================

const INHALT = {
  // Wie du sie nennst – erscheint ganz oben
  anrede: "Für meinen Stern",
  untertitel: "Eine kleine Seite, nur für dich.",

  // Eure Zeitleiste. Reihenfolge = Reihenfolge auf der Seite.
  // foto: ein Bild aus dem Ordner "fotos" (z. B. "kennenlernen.jpg") – oder "" für keins.
  // Mehrere Bilder für einen Tag: fotos: ["bild1.jpg", "bild2.jpg", "bild3.jpg"]  (zum Durchwischen)
  zeitleiste: [
    {
      datum: "2022",
      titel: "Kennengelernt",
      text: "",
      foto: ""
    },
    {
      datum: "04.07.2024",
      titel: "Zusammengekommen",
      text: "",
      foto: ""
    },
    {
      datum: "18.12.2024",
      titel: "Mein erstes Geschenk von dir",
      text: "Mein allererstes Weihnachtsgeschenk von dir <3",
      foto: "erstes-geschenk-2024.jpg"
    },
    {
      datum: "10.05.2025",
      titel: "Die Zeichnung",
      text: "Ich liebe diese Zeichnung – ICH BRAUCHE MEHR!!!!!",
      foto: "zeichnung-2025.jpg"
    },
    {
      datum: "29.09.2025",
      titel: "Endlich zuhause",
      text: "Der Tag, an dem ich endlich zuhause angekommen bin <3",
      foto: "zuhause-2025.jpg"
    },
    {
      datum: "09.10.2025",
      titel: "Wien bei Nacht",
      text: "Nachts um 22:00 – wir beide am Rand von Wien",
      foto: "wien-nacht-2025.jpg"
    },
    {
      datum: "10.10.2025",
      titel: "Erstes Treffen",
      text: "Unser erstes Treffen <3",
      foto: "erstes-treffen-2025.jpg"
    },
    {
      datum: "31.10.2025",
      titel: "Halloween",
      text: "Halloween mit dir und Akani <3",
      foto: "halloween-2025.jpg"
    },
    {
      datum: "15.11.2025",
      titel: "Krampuslauf",
      text: "Unser erster Krampuslauf – es war so schön und irgendwie war ich geschockt",
      foto: "krampuslauf-2025.jpg"
    },
    {
      datum: "24.12.2025",
      titel: "Weihnachten",
      text: "Unser erstes gemeinsames Weihnachten",
      foto: "weihnachten-2025.jpg"
    },
    {
      datum: "24.05.2026",
      titel: "BMW Museum München",
      text: "",
      fotos: ["bmw-museum-2026-5er.jpg", "bmw-museum-2026.jpg", "bmw-museum-2026-m3.jpg", "bmw-museum-2026-507.jpg"]
    },
    {
      datum: "19.06.2026",
      titel: "Dein neuer PC",
      text: "Dein neuer PC!!!!!!! c:",
      foto: "neuer-pc-2026.jpg"
    },
    {
      datum: "21.10.2026",
      titel: "Prag",
      text: "Unser Prag Urlaub <3",
      fotos: ["prag-2026-01.jpg", "prag-2026-02.jpg", "prag-2026-03.jpg", "prag-2026-04.jpg", "prag-2026-05.jpg", "prag-2026-06.jpg",
              "prag-2026-07.jpg", "prag-2026-08.jpg", "prag-2026-09.jpg", "prag-2026-10.jpg", "prag-2026-11.jpg", "prag-2026-12.jpg"]
    },
    {
      datum: "24.12.2026",
      titel: "Weihnachten",
      text: "",
      foto: ""
    }
  ],

  // Gründe für den Knopf – so viele du willst, je mehr, desto schöner.
  gruende: [
    "Ich liebe dich bis zum Mond und zurück!",
    "Mein Ein und Alles",
    "Mein Engel",
    "Du bedeutest mir die Welt",
    "I love you",
    "Weil ich bei dir einfach ich sein kann.",
    "Weil du mich immer zum Lachen bringst.",
    "Weil du so viel Liebe in kleine Dinge steckst.",
    "Weil sich Zuhause seit dir anders anfühlt.",
    "Weil du mit mir sogar zum Krampuslauf gehst.",
    "Weil jeder Tag mit dir ein Abenteuer ist.",
    "Weil du mein sicherer Ort bist.",
    "Weil du immer für mich da bist.",
    "Weil ich mit dir über alles reden kann.",
    "Weil du einfach du bist."
  ],

  // Ganz unten auf der Seite
  schluss: "Ich liebe dich. – Chris"
};
