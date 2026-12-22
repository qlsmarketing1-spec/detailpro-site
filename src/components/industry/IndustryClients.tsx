import Image from 'next/image';
import Link from 'next/link';
import type { IndustryPageContent } from '@/data/industry-pages';

type PastClients = NonNullable<IndustryPageContent['pastClients']>;

/** Act 2b: past clients in this industry. Real companies, real work photos, each logo set on the photo. */
export default function IndustryClients({ clients }: { clients: PastClients }) {
  return (
    <section className="ind-clients" aria-labelledby="ind-clients-h">
      <div className="ind-wrap ind-clients__grid">
        <div className="ind-clients__head">
          <h2 id="ind-clients-h" className="ind-h2">
            {clients.heading}
          </h2>
          <Link href="/case-studies" className="ind-link">
            Read the case studies <span aria-hidden="true">→</span>
          </Link>
        </div>
        <ul className="ind-clients__list">
          {clients.companies.map((c) => (
            <li key={c.name} className="ind-client">
              <figure className="ind-client__fig">
                <div className="ind-client__photo">
                  <Image
                    src={c.photo.src}
                    alt={c.photo.alt}
                    width={c.photo.width}
                    height={c.photo.height}
                    sizes="(min-width: 900px) 25vw, (min-width: 440px) 50vw, 100vw"
                  />
                  <div className={c.logo.width / c.logo.height > 2.5 ? 'ind-client__logo ind-client__logo--wide' : 'ind-client__logo'}>
                    <Image src={c.logo.src} alt={`${c.name} logo`} width={c.logo.width} height={c.logo.height} sizes="220px" />
                  </div>
                </div>
                <figcaption className="ind-client__name">{c.name}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
