import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-[60vh] items-center justify-center bg-[#F4F7FD] px-5 py-20 text-center">
      <div className="max-w-xl">
        <p className="text-sm font-extrabold tracking-[3px] text-[#A48755]">404 · PAGE NOT FOUND</p>
        <h1 className="section-heading mt-5">Looks like this page took a wrong turn.</h1>
        <p className="section-description mt-5">Let's get you back to the eduS home page.</p>
        <Link to="/" className="btn-gold mt-8"><ArrowLeft size={17} /> BACK TO HOME</Link>
      </div>
    </main>
  );
}
