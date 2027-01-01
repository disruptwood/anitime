import Image from 'next/image';
import { getMessages, type Locale } from '@/i18n';
import styles from './page.module.css';
import { notFound } from 'next/navigation';

const labels = {
  ru: { back: 'Назад', name: 'Имя', role: 'Должность' },
  en: { back: 'Back', name: 'Name', role: 'Role' },
  he: { back: 'חזרה', name: 'שם', role: 'תפקיד' },
};

type Member = {
  photo?: string;
  name?: Record<Locale, string>;
  role?: Record<Locale, string>;
};

const tr = (ru: string, en: string, he: string): Record<Locale, string> => ({
  ru, en, he,
});

const assistantRole = tr(
  'Помощница программного директора',
  'Assistant to the Programme Director',
  'עוזרת מנהל התוכנית האמנותית',
);

const walksRole = tr(
  'THE WALKS, ментор и ведущая',
  'THE WALKS, Mentor and Host',
  'THE WALKS, מנטורית ומנחה',
);

const members: Member[] = [
  {
    photo: 'photo_2027-01-01 19.20.58.jpeg',
    name: tr('Миша Райхель', 'Michael Reichel', 'מיכאל רייחל'),
    role: tr('Программный директор', 'Programme Director', 'מנהל התוכנית האמנותית'),
  },
  {
    photo: 'photo_2027-01-01 19.21.00.jpeg',
    name: tr('Кира Орадовская', 'Kira Oradovskaya', 'קירה אורדובסקי'),
    role: tr('Продюсер фестиваля', 'Festival Producer', 'מפיקת הפסטיבל'),
  },
  {
    photo: 'photo_2027-01-01 19.21.01.jpeg',
    name: tr('Маруся', 'Marusya', 'מרוסיה'),
    role: tr('Младший координатор и дизайнер', 'Junior Coordinator and Designer', 'רכזת ומעצבת'),
  },
  {
    photo: 'photo_2027-01-01 19.21.02.jpeg',
    name: tr('Соня пограничник', 'Sonya Borderguard', 'סוניה בורדרגוארד'),
    role: tr('Вольная художница/дизайнерка', 'Artist and Designer', 'אמנית ומעצבת'),
  },
  {
    photo: 'photo_2027-01-01 19.21.05.jpeg',
    name: tr('Светлана Минц', 'Svetlana Mints', 'סבטלנה מינץ'),
    role: tr('SMM-менеджер, ментор', 'Social Media Manager and Mentor', 'מנהלת מדיה חברתית ומנטורית'),
  },
  {
    photo: 'photo_2027-01-01 19.21.06.jpeg',
    name: tr('Полина', 'Polina', 'פולינה'),
    role: tr('СММ и Reels-maker', 'Social Media Manager and Reels Creator', 'מנהלת מדיה חברתית ויוצרת רילס'),
  },
  {
    photo: 'photo_2027-01-01 19.21.07.jpeg',
    name: tr('Аня Эндель', 'Anya Endel', 'אניה אנדל'),
    role: tr('Программистка', 'Web Developer', 'מתכנתת'),
  },
  {
    photo: 'photo_2027-01-01 19.21.09.jpeg',
    name: tr('Лиза Лернер', 'Liza Lerner', 'ליזה לרנר'),
    role: assistantRole,
  },
  {
    photo: 'photo_2027-01-01 19.21.10.jpeg',
    name: tr('Авиталь Гуревич', 'Avital Gurevich', "אביטל גורביץ'"),
    role: assistantRole,
  },
  {
    photo: 'photo_2027-01-01 19.21.11.jpeg',
    name: tr('Настя Рябцева', 'Nastya Ryabtseva', 'נסטיה ריאבצבה'),
    role: walksRole,
  },
  {
    photo: 'photo_2027-01-01 19.21.12.jpeg',
    name: tr('Лиза', 'Liza', 'ליזה'),
    role: tr('Ментор молодой команды', 'Youth Team Mentor', 'מנטורית הצוות הצעיר'),
  },
  {
    photo: 'photo_2027-01-01 19.21.15.jpeg',
    name: tr('Роза Леян', 'Roza Leyan', 'רוזה ליאן'),
    role: walksRole,
  },
  {
    photo: 'photo_2027-01-01 19.21.16.jpeg',
    name: tr('Наталья Бражникова', 'Natalya Brazhnikova', "נטליה בראז'ניקובה"),
    role: tr('Фестиваль «В Чемодане»', 'In the Suitcase Festival', 'פסטיבל ״במזוודה״'),
  },
  {
    photo: 'photo_2027-01-01 19.21.18.jpeg',
    name: tr('Илья Владимирский', 'Ilya Vladimirsky', 'איליה ולדימירסקי'),
    role: tr('Ментор IT-команды', 'IT Team Mentor', 'מנטור צוות הטכנולוגיה'),
  },
  {
    photo: 'photo_2027-01-01 19.21.20.jpeg',
    name: tr('Мирьям', 'Miriam', 'מרים'),
    role: tr('THE WALKS', 'THE WALKS', 'THE WALKS'),
  },
];

export function generateStaticParams() {
  return ['ru', 'en', 'he'].map((locale) => ({ locale }));
}

export default async function TeamPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const messages = getMessages(locale);
  const text = labels[locale];

  return (
    <main
      className={styles.page}
      lang={locale}
      dir={locale === 'he' ? 'rtl' : 'ltr'}
    >
      <header className={styles.header}>
        <a className={styles.back} href={`/${locale}`}>
          {text.back}
        </a>
        <h1>{messages.menu.team}</h1>
      </header>

      <ul className={styles.grid}>
        {members.map((member, index) => (
          <li className={styles.card} key={index}>
            <div className={styles.photo}>
              {member.photo && (
                <Image
                  src={`/images/team/${member.photo}`}
                  alt=""
                  fill
                  unoptimized
                />
              )}
            </div>
            <h2>{member.name?.[locale] ?? text.name}</h2>
            <p>{member.role?.[locale] ?? text.role}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}