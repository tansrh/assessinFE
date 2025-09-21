'use client'
import Image from "next/image";
import { useState } from "react";
import { assesseeSignInFields, signInFields, signUpFields } from "../configs/formConfigs";
import Slide from "../components/Slide";
import { SignIn } from "@/components/SignIn";
import { SignUp } from "@/components/SignUp";
import { AssesseeSignIn } from "@/components/AssesseeSignIn";
export default function Home() {
  const [isSlideOpen, setIsSlideOpen] = useState(false);
  const [assessmentType, setAssessmentType] = useState<'host' | 'participate'>('host');
  const [isSignUp, setIsSignUp] = useState(false);
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 relative overflow-x-hidden bg-white dark:bg-black dark:text-white text-black w-full">
      <Slide isOpen={isSlideOpen} onClose={() => setIsSlideOpen(false)}>
  <h2 className="text-2xl font-bold mb-4">Welcome to Assess.In</h2>

  {/* Radio selection and form rendering handled by state above */}
        <p className="mb-4 text-base text-gray-700 dark:text-gray-200">
          Get started by choosing to host or take an assessment. This panel can contain onboarding steps, forms, or any content you want to display.
        </p>

        {/* Radio selection for assessment type */}
        <div className="flex gap-6 mb-4">
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="assessmentType"
              value="host"
              checked={assessmentType === 'host'}
              onChange={() => setAssessmentType('host')}
            />
            Host an assessment
          </label>
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="assessmentType"
              value="participate"
              checked={assessmentType === 'participate'}
              onChange={() => setAssessmentType('participate')}
            />
            Participate in an assessment
          </label>
        </div>

        {/* Render sign-in or sign-up form if 'host' is selected */}
        {assessmentType === 'host' && !isSignUp && (
          <SignIn signInFields={signInFields} setIsSignUp={setIsSignUp} />
        )}
        {assessmentType === 'host' && isSignUp && (
          <SignUp signUpFields={signUpFields} setIsSignUp={setIsSignUp} />
        )}
        {
          assessmentType === 'participate' && (
            <AssesseeSignIn signInFields={assesseeSignInFields} />
          )
        }
        
      </Slide>
      <main className="flex flex-col gap-[32px] row-start-2 items-start">
        <Image
          className="dark:invert"
          src="/assessin.svg"
          alt="AssessIn logo"
          width={180}
          height={38}
          priority
        />
        <ol className="font-mono list-inside list-decimal text-sm/6 text-left max-w-xl">
          <li className="mb-2 tracking-[-.01em]">
            <span className="font-semibold">Host assessments</span> with custom sections, AI-generated or manual questions, and flexible timing.
          </li>
          <li className="mb-2 tracking-[-.01em]">
            <span className="font-semibold">Invite participants</span> by email, manage access, and monitor progress in real time.
          </li>
          <li className="mb-2 tracking-[-.01em]">
            <span className="font-semibold">Take assessments</span> with a secure, fair timer and automatic response saving—even if you disconnect.
          </li>
          <li className="mb-2 tracking-[-.01em]">
            <span className="font-semibold">Instant results</span> and detailed analytics for hosts, with sortable tables and section-wise breakdowns.
          </li>
        </ol>

      </main>
      <footer className="row-start-3 flex gap-[24px] flex-wrap items-center justify-center">
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/file.svg"
            alt="File icon"
            width={16}
            height={16}
          />
          Learn
        </a>
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/window.svg"
            alt="Window icon"
            width={16}
            height={16}
          />
          Examples
        </a>
        <span
          className="flex items-center gap-2 hover:underline hover:underline-offset-4 cursor-pointer"
          onClick={(e) => {e.stopPropagation(); setIsSlideOpen((isSlideOpen) => !isSlideOpen)}}
        >
          <Image
            aria-hidden
            src="/globe.svg"
            alt="Globe icon"
            width={16}
            height={16}
          />
          Get Started →
        </span>
      </footer>
    </div>
  );
}
