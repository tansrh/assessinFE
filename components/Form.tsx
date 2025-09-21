"use client";
import React from "react";
import { useForm } from "react-hook-form";
import type { FieldConfig } from "../configs/formConfigs";

interface FormProps {
  fields: FieldConfig[];
  onSubmit: (data: Record<string, unknown>) => void;
  submitLabel?: string;
}

const Form: React.FC<FormProps> = ({ fields, onSubmit, submitLabel = "Submit" }) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    getValues,
  } = useForm({
    mode: "onBlur"
  });
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4 w-full max-w-xs mx-auto">
      {fields.map((field) => (
        <label key={field.name} className="flex flex-col gap-1">
          {field.label}
          {field.type === "select" && field.options ? (
            <select
              {...register(field.name, {
                required: field.required,
                validate: field.validate
                  ? (value: string) => field.validate!(value, getValues)
                  : undefined,
              })}
              className="input-primary p-2 rounded-lg bg-white dark:bg-neutral-900 border border-gray-300 dark:border-gray-700 text-black dark:text-white transition-colors"
            >
              <option value="">Select...</option>
              {field.options.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          ) : (
            <input
              type={field.type}
              {...register(field.name, {
                required: field.required,
                validate: field.validate
                  ? (value: string) => field.validate!(value, getValues)
                  : undefined,
              })}
              className="input-primary p-2 rounded-lg bg-white dark:bg-neutral-900 border border-gray-300 dark:border-gray-700 text-black dark:text-white placeholder-gray-400 dark:placeholder-gray-500 transition-colors"
            />
          )}
          {errors[field.name] && (
            <span className="text-red-500 text-xs">
              {errors[field.name]?.message as string}
            </span>
          )}
        </label>
      ))}
      <button
        type="submit"
        className="w-full p-2 rounded-lg font-semibold transition-colors
					bg-black text-white dark:bg-white dark:text-black
					hover:bg-gray-800 dark:hover:bg-gray-200
					focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black dark:focus:ring-white cursor-pointer"
        disabled={isSubmitting}
      >
        {isSubmitting ? `${submitLabel}...` : submitLabel}
      </button>
    </form>
  );
};

export default Form;
