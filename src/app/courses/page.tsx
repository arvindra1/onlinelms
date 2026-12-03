import { Suspense } from "react";
import type { Metadata } from "next";
import { CoursesCatalogClient } from "@/components/CoursesCatalogClient";

export const metadata: Metadata = {
  title: "Courses — EduEncrafters",
  description:
    "Browse EduEncrafters cohort-led and self-paced courses across Full-Stack Development, UI/UX Design, Data & AI, Business, and Cloud.",
};

export default function CoursesPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-6 pt-36 pb-20 text-sm text-[#5D6169]">
          Loading course catalog...
        </div>
      }
    >
      <CoursesCatalogClient />
    </Suspense>
  );
}
