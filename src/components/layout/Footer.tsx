
import { Link } from "react-router-dom";
import {
  Youtube,
  ArrowUpRight,
  MapPin,
  Phone,
  MessageCircle,
  GraduationCap,
} from "lucide-react";

const contacts = [
  {
    number: "9767375777",
    display: "97673 75777",
  },
  {
    number: "8855889788",
    display: "88558 89788",
  },
];

const youtubeUrl =
  "https://youtube.com/@saraswaticoachingclasses-ns3ov?si=UMwUdCaEzvBC3AzD";

const address =
  "Office of Saraswati Coaching Classes, Near Havells Gallery, opposite Hero Honda Showroom, Ring Road, Warud – 444906, Amravati, Maharashtra.";

const footerLinks = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Our Courses", path: "/courses" },
  { name: "Student Results", path: "/results" },
  { name: "Contact Us", path: "/contact" },
];

const courses = [
  {
    title: "Class 12 Mathematics",
    subtitle: "Maharashtra Board + MHT-CET",
  },
  {
    title: "Class 12 Physics",
    subtitle: "Maharashtra Board + MHT-CET",
  },
  {
    title: "Mathematics + Physics",
    subtitle: "Special Combo Pack",
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#0B1525] text-white">

      {/* SUBTLE DECORATIVE BACKGROUND */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-edus-gold/[0.04] blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-32 h-80 w-80 rounded-full bg-blue-400/[0.04] blur-3xl" />

      <div className="site-container relative pt-16 sm:pt-20">

        {/* TOP FOOTER CONTENT */}
        <div className="grid grid-cols-1 gap-12 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">

          {/* BRAND */}
          <div>
            <Link
              to="/"
              className="mb-6 inline-flex items-center gap-3"
              aria-label="eduS Home"
            >
              <div className="flex h-[60px] w-[60px] items-center justify-center rounded-full bg-white p-1.5 shadow-lg">
                <img
                  src="/images/edus-logo.webp"
                  alt="eduS Logo"
                  className="h-full w-full rounded-full object-contain"
                />
              </div>

              <div>
                <h2 className="text-2xl font-extrabold tracking-tight">
                  eduS
                </h2>
                <p className="mt-1 text-[9px] font-bold uppercase tracking-[2px] text-edus-gold">
                  Learn. Grow. Achieve.
                </p>
              </div>
            </Link>

            <p className="max-w-xs text-sm leading-7 text-gray-400">
              Making learning simpler and helping students prepare with
              confidence for Class 12 Maharashtra Board and MHT-CET.
            </p>

            <p className="mt-5 max-w-xs text-xs leading-6 text-gray-500">
              Continuing the educational legacy of Saraswati Coaching
              Classes in a new digital chapter.
            </p>

            {/* SOCIAL LINKS */}
            <div className="mt-7 flex items-center gap-3">
              <a
                href={youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Saraswati Coaching Classes on YouTube"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-gray-300 transition-all duration-300 hover:-translate-y-1 hover:border-edus-gold hover:bg-edus-gold hover:text-edus-navy"
              >
                <Youtube size={19} />
              </a>
            </div>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="text-sm font-bold tracking-wide">
              QUICK LINKS
            </h3>

            <div className="mb-6 mt-4 h-[3px] w-9 rounded-full bg-edus-gold" />

            <div className="flex flex-col gap-4 text-sm text-gray-400">
              {footerLinks.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="group flex w-fit items-center gap-2 transition-colors hover:text-edus-gold"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-edus-gold/60 transition-all group-hover:scale-125 group-hover:bg-edus-gold" />
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          {/* OUR COURSES */}
          <div>
            <h3 className="text-sm font-bold tracking-wide">
              OUR COURSES
            </h3>

            <div className="mb-6 mt-4 h-[3px] w-9 rounded-full bg-edus-gold" />

            <div className="flex flex-col gap-5">
              {courses.map((course) => (
                <Link
                  key={course.title}
                  to="/courses"
                  className="group flex items-start gap-3 text-gray-400 transition-colors hover:text-edus-gold"
                >
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-edus-gold/10 text-edus-gold transition-all group-hover:bg-edus-gold group-hover:text-edus-navy">
                    <GraduationCap size={18} />
                  </div>

                  <span className="pt-0.5 text-sm font-medium">
                    {course.title}
                    <span className="mt-1 block text-xs leading-5 text-gray-500">
                      {course.subtitle}
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* CONTACT INFORMATION */}
          <div>
            <h3 className="text-sm font-bold tracking-wide">
              LET'S CONNECT
            </h3>

            <div className="mb-6 mt-4 h-[3px] w-9 rounded-full bg-edus-gold" />

            <p className="mb-5 text-sm leading-7 text-gray-400">
              Have questions about our courses? Reach out to us.
              We'd be happy to help you!
            </p>

            {/* PHONE NUMBERS */}
            <div className="space-y-4">
              {contacts.map((contact) => (
                <div
                  key={contact.number}
                  className="flex items-center gap-3"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-edus-gold/10 text-edus-gold">
                    <Phone size={16} />
                  </div>

                  <a
                    href={`tel:${contact.number}`}
                    className="text-sm font-semibold text-gray-200 transition-colors hover:text-edus-gold"
                  >
                    {contact.display}
                  </a>

                  <a
                    href={`https://wa.me/91${contact.number}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Message ${contact.display} on WhatsApp`}
                    className="ml-auto flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-gray-400 transition-all hover:border-edus-gold hover:bg-edus-gold hover:text-edus-navy"
                  >
                    <MessageCircle size={16} />
                  </a>
                </div>
              ))}
            </div>

            <Link
              to="/contact"
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-edus-gold transition-all hover:gap-3 hover:text-white"
            >
              Contact eduS
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>

        {/* OFFICE ADDRESS */}
        <div className="flex flex-col gap-4 border-b border-white/10 py-8 sm:flex-row sm:items-start">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-edus-gold/20 bg-edus-gold/10 text-edus-gold">
            <MapPin size={21} />
          </div>

          <div>
            <h3 className="text-sm font-bold tracking-wide text-white">
              VISIT OUR OFFLINE OFFICE
            </h3>

            <p className="mt-2 max-w-3xl text-sm leading-7 text-gray-400">
              {address}
            </p>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="flex flex-col items-center justify-between gap-4 py-7 text-center sm:flex-row sm:text-left">
          <p className="text-xs leading-6 text-gray-500">
            © {new Date().getFullYear()} eduS. All rights reserved.
          </p>

          <p className="text-[10px] font-bold tracking-[2px] text-edus-gold">
            LEARN. GROW. ACHIEVE.
          </p>
        </div>
      </div>
    </footer>
  );
}
