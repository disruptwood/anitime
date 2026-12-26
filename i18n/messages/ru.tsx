import AboutFestivalDecos from '../decorations/aboutFestival';
import ProgramShortDecos from '../decorations/program/Short';

export default {
  seo: {
    title: 'Anitime — новый фестиваль анимации в Тель-Авиве',
    description:
      'ANITIME — новый фестиваль анимации в Тель-Авиве, создан командой молодых волонтёров как пространство, где анимация становится мостом между культурами и людьми.',
  },
  title: 'ANITIME',
  buyTicketsLink: 'https://www.anumuseum.org.il/ru/events/animation-films/',
  emailCopied: 'Email скопирован',
  aboutFestival: {
    title: 'О ФЕСТИВАЛЕ',
    content: (
      <>
        <p>
          <strong>ANITIME – это международный фестиваль анимации в Тель-Авиве,</strong>
          <br />
          созданный командой молодых волонтёров, объединённых стремлением создать пространство, в котором анимация становится универсальным языком, сближающим людей разных культур, поколений и интересов.
          <br />
          <br />
          После успешного дебюта ANITIME возвращается с ещё более насыщенной и разнообразной программой!
          <br />
          <br />
          <strong>
            Фестиваль анимации ANITIME 2027 состоится 21 января в 16:00 в АНУ - Музее еврейского народа в Тель-Авиве.
          </strong>
        </p>
        <AboutFestivalDecos />
      </>
    ),
  },
  inProgram: {
    title: 'В ПРОГРАММЕ ФЕСТИВАЛЯ',
    content: (
      <>
        <ul>
          <li>
            Израильская и международная конкурсные программы: от студенческих
            проектов до работ профессиональных анимационных студий.
          </li>
          <li>
            Встречи с режиссёрами и авторами анимационных фильмов.
          </li>
          <li>
            Творческие мастер-классы для детей и взрослых.
          </li>
          <li>
            Лекции ведущих представителей израильской анимационной индустрии.
          </li>
          <li>
            Молодёжный арт-маркет, подготовленный участниками проекта The Walks.
          </li>
        </ul>
        <p>
          Фестиваль проходит при поддержке фонда NADAV и UJA –
          Jewish Federation of New York.
        </p>
        <ProgramShortDecos />
      </>
    ),
  },
  ourSponsorsTitle: 'НАШИ СПОНСОРЫ',
  contactsTitle: 'КОНТАКТЫ',
  menu: {
    submitYourFilm: 'ОТПРАВИТЬ СВОЙ ФИЛЬМ',
    buyTickets: 'КУПИТЬ БИЛЕТЫ',
    films: 'ФИЛЬМЫ',
    aboutFestival: 'О ФЕСТИВАЛЕ',
    marketParticipants: 'УЧАСТНИКИ МАРКЕТА',
    team: 'КОМАНДА',
    ourSponsors: 'НАШИ СПОНСОРЫ',
    contacts: 'КОНТАКТЫ',
    schedule: 'РАСПИСАНИЕ',
  },
  banner: {
    time: '21 ЯНВАРЯ 16:00',
    address: 'АНУ - МУЗЕЙ ЕВРЕЙСКОГО НАРОДА',
  },
  movies: {
    seo: {
      title: 'Anitime — Фильмы',
      description:
        'ANITIME — новый фестиваль анимации в Тель-Авиве, создан командой молодых волонтёров как пространство, где анимация становится мостом между культурами и людьми.',
    },
    international: 'Международные',
    israeli: 'Израильские',
    title: 'Фильмы',
    by: 'Автор: ',
    about: 'Синопсис: ',
  },
} as const;
