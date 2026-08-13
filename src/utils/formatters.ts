export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export interface B2BReservationData {
  namaInstansi: string;
  tanggalKedatangan: string;
  waktuKedatangan: string;
  jumlahRombongan: number;
  opsiParkir: 'bus_besar' | 'kendaraan_pribadi';
  catatanKhusus?: string;
}

export function buildWhatsAppReservationUrl(
  data: B2BReservationData,
  rawPhone: string = '6285221205070'
): string {
  const parkirText =
    data.opsiParkir === 'bus_besar'
      ? 'Perlu Slot Parkir Bus Pariwisata Besar'
      : 'Menggunakan Kendaraan Pribadi / Minibus';

  const message = `*HALO MIE KOCOK MANG DADENG - RESERVASI ROMBONGAN B2B*

Berikut rincian pengajuan reservasi rombongan kami:
📌 *Nama Instansi / Travel Agent:* ${data.namaInstansi || '-'}
📅 *Tanggal Kedatangan:* ${data.tanggalKedatangan || '-'}
⏰ *Waktu Kedatangan:* ${data.waktuKedatangan || '-'} WIB
👥 *Jumlah Rombongan:* ${data.jumlahRombongan} Orang (Min. 10 pax)
🚌 *Opsi Kendaraan & Parkir:* ${parkirText}
📝 *Catatan Khusus:* ${data.catatanKhusus || 'Tidak ada'}

Mohon konfirmasi ketersediaan tempat dan alokasi meja untuk kedatangan kami. Terima kasih!`;

  return `https://wa.me/${rawPhone}?text=${encodeURIComponent(message)}`;
}

export function buildDirectWhatsAppUrl(
  rawPhone: string,
  customContext?: string
): string {
  const text = customContext
    ? customContext
    : 'Halo Mie Kocok Mang Dadeng, saya ingin menanyakan info seputar menu dan kunjungan.';
  return `https://wa.me/${rawPhone}?text=${encodeURIComponent(text)}`;
}
