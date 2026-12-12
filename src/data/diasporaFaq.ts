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
          'Yes — this is exactly who we build for. You share your plot and plans, we verify the land, produce the drawings and Bill of Quantities, agree a staged payment plan, and build while sending you updates at every stage.',
      },
    ],
  },
  {
    question: 'How do I know the land is really mine and free of disputes?',
    answer: [
      {
        kind: 'text',
        value:
          'Our surveyor checks the boundaries and title before any construction money moves, and you or your lawyer can verify the documents independently. We would rather find a problem before you build than after.',
      },
    ],
  },
  {
    question: 'Do I have to pay everything up front?',
    answer: [
      {
        kind: 'text',
        value:
          'No. Payments are tied to verified, completed stages — 40/60 or pay-as-you-go — so you never hand over the full amount before the work is done.',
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
          'Use our cost estimator for an indicative figure in Cedis, Dollars, Pounds or Euros; the exact cost is confirmed in your Bill of Quantities after a site assessment. ',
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
          'Non-citizens typically hold property through a long-term leasehold rather than freehold. The rules depend on your situation, so we will explain the current position and connect you with a qualified lawyer — we do not give legal advice ourselves.',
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
