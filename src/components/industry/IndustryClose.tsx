import IndustryCtas from '@/components/industry/IndustryCtas';

/** Act 5: the close. One line, two actions (book a call or take the quiz), held still. */
export default function IndustryClose({ heading }: { heading: string }) {
  return (
    <section className="ind-close" aria-labelledby="ind-close-h">
      <div className="ind-wrap ind-close__inner">
        <h2 id="ind-close-h" className="ind-close__h">
          {heading}
        </h2>
        <div className="ind-close__cta">
          <IndustryCtas />
          <p className="ind-close__note">The quiz takes 2 minutes.</p>
        </div>
      </div>
    </section>
  );
}
