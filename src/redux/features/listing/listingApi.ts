/* eslint-disable @typescript-eslint/no-explicit-any */
import { baseApi } from "@/redux/api/baseApi";

export const listingApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    createListing: build.mutation<any, FormData>({
      query: (formData) => ({
        url: "/listing/create",
        method: "POST",
        body: formData,
      }),
      invalidatesTags: ["Listing"],
    }),

    // GET ALL LISTING
    getAllListing: build.query<any, Record<string, any>>({
      query: (params) => ({
        url: "/listing/get-all",
        method: "GET",
        params,
      }),
      providesTags: ["Listing"],
    }),

    // GET SINGLE LISTING
    getSingleListing: build.query<any, string>({
      query: (id) => ({
        url: `/listing/${id}`,
        method: "GET",
      }),
      providesTags: ["Listing"],
    }),

    // UPDATE LISTING
    updateListing: build.mutation<any, { id: string; data: FormData }>({
      query: ({ id, data }) => ({
        url: `/listing/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["Listing"],
    }),

    // DELETE LISTING
    deleteListing: build.mutation<any, string>({
      query: (id) => ({
        url: `/listing/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Listing"],
    })
  }),
});

export const {
  useCreateListingMutation,
  useGetAllListingQuery,
  useGetSingleListingQuery,
  useUpdateListingMutation,
  useDeleteListingMutation
} = listingApi;
