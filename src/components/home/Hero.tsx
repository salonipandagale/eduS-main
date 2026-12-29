
import { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  GraduationCap,
  BookOpen,
  TrendingUp,
  Sparkles,
  Star,
  Award,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Link } from "react-router-dom";

const results = [
  {
    src: "/images/results/result-01-jee-2026-iit-selection.jpeg",
    alt: "JEE 2026 IIT selection achievement",
    category: "JEE 2026",
    title: "Dreams turning into achievements.",
    label: "IIT SELECTION",
    color: "#EEE9FF",
  },
  {
    src: "/images/results/result-03-mht-cet-mathematics.jpeg",
    alt: "MHT-CET Mathematics achievement",
    category: "MHT-CET",
    title: "Hard work adds up!",
    label: "MATHEMATICS",
    color: "#EAF4FF",
  },
  {
    src: "/images/results/result-04-mht-cet-physics.jpeg",
    alt: "MHT-CET Physics achievement",
    category: "MHT-CET",
    title: "Making concepts count.",
    label: "PHYSICS",
    color: "#E8F6F0",
  },
];

export default function Hero() {
  const [activeResult, setActiveResult] = useState(0);

  const nextResult = () => {
    setActiveResult((current) => (current + 1) % results.length);
  };

  const previousResult = () => {
    setActiveResult(
      (current) => (current - 1 + results.length) % results.length
    );
  };

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveResult((current) => (current + 1) % results.length);
    }, 4500);

    return () => window.clearInterval(timer);
  }, []);

  const current = results[activeResult];

  return (
    <section className="relative overflow-hidden bg-[#F0F2FF] text-[#20243B]">
      <style>{`
        @keyframes stickerFloat {
          0%, 100% { transform: translateY(0) rotate(-5deg); }
          50% { transform: translateY(-12px) rotate(2deg); }
        }

        @keyframes gentleFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-9px); }
        }

        @keyframes popIn {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes resultAppear {
          from { opacity: 0; transform: translateY(12px) scale(.98); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }

        @keyframes wiggle {
          0%, 100% { transform: rotate(-8deg); }
          50% { transform: rotate(8deg); }
        }

        .hero-pop { animation: popIn .8s ease-out both; }
        .hero-pop-delay { animation: popIn .9s .18s ease-out both; }
        .hero-float { animation: gentleFloat 5s ease-in-out infinite; }
        .hero-sticker { animation: stickerFloat 5s ease-in-out infinite; }
        .hero-wiggle { animation: wiggle 3s ease-in-out infinite; }
        .result-appear { animation: resultAppear .45s ease-out both; }

        @media (prefers-reduced-motion: reduce) {
          .hero-pop, .hero-pop-delay, .hero-float,
          .hero-sticker, .hero-wiggle, .result-appear {
            animation: none;
          }
        }
      `}</style>

      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-28 top-20 h-72 w-72 rounded-full bg-[#D8D8FF] opacity-70 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-[#D8F1F0] opacity-80 blur-3xl" />
      <div className="pointer-events-none absolute right-[42%] top-12 h-16 w-16 rounded-full bg-[#FFE8C7] opacity-60 blur-xl" />

      <div className="site-container relative z-10 grid items-center gap-12 py-16 sm:py-20 lg:min-h-[690px] lg:grid-cols-2 lg:gap-10 lg:py-24">

        {/* LEFT SIDE */}
        <div className="hero-pop relative z-10 mx-auto w-full max-w-2xl lg:mx-0">

          <div className="mb-7 inline-flex -rotate-2 items-center gap-2 rounded-full border border-[#D8D9F4] bg-white px-4 py-2.5 shadow-sm">
            <Sparkles size={15} className="text-[#A17BC5]" />
            <span className="text-[10px] font-extrabold tracking-[1.5px] text-[#8063A6] sm:text-xs">
              HEY STUDENT! YOU'RE IN THE RIGHT PLACE
            </span>
          </div>

          <h1 className="font-display text-[47px] font-bold leading-[1.1] tracking-tight sm:text-6xl lg:text-[70px]">
            Your study
            <br />
            era starts
            <br />
            <span className="relative inline-block text-[#8970C4]">
              here.
              <svg
                className="absolute -bottom-2 left-0 w-full"
                viewBox="0 0 180 13"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M4 8 Q90 0 175 7"
                  stroke="#E7AE61"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <span className="hero-wiggle ml-3 inline-block align-middle text-[#E6A957]">
              ✦
            </span>
          </h1>

          <p className="mt-8 max-w-lg text-sm leading-8 text-[#687087] sm:text-base">
            Tough chapters? Big exams? We've got you.
            Learn concepts in a simpler way, build confidence
            and make your academic goals happen with eduS.
          </p>

          {/* Student labels */}
          <div className="mt-6 flex flex-wrap gap-2">
            <span className="rounded-full border border-[#D9D8EF] bg-white px-4 py-2 text-xs font-semibold text-[#5D577B] shadow-sm">
              📚 Class 12 Maharashtra Board
            </span>
            <span className="rounded-full border border-[#D9D8EF] bg-white px-4 py-2 text-xs font-semibold text-[#5D577B] shadow-sm">
              ⚡ MHT-CET Preparation
            </span>
          </div>

          {/* Buttons */}
          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              to="/courses"
              className="group inline-flex items-center gap-3 rounded-2xl bg-[#222842] px-7 py-4 text-xs font-bold tracking-wide text-white shadow-lg shadow-[#222842]/15 transition-all duration-300 hover:-translate-y-1 hover:bg-[#8970C4] hover:shadow-xl"
            >
              LET'S START LEARNING
              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>

            <Link
              to="/results"
              className="inline-flex items-center gap-2 rounded-2xl border border-[#D7C9E9] bg-white px-6 py-4 text-xs font-bold text-[#5E4B83] transition-all duration-300 hover:-translate-y-1 hover:bg-[#F8F4FF]"
            >
              SEE OUR RESULTS
              <ArrowUpRight size={17} />
            </Link>
          </div>

          {/* Bottom highlights */}
          <div className="mt-12 flex flex-wrap items-center gap-6 border-t border-[#DADCF0] pt-7">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-[#8970C4] shadow-sm">
                <GraduationCap size={20} />
              </div>
              <div>
                <p className="text-xs font-bold text-[#30364F]">Learn better</p>
                <p className="text-[10px] text-[#858BA0]">Every single day</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-[#D69A4E] shadow-sm">
                <BookOpen size={19} />
              </div>
              <div>
                <p className="text-xs font-bold text-[#30364F]">Feel confident</p>
                <p className="text-[10px] text-[#858BA0]">One concept at a time</p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE: STUDENT RESULTS SLIDER */}
        <div className="hero-pop-delay relative mx-auto w-full max-w-[510px]">

          <div className="relative rounded-[32px] border border-white/80 bg-[#DCDDF7] p-4 shadow-[0_25px_70px_rgba(100,95,160,0.12)] sm:p-7">

            {/* Decorative background */}
            <div className="pointer-events-none absolute -right-5 -top-5 h-28 w-28 rounded-full bg-[#F9DDAF]" />
            <div className="pointer-events-none absolute -bottom-6 -left-5 h-32 w-32 rounded-full bg-[#BFE5E1]" />

            {/* Header */}
            <div className="relative z-10 flex items-center justify-between gap-3">
              <div>
                <p className="text-[10px] font-extrabold tracking-[2px] text-[#776A9C]">
                  LITTLE WINS. BIG DREAMS.
                </p>
                <h2 className="mt-1 text-lg font-extrabold text-[#30304D] sm:text-xl">
                  Look what our students did! ♡
                </h2>
              </div>

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white text-[#9276C4] shadow-sm">
                <Award size={20} />
              </div>
            </div>

            {/* Result poster */}
            <div className="relative z-10 mt-5 rounded-[24px] bg-white p-3 shadow-lg shadow-[#7169A0]/10 sm:p-4">

              {/* Poster top label */}
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="rounded-full bg-[#F0EDFF] px-3 py-1.5 text-[9px] font-extrabold tracking-widest text-[#8970C4]">
                  {current.category}
                </span>

                <span className="flex items-center gap-1 text-[9px] font-bold text-[#B18A4D]">
                  <Sparkles size={12} />
                  STUDENT ACHIEVEMENT
                </span>
              </div>

              {/* Actual result image */}
              <div
                key={current.src}
                className="result-appear flex h-[290px] items-center justify-center overflow-hidden rounded-2xl bg-[#F7F7FB] sm:h-[340px]"
              >
                <img
                  src={current.src}
                  alt={current.alt}
                  className="h-full w-full object-contain"
                  loading="eager"
                />
              </div>

              {/* Caption */}
              <div className="mt-4 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[9px] font-extrabold tracking-[1.5px] text-[#A18ABB]">
                    {current.label}
                  </p>
                  <p className="mt-1 text-sm font-extrabold text-[#30304F] sm:text-base">
                    {current.title}
                  </p>
                </div>

                <Link
                  to="/results"
                  aria-label="Explore all student results"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#222842] text-white transition hover:bg-[#8970C4]"
                >
                  <ArrowUpRight size={19} />
                </Link>
              </div>
            </div>

            {/* Slider controls */}
            <div className="relative z-10 mt-5 flex items-center justify-between">

              {/* Slide indicators */}
              <div className="flex items-center gap-2">
                {results.map((result, index) => (
                  <button
                    key={result.src}
                    type="button"
                    onClick={() => setActiveResult(index)}
                    aria-label={`Show result ${index + 1}`}
                    aria-current={activeResult === index ? "true" : undefined}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      activeResult === index
                        ? "w-8 bg-[#8970C4]"
                        : "w-2 bg-[#A9A2C8]/50 hover:bg-[#8970C4]"
                    }`}
                  />
                ))}
                <span className="ml-2 text-[10px] font-bold text-[#77748D]">
                  {activeResult + 1} / {results.length}
                </span>
              </div>

              {/* Previous / next */}
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={previousResult}
                  aria-label="Previous result"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white bg-white text-[#5E4B83] shadow-sm transition hover:bg-[#F0EDFF]"
                >
                  <ChevronLeft size={18} />
                </button>

                <button
                  type="button"
                  onClick={nextResult}
                  aria-label="Next result"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white bg-white text-[#5E4B83] shadow-sm transition hover:bg-[#F0EDFF]"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>

            {/* Floating stickers */}
            <div className="hero-sticker absolute -left-16 top-[32%] z-20 hidden rounded-2xl bg-[#FFE6B9] px-4 py-3 shadow-lg sm:block">
              <div className="flex items-center gap-2">
                <Star size={17} className="fill-[#D99A3F] text-[#D99A3F]" />
                <span className="text-[10px] font-extrabold tracking-wide text-[#805D31]">
                  HARD WORK PAYS OFF!
                </span>
              </div>
            </div>

            <div className="hero-float absolute -bottom-4 right-0 z-20 rounded-2xl bg-[#C6E9DF] px-4 py-3 shadow-lg sm:-right-5">
              <div className="flex items-center gap-2">
                <Sparkles size={17} className="text-[#4D9C7C]" />
                <span className="text-[10px] font-extrabold text-[#376F5B]">
                  YOUR TURN TO SHINE ♡
                </span>
              </div>
            </div>

          </div>

          <p className="mt-7 text-center text-[10px] font-bold tracking-[2px] text-[#85829B]">
            REAL STUDENTS. REAL ACHIEVEMENTS. ♡
          </p>
        </div>
      </div>
    </section>
  );
}
