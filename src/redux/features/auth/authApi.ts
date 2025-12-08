import { baseApi } from "@/redux/api/baseApi";


export const authApi = baseApi.injectEndpoints({
    endpoints: (build) => ({

        // User Registration
        userRegister: build.mutation({
            query: (registerData) => ({
                url: '/user/register',
                method: 'POST',
                body: registerData,
            }),
            invalidatesTags: ["Auth"],
        }),

        // User Login
        userLogin: build.mutation({
            query: (loginData) => ({
                url: "/auth/login",
                method: 'POST',
                body: loginData,
            }),
            invalidatesTags: ["Auth"],
        }),

        // User Logout
        logout: build.mutation({
            query: () => ({
                url: "/auth/logout",
                method: "POST",
            }),
            invalidatesTags: ["Auth"],
        }),

        // Change Password
        changePassword: build.mutation({
            query: (data) => ({
                url: "/auth/change-password",
                method: 'POST',
                contentType: 'application/json',
                body: data,
            }),
            invalidatesTags: ["Auth"],
        }),

        // Forgot Password
        forgotPassword: build.mutation({
            query: (data) => ({
                url: "/auth/forgot-password",
                method: 'POST',
                body: data,
            }),
            invalidatesTags: ["Auth"],
        }),

        // Reset Password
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
    useLogoutMutation,
    useChangePasswordMutation,
    useForgotPasswordMutation,
    useResetPasswordMutation,
} = authApi;