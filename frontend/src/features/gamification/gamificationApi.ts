import { apiSlice } from "../../app/api/apiSlice"
import type { GamificationProfile, WeakPoint, Leaderboard, LeaderboardPeriod } from "./types"

// Lecture seule : les points sont attribués par le serveur, jamais par le navigateur.
export const gamificationApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getMyGamification: builder.query<GamificationProfile, void>({
      query: () => "/gamification/me",
      providesTags: [{ type: "Gamification", id: "ME" }],
    }),

    getWeakPoints: builder.query<WeakPoint[], void>({
      query: () => "/gamification/weak-points",
      providesTags: [{ type: "Gamification", id: "ME" }],
    }),

    getLeaderboard: builder.query<Leaderboard, LeaderboardPeriod>({
      query: (period) => ({ url: "/gamification/leaderboard", params: { period } }),
      providesTags: [{ type: "Gamification", id: "ME" }],
    }),
  }),
})

export const { useGetMyGamificationQuery, useGetLeaderboardQuery, useGetWeakPointsQuery } = gamificationApi
