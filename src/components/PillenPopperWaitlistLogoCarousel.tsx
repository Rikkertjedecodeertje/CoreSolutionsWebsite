'use client';

import { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import styles from './PillenPopperWaitlistDetails.module.css';

export function PillenPopperWaitlistLogoCarousel({ locale, logos }: {
  locale: 'nl' | 'en';
  logos: { name: string; src: string }[];
}) {
  const [paused, setPaused] = useState(false);
  const nl = locale === 'nl';
  const label = nl ? 'Gezien en gehoord bij' : 'Seen and heard on';
  const pause = nl ? 'Logocarrousel pauzeren' : 'Pause logo carousel';
  const play = nl ? 'Logocarrousel hervatten' : 'Resume logo carousel';

  return (
    <section className={styles.carousel} aria-labelledby="waitlist-logos-title">
      <h2 className={styles.logoHeading} id="waitlist-logos-title">{label}</h2>
      <div className={styles.logoViewport}>
        <div className={styles.logoTrack} data-paused={paused}>
          {[false, true].map((duplicate) => (
            <div className={styles.logoSet} key={String(duplicate)} aria-hidden={duplicate || undefined}>
              {logos.map(({ name, src }) => (
                <span className={styles.logo} key={name}>
                  <img src={src} alt={duplicate ? '' : name} width={148} height={40} />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
      <button
        type="button"
        className={styles.pause}
        aria-label={paused ? play : pause}
        onClick={() => setPaused((value) => !value)}
      >
        {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
      </button>
    </section>
  );
}
