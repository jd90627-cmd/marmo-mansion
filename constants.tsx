
import React from 'react';

export const COLORS = {
  bronze: '#CD7F32',
  onyx: '#1A1A1A',
  alabaster: '#F2F0E6',
};

export const PRODUCTS = [
  {
    id: '1',
    name: 'Travertino Romano',
    category: 'The Limestone Collection',
    description: 'A textured plaster evoking the timeless erosion of ancient Roman monuments.',
    price: 450,
    imageUrl: 'https://images.unsplash.com/photo-1516550893923-42d28e5677af?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '2',
    name: 'Oro Veneziano',
    category: 'Metals & Gilding',
    description: 'Infused with genuine gold leaf particles for a celestial shimmer.',
    price: 890,
    imageUrl: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '3',
    name: 'Calacatta Glaze',
    category: 'Marble Essences',
    description: 'Fluid veining patterns that mimic the finest Carrara quarries.',
    price: 520,
    imageUrl: 'https://images.unsplash.com/photo-1604147706480-13430d437f17?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '4',
    name: 'Notte Stellata',
    category: 'Depth & Shadow',
    description: 'Deep midnight blue with stardust aggregates for dramatic interiors.',
    price: 380,
    imageUrl: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '5',
    name: 'Sienna Earth',
    category: 'Natural Pigments',
    description: 'Hand-ground volcanic soil providing organic warmth and breathability.',
    price: 310,
    imageUrl: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '6',
    name: 'Argento Fumo',
    category: 'Metals & Gilding',
    description: 'Smoked silver finish for ultra-modern minimalist environments.',
    price: 420,
    imageUrl: 'https://images.unsplash.com/photo-1505330622279-bf7d7fc918f4?auto=format&fit=crop&q=80&w=800'
  }
];

export const HERO_SLIDES = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&q=80&w=2000',
    title: 'THE ART OF LIVING',
    subtitle: 'Timeless Italian surfaces for the modern connoisseur.'
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1616486341351-702524d73012?auto=format&fit=crop&q=80&w=2000',
    title: 'ROMAN HERITAGE',
    subtitle: 'Where artisanal tradition meets architectural vision.'
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&q=80&w=2000',
    title: 'ETERNA BELLEZZA',
    subtitle: 'Luxury is not a product, it is a state of existence.'
  }
];

export const LogoIcon = () => (
  <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="5" y="5" width="30" height="30" stroke="#CD7F32" strokeWidth="1"/>
    <path d="M12 12L28 28" stroke="#CD7F32" strokeWidth="1"/>
    <path d="M28 12L12 28" stroke="#CD7F32" strokeWidth="1"/>
    <circle cx="20" cy="20" r="3" fill="#CD7F32"/>
  </svg>
);
