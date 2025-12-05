// import { baseApi } from "@/redux/api/baseApi";


// export const userApi = baseApi.injectEndpoints({
//     endpoints: (build) => ({
//         getMe: build.query({
//             query: () => ({
//                 url: "/user/get-me",
//                 method: "GET",
//             }),
//             providesTags: ["User"],
//         }),
//     }),
// });

// export const { useGetMeQuery } = userApi;


import { baseApi } from "@/redux/api/baseApi";

export const userApi = baseApi.injectEndpoints({
  endpoints: (build) => ({

    // GET CURRENT USER PROFILE
    getMe: build.query({
      query: () => ({
        url: "/user/get-me",
        method: "GET",
      }),
      providesTags: ["User"],
    }),

    // UPDATE USER WITH FORM DATA
    updateUser: build.mutation({
      query: ({ id, data }) => ({
        url: `/user/${id}`,
        method: "PATCH",
        body: data, // FormData
      }),
      invalidatesTags: ["User"],
    }),

  }),
});

export const { useGetMeQuery, useUpdateUserMutation } = userApi;
