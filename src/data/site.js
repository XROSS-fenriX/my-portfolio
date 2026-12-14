export const site = {
  brandName: "Yggdrasil",
  ownerName: "France Serafica",
  role: "Web Developer & Designer",
  heroEyebrow: "Hello, I'm",
  heroSummaryPrefix: "A developer with skills in",
  heroFocusPrimary: "Web Development",
  heroFocusSecondary: "Networking",
  siteUrl: "https://example.com",
  heroSummary:
    "I design and build fast, accessible web interfaces with clean structure and reusable components.",
  /**
   * Place your CV PDF in `public/` (for example `public/France-Serafica-CV.pdf`)
   * and set `cvUrl: "/France-Serafica-CV.pdf"`.
   */
  cvUrl: "",
  cvFileName: "France-Serafica-CV.pdf",
  email: import.meta.env.VITE_CONTACT_EMAIL ?? "",
  web3formsKey: import.meta.env.VITE_WEB3FORMS_KEY ?? "",
  socials: [
    // Add your profile URLs when ready, e.g.:
    // { label: "GitHub", href: "https://github.com/username" },
    // { label: "LinkedIn", href: "https://linkedin.com/in/username" },
  ],
  navLinks: [
    { label: "About", to: "/about" },
    { label: "Skills", to: "/skills" },
    { label: "Projects", to: "/projects" },
    { label: "Contact", to: "/contact" },
  ],
};
