import { baseApi } from "@/redux/api/baseApi";


export const userApi = baseApi.injectEndpoints({
    endpoints: (build) => ({
        getMe: build.query({
            query: () => ({
                url: "/user/get-me",
                method: "GET",
            }),
            providesTags: ["User"],
        }),
    }),
});

export const { useGetMeQuery } = userApi;