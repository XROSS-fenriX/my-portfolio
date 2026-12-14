export const skillDomains = [
  {
    id: "web-development",
    title: "Web Development",
    focus: "Full-Stack & UI Engineering",
    description:
      "Building responsive user interfaces, backend APIs, and maintainable workflows.",
    groups: [
      {
        category: "Frontend",
        items: [
          { name: "React", icon: "/stack/react.svg", level: "Core" },
          {
            name: "React Router",
            icon: "/stack/react-router.svg",
            level: "Core",
          },
          { name: "JavaScript", icon: "/stack/javascript.svg", level: "Core" },
          { name: "HTML5", icon: "/stack/html5.svg", level: "Core" },
          {
            name: "Tailwind CSS",
            icon: "/stack/tailwindcss.svg",
            level: "Core",
          },
          { name: "CSS3", icon: "/stack/css3.svg", level: "Core" },
        ],
      },
      {
        category: "Backend",
        items: [
          { name: "Laravel", icon: "/stack/laravel.svg", level: "Working" },
          { name: "Node.js", icon: "/stack/nodejs.svg", level: "Working" },
          { name: "Express", icon: "/stack/express.svg", level: "Working" },
          { name: "REST APIs", icon: "/stack/openapi.svg", level: "Working" },
          {
            name: "SQL Databases",
            icon: "/stack/postgresql.svg",
            level: "Working",
          },
        ],
      },
      {
        category: "Tooling & Workflow",
        items: [
          { name: "Vite", icon: "/stack/vitejs.svg", level: "Core" },
          { name: "Git", icon: "/stack/git.svg", level: "Core" },
          { name: "GitHub", icon: "/stack/github.svg", level: "Core" },
          { name: "ESLint", icon: "/stack/eslint.svg", level: "Core" },
          { name: "DevTools", icon: "/stack/chrome.svg", level: "Core" },
        ],
      },
    ],
  },
  {
    id: "networking",
    title: "Networking",
    focus: "Routing, Switching & Topology",
    description:
      "Configuring devices, managing core protocols, and planning network topologies.",
    groups: [
      {
        category: "Basic Configurations",
        items: [
          { name: "Router & Switch Setup", level: "Core" },
          { name: "IPv4 & IPv6 Addressing", level: "Core" },
          { name: "Subnetting (CIDR)", level: "Core" },
          { name: "VLANs & Trunking", level: "Working" },
        ],
      },
      {
        category: "Protocols",
        items: [
          { name: "TCP/IP Suite", level: "Core" },
          { name: "DNS & DHCP", level: "Core" },
          { name: "HTTP / HTTPS", level: "Core" },
          { name: "OSPF & Static Routing", level: "Working" },
          { name: "SSH & NAT", level: "Working" },
        ],
      },
      {
        category: "Designing",
        items: [
          { name: "Topology Planning", level: "Working" },
          { name: "IP Addressing Schemes", level: "Core" },
          { name: "Segmentation & Redundancy", level: "Working" },
          { name: "Cisco Packet Tracer", level: "Core" },
        ],
      },
    ],
  },
];
