import { apiSlice } from "../../app/api/apiSlice"

/** Contact du parent, numéro masqué par le serveur. */
export interface ParentContact {
  phone: string
  status: "pending" | "active" | "stopped"
  invitedAt: string | null
  confirmedAt: string | null
  lastReportAt: string | null
}

export interface ParentLink {
  student: string
  status: ParentContact["status"]
}

const ME = { type: "User" as const, id: "PARENT" }

export const parentsApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getParentContact: builder.query<ParentContact | null, void>({
      query: () => "/parents/me",
      providesTags: [ME],
    }),
    setParentContact: builder.mutation<ParentContact & { sent: boolean }, string>({
      query: (phone) => ({ url: "/parents/me", method: "PUT", body: { phone } }),
      invalidatesTags: [ME],
    }),
    resendParentInvite: builder.mutation<ParentContact & { sent: boolean }, void>({
      query: () => ({ url: "/parents/me/resend", method: "POST" }),
      invalidatesTags: [ME],
    }),
    removeParentContact: builder.mutation<void, void>({
      query: () => ({ url: "/parents/me", method: "DELETE" }),
      invalidatesTags: [ME],
    }),
    // Pages publiques du parent (lien reçu par SMS, sans compte)
    getParentLink: builder.query<ParentLink, string>({
      query: (token) => `/parents/link/${token}`,
    }),
    answerParentLink: builder.mutation<ParentLink, { token: string; action: "confirm" | "stop" }>({
      query: ({ token, action }) => ({ url: `/parents/link/${token}/${action}`, method: "POST" }),
    }),
  }),
})

export const {
  useGetParentContactQuery,
  useSetParentContactMutation,
  useResendParentInviteMutation,
  useRemoveParentContactMutation,
  useGetParentLinkQuery,
  useAnswerParentLinkMutation,
} = parentsApi
