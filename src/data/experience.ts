export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  description: string;
}

export const experienceData: ExperienceItem[] = [
  {
    company: 'SoarFun',
    role: 'Business Development Manager',
    period: 'Present',
    description: 'Leading strategic partnerships and KOL collaborations. Grew social presence from 28k to 40k and Telegram engagement from 35k to 41k.'
  },
  {
    company: 'Victus Capital',
    role: 'Business Development Manager',
    period: 'Past',
    description: 'Stakeholder coordination, community expansion, and DeFi awareness.'
  },
  {
    company: 'Mint Blockchain',
    role: 'Content Contributor',
    period: 'Past',
    description: 'Educational content, user guides, and technical reports.'
  },
  {
    company: 'NakamotoGames',
    role: 'Regional Ambassador',
    period: 'Past',
    description: 'Regional promotion, onboarding, and community feedback campaigns.'
  },
  {
    company: 'Axelar Network',
    role: 'Technical Writer',
    period: 'Past',
    description: 'Research collective focusing on interoperability and cross-chain documentation.'
  },
  {
    company: 'IntoTheBlock',
    role: 'Technical Writer',
    period: 'Past',
    description: 'On-chain analytics content for both technical and non-technical audiences.'
  },
  {
    company: 'XBorgHQ',
    role: 'Content Creator',
    period: 'Past',
    description: 'Gaming/Web3 content and SEO-driven marketing strategies.'
  }
];

export const skillsData = [
  {
    category: 'Narratives',
    items: ['Modular', 'Zero-Knowledge', 'AppChains', 'LRTs', 'L2 & L1s', 'Account Abstraction', 'DeFi Culture']
  },
  {
    category: 'Expertise',
    items: ['Whitepapers', 'Markdown', 'Technical Docs', 'Pitch Decks', 'Changelogs', 'Release Notes']
  },
  {
    category: 'Tools',
    items: ['GitBook', 'GitHub', 'Notion', 'Slack', 'Excel', 'Markdown']
  }
];

export const recognitionData = [
  'Certificate of Excellence — Most Proactive Intern at Play Crivia',
  'Award of Excellence — Best Twitter Space Co-Host (2023)',
  'Grant Proposal — Axelar Network Research (2024)',
  'Medal of Recognition — Web3 North Conference'
];
