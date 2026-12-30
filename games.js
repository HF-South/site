const GAMES = [
  { name: "Assassin's Creed Origins", image: "covers/ac-origins.jpg", percent: 100, platinum: 1, gold: 2, silver: 21, bronze: 44 },
  { name: "Minecraft (including set 2)", image: "covers/7101795-minecraft-playstation-4-edition-playstation-4-front-cover.jpg", percent: 100,  platinum: 1, gold: 15, silver: 41,  bronze: 93 },
  { name: "Grand Theft Auto V", image: "covers/gta5.png", percent: 1,  platinum: 0, gold: 0, silver: 0,  bronze: 1 },
  { name: "Red Dead Redemption 2", image: "covers/redded2.jpg", percent: 1,  platinum: 0, gold: 0, silver: 0,  bronze: 1 },
  { name: "Assassin's Creed Valhalla", image: "covers/ac-valhal.jpg", percent: 0,  platinum: 0, gold: 0, silver: 0,  bronze: 0 },
  { name: "Call of Duty: Modern Warfare", image: "covers/codmf.avif", percent: 0,  platinum: 0, gold: 0, silver: 0,  bronze: 0 },
  { name: "Grand Theft Auto: The Trilogy – The Definitive Edition", image: "cases/gtathetrilogy-case.jpg", percent: 0, platinum: 0, gold: 0, silver: 0, bronze: 0 },
  { name: "Assassin's Creed Chronicles", image: "cases/ac-chronicals-case.jpg", percent: 0, platinum: 0, gold: 0, silver: 0, bronze: 0 },
  { name: "Assassin's Creed: The Ezio Collection", image: "cases/ac-ezio-case.jpg", percent: 0, platinum: 0, gold: 0, silver: 0, bronze: 0 },
  { name: "Assassin's Creed IV: Black Flag", image: "cases/ac-flag-case.jpg", percent: 0, platinum: 0, gold: 0, silver: 0, bronze: 0 },
  { name: "Assassin's Creed Odyssey", image: "cases/ac-oddesy.jpg", percent: 0, platinum: 0, gold: 0, silver: 0, bronze: 0 },
  { name: "Assassin's Creed Unity", image: "cases/ac-unity-case.jpg", percent: 0, platinum: 0, gold: 0, silver: 0, bronze: 0 },
  { name: "Battlefield 1", image: "cases/battlefield1-case.jpg", percent: 0, platinum: 0, gold: 0, silver: 0, bronze: 0 },
  { name: "Battlefield V", image: "cases/battlefieldV.jpg", percent: 0, platinum: 0, gold: 0, silver: 0, bronze: 0 },
  { name: "Call of Duty: WWII", image: "cases/cod-ww2.jpg", percent: 0, platinum: 0, gold: 0, silver: 0, bronze: 0 },
];

const OWNED = {
  //PS5:  ["cases/ps5-game1.jpg", "cases/ps5-game2.jpg"],
  PS4: [
    { image: "cases/redded2-case.jpg", name: "Red Dead Redemption 2" },
    { image: "cases/ac-valhal-drakkared-case.jpg", name: "Assassin's Creed Valhalla: Drakkar Edition" },
    { image: "cases/codmf-case.jpg", name: "Call of Duty: Modern Warfare" },
    { image: "cases/gtathetrilogy-case.jpg", name: "Grand Theft Auto: The Trilogy – The Definitive Edition" },
    { image: "cases/minecraft-editions-case.jpg", name: "Minecraft (Special Edition)" },
    { image: "cases/gta5-premium-case.jpg", name: "Grand Theft Auto V: Premium Edition" },
    { image: "cases/minecraft-case.jpg", name: "Minecraft" },
    { image: "cases/gta5-case.png", name: "Grand Theft Auto V" },
    { image: "cases/ac-origin-deluxeedit-case.jpg", name: "Assassin's Creed Origins: Deluxe Edition" },
    { image: "cases/ac-chronicals-case.jpg", name: "Assassin's Creed Chronicles" },
    { image: "cases/ac-ezio-case.jpg", name: "Assassin's Creed: The Ezio Collection" },
    { image: "cases/ac-flag-case.jpg", name: "Assassin's Creed IV: Black Flag" },
    { image: "cases/ac-oddesy.jpg", name: "Assassin's Creed Odyssey" },
    { image: "cases/ac-unity-case.jpg", name: "Assassin's Creed Unity" },
    { image: "cases/battlefield1-case.jpg", name: "Battlefield 1" },
    { image: "cases/battlefieldV.jpg", name: "Battlefield V" },
    { image: "cases/cod-ww2.jpg", name: "Call of Duty: WWII" },
  ],
  //PS3:  ["cases/ps3-game1.jpg"],
  //PS2:  ["cases/ps2-game1.jpg"],
  Wii: [
    { image: "cases/mario-bros-case.jpg", name: "New Super Mario Bros. Wii", color: "#d81f26" },
    { image: "cases/mariokart-case.jpg", name: "Mario Kart Wii" },
    { image: "cases/wii-sports-case.jpg", name: "Wii Sports", sleeve: true },
    { image: "cases/wii-sports-resort-case.jpg", name: "Wii Sports Resort", sleeve: true },
  ],
};

const CONSOLES = [
  //{ name: "PlayStation 5", image: "consoles/ps5.png" },
  { name: "PlayStation 4", image: "consoles/ps4.png" },
  { name: "Wii",           image: "consoles/wii.png" },
];
