import { ChevronDown } from 'lucide-react';
import { MediaAudio } from '@/components/MediaAudio';
import { MediaCards, sourceLogos } from '@/components/MediaCards';
import { PillenPopperWaitlistLogoCarousel } from '@/components/PillenPopperWaitlistLogoCarousel';
import { getProjectBySlug } from '@/data/projects';
import { getProjectNlBySlug } from '@/data/projects.nl';
import { assetPath } from '@/lib/sitePath';
import styles from './PillenPopperWaitlistDetails.module.css';

type Locale = 'nl' | 'en';

const sources = [
  'Omroep West', 'AD', 'Omroep Delft', 'De Ondernemer', 'Den Haag FM', 'Drimble', 'Parkinson Vereniging', 'KBO Gelderland', 'ALS patiëntenvereniging',
];

const logos = sources.map((name) => ({ name, src: assetPath(sourceLogos[name]) }));

export function PillenPopperWaitlistLogos({ locale }: { locale: Locale }) {
  return <PillenPopperWaitlistLogoCarousel locale={locale} logos={logos} />;
}

export function PillenPopperWaitlistDetails({ locale }: { locale: Locale }) {
  const nl = locale === 'nl';
  const project = (nl ? getProjectNlBySlug : getProjectBySlug)('pillenpopper');
  if (!project) return null;

  const mentions = project.mediaMentions
    .filter((mention) => mention.source && sources.includes(mention.source))
    .sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''));

  return (
    <>
      <section className={styles.media} aria-labelledby="waitlist-media-title" id="waitlist-media">
        <h2 id="waitlist-media-title">{nl ? 'In de media' : 'In the media'}</h2>
        <MediaAudio locale={locale}>
          <MediaCards mentions={mentions} locale={locale} />
        </MediaAudio>
      </section>
      <section className={styles.video} aria-labelledby="waitlist-video-title">
        <h2 id="waitlist-video-title">{nl ? 'Bekijk de PillenPopper in actie' : 'See the PillenPopper in action'}</h2>
        <iframe
          src="https://www.youtube-nocookie.com/embed/inTvBd82SBE"
          title={nl ? 'Video over de PillenPopper' : 'Video about the PillenPopper'}
          width="560"
          height="315"
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </section>
      <section className={styles.faq} aria-labelledby="waitlist-faq-title">
        <h2 id="waitlist-faq-title">{nl ? 'Veelgestelde vragen' : 'Frequently asked questions'}</h2>
        {project.faqs.map(({ question, answer }) => (
          <details key={question}>
            <summary>
              {question}
              <ChevronDown size={20} aria-hidden="true" />
            </summary>
            <p>{answer}</p>
          </details>
        ))}
      </section>
    </>
  );
}
