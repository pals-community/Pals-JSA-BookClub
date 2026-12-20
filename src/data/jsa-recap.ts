import type { RecapEra } from '../types/types'

const ZERO_HOUR = {
    cover: '/covers/recap/zero-hour-1.webp',
    series: 'Zero Hour: Crisis in Time',
    issue: '#1',
    published: '1994',
    story: 'Zero Hour Part IV',
    writers: ['Dan Jurgens'],
    artists: ['Dan Jurgens', 'Jerry Ordway'],
    coverBy: ['Dan Jurgens', 'Jerry Ordway'],
}

export const RECAP_ERAS: RecapEra[] = [
    {
        name: 'Golden Age',
        grade: 'golden',
        beats: [
            {
                year: '1940',
                caption:
                    'The JSA debuts in All Star Comics #3: the first superhero team, eight founders sharing their adventures.',
                cover: '/covers/recap/all-star-comics-vol-1-3.webp',
                series: 'All-Star Comics',
                issue: '#3',
                published: '1940',
                story: 'The First Meeting of the Justice Society of America',
                writers: ['Gardner Fox', 'Jerry Siegel', 'Ken Fitch', 'Sheldon Mayer'],
                artists: ['Everett E. Hibbard', 'Sheldon Moldoff', 'Bernard Baily'],
                coverBy: ['Everett E. Hibbard'],
            },
            {
                year: '1941–48',
                caption:
                    'The roster rotates as solo stars step aside, and wartime stories turn patriotic and anti-Axis.',
                cover: '/covers/recap/all-star-comics-13.webp',
                series: 'All-Star Comics',
                issue: '#13',
                published: '1942',
                story: 'Shanghaied into Space',
                writers: ['Gardner Fox', 'William Moulton Marston'],
                artists: ['Jack Burnley', 'Sheldon Moldoff', 'Cliff Young'],
                coverBy: ['Jack Burnley'],
            },
            {
                year: '1951',
                caption:
                    'Superheroes lose ground to westerns and crime. All Star Comics #57 is the last JSA story.',
                cover: '/covers/recap/all-star-comics-57.webp',
                series: 'All-Star Comics',
                issue: '#57',
                published: '1951',
                story: 'The Mystery of the Vanishing Detectives!',
                writers: ['John Broome'],
                artists: ['Arthur F. Peddy', 'Frank Giacoia', 'Joe Kubert'],
                coverBy: ['Arthur F. Peddy', 'Bernard Sachs'],
            },
        ],
    },
    {
        name: 'Silver Age return',
        grade: 'silver',
        beats: [
            {
                year: '1961',
                caption:
                    '"Flash of Two Worlds" introduces Earth-Two and opens the door to DC\'s multiverse.',
                cover: '/covers/recap/the-flash-vol-1-123.webp',
                series: 'The Flash',
                issue: '#123',
                published: '1961',
                story: 'The Flash of Two Worlds',
                writers: ['Gardner Fox'],
                artists: ['Carmine Infantino', 'Joe Giella'],
                coverBy: ['Carmine Infantino', 'Murphy Anderson'],
            },
            {
                year: '1963',
                caption:
                    'The JSA reunites in Flash #137, then meets the JLA in the "Crisis on Earth-One!" crossover.',
                cover: '/covers/recap/the-flash-vol-1-137.webp',
                series: 'The Flash',
                issue: '#137',
                published: '1963',
                story: 'Vengeance of the Immortal Villain!',
                writers: ['Gardner Fox'],
                artists: ['Carmine Infantino', 'Joe Giella'],
                coverBy: ['Carmine Infantino', 'Murphy Anderson'],
            },
            {
                year: '1963–85',
                caption:
                    'The JLA/JSA team-up becomes a yearly event, keeping the veterans visible without a book of their own.',
                cover: '/covers/recap/jla-v-1-21.webp',
                series: 'Justice League of America',
                issue: '#21',
                published: '1963',
                story: 'Crisis on Earth-One!',
                writers: ['Gardner Fox'],
                artists: ['Mike Sekowsky', 'Bernie Sachs'],
                coverBy: ['Mike Sekowsky', 'Murphy Anderson'],
            },
        ],
    },
    {
        name: 'Bronze Age',
        grade: 'bronze',
        beats: [
            {
                year: '1976',
                caption:
                    'All Star Comics returns. Power Girl and the "Super Squad" clash with the older members.',
                cover: '/covers/recap/all-star-comics-58.webp',
                series: 'All-Star Comics',
                issue: '#58',
                published: '1976',
                story: 'All Star Super Squad',
                writers: ['Gerry Conway'],
                artists: ['Ric Estrada', 'Wally Wood'],
                coverBy: ['Mike Grell'],
            },
            {
                year: '1977',
                caption: 'Huntress joins, and DC Special #29 finally gives the team an origin.',
                cover: '/covers/recap/dc-special-vol-1-29.webp',
                series: 'DC Special',
                issue: '#29',
                published: '1977',
                story: 'The Untold Origin of the Justice Society',
                writers: ['Paul Levitz'],
                artists: ['Joe Staton', 'Bob Layton'],
                coverBy: ['Neal Adams'],
            },
            {
                year: '1978–79',
                caption:
                    'Stories move to Adventure Comics, explaining the 1951 retirement: the heroes refused to unmask.',
                cover: '/covers/recap/adventure-comics-vol-1-461.webp',
                series: 'Adventure Comics',
                issue: '#461',
                published: '1979',
                story: 'Justice Society of America: Only Legends Live Forever',
                writers: ['Paul Levitz'],
                artists: ['Joe Staton'],
                coverBy: ['Jim Aparo'],
            },
            {
                year: '1981',
                caption:
                    'Roy Thomas launches All-Star Squadron, placing the JSA inside a larger wartime alliance.',
                cover: '/covers/recap/all-star-squadron-vol-1-1.webp',
                series: 'All-Star Squadron',
                issue: '#1',
                published: '1981',
                story: 'The World on Fire!',
                writers: ['Roy Thomas'],
                artists: ['Rich Buckler', 'Jerry Ordway'],
                coverBy: ['Rich Buckler'],
            },
            {
                year: '1983–84',
                caption:
                    "Infinity, Inc. gathers the JSA's children and protégés, making legacy a central theme.",
                cover: '/covers/recap/infinity-inc--1.webp',
                series: 'Infinity, Inc.',
                issue: '#1',
                published: '1984',
                story: 'Generations!',
                writers: ['Roy Thomas', 'Dann Thomas'],
                artists: ['Jerry Ordway', 'Mike Machlan'],
                coverBy: ['Mike Machlan', 'Jerry Ordway'],
            },
        ],
    },
    {
        name: 'Post-Crisis',
        grade: 'crisis',
        beats: [
            {
                year: '1985–86',
                caption:
                    'Crisis on Infinite Earths merges Earth-One and Earth-Two. The JSA becomes the WWII-era predecessor team, and Golden Age duplicates like Superman and Batman are written out.',
                cover: '/covers/recap/crisis-on-infinite-earths-vol-1-1.webp',
                series: 'Crisis on Infinite Earths',
                issue: '#1',
                published: '1985',
                story: 'The Summoning!',
                writers: ['Marv Wolfman'],
                artists: ['George Pérez', 'Dick Giordano'],
                coverBy: ['George Pérez'],
            },
            {
                year: '1986',
                caption:
                    'The Spear of Destiny triggers Ragnarok and Doctor Fate pulls the team into Asgard. The battle restarts forever, so the JSA sits in limbo while only Power Girl, Star-Spangled Kid, Spectre and Doctor Fate stay in the present.',
                cover: '/covers/recap/last-days-of-the-justice-society-special-1.webp',
                series: 'Last Days of the Justice Society Special',
                issue: '#1',
                published: '1986',
                story: 'The Last Days of the Justice Society',
                writers: ['Roy Thomas', 'Dann Thomas'],
                artists: ['Mike Gustovich', 'David Ross'],
                coverBy: ['David Ross', 'Mike Gustovich'],
            },
            {
                year: '1991',
                caption:
                    'An eight-issue miniseries revisits the team in 1950 against Vandal Savage',
                cover: '/covers/recap/justice-society-of-america-vol-1-1.webp',
                series: 'Justice Society of America (1991)',
                issue: '#1',
                published: '1991',
                story: 'Vengeance from the Stars!, Chapter 1: Beware the Savage Skies!',
                writers: ['Len Strazewski'],
                artists: ['Rick Burchett'],
                coverBy: ['Tom Lyle'],
            },
            {
                year: '1992',
                caption:
                    "Waverider and the Spectre swap the JSA out of Ragnarok, leaving Abraxis' daemen to fight in their place. The team returns to Earth in issue #4.",
                cover: '/covers/recap/armageddon-inferno-4.webp',
                series: 'Armageddon: Inferno',
                issue: '#4',
                published: '1992',
                story: 'The Gathering of Heroes',
                writers: ['John Ostrander'],
                artists: ['Dick Giordano', 'Luke McDonnell', 'Michael Netzer'],
                coverBy: ['Michael Netzer'],
            },
            {
                year: '1992–93',
                caption:
                    "That return sets up Mike Parobeck's ongoing, the team's first real present-day series since the 1940s. It was cancelled after 10 issues and it's never been collected",
                cover: '/covers/recap/justice-society-of-america-vol-2-1.webp',
                series: 'Justice Society of America (1992)',
                issue: '#1',
                published: '1992',
                story: 'Home Again',
                writers: ['Len Strazewski'],
                artists: ['Mike Parobeck', 'Mike Machlan'],
                coverBy: ['Mike Parobeck', 'Mike Machlan'],
            },
        ],
    },
    {
        name: 'Zero Hour',
        grade: 'zero',
        beats: [
            {
                year: '1994',
                caption:
                    "Extant strips the chronal energies keeping them young. The Atom, Hourman and Doctor Mid-Nite die, Alan Scott's ring is drained, and Doctor Fate splits into Kent and Inza. Survivors are aged up and retire.",
                ...ZERO_HOUR,
            },
            {
                year: '1999',
                caption:
                    "Decimated and out of commission, not just cancelled, the team stays gone until Robinson and Goyer's JSA mixes veterans with legacy heroes.",
                cover: '/covers/recap/jsa-01.webp',
                series: 'JSA',
                issue: '#1',
                published: '1999',
                story: 'Justice Be Done',
                writers: ['James Robinson', 'David S. Goyer'],
                artists: ['Steve Sadowski', 'Michael Bair'],
                coverBy: ['Alan Davis', 'Mark Farmer'],
            },
        ],
    },
]

export const STEPS = RECAP_ERAS.flatMap((era) =>
    era.beats.map(
        (
            beat,
            beatIndex,
        ) => ({ era, beat, beatIndex }),
    ),
)
