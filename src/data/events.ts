export interface EventItem {
  id: string;
  title: string;
  date: string;
  location: string;
  role: string;
  audience: string;
  details: string[];
  metrics: { label: string; value: string }[];
  image?: string;
}

export const eventsData: EventItem[] = [
  {
    id: 'icp-kaduna',
    title: 'ICP Blockchain Meetup Kaduna',
    date: '9 March 2025',
    location: 'Kaduna, Nigeria',
    role: 'Lead Host and Organiser',
    audience: '700+ live participants',
    details: [
      'Educational sessions on ICP architecture and developer opportunities',
      'Panel discussions with university guests and ICP advocates',
      'Hands-on wallet setup and Web3 basics',
      'Networking connecting aspiring developers and builders'
    ],
    metrics: [
      { label: 'Attendees', value: '700+' },
      { label: 'Wallets Created', value: '50+' },
      { label: 'University Representation', value: '4+' }
    ]
  },
  {
    id: 'ton-kaduna',
    title: 'TON Blockchain Community Tour Kaduna',
    date: '27 April 2025',
    location: 'Kaduna, Nigeria',
    role: 'Co-Anchor & Lead Publicity',
    audience: '7 events; 1,750+ cumulative reach',
    details: [
      'Publicity campaigns and brand awareness',
      'Co-hosted and moderated sessions',
      'Coordinated with project representatives',
      'Catizen and Mini Apps demonstrations'
    ],
    metrics: [
      { label: 'Cumulative Reach', value: '1,750+' },
      { label: 'TON Wallets', value: '100+' },
      { label: 'Average per Event', value: '250+' }
    ]
  },
  {
    id: 'sonic-kaduna',
    title: 'SonicLabs Developer Meetup Kaduna',
    date: '17 May 2025',
    location: 'Kaduna, Nigeria',
    role: 'Host & Event Coordinator',
    audience: '100+ attendees',
    details: [
      'Live Sonic developer product demo',
      'HackQuest developer course presentation',
      'Sonic and Web3 onboarding'
    ],
    metrics: [
      { label: 'Attendees', value: '100+' },
      { label: 'Course Sign-ups', value: '25+' }
    ]
  },
  {
    id: 'avalanche-game-night',
    title: 'Avalanche Team 1 Game Night',
    date: '30 May 2024',
    location: 'Nigeria',
    role: 'Co-Anchor; Head of Media & Publicity',
    audience: '120+ live attendees',
    details: [
      'Led outreach and promotional strategy',
      'Oversaw live media coverage',
      'Facilitated Web3 and Avalanche educational segment'
    ],
    metrics: [
      { label: 'Attendees', value: '120+' },
      { label: 'Live Engagement', value: 'High' }
    ]
  },
  {
    id: 'web3-north',
    title: 'Web3 North Conference',
    date: '12 July 2025',
    location: 'Kaduna, Nigeria',
    role: 'Co-Anchor & Marketing Lead',
    audience: '5,000+ attendees',
    details: [
      'Co-anchored conference with large-scale audience',
      'Led marketing team and brand coordination',
      'Facilitated discussions including Jupiter Exchange'
    ],
    metrics: [
      { label: 'Total Attendees', value: '5,000+' },
      { label: 'Brands Managed', value: 'Multiple' }
    ]
  },
  {
    id: 'jup-north',
    title: 'JUP in the North',
    date: '8 February 2025',
    location: 'Kaduna State, Nigeria',
    role: 'Panelist',
    audience: '600+ attendees',
    details: [
      'Talk on Web3 emerging job pathways',
      'Blockchain skills for employment and entrepreneurship',
      'Q&A on career entry points'
    ],
    metrics: [
      { label: 'Attendees', value: '600+' },
      { label: 'Job Pathways', value: 'Featured' }
    ]
  }
];
