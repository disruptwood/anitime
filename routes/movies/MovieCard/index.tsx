import { getMessages, Locale } from '@/i18n';
import styles from './index.module.css';
import Image from 'next/image';

export default function MovieCard({
  locale,
  imgSrc,
  title,
  duration,
  competitionPart,
  author,
  synopsis,
  titles,
}: {
  locale: Locale;
  imgSrc: string;
  title: string;
  duration: string;
  competitionPart?: 1 | 2;
  author: string;
  synopsis: string;
  titles?: Record<Locale, string>;
}) {
  const messages = getMessages(locale);
  return (
    <div className={titles ? `${styles.root} ${styles.festivalCard}` : styles.root}>
      <div className={styles.img}>
        <Image
          src={imgSrc}
          unoptimized
          fill
          alt=""
          style={{ objectFit: 'contain', objectPosition: titles ? 'center top' : 'center' }}
          loading="lazy"
        />
      </div>
      <div className={styles.right} style={locale === 'he' ? { direction: 'rtl' } : undefined}>
        <div className={styles.title}>
          <span>{title}</span>
          {titles && (['ru', 'en', 'he'] as const)
            .filter((lang) => titles[lang] !== title)
            .map((lang) => (
              <span key={lang} lang={lang} dir="auto" className={styles.translation}>
                {titles[lang]}
              </span>
            ))}
        </div>
        <div className={styles.info}>
          <strong>
            {messages.movies.by} {author}
          </strong>
          <br />
          {titles && (
            <>
              <strong>{{ ru: 'Израиль', en: 'Israel', he: 'ישראל' }[locale]}</strong>
              <br />
            </>
          )}
          <strong dir="ltr">{duration}</strong>
          <br />
          {competitionPart !== undefined && (
            <>
              <strong>
                {{
                  ru: `Категория: Израильский конкурс. Часть ${competitionPart}`,
                  en: `Category: Israeli Competition. Part ${competitionPart}`,
                  he: `קטגוריה: התחרות הישראלית. חלק ${competitionPart}`,
                }[locale]}
              </strong>
              <br />
            </>
          )}
          <br />
          {synopsis}
          <br />
        </div>
      </div>
    </div>
  );
}
