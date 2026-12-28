export type GalleryTile = {
  image: string;
  /** Original tile width (for aspect + 2-col column ratios). */
  w: number;
  h: number;
  alt: string;
};

export type GalleryRow = {
  /** One tile = full-width; two tiles = a 2-column row. */
  tiles: GalleryTile[];
  /** Gap above this row in px (default 20). */
  gapAbove?: number;
};

export type Work = {
  slug: string;
  /** Display title. */
  title: string;
  /** Project-page header title when it differs from the landing card. */
  projectTitle?: string;
  /** Summary category line shown on cards. */
  category: string;
  /** Service list displayed on the project detail page. */
  services?: string[];
  /** Lead paragraph on the project detail page. */
  lead?: string;
  /** Follow-up editorial paragraphs on the project detail page. */
  body?: string[];
  /** Hero/card image path under /public, omitted if assets are pending. */
  image?: string;
  alt: string;
  /**
   * true = source art is a screenshot centered on a white canvas (Oba Otudeko
   * card: white frame with the image placed at 85.44% width).
   */
  contain?: boolean;
  /** true = shown on the home page "Selected work" grid. */
  featured?: boolean;
  /** Next project slug for sequential navigation. */
  nextSlug?: string;
  /** Project-detail case-study gallery (row by row). */
  gallery?: GalleryRow[];
  /** Slugs shown in the "other projects" section of the project page. */
  otherSlugs?: string[];
  /** Renders the "EVENT highlight" play-link block below the gallery. */
  eventHighlight?: boolean;
};

/** Home page featured order (6) + full portfolio on /work (10). */
export const works: Work[] = [
  {
    slug: "karanta-kids",
    title: "Karanta Kids",
    category:
      "Brand Strategy & Visual Identity, Digital Collateral, Website Design & Development",
    services: [
      "Brand Strategy & Visual Identity",
      "Digital Collateral",
      "Website Design & Development",
      "Motion Graphics",
      "Product UI Design",
      "Event Design & Production",
      "Spatial Design",
      "Event Creative & Content",
    ],
    lead: "We created a playful yet intelligent visual identity for Karanta Kids, capturing the energy, curiosity and imagination at the heart of early learning. The identity centres on a custom icon that combines an exclamation mark with a rotated book to form the letter “K” — a symbol of discovery, learning and the excitement of asking questions.",
    body: [
      "From this central idea, we developed a cohesive design ecosystem spanning visual identity, digital collateral, website design, motion and product UI, bringing consistency and character to every brand touchpoint.",
      "To celebrate the launch of the Karanta Kids Foundation, we took the identity beyond the screen and into a playful, immersive physical environment designed to spark curiosity and encourage participation. An interactive doodle entrance wall welcomed attendees, while 3D architectural cut-outs, custom Ankara-print seating and ambient motion graphics transformed the space into a living expression of the brand.",
      "Across digital and physical experiences, every element was designed to work together, bringing Karanta Kids’ world to life through a thoughtful balance of curiosity, structure and imagination.",
    ],
    image: "/images/work-karanta-kids.png",
    alt: "Karanta Kids mobile app screens on an orange background",
    featured: true,
    nextSlug: "tunji-olowolafe-foundation",
    otherSlugs: ["larue-projects", "baf-10th-anniversary"],
    gallery: [
      {
        tiles: [
          {
            image: "/images/project-karanta-hero.png",
            w: 1610,
            h: 674,
            alt: "Karanta Kids website shown on a laptop",
          },
        ],
      },
      {
        tiles: [
          {
            image: "/images/project-karanta-logo.png",
            w: 782,
            h: 674,
            alt: "Karanta Kids logo on an orange background",
          },
          {
            image: "/images/project-karanta-iphone.png",
            w: 808,
            h: 674,
            alt: "iPhone home screen with the Karanta Kids app",
          },
        ],
      },
      {
        tiles: [
          {
            image: "/images/project-karanta-wall.png",
            w: 1610,
            h: 674,
            alt: "Children drawing on a wall at a Karanta Kids event",
          },
        ],
      },
      {
        tiles: [
          {
            image: "/images/project-karanta-cards.png",
            w: 1608,
            h: 674,
            alt: "Karanta Kids Foundation social media cards",
          },
        ],
      },
      {
        tiles: [
          {
            image: "/images/project-karanta-app.png",
            w: 782,
            h: 674,
            alt: "Karanta Kids app screen on a phone",
          },
          {
            image: "/images/project-karanta-badge.png",
            w: 808,
            h: 674,
            alt: "Karanta Kids ID badge",
          },
        ],
      },
      {
        tiles: [
          {
            image: "/images/project-karanta-phone.png",
            w: 782,
            h: 674,
            alt: "Karanta Kids website on a phone in an orange pocket",
          },
          {
            image: "/images/project-karanta-bag.png",
            w: 808,
            h: 674,
            alt: "Karanta Kids orange drawstring bag",
          },
        ],
      },
      {
        tiles: [
          {
            image: "/images/project-karanta-stage.png",
            w: 1610,
            h: 674,
            alt: "Karanta Kids Foundation stage backdrop",
          },
        ],
      },
      {
        tiles: [
          {
            image: "/images/project-karanta-poster.png",
            w: 782,
            h: 674,
            alt: "Karanta Kids illustrated posters",
          },
          {
            image: "/images/project-karanta-event.png",
            w: 808,
            h: 674,
            alt: "Karanta Kids event space",
          },
        ],
      },
    ],
  },
  {
    slug: "larue-projects",
    title: "Larue Projects",
    category: "Visual Identity Design, Brand Systems Design, Brand Guidelines",
    services: [
      "Visual Identity Design",
      "Brand Systems Design",
      "Brand Guidelines",
      "Brand Communication Systems",
    ],
    lead: "We developed the visual identity and brand system for Larue Projects, translating its focus on structure and disciplined growth into a clear, confident visual language. Built around the principles of order, precision and operational clarity, the identity reflects the company’s role in bringing coherence and direction to the Group’s portfolio.",
    body: [
      "The system extends beyond visual identity into a comprehensive set of brand guidelines and communication tools, establishing a consistent framework for how Larue Projects presents itself across touchpoints. The result is a cohesive brand built to communicate authority, reinforce trust and support long-term value creation.",
    ],
    image: "/images/work-larue-projects.png",
    alt: "Larue Projects blue geometric brand graphic",
    featured: true,
    nextSlug: "oba-otudeko",
    otherSlugs: ["karanta-kids", "baf-10th-anniversary"],
    gallery: [
      {
        tiles: [
          {
            image: "/images/project-larue-logos.png",
            w: 1610,
            h: 674,
            alt: "Larue Projects logo variations",
          },
        ],
      },
      {
        tiles: [
          {
            image: "/images/project-larue-geo.png",
            w: 782,
            h: 674,
            alt: "Larue Projects geometric brand pattern",
          },
          {
            image: "/images/project-larue-arcs.png",
            w: 808,
            h: 674,
            alt: "Larue Projects blue arc pattern",
          },
        ],
      },
      {
        tiles: [
          {
            image: "/images/project-larue-slides.png",
            w: 1610,
            h: 674,
            alt: "Larue Projects presentation slides",
          },
        ],
      },
      {
        tiles: [
          {
            image: "/images/project-larue-signature.png",
            w: 1608,
            h: 674,
            alt: "Larue Projects email signature and business card",
          },
        ],
      },
      {
        tiles: [
          {
            image: "/images/project-larue-cards.png",
            w: 782,
            h: 674,
            alt: "Larue Projects business card mockup",
          },
          {
            image: "/images/project-larue-badge.png",
            w: 808,
            h: 674,
            alt: "Larue Projects ID badge",
          },
        ],
      },
      {
        tiles: [
          {
            image: "/images/project-larue-browser.png",
            w: 1608,
            h: 674,
            alt: "Larue Projects website shown in a browser",
          },
        ],
      },
    ],
  },
  {
    slug: "oba-otudeko",
    title: "Oba Otudeko",
    category: "Website Design & Development",
    services: ["Website Design & Development"],
    lead: "We designed the Oba Otudeko website as a refined, minimal digital experience that reflects a legacy shaped by leadership, enterprise and impact. Taking an editorial, archival approach, the platform brings together key milestones across business, philanthropy and national development, presenting them within a cohesive and considered digital narrative.",
    body: [
      "Every element was designed to balance clarity with sophistication, allowing the story of his contributions to take centre stage. The result is more than a personal website; it is a living digital record of a legacy, thoughtfully preserved and made accessible for generations to come.",
    ],
    image: "/images/work-oba-otudeko.png",
    alt: "Oba Otudeko website hero on a desktop screen",
    contain: true,
    featured: true,
    nextSlug: "kiksyco",
  },
  {
    slug: "baf-10th-anniversary",
    title: "BAF 10th Anniversary",
    category:
      "Event Strategy & Experience Design, Event Design & Production, Spatial & Scenic Design",
    services: [
      "Event Strategy & Experience Design",
      "Event Design & Production",
      "Spatial & Scenic Design",
      "Event Creative & Content",
      "Event Styling",
    ],
    lead: "To mark the Bunmi Adedayo Foundation’s 10th anniversary, we designed an event experience that balanced understated elegance with a sense of celebration. A palette of white drapery, blue elements and gold accents set the tone, creating a refined visual environment that honoured a decade of the Foundation’s work.",
    body: [
      "From considered scenic design to immersive details, every element was thoughtfully brought together to create an atmosphere that encouraged connection and celebration. The result was an experience that brought people, culture and storytelling together, marking the milestone with intention and meaning.",
    ],
    image: "/images/work-baf-10th-anniversary.png",
    alt: "Education Futures conference booth for the BAF 10th Anniversary",
    projectTitle: "BAF 10 YEARS",
    featured: true,
    nextSlug: "nengi-omuku",
    otherSlugs: [],
    eventHighlight: true,
    gallery: [
      {
        tiles: [
          {
            image: "/images/project-baf-mockup.png",
            w: 1610,
            h: 674,
            alt: "BAF stage and banner mockup for the Education Futures Conference",
          },
        ],
      },
      {
        tiles: [
          {
            image: "/images/project-baf-chairs.png",
            w: 782,
            h: 674,
            alt: "3D renders of the conference seating layout on a blue background",
          },
          {
            image: "/images/project-baf-stage-chairs.png",
            w: 808,
            h: 674,
            alt: "Cream chairs on stage in front of the Education Futures backdrop",
          },
        ],
      },
      {
        tiles: [
          {
            image: "/images/project-baf-welcome.png",
            w: 782,
            h: 674,
            alt: "Welcome desk at the Education Futures Conference",
          },
          {
            image: "/images/project-baf-banner-room.png",
            w: 808,
            h: 674,
            alt: "Education Futures Conference banner wall in the event hall",
          },
        ],
      },
      {
        tiles: [
          {
            image: "/images/project-baf-stage-wide.png",
            w: 1610,
            h: 674,
            alt: "Wide view of the lit Education Futures Conference stage",
          },
        ],
        gapAbove: 54,
      },
      {
        tiles: [
          {
            image: "/images/project-baf-banner.png",
            w: 1608,
            h: 674,
            alt: "Education Futures Conference banner design with two students",
          },
        ],
        gapAbove: 53,
      },
    ],
  },
  {
    slug: "tunji-olowolafe-foundation",
    title: "Tunji Olowolafe Foundation",
    category: "Visual Identity Systems, Brand Guidelines, Digital Collateral",
    services: [
      "Visual Identity Systems",
      "Brand Guidelines",
      "Digital Collateral",
      "Brand Communication Systems",
    ],
    lead: "We developed a fresh visual identity and brand system for the Tunji Olowolafe Foundation, translating its purpose and values into a clear, cohesive visual language. Designed to reflect the Foundation’s commitment to creating meaningful impact, the system establishes a consistent framework for how the brand communicates across platforms and touchpoints.",
    body: [
      "From visual expression to everyday communications, each element was designed to bring greater clarity, coherence and recognition to the Foundation’s work. The result is a unified brand experience that connects its purpose to its programmes, communicates its values with intention and creates a stronger foundation for telling the stories behind its impact.",
    ],
    image: "/images/work-tunji-olowolafe.png",
    alt: "Tunji Olowolafe Foundation yellow tote bag with geometric pattern",
    featured: true,
    nextSlug: "larue-projects",
  },
  {
    slug: "gilgal-strategy",
    title: "Gilgal Strategy",
    category: "Visual Identity & Website Design",
    lead: "We created a visual identity for Gilgal inspired by its biblical meaning of renewal and transformation, resulting in a grounded and purposeful design system.",
    body: [
      "This extends into a minimal, reflective digital experience, where the website quietly expresses the brand’s philosophy with intention and clarity.",
    ],
    image: "/images/work-gilgal-strategy.png",
    alt: "Gilgal Strategy green logo stickers on a laptop",
    featured: true,
    nextSlug: "kainkain-exhibition",
  },
  {
    slug: "kiksyco",
    title: "Kiksyco",
    category:
      "E-commerce Website Design & Development, User Experience (UX) Design, User Interface (UI) Design",
    services: [
      "E-commerce Website Design & Development",
      "User Experience (UX) Design",
      "User Interface (UI) Design",
      "Digital Brand Experience",
    ],
    lead: "We designed and developed an intuitive e-commerce platform for Kiksyco, a purpose-driven skincare brand focused on barrier repair and long-term skin health. The experience brings the brand’s philosophy into the digital space, making skincare easier to understand and product discovery more intuitive.",
    body: [
      "Through clear navigation, thoughtful product presentation and seamless brand storytelling, we created a platform that guides customers from understanding their skin needs to finding the right products. The result is a considered shopping experience built around education, accessibility and trust, helping Kiksyco connect its commitment to skin health with the everyday needs of its customers.",
    ],
    alt: "Kiksyco e-commerce platform",
    nextSlug: "baf-10th-anniversary",
  },
  {
    slug: "nengi-omuku",
    title: "Nengi Omuku",
    category: "Website Design & Development",
    services: ["Website Design & Development"],
    lead: "We designed a minimal, elegant website for visual artist Nengi Omuku, creating a digital space that allows her work to take centre stage. Guided by an understated aesthetic and intuitive navigation, the platform presents her artistic practice with clarity, giving each work room to breathe while creating a seamless experience for visitors to explore her portfolio.",
    body: [
      "Every element was considered to complement the art rather than compete with it, balancing visual restraint with thoughtful functionality. The result is a refined digital experience that brings Nengi’s work into focus and offers an inviting window into her creative world.",
    ],
    alt: "Nengi Omuku artist portfolio website",
    nextSlug: "gilgal-strategy",
  },
  {
    slug: "kainkain-exhibition",
    title: "KainKain Exhibition",
    category: "Exhibition Curation & Installation",
    lead: "We curated and installed KainKain, an exhibition by Tosin Josh that began in his studio and evolved into a fully immersive experience. The show presents his work as a personal “love letter to the world,” inviting audiences to engage with it beyond viewing.",
    alt: "KainKain Exhibition by Tosin Josh",
    nextSlug: "adekunle-gold-foundation",
  },
  {
    slug: "adekunle-gold-foundation",
    title: "Adekunle Gold Foundation",
    category: "Website Design",
    lead: "We designed a one-page website for the Adekunle Gold Foundation to raise awareness and support for sickle cell disease.",
    body: [
      "The site reflects their mission to educate, empower, and drive meaningful impact.",
    ],
    alt: "Adekunle Gold Foundation website",
    nextSlug: "karanta-kids",
  },
];

export function getWorkBySlug(slug: string): Work | undefined {
  return works.find((work) => work.slug === slug);
}

/** Exact order from client zip index.html ("Selected work"). */
export const featuredWorkSlugs: string[] = [
  "karanta-kids",
  "larue-projects",
  "oba-otudeko",
  "baf-10th-anniversary",
  "tunji-olowolafe-foundation",
  "gilgal-strategy",
];

/** Exact order from client zip work.html ("Work"). */
export const workPageSlugs: string[] = [
  "karanta-kids",
  "tunji-olowolafe-foundation",
  "larue-projects",
  "oba-otudeko",
  "kiksyco",
  "baf-10th-anniversary",
  "nengi-omuku",
  "gilgal-strategy",
  "kainkain-exhibition",
  "adekunle-gold-foundation",
];

export function getOrderedWorks(slugs: string[]): Work[] {
  return slugs
    .map((slug) => getWorkBySlug(slug))
    .filter((work): work is Work => Boolean(work));
}
