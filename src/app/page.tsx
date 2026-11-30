import Hero from "@/components/home/Hero";
import Marquee from "@/components/fx/Marquee";
import Services from "@/components/home/Services";
import Numbers from "@/components/home/Numbers";
import Story from "@/components/home/Story";
import TechStack from "@/components/home/TechStack";
import CoursesTeaser from "@/components/home/CoursesTeaser";
import BlogTeaser from "@/components/home/BlogTeaser";
import Engagements from "@/components/home/Engagements";
import Testimonials from "@/components/home/Testimonials";
import Faq from "@/components/home/Faq";
import CtaBand from "@/components/ui/CtaBand";
import { listCourses, listPosts } from "@/lib/content";

export const revalidate = 60;

export default async function Home() {
  const [courses, posts] = await Promise.all([listCourses(), listPosts()]);
  return (
    <>
      <Hero />
      <div><Marquee words={["Consulting", "Infrastructure", "Cloud & platforms", "Data protection", "NOC & service desk", "SAP services", "Red Hat & open source", "Staffing", "Training"]} /></div>
      <Services />
      <Numbers />
      <Story />
      <Engagements />
      <TechStack />
      <CoursesTeaser courses={courses} />
      <BlogTeaser posts={posts} />
      <Testimonials />
      <Faq />
      <CtaBand />
    </>
  );
}
