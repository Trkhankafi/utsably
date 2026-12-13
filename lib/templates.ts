export type WeddingTemplate = {
  slug: string;
  number: string;
  name: string;
  bengaliName: string;
  subtitle: string;
  palette: string[];
  category: string;
  premium: boolean;
  description: string;
  style: 'royal' | 'blue' | 'floral' | 'heritage' | 'emerald' | 'lavender';
};

export const weddingTemplates: WeddingTemplate[] = [
  {
    slug: 'royal-elegance', number: '01', name: 'Royal Elegance', bengaliName: 'রাজকীয় আভিজাত্য',
    subtitle: 'Burgundy · Blush · Champagne', palette: ['#4A172B', '#E8C7C5', '#D6B779'],
    category: 'Ornamental', premium: true, style: 'royal',
    description: 'An ornate, romantic composition with blush paper, deep burgundy details and a graceful lily arrangement.'
  },
  {
    slug: 'blue-serenity', number: '02', name: 'Blue Serenity', bengaliName: 'নীল প্রশান্তি',
    subtitle: 'Powder Blue · Ivory · Silver', palette: ['#B9D0E1', '#F8F6F0', '#A9ADB7'],
    category: 'Minimal Luxury', premium: true, style: 'blue',
    description: 'A calm, contemporary invitation with powder-blue layers, silver botanical details and a delicate tassel.'
  },
  {
    slug: 'floral-romance', number: '03', name: 'Floral Romance', bengaliName: 'ফুলেল ভালোবাসা',
    subtitle: 'Wine · Ivory · Soft Pink', palette: ['#651E35', '#F7F0E7', '#DDA7A7'],
    category: 'Botanical', premium: false, style: 'floral',
    description: 'A pocket-style invitation with a soft ribbon, botanical accents and a romantic white-lily detail.'
  },
  {
    slug: 'royal-heritage', number: '04', name: 'Royal Heritage', bengaliName: 'ঐতিহ্যের ছোঁয়া',
    subtitle: 'Deep Burgundy · Antique Gold', palette: ['#381522', '#C6A15C', '#F2E6D1'],
    category: 'Traditional Luxury', premium: true, style: 'heritage',
    description: 'A celebration of timeless craftsmanship, framed in antique gold with a seal-inspired centrepiece.'
  },
  {
    slug: 'emerald-luxe', number: '05', name: 'Emerald Luxe', bengaliName: 'এমেরাল্ড আভিজাত্য',
    subtitle: 'Emerald · Gold · Ivory', palette: ['#123D32', '#C9A75E', '#F6F0E4'],
    category: 'Modern Royal', premium: true, style: 'emerald',
    description: 'A rich emerald invitation with botanical linework, gold accents and elegant white lilies.'
  },
  {
    slug: 'lavender-dreams', number: '06', name: 'Lavender Dreams', bengaliName: 'ল্যাভেন্ডার স্বপ্ন',
    subtitle: 'Lavender · Ivory · Soft Purple', palette: ['#A99ABF', '#FAF5EC', '#766184'],
    category: 'Romantic Floral', premium: false, style: 'lavender',
    description: 'A gentle floral design with lavender tones, ivory paper, soft petals and a satin-inspired bow.'
  }
];

export function getTemplate(slug: string) {
  return weddingTemplates.find((template) => template.slug === slug);
}
