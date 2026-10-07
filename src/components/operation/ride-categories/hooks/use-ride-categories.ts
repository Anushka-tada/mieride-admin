// src/components/operation/ride-categories/hooks/use-ride-categories.ts
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import {
  fetchRideCategories,
  fetchRideTypes,
  updateServiceStatus,
  updateRideStatus,
} from '../apis/ride-categories.api';
import type { RideItem, StatusUpdatePayload } from '@/types/ride-categories.types';


const QUERY_KEYS = {
  categories: ['ride-categories'] as const,
  types: ['ride-types'] as const,
};

export function useRideCategories() {
  return useQuery({
    queryKey: QUERY_KEYS.categories,
    queryFn: ({ signal }) => fetchRideCategories(signal),
  });
}

export function useRideTypes() {
  return useQuery({
    queryKey: QUERY_KEYS.types,
    queryFn: ({ signal }) => fetchRideTypes(signal),
  });
}


export function useUpdateRideStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      item,
      payload,
      isCategory, 
    }: {
      item: RideItem;
      payload: StatusUpdatePayload;
      isCategory: boolean;
    }) => {
      if (isCategory) {
        return updateServiceStatus(item.id, payload);
      }
      return updateRideStatus(item.id, payload);
    },
    onSuccess: (_,) => {
     
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.categories });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.types });
    },
  });
}