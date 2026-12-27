import AboutFestivalDecos from '../decorations/aboutFestival';
import ProgramLongDecos from '../decorations/program/Long';

export default {
  seo: {
    title: 'Anitime – פסטיבל אנימציה חדש בתל אביב',
    description:
      'ANITIME הוא פסטיבל אנימציה חדש בתל אביב, שנוצר על ידי צוות צעיר של מתנדבים מתוך רצון לבנות מרחב שבו האנימציה הופכת לגשר בין תרבויות ואנשים.',
  },
  title: 'ANITIME',
  buyTicketsLink: 'https://www.anumuseum.org.il/he/events/animation-films/',
  emailCopied: 'האימייל הועתק',
  aboutFestival: {
    title: 'על הפסטיבל',
    content: (
      <>
        <p>
          <strong>אניטיים הוא פסטיבל אנימציה בינלאומי בתל אביב,</strong>
          <br />
          שנוצר על ידי צוות של מתנדבים צעירים המאוחדים בחזון משותף: ליצור מרחב שבו האנימציה הופכת לשפה אוניברסלית, המחברת בין אנשים מתרבויות שונות, מדורות שונים ובעלי תחומי עניין מגוונים.
          <br />
          <br />
          לאחר הצלחתו של הפסטיבל הראשון, ANITIME חוזר עם תוכנית עשירה ומגוונת עוד יותר!
          <br />
          <br />
          <strong>
            פסטיבל האנימציה ANITIME 2027 יתקיים ב־21 בינואר בשעה 16:00 באנו – מוזיאון העם היהודי בתל אביב.
          </strong>
        </p>
        <AboutFestivalDecos rtl />
      </>
    ),
  },
  inProgram: {
    title: 'בתוכנית הפסטיבל',
    content: (
      <>
        <ul>
          <li>
            תחרויות סרטי אנימציה ישראליים ובינלאומיים: מיצירות סטודנטים ועד להפקות של אולפני אנימציה מקצועיים.
          </li>
          <li>
            מפגשים עם במאים ויוצרי סרטי אנימציה.
          </li>
          <li>
            סדנאות יצירה לילדים ולמבוגרים.
          </li>
          <li>
            הרצאות של יוצרים ואנשי מקצוע מובילים בתעשיית האנימציה הישראלית.
          </li>
          <li>
             יריד אמנות של בני נוער, בהובלת משתתפי פרויקט The Walks.
          </li>
        </ul>
        <p>
          הפסטיבל מתקיים בתמיכת קרן NADAV ו־UJA  Jewish Federation of New York.
        </p>
        <ProgramLongDecos rtl />
      </>
    ),
  },
  ourSponsorsTitle: 'השותפים שלנו',
  contactsTitle: 'יצירת קשר',
  menu: {
    submitYourFilm: 'שלחו את הסרט שלכם',
    buyTickets: 'רכישת כרטיסים',
    films: 'סרטים',
    aboutFestival: 'על הפסטיבל',
    marketParticipants: 'משתתפי השוק',
    team: 'הצוות',
    ourSponsors: 'השותפים שלנו',
    contacts: 'יצירת קשר',
    schedule: 'תוכנית',
  },
  banner: {
    time: '21 ינואר 16:00',
    address: 'מוזיאון העם היהודי ANU',
  },
  movies: {
    seo: {
      title: 'Anitime – סרטים',
      description:
        'ANITIME הוא פסטיבל אנימציה חדש בתל אביב, שנוצר על ידי צוות צעיר של מתנדבים מתוך רצון לבנות מרחב שבו האנימציה הופכת לגשר בין תרבויות ואנשים.',
    },
    international: 'בינלאומי',
    israeli: 'ישראלי',
    title: 'סרטים',
    by: 'מאת',
    about: 'עלילה:',
  },
} as const;
