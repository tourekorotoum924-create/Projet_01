import { apiSlice } from "../../app/api/apiSlice"
import type { ImportPreview, ImportResult, School, SchoolDto, SchoolOverview } from "./types"

const LIST = { type: "User" as const, id: "SCHOOLS" }
const MINE = { type: "User" as const, id: "MY_SCHOOL" }

export const schoolsApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    // Administration de la plateforme
    getSchools: builder.query<School[], void>({
      query: () => "/organizations/",
      providesTags: [LIST],
    }),
    createSchool: builder.mutation<School, SchoolDto>({
      query: (body) => ({ url: "/organizations/", method: "POST", body }),
      invalidatesTags: [LIST],
    }),
    updateSchool: builder.mutation<School, Partial<SchoolDto> & { id: string }>({
      query: ({ id, ...body }) => ({ url: `/organizations/${id}`, method: "PUT", body }),
      invalidatesTags: [LIST],
    }),
    addDirector: builder.mutation<unknown, { id: string; identifier: string }>({
      query: ({ id, identifier }) => ({ url: `/organizations/${id}/directors`, method: "POST", body: { identifier } }),
      invalidatesTags: [LIST],
    }),

    // Direction d'une école
    getMySchool: builder.query<SchoolOverview, void>({
      query: () => "/organizations/mine",
      providesTags: [MINE],
    }),
    addTeacher: builder.mutation<unknown, string>({
      query: (identifier) => ({ url: "/organizations/mine/teachers", method: "POST", body: { identifier } }),
      invalidatesTags: [MINE],
    }),
    removeMember: builder.mutation<void, string>({
      query: (userId) => ({ url: `/organizations/mine/members/${userId}`, method: "DELETE" }),
      invalidatesTags: [MINE],
    }),
    resetStudentPassword: builder.mutation<{ login: string; password: string }, string>({
      query: (userId) => ({ url: `/organizations/mine/members/${userId}/reset-password`, method: "POST" }),
      invalidatesTags: [MINE],
    }),
    inviteParents: builder.mutation<{ sent: number; failed: number }, void>({
      query: () => ({ url: "/organizations/mine/parents/invite", method: "POST" }),
      invalidatesTags: [MINE],
    }),
    previewImport: builder.mutation<ImportPreview, string>({
      query: (csv) => ({ url: "/organizations/mine/import/preview", method: "POST", body: { csv } }),
    }),
    importStudents: builder.mutation<ImportResult, string>({
      query: (csv) => ({ url: "/organizations/mine/import", method: "POST", body: { csv } }),
      invalidatesTags: [MINE, { type: "Classroom", id: "LIST" }],
    }),
  }),
})

export const {
  useGetSchoolsQuery,
  useCreateSchoolMutation,
  useUpdateSchoolMutation,
  useAddDirectorMutation,
  useGetMySchoolQuery,
  useAddTeacherMutation,
  useRemoveMemberMutation,
  usePreviewImportMutation,
  useResetStudentPasswordMutation,
  useInviteParentsMutation,
  useImportStudentsMutation,
} = schoolsApi
