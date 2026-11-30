import { Project, Award, ToolItem } from './types';

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: '淨隅 | Minimal Luxury',
    category: 'Minimal curves, maximal calm',
    image: 'https://res.cloudinary.com/dphzmc5xy/image/upload/v1777369241/8B46D56E-C612-408C-8654-0F2C574C4EBF_otli8f.jpg',
    detailImage: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=800',
    description: 'SPATIAL FLUIDITY - 重新定義居住的尺度與光影流動。',
    gallery: [
      'https://res.cloudinary.com/dphzmc5xy/image/upload/v1775724926/206B1C5A-8884-4883-B4C5-564B8A333D88_i34xvn.jpg',
      'https://res.cloudinary.com/dphzmc5xy/image/upload/v1775724926/68C065B9-2F5F-4F43-A384-0F88B2345FD9_gnj7rh.jpg',
      'https://res.cloudinary.com/dphzmc5xy/image/upload/v1775724926/873EE31B-FFB9-427A-9787-96E01E41D4CF_ncltcg.jpg',
      'https://res.cloudinary.com/dphzmc5xy/image/upload/v1775724926/CF4294A9-7731-47AC-AC17-253C27B42798_jmzzf4.jpg',
      'https://res.cloudinary.com/dphzmc5xy/image/upload/v1775724926/F0CFC2FB-896B-4FB1-9010-E91A87A752A3_bzthiw.jpg'
    ]
  },
  {
    id: '2',
    title: '藏光隅 | Optical Illusion',
    category: 'Light and shadow play',
    image: 'https://res.cloudinary.com/dphzmc5xy/image/upload/v1777455774/IMG_6261_fichei.jpg',
    detailImage: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&q=80&w=800',
    description: 'SHADOW NARRATIVE - 以光影作為中介，探索室內與自然的邊界。',
    gallery: [
      'https://res.cloudinary.com/dphzmc5xy/image/upload/v1777455776/IMG_6268_zecrhs.jpg',
      'https://res.cloudinary.com/dphzmc5xy/image/upload/v1777455775/IMG_6262_btxpee.jpg',
      'https://res.cloudinary.com/dphzmc5xy/image/upload/v1777455774/IMG_6267_sj9m5v.jpg',
      'https://res.cloudinary.com/dphzmc5xy/image/upload/v1777455774/IMG_6264_u1ghm7.jpg',
      'https://res.cloudinary.com/dphzmc5xy/image/upload/v1777455774/IMG_6265_plllvq.jpg',
      'https://res.cloudinary.com/dphzmc5xy/image/upload/v1777455774/IMG_6260_uixnse.jpg',
      'https://res.cloudinary.com/dphzmc5xy/image/upload/v1777455774/IMG_6263_srf3rj.jpg',
      'https://res.cloudinary.com/dphzmc5xy/image/upload/v1777455773/IMG_6257_zo1o1a.jpg',
      'https://res.cloudinary.com/dphzmc5xy/image/upload/v1777455772/IMG_6256_bklt7u.jpg'
    ]
  },
  {
    id: '3',
    title: '影之徑 | Wind & Light',
    category: 'Villa',
    image: 'https://res.cloudinary.com/dphzmc5xy/image/upload/v1775724954/LINE_ALBUM_%E4%BB%B0%E5%BE%B7%E7%81%A3%E6%9E%97%E5%AE%85_%E5%BD%B1%E7%89%87%E7%94%A8_240417_4_lciqqy.jpg',
    detailImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800',
    description: 'DIALOGUE BETWEEN LIGHT AND SHADOW - 史詩般的劇場感，將自然元素引入居住哲學。',
    gallery: [
      'https://res.cloudinary.com/dphzmc5xy/image/upload/v1775724954/LINE_ALBUM_%E4%BB%B0%E5%BE%B7%E7%81%A3%E6%9E%97%E5%AE%85_%E5%BD%B1%E7%89%87%E7%94%A8_240417_6_dato7w.jpg',
      'https://res.cloudinary.com/dphzmc5xy/image/upload/v1774719570/IMG_1898_li27no.jpg',
      'https://res.cloudinary.com/dphzmc5xy/image/upload/v1775724954/LINE_ALBUM_%E4%BB%B0%E5%BE%B7%E7%81%A3%E6%9E%97%E5%AE%85_%E5%BD%B1%E7%89%87%E7%94%A8_240417_2_ds3lq7.jpg',
      'https://res.cloudinary.com/dphzmc5xy/image/upload/v1775724954/LINE_ALBUM_%E4%BB%B0%E5%BE%B7%E7%81%A3%E6%9E%97%E5%AE%85_%E5%BD%B1%E7%89%87%E7%94%A8_240417_3_slckfg.jpg',
      'https://res.cloudinary.com/dphzmc5xy/image/upload/v1777369053/IMG_1902_pkyppe.jpg'
    ]
  },
  {
    id: '4',
    title: '虛空之鳴 | Void Echo',
    category: 'Masterpiece',
    image: 'https://res.cloudinary.com/dphzmc5xy/image/upload/v1777458111/IMG_0742_aqnvtb.jpg',
    detailImage: 'https://images.unsplash.com/photo-1519643325200-94e79e383724?auto=format&fit=crop&q=80&w=800',
    description: '當空間隱去，意識便開始延伸',
    gallery: [
      'https://res.cloudinary.com/dphzmc5xy/image/upload/v1777458119/IMG_0744_vx5ge5.jpg',
      'https://res.cloudinary.com/dphzmc5xy/image/upload/v1777458124/IMG_0753_pagkxq.jpg',
      'https://res.cloudinary.com/dphzmc5xy/image/upload/v1777458116/IMG_0745_wglrk7.jpg',
      'https://res.cloudinary.com/dphzmc5xy/image/upload/v1777458111/IMG_0742_aqnvtb.jpg',
      'https://res.cloudinary.com/dphzmc5xy/image/upload/v1777458129/IMG_0746_jipntw.jpg'
    ]
  },
  {
    id: '5',
    title: '歸白 | Return to White',
    category: 'Residential',
    image: 'https://res.cloudinary.com/dphzmc5xy/image/upload/v1775724926/873EE31B-FFB9-427A-9787-96E01E41D4CF_ncltcg.jpg',
    detailImage: 'https://images.unsplash.com/photo-1484154115531-8d00388d5e84?auto=format&fit=crop&q=80&w=800',
    description: '從繁華回歸簡淨，從紛雜走向留白。拔除煩瑣視覺，以白為基底，重現寧靜的空間美學。',
    gallery: [
      'https://res.cloudinary.com/dphzmc5xy/image/upload/v1775724926/873EE31B-FFB9-427A-9787-96E01E41D4CF_ncltcg.jpg',
      'https://res.cloudinary.com/dphzmc5xy/image/upload/v1775126819/68C065B9-2F5F-4F43-A384-0F88B2345FD9_cwonqp.jpg',
      'https://res.cloudinary.com/dphzmc5xy/image/upload/v1777363651/2BE53B00-EB05-42E8-BD85-8BD46B6A5B00_gkk43x.jpg',
      'https://res.cloudinary.com/dphzmc5xy/image/upload/v1777363651/605BA0C0-6110-4298-92C9-4FA699828EA0_hrypog.jpg'
    ]
  },
  {
    id: '6',
    title: '數位方舟 | Digital Ark',
    category: 'Exhibition',
    image: 'https://res.cloudinary.com/dphzmc5xy/image/upload/v1774719570/IMG_1898_li27no.jpg',
    detailImage: 'https://images.unsplash.com/photo-1493809655106-963690d79d1a?auto=format&fit=crop&q=80&w=800',
    description: 'A JOURNEY INTO THE CENTER OF SELF - 未來、數位與工藝的交會。',
    gallery: [
      'https://res.cloudinary.com/dphzmc5xy/image/upload/v1777458128/IMG_0749_eipl6c.jpg',
      'https://res.cloudinary.com/dphzmc5xy/image/upload/v1777458128/IMG_0747_psvrig.jpg'
    ]
  }
];

export const AWARDS: Award[] = [
  {
    id: 'if',
    title: 'IF DESIGN AWARD',
    year: 'GERMANY 2024',
    comment: 'iF Design Award recognizes exceptional design quality across various disciplines.',
    icon: 'https://res.cloudinary.com/dphzmc5xy/image/upload/v1774720340/3232153153_g0geq8.jpg'
  },
  {
    id: 'adesign',
    title: "A' DESIGN AWARD",
    year: 'ITALY 2023',
    comment: 'A’ Design Award is the world’s largest and most influential design accolade.',
    icon: 'https://res.cloudinary.com/dphzmc5xy/image/upload/v1779277752/2025-168815-logo-big-red_imaevw.png'
  },
  {
    id: 'muse',
    title: 'MUSE DESIGN',
    year: 'GLOBAL PLATINUM',
    comment: 'MUSE Design Awards celebrates design excellence on a global scale.',
    icon: 'https://res.cloudinary.com/dphzmc5xy/image/upload/v1775724970/33A15F1C-BBEF-417F-BCFE-E72EB887C876_lczogk.png'
  },
  {
    id: 'french',
    title: 'FRENCH DESIGN AWARDS',
    year: '2024 · SILVER AWARD',
    comment: 'French Design Awards recognizes innovative design solutions from around the world.',
    icon: 'https://res.cloudinary.com/dphzmc5xy/image/upload/v1774720014/French-Design-Awards-Silver-Statuette_lls43f.png'
  }
];

export const TOOL_ITEMS: ToolItem[] = [
  { id: 'p1', name: '琴葉榕', icon: '🌿', type: 'plant' },
  { id: 'p2', name: '龜背竹', icon: '🍃', type: 'plant' },
  { id: 'w1', name: '拱形窗', icon: '🪟', type: 'window' },
  { id: 'w2', name: '圓窗', icon: '⭕', type: 'window' },
  { id: 'l1', name: '藝術吊燈', icon: '💡', type: 'light' },
  { id: 's1', name: '動態光影', icon: '✨', type: 'shadow' }
];
