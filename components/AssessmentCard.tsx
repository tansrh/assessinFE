import React from "react";
import { FaRegClock } from "react-icons/fa"; // Install react-icons if not already

interface AssessmentCardProps {
  assessment: {
    title: string;
    description?: string | null;
    startTime: string; // ISO string
    endTime?: string | null; // ISO string
    duration?: number | null; // in minutes
  };
  onClick?: () => void;
}

export default function AssessmentCard({ assessment, onClick }: AssessmentCardProps) {
  const { title, description, startTime, endTime, duration } = assessment;

  return (
    <div
      className="rounded-lg shadow-md bg-white dark:bg-neutral-900 p-6 mb-4 cursor-pointer hover:shadow-lg transition w-full lg:w-110 flex-shrink-0 h-64 flex flex-col"
      onClick={onClick}
      style={{ minWidth: "320px" }}
    >
      <div className="flex items-center justify-between mb-2 h-10">
        <h2 className="text-xl font-bold text-black dark:text-white truncate w-44">
          {title}
        </h2>
        {duration && (
          <span className="flex items-center h-full text-xs px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded w-16 justify-center">
            {duration} min
          </span>
        )}
      </div>
      {description && (
        <p className="text-gray-700 dark:text-gray-300 mb-2 text-wrap truncate" title={description}>
          {description}
        </p>
      )}
      <div className="flex-grow" />
      <div className="flex flex-col gap-2 text-sm text-gray-500 dark:text-gray-400">
        <span className="flex items-center gap-2">
          <FaRegClock className="text-base" />
          Start: {new Date(startTime).toLocaleString()}
        </span>
        {endTime && (
          <span className="flex items-center gap-2">
            <FaRegClock className="text-base" />
            End: {new Date(endTime).toLocaleString()}
          </span>
        )}
      </div>
    </div>
  );
}