// store/propertyStore.js
import { create } from "zustand";
import {
  propertyHeader,
  propertyOverview,
  ownerDetails,
  societyReviews,
  recommendations,
} from "../data/details";

export const usePropertyStore = create((set) => ({
  header: {},
  overview: {},
  owner: {},
  reviews: {},
  recommendations: [],

  fetchPropertyData: () =>
    set({
      header: propertyHeader,
      overview: propertyOverview,
      owner: ownerDetails,
      reviews: societyReviews,
      recommendations: recommendations,
    }),
}));
