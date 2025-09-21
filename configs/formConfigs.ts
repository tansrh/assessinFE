
export type FieldType = 'text' | 'email' | 'password' | 'select';

export interface FieldConfig {
	name: string;
	label: string;
	type: FieldType;
	required?: boolean | string;
	validate?: (value: string, getValues?: any) => true | string;
	optional?: boolean;
	options?: { label: string; value: string }[]; 
}

export const signInFields: FieldConfig[] = [
	{
		name: 'email',
		label: 'Email',
		type: 'email',
		required: 'Email is required',
	},
	{
		name: 'password',
		label: 'Password',
		type: 'password',
		required: 'Password is required',
	},
];

export const signUpFields: FieldConfig[] = [
	{
		name: 'name',
		label: 'Name',
		type: 'text',
		required: 'Name is required',
	},
	{
		name: 'email',
		label: 'Email',
		type: 'email',
		required: 'Email is required',
	},
	{
		name: 'organisation',
		label: 'Organisation (optional)',
		type: 'text',
		optional: true,
	},
	{
		name: 'password',
		label: 'Password',
		type: 'password',
		required: 'Password is required',
		validate: (value: string) => value.length >= 6 || 'Password must be at least 6 characters',
	},
	{
		name: 'confirmPassword',
		label: 'Confirm Password',
		type: 'password',
		required: 'Please confirm your password',
		validate: (value: string, getValues?: any) => value === getValues?.('password') || 'Passwords do not match',
	},
];

export const assesseeSignInFields: FieldConfig[] = [
	{
		name: 'email',
		label: 'Email',
		type: 'email',
		required: 'Email is required',
	}
];