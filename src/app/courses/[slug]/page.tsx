import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { COURSES } from "@/data/lms-data";
import { CourseDetailClient } from "@/components/CourseDetailClient";

export function generateStaticParams() {
  return COURSES.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const course = COURSES.find((c) => c.slug === slug);
  if (!course) return { title: "Course Not Found — EduEncrafters" };
  return {
    title: `${course.title} — EduEncrafters`,
    description: course.subtitle,
  };
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = COURSES.find((c) => c.slug === slug);

  if (!course) {
    notFound();
  }

  const relatedCourses = COURSES.filter((c) => c.slug !== course.slug).slice(
    0,
    3
  );

  return (
    <CourseDetailClient course={course} relatedCourses={relatedCourses} />
  );
}
