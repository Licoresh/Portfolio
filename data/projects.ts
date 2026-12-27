export type ProjectCategory = "Web" | "Mobile" | "Systems" | "UI/UX" | "School Projects" | "Other" | "Senior High School Capstone Project" | "Roblox Game" | "College Project";
export type ProjectSection = "First Projects" | "Roblox Games" | "College Projects";

export type Project = {
  title: string;
  description: string;
  image: string;
  technologies: string[];
  category: ProjectCategory;
  section: ProjectSection;
  github?: string;
  demo?: string;
  play?: string;
  overview?: string;
  problem?: string;
  solution?: string;
  features?: string[];
  challenges?: string;
  demoAccounts?: { role: string; email: string; password: string }[];
  screenshots: string[];
};

export const projects: Project[] = [
  {
    title: "ISHARE",
    description: "Local bartering, borrowing, and selling of items.",
    image: "/images/projects/ishare.png",
    technologies: ["Capstone Project", "Web Application", "Bartering", "Borrowing", "Marketplace"],
    category: "Senior High School Capstone Project",
    section: "First Projects",
    github: "https://github.com/Licoresh/1SHARE",
    overview: "A local marketplace for bartering, borrowing, and selling items.",
    features: ["Barter items", "Borrow items", "Buy and sell locally"],
    screenshots: ["/images/projects/ishare.png", "/images/projects/ishare2.png"],
  },
  {
    title: "Grow A Dungeon For Eggs",
    description: "Place monsters to defend your dungeon, defeat heroes, collect and hatch eggs, earn offline gold, and rebirth for rare variants.",
    image: "/images/projects/grow-a-dungeon.png",
    technologies: ["Roblox Studio", "Luau", "Dungeon Defense", "Simulation", "Progression"],
    category: "Roblox Game",
    section: "Roblox Games",
    play: "https://www.roblox.com/games/85100678867830/Grow-A-Dungeon-For-Eggs",
    overview: "A cross-platform dungeon defense and egg-hatching simulator under Enthusiastic Species with 17,900+ visits.",
    features: [
      "Monster placement and hero wave defense",
      "Egg hatching, Hatch Luck upgrades, and Hero Lures",
      "Offline gold earnings, rebirths, and rare Gold/Rainbow variants",
    ],
    screenshots: ["/images/projects/grow-a-dungeon.png", "/images/projects/grow-a-dungeon-2.png"],
  },
  {
    title: "Arcane Chess Legends",
    description: "Build a 5-hero team from 70+ summonable heroes, clear Story and Infinite floors, battle Raid bosses, and trade in the marketplace.",
    image: "/images/projects/arcane-chess-legends.png",
    technologies: ["Roblox Studio", "Luau", "Auto-Chess", "RPG", "PvP & Trading"],
    category: "Roblox Game",
    section: "Roblox Games",
    play: "https://www.roblox.com/games/122732266352407/Arcane-Chess-Legends",
    overview: "A Roblox auto-chess hero battler RPG under Enthusiastic Species featuring PvP, co-op raids, familiars, and a player marketplace.",
    features: [
      "70+ summonable heroes across F to SSS tiers",
      "Story mode, endless Infinite floors, Raid bosses, and ranked PvP",
      "Familiars, +12 gear upgrades, player trading, and offline rewards",
    ],
    screenshots: ["/images/projects/arcane-chess-legends.png"],
  },
  {
    title: "Deep Hold",
    description: "A 1–4 player co-op tower defense across 5 biomes with 26 deployable units, mid-battle upgrades, and Nightmare mode.",
    image: "/images/projects/deep-hold.png",
    technologies: ["Roblox Studio", "Luau", "Tower Defense", "Co-op", "Strategy"],
    category: "Roblox Game",
    section: "Roblox Games",
    play: "https://www.roblox.com/games/73627644713099/Deep-Hold",
    overview: "A co-op cliff-defense strategy game under Enthusiastic Species built for solo or up to 4-player squads.",
    features: [
      "1–4 player co-op across 5 biomes",
      "26 units including turrets, mortars, flamethrowers, missiles, and walls",
      "Mid-battle upgrades, Nightmare mode, monster index, and daily rewards",
    ],
    screenshots: ["/images/projects/deep-hold.png", "/images/projects/deep-hold-2.png"],
  },
  {
    title: "Clicks For Eggs",
    description: "Click, hatch eggs, collect pets, rebirth, unlock new worlds, and climb the leaderboards — with 462,500+ visits.",
    image: "/images/projects/clicks-for-eggs.png",
    technologies: ["Roblox Studio", "Luau", "Clicker", "Pets", "Rebirths"],
    category: "Roblox Game",
    section: "Roblox Games",
    play: "https://www.roblox.com/games/9442785015/Clicks-For-Eggs",
    overview: "A Roblox clicker and egg-hatching experience with 462,500+ visits and 1,800+ favorites, featuring pets, rebirths, upgrades, leaderboards, and unlockable worlds.",
    features: [
      "Click-based progression, upgrades, and leaderboards",
      "Collectible pets and egg hatching",
      "Rebirths, daily codes, and unlockable worlds",
    ],
    screenshots: ["/images/projects/clicks-for-eggs.png", "/images/projects/clicks-for-eggs-2.png"],
  },
  {
    title: "My Obby",
    description: "A colorful parkour obstacle course — can you complete all of the stages?",
    image: "/images/projects/my-obby.png",
    technologies: ["Roblox Studio", "Luau", "Obby", "Parkour"],
    category: "Roblox Game",
    section: "Roblox Games",
    play: "https://www.roblox.com/games/9574370132/My-Obby",
    overview: "A Roblox platformer obstacle course with 600+ visits that challenges players to complete every stage.",
    features: ["Multiple obby stages", "Platforming challenges", "Stage progression"],
    screenshots: ["/images/projects/my-obby.png"],
  },
  {
    title: "Snowball Obby",
    description: "Grow a tiny marble into a 999 kg snowball while completing physics-based stages — with 12,100+ visits and 2,500+ favorites.",
    image: "/images/projects/snowball-obby.png",
    technologies: ["Roblox Studio", "Luau", "Obby", "Physics", "Progression"],
    category: "Roblox Game",
    section: "Roblox Games",
    play: "https://www.roblox.com/games/84235944929277/Snowball-Obby",
    overview: "A momentum-based Roblox obby with 12,100+ visits and 2,500+ favorites centered on growing and controlling a snowball across icy terrains.",
    features: ["Snowball growth up to 999 kg", "Momentum-based physics stages", "Red-alert reset obstacles and finish-line races"],
    screenshots: ["/images/projects/snowball-obby.png"],
  },
  {
    title: "Bantay Daluyan",
    description: "Drainage Monitoring and Reporting System in Iligan City — a high-fidelity prototype.",
    image: "/images/projects/bantay-daluyan(2).png",
    technologies: ["College Project", "Monitoring System", "Reporting System", "High-Fidelity Prototype"],
    category: "College Project",
    section: "College Projects",
    github: "https://github.com/Licoresh/BantayDaluyanFinal",
    demo: "https://bantaydaluyan.netlify.app/",
    overview: "A high-fidelity drainage monitoring and reporting prototype for Iligan City.",
    features: ["Drainage monitoring", "Incident reporting", "Map-based report overview"],
    demoAccounts: [
      { role: "Resident", email: "jolo@example.com", password: "password123" },
      { role: "Barangay", email: "bari@barangay.gov", password: "password123" },
      { role: "Engineer", email: "jazleen@cityeng.gov", password: "password123" },
      { role: "Admin", email: "admin@system.gov", password: "admin123" },
    ],
    screenshots: ["/images/projects/bantay-daluyan(2).png", "/images/projects/bantay daluyan.png"],
  },
  {
    title: "Vitals",
    description: "A small clinic management system application designed for small clinics in Iligan City.",
    image: "/images/projects/vitals.png",
    technologies: ["College Project", "Clinic Management", "Web Application"],
    category: "College Project",
    section: "College Projects",
    github: "https://github.com/jolocanete-creator/vital",
    overview: "A clinic management application designed for small clinics in Iligan City.",
    features: ["Clinic management", "Patient information", "Small-clinic workflow"],
    screenshots: ["/images/projects/vitals.png", "/images/projects/vitals2.png"],
  },
  {
    title: "Disaster Assistance Management System (DAMS)",
    description: "A disaster assistance management system for barangay aid, including scheduling, announcements, and aid requests.",
    image: "/images/projects/damsss.png",
    technologies: ["College Project", "Disaster Assistance", "Barangay", "Aid Management", "Scheduling"],
    category: "College Project",
    section: "College Projects",
    github: "https://github.com/jolocanete-creator/DAMS_LATEST",
    demo: "https://dams-latest.vercel.app/",
    overview: "A barangay-focused system for coordinating disaster assistance and aid.",
    features: ["Aid scheduling", "Announcements", "Aid requests"],
    screenshots: ["/images/projects/damsss.png", "/images/projects/dams2.png"],
  },
];
