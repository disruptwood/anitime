import AboutFestivalDecos from '../decorations/aboutFestival';

export default {
  seo: {
    title: 'Anitime – A New Animation Festival in Tel Aviv',
    description:
      'ANITIME is a new animation festival in Tel Aviv created by a team of young volunteers united by the idea of building a space where animation becomes a bridge between cultures and people.',
  },
  title: 'ANITIME',
  buyTicketsLink: 'https://anumuseum.org.il/he/events/anitime-festival/',
  emailCopied: 'The email is copied',
  aboutFestival: {
    title: 'ABOUT US',
    content: (
      <>
        <p>
          <strong>ANITIME is an international animation festival in Tel Aviv,</strong>
          <br />
          created by a team of young volunteers united by a shared vision of creating a space
          where animation becomes a universal language, bringing together people of different
          cultures, generations, and interests.
          <br />
          <br />
          Following its successful debut, ANITIME returns with an even richer and more diverse
          programme!
          <br />
          <br />
          <strong>
            ANITIME 2027 will take place on January 21 at 4:00 PM at ANU – Museum of the Jewish
            People in Tel Aviv.
          </strong>
        </p>
        <AboutFestivalDecos />
      </>
    ),
  },
  inProgram: [
    {
      id: 'specialGuest',
      title: 'SPECIAL GUEST OF THE FESTIVAL',
      events: [
        {
          id: 'talKantor',
          title: 'Tal Kantor',
          description: (
            <>
              <p>
                Meet the Academy Award nominee and creator of one of the most significant
                Israeli animated films of recent years. A meeting with Israeli director and
                animation artist Tal Kantor, creator of the animated short film Letter to a Pig,
                which was nominated for an Academy Award in 2024.
              </p>
              <p>
                The event will feature a screening of the film, followed by a conversation with
                the director about its creative process and journey to the Oscars. This is a
                unique opportunity to discover the work of one of the leading voices in
                contemporary Israeli independent animation, take a look behind the scenes of
                filmmaking and explore how animation can address complex questions of memory,
                historical trauma and human experience.
              </p>
            </>
          ),
          schedule: '18:00–19:00 | Ze’evi Hall',
        },
      ],
    },
    {
      id: 'screenings',
      title: 'FILM SCREENINGS',
      events: [
        {
          id: 'israeliCompetition',
          title: 'Israeli Competition Programme',
          age: '14+ and 16+',
          description: (
            <>
              <p>
                What does contemporary Israeli animation look like? The Israeli Competition
                Programme features films ranging from student projects and independent
                productions to works by professional studios that have received awards at
                international film festivals and other prestigious competitions.
              </p>
              <p>
                Unconventional stories, bold artistic experiments and a variety of visual
                styles. Animation’s remarkable ability to capture the experiences,
                contradictions and unique characteristics of Israeli reality with sensitivity
                and precision allows us to rediscover our culture and gain insight into what
                shapes Israeli society today.
              </p>
              <p>
                At 21:00, an awards ceremony celebrating the winners of the Israeli Competition
                will take place, followed by a meeting with the filmmakers. The full list of
                films in the competition programme is available on the festival website.
              </p>
            </>
          ),
          schedule: '19:15–20:00 (14+) and 20:10–21:00 (16+) | Ze’evi Hall',
        },
        {
          id: 'internationalCompetition',
          title: 'International Competition Programme',
          age: '14+ and 16+',
          description: (
            <>
              <p>
                A selection of captivating animated short films from around the world. Different
                cultures, generations, artistic techniques and stories are brought together
                through the universal language of animation, exploring themes of immigration,
                self-discovery, belonging and identity. The full list of films in the competition
                programme is available on the festival website.
              </p>
            </>
          ),
          schedule: '19:15–20:00 (14+) and 20:10–21:00 (16+) | Chronosphere',
        },
        {
          id: 'bigLittleStories',
          title: 'Big Little Stories',
          age: '7+',
          description: (
            <>
              <p>
                Wonderful adventures, unusual characters, imaginary worlds and stories that will
                make audiences of all ages laugh, feel and wonder.
              </p>
              <p>
                A special selection of animated short films from around the world for everyone
                who loves to imagine, be surprised and discover something new. After all,
                imagination has no age limit!
              </p>
              <p>The full list of films in the programme is available on the festival website.</p>
            </>
          ),
          schedule: '19:15–21:00 | Tisch',
        },
        {
          id: 'youthСompetition',
          title: 'Young Filmmakers Competition',
          description: (
            <>
              <p>
                The future of Israeli animation is already here! The ANITIME Young Filmmakers
                Competition brings together young creators aged 14 to 21 who are beginning to
                develop their own artistic language, experiment and create unique animated worlds.
              </p>
              <p>
                The competition aims to support independent creativity, discover emerging talent
                and give young animators an opportunity to showcase their work, gain recognition
                and meet like-minded creators who share their passion.
              </p>
              <p>
                The screening will be followed by an awards ceremony celebrating the winners of
                the competition.
              </p>
            </>
          ),
          schedule: '16:00–17:00 | Chronosphere',
        },
        {
          id: 'panel',
          title: 'Panel Discussion with the Filmmakers',
          description: (
            <>
              <p>
                An awards ceremony celebrating the winners of the Israeli Competition, followed
                by a meeting with the filmmakers. We will discuss creative processes, finding
                inspiration and making animated films, with an opportunity for the audience to
                ask the directors questions.
              </p>
            </>
          ),
          schedule: '21:00–21:30 | Ze’evi Hall',
        },
      ],
    },
    {
      id: 'lectures',
      title: 'TALKS AND MEETINGS WITH ARTISTS',
      events: [
        {
          id: 'kizh',
          title: 'Cinema and Life: Two Realities (in Russian)',
          age: '14+',
          description: (
            <>
              <p>
                Where does life end and cinema begin? Which is funnier, more tragic or more
                surprising? How does cinema influence our lives, and how does life itself
                become the foundation of cinematic storytelling?
              </p>
              <p>
                During a special guided tour of ANU Museum, we will explore the museum’s
                exhibits through the lens of cinema, discuss the relationship between art and
                reality, and reflect on how cinema transforms our perception of the world around us.
              </p>
              <p>We will observe, discuss and try to find answers together!</p>
            </>
          ),
          schedule: '16:00–17:00 | Tisch Market (meeting point)',
        },
        {
          id: 'animaVerite',
          title: 'ANIMA VERITE – Animated Reality',
          age: '13+',
          description: (
            <>
              <p>What happens when documentary filmmaking meets animation?</p>
              <p>
                Max Epstein and Olga Golzer, two artists and filmmakers who are among the
                pioneers of Israeli documentary animation and who coined the term ANIMA VERITE,
                will explore a new chapter in the development of documentary animation.
              </p>
              <p>
                How does sensory experience become the foundation of storytelling? How does an
                artist engage with space, time and memory? How do visual connections emerge
                between historical events, contemporary reality and personal experience?
              </p>
              <p>
                Together with the filmmakers, we will explore the figure of the director as a
                wanderer and collector, and watch the first and most recent films created
                according to the principles of ANIMA VERITE.
              </p>
            </>
          ),
          schedule: '17:00–18:00 | Classroom 8',
        },
        {
          id: 'ezh',
          title: 'Hedgehog Stories: The Success Story of a Single Character (in Russian)',
          age: '16+',
          description: (
            <>
              <p>
                An Egyptian hedgehog, a camel hedgehog, a Pushkin hedgehog, a minimalist
                hedgehog, a mythological hedgehog and a political hedgehog...
              </p>
              <p>But why a hedgehog?</p>
              <p>
                Multidisciplinary artist and animator Ilya Kreines has built and developed an
                entire universe around one of his favourite animals. His project demonstrates
                how even the smallest thing can grow into a major creative idea that travels
                around the world.
              </p>
              <p>During this talk and workshop, Ilya will share his inspiring creative experience with us.</p>
            </>
          ),
          schedule: '18:00–19:00 | Tisch – Stage',
        },
        {
          id: 'eudei',
          title: 'Animation and Judaism: A Conversation with a Rabbi (in Russian)',
          description: (
            <>
              <p>
                Where do contemporary animation and Jewish tradition meet? Can the language of
                animation be used to explore spirituality, faith, Jewish identity and timeless
                philosophical questions?
              </p>
              <p>
                Together with Rabbi Benny Minich and animation director Liza Skvortsova, we
                will watch contemporary animated short films, discuss their stories, imagery
                and hidden meanings, and explore them through the perspective of Judaism.
              </p>
            </>
          ),
          schedule: '17:00–18:00 | Chronosphere',
        },
      ],
    },
    {
      id: 'workshops',
      title: 'CREATIVE WORKSHOPS',
      events: [
        {
          id: 'liveVoiceover',
          title: 'Live Foley: From Footsteps to Crackles. A Workshop with Rosa Leyan',
          age: '8+',
          description: (
            <>
              <p>
                Why would you need a bowling ball in a recording studio? To create a truly
                convincing “BOOM!” And how many shoes do you need to recreate the footsteps
                of a llama? Just one, even though it has four legs.
              </p>
              <p>
                During the workshop, we will experiment with sound and discover what ordinary
                everyday objects are capable of. We will recreate footsteps using a shoe and
                cardboard, produce crackling sounds with paper and use a pillow to create the
                sound of a dramatic fall.
              </p>
              <p>Then we will create our own sound effects for animated films. Live, right on stage!</p>
            </>
          ),
          schedule: '17:00–18:00 | Tisch – Stage',
        },
        {
          id: 'livewild',
          title: 'Living Sand Art. A Workshop by Wild Kids Studio',
          description: (
            <>
              <p>
                Who hasn't built sandcastles as a child, let warm beach sand slip through their
                fingers or gazed at clouds, trying to discover wonderful characters hidden within them?
              </p>
              <p>
                Sand animation brings all these sensations together. It is an art form in which
                images are constantly created, brought to life and transformed into one another.
              </p>
              <p>
                During this workshop by Wild Kids Studio, you will discover this remarkable
                artistic technique and see how images made of sand are created and transformed.
              </p>
            </>
          ),
          schedule: '18:00–19:00 | Classroom 8',
        },
        {
          id: 'gard',
          title: 'Growing Our Own Garden. A Hand-Drawn Animation Workshop with Sasha Filatova',
          age: '8+',
          description: (
            <>
              <p>How does a tiny seed grow into a large tree? How do flowers bloom and fruits begin to grow?</p>
              <p>
                During the workshop, children will discover the technique of hand-drawn
                animation and create their own flourishing garden. We will draw the different
                stages of plant growth, bring our drawings to life and combine them into one
                collaborative animated film.
              </p>
            </>
          ),
          schedule: '17:00–18:00 and 18:00–19:00 | Classroom 7',
        },
      ],
    },
    {
      id: 'activities',
      title: 'ART MARKET AND ACTIVITIES',
      description:
        'The Tisch space will welcome festival guests with creative activities, original works by young artists, opportunities to meet new people and a chance to explore the world of animation firsthand.',
      events: [
        {
          id: 'market',
          title: 'The Walks Youth Art Market',
          description: (
            <>
              <p>
                A creative space where young artists and participants of The Walks project will
                showcase their work. Come and meet emerging creators, discover and purchase
                unique original artworks, and support young artistic talent.
              </p>
            </>
          ),
        },
        {
          id: 'ani',
          title: 'Animation Stations',
          age: '10+',
          description: (
            <>
              <p>
                The spacious market area will feature animation stations where children and
                adults can experiment with various materials and techniques used to create
                animated films: drawing, sculpting, playing with objects and geometric shapes,
                creating sound effects for animation and much more. This area will also be a
                wonderful space for the festival’s youngest visitors, giving them an opportunity
                not only to enjoy the work of professional artists but also to create something
                of their own.
              </p>
            </>
          ),
        },
        {
          id: 'ris',
          title: 'Drawing Anime with Arseniy Yezhov',
          age: '8+',
          description: (
            <>
              <p>
                A creative space for anime and manga enthusiasts. An opportunity to experiment
                with the visual style of anime, learn how to draw its distinctive features and
                try creating your own original character.
              </p>
            </>
          ),
        },
        {
          id: 'aqua',
          title: 'Face Painting with Alyona Ryazanskaya',
          description: (
            <>
              <p>
                Transform into your favourite character, try out an extraordinary artistic look
                and add a little magic to your festival day!
              </p>
            </>
          ),
          schedule: '16:00–20:00',
        },
        {
          id: 'cof',
          title: 'Coffee Break',
          description: (
            <>
              <p>A space to relax, chat, meet new people and discuss the animated films you have watched.</p>
            </>
          ),
        },
      ],
    },
  ],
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
    time: '21 JANUARY 16:00',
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