const questions = [
  {
    question: 'I only have a plot of land. Where do we start?',
    answer: 'Share the site location and what you want to build. We usually start with a land survey and architectural drawings so the rest of the project (quantities, costs, construction scope) can be planned on something solid.',
  },
  {
    question: 'Do I need to have drawings before contacting JCL?',
    answer: 'No. Many clients come to us with a plot and an idea. We produce the drawings together, agree the scope, and only then price the work. If you already have drawings from another architect, bring them. We will review them with you.',
  },
  {
    question: 'How are payments handled?',
    answer: 'We discuss payment arrangements directly, around the scope of work. The Packages page outlines three common approaches (40 / 60, pay as you go, and full upfront), but the exact schedule is agreed before any work starts.',
  },
  {
    question: 'I live outside Ghana. Can we still work together?',
    answer: 'Yes. We work with clients abroad by email, WhatsApp and video calls. Share your site location and the support you are looking for, and we will agree how to proceed before you plan any travel.',
  },
  {
    question: 'How do I visit the office?',
    answer: 'We are at New Bortianor near West Hills Mall, on the top floor of the GCB Bank building, adjacent to the Ghana Revenue Authority office. Call or message on WhatsApp to arrange a time that works for you.',
  },
];

export default function FAQAccordion() {
  return (
    <section className="faq-section" aria-labelledby="faq-heading">
      <p className="eyebrow">Common questions</p>
      <h2 id="faq-heading">Before you start.</h2>
      <div className="faq-list">
        {questions.map(item => (
          <details className="faq-item" key={item.question}>
            <summary>{item.question}</summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
