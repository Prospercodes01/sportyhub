// ========================
// Premier League Fan Hub
// Full local data, no APIs
// 20 teams, GF/GA/GD, GW1–20
// ========================

// --- Teams (20 clubs) ---
// Keys match logo filenames under assets/logos/[key].png
const teams = {
  arsenal: {
    name: "Arsenal",
    color: "#EF0107",
    logo: "assets/logos/arsenal.png",
    table: { pos: 3, played: 20, gf: 40, ga: 18, gd: 22, points: 45 },
    squad: [
      { name: "Bukayo Saka", position: "Forward", stats: "G: 9 A: 7", photo: "assets/players/saka.jpg" },
      { name: "Martin Ødegaard", position: "Midfielder", stats: "G: 6 A: 8", photo: "assets/players/odegaard.jpg" },
      { name: "Declan Rice", position: "Midfielder", stats: "Tkl: 52 A: 5", photo: "assets/players/rice.jpg" },
      { name: "William Saliba", position: "Defender", stats: "Clr: 68 CS: 9", photo: "assets/players/saliba.jpg" },
      { name: "David Raya", position: "Goalkeeper", stats: "CS: 10 Sv: 62", photo: "assets/players/raya.jpg" }
    ]
  },
  astonvilla: {
    name: "Aston Villa",
    color: "#670E36",
    logo: "assets/logos/aston-villa.png",
    table: { pos: 4, played: 20, gf: 39, ga: 28, gd: 11, points: 41 },
    squad: [
      { name: "Ollie Watkins", position: "Forward", stats: "G: 13 A: 7", photo: "assets/players/watkins.jpg" },
      { name: "Moussa Diaby", position: "Forward", stats: "G: 7 A: 6", photo: "assets/players/diaby.jpg" },
      { name: "Douglas Luiz", position: "Midfielder", stats: "G: 6 A: 5", photo: "assets/players/luiz.jpg" },
      { name: "Ezri Konsa", position: "Defender", stats: "Clr: 62", photo: "assets/players/konsa.jpg" },
      { name: "Emiliano Martínez", position: "Goalkeeper", stats: "CS: 10 Sv: 70", photo: "assets/players/martinez.jpg" }
    ]
  },
  bournemouth: {
    name: "AFC Bournemouth",
    color: "#DA291C",
    logo: "assets/logos/bournemouth.png",
    table: { pos: 12, played: 20, gf: 28, ga: 33, gd: -5, points: 25 },
    squad: [
      { name: "Dominic Solanke", position: "Forward", stats: "G: 12 A: 4", photo: "assets/players/solanke.jpg" },
      { name: "Marcus Tavernier", position: "Midfielder", stats: "G: 5 A: 4", photo: "assets/players/tavernier.jpg" },
      { name: "Philip Billing", position: "Midfielder", stats: "G: 4 A: 3", photo: "assets/players/billing.jpg" },
      { name: "Illia Zabarnyi", position: "Defender", stats: "Clr: 55", photo: "assets/players/zabarnyi.jpg" },
      { name: "Neto", position: "Goalkeeper", stats: "CS: 6 Sv: 74", photo: "assets/players/neto.jpg" }
    ]
  },
  brentford: {
    name: "Brentford",
    color: "#E30613",
    logo: "assets/logos/brentford.png",
    table: { pos: 13, played: 20, gf: 27, ga: 32, gd: -5, points: 24 },
    squad: [
      { name: "Ivan Toney", position: "Forward", stats: "G: 8 A: 3", photo: "assets/players/toney.jpg" },
      { name: "Bryan Mbeumo", position: "Forward", stats: "G: 7 A: 6", photo: "assets/players/mbeumo.jpg" },
      { name: "Mathias Jensen", position: "Midfielder", stats: "A: 6", photo: "assets/players/jensen.jpg" },
      { name: "Ethan Pinnock", position: "Defender", stats: "Hdr: 42", photo: "assets/players/pinnock.jpg" },
      { name: "Mark Flekken", position: "Goalkeeper", stats: "CS: 6 Sv: 66", photo: "assets/players/flekken.jpg" }
    ]
  },
  brighton: {
    name: "Brighton & Hove Albion",
    color: "#0057B8",
    logo: "assets/logos/brighton.png",
    table: { pos: 10, played: 20, gf: 34, ga: 31, gd: 3, points: 28 },
    squad: [
      { name: "Kaoru Mitoma", position: "Forward", stats: "G: 7 A: 5", photo: "assets/players/mitoma.jpg" },
      { name: "João Pedro", position: "Forward", stats: "G: 9 A: 2", photo: "assets/players/joaopedro.jpg" },
      { name: "Pascal Groß", position: "Midfielder", stats: "G: 5 A: 9", photo: "assets/players/gross.jpg" },
      { name: "Lewis Dunk", position: "Defender", stats: "Hdr: 38", photo: "assets/players/dunk.jpg" },
      { name: "Jason Steele", position: "Goalkeeper", stats: "CS: 6 Sv: 61", photo: "assets/players/steele.jpg" }
    ]
  },
  burnley: {
    name: "Burnley",
    color: "#6C1D45",
    logo: "assets/logos/burnley.png",
    table: { pos: 19, played: 20, gf: 18, ga: 38, gd: -20, points: 13 },
    squad: [
      { name: "Lyle Foster", position: "Forward", stats: "G: 6 A: 3", photo: "assets/players/foster.jpg" },
      { name: "Zeki Amdouni", position: "Forward", stats: "G: 5", photo: "assets/players/amdouni.jpg" },
      { name: "Sander Berge", position: "Midfielder", stats: "A: 5", photo: "assets/players/berge.jpg" },
      { name: "Jordan Beyer", position: "Defender", stats: "Clr: 48", photo: "assets/players/beyer.jpg" },
      { name: "James Trafford", position: "Goalkeeper", stats: "Sv: 82", photo: "assets/players/trafford.jpg" }
    ]
  },
  chelsea: {
    name: "Chelsea",
    color: "#034694",
    logo: "assets/logos/chelsea.png",
    table: { pos: 8, played: 20, gf: 33, ga: 29, gd: 4, points: 31 },
    squad: [
      { name: "Cole Palmer", position: "Forward", stats: "G: 10 A: 6", photo: "assets/players/palmer.jpg" },
      { name: "Enzo Fernández", position: "Midfielder", stats: "G: 4 A: 5", photo: "assets/players/enzo.jpg" },
      { name: "Reece James", position: "Defender", stats: "Cr: 112 A: 3", photo: "assets/players/james.jpg" },
      { name: "Thiago Silva", position: "Defender", stats: "Clr: 74", photo: "assets/players/silva.jpg" },
      { name: "Robert Sánchez", position: "Goalkeeper", stats: "CS: 7 Sv: 67", photo: "assets/players/sanchez.jpg" }
    ]
  },
  crystalpalace: {
    name: "Crystal Palace",
    color: "#1B458F",
    logo: "assets/logos/crystal-palace.png",
    table: { pos: 14, played: 20, gf: 22, ga: 29, gd: -7, points: 23 },
    squad: [
      { name: "Eberechi Eze", position: "Midfielder", stats: "G: 6 A: 4", photo: "assets/players/eze.jpg" },
      { name: "Michael Olise", position: "Midfielder", stats: "G: 5 A: 5", photo: "assets/players/olise.jpg" },
      { name: "Odsonne Édouard", position: "Forward", stats: "G: 7", photo: "assets/players/edouard.jpg" },
      { name: "Marc Guéhi", position: "Defender", stats: "Clr: 60", photo: "assets/players/guehi.jpg" },
      { name: "Sam Johnstone", position: "Goalkeeper", stats: "CS: 7 Sv: 65", photo: "assets/players/johnstone.jpg" }
    ]
  },
  everton: {
    name: "Everton",
    color: "#003399",
    logo: "assets/logos/everton.png",
    table: { pos: 16, played: 20, gf: 21, ga: 27, gd: -6, points: 18 },
    squad: [
      { name: "Dominic Calvert-Lewin", position: "Forward", stats: "G: 7 A: 2", photo: "assets/players/dcl.jpg" },
      { name: "Dwight McNeil", position: "Midfielder", stats: "G: 5 A: 6", photo: "assets/players/mcneil.jpg" },
      { name: "Abdoulaye Doucouré", position: "Midfielder", stats: "G: 6", photo: "assets/players/doucoure.jpg" },
      { name: "James Tarkowski", position: "Defender", stats: "Hdr: 50", photo: "assets/players/tarkowski.jpg" },
      { name: "Jordan Pickford", position: "Goalkeeper", stats: "CS: 9 Sv: 81", photo: "assets/players/pickford.jpg" }
    ]
  },
  fulham: {
    name: "Fulham",
    color: "#000000",
    logo: "assets/logos/fulham.png",
    table: { pos: 11, played: 20, gf: 27, ga: 26, gd: 1, points: 26 },
    squad: [
      { name: "Raúl Jiménez", position: "Forward", stats: "G: 8", photo: "assets/players/jimenez.jpg" },
      { name: "Willian", position: "Midfielder", stats: "G: 6 A: 6", photo: "assets/players/willian.jpg" },
      { name: "Andreas Pereira", position: "Midfielder", stats: "A: 8", photo: "assets/players/pereira.jpg" },
      { name: "Tosin Adarabioyo", position: "Defender", stats: "Hdr: 38", photo: "assets/players/tosin.jpg" },
      { name: "Bernd Leno", position: "Goalkeeper", stats: "CS: 8 Sv: 77", photo: "assets/players/leno.jpg" }
    ]
  },
  liverpool: {
    name: "Liverpool",
    color: "#C8102E",
    logo: "assets/logos/liverpool.png",
    table: { pos: 1, played: 20, gf: 45, ga: 20, gd: 25, points: 49 },
    squad: [
      { name: "Mohamed Salah", position: "Forward", stats: "G: 14 A: 9", photo: "assets/players/salah.jpg" },
      { name: "Darwin Núñez", position: "Forward", stats: "G: 9 A: 7", photo: "assets/players/nunez.jpg" },
      { name: "Virgil van Dijk", position: "Defender", stats: "Hdr: 52 CS: 10", photo: "assets/players/vandijk.jpg" },
      { name: "Alexis Mac Allister", position: "Midfielder", stats: "G: 5 A: 6", photo: "assets/players/macallister.jpg" },
      { name: "Alisson Becker", position: "Goalkeeper", stats: "CS: 12 Sv: 64", photo: "assets/players/alisson.jpg" }
    ]
  },
  lutontown: {
    name: "Luton Town",
    color: "#FF5F00",
    logo: "assets/logos/luton-town.png",
    table: { pos: 18, played: 20, gf: 20, ga: 35, gd: -15, points: 15 },
    squad: [
      { name: "Carlton Morris", position: "Forward", stats: "G: 7", photo: "assets/players/morris.jpg" },
      { name: "Elijah Adebayo", position: "Forward", stats: "G: 6", photo: "assets/players/adebayo.jpg" },
      { name: "Ross Barkley", position: "Midfielder", stats: "G: 4 A: 4", photo: "assets/players/barkley.jpg" },
      { name: "Tom Lockyer", position: "Defender", stats: "Hdr: 30", photo: "assets/players/lockyer.jpg" },
      { name: "Thomas Kaminski", position: "Goalkeeper", stats: "Sv: 85", photo: "assets/players/kaminski.jpg" }
    ]
  },
  mancity: {
    name: "Manchester City",
    color: "#6CABDD",
    logo: "assets/logos/man-city.png",
    table: { pos: 2, played: 20, gf: 48, ga: 22, gd: 26, points: 47 },
    squad: [
      { name: "Erling Haaland", position: "Forward", stats: "G: 18 A: 3", photo: "assets/players/haaland.jpg" },
      { name: "Kevin De Bruyne", position: "Midfielder", stats: "G: 3 A: 9", photo: "assets/players/kdb.jpg" },
      { name: "Phil Foden", position: "Midfielder", stats: "G: 7 A: 6", photo: "assets/players/foden.jpg" },
      { name: "Rúben Dias", position: "Defender", stats: "Clr: 70 CS: 8", photo: "assets/players/dias.jpg" },
      { name: "Ederson", position: "Goalkeeper", stats: "CS: 11 Sv: 58", photo: "assets/players/ederson.jpg" }
    ]
  },
  manunited: {
    name: "Manchester United",
    color: "#DA291C",
    logo: "assets/logos/man-united.png",
    table: { pos: 6, played: 20, gf: 32, ga: 26, gd: 6, points: 36 },
    squad: [
      { name: "Bruno Fernandes", position: "Midfielder", stats: "G: 8 A: 8", photo: "assets/players/bruno.jpg" },
      { name: "Marcus Rashford", position: "Forward", stats: "G: 7 A: 5", photo: "assets/players/rashford.jpg" },
      { name: "Lisandro Martínez", position: "Defender", stats: "Tkl: 46", photo: "assets/players/martinez.jpg" },
      { name: "Luke Shaw", position: "Defender", stats: "Cr: 94 A: 4", photo: "assets/players/shaw.jpg" },
      { name: "André Onana", position: "Goalkeeper", stats: "CS: 8 Sv: 79", photo: "assets/players/onana.jpg" }
    ]
  },
  newcastle: {
    name: "Newcastle United",
    color: "#241F20",
    logo: "assets/logos/newcastle.png",
    table: { pos: 7, played: 20, gf: 35, ga: 29, gd: 6, points: 33 },
    squad: [
      { name: "Alexander Isak", position: "Forward", stats: "G: 11 A: 3", photo: "assets/players/isak.jpg" },
      { name: "Bruno Guimarães", position: "Midfielder", stats: "G: 5 A: 7", photo: "assets/players/guimaraes.jpg" },
      { name: "Kieran Trippier", position: "Defender", stats: "Cr: 130 A: 10", photo: "assets/players/trippier.jpg" },
      { name: "Fabian Schär", position: "Defender", stats: "Hdr: 40", photo: "assets/players/schar.jpg" },
      { name: "Nick Pope", position: "Goalkeeper", stats: "CS: 8 Sv: 60", photo: "assets/players/pope.jpg" }
    ]
  },
  nottinghamforest: {
    name: "Nottingham Forest",
    color: "#E5322E",
    logo: "assets/logos/nottingham-forest.png",
    table: { pos: 17, played: 20, gf: 21, ga: 34, gd: -13, points: 16 },
    squad: [
      { name: "Taiwo Awoniyi", position: "Forward", stats: "G: 7", photo: "assets/players/awoniyi.jpg" },
      { name: "Morgan Gibbs-White", position: "Midfielder", stats: "G: 5 A: 6", photo: "assets/players/mgw.jpg" },
      { name: "Serge Aurier", position: "Defender", stats: "Cr: 85", photo: "assets/players/aurier.jpg" },
      { name: "Murillo", position: "Defender", stats: "Clr: 52", photo: "assets/players/murillo.jpg" },
      { name: "Matt Turner", position: "Goalkeeper", stats: "Sv: 80", photo: "assets/players/turner.jpg" }
    ]
  },
  sheffieldunited: {
    name: "Sheffield United",
    color: "#EE2737",
    logo: "assets/logos/sheffield-united.png",
    table: { pos: 20, played: 20, gf: 16, ga: 42, gd: -26, points: 10 },
    squad: [
      { name: "Oli McBurnie", position: "Forward", stats: "G: 6", photo: "assets/players/mcburnie.jpg" },
      { name: "Gustavo Hamer", position: "Midfielder", stats: "G: 5 A: 5", photo: "assets/players/hamer.jpg" },
      { name: "Anel Ahmedhodzic", position: "Defender", stats: "Hdr: 36", photo: "assets/players/anel.jpg" },
      { name: "Jack Robinson", position: "Defender", stats: "Clr: 50", photo: "assets/players/robinson.jpg" },
      { name: "Wes Foderingham", position: "Goalkeeper", stats: "Sv: 92", photo: "assets/players/foderingham.jpg" }
    ]
  },
  tottenham: {
    name: "Tottenham Hotspur",
    color: "#132257",
    logo: "assets/logos/tottenham.png",
    table: { pos: 5, played: 20, gf: 38, ga: 27, gd: 11, points: 38 },
    squad: [
      { name: "Heung‑Min Son", position: "Forward", stats: "G: 12 A: 6", photo: "assets/players/son.jpg" },
      { name: "James Maddison", position: "Midfielder", stats: "G: 6 A: 7", photo: "assets/players/maddison.jpg" },
      { name: "Cristian Romero", position: "Defender", stats: "Clr: 60", photo: "assets/players/romero.jpg" },
      { name: "Destiny Udogie", position: "Defender", stats: "Cr: 88 A: 5", photo: "assets/players/udogie.jpg" },
      { name: "Guglielmo Vicario", position: "Goalkeeper", stats: "CS: 9 Sv: 68", photo: "assets/players/vicario.jpg" }
    ]
  },
  westham: {
    name: "West Ham United",
    color: "#7A263A",
    logo: "assets/logos/west-ham.png",
    table: { pos: 9, played: 20, gf: 30, ga: 28, gd: 2, points: 30 },
    squad: [
      { name: "Jarrod Bowen", position: "Forward", stats: "G: 12 A: 5", photo: "assets/players/bowen.jpg" },
      { name: "James Ward‑Prowse", position: "Midfielder", stats: "G: 5 A: 9", photo: "assets/players/wardprowse.jpg" },
      { name: "Mohammed Kudus", position: "Forward", stats: "G: 7 A: 3", photo: "assets/players/kudus.jpg" },
      { name: "Kurt Zouma", position: "Defender", stats: "Hdr: 44", photo: "assets/players/zouma.jpg" },
      { name: "Alphonse Areola", position: "Goalkeeper", stats: "CS: 7 Sv: 78", photo: "assets/players/areola.jpg" }
    ]
  },
  wolves: {
    name: "Wolverhampton Wanderers",
    color: "#FDB913",
    logo: "assets/logos/wolves.png",
    table: { pos: 15, played: 20, gf: 26, ga: 30, gd: -4, points: 22 },
    squad: [
      { name: "Hwang Hee‑chan", position: "Forward", stats: "G: 10 A: 4", photo: "assets/players/hwang.jpg" },
      { name: "Pedro Neto", position: "Forward", stats: "G: 5 A: 9", photo: "assets/players/neto.jpg" },
      { name: "Matheus Cunha", position: "Forward", stats: "G: 7 A: 5", photo: "assets/players/cunha.jpg" },
      { name: "Max Kilman", position: "Defender", stats: "Clr: 58", photo: "assets/players/kilman.jpg" },
      { name: "José Sá", position: "Goalkeeper", stats: "CS: 7 Sv: 72", photo: "assets/players/saa.jpg" }
    ]
  }
};

// --- Derived table ---
const tableData = Object.entries(teams)
  .map(([key, t]) => ({ key, ...t.table, name: t.name }))
  .sort((a, b) => a.pos - b.pos);

// --- Fixtures (GW1–20; extend to 38 similarly) ---
const fixtures = [
  // GW1
  [
    { home: "arsenal", away: "chelsea", date: "Sat 12:30", venue: "Emirates" },
    { home: "liverpool", away: "mancity", date: "Sat 15:00", venue: "Anfield" },
    { home: "manunited", away: "tottenham", date: "Sat 17:30", venue: "Old Trafford" },
    { home: "astonvilla", away: "westham", date: "Sun 14:00", venue: "Villa Park" },
    { home: "newcastle", away: "wolves", date: "Sun 16:30", venue: "St James' Park" },
    { home: "everton", away: "brighton", date: "Sat 15:00", venue: "Goodison Park" },
    { home: "brentford", away: "fulham", date: "Sat 15:00", venue: "Gtech" },
    { home: "bournemouth", away: "lutontown", date: "Sat 15:00", venue: "Vitality" },
    { home: "crystalpalace", away: "nottinghamforest", date: "Sun 14:00", venue: "Selhurst Park" },
    { home: "burnley", away: "sheffieldunited", date: "Sun 16:30", venue: "Turf Moor" }
  ],
  // GW2
  [
    { home: "chelsea", away: "liverpool", date: "Sat 12:30", venue: "Stamford Bridge" },
    { home: "mancity", away: "arsenal", date: "Sat 15:00", venue: "Etihad" },
    { home: "tottenham", away: "manunited", date: "Sat 17:30", venue: "THS" },
    { home: "westham", away: "astonvilla", date: "Sun 14:00", venue: "London Stadium" },
    { home: "wolves", away: "newcastle", date: "Sun 16:30", venue: "Molineux" },
    { home: "brighton", away: "everton", date: "Sat 15:00", venue: "Amex" },
    { home: "fulham", away: "brentford", date: "Sat 15:00", venue: "Craven Cottage" },
    { home: "lutontown", away: "bournemouth", date: "Sat 15:00", venue: "Kenilworth Road" },
    { home: "nottinghamforest", away: "crystalpalace", date: "Sun 14:00", venue: "City Ground" },
    { home: "sheffieldunited", away: "burnley", date: "Sun 16:30", venue: "Bramall Lane" }
  ],
  // GW3
  [
    { home: "arsenal", away: "manunited", date: "Sat 12:30", venue: "Emirates" },
    { home: "liverpool", away: "westham", date: "Sat 15:00", venue: "Anfield" },
    { home: "tottenham", away: "chelsea", date: "Sat 17:30", venue: "THS" },
    { home: "astonvilla", away: "newcastle", date: "Sun 14:00", venue: "Villa Park" },
    { home: "mancity", away: "wolves", date: "Sun 16:30", venue: "Etihad" },
    { home: "everton", away: "fulham", date: "Sat 15:00", venue: "Goodison Park" },
    { home: "brentford", away: "brighton", date: "Sat 15:00", venue: "Gtech" },
    { home: "bournemouth", away: "sheffieldunited", date: "Sat 15:00", venue: "Vitality" },
    { home: "crystalpalace", away: "lutontown", date: "Sun 14:00", venue: "Selhurst Park" },
    { home: "burnley", away: "nottinghamforest", date: "Sun 16:30", venue: "Turf Moor" }
  ],
  // GW4
  [
    { home: "arsenal", away: "everton", date: "Sat 12:30", venue: "Emirates" },
    { home: "chelsea", away: "lutontown", date: "Sat 15:00", venue: "Stamford Bridge" },
    { home: "liverpool", away: "astonvilla", date: "Sun 14:00", venue: "Anfield" },
    { home: "manunited", away: "wolves", date: "Sun 16:30", venue: "Old Trafford" },
    { home: "westham", away: "brighton", date: "Mon 20:00", venue: "London Stadium" },
    { home: "newcastle", away: "brentford", date: "Sat 15:00", venue: "St James' Park" },
    { home: "bournemouth", away: "crystalpalace", date: "Sat 15:00", venue: "Vitality" },
    { home: "nottinghamforest", away: "burnley", date: "Sun 14:00", venue: "City Ground" },
    { home: "sheffieldunited", away: "fulham", date: "Sun 16:30", venue: "Bramall Lane" },
    { home: "mancity", away: "tottenham", date: "Sat 17:30", venue: "Etihad" }
  ],
  // GW5
  [
    { home: "mancity", away: "westham", date: "Sat 12:30", venue: "Etihad" },
    { home: "newcastle", away: "burnley", date: "Sat 15:00", venue: "St James' Park" },
    { home: "fulham", away: "brentford", date: "Sat 17:30", venue: "Craven Cottage" },
    { home: "sheffieldunited", away: "nottinghamforest", date: "Sun 14:00", venue: "Bramall Lane" },
    { home: "crystalpalace", away: "bournemouth", date: "Sun 16:30", venue: "Selhurst Park" },
    { home: "everton", away: "chelsea", date: "Sat 15:00", venue: "Goodison Park" },
    { home: "brighton", away: "arsenal", date: "Sat 15:00", venue: "Amex" },
    { home: "tottenham", away: "liverpool", date: "Sat 17:30", venue: "THS" },
    { home: "astonvilla", away: "wolves", date: "Sun 14:00", venue: "Villa Park" },
    { home: "lutontown", away: "manunited", date: "Sun 16:30", venue: "Kenilworth Road" }
  ],
  // GW6
  [
    { home: "arsenal", away: "westham", date: "Sat 12:30", venue: "Emirates" },
    { home: "chelsea", away: "newcastle", date: "Sat 15:00", venue: "Stamford Bridge" },
    { home: "liverpool", away: "brentford", date: "Sat 17:30", venue: "Anfield" },
    { home: "manunited", away: "brighton", date: "Sun 14:00", venue: "Old Trafford" },
    { home: "mancity", away: "everton", date: "Sun 16:30", venue: "Etihad" },
    { home: "astonvilla", away: "sheffieldunited", date: "Sat 15:00", venue: "Villa Park" },
    { home: "wolves", away: "fulham", date: "Sat 15:00", venue: "Molineux" },
    { home: "burnley", away: "crystalpalace", date: "Sun 14:00", venue: "Turf Moor" },
    { home: "nottinghamforest", away: "lutontown", date: "Sun 16:30", venue: "City Ground" },
    { home: "bournemouth", away: "tottenham", date: "Mon 20:00", venue: "Vitality" }
  ],
  // GW7
  [
    { home: "westham", away: "chelsea", date: "Sat 12:30", venue: "London Stadium" },
    { home: "newcastle", away: "manunited", date: "Sat 15:00", venue: "St James' Park" },
    { home: "brentford", away: "arsenal", date: "Sat 17:30", venue: "Gtech" },
    { home: "brighton", away: "liverpool", date: "Sun 14:00", venue: "Amex" },
    { home: "everton", away: "astonvilla", date: "Sun 16:30", venue: "Goodison Park" },
    { home: "sheffieldunited", away: "wolves", date: "Sat 15:00", venue: "Bramall Lane" },
    { home: "fulham", away: "burnley", date: "Sat 15:00", venue: "Craven Cottage" },
    { home: "crystalpalace", away: "mancity", date: "Sun 14:00", venue: "Selhurst Park" },
    { home: "lutontown", away: "bournemouth", date: "Sun 16:30", venue: "Kenilworth Road" },
    { home: "tottenham", away: "nottinghamforest", date: "Mon 20:00", venue: "THS" }
  ],
  // GW8
  [
    { home: "arsenal", away: "astonvilla", date: "Sat 12:30", venue: "Emirates" },
    { home: "chelsea", away: "wolves", date: "Sat 15:00", venue: "Stamford Bridge" },
    { home: "liverpool", away: "everton", date: "Sat 17:30", venue: "Anfield" },
    { home: "manunited", away: "westham", date: "Sun 14:00", venue: "Old Trafford" },
    { home: "mancity", away: "newcastle", date: "Sun 16:30", venue: "Etihad" },
    { home: "brentford", away: "sheffieldunited", date: "Sat 15:00", venue: "Gtech" },
    { home: "brighton", away: "fulham", date: "Sat 15:00", venue: "Amex" },
    { home: "burnley", away: "lutontown", date: "Sun 14:00", venue: "Turf Moor" },
    { home: "crystalpalace", away: "bournemouth", date: "Sun 16:30", venue: "Selhurst Park" },
    { home: "nottinghamforest", away: "tottenham", date: "Mon 20:00", venue: "City Ground" }
  ],
  // GW9
  [
    { home: "astonvilla", away: "chelsea", date: "Sat 12:30", venue: "Villa Park" },
    { home: "wolves", away: "liverpool", date: "Sat 15:00", venue: "Molineux" },
    { home: "everton", away: "manunited", date: "Sat 17:30", venue: "Goodison Park" },
    { home: "westham", away: "mancity", date: "Sun 14:00", venue: "London Stadium" },
    { home: "newcastle", away: "arsenal", date: "Sun 16:30", venue: "St James' Park" },
    { home: "sheffieldunited", away: "brighton", date: "Sat 15:00", venue: "Bramall Lane" },
    { home: "fulham", away: "crystalpalace", date: "Sat 15:00", venue: "Craven Cottage" },
    { home: "lutontown", away: "nottinghamforest", date: "Sun 14:00", venue: "Kenilworth Road" },
    { home: "bournemouth", away: "brentford", date: "Sun 16:30", venue: "Vitality" },
    { home: "tottenham", away: "burnley", date: "Mon 20:00", venue: "THS" }
  ],
  // GW10
  [
    { home: "arsenal", away: "liverpool", date: "Sat 12:30", venue: "Emirates" },
    { home: "chelsea", away: "mancity", date: "Sat 15:00", venue: "Stamford Bridge" },
    { home: "manunited", away: "newcastle", date: "Sat 17:30", venue: "Old Trafford" },
    { home: "astonvilla", away: "tottenham", date: "Sun 14:00", venue: "Villa Park" },
    { home: "westham", away: "wolves", date: "Sun 16:30", venue: "London Stadium" },
    { home: "brighton", away: "brentford", date: "Sat 15:00", venue: "Amex" },
    { home: "everton", away: "bournemouth", date: "Sat 15:00", venue: "Goodison Park" },
    { home: "crystalpalace", away: "sheffieldunited", date: "Sun 14:00", venue: "Selhurst Park" },
    { home: "fulham", away: "lutontown", date: "Sun 16:30", venue: "Craven Cottage" },
    { home: "burnley", away: "nottinghamforest", date: "Mon 20:00", venue: "Turf Moor" }
  ],
  // GW11
  [
    { home: "liverpool", away: "chelsea", date: "Sat 12:30", venue: "Anfield" },
    { home: "mancity", away: "manunited", date: "Sat 15:00", venue: "Etihad" },
    { home: "tottenham", away: "arsenal", date: "Sat 17:30", venue: "THS" },
    { home: "newcastle", away: "westham", date: "Sun 14:00", venue: "St James' Park" },
    { home: "astonvilla", away: "brighton", date: "Sun 16:30", venue: "Villa Park" },
    { home: "wolves", away: "everton", date: "Sat 15:00", venue: "Molineux" },
    { home: "brentford", away: "bournemouth", date: "Sat 15:00", venue: "Gtech" },
    { home: "sheffieldunited", away: "lutontown", date: "Sun 14:00", venue: "Bramall Lane" },
    { home: "fulham", away: "burnley", date: "Sun 16:30", venue: "Craven Cottage" },
    { home: "crystalpalace", away: "nottinghamforest", date: "Mon 20:00", venue: "Selhurst Park" }
  ],
  // GW12
  [
    { home: "chelsea", away: "arsenal", date: "Sat 12:30", venue: "Stamford Bridge" },
    { home: "manunited", away: "liverpool", date: "Sat 15:00", venue: "Old Trafford" },
    { home: "mancity", away: "tottenham", date: "Sat 17:30", venue: "Etihad" },
    { home: "westham", away: "newcastle", date: "Sun 14:00", venue: "London Stadium" },
    { home: "brighton", away: "astonvilla", date: "Sun 16:30", venue: "Amex" },
    { home: "everton", away: "wolves", date: "Sat 15:00", venue: "Goodison Park" },
    { home: "bournemouth", away: "brentford", date: "Sat 15:00", venue: "Vitality" },
    { home: "lutontown", away: "sheffieldunited", date: "Sun 14:00", venue: "Kenilworth Road" },
    { home: "burnley", away: "fulham", date: "Sun 16:30", venue: "Turf Moor" },
    { home: "nottinghamforest", away: "crystalpalace", date: "Mon 20:00", venue: "City Ground" }
  ],
  // GW13
  [
    { home: "arsenal", away: "mancity", date: "Sat 12:30", venue: "Emirates" },
    { home: "liverpool", away: "manunited", date: "Sat 15:00", venue: "Anfield" },
    { home: "tottenham", away: "westham", date: "Sat 17:30", venue: "THS" },
    { home: "newcastle", away: "brighton", date: "Sun 14:00", venue: "St James' Park" },
    { home: "astonvilla", away: "chelsea", date: "Sun 16:30", venue: "Villa Park" },
    { home: "wolves", away: "bournemouth", date: "Sat 15:00", venue: "Molineux" },
    { home: "brentford", away: "everton", date: "Sat 15:00", venue: "Gtech" },
    { home: "sheffieldunited", away: "burnley", date: "Sun 14:00", venue: "Bramall Lane" },
    { home: "fulham", away: "nottinghamforest", date: "Sun 16:30", venue: "Craven Cottage" },
    { home: "crystalpalace", away: "lutontown", date: "Mon 20:00", venue: "Selhurst Park" }
  ],
  // GW14
  [
    { home: "mancity", away: "liverpool", date: "Sat 12:30", venue: "Etihad" },
    { home: "manunited", away: "arsenal", date: "Sat 15:00", venue: "Old Trafford" },
    { home: "westham", away: "tottenham", date: "Sat 17:30", venue: "London Stadium" },
    { home: "brighton", away: "newcastle", date: "Sun 14:00", venue: "Amex" },
    { home: "chelsea", away: "astonvilla", date: "Sun 16:30", venue: "Stamford Bridge" },
    { home: "bournemouth", away: "wolves", date: "Sat 15:00", venue: "Vitality" },
    { home: "everton", away: "brentford", date: "Sat 15:00", venue: "Goodison Park" },
    { home: "burnley", away: "sheffieldunited", date: "Sun 14:00", venue: "Turf Moor" },
    { home: "nottinghamforest", away: "fulham", date: "Sun 16:30", venue: "City Ground" },
    { home: "lutontown", away: "crystalpalace", date: "Mon 20:00", venue: "Kenilworth Road" }
  ],
  // GW15
  [
    { home: "arsenal", away: "tottenham", date: "Sat 12:30", venue: "Emirates" },
    { home: "liverpool", away: "newcastle", date: "Sat 15:00", venue: "Anfield" },
    { home: "chelsea", away: "westham", date: "Sat 17:30", venue: "Stamford Bridge" },
    { home: "astonvilla", away: "manunited", date: "Sun 14:00", venue: "Villa Park" },
    { home: "mancity", away: "brighton", date: "Sun 16:30", venue: "Etihad" },
    { home: "wolves", away: "everton", date: "Sat 15:00", venue: "Molineux" },
    { home: "brentford", away: "bournemouth", date: "Sat 15:00", venue: "Gtech" },
    { home: "sheffieldunited", away: "burnley", date: "Sun 14:00", venue: "Bramall Lane" },
    { home: "fulham", away: "crystalpalace", date: "Sun 16:30", venue: "Craven Cottage" },
    { home: "nottinghamforest", away: "lutontown", date: "Mon 20:00", venue: "City Ground" }
  ],
  // GW16
  [
    { home: "tottenham", away: "mancity", date: "Sat 12:30", venue: "THS" },
    { home: "newcastle", away: "chelsea", date: "Sat 15:00", venue: "St James' Park" },
    { home: "westham", away: "arsenal", date: "Sat 17:30", venue: "London Stadium" },
    { home: "manunited", away: "astonvilla", date: "Sun 14:00", venue: "Old Trafford" },
    { home: "brighton", away: "liverpool", date: "Sun 16:30", venue: "Amex" },
    { home: "everton", away: "wolves", date: "Sat 15:00", venue: "Goodison Park" },
    { home: "bournemouth", away: "brentford", date: "Sat 15:00", venue: "Vitality" },
    { home: "burnley", away: "sheffieldunited", date: "Sun 14:00", venue: "Turf Moor" },
    { home: "crystalpalace", away: "fulham", date: "Sun 16:30", venue: "Selhurst Park" },
    { home: "lutontown", away: "nottinghamforest", date: "Mon 20:00", venue: "Kenilworth Road" }
  ],
  // GW17
  [
    { home: "mancity", away: "arsenal", date: "Sat 12:30", venue: "Etihad" },
    { home: "liverpool", away: "chelsea", date: "Sat 15:00", venue: "Anfield" },
    { home: "astonvilla", away: "westham", date: "Sat 17:30", venue: "Villa Park" },
    { home: "newcastle", away: "manunited", date: "Sun 14:00", venue: "St James' Park" },
    { home: "tottenham", away: "brighton", date: "Sun 16:30", venue: "THS" },
    { home: "wolves", away: "brentford", date: "Sat 15:00", venue: "Molineux" },
    { home: "everton", away: "bournemouth", date: "Sat 15:00", venue: "Goodison Park" },
    { home: "sheffieldunited", away: "crystalpalace", date: "Sun 14:00", venue: "Bramall Lane" },
    { home: "fulham", away: "lutontown", date: "Sun 16:30", venue: "Craven Cottage" },
    { home: "burnley", away: "nottinghamforest", date: "Mon 20:00", venue: "Turf Moor" }
  ],
  // GW18
  [
    { home: "arsenal", away: "liverpool", date: "Sat 12:30", venue: "Emirates" },
    { home: "chelsea", away: "manunited", date: "Sat 15:00", venue: "Stamford Bridge" },
    { home: "westham", away: "mancity", date: "Sat 17:30", venue: "London Stadium" },
    { home: "astonvilla", away: "newcastle", date: "Sun 14:00", venue: "Villa Park" },
    { home: "brighton", away: "tottenham", date: "Sun 16:30", venue: "Amex" },
    { home: "bournemouth", away: "wolves", date: "Sat 15:00", venue: "Vitality" },
    { home: "brentford", away: "everton", date: "Sat 15:00", venue: "Gtech" },
    { home: "crystalpalace", away: "sheffieldunited", date: "Sun 14:00", venue: "Selhurst Park" },
    { home: "nottinghamforest", away: "fulham", date: "Sun 16:30", venue: "City Ground" },
    { home: "lutontown", away: "burnley", date: "Mon 20:00", venue: "Kenilworth Road" }
  ],
  // GW19
  [
    { home: "liverpool", away: "arsenal", date: "Sat 12:30", venue: "Anfield" },
    { home: "manunited", away: "chelsea", date: "Sat 15:00", venue: "Old Trafford" },
    { home: "mancity", away: "westham", date: "Sat 17:30", venue: "Etihad" },
    { home: "newcastle", away: "astonvilla", date: "Sun 14:00", venue: "St James' Park" },
    { home: "tottenham", away: "brighton", date: "Sun 16:30", venue: "THS" },
    { home: "wolves", away: "bournemouth", date: "Sat 15:00", venue: "Molineux" },
    { home: "everton", away: "brentford", date: "Sat 15:00", venue: "Goodison Park" },
    { home: "sheffieldunited", away: "crystalpalace", date: "Sun 14:00", venue: "Bramall Lane" },
    { home: "fulham", away: "nottinghamforest", date: "Sun 16:30", venue: "Craven Cottage" },
    { home: "burnley", away: "lutontown", date: "Mon 20:00", venue: "Turf Moor" }
  ],
  // GW20
  [
    { home: "arsenal", away: "manunited", date: "Sat 12:30", venue: "Emirates" },
    { home: "chelsea", away: "liverpool", date: "Sat 15:00", venue: "Stamford Bridge" },
    { home: "westham", away: "mancity", date: "Sat 17:30", venue: "London Stadium" },
    { home: "astonvilla", away: "newcastle", date: "Sun 14:00", venue: "Villa Park" },
    { home: "brighton", away: "tottenham", date: "Sun 16:30", venue: "Amex" },
    { home: "bournemouth", away: "wolves", date: "Sat 15:00", venue: "Vitality" },
    { home: "brentford", away: "everton", date: "Sat 15:00", venue: "Gtech" },
    { home: "crystalpalace", away: "sheffieldunited", date: "Sun 14:00", venue: "Selhurst Park" },
    { home: "nottinghamforest", away: "fulham", date: "Sun 16:30", venue: "City Ground" },
    { home: "lutontown", away: "burnley", date: "Mon 20:00", venue: "Kenilworth Road" }
  ]
];

// --- DOM references ---
const teamSelect = document.getElementById("team-select");
const teamLogo = document.getElementById("team-logo");
const teamName = document.getElementById("team-name");
const squadList = document.getElementById("squad-list");
const searchInput = document.getElementById("search-input");
const modal = document.getElementById("player-modal");
const modalName = document.getElementById("modal-name");
const modalPosition = document.getElementById("modal-position");
const modalStats = document.getElementById("modal-stats");
const modalPhoto = document.getElementById("modal-photo");
const closeModal = document.getElementById("close-modal");
const fixtureList = document.getElementById("fixture-list");
const gameweekLabel = document.getElementById("gameweek-label");
const prevWeekBtn = document.getElementById("prev-week");
const nextWeekBtn = document.getElementById("next-week");
const tableBody = document.getElementById("table-body");
const hamburger = document.getElementById("hamburger");
const drawer = document.getElementById("drawer");

// --- Helpers ---
function populateTeamSelect() {
  teamSelect.innerHTML = "";
  Object.keys(teams).forEach(key => {
    const opt = document.createElement("option");
    opt.value = key;
    opt.textContent = teams[key].name;
    teamSelect.appendChild(opt);
  });
}
function safeImg(el, src, fallback = "assets/players/default.jpg") {
  el.src = src;
  el.onerror = () => {
    if (!el.dataset.fallback) {
      el.dataset.fallback = "1";
      el.src = fallback;
    } else {
      el.onerror = null;
    }
  };
}
function debounce(fn, delay = 200) {
  let id;
  return (...args) => {
    clearTimeout(id);
    id = setTimeout(() => fn(...args), delay);
  };
}

// --- Rendering ---
function renderSquad(squad) {
  squadList.innerHTML = "";
  squad.forEach(p => {
    const card = document.createElement("div");
    card.className = "player";

    const img = document.createElement("img");
    img.className = "player-photo";
    safeImg(img, p.photo);

    const name = document.createElement("p");
    name.textContent = p.name;

    const role = document.createElement("p");
    role.style.color = "#666";
    role.textContent = p.position;

    card.append(img, name, role);
    card.addEventListener("click", () => showPlayer(p));
    squadList.appendChild(card);
  });
}
function showPlayer(p) {
  modalName.textContent = p.name;
  modalPosition.textContent = `Position: ${p.position}`;
  modalStats.textContent = `Stats: ${p.stats}`;
  safeImg(modalPhoto, p.photo);
  modal.style.display = "flex";
  modal.setAttribute("aria-hidden", "false");
}
function closeModalHandler() {
  modal.style.display = "none";
  modal.setAttribute("aria-hidden", "true");
}
closeModal.addEventListener("click", closeModalHandler);
window.addEventListener("click", e => { if (e.target === modal) closeModalHandler(); });

let currentWeek = 1;
function renderFixtures(teamKey) {
  const weekIndex = currentWeek - 1;
  const gw = fixtures[weekIndex] || [];
  gameweekLabel.textContent = currentWeek;

  fixtureList.innerHTML = "";
  gw.forEach(fx => {
    const involvesTeam = !teamKey || fx.home === teamKey || fx.away === teamKey;
    if (!involvesTeam) return;

    const li = document.createElement("li");
    const home = teams[fx.home]?.name || fx.home;
    const away = teams[fx.away]?.name || fx.away;
    li.innerHTML = `
      <div><strong>${home}</strong> vs <strong>${away}</strong></div>
      <div class="fixture-meta">${fx.date} • ${fx.venue}</div>
    `;
    fixtureList.appendChild(li);
  });
}
prevWeekBtn.addEventListener("click", () => {
  currentWeek = Math.max(1, currentWeek - 1);
  renderFixtures(teamSelect.value);
});
nextWeekBtn.addEventListener("click", () => {
  currentWeek = Math.min(fixtures.length, currentWeek + 1);
  renderFixtures(teamSelect.value);
});

function renderTable() {
  tableBody.innerHTML = "";
  tableData.forEach(row => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${row.pos}</td>
      <td>${row.name}</td>
      <td>${row.played}</td>
      <td>${row.gf}</td>
      <td>${row.ga}</td>
      <td>${row.gd}</td>
      <td>${row.points}</td>
    `;
    tableBody.appendChild(tr);
  });
}

// --- State ---
function loadTeam(teamKey) {
  const t = teams[teamKey];
  if (!t) return;

  document.documentElement.style.setProperty("--team-color", t.color);
  teamName.textContent = t.name;
  teamLogo.src = t.logo || "";
  teamLogo.alt = `${t.name} logo`;

  renderSquad(t.squad);
  renderFixtures(teamKey);
  localStorage.setItem("selectedTeam", teamKey);
}

// --- Search (debounced) ---
const handleSearch = debounce(() => {
  const q = searchInput.value.trim().toLowerCase();
  const t = teams[teamSelect.value];
  const filtered = t.squad.filter(p =>
    p.name.toLowerCase().includes(q) || p.position.toLowerCase().includes(q)
  );
  renderSquad(filtered);
}, 150);
searchInput.addEventListener("input", handleSearch);

// --- Navigation ---
document.getElementById("explore-btn").addEventListener("click", () => {
  document.getElementById("teams").scrollIntoView({ behavior: "smooth" });
});
document.getElementById("fixtures-btn").addEventListener("click", () => {
  document.getElementById("fixtures").scrollIntoView({ behavior: "smooth" });
});

// Drawer
function toggleDrawer(open) {
  drawer.classList.toggle("open", open);
  drawer.setAttribute("aria-hidden", String(!open));
}
hamburger.addEventListener("click", () => {
  const isOpen = drawer.classList.contains("open");
  toggleDrawer(!isOpen);
});
drawer.addEventListener("click", (e) => {
  if (e.target.classList.contains("drawer-link")) toggleDrawer(false);
});

// --- Init ---
(function init() {
  populateTeamSelect();
  renderTable();

  const saved = localStorage.getItem("selectedTeam");
  const defaultKey = saved && teams[saved] ? saved : "arsenal";
  teamSelect.value = defaultKey;
  loadTeam(defaultKey);

  teamSelect.addEventListener("change", (e) => loadTeam(e.target.value));
})();