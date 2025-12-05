/* eslint-disable @typescript-eslint/no-explicit-any */
import { baseApi } from "@/redux/api/baseApi";

export const tourApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    createTour: build.mutation<any, FormData>({
      query: (formData) => ({
        url: "/tour/create",
        method: "POST",
        body: formData,
      }),
      invalidatesTags: ["Tour"],
    }),

    getAllTours: build.query<any, Record<string, any>>({
      query: (params) => ({
        url: "/tour/all-tours",
        method: "GET",
        params,
      }),
      providesTags: ["Tour"],
    }),

    // 🔥 GET SINGLE TOUR
    getSingleTour: build.query<any, string>({
      query: (id) => ({
        url: `/tour/${id}`,
        method: "GET",
      }),
      providesTags: ["Tour"],
    }),

    // 🔥 UPDATE TOUR
    updateTour: build.mutation<any, { id: string; data: FormData }>({
      query: ({ id, data }) => ({
        url: `/tour/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["Tour"],
    }),
  }),
});

export const {
  useCreateTourMutation,
  useGetAllToursQuery,
  useGetSingleTourQuery,
  useUpdateTourMutation,
} = tourApi;
