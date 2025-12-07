import { baseApi } from "@/redux/api/baseApi";

const reviewApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        // Get tour rating and reviews count
        getTourRating: builder.query({
            query: (tourId: string) => ({
                url: `/review/tour/${tourId}/rating`,
                method: "GET",
            }),
            providesTags: (_result, _error, tourId) => [
                { type: "Review", id: tourId },
            ],
        }),

        // Get all reviews for a tour
        getTourReviews: builder.query({
            query: (tourId: string) => ({
                url: `/review/tour/${tourId}`,
                method: "GET",
            }),
            providesTags: (_result, _error, tourId) => [
                { type: "Review", id: tourId },
            ],
        }),

        // Create a review - FIXED TYPE
        createReview: builder.mutation({
            query: (data: {
                listing: string;  // ✅ Changed from 'tour' to 'listing'
                guide: string;
                rating: number;
                comment: string;
            }) => {
                console.log("API sending review data:", data);
                return {
                    url: "/review/create",
                    method: "POST",
                    body: data,
                };
            },
            invalidatesTags: (_result, _error, arg) => [
                { type: "Review", id: arg.listing },  // ✅ Changed from arg.tour
                { type: "Listing", id: arg.listing },
            ],
        }),

        // Update a review
        updateReview: builder.mutation({
            query: ({ id, data }: { id: string; data: { rating?: number; comment?: string } }) => ({
                url: `/review/${id}`,
                method: "PATCH",
                body: data,
            }),
            invalidatesTags: (_result, _error, arg) => [
                { type: "Review", id: arg.id },
            ],
        }),

        // Delete a review
        deleteReview: builder.mutation({
            query: (id: string) => ({
                url: `/review/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: (_result, _error, id) => [
                { type: "Review", id: id },
            ],
        }),

        // Get user's reviews
        getMyReviews: builder.query({
            query: () => ({
                url: "/review/my-reviews",
                method: "GET",
            }),
            providesTags: ["Review"],
        }),
    }),
});

export const {
    useGetTourRatingQuery,
    useGetTourReviewsQuery,
    useCreateReviewMutation,
    useUpdateReviewMutation,
    useDeleteReviewMutation,
    useGetMyReviewsQuery,
} = reviewApi;

export default reviewApi;