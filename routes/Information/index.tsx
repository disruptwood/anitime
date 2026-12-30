import Contacts from './Contacts';
import { decos } from './Deco';
import Sponsors from './Sponsors';
import styles from './index.module.css';
import { getMessages, Locale } from '@/i18n/index';
import Image from 'next/image';

const singlePhotos: Record<string, string> = {
  animaVerite: '/images/program/anima verite.webp',
  liveVoiceover: '/images/program/voice.webp',
gard: '/images/program/dom.webm',
};
const doublePhotos: Record<string, string[]> = {
  livewild: ['/images/program/sand1.webp', '/images/program/sand2.webp'],
  market: ['/images/program/mar.webp', '/images/program/mar-2.webp', '/images/program/mar-3.webp'],
  ani: ['/images/program/ani.webp', '/images/program/ani2.webp', '/images/program/ani3.webp'],
};

const Information = ({ locale }: { locale: Locale }) => {
  const messages = getMessages(locale);
  const Deco = decos[locale === 'he' ? 'rtl' : 'ltr'];
  return (
    <div className={styles.information}>
      <section>
        <div className={styles.center} id="anitimeAbout">
          {/*
            t21: y+width/400*381/1.96
            t22: y+width/400*386/1.96
            t23: y+width/408*500/1.96
            t24: y+width/404*600/1.96
            t25: y+width/400*480/1.96
           */}
          <h2>{messages.aboutFestival.title}</h2>
          {messages.aboutFestival.content}
        </div>
      </section>
      {messages.inProgram.map((section, index) => (
        <section
          key={section.id}
          id={
            index === 0
              ? 'anitimeProgram'
              : section.id === 'lectures'
                ? 'anitimeLectures'
                : undefined
          }
        >
          <div className={`${styles.center} ${styles.program}`}>
            <h2>{section.title}</h2>

            {section.events.map((event) => (
              <div key={event.id}>
                <h3
                  className={styles.eventTitle}
                  id={event.id === 'market' ? 'anitimeMarket' : undefined}
                >
                  {event.title}
                  {'age' in event && <span className={styles.age}> {event.age}</span>}
                </h3>

                <div className={styles.eventDescription}>{event.description}</div>
                <div className={styles.eventFooter}>
                  {'schedule' in event && (
                    <p className={styles.schedule}>{event.schedule}</p>
                  )}
                  {singlePhotos[event.id] && (
                    event.id === 'gard' ? (
                      <video
                        className={styles.lecturePhoto}
                        style={{ aspectRatio: 'auto' }}
                        src={singlePhotos[event.id]}
                        aria-label={event.title}
                        autoPlay
                        loop
                        muted
                        playsInline
                      />
                    ) : (
                      <Image
                        unoptimized
                        className={styles.lecturePhoto}
                        src={singlePhotos[event.id]}
                        alt={event.title}
                        width={600}
                        height={640}
                      />
                    )
                  )}
                </div>
                {doublePhotos[event.id] && (
                  <div
                    className={styles.photoRow}
                    style={{
                      gridTemplateColumns: `repeat(${doublePhotos[event.id].length}, minmax(0, 1fr))`,
                    }}
                  >
                    {doublePhotos[event.id].map((src, index) => (
                      <Image
                        key={src}
                        unoptimized
                        src={src}
                        alt={`${event.title} — ${index + 1}`}
                        width={500}
                        height={380}
                      />
                    ))}
                  </div>
                )}
                {event.id === 'talKantor' && (
                  <div className={styles.guestPhotos}>
                    <Image
                      unoptimized
                      src="/images/program/TAL_KANTOR_ (1).webp"
                      alt={event.title}
                      width={600}
                      height={580}
                    />
                    <Image
                      unoptimized
                      src="/images/program/Letter to a Pig_ (1).webp"
                      alt="Letter to a Pig"
                      width={1000}
                      height={580}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      ))}
      {/* <section>
        <div className={styles.center}>
          <h2>УЧАСТНИКИ МАРКЕТА</h2>
          <MarketGallery />
        </div>
      </section> */}
      <section className={styles.sponsors}>
        <div className={styles.center} id="anitimeSponsors">
          <h2>{messages.ourSponsorsTitle}</h2>
        </div>
        <Sponsors />
      </section>
      <section>
        <div className={styles.center} id="anitimeContacts">
          {/*
            t21: width/400*381/0.929
            t22: width/400*386/0.929
            t23: width/408*500/0.929
            t24: width/404*600/0.929
            t25: width/400*480/0.929
           */}
          <Deco l t21 x="-10%" y="30.5%" rot="110deg" width="20%" flip />
          <Deco l t22 x="25%" y="20.4%" rot="90deg" width="10%" />
          <Deco l t25 x="55.5%" y="57.1%" rot="60deg" width="21%" />
          <Deco l t22 x="71.5%" y="23.5%" rot="90deg" width="13%" />
          <Deco l t24 x="102.5%" y="50%" rot="90deg" width="25%" />
          <h2>{messages.contactsTitle}</h2>
          <Contacts locale={locale} />
        </div>
      </section>
    </div>
  );
};

export default Information;
