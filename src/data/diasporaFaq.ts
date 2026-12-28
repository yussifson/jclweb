export type FaqNode =
  | { kind: 'text'; value: string }
  | { kind: 'link'; href: string; label: string };

export type FaqItem = {
  question: string;
  answer: FaqNode[];
};

export const DIASPORA_FAQ: FaqItem[] = [
  {
    question: 'Can I build in Ghana while I live abroad?',
    answer: [
      {
        kind: 'text',
        value:
          'Yes, this is exactly who we build for. You share your plot and plans, we check the site, produce the drawings and Bill of Quantities, agree a staged payment plan, and build while sending you updates at every stage.',
      },
    ],
  },
  {
    question: 'How do I know the land is really mine and free of disputes?',
    answer: [
      {
        kind: 'text',
        value:
          'Our surveyor checks site boundaries. We ask for a separate legal review of the title, searches and third-party rights before agreeing terms.',
      },
    ],
  },
  {
    question: 'Do I have to pay everything up front?',
    answer: [
      {
        kind: 'text',
        value:
          'No. You can discuss a 40% deposit with the balance paid against agreed milestones, or pay as you go. Full payment is optional.',
      },
    ],
  },
  {
    question: 'How will I see progress from abroad?',
    answer: [
      {
        kind: 'text',
        value:
          'Geotagged photos, video and a written update at each stage, so you can follow the build from anywhere in the world.',
      },
    ],
  },
  {
    question: 'What will it cost, and in what currency?',
    answer: [
      {
        kind: 'text',
        value:
          'Our estimator uses local construction data from Greater Accra, Ghana, to suggest a budget range in cedis, dollars, pounds or euros. For a project-specific quote, ask JCL about a site assessment and a detailed Bill of Quantities. ',
      },
      { kind: 'link', href: '/simulator', label: 'Open the cost estimator' },
    ],
  },
  {
    question: 'Can non-Ghanaians build or own property in Ghana?',
    answer: [
      {
        kind: 'text',
        value:
          'Non-citizens typically hold property through a long-term leasehold rather than freehold. The rules depend on your situation, so we will explain the current position and connect you with a qualified lawyer. We do not give legal advice ourselves.',
      },
    ],
  },
  {
    question: 'How do I know JCL is not a scam?',
    answer: [
      {
        kind: 'text',
        value:
          'A fair question, and we answer it in full on our How to verify us page: visit our office in the GCB Bank building, check our registration and licensed professionals, and confirm our official channels. ',
      },
      { kind: 'link', href: '/verify', label: 'How to verify us' },
    ],
  },
];

export function faqAnswerToPlainText(nodes: FaqNode[]): string {
  return nodes
    .map(n => (n.kind === 'text' ? n.value : n.label))
    .join('')
    .replace(/\s+/g, ' ')
    .trim();
}
