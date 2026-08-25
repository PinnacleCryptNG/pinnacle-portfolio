export interface ContentItem {
  type: 'article' | 'post';
  title: string;
  url: string;
  category?: string;
  performance?: string;
}

export const contentData: ContentItem[] = [
  // Top Performing Articles
  {
    type: 'article',
    title: 'QwertiAI: Solving the DeFi Usability Gap',
    url: 'https://x.com/PinnacleCrypt/status/2039607960888860974',
    category: 'Research',
  },
  {
    type: 'article',
    title: 'BTCD: A New Model for Sustainable Yield',
    url: 'https://x.com/PinnacleCrypt/status/2057506105803108655',
    category: 'DeFi',
  },
  {
    type: 'article',
    title: 'Liquid Staking with the mETH Protocol',
    url: 'https://x.com/PinnacleCrypt/status/2063682861543125355',
    category: 'Staking',
  },
  {
    type: 'article',
    title: 'Productive RWA: Tokenization on Mantle',
    url: 'https://x.com/PinnacleCrypt/status/2072201818998800502',
    category: 'RWA',
  },
  {
    type: 'article',
    title: 'Designing Mantle Atlas: AI for Research',
    url: 'https://x.com/PinnacleCrypt/status/2072703500945969446',
    category: 'AI',
  },
  {
    type: 'article',
    title: 'AI Workflows: A Crypto Superpower',
    url: 'https://x.com/PinnacleCrypt/status/2037097252808769887',
    category: 'Narrative',
  },
  // Top Performing Posts
  {
    type: 'post',
    title: 'ClapMi: Livestreaming on Solana',
    url: 'https://x.com/PinnacleCrypt/status/2071503787852759387',
  },
  {
    type: 'post',
    title: 'Algorand: Learn & Earn Campaign',
    url: 'https://x.com/PinnacleCrypt/status/1971319665579139437',
  },
  {
    type: 'post',
    title: 'Ecosystem Growth & Adoption',
    url: 'https://x.com/PinnacleCrypt/status/1823680104305684781',
  },
  {
    type: 'post',
    title: 'DeFi Risk & Opportunity',
    url: 'https://x.com/PinnacleCrypt/status/1814315702142075298',
  },
  {
    type: 'post',
    title: 'Technical Guide: Web3 Onboarding',
    url: 'https://x.com/PinnacleCrypt/status/1816849802061287826',
  },
  {
    type: 'post',
    title: 'The Future of Web3 Culture',
    url: 'https://x.com/PinnacleCrypt/status/1828310810558361700',
  },
];
