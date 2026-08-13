export interface ContactNode {
  id: string;
  name: string;
  role: string;
  phone: string;
  rawPhone: string;
  description: string;
  isPrimary?: boolean;
}

export const CONTACT_NODES: ContactNode[] = [
  {
    id: 'b2b-reservation',
    name: 'Portal Reservasi Bus & Rombongan',
    role: 'Khusus Travel Agent / Bus Pariwisata',
    phone: '0852-2120-5070',
    rawPhone: '6285221205070',
    description: 'Prioritas pemesanan tempat, manajemen parkir bus besar, dan paket menu rombongan.',
    isPrimary: true,
  },
  {
    id: 'customer-relations',
    name: 'Customer Relations Desk',
    role: 'Info Kapasitas & Jam Operasional',
    phone: '0823-2046-4528',
    rawPhone: '6282320464528',
    description: 'Informasi ketersediaan meja jam sibuk, event, dan koordinasi rombongan sedang.',
  },
  {
    id: 'takeaway-order',
    name: 'Direct Order & Takeaway',
    role: 'Pesanan Langsung / Bawa Pulang',
    phone: '0811-209-912',
    rawPhone: '62811209912',
    description: 'Pemesanan kuah kaldu terpisah dan paket siap santap tanpa antre.',
  },
  {
    id: 'general-inquiry',
    name: 'Kemitraan & General Enquiries',
    role: 'Sponsorship & Kerjasama Tourism',
    phone: '0811-2131-9307',
    rawPhone: '6281121319307',
    description: 'Pertanyaan seputar kemitraan agen perjalanan wisata dan event khusus.',
  },
];
