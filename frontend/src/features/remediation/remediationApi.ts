import { apiSlice } from "../../app/api/apiSlice"
import type { PracticeResult, RemediationDetail, RemediationOverview } from "./types"

const LIST = { type: "Remediation" as const, id: "LIST" }

export const remediationApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getRemediation: builder.query<RemediationOverview, void>({
      query: () => "/remediation/",
      providesTags: [LIST],
    }),

    getRemediationChapter: builder.query<RemediationDetail, string>({
      query: (chapterId) => `/remediation/${chapterId}`,
      providesTags: [LIST],
    }),

    markRemediationStep: builder.mutation<RemediationDetail, { chapterId: string; step: "lesson" | "tutorial" }>({
      query: ({ chapterId, step }) => ({ url: `/remediation/${chapterId}/steps/${step}`, method: "POST" }),
      invalidatesTags: [LIST],
    }),

    // Entraînement sans note : la réponse est vérifiée par le serveur, une question à la fois
    checkPractice: builder.mutation<PracticeResult, { chapterId: string; questionId: string; answer: string }>({
      query: ({ chapterId, ...body }) => ({ url: `/remediation/${chapterId}/practice`, method: "POST", body }),
      invalidatesTags: (result) => (result?.correct ? [LIST] : []),
    }),
  }),
})

export const {
  useGetRemediationQuery,
  useGetRemediationChapterQuery,
  useMarkRemediationStepMutation,
  useCheckPracticeMutation,
} = remediationApi
