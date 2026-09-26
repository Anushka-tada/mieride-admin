import { useQuery } from '@tanstack/react-query';
import { Triangle } from 'lucide-react';

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/common/ui/select';

import { provincesQuery } from './apis/provinces.api';
import { useSelectedProvince } from './hooks/use-selected-province';

/** The top bar's province picker (GET /admin/provinces). Starts on Ontario. */
export function RegionSelect() {
  const { data: provinces = [], isPending, isError } = useQuery(provincesQuery());
  const provinceId = useSelectedProvince((state) => state.provinceId);
  const setProvinceId = useSelectedProvince((state) => state.setProvinceId);

  if (isError) return null;

  const selected =
    provinces.find((province) => province.id === provinceId) ??
    provinces.find((province) => province.name === 'Ontario') ??
    provinces[0];

  return (
    <Select
      value={selected ? String(selected.id) : ''}
      onValueChange={(value) => setProvinceId(Number(value))}
      disabled={isPending}
    >
      <SelectTrigger
        aria-label="Province"
        className="w-38 border-0 bg-chrome-deep font-semibold text-accent focus-visible:outline-2 focus-visible:outline-accent data-[placeholder]:text-accent/70"
        icon={<Triangle aria-hidden className="size-3 shrink-0 rotate-180 fill-accent text-accent" />}
      >
        <SelectValue placeholder="Province" />
      </SelectTrigger>
      <SelectContent>
        {provinces.map((province) => (
          <SelectItem key={province.id} value={String(province.id)}>
            {province.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
