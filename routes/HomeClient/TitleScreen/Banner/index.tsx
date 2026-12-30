import Image from 'next/image';
import styles from './index.module.css';
import { getMessages, Locale } from '@/i18n';

const subtitles = {
  ru: 'Международный фестиваль анимации',
  en: 'International Animation Festival',
  he: 'פסטיבל אנימציה בינלאומי',
};

const AnitimeBanner = ({ locale }: { locale: Locale }) => {
  const messages = getMessages(locale);

  return (
    <div className={styles.root}>
      <div className={styles.layout}>
        <div className={styles.illustration}>
          <Image
            src="/images/header/hero.PNG"
            alt=""
            fill
            unoptimized
            className={styles.hero}
          />
        </div>

        <div className={styles.info} dir={locale === 'he' ? 'rtl' : 'ltr'}>
          <div className={styles.titleRow} dir="ltr">
            <div className={styles.logos}>
              <Image
                src="/images/header/av_9.png"
                alt="The Walks"
                width={160}
                height={160}
                unoptimized
              />
              <Image
                src="/images/header/чемодан.png"
                alt="В чемодане"
                width={160}
                height={160}
                unoptimized
              />
            </div>
            <h1>{messages.title}</h1>
          </div>

          <div className={styles.subtitle}>{subtitles[locale]}</div>
          <div className={styles.date}>{messages.banner.time}</div>
          <div className={styles.address}>{messages.banner.address}</div>
        </div>
      </div>
    </div>
  );
};

export default AnitimeBanner;