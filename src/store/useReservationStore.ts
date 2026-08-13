import { create } from 'zustand';
import { B2BReservationData, buildWhatsAppReservationUrl } from '@/utils/formatters';

interface ReservationState extends B2BReservationData {
  errors: Record<string, string>;
  isSubmitting: boolean;
  setField: <K extends keyof B2BReservationData>(field: K, value: B2BReservationData[K]) => void;
  validateForm: () => boolean;
  getFormattedWhatsAppUrl: (targetPhone?: string) => string;
  resetForm: () => void;
}

const initialValues: B2BReservationData = {
  namaInstansi: '',
  tanggalKedatangan: '',
  waktuKedatangan: '11:30',
  jumlahRombongan: 15,
  opsiParkir: 'bus_besar',
  catatanKhusus: '',
};

export const useReservationStore = create<ReservationState>((set, get) => ({
  ...initialValues,
  errors: {},
  isSubmitting: false,

  setField: (field, value) => {
    set((state) => ({
      [field]: value,
      errors: { ...state.errors, [field]: '' },
    }));
  },

  validateForm: () => {
    const { namaInstansi, tanggalKedatangan, jumlahRombongan } = get();
    const newErrors: Record<string, string> = {};

    if (!namaInstansi.trim()) {
      newErrors.namaInstansi = 'Nama instansi atau travel agent wajib diisi';
    }
    if (!tanggalKedatangan) {
      newErrors.tanggalKedatangan = 'Tanggal kedatangan wajib dipilih';
    }
    if (jumlahRombongan < 10) {
      newErrors.jumlahRombongan = 'Jumlah rombongan minimal 10 orang';
    }

    set({ errors: newErrors });
    return Object.keys(newErrors).length === 0;
  },

  getFormattedWhatsAppUrl: (targetPhone = '6285221205070') => {
    const state = get();
    return buildWhatsAppReservationUrl(state, targetPhone);
  },

  resetForm: () => {
    set({ ...initialValues, errors: {} });
  },
}));
