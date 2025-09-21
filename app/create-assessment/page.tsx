'use client'
import RenderAssessmentFields from "@/components/RenderAssessmentFields";
import RenderParticipants from "@/components/RenderParticipants";
import RenderSections from "@/components/RenderSections";
import { FormProvider, useForm } from "react-hook-form";

export default function Page() {
  const methods = useForm({
    defaultValues: {
      title: "",
      description: "",
      startTime: "",
      duration: "",
      sections: [],
    },
    mode: "onBlur",
  });

  const handleSubmit = (data: any) => {
    // Send to API or handle as needed
    console.log("Assessment Data:", data);
  };

  return (
    <div className="page-bg w-full min-h-screen flex items-center justify-center mt-18 flex-col">
      <h1 className="text-3xl font-bold mb-8 text-black dark:text-white text-center">
        Create a New Assessment
      </h1>
      <FormProvider {...methods}>

        <form onSubmit={methods.handleSubmit(handleSubmit)} className="max-w-3xl w-full p-6 rounded-lg shadow flex flex-col gap-6 bg-white dark:bg-neutral-900">
          <RenderAssessmentFields methods={methods} />
          <RenderSections methods={methods} />
          <RenderParticipants />
          <button
            type="submit"
            className="mt-4 px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700 transition cursor-pointer"
          >
            Create Assessment
          </button>
        </form>
      </FormProvider>
    </div>
  );
}