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
  comparePresetIds: string[];
}

export const BLOG_POSTS: BlogPostMeta[] = [
  {
    slug: 'how-to-size-a-server-room-ups',
    title: 'How to Size a Server Room UPS: Calculating kVA, Watts, and Runtime Buffer',
    description:
      'Step-by-step guide to sizing a server room UPS using real wattage, active PFC power factor, NEMA branch circuit limits (5-15P, 5-20P, L5-30P, L6-30P), and runtime buffers.',
    category: 'Sizing & Engineering',
    publishedAt: '2026-12-03',
    readTime: '5 min read',
    author: 'UPSSpec Editorial Engineering',
    authorRole: 'Power Systems Architecture Team',
    featuredModelIds: [
      'apc-smt1500rm2uc',
      'cp-pr1500rt2u',
      'eaton-5px2000rtg2',
      'apc-srt3000rmxla',
      'tl-smart3000rm2u',
      'apc-srtl5krmxlt',
    ],
    comparePresetIds: [
      'cp-pr1500rt2u',
      'eaton-5px2000rtg2',
      'apc-srt3000rmxla',
      'apc-srtl5krmxlt',
    ],
  },
  {
    slug: 'cyberpower-vs-tripp-lite-it-closets',
    title: 'CyberPower vs. Tripp Lite: Which Commercial UPS Brand Offers Better Value for IT Closets?',
    description:
      'Data-driven comparison of CyberPower Smart App and Tripp Lite SmartPro/SmartOnline rackmount UPS models across power factor, shallow rack depth, outlets, and Lithium-Ion options.',
    category: 'Brand Comparison',
    publishedAt: '2026-12-03',
    readTime: '5 min read',
    author: 'UPSSpec Editorial Engineering',
    authorRole: 'Power Systems Architecture Team',
    featuredModelIds: [
      'cp-pr750rt1u',
      'tl-smart1000rm1u',
      'cp-pr1500rt2u',
      'tl-smart1500rm2u',
      'cp-pr1500rt2uli',
      'tl-smart1500rm2u-li',
      'cp-ol1500rt2u',
      'tl-su1500rtxl2ua',
    ],
    comparePresetIds: [
      'cp-pr1500rt2u',
      'tl-smart1500rm2u',
      'cp-pr1500rt2uli',
      'tl-smart1500rm2u-li',
    ],
  },
  {
    slug: 'line-interactive-vs-online-double-conversion-ups',
    title: 'Line-Interactive vs. Online Double-Conversion UPS: Which Do You Actually Need?',
    description:
      'Engineering comparison of Line-Interactive AVR and Online Double-Conversion UPS topologies, transfer times, efficiency modes, and server-room workloads.',
    category: 'Power Architecture',
    publishedAt: '2026-12-02',
    readTime: '6 min read',
    author: 'UPSSpec Editorial Engineering',
    authorRole: 'Power Systems Architecture Team',
    featuredModelIds: [
      'apc-smt1500rm2uc',
      'eaton-5px1500rtg2',
      'cp-pr3000rt2u',
      'apc-srt1500rmxla',
      'eaton-9px3000grt',
      'vertiv-gxt5-1500lvrt2uxln',
    ],
    comparePresetIds: [
      'apc-smt1500rm2uc',
      'eaton-5px1500rtg2',
      'apc-srt1500rmxla',
      'vertiv-gxt5-1500lvrt2uxln',
    ],
  },
  {
    slug: 'vrla-vs-lithium-ion-batteries-server-room-ups',
    title: 'VRLA vs. Lithium-Ion Batteries in Server Room UPS: Long-Term ROI & Maintenance',
    description:
      'Compare VRLA and Lithium-Ion server-room UPS batteries across chassis weight, 8–10 year lifespan, recharge cycles, and 10-year TCO using verified specs.',
    category: 'Battery & TCO Analysis',
    publishedAt: '2026-12-02',
    readTime: '7 min read',
    author: 'UPSSpec Editorial Engineering',
    authorRole: 'Power Systems Architecture Team',
    featuredModelIds: [
      'eaton-5p1500r',
      'eaton-5p1500rl',
      'eaton-9px1500rt',
      'eaton-9px1500rt-l',
      'cp-pr1500rt2u',
      'cp-pr1500rt2uli',
      'tl-smart1500rm2u',
      'tl-smart1500rm2u-li',
      'apc-srt5krmxlt',
      'apc-srtl5krmxlt',
    ],
    comparePresetIds: [
      'eaton-5p1500r',
      'eaton-5p1500rl',
      'cp-pr1500rt2u',
      'cp-pr1500rt2uli',
    ],
  },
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
    comparePresetIds: [
      'apc-smt1500rm2uc',
      'apc-srt3000rmxla',
      'eaton-9px1500rt-l',
      'eaton-9px3000rt',
    ],
  },
];
