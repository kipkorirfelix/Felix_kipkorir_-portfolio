export type SocialKind = "git" | "linkedin" | "mail";

export interface SocialMediaItem {
  num: number;
  kind: SocialKind;
  svgSrc: string;
  href: string;
  download?: boolean;
}

export const SOCIAL_MEDIA_ITEMS: SocialMediaItem[] = [
  {
    num: 1,
    kind: "git",
    svgSrc: "/img/social_media/github-badge.svg",
    href: "https://github.com/kipkorirfelix",
  },
  {
    num: 2,
    kind: "linkedin",
    svgSrc: "/img/social_media/linkedin-badge.svg",
    href: "tel:+254797751084",
  },
  {
    num: 3,
    kind: "mail",
    svgSrc: "/img/social_media/mail-badge.svg",
    href: "mailto:Felixtyler530@gmail.com",
  },
];

export const PORTFOLIO_LINKS = {
  website: "https://felix-kipkorir-portfolio.vercel.app",
  cv: "/FELIX_KIPKORIR_CV.pdf",
  github: "https://github.com/kipkorirfelix",
  email: "mailto:Felixtyler530@gmail.com",
  phone: "tel:+254797751084",
};
