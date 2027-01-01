import { apiSlice } from "../../app/api/apiSlice"
import type { BacExam, BacOverview, BacSubject } from "./types"

/**
 * Banque de sujets de bac. La liste (sans énoncés) se lit avec tout compte connecté ; un sujet complet est
 * réservé aux ayants droit (402 sinon) et compte dans la limite de lecture : gardé une heure en cache.
 */
export const bacApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getBacOverview: builder.query<BacOverview, void>({
      query: () => "/bac/subjects",
      // Un achat ou un abonnement (inscriptions) change l'accès
      providesTags: [
        { type: "Bac", id: "LIST" },
        { type: "Enrollment", id: "LIST" },
      ],
    }),

    getBacSubject: builder.query<BacSubject, string>({
      query: (id) => `/bac/subjects/${id}`,
      keepUnusedDataFor: 3600,
    }),

    getBacExam: builder.query<{ exam: BacExam | null }, string>({
      query: (id) => `/bac/subjects/${id}/exam`,
      providesTags: (_r, _e, id) => [{ type: "Bac", id }],
    }),

    startBacExam: builder.mutation<BacExam, string>({
      query: (id) => ({ url: `/bac/subjects/${id}/exam`, method: "POST" }),
      invalidatesTags: (_r, _e, id) => [{ type: "Bac", id }, { type: "Bac", id: "LIST" }],
    }),

    // « J'ai fini » : arrête le chronomètre avant l'auto-correction
    endBacExam: builder.mutation<BacExam, string>({
      query: (id) => ({ url: `/bac/subjects/${id}/exam/end`, method: "POST" }),
      invalidatesTags: (_r, _e, id) => [{ type: "Bac", id }],
    }),

    finishBacExam: builder.mutation<BacExam, { id: string; scores: Record<string, number> }>({
      // Liste (question, points) et non un objet : les clés « 2.A.1 » seraient réécrites par la conversion camelCase/snake_case
      query: ({ id, scores }) => ({
        url: `/bac/subjects/${id}/exam/finish`,
        method: "POST",
        body: { scores: Object.entries(scores).map(([question, points]) => ({ question, points })) },
      }),
      invalidatesTags: (_r, _e, { id }) => [{ type: "Bac", id }, { type: "Bac", id: "LIST" }],
    }),

    abandonBacExam: builder.mutation<void, string>({
      query: (id) => ({ url: `/bac/subjects/${id}/exam`, method: "DELETE" }),
      invalidatesTags: (_r, _e, id) => [{ type: "Bac", id }, { type: "Bac", id: "LIST" }],
    }),
  }),
})

export const {
  useGetBacOverviewQuery,
  useGetBacSubjectQuery,
  useGetBacExamQuery,
  useStartBacExamMutation,
  useEndBacExamMutation,
  useFinishBacExamMutation,
  useAbandonBacExamMutation,
} = bacApi
