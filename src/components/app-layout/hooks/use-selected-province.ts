import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

interface SelectedProvinceState {
  provinceId: number | null;
  setProvinceId: (provinceId: number) => void;
}

/**
 * The province picked in the top bar, remembered in this browser. Nothing filters by it yet: no
 * endpoint the panel calls takes a province. Move this hook to src/hooks when a page starts reading it.
 */
export const useSelectedProvince = create<SelectedProvinceState>()(
  persist(
    (set) => ({
      provinceId: null,
      setProvinceId: (provinceId) => set({ provinceId }),
    }),
    { name: 'mieride-admin.province', storage: createJSONStorage(() => localStorage) },
  ),
);
