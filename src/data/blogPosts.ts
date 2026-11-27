export interface BlogPostMeta {
  slug: string;
  title: string;
  description: string;
  category: string;
  publishedAt: string;
  readTime: string;
  author: string;
  authorRole: string;
  featuredModelIds: string[];
}

export const BLOG_POSTS: BlogPostMeta[] = [
  {
    slug: 'apc-smart-ups-vs-eaton-9px',
    title: 'APC Smart-UPS vs. Eaton 9PX: Which Server Room UPS is Best for IT Infrastructure?',
    description:
      'Technical comparison of APC Smart-UPS and Eaton 9PX across UPS topology, rack height, VA-to-Watt power factor, and VRLA vs. Lithium-Ion battery chemistry.',
    category: 'Hardware Comparison',
    publishedAt: '2026-11-27',
    readTime: '6 min read',
    author: 'UPSSpec Editorial Engineering',
    authorRole: 'Power Systems Architecture Team',
    featuredModelIds: [
      'apc-smt1500rm2uc',
      'apc-smtl1500rm3uc',
      'apc-srt3000rmxla',
      'eaton-9px1500rt',
      'eaton-9px1500rt-l',
      'eaton-9px3000rt',
      'eaton-9px3000grt',
    ],
  },
];
