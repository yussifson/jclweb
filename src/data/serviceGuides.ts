import { constructionServices } from './construction';

type ServiceId = (typeof constructionServices)[number]['id'];
type Guide = {
  heading: string;
  summary: string;
  bring: string;
  question: string;
  answer: string;
  example: string;
  exampleNote: string;
  next: ServiceId;
};

export const serviceGuides = {
  'architectural-drawings': {
    heading: 'Architectural drawings',
    summary: 'JCL prepares architectural drawings for homes and commercial buildings in Ghana. We start with your plot, the people who will use the building and the rooms they need.',
    bring: 'Share a site plan if you have one, the approximate plot dimensions, a list of rooms and any sketches. Tell us where visitors and vehicles enter the site.',
    question: 'Can I start with a reference photo?',
    answer: 'Yes. A photo helps explain the style you like. We still need to check how the design fits your land. On a shared plot, for example, the driveway can change the position of every entrance.',
    example: 'bortianor',
    exampleNote: 'This design study for three homes at Bortianor Redtop shows how the entrances and balconies relate to a shared drive.',
    next: 'bill-of-quantities',
  },
  'residential-construction': {
    heading: 'House construction',
    summary: 'JCL builds houses and residential estates in Ghana. We work with landowners on site preparation, foundations, blockwork, roofing, finishes and handover.',
    bring: 'Tell us the location of your plot, how many households the building will accommodate, your target budget and whether you already have drawings. Include photos of any work completed.',
    question: 'What if I already have foundations or walls?',
    answer: 'Send the drawings and the latest site photos. A site visit helps the team compare the work in place with the plans and identify what needs inspection before pricing the remaining stages.',
    example: 'kasoa-homes',
    exampleNote: 'These homes at Millennium City in Kasoa show the entrances and balconies along the access road during construction.',
    next: 'project-management',
  },
  'commercial-construction': {
    heading: 'Commercial construction',
    summary: 'JCL works with developers and organisations in Ghana on commercial buildings and civil works, including site preparation, structural work and drainage.',
    bring: 'Share your site location, building use, plans and schedule of quantities. Identify any areas that must stay open while work is underway and who will inspect each stage.',
    question: 'Can JCL take on one part of a larger build?',
    answer: 'Yes. For a defined work package, we first agree what the client supplies, where our work meets other trades and how each stage will be measured and handed over.',
    example: 'adenta',
    exampleNote: 'JCL carried out civil and structural work on this development in Adenta, Greater Accra. The photograph shows the concrete frame during construction.',
    next: 'bill-of-quantities',
  },
  'bill-of-quantities': {
    heading: 'Bill of quantities (BOQ)',
    summary: 'JCL prepares bills of quantities for construction projects in Ghana. A BOQ lists the work, materials and measured quantities that underpin a project budget.',
    bring: 'Send the latest drawings, site location and finish preferences. Flag work already paid for, items you will supply and any changes since the drawings were prepared.',
    question: 'How does a BOQ differ from an online cost estimate?',
    answer: 'The estimator uses floor area and a finish level to suggest a budget range. A BOQ breaks the design into measured items. For example, two homes with the same floor area may need different lengths of foundation trenches.',
    example: 'foundation-plots',
    exampleNote: 'The trench layout shows why a cost plan needs the actual wall positions as well as the overall floor area.',
    next: 'residential-construction',
  },
  'project-management': {
    heading: 'Construction project management',
    summary: 'JCL coordinates building work in Ghana for local clients and owners living abroad. We agree the scope, sequence of work and progress updates with you.',
    bring: 'Share the current drawings, contractor details, outstanding work and target dates. Identify who can approve changes and how you want to receive progress reports.',
    question: 'How can I follow the work from abroad?',
    answer: 'Agree on milestones and what you need to see at each one. For a roof, request views of the timber frame before the covering goes on, followed by the finished roof. Photos and written updates help you track what changed.',
    example: 'roof-progress',
    exampleNote: 'These two site photographs record the timber frame and the finished blue roof covering at different stages.',
    next: 'commercial-construction',
  },
  'land-surveying': {
    heading: 'Land surveying',
    summary: 'JCL provides land surveying for building projects in Ghana. Our survey team checks site measurements, boundaries and access before design and construction.',
    bring: 'Provide a location pin, any existing site plan and details of access to the plot. Point out visible markers, boundary walls or buildings already on the site.',
    question: 'What should I check before commissioning drawings?',
    answer: 'Ask the surveyor to compare the site measurements with the plan and flag discrepancies. JCL treats ownership and title review as a separate step with legal counsel.',
    example: 'afienya-site',
    exampleNote: 'This Afienya site shows the relationship between a two-storey building, its projecting wing and the plot boundary.',
    next: 'architectural-drawings',
  },
} satisfies Record<ServiceId, Guide>;
