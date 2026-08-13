import { create } from 'zustand';
import { ContactNode, CONTACT_NODES } from '@/data/contactNodes';

interface WhatsAppModalState {
  isOpen: boolean;
  selectedNode: ContactNode;
  customNote: string;
  openModal: (node?: ContactNode) => void;
  closeModal: () => void;
  setSelectedNode: (node: ContactNode) => void;
  setCustomNote: (note: string) => void;
}

export const useWhatsAppModalStore = create<WhatsAppModalState>((set) => ({
  isOpen: false,
  selectedNode: CONTACT_NODES[0],
  customNote: '',

  openModal: (node) =>
    set({
      isOpen: true,
      selectedNode: node || CONTACT_NODES[0],
    }),

  closeModal: () => set({ isOpen: false, customNote: '' }),

  setSelectedNode: (node) => set({ selectedNode: node }),

  setCustomNote: (note) => set({ customNote: note }),
}));
