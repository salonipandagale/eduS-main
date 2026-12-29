import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, BookOpen, GraduationCap } from "lucide-react";

const courseInfo: Record<string, { title: string; subject: string; description: string }> = {
  mathematics: {
    title: "Class 12 Mathematics",
    subject: "MATHEMATICS",
    description: "Prepare for Maharashtra Board examinations and MHT-CET with focused mathematics learning and structured subject preparation.",
  },
  physics: {
    title: "Class 12 Physics",
    subject: "PHYSICS",
    description: "Build conceptual clarity and prepare systematically for Maharashtra Board examinations and MHT-CET.",
  },
};

export default function CourseDetailsPage() {
  const { courseId = "" } = useParams();
  const course = courseInfo[courseId];
  if (!course) {
    return <main className="bg-[#F4F7FD] px-5 py-24 text-center"><h1 className="section-heading">Course not found</h1><Link to="/courses" className="btn-gold mt-7">VIEW ALL COURSES</Link></main>;
  }
  return (
    <main className="bg-[#F4F7FD] py-16 sm:py-24">
      <div className="site-container max-w-4xl">
        <Link to="/courses" className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-edus-navy"><ArrowLeft size={16} /> Back to courses</Link>
        <div className="mt-8 overflow-hidden rounded-[30px] bg-edus-navy p-8 text-white shadow-card sm:p-12">
          <span className="section-pill !border-edus-gold/30 !bg-edus-gold/10 !text-edus-gold"><GraduationCap size={15} /> CLASS 12 · HSC</span>
          <p className="mt-8 text-xs font-extrabold tracking-[3px] text-edus-gold">{course.subject}</p>
          <h1 className="mt-3 font-display text-4xl font-black sm:text-5xl">{course.title}</h1>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-white/75">{course.description}</p>
          <div className="mt-8 flex flex-wrap gap-3"><span className="rounded-full bg-white/10 px-4 py-2 text-xs font-semibold">Maharashtra Board</span><span className="rounded-full bg-white/10 px-4 py-2 text-xs font-semibold">MHT-CET Preparation</span></div>
          <Link to="/contact" className="btn-gold mt-9">ENQUIRE ABOUT THIS COURSE <ArrowUpRight size={17} /></Link>
        </div>
        <div className="mt-6 flex items-start gap-3 rounded-2xl border border-blue-100 bg-white p-5 text-sm leading-6 text-slate-600"><BookOpen className="mt-0.5 shrink-0 text-edus-gold" size={20} /> For course details, availability and enrolment information, please contact the eduS team.</div>
      </div>
    </main>
  );
}
