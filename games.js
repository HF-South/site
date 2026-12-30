const GAMES = [
  { name: "Assassin's Creed Origins", image: "covers/ac-origins.jpg", percent: 100, platinum: 1, gold: 2, silver: 21, bronze: 44 },
  { name: "Minecraft (including set 2)", image: "covers/7101795-minecraft-playstation-4-edition-playstation-4-front-cover.jpg", percent: 100,  platinum: 1, gold: 15, silver: 41,  bronze: 93 },
  { name: "Grand Theft Auto V", image: "covers/gta5.png", percent: 1,  platinum: 0, gold: 0, silver: 0,  bronze: 1 },
  { name: "Red Dead Redemption 2", image: "covers/redded2.jpg", percent: 1,  platinum: 0, gold: 0, silver: 0,  bronze: 1 },
  { name: "Assassin's Creed Valhalla", image: "covers/ac-valhal.jpg", percent: 0,  platinum: 0, gold: 0, silver: 0,  bronze: 0 },
  { name: "Call of Duty: Modern Warfare", image: "covers/codmf.avif", percent: 0,  platinum: 0, gold: 0, silver: 0,  bronze: 0 },
];

const OWNED = {
  //PS5:  ["cases/ps5-game1.jpg", "cases/ps5-game2.jpg"],
  PS4:  ["cases/redded2-case.jpg", "cases/ac-valhal-drakkared-case.jpg", "cases/codmf-case.jpg", "cases/gtathetrilogy-case.jpg", "cases/minecraft-editions-case.jpg", "cases/gta5-premium-case.jpg", "cases/minecraft-case.jpg", "cases/gta5-case.png", "cases/ac-origin-deluxeedit-case.jpg", "cases/ac-chronicals-case.jpg", "cases/ac-ezio-case.jpg", "cases/ac-flag-case.jpg", "cases/ac-oddesy.jpg", "cases/ac-unity-case.jpg", "cases/battlefield1-case.jpg", "cases/battlefieldV.jpg", "cases/cod-ww2.jpg",],
  //PS3:  ["cases/ps3-game1.jpg"],
  //PS2:  ["cases/ps2-game1.jpg"],
  Wii:  [ { image: "cases/mario-bros-case.jpg", color: "#d81f26" }, "cases/mariokart-case.jpg", { image: "cases/wii-sports-case.jpg", sleeve: true }, { image: "cases/wii-sports-resort-case.jpg", sleeve: true }, ],
};

const CONSOLES = [
  //{ name: "PlayStation 5", image: "consoles/ps5.png" },
  { name: "PlayStation 4", image: "consoles/ps4.png" },
  { name: "Wii",           image: "consoles/wii.png" },
];