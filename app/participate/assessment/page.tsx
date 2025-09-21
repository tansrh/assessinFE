'use client';

import { useSelector } from "react-redux";

export default function ParticipantAssessmentPage() {
  const assessment = useSelector((state: any) => state.assessment.selectedAssessment);

  const now = new Date();
  const startTime = assessment ? new Date(assessment.startTime) : null;
  const endTime = assessment ? new Date(assessment.endTime) : null;

  let status = "upcoming";
  if (assessment && startTime && endTime) {
    if (now < startTime) status = "upcoming";
    else if (now >= startTime && now < endTime) status = "live";
    else if (now >= endTime) status = "ended";
  }

  if (!assessment) {
    return (
      <div className="page-bg min-h-screen flex items-center justify-center text-xl text-black dark:text-white">
        No assessment selected.
      </div>
    );
  }

  return (
    <div className="page-bg min-h-screen flex flex-col items-center justify-start pt-18 h-screen">
      <div className="max-w-xl w-full p-8 rounded-lg shadow bg-white dark:bg-neutral-900 h-3/4 h-max-screen">
        <h1 className="text-2xl font-bold mb-4 text-black dark:text-white">{assessment.title}</h1>
        <p className="mb-2 text-gray-700 dark:text-gray-300">{assessment.description}</p>
        <div className="mb-4 text-sm text-gray-500 dark:text-gray-400">
          <div>
            <strong>Start Time:</strong> {startTime?.toLocaleString()}
          </div>
          <div>
            <strong>End Time:</strong> {endTime?.toLocaleString()}
          </div>
        </div>
        <div className="mb-6">
          <strong>Status:</strong>{" "}
          {status === "live" && <span className="text-green-600 dark:text-green-400">Live</span>}
          {status === "ended" && <span className="text-red-600 dark:text-red-400">Assessment Over</span>}
          {status === "upcoming" && <span className="text-yellow-600 dark:text-yellow-400">Upcoming</span>}
        </div>
        {status === "live" ? (
          <button className="px-6 py-2 rounded bg-blue-600 text-white hover:bg-blue-700 transition cursor-pointer">
            Start Assessment
          </button>
        ) : status === "ended" ? (
          <div className="text-lg font-semibold text-red-600 dark:text-red-400">Assessment Over</div>
        ) : (
          <div className="text-lg font-semibold text-yellow-600 dark:text-yellow-400">Assessment Not Started Yet</div>
        )}
      </div>
    </div>
  );
}