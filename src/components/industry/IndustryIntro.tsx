import type { IndustryPageContent } from '@/data/industry-pages';

/** Act 1b: the body copy. Plain, static text right under the hero: the words the page ranks on. */
export default function IndustryIntro({ intro, tone = 'dark' }: { intro: IndustryPageContent['intro']; tone?: 'dark' | 'light' }) {
  return (
    <section className={tone === 'light' ? 'ind-intro ind-intro--light' : 'ind-intro'} aria-labelledby="ind-intro-h">
      <div className="ind-wrap ind-intro__grid">
        <h2 id="ind-intro-h" className="ind-h2 ind-intro__h">
          {intro.heading}
        </h2>
        <div className="ind-intro__body">
          {intro.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
