// /* eslint-disable @typescript-eslint/no-explicit-any */
// import { baseApi } from "@/redux/api/baseApi";

// export const tourApi = baseApi.injectEndpoints({
//     endpoints: (build) => ({
//         createTour: build.mutation<any, FormData>({
//             query: (formData) => ({
//                 url: "/tour/create",
//                 method: "POST",
//                 body: formData,
//             }),
//             invalidatesTags: ["Tour"],
//         }),
//     }),
// });

// export const { useCreateTourMutation } = tourApi;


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
    }),
});

export const { useCreateTourMutation, useGetAllToursQuery } = tourApi;