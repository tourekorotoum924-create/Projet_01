import { apiSlice } from "../../app/api/apiSlice"
import type { DonneesBrouillon } from "../../components/brouillon"
import type { DraftSaved, DraftStudent, ServerDraft } from "./types"

/** Arrondit les coordonnées (0,1 unité) : environ 2 fois moins de données à envoyer. */
export const alleger = (d: DonneesBrouillon): DonneesBrouillon => ({
  ...d,
  elements: d.elements.map((el) =>
    el.type === "trait"
      ? {
          ...el,
          points: el.points.map(
            ([x, y, p]) =>
              [Math.round(x * 10) / 10, Math.round(y * 10) / 10, Math.round(p * 100) / 100] as [
                number,
                number,
                number,
              ]
          ),
        }
      : { ...el, x: Math.round(el.x * 10) / 10, y: Math.round(el.y * 10) / 10 }
  ),
})

export const draftsApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    // Élève : ses brouillons en cours pour un quiz (un par question)
    getMyQuizDrafts: builder.query<ServerDraft[], string>({
      query: (quizId) => `/drafts/quizzes/${quizId}/me`,
      providesTags: (_result, _error, quizId) => [{ type: "Draft", id: `ME-${quizId}` }],
    }),

    // Élève : enregistre le brouillon d'une question. Pas d'invalidation : le brouillon
    // affiché est déjà à jour, le recharger effacerait l'historique « annuler ».
    saveDraft: builder.mutation<DraftSaved, { quizId: string; questionId: string; data: DonneesBrouillon }>({
      query: ({ questionId, data }) => ({
        url: `/drafts/questions/${questionId}`,
        method: "PUT",
        body: alleger(data),
      }),
      // On met la liste en cache à jour à la main : si le quiz est réaffiché (nouvelle tentative),
      // il repart du dernier brouillon envoyé, sans nouvelle requête.
      async onQueryStarted({ quizId, questionId, data }, { dispatch, queryFulfilled }) {
        try {
          const { data: saved } = await queryFulfilled
          dispatch(
            draftsApi.util.updateQueryData("getMyQuizDrafts", quizId, (list) => {
              const index = list.findIndex((d) => d.questionId === questionId)
              if (!saved.updatedAt) {
                if (index >= 0) list.splice(index, 1)
                return
              }
              const entry = { questionId, quizId, data: alleger(data), updatedAt: saved.updatedAt }
              if (index >= 0) list[index] = entry
              else list.push(entry)
            })
          )
        } catch {
          /* l'erreur est gérée par l'appelant */
        }
      },
    }),

    // Enseignant : élèves ayant un brouillon sur ce quiz
    getDraftStudents: builder.query<DraftStudent[], string>({
      query: (quizId) => `/drafts/quizzes/${quizId}/students`,
      providesTags: (_result, _error, quizId) => [{ type: "Draft", id: `QUIZ-${quizId}` }],
    }),

    // Enseignant : brouillons en cours et copies figées d'un élève
    getStudentDrafts: builder.query<ServerDraft[], { quizId: string; userId: string }>({
      query: ({ quizId, userId }) => `/drafts/quizzes/${quizId}/students/${userId}`,
      providesTags: (_result, _error, { quizId, userId }) => [{ type: "Draft", id: `QUIZ-${quizId}-${userId}` }],
    }),
  }),
})

export const {
  useGetMyQuizDraftsQuery,
  useSaveDraftMutation,
  useGetDraftStudentsQuery,
  useGetStudentDraftsQuery,
} = draftsApi
