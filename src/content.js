// Edit conference details here as the event takes shape.
export const conference = {
  name: 'UniversAI', year: '2.0',
  title: 'Astrophysics & Computer Science',
  dates: 'June 14 - 18 2027', location: 'Heraklion, Crete, Greece',
};

// Edit each group's members independently. Empty lists display "To be announced".
// Members can be names or objects with separate name and affiliation fields.
export const communityGroups = [
  { title: 'Invited speakers', members: [] },
  { title: 'Scientific organizing committee', members: [] },
  {
    title: 'Local organizing committee',
    members: [
      { name: 'Vasilis Efthymiou', affiliation: 'Harokopio University of Athens' },
      { name: 'Yannis Liodakis', affiliation: 'Foundation for Research & Technology – Hellas' },
      { name: 'Kostas Petrakis', affiliation: 'Netcompany' },
    ],
    note: '',
  },
];

export const venue = {
  name: 'Ibis Styles Heraklion Central Hotel',
  rating: '4-star hotel',
  address: '26 Koroneou & Agiou Titou Street, Heraklion, Crete, Greece, PC 712 02',
  mapUrl: 'https://www.google.com/maps/place/data=!4m2!3m1!1s0x149a5a2c2a297ab3:0x98c084ad78b80d9d',
  // Put images in public/venue/ and set src to e.g. 'venue/exterior.jpg'.
  // Leave src empty to display a placeholder. Add descriptive alt text for real photos.
  photos: [
    { title: 'Hotel exterior', src: 'venue/ibis.jpg', alt: '' },
    { title: 'Hotel exterior', src: 'venue/ibis2.jpg', alt: '' },
    { title: 'Conference room', src: 'venue/conf1.jpg', alt: '' },
    { title: 'Conference room', src: 'venue/conf2.jpg', alt: '' },
  ],
};

// Add destination photos in public/crete/, then fill in src and descriptive alt text.
export const crete = {
  photos: [
    { title: 'Knossos', src: '/crete/knossos-2.jpg', alt: '' },
     { title: 'Knossos', src: '/crete/knossos.jpg', alt: '' },
    { title: 'Knossos', src: '/crete/knossos-1.jpg', alt: '' },
    { title: 'Agios Titos', src: '/crete/agios-titos.jpg', alt: '' },
    { title: 'Loggia', src: '/crete/loggia.jpg', alt: '' },
    { title: 'Loggia', src: '/crete/loggia-2.jpg', alt: '' },
    { title: 'Valide Tzami', src: '/crete/valide-tzami.jpg', alt: '' },
    { title: 'Phaistos Disc', src: '/crete/phaistos-disc.jpg', alt: '' },
    { title: 'Heraklion harbour', src: '/crete/port.jpg', alt: '' },
    { title: 'Koules', src: '/crete/koules.jpg', alt: '' },
    { title: 'Crete', src: '/crete/crete.jpg', alt: '' },
  ],
  sections: [
    {
      title: 'The island of Crete',
      paragraphs: [
        'Crete is the largest Greek island and one of the largest islands in the Mediterranean. Lying between the Aegean Sea to the north and the Libyan Sea to the south, it occupies a crossroads between Europe and Africa. Its landscape stretches across more than 8,000 km², with a coastline of over 1,000 km.',
        'The island has a long and eventful history and a fascinating culture. Influences from civilizations of the East and West, together with the remains of the Bronze Age Minoan civilization, can be found across Crete. This heritage continues to shape a vibrant and distinctive contemporary culture.',
        'Mountain ranges, fertile valleys, caves, gorges, and plateaus give way to sandy beaches and clear blue seas. Traditional villages, archaeological sites, local customs, music, and Cretan cuisine offer many ways to discover the island. Its varied ecosystems and remarkable landscapes are an essential part of the experience.',
      ],
      links: [
        { label: 'Discover Minoan civilization', url: 'https://www.ime.gr/chronos/02/crete/en/index.html' },
        { label: 'Explore Crete', url: 'https://www.incrediblecrete.gr/en/' },
      ],
    },
    {
      title: 'Climate & visiting in June',
      paragraphs: [
        'Crete has a Mediterranean climate, with warm, dry summers and generally mild, wetter winters. Conditions vary between the coast and the mountains.',
        'For our June meeting, expect summer conditions and plenty of sunshine. Light clothing, sun protection, and comfortable walking shoes are useful for exploring Heraklion. Check the local forecast shortly before travelling for the conditions during your stay.',
      ],
      links: [{ label: 'Crete climate & weather', url: 'https://www.incrediblecrete.gr/en/useful-info/climate-weather/' }],
    },
    {
      title: 'Heraklion, the capital of Crete',
      paragraphs: [
        'Heraklion is the capital and largest urban centre of Crete, as well as an important economic hub. This lively city combines urban life with archaeological and cultural heritage, close to the natural beauty of the island.',
        'The Minoan civilization, one of Europe’s earliest civilizations, flourished here thousands of years ago. Visitors can explore this heritage at the Palace of Knossos and the Heraklion Archaeological Museum.',
        'Heraklion is also a centre for education, research, and technology. It hosts a campus of the University of Crete and the Foundation for Research and Technology – Hellas (FORTH), connecting the island’s long history with contemporary scientific discovery.',
      ],
      links: [
        { label: 'Knossos Archaeological Site', url: 'https://knossospalace.gr/' },
        { label: 'Heraklion Archaeological Museum', url: 'https://heraklionmuseum.gr/' },
        { label: 'University of Crete', url: 'https://www.uoc.gr/' },
        { label: 'FORTH', url: 'https://forth.gr/en/home/' },
      ],
    },
    {
      title: 'Getting to Heraklion (HER) by air',
      paragraphs: [
        'Heraklion International Airport “Nikos Kazantzakis” (HER) is the closest airport to the conference venue. It is approximately 5 km east of Heraklion city centre.',
        'Flights connect Heraklion with Athens International Airport (ATH), including services operated by AEGEAN and SKY express. During the summer, seasonal scheduled and charter flights also connect Heraklion with many European cities. Check the airlines for available routes, flight times, and connections on your travel dates.',
      ],
      links: [
        { label: 'Official airport information', url: 'hhttps://www.heraklion-airport.info/' },
        { label: 'AEGEAN: Athens–Heraklion', url: 'https://flights.aegeanair.com/en/flights-from-athens-to-heraklion' },
        { label: 'SKY express: Athens–Heraklion', url: 'https://www.skyexpress.gr/en/flights-from-athens-to-heraklion' },
      ],
    },
    {
      title: 'Getting to Heraklion by boat',
      paragraphs: [
        'Heraklion is connected by ferry to Piraeus, the main port serving Athens. Overnight crossings are a convenient way to reach Crete, with arrivals commonly the following morning.',
        'Departure times, journey lengths, and service frequency depend on the operator and sailing date. Consult the ferry operator’s timetable when planning your journey, and allow time for travel between Athens airport and Piraeus if you are arriving by air.',
      ],
      links: [{ label: 'Minoan Lines: Piraeus–Heraklion', url: 'https://www.minoan.gr/en/ferry-routes/piraeus-heraklion' }],
    },
  ],
};

// Preserve the reference conference's labels and navigation hierarchy.
export const navigation = [
  { label: 'Home', path: '/' },
  { label: 'Registration', path: '/registration' },
  { label: 'Abstract submission', path: '/abstract-submission' },
  { label: 'Program', path: '/program' },
  { label: 'Practical Information', path: '/practical-information', children: [
    { label: 'Talks and posters', path: '/practical-information/talks-and-posters' },
    { label: 'Venue', path: '/practical-information/venue' },
    { label: 'Accommodation', path: '/practical-information/accommodation' },
    { label: 'Information about Crete', path: '/practical-information/information-about-crete' },
    { label: 'Code of conduct', path: '/practical-information/code-of-conduct' },
  ] },
  { label: 'Circulars', path: '/circulars', children: [
    { label: 'Circular 1', path: '/circulars/circular-1' },
  ] },
];



export const themes = [
  { title: 'One universe, two perspectives', text: 'Astrophysicists turn data into physical insight, while computer scientists develop powerful ways to analyse it. Together, they can unlock new discoveries and explore the potential of AI in astronomical research.', tag: 'SHARED DISCOVERY' },
  { title: 'Bridging Disciplines', text: 'Meaningful progress starts with a shared language. Interdisciplinary conferences bring researchers together, encourage lasting partnerships, and create opportunities to apply advanced computational methods to complex astrophysical challenges.', tag: 'COLLABORATION' },
  { title: 'Shared Horizons', text: 'Building on Greece`s astronomical heritage, universAI explores AI, deep learning, astronomical databases, large-scale surveys, and pressing questions in astrophysics and cosmology, helping a worldwide interdisciplinary community grow.', tag: 'GLOBAL COMMUNITY' },
];

export const pages = {
  '/registration': {
    title: 'Registration', eyebrow: 'JOIN THE CONVERSATION',
    intro: 'A meeting place for researchers working across astrophysics, data science, and computer science.',
    notice: 'Registration is not open yet. Fees, deadlines, and the registration link will be announced here.',
    sections: [
      ['Registration fees', 'Student and regular registration categories, what each fee includes, and payment instructions will be published once confirmed.'],
     // ['Support for early-career researchers', 'Information about any available financial support and eligibility will be added when confirmed.'],
      ['Changes and cancellations', 'The registration and cancellation policies will be available before registration opens.'],
    ],
  },
  '/abstract-submission': {
    title: 'Abstract submission', eyebrow: 'SHARE YOUR RESEARCH',
    intro: 'Connect astronomical questions with new computational approaches. We welcome ideas at the intersection of astrophysics and AI.',
    notice: 'The call for abstracts is in preparation. Submissions are not open yet.',
    sections: [
      ['Scientific scope', 'Suggested themes include tidal disruption events and nuclear transients, astronomical time series, multimessenger observations, and machine learning for physical discovery. The final scope will be confirmed in the call.'],
      ['Oral and poster contributions', 'Presentation formats, abstract length, submission requirements, and the review process will be announced with the call for abstracts.'],
      ['Submission timeline', 'The opening date, submission deadline, and notification date are to be announced. A submission link will appear here when available.'],
    ],
  },
  '/program': {
    title: 'Program', eyebrow: 'SCIENCE & EXCHANGE',
    intro: 'A scientific conversation spanning observations, theory, and artificial intelligence.',
    notice: 'The scientific program is in preparation. Session dates, times, and speakers are not yet confirmed.',
    sections: [
      ['Invited talks', 'Invited speakers and talk abstracts will be published after confirmation.'],
      ['Contributed sessions', 'The program will be developed around the accepted contributions. The detailed timetable will be added here.'],
      ['Poster sessions and discussions', 'Poster arrangements and discussion sessions will be announced alongside the final program.'],
    ],
  },
  '/practical-information': {
    title: 'Practical Information', eyebrow: 'PLAN YOUR PARTICIPATION',
    intro: 'Everything you will need to prepare your presentation and plan your visit, together in one place.',
    notice: `The conference will take place at ${venue.name}. See the Venue page for the address and map. Further travel information will follow.`,
    sections: [],
  },
  '/practical-information/talks-and-posters': {
    title: 'Talks and posters', eyebrow: 'PRESENTER INFORMATION',
    intro: 'Guidance for sharing your work with the conference community.',
    notice: 'Presentation specifications will be published with the final program.',
    sections: [
      ['Oral presentations', 'Talk duration, discussion time, accepted file formats, and upload instructions will be confirmed here.'],
      ['Poster presentations', 'Poster dimensions, orientation, printing options, and display times will be announced here.'],
      ['Accessible presentations', 'Use readable type, high-contrast figures, and descriptive labels. Explain key visual information aloud and define abbreviations for an interdisciplinary audience.'],
    ],
  },
  '/practical-information/venue': {
    title: 'Venue', eyebrow: 'THE MEETING PLACE',
    intro: 'Meet in the heart of Heraklion, Crete, at the Ibis Styles Heraklion Central Hotel.',
    notice: `${conference.name} ${conference.year} will be held at ${venue.name} on ${conference.dates}.`,
    sections: [
      ['About the hotel', 'Located in the heart of Heraklion, the four-star Ibis Styles Heraklion Central Hotel offers modern rooms, comfortable beds, and amenities for a relaxing stay. Guests can also enjoy the hotel’s restaurant and bar.'],
      ['Getting there', 'Use the Google Maps link above to find the hotel and plan your route. Details about airport connections, public transport, and local directions will be added here.'],
      ['Accessibility', 'Information about step-free access, facilities, and an accessibility contact will be published here.'],
    ],
  },
  '/practical-information/accommodation': {
    title: 'Accommodation', eyebrow: 'PLAN YOUR STAY',
    intro: 'Accommodation information will help participants find a suitable base near the conference.',
    notice: 'Accommodation recommendations will follow the venue announcement.',
    sections: [
      ['Where to stay', 'Suggested areas and accommodation options will be listed once the conference location is confirmed.'],
      ['Conference rates', 'Any negotiated hotel rates, booking links, and reservation deadlines will be published here if available.'],
    ],
  },
  '/practical-information/information-about-crete': {
    title: 'Information about Crete', eyebrow: 'BEYOND THE CONFERENCE',
    intro: 'Discover the landscapes, culture, and history of Crete, and plan your journey to Heraklion.',
    notice: `${conference.name} ${conference.year} takes place in Heraklion on ${conference.dates}. Explore the island and find useful travel links below.`,
    sections: [],
  },
  '/practical-information/code-of-conduct': {
    title: 'Code of conduct', eyebrow: 'OUR COMMUNITY',
    intro: 'Scientific exchange works best in a respectful, inclusive, and welcoming environment.',
    sections: [
      ['Participation policy', [
        'The workshop organizers are committed to making this meeting productive and enjoyable for everyone, regardless of gender, sexual orientation, disability, physical appearance, body size, race, nationality or religion. We will not tolerate harassment of participants in any form. All conference participants must adhere to the ',
        { label: 'IAU code of conduct', url: 'https://www.iau.org/IAU/Iau/About/Statutes---Rules/Code-of-Conduct.aspx' },
        '. Participants asked to stop any inappropriate behavior are expected to comply immediately. Attendees violating these rules may be asked to leave the event at the sole discretion of the organizers without a refund of any charge.',
      ]],
    ],
  },
  '/circulars': {
    title: 'Circulars', eyebrow: 'CONFERENCE ANNOUNCEMENTS',
    intro: 'Official conference announcements will be collected here as preparations progress.',
    notice: 'No official circulars have been issued yet.', sections: [],
  },
  '/circulars/circular-1': {
    title: 'Circular 1', eyebrow: 'FIRST ANNOUNCEMENT',
    intro: 'The first circular will introduce the conference and provide the initial information for participants.',
    notice: 'Circular 1 is in preparation and has not been issued.',
    sections: [['Coming in the first circular', 'Confirmed dates and location, scientific scope, organizing committees, and initial participation details will appear here.']],
  },
};
