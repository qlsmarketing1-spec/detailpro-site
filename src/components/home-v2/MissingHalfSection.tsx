const OLD = [
  { title: 'Courses', text: 'Teach you what to do, then leave you alone.' },
  { title: 'Agencies', text: 'Send you leads, then leave you to close them.' },
  { title: 'CRMs', text: 'Sell you software, then leave you to figure out the rest.' },
];

const CHAIN = ['Ads', 'Call answering', 'Booking', 'Follow-up', 'Return customers'];

/** Section 3 (light): the quiet chapter. Old way dims as the cornflower bar wipes in. */
export default function MissingHalfSection() {
  return (
    <section className="hv2-sec hv2-light hv2-missing" aria-labelledby="hv2-missing-h">
      <div className="wrap hv2-wrap">
        <p className="hv2-sr">What&rsquo;s been missing</p>
        <h2 id="hv2-missing-h" className="hv2-h2 hv2-missing__head">
          Courses teach you how. Agencies send you leads. Nobody builds the machine.
        </h2>
        <p className="hv2-lede hv2-muted hv2-missing__sub">Starting one is easy. Building one that works is not.</p>

        <div className="hv2-missing__cards">
          {OLD.map((o) => (
            <div key={o.title} className="hv2-old">
              <h3 className="hv2-h3">{o.title}</h3>
              <p>{o.text}</p>
            </div>
          ))}
        </div>

        <div className="hv2-bar">
          <p className="hv2-bar__lead">Service Foundry installs the whole connected system, then runs it.</p>
          <ul className="hv2-bar__chain" aria-label="The connected system">
            {CHAIN.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
          <p className="hv2-bar__win">We only win when you win.</p>
        </div>
      </div>
    </section>
  );
}
