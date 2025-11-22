import { create } from "zustand";
import { FiltersFactoryStore } from "./filters-factory-store.types";
import { normalizeObject } from "@utils";

export const createFilterFactoryStore = <T extends object>(
  initialState: T,
) => {
  return create<FiltersFactoryStore<T>>((set, _get) => ({
    filters: initialState,
    appliedFilters: {} as T,

    setFilters: (newFilters) => {
      set(state => ({
        filters: {
          ...state.filters,
          ...newFilters,
        },
      }));
    },

    applyFilters: () => {
      set(state => ({
        appliedFilters: normalizeObject(state.filters),
      }));
    },

    setAllFilters: (newFilters) => {
      set({ filters: newFilters, appliedFilters: newFilters });
    },

    resetFilters: (initialState) => {
      set({ filters: initialState, appliedFilters: initialState });
    },
  }));
};
