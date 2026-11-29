import Hero from "@/components/home/Hero";
import Marquee from "@/components/fx/Marquee";
import Services from "@/components/home/Services";
import Numbers from "@/components/home/Numbers";
import CaseStudies from "@/components/home/CaseStudies";
import Story from "@/components/home/Story";
import TechStack from "@/components/home/TechStack";
import Estimator from "@/components/home/Estimator";
import CoursesTeaser from "@/components/home/CoursesTeaser";
import BlogTeaser from "@/components/home/BlogTeaser";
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
      <div><Marquee words={["Software", "Cloud", "NOC 24×7", "Smart city", "Cybersecurity", "AI & automation", "Staff augmentation", "Training"]} /></div>
      <Services />
      <Numbers />
      <CaseStudies />
      <Story />
      <TechStack />
      <Estimator />
      <CoursesTeaser courses={courses} />
      <BlogTeaser posts={posts} />
      <Testimonials />
      <Faq />
      <CtaBand />
    </>
  );
}
