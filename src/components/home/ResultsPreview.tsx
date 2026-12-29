import { ArrowRight, Award, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

const highlights = [
  { src: "/images/results/result-01-jee-2026-iit-selection.jpeg", alt: "JEE 2026 IIT selection achievement" },
  { src: "/images/results/result-03-mht-cet-mathematics.jpeg", alt: "MHT-CET Mathematics achievement" },
  { src: "/images/results/result-04-mht-cet-physics.jpeg", alt: "MHT-CET Physics achievement" },
];

export default function ResultsPreview() {
  return (
    <section className="relative overflow-hidden bg-[#F2F6FF] py-20 sm:py-24">
      <div className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full border border-blue-200/70" />
      <div className="pointer-events-none absolute -bottom-40 -left-24 h-96 w-96 rounded-full border border-edus-gold/20" />
      <div className="site-container relative">
        <div className="grid items-center gap-12 lg:grid-cols-[.9fr_1.1fr]">
          <div>
            <span className="section-pill"><Award size={15} /> STUDENT ACHIEVEMENTS</span>
            <h2 className="section-heading mt-5">Their hard work.<br /><span className="text-[#B18B4D]">Their proud moments.</span></h2>
            <p className="section-description mt-5 max-w-lg">Every result represents effort, consistency and a goal worked towards. Explore achievements shared by our students.</p>
            <Link to="/results" className="btn-gold mt-8">EXPLORE ALL RESULTS <ArrowRight size={17} /></Link>
            <div className="mt-7 flex items-center gap-2 text-xs font-semibold text-slate-500"><Sparkles size={15} className="text-[#B18B4D]" /> Real result posters from our gallery</div>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:gap-5">
            {highlights.map((item, index) => (
              <Link to="/results" key={item.src} className={`result-preview-card group overflow-hidden rounded-3xl border border-white bg-white p-2 shadow-[0_12px_35px_rgba(24,48,85,.09)] ${index === 0 ? "col-span-2 mx-auto w-[72%] sm:w-[58%]" : ""}`}>
                <div className="overflow-hidden rounded-2xl bg-slate-100"><img src={item.src} alt={item.alt} loading="lazy" className="h-[190px] w-full object-cover transition duration-500 group-hover:scale-105 sm:h-[220px]" /></div>
                <div className="flex items-center justify-between px-2 pb-1 pt-3"><span className="text-[10px] font-extrabold tracking-wider text-slate-500">VIEW ACHIEVEMENT</span><ArrowRight size={16} className="text-edus-gold transition group-hover:translate-x-1" /></div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
