// "use client";
// import { useForm } from "react-hook-form";
// import React from "react";

import Form from "./Form"

// interface SignUpFormInputs {
//     name: string;
//     email: string;
//     organisation?: string;
//     password: string;
//     confirmPassword: string;
// }

// interface SignUpProps {
//     onSubmit: (data: SignUpFormInputs) => void;
// }

// const SignUp: React.FC<SignUpProps> = ({ onSubmit }) => {
//     const {
//         register,
//         handleSubmit,
//         formState: { errors, isSubmitting },
//         getValues
//     } = useForm<SignUpFormInputs>();

//     return (
//         <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4 w-full max-w-xs mx-auto">
//             <label className="flex flex-col gap-1">
//                 Name
//                 <input
//                     type="text"
//                     {...register("name", { required: "Name is required" })}
//                     className="input-primary"
//                 />
//                 {errors.name && <span className="text-red-500 text-xs">{errors.name.message}</span>}
//             </label>
//             <label className="flex flex-col gap-1">
//                 Email
//                 <input
//                     type="email"
//                     {...register("email", { required: "Email is required" })}
//                     className="input-primary"
//                 />
//                 {errors.email && <span className="text-red-500 text-xs">{errors.email.message}</span>}
//             </label>
//             <label className="flex flex-col gap-1">
//                 Organisation (optional)
//                 <input
//                     type="text"
//                     {...register("organisation")}
//                     className="input-primary"
//                 />
//             </label>
//             <label className="flex flex-col gap-1">
//                 Password
//                 <input
//                     type="password"
//                     {...register("password", { required: "Password is required", minLength: { value: 6, message: "Password must be at least 6 characters" } })}
//                     className="input-primary"
//                 />
//                 {errors.password && <span className="text-red-500 text-xs">{errors.password.message}</span>}
//             </label>
//             <label className="flex flex-col gap-1">
//                 Confirm Password
//                 <input
//                     type="password"
//                     {...register("confirmPassword", {
//                         required: "Please confirm your password",
//                         validate: value => value === getValues("password") || "Passwords do not match"
//                     })}
//                     className="input-primary"
//                 />
//                 {errors.confirmPassword && <span className="text-red-500 text-xs">{errors.confirmPassword.message}</span>}
//             </label>
//             <button
//                 type="submit"
//                 className="btn-primary"
//                 disabled={isSubmitting}
//             >
//                 {isSubmitting ? "Signing up..." : "Sign Up"}
//             </button>
//         </form>
//     );
// };

// export default SignUp;


import type { FieldConfig } from "../configs/formConfigs";

interface SignUpProps {
  signUpFields: FieldConfig[];
  setIsSignUp: React.Dispatch<React.SetStateAction<boolean>>;
}

export const SignUp: React.FC<SignUpProps> = ({ signUpFields, setIsSignUp }) => {
  return (
    <>
      <h3 className="text-base font-semibold mb-2">Host Sign Up</h3>
      <Form
        fields={signUpFields}
        onSubmit={(data) => {
          console.log("Sign Up Data:", data);
        }}
        submitLabel="Sign Up"
      />
      <div className="mt-2 text-sm text-center">
        Already have an account?{' '}
        <button
          type="button"
          className="text-blue-600 hover:underline dark:text-blue-400 cursor-pointer"
          onClick={() => setIsSignUp(false)}
        >
          Sign in
        </button>
      </div>
    </>
  );
};


