import { create } from "zustand";

import { properties } from "../data/properties";
import { projects } from "../data/project";

export const useHomeStore = create((set) => ({
  properties: [],
  projects: [],

  fetchListings: () => {
    set({ properties, projects });
  },

  togglePropertyLike: (id) =>
    set((state) => ({
      properties: state.properties.map((p) =>
        p.id === id ? { ...p, liked: !p.liked } : p
      ),
    })),

  toggleProjectLike: (id) =>
    set((state) => ({
      projects: state.projects.map((p) =>
        p.id === id ? { ...p, liked: !p.liked } : p
      ),
    })),
}));
