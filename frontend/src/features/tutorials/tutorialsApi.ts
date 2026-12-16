import { apiSlice } from "../../app/api/apiSlice"
import type { GuideContent } from "./Guided/types"

/**
 * Exercices guidés d'un chapitre, servis aux seuls comptes connectés (et comptés dans la limite de lecture
 * par compte). Gardés en cache une heure : revenir sur un chapitre ne consomme pas de lecture.
 */
export const tutorialsApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getGuide: builder.query<GuideContent, string>({
      query: (path) => `/tutorials/guided/${path}`,
      keepUnusedDataFor: 3600,
    }),
  }),
})

export const { useGetGuideQuery } = tutorialsApi
