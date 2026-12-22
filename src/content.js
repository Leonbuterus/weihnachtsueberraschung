// Alle Texte der Seite. Hier anpassen, der Rest bleibt unverändert.

// Prüfwert des Codes für die erste Seite, berechnet mit hash() aus CodeGate.jsx
export const CODE_HASH = 3470417704

// Eckdaten der Auflösung: Überschrift, Hauptzeile, Zusatzzeilen
export const ECKDATEN = [
  ['Wann', 'Sonntag, 27. Dezember 2026', ['Nur du und ich']],
  ['Treffpunkt am Anleger', '19:30 Uhr', [
    'Anleger Hamburg Port Authority (HPA)',
    'Ecke Pickhuben/Brook, neben der Kibbelstegbrücke',
    '20457 Hamburg',
  ]],
  ['Einlass ins Wunderland', 'Ab 20:30 Uhr', ['Miniatur Wunderland', 'Kehrwieder 2', '20457 Hamburg']],
]

// Google-Maps-Links für die Markierungen und Knöpfe an der Karte
export const LINK_ANLEGER = 'https://maps.app.goo.gl/zEuX2cyyvTtGeNs38'
export const LINK_WUNDERLAND = 'https://maps.app.goo.gl/teBU7DyYrDn9cvtV7'

// richtig: Position der richtigen Antwort, gezählt ab 0
export const FRAGEN = [
  {
    frage: 'Was machen wir zusammen?',
    richtig: 1,
    antworten: [
      ['Lecker essen gehen', 'Hunger bekommen wir bestimmt, aber das ist nicht dein Geschenk.'],
      ['Einen Ausflug', 'Leg schon mal eine warme Jacke bereit.'],
      ['Ins Kino gehen', 'Zu sehen gibt es genug, aber nicht auf einer Leinwand.'],
      ['Auf dem Sofa bleiben', 'Schöner Versuch. Das machen wir am Tag danach.'],
    ],
  },
  {
    frage: 'Wo geht es hin?',
    richtig: 3,
    antworten: [
      ['In die Berge', 'Viel zu hoch. Denk lieber flacher.'],
      ['Auf den Weihnachtsmarkt', 'Glühwein ist eine gute Idee, aber dort riecht es anders.'],
      ['In den Wald', 'Bäume gibt es dort kaum. Dafür umso mehr Wind.'],
      ['Ans Wasser', 'Du wirst doch hoffentlich nicht seekrank?'],
    ],
  },
  {
    frage: 'Was erwartet uns dort noch?',
    richtig: 2,
    antworten: [
      ['Eine Nacht im Zelt', 'Im Winter? So gemein bin ich nicht.'],
      ['Ein Tanzkurs', 'Deine Füße sind vor mir sicher.'],
      ['Eine winzig kleine Welt', 'Da musst du ganz genau hinschauen.'],
      ['Ein Sprung ins kalte Wasser', 'Keine Sorge, wir bleiben trocken.'],
    ],
  },
]
