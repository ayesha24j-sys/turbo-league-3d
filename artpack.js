(() => {
  'use strict';

  // Remaining 50% of every cosmetic category (Part 2 of 2)
  window.TURBO_ART_PART2 = {
    banners: [
      { id: 'db_b_1', name: 'Tournament of Power', c1: '#4c1d95', c2: '#f472b6', scene: 'void', verse: 'Dragon Ball' },
      { id: 'nar_b_0', name: 'Konoha Hokage Sunset', c1: '#b45309', c2: '#f97316', scene: 'sakura', verse: 'Naruto' },
      { id: 'nar_b_1', name: 'Akatsuki Crimson Sky', c1: '#090d16', c2: '#dc2626', scene: 'storm', verse: 'Naruto' },
      { id: 'zel_b_0', name: 'Hyrule Golden Plains', c1: '#14532d', c2: '#facc15', scene: 'hyrule', verse: 'Zelda' },
      { id: 'rl_b_0', name: 'DFH Stadium Floodlights', c1: '#0284c7', c2: '#facc15', scene: 'cyber', verse: 'RL Classic' },
      { id: 'rl_b_1', name: 'Champions Field Gold', c1: '#b45309', c2: '#fef08a', scene: 'hyrule', verse: 'RL Classic' }
    ],

    pics: [
      { id: 'db_p_1', name: 'Ultra Instinct Aura', c1: '#475569', c2: '#e0f2fe', verse: 'Dragon Ball' },
      { id: 'nar_p_0', name: 'Mangekyo Sharingan', c1: '#dc2626', c2: '#090d16', verse: 'Naruto' },
      { id: 'nar_p_1', name: 'Rasengan Sphere', c1: '#0284c7', c2: '#e0f2fe', verse: 'Naruto' },
      { id: 'zel_p_0', name: 'Golden Triforce', c1: '#b45309', c2: '#fef08a', verse: 'Zelda' },
      { id: 'rl_p_0', name: 'Supersonic Legend', c1: '#e2e8f0', c2: '#f472b6', verse: 'RL Classic' },
      { id: 'rl_p_1', name: 'Grand Champion', c1: '#dc2626', c2: '#fca5a5', verse: 'RL Classic' }
    ],

    borders: [
      { id: 'nar_r_0', name: 'Tomoe Crimson Rim', c1: '#dc2626', c2: '#090d16', style: 'tomoe', verse: 'Naruto' },
      { id: 'zel_r_0', name: 'Triforce Gold Trim', c1: '#facc15', c2: '#22c55e', style: 'triforce', verse: 'Zelda' },
      { id: 'rl_r_0', name: 'SSL Radiant Diamond', c1: '#ffffff', c2: '#f472b6', style: 'diamond', verse: 'RL Classic' },
      { id: 'rl_r_1', name: 'GC Crimson Crest', c1: '#ef4444', c2: '#fca5a5', style: 'spikes', verse: 'RL Classic' }
    ],

    titles: [
      { id: 'db_t_0', name: 'Legendary Super Saiyan', c1: '#fde047', c2: '#ea580c', verse: 'Dragon Ball' },
      { id: 'nar_t_0', name: 'Seventh Hokage', c1: '#fb923c', c2: '#dc2626', verse: 'Naruto' },
      { id: 'zel_t_0', name: 'Hero of Time', c1: '#fde047', c2: '#22c55e', verse: 'Zelda' },
      { id: 'rl_t_0', name: 'Supersonic Legend', c1: '#f8fafc', c2: '#f472b6', verse: 'RL Classic' },
      { id: 'rl_t_1', name: 'Grand Champion', c1: '#fca5a5', c2: '#dc2626', verse: 'RL Classic' }
    ],

    wheels: [
      { id: 'c_draco', name: 'Crimson Draco', c1: '#ef4444', c2: '#facc15', verse: 'RL Classic' },
      { id: 'infinium', name: 'Infinium', c1: '#22d3ee', c2: '#f472b6', verse: 'RL Classic' },
      { id: 'op_nika_w', name: 'Sun God Wheel', c1: '#dc2626', c2: '#facc15', verse: 'One Piece' },
      { id: 'jjk_void_w', name: 'Hollow Purple', c1: '#7e22ce', c2: '#38bdf8', verse: 'Jujutsu Kaisen' }
    ],

    toppers: [
      { id: 'horns', name: 'Oni Horns', verse: 'One Piece' },
      { id: 'halo', name: 'Radiant Halo', verse: 'RL Classic' },
      { id: 'triforce_t', name: 'Triforce', verse: 'Zelda' },
      { id: 'ssj_aura', name: 'Saiyan Spikes', verse: 'Dragon Ball' },
      { id: 'top_hat', name: 'Gentleman Hat', verse: 'RL Classic' }
    ],

    boosts: [
      { id: 'ion_b', name: 'Ion Cyan', c1: '#22d3ee', c2: '#e0f2fe', verse: 'RL Classic' },
      { id: 'nika_b', name: 'Nika Drums', c1: '#dc2626', c2: '#facc15', verse: 'One Piece' },
      { id: 'purple_b', name: 'Hollow Purple', c1: '#a855f7', c2: '#38bdf8', verse: 'Jujutsu Kaisen' }
    ],

    trails: [
      { id: 'haki_t', name: 'Conqueror Haki', c1: '#dc2626', c2: '#090d16', verse: 'One Piece' },
      { id: 'void_t', name: 'Cursed Trail', c1: '#9333ea', c2: '#38bdf8', verse: 'Jujutsu Kaisen' }
    ]
  };

  // Merge Part 1 + Part 2 into a single unified catalog for easy reference
  const p1 = window.TURBO_ART_PART1 || {};
  const p2 = window.TURBO_ART_PART2;
  const merge = key => [...(p1[key] || []), ...(p2[key] || [])];

  window.TURBO_ART_ALL = {
    images: { ...(p1.images || {}) },
    banners: merge('banners'),
    pics: merge('pics'),
    borders: merge('borders'),
    titles: merge('titles'),
    wheels: merge('wheels'),
    toppers: merge('toppers'),
    boosts: merge('boosts'),
    trails: merge('trails')
  };
})();

