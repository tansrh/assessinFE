import React from "react";
import type { FieldConfig } from "../configs/formConfigs";
import Form from "./Form";
interface AssesseeSignInProps {
    signInFields: FieldConfig[];

}
export const AssesseeSignIn: React.FC<AssesseeSignInProps> = ({ signInFields }) => {

	return (
		<>
			<h3 className="text-base font-semibold mb-2">Assessee Sign In</h3>
			<Form
				fields={signInFields}
				onSubmit={(data) => {
					console.log("Assessee Sign In Data:", data);
				}}
				submitLabel="Sign In"
			/>
		</>
	);
};
