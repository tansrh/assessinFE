'use client'
import { useRouter } from "next/navigation";
import { useTheme } from "../utils/useTheme";
import { MoonIcon, SunIcon } from "./Icons";
import Link from "next/link";


interface NavbarProps {
  navTabs?: { label: string; href: string }[];
}

export default function Navbar({ navTabs }: NavbarProps) {
  const { theme, toggleTheme } = useTheme();
  const router = useRouter();
  return (
    <nav className="w-full h-16 flex items-center justify-between px-6 bg-white dark:bg-neutral-900 shadow fixed top-0 left-0 z-50 ">
      <div className="text-black dark:text-white cursor-pointer flex gap-4">
        <span className="font-bold text-lg" onClick={() => router.push("/")}>AssessIn</span>
        {

          navTabs?.length && navTabs?.map((tab) => (
            <Link className="my-auto" href={tab.href} key={tab.label}>{tab.label}</Link>
          ))

        }
      </div>
      <button
        onClick={toggleTheme}
        aria-label="Toggle dark mode"
        className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition cursor-pointer"
      >
        {theme === "dark" ? (
          <SunIcon className="w-6 h-6 text-yellow-400" />
        ) : (
          <MoonIcon className="w-6 h-6 text-gray-800" />
        )}
      </button>
    </nav>
  );
}