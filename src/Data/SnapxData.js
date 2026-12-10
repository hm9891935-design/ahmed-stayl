import pop1 from '../assets/images/popular-01.png';
import pop2 from '../assets/images/popular-02.png';
import pop3 from '../assets/images/popular-03.png';
import pop4 from '../assets/images/popular-04.png';

import closed1 from '../assets/images/closed-01.jpg';
import closed2 from '../assets/images/closed-02.jpg';
import closed3 from '../assets/images/closed-03.jpg';

import price1 from '../assets/images/pricing-01.jpg';
import price2 from '../assets/images/pricing-02.jpg';
import price3 from '../assets/images/pricing-03.jpg';

import port1 from '../assets/images/portfolio-01.jpg';
import port2 from '../assets/images/portfolio-02.jpg';
import port3 from '../assets/images/portfolio-03.jpg';
import port4 from '../assets/images/portfolio-04.jpg';
import port5 from '../assets/images/portfolio-05.jpg';
import port6 from '../assets/images/portfolio-06.jpg';
import port7 from '../assets/images/portfolio-07.jpg';
import port8 from '../assets/images/portfolio-08.jpg';
import port9 from '../assets/images/portfolio-09.jpg';

export const popularCategories = [
  {
    id: 1,
    title: 'Nature Pic Contest',
    availableContests: 126,
    image: pop1,
    badge1: 'Top Contest',
    badge2: 'Award: $1,200',
  },
  {
    id: 2,
    title: 'Random Pic Contest',
    availableContests: 116,
    image: pop2,
    badge1: 'Top Contest',
    badge2: 'Award: $1,400',
  },
  {
    id: 3,
    title: 'Portrait Pic Contest',
    availableContests: 164,
    image: pop3,
    badge1: 'Top Contest',
    badge2: 'Award: $1,600',
  },
  {
    id: 4,
    title: 'Space Pic Contest',
    availableContests: 138,
    image: pop4,
    badge1: 'Top Contest',
    badge2: 'Award: $1,800',
  },
];

export const previousWinners = [
  {
    id: 1,
    image: closed1,
    title: 'Walk In The Nature',
    winnerName: 'Thomas Walker',
    category: 'Nature',
    award: '$1,500',
    totalPics: 88,
  },
  {
    id: 2,
    image: closed2,
    title: 'Action In The City',
    winnerName: 'Vincent Smith',
    category: 'Street',
    award: '$2,200',
    totalPics: 112,
  },
  {
    id: 3,
    image: closed3,
    title: 'Blue Sky & Clouds',
    winnerName: 'Anthony White',
    category: 'Landscape',
    award: '$3,100',
    totalPics: 145,
  },
];
export const pricingPlans = [
  {
    id: 1,
    image: price1,
    title: 'Basic Plan',
    price: '$25',
    period: '/ month',
    featured: false,
    features: [
      'Lorem Ipsum Dolores Sitic Amet',
      'Lorem Ipsum Dolores Sitic Amet',
      'Lorem Ipsum Dolores Sitic Amet',
      'Space Pic Contests Disabled',
      'Mobile App Access Disabled',
    ],
  },
  {
    id: 2,
    image: price2,
    title: 'Standard Plan',
    price: '$45',
    period: '/ month',
    featured: true,
    features: [
      'Lorem Ipsum Dolores Sitic Amet',
      'Lorem Ipsum Dolores Sitic Amet',
      'Lorem Ipsum Dolores Sitic Amet',
      'Space Pic Contests Enabled',
      'Mobile App Access Disabled',
    ],
  },
  {
    id: 3,
    image: price3,
    title: 'Advanced Plan',
    price: '$85',
    period: '/ month',
    featured: false,
    features: [
      'Lorem Ipsum Dolores Sitic Amet',
      'Lorem Ipsum Dolores Sitic Amet',
      'Lorem Ipsum Dolores Sitic Amet',
      'Space Pic Contests Enabled',
      'Mobile App Access Enabled',
    ],
  },
];
export const userPortfolioItems = [
  { id: 1, image: port1, title: 'Balanced Stones' },
  { id: 2, image: port2, title: 'Pine Branches' },
  { id: 3, image: port3, title: 'Green Hills Road' },
  { id: 4, image: port4, title: 'Tall Forest Trunk' },
  { id: 5, image: port5, title: 'River & Forest' },
  { id: 6, image: port6, title: 'Snowy Peaks' },
  { id: 7, image: port7, title: 'Mountain Ridge' },
  { id: 8, image: port8, title: 'Blue Alpine Lake' },
  { id: 9, image: port9, title: 'Redwood Tree' },
];