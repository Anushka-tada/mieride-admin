
// src/components/operation/service-areas/corridor-form/corridor-cities-list.tsx
import { Minus, Plus } from 'lucide-react';

import { Button } from '@/components/common/ui/button';
import type { CorridorFormCity } from '@/types/service-areas.types';

import { CorridorCityRow } from './corridor-city-row';
import { MIN_CITIES } from './corridor-form.config';

import { useState } from 'react';

interface Props {
  cities: CorridorFormCity[];
  onChange: (cities: CorridorFormCity[]) => void;
}

export function CorridorCitiesList({ cities, onChange }: Props) {

    const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === index) return;

    const next = [...cities];
    const item = next.splice(draggedIndex, 1)[0]!;
    next.splice(index, 0, item);
    
    onChange(next);
    setDraggedIndex(index);
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
  };

  const updateCity = (index: number, value: CorridorFormCity) => {
    const next = [...cities];
    next[index] = value;
    onChange(next);
  };

  const removeCity = (index: number) => {
    if (cities.length <= MIN_CITIES) return;
    onChange(cities.filter((_, i) => i !== index));
  };

  const addCity = () => {
    onChange([...cities, { id: null, name: '' }]);
  };

  const handleRemoveOrClear = (index: number) => {
    if (cities.length > MIN_CITIES) {
      removeCity(index);
    } else {
      updateCity(index, { id: null, name: '' });
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-[12px] font-semibold text-[#1C1C1C]">
          Corridor Cities
        </span>
        <div className="flex items-center gap-1">
          <Button
            type="button"
            onClick={() => removeCity(cities.length - 1)}
            disabled={cities.length <= MIN_CITIES}
            className="flex px-[2px] py-0 h-5 items-center justify-center rounded-full bg-[#E5E5E5] text-[#1C1C1C] hover:bg-[#E5E5E5] disabled:opacity-60"
          >
            <Minus className="size-3" />
          </Button>

          <span className="min-w-[24px] text-center text-[12px] font-semibold text-[#1C1C1C]">
            {String(cities.length).padStart(2, '0')}
          </span>

          <Button
            type="button"
            onClick={addCity}
            className="flex px-[2px] py-0 h-5 items-center justify-center rounded-full bg-[#E5E5E5] text-[#1C1C1C] hover:bg-[#E5E5E5]"
          >
            <Plus className="size-3" />
          </Button>
        </div>
      </div>

    
      <div>
        {cities.map((city, idx) => (
          <CorridorCityRow
            key={idx}
            index={idx}
            total={cities.length}
            value={city}
            onChange={(v) => updateCity(idx, v)}
            onRemove={() => handleRemoveOrClear(idx)}
            canRemove={cities.length > MIN_CITIES}
             onDragStart={(e) => handleDragStart(e, idx)}
            onDragOver={(e) => handleDragOver(e, idx)}
            onDragEnd={handleDragEnd}
            isDragging={draggedIndex === idx}
          />
        ))}
      </div>
    </div>
  );
}