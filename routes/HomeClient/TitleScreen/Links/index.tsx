'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import styles from './index.module.css';
import { getMessages, Locale } from '@/i18n';
import Schedule from './Schedule';
import { Globe } from 'lucide-react';
import LanguageSwitch from './LanguageSwitch';
import useUrlState from './useUrlState';
import Movies from './Movies';

const useLinks = (
  locale: Locale,
  onShowScheduleClick: () => void,
  onChangeLanguageClick: () => void,
  onShowMoviesClick: () => void,
  baseUrl: string
) => {
  const messages = getMessages(locale);
    const labels = {
      ru: {
        lectures: 'Лекции и мастер-классы',
        market: 'Участники маркета',
        team: 'Команда',
        program: 'Программа',
        tickets: 'Купить билеты',
        language: 'Выбрать язык',
      },
      en: {
        lectures: 'Lectures and workshops',
        market: 'Market participants',
        team: 'Team',
        program: 'Programme',
        tickets: 'Buy tickets',
        language: 'Choose language',
      },
      he: {
        lectures: 'הרצאות וסדנאות',
        market: 'משתתפי היריד',
        team: 'הצוות',
        program: 'תוכנית',
        tickets: 'רכישת כרטיסים',
        language: 'בחירת שפה',
      },
    }[locale];

    return (
      <div className={styles.root}>
        <div className={styles.secondLine}>
          <button type="button" onClick={onShowScheduleClick}>
            {messages.menu.schedule}
          </button>

          <button type="button" onClick={onShowMoviesClick}>
            {messages.menu.films}
          </button>

          <a href={locale === 'ru' ? '#anitimeLectures' : '#anitimeProgram'}>
            {labels.lectures}
          </a>

          <button type="button" disabled>{labels.market}</button>
          <button type="button" disabled>{labels.team}</button>
        </div>

        <div className={styles.firstLine}>
          <a href="#anitimeProgram">{labels.program}</a>
          <a
            className={styles.buyTickets}
            href={messages.buyTicketsLink}
            target="_blank"
            rel="noopener noreferrer"
          >
            {labels.tickets}
          </a>
        </div>

        <button
          type="button"
          className={styles.globeLink}
          onClick={onChangeLanguageClick}
          aria-label={labels.language}
        >
          <Globe className={styles.globe} />
        </button>
      </div>
    );
};

/**
 * Always embed the Links component into a container with `position: relative`.
 */
const Links = ({
  listenScroll,
  locale,
  baseUrl,
}: {
  listenScroll: (cb: () => void) => () => void;
  locale: Locale;
  baseUrl: string;
}) => {
  const [isFixed, setIsFixed] = useState(false);
  const isFixedRef = useRef(false);

  const plugRef = useRef<HTMLDivElement>(null);

  const onScroll = useCallback(() => {
    if (!plugRef.current) return () => undefined;
    const rect = plugRef.current!.getBoundingClientRect();
    if (!isFixedRef.current! && rect.top < 10) {
      setIsFixed(true);
      isFixedRef.current = true;
    } else if (isFixedRef.current && rect.top > 10) {
      setIsFixed(false);
      isFixedRef.current = false;
    }
  }, []);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      onScroll();
    });
    const off = listenScroll(onScroll);
    return () => {
      off();
      cancelAnimationFrame(id);
    };
  }, [listenScroll, onScroll]);
  const [isScheduleShown, setIsScheduleShown] = useUrlState(
    'schedule',
    false as const,
    (value, toDefault) => (value === 'shown' ? (true as const) : toDefault()),
    () => 'shown'
  );
  const [isLanguageSwitchShown, setIsLanguageSwitchShown] = useUrlState(
    'langSwitch',
    false as const,
    (value, toDefault) => (value === 'shown' ? (true as const) : toDefault()),
    () => 'shown'
  );

  const [isMoviesShown, setIsMoviesShown] = useUrlState(
    'movies-program',
    false as const,
    (value, toDefault) => (value === 'shown' ? (true as const) : toDefault()),
    () => 'shown'
  );

  const onChangeLanguageClick = useCallback(() => {
    setIsLanguageSwitchShown(true);
  }, [setIsLanguageSwitchShown]);

  const onShowScheduleClick = useCallback(() => {
    setIsScheduleShown(true);
  }, [setIsScheduleShown]);

  const onShowMoviesClick = useCallback(() => {
    setIsMoviesShown(true);
  }, [setIsMoviesShown]);
  return (
    <>
      <div className={`${styles.visible}${isFixed ? ` ${styles.fixed}` : ''}`}>
        {useLinks(locale, onShowScheduleClick, onChangeLanguageClick, onShowMoviesClick, baseUrl)}
      </div>
      <div className={styles.plug} ref={plugRef}>
        {useLinks(
          locale,
          () => {},
          () => {},
          () => {},
          baseUrl
        )}
      </div>
      <div style={{ display: 'contents', visibility: isScheduleShown ? 'visible' : 'hidden' }}>
        <Schedule onClose={() => setIsScheduleShown(false)} locale={locale} />
      </div>
      <div style={{ display: 'contents', visibility: isMoviesShown ? 'visible' : 'hidden' }}>
        <Movies onClose={() => setIsMoviesShown(false)} locale={locale} />
      </div>
      {isLanguageSwitchShown ? (
        <LanguageSwitch locale={locale} onClose={() => setIsLanguageSwitchShown(false)} url="" />
      ) : null}
    </>
  );
};

export default Links;
