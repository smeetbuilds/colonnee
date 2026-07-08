// Semantic page content extracted from recognized recipe sections.

export type FeaturesItem = {
  title: string;
  imgSrc: string;
  description: string;
};
export const features: FeaturesItem[] = [
    { title: "Tailored Solutions", imgSrc: "/assets/cloned/svg/501f1249a740.svg", description: "We create custom designs and functional solutions for every project—no templates, no copying. Everything is crafted to match your goals and unique business needs." },
    { title: "Enduring Design", imgSrc: "/assets/cloned/svg/dbe8952d67d5.svg", description: "We focus on timeless design principles rather than short-lived trends, ensuring your website stays effective and relevant for years to come." },
    { title: "Transparent Communication", imgSrc: "/assets/cloned/svg/f48ed33b7354.svg", description: "Open and honest dialogue is at the heart of our process. We listen to your vision, address your questions, and incorporate your feedback to achieve the best results." },
    { title: "Adaptive Timelines", imgSrc: "/assets/cloned/svg/a57fc084a91c.svg", description: "We allocate the right amount of time for each project phase to ensure quality, while also offering the flexibility to meet tight deadlines without compromise." },
    { title: "Long-Term Collaboration", imgSrc: "/assets/cloned/svg/7413d7f7a6a8.svg", description: "Many clients choose to partner with us over the long term. We provide expert support and guidance at every stage of your project’s journey." },
    { title: "Future-Ready & Scalable", imgSrc: "/assets/cloned/svg/5208ef546510.svg", description: "Our websites are built with growth in mind. From structure to architecture, every project is designed for easy updates, expansion, and ongoing development." }
];

export type LogosItem = {
  imgSrc: string;
};
export const logos: LogosItem[] = [
    { imgSrc: "/assets/cloned/images/85490146c6c3.png" },
    { imgSrc: "/assets/cloned/images/736b78c19f3d.png" },
    { imgSrc: "/assets/cloned/images/019024dde9ce.png" },
    { imgSrc: "/assets/cloned/images/77f19505c839.png" },
    { imgSrc: "/assets/cloned/images/85490146c6c3.png" },
    { imgSrc: "/assets/cloned/images/e641632fd270.png" }
];

export type Features2Item = {
  title: string;
  text: string;
  kind?: string;
  alt: string;
  imgSrc: string;
};
export const features2: Features2Item[] = [
    { title: "Windsurf", text: "\n                    AI-powered IDE for seamless development\n                  ", kind: "image", alt: "Windsurf", imgSrc: "/assets/cloned/images/a9726023f355.ico" },
    { title: "Replit", text: "\n                    Build, share, and ship software collaboratively\n                  ", kind: "image", alt: "Replit", imgSrc: "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7" },
    { title: "Lovable", text: "\n                    Build full-stack applications with AI assistance\n                  ", kind: "image", alt: "Lovable", imgSrc: "/assets/cloned/images/9cd0a4d1863e.ico" },
    { title: "Bolt", text: "\n                    Prompt, run, edit, and deploy full-stack apps\n                  ", alt: "Bolt", imgSrc: "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7" }
];

export type CtaSectionContentAction = {
  label: string;
  href: string;
  ariaLabel?: string;
};

export type CtaSectionContent = {
  title?: string;
  actions: CtaSectionContentAction[];
};
export const ctaSectionContent: CtaSectionContent = {
  "title": "Contact form",
  "actions": [
    {
      "label": "E-mail",
      "href": "mailto:hi@aahavlabs.in"
    }
  ]
};

