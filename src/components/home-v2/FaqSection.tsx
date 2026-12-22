import Link from 'next/link';
import type { Faq } from '@/data/faqs';

/** Section 7 (ice): plain accordion, no motion. Same list feeds the FAQPage JSON-LD. */
export default function FaqSection({ faqs }: { faqs: Faq[] }) {
  return (
    <section className="hv2-sec hv2-ice" aria-labelledby="hv2-faq-h">
      <div className="wrap hv2-wrap hv2-split">
        <div>
          <p className="hv2-sr">Straight answers</p>
          <h2 id="hv2-faq-h" className="hv2-h2">
            Questions owners ask before they apply.
          </h2>
          <p className="hv2-faq__quiz">
            Still deciding?
            <Link href="/apply" className="hv2-link">
              Take the quiz
            </Link>
            <span className="hv2-small">Takes 2 minutes.</span>
          </p>
        </div>
        <div className="hv2-faq__list">
          {faqs.map((f) => (
            <details key={f.question} className="hv2-faq__item">
              <summary>
                {f.question}
                <span className="hv2-faq__plus" aria-hidden="true" />
              </summary>
              <p className="hv2-faq__a">{f.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
