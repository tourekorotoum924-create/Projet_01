import { apiSlice } from "../../app/api/apiSlice"
import { invalidatesList, providesList, providesOne } from "../../app/api/tags"
import type {
  CreateLessonDto,
  Lesson,
  LessonCompletion,
  LessonStatus,
  LessonSummary,
  OutlineModule,
  UpdateLessonDto,
} from "./types"

export const lessonsApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getLessonsByModule: builder.query<LessonSummary[], string>({
      query: (moduleId) => `/lessons/module/${moduleId}`,
      providesTags: (result) => providesList(result, "Lesson"),
    }),

    // Plan du cours en un appel (leçons et quiz) : plan, « Leçon suivante », « Passer le quiz »
    getCourseOutline: builder.query<OutlineModule[], string>({
      query: (courseId) => `/modules/course/${courseId}/outline`,
      providesTags: ["Lesson", "Quiz", "Module"],
    }),

    getLesson: builder.query<Lesson, string>({
      query: (id) => `/lessons/${id}`,
      providesTags: (_res, _err, id) => providesOne("Lesson", id),
    }),

    createLesson: builder.mutation<Lesson, CreateLessonDto>({
      query: (body) => ({ url: "/lessons/", method: "POST", body }),
      invalidatesTags: invalidatesList("Lesson"),
    }),

    updateLesson: builder.mutation<Lesson, UpdateLessonDto>({
      query: ({ id, ...body }) => ({ url: `/lessons/${id}`, method: "PUT", body }),
      invalidatesTags: (_res, _err, { id }) => providesOne("Lesson", id),
    }),

    // Ce qui valide la leçon ; rattaché aux inscriptions : une validation le recalcule
    getLessonStatus: builder.query<LessonStatus, string>({
      query: (lessonId) => `/progress/lessons/${lessonId}/status`,
      providesTags: invalidatesList("Enrollment"),
    }),

    // Fait avancer la progression de l'inscription (calculée par le serveur)
    completeLesson: builder.mutation<LessonCompletion, string>({
      query: (lessonId) => ({
        url: `/progress/lessons/${lessonId}/complete`,
        method: "POST",
      }),
      invalidatesTags: [...invalidatesList("Enrollment"), { type: "Gamification" as const, id: "ME" }],
    }),

    deleteLesson: builder.mutation<void, string>({
      query: (id) => ({ url: `/lessons/${id}`, method: "DELETE" }),
      invalidatesTags: (_res, _err, id) => [
        ...providesOne("Lesson", id),
        ...invalidatesList("Lesson"),
      ],
    }),
  }),
})

export const {
  useGetCourseOutlineQuery,
  useLazyGetCourseOutlineQuery,
  useGetLessonsByModuleQuery,
  useGetLessonQuery,
  useGetLessonStatusQuery,
  useCompleteLessonMutation,
  useCreateLessonMutation,
  useUpdateLessonMutation,
  useDeleteLessonMutation,
} = lessonsApi
