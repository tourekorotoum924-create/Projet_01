import { apiSlice } from "../../app/api/apiSlice"
import { invalidatesList, providesList } from "../../app/api/tags"
import type { CourseResume, Enrollment } from "./types"

export const enrollmentsApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    // Route à créer côté backend : l'utilisateur vient du token
    getMyEnrollments: builder.query<Enrollment[], void>({
      query: () => "/enrollments/me",
      providesTags: (result) => providesList(result, "Enrollment"),
    }),

    // Le corps ne contient que courseId : userId est pris dans le token par le backend
    // Pour chaque cours suivi : prochaine leçon à valider, leçons et chapitres terminés
    getResume: builder.query<CourseResume[], void>({
      query: () => "/progress/resume",
      providesTags: invalidatesList("Enrollment"),
    }),

    // Cours payant : la licence de l'école le couvre-t-elle ? (inscription sans paiement)
    getCourseLicence: builder.query<{ covered: boolean }, string>({
      query: (courseId) => `/enrollments/licence/${courseId}`,
      providesTags: invalidatesList("Enrollment"),
    }),

    enroll: builder.mutation<Enrollment, { courseId: string }>({
      query: (body) => ({ url: "/enrollments/", method: "POST", body }),
      invalidatesTags: invalidatesList("Enrollment"),
    }),

    cancelEnrollment: builder.mutation<void, string>({
      query: (id) => ({ url: `/enrollments/${id}`, method: "DELETE" }),
      invalidatesTags: invalidatesList("Enrollment"),
    }),
  }),
})

export const {
  useGetMyEnrollmentsQuery,
  useGetResumeQuery,
  useGetCourseLicenceQuery,
  useEnrollMutation,
  useCancelEnrollmentMutation,
} = enrollmentsApi
