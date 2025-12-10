/* eslint-disable @typescript-eslint/no-explicit-any */
import { baseApi } from "@/redux/api/baseApi";

export const listingApi = baseApi.injectEndpoints({
  endpoints: (build) => ({

    // Create Listing
    createListing: build.mutation<any, FormData>({
      query: (formData) => ({
        url: "/listing/create",
        method: "POST",
        body: formData,
      }),
      invalidatesTags: ["Listing"],
    }),

    // Get all listing
    getAllListing: build.query<any, Record<string, any>>({
      query: (params) => ({
        url: "/listing/get-all",
        method: "GET",
        params,
      }),
      providesTags: ["Listing"],
    }),

    // Get my listings
    getMyListings: build.query<any, Record<string, any>>({
      query: (params) => ({
        url: "/listing/my-listings",
        method: "GET",
        params,
      }),
      providesTags: ["Listing"],
    }),

    // Get guide's bookings
    getGuideBookings: build.query({
      query: () => ({
        url: "/booking/guide-bookings",
        method: "GET",
      }),
      providesTags: ["Booking"],
    }),

    // Get single listing
    getSingleListing: build.query<any, string>({
      query: (id) => ({
        url: `/listing/${id}`,
        method: "GET",
      }),
      providesTags: ["Listing"],
    }),

    // Update listing
    updateListing: build.mutation<any, { id: string; data: FormData }>({
      query: ({ id, data }) => ({
        url: `/listing/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["Listing"],
    }),

    // Delete listing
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
  useGetMyListingsQuery,
  useGetGuideBookingsQuery,
  useGetSingleListingQuery,
  useUpdateListingMutation,
  useDeleteListingMutation
} = listingApi;