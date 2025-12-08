import { baseApi } from "@/redux/api/baseApi";

export const userApi = baseApi.injectEndpoints({
  endpoints: (build) => ({

    // Get all users
    getAllUsers: build.query({
      query: () => ({
        url: "/user/all-users",
        method: "GET",
      }),
      providesTags: ["User"],
    }),

    // Get current user
    getMe: build.query({
      query: () => ({
        url: "/user/get-me",
        method: "GET",
      }),
      providesTags: ["User"],
    }),

    // Update user with form data
    updateUser: build.mutation({
      query: ({ id, data }) => ({
        url: `/user/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["User"],
    }),

    // Delete user
    deleteUser: build.mutation({
      query: (id) => ({
        url: `/user/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["User"],
    }),

  }),
});

export const { useGetAllUsersQuery, useGetMeQuery, useUpdateUserMutation, useDeleteUserMutation } = userApi;
