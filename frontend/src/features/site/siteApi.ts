import { apiSlice } from "../../app/api/apiSlice"
import type {
  Ad,
  AdInput,
  BlogPost,
  BlogPostInput,
  ContactInput,
  ContactMessage,
  LicenceQuote,
  LicenceRequest,
  LicenceRequestInput,
  LicenceRequestStatus,
  Offers,
  SiteSettings,
  SiteSettingsUpdate,
  Testimonial,
  TestimonialInput,
} from "./types"

const SITE = [{ type: "Site" as const, id: "ALL" }]

export const siteApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    // --- Public ---
    getSiteSettings: builder.query<SiteSettings, void>({ query: () => "/site/settings", providesTags: SITE }),
    getAds: builder.query<Ad[], "home" | "courses">({
      query: (placement) => ({ url: "/site/ads", params: { placement } }),
      providesTags: SITE,
    }),
    getBlog: builder.query<BlogPost[], void>({ query: () => "/site/blog", providesTags: SITE }),
    getPost: builder.query<BlogPost, string>({ query: (slug) => `/site/blog/${slug}`, providesTags: SITE }),
    getTestimonials: builder.query<Testimonial[], void>({ query: () => "/site/testimonials", providesTags: SITE }),
    sendContact: builder.mutation<void, ContactInput>({
      query: (body) => ({ url: "/site/contact", method: "POST", body }),
    }),
    getOffers: builder.query<Offers, void>({ query: () => "/site/offers", providesTags: SITE }),
    requestLicence: builder.mutation<{ success: boolean; quote: LicenceQuote }, LicenceRequestInput>({
      query: (body) => ({ url: "/site/licence-requests", method: "POST", body }),
    }),
    submitTestimonial: builder.mutation<void, TestimonialInput>({
      query: (body) => ({ url: "/site/testimonials", method: "POST", body }),
    }),

    // --- Administration ---
    getLicenceRequests: builder.query<LicenceRequest[], void>({
      query: () => "/site/admin/licence-requests",
      providesTags: [{ type: "Site" as const, id: "LICENCES" }],
    }),
    setLicenceRequestStatus: builder.mutation<LicenceRequest, { id: string; status: LicenceRequestStatus }>({
      query: ({ id, status }) => ({ url: `/site/admin/licence-requests/${id}`, method: "PATCH", body: { status } }),
      invalidatesTags: [{ type: "Site" as const, id: "LICENCES" }],
    }),
    deleteLicenceRequest: builder.mutation<void, string>({
      query: (id) => ({ url: `/site/admin/licence-requests/${id}`, method: "DELETE" }),
      invalidatesTags: [{ type: "Site" as const, id: "LICENCES" }],
    }),
    updateSiteSettings: builder.mutation<SiteSettings, SiteSettingsUpdate>({
      query: (body) => ({ url: "/site/admin/settings", method: "PUT", body }),
      invalidatesTags: SITE,
    }),
    getAdminAds: builder.query<Ad[], void>({ query: () => "/site/admin/ads", providesTags: SITE }),
    saveAd: builder.mutation<Ad, { id?: string; data: AdInput }>({
      query: ({ id, data }) => ({
        url: id ? `/site/admin/ads/${id}` : "/site/admin/ads",
        method: id ? "PUT" : "POST",
        body: data,
      }),
      invalidatesTags: SITE,
    }),
    deleteAd: builder.mutation<void, string>({
      query: (id) => ({ url: `/site/admin/ads/${id}`, method: "DELETE" }),
      invalidatesTags: SITE,
    }),

    getAdminBlog: builder.query<BlogPost[], void>({ query: () => "/site/admin/blog", providesTags: SITE }),
    getAdminPost: builder.query<BlogPost, string>({ query: (id) => `/site/admin/blog/${id}` }),
    savePost: builder.mutation<BlogPost, { id?: string; data: BlogPostInput }>({
      query: ({ id, data }) => ({
        url: id ? `/site/admin/blog/${id}` : "/site/admin/blog",
        method: id ? "PUT" : "POST",
        body: data,
      }),
      invalidatesTags: SITE,
    }),
    deletePost: builder.mutation<void, string>({
      query: (id) => ({ url: `/site/admin/blog/${id}`, method: "DELETE" }),
      invalidatesTags: SITE,
    }),

    getAdminTestimonials: builder.query<Testimonial[], void>({
      query: () => "/site/admin/testimonials",
      providesTags: SITE,
    }),
    saveTestimonial: builder.mutation<Testimonial, { id?: string; data: Partial<TestimonialInput> & { approved?: boolean } }>({
      query: ({ id, data }) => ({
        url: id ? `/site/admin/testimonials/${id}` : "/site/admin/testimonials",
        method: id ? "PUT" : "POST",
        body: data,
      }),
      invalidatesTags: SITE,
    }),
    deleteTestimonial: builder.mutation<void, string>({
      query: (id) => ({ url: `/site/admin/testimonials/${id}`, method: "DELETE" }),
      invalidatesTags: SITE,
    }),

    getMessages: builder.query<ContactMessage[], void>({ query: () => "/site/admin/messages", providesTags: SITE }),
    setMessageRead: builder.mutation<void, { id: string; read: boolean }>({
      query: ({ id, read }) => ({ url: `/site/admin/messages/${id}/read`, method: "PATCH", params: { read } }),
      invalidatesTags: SITE,
    }),
    deleteMessage: builder.mutation<void, string>({
      query: (id) => ({ url: `/site/admin/messages/${id}`, method: "DELETE" }),
      invalidatesTags: SITE,
    }),
  }),
})

export const {
  useGetSiteSettingsQuery,
  useGetAdsQuery,
  useGetBlogQuery,
  useGetPostQuery,
  useGetTestimonialsQuery,
  useSendContactMutation,
  useSubmitTestimonialMutation,
  useUpdateSiteSettingsMutation,
  useGetAdminAdsQuery,
  useSaveAdMutation,
  useDeleteAdMutation,
  useGetAdminBlogQuery,
  useGetAdminPostQuery,
  useSavePostMutation,
  useDeletePostMutation,
  useGetAdminTestimonialsQuery,
  useSaveTestimonialMutation,
  useDeleteTestimonialMutation,
  useGetMessagesQuery,
  useSetMessageReadMutation,
  useDeleteMessageMutation,
  useGetOffersQuery,
  useRequestLicenceMutation,
  useGetLicenceRequestsQuery,
  useSetLicenceRequestStatusMutation,
  useDeleteLicenceRequestMutation,
} = siteApi
