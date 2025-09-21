'use client';

import React from "react";
import AssessmentCard from '../../components/AssessmentCard';
import { useAppDispatch } from "@/store";
import { setSelectedAssessmentAction } from "@/store/sagas/assessmentActions";
import { useRouter } from "next/navigation";

const sampleAssessments = [
  {
    title: "Math Assessment",
    description: "Covers algebra, geometry, and arithmetic.",
    startTime: "2024-08-26T09:00:00Z",
    endTime: "2024-08-26T10:00:00Z",
    duration: 60,
  },
  {
    title: "Science Quiz",
    description: "Physics and Chemistry basics.",
    startTime: "2024-08-27T14:00:00Z",
    endTime: "2024-08-27T15:30:00Z",
    duration: 90,
  },
  {
    title: "English Proficiency Test",
    description: "Grammar, vocabulary, and comprehension.",
    startTime: "2024-08-28T11:00:00Z",
    endTime: "2024-08-28T12:00:00Z",
    duration: 60,
  },
  {
    title: "General Knowledge",
    description: "Current affairs and static GK.",
    startTime: "2024-08-29T16:00:00Z",
    endTime: "2024-08-29T17:00:00Z",
    duration: 60,
  },
];

export const Page: React.FC = () => {
    const dispatch = useAppDispatch();
    const router = useRouter();
    return (
        <div className="relative w-full mx-auto p-4 mt-16">
      <button
        className="absolute top-3 right-3 px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700 transition cursor-pointer"
        onClick={()=> router.push('/create-assessment')}
      >
        Host New Assessment
      </button>
      <div className="flex flex-row gap-10 justify-start content-start flex-wrap mt-12">
        {sampleAssessments.map((assessment, idx) => (
          <AssessmentCard
            key={idx}
            assessment={assessment}
            onClick={() => {
              dispatch(setSelectedAssessmentAction(assessment));
              router.push('/assessment');
            }}
          />
        ))}
      </div>
    </div>
    );
}
export default Page;