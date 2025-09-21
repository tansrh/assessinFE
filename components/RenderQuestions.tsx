import { useFieldArray, useFormContext } from "react-hook-form";
import RenderOptions from "./RenderOptions";

const questionTypes = [
  { label: "MCQ", value: "mcq" },
  { label: "Objective", value: "objective" },
  { label: "Subjective", value: "subjective" },
];

function RenderQuestions({ sectionIndex, methods }: { sectionIndex: number; methods: any }) {
  const { fields: questions, append, remove } = useFieldArray({
    control: methods.control,
    name: `sections.${sectionIndex}.questions`,
  });
  const { formState } = useFormContext();
  const errors = formState.errors;

  return (
    <div className="ml-4">
      <h4 className="font-semibold text-black dark:text-white mb-2">Questions</h4>
      {questions.map((_, qIdx) => (
        <div key={qIdx} className="relative border rounded p-4 mb-4 bg-white dark:bg-neutral-900 pt-12">
          <input
            {...methods.register(`sections.${sectionIndex}.questions.${qIdx}.text`, { required: "Question text required" })}
            placeholder="Question Text"
            className="mb-2 p-2 rounded w-full bg-white dark:bg-neutral-900 border border-gray-300 dark:border-gray-700 text-black dark:text-white"
          />
          {Array.isArray(errors.sections) && errors.sections?.[sectionIndex]?.questions?.[qIdx]?.text && (
            <span className="text-red-500 text-xs mt-1">
              {errors.sections[sectionIndex].questions[qIdx].text.message as string}
            </span>
          )}
          <select
            {...methods.register(`sections.${sectionIndex}.questions.${qIdx}.type`, { required: true })}
            className="mb-2 p-2 rounded w-full bg-white dark:bg-neutral-900 border border-gray-300 dark:border-gray-700 text-black dark:text-white"
          >
            {questionTypes.map((qt) => (
              <option key={qt.value} value={qt.value}>{qt.label}</option>
            ))}
          </select>
          {Array.isArray(errors.sections) && errors.sections?.[sectionIndex]?.questions?.[qIdx]?.type && (
            <span className="text-red-500 text-xs mt-1">
              {errors.sections[sectionIndex].questions[qIdx].type.message as string}
            </span>
          )}
          <input
            type="number"
            {...methods.register(`sections.${sectionIndex}.questions.${qIdx}.marks`, { required: true, min: 1 })}
            placeholder="Marks"
            className="mb-2 p-2 rounded w-full bg-white dark:bg-neutral-900 border border-gray-300 dark:border-gray-700 text-black dark:text-white"
          />
          {Array.isArray(errors.sections) && errors.sections?.[sectionIndex]?.questions?.[qIdx]?.marks && (
            <span className="text-red-500 text-xs mt-1">
              {errors.sections[sectionIndex].questions[qIdx].marks.message as string}
            </span>
          )}
          {/* MCQ Options */}
          {methods.watch(`sections.${sectionIndex}.questions.${qIdx}.type`) === "mcq" && (
            <RenderOptions sectionIndex={sectionIndex} questionIndex={qIdx} methods={methods} />
          )}
          <button type="button" onClick={() => remove(qIdx)} className="text-red-500 mt-2 absolute top-2 right-2 cursor-pointer">Remove Question</button>
        </div>
      ))}
      <button
        type="button"
        onClick={() => append({ text: "", type: "mcq", marks: "", options: [] })}
        className="text-blue-600 dark:text-blue-400 mt-2 cursor-pointer"
      >
        + Add Question
      </button>
    </div>
  );
}
export default RenderQuestions;