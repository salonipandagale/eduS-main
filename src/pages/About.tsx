
import {
  Wallet,
  Languages,
  GraduationCap,
  Target,
  BookOpen,
  Trophy,
  ArrowRight,
  Lightbulb,
  Youtube,
  ExternalLink,
  Atom,
  FlaskConical,
  Dna,
  Calculator,
  Sparkles,
  Star,
  Crown,
  Award,
} from "lucide-react";

import { Link } from "react-router-dom";

const YOUTUBE_URL =
  "https://youtube.com/@saraswaticoachingclasses-ns3ov?si=UMwUdCaEzvBC3AzD";

const features = [
  {
    icon: Wallet,
    title: "Affordable Education",
    description:
      "We believe quality education should be accessible. Our aim is to offer valuable learning experiences at student-friendly prices.",
  },
  {
    icon: Languages,
    title: "Marathi-Friendly Learning",
    description:
      "Understanding concepts becomes easier when explained in a familiar language. We value comfortable and accessible learning.",
  },
  {
    icon: GraduationCap,
    title: "Experienced Educators",
    description:
      "Learn through the guidance of knowledgeable educators who focus on conceptual clarity and effective teaching.",
  },
  {
    icon: Target,
    title: "Exam-Focused Preparation",
    description:
      "Our learning approach is aligned with Class 12 Maharashtra Board and MHT CET preparation requirements.",
  },
  {
    icon: BookOpen,
    title: "Structured Courses",
    description:
      "Organised subject-wise courses help students follow a clear learning path and prepare systematically.",
  },
  {
    icon: Trophy,
    title: "Student Achievement",
    description:
      "We encourage consistent effort, strong fundamentals and continuous progress towards academic goals.",
  },
];

const subjects = [
  {
    icon: Calculator,
    name: "Mathematics",
    subtitle: "Think. Solve. Discover.",
    number: "01",
    color: "bg-[#FFF2D9]",
    iconColor: "text-[#A66B20]",
    accent: "bg-[#E8B86D]",
    hover: "hover:bg-[#FBE7C4]",
  },
  {
    icon: Atom,
    name: "Physics",
    subtitle: "Explore how things work.",
    number: "02",
    color: "bg-[#E7F1FF]",
    iconColor: "text-[#356CA8]",
    accent: "bg-[#8BB8E8]",
    hover: "hover:bg-[#D9E9FC]",
  },
  {
    icon: FlaskConical,
    name: "Chemistry",
    subtitle: "Discover the magic of matter.",
    number: "03",
    color: "bg-[#F0EAFE]",
    iconColor: "text-[#8061B5]",
    accent: "bg-[#B6A0E5]",
    hover: "hover:bg-[#E7DDFC]",
  },
  {
    icon: Dna,
    name: "Biology",
    subtitle: "Understand the world of life.",
    number: "04",
    color: "bg-[#E6F5E9]",
    iconColor: "text-[#43865A]",
    accent: "bg-[#91C9A0]",
    hover: "hover:bg-[#D8EEDD]",
  },
];

export default function About() {
  return (
    <main className="bg-[#FAF9F6]">

      {/* GRAND LEGACY CELEBRATION HERO */}
      <section className="legacy-hero relative overflow-hidden text-[#14243B]">

        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-[#FFF8E8] via-[#E9D19D] to-[#C5A46D]" />

          <div className="legacy-light legacy-light-one" />
          <div className="legacy-light legacy-light-two" />
          <div className="legacy-light legacy-light-three" />

          <div className="legacy-gold-texture absolute inset-0" />

          <div className="absolute -right-40 -top-48 h-[600px] w-[600px] rounded-full border border-white/40" />
          <div className="absolute -right-20 -top-28 h-[450px] w-[450px] rounded-full border border-[#A78346]/20" />
          <div className="absolute -bottom-60 -left-40 h-[500px] w-[500px] rounded-full border border-white/40" />

          <span className="legacy-sparkle sparkle-one">✦</span>
          <span className="legacy-sparkle sparkle-two">✧</span>
          <span className="legacy-sparkle sparkle-three">✦</span>
          <span className="legacy-sparkle sparkle-four">✧</span>
          <span className="legacy-sparkle sparkle-five">✦</span>
          <span className="legacy-sparkle sparkle-six">✧</span>
          <span className="legacy-sparkle sparkle-seven">✦</span>
          <span className="legacy-sparkle sparkle-eight">✧</span>
        </div>

        <div className="pointer-events-none absolute inset-3 z-[1] border border-[#9C793F]/20 sm:inset-5">
          <div className="absolute left-0 top-0 h-12 w-12 border-l-2 border-t-2 border-[#9C793F]/50" />
          <div className="absolute right-0 top-0 h-12 w-12 border-r-2 border-t-2 border-[#9C793F]/50" />
          <div className="absolute bottom-0 left-0 h-12 w-12 border-b-2 border-l-2 border-[#9C793F]/50" />
          <div className="absolute bottom-0 right-0 h-12 w-12 border-b-2 border-r-2 border-[#9C793F]/50" />
        </div>

        <div className="site-container relative z-10 pb-16 pt-9 sm:pb-20 sm:pt-12 lg:pb-24 lg:pt-14">

          <div className="legacy-intro mx-auto flex w-fit items-center gap-3 border border-[#876A39]/30 bg-white/30 px-5 py-2.5 backdrop-blur-sm">
            <Sparkles size={15} className="text-[#86652F]" />
            <span className="text-[9px] font-bold tracking-[3px] text-[#72552A] sm:text-[10px]">
              A SPECIAL CELEBRATION OF OUR JOURNEY
            </span>
            <Sparkles size={15} className="text-[#86652F]" />
          </div>

          <div className="mx-auto mt-8 grid max-w-6xl items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">

            <div className="legacy-text-content text-center lg:text-left">

              <div className="flex items-center justify-center gap-3 lg:justify-start">
                <div className="h-px w-9 bg-[#9B783E]" />
                <p className="text-[10px] font-bold tracking-[3px] text-[#795A2D]">
                  SARASWATI COACHING CLASSES
                </p>
                <div className="h-px w-9 bg-[#9B783E] lg:hidden" />
              </div>

              <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl lg:text-[65px]">
                A legacy
                <br />
                worth
                <span className="legacy-heading-gold italic">
                  {" "}celebrating.
                </span>
              </h1>

              <div className="mt-6 flex items-center justify-center gap-3 lg:justify-start">
                <div className="h-px w-12 bg-[#9B783E]" />
                <Crown size={19} className="text-[#9B783E]" />
                <div className="h-px w-12 bg-[#9B783E]" />
              </div>

              <h2 className="mt-6 font-display text-2xl font-medium leading-snug text-[#253751] sm:text-3xl">
                Celebrating the journey.
                <br />
                <span className="italic text-[#8B6937]">
                  Embracing the future.
                </span>
              </h2>

              <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#4F5360] sm:text-base lg:mx-0">
                From Saraswati Coaching Classes to eduS —
                a journey rooted in the belief that every student
                deserves a better learning experience. The legacy
                continues, now in a new digital chapter.
              </p>

              <div className="mt-8 flex flex-wrap justify-center gap-4 lg:justify-start">

                <Link
                  to="/courses"
                  className="group inline-flex items-center gap-3 bg-[#14243B] px-7 py-4 text-[10px] font-bold tracking-[2px] text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#253D5D]"
                >
                  DISCOVER eduS
                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>

                <a
                  href={YOUTUBE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#14243B]/40 bg-white/20 px-6 py-4 text-[10px] font-bold tracking-[2px] text-[#14243B] transition-all duration-300 hover:bg-white/60"
                >
                  <Youtube size={16} />
                  OUR JOURNEY
                </a>

              </div>
            </div>

            {/* RIGHT LOGO SHOWCASE */}
            <div className="legacy-logo-stage relative mx-auto w-full max-w-[420px]">

              <div className="legacy-ring legacy-ring-one" />
              <div className="legacy-ring legacy-ring-two" />

              <Star className="absolute -left-2 top-[13%] text-[#956F32]" size={22} />
              <Sparkles className="absolute -right-2 bottom-[19%] text-[#956F32]" size={25} />

              <div className="relative z-10 border border-[#A17B40]/50 bg-[#FFFDF8]/70 p-3 shadow-[0_25px_65px_rgba(84,61,27,0.20)] backdrop-blur-sm sm:p-5">

                <div className="border border-[#B99B66]/40 p-5 sm:p-7">

                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-bold tracking-[2.5px] text-[#896B3B]">
                      OUR FOUNDATION
                    </span>
                    <Award size={21} className="text-[#A17B40]" />
                  </div>

                  <div className="my-5 flex items-center justify-center gap-3">
                    <div className="h-px flex-1 bg-[#B99B66]/40" />
                    <Sparkles size={15} className="text-[#A17B40]" />
                    <div className="h-px flex-1 bg-[#B99B66]/40" />
                  </div>

                  <div className="flex min-h-[240px] items-center justify-center bg-white p-4 sm:min-h-[270px]">
                    <img
                      src="/images/saraswati-logo.jpeg"
                      alt="Saraswati Coaching Classes logo"
                      className="legacy-logo-image max-h-[225px] w-full object-contain sm:max-h-[250px]"
                    />
                  </div>

                  <div className="mt-5 text-center">
                    <p className="font-display text-xl font-semibold text-[#14243B] sm:text-2xl">
                      Saraswati Coaching Classes
                    </p>
                    <p className="mt-2 text-[9px] font-semibold tracking-[3px] text-[#987543]">
                      A JOURNEY OF LEARNING
                    </p>
                  </div>

                </div>
              </div>

              <div className="legacy-seal absolute -bottom-7 -right-2 z-20 flex h-[105px] w-[105px] flex-col items-center justify-center rounded-full border border-[#F5E5BF] bg-[#14243B] text-center text-white shadow-xl sm:-right-7">
                <Sparkles size={17} className="text-[#E7C98F]" />
                <span className="mt-1 text-[8px] tracking-[2px] text-[#E7C98F]">
                  ROOTED IN
                </span>
                <span className="font-display text-sm italic">
                  Legacy
                </span>
              </div>

            </div>

          </div>

          <div className="mt-20 border-t border-[#8B6937]/30 pt-6">
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-center sm:justify-between">

              <p className="text-[9px] font-bold tracking-[2px] text-[#795A2D]">
                LEARNING • GROWTH • ACHIEVEMENT
              </p>

              <div className="flex items-center gap-3">
                <div className="h-px w-7 bg-[#9B783E]/60" />
                <p className="font-display text-lg italic text-[#253751]">
                  The best is yet to come.
                </p>
                <div className="h-px w-7 bg-[#9B783E]/60" />
              </div>

            </div>
          </div>

        </div>
      </section>


      {/* WHO WE ARE + SUBJECT DISCOVERY */}
      <section className="relative overflow-hidden bg-[#FAF9F6] py-20 sm:py-24 lg:py-28">
        <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-[#E8D9B9]/20 blur-3xl" />
        <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-[#DCE8F4]/30 blur-3xl" />

        <div className="site-container relative z-10">

          <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">

            {/* LEFT: WHO WE ARE */}
            <div className="max-w-xl">

              <div className="inline-flex items-center gap-2 rounded-full border border-[#C5A46D]/40 bg-[#F5F0E6] px-4 py-2">
                <Sparkles size={14} className="text-[#A48755]" />
                <p className="section-label !mb-0">
                  WHO WE ARE
                </p>
              </div>

              <h2 className="section-heading mt-6">
                Education that makes
                <span className="italic text-[#A48755]">
                  {" "}a difference.
                </span>
              </h2>

              <div className="gold-divider mt-7" />

              <p className="section-description mt-7">
                eduS is an online education initiative focused on
                providing structured, accessible and engaging learning
                experiences for students.
              </p>

              <p className="section-description mt-4">
                With a focus on Class 12 Maharashtra State Board and
                MHT CET preparation, we aim to help students strengthen
                their understanding, approach their studies with
                confidence and work towards their academic ambitions.
              </p>

              <div className="mt-7 flex items-start gap-4 rounded-xl border border-[#E8E1D4] bg-white p-5 shadow-sm sm:p-6">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F5EBD8]">
                  <Lightbulb size={22} className="text-[#A48755]" />
                </div>

                <div>
                  <p className="font-display text-lg font-semibold text-edus-navy">
                    A simple belief.
                  </p>
                  <p className="mt-1 text-sm leading-6 text-edus-muted">
                    Every student deserves the opportunity to learn better.
                  </p>
                </div>
              </div>

            </div>


            {/* RIGHT: CURIOSITY + FOUR SUBJECTS */}
            <div className="relative">

              {/* Decorative background shape */}
              <div className="absolute -right-3 -top-3 h-full w-full rounded-2xl bg-[#EDE7DA]" />

              <div className="relative overflow-hidden rounded-2xl border border-[#E5DED1] bg-white p-5 shadow-[0_18px_50px_rgba(31,42,58,0.08)] sm:p-7 md:p-8">

                {/* Heading */}
                <div className="relative">

                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 text-[10px] font-bold tracking-[2px] text-[#A48755] sm:text-xs">
                      <Sparkles size={15} />
                      THE WORLD OF LEARNING
                    </span>

                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F7F0E3]">
                      <Star size={19} className="text-[#B18B4D]" />
                    </div>
                  </div>

                  <h3 className="mt-5 font-display text-3xl font-semibold leading-tight text-edus-navy sm:text-4xl">
                    Curiosity has
                    <span className="block italic text-[#A48755]">
                      no limits.
                    </span>
                  </h3>

                  <p className="mt-3 max-w-md text-sm leading-7 text-edus-muted">
                    Every subject opens a new door. Pick up an idea,
                    ask questions, explore concepts and discover
                    something amazing along the way.
                  </p>

                </div>

                {/* SUBJECT CARDS */}
                <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4">

                  {subjects.map((subject) => {
                    const Icon = subject.icon;

                    return (
                      <div
                        key={subject.name}
                        className={`subject-card group relative min-h-[155px] overflow-hidden rounded-xl border border-black/[0.04] p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:min-h-[175px] sm:p-5 ${subject.color} ${subject.hover}`}
                      >

                        {/* Decorative circle */}
                        <div className="pointer-events-none absolute -right-7 -top-7 h-24 w-24 rounded-full border border-current opacity-[0.08] transition-transform duration-500 group-hover:scale-125" />

                        <div className="relative flex items-start justify-between gap-2">

                          <div className={`flex h-11 w-11 items-center justify-center rounded-xl bg-white/80 shadow-sm transition-transform duration-300 group-hover:rotate-[-7deg] group-hover:scale-110 sm:h-12 sm:w-12 ${subject.iconColor}`}>
                            <Icon size={24} strokeWidth={1.8} />
                          </div>

                          <span className="text-[10px] font-bold tracking-wider text-[#14243B]/35">
                            {subject.number}
                          </span>

                        </div>

                        <div className="relative mt-5">
                          <h4 className="font-display text-base font-bold text-[#14243B] sm:text-lg">
                            {subject.name}
                          </h4>

                          <p className="mt-1 text-[10px] leading-5 text-[#39465A]/75 sm:text-xs">
                            {subject.subtitle}
                          </p>
                        </div>

                        <div className={`absolute bottom-0 left-0 h-1 w-0 transition-all duration-500 group-hover:w-full ${subject.accent}`} />

                      </div>
                    );
                  })}

                </div>

                {/* Bottom message */}
                <div className="mt-6 flex items-center justify-center gap-2 border-t border-[#EEEAE2] pt-5 text-center">
                  <Sparkles size={14} className="shrink-0 text-[#B18B4D]" />
                  <p className="text-xs font-semibold text-[#596477] sm:text-sm">
                    Learn something new. Every single day.
                  </p>
                  <Sparkles size={14} className="shrink-0 text-[#B18B4D]" />
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>


      {/* FEATURES */}
      <section className="section-space bg-[#FAF9F6]">
        <div className="site-container">

          <div className="mx-auto max-w-3xl text-center">
            <p className="section-label">THE eduS DIFFERENCE</p>

            <h2 className="section-heading mt-5">
              What makes learning
              <span className="italic text-[#A48755]">
                {" "}better?
              </span>
            </h2>

            <div className="gold-divider mx-auto mt-6" />

            <p className="section-description mt-6">
              A student-first approach built around accessible education,
              thoughtful teaching and focused preparation.
            </p>
          </div>

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              const dark = index === 0 || index === 3 || index === 4;

              return (
                <div
                  key={feature.title}
                  className={`group relative min-h-[250px] border border-[#E9E5DC] p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl ${
                    dark
                      ? "bg-edus-navy text-white"
                      : "bg-white text-edus-navy"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <Icon
                      size={30}
                      className="text-[#C5A46D] transition-transform duration-300 group-hover:scale-110"
                    />

                    <span
                      className={`font-display text-3xl ${
                        dark ? "text-white/20" : "text-[#A48755]/40"
                      }`}
                    >
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-7 text-lg font-bold">
                    {feature.title}
                  </h3>

                  <p
                    className={`mt-3 text-sm leading-7 ${
                      dark ? "text-gray-300" : "text-edus-muted"
                    }`}
                  >
                    {feature.description}
                  </p>

                  <div className="absolute bottom-0 left-0 h-[2px] w-12 bg-[#C5A46D] transition-all duration-300 group-hover:w-full" />
                </div>
              );
            })}
          </div>

        </div>
      </section>


      {/* OUR LEGACY */}
      <section className="bg-[#F0EEE8] py-20 md:py-28">
        <div className="site-container">

          <div className="mx-auto max-w-3xl text-center">
            <p className="section-label">OUR ROOTS. OUR JOURNEY.</p>

            <h2 className="section-heading mt-5">
              A legacy that continues
              <span className="italic text-[#A48755]">
                {" "}with eduS.
              </span>
            </h2>

            <div className="gold-divider mx-auto mt-6" />
          </div>

          <div className="mx-auto mt-14 grid max-w-5xl items-center overflow-hidden border border-[#DED8CC] bg-white shadow-sm md:grid-cols-2">

            <div className="flex min-h-[320px] items-center justify-center bg-white p-8 sm:p-12">
              <a
                href={YOUTUBE_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Saraswati Coaching Classes YouTube channel"
                className="group block w-full max-w-[340px]"
              >
                <img
                  src="/images/saraswati-logo.jpeg"
                  alt="Saraswati Coaching Classes logo"
                  className="mx-auto max-h-[260px] w-full object-contain transition-transform duration-500 group-hover:scale-105"
                />
              </a>
            </div>

            <div className="bg-edus-navy px-8 py-12 text-white sm:px-10">
              <p className="text-[10px] font-bold tracking-[3px] text-[#D7BD8B]">
                SARASWATI COACHING CLASSES
              </p>

              <h3 className="mt-5 font-display text-3xl leading-tight sm:text-4xl">
                The legacy continues.
              </h3>

              <p className="mt-5 text-sm leading-7 text-gray-300">
                The journey of Saraswati Coaching Classes continues
                in a new digital chapter — eduS.
              </p>

              <a
                href={YOUTUBE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-9 inline-flex items-center gap-3 border border-[#D7BD8B] px-6 py-4 text-xs font-bold tracking-wider text-[#D7BD8B] transition-all duration-300 hover:bg-[#D7BD8B] hover:text-edus-navy"
              >
                <Youtube size={19} />
                VISIT YOUTUBE CHANNEL
                <ExternalLink size={15} />
              </a>
            </div>

          </div>
        </div>
      </section>


      {/* VISION */}
      <section className="relative overflow-hidden bg-[#101D32] py-24 text-white md:py-32">

        <div className="pointer-events-none absolute -right-40 -top-40 h-[550px] w-[550px] rounded-full border border-[#D7BD8B]/10" />
        <div className="pointer-events-none absolute -right-20 -top-20 h-[400px] w-[400px] rounded-full border border-[#D7BD8B]/10" />

        <div className="site-container relative z-10 max-w-4xl text-center">
          <Lightbulb size={38} className="mx-auto text-[#D7BD8B]" />

          <p className="section-label mt-6 !text-[#D7BD8B]">
            OUR VISION
          </p>

          <h2 className="mt-5 font-display text-3xl leading-tight sm:text-5xl">
            Making meaningful education
            <span className="italic text-[#D7BD8B]">
              {" "}accessible to every learner.
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-2xl text-sm leading-8 text-gray-300">
            We aspire to create a learning environment where
            students can understand better, prepare confidently
            and pursue their ambitions with determination.
          </p>

          <Link to="/courses" className="btn-gold mt-9">
            EXPLORE OUR COURSES
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>


      {/* GOLDEN CELEBRATION ANIMATIONS */}
      <style>{`
        .legacy-hero {
          isolation: isolate;
          background: #E9D19D;
        }

        .legacy-gold-texture {
          background-image:
            radial-gradient(ellipse at 20% 20%, rgba(255,255,255,.45), transparent 35%),
            radial-gradient(ellipse at 80% 30%, rgba(255,255,255,.35), transparent 32%),
            radial-gradient(ellipse at 55% 85%, rgba(255,255,255,.25), transparent 35%);
        }

        .legacy-light {
          position: absolute;
          border-radius: 50%;
          filter: blur(65px);
          pointer-events: none;
          animation: goldenGlow 7s ease-in-out infinite alternate;
        }

        .legacy-light-one {
          width: 300px;
          height: 300px;
          top: 5%;
          left: 10%;
          background: rgba(255,255,255,.45);
        }

        .legacy-light-two {
          width: 350px;
          height: 350px;
          right: 5%;
          bottom: 0;
          background: rgba(255,246,213,.5);
          animation-delay: 2s;
        }

        .legacy-light-three {
          width: 180px;
          height: 180px;
          top: 35%;
          left: 48%;
          background: rgba(255,255,255,.35);
          animation-delay: 3s;
        }

        .legacy-intro {
          animation: legacyReveal .9s ease-out both;
        }

        .legacy-text-content {
          animation: legacyReveal 1s ease-out .1s both;
        }

        .legacy-logo-stage {
          animation: legacyLogoReveal 1.2s ease-out .25s both;
        }

        .legacy-logo-image {
          animation: logoGentleReveal 1.4s ease-out .5s both;
        }

        .legacy-heading-gold {
          background: linear-gradient(
            100deg,
            #79572D,
            #B48A49,
            #725126,
            #C19B5D,
            #79572D
          );
          background-size: 200% auto;
          background-clip: text;
          -webkit-background-clip: text;
          color: transparent;
          animation: headingGold 6s linear infinite;
        }

        .legacy-sparkle {
          position: absolute;
          z-index: 2;
          color: rgba(255,255,255,.9);
          text-shadow: 0 0 12px rgba(255,255,255,.9);
          animation: sparkleDance 4s ease-in-out infinite;
        }

        .sparkle-one {
          left: 8%;
          top: 18%;
          font-size: 22px;
        }

        .sparkle-two {
          left: 28%;
          top: 8%;
          font-size: 19px;
          animation-delay: 1s;
        }

        .sparkle-three {
          left: 52%;
          top: 15%;
          font-size: 15px;
          animation-delay: 2s;
        }

        .sparkle-four {
          right: 12%;
          top: 25%;
          font-size: 25px;
          animation-delay: .6s;
        }

        .sparkle-five {
          left: 18%;
          bottom: 15%;
          font-size: 18px;
          animation-delay: 1.8s;
        }

        .sparkle-six {
          right: 28%;
          bottom: 12%;
          font-size: 22px;
          animation-delay: 2.5s;
        }

        .sparkle-seven {
          right: 7%;
          bottom: 42%;
          font-size: 16px;
          animation-delay: 1.2s;
        }

        .sparkle-eight {
          left: 48%;
          bottom: 7%;
          font-size: 15px;
          animation-delay: 3s;
        }

        .legacy-ring {
          position: absolute;
          left: 50%;
          top: 50%;
          border: 1px solid rgba(139,105,55,.35);
          border-radius: 50%;
          pointer-events: none;
        }

        .legacy-ring-one {
          width: 118%;
          height: 80%;
          transform: translate(-50%, -50%) rotate(-25deg);
          animation: ringRotate 30s linear infinite;
        }

        .legacy-ring-two {
          width: 110%;
          height: 95%;
          transform: translate(-50%, -50%) rotate(25deg);
          animation: ringRotateReverse 35s linear infinite;
        }

        .legacy-seal {
          animation: sealFloat 5s ease-in-out infinite;
        }

        /* Subject card entrance and hover */
        .subject-card {
          animation: subjectAppear .65s ease-out both;
        }

        .subject-card:nth-child(2) {
          animation-delay: .08s;
        }

        .subject-card:nth-child(3) {
          animation-delay: .16s;
        }

        .subject-card:nth-child(4) {
          animation-delay: .24s;
        }

        @keyframes subjectAppear {
          from {
            opacity: 0;
            transform: translateY(14px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes legacyReveal {
          from {
            opacity: 0;
            transform: translateY(22px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes legacyLogoReveal {
          from {
            opacity: 0;
            transform: translateY(25px) scale(.96);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes logoGentleReveal {
          from {
            opacity: 0;
            transform: scale(.94);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes headingGold {
          to {
            background-position: 200% center;
          }
        }

        @keyframes goldenGlow {
          from {
            opacity: .45;
            transform: scale(.9);
          }
          to {
            opacity: .9;
            transform: scale(1.15);
          }
        }

        @keyframes sparkleDance {
          0%, 100% {
            opacity: .35;
            transform: scale(.7) rotate(0deg);
          }
          50% {
            opacity: 1;
            transform: scale(1.25) rotate(35deg);
          }
        }

        @keyframes ringRotate {
          from {
            rotate: 0deg;
          }
          to {
            rotate: 360deg;
          }
        }

        @keyframes ringRotateReverse {
          from {
            rotate: 360deg;
          }
          to {
            rotate: 0deg;
          }
        }

        @keyframes sealFloat {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-7px);
          }
        }

        @media (max-width: 1023px) {
          .legacy-logo-stage {
            margin-top: 10px;
          }
        }

        @media (max-width: 640px) {
          .legacy-hero .site-container {
            padding-top: 35px;
          }

          .legacy-sparkle {
            opacity: .55;
          }

          .legacy-logo-stage {
            max-width: calc(100% - 18px);
          }

          .legacy-ring-one {
            width: 112%;
          }

          .legacy-ring-two {
            width: 105%;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .legacy-hero *,
          .legacy-hero *::before,
          .legacy-hero *::after,
          .subject-card {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

    </main>
  );
}
