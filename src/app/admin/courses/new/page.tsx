import { requireAdmin } from "@/lib/admin";
import CourseForm from "@/components/admin/CourseForm";

export default async function NewCourse() {
  await requireAdmin();
  return (<div><h1 className="font-display mb-2 text-4xl font-bold">New course</h1><p className="mb-8 text-steel-700">Create the course first, then add lessons on the next screen.</p><CourseForm /></div>);
}
