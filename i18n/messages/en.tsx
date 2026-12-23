import AboutFestivalDecos from '../decorations/aboutFestival';
import ProgramShortDecos from '../decorations/program/Short';

export default {
  seo: {
    title: 'Anitime – A New Animation Festival in Tel Aviv',
    description:
      'ANITIME is a new animation festival in Tel Aviv created by a team of young volunteers united by the idea of building a space where animation becomes a bridge between cultures and people.',
  },
  title: 'ANITIME',
  buyTicketsLink: 'https://www.anumuseum.org.il/he/events/animation-films/',
  emailCopied: 'The email is copied',
  aboutFestival: {
    title: 'ABOUT FESTIVAL',
    content: (
      <>
        <p>
          <strong>ANITIME is an international animation festival in Tel Aviv,</strong>
          <br />
          created by a team of young volunteers united by a shared vision of creating a space where animation becomes a universal language, bringing together people of different cultures, generations, and interests.
          <br />
          <br />
          Following its successful debut, ANITIME returns with an even richer and more diverse programme!
          <br />
          <strong>
            ANITIME 2027 will take place on January 21 at 5:00 PM at ANU – Museum of the Jewish People in Tel Aviv.
          </strong>
        </p>
        <AboutFestivalDecos />
      </>
    ),
  },
  inProgram: {
    title: 'FESTIVAL PROGRAMME',
    content: (
      <>
        <ul>
          <li>
            Israeli and international competition programmes, ranging from student projects to productions by professional animation studios.
          </li>
          <li>
            Meetings with directors and animation filmmakers.          </li>
          <li>
            Creative workshops for children and adults.
          </li>
          <li>
            Talks by leading figures in the Israeli animation industry.          </li>
          <li>
            A youth art market organised by participants of The Walks project.
          </li>
        </ul>
        <p>
          The festival is supported by the NADAV Foundation and UJA – Jewish Federation of New York.
        </p>
        <ProgramShortDecos />
      </>
    ),
  },
  ourSponsorsTitle: 'OUR SPONSORS',
  contactsTitle: 'CONTACTS',
  menu: {
    submitYourFilm: 'SUBMIT YOUR FILM',
    buyTickets: 'BUY TICKETS',
    films: 'MOVIES',
    aboutFestival: 'ABOUT FESTIVAL',
    marketParticipants: 'MARKET PARTICIPANTS',
    team: 'TEAM',
    ourSponsors: 'OUR SPONSORS',
    contacts: 'CONTACTS',
    schedule: 'SCHEDULE',
  },
  banner: {
    time: '21 JANUARY 17:00',
    address: 'ANU MUSEUM OF THE JEWISH PEOPLE',
  },
  movies: {
    seo: {
      title: 'Anitime – Movies',
      description:
        'ANITIME is a new animation festival in Tel Aviv created by a team of young volunteers united by the idea of building a space where animation becomes a bridge between cultures and people.',
    },
    international: 'International',
    israeli: 'Israeli',
    title: 'Movies',
    by: 'By',
    about: 'About:',
  },
} as const;
