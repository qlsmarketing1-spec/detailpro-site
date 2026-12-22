'use client';

import Image from 'next/image';
import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import { ApplyButton, ArrowLink, CallCard, LoopRing } from './parts';
import { CLIP_FILES, type ClipId, type ClipSizes } from './clips';

/* --------------------------------------------------------------------------
   Section 4, the Evening Clock (JOURNEY.md §4 + Round 2 CRM clips).
   Static list is the server-rendered default. CSS decides pin vs static at
   first paint (motion allowed, viewport >= 560px tall, scripting enabled);
   this hook only writes --arc, data-step, data-front, data-back and data-t.
   -------------------------------------------------------------------------- */

const PIN_QUERY = '(prefers-reduced-motion: no-preference) and (min-height: 560px) and (scripting: enabled)';
const NAV = 64;

type ClipCopy = { id: ClipId; file: string; caption: string; alt: string };

const CLIPS: Record<ClipId, ClipCopy> = {
  pipeline: {
    id: 'pipeline',
    file: CLIP_FILES.pipeline,
    caption: 'New lead, logged automatically.',
    alt: 'Service Foundry CRM pipeline with a lead moved to Contacted',
  },
  calendar: {
    id: 'calendar',
    file: CLIP_FILES.calendar,
    caption: 'On the schedule.',
    alt: 'Service Foundry CRM calendar with a job booked Wednesday at 10 AM',
  },
  timeclock: {
    id: 'timeclock',
    file: CLIP_FILES.timeclock,
    caption: 'Crew clocks in.',
    alt: 'Service Foundry CRM job set to In Progress with the crew clocked in',
  },
  review: {
    id: 'review',
    file: CLIP_FILES.review,
    caption: 'Review request, sent on its own.',
    alt: 'Service Foundry CRM job automations including a Google review request',
  },
  reactivation: {
    id: 'reactivation',
    file: CLIP_FILES.reactivation,
    caption: 'Past customers get a nudge.',
    alt: 'Service Foundry CRM follow-up message template for past customers',
  },
};

const CLIP_ORDER: ClipId[] = ['pipeline', 'calendar', 'timeclock', 'review', 'reactivation'];

const CLOCK = ['8:59 PM', '', '6:40 PM', '9:00 PM', '9:02 PM', 'Wed · 9:58 AM', 'Wed · 2:15 PM', '6 months later'];
const PHONE = '(max-width: 767px)';

function ClipCard({ clip, size }: { clip: ClipCopy; size: ClipSizes[ClipId] }) {
  const base = `/videos/software/${clip.file}`;
  const m = size.m;
  const ar = size.w / size.h;
  return (
    <div className="hv2-clip hv2-cardslot" data-card={clip.id} aria-hidden="true" style={{ '--ar': ar.toFixed(4) } as CSSProperties}>
      <div className="hv2-clip__panel">
        <p className="hv2-clip__cap">{clip.caption}</p>
        <div
          className="hv2-clip__media"
          data-m={m ? '1' : undefined}
          style={{ aspectRatio: `${size.w} / ${size.h}`, '--m-ar': m ? `${m.w} / ${m.h}` : `${size.w} / ${size.h}` } as CSSProperties}
        >
          <Image className="hv2-clip__end hv2-clip__end--d" src={`${base}-end.webp`} alt={clip.alt} fill sizes="(min-width: 1024px) 720px, 100vw" />
          {m ? (
            <Image className="hv2-clip__end hv2-clip__end--m" src={`${base}-m-end.webp`} alt="" fill sizes="(max-width: 767px) 92vw, 1px" />
          ) : null}
          <video
            data-clip={clip.id}
            data-base={base}
            data-m={m ? '1' : undefined}
            muted
            playsInline
            preload="none"
            width={size.w}
            height={size.h}
            tabIndex={-1}
            aria-hidden="true"
          />
        </div>
      </div>
    </div>
  );
}

function Step({
  i,
  stamp,
  title,
  line,
  extra,
  children,
}: {
  i: number;
  stamp: string;
  title: string;
  line: string;
  extra?: ReactNode;
  children: ReactNode;
}) {
  return (
    <li className="hv2-step" data-i={i}>
      <div className="hv2-step__text">
        <span className="hv2-stamp">{stamp}</span>
        <h3 className="hv2-step__title">{title}</h3>
        <p className="hv2-step__line">{line}</p>
        {extra}
      </div>
      <div className="hv2-step__cards">{children}</div>
    </li>
  );
}

/* Piecewise map from scroll progress to ring arc: node k is reached as step k starts. */
const ARC_POINTS: [number, number][] = [
  [0.14, 0],
  [0.24, 0.2],
  [0.52, 0.4],
  [0.64, 0.6],
  [0.76, 0.8],
  [0.88, 1],
];
function arcFor(p: number) {
  if (p <= ARC_POINTS[0][0]) return 0;
  for (let k = 1; k < ARC_POINTS.length; k++) {
    const [p1, a1] = ARC_POINTS[k];
    const [p0, a0] = ARC_POINTS[k - 1];
    if (p <= p1) return a0 + ((p - p0) / (p1 - p0)) * (a1 - a0);
  }
  return 1;
}

/*
  0 0.00-0.08 lead-in (8:59 PM)     4 0.52-0.58 calendar  / 0.58-0.64 timeclock (Wed 9:58 AM)
  1 0.08-0.14 headline + ghost ad   5 0.64-0.76 review (Wed 2:15 PM)
  2 0.14-0.24 ad                    6 0.76-0.88 reactivation
  3 0.24-0.52 call: transcript 0.29/0.35/0.41, pipeline front 0.46-0.52 with the call receding
  7 0.88-1.00 hold
*/
function phaseFor(p: number) {
  let step = 7;
  if (p < 0.08) step = 0;
  else if (p < 0.14) step = 1;
  else if (p < 0.24) step = 2;
  else if (p < 0.52) step = 3;
  else if (p < 0.64) step = 4;
  else if (p < 0.76) step = 5;
  else if (p < 0.88) step = 6;
  let front = '';
  let back = '';
  let t = 0;
  let c = -1;
  if (step <= 1) c = 0;
  if (step === 2) {
    front = 'ad';
    c = 2;
  }
  if (step === 3) {
    c = 3;
    front = 'call';
    t = p >= 0.41 ? 3 : p >= 0.35 ? 2 : p >= 0.29 ? 1 : 0;
    if (p >= 0.46) {
      front = 'pipeline';
      back = 'call';
    }
  }
  if (step === 4) {
    if (p < 0.58) {
      front = 'calendar';
      back = 'pipeline';
      c = 4;
    } else {
      front = 'timeclock';
      back = 'calendar';
      c = 5;
    }
  }
  if (step === 5) {
    front = 'review';
    back = 'timeclock';
    c = 6;
  }
  if (step === 6) {
    front = 'reactivation';
    back = 'review';
    c = 7;
  }
  const lit = step === 7 ? 5 : step >= 2 ? step - 1 : 0;
  return { step, front, back, t, c, lit };
}

function useEveningClock(trackRef: React.RefObject<HTMLDivElement | null>, stageRef: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!track || !stage) return;

    const mq = window.matchMedia(PIN_QUERY);
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const canPlay = !(conn && conn.saveData);
    const videos = new Map<string, HTMLVideoElement>();
    stage.querySelectorAll<HTMLVideoElement>('video[data-clip]').forEach((v) => videos.set(v.dataset.clip!, v));
    const plays = new Map<string, number>();
    const nodes = Array.from(stage.querySelectorAll<SVGCircleElement>('[data-node]'));
    const dots = Array.from(stage.querySelectorAll<HTMLElement>('[data-dot]'));
    const head = stage.querySelector<HTMLElement>('[data-head]');

    let raf = 0;
    let inView = false;
    let last = { step: -1, front: '?', back: '?', t: -1, c: -2, lit: -1 };

    /* Sources are attached only when a clip is first played or warmed, so nothing downloads under
       reduced motion, Save-Data, or before the pin. Phones get the 1:1 cut when it exists; the
       desktop file stays listed after it as the fallback. */
    const phone = window.matchMedia(PHONE).matches;
    const ensureSources = (v: HTMLVideoElement) => {
      if (v.dataset.ready) return;
      v.dataset.ready = '1';
      const b = v.dataset.base!;
      const bases = phone && v.dataset.m === '1' ? [`${b}-m`, b] : [b];
      for (const x of bases)
        for (const [ext, type] of [['webm', 'video/webm'], ['mp4', 'video/mp4']] as const) {
          const src = document.createElement('source');
          src.src = `${x}.${ext}`;
          src.type = type;
          v.appendChild(src);
        }
    };

    const measure = () => {
      if (head) stage.style.setProperty('--hv2-head-h', `${Math.ceil(head.offsetHeight)}px`);
    };

    const stopAll = () => videos.forEach((v) => v.pause());

    const playFront = (id: string) => {
      videos.forEach((v, key) => {
        if (key !== id) v.pause();
      });
      const v = videos.get(id);
      if (!v || !canPlay || !inView || !mq.matches) return;
      plays.set(id, 0);
      ensureSources(v);
      v.classList.remove('is-rested');
      try {
        v.currentTime = 0;
      } catch {
        /* not loaded yet */
      }
      v.play().catch(() => {
        /* iOS Low Power Mode etc.: the end still stays up */
      });
      // warm the next clip
      const next = CLIP_ORDER[CLIP_ORDER.indexOf(id as ClipId) + 1];
      const nv = next ? videos.get(next) : undefined;
      if (nv && nv.preload === 'none') {
        ensureSources(nv);
        nv.preload = 'auto';
      }
    };

    const onEnded = (e: Event) => {
      const v = e.currentTarget as HTMLVideoElement;
      const id = v.dataset.clip!;
      const n = (plays.get(id) ?? 0) + 1;
      plays.set(id, n);
      if (n < 3 && last.front === id && inView) {
        v.currentTime = 0;
        v.play().catch(() => {});
      } else {
        v.classList.add('is-rested');
      }
    };
    videos.forEach((v) => v.addEventListener('ended', onEnded));

    const update = () => {
      raf = 0;
      if (!mq.matches) return;
      const r = track.getBoundingClientRect();
      const span = r.height - stage.offsetHeight;
      const p = span > 0 ? Math.min(1, Math.max(0, (NAV - r.top) / span)) : 0;
      stage.style.setProperty('--arc', arcFor(p).toFixed(4));
      const ph = phaseFor(p);
      if (ph.step !== last.step) stage.dataset.step = String(ph.step);
      if (ph.t !== last.t) stage.dataset.t = String(ph.t);
      if (ph.c !== last.c) stage.dataset.c = String(ph.c);
      if (ph.back !== last.back) {
        if (ph.back) stage.dataset.back = ph.back;
        else delete stage.dataset.back;
      }
      if (ph.front !== last.front) {
        if (ph.front) stage.dataset.front = ph.front;
        else delete stage.dataset.front;
        if (videos.has(ph.front)) playFront(ph.front);
        else stopAll();
      }
      if (ph.lit !== last.lit) {
        nodes.forEach((n, k) => n.classList.toggle('is-on', k < ph.lit));
        dots.forEach((d, k) => d.classList.toggle('is-on', k < ph.lit));
      }
      last = ph;
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          inView = e.isIntersecting;
          if (!inView) stopAll();
          else if (videos.has(last.front)) playFront(last.front);
        }
      },
      { rootMargin: '0px' },
    );
    io.observe(track);

    const onResize = () => {
      measure();
      schedule();
    };
    const onMq = () => {
      if (!mq.matches) {
        stopAll();
        delete stage.dataset.front;
        delete stage.dataset.back;
        stage.dataset.step = 'static';
        stage.style.removeProperty('--arc');
        nodes.forEach((n) => n.classList.add('is-on'));
        last = { step: -1, front: '?', back: '?', t: -1, c: -2, lit: -1 };
      }
      onResize();
    };

    measure();
    if (mq.matches) update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', onResize);
    mq.addEventListener('change', onMq);
    if (document.fonts?.ready) document.fonts.ready.then(measure).catch(() => {});

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', onResize);
      mq.removeEventListener('change', onMq);
      videos.forEach((v) => v.removeEventListener('ended', onEnded));
    };
  }, [trackRef, stageRef]);
}

/** Section 4 (dark, the peak): every call answered, even at 9 p.m. */
export default function MachineStage({ sizes }: { sizes: ClipSizes }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  useEveningClock(trackRef, stageRef);

  return (
    <section id="the-system" className="hv2-machine hv2-dark" aria-labelledby="hv2-machine-h">
      <div className="hv2-machine__track" ref={trackRef}>
        <div className="hv2-machine__stage" ref={stageRef} data-step="0">
          <div className="wrap hv2-wrap hv2-machine__wrap">
          <div className="hv2-machine__inner">
            {/* 8:59 PM lead-in: pinned mode only (silence before the drop) */}
            <div className="hv2-leadin" aria-hidden="true">
              <span className="hv2-leadin__clock">8:59 PM</span>
              <p className="hv2-leadin__line">A dispatcher picks up while the crews are working. Yours goes to voicemail.</p>
            </div>

            <div className="hv2-mhead">
              <div data-head>
                <span className="hv2-eyebrow">The system</span>
                <h2 id="hv2-machine-h" className="hv2-h2 hv2-mhead__h2">
                  Every call answered. Even at 9 p.m.
                </h2>
              </div>
              <p className="hv2-lede hv2-muted hv2-mhead__sub">
                Ads bring the calls. We answer every one, book the job, and bring the customer back. We run the office. You run
                the crews.
              </p>
              <p className="hv2-mhead__dispatch">A dispatcher picks up while the crews are working. Yours goes to voicemail.</p>
            </div>

            <div className="hv2-rail" aria-hidden="true">
              <span className="hv2-rail__line">
                <span className="hv2-rail__fill" />
              </span>
              <span className="hv2-rail__dots">
                {[0, 1, 2, 3, 4].map((k) => (
                  <i key={k} data-dot={k} />
                ))}
              </span>
            </div>

            <ol className="hv2-steps">
              <Step i={0} stamp="6:40 PM" title="Ads bring in leads." line="Your business shows up when someone searches for what you do.">
                <div className="hv2-mcard hv2-ad hv2-cardslot" data-card="ad" aria-hidden="true">
                  <span className="hv2-ad__meta">Ad shown · Google · near you</span>
                  <p className="hv2-ad__title">Your business</p>
                  <div className="hv2-ad__bar" />
                  <div className="hv2-ad__bar" />
                  <span className="hv2-ad__btn">Book online</span>
                </div>
              </Step>

              <Step
                i={1}
                stamp="9:00 PM"
                title="The phone rings. We answer."
                line="An AI voice agent checks your service area and books the job."
                extra={
                  <span className="hv2-owner" aria-hidden="true">
                    You: off the clock
                  </span>
                }
              >
                <div className="hv2-callwrap hv2-cardslot" data-card="call" aria-hidden="true">
                  <CallCard size="lg">
                    <ol className="hv2-transcript">
                      <li>
                        <b>Dana</b>Can you do my SUV Wednesday morning?
                      </li>
                      <li className="is-agent">
                        <b>Voice agent</b>Yes, you&rsquo;re in our area. Wednesday, 10 a.m.?
                      </li>
                      <li>
                        <b>Dana</b>Perfect. Book it.
                      </li>
                    </ol>
                  </CallCard>
                </div>
                <ClipCard clip={CLIPS.pipeline} size={sizes.pipeline} />
              </Step>

              <Step i={2} stamp="9:02 PM" title="Jobs land on the schedule." line="Booked jobs land on the calendar the moment the call ends.">
                <ClipCard clip={CLIPS.calendar} size={sizes.calendar} />
                <ClipCard clip={CLIPS.timeclock} size={sizes.timeclock} />
              </Step>

              <Step i={3} stamp="Wed · 2:15 PM" title="Customers get asked back." line="Automations rebook the customer and ask for a review after the job.">
                <ClipCard clip={CLIPS.review} size={sizes.review} />
              </Step>

              <Step i={4} stamp="6 months later" title="Past customers come back." line="Reactivation brings back the ones who drifted, and the loop starts again.">
                <ClipCard clip={CLIPS.reactivation} size={sizes.reactivation} />
              </Step>
            </ol>

            <div className="hv2-ringbox">
              <div className="hv2-ringbox__ring">
                <LoopRing nodeRefPrefix="m" litNodes={5} />
                <div className="hv2-clock" aria-hidden="true">
                  {CLOCK.map((c, k) => (c ? <span key={k} data-c={k}>{c}</span> : null))}
                </div>
              </div>
              <p className="hv2-ringbox__hold">The loop runs on its own after launch. We maintain it behind the scenes.</p>
            </div>

            <p className="hv2-screens-note">Real screens from the Service Foundry CRM.</p>
          </div>
          </div>
        </div>
      </div>

      <div className="hv2-machine__after">
        <div className="wrap hv2-wrap">
          <div>
            <p className="hv2-after__lead">What it feels like to have the machine.</p>
            <ul className="hv2-after__lines">
              <li>
                The phone <span>rings.</span>
              </li>
              <li>
                The job gets <span>booked.</span>
              </li>
              <li>
                The customer <span>comes back.</span>
              </li>
            </ul>
            <div className="hv2-after__actions">
              <ApplyButton />
              <ArrowLink href="/system">See how it works</ArrowLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
