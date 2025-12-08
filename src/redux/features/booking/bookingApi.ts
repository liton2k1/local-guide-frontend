import { baseApi } from "@/redux/api/baseApi";

export const bookingApi = baseApi.injectEndpoints({
  endpoints: (build) => ({

    // Get all bookings
    getAllBookings: build.query({
      query: () => ({
        url: "/booking/get-all",
        method: "GET",
      }),
      providesTags: ["Booking"],
    }),

    // Get my bookings
    getMyBookings: build.query({
      query: () => ({
        url: "/booking/my-bookings",
        method: "GET",
      }),
      providesTags: ["Booking"],
    }),

    // Get single booking
    getSingleBooking: build.query({
      query: (id: string) => ({
        url: `/booking/${id}`,
        method: "GET",
      }),
      providesTags: (_result, _error, id) => [{ type: "Booking", id }],
    }),

    // Create a booking
    createBooking: build.mutation({
      query: (data) => ({
        url: "/booking/create",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Booking", "Listing"],
    }),

    // Update booking status
    updateBookingStatus: build.mutation({
      query: ({ bookingId, status }: { bookingId: string; status: string }) => ({
        url: `/booking/${bookingId}/status`,
        method: "PATCH",
        body: { status },
      }),
      invalidatesTags: ["Booking"],
    }),

    // Cancel a booking
    cancelBooking: build.mutation({
      query: (bookingId: string) => ({
        url: `/booking/${bookingId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Booking"],
    }),

    // Delete a booking
    deleteBooking: build.mutation({
      query: (bookingId: string) => ({
        url: `/booking/${bookingId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Booking"],
    }),
  }),
});

export const {
  useGetAllBookingsQuery,
  useGetMyBookingsQuery,
  useGetSingleBookingQuery,
  useCreateBookingMutation,
  useUpdateBookingStatusMutation,
  useCancelBookingMutation,
  useDeleteBookingMutation,
} = bookingApi;