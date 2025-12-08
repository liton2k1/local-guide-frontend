import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const baseApi = createApi({
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.NEXT_PUBLIC_BASE_API_URL || 'http://localhost:5000/api/v1',
    credentials: "include",
  }),
  tagTypes: ["Auth", "User", "Listing", "Booking", "Review"],
  endpoints: () => ({}),
});