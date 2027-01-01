import { getMessages, Locale } from '@/i18n';
import { metadataGen } from '../generateMetadata';
import styles from './index.module.css';
import designScheme from '../HomeClient/designScheme.module.css';
import small from './banner/small.webp';
import medium from './banner/medium.webp';
import large from './banner/large.webp';
import xl from './banner/xl.webp';
import MovieCard from './MovieCard';
import { movies } from './data/object';
import locales from '@/locales';
import { R } from '@/routes';

import { israeli2027 } from './data/israeli2027';

const israeliPath = 'israeli';
const internationalPath = 'international';

function MoviesPage({
  locale,
  category,
  baseUrl,
}: {
  locale: Locale;
  category: 'israeli' | 'international' | undefined;
  baseUrl: string;
}) {
  const messages = getMessages(locale);
  const labels = {
    ru: {
      back: 'Назад',
      stories: 'Большие маленькие истории',
      winners: 'Победители прошлых лет',
      israeli: 'Израильская программа',
      international: 'Международная программа',
    },
    en: {
      back: 'Back',
      stories: 'Big Little Stories',
      winners: 'Previous Winners',
      israeli: 'Israeli Programme',
      international: 'International Programme',
    },
    he: {
      back: 'חזרה',
      stories: 'סיפורים קטנים גדולים',
      winners: 'זוכי השנים הקודמות',
      israeli: 'התוכנית הישראלית',
      international: 'התוכנית הבינלאומית',
    },
  }[locale];
  return (
    <div className={`${styles.root} ${designScheme.designScheme}`} id={baseUrl}>
      <div className={styles.decos}>
        <picture>
          <source srcSet={`${xl.src}`} media="(min-width: 1600px)" type="image/webp" />
          <source srcSet={`${large.src}`} media="(min-width: 1024px)" type="image/webp" />
          <source srcSet={`${medium.src}`} media="(min-width: 640px)" type="image/webp" />
          <img src={small.src} alt="" draggable="false"/>
        </picture>
      </div>
      <div className={styles.content}>
        <header className={styles.banner}>
          <a className={styles.back} href={`/${locale}`}>{labels.back}</a>
          <h1>{messages.movies.title}</h1>
        </header>
        <nav className={styles.programMenu} dir={locale === 'he' ? 'rtl' : 'ltr'}>
          <div>
            <a href={`/${locale}/movies/israeli`}
              aria-current={category !== 'international' ? 'page' : undefined}>
              {messages.movies.israeli}
            </a>
            <button type="button" disabled>{messages.movies.international}</button>
          </div>
          <div>
            <button type="button" disabled>{labels.stories}</button>
            <button type="button" className={styles.winners} disabled>{labels.winners}</button>
          </div>
        </nav>
        <h2 className={styles.programBar}>
          {category === 'international' ? labels.international : labels.israeli}
        </h2>
        <div className={styles.movies}>
          {category === 'international'
            ? movies.international.map((movie, i) => (
                <MovieCard
                  key={i}
                  imgSrc={movie.poster?.src}
                  author={movie.author[locale]}
                  duration={movie.duration[locale]}
                  synopsis={movie.synopsis[locale].join('\n')}
                  title={movie.title[locale]}
                  locale={locale}
                />
              ))
            : israeli2027.map((movie) => (
                <MovieCard
                  key={movie.slug}
                  competitionPart={movie.competitionPart}
                  imgSrc={movie.poster}
              titles={movie.title}
                  author={movie.author[locale]}
                  duration={movie.duration}
                  synopsis={movie.synopsis[locale]}
                  title={movie.title[locale]}
                  locale={locale}
                />
              ))}
        </div>
      </div>
    </div>
  );
}
const getMetadata = (locale: Locale) =>
  metadataGen('movies', (messages) => messages.movies.seo)(locale);

export const rMovies: R = (route, page) => {
  const metadata = Object.fromEntries(locales.map((locale) => [locale, getMetadata(locale)]));
  return {
    page: page((locale, basePath) => ({
      Component: () => <MoviesPage locale={locale} baseUrl={basePath} category={undefined} />,
      metadata: metadata[locale],
    })),
    routes: {
      ...route(`${israeliPath}/`, (route, page) => ({
        page: page((locale, basePath) => ({
          Component: () => <MoviesPage locale={locale} baseUrl={basePath} category="israeli" />,
          metadata: metadata[locale],
        })),
      })),
      ...route(`${internationalPath}/`, (route, page) => ({
        page: page((locale, basePath) => ({
          Component: () => (
            <MoviesPage locale={locale} baseUrl={basePath} category="international" />
          ),
          metadata: metadata[locale],
        })),
      })),
    },
  };
};
