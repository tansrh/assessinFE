import React from "react";

export default function ParticipantItem({ idx, remove, register, errors }: { idx: number; remove: (idx: number) => void; register: any, errors: any }) {
    const emailError =
        errors?.participants?.[idx]?.email?.message;
    return (
        <div className="flex gap-4 items-center mb-2">
            <div className="flex flex-col w-full">
                <input
                    {...register(`participants.${idx}.email`, { required: "Email required" })}
                    placeholder="Email"
                    type="email"
                    className="p-2 rounded bg-white dark:bg-neutral-900 border border-gray-300 dark:border-gray-700 text-black dark:text-white w-full"
                />
                {emailError && <span className="text-red-500 text-xs">{emailError}</span>}
            </div>

            <button type="button" onClick={() => remove(idx)} className="text-red-500 cursor-pointer">Remove</button>
        </div>
    );
}