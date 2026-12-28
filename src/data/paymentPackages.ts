export const paymentPackages = [
  {
    id: '40-60',
    label: 'Split payment',
    title: '40 / 60',
    summary: 'Forty per cent at commencement, sixty per cent against agreed milestones.',
    description: 'Useful when you want to begin work after a defined deposit and settle the balance as the build reaches agreed stages. Milestones are set from the drawings and BOQ.',
    bestFor: 'Clients with the deposit ready and a clear project timeline.',
  },
  {
    id: 'pay-as-you-go',
    label: 'Stage payments',
    title: 'Pay as you go',
    summary: 'Payments broken into stages that follow the schedule of work.',
    description: 'A rolling arrangement where each stage of construction is funded as it is reached. Suits clients who want to move in step with the site rather than commit a large amount up-front.',
    bestFor: 'Clients funding the build gradually or managing cash flow.',
  },
  {
    id: 'full-payment',
    label: 'Complete payment',
    title: 'Full payment',
    summary: 'One payment up front against the agreed scope and quotation.',
    description: 'For clients who prefer to settle the project cost in a single payment after the scope, drawings and quotation are agreed. Terms and schedule of work are set in writing.',
    bestFor: 'Clients with the full budget ready and a fixed-scope build.',
  },
] as const;
