// All resume content lives here. Edit the text and the site updates everywhere.
// Links and buttons for each entry live in evidenceLinks.js (matched by title).

export const education = {
  school: 'Bridgeland High School',
  place: 'Cypress, Texas',
  ceeb: '440281',
  stats: [
    { label: 'ACT composite', value: '36', of: '', note: 'English 35, Math 36, Reading 36' },
    { label: 'Unweighted GPA', value: '3.9556', of: '/ 4' },
    { label: 'Cumulative GPA', value: '6.8298', of: '/ 7' },
    { label: 'Class rank', value: '29', of: '/ 887' },
  ],
};

export const sections = {
  research: {
    title: 'Research',
    intro: 'How AI is changing work, communication, and the roles people play.',
    items: [
      {
        id: 'governance-review', title: 'From Execution to Governance: How AI Reshapes Human Roles Across Career Stages',
        role: 'Research under Professor Süleyman Uludağ, University of Michigan',
        date: 'Nov 2025 – Present',
        status: 'Submitted to IJSCAR, under review',
        bullets: [
          'Synthesized 40 academic, policy, and industry sources in a structured narrative literature review examining AI’s effects on human skills, professional responsibilities, education, and governance.',
          'Developed a conceptual framework describing shifts toward evaluation at entry level, integration at mid-career, and governance at senior level, distinguishing empirical findings from proposed role changes.',
          'Independently researched, wrote, and revised the review under the guidance of Professor Süleyman Uludağ.',
        ],
      },
      {
        id: 'chi-paper', title: 'AI assistants for digital boundary communication and management',
        role: 'Science Internship Program (SIP), University of California, Santa Cruz',
        date: 'Jun 2024 – Aug 2025',
        status: 'Co-authored paper accepted to ACM CHI 2027',
        bullets: [
          'Conducted Human-Computer Interaction (HCI) research on AI-powered digital boundary management systems, analyzing strategies to improve user well-being through notification filtering and prioritization.',
          'Collaborated with a research team to design and prototype AI assistant concepts that help users establish, manage, and communicate digital boundaries, promoting healthier technology use and work-life balance.',
          'Invited to continue beyond the internship as a co-author on “Reconfiguring AI Mediation as Inquiry Through Youth Participatory Action Research,” accepted to the CHI 2027 Conference.',
        ],
      },
      {
        title: 'AI and Workforce Readiness for Computer Scientists Across Career Stages',
        role: 'Pioneer Academics',
        date: 'Jun – Aug 2025',
        bullets: [
          'Examined shifts in computer science careers from the pre-AI era through future workforce projections, focusing on how emerging technologies are changing pathways into and through the field.',
          'Synthesized academic literature, industry reports, and workforce datasets to evaluate changes in skill requirements, job market accessibility, AI adoption, and the need for continuous upskilling.',
        ],
      },
    ],
  },
  projects: {
    title: 'Independent projects',
    intro: 'Community needs and research questions I turned into something real.',
    items: [
      {
        id: 'sound-of-the-future', title: 'Sound of the Future',
        role: 'Cofounder & CEO',
        date: 'May 2025 – Present',
        lead: 'A nonprofit for hearing health and Deaf/hard-of-hearing advocacy.',
        stats: [['240K+', 'people reached'], ['2,500+', 'care packages'], ['50+', 'campaigns'], ['7', 'chapters, 2 of them international']],
        bullets: [
          'Expanded to 5 U.S. and 2 international chapters, reached 240K+ people through community initiatives and media outreach, and distributed 2,500+ care packages and 500+ care cards.',
          'Produced 50+ hearing-health campaigns through school and community programs; presented at STEMGO Pro TechFest and TechFest Live Expo; published educational podcasts across Spotify, iHeartRadio, Substack, and YouTube.',
          'Built 20+ partnerships, including Kendra Scott, the Hearing Health Institute (care package supplies and a monthly blog for its newsletter), and Hearing the Call (care package distribution across the U.S. and internationally, and its speaker events).',
          'Raised $5,000+ through Benevity and fundraisers; secured sponsorships from Costco, Home Depot, Hopdoddy, Half Price Books, Shake Shack, Impulse Academy, and JK Hair Salon.',
          'Invited to a KPRC 2 news interview and featured on KPFT Houston radio.',
        ],
      },
      {
        id: 'restaurant-study', title: 'AI & Asian Restaurant Technology Study',
        role: 'Independent research',
        date: 'Jun 2026 – Present',
        lead: 'What happens when AI can’t understand “xiaolongbao”?',
        bullets: [
          'Interview Asian restaurant owners and managers to identify gaps in existing AI systems, including authentic dish names, regional accents, multilingual communication, and technology adoption.',
          'Translate that research into an AI-powered restaurant management app designed around owners’ linguistic and cultural needs, rather than requiring them to adapt to existing technology.',
          'Prototype multilingual menu management, cross-platform ordering, automated translation, cost/profit analysis, culturally aware recommendations, and AI-assisted marketing tools.',
          'Featured in a bilingual interview at Southern News Group, the biggest Asian American multimedia group in the U.S.',
        ],
      },
      {
        id: 'employment-research', title: 'AI & Employment Research Initiative',
        role: 'Independent research',
        date: 'May 2026 – Present',
        lead: 'Asking the people who hire what AI is changing.',
        bullets: [
          'Designed and conducted structured interviews with HR professionals and industry employees on how AI is reshaping hiring, job displacement, and emerging skill demands.',
          'Coded and analyzed qualitative interview data to identify patterns in employment expectations and workforce preparation; presented findings on a self-coded public website.',
        ],
      },
    ],
  },
  activities: {
    title: 'Activities',
    intro: 'Engineering, leadership, entrepreneurship, and creative work.',
    items: [
      {
        id: 'vex', title: 'VEX Robotics', kind: 'STEM', role: 'Team Captain', date: 'May 2024 – Present',
        bullets: [
          'Captain a nationally competitive robotics team, overseeing engineering design, build strategy, project planning, task delegation, and competition preparation.',
          'Direct on-field strategy by analyzing scouting data, robot capabilities, and alliance compositions to develop match plans and make real-time decisions under pressure.',
          'Oversee engineering documentation and mentor elementary and middle school VEX teams in design, programming, engineering notebooks, and competition strategy.',
          'Led the team to 3 consecutive VEX World Championship qualifications, 25+ Tournament Championships, 10+ Excellence Awards, 15+ Robot Skills Championships, 2 Texas Amaze Awards, and 2 Signature Event Finalist finishes.',
        ],
      },
      {
        id: 'doubles', title: 'DoubleS', kind: 'Ventures', role: 'Founder, consumer hardware startup', date: 'Jun 2026 – Present',
        bullets: [
          'Founded a startup developing an ultra-thin, rechargeable tracking sticker for everyday items; led early prototyping integrating Bluetooth Low Energy (BLE), wireless charging, and a piezo buzzer.',
          'Validated market demand through 14,000+ responses and expressions of interest to guide product development.',
          'Selected for Startup Live Launch at Startup Revolution AI Summit 2026, a program attracting 200 startup applications, with an invitation to present DoubleS on the main stage in Skopje.',
        ],
      },
      {
        id: 'science-olympiad', title: 'Science Olympiad', kind: 'STEM', role: 'Social Media Director', date: 'Aug 2022 – Present',
        bullets: [
          'Manage communications and community-building for an 85+ member team, including social media, team events, competition logistics, travel itineraries, and the after-school café.',
          'Selected among 15 of 85+ members to represent Bridgeland at the Texas State Tournament for four consecutive years.',
          'Competed in 30+ events and earned 20+ medals, including 2nd in Tower at Texas State and 7th in Bungee Drop at the Golden Gate Invitational.',
        ],
      },
      {
        title: 'Technology Student Association', kind: 'STEM', role: 'Reporter & Leadership Team Officer', date: 'Aug 2023 – Present',
        bullets: [
          'Support chapter operations through executive communications, meeting presentations, competition logistics, member activities, and mentorship of younger competitors.',
          'Competed across engineering, data science, photography, presentation, and design; earned 10+ regional and 8 Texas State awards, including 1st place in three Unique to Texas engineering events.',
        ],
      },
      {
        id: 'photography', title: 'Freelance photography', kind: 'Creative', role: 'Photographer', date: 'Aug 2021 – Present',
        bullets: [
          'Photograph portraits, cityscapes, nature, and special occasions; manage a VSCO portfolio and accept paid client bookings.',
          'Operate an eBay storefront selling original photography prints, managing online sales, customer service, order fulfillment, and storefront operations.',
        ],
      },
      {
        title: 'Key Club', kind: 'Leadership', role: 'Builders Club Advisor', date: 'Aug 2023 – Present',
        bullets: [
          'Lead biweekly leadership and community-service programming for 100+ middle school students across two partner schools.',
          'Organize service projects and mentor students in leadership, teamwork, and civic engagement while supporting volunteer coordination for 150+ Key Club members.',
        ],
      },
      {
        title: 'Pioneer Academics Alumni & Social Media Committee', kind: 'Leadership', role: 'Leadership Team Member', date: 'Aug 2025 – Present',
        bullets: [
          'Create educational content for Pioneer’s official social media on research opportunities, applications, productivity, and lessons from my own research experience.',
          'Mentor current researchers through alumni workshops, advising on research design, academic writing, faculty communication, and the independent research process.',
        ],
      },
      {
        title: 'Math UIL', kind: 'STEM', role: 'Calculator Applications Officer', date: 'Aug 2025 – May 2026',
        bullets: [
          'Mentored students through weekly Calculator Applications practices, competition strategy, and contest preparation.',
          'Built a centralized resource system for practice tests, study guides, schedules, and competition materials; coordinated competition logistics and communications.',
        ],
      },
      {
        title: 'Code2College', kind: 'STEM', role: 'Web and programming course', date: 'Summer 2026',
        bullets: [
          'Completed a 9-week web/programming course covering foundational and advanced Python alongside professional-development workshops in time management, career skills, and portfolio development.',
          'Built Python applications including Hangman, an Escape Room game, and an inventory-management system using functions, loops, dictionaries, file handling, and object-oriented programming.',
        ],
      },
      {
        title: 'Rice Elite Tech Camp', kind: 'STEM', role: 'Participant', date: 'Summer 2025',
        bullets: ['Applied engineering, programming, AI, and robotics concepts through collaborative, project-based STEM design challenges.'],
      },
    ],
  },
  work: {
    title: 'Work experience',
    intro: 'A newsroom, a restaurant, and two online shops.',
    items: [
      {
        id: 'southern-news-group', title: 'Southern News Group', role: 'Columnist', date: 'Jun 2026 – Present',
        bullets: [
          'Draft monthly news articles in English and Chinese on emerging technology’s impact on society, including AI, human-computer interaction, and engineering.',
          'Conduct market research and local interviews to investigate technology’s impacts on Greater Houston communities.',
        ],
      },
      {
        id: 'cats-shop', title: 'Cat’s Shop', role: 'Business Owner', date: 'Jun 2026 – Present',
        bullets: [
          'Generated $800+ in revenue reselling personal clothing, cosmetics, and other unused goods across three platforms: Depop, Vinted, and eBay.',
          'Manage product photography, listings, pricing, customer inquiries, and negotiations; handle packaging, shipping, and tracking.',
        ],
      },
      {
        title: 'Fang’s Bistro', role: 'Restaurant Operations Assistant', date: 'Apr 2026 – Present',
        bullets: [
          'Created and manage the restaurant’s Instagram; produce promotional content and redesigned menus to strengthen its visual identity and customer outreach.',
          'Support front-of-house operations by greeting customers, answering phones, processing orders, and coordinating DoorDash and third-party delivery services.',
        ],
      },
      {
        title: 'YUBAI', role: 'E-commerce resale business', date: 'Summers 2023 – 2026',
        bullets: [
          'Provided bilingual English/Mandarin customer support, resolving inquiries and order issues throughout the purchasing process.',
          'Supported e-commerce operations through product photography, customer outreach, order organization, QR-code systems, troubleshooting, and fulfillment.',
        ],
      },
    ],
  },
  service: {
    title: 'Community service',
    intro: 'Photography and local organizing that bring people together.',
    items: [
      {
        title: 'Freedomframe', role: 'Founder & Photographer', date: 'Apr 2026 – Present',
        bullets: [
          'Founded a global photography and storytelling initiative documenting women entrepreneurs, leaders, artists, and changemakers; recruit photographers, writers, and ambassadors to expand coverage across communities.',
          'Photograph and interview featured women; direct visual storytelling, social media, partnerships, and publication of their stories across digital platforms.',
        ],
      },
      {
        title: 'Between the Lines', role: 'Houston Chapter Head', date: 'Apr 2026 – Present',
        bullets: [
          'Lead the Houston chapter of a student-led initiative highlighting Asian and Asian American athletes; organize community pickleball sessions and a local tournament with over 200 participants, coordinating logistics and 3D-printed prizes.',
          'Photograph and interview local athletes and contribute written and visual features to the organization’s annual magazine, documenting their achievements, identities, and experiences in sports.',
        ],
      },
    ],
  },
};

// [award, level, year]
export const honors = [
  { group: 'Research & recognition', items: [
    ['Co-author, paper accepted to ACM CHI 2027: “Reconfiguring AI Mediation as Inquiry Through Youth Participatory Action Research”', 'International', '2026'],
    ['Youth Service America Everyday Young Hero Award, 1 of 50 honorees', 'International', '2026'],
    ['USACO Bronze Division', 'National', '2025'],
    ['College Board AP Scholar with Distinction', '', '2025, 2026'],
    ['Invited columnist, Southern News Group, the biggest Asian American multimedia group in the U.S.', '', '2026'],
  ] },
  { group: 'VEX Robotics', items: [
    ['Signature Event Tournament Finalist, #1 of 90 teams, Robot Rodeo', 'National', '2026'],
    ['Signature Event Tournament Finalist, #2 of 75 teams, Space City', 'National', '2025'],
    ['Signature Event Think Award, Space City', 'National', '2025'],
    ['Tournament Champion, CREATE U.S. Open', 'National', '2024'],
    ['Robot Skills Champion, CREATE U.S. Open', 'National', '2024'],
    ['2× Texas Region 3 Amaze Award, qualifying for the VEX World Championship', 'State', '2025, 2026'],
    ['Texas Region 3 Tournament Champion, qualifying for the VEX World Championship', 'State', '2024'],
    ['Texas Region 3 Robot Skills Champion', 'State', '2024'],
    ['25+ Tournament Championships', 'District', '2024 – 2026'],
    ['15+ Robot Skills Championships', 'District', '2024 – 2026'],
    ['10+ Excellence Awards', 'District', '2024 – 2026'],
  ] },
  { group: 'Technology Student Association', items: [
    ['3× 1st Place, Mechanical Engineering: working drawings with a pictorial view; pictorial view of 6–12 parts; pictorial view of 2–5 parts', 'State', '2024'],
    ['1st Place, Finish Model of a Residential Structure', 'State', '2026'],
    ['5th Place, Photography: People, Portrait', 'State', '2026'],
    ['TSA Lone Star Degree & Texan Degree', '', '2025'],
    ['3× 1st Place, Mechanical Engineering, same three events', 'Regional', '2024'],
    ['1st Place, Data Science and Analytics', 'Regional', '2025'],
    ['1st Place, Finish Model of a Residential Structure', 'Regional', '2026'],
    ['1st Place, Prepared Presentation', 'Regional', '2026'],
    ['1st Place, Photography: People, Portrait', 'Regional', '2026'],
    ['3rd Place, Photography: People, Children', 'Regional', '2026'],
    ['3rd Place, Senior Solar Sprint', 'Regional', '2025'],
  ] },
  { group: 'Science Olympiad', items: [
    ['2nd Place, Tower, Texas State Tournament, of 50 teams', 'State', '2025'],
    ['7th Place, Bungee Drop, Golden Gate Invitational, of 70 teams', 'National', '2026'],
    ['8× placements across multiple events', 'Regional', '2024 – 2026'],
    ['15× placements across multiple events', 'District', '2024 – 2026'],
  ] },
];

export const skills = [
  ['Languages', ['English (native)', 'Mandarin Chinese (native)']],
  ['Programming', ['Python', 'Java', 'C++', 'OpenAI API integration']],
  ['Engineering', ['Autodesk Inventor', 'Fusion 360', 'AutoCAD', 'Prompt engineering']],
];

// Camera names and dates come from the photo files. The Boston photo already has its date printed on it.
export const photos = [
  { src: 'boston', w: 1600, h: 1200, title: 'Boston skyline', alt: 'Boston skyline across the Charles River with a red sailboat on the water', stamp: '', camera: 'Panasonic Lumix DMC-S3' },
  { src: 'sunset', w: 1200, h: 1600, title: 'Sunset in a parking lot', alt: 'Two friends holding hands in a parking lot under an orange sunset', stamp: '2026 8 10', camera: 'Canon PowerShot ELPH 360 HS' },
  { src: '/media/flower-pink', w: 825, h: 1100, title: 'Pink gerbera, low light', alt: 'A pink gerbera daisy glowing against a dark room, with sunflowers behind it', stamp: '', camera: '' },
  { src: '/media/flower-sun', w: 825, h: 1100, title: 'Sunflower, up close', alt: 'Close-up of a sunflower with pink gerberas and small white flowers', stamp: '', camera: '' },
  { src: 'photobooth', w: 1206, h: 1588, title: 'Photo booth strips', alt: 'Photo booth strips from Houston laid out on a dark table beside a silver Lumix camera and a beaded strap', stamp: '', camera: '' },
];

export const contact = {
  email: 'Catlin464@hotmail.com',
  github: 'https://github.com/Shinoaluv',
  vsco: 'https://vsco.co/catherines-digis/gallery',
};

// Photos and clips shown with each entry (matched by id). Files live in public/media/.
// { img } is a photo, { video } is a short silent loop, and { film } is a full video with sound.
export const media = {
  'sound-of-the-future': [
    { video: 'kprc', w: 960, h: 544, text: 'On KPRC 2 News' },
    { img: 'sotf-frame', w: 825, h: 1100, text: 'Hear today, protect tomorrow' },
    { img: 'sotf-mascot', w: 1100, h: 825, text: 'Our booth got a very orange visitor' },
    { img: 'sotf-team', w: 825, h: 1100, text: 'Our team at TechFest Live' },
    { video: 'cards', w: 960, h: 538, text: 'Handmade care cards' },
    { img: 'sotf-kit', w: 825, h: 1100, text: 'What’s inside a care package' },
    { video: 'walk', w: 540, h: 960, text: 'Carrying the sign in' },
  ],
  'restaurant-study': [{ film: 'bridgebite', w: 960, h: 540, text: 'My video about the app, BridgeBite (1 min, with sound)' }],
  vex: [{ img: 'vex-selfie', w: 825, h: 1100, text: 'Tongues out, award in hand' }, { img: 'vex-award', w: 825, h: 1100, text: 'Award in hand, field behind us' }, { video: 'vex', w: 960, h: 540, text: 'One minute left on the clock' }],
  'science-olympiad': [{ img: 'scioly-bridge', w: 825, h: 1100, text: 'The team by the Golden Gate Bridge' }],
};
