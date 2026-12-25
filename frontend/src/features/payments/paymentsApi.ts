import { apiSlice } from "../../app/api/apiSlice"
import { invalidatesList, providesList, providesOne } from "../../app/api/tags"
import type {
  CreatePaymentDto,
  DeclarePaymentDto,
  Payment,
  PaymentMethods,
  PendingPayment,
  Subscription,
} from "./types"

export const paymentsApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getMyPayments: builder.query<Payment[], void>({
      query: () => "/payments/me",
      providesTags: (result) => providesList(result, "Payment"),
    }),

    createPayment: builder.mutation<Payment, CreatePaymentDto>({
      query: (body) => ({ url: "/payments/", method: "POST", body }),
      invalidatesTags: invalidatesList("Payment"),
    }),

    getPaymentMethods: builder.query<PaymentMethods, void>({
      query: () => "/payments/methods",
    }),

    // L'acheteur indique la référence reçue par SMS après son transfert
    declarePayment: builder.mutation<Payment, DeclarePaymentDto>({
      query: ({ id, ...body }) => ({ url: `/payments/${id}/declare`, method: "POST", body }),
      invalidatesTags: invalidatesList("Payment"),
    }),

    // Paiement en ligne : adresse de la page CinetPay où payer (redirection)
    payOnline: builder.mutation<{ paymentUrl: string }, string>({
      query: (id) => ({ url: `/payments/${id}/online`, method: "POST" }),
    }),

    // Retour de CinetPay : le serveur demande le statut réel de la transaction
    syncPayment: builder.mutation<Payment, string>({
      query: (id) => ({ url: `/payments/${id}/sync`, method: "POST" }),
      invalidatesTags: [
        ...invalidatesList("Payment"),
        ...invalidatesList("Enrollment"),
        ...providesOne("Payment", "SUBSCRIPTION"),
      ],
    }),

    // Mode test (CINETPAY_SIMULATION) : page de paiement factice
    getSimulatedPayment: builder.query<
      { amount: number; currency: string; description: string; status: string; returnPath: string },
      string
    >({
      query: (transactionId) => `/payments/simulation/${transactionId}`,
    }),
    simulatePayment: builder.mutation<{ returnPath: string }, { transactionId: string; result: "accept" | "refuse" | "wait" }>({
      query: ({ transactionId, result }) => ({ url: `/payments/simulation/${transactionId}/${result}`, method: "POST" }),
      invalidatesTags: invalidatesList("Payment"),
    }),

    // Administration : paiements à vérifier puis confirmer
    getPendingPayments: builder.query<PendingPayment[], void>({
      query: () => "/payments/pending",
      providesTags: (result) => providesList(result, "Payment"),
    }),

    confirmPayment: builder.mutation<Payment, string>({
      query: (id) => ({ url: `/payments/${id}/confirm`, method: "POST" }),
      invalidatesTags: [...invalidatesList("Payment"), ...invalidatesList("Enrollment")],
    }),

    getSubscription: builder.query<Subscription, void>({
      query: () => "/subscriptions/me",
      providesTags: providesOne("Payment", "SUBSCRIPTION"),
    }),

    // Crée un paiement « en attente » : l'abonnement démarre quand un administrateur le confirme
    subscribe: builder.mutation<Payment, { method: string }>({
      query: (body) => ({ url: "/payments/subscription", method: "POST", body }),
      invalidatesTags: invalidatesList("Payment"),
    }),
  }),
})

export const {
  useGetMyPaymentsQuery,
  useCreatePaymentMutation,
  useGetPaymentMethodsQuery,
  useDeclarePaymentMutation,
  useGetPendingPaymentsQuery,
  useConfirmPaymentMutation,
  useGetSubscriptionQuery,
  useSubscribeMutation,
  usePayOnlineMutation,
  useSyncPaymentMutation,
  useGetSimulatedPaymentQuery,
  useSimulatePaymentMutation,
} = paymentsApi
