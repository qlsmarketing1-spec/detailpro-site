import type { IndustryPageContent } from '@/data/industry-pages';

/** Act 4b: FAQ. Plain accordion, no motion. The same items feed the FAQPage JSON-LD on the page. */
export default function IndustryFaq({ faq }: { faq: IndustryPageContent['faq'] }) {
  return (
    <section className="ind-faq" aria-labelledby="ind-faq-h">
      <div className="ind-wrap ind-faq__grid">
        <h2 id="ind-faq-h" className="ind-h2 ind-faq__h">
          {faq.heading}
        </h2>
        <div className="ind-faq__list">
          {faq.items.map((f) => (
            <details key={f.question} className="ind-faq__item">
              <summary>
                <h3 className="ind-faq__q">{f.question}</h3>
                <span className="ind-faq__plus" aria-hidden="true" />
              </summary>
              <p className="ind-faq__a">{f.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
