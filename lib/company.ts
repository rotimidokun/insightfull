export type DisciplineItem = {
  title: string;
  description: string;
};

export type Discipline = {
  id: string;
  title: string;
  items: DisciplineItem[];
};

export const companyHeadline = [
  "Culture is our canvas.",
  "The world is our audience.",
];

export const storyParagraphs: string[] = [
  "Insightfull Creative Company is a design-led creative company. Our focus is clear: shaping culture globally.",
  "We bring strategy, design, storytelling, type, motion and experience together to help brands say something meaningful and be remembered for it.",
  "Culture moves when ideas are seen, felt and shared. We create the identities, stories and experiences that carry them further.",
];

export const disciplines: Discipline[] = [
  {
    id: "brand-systems",
    title: "Brand systems",
    items: [
      {
        title: "Brand strategy",
        description: "What you stand for and how you show up",
      },
      {
        title: "Visual identity & systems",
        description: "Logo, colour and type that work together",
      },
      {
        title: "Web design & development",
        description: "Websites designed and built around your story",
      },
      {
        title: "Product (app) design",
        description: "Apps shaped around the people using them",
      },
      {
        title: "UI/UX",
        description: "Clear flows and screens that are easy to use",
      },
    ],
  },
  {
    id: "visual-language",
    title: "Visual language",
    items: [
      {
        title: "Typeface design",
        description: "Letterforms drawn with a point of view",
      },
      {
        title: "Custom fonts",
        description: "A font that belongs to your brand alone",
      },
      {
        title: "Typographic systems",
        description: "Rules that keep every page consistent",
      },
      {
        title: "Experimental typography",
        description: "Type pushed beyond the expected",
      },
      {
        title: "Cultural type research",
        description: "Lettering informed by the cultures behind it",
      },
    ],
  },
  {
    id: "motion-visuals",
    title: "Motion visuals",
    items: [
      {
        title: "Motion graphics",
        description: "Brand graphics that move",
      },
      {
        title: "2D/3D animation",
        description: "Characters, objects and scenes brought to life",
      },
      {
        title: "Storyboarding",
        description: "The story planned frame by frame",
      },
      {
        title: "Custom illustration",
        description: "Artwork made for your brand",
      },
      {
        title: "Editorial & commercial art",
        description: "Images for publications and campaigns",
      },
      {
        title: "Title sequences",
        description: "Openings that set the tone",
      },
      {
        title: "Kinetic design",
        description: "Type and shape in motion",
      },
    ],
  },
  {
    id: "storytelling",
    title: "Storytelling",
    items: [
      {
        title: "Brand storytelling",
        description: "The narrative behind your brand",
      },
      {
        title: "Narrative development",
        description: "A clear arc for what you want to say",
      },
      {
        title: "Verbal identity",
        description: "The language that sounds like you",
      },
      {
        title: "Brand voice",
        description: "One tone across every channel",
      },
      {
        title: "Editorial content",
        description: "Articles and features worth reading",
      },
      {
        title: "Campaign concepts",
        description: "One big idea to build a campaign on",
      },
      {
        title: "Executive storytelling",
        description: "Helping leaders tell their story",
      },
      {
        title: "Corporate communications",
        description: "Clear messages for staff and stakeholders",
      },
      {
        title: "Thought leadership",
        description: "Ideas that earn attention in your field",
      },
      {
        title: "Content creation",
        description: "Content made for where people are",
      },
      {
        title: "PR",
        description: "Getting your story into the media",
      },
    ],
  },
  {
    id: "production",
    title: "Production",
    items: [
      {
        title: "Strategy & management",
        description:
          "Strategy, design, production and management, from first idea to event day",
      },
      {
        title: "Brand experiences",
        description: "Product launches, pop-ups and brand activations",
      },
      {
        title: "Exhibitions & trade shows",
        description:
          "Spaces and stands that show your work and draw people in",
      },
      {
        title: "Conferences & gatherings",
        description: "Conferences, AGMs and town halls",
      },
      {
        title: "Workshops & retreats",
        description: "Workshops, offsites and retreats",
      },
      {
        title: "Celebrations & culture",
        description:
          "End-of-year parties, milestones, team experiences, staff celebrations and culture events",
      },
    ],
  },
];

// Kept for backward compatibility if any legacy component imports `services`.
export type Service = {
  title: string;
  body: string;
  small?: boolean;
};

export const services: Service[] = disciplines.map((d) => ({
  title: d.title,
  body: d.items.map((item) => item.title).join("\n"),
}));
