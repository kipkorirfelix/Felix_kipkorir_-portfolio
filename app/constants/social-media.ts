export interface SocialLinkItem {
  name: string;
  href: string;
  icon: string;
  download?: boolean;
}

export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    name: "GitHub",
    href: "https://github.com/kipkorirfelix",
    icon: "/img/social_media/github-badge.svg",
  },
  {
    name: "Email",
    href: "mailto:Felixtyler530@gmail.com",
    icon: "/img/social_media/mail-badge.svg",
  },
  {
    name: "CV (PDF)",
    href: "/FELIX_KIPKORIR_CV.pdf",
    icon: "/img/social_media/linkedin-badge.svg",
    download: true,
  },
];
