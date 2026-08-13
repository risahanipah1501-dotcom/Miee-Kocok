'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from '@/components/molecules/SectionHeader';
import { Input } from '@/components/atoms/Input';
import { RadioGroup } from '@/components/atoms/RadioGroup';
import { Button } from '@/components/atoms/Button';
import { useReservationStore } from '@/store/useReservationStore';
import { Bus, Calendar, Clock, Users, Send, ShieldCheck, CheckCircle, Info } from 'lucide-react';
import { CONTACT_NODES } from '@/data/contactNodes';

export const B2BReservationSection: React.FC = () => {
  const {
    namaInstansi,
    tanggalKedatangan,
    waktuKedatangan,
    jumlahRombongan,
    opsiParkir,
    catatanKhusus,
    errors,
    setField,
    validateForm,
    getFormattedWhatsAppUrl,
  } = useReservationStore();

  const primaryContact = CONTACT_NODES[0]; // B2B direct WhatsApp node

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      const url = getFormattedWhatsAppUrl(primaryContact.rawPhone);
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <section id="reservation" className="py-24 md:py-32 bg-broth-950 text-white relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-heritage-crimson/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-heritage-gold/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge="Direct-to-Consumer B2B Portal"
          title="Portal Reservasi Rombongan Wisata & Travel Agent"
          subtitle="Amankan slot kapasitas area makan, manajemen alokasi parkir bus pariwisata besar, dan koordinasi penyajian serentak tanpa potongan komisi aplikasi pihak ketiga."
          align="center"
          theme="dark"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: B2B Benefits & Direct Contact Info */}
          <div className="lg:col-span-5 space-y-8">
            <div className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md space-y-6">
              <h3 className="font-serif font-bold text-2xl text-heritage-gold">
                Keuntungan Reservasi Langsung (B2B Priority)
              </h3>

              <ul className="space-y-4 font-sans text-sm text-stone-300">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-heritage-gold flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block">Jaminan Slot Area Makan Meja Bersama</strong>
                    Kapasitas hingga 150+ orang disiapkan sebelum bus rombongan tiba di lokasi.
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-heritage-gold flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block">Prioritas Parkir Bus Pariwisata Besar</strong>
                    Koordinasi juru parkir khusus untuk kemudahan drop-off dan parking bus 50+ seater.
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-heritage-gold flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block">Penyajian Teatrikal Serentak</strong>
                    Hidangan mie kocok siap santap dalam kondisi kaldu membara tepat saat rombongan duduk.
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-heritage-gold flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block">Faktur & Nota Resmi untuk Travel Agent</strong>
                    Transparansi penuh invoice tanpa biaya tersembunyi.
                  </div>
                </li>
              </ul>
            </div>

            {/* Direct Officer Contact Card */}
            <div className="p-6 rounded-2xl bg-heritage-crimson/10 border border-heritage-crimson/30 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-heritage-crimson flex items-center justify-center text-white flex-shrink-0 shadow-lg">
                <Bus className="w-6 h-6" />
              </div>
              <div className="space-y-0.5 font-sans">
                <p className="text-xs font-bold text-heritage-gold uppercase tracking-wider">
                  Contact Person Reservasi Bus:
                </p>
                <p className="text-sm font-bold text-white">{primaryContact.name} ({primaryContact.phone})</p>
                <p className="text-xs text-stone-300">Siap melayani koordinasi jadwal biro perjalanan wisata.</p>
              </div>
            </div>
          </div>

          {/* Right Column: Sleek High-Contrast Form Container */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-heritage-cream text-broth-950 p-8 sm:p-10 rounded-3xl shadow-2xl border border-amber-900/30 relative"
            >
              <div className="border-b border-stone-200 pb-6 mb-8 space-y-1">
                <h3 className="font-serif font-bold text-2xl text-broth-950">
                  Formulir Reservasi Rombongan Wisata
                </h3>
                <p className="font-sans text-xs text-stone-600">
                  Isi data di bawah ini. Sistem akan otomatis format pesan WhatsApp resmi ke petugas kami.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Nama Instansi / Travel Agent */}
                <Input
                  label="1. Nama Instansi / Travel Agent / Rombongan"
                  placeholder="Contoh: Pahala Kencana Tour / Keluarga Besar Pak Budi"
                  value={namaInstansi}
                  onChange={(e) => setField('namaInstansi', e.target.value)}
                  error={errors.namaInstansi}
                />

                {/* Grid Tanggal & Waktu */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    label="2. Tanggal Kedatangan"
                    type="date"
                    value={tanggalKedatangan}
                    onChange={(e) => setField('tanggalKedatangan', e.target.value)}
                    error={errors.tanggalKedatangan}
                  />

                  <Input
                    label="3. Estimasi Waktu (WIB)"
                    type="time"
                    value={waktuKedatangan}
                    onChange={(e) => setField('waktuKedatangan', e.target.value)}
                    error={errors.waktuKedatangan}
                  />
                </div>

                {/* Jumlah Rombongan (Min 10) */}
                <Input
                  label="4. Jumlah Peserta Rombongan (Orang - Min 10 pax)"
                  type="number"
                  min={10}
                  value={jumlahRombongan}
                  onChange={(e) => setField('jumlahRombongan', parseInt(e.target.value) || 10)}
                  error={errors.jumlahRombongan}
                  helperText="Kapasitas minimum reservasi khusus rombongan adalah 10 orang."
                />

                {/* Opsi Parkir Bus */}
                <RadioGroup
                  label="5. Opsi Kendaraan & Parkir"
                  value={opsiParkir}
                  onChange={(val) => setField('opsiParkir', val)}
                  options={[
                    {
                      value: 'bus_besar',
                      label: 'Perlu Parkir Bus Besar',
                      sublabel: 'Bus Pariwisata (40 - 59 Seats)',
                      icon: 'bus',
                    },
                    {
                      value: 'kendaraan_pribadi',
                      label: 'Kendaraan Pribadi / Elf',
                      sublabel: 'Minibus / HiAce / Mobil Pribadi',
                      icon: 'car',
                    },
                  ]}
                />

                {/* Catatan Khusus */}
                <div className="w-full space-y-1.5 font-sans relative group">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-broth-800">
                    6. Catatan Khusus / Permintaan Tambahan (Opsional)
                  </label>
                  <div className="relative">
                    <textarea
                      rows={3}
                      placeholder="Contoh: Minta meja area semi-outdoor, 10 porsi tanpa tauge, dll."
                      value={catatanKhusus}
                      onChange={(e) => setField('catatanKhusus', e.target.value)}
                      className="w-full px-4 py-3 bg-white/70 border border-stone-300 rounded-lg text-broth-950 placeholder-stone-400 font-medium text-sm transition-all duration-300 outline-none focus:bg-white focus:shadow-md"
                    />
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[2.5px] w-0 bg-heritage-crimson transition-all duration-500 ease-cinematic-expo group-focus-within:w-full rounded-b-lg" />
                  </div>
                </div>

                {/* Submit Action Button */}
                <div className="pt-4">
                  <Button
                    variant="whatsapp"
                    size="lg"
                    type="submit"
                    className="w-full text-base py-4"
                    icon={<Send className="w-5 h-5" />}
                  >
                    Kirim Reservasi via WhatsApp Resmi
                  </Button>
                  <p className="text-[11px] text-center text-stone-500 mt-3 font-sans">
                    🔒 Terhubung langsung ke WhatsApp Manager Reservasi ({primaryContact.phone}). Tanpa biaya perantara.
                  </p>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
