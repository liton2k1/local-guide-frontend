// /* eslint-disable @typescript-eslint/no-explicit-any */
// "use client";
// import { useState } from "react";
// import { Eye, EyeOff } from "lucide-react";
// import { useRouter } from "next/navigation";
// import { toast } from "sonner";
// import { FieldValues, useForm, Controller } from "react-hook-form";

// import {
//   Form,
//   FormControl,
//   FormField,
//   FormItem,
//   FormLabel,
//   FormMessage,
// } from "@/components/ui/form";
// import { Input } from "@/components/ui/input";
// import { Button } from "@/components/ui/button";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";

// import { useUserRegisterMutation } from "@/redux/features/auth/authApi";

// const Register = () => {
//   const [showPassword, setShowPassword] = useState(false);
//   const [register, { isLoading }] = useUserRegisterMutation();
//   const router = useRouter();
//   const togglePasswordVisibility = () => setShowPassword(!showPassword);

//   const form = useForm<FieldValues>({
//     defaultValues: {
//       name: "",
//       email: "",
//       password: "",
//       phone: "",
//       address: "",
//       role: "TOURIST",
//     },
//   });

//   const onSubmit = async (data: FieldValues) => {
//     try {
//       const payload = {
//         name: data.name,
//         email: data.email,
//         password: data.password,
//         phone: data.phone,
//         role: data.role,
//       };

//       const res = await register(payload).unwrap();

//       if (res?.success) {
//         toast.success("Registration successful");
//         router.push("/login");
//       }
//     } catch (error: any) {
//       toast.error(error?.data?.message || "Something went wrong");
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center my-20">
//       <div className="md:w-xl w-full border p-5 rounded-md mx-5">
//         <h3 className="text-2xl font-bold text-center mb-6">
//           Registration Form
//         </h3>
//         <Form {...form}>
//           <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
//             {/* Name */}
//             <FormField
//               control={form.control}
//               name="name"
//               render={({ field }) => (
//                 <FormItem>
//                   <FormLabel>Name</FormLabel>
//                   <FormControl>
//                     <Input placeholder="Enter your name" {...field} />
//                   </FormControl>
//                   <FormMessage />
//                 </FormItem>
//               )}
//             />

//             {/* Email */}
//             <FormField
//               control={form.control}
//               name="email"
//               render={({ field }) => (
//                 <FormItem>
//                   <FormLabel>Email</FormLabel>
//                   <FormControl>
//                     <Input
//                       placeholder="Enter your email"
//                       type="email"
//                       {...field}
//                     />
//                   </FormControl>
//                   <FormMessage />
//                 </FormItem>
//               )}
//             />

//             {/* Password */}
//             <FormField
//               control={form.control}
//               name="password"
//               render={({ field }) => (
//                 <FormItem>
//                   <FormLabel>Password</FormLabel>
//                   <div className="relative">
//                     <FormControl>
//                       <Input
//                         placeholder="Enter your password"
//                         type={showPassword ? "text" : "password"}
//                         {...field}
//                         className="pr-10"
//                       />
//                     </FormControl>
//                     <button
//                       type="button"
//                       onClick={togglePasswordVisibility}
//                       className="absolute inset-y-0 right-0 flex items-center pr-3"
//                     >
//                       {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
//                     </button>
//                   </div>
//                   <FormMessage />
//                 </FormItem>
//               )}
//             />

//             {/* Phone */}
//             <FormField
//               control={form.control}
//               name="phone"
//               render={({ field }) => (
//                 <FormItem>
//                   <FormLabel>Phone</FormLabel>
//                   <FormControl>
//                     <Input placeholder="Enter your number" {...field} />
//                   </FormControl>
//                   <FormMessage />
//                 </FormItem>
//               )}
//             />

//             {/* Role Dropdown */}
//             <FormField
//               control={form.control}
//               name="role"
//               render={({ field }) => (
//                 <FormItem>
//                   <FormLabel>Role</FormLabel>
//                   <FormControl>
//                     <Controller
//                       control={form.control}
//                       name="role"
//                       render={({ field: selectField }) => (
//                         <Select
//                           value={selectField.value}
//                           onValueChange={selectField.onChange}
//                         >
//                           <SelectTrigger className="w-full">
//                             <SelectValue placeholder="Select role" {...field} />
//                           </SelectTrigger>
//                           <SelectContent>
//                             <SelectItem value="TOURIST">Tourist</SelectItem>
//                             <SelectItem value="GUIDE">Guide</SelectItem>
//                           </SelectContent>
//                         </Select>
//                       )}
//                     />
//                   </FormControl>
//                   <FormMessage />
//                 </FormItem>
//               )}
//             />

//             <Button type="submit" className="w-full" disabled={isLoading}>
//               {isLoading ? "Submitting..." : "Submit"}
//             </Button>
//           </form>
//         </Form>
//       </div>
//     </div>
//   );
// };

// export default Register;

/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { FieldValues, useForm, Controller } from "react-hook-form";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { useUserRegisterMutation } from "@/redux/features/auth/authApi";

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [register, { isLoading }] = useUserRegisterMutation();
  const router = useRouter();
  const togglePasswordVisibility = () => setShowPassword(!showPassword);

  const form = useForm<FieldValues>({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      phone: "",
      address: "",
      role: "TOURIST",
    },
  });

  const onSubmit = async (data: FieldValues) => {
    try {
      const payload = {
        name: data.name,
        email: data.email,
        password: data.password,
        phone: data.phone,
        role: data.role,
      };

      const res = await register(payload).unwrap();

      if (res?.success) {
        toast.success("Registration successful");
        router.push("/login");
      }
    } catch (error: any) {
      toast.error(error?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center my-20">
      <div className="md:w-xl w-full border p-5 rounded-md mx-5">
        <h3 className="text-2xl font-bold text-center mb-6">
          Registration Form
        </h3>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="name"
              rules={{
                required: "Name is required",
                minLength: {
                  value: 2,
                  message: "Name must be at least 2 characters",
                },
                maxLength: {
                  value: 50,
                  message: "Name must not exceed 50 characters",
                },
              }}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter your name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="email"
              rules={{
                required: "Email is required",
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: "Invalid email address",
                },
              }}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Enter your email"
                      type="email"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="password"
              rules={{
                required: "Password is required",
                minLength: {
                  value: 6,
                  message: "Password must be at least 6 characters",
                },
                maxLength: {
                  value: 20,
                  message: "Password must not exceed 20 characters",
                },
                pattern: {
                  value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
                  message:
                    "Password must contain at least one uppercase letter, one lowercase letter, and one number",
                },
              }}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <div className="relative">
                    <FormControl>
                      <Input
                        placeholder="Enter your password"
                        type={showPassword ? "text" : "password"}
                        {...field}
                        className="pr-10"
                      />
                    </FormControl>
                    <button
                      type="button"
                      onClick={togglePasswordVisibility}
                      className="absolute inset-y-0 right-0 flex items-center pr-3"
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="phone"
              rules={{
                required: "Phone number is required",
                pattern: {
                  value: /^(\+?88)?01[3-9]\d{8}$/,
                  message:
                    "Invalid Bangladesh phone number (e.g., 01712345678)",
                },
              }}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Phone</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter your number" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="role"
              rules={{
                required: "Role is required",
              }}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Role</FormLabel>
                  <FormControl>
                    <Controller
                      control={form.control}
                      name="role"
                      render={({ field: selectField }) => (
                        <Select
                          value={selectField.value}
                          onValueChange={selectField.onChange}
                        >
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="Select role" {...field} />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="TOURIST">Tourist</SelectItem>
                            <SelectItem value="GUIDE">Guide</SelectItem>
                          </SelectContent>
                        </Select>
                      )}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? "Submitting..." : "Submit"}
            </Button>
          </form>
        </Form>
      </div>
    </div>
  );
};

export default Register;
