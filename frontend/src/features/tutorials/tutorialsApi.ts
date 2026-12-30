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

    // Progression de l'élève dans le chapitre, par exercice (reprise après un rechargement)
    getGuidedProgress: builder.query<Record<string, GuidedProblemProgress>, string>({
      query: (path) => `/tutorials/guided-progress/${path}`,
    }),

    saveGuidedProgress: builder.mutation<
      { tracked: boolean; lessonsCompleted?: string[] } & Partial<GuidedProblemProgress>,
      { path: string; problemId: string; stepsDone: number; shown: number }
    >({
      query: ({ path, problemId, stepsDone, shown }) => ({
        url: "/tutorials/guided-progress",
        method: "POST",
        body: { path, problemId, stepsDone, shown },
      }),
      // Un exercice qui termine une leçon la valide au serveur : progression et points sont à relire
      invalidatesTags: (result) =>
        result?.lessonsCompleted?.length
          ? [{ type: "Enrollment" as const, id: "LIST" }, { type: "Gamification" as const, id: "ME" }]
          : [],
      // Sinon pas d'invalidation : l'écran sait déjà où en est l'élève ; on met juste le cache à jour
      async onQueryStarted({ path, problemId }, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled
          if (!data.tracked) return
          dispatch(
            tutorialsApi.util.updateQueryData("getGuidedProgress", path, (draft) => {
              draft[problemId] = {
                stepsDone: data.stepsDone ?? 0,
                totalSteps: data.totalSteps ?? 0,
                completed: Boolean(data.completed),
              }
            })
          )
        } catch {
          // Hors ligne : la progression n'est pas enregistrée, l'exercice continue normalement
        }
      },
    }),
  }),
})

export interface GuidedProblemProgress {
  stepsDone: number
  totalSteps: number
  completed: boolean
}

export const { useGetGuideQuery, useGetGuidedProgressQuery, useSaveGuidedProgressMutation } = tutorialsApi
