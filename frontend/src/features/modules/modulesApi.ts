import { apiSlice } from "../../app/api/apiSlice"
import { invalidatesList, providesList, providesOne } from "../../app/api/tags"
import type { CourseModule, CreateModuleDto, UpdateModuleDto } from "./types"

export const modulesApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getModulesByCourse: builder.query<CourseModule[], string>({
      query: (courseId) => `/modules/course/${courseId}`,
      providesTags: (result) => providesList(result, "Module"),
    }),

    createModule: builder.mutation<CourseModule, CreateModuleDto>({
      query: (body) => ({ url: "/modules/", method: "POST", body }),
      invalidatesTags: invalidatesList("Module"),
    }),

    updateModule: builder.mutation<CourseModule, UpdateModuleDto>({
      query: ({ id, ...body }) => ({ url: `/modules/${id}`, method: "PUT", body }),
      invalidatesTags: invalidatesList("Module"),
    }),

    deleteModule: builder.mutation<void, string>({
      query: (id) => ({ url: `/modules/${id}`, method: "DELETE" }),
      invalidatesTags: (_res, _err, id) => [
        ...providesOne("Module", id),
        ...invalidatesList("Module"),
      ],
    }),
  }),
})

export const {
  useGetModulesByCourseQuery,
  useCreateModuleMutation,
  useUpdateModuleMutation,
  useDeleteModuleMutation,
} = modulesApi
