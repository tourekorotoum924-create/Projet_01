import { apiSlice } from "../../app/api/apiSlice"
import { clearOfflineData } from "../offline/dataSaver"
import type { User } from "../../types"
import { clearUser, setUser } from "./authSlice"
import type {
  LoginDto,
  LoginResult,
  MessageResponse,
  PhoneStartResponse,
  RecoveryCodes,
  RegisterDto,
  RegisterResponse,
  ResetPasswordDto,
  TwoFactorSetup,
  TwoFactorStatus,
} from "./types"

/** Réponses de /auth/login et /auth/2fa/login */
interface AuthEnvelope {
  success: boolean
  message?: string
  user: User | null
  twoFactorRequired?: boolean
  challenge?: string | null
}

const toLoginResult = (res: AuthEnvelope): LoginResult => ({
  user: res.user,
  twoFactorRequired: Boolean(res.twoFactorRequired),
  challenge: res.challenge ?? null,
})

/** /auth/session : user vaut null pour un visiteur anonyme */
interface SessionEnvelope {
  success: boolean
  user: User | null
}

export const authApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getMe: builder.query<User | null, void>({
      query: () => "/auth/session",
      transformResponse: (res: SessionEnvelope) => res.user,
      providesTags: ["Auth"],
      async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled
          if (data) dispatch(setUser(data))
        } catch {
          // Utilisateur non connecté : rien à faire
        }
      },
    }),

    // Mot de passe provisoire (élève importé) : le remplacer, puis rouvrir la session avec un jeton à jour
    choosePassword: builder.mutation<User | null, { oldPassword: string; newPassword: string }>({
      async queryFn(body, _api, _extra, baseQuery) {
        const changed = await baseQuery({ url: "/auth/change-password", method: "PUT", body })
        if (changed.error) return { error: changed.error }
        const refreshed = await baseQuery({ url: "/auth/refresh", method: "POST" })
        if (refreshed.error) return { error: refreshed.error }
        const session = await baseQuery("/auth/session")
        if (session.error) return { error: session.error }
        return { data: (session.data as SessionEnvelope).user }
      },
      async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled
          if (data) dispatch(setUser(data))
        } catch {
          // Affiché via ErrorAlert
        }
      },
    }),

    // Si la double authentification est activée, `user` est null : il faut envoyer le code (loginTwoFactor)
    login: builder.mutation<LoginResult, LoginDto>({
      query: (body) => ({ url: "/auth/login", method: "POST", body }),
      transformResponse: toLoginResult,
      async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled
          if (data.user) dispatch(setUser(data.user))
        } catch {
          // L'erreur est exposée par le hook de la mutation
        }
      },
      invalidatesTags: (result) => (result?.user ? ["Auth"] : []),
    }),

    loginTwoFactor: builder.mutation<LoginResult, { challenge: string; code: string }>({
      query: (body) => ({ url: "/auth/2fa/login", method: "POST", body }),
      transformResponse: toLoginResult,
      async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled
          if (data.user) dispatch(setUser(data.user))
        } catch {
          // L'erreur est exposée par le hook de la mutation
        }
      },
      invalidatesTags: ["Auth"],
    }),

    // ---- Double authentification (page « Sécurité ») : chaque changement relit la session
    getTwoFactorStatus: builder.query<TwoFactorStatus, void>({
      query: () => "/auth/2fa",
      providesTags: ["Auth"],
    }),

    startTwoFactorSetup: builder.mutation<TwoFactorSetup, { password: string }>({
      query: (body) => ({ url: "/auth/2fa/setup", method: "POST", body }),
    }),

    enableTwoFactor: builder.mutation<RecoveryCodes, { code: string }>({
      query: (body) => ({ url: "/auth/2fa/enable", method: "POST", body }),
      invalidatesTags: ["Auth"],
    }),

    disableTwoFactor: builder.mutation<MessageResponse, { password: string; code: string }>({
      query: (body) => ({ url: "/auth/2fa/disable", method: "POST", body }),
      invalidatesTags: ["Auth"],
    }),

    regenerateRecoveryCodes: builder.mutation<RecoveryCodes, { code: string }>({
      query: (body) => ({ url: "/auth/2fa/recovery-codes", method: "POST", body }),
      invalidatesTags: ["Auth"],
    }),

    // L'inscription ne pose pas de cookie : le formulaire enchaîne avec login()
    register: builder.mutation<RegisterResponse, RegisterDto>({
      query: (body) => ({ url: "/auth/register", method: "POST", body }),
    }),

    // Réponse volontairement identique que l'adresse existe ou non
    forgotPassword: builder.mutation<MessageResponse, { email: string }>({
      query: (body) => ({ url: "/auth/forgot-password", method: "POST", body }),
    }),

    resetPassword: builder.mutation<MessageResponse, ResetPasswordDto>({
      query: (body) => ({ url: "/auth/reset-password", method: "POST", body }),
    }),

    verifyEmail: builder.mutation<MessageResponse, { token: string }>({
      query: (body) => ({ url: "/auth/verify-email", method: "POST", body }),
      // L'utilisateur connecté passe à « adresse vérifiée » : on relit la session
      invalidatesTags: ["Auth"],
    }),

    resendVerification: builder.mutation<MessageResponse, void>({
      query: () => ({ url: "/auth/resend-verification", method: "POST" }),
    }),

    // ---- Téléphone : inscription confirmée par le code SMS (ouvre la session)
    verifySignupPhone: builder.mutation<LoginResult, { phone: string; code: string }>({
      query: (body) => ({ url: "/auth/phone/verify", method: "POST", body }),
      transformResponse: toLoginResult,
      async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled
          if (data.user) dispatch(setUser(data.user))
        } catch {
          // L'erreur est exposée par le hook de la mutation
        }
      },
      invalidatesTags: ["Auth"],
    }),

    resendSignupCode: builder.mutation<MessageResponse, { phone: string }>({
      query: (body) => ({ url: "/auth/phone/resend-signup", method: "POST", body }),
    }),

    // Réponse volontairement identique que le numéro existe ou non
    forgotPasswordPhone: builder.mutation<MessageResponse, { phone: string }>({
      query: (body) => ({ url: "/auth/phone/forgot", method: "POST", body }),
    }),

    resetPasswordPhone: builder.mutation<MessageResponse, { phone: string; code: string; password: string }>({
      query: (body) => ({ url: "/auth/phone/reset", method: "POST", body }),
    }),

    // ---- Numéro du compte connecté (page « Sécurité »)
    addPhone: builder.mutation<PhoneStartResponse, { phone: string; password: string }>({
      query: (body) => ({ url: "/auth/phone", method: "POST", body }),
      invalidatesTags: ["Auth"],
    }),

    resendPhoneCode: builder.mutation<PhoneStartResponse, void>({
      query: () => ({ url: "/auth/phone/resend", method: "POST" }),
    }),

    confirmPhone: builder.mutation<PhoneStartResponse, { code: string }>({
      query: (body) => ({ url: "/auth/phone/confirm", method: "POST", body }),
      invalidatesTags: ["Auth"],
    }),

    removePhone: builder.mutation<MessageResponse, { password: string }>({
      query: (body) => ({ url: "/auth/phone/remove", method: "POST", body }),
      invalidatesTags: ["Auth"],
    }),

    logout: builder.mutation<void, void>({
      query: () => ({ url: "/auth/logout", method: "POST" }),
      async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
        try {
          await queryFulfilled
        } finally {
          dispatch(clearUser())
          clearOfflineData()
          // Vide tout le cache : aucune donnée de l'ancien utilisateur ne reste
          dispatch(apiSlice.util.resetApiState())
        }
      },
    }),
  }),
})

export const {
  useGetMeQuery,
  useChoosePasswordMutation,
  useLoginMutation,
  useLoginTwoFactorMutation,
  useGetTwoFactorStatusQuery,
  useStartTwoFactorSetupMutation,
  useEnableTwoFactorMutation,
  useDisableTwoFactorMutation,
  useRegenerateRecoveryCodesMutation,
  useRegisterMutation,
  useLogoutMutation,
  useForgotPasswordMutation,
  useResetPasswordMutation,
  useVerifyEmailMutation,
  useResendVerificationMutation,
  useVerifySignupPhoneMutation,
  useResendSignupCodeMutation,
  useForgotPasswordPhoneMutation,
  useResetPasswordPhoneMutation,
  useAddPhoneMutation,
  useResendPhoneCodeMutation,
  useConfirmPhoneMutation,
  useRemovePhoneMutation,
} = authApi
