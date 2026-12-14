export const projects = [
  {
    id: "i-plus-plus",
    title: "i++: Next-Generation Learning Management System",
    shortSummary:
      "AI learning platform for Senior High Schools with Gemini RAG tutoring, diagnostics, and Soulbound token credentials.",
    summary:
      "Built an AI-powered learning management and academic intervention platform for Senior High Schools featuring syllabus-grounded Google Gemini RAG tutoring, diagnostic assessments, and verifiable ERC-5192 Soulbound Token credentials. Implemented web and mobile portals for students, teachers, and administrators backed by a Laravel API, MySQL, and a gas-sponsored Web3 minting service.",
    stack: [
      { name: "React Native (Expo)", icon: "/stack/react.svg" },
      { name: "TypeScript", icon: "/stack/typescript.svg" },
      { name: "Tailwind CSS", icon: "/stack/tailwindcss.svg" },
      { name: "Laravel", icon: "/stack/laravel.svg" },
      { name: "MySQL", icon: "/stack/mysql.svg" },
      { name: "Google Gemini API", icon: "/stack/gemini.svg" },
      { name: "Web3 (ERC-5192 / Viem)", icon: "/stack/web3.svg" },
    ],
    status: "Completed",
    image: "/thumbnails/i-plus-plus.webp",
    imageAlt: "Screenshot of the i++ Learning Management System",
    liveUrl: "https://iplusplus-509312.web.app",
    sourceUrl: "https://github.com/K3rvs/Official-CapstoneApp",
  },
  {
    id: "chore-bounty",
    title: "ChoreBounty",
    shortSummary:
      "Cross platform chore manager with token bounties, photo proof reviews, and live notifications on Flutter and Laravel.",
    summary:
      "A cross-platform household chore management application that turns shared domestic tasks into verifiable bounties with token rewards, photo proof reviews, and live notifications. Built with a Flutter mobile client and a Laravel 13 REST API supporting multi-household switching, row-locked task claiming, and time-windowed leaderboards.",
    stack: [
      { name: "Flutter", icon: "/stack/flutter.svg" },
      { name: "Dart", icon: "/stack/dart.svg" },
      { name: "Laravel", icon: "/stack/laravel.svg" },
      { name: "PHP", icon: "/stack/php.svg" },
      { name: "MySQL", icon: "/stack/mysql.svg" },
      { name: "Laravel Sanctum", icon: "/stack/laravel.svg" },
    ],
    status: "Completed",
    image: "/thumbnails/chore-bounty.webp",
    imageAlt: "Screenshot of ChoreBounty",
    liveUrl: "",
    sourceUrl: "https://github.com/XROSS-fenriX/chore-bounty",
  },
];
