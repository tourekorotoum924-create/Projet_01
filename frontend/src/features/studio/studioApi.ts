import { apiSlice } from "../../app/api/apiSlice"
import { invalidatesList, providesList, providesOne } from "../../app/api/tags"
import type { Course } from "../courses/types"
import type {
  BankQuestion,
  CourseAnalytics,
  CourseSummary,
  CreateQuestionDto,
  CreateQuizDto,
  GenerateExercisesDto,
  Learner,
  QuestionDraft,
  QuestionFull,
  QuizQuestionStats,
  UpdateQuizDto,
} from "./types"

export const studioApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    // Cours d'un formateur, brouillons inclus (le backend filtre selon l'utilisateur connecté)
    getInstructorCourses: builder.query<Course[], string>({
      query: (instructorId) => `/courses/instructor/${instructorId}`,
      providesTags: (result) => providesList(result, "Course"),
    }),

    getStudioOverview: builder.query<CourseSummary[], void>({
      query: () => "/studio/overview",
      providesTags: [{ type: "Course", id: "LIST" }],
    }),

    getCourseAnalytics: builder.query<CourseAnalytics, string>({
      query: (courseId) => `/studio/courses/${courseId}/analytics`,
    }),

    getCourseLearners: builder.query<Learner[], string>({
      query: (courseId) => `/studio/courses/${courseId}/learners`,
    }),

    duplicateCourse: builder.mutation<Course, string>({
      query: (id) => ({ url: `/courses/${id}/duplicate`, method: "POST" }),
      invalidatesTags: invalidatesList("Course"),
    }),

    setCourseArchived: builder.mutation<void, { id: string; archived: boolean }>({
      query: ({ id, archived }) => ({
        url: `/courses/${id}/${archived ? "archive" : "unarchive"}`,
        method: "PATCH",
      }),
      invalidatesTags: (_res, _err, { id }) => [...providesOne("Course", id), ...invalidatesList("Course")],
    }),

    searchBank: builder.query<BankQuestion[], { q: string; courseId?: string }>({
      query: ({ q, courseId }) => ({ url: "/studio/bank", params: { q, course_id: courseId } }),
    }),

    addFromBank: builder.mutation<{ added: number }, { quizId: string; questionIds: string[] }>({
      query: ({ quizId, questionIds }) => ({
        url: `/studio/quizzes/${quizId}/questions/from-bank`,
        method: "POST",
        body: { questionIds },
      }),
      invalidatesTags: invalidatesList("Question"),
    }),

    addQuestionsBulk: builder.mutation<{ added: number }, { quizId: string; questions: QuestionDraft[] }>({
      query: ({ quizId, questions }) => ({
        url: `/studio/quizzes/${quizId}/questions/bulk`,
        method: "POST",
        body: { questions },
      }),
      invalidatesTags: invalidatesList("Question"),
    }),

    getAiStatus: builder.query<{ enabled: boolean }, void>({
      query: () => "/studio/ai/status",
    }),

    generateExercises: builder.mutation<{ questions: QuestionDraft[] }, GenerateExercisesDto>({
      query: (body) => ({ url: "/studio/ai/exercises", method: "POST", body }),
    }),

    createQuiz: builder.mutation<{ quizId: string }, CreateQuizDto>({
      query: (body) => ({ url: "/quizzes/", method: "POST", body }),
      invalidatesTags: invalidatesList("Quiz"),
    }),

    updateQuiz: builder.mutation<void, UpdateQuizDto>({
      query: ({ id, ...body }) => ({ url: `/quizzes/${id}`, method: "PUT", body }),
      invalidatesTags: (_res, _err, { id }) => providesOne("Quiz", id),
    }),

    deleteQuiz: builder.mutation<void, string>({
      query: (id) => ({ url: `/quizzes/${id}`, method: "DELETE" }),
      invalidatesTags: (_res, _err, id) => [
        ...providesOne("Quiz", id),
        ...invalidatesList("Quiz"),
        ...invalidatesList("Question"),
      ],
    }),

    // Avec les bonnes réponses (formateur propriétaire ou administrateur)
    getQuestionsFull: builder.query<QuestionFull[], string>({
      query: (quizId) => `/questions/quiz/${quizId}/full`,
      providesTags: (result) => providesList(result, "Question"),
    }),

    createQuestion: builder.mutation<{ questionId: string }, CreateQuestionDto>({
      query: (body) => ({ url: "/questions/", method: "POST", body }),
      invalidatesTags: invalidatesList("Question"),
    }),

    // Réussite question par question, calculée sur les tentatives corrigées
    getQuizQuestionStats: builder.query<QuizQuestionStats, string>({
      query: (quizId) => `/studio/quizzes/${quizId}/question-stats`,
    }),

    // Une question désactivée n'est plus tirée dans les nouvelles tentatives
    setQuestionActive: builder.mutation<void, { id: string; active: boolean }>({
      query: ({ id, active }) => ({ url: `/questions/${id}`, method: "PUT", body: { active } }),
      invalidatesTags: (_res, _err, { id }) => [...providesOne("Question", id), ...invalidatesList("Question")],
    }),

    deleteQuestion: builder.mutation<void, string>({
      query: (id) => ({ url: `/questions/${id}`, method: "DELETE" }),
      invalidatesTags: (_res, _err, id) => [
        ...providesOne("Question", id),
        ...invalidatesList("Question"),
      ],
    }),
  }),
})

export const {
  useGetInstructorCoursesQuery,
  useGetStudioOverviewQuery,
  useGetCourseAnalyticsQuery,
  useGetCourseLearnersQuery,
  useDuplicateCourseMutation,
  useSetCourseArchivedMutation,
  useSearchBankQuery,
  useAddFromBankMutation,
  useAddQuestionsBulkMutation,
  useGetAiStatusQuery,
  useGenerateExercisesMutation,
  useCreateQuizMutation,
  useUpdateQuizMutation,
  useDeleteQuizMutation,
  useGetQuestionsFullQuery,
  useCreateQuestionMutation,
  useDeleteQuestionMutation,
  useGetQuizQuestionStatsQuery,
  useSetQuestionActiveMutation,
} = studioApi
