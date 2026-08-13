export interface MenuItem {
  id: string;
  name: string;
  category: 'makanan' | 'ekstra' | 'minuman';
  price: number;
  description: string;
  image: string;
  isPopular?: boolean;
  isSpecialty?: boolean;
  tags: string[];
}

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'mk-sumsum-spesial',
    name: 'Mie Kocok Spesial Sumsum Kaki Sapi',
    category: 'makanan',
    price: 47000,
    description: 'Sajian signature legendaris dengan ekstra tulang kaki sapi utuh berisi sumsum gurih melimpah, irisan kikil tender, mie kuning, tauge segar & kaldu rempah hangat.',
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&q=80&w=800',
    isPopular: true,
    isSpecialty: true,
    tags: ['Best Seller', 'Signature', 'Sumsum Utuh'],
  },
  {
    id: 'mk-kikil-sumsum',
    name: 'Mie Kocok Spesial Kikil + Sumsum',
    category: 'makanan',
    price: 45000,
    description: 'Kombinasi melimpah irisan kikil sapi empuk dan potongan tulang sumsum gurih dalam kuah kaldu rempah resep rahasia sejak era 90-an.',
    image: 'https://images.unsplash.com/photo-1612927601601-6638404737ce?auto=format&fit=crop&q=80&w=800',
    isPopular: true,
    tags: ['Favorit Wisatawan', 'Kikil & Sumsum'],
  },
  {
    id: 'mk-biasa',
    name: 'Mie Kocok Original Mang Dadeng',
    category: 'makanan',
    price: 38000,
    description: 'Mie kocok klasik dengan irisan kikil sapi lembut pilihan, tauge renyah, taburan daun bawang, bawang goreng mas, dan kucuran jeruk nipis segar.',
    image: 'https://images.unsplash.com/photo-1591814468924-caf88d1232e1?auto=format&fit=crop&q=80&w=800',
    tags: ['Resep Otentik', 'Klasik Bandung'],
  },
  {
    id: 'ekstra-kikil',
    name: 'Porsi Ekstra Kikil Sapi Soft-Boiled',
    category: 'ekstra',
    price: 25000,
    description: 'Porsi tambahan kikil sapi olahan khusus yang dimasak perlahan 6 jam hingga menghasilkan tekstur kenyal dan meleleh di mulut.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800',
    tags: ['Toping Favorit', 'Extra Portions'],
  },
  {
    id: 'es-campur-heritage',
    name: 'Es Campur Heritage Mang Dadeng',
    category: 'minuman',
    price: 15000,
    description: 'Pencuci mulut es campur khas Sunda berisi alpukat mentega, nangka, cincau hitam, kelapa muda, krimer manis, dan sirup gula merah asli.',
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&q=80&w=800',
    isPopular: true,
    tags: ['Pencuci Mulut', 'Dingin Segar'],
  },
  {
    id: 'es-jeruk-peras',
    name: 'Es Jeruk Peras Murni',
    category: 'minuman',
    price: 10000,
    description: 'Perasan jeruk segar asli tanpa pemanis buatan, penetral rasa gurih kaldu yang sempurna.',
    image: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&q=80&w=800',
    tags: ['100% Jeruk Asli', 'Segar'],
  },
  {
    id: 'es-teh-manis',
    name: 'Es Teh Manis Aroma Melati',
    category: 'minuman',
    price: 5000,
    description: 'Seduhan teh melati tradisional dengan gula batu organik hangat atau dingin.',
    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&q=80&w=800',
    tags: ['Segar', 'Klasik'],
  },
  {
    id: 'kerupuk-emping',
    name: 'Pelengkap Kerupuk Palembang & Emping',
    category: 'ekstra',
    price: 5000,
    description: 'Kerupuk ikan tenggiri Palembang renyah dan emping melinjo sangrai penyempurna santapan mie kocok.',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&q=80&w=800',
    tags: ['Pelengkap Crispy'],
  },
];
