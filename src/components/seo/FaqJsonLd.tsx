import type { FaqItem } from '@/data/diasporaFaq';
import { faqAnswerToPlainText } from '@/data/diasporaFaq';

type FaqQuestionNode = {
  '@type': 'Question';
  name: string;
  acceptedAnswer: {
    '@type': 'Answer';
    text: string;
  };
};

type FaqPageNode = {
  '@context': 'https://schema.org';
  '@type': 'FAQPage';
  mainEntity: FaqQuestionNode[];
};

export default function FaqJsonLd({ items }: { items: FaqItem[] }) {
  const node: FaqPageNode = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(item => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faqAnswerToPlainText(item.answer),
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(node) }}
    />
  );
}
