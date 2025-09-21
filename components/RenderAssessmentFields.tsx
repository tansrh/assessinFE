const assessmentFields = [
    { name: "title", label: "Title", type: "text", required: "Title is required" },
    { name: "description", label: "Description", type: "textarea", required: "Description is required" },
    { name: "startTime", label: "Start Time", type: "datetime-local", required: "Start time is required" },
    { name: "endTime", label: "End Time", type: "datetime-local", required: "End time is required" },
    { name: "duration", label: "Duration (minutes)", type: "number", required: "Duration is required" },
];
function RenderAssessmentFields({ methods }: { methods: any }) {
    const { register, getValues, formState } = methods;
    const errors = formState.errors;
    return (
        <>
            {assessmentFields.map((field: any) => (
                <div key={field.name} className="flex flex-col gap-2 mb-4">
                    <label className="font-medium text-black dark:text-white">{field.label}</label>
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
                            {field.options.map((opt: any) => (
                                <option key={opt.value} value={opt.value}>
                                    {opt.label}
                                </option>
                            ))}
                        </select>
                    ) : field.type === "textarea" ? (
                        <textarea
                            {...register(field.name, {
                                required: field.required,
                                validate: field.validate
                                    ? (value: string) => field.validate!(value, getValues)
                                    : undefined,
                            })}
                            className="input-primary p-2 rounded-lg bg-white dark:bg-neutral-900 border border-gray-300 dark:border-gray-700 text-black dark:text-white placeholder-gray-400 dark:placeholder-gray-500 transition-colors min-h-[80px]"
                        />
                    ) : field.type === "date" || field.type === "datetime-local" ? (
                        <input
                            type={field.type}
                            placeholder="YYYY-MM-DDTHH:MM"
                            {...register(field.name, {
                                required: field.required,
                                validate: field.validate
                                    ? (value: string) => field.validate!(value, getValues)
                                    : undefined,
                            })}
                            className="input-primary p-2 rounded-lg bg-white dark:bg-neutral-900 border border-gray-300 dark:border-gray-700 text-black dark:text-white placeholder-gray-400 dark:placeholder-gray-500 transition-colors"
                        />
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
                        <span className="text-red-500 text-xs mt-1">
                            {errors[field.name]?.message as string}
                        </span>
                    )}
                </div>
            ))}
        </>
    );
}
export default RenderAssessmentFields;