export interface Service {
  id: string;
  name: string;
  description: string;
  price: string;
  duration: string;
  category: 'Hair' | 'Color' | 'Nails' | 'Skin' | 'Bridal' | 'Packages';
  image: string;
}

export interface Stylist {
  id: string;
  name: string;
  role: string;
  bio: string;
  specialties: string[];
  experience: string;
  rating: number;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  service: string;
  text: string;
  rating: number;
  avatar: string;
}

export interface GalleryItem {
  id: string;
  url: string;
  category: 'Hair' | 'Color' | 'Nails' | 'Bridal' | 'Interior' | 'Skin';
  title: string;
  stylist: string;
}
