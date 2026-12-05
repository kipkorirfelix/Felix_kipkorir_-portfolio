import type { Metadata } from "next";

const SITE_URL = "https://felix-kipkorir-portfolio.vercel.app";
const CV_PATH = "/FELIX_KIPKORIR_CV.pdf";

export const siteLinks = {
  website: SITE_URL,
  cv: CV_PATH,
  email: "mailto:Felixtyler530@gmail.com",
  github: "https://github.com/kipkorirfelix",
  phone: "tel:+254797751084",
};

const metadataInfos: Metadata = {
  title: "Felix Kipkorir | Software Engineer",
  description:
    "Software Engineer skilled in software development, networking, backend APIs, applied AI, and Linux/Docker infrastructure.",
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Felix Kipkorir | Software Engineer",
    description:
      "Portfolio of Felix Kipkorir — Software Engineer, projects, experience timeline, and CV.",
    url: SITE_URL,
    siteName: "Felix Kipkorir Portfolio",
    images: [
      {
        url: "/img/preview.png",
        width: 1200,
        height: 630,
        alt: "Felix Kipkorir Software Engineer Portfolio",
      },
    ],
    type: "website",
  },
};

export default metadataInfos;
