import { useFieldArray } from "react-hook-form";

function RenderOptions({ sectionIndex, questionIndex, methods }: { sectionIndex: number; questionIndex: number; methods: any }) {
  const { fields: options, append, remove } = useFieldArray({
    control: methods.control,
    name: `sections.${sectionIndex}.questions.${questionIndex}.options`,
  });

  return (
    <div>
      <div className="font-semibold mb-1 text-black dark:text-white">Options</div>
      {options.map((opt, optIdx) => (
        <div key={opt.id || optIdx} className="flex gap-2 mb-2">
          <input
            {...methods.register(`sections.${sectionIndex}.questions.${questionIndex}.options.${optIdx}.text`, { required: true })}
            placeholder="Option Text"
            className="p-2 rounded bg-white dark:bg-neutral-900 border border-gray-300 dark:border-gray-700 text-black dark:text-white flex-1"
          />
          <button type="button" onClick={() => remove(optIdx)} className="text-red-500 text-sm cursor-pointer">Remove</button>
        </div>
      ))}
      <button type="button" onClick={() => append({ text: "" })} className="text-blue-600 dark:text-blue-400 cursor-pointer">
        + Add Option
      </button>
    </div>
  );
}
export default RenderOptions;