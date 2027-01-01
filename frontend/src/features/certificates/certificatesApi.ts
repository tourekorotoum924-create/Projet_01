import { apiSlice } from "../../app/api/apiSlice"
import { invalidatesList, providesList, providesOne } from "../../app/api/tags"
import type { Certificate, CertificateCheck, HolderName } from "./types"

export const certificatesApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getMyCertificates: builder.query<Certificate[], void>({
      query: () => "/certificates/me",
      providesTags: (result) => providesList(result, "Certificate"),
    }),

    getCertificate: builder.query<Certificate, string>({
      query: (id) => `/certificates/${id}`,
      providesTags: (_res, _err, id) => providesOne("Certificate", id),
    }),

    getHolderName: builder.query<HolderName, void>({
      query: () => "/certificates/holder-name",
      providesTags: [{ type: "Certificate", id: "HOLDER" }],
    }),

    // Une seule fois par élève : le serveur refuse ensuite (409)
    setHolderName: builder.mutation<HolderName, { fullName: string }>({
      query: (body) => ({ url: "/certificates/holder-name", method: "POST", body }),
      invalidatesTags: ["Certificate"],
    }),

    // Administration : corriger une faute de frappe
    correctHolderName: builder.mutation<HolderName, { userId: string; fullName: string }>({
      query: ({ userId, fullName }) => ({
        url: `/certificates/holder-name/${userId}`,
        method: "PUT",
        body: { fullName },
      }),
      invalidatesTags: ["Certificate", ...invalidatesList("User")],
    }),

    verifyCertificate: builder.query<CertificateCheck, string>({
      query: (number) => `/certificates/verify/${encodeURIComponent(number)}`,
    }),
  }),
})

export const {
  useGetMyCertificatesQuery,
  useGetCertificateQuery,
  useGetHolderNameQuery,
  useSetHolderNameMutation,
  useCorrectHolderNameMutation,
  useVerifyCertificateQuery,
} = certificatesApi
