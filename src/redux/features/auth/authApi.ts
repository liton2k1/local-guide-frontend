import { baseApi } from "@/redux/api/baseApi";


export const authApi = baseApi.injectEndpoints({
    endpoints: (build) => ({
        userRegister: build.mutation({
            query: (registerData) => ({
                url: '/user/create-patient',
                method: 'POST',
                body: registerData,
            }),
            invalidatesTags: ["Auth"],
        }),
        userLogin: build.mutation({
            query: (loginData) => ({
                url: "/auth/login",
                method: 'POST',
                body: loginData,
            }),
            invalidatesTags: ["Auth"],
        }),
        changePassword: build.mutation({
            query: (data) => ({
                url: "/auth/change-password",
                method: 'POST',
                contentType: 'application/json',
                body: data,
            }),
            invalidatesTags: ["Auth"],
        }),
        forgotPassword: build.mutation({
            query: (data) => ({
                url: "/auth/forgot-password",
                method: 'POST',
                body: data,
            }),
            invalidatesTags: ["Auth"],
        }),
        resetPassword: build.mutation({
            query: (data) => ({
                url: "/auth/reset-password",
                method: 'POST',
                body: data,
            }),
            invalidatesTags: ["Auth"],
        }),
    }),
});

export const {
    useUserRegisterMutation,
    useUserLoginMutation,
    useChangePasswordMutation,
    useForgotPasswordMutation,
    useResetPasswordMutation,
} = authApi;