/** Ensembles and kinds of work a show can belong to, in the order the key lists them. */
export const showGroups = {
	orchestra: 'Orchestra',
	choir: 'Choir',
	chamber: 'Chamber & Solo',
	theater: 'Theater',
	outreach: 'Outreach',
} as const;

export type ShowGroup = keyof typeof showGroups;

export interface ProjectItem {
	id: string;
	title: string;
	image: string;
	caption: string;
	href?: string;
	fit?: 'contain';
	/** Who performed, main group first. Shows on the Music & Theater timeline. */
	groups?: ShowGroup[];
	/** Concert start, America/New_York, as an ISO 8601 timestamp with a numeric offset. */
	startsAt?: string;
	/** Separate instant for a ticket countdown, America/New_York, with a numeric offset. */
	ticketsAt?: string;
	ticketsHref?: string;
	/** Details for the show's panel on the Music & Theater timeline. All optional. */
	venue?: string;
	address?: string;
	/** Replaces the start time in the panel, e.g. "3:00pm and 7:30pm" for two performances. */
	times?: string;
	/** Replaces the whole When line, for runs over several days. */
	schedule?: string;
	/** e.g. "Free". */
	admission?: string;
	/** Who is on stage, e.g. "Yale Glee Club with the Princeton University Glee Club". */
	performers?: string;
	/** Your own part, e.g. "Violin". */
	role?: string;
	/**
	 * `mine` marks a piece you're in: `true`, or your part as text (e.g. "Viola").
	 * Leave it off everywhere when you're in every piece, and use `role` instead.
	 */
	program?: { composer: string; work: string; mine?: true | string }[];
}

export interface PortfolioSection {
	slug: string;
	label: string;
	title: string;
	lede: string;
	paragraphs: string[];
	prompt: string;
	projects: ProjectItem[];
	projectsTitle?: string;
	inNav: boolean;
	mention?: { before: string; href: string; label: string };
	extras?: { id: string; title: string; projects: ProjectItem[] }[];
}

export const sections: PortfolioSection[] = [
	{
		slug: 'music-and-theater',
		label: 'Music & Theater',
		title: 'Music & Theater',
		lede: 'Violin, theater, and choir, with the Symphony and its Halloween film.',
		paragraphs: [
			'I play violin in the Yale Symphony Orchestra, sing tenor in the Yale Glee Club, act and play pit for Yale theater, and directed the Symphony’s Halloween film. I also organize benefit concerts through Yale Music Outreach Collective, and before that in New York, Hong Kong, and Beijing.',
		],
		prompt: '',
		projectsTitle: 'Future and Past Shows',
		inNav: true,
		projects: [
			{
				id: 'yso-opening-2025',
				groups: ['orchestra'],
				title: 'YSO Opening Concert',
				image: '/images/yso-2025-opening.jpg',
				caption:
					'Yale Symphony Orchestra, September 27, 2025, at 7:30pm in Woolsey Hall. Details can be found here.',
				href: 'https://www.eventbrite.com/e/yso-opening-concert-tickets-1488791047099',
				fit: 'contain',
				startsAt: '2025-09-27T19:30:00-04:00',
				venue: 'Woolsey Hall',
				address: '500 College St, New Haven, CT 06511',
				performers: 'Yale Symphony Orchestra with Jiusi Zhang, piano',
				role: 'Violin II',
				program: [
					{ composer: 'Beethoven', work: 'Symphony No. 1' },
					{ composer: 'Pop', work: 'Triptic (Triptych)' },
					{ composer: 'Adams', work: 'Short Ride in a Fast Machine' },
					{ composer: 'Rachmaninoff', work: 'Piano Concerto No. 2' },
				],
			},
			{
				id: 'halloween-2025',
				groups: ['orchestra'],
				title: 'Halloween Show',
				image: '/images/yso-2025-halloween.jpg',
				caption:
					'Yale Symphony Orchestra, October 31, 2025, at 11:59pm in Woolsey Hall. Details can be found here.',
				href: 'https://www.eventbrite.com/e/2025-yso-halloween-show-tickets-1500234996259',
				fit: 'contain',
				startsAt: '2025-10-31T23:59:00-04:00',
				venue: 'Woolsey Hall',
				address: '500 College St, New Haven, CT 06511',
				performers: 'Yale Symphony Orchestra',
				role: 'Violin II',
			},
			{
				id: 'nature-1904',
				groups: ['orchestra'],
				title: 'Nature and Humanity in 1904',
				image: '/images/yso-nature-1904.jpg',
				caption:
					'Yale Symphony Orchestra, November 20, 2025, at 7:30pm in Woolsey Hall. Details can be found here.',
				href: 'https://www.eventbrite.com/e/nature-and-humanity-in-1904-tickets-1488892620909',
				fit: 'contain',
				startsAt: '2025-11-20T19:30:00-05:00',
				venue: 'Woolsey Hall',
				address: '500 College St, New Haven, CT 06511',
				performers: 'Yale Symphony Orchestra with Brandon Du, violin',
				role: 'Violin I',
				program: [
					{ composer: 'Ives', work: 'Hymn: Largo cantabile' },
					{ composer: 'Sibelius', work: 'Violin Concerto' },
					{ composer: 'Puccini', work: 'Madama Butterfly: Prelude to Act III' },
					{ composer: 'Debussy', work: 'La mer' },
				],
			},
			{
				id: 'love-death-1830',
				groups: ['orchestra'],
				title: 'Love and Death in 1830',
				image: '/images/yso-love-death-1830.jpg',
				caption:
					'Yale Symphony Orchestra, February 14, 2026, at 7:30pm in Woolsey Hall. Details can be found here.',
				href: 'https://www.eventbrite.com/e/love-and-death-in-1830-tickets-1500061788189',
				fit: 'contain',
				startsAt: '2026-02-14T19:30:00-05:00',
				venue: 'Woolsey Hall',
				address: '500 College St, New Haven, CT 06511',
				performers: 'Yale Symphony Orchestra',
				role: 'Violin I',
				program: [
					{ composer: 'Bellini', work: 'Overture to I Capuleti e i Montecchi' },
					{ composer: 'Chopin', work: 'Piano Concerto No. 2' },
					{ composer: 'Berlioz', work: 'Symphonie fantastique' },
				],
			},
			{
				id: 'mahler-resurrection',
				groups: ['orchestra'],
				title: 'Mahler Symphony No. 2 “Resurrection”',
				image: '/images/yso-mahler-resurrection.jpg',
				caption:
					'Yale Symphony Orchestra, March 28, 2026, at 7:30pm in Woolsey Hall. Details can be found here.',
				href: 'https://www.eventbrite.com/e/mahler-symphony-no-2-resurrection-celebrating-60-years-tickets-1500070203359',
				fit: 'contain',
				startsAt: '2026-03-28T19:30:00-04:00',
				venue: 'Woolsey Hall',
				address: '500 College St, New Haven, CT 06511',
				performers: 'Yale Symphony Orchestra',
				program: [
					{ composer: 'Mahler', work: 'Symphony No. 2 in C minor “Resurrection”' },
				],
				role: 'Violin I',
			},
			{
				id: 'masses-rites',
				groups: ['orchestra', 'choir'],
				title: 'Masses, Rites, and Folklore',
				image: '/images/yso-masses-rites.jpg',
				caption:
					'Yale Symphony Orchestra with the Yale Glee Club, April 18, 2026, at 7:30pm in Woolsey Hall. Details can be found here.',
				href: 'https://www.eventbrite.com/e/masses-rites-and-folklore-tickets-1500226430639',
				fit: 'contain',
				startsAt: '2026-04-18T19:30:00-04:00',
				venue: 'Woolsey Hall',
				address: '500 College St, New Haven, CT 06511',
				performers: 'Yale Symphony Orchestra with the Yale Glee Club',
				role: 'Violin I',
				program: [
					{ composer: 'Nunes Garcia', work: 'Requiem: Introitus, Kyrie, and Gradual' },
					{ composer: 'Gershwin', work: 'Girl Crazy Overture' },
					{ composer: 'Stravinsky', work: 'The Firebird, suite (1945 version)' },
				],
			},
			{
				id: 'toby-and-friends-2026',
				groups: ['chamber'],
				title: 'Toby & Friends’ Chamber Concert',
				image: '/images/toby-and-friends-2026.jpg',
				caption:
					'Solo and chamber music with friends, August 16, 2026, from 2:30 to 5:30pm at the Philharmonic Club, Hong Kong.',
				fit: 'contain',
				startsAt: '2026-08-16T14:30:00+08:00',
				venue: 'Philharmonic Club',
				address: '21/F Skyway Centre, 23 Queen’s Road West, Hong Kong',
				times: '2:30–5:30pm',
				role: 'Violin, solo and chamber',
				program: [
					{ composer: 'Haydn', work: 'String Quartet in C major, Op. 33 No. 3 “The Bird”: I. Allegro moderato', mine: 'Violin' },
					{ composer: 'Bach', work: 'Partita No. 3 in E major for solo violin, BWV 1006', mine: 'Solo violin' },
					{ composer: 'Handel, arr. Halvorsen', work: 'Passacaglia for violin and viola' },
					{ composer: 'Haydn', work: 'Cello Concerto in C major, Hob. VIIb/1: III. Allegro moderato' },
					{ composer: 'Barber', work: 'Violin Concerto, Op. 14: I. Allegro', mine: 'Solo violin' },
					{ composer: 'Wieniawski', work: 'Scherzo-Tarantelle, Op. 16' },
					{ composer: 'Chopin', work: 'Piano Concerto No. 1 in E minor, Op. 11: I. Allegro maestoso (with string quartet)', mine: 'Violin' },
					{ composer: 'Schubert, arr. Liszt', work: 'Erlkönig, D. 328' },
				],
			},
			{
				id: 'opening-concert',
				groups: ['orchestra'],
				title: 'Opening Concert',
				image: '/images/yso-opening-concert.png',
				caption:
					'Yale Symphony Orchestra, October 3, 2026, at 7:30pm in Woolsey Hall. Details of this concert and all future concerts can be found here.',
				href: 'https://www.eventbrite.com/cc/the-yso-2026-27-season-death-and-transfiguration-4853548/',
				fit: 'contain',
				startsAt: '2026-10-03T19:30:00-04:00',
				venue: 'Woolsey Hall',
				address: '500 College St, New Haven, CT 06511',
				performers: 'Yale Symphony Orchestra',
				role: 'Violin II',
			},
			{
				id: 'family-weekend',
				groups: ['choir', 'orchestra'],
				title: 'Family Weekend Concert',
				image: '/images/glee-club.jpg',
				caption:
					'Yale Glee Club, October 10, 2026, at 7:30pm in Woolsey Hall, with the Yale Wind Ensemble and the Yale Symphony Orchestra. Details can be found here.',
				href: 'https://gleeclub.yale.edu/events/2026-10-10-yale-college-ensembles-family-weekend-concert',
				startsAt: '2026-10-10T19:30:00-04:00',
				venue: 'Woolsey Hall',
				address: '500 College St, New Haven, CT 06511',
				performers: 'Yale Glee Club with the Yale Wind Ensemble and the Yale Symphony Orchestra',
				admission: 'Free',
				role: 'Violin II and Tenor II',
			},
			{
				id: 'glee-reunion',
				groups: ['choir'],
				title: '165th Anniversary Reunion Concert',
				image: '/images/glee-165th-reunion.jpg',
				caption:
					'Yale Glee Club, October 17, 2026, at 4:00pm in Woolsey Hall. Details can be found here.',
				href: 'https://gleeclub.yale.edu/events/2026-10-17-yale-glee-club-165th-anniversary-reunion-concert',
				fit: 'contain',
				startsAt: '2026-10-17T16:00:00-04:00',
				venue: 'Woolsey Hall',
				address: '500 College St, New Haven, CT 06511',
				performers: 'Yale Glee Club',
				admission: 'Free',
				role: 'Tenor II',
			},
			{
				id: 'halloween',
				groups: ['orchestra'],
				title: 'Halloween Show: “The Performance”',
				image: '/images/halloween-show-poster.webp',
				caption:
					'October 31, 2026, at 11:59pm in Woolsey Hall. Directed the Symphony’s feature-length Halloween film for an audience of 2,600+.',
				startsAt: '2026-10-31T23:59:00-04:00',
				ticketsAt: '2026-10-16T22:59:00-04:00',
				ticketsHref: 'https://www.eventbrite.com/e/2026-yso-halloween-show-tickets-1990503326031',
				venue: 'Woolsey Hall',
				address: '500 College St, New Haven, CT 06511',
				performers: 'Yale Symphony Orchestra',
				role: 'Film director, Violin II',
			},
			{
				id: 'yale-princeton',
				groups: ['choir'],
				title: 'Yale–Princeton Joint Glee Club Concert',
				image: '/images/glee-club.jpg',
				caption:
					'Yale Glee Club with the Princeton University Glee Club, November 13, 2026, at 7:30pm in Woolsey Hall. Details can be found here.',
				href: 'https://gleeclub.yale.edu/events/2026-11-13-yale-princeton-joint-glee-club-concert',
				startsAt: '2026-11-13T19:30:00-05:00',
				venue: 'Woolsey Hall',
				address: '500 College St, New Haven, CT 06511',
				performers: 'Yale Glee Club with the Princeton University Glee Club',
				admission: 'Free',
				role: 'Tenor II',
			},
			{
				id: 'spirits-america',
				groups: ['orchestra'],
				title: 'Spirits of America at 250',
				image: '/images/yso-spirits-america.jpg',
				caption:
					'Yale Symphony Orchestra, November 14, 2026, at 7:30pm in Woolsey Hall. Details can be found here.',
				href: 'https://www.eventbrite.com/e/spirits-of-america-at-250-tickets-1990504037158',
				startsAt: '2026-11-14T19:30:00-05:00',
				venue: 'Woolsey Hall',
				address: '500 College St, New Haven, CT 06511',
				performers: 'Yale Symphony Orchestra',
				role: 'Violin II',
			},
			{
				id: 'messiah',
				groups: ['choir', 'orchestra'],
				title: 'Messiah Audience Singalong',
				image: '/images/glee-club.jpg',
				caption:
					'Yale Glee Club with the Yale Symphony Orchestra, December 13, 2026, at 1:30pm in Battell Chapel. Details can be found here.',
				href: 'https://gleeclub.yale.edu/events/2026-12-13-messiah-audience-singalong',
				startsAt: '2026-12-13T13:30:00-05:00',
				venue: 'Battell Chapel',
				address: '400 College St, New Haven, CT 06511',
				performers: 'Yale Glee Club with the Yale Symphony Orchestra',
				admission: '$10 suggested donation',
				program: [
					{ composer: 'Handel', work: 'Messiah' },
				],
				role: 'Tenor II',
			},
			{
				id: 'chamber-celebration',
				groups: ['chamber'],
				title: 'A Chamber Music Celebration',
				image: '/images/chamber-celebration.jpg',
				caption:
					'Music 2220 chamber ensembles, December 13, 2026, at 3:00pm and 7:30pm in Sudler Hall. Piano trios, quartets, and string chamber music by Beethoven, Dvořák, Turina, Dohnányi, and Fauré.',
				fit: 'contain',
				startsAt: '2026-12-13T15:00:00-05:00',
				venue: 'Sudler Hall, William L. Harkness Hall',
				address: '100 Wall St, New Haven, CT 06511',
				times: '3:00pm and 7:30pm',
				performers: 'Music 2220 chamber ensembles',
				program: [
					{ composer: 'Beethoven', work: 'Piano Trio in B-flat major, Op. 11' },
					{ composer: 'Dvořák', work: 'Piano Quartet No. 2 in E-flat major, Op. 87', mine: 'Violin' },
					{ composer: 'Turina', work: 'Piano Quartet in A minor, Op. 67' },
					{ composer: 'Beethoven', work: 'String Quartet in E-flat major, Op. 74 “Harp”' },
					{ composer: 'Beethoven', work: 'String Trio No. 3 in C minor, Op. 9' },
					{ composer: 'Dohnányi', work: 'Piano Quartet in F-sharp minor' },
					{ composer: 'Fauré', work: 'Piano Quartet No. 1 in C minor, Op. 15' },
				],
				role: 'Violin in the Dvořák',
			},
			{
				id: 'glee-tour-washington',
				groups: ['choir'],
				title: 'Winter Tour: Washington, DC',
				image: '/images/glee-club.jpg',
				caption:
					'Yale Glee Club, January 15, 2027, at 7:30pm at the National Presbyterian Church, Washington, DC. Free. Details can be found here.',
				href: 'https://gleeclub.yale.edu/concerts/upcoming-tour',
				startsAt: '2027-01-15T19:30:00-05:00',
				venue: 'National Presbyterian Church',
				address: '4101 Nebraska Ave. NW, Washington, DC 20016',
				performers: 'Yale Glee Club',
				admission: 'Free',
				role: 'Tenor II',
			},
			{
				id: 'glee-tour-williamsburg',
				groups: ['choir'],
				title: 'Winter Tour: Williamsburg, VA',
				image: '/images/glee-club.jpg',
				caption:
					'Yale Glee Club with the William & Mary Choir and Botetourt Chamber Singers, January 16, 2027, at 7:30pm at the William & Mary Concert Hall, Williamsburg, VA. Tickets can be found here.',
				href: 'https://wm.universitytickets.com/w/event.aspx?Id=2293',
				startsAt: '2027-01-16T19:30:00-05:00',
				venue: 'William & Mary Concert Hall',
				address: '551 Jamestown Rd, Williamsburg, VA 23185',
				performers: 'Yale Glee Club with the William & Mary Choir and Botetourt Chamber Singers',
				role: 'Tenor II',
			},
			{
				id: 'she-loves-me',
				groups: ['theater'],
				title: 'She Loves Me',
				image: '/images/she-loves-me.jpg',
				caption:
					'A musical by Jerry Bock, Sheldon Harnick, and Joe Masteroff, January 28–30, 2027, at the Off Broadway Theater. Details can be found here.',
				href: 'https://collegearts.yale.edu/events/shows-screenings/she-loves-me',
				fit: 'contain',
				startsAt: '2027-01-28T20:00:00-05:00',
				schedule: 'January 28–30, 2027 · 8:00pm, plus 2:00pm on Saturday',
				venue: 'Off Broadway Theater',
				address: '41 Broadway, New Haven, CT',
				role: 'Pit orchestra',
			},
			{
				id: 'heroes-dreams',
				groups: ['orchestra'],
				title: 'Heroes and Dreams: Around the World in 1894–5',
				image: '/images/yso-heroes-dreams.jpg',
				caption:
					'Yale Symphony Orchestra, February 13, 2027, at 7:30pm in Woolsey Hall. Details can be found here.',
				href: 'https://www.eventbrite.com/e/heroes-and-dreams-around-the-world-in-1894-5-tickets-1990504762327',
				startsAt: '2027-02-13T19:30:00-05:00',
				venue: 'Woolsey Hall',
				address: '500 College St, New Haven, CT 06511',
				performers: 'Yale Symphony Orchestra with Leo Kubota, cello',
				program: [
					{ composer: 'Dvořák', work: 'Cello Concerto in B minor' },
					{ composer: 'Debussy', work: 'Prélude à l’après-midi d’un faune' },
					{ composer: 'Glazunov', work: 'Symphony No. 5 in B-flat major, Op. 55' },
				],
				role: 'Violin II',
			},
			{
				id: 'yso-ceid',
				groups: ['orchestra'],
				title: 'YSO × CEID Concert',
				image: '',
				caption:
					'Yale Symphony Orchestra, February 19, 2027, at 7:00pm at the Yale Center for Engineering Innovation and Design.',
				startsAt: '2027-02-19T19:00:00-05:00',
				venue: 'Yale Center for Engineering Innovation and Design',
				address: '15 Prospect St, New Haven, CT 06511',
				role: 'Violin II',
			},
			{
				id: 'three-choirs',
				groups: ['choir'],
				title: 'Three Choirs Concert',
				image: '/images/glee-club.jpg',
				caption:
					'Yale Glee Club with the Yale Camerata and Yale Schola Cantorum, February 20, 2027, at 7:30pm in Woolsey Hall.',
				startsAt: '2027-02-20T19:30:00-05:00',
				venue: 'Woolsey Hall',
				address: '500 College St, New Haven, CT 06511',
				performers: 'Yale Glee Club with the Yale Camerata and Yale Schola Cantorum',
				role: 'Tenor II',
			},
			{
				id: 'orientation',
				groups: ['theater'],
				title: 'Orientation',
				image: '/images/orientation.jpg',
				caption:
					'A new play by Anna Parker from the Yale Record Theatre Company, March 25–27, 2027. Details can be found here.',
				href: 'https://collegearts.yale.edu/events/shows-screenings/orientation',
				fit: 'contain',
				startsAt: '2027-03-25T20:00:00-04:00',
				schedule: 'March 25–27, 2027 · 8:00pm, plus 2:00pm on Saturday',
				venue: 'To be announced',
				performers: 'Yale Record Theatre Company',
				role: 'Actor (Zach)',
			},
			{
				id: 'rome-leningrad',
				groups: ['orchestra'],
				title: 'Rome and Leningrad: Destruction and Transcendence',
				image: '/images/yso-rome-leningrad.jpg',
				caption:
					'Yale Symphony Orchestra, April 3, 2027, at 7:30pm in Woolsey Hall. Details can be found here.',
				href: 'https://www.eventbrite.com/e/rome-and-leningrad-destruction-and-transcendence-tickets-1990523611706',
				startsAt: '2027-04-03T19:30:00-04:00',
				venue: 'Woolsey Hall',
				address: '500 College St, New Haven, CT 06511',
				performers: 'Yale Symphony Orchestra',
				program: [
					{ composer: 'Beethoven', work: 'Coriolan Overture' },
					{ composer: 'Shostakovich', work: 'Symphony No. 7 in C major, Op. 60 “Leningrad”' },
				],
				role: 'Violin II',
			},
			{
				id: 'beethoven-9',
				groups: ['choir'],
				title: 'Beethoven 9 with the Yale Philharmonia',
				image: '/images/glee-club.jpg',
				caption:
					'Yale Philharmonia with the Yale Glee Club, April 9, 2027, at 7:30pm in Woolsey Hall. Details can be found here.',
				href: 'https://ism.yale.edu/events/2027-04-09-yale-schola-cantorum-guest-appearance-with-yale-philharmonia-for-beethovens-9th',
				ticketsHref: 'https://music-tickets.yale.edu/978/27199',
				startsAt: '2027-04-09T19:30:00-04:00',
				venue: 'Woolsey Hall',
				address: '500 College St, New Haven, CT 06511',
				performers: 'Yale Philharmonia with the Yale Glee Club',
				role: 'Tenor II',
				program: [
					{ composer: 'Beethoven', work: 'Symphony No. 9 in D minor, Op. 125' },
				],
			},
			{
				id: 'death-transfiguration',
				groups: ['orchestra', 'choir'],
				title: 'Death and Transfiguration',
				image: '/images/yso-death-transfiguration.jpg',
				caption:
					'Yale Symphony Orchestra with the Yale Glee Club, April 24, 2027, at 7:30pm in Woolsey Hall. Details can be found here.',
				href: 'https://www.eventbrite.com/e/death-and-transfiguration-tickets-1990524154329',
				startsAt: '2027-04-24T19:30:00-04:00',
				venue: 'Woolsey Hall',
				address: '500 College St, New Haven, CT 06511',
				performers: 'Yale Symphony Orchestra with the Yale Glee Club',
				admission: 'Free',
				program: [
					{ composer: 'Beethoven', work: 'Mass in C major, Op. 86' },
					{ composer: 'Higdon', work: 'blue cathedral' },
					{ composer: 'Strauss', work: 'Tod und Verklärung' },
				],
			},
			{
				id: 'benefit-concerts',
				groups: ['outreach'],
				title: 'Benefit concerts',
				image: '/images/good-ensemble.svg',
				caption:
					'Benefit concerts I organize with student musicians in New Haven through Yale Music Outreach Collective, and previously in New York, Hong Kong, and Beijing.',
				role: 'Organizer',
			},
		],
	},
	{
		slug: 'science-and-observatory',
		label: 'Science & Observatory',
		title: 'Science & Observatory',
		lede: 'Dixon Observatory at Berkshire, and pictures of the night sky.',
		paragraphs: [
			'The physics is the sky.',
			'I was fortunate enough to go to a school with an observatory.',
			'After restoring Dixon Observatory at Berkshire from three years unused, I went there to take pictures, host stargazing, and chase events like the solar eclipse.',
			'Whenever there is an astronomic event, I rush out of my room with my phone/camera and a tripod, eager to capture the spectacular show the cosmos is about to put on.',
		],
		prompt: 'Click on a project below to see pictures!',
		inNav: true,
		projects: [],
		extras: [
			{
				id: 'astrophotography',
				title: 'Astrophotography',
				projects: [
					{
						id: 'snow-field',
						title: 'Snow field',
						image: '/images/PXL_20220109_001026498.NIGHT%20(5).jpg',
						caption: 'Stars over a snowy field at Berkshire School.',
					},
					{
						id: 'milky-way',
						title: 'Milky Way',
						image: '/images/PXL_20220925_003008202.NIGHT%20(3).jpg',
						caption: 'The Milky Way over a field.',
					},
					{
						id: 'scoreboard',
						title: 'Scoreboard',
						image: '/images/PXL_20220925_004801871.NIGHT%20(3).jpg',
						caption: 'The Milky Way behind a scoreboard at Berkshire School.',
					},
					{
						id: 'eclipse',
						title: 'Eclipse',
						image: '/images/ECLIPSE%20COMPOSITE%20FINAL.jpg',
						caption: 'The Great American Solar Eclipse of 2024, captured in Lyndonville, VT.',
					},
					{
						id: 'night-color',
						title: 'Auroras',
						image: '/images/PXL_20241010_234229636.jpg',
						caption: 'Auroras in Massachusetts due to high solar activity.',
					},
					{
						id: 'comet',
						title: 'Comet',
						image: '/images/20241018-DSC07088-3.jpg',
						caption: 'Comet C/2023 A3 (Tsuchinshan-ATLAS).',
					},
					{
						id: 'arise',
						title: 'A.R.I.S.E.',
						image: '/images/ARISE_poster.png',
						caption: 'Eclipse photos on the A.R.I.S.E. exhibition poster.',
					},
				],
			},
		],
	},
	{
		slug: 'writing',
		label: 'Writing',
		title: 'Writing',
		lede: 'Directed Studies, and essays on what we can know and how to live together.',
		paragraphs: [
			'I study Physics and Philosophy at Yale, in Directed Studies. The questions are about what we can know, and about how people should live together.',
		],
		prompt: 'Click on a project below to see more.',
		inNav: true,
		projects: [
			{
				// TODO: this card was using the Photography "Street" image. It needs its own picture.
				id: 'directed-studies',
				title: 'Directed Studies',
				image: '/images/placeholder.svg',
				caption:
					'Yale’s Directed Studies program: philosophy, literature, and historical-political thought.',
			},
		],
		extras: [
			{
				id: 'research',
				title: 'Research',
				projects: [
					{
						// TODO: the site has no formal title or link for this paper, only "whether elections represent the will of the people".
						id: 'elections',
						title: 'Whether elections represent the will of the people',
						image: '/images/placeholder.svg',
						caption: 'A paper on whether elections represent the will of the people.',
					},
					{
						// TODO: the site has no formal title, description, or link for the sortition paper.
						id: 'sortition',
						title: 'Sortition',
						image: '/images/placeholder.svg',
						caption: 'A paper on sortition.',
					},
					{
						// TODO: no link or thumbnail for this essay yet.
						id: 'locke',
						title: 'John Locke essay on music and history',
						image: '/images/placeholder.svg',
						caption:
							'A John Locke essay on whether music has changed the course of history, commended and shortlisted.',
					},
				],
			},
		],
	},
	// Hidden until there are projects to post.
	// To bring this tab back, set `inNav` to true. The page stays at /technical.
	{
		slug: 'technical',
		label: 'Technical',
		title: 'Personal Projects',
		lede: 'Builds of my own, separate from coursework and research.',
		paragraphs: [
			'This tab is for personal technical projects: tools and builds that are not a class and not a paper.',
			'Nothing is posted here yet. I will add projects as they are ready.',
		],
		prompt: '',
		inNav: false,
		projects: [],
	},
	{
		slug: 'photography',
		label: 'Photography',
		title: 'Photography',
		lede: 'Still pictures of places, people, and days away from the observatory.',
		paragraphs: [
			'The camera comes out for more than the observatory. These are pictures of places, people, and days that are not a research night.',
		],
		prompt: 'Click on a project below to see pictures!',
		inNav: true,
		projects: [
			{
				id: 'victoria-harbour',
				title: 'Victoria Harbour',
				image: '/images/photography/dji_fly_20250423_185958_0147_1745406415932_photo%20(1).jpg',
				caption: 'Hong Kong’s Victoria Harbour at dusk.',
			},
			{
				id: 'skyline',
				title: 'Skyline',
				image: '/images/photography/dji_fly_20250727_194448_0280_1753616147633_photo%20(1).jpg',
				caption: 'Hong Kong at sunset.',
			},
			{
				id: 'my-umbrella',
				title: 'My Umbrella',
				image: '/images/photography/DSC02092.JPG',
				caption: 'A gull very protective of their land.',
			},
			{
				id: 'takeoff',
				title: 'Takeoff',
				image: '/images/photography/DSC02277.JPG',
				caption: 'A gull spring into flight on the sand.',
			},
			{
				id: 'goose',
				title: 'Goose',
				image: '/images/photography/DSC04450.JPG',
				caption: 'A goose on a golf field.',
			},
			{
				id: 'sunrise',
				title: 'Sunrise',
				image: '/images/photography/IMG_0935.JPG',
				caption: 'A bird resting on a pole viewed from half under the water.',
			},
			{
				id: 'lotus',
				title: 'Lotus',
				image: '/images/photography/PXL_20230723_044020485%202.JPG',
				caption: 'Pristine lotus right after a rainstorm.',
			},
			{
				id: 'rain',
				title: 'Rain',
				image: '/images/photography/PXL_20230723_043442792.MP%202.JPG',
				caption: 'Rain, an umbrella, and a tower at the historic Xihu.',
			},
			{
				id: 'boat',
				title: 'Boat',
				image: '/images/photography/PXL_20230723_040816344%202.JPG',
				caption: 'A boat on the water, with Hangzhou behind it.',
			},
			{
				id: 'stickers',
				title: 'Stickers',
				image: '/images/photography/DSC05090.JPG',
				caption: 'Hong Kong’s fun and odd corners.',
			},
		],
	},
];

export const nav = sections.filter((section) => section.inNav);
