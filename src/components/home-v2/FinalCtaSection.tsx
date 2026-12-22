import Image from 'next/image';
import Link from 'next/link';
import CalendlyButton from '@/components/ui/CalendlyButton';
import Reveal from '@/components/ui/Reveal';
import { ApplyButton, LoopRing } from './parts';

/** Section 8 (dark): the loop ring returns and closes once around the icon, then the ask. */
export default function FinalCtaSection() {
  return (
    <section className="hv2-sec hv2-dark hv2-final" aria-labelledby="hv2-final-h">
      <div className="wrap hv2-wrap">
        <div className="hv2-final__col">
        <Reveal className="hv2-final__ring">
          <div role="img" aria-label="The Service Foundry loop: ads, calls, booking, follow-up, repeat customers.">
            <LoopRing />
            <div className="hv2-final__icon">
              <Image src="/images/logos/service-foundry-icon.webp" alt="" width={464} height={296} sizes="80px" style={{ width: '50%', height: 'auto' }} />
            </div>
          </div>
        </Reveal>
        <Reveal delay={600}>
          <h2 id="hv2-final-h" className="hv2-h2 hv2-final__h">
            The money coming into this industry isn&rsquo;t going away. The only question is whether it happens to you or for you.
          </h2>
          <p className="hv2-lede hv2-muted hv2-final__p">
            Apply to become a partner. If it&rsquo;s a fit, we build the system and run it.
          </p>
          <div className="hv2-final__ctas">
            <ApplyButton />
            <CalendlyButton className="hv2-btn hv2-btn--ghost">Book a call</CalendlyButton>
          </div>
          <p className="hv2-final__quiz">
            <Link href="/apply" className="hv2-link">
              Not sure? Take the quiz.
            </Link>
          </p>
          <p className="hv2-final__r">
            Takes 2 minutes. A real person reads every application. You keep 100% of your business. No equity.
          </p>
          <p className="hv2-final__sign">One market. Then another. Then another.</p>
        </Reveal>
        </div>
      </div>
    </section>
  );
}
