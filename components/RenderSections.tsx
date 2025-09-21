import { useFieldArray, useFormContext } from "react-hook-form";
import RenderQuestions from "./RenderQuestions";

function RenderSections({ methods }: { methods: any }) {
    const { fields: sections, append, remove } = useFieldArray({
        control: methods.control,
        name: "sections",
    });
    const { formState } = useFormContext();
    const errors = formState.errors;

    return (
        <div>
            <h3 className="text-xl font-bold text-black dark:text-white mb-2">Sections</h3>
            {sections.map((_, idx) => (
                <div key={idx} className="relative border-2 rounded-lg p-4 mb-6 bg-white dark:bg-neutral-900 pt-10">
                    <input
                        {...methods.register(`sections.${idx}.title`, { required: "Section title required" })}
                        placeholder="Section Title"
                        className="mb-2 p-2 rounded w-full bg-white dark:bg-neutral-900 border border-gray-300 dark:border-gray-700 text-black dark:text-white"
                    />
                    {(Array.isArray(errors.sections) && errors.sections[idx]?.title) && (
                        <span className="text-red-500 text-xs mt-1">
                            {(errors.sections[idx] as any).title.message as string}
                        </span>
                    )}
                    <textarea
                        {...methods.register(`sections.${idx}.description`)}
                        placeholder="Section Description"
                        className="mb-2 p-2 rounded w-full bg-white dark:bg-neutral-900 border border-gray-300 dark:border-gray-700 text-black dark:text-white"
                    />
                    {(Array.isArray(errors.sections) && errors.sections[idx]?.description) && (
                        <span className="text-red-500 text-xs mt-1">
                            {(errors.sections[idx] as any).description.message as string}
                        </span>
                    )}
                    <RenderQuestions sectionIndex={idx} methods={methods} />
                    <button type="button" onClick={() => remove(idx)} className="absolute top-2 right-2 text-red-500 cursor-pointer">
                        Remove Section
                    </button>
                </div>
            ))}
            <button
                type="button"
                onClick={() => append({ title: "", description: "", questions: [] })}
                className="text-blue-600 dark:text-blue-400 mt-2 cursor-pointer"
            >
                + Add Section
            </button>
        </div>
    );
}
export default RenderSections;