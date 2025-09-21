import React from "react";
import { useFieldArray, useFormContext } from "react-hook-form";
import ParticipantItem from "./ParticipantItem";


export default function RenderParticipants() {
  const { control, register, formState } = useFormContext();
  const { fields, append, remove } = useFieldArray({
    control,
    name: "participants",
  });
  const errors = formState.errors;

  return (
    <div>
      <h3 className="text-xl font-bold text-black dark:text-white mb-2">Participants</h3>
      <div className="text-sm mb-2">The assessment will be open only to the below added participants.</div>
      {fields.map((field, idx) => (
        <ParticipantItem
          key={field.id}
          idx={idx}
          remove={remove}
          register={register}
          errors={errors}
        />
      ))}
      <button
        type="button"
        onClick={() => append({ email: "" })}
        className="text-blue-600 dark:text-blue-400 mt-2 cursor-pointer"
      >
        + Add Participant
      </button>
    </div>
  );
}