import { apiSlice } from "../../app/api/apiSlice"
import { invalidatesList } from "../../app/api/tags"
import type { AttemptStart, QuizResult, QuizStatus, SubmitAttemptDto } from "./types"

export const attemptsApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    // État de l'élève sur le quiz. Rattaché à la remédiation : un envoi ou un entraînement réussi le recalcule
    getQuizStatus: builder.query<QuizStatus, { quizId: string; enrollmentId: string }>({
      query: ({ quizId, enrollmentId }) => ({
        url: `/attempts/${quizId}/status`,
        params: { enrollment_id: enrollmentId },
      }),
      providesTags: [{ type: "Remediation" as const, id: "LIST" }],
    }),

    // Quiz chronométré : à appeler avant de répondre. Appeler deux fois reprend la tentative en cours.
    startAttempt: builder.mutation<AttemptStart, { quizId: string; enrollmentId: string }>({
      query: ({ quizId, enrollmentId }) => ({
        url: `/attempts/${quizId}/start`,
        method: "POST",
        params: { enrollment_id: enrollmentId },
      }),
    }),

    // POST /attempts/{quiz_id}/submit?enrollment_id=...
    // L'utilisateur est identifié par le cookie, jamais par un paramètre.
    submitAttempt: builder.mutation<QuizResult, SubmitAttemptDto>({
      query: ({ quizId, enrollmentId, answers }) => ({
        url: `/attempts/${quizId}/submit`,
        method: "POST",
        params: { enrollment_id: enrollmentId },
        body: { answers },
      }),
      // Réussir un quiz peut faire avancer l'inscription et délivrer un certificat
      invalidatesTags: [
        ...invalidatesList("Enrollment"),
        ...invalidatesList("Certificate"),
        { type: "Gamification" as const, id: "ME" },
        // Un quiz raté ouvre un parcours de remédiation ; un quiz réussi peut en clore un
        { type: "Remediation" as const, id: "LIST" },
      ],
    }),
  }),
})

export const { useGetQuizStatusQuery, useStartAttemptMutation, useSubmitAttemptMutation } = attemptsApi
