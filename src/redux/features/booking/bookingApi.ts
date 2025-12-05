import { baseApi } from "@/redux/api/baseApi";

export const bookingApi = baseApi.injectEndpoints({
    endpoints: (build) => ({
        getAllBookings: build.query({
            query: () => ({
                url: "/booking",
                method: "GET",
            }),
            providesTags: ["Booking"],
        }),

        updateBookingStatus: build.mutation({
            query: ({ bookingId, status }) => ({
                url: `/booking/${bookingId}/status`,
                method: "PATCH",
                body: { status },
            }),
            invalidatesTags: ["Booking"],
        }),

    }),
});

export const { useGetAllBookingsQuery, useUpdateBookingStatusMutation } = bookingApi;