import { apiSlice } from "../../app/api/apiSlice"
import { invalidatesList, providesList, providesOne } from "../../app/api/tags"
import type {
  Classroom,
  ClassroomDashboard,
  ClassroomDetail,
  CreateClassroomDto,
  StudentClassroom,
  UpdateClassroomDto,
} from "./types"

export const classroomsApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    // --- Enseignant ---
    getClassrooms: builder.query<Classroom[], void>({
      query: () => "/classrooms/",
      providesTags: (result) => providesList(result, "Classroom"),
    }),

    getClassroom: builder.query<ClassroomDetail, string>({
      query: (id) => `/classrooms/${id}`,
      providesTags: (_res, _err, id) => providesOne("Classroom", id),
    }),

    getClassroomDashboard: builder.query<ClassroomDashboard, string>({
      query: (id) => `/classrooms/${id}/dashboard`,
      providesTags: (_res, _err, id) => providesOne("Classroom", id),
    }),

    createClassroom: builder.mutation<Classroom, CreateClassroomDto>({
      query: (body) => ({ url: "/classrooms/", method: "POST", body }),
      invalidatesTags: invalidatesList("Classroom"),
    }),

    updateClassroom: builder.mutation<Classroom, UpdateClassroomDto>({
      query: ({ id, ...body }) => ({ url: `/classrooms/${id}`, method: "PUT", body }),
      invalidatesTags: (_res, _err, { id }) => [...providesOne("Classroom", id), ...invalidatesList("Classroom")],
    }),

    deleteClassroom: builder.mutation<void, string>({
      query: (id) => ({ url: `/classrooms/${id}`, method: "DELETE" }),
      invalidatesTags: invalidatesList("Classroom"),
    }),

    regenerateClassroomCode: builder.mutation<Classroom, string>({
      query: (id) => ({ url: `/classrooms/${id}/code`, method: "POST" }),
      invalidatesTags: (_res, _err, id) => [...providesOne("Classroom", id), ...invalidatesList("Classroom")],
    }),

    removeClassroomStudent: builder.mutation<void, { id: string; userId: string }>({
      query: ({ id, userId }) => ({ url: `/classrooms/${id}/students/${userId}`, method: "DELETE" }),
      invalidatesTags: (_res, _err, { id }) => [...providesOne("Classroom", id), ...invalidatesList("Classroom")],
    }),

    // Rendre une tentative de quiz à un élève bloqué
    grantQuizAttempt: builder.mutation<void, { id: string; userId: string; quizId: string }>({
      query: ({ id, userId, quizId }) => ({
        url: `/classrooms/${id}/students/${userId}/quizzes/${quizId}/attempts`,
        method: "POST",
      }),
      invalidatesTags: (_res, _err, { id }) => providesOne("Classroom", id),
    }),

    // --- Élève ---
    getMyClassrooms: builder.query<StudentClassroom[], void>({
      query: () => "/classrooms/mine",
      providesTags: [{ type: "Classroom", id: "MINE" }],
    }),

    joinClassroom: builder.mutation<StudentClassroom, string>({
      query: (code) => ({ url: "/classrooms/join", method: "POST", body: { code } }),
      invalidatesTags: [{ type: "Classroom", id: "MINE" }],
    }),

    leaveClassroom: builder.mutation<void, string>({
      query: (id) => ({ url: `/classrooms/${id}/leave`, method: "POST" }),
      invalidatesTags: [{ type: "Classroom", id: "MINE" }],
    }),
  }),
})

export const {
  useGetClassroomsQuery,
  useGetClassroomQuery,
  useGetClassroomDashboardQuery,
  useCreateClassroomMutation,
  useUpdateClassroomMutation,
  useDeleteClassroomMutation,
  useRegenerateClassroomCodeMutation,
  useRemoveClassroomStudentMutation,
  useGrantQuizAttemptMutation,
  useGetMyClassroomsQuery,
  useJoinClassroomMutation,
  useLeaveClassroomMutation,
} = classroomsApi
