const questions = [
  { question: 'What construction services can I discuss with JCL?', answer: 'Our six services are architectural drawings, residential construction, commercial construction, bills of quantities, project management and land surveying. Contact the team to discuss the scope of your project.' },
  { question: 'What should I include in a project inquiry?', answer: 'Tell us your site location, the type of building you have in mind and the support you need. If you already have drawings or a proposed timeline, mention them so the team can discuss the next steps with you.' },
  { question: 'How can I discuss a payment package?', answer: 'Visit our Packages page to see the available approaches, then contact JCL to discuss the terms for your project. Confirm the payment schedule and project scope directly with the team before making a commitment.' },
  { question: 'How do I arrange an office visit or site discussion?', answer: 'Call or message JCL on WhatsApp to arrange a suitable time. Our Contact page includes the office address, building details and photographs to help you find us.' },
];

export default function FAQAccordion() {
  return <section className="faq-section" aria-labelledby="faq-heading">
    <h2 id="faq-heading">Before you start</h2>
    {questions.map(item => <details className="faq-item" key={item.question}>
      <summary>{item.question}</summary><p>{item.answer}</p>
    </details>)}
  </section>;
}
