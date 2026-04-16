import { Service, Stylist, Testimonial, GalleryItem } from './types';

export const SERVICES: Service[] = [
  {
    id: '1',
    name: 'Signature Haircut',
    description: 'A personalized haircut experience including consultation, wash, and style.',
    price: '85',
    duration: '60 min',
    category: 'Hair',
    image: 'https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '2',
    name: 'Luxury Balayage',
    description: 'Hand-painted highlights for a natural, sun-kissed look with seamless blending.',
    price: '250',
    duration: '180 min',
    category: 'Color',
    image: 'https://images.unsplash.com/photo-1620331126064-8189b71333b2?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '3',
    name: 'Velour Manicure',
    description: 'Premium nail care including shaping, cuticle work, and high-gloss gel finish.',
    price: '65',
    duration: '45 min',
    category: 'Nails',
    image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '4',
    name: 'Radiance Facial',
    description: 'Deep cleansing and hydration treatment for a glowing, youthful complexion.',
    price: '120',
    duration: '75 min',
    category: 'Skin',
    image: 'https://images.unsplash.com/photo-1570172619244-ee72341df324?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '5',
    name: 'Bridal Styling',
    description: 'Exquisite bridal hair and makeup for your special day. Includes trial.',
    price: '450',
    duration: '240 min',
    category: 'Bridal',
    image: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '6',
    name: 'The Glow Package',
    description: 'Full hair color, haircut, and express facial for a complete transformation.',
    price: '320',
    duration: '210 min',
    category: 'Packages',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=800'
  }
];

export const TEAM: Stylist[] = [
  {
    id: '1',
    name: 'Elena Vance',
    role: 'Creative Director & Master Stylist',
    bio: 'With 15 years in high-fashion editorial, Elena specializes in transformative cuts and avant-garde styling.',
    specialties: ['Precision Cutting', 'Editorial Styling', 'Extensions'],
    experience: '15 Years',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '2',
    name: 'Marcus Thorne',
    role: 'Senior Colorist',
    bio: 'The master of light. Marcus is renowned for his seamless balayage and vibrant color corrections.',
    specialties: ['Balayage', 'Color Correction', 'Vivids'],
    experience: '10 Years',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '3',
    name: 'Sofia Chen',
    role: 'Skin & Bridal Specialist',
    bio: 'Sofia brings a holistic approach to beauty, ensuring every bride glows from the inside out.',
    specialties: ['Bridal Makeup', 'Advanced Facials', 'Dermaplaning'],
    experience: '8 Years',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '4',
    name: 'Julian Rossi',
    role: 'Nail Artist',
    bio: 'Julian turns nails into miniature canvases. His attention to detail and artistic flair are unmatched.',
    specialties: ['Gel Art', 'Structure Manicures', 'Hand-painted Designs'],
    experience: '6 Years',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Isabella Montgomery',
    service: 'Balayage & Cut',
    text: "The most luxurious salon experience I've ever had. Marcus is a genius with color, and the atmosphere is pure magic.",
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: '2',
    name: 'Alexander Wright',
    service: 'Signature Cut',
    text: 'Elena understood exactly what I wanted. The attention to detail is incredible. I finally found my forever stylist.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: '3',
    name: 'Grace Holloway',
    service: 'Bridal Package',
    text: 'Sofia made me feel like a queen on my wedding day. My makeup stayed perfect all night. Highly recommend!',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200'
  }
];

export const GALLERY: GalleryItem[] = [
  { id: '1', url: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800', category: 'Hair', title: 'Modern Shag', stylist: 'Elena Vance' },
  { id: '2', url: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&q=80&w=800', category: 'Color', title: 'Caramel Melt', stylist: 'Marcus Thorne' },
  { id: '3', url: 'https://images.unsplash.com/photo-1600948836101-f9ffda59d250?auto=format&fit=crop&q=80&w=800', category: 'Interior', title: 'The Lounge', stylist: 'Velour Studio' },
  { id: '4', url: 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&q=80&w=800', category: 'Bridal', title: 'Classic Updo', stylist: 'Sofia Chen' },
  { id: '5', url: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&q=80&w=800', category: 'Nails', title: 'Minimalist Art', stylist: 'Julian Rossi' },
  { id: '6', url: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=800', category: 'Hair', title: 'Textured Bob', stylist: 'Elena Vance' },
  { id: '7', url: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=800', category: 'Interior', title: 'Styling Station', stylist: 'Velour Studio' },
  { id: '8', url: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=800', category: 'Bridal', title: 'Boho Bride', stylist: 'Sofia Chen' },
  { id: '9', url: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&q=80&w=800', category: 'Nails', title: 'Velvet Finish', stylist: 'Julian Rossi' },
  { id: '10', url: 'https://images.unsplash.com/photo-1620331126064-8189b71333b2?auto=format&fit=crop&q=80&w=800', category: 'Color', title: 'Platinum Edge', stylist: 'Marcus Thorne' },
  { id: '11', url: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&q=80&w=800', category: 'Hair', title: 'Hollywood Waves', stylist: 'Elena Vance' },
  { id: '12', url: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&q=80&w=800', category: 'Skin', title: 'Glow Treatment', stylist: 'Sofia Chen' }
];
