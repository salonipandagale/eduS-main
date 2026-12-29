
import {
  ArrowUpRight,
  BookOpen,
  GraduationCap,
  Target,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

import { Link } from "react-router-dom";

const courses = [
  {
    id: "mathematics",
    number: "01",
    subject: "MATHEMATICS",
    title: "Class 12 Mathematics",
    description:
      "Prepare for your Maharashtra Board examinations and MHT-CET with focused mathematics learning.",
    teacher: "Anand Rathi Sir",
    image: "/images/teachers/anand-rathi.webp",
    imageAlt: "Anand Rathi Sir",
    tags: [
      "Maharashtra Board Crash Course",
      "MHT-CET",
    ],
    theme: "dark",
  },
  {
    id: "physics",
    number: "02",
    subject: "PHYSICS",
    title: "Class 12 Physics",
    description:
      "Build conceptual clarity and prepare systematically for Maharashtra Board examinations and MHT-CET.",
    teacher: "Saloni Pandagale Mam",
    image: "/images/teachers/saloni-pandagale.webp",
    imageAlt: "Saloni Pandagale Mam",
    tags: [
      "Maharashtra Board Crash Course",
      "MHT-CET",
    ],
    theme: "light",
  },
];

export default function AboutPreview() {
  return (
    <section className="relative overflow-hidden bg-edus-ivory py-20 md:py-28">

      {/* BACKGROUND DECORATION */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[450px] w-[450px] rounded-full border border-edus-gold/15" />

      <div className="pointer-events-none absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full border border-edus-navy/5" />

      <div className="pointer-events-none absolute right-[12%] top-[18%] text-edus-gold/40">
        <Sparkles size={25} />
      </div>

      <div className="site-container relative z-10">

        {/* SECTION INTRODUCTION */}
        <div className="mx-auto max-w-3xl text-center">

          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-edus-gold/30 bg-edus-gold/10 px-4 py-2">

            <BookOpen size={15} className="text-[#A48755]" />

            <span className="text-[10px] font-extrabold tracking-[1.8px] text-[#A48755]">
              FIND YOUR SUBJECT
            </span>

          </div>

          <h2 className="section-heading leading-tight">

            Your goals.
            <br className="hidden sm:block" />

            <span className="italic text-[#A48755]">
              Your subjects. Your success.
            </span>

          </h2>

          <div className="gold-divider mx-auto mt-7" />

          <p className="section-description mx-auto mt-7 max-w-2xl">

            Every great learning journey starts with the right
            guidance. Explore our Class 12 Maharashtra Board
            Crash Courses and MHT-CET preparation in Mathematics
            and Physics.

          </p>

        </div>

        {/* COURSE CARDS */}
        <div className="mx-auto mt-14 grid max-w-6xl grid-cols-1 gap-8 md:grid-cols-2 lg:mt-16">

          {courses.map((course) => {

            const isDark = course.theme === "dark";

            return (
              <article
                key={course.id}
                className={`group relative flex h-full flex-col overflow-hidden rounded-[28px] border transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_25px_55px_rgba(16,29,50,0.13)] ${
                  isDark
                    ? "border-edus-navy/10 bg-edus-navy text-white"
                    : "border-[#E7E5DF] bg-white text-edus-navy"
                }`}
              >

                {/* TEACHER IMAGE AREA */}
                <div
                  className={`relative flex h-[250px] items-center justify-center overflow-hidden sm:h-[290px] ${
                    isDark
                      ? "bg-[#E9EDF2]"
                      : "bg-[#EEF1F5]"
                  }`}
                >

                  {/* BACKGROUND CIRCLES */}
                  <div className="pointer-events-none absolute inset-0">

                    <div className="absolute -right-12 -top-20 h-64 w-64 rounded-full border border-edus-gold/30" />

                    <div className="absolute -right-4 -top-12 h-48 w-48 rounded-full border border-edus-gold/20" />

                    <div className="absolute -bottom-24 -left-12 h-48 w-48 rounded-full border border-edus-navy/5" />

                  </div>

                  {/* COURSE NUMBER */}
                  <span className="absolute right-6 top-4 z-20 font-display text-5xl font-semibold text-edus-navy/15">
                    {course.number}
                  </span>

                  {/* TEACHER IMAGE */}
                  <img
                    src={course.image}
                    alt={course.imageAlt}
                    loading="lazy"
                    className="relative z-10 h-full w-full object-contain object-bottom transition-transform duration-700 group-hover:scale-[1.06]"
                  />

                  {/* SUBJECT BADGE */}
                  <div className="absolute bottom-4 left-5 z-20 flex items-center gap-2 rounded-full bg-edus-navy px-4 py-2.5 text-[10px] font-extrabold tracking-[1.5px] text-edus-gold shadow-lg">

                    <BookOpen size={14} />

                    {course.subject}

                  </div>

                  {/* TOP RIGHT DECORATION */}
                  <div className="absolute left-5 top-5 z-20 rounded-full bg-white/80 p-2 text-edus-navy shadow-sm backdrop-blur-sm">
                    <Sparkles size={15} />
                  </div>

                </div>

                {/* COURSE INFORMATION */}
                <div className="relative flex flex-1 flex-col p-6 sm:p-8">

                  {/* COURSE LABEL */}
                  <div className="flex flex-wrap items-center gap-2">

                    <span className="inline-flex items-center gap-2 rounded-full bg-edus-gold/10 px-3 py-2 text-[10px] font-bold tracking-wide text-[#A48755]">

                      <GraduationCap size={15} />

                      CLASS 12

                    </span>

                    <span
                      className={`rounded-full px-3 py-2 text-[10px] font-bold tracking-wide ${
                        isDark
                          ? "bg-white/10 text-gray-300"
                          : "bg-edus-navy/5 text-edus-navy/70"
                      }`}
                    >
                      ONLINE COURSE
                    </span>

                  </div>

                  {/* TITLE */}
                  <h3 className="mt-5 font-display text-2xl font-semibold sm:text-3xl">

                    {course.title}

                  </h3>

                  {/* DESCRIPTION */}
                  <p
                    className={`mt-4 text-sm leading-7 ${
                      isDark
                        ? "text-gray-300"
                        : "text-edus-muted"
                    }`}
                  >
                    {course.description}
                  </p>

                  {/* COURSE CONTENT */}
                  <div className="mt-7 space-y-3">

                    {course.tags.map((tag) => (

                      <div
                        key={tag}
                        className="flex items-center gap-3"
                      >

                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-edus-gold/15 text-edus-gold">

                          <CheckCircle2 size={16} />

                        </div>

                        <span
                          className={`text-xs font-semibold sm:text-sm ${
                            isDark
                              ? "text-gray-200"
                              : "text-edus-navy"
                          }`}
                        >
                          {tag}
                        </span>

                      </div>

                    ))}

                  </div>

                  {/* TEACHER INFORMATION */}
                  <div
                    className={`mt-8 flex items-center gap-3 rounded-2xl p-4 ${
                      isDark
                        ? "bg-white/[0.06]"
                        : "bg-[#F7F6F2]"
                    }`}
                  >

                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-edus-gold/15 text-edus-gold">

                      <Target size={20} />

                    </div>

                    <div>

                      <p
                        className={`text-[9px] font-bold tracking-[1.5px] ${
                          isDark
                            ? "text-gray-400"
                            : "text-edus-muted"
                        }`}
                      >
                        YOUR COURSE INSTRUCTOR
                      </p>

                      <p className="mt-1 text-sm font-bold">
                        {course.teacher}
                      </p>

                    </div>

                  </div>

                  {/* COURSE BUTTON */}
                  <div className="mt-auto pt-7">

                    <Link
                      to="/courses"
                      className={`group/button flex w-full items-center justify-between rounded-xl px-5 py-4 text-xs font-extrabold tracking-wide transition-all duration-300 ${
                        isDark
                          ? "bg-edus-gold text-edus-navy hover:bg-edus-goldLight"
                          : "bg-edus-navy text-white hover:bg-edus-gold hover:text-edus-navy"
                      }`}
                    >

                      <span>
                        EXPLORE COURSE DETAILS
                      </span>

                      <ArrowUpRight
                        size={19}
                        className="transition-transform duration-300 group-hover/button:translate-x-1 group-hover/button:-translate-y-1"
                      />

                    </Link>

                  </div>

                </div>

                {/* BOTTOM ACCENT */}
                <div className="h-1 w-full bg-gradient-to-r from-edus-gold/40 via-edus-gold to-edus-gold/40" />

              </article>
            );
          })}

        </div>

        {/* BOTTOM FRIENDLY MESSAGE */}
        <div className="mx-auto mt-12 flex max-w-3xl flex-col items-center justify-center gap-3 text-center sm:flex-row">

          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-edus-gold/15 text-[#A48755]">

            <Sparkles size={19} />

          </div>

          <p className="text-sm font-medium text-edus-muted">

            The right guidance can make every concept easier.

          </p>

        </div>

      </div>

    </section>
  );
}
