// "use client";
// import { useForm } from "react-hook-form";
// import React from "react";

import Form from "./Form"

// interface SignInFormInputs {
// 	email: string;
// 	password: string;
// }

// interface SignInProps {
// 	onSubmit: (data: SignInFormInputs) => void;
// }

// const SignIn: React.FC<SignInProps> = ({ onSubmit }) => {
// 	const {
// 		register,
// 		handleSubmit,
// 		formState: { errors, isSubmitting },
// 	} = useForm<SignInFormInputs>();

// 	return (
// 		<form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4 w-full max-w-xs mx-auto">
// 			<label className="flex flex-col gap-1">
// 				Email
// 				<input
// 					type="email"
// 					{...register("email", { required: "Email is required" })}
// 					   className="input-primary"
// 				/>
// 				{errors.email && <span className="text-red-500 text-xs">{errors.email.message}</span>}
// 			</label>
// 			<label className="flex flex-col gap-1">
// 				Password
// 				<input
// 					type="password"
// 					{...register("password", { required: "Password is required" })}
// 					   className="input-primary"
// 				/>
// 				{errors.password && <span className="text-red-500 text-xs">{errors.password.message}</span>}
// 			</label>
// 			<button
// 				type="submit"
// 				   className="btn-primary"
// 				disabled={isSubmitting}
// 			>
// 				{isSubmitting ? "Signing in..." : "Sign In"}
// 			</button>
// 		</form>
// 	);
// };

// export default SignIn;


import type { FieldConfig } from "../configs/formConfigs";

interface SignInProps {
	signInFields: FieldConfig[];
	setIsSignUp: React.Dispatch<React.SetStateAction<boolean>>;
}

export const SignIn: React.FC<SignInProps> = ({ signInFields, setIsSignUp }) => {
	return (
		<>
			<h3 className="text-base font-semibold mb-2">Host Sign In</h3>
			<Form
				fields={signInFields}
				onSubmit={(data) => {
					console.log("Sign In Data:", data);
				}}
				submitLabel="Sign In"
			/>
			<div className="mt-2 text-sm text-center">
				Don&apos;t have an account?{' '}
				<button
					type="button"
					className="text-blue-600 hover:underline dark:text-blue-400 cursor-pointer"
					onClick={() => setIsSignUp(true)}
				>
					Sign up
				</button>
			</div>
		</>
	);
};
