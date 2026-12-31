export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductRecord {
  slug: string;
  name: string;
  category: string;
  brand: string;
  image: string;
  gallery: string[];
  description: string;
  detailedDescription: string;
  specs: ProductSpec[];
  highlights: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  categorySlug: string;
  date: string;
  author: string;
  readTime: string;
  image: string;
  excerpt: string;
  content: string[];
}

export interface CityFAQ {
  q: string;
  a: string;
}

export interface CityInfo {
  slug: string;
  name: string;
  state: string;
  title: string;
  metaDescription: string;
  heroSubtitle: string;
  localCopy: string;
  faqs: CityFAQ[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Projects' | 'Products' | 'Engineering' | 'Videos';
  type: 'image' | 'video';
  src: string;
  poster?: string;
}

export interface NavLinkItem {
  name: string;
  href: string;
}
