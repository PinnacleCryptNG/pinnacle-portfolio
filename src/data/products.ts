export interface ProductItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  links: { label: string; url: string }[];
  image?: string;
  tags: string[];
}

export const productsData: ProductItem[] = [
  {
    id: 'tailory',
    title: 'Tailory',
    tagline: 'AI-Powered Canine Storybook & Keepsake Platform',
    description: 'Transforms a dog’s photograph, personality, habits, and favorite memories into a personalized digital keepsake using Google Gemini AI and Solana Devnet.',
    links: [
      { label: 'Live Demo', url: 'https://tailory-ten.vercel.app/' },
      { label: 'Dev.to', url: 'https://dev.to/pinnaclecrypt/tailory-google-gemini-ai-dog-day-2026-storycraft-solana-devnet-keepsake-engine-1d71' },
      { label: 'YouTube', url: 'https://youtu.be/RGopewtv8AA?si=Qq25zPf1esO8Dy7y' }
    ],
    tags: ['Gemini AI', 'Solana', 'Next.js']
  },
  {
    id: 'memory',
    title: 'Memory',
    tagline: 'Autonomous Episodic Intelligence',
    description: 'The AI that remembers what you forgot. Connects scattered notes, chat transcripts, and strategic pivots to recall past decisions and track open loops.',
    links: [
      { label: 'Live Demo', url: 'https://ai-memory-alpha.vercel.app/' },
      { label: 'Prompted', url: 'https://prmpted.com/pinnacle/post/memory-an-autonomous-episodic-intelligence-personal-context-4d6f90' }
    ],
    tags: ['AI Agent', 'Episodic Memory', 'Vercel AI SDK']
  },
  {
    id: 'margin',
    title: 'Margin',
    tagline: 'DeFi Risk & Analytics Interface',
    description: 'A product focused on managing margins and risk in decentralized finance protocols.',
    links: [
      { label: 'Live Demo', url: 'https://margin-jade-alpha.vercel.app/' },
      { label: 'DevPost', url: 'https://devpost.com/software/margin-1of3ay' }
    ],
    tags: ['DeFi', 'Analytics', 'Web3']
  },
  {
    id: 'mantle-atlas',
    title: 'Mantle Atlas',
    tagline: 'AI-Powered Research Terminal',
    description: 'An AI Research Assistant that explains before it answers, built around the mantle-data-indexer skill.',
    links: [
      { label: 'Live Demo', url: 'https://mantle-ask.vercel.app/' },
      { label: 'X Article', url: 'https://x.com/PinnacleCrypt/status/2072703500945969446' }
    ],
    tags: ['Research', 'Mantle Network', 'Indexing']
  }
];
